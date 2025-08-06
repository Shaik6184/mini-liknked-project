# 🚀 Deployment Guide

This guide will help you deploy your LinkedIn Community Platform to various cloud platforms.

## 📋 Prerequisites

Before deploying, ensure you have:

1. **GitHub Account** - For version control
2. **MongoDB Atlas Account** - For database
3. **Vercel Account** (recommended) - For hosting
4. **Environment Variables Ready** - See configuration section

## 🔧 Environment Setup

### 1. MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/atlas](https://mongodb.com/atlas)
   - Sign up for a free account

2. **Create Database Cluster**
   - Create a new cluster (free tier is fine)
   - Choose your preferred region
   - Wait for cluster to be ready

3. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

### 2. Environment Variables

Create these environment variables for your deployment:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/linkedin-community?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=production
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

#### Step 1: Prepare Your Code

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Ensure your repository structure is correct**
   ```
   your-repo/
   ├── server/
   │   ├── src/
   │   ├── package.json
   │   └── vercel.json
   ├── client/
   │   ├── src/
   │   ├── package.json
   │   └── vercel.json
   └── README.md
   ```

#### Step 2: Deploy Backend

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub

2. **Import Repository**
   - Click "New Project"
   - Import your GitHub repository
   - Select the `server` directory as the root

3. **Configure Backend**
   - **Framework Preset**: Node.js
   - **Root Directory**: `server`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

4. **Set Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add:
     - `MONGODB_URI` = your MongoDB connection string
     - `JWT_SECRET` = your secret key
     - `NODE_ENV` = production

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Note your backend URL (e.g., `https://your-server.vercel.app`)

#### Step 3: Deploy Frontend

1. **Create New Project**
   - In Vercel, create another project
   - Import the same repository
   - Select the `client` directory as the root

2. **Configure Frontend**
   - **Framework Preset**: Create React App
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

3. **Set Environment Variables**
   - Add `REACT_APP_API_URL` = your backend URL
   - Example: `https://your-server.vercel.app`

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your frontend will be available at `https://your-client.vercel.app`

### Option 2: Netlify

#### Frontend Deployment

1. **Build Locally**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `build` folder
   - Or connect your GitHub repository

3. **Configure Environment**
   - Go to Site Settings → Environment Variables
   - Add `REACT_APP_API_URL` = your backend URL

### Option 3: Railway

#### Full Stack Deployment

1. **Connect to Railway**
   - Go to [railway.app](https://railway.app)
   - Sign in with GitHub
   - Create new project

2. **Deploy Backend**
   - Connect your repository
   - Set root directory to `server`
   - Add environment variables
   - Deploy

3. **Deploy Frontend**
   - Create another service
   - Set root directory to `client`
   - Configure build settings

## 🔍 Post-Deployment Verification

### 1. Test Your Backend

```bash
# Test health endpoint
curl https://your-backend-url.vercel.app/api/health

# Expected response:
{
  "status": "OK",
  "message": "LinkedIn Community API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. Test Your Frontend

1. **Open your frontend URL**
2. **Register a new account**
3. **Create a post**
4. **Verify all features work**

### 3. Check Database Connection

1. **Go to MongoDB Atlas**
2. **Check your cluster**
3. **Verify data is being created**

## 🛠️ Troubleshooting

### Common Issues

#### 1. CORS Errors
**Problem**: Frontend can't connect to backend
**Solution**: 
- Ensure backend CORS is configured correctly
- Check that frontend URL is in allowed origins

#### 2. MongoDB Connection Failed
**Problem**: Backend can't connect to database
**Solution**:
- Verify MongoDB URI is correct
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes `0.0.0.0/0`

#### 3. Build Failures
**Problem**: Deployment fails during build
**Solution**:
- Check all dependencies are in package.json
- Verify TypeScript compilation
- Check for syntax errors

#### 4. Environment Variables Not Working
**Problem**: App can't access environment variables
**Solution**:
- Verify variables are set in deployment platform
- Check variable names match exactly
- Restart deployment after adding variables

### Debug Commands

```bash
# Test backend locally
cd server
npm run build
npm start

# Test frontend locally
cd client
npm run build
npm start

# Check environment variables
echo $MONGODB_URI
echo $JWT_SECRET
```

## 📊 Monitoring

### 1. Vercel Analytics
- Go to your project dashboard
- Check "Analytics" tab
- Monitor performance and errors

### 2. MongoDB Atlas Monitoring
- Check cluster performance
- Monitor database connections
- Review query performance

### 3. Error Tracking
- Check deployment logs
- Monitor API responses
- Track user feedback

## 🔒 Security Checklist

- [ ] JWT_SECRET is strong and unique
- [ ] MongoDB password is secure
- [ ] CORS is properly configured
- [ ] Environment variables are set
- [ ] HTTPS is enabled
- [ ] No sensitive data in code

## 🎉 Success!

Once deployed, your LinkedIn Community Platform will be live at:
- **Frontend**: `https://your-app-name.vercel.app`
- **Backend API**: `https://your-server-name.vercel.app`

### Next Steps

1. **Test all features**
2. **Share with users**
3. **Monitor performance**
4. **Gather feedback**
5. **Iterate and improve**

## 📞 Support

If you encounter issues:

1. **Check the logs** in your deployment platform
2. **Verify environment variables** are set correctly
3. **Test locally** to isolate issues
4. **Check MongoDB Atlas** connection
5. **Review this guide** for common solutions

Your LinkedIn Community Platform is now ready for production use! 🚀 