/**
 * ui.js
 * DOM rendering helpers — keeps all direct DOM manipulation out of app.js.
 *
 * Exports (attached to window.UI):
 *   UI.showProgress(done, total)
 *   UI.hideProgress()
 *   UI.renderStats(results)
 *   UI.renderTable(results, filter)
 *   UI.showResults()
 *   UI.hideResults()
 *   UI.setVerifyDisabled(bool)
 *   UI.updateCountInfo(n)
 *   UI.escHtml(str)
 */

'use strict';

(function (global) {

  /* ── Helpers ──────────────────────────────────────────── */

  function $(id) { return document.getElementById(id); }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function badge(status) {
    return `<span class="badge badge-${status}">
      <span class="dot dot-${status}"></span>${status}
    </span>`;
  }

  function checksCell(r) {
    const parts = [];

    if (r.formatOk === true)       parts.push('✓ format');
    else if (r.formatOk === false) parts.push('✗ format');

    if (r.mxOk === true)           parts.push('✓ mx');
    else if (r.mxOk === false)     parts.push('✗ mx');

    if (r.disposable)              parts.push('⚑ disposable');
    else if (r.formatOk !== false && r.mxOk !== false && r.mxOk !== null) {
      parts.push('✓ not disposable');
    }

    if (r.role)                    parts.push('⚑ role');
    else if (r.formatOk !== false && r.mxOk !== false && r.mxOk !== null) {
      parts.push('✓ not role');
    }

    return parts.join(' &nbsp;·&nbsp; ');
  }

  /* ── Public API ───────────────────────────────────────── */

  const UI = {

    escHtml,

    showProgress(done, total) {
      const wrap = $('progressWrap');
      wrap.style.display = 'block';
      const pct = Math.round((done / total) * 100);
      $('progressFill').style.width = pct + '%';
      $('progressText').textContent  = `Verifying… ${done} / ${total} (${pct}%)`;
    },

    finishProgress(total) {
      $('progressText').textContent = `Complete — ${total} email${total !== 1 ? 's' : ''} processed.`;
    },

    hideProgress() {
      $('progressWrap').style.display = 'none';
      $('progressFill').style.width   = '0%';
    },

    renderStats(results) {
      const valid   = results.filter(r => r.status === 'valid').length;
      const invalid = results.filter(r => r.status === 'invalid').length;
      const risky   = results.filter(r => r.status === 'risky').length;

      $('sValid').textContent   = valid;
      $('sInvalid').textContent = invalid;
      $('sRisky').textContent   = risky;
      $('sTotal').textContent   = results.length;
    },

    renderTable(results, filter) {
      const filtered = filter === 'all'
        ? results
        : results.filter(r => r.status === filter);

      const body = $('resultBody');

      if (filtered.length === 0) {
        body.innerHTML = '<tr><td colspan="4" class="empty-state">No emails match this filter.</td></tr>';
        return;
      }

      body.innerHTML = filtered.map(r => `
        <tr>
          <td class="email-cell">${escHtml(r.email)}</td>
          <td>${badge(r.status)}</td>
          <td class="checks-cell">${checksCell(r)}</td>
          <td class="checks-cell">${escHtml(r.reason)}</td>
        </tr>
      `).join('');
    },

    showResults() {
      $('resultsSection').style.display = 'block';
      $('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    hideResults() {
      $('resultsSection').style.display = 'none';
    },

    setVerifyDisabled(disabled) {
      $('verifyBtn').disabled = disabled;
    },

    updateCountInfo(n) {
      $('countInfo').textContent = n > 0
        ? `${n} email${n !== 1 ? 's' : ''} detected`
        : '';
    },

    resetProgress() {
      $('progressWrap').style.display = 'none';
      $('progressFill').style.width   = '0%';
      $('progressText').textContent   = 'Preparing…';
    }

  };

  global.UI = UI;

})(window);
