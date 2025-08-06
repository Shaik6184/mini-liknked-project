# Vercel Deployment Guide

## Pre-deployment Setup

### 1. Environment Variables
Before deploying, you need to set up environment variables in Vercel:

1. Go to your Vercel dashboard
2. Select your project
3. Go to Settings > Environment Variables
4. Add the following variables:

```
MONGODB_URI=mongodb+srv://shaiksajid:Shaik6184@cluster0.2y6fb7l.mongodb.net/linkedin-community?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=production
PORT=5000
```

### 2. Build Configuration
The project is configured with:
- Root `vercel.json` for monorepo deployment
- Server builds to `dist/` directory
- Client builds to `build/` directory
- API routes prefixed with `/api/`

### 3. Deployment Steps

#### Option 1: Deploy via Vercel CLI
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
npm run deploy
```

#### Option 2: Deploy via Git Integration
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Vercel
3. Vercel will automatically deploy on every push to main branch

### 4. Project Structure
```
├── vercel.json (root configuration)
├── server/
│   ├── vercel.json (server-specific config)
│   ├── package.json
│   └── src/
├── client/
│   ├── vercel.json (client-specific config)
│   ├── package.json
│   └── src/
```

### 5. API Endpoints
After deployment, your API will be available at:
- `https://your-domain.vercel.app/api/*`

Your frontend will be served from:
- `https://your-domain.vercel.app/`

### 6. Troubleshooting

#### Common Issues:
1. **Build Failures**: Check build logs in Vercel dashboard
2. **Environment Variables**: Ensure all required env vars are set
3. **API Routes**: Make sure API calls use correct base URL
4. **Database Connection**: Verify MongoDB URI is correct and accessible

#### Build Commands:
- Server: `npm run build` (compiles TypeScript to JavaScript)
- Client: `npm run build` (creates optimized React build)

### 7. Post-Deployment
1. Test all API endpoints
2. Verify frontend functionality
3. Check database connections
4. Monitor deployment logs for any issues

## Security Notes
- Change JWT_SECRET to a secure random string
- Use environment variables for all sensitive data
- Enable CORS properly for your domain
- Consider rate limiting for production use
