import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        require: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
},
    {
        timestamps: true
    })

    export default mongoose.model.User || mongoose.model('User', userSchema );