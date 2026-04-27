# Common Issues & Solutions

## Before Deployment: Local Testing

### Issue: "npm install" fails
**Symptom:** Red errors after running `npm install`

**Solutions:**
1. Make sure you're in the right folder:
   ```bash
   cd C:\Users\Om Panchal\task-manager\backend
   # OR
   cd C:\Users\Om Panchal\task-manager\frontend
   ```

2. Delete node_modules and try again:
   ```bash
   rmdir /s node_modules
   npm install
   ```

3. Clear npm cache:
   ```bash
   npm cache clean --force
   npm install
   ```

---

### Issue: "Cannot find module"
**Symptom:** Error like `Cannot find module 'express'`

**Solution:**
```bash
npm install
```
Make sure all dependencies are installed.

---

### Issue: MongoDB connection fails locally
**Symptom:** `MongooseError: Cannot connect to MongoDB`

**Solutions:**
1. Make sure MongoDB is running:
   ```bash
   # Windows: If you have MongoDB installed
   mongod
   ```

2. Check connection string in `.env`:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/cricketmanager
   ```

3. Use MongoDB Atlas instead:
   - Follow STEP BY STEP guide Step 2
   - Use cloud connection string

---

## GitHub Issues

### Issue: "git command not found"
**Symptom:** `git: command not found`

**Solution:**
Install Git for Windows: https://git-scm.com/download/win

---

### Issue: "Authentication failed"
**Symptom:** Error when running `git push`

**Solutions:**
1. Use Personal Access Token (recommended):
   ```bash
   # Instead of password, generate token at:
   # https://github.com/settings/tokens
   
   git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/cricket-match-manager.git
   ```

2. Or configure SSH:
   - Follow GitHub SSH guide: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

### Issue: ".gitignore not working"
**Symptom:** node_modules or .env appears on GitHub

**Solution:**
```bash
git rm -r --cached .
git add .
git commit -m "Fix: remove tracked files"
git push
```

---

## MongoDB Atlas Issues

### Issue: "IP address not authorized"
**Symptom:** `MongoNetworkError: getaddrinfo ENOTFOUND`

**Solution:**
1. Go to MongoDB Atlas → Network Access
2. Click "Add IP Address"
3. Select "Allow access from anywhere" (0.0.0.0/0)
4. Click "Confirm"

---

### Issue: "Authentication failed"
**Symptom:** `MongoAuthenticationError: authentication failed`

**Solutions:**
1. Check username and password in connection string
2. Make sure user exists in Database Access
3. Try resetting password:
   - MongoDB Atlas → Database Access → Click user
   - Edit → Change password

---

### Issue: "Database not found"
**Symptom:** Connection works but data doesn't save

**Solution:**
Make sure database name in connection string is `cricketmanager`:
```
...mongodb.net/cricketmanager?retryWrites=true...
```

---

## Render Backend Issues

### Issue: "Build failed"
**Symptom:** Red error on Render dashboard

**Solutions:**
1. Check build logs:
   - Go to Render dashboard
   - Click your service
   - Click "Logs" tab

2. Common causes:
   - Missing `package.json` in backend folder
   - Syntax error in `server.js`
   - Missing environment variables

3. Fix and redeploy:
   ```bash
   git push  # Push fix to GitHub
   # Render auto-redeploys
   ```

---

### Issue: "Service keeps crashing"
**Symptom:** Status shows "crashed" in Render

**Causes & Fixes:**
1. **MongoDB connection failed:**
   - Check MONGODB_URI environment variable
   - Verify MongoDB Atlas connection string
   - Make sure IP whitelist is correct

2. **Wrong port:**
   - Check PORT environment variable (should be 5000)
   - Check Start Command is `npm start`

3. **Missing dependency:**
   - Check all packages are in package.json
   - Run `npm install` locally
   - Make sure dotenv is listed

---

### Issue: "504 Gateway Timeout"
**Symptom:** Backend URL returns 504 error

**Solutions:**
1. Wait a few seconds (might still be starting)
2. Check Render logs for errors
3. Redeploy:
   - Go to Render dashboard
   - Click your service
   - Click "Manual Deploy" → "Deploy latest commit"

---

## Vercel Frontend Issues

### Issue: "Deployment failed"
**Symptom:** Build error on Vercel

**Solutions:**
1. Check build logs:
   - Go to Vercel dashboard
   - Click project
   - Go to "Deployments" tab
   - Click latest deployment
   - Scroll down for build logs

2. Common causes:
   - Syntax error in JavaScript
   - Missing environment variable (REACT_APP_API_URL)
   - CSS import errors

3. Fix and redeploy:
   ```bash
   git push
   # Vercel auto-redeploys
   ```

---

### Issue: "Blank page or 404"
**Symptom:** Website loads but shows nothing

**Causes & Fixes:**
1. Check browser console (F12 → Console tab)
2. Look for red errors
3. Common errors:
   - **"Cannot find module"** → CSS not imported correctly
   - **"Cannot GET /"** → build issue, redeploy
   - **API errors** → Check backend URL is correct

---

### Issue: "API calls fail"
**Symptom:** Buttons don't work, console shows "POST /matches 500"

**Solutions:**
1. Check REACT_APP_API_URL is correct:
   ```bash
   # Vercel → Project Settings → Environment Variables
   # Should be: https://cricket-backend-xxx.onrender.com
   ```

2. Redeploy after changing env vars:
   - Go to Vercel Deployments
   - Click "Redeploy"

3. Check backend is actually running:
   - Open backend URL in browser
   - You should see something (not 404)

---

## Cross-Service Issues

### Issue: "Frontend can't reach backend"
**Symptom:** Network error when clicking buttons

**Causes:**
1. Backend is down
2. Wrong API URL in frontend
3. CORS not enabled

**Fixes:**
1. Check backend is running:
   ```bash
   # Visit backend URL
   https://cricket-backend-xxx.onrender.com/matches
   ```

2. Verify frontend has correct URL:
   ```bash
   # Vercel → Settings → Environment Variables
   # REACT_APP_API_URL should be full Render URL
   ```

3. Restart backend (if needed):
   - Render dashboard → Select service
   - Click "Manual Restart"

---

### Issue: "Changes don't appear after push"
**Symptom:** Code updated but website shows old version

**Causes:**
1. Deployment hasn't finished yet
2. Browser cache

**Fixes:**
1. Wait 2-5 minutes for deployment
2. Hard refresh browser:
   - Windows: Ctrl + Shift + R
   - Mac: Cmd + Shift + R
3. Check deployment status:
   - Vercel: Deployments tab
   - Render: Activities tab

---

## Emergency: How to Reset Everything

If something is broken and you want to start fresh:

### Delete Services
1. **Render:**
   - Dashboard → Select service
   - Settings → Delete Service

2. **Vercel:**
   - Dashboard → Project settings
   - Danger zone → Delete project

3. **MongoDB:**
   - Atlas → Cluster → Delete

### Redeploy
Follow the STEP BY STEP guide again from beginning.

---

## Getting Help

1. **Check logs first:**
   - Render: Dashboard → Logs
   - Vercel: Deployments → Build logs
   - Browser: F12 → Console

2. **Common fixes:**
   - Restart service
   - Redeploy
   - Hard refresh browser

3. **Still stuck?**
   - Search error message on Google
   - Check documentation links in STEP_BY_STEP.md
   - Ask in forums/communities

---

## Quick Reference: Where to Check What

| Issue | Where to Check |
|-------|-----------------|
| Backend not starting | Render Logs |
| Build failed | Render/Vercel Build Logs |
| API not responding | Backend logs + Network tab (F12) |
| Frontend blank | Browser console (F12) |
| Data not saving | MongoDB Atlas + Backend logs |
| Environment vars wrong | Render/Vercel dashboard → Settings |
| Code not updated | Git status + Deployment status |
