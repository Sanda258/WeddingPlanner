# Wedding Planning Business Website

A full-stack responsive wedding planning business website with a calm, elegant, vintage pastel aesthetic.

## Tech Stack

- **Frontend:** React (Vite) + TypeScript + Tailwind CSS
- **Backend:** Node.js + Express + MongoDB
- **Authentication:** JWT + bcrypt (admin only)
- **File Upload:** Multer (local storage)

## Features

### Public Features
- Elegant homepage with hero section
- Vision & Mission sections
- Services overview
- Featured past events gallery
- Trusted vendors showcase
- Contact section with social media links
- Smooth animations and mobile-first responsive design

### Admin Panel
- Secure admin login
- Dashboard with statistics
- **Vendor Management:** CRUD operations for vendors with contact details
- **Event Management:** CRUD operations for past events with multiple image uploads
- **Content Management:** Edit homepage content (hero, vision, mission, contact)

## Project Structure

```
wedding-planner/
├── backend/
│   ├── config/
│   │   ├── database.js      # MongoDB connection
│   │   └── seed.js          # Initial data seeding
│   ├── middleware/
│   │   ├── auth.js          # JWT authentication
│   │   ├── errorHandler.js  # Error handling
│   │   └── upload.js        # Multer configuration
│   ├── models/
│   │   ├── Admin.js         # Admin user model
│   │   ├── Vendor.js        # Vendor model
│   │   ├── Event.js         # Event model
│   │   └── HomepageContent.js # Content model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── vendors.js       # Vendor CRUD routes
│   │   ├── events.js        # Event CRUD routes
│   │   └── homepage.js      # Content management routes
│   ├── uploads/             # Uploaded images storage
│   ├── .env.example         # Environment variables template
│   ├── package.json
│   └── server.js            # Express server
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.tsx
    │   │   ├── Footer.tsx
    │   │   ├── ProtectedRoute.tsx
    │   │   └── home/        # Homepage sections
    │   ├── context/
    │   │   └── AuthContext.tsx # Authentication state
    │   ├── pages/
    │   │   ├── HomePage.tsx
    │   │   ├── AdminLogin.tsx
    │   │   ├── AdminLayout.tsx
    │   │   ├── AdminDashboard.tsx
    │   │   ├── AdminEvents.tsx
    │   │   ├── AdminVendors.tsx
    │   │   └── AdminContent.tsx
    │   ├── utils/
    │   │   └── api.ts       # API service layer
    │   ├── App.tsx          # Main app with routing
    │   └── index.css        # Tailwind + custom styles
    ├── tailwind.config.js   # Tailwind theme
    ├── postcss.config.js
    └── package.json
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/wedding-planner
   JWT_SECRET=your_secure_random_secret_key
   ADMIN_EMAIL=admin@weddingplanner.com
   ADMIN_PASSWORD=admin123
   ```

5. Start MongoDB (if running locally)

6. Start the backend server:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## Default Admin Credentials

After first run, the backend will seed a default admin account:
- **Email:** admin@weddingplanner.com
- **Password:** admin123

**⚠️ Change these credentials immediately after first login!**

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/verify` - Verify JWT token

### Vendors
- `GET /api/vendors` - Get public vendor list (name + category only)
- `GET /api/vendors/admin` - Get all vendors (protected)
- `POST /api/vendors` - Create vendor (protected)
- `PUT /api/vendors/:id` - Update vendor (protected)
- `DELETE /api/vendors/:id` - Delete vendor (protected)

### Events
- `GET /api/events` - Get all published events
- `GET /api/events/featured` - Get featured events
- `GET /api/events/admin/all` - Get all events (protected)
- `POST /api/events` - Create event with images (protected)
- `PUT /api/events/:id` - Update event (protected)
- `DELETE /api/events/:id` - Delete event (protected)

### Homepage Content
- `GET /api/homepage` - Get all homepage content
- `GET /api/homepage/:section` - Get specific section
- `PUT /api/homepage/:section` - Update section (protected)

## Design System

### Color Palette (Vintage Pastel)
- **Blush Pink:** `vintage-pink-*`
- **Sage Green:** `vintage-sage-*`
- **Lavender:** `vintage-lavender-*`
- **Cream:** `vintage-cream-*`

### Typography
- **Display:** Cormorant Garamond
- **Headings:** Playfair Display
- **Body:** Inter

### Components
- Rounded cards with soft shadows
- Smooth fade-in animations on scroll
- Mobile-first responsive design
- Elegant hover effects

## Development Notes

- All admin routes are protected with JWT authentication
- Images are stored locally in `backend/uploads/`
- Frontend uses Axios for API calls with interceptors
- Mobile-responsive navigation with hamburger menu
- Scroll animations using Intersection Observer

## Production Deployment

1. Set `NODE_ENV=production` in backend `.env`
2. Update `MONGODB_URI` to production database
3. Change JWT secret to a strong random value
4. Update `VITE_API_URL` to production backend URL
5. Build frontend: `npm run build`
6. Serve frontend build folder with a web server
7. Run backend with process manager (PM2)

## License

Private project - All rights reserved.

---

**Made with ❤️ for creating beautiful wedding memories**
