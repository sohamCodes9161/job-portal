import express from "express";

// Controllers
import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../controllers/job.controller.js";

import {
  applyToJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
} from "../controllers/application.controller.js";

// Middleware
import {
  authMiddleware,
  validateObjectId,
  checkJobOwnership,
  checkApplicationOwnership,
} from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";



const router = express.Router();


// ================= JOB ROUTES =================

// Get all jobs
router.get("/", getAllJobs);

// Create job (admin only)
router.post("/", authMiddleware, authorizeRoles("admin"), createJob);


// Update job (admin + owner)
router.put(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    checkJobOwnership,
    updateJob
);

// Delete job (admin + owner)
router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    checkJobOwnership,
    deleteJob
);


// ================= APPLICATION ROUTES =================

// Apply to a job
router.post("/:id/apply", authMiddleware, applyToJob);

// Get my applications
router.get("/getmyapplications", authMiddleware, getMyApplications);

// Get single job
router.get("/:id", validateObjectId("id"), getJobById);

// Get applicants of a job (admin + owner)
router.get(
  "/:id/applicants",
  authMiddleware,
  authorizeRoles("admin"),
  checkJobOwnership,
  getJobApplicants
);

// Update application status (admin only)
router.put(
  "/:id/update",
  authMiddleware,
  authorizeRoles("admin"),
  checkApplicationOwnership,
  updateApplicationStatus
);




// ✅ VERY IMPORTANT (this fixes your error)
export default router;