import express from "express";
import {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
} from "../controllers/noteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect); // All routes below require authentication

router.route("/").post(createNote).get(getNotes);
router.route("/:id").put(updateNote).delete(deleteNote);

export default router;
