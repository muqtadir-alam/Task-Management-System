import { AuthRequest } from "../middleware/authMiddleware";
import { Response } from "express";
import { sendSuccess, sendError } from "../utils/response";
import * as taskService from "../services/taskService";

export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const task = await taskService.createNewTask(req.body, req.user?.id as string);
    return sendSuccess(res, task, "Task created successfully");
  } catch (error: any) {
    return sendError(res, error.message);
  }
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  try {
    const data = await taskService.getTasksList(req.user?.id as string, req.user?.role as string, req.query);
    return sendSuccess(res, data.tasks, "Tasks fetched successfully", data.meta);
  } catch (error: any) {
    return sendError(res, error.message);
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  try {
    const task = await taskService.updateTaskData(req.params.id as string, req.body, req.user?.id as string, req.user?.role as string);
    return sendSuccess(res, task, "Task updated successfully");
  } catch (error: any) {
    return sendError(res, error.message, error.status || 500);
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    await taskService.deleteTaskById(req.params.id as string, req.user?.role as string);
    return sendSuccess(res, {}, "Task deleted successfully");
  } catch (error: any) {
    return sendError(res, error.message, error.status || 500);
  }
};

export const toggleTaskStatus = async (req: AuthRequest, res: Response) => {
  try {
    const task = await taskService.toggleStatus(req.params.id as string, req.user?.id as string, req.user?.role as string);
    return sendSuccess(res, task, "Task status toggled successfully");
  } catch (error: any) {
    return sendError(res, error.message, error.status || 500);
  }
};
