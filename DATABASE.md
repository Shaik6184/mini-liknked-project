# Database Documentation

## 📊 MongoDB Database Structure

This project uses **MongoDB** as the database with **Mongoose ODM** for object modeling.

### 🗄️ Database Configuration

**Database Name**: `linkedin-community`  
**Connection String**: `mongodb+srv://Shaik@6184:password@cluster0.2y6fb7l.mongodb.net/linkedin-community?retryWrites=true&w=majority&appName=Cluster0`

### 📋 Collections

The database contains **2 main collections**:

## 1. Users Collection

### Schema Structure
```javascript
{
  _id: ObjectId,           // Auto-generated unique identifier
  name: String,            // User's full name (2-50 characters)
  email: String,           // Unique email address
  password: String,        // Hashed password (bcrypt)
  bio: String,             // User bio (max 500 characters)
  createdAt: Date,         // Account creation timestamp
  updatedAt: Date          // Last update timestamp
}
```

### Field Details

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `name` | String | ✅ | 2-50 chars, trimmed | User's full name |
| `email` | String | ✅ | Unique, valid email format | User's email address |
| `password` | String | ✅ | Min 6 chars, hashed | Encrypted password |
| `bio` | String | ❌ | Max 500 chars | Optional user bio |
| `createdAt` | Date | Auto | - | Account creation time |
| `updatedAt` | Date | Auto | - | Last modification time |

### Example User Document
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK8y",
  "bio": "Full-stack developer passionate about creating amazing web applications.",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## 2. Posts Collection

### Schema Structure
```javascript
{
  _id: ObjectId,           // Auto-generated unique identifier
  content: String,         // Post content (1-1000 characters)
  author: ObjectId,        // Reference to User document
  createdAt: Date,         // Post creation timestamp
  updatedAt: Date          // Last update timestamp
}
```

### Field Details

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `content` | String | ✅ | 1-1000 chars, trimmed | Post text content |
| `author` | ObjectId | ✅ | Valid User reference | Reference to user who created the post |
| `createdAt` | Date | Auto | - | Post creation time |
| `updatedAt` | Date | Auto | - | Last modification time |

### Example Post Document
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "content": "Just finished building an amazing LinkedIn-like community platform! The tech stack includes React, Node.js, and MongoDB. What do you think?",
  "author": "507f1f77bcf86cd799439011",
  "createdAt": "2024-01-15T11:00:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

## 🔗 Relationships

### One-to-Many: User → Posts
- **One user** can have **many posts**
- **Each post** belongs to **one user**
- Relationship maintained via `author` field in Posts collection

### Database Indexes
```javascript
// Posts collection index for better performance
postSchema.index({ author: 1, createdAt: -1 });
```

This index optimizes queries for:
- Finding posts by user (author)
- Sorting posts by creation date (newest first)

## 🔐 Security Features

### Password Hashing
- Passwords are hashed using **bcryptjs**
- **Salt rounds**: 12 (high security)
- **Pre-save middleware**: Automatically hashes passwords before saving

### Data Validation
- **Server-side validation** using express-validator
- **Schema-level validation** using Mongoose
- **Email format validation** using regex
- **Character limits** enforced at database level

## 📊 Database Operations

### Common Queries

#### Get All Posts with Author Info
```javascript
Post.find()
  .populate('author', 'name email')
  .sort({ createdAt: -1 })
  .limit(50)
```

#### Get User with Post Count
```javascript
const user = await User.findById(userId).select('-password');
const postsCount = await Post.countDocuments({ author: userId });
```

#### Get Posts by User
```javascript
Post.find({ author: userId })
  .populate('author', 'name email')
  .sort({ createdAt: -1 })
```

## 🚀 Setup Instructions

### 1. Install MongoDB
```bash
# Ubuntu/Debian
sudo apt-get install mongodb

# macOS (using Homebrew)
brew install mongodb-community

# Windows
# Download from https://www.mongodb.com/try/download/community
```

### 2. Start MongoDB Service
```bash
# Ubuntu/Debian
sudo systemctl start mongodb

# macOS
brew services start mongodb-community

# Windows
# Start MongoDB service from Services
```

### 3. Create Database
The database will be created automatically when the application first connects.

### 4. Environment Configuration
Create `.env` file in `backend/` directory:
```env
MONGODB_URI=mongodb+srv://shaiksajid:<db_password>@cluster0.2y6fb7l.mongodb.net/linkedin-community?retryWrites=true&w=majority&appName=Cluster0
```

**Important**: Replace `<db_password>` with your actual MongoDB Atlas password.

## 📈 Performance Optimizations

1. **Indexed Fields**: Author and creation date for fast post queries
2. **Selective Population**: Only load necessary user fields when populating
3. **Pagination**: Limit results to prevent memory issues
4. **Lean Queries**: Use `.lean()` for read-only operations

## 🔍 Database Monitoring

### MongoDB Compass
Use MongoDB Compass (GUI) to monitor your database:
1. Download from https://www.mongodb.com/try/download/compass
2. Connect to: `mongodb://localhost:27017`
3. Navigate to `linkedin-community` database

### Command Line
```bash
# Connect to MongoDB shell
mongosh

# Switch to database
use linkedin-community

# View collections
show collections

# View documents
db.users.find()
db.posts.find()
```

## 🛠️ Backup and Restore

### Backup Database
```bash
mongodump --db linkedin-community --out ./backup
```

### Restore Database
```bash
mongorestore --db linkedin-community ./backup/linkedin-community
```

---

This database structure provides a solid foundation for the LinkedIn-like community platform with proper relationships, security, and performance optimizations. 