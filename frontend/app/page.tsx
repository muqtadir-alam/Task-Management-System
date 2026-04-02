"use client";

import { Form, Input, Button, message, Typography } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import API from "../services/api";

const { Title, Text } = Typography;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem("accessToken") || localStorage.getItem("token")) {
      router.push("/dashboard");
    }
  }, [router]);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const res = await API.post("/auth/login", values);
      if (res.data.success) {
        localStorage.setItem("accessToken", res.data.data.accessToken);
        localStorage.setItem("refreshToken", res.data.data.refreshToken);
        localStorage.setItem("user", JSON.stringify(res.data.data.user));
        
        message.success("Welcome back!", 2);
        router.push("/dashboard");
      }
    } catch (err: any) {
      message.error(err.response?.data?.message || "Login failed", 3);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-4 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

      <div className="w-full max-w-md glass-panel p-10 rounded-3xl relative z-10 animate-slide-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 shadow-lg mb-4">
             <span className="text-white font-bold text-2xl">TM</span>
          </div>
          <Title level={2} className="!mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600 font-extrabold">
            Task Manager
          </Title>
          <Text type="secondary" className="text-gray-500">Sign in to your account</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish} size="large" requiredMark={false}>
          <Form.Item
            name="email"
            label={<span className="font-medium text-slate-700">Email</span>}
            rules={[{ required: true, message: "Email is required" }, { type: "email", message: "Invalid email" }]}
          >
            <Input
              prefix={<MailOutlined className="text-gray-400 mr-1" />}
              placeholder="you@example.com"
              className="rounded-xl h-12 shadow-sm border-gray-200 hover:border-indigo-400 focus:border-indigo-500 transition-colors"
            />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span className="font-medium text-slate-700">Password</span>}
            rules={[{ required: true, message: "Password is required" }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400 mr-1" />}
              placeholder="••••••••"
              className="rounded-xl h-12 shadow-sm border-gray-200 hover:border-indigo-400 focus:border-indigo-500 transition-colors"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            className="rounded-xl h-12 mt-4 font-semibold text-lg bg-indigo-600 hover:bg-indigo-500 border-0 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5"
          >
            Sign In
          </Button>

          <div className="mt-8 text-center border-t border-gray-100 pt-6">
            <Text type="secondary" className="text-sm">
              Don't have an account?{" "}
              <span
                onClick={() => router.push("/register")}
                className="text-indigo-600 cursor-pointer font-semibold hover:text-indigo-800 transition-colors"
              >
                Create one now
              </span>
            </Text>
          </div>
        </Form>
      </div>
    </div>
  );
}