# ⚡ Operra Quick Start Guide

**Get up and running in 2 minutes!**

---

## 🚀 Start Both Servers

### Terminal 1 - Backend
```bash
cd backend
python app.py
```
✅ Backend running on `http://127.0.0.1:5000`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend running on `http://localhost:5174`

---

## 🔐 Login & Test

### Open Browser
`http://localhost:5174/login`

### Click Demo Account Cards
No need to type - just click!

**Student Demo** 📚
- Auto-fills: student@operra.com / student123
- Click Login → `/student/dashboard`

**Admin Demo** 👨‍💼
- Auto-fills: admin@operra.com / admin123
- Click Login → `/admin/dashboard`

**Mess Manager Demo** 🍽️
- Auto-fills: manager@operra.com / manager123
- Click Login → `/mess/dashboard`

---

## 🎯 What to Test

### Student Role (10 Pages)
✅ Dashboard - Stats, menu, quick actions  
✅ Mess Menu - Weekly view  
✅ Today's Menu - Detailed view  
✅ Feedback - Rate meals  
✅ QR Code - Verification (placeholder)  
✅ Complaints - View/Create  
✅ Hostel - Room info  
✅ Laundry - Track requests  
✅ Profile - Student details  

### Mess Manager (7 Pages)
✅ Dashboard - Operations overview  
✅ Menu - Edit weekly menu  
✅ Attendance - Track meals  
✅ Waste - Record waste  
✅ Consumption - Analytics  
✅ Prediction - ML (placeholder)  
✅ Reports - Generate reports  

### Admin (8 Pages)
✅ Dashboard - System overview  
✅ Students - Management  
✅ Staff - Management  
✅ Hostel - Overview  
✅ Mess - Overview  
✅ Complaints - All complaints  
✅ Analytics - Charts (placeholder)  
✅ Settings - Configuration  

---

## 📱 Test Responsive Design

### Desktop (> 1024px)
- Sidebar navigation on left
- Multi-column layouts
- Hover effects

### Tablet (640-1024px)
- Responsive grids
- Adjusted spacing

### Mobile (< 640px)
- Bottom navigation bar
- Stacked cards
- Touch-friendly buttons

**How to Test**:
1. Open Chrome DevTools (F12)
2. Click "Toggle device toolbar" (Ctrl+Shift+M)
3. Select device or drag to resize

---

## 🧪 Quick Health Checks

### Backend Health
```bash
curl http://127.0.0.1:5000/
```
**Expected**: `{"message": "Operra Backend is running!", "status": "ok"}`

### Login API
```bash
curl -X POST http://127.0.0.1:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"student@operra.com\",\"password\":\"student123\"}"
```
**Expected**: `{"success": true, "user": {...}}`

---

## 🐛 Troubleshooting

### Frontend won't start
```bash
cd frontend
npm install
npm run dev
```

### Backend error
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### CORS error in browser
Check `backend/.env`:
```env
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174
```

### Port already in use
Frontend will auto-increment:
- 5173 occupied → tries 5174
- 5174 occupied → tries 5175

Backend port 5000 occupied:
```bash
# Find process
netstat -ano | findstr :5000
# Kill process (use PID from above)
taskkill /PID <PID> /F
```

---

## 📦 Build for Production

```bash
cd frontend
npm run build
```

Output: `frontend/dist/`

**Stats**:
- Bundle: 458 KB (137 KB gzipped)
- Build time: ~14 seconds

---

## 🎨 Key Features to Demo

### 1. Authentication
- Click demo cards to auto-fill
- Role-based routing after login
- Protected routes

### 2. Navigation
- **Desktop**: Sidebar with icons
- **Mobile**: Bottom nav bar
- Active state highlighting

### 3. Dashboard
- **Student**: Personal stats, today's menu
- **Mess**: Meal attendance, waste tracking
- **Admin**: System-wide overview

### 4. Mess Menu
- Weekly view with all meals
- Ratings for each meal
- Edit mode (Mess Manager only)

### 5. Complaints
- View all complaints
- Create new complaint
- Status tracking

### 6. Responsive Design
- Resize browser to see layout adapt
- Mobile bottom nav appears < 640px
- Cards stack on mobile

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `frontend/src/App.jsx` | Routing & protected routes |
| `frontend/src/context/AuthContext.jsx` | Auth state management |
| `frontend/src/services/mockData.js` | Mock data (replace with API) |
| `backend/app/__init__.py` | Flask app & CORS config |
| `backend/.env` | Environment variables |

---

## 🔮 What's Mock vs Real

### Currently Mock (Frontend Only)
🎭 Student dashboard data  
🎭 Menu data  
🎭 Complaint data  
🎭 Laundry requests  
🎭 Room information  
🎭 Maintenance tasks  

### Currently Real (Backend Working)
✅ Login authentication  
✅ User data from database  
✅ Password verification  
✅ Role-based access  

---

## 🎯 Next Steps After Testing

1. ✅ **Test current system** - All pages, all roles
2. 🔜 **Backend APIs** - Create endpoints for all operations
3. 🔜 **PostgreSQL** - Migrate from SQLite
4. 🔜 **Real Data** - Replace mock services with API calls
5. 🔜 **File Uploads** - Add image upload for complaints
6. 🔜 **Analytics** - Integrate charts and reports
7. 🔜 **ML Models** - Food prediction & complaint intelligence
8. 🔜 **QR System** - Generate & scan QR codes
9. 🔜 **Deploy** - Production deployment

---

## 📞 Quick Commands Cheat Sheet

```bash
# Start backend
cd backend && python app.py

# Start frontend dev
cd frontend && npm run dev

# Build frontend
cd frontend && npm run build

# Install backend deps
cd backend && pip install -r requirements.txt

# Install frontend deps
cd frontend && npm install

# Check backend health
curl http://127.0.0.1:5000/

# Check processes
netstat -ano | findstr :5000
netstat -ano | findstr :5174
```

---

## ✅ Success Indicators

✅ Backend shows: `Running on http://127.0.0.1:5000`  
✅ Frontend shows: `Local: http://localhost:5174/`  
✅ Login page loads with 3 demo account cards  
✅ Clicking demo card auto-fills credentials  
✅ Login succeeds and redirects to role dashboard  
✅ All navigation links work  
✅ No CORS errors in browser console  
✅ Mobile view shows bottom navigation  
✅ Desktop view shows sidebar  

---

## 🎉 You're All Set!

**The Operra platform is ready to explore!**

Start the servers, click a demo account, and navigate through the complete university operations platform.

**Questions?** Check `CURRENT_STATUS.md` for detailed documentation.

**Found issues?** Open browser console (F12) to see errors.

---

**Happy Testing! 🚀**
