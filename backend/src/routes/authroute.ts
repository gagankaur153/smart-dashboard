import express from "express";
import { login, register, logout, getMe } from "../controllers/authcontroller";
import { protect } from "../middlewares/authmiddleware";
import { validateLogin, validateRegister } from "../middlewares/validationmiddleware";
import { asyncHandler } from "../utils/asyncHandler";

const router = express.Router();

router.post("/register", validateRegister, asyncHandler(register));
router.post("/login", validateLogin, asyncHandler(login));
router.get("/me", protect, asyncHandler(getMe));
router.post("/logout", logout);


export default router;
