import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import asyncHandler from "../middleware/asyncHandler.js";
import ErrorHandler from "../utils/errorHandler.js";

// Generate Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};


export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1. Validate input
  if (!email || !password) {
    throw new ErrorHandler("Email and password required", 400);
  }

  // 2. Find user + include password
  const user = await User.findOne({ email }).select("+password");

  // 3. Check user exists
  if (!user) {
    throw new ErrorHandler("Invalid credentials", 401);
  }

  // 4. Compare password
  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw new ErrorHandler("Invalid credentials", 401);
  }

  // 5. Generate token
  const token = generateToken(user._id);

  // 6. Send response
  res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

export const registerUser = asyncHandler( async (req, res, next) => {
  
    const { name, email, password, role } = req.body;

    // 1. Validate input
    if (!name || !email || !password) {
      throw new ErrorHandler("All required fields must be provided",400);
    }

    // 2. Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new ErrorHandler("User already exist",400);
    }
    
    // 3. Create user
    const user = await User.create({
      name,
      email,
      password,
      role:"user",
    });

    // 4. Generate token
    const token = generateToken(user._id);

    // 5. Send response
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
});

