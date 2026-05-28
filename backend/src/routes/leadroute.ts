import express from "express";
import {
  createLead,
  deleteLead,
  getLeads,
  getSingleLead,
  updateLead,
  exportLeadsCSV
} from "../controllers/leadcontroller";
import { protect } from "../middlewares/authmiddleware";
import { allowRoles } from "../middlewares/rolemiddleware";
import { validateLead, validateLeadUpdate } from "../middlewares/validationmiddleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = express.Router();

router.get("/", protect, asyncHandler(getLeads));
router.get("/export/csv", protect, allowRoles("admin"), asyncHandler(exportLeadsCSV));
router.get("/:id", protect, asyncHandler(getSingleLead));
router.post("/", protect, validateLead, asyncHandler(createLead));
router.put("/:id", protect, validateLeadUpdate, asyncHandler(updateLead));
router.delete("/:id", protect, asyncHandler(deleteLead));

export default router;
