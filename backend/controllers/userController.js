import User from '../models/userModel.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';


// REGISTER A USER
export async function registerUser(req, res){
    const { name, email, password } = req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }
    if(!validator.isEmail(email)){
        return res.status(400).json({
            success: false,
            message: "Invalid email"
        });
    }
    if(password.length < 8){
        return res.status(400).json({
            success: false,
            message: "Password must be atleast of 8 characters."
        })
    }
    try{
        if(await User.findOne({email})) {
            return res.status(400).json({
                succes: false,
                message: "User already present"
            });
        }

        const hased = await bcrypt.hash(password, 10);
        const user = await User.create({name, email, password: hashed});
        const token = createToken(user._id);
    }

    catch (error){
        return res.status(500).json({
                succes: false,
                message: "Server Error"
            });
    }
}