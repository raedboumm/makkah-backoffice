# Quick Upload Checklist

## ✅ Configuration Complete

Your app is ready for deployment at: `https://makkatv.smart-ai-agents.cloud/back-office/`

## 📦 What's Built

All files in `build/` folder are configured with `/back-office/` paths:
- ✅ Asset URLs point to `/back-office/static/...`
- ✅ Router configured with `basename="/back-office"`
- ✅ `.htaccess` included for Apache servers

## 🚀 Upload Steps

1. **Connect to your server** via FTP/SFTP/cPanel File Manager

2. **Create folder** (if it doesn't exist):
   ```
   /back-office/
   ```

3. **Upload ALL contents** from your local `build/` folder to server's `/back-office/` folder:
   ```
   Local: C:\Users\Raed\Desktop\work\cms react back\cms\build\*
   Server: /back-office/
   ```

4. **Verify these files are uploaded**:
   - ✅ `index.html`
   - ✅ `.htaccess` (⚠️ hidden file - make sure it's uploaded!)
   - ✅ `static/` folder (with css/, js/, media/ subfolders)
   - ✅ `manifest.json`
   - ✅ `asset-manifest.json`
   - ✅ All icon files (*.ico, *.png)

## 🧪 Test After Upload

Open these URLs in your browser:

1. **Main page:**
   ```
   https://makkatv.smart-ai-agents.cloud/back-office/
   ```
   Should show the dashboard

2. **Navigate to different pages** (Articles, Videos, etc.)
   Click sidebar links - URLs should look like:
   ```
   https://makkatv.smart-ai-agents.cloud/back-office/videos
   ```

3. **Refresh test:**
   - Go to any page (e.g., Videos)
   - Press F5 to refresh
   - Should stay on the same page (not 404)

4. **Direct URL test:**
   Open directly in browser:
   ```
   https://makkatv.smart-ai-agents.cloud/back-office/settings
   ```
   Should load the Settings page

## ⚠️ Common Issues

### Issue: Blank page after upload
**Fix:** Open browser console (F12) and check for errors. Look for:
- Red 404 errors for JS/CSS files → Re-upload the `static/` folder
- MIME type errors → Ensure `.htaccess` is uploaded

### Issue: 404 when refreshing pages
**Fix:** 
- Ensure `.htaccess` is uploaded to `/back-office/` folder
- Contact host to verify mod_rewrite is enabled
- Check file permissions (644 for .htaccess)

### Issue: CSS/JS not loading
**Fix:**
- Verify these URLs return files (not 404):
  ```
  https://makkatv.smart-ai-agents.cloud/back-office/static/css/main.1755dc5d.css
  https://makkatv.smart-ai-agents.cloud/back-office/static/js/main.2ffcade0.js
  ```
- If 404, re-upload the `static/` folder

## 📞 Need Help?

If problems persist, share:
1. Screenshot of browser console errors (F12 → Console tab)
2. URL you're trying to access
3. Server type (Apache/Nginx/Other)

See `DEPLOY.md` for detailed troubleshooting.
