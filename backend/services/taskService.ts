import Task from "../models/Task";

export const createNewTask = async (data: any, userId: string) => {
  return await Task.create({ ...data, user: userId });
};

export const getTasksList = async (userId: string, userRole: string, query: any) => {
  const { page = 1, limit = 10, status, search } = query;
  const filter: any = {};

  if (userRole !== "admin") filter.user = userId;
  if (status && status !== "all") filter.status = status;
  if (search) filter.title = { $regex: search as string, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);

  const tasks = await Task.find(filter)
    .select("-__v -updatedAt") // DB optimization
    .populate("user", "name email")
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  const total = await Task.countDocuments(filter);
  return {
    tasks,
    meta: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit))
    }
  };
};

export const updateTaskData = async (taskId: string, data: any, userId: string, userRole: string) => {
  const task = await Task.findById(taskId);
  if (!task) {
    const err: any = new Error("Task not found");
    err.status = 404;
    throw err;
  }
  if (userRole !== "admin" && task.user.toString() !== userId) {
    const err: any = new Error("Not authorized");
    err.status = 403;
    throw err;
  }

  return await Task.findByIdAndUpdate(taskId, data, { new: true, runValidators: true });
};

export const deleteTaskById = async (taskId: string, userRole: string) => {
  if (userRole !== "admin") {
    const err: any = new Error("Admin only action");
    err.status = 403;
    throw err;
  }
  const task = await Task.findById(taskId);
  if (!task) {
    const err: any = new Error("Task not found");
    err.status = 404;
    throw err;
  }
  await task.deleteOne();
  return true;
};

export const toggleStatus = async (taskId: string, userId: string, userRole: string) => {
  const task = await Task.findById(taskId);
  if (!task) {
    const err: any = new Error("Task not found");
    err.status = 404;
    throw err;
  }
  if (userRole !== "admin" && task.user.toString() !== userId) {
    const err: any = new Error("Not authorized");
    err.status = 403;
    throw err;
  }

  task.status = task.status === "completed" ? "pending" : "completed";
  await task.save();
  return task;
};
