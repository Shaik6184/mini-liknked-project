# MongoDB Atlas Setup Guide

## 🗄️ Setting Up MongoDB Atlas for LinkedIn Community Platform

### Step 1: MongoDB Atlas Configuration

1. **Access Your MongoDB Atlas Cluster**
   - Go to [MongoDB Atlas](https://cloud.mongodb.com)
   - Sign in with your credentials
   - Navigate to your cluster: `Cluster0`

2. **Database Access**
   - Go to **Database Access** in the left sidebar
   - Ensure your user `shaiksajid` has the necessary permissions
   - Recommended role: **Atlas admin** or **Read and write to any database**

3. **Network Access**
   - Go to **Network Access** in the left sidebar
   - Add your IP address or use `0.0.0.0/0` for development (allows all IPs)
   - For production, add specific IP addresses only

### Step 2: Environment Configuration

1. **Create Backend Environment File**
   ```bash
   cd backend
   cp env.example .env
   ```

2. **Update the .env File**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://shaiksajid:Shaik@6184@cluster0.2y6fb7l.mongodb.net/linkedin-community?retryWrites=true&w=majority&appName=Cluster0
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

   **Note**: The password is already configured in the connection string.

### Step 3: Database Setup

1. **Install Dependencies**
   ```bash
   npm run install-all
   ```

2. **Initialize Database with Sample Data**
   ```bash
   node database-setup.js
   ```

   This will:
   - Connect to your MongoDB Atlas cluster
   - Create the `linkedin-community` database
   - Create sample users and posts
   - Display connection status and sample data

### Step 4: Verify Connection

1. **Test Database Connection**
   ```bash
   cd backend
   npm run dev
   ```

   You should see:
   ```
   🚀 Server running on port 5000
   📊 Environment: development
   ✅ MongoDB connected successfully
   ```

2. **Check MongoDB Atlas Dashboard**
   - Go to your MongoDB Atlas dashboard
   - Click on **Browse Collections**
   - You should see the `linkedin-community` database with `users` and `posts` collections

### Step 5: Start the Application

1. **Run Both Frontend and Backend**
   ```bash
   npm run dev
   ```

2. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### 🔍 Monitoring Your Database

#### MongoDB Atlas Dashboard
- **Real-time Monitoring**: View database performance, connections, and operations
- **Collections**: Browse and manage your data
- **Logs**: Monitor database activities and errors

#### Sample Data Verification
After running `database-setup.js`, you should see:

**Users Collection:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "bio": "Full-stack developer passionate about creating amazing web applications.",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Posts Collection:**
```json
{
  "_id": "...",
  "content": "Just finished building an amazing LinkedIn-like community platform!",
  "author": "user_id_here",
  "createdAt": "2024-01-15T11:00:00.000Z"
}
```

### 🔑 Sample Login Credentials

After running the setup script, you can login with:

```
Email: Shaik@6184
Password: password123

Email: jane.smith@example.com
Password: password123

Email: mike.johnson@example.com
Password: password123
```

### 🛠️ Troubleshooting

#### Connection Issues
1. **Check Network Access**: Ensure your IP is whitelisted in MongoDB Atlas
2. **Verify Credentials**: Double-check username and password in connection string
3. **Database Name**: Ensure the database name is correct in the URI

#### Common Errors
- **Authentication Failed**: Check username/password
- **Network Timeout**: Check network access settings
- **Database Not Found**: Database will be created automatically on first connection

### 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env` files to version control
2. **Strong Passwords**: Use strong, unique passwords for database access
3. **Network Security**: Restrict IP access in production
4. **Regular Backups**: Enable automated backups in MongoDB Atlas

### 📊 Database Performance

MongoDB Atlas provides:
- **Automatic Scaling**: Handles traffic spikes automatically
- **Global Distribution**: Deploy databases closer to your users
- **Real-time Monitoring**: Track performance metrics
- **Automated Backups**: Point-in-time recovery

---

Your LinkedIn Community Platform is now connected to MongoDB Atlas! 🎉

The database will automatically scale with your application and provides enterprise-grade reliability and security. 