import mongoose from 'mongoose';
import User from './models/user.model.js';
import { connectDB } from './config/db.config.js';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();
        
        const existingAdmin = await User.findOne({ email: 'admin@netflix.com' });
        if (existingAdmin) {
            console.log('Admin already exists');
            process.exit(0);
        }

        const admin = new User({
            username: 'admin',
            email: 'admin@netflix.com',
            password: 'admin123',
            isVerified: true,
            role: 'admin'
        });

        await admin.save();
        console.log('Admin user created successfully');
        console.log('Email: admin@netflix.com');
        console.log('Password: admin123');
        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
