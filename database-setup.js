#!/usr/bin/env node

// Use mongoose from the server directory
const path = require('path');
const serverPath = path.join(__dirname, 'server');
const mongoose = require(path.join(serverPath, 'node_modules', 'mongoose'));
const bcrypt = require(path.join(serverPath, 'node_modules', 'bcryptjs'));

// Database connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://shaiksajid:Shaik%406184@cluster0.2y6fb7l.mongodb.net/linkedin-community?retryWrites=true&w=majority&appName=Cluster0';

// User Schema (simplified for setup)
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  bio: { type: String, default: '', maxlength: 500 }
}, { timestamps: true });

// Post Schema (simplified for setup)
const postSchema = new mongoose.Schema({
  content: { type: String, required: true, trim: true, maxlength: 1000 },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// Create models
const User = mongoose.model('User', userSchema);
const Post = mongoose.model('Post', postSchema);

async function setupDatabase() {
  console.log('🗄️  Setting up LinkedIn Community Database...\n');

  try {
    // Connect to MongoDB
    console.log('📡 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully!\n');

    // Clear existing data (optional - for fresh start)
    console.log('🧹 Clearing existing data...');
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('✅ Database cleared\n');

    // Create sample users
    console.log('👥 Creating sample users...');
    
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const users = await User.create([
      {
        name: 'Shaik Sajid',
        email: 'Shaik@6184',
        password: hashedPassword,
        bio: 'Full-stack developer passionate about creating amazing web applications.'
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: hashedPassword,
        bio: 'UI/UX designer with 5+ years of experience in creating beautiful user interfaces.'
      },
      {
        name: 'Mike Johnson',
        email: 'mike.johnson@example.com',
        password: hashedPassword,
        bio: 'Backend developer specializing in Node.js and MongoDB.'
      }
    ]);

    console.log(`✅ Created ${users.length} sample users\n`);

    // Create sample posts
    console.log('📝 Creating sample posts...');
    
    const posts = await Post.create([
      {
        content: 'Just finished building an amazing LinkedIn-like community platform! The tech stack includes React, Node.js, and MongoDB. What do you think?',
        author: users[0]._id
      },
      {
        content: 'Excited to share my latest UI design project! Clean, modern, and user-friendly interfaces are my passion.',
        author: users[1]._id
      },
      {
        content: 'Working on a new backend API with Express and TypeScript. The type safety is incredible!',
        author: users[2]._id
      },
      {
        content: 'Collaboration is key in software development. This platform makes it so easy to connect with other developers!',
        author: users[0]._id
      },
      {
        content: 'Design tip: Always prioritize user experience over aesthetics. A beautiful design that\'s hard to use is not good design.',
        author: users[1]._id
      }
    ]);

    console.log(`✅ Created ${posts.length} sample posts\n`);

    // Display database statistics
    console.log('📊 Database Statistics:');
    console.log(`   Users: ${await User.countDocuments()}`);
    console.log(`   Posts: ${await Post.countDocuments()}`);
    console.log(`   Database: ${mongoose.connection.name}`);
    console.log(`   Collections: ${Object.keys(mongoose.connection.collections).join(', ')}\n`);

    // Display sample data
    console.log('📋 Sample Data Preview:');
    
    const allUsers = await User.find().select('-password');
    console.log('\n👥 Users:');
    allUsers.forEach(user => {
      console.log(`   - ${user.name} (${user.email})`);
    });

    const allPosts = await Post.find().populate('author', 'name');
    console.log('\n📝 Posts:');
    allPosts.forEach(post => {
      console.log(`   - "${post.content.substring(0, 50)}..." by ${post.author.name}`);
    });

    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n🔑 Sample Login Credentials:');
    console.log('   Email: Shaik@6184');
    console.log('   Password: password123');
    console.log('\n   Email: jane.smith@example.com');
    console.log('   Password: password123');
    console.log('\n   Email: mike.johnson@example.com');
    console.log('   Password: password123');

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

// Run the setup
setupDatabase(); 