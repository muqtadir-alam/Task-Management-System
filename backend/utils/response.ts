import { Response } from "express";

export const sendSuccess = (
  res: Response,
  data: any = {},
  message: string = "Success",
  meta: any = {},
  status: number = 200
) => {
  return res.status(status).json({
    success: true,
    message,
    data,
    meta,
  });
};

export const sendError = (
  res: Response,
  error: any = "Something went wrong",
  status: number = 500,
  errors: any = null
) => {
  let message = "Something went wrong. Please try again later.";
  if (typeof error === "string") {
    message = error;
  } else if (error?.message) {
    message = error.message; 
  }
  return res.status(status).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};

export const sendUnauthorized = (res: Response, message: string = "Unauthorized access") => {
  return res.status(401).json({ success: false, message });
};

export const sendForbidden = (res: Response, message: string = "Forbidden") => {
  return res.status(403).json({ success: false, message });
};

export const sendNotFound = (res: Response, message: string = "Resource not found") => {
  return res.status(404).json({ success: false, message });
};
