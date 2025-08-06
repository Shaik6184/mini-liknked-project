# LinkedIn Community Platform

A full-stack LinkedIn-like social networking platform built with React, TypeScript, Express.js, and MongoDB.

## 🚀 Features

- **User Authentication**: Register, login, and profile management
- **Post Creation**: Create and share professional posts
- **LinkedIn-like UI**: Professional design with sidebar navigation
- **Real-time Updates**: Dynamic post feed with engagement features
- **Responsive Design**: Works on desktop and mobile devices
- **Modern Tech Stack**: React, TypeScript, Express.js, MongoDB

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **React Hot Toast** for notifications
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **CORS** for cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd linkedin-community-platform
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Environment Setup**
   
   Create `.env` file in the server directory:
   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/linkedin-community?retryWrites=true&w=majority
   JWT_SECRET=your-secret-key
   NODE_ENV=development
   ```

4. **Database Setup**
   ```bash
   npm run db-setup
   ```

5. **Start Development Servers**
   ```bash
   # Start both server and client
   npm run dev
   
   # Or start individually:
   # Server only
   npm run server
   
   # Client only
   npm run client
   ```

## 🌐 Deployment

### Option 1: Vercel (Recommended)

#### Backend Deployment
1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Connect your GitHub repository
   - Deploy the `server` directory
   - Set environment variables in Vercel dashboard:
     - `MONGODB_URI`
     - `JWT_SECRET`
     - `NODE_ENV=production`

#### Frontend Deployment
1. **Deploy to Vercel**
   - Deploy the `client` directory
   - Vercel will automatically detect React app

### Option 2: Netlify

#### Frontend Deployment
1. **Build the project**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `build` folder to Netlify
   - Or connect your GitHub repository

### Option 3: Railway

#### Full Stack Deployment
1. **Connect to Railway**
   - Go to [railway.app](https://railway.app)
   - Connect your GitHub repository
   - Set environment variables
   - Deploy

## 🔧 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your-secret-key-here
NODE_ENV=production
PORT=5000
```

### Frontend
The frontend automatically detects the environment and uses the appropriate API URL.

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Users
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update user profile

## 🎨 Features

### LinkedIn-like Interface
- **Three-column layout**: Profile sidebar, main feed, news sidebar
- **Professional design**: Clean, modern UI with LinkedIn colors
- **Engagement features**: Like, comment, repost, save buttons
- **Network stats**: Connections, followers, profile views
- **Job recommendations**: Personalized job suggestions
- **Trending topics**: Industry hashtags and news

### User Experience
- **Responsive design**: Works on all devices
- **Real-time updates**: Dynamic post feed
- **Toast notifications**: User feedback for actions
- **Loading states**: Smooth user experience
- **Error handling**: Graceful error messages

## 🚀 Quick Start

1. **Clone and install**
   ```bash
   git clone <repository-url>
   cd linkedin-community-platform
   npm install
   ```

2. **Set up environment**
   ```bash
   cd server
   # Create .env file with your MongoDB URI and JWT secret
   ```

3. **Initialize database**
   ```bash
   npm run db-setup
   ```

4. **Start development**
   ```bash
   npm run dev
   ```

5. **Open browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## 📊 Sample Data

The database setup creates sample users and posts:

### Users
- **Shaik Sajid** (shaik@6184) - password123
- **Jane Smith** (jane.smith@example.com) - password123
- **Mike Johnson** (mike.johnson@example.com) - password123

### Features
- Professional posts about tech and development
- LinkedIn-style engagement metrics
- Network statistics and trending topics

## 🔒 Security

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: Bcrypt for password security
- **CORS Protection**: Configured for production
- **Input Validation**: Server-side validation
- **Environment Variables**: Secure configuration

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev          # Start both server and client
npm run server       # Start server only
npm run client       # Start client only

# Database
npm run db-setup     # Initialize database with sample data

# Build
npm run build        # Build server for production
cd client && npm run build  # Build client for production
```

### Project Structure
```
linkedin-community-platform/
├── server/                 # Backend API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── middleware/    # Auth middleware
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   └── index.ts       # Server entry point
│   └── package.json
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   └── App.tsx        # Main app component
│   └── package.json
└── package.json           # Root package.json
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the console for error messages
2. Verify your MongoDB connection
3. Ensure all environment variables are set
4. Check that all dependencies are installed

## 🎉 Deployment Success

After deployment, your LinkedIn Community Platform will be available at:
- **Frontend**: https://your-app-name.vercel.app
- **Backend API**: https://your-server-name.vercel.app

The platform includes all LinkedIn-like features and is ready for production use! 