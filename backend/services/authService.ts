import User from "../models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (data: any) => {
  const { name, email, password } = data;
  if (!name || !email || !password) {
    const err: any = new Error("All fields are required");
    err.status = 400;
    throw err;
  }

  const userExists = await User.findOne({ email }).select("_id");
  if (userExists) {
    const err: any = new Error("User already exists");
    err.status = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  return { id: user._id, email: user.email, role: user.role, name: user.name };
};

export const loginUser = async (data: any) => {
  const { email, password } = data;
  if (!email || !password) {
    const err: any = new Error("Email and password are required");
    err.status = 400;
    throw err;
  }

  const user = await User.findOne({ email });
  if (!user) {
    const err: any = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password as string);
  if (!isMatch) {
    const err: any = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  user.refreshToken = refreshToken;
  await user.save();

  return {
    accessToken,
    refreshToken,
    user: { id: user._id, email: user.email, role: user.role, name: user.name }
  };
};

export const refreshAccessToken = async (refreshToken: string) => {
  if (!refreshToken) {
    const err: any = new Error("Refresh token required");
    err.status = 401;
    throw err;
  }

  try {
    const decoded: any = jwt.verify(refreshToken, process.env.JWT_SECRET as string);
    const user = await User.findById(decoded.id).select("refreshToken role");
    if (!user || user.refreshToken !== refreshToken) {
       throw new Error("Invalid or expired refresh token");
    }

    const newAccessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "15m" }
    );
    return { accessToken: newAccessToken };
  } catch (err: any) {
    err.status = 401;
    throw err;
  }
};

export const logoutUser = async (refreshToken: string) => {
  if (!refreshToken) return;
  const decoded: any = jwt.decode(refreshToken);
  if (decoded && decoded.id) {
    await User.findByIdAndUpdate(decoded.id, { refreshToken: "" });
  }
};
