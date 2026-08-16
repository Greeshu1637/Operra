# Operra Demo Accounts

## Quick Login Credentials

### 📚 Student Account
- **Email**: `student@operra.com`
- **Password**: `student123`
- **Dashboard**: `/student/dashboard`
- **Features**: Attendance, Mess Menu, Complaints, QR Attendance

---

### 👨‍💼 Admin Account
- **Email**: `admin@operra.com`
- **Password**: `admin123`
- **Dashboard**: `/admin/dashboard`
- **Features**: User Management, Analytics, Security, System Settings

---

### 🍽️ Mess Manager Account
- **Email**: `manager@operra.com`
- **Password**: `manager123`
- **Dashboard**: `/mess/dashboard`
- **Features**: Menu Management, Inventory, Meal Planning, Staff Management

---

## 💡 Quick Start

1. Navigate to: `http://localhost:5173/login`
2. Click any demo account card to autofill credentials
3. Click "Login" button
4. You'll be redirected to the role-specific dashboard

## 🎯 What to Test

### Login Page
- [ ] Click each demo account card (credentials should autofill)
- [ ] Try logging in with each role
- [ ] Test animations (hover effects, loading spinner)
- [ ] Test error handling (wrong password)
- [ ] Check responsive design on mobile

### Dashboards
- [ ] Verify correct dashboard loads for each role
- [ ] Check stats cards display properly
- [ ] Test hover animations on feature tiles
- [ ] Test logout functionality
- [ ] Verify navigation back to login works

## 🎨 Design Features to Notice

1. **Smooth Animations**: Framer Motion powers all transitions
2. **Gradient Backgrounds**: Animated floating orbs
3. **Icon Integration**: Lucide React icons throughout
4. **Hover States**: Cards lift and scale on hover
5. **Loading States**: Spinning loader during authentication
6. **Role-Based Colors**: Each role has unique color scheme

## 📱 Responsive Testing

Test on these screen sizes:
- Mobile: 375px (iPhone SE)
- Tablet: 768px (iPad)
- Desktop: 1920px (Full HD)

All layouts adapt gracefully!

## 🔐 Security Note

These are demo credentials for testing only. In production:
- Implement JWT authentication
- Add rate limiting
- Use secure password policies
- Add 2FA support
