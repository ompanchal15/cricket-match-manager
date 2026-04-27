# Complete Deployment Guide for Cricket Match Manager

## Table of Contents
1. [Step 1: GitHub Setup](#step-1-github-setup)
2. [Step 2: MongoDB Atlas (Free Database)](#step-2-mongodb-atlas)
3. [Step 3: Deploy Backend to Render](#step-3-backend-render)
4. [Step 4: Deploy Frontend to Vercel](#step-4-frontend-vercel)
5. [Troubleshooting](#troubleshooting)

---

## STEP 1: GitHub Setup

### Why GitHub?
You need to push your code to GitHub so that Render and Vercel can access and deploy it.

### Instructions:

1. **Create GitHub Account**
   - Go to https://github.com/signup
   - Sign up with your email
   - Verify your email

2. **Create a New Repository**
   - Go to https://github.com/new
   - Repository name: `cricket-match-manager`
   - Description: `A cricket match tracker app like Cricbuzz`
   - Choose "Public" (free option)
   - Click "Create repository"

3. **Push Your Code**
   - Open Command Prompt in your project folder
   - Run these commands:

```bash
cd C:\Users\Om Panchal\task-manager

git init
git add .
git commit -m "Initial commit: Cricket Match Manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cricket-match-manager.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

**Verify:**
- Go to your GitHub repo URL
- You should see all your files uploaded

---

## STEP 2: MongoDB Atlas (Free Database)

### Why MongoDB Atlas?
Your app needs a database. MongoDB Atlas provides 512MB free forever.

### Instructions:

1. **Sign Up**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free"
   - Sign up with email or Google

2. **Create Free Cluster**
   - After login, click "Create" → select M0 (Free tier)
   - Region: Choose closest to you (e.g., Asia Mumbai)
   - Click "Create Cluster"
   - Wait 5-10 minutes

3. **Create Database User**
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Username: `cricketadmin`
   - Password: Create a strong password (Save this!)
   - Click "Add User"

4. **Allow Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow access from anywhere" (select 0.0.0.0/0)
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Clusters" → Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<username>` with `cricketadmin`
   - Replace `<password>` with your password
   - Replace `myFirstDatabase` with `cricketmanager`

Example:
```
mongodb+srv://cricketadmin:yourpassword@cluster0.xxxxx.mongodb.net/cricketmanager?retryWrites=true&w=majority
```

**Save this connection string - you'll need it in Render!**

---

## STEP 3: Deploy Backend to Render

### Why Render?
Render offers free web services that can run Node.js servers 24/7.

### Instructions:

1. **Sign Up**
   - Go to https://render.com
   - Click "Get started"
   - Sign up with GitHub (easiest option)
   - Authorize Render to access your GitHub

2. **Create New Web Service**
   - Click "+" → Select "Web Service"
   - Connect your GitHub repository
   - Search for `cricket-match-manager`
   - Click to connect it

3. **Configure Deployment**
   - **Name:** `cricket-backend`
   - **Region:** Singapore (or closest)
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

4. **Add Environment Variables**
   - Scroll down to "Environment Variables"
   - Click "Add Environment Variable"
   - Add these:

   ```
   Key: MONGODB_URI
   Value: [Your MongoDB Atlas connection string]
   ```

   ```
   Key: NODE_ENV
   Value: production
   ```

   ```
   Key: PORT
   Value: 5000
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for build to complete (5-10 minutes)
   - You'll get a URL like: `https://cricket-backend-xxx.onrender.com`

**Copy this URL - you need it for the frontend!**

---

## STEP 4: Deploy Frontend to Vercel

### Why Vercel?
Vercel is designed for React apps and has excellent free tier.

### Instructions:

1. **Sign Up**
   - Go to https://vercel.com
   - Click "Sign Up"
   - Sign up with GitHub

2. **Import Project**
   - After login, click "New Project"
   - Select `cricket-match-manager` repository
   - Click "Import"

3. **Configure Project**
   - **Framework Preset:** Select "Create React App"
   - Click "Continue"

4. **Add Environment Variables**
   - Click "Environment Variables"
   - Add this:

   ```
   Name: REACT_APP_API_URL
   Value: https://cricket-backend-xxx.onrender.com
   ```
   
   (Replace with your actual Render URL from Step 3)

5. **Deploy**
   - Click "Deploy"
   - Wait for build (2-5 minutes)
   - You'll get a URL like: `https://cricket-match-manager-xxx.vercel.app`

**Your app is now LIVE!** 🎉

---

## FINAL RESULT

| Component | URL |
|-----------|-----|
| **Frontend** | `https://cricket-match-manager-xxx.vercel.app` |
| **Backend API** | `https://cricket-backend-xxx.onrender.com` |
| **Database** | MongoDB Atlas (hosted) |

**Total Cost: $0/month** ✅

---

## TROUBLESHOOTING

### Issue 1: "MongoDB connection failed"
- Check your connection string in Render environment variables
- Verify username and password are correct
- Make sure Network Access allows 0.0.0.0/0

### Issue 2: "Cannot POST /matches"
- Check that your Render backend is running
- Go to Render dashboard → Select your service → Check Logs
- Make sure MongoDB is connected

### Issue 3: "Frontend shows errors"
- Check that REACT_APP_API_URL is set correctly in Vercel
- It should be your full Render URL (https://...)
- Redeploy Vercel after updating env vars

### Issue 4: "Button clicks don't work"
- Open browser DevTools (F12)
- Check Console tab for error messages
- This tells you what's wrong

### Issue 5: "Changes not showing"
- Push code to GitHub: `git push`
- Render and Vercel auto-deploy when you push
- Wait 2-5 minutes for deployment to complete
- Hard refresh browser (Ctrl+Shift+R)

---

## Making Updates After Deployment

1. Make changes locally
2. Commit to GitHub:
   ```bash
   git add .
   git commit -m "Your message here"
   git push
   ```
3. Render & Vercel automatically redeploy
4. Visit your live URLs to see changes
