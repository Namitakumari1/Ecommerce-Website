import User from "../models/userSignupModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//signup user
export const signupUser = async (req,res) => {
    try{
        //destructuring
        const {name, email, password} = req.body;

        //check user exists or not
        const userExists = await User.findOne({ email });

        if(userExists) {
            return res.status(400).json({ message:"User already exists" });
        }

        //hash password
        const hashPassword = await bcrypt.hash(password,10);

        //create new user
        await User.create({
            name,
            email,
            password:hashPassword,
        })
        res.json({ message:"User Registered Successfully" });
    }
    catch(err) {
        res.status(500).json({ message:'server error', err });
    }
}

//login user
export const loginUser = async (req,res) => {
    try{
        const {email, password} = req.body;

        //check user exists or not
        const user = await User.findOne({ email });

        if(!user) {
            return res.status(400).json({ message:"User not found" });
        }

        //compare password
        const matchpassword = await bcrypt.compare(password, user.password);
        if(!matchpassword){
            res.status(400).json({message:"Invalid Credential"});
        }

        //Generate JWT Token
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );
        res.json({
            message:"Login Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    }catch(error){
        res.status(500).json({ message: "server error", error });
    }
}
