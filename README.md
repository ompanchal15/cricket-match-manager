# Cricket Match Manager 🏏

A full-stack cricket match tracking application inspired by Cricbuzz. Manage your own cricket matches and view live international cricket data.

## Features

✨ **Live International Matches** - View real-time cricket match data from around the world  
✏️ **Match Management** - Create, read, update, and delete your own cricket matches  
📊 **Clean Dashboard** - Modern, organized UI with dark theme  
🌐 **Fully Hosted** - Free deployment on Vercel, Render, and MongoDB Atlas  

---

## Tech Stack

### Frontend
- React 19
- Axios (for API calls)
- CSS3 with dark theme

### Backend
- Node.js + Express
- MongoDB (with Mongoose)
- Axios (for external APIs)
- CORS support

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## Getting Started Locally

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas connection)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/cricket-match-manager.git
cd cricket-match-manager
```

2. **Setup Backend**
```bash
cd backend
npm install
# Create .env file with:
# MONGODB_URI=mongodb://127.0.0.1:27017/cricketmanager
# PORT=5000
npm start
```

Backend runs on: `http://localhost:5000`

3. **Setup Frontend (in new terminal)**
```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

---

## Live Demo

**Frontend:** `https://cricket-match-manager-xxx.vercel.app`  
**Backend API:** `https://cricket-backend-xxx.onrender.com`  

Replace `xxx` with your actual deployment IDs.

---

## API Endpoints

### User Matches (CRUD)
```
GET    /matches              - Get all user matches
POST   /matches              - Create new match
PUT    /matches/:id          - Update match
DELETE /matches/:id          - Delete match
```

### Live Cricket Data
```
GET    /api/live-matches     - Get live international matches
GET    /api/match/:id        - Get match details
```

---

## Deployment

📖 **For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

Quick summary:
1. Push code to GitHub
2. Deploy backend to Render
3. Deploy frontend to Vercel
4. Add MongoDB Atlas connection string

Total cost: **$0/month**

---

## Folder Structure

```
cricket-match-manager/
├── backend/                    # Node.js + Express server
│   ├── models/
│   │   └── match.js           # MongoDB schema
│   ├── server.js              # Main server file
│   ├── package.json
│   └── .env
│
├── frontend/                   # React app
│   ├── src/
│   │   ├── App.js            # Main component
│   │   ├── App.css           # Styling
│   │   └── index.js
│   ├── package.json
│   └── .env
│
├── DEPLOYMENT_GUIDE.md        # Step-by-step deployment
├── QUICK_REFERENCE.md         # Quick checklist
└── README.md                  # This file
```

---

## Making Changes

After deployment, making updates is simple:

```bash
# 1. Make changes in VS Code
# 2. Commit to GitHub
git add .
git commit -m "Your message"
git push

# 3. Render and Vercel auto-deploy!
# 4. Changes live in 2-5 minutes
```

---

## Troubleshooting

**Can't connect to MongoDB?**
- Check connection string in `.env`
- Verify MongoDB is running (local) or accessible (Atlas)

**Frontend not loading?**
- Check if backend URL in `.env` is correct
- Run `npm start` in frontend folder
- Hard refresh browser (Ctrl+Shift+R)

**Backend returning errors?**
- Check backend logs: `npm start`
- Verify all dependencies installed: `npm install`

**Live matches not showing?**
- The cricket API might be temporarily down
- Check your internet connection
- Try refreshing the page

---

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://127.0.0.1:27017/cricketmanager
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

---

## License

This project is open source and available under the MIT License.

---

## Support

- 📖 Read [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed deployment help
- 📋 Use [QUICK_REFERENCE.md](QUICK_REFERENCE.md) as a checklist
- 🐛 Check browser console (F12) for error messages

---

## Future Features

- [ ] Inline edit form (instead of prompts)
- [ ] Match filtering by status
- [ ] Player statistics tracking
- [ ] Match live scoring with auto-refresh
- [ ] User authentication
- [ ] Mobile app version

---

**Built with ❤️ for cricket fans**
