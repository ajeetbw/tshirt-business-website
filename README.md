# T-Shirt Business Website

A comprehensive, fully-functional e-commerce website for a t-shirt business with design management, sales functionality, and visitor analytics.

## 🌟 Features

### Core Functionality
- **Product Management**: Upload and manage t-shirt designs
- **E-commerce**: Complete shopping cart and checkout system
- **User Authentication**: Login/register system with JWT tokens
- **Admin Dashboard**: Comprehensive admin panel for managing products, orders, and analytics
- **Visitor Analytics**: Track page views, unique visitors, and user behavior
- **Responsive Design**: Mobile-friendly design that works on all devices

### Technical Features
- **File Upload**: Secure image upload with validation (PNG, JPG, GIF, SVG)
- **Database Integration**: MongoDB with Mongoose ODM
- **RESTful API**: Clean API architecture with Express.js
- **Security**: Rate limiting, input validation, and secure headers
- **Order Management**: Complete order processing with status tracking

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tshirt-business-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/tshirt-business
   JWT_SECRET=your-super-secret-jwt-key
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Access the website**
   Open your browser and go to `http://localhost:3000`

## 📁 Project Structure

```
tshirt-business-website/
├── backend/                 # Backend server files
│   ├── models/             # Database models
│   │   ├── User.js         # User model
│   │   ├── Product.js      # Product model
│   │   ├── Order.js        # Order model
│   │   └── Analytics.js    # Analytics model
│   ├── routes/             # API routes (integrated in server.js)
│   ├── middleware/         # Custom middleware
│   ├── config/            # Configuration files
│   └── server.js          # Main server file
├── frontend/               # Frontend files
│   ├── css/               # Stylesheets
│   │   └── style.css      # Main stylesheet
│   ├── js/                # JavaScript files
│   │   ├── app.js         # Main application logic
│   │   ├── auth.js        # Authentication handling
│   │   ├── cart.js        # Shopping cart functionality
│   │   ├── admin.js       # Admin dashboard
│   │   └── analytics.js   # Analytics tracking
│   ├── images/            # Static images
│   └── index.html         # Main HTML file
├── uploads/               # User uploaded files
│   └── designs/           # Design images
├── package.json           # Dependencies and scripts
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore file
└── README.md             # This file
```

## 🎯 Usage Guide

### For Customers

1. **Browse Products**: View available t-shirt designs in the Products section
2. **Add to Cart**: Select size and color, then add items to your shopping cart
3. **Checkout**: Complete your order with shipping information
4. **Track Orders**: Check order status (coming soon)

### For Designers/Admins

1. **Register/Login**: Create an account or login to existing account
2. **Upload Designs**: Use the "Upload Design" section to add new t-shirt designs
3. **Manage Products**: Access admin dashboard to manage products and orders
4. **View Analytics**: Monitor website traffic and user behavior

### Admin Features

1. **Access Admin Dashboard**: Login with admin account and click "Admin" button
2. **Analytics Tab**: View visitor statistics, popular pages, and traffic data
3. **Products Tab**: Manage all products, hide/show or delete items
4. **Orders Tab**: View and update order statuses

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all active products
- `GET /api/products/:id` - Get single product
- `POST /api/designs/upload` - Upload new design (requires auth)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/admin/orders` - Get all orders (admin only)
- `PUT /api/admin/orders/:id` - Update order status (admin only)

### Admin
- `DELETE /api/admin/products/:id` - Delete product (admin only)
- `GET /api/analytics` - Get analytics data (admin only)

## 🛠️ Development

### Available Scripts

```bash
# Install dependencies
npm install

# Start development server with auto-reload
npm run dev

# Start production server
npm start

# Install all dependencies (including backend)
npm run install-all
```

### Database Models

#### User Model
- Username, email, password
- Admin flag for administrative access
- Created date and active status

#### Product Model
- Title, description, price, category
- Image URL, sizes, colors, tags
- Upload tracking and status management

#### Order Model
- Customer information and shipping address
- Order items with product details
- Order status tracking and payment information

#### Analytics Model
- Visitor tracking with IP and user agent
- Page views and timestamp data
- Session tracking for user behavior analysis

## 🎨 Customization

### Styling
- Edit `frontend/css/style.css` for visual customization
- Modify color scheme by updating CSS variables
- Add new components following the existing structure

### Features
- Add new API endpoints in `backend/server.js`
- Extend frontend functionality in respective JS files
- Create new database models as needed

### Configuration
- Update environment variables in `.env` file
- Modify server settings in `backend/server.js`
- Adjust file upload limits and validation rules

## 🚀 Deployment

### Local Development
The website is ready to run locally with the instructions above.

### Production Deployment

1. **Environment Setup**
   ```bash
   NODE_ENV=production
   MONGODB_URI=your-production-mongodb-uri
   JWT_SECRET=strong-production-secret
   ```

2. **Process Manager** (recommended)
   ```bash
   npm install -g pm2
   pm2 start backend/server.js --name "tshirt-website"
   ```

3. **Web Server** (Nginx configuration example)
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

### Cloud Platforms
- **Heroku**: Ready for deployment with included `package.json` scripts
- **Vercel**: Configure for serverless deployment
- **DigitalOcean**: Use droplet with Node.js environment
- **AWS**: Deploy on EC2 or use Elastic Beanstalk

## 📊 Analytics Features

The website includes comprehensive analytics tracking:

- **Page Views**: Track visits to different sections
- **User Behavior**: Monitor clicks, scrolling, and interactions
- **E-commerce Events**: Track cart additions, purchases, and product views
- **Session Tracking**: Understand user journey and engagement
- **Admin Dashboard**: Visual analytics interface for administrators

## 🔒 Security Features

- **Input Validation**: All user inputs are validated and sanitized
- **Rate Limiting**: API endpoints are protected against abuse
- **File Upload Security**: Image validation and secure file handling
- **JWT Authentication**: Secure token-based authentication
- **Environment Variables**: Sensitive data stored securely

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

If you have any questions or need help with setup, please feel free to:

1. Check the troubleshooting section below
2. Open an issue in the repository
3. Contact the development team

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - Verify database permissions

2. **File Upload Not Working**
   - Check uploads directory permissions
   - Verify MAX_FILE_SIZE setting
   - Ensure proper image file formats

3. **Authentication Issues**
   - Verify JWT_SECRET is set
   - Check token expiration settings
   - Clear browser local storage if needed

4. **Port Already in Use**
   - Change PORT in .env file
   - Kill existing processes on the port
   - Use `netstat` to identify conflicting processes

### Development Tips

- Use browser developer tools for debugging frontend issues
- Check server console for backend error messages
- Monitor MongoDB logs for database-related issues
- Use Postman or similar tools for API testing

---

## 🎉 Getting Started with Your T-Shirt Business

Your website is now ready! Here's what you can do:

1. **Create an Admin Account**: Register and manually set `isAdmin: true` in the database
2. **Upload Your First Designs**: Use the upload feature to add your t-shirt designs
3. **Customize the Branding**: Update colors, logos, and text to match your brand
4. **Set Up Payment Processing**: Integrate with Stripe or PayPal for real payments
5. **Configure Email Notifications**: Set up order confirmation emails
6. **Launch Your Business**: Share your website and start selling!

Good luck with your t-shirt business! 🎨👕

---

*This website was built with modern web technologies and follows best practices for security, performance, and user experience.*
