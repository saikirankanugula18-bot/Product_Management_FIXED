require('dotenv').config({path:require('path').join(__dirname,'.env')});
const connectDB=require('./config/db');
const mongoose=require('mongoose'),bcrypt=require('bcryptjs'),User=require('./models/User');
(async()=>{if(!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD)throw Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');await connectDB();const email=process.env.ADMIN_EMAIL.toLowerCase();if(await User.findOne({email})){console.log('Admin account already exists');}else{await User.create({username:'Admin',email,password:await bcrypt.hash(process.env.ADMIN_PASSWORD,12),role:'admin'});console.log('Admin created successfully');}await mongoose.disconnect();})().catch(e=>{console.error(e.message);process.exit(1)});
