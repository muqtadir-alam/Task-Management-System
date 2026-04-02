import "antd/dist/reset.css";
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Task Management System",
  description: "Software Engineering Assessment Project"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}