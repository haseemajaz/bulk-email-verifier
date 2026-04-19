# Deploying to GitHub Pages

This guide walks you through publishing your Bulk Email Verifier as a free
public website using GitHub Pages.

---

## Prerequisites

- A GitHub account (free at https://github.com)
- Git installed on your computer (`git --version` to check)
- A GitHub Personal Access Token with `repo` scope

### Creating a Personal Access Token

1. Go to https://github.com/settings/tokens
2. Click **Generate new token (classic)**
3. Give it a name like `email-verifier-deploy`
4. Check the **repo** scope
5. Click **Generate token** and copy it — you won't see it again

---

## Option A — Automated (PowerShell script)

Run `deploy.ps1` in PowerShell. Edit the top variables first:

```powershell
$githubUser = "YOUR_USERNAME"
$token      = "YOUR_TOKEN"
```

Then run:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\deploy.ps1
```

Your app will be live at:
`https://YOUR_USERNAME.github.io/bulk-email-verifier`

---

## Option B — Manual (step by step)

### 1. Create a new GitHub repository

Go to https://github.com/new and create a repo called `bulk-email-verifier`.
Leave "Initialize repository" unchecked.

### 2. Initialize git in the project folder

Open a terminal / PowerShell in the `bulk-email-verifier` folder:

```bash
git init
git add .
git commit -m "Initial commit: bulk email verifier"
```

### 3. Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/bulk-email-verifier.git
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Choose branch: **main**, folder: **/ (root)**
5. Click **Save**

Your site will be live in about 60 seconds at:
`https://YOUR_USERNAME.github.io/bulk-email-verifier`

---

## Updating your site

After making changes to any files:

```bash
git add .
git commit -m "Update: describe your changes"
git push
```

GitHub Pages will automatically rebuild and redeploy within 60 seconds.

---

## Custom Domain (optional)

1. Buy a domain from any registrar (e.g. Namecheap, Google Domains)
2. In your repo's **Settings → Pages**, enter your domain under **Custom domain**
3. Add a CNAME DNS record pointing to `YOUR_USERNAME.github.io`
4. Wait for DNS propagation (up to 24 hours)
