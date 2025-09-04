# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a full-stack e-commerce website for a t-shirt business built with Node.js, Express, MongoDB, and vanilla JavaScript. The application provides product management, user authentication, shopping cart functionality, order processing, and analytics tracking.

## Architecture

### Backend Architecture
- **Single Server Architecture**: All backend logic is contained in `backend/server.js` (~360 lines)
- **Embedded Routes**: API routes are defined directly in the main server file rather than separate route modules
- **Inline Middleware**: Authentication and analytics tracking middleware are defined within the server file
- **Mongoose Models**: Database models are in separate files under `backend/models/`

### Frontend Architecture
- **Vanilla JavaScript**: No framework used, organized into modular classes
- **Manager Pattern**: Each major feature has its own manager class:
  - `AuthManager` (auth.js) - Authentication and user management
  - `AdminManager` (admin.js) - Admin dashboard functionality  
  - `CartManager` (cart.js) - Shopping cart operations
  - Main app logic in `app.js` - Product display and core functionality
- **Modal-Based UI**: Authentication, cart, and checkout use modal overlays
- **LocalStorage**: Client-side storage for auth tokens and cart data

### Database Schema
- **User**: Authentication with admin flag support
- **Product**: T-shirt designs with images, pricing, sizes, colors, and metadata
- **Order**: Complete order processing with customer info and status tracking
- **Analytics**: Visitor tracking with IP, user agent, and page data

## Common Development Commands

### Project Setup
```bash
# Install all dependencies
npm run install-all

# Set up environment variables (create .env from .env.example)
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### Development
```bash
# Start development server with auto-restart
npm run dev

# Start production server
npm start

# Install new dependencies
npm install <package-name>
```

### Database Operations
```bash
# Ensure MongoDB is running locally
# Windows: net start MongoDB
# macOS/Linux: sudo systemctl start mongod

# Connect to MongoDB shell for manual operations
mongo mongodb://localhost:27017/tshirt-business
```

### File Management
```bash
# Check uploads directory structure
ls -la uploads/designs/

# Clear uploaded design files (if needed during development)
rm uploads/designs/*
```

## Key Development Patterns

### API Authentication
All protected routes use JWT Bearer token authentication:
```javascript
headers: {
    'Authorization': `Bearer ${token}`
}
```

### Error Handling
- Backend: Consistent try-catch blocks with JSON error responses
- Frontend: Toast notifications for user feedback via `showToast(message, type)`

### File Upload Pattern
- Uses multer with diskStorage for image uploads
- 5MB limit with image type validation
- Unique filename generation using UUID and timestamp
- Images served from `/uploads` static route

### Admin Access Control
- Admin routes check `req.user.isAdmin` after token verification
- Frontend checks admin status for UI rendering
- Admin dashboard toggles based on user permissions

## Environment Variables

Required environment variables in `.env`:
- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT token signing
- `NODE_ENV` - Environment (development/production)

## Database Considerations

### User Management
- First admin user must be created manually in database with `isAdmin: true`
- Users can be regular users or admins (affects available features)

### Product Management
- Products are soft-deleted (isActive flag) rather than hard-deleted
- Image files remain on disk even when products are deactivated

### Order Processing
- Orders auto-generate unique order numbers with format `TS{YYMMDD}{NNNN}`
- Order status progression: pending → confirmed → processing → shipped → delivered
- Orders cannot be deleted, only status updated

### Analytics
- All routes automatically tracked via middleware
- Analytics data accumulates indefinitely (no automatic cleanup)
- IP-based unique visitor tracking

## Frontend State Management

### Authentication State
- JWT token stored in localStorage as 'authToken'
- User data stored in localStorage as 'user'
- Auth state checked on page load and token expiration

### Cart State  
- Shopping cart stored in localStorage as 'shopping_cart'
- Persists across browser sessions
- Cart items include product ID, size, color, quantity, and cached product info

### UI State
- Modals controlled via display style (show/hide)
- Loading states managed with overlay element
- Toast notifications auto-dismiss after 4 seconds

## Security Considerations

### Input Validation
- File uploads restricted to image types only
- Rate limiting applied to all routes (100 requests per 15 minutes)
- Password hashing with bcryptjs (12 rounds)
- Helmet.js for security headers

### Authentication Security
- JWT tokens expire in 24 hours
- No refresh token implementation (users must re-login)
- Admin status validated on both client and server

## Deployment Notes

### Production Checklist
- Set strong JWT_SECRET in production environment
- Configure MongoDB Atlas or production database
- Set NODE_ENV=production
- Use process manager like PM2
- Configure reverse proxy (Nginx recommended)
- Set up SSL/TLS certificates
- Configure file upload limits based on server capacity

### Static File Serving
- Frontend files served from `/frontend` directory
- Uploaded images served from `/uploads` directory
- No CDN integration (files served directly from Express)

## Troubleshooting Common Issues

### MongoDB Connection Issues
- Verify MongoDB service is running
- Check MONGODB_URI format in .env file
- Ensure database user has proper permissions

### File Upload Issues
- Check `uploads/designs/` directory exists and is writable
- Verify image file size is under 5MB limit
- Confirm file type is supported (jpeg, jpg, png, gif, svg)

### Authentication Problems
- Clear localStorage data if tokens are corrupted
- Verify JWT_SECRET matches between sessions
- Check token expiration (24-hour limit)

### Cart/Order Issues
- Clear localStorage 'shopping_cart' if cart state is corrupted
- Verify product data exists before adding to cart
- Check network connectivity for order submission

## Code Organization Guidelines

When making changes to this codebase:

1. **Backend Routes**: Add new API routes directly to `backend/server.js` following existing patterns
2. **Database Models**: Create new Mongoose models in `backend/models/` directory
3. **Frontend Features**: Create new manager classes for major features, add utility functions to existing files for minor features
4. **Authentication**: Use existing `authenticateToken` middleware for protected routes
5. **Error Handling**: Follow existing patterns with try-catch blocks and consistent JSON responses
6. **File Uploads**: Extend existing multer configuration rather than creating new upload handlers
