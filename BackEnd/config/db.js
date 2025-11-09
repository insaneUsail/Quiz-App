import mongoose from "mongoose"

export const connectDB =async () =>{
    await mongoose.connect("mongodb+srv://kelvin:8rlSvPcpHm5r2zeP@cluster0.erj8pvb.mongodb.net/Quiz-App")
.then(()=>{console.log("DB Connected")})
}