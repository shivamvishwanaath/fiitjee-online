# Serverbyt Hosting Deployment Guide

This guide explains how to host the **FIITJEE Online Portal** on a **Serverbyt** server (or any cPanel / Apache / LiteSpeed / Nginx / Node.js web host).

---

## ⚡ Can we host this on Serverbyt?
**Yes, 100%!** 

This application is built as a high-performance **Single Page Application (SPA)** using React, TypeScript, and Vite. All dynamic features (Firebase Authentication, Realtime Database registrations, coupons, and student profiles) communicate directly with Google Cloud / Firebase from the visitor's browser over secure HTTPS APIs.

This means you **do not need any complex backend or MySQL databases** on Serverbyt. You only need to serve the prepared static files.

---

## 📁 What is in this `serverbyt` folder?

```
serverbyt/
├── serverbyt_deploy.zip   <-- [RECOMMENDED] 1-Click ready-to-upload ZIP for cPanel
├── public_html/           <-- Extracted static files + production .htaccess
│   ├── index.html
│   ├── assets/
│   ├── student_photos/
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── .htaccess          <-- SPA rewrites, Gzip compression, & cache headers
├── nginx.conf             <-- Configuration if using Nginx web server / VPS
├── server.js              <-- Standalone Node.js server (zero dependencies)
├── package.json           <-- Node.js startup configuration (`npm start`)
└── DEPLOYMENT_GUIDE.md    <-- This documentation
```

---

## 🚀 Deployment Methods

### Option 1: cPanel File Manager (Recommended — Takes 2 Minutes)

This is the standard and fastest method on Serverbyt shared or cloud hosting:

1. **Log in to your Serverbyt cPanel account** (or control panel).
2. Open **File Manager**.
3. Navigate to your website's root directory:
   * Main domain: `/public_html`
   * Subdomain / Addon domain: `/public_html/your-subdomain` or `/your-domain.com`
4. *(Optional but recommended)* Delete or archive any default placeholder files (e.g. `index.php` or `default.html`).
5. Click the **Upload** button at the top toolbar.
6. Select and upload:
   ```
   serverbyt/serverbyt_deploy.zip
   ```
7. Once the upload bar turns green (100%), go back to File Manager.
8. Right-click `serverbyt_deploy.zip` and select **Extract** (extract into `public_html`).
9. Delete the `serverbyt_deploy.zip` file to save disk space.
10. **Ensure `.htaccess` is present:**
    * In cPanel File Manager, click **Settings** (top right gear icon).
    * Check **"Show Hidden Files (dotfiles)"** and click Save.
    * Verify `.htaccess` is visible in `public_html`. (This file handles client-side routing so pages like `/admin`, `/contact-us`, and `/student/dashboard` don't return 404 on refresh).

Your website is now **live!** 🎉

---

### Option 2: Upload via FTP / SFTP (FileZilla)

If you prefer using FTP:

1. Open FileZilla (or your preferred FTP client).
2. Connect using your Serverbyt FTP host, username, and password:
   * **Host:** `ftp.yourdomain.com` or your Serverbyt server IP
   * **Port:** 21 (FTP) or 22 (SFTP)
3. On the remote side (right pane), open `public_html`.
4. On the local side (left pane), open:
   ```
   d:/Project-files/web-dev/fiitjee/serverbyt/public_html/
   ```
5. Select all files and folders (including `.htaccess`) and upload them to `public_html`.

---

### Option 3: Node.js Hosting / CloudLinux Node App / VPS

If you are using Serverbyt's **"Setup Node.js App"** feature in cPanel or running on a Linux VPS with PM2:

1. Upload the entire `serverbyt` folder contents (`server.js`, `package.json`, and `public_html/`).
2. Run or configure the Node.js application:
   * **Application startup file:** `server.js`
   * **Node version:** 18.x or 20.x
3. Or start via PM2 / command line:
   ```bash
   npm start
   # or with PM2:
   pm2 start server.js --name "fiitjee-portal"
   ```

---

### Option 4: Nginx Web Server (VPS / Cloud)

If your Serverbyt plan is a VPS running Nginx instead of Apache:

1. Upload the `public_html/` folder to `/var/www/html/public_html`.
2. Copy the rules from `serverbyt/nginx.conf` into your Nginx server block:
   ```nginx
   location / {
       try_files $uri $uri/ /index.html;
   }
   ```
3. Test and reload Nginx:
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

---

## 🔒 Enabling Free SSL on Serverbyt

To ensure student passwords and admission test payments work properly:

1. In Serverbyt cPanel, search for **SSL/TLS Status** or **Let's Encrypt SSL**.
2. Select your domain (e.g. `fiitjee.online` and `www.fiitjee.online`).
3. Click **"Run AutoSSL"** or **"Issue Certificate"**.
4. The `.htaccess` file included in this build will automatically redirect all visitors from `http://` to `https://`.

---

## 🔍 Verification Checklist

After uploading, verify the following:

- [ ] **Home Page**: Visit `https://yourdomain.com/` — verifies styles and banners load.
- [ ] **SPA Route Refresh**: Visit `https://yourdomain.com/contact-us` and press **F5** (hard reload).
  * If it loads properly: `.htaccess` rewrite is working.
  * If you see 404: Ensure `.htaccess` was uploaded to `public_html`.
- [ ] **Admin Portal**: Visit `https://yourdomain.com/admin/login` and verify login screen.
- [ ] **Student Portal**: Visit `https://yourdomain.com/student/login` and verify roll number/phone login.
- [ ] **Centers Section**: Click "Contact Us" or scroll down to verify **FIITJEE Madhapur Centre** is listed under Telangana.
