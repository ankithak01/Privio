import express from "express";
import {
  createVaultEntry,
  getVaultEntries,
  updateVaultEntry,
  deleteVaultEntry,
} from "../controllers/vaultController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect); // All routes below require authentication

router.route("/").post(createVaultEntry).get(getVaultEntries);
router.route("/:id").put(updateVaultEntry).delete(deleteVaultEntry);

export default router;
