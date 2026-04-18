import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User from "../models/user.model.js";
import Job from "../models/job.model.js";
import Application from "../models/application.model.js";

import ErrorHandler from "../utils/errorHandler.js";
import asyncHandler from "./asyncHandler.js";

/**
 * 🔐 AUTH MIDDLEWARE
 * Verifies JWT and attaches user to req
 */
export const authMiddleware = asyncHandler(async (req, res, next) => {
  let token;

  // 1. Extract token
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // 2. Token missing
  if (!token) {
    throw new ErrorHandler("Token not provided", 401);
  }

  // 3. Verify token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // 4. Get user
  const user = await User.findById(decoded.id).select("-password");

  if (!user) {
    throw new ErrorHandler("User no longer exists", 401);
  }

  // 5. Attach user
  req.user = user;

  next();
});

/**
 * 🔒 ROLE AUTHORIZATION
 */
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new ErrorHandler("Access denied", 403));
    }
    next();
  };
};

/**
 * 🆔 VALIDATE OBJECT ID
 */
export const validateObjectId = (paramName) => (req, res, next) => {
  const id = req.params[paramName];

  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid ID format", 400));
  }

  next();
};

/**
 * 🏢 CHECK JOB OWNERSHIP
 */
export const checkJobOwnership = asyncHandler(async (req, res, next) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    throw new ErrorHandler("Job not found", 404);
  }

  // Attach job to request
  req.job = job;

  if (!job.createdBy.equals(req.user._id)) {
    throw new ErrorHandler("Not authorized", 403);
  }

  next();
});

/**
 * 📄 CHECK APPLICATION OWNERSHIP
 */
export const checkApplicationOwnership = asyncHandler(
  async (req, res, next) => {
    const application = await Application.findById(req.params.id);

    if (!application) {
      throw new ErrorHandler("Application not found", 404);
    }

    const job = await Job.findById(application.job);

    if (!job) {
      throw new ErrorHandler("Job not found", 404);
    }

    if (!job.createdBy.equals(req.user._id)) {
      throw new ErrorHandler("Access denied", 403);
    }

    // Attach application
    req.application = application;

    next();
  }
);