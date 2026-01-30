# Deployment Guide for /back-office/

## Configuration Applied

Your app is now configured to run at: `https://makkatv.smart-ai-agents.cloud/back-office/`

### Changes Made:
1. **`.env.production`** - Sets `PUBLIC_URL=/back-office` for asset paths
2. **`package.json`** - Added `homepage: "/back-office"` 
3. **`src/App.jsx`** - Added `basename="/back-office"` to Router
4. **`public/.htaccess`** - Apache rewrite rules for SPA routing

## Build and Deploy Steps

### 1. Build the Production Bundle
```powershell
cd 'C:\Users\Raed\Desktop\work\cms react back\cms'
npm run build
```

This creates optimized files in the `build/` folder.

### 2. Upload to Server

Upload the **entire contents** of the `build/` folder to your server's `back-office/` directory:

```
Server structure should be:
/back-office/
  ├── index.html
  ├── .htaccess
  ├── static/
  │   ├── css/
  │   ├── js/
  │   └── media/
  ├── manifest.json
  ├── robots.txt
  └── asset-manifest.json
```

**Important:** Make sure `.htaccess` is uploaded (it's hidden by default on some systems).

### 3. Verify Deployment

After upload, test these URLs:

- Main app: `https://makkatv.smart-ai-agents.cloud/back-office/`
- Direct route test: `https://makkatv.smart-ai-agents.cloud/back-office/videos`
- Asset test: `https://makkatv.smart-ai-agents.cloud/back-office/static/js/main.*.js` (should load JS file)

### 4. If You See 404 Errors

If refreshing routes causes 404:

**Apache Server (most common):**
- Ensure `.htaccess` file is uploaded to `back-office/` folder
- Verify `mod_rewrite` is enabled on your server
- Check that `.htaccess` files are allowed (AllowOverride All)

**Nginx Server:**
Add this to your nginx config:
```nginx
location /back-office/ {
    alias /path/to/back-office/;
    try_files $uri $uri/ /back-office/index.html;
}
```

**If you cannot modify server config:**
Contact your hosting provider or use HashRouter instead (edit `src/App.jsx` to import `HashRouter` instead of `BrowserRouter`).

## Local Testing

Test the production build locally before uploading:

```powershell
npm run build
npx serve -s build -l 3000
```

Then open: `http://localhost:3000/back-office/`

## Troubleshooting

### Assets return 404
- Check `PUBLIC_URL` in `.env.production` matches your deployment path
- Verify `homepage` in `package.json` is correct
- Rebuild after any config changes

### Routes don't work after refresh
- Ensure `.htaccess` is uploaded and working
- Test if server has `mod_rewrite` enabled
- Check browser console for errors

### Blank page
- Open browser DevTools Console
- Check for MIME type errors or 404s
- Verify all files uploaded correctly
- Check that asset paths point to `/back-office/static/...`

## Need Help?

If issues persist, run this and share the output:
```powershell
Invoke-WebRequest -Uri 'https://makkatv.smart-ai-agents.cloud/back-office/' -Method Head | Select-Object StatusCode, Headers
```
