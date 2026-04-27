# Quick Reference Card - Deployment Checklist

## BEFORE YOU START
- [ ] GitHub account created
- [ ] Your code is on your computer
- [ ] You have Command Prompt ready

---

## PHASE 1: GitHub (5 minutes)

```bash
cd C:\Users\Om Panchal\task-manager
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cricket-match-manager.git
git push -u origin main
```

**Result:** Code on GitHub ✓

---

## PHASE 2: MongoDB Atlas (10 minutes)

1. Visit: https://www.mongodb.com/cloud/atlas
2. Sign up → Create M0 cluster
3. Database Access → Add user (cricketadmin / password)
4. Network Access → Allow 0.0.0.0/0
5. Clusters → Connect → Copy connection string
6. Replace `<username>`, `<password>`, `myFirstDatabase`

**Result:** Connection string ready ✓

Example final string:
```
mongodb+srv://cricketadmin:mypassword123@cluster0.abc123.mongodb.net/cricketmanager?retryWrites=true&w=majority
```

---

## PHASE 3: Deploy Backend (10 minutes)

1. Visit: https://render.com
2. Sign up with GitHub
3. New Web Service → Select repository
4. Name: `cricket-backend`
5. Build: `npm install`
6. Start: `npm start`
7. Environment Variables:
   - `MONGODB_URI` = [Your MongoDB string]
   - `NODE_ENV` = `production`
8. Deploy

**Result:** Backend URL = `https://cricket-backend-xxx.onrender.com` ✓

---

## PHASE 4: Deploy Frontend (10 minutes)

1. Visit: https://vercel.com
2. Sign up with GitHub
3. New Project → Select repository
4. Framework: Create React App
5. Environment Variables:
   - `REACT_APP_API_URL` = `https://cricket-backend-xxx.onrender.com`
6. Deploy

**Result:** Frontend URL = `https://cricket-match-manager-xxx.vercel.app` ✓

---

## TOTAL TIME: ~35 minutes
## TOTAL COST: $0

---

## After Deployment: Making Updates

```bash
# Make your changes in VS Code

git add .
git commit -m "Fixed feature X"
git push

# Render and Vercel auto-deploy!
# Wait 2-5 minutes for deployment
# Refresh your browser to see changes
```

---

## Useful Links

- Frontend: `https://cricket-match-manager-xxx.vercel.app`
- Backend API: `https://cricket-backend-xxx.onrender.com`
- GitHub: `https://github.com/YOUR_USERNAME/cricket-match-manager`
- MongoDB: `https://cloud.mongodb.com`
- Render Dashboard: `https://dashboard.render.com`
- Vercel Dashboard: `https://vercel.com/dashboard`
