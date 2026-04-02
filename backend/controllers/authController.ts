import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/response";
import * as authService from "../services/authService";

export const register = async (req: Request, res: Response) => {
  try {
    const data = await authService.registerUser(req.body);
    return sendSuccess(res, data, "User registered successfully");
  } catch (error: any) {
    return sendError(res, error.message, error.status || 400);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = await authService.loginUser(req.body);
    return sendSuccess(res, data, "Login successful");
  } catch (error: any) {
    return sendError(res, error.message, error.status || 401);
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const data = await authService.refreshAccessToken(req.body.refreshToken);
    return sendSuccess(res, data, "Token refreshed");
  } catch (error: any) {
    return sendError(res, error.message, error.status || 401);
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    await authService.logoutUser(req.body.refreshToken);
    return sendSuccess(res, {}, "Logged out successfully");
  } catch (error: any) {
    return sendError(res, error.message);
  }
};
