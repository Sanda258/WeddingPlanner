# Wedding Planning Website - Quick Start Guide

## ✨ What's Been Built

A complete, production-ready wedding planning business website with:
- **Public Homepage:** Elegant vintage pastel design with hero section, services, featured events, vendors, and contact
- **Admin Panel:** Full CRUD management for vendors, events, and homepage content
- **Authentication:** Secure JWT-based admin login
- **Image Uploads:** Multiple image support for events using Multer
- **Responsive Design:** Mobile-first Tailwind CSS with smooth animations

## 📁 Project Structure

```
wedding-planner/
├── backend/         # Express + MongoDB API
└── frontend/        # React + Vite + Tailwind
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB installed and running locally (or MongoDB Atlas account)

### Step 1: Start MongoDB

If using local MongoDB:
```powershell
# Start MongoDB service (Windows)
net start MongoDB
```

If using MongoDB Atlas, update the connection string in `backend/.env`

### Step 2: Start Backend

```powershell
cd backend
npm run dev
```

Backend will run on: http://localhost:5000

### Step 3: Start Frontend

```powershell
cd frontend
npm run dev
```

Frontend will run on: http://localhost:5173

## 🔑 Default Admin Login

**Email:** admin@weddingplanner.com  
**Password:** admin123

⚠️ **Change these credentials after first login!**

## 📝 Key Features by Role

### Public Users (No Login Required)
- Browse homepage with all sections
- View featured events
- See trusted vendors (name + category only)
- Access social media links

### Admin (Login Required)
- Dashboard with statistics
- **Vendors:** Add, edit, delete vendors with full details
- **Events:** Upload events with multiple images, mark as featured
- **Content:** Edit hero tagline, vision, mission, and contact info

## 🎨 Design System

### Colors (Vintage Pastel)
- Blush Pink: `vintage-pink-*`
- Sage Green: `vintage-sage-*`
- Lavender: `vintage-lavender-*`
- Cream: `vintage-cream-*`

### Typography
- Display: Cormorant Garamond
- Headings: Playfair Display
- Body: Inter

## 🛠️ Available Scripts

### Backend
```powershell
npm start      # Production mode
npm run dev    # Development with nodemon
```

### Frontend
```powershell
npm run dev    # Development server
npm run build  # Production build
npm run preview # Preview production build
```

## 📚 API Endpoints

### Public
- `GET /api/homepage` - Get all homepage content
- `GET /api/events` - Get published events
- `GET /api/events/featured` - Get featured events
- `GET /api/vendors` - Get active vendors (limited info)

### Protected (Requires JWT Token)
- `POST /api/auth/login` - Admin login
- `GET /api/vendors/admin` - Get all vendors with full details
- `POST /api/vendors` - Create vendor
- `PUT /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor
- `GET /api/events/admin/all` - Get all events
- `POST /api/events` - Create event with images
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `PUT /api/homepage/:section` - Update homepage section

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wedding-planner
JWT_SECRET=your_secure_random_secret
ADMIN_EMAIL=admin@weddingplanner.com
ADMIN_PASSWORD=admin123
MAX_FILE_SIZE=5242880
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 📦 Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT + bcrypt (authentication)
- Multer (file uploads)
- CORS, dotenv

### Frontend
- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (routing)
- Axios (API calls)
- React Icons

## 🎯 Next Steps

1. **Start MongoDB** and both servers
2. **Visit** http://localhost:5173
3. **Login** to admin panel at `/admin/login`
4. **Add Content:**
   - Create some vendors
   - Upload events with images
   - Customize homepage text
5. **Test** the public homepage

## 🚨 Important Notes

- Images are stored in `backend/uploads/` directory
- Default admin credentials should be changed immediately
- MongoDB must be running for backend to work
- Both frontend and backend must be running simultaneously

## 🐛 Troubleshooting

**Backend won't start:**
- Check if MongoDB is running
- Verify MongoDB connection string in `.env`

**Frontend build errors:**
- Run `npm install` again
- Clear node_modules and reinstall if needed

**Can't login:**
- Check backend console for MongoDB connection
- Verify JWT_SECRET is set in backend `.env`

**Images not showing:**
- Ensure backend is running on port 5000
- Check `backend/uploads/` directory exists

## 📄 License

Private project - All rights reserved.

---

**Made with ❤️ for creating beautiful wedding memories**
