"use client";

import { Form, Input, Button, message, Typography, Progress } from "antd";
import { UserOutlined, MailOutlined, LockOutlined, SafetyOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useRouter } from "next/navigation";
import API from "../../services/api";

const { Title, Text } = Typography;

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const router = useRouter();

  const calculateStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 8) strength += 20;
    if (pwd.match(/[a-z]/)) strength += 20;
    if (pwd.match(/[A-Z]/)) strength += 20;
    if (pwd.match(/[0-9]/)) strength += 20;
    if (pwd.match(/[^a-zA-Z0-9]/)) strength += 20;
    return strength;
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const res = await API.post("/auth/register", values);
      if (res.data.success) {
        message.success(res.data.message || "Registration seamless");
        router.push("/");
      } else {
        message.error(res.data.message);
      }
    } catch (err: any) {
      message.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const onPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pwd = e.target.value;
    setPasswordStrength(calculateStrength(pwd));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-12 px-4 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

      <div className="w-full max-w-md glass-panel p-8 sm:p-10 rounded-3xl relative z-10 animate-slide-up">
        <div className="text-center mb-8">
          <Title level={2} className="!mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-600 font-extrabold">
            Create Account
          </Title>
          <Text type="secondary" className="text-gray-500">Join the premium task management system</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish} size="large" requiredMark={false}>
          <Form.Item
            name="name"
            label={<span className="font-medium text-slate-700">Full Name</span>}
            rules={[{ required: true, message: "Name is required" }]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400 mr-1" />}
              placeholder="John Doe"
              className="rounded-xl h-12 shadow-sm border-gray-200 hover:border-indigo-400 focus:border-indigo-500 transition-colors"
            />
          </Form.Item>

          <Form.Item
            name="email"
            label={<span className="font-medium text-slate-700">Email Address</span>}
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Please enter a valid email" },
            ]}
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
            rules={[
              { required: true, message: "Password is required" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
            hasFeedback
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400 mr-1" />}
              placeholder="Create password"
              className="rounded-xl h-12 shadow-sm border-gray-200 hover:border-indigo-400 focus:border-indigo-500 transition-colors"
              onChange={onPasswordChange}
            />
          </Form.Item>

          {passwordStrength > 0 && (
            <div className="mb-6 -mt-3 pl-1 pr-1">
              <Progress
                percent={passwordStrength}
                showInfo={false}
                strokeColor={
                  passwordStrength < 40 ? "#ef4444" : passwordStrength < 70 ? "#f59e0b" : "#10b981"
                }
                size="small"
                className="!mb-1"
              />
              <Text className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">
                {passwordStrength < 40 ? "Weak" : passwordStrength < 70 ? "Good" : "Strong"} password
              </Text>
            </div>
          )}

          <Form.Item
            name="confirmPassword"
            label={<span className="font-medium text-slate-700">Confirm Password</span>}
            dependencies={["password"]}
            hasFeedback
            rules={[
              { required: true, message: "Confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject("Passwords do not match");
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<SafetyOutlined className="text-gray-400 mr-1" />}
              placeholder="Confirm password"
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
            Create Account
          </Button>

          <div className="mt-8 text-center border-t border-gray-100 pt-6">
            <Text type="secondary" className="text-sm">
              Already have an account?{" "}
              <span
                onClick={() => router.push("/")}
                className="text-indigo-600 cursor-pointer font-semibold hover:text-indigo-800 transition-colors"
              >
                Log in
              </span>
            </Text>
          </div>
        </Form>
      </div>
    </div>
  );
}
