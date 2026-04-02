import express from "express";
import { register, login, refresh, logout } from "../controllers/authController";
import { registerValidator, loginValidator } from "../validators/authValidator";
import { validate } from "../middleware/validationMiddleware";

const router = express.Router();

router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.post("/refresh", refresh);
router.post("/logout", logout);

export default router;
