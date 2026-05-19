const mongoose = require('mongoose');
require('dotenv').config();

const testMongoDBConnection = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    console.log('Connection URI:', process.env.MONGODB_URI);

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log('✅ MongoDB Connected Successfully!');
    console.log(`Connected to: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.db.databaseName}`);
    
    // Test creating a simple collection
    const testCollection = conn.connection.db.createCollection('test_connection');
    console.log('✅ Test collection created successfully');
    
    // Close connection
    await mongoose.disconnect();
    console.log('✅ Connection closed');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection Failed!');
    console.error('Error:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Is MongoDB running? (mongod)');
    console.error('2. Check MONGODB_URI in .env file');
    console.error('3. For Atlas, verify password and IP whitelist');
    console.error('4. Connection string format:');
    console.error('   Local: mongodb://localhost:27017/auth_db');
    console.error('   Atlas: mongodb+srv://user:pass@cluster.mongodb.net/auth_db');
    
    process.exit(1);
  }
};

testMongoDBConnection();
