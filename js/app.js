/**
 * app.js
 * Main application controller — wires up all events and orchestrates
 * the verification flow. Depends on: data.js, verifier.js, ui.js
 */

'use strict';

(function () {

  /* ── State ────────────────────────────────────────────── */
  let allResults    = [];
  let currentFilter = 'all';

  /* ── DOM refs ─────────────────────────────────────────── */
  const emailInput  = document.getElementById('emailInput');
  const verifyBtn   = document.getElementById('verifyBtn');
  const clearBtn    = document.getElementById('clearBtn');
  const exportBtn   = document.getElementById('exportBtn');
  const fileInput   = document.getElementById('fileInput');
  const dropZone    = document.getElementById('dropZone');
  const tabs        = document.querySelectorAll('.tab');
  const filterPills = document.querySelectorAll('.filter-pill');

  /* ── Tab switching ────────────────────────────────────── */
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === target));
      document.getElementById('panePaste').classList.toggle('active',  target === 'paste');
      document.getElementById('paneUpload').classList.toggle('active', target === 'upload');
    });
  });

  /* ── Input counting ───────────────────────────────────── */
  emailInput.addEventListener('input', () => {
    const emails = parseEmails(emailInput.value);
    UI.updateCountInfo(emails.length);
  });

  /* ── File upload ──────────────────────────────────────── */
  dropZone.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) loadFile(file);
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag');
    const file = e.dataTransfer.files[0];
    if (file) loadFile(file);
  });

  function loadFile(file) {
    const reader = new FileReader();
    reader.onload = (ev) => {
      emailInput.value = ev.target.result;
      // Switch to paste tab so the user sees the content
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === 'paste'));
      document.getElementById('panePaste').classList.add('active');
      document.getElementById('paneUpload').classList.remove('active');
      const emails = parseEmails(emailInput.value);
      UI.updateCountInfo(emails.length);
    };
    reader.readAsText(file);
  }

  /* ── Verification ─────────────────────────────────────── */
  verifyBtn.addEventListener('click', startVerification);

  async function startVerification() {
    const emails = parseEmails(emailInput.value);

    if (emails.length === 0) {
      alert('Please enter at least one email address.');
      return;
    }

    const opts = {
      format:     document.getElementById('chkFormat').checked,
      mx:         document.getElementById('chkMx').checked,
      disposable: document.getElementById('chkDisposable').checked,
      role:       document.getElementById('chkRole').checked
    };

    // Reset UI
    UI.setVerifyDisabled(true);
    UI.hideResults();
    UI.resetProgress();
    document.getElementById('progressWrap').style.display = 'block';
    allResults = [];

    // Run verification with progress callbacks
    allResults = await verifyBatch(emails, opts, (done, total) => {
      UI.showProgress(done, total);
    });

    UI.finishProgress(allResults.length);

    // Short pause so user sees "Complete"
    setTimeout(() => {
      UI.setVerifyDisabled(false);
      UI.renderStats(allResults);

      // Reset filter to "All"
      currentFilter = 'all';
      filterPills.forEach((p, i) => p.classList.toggle('active', i === 0));

      UI.renderTable(allResults, currentFilter);
      UI.showResults();
    }, 400);
  }

  /* ── Filter pills ─────────────────────────────────────── */
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      currentFilter = pill.dataset.filter;
      filterPills.forEach(p => p.classList.toggle('active', p === pill));
      UI.renderTable(allResults, currentFilter);
    });
  });

  /* ── Clear ────────────────────────────────────────────── */
  clearBtn.addEventListener('click', () => {
    emailInput.value = '';
    allResults       = [];
    currentFilter    = 'all';
    UI.updateCountInfo(0);
    UI.hideResults();
    UI.resetProgress();
  });

  /* ── CSV Export ───────────────────────────────────────── */
  exportBtn.addEventListener('click', exportCSV);

  function exportCSV() {
    if (allResults.length === 0) return;

    const header = ['Email', 'Status', 'Reason', 'Format OK', 'MX OK', 'Disposable', 'Role Address'];
    const rows   = allResults.map(r => [
      r.email,
      r.status,
      r.reason,
      r.formatOk   === null ? 'not checked' : r.formatOk,
      r.mxOk       === null ? 'not checked' : r.mxOk,
      r.disposable,
      r.role
    ]);

    const csvContent = [header, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\r\n');

    const dateStr  = new Date().toISOString().slice(0, 10);
    const filename = `email_verification_${dateStr}.csv`;
    const blob     = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url      = URL.createObjectURL(blob);

    const link     = document.createElement('a');
    link.href      = url;
    link.download  = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

})();
