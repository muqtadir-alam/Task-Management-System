import React from "react";
import { Avatar, Button, Typography } from "antd";
import { LogoutOutlined, CheckSquareOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

interface Props {
  userName: string;
  onLogout: () => void;
}

const DashboardHeader: React.FC<Props> = ({ userName, onLogout }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        
        {/* Simple Brand/Logo */}
        <div className="flex items-center gap-2">
          <CheckSquareOutlined className="text-indigo-600 text-2xl" />
          <Title level={4} className="!mb-0 !font-semibold text-gray-800 tracking-tight">
            Task Manager
          </Title>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
             <Avatar className="bg-indigo-100 text-indigo-700 font-semibold" size="small">
                {userName[0]?.toUpperCase() || "U"}
             </Avatar>
             <Text className="text-sm font-medium text-gray-700 hidden sm:block select-none">
               {userName}
             </Text>
          </div>
          
          <div className="w-px h-5 bg-gray-300 hidden sm:block"></div>

          <Button 
            type="text" 
            danger 
            icon={<LogoutOutlined />} 
            onClick={onLogout}
            className="flex items-center font-medium hover:bg-red-50 rounded-lg px-3"
          >
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
