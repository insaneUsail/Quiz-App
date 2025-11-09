import User from "../models/userModel.js";
import validator from 'validator'
import bcrypt from 'bcryptjs'
import mongoose from "mongoose";
import jwt from 'jsonwebtoken';



const TOKEN_EXPIRES_IN = '24h';
const JWT_SECRET = 'your_jwt_secret_here';


//REGISTER
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
          res.status(400).json({
                success: false,
                message: "All fields required"
            })
        }
        if (!validator.isEmail(email)) {
            res.status(400).json({
                success: false,
                message: 'Invalid email'
            })
        }

        const userExist = await User.findOne({ email }).lean();
        if (userExist) return res.status(409).json({ success: false, message: "User already exist" });


        const newId = new mongoose.Types.ObjectId();
        const hashedPassword = await bcrypt.hash(password, 5);

        const user = new User({
            _id: newId,
            name,
            email,
            password: hashedPassword
        });
        await user.save();
        if (!JWT_SECRET) throw new Error('Jwt_SECRET is not found on server');
        const token = jwt.sign({ id: newId.toString() }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });

        return res.status(201).json({
            success: true,
            message: 'Account Created Successfully',
            token,
            user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email
            }
        })

    }
    catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        })
    }
}

//LOGIN

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
           return res.status(400).json({
                success: false,
                message: 'All fields are required.'
            })
        }
        const user = await User.findOne({ email });
        if (!user)
             return res.status(404).json({
            success: false,
            message: 'Invalid email '
        });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({
            success: false,
            message: 'Invalid email or password'
        });

        const token = jwt.sign({id: user._id.toString()}, JWT_SECRET,{ expiresIn: TOKEN_EXPIRES_IN});

        return res.status(201).json({
            success:true,
            message: 'Login successfully!',
            token,
            user: {id: user._id.toString(), name: user.name, email: user.email}
        });

    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        })
    }
}