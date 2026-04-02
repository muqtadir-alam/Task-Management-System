import React, { useState } from "react";
import { Input, Select, Button } from "antd";
import { SearchOutlined, PlusOutlined } from "@ant-design/icons";

const { Option } = Select;

interface Props {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onFilterChange: (val: string) => void;
  onSearchSubmit: () => void;
  onAddTask: (title: string, setTitle: React.Dispatch<React.SetStateAction<string>>) => void;
  loading: boolean;
}

const TaskControls: React.FC<Props> = ({
  searchTerm,
  onSearchChange,
  statusFilter,
  onFilterChange,
  onSearchSubmit,
  onAddTask,
  loading
}) => {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    onAddTask(title, setTitle);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6 items-center">
      <Input
        placeholder="Search tasks..."
        prefix={<SearchOutlined className="text-gray-400" />}
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        onPressEnter={onSearchSubmit}
        className="flex-1 rounded-xl shadow-sm hover:shadow-md transition-shadow h-10"
        allowClear
      />
      <Select 
        value={statusFilter} 
        onChange={onFilterChange}
        className="w-full sm:w-32 h-10 shadow-sm"
      >
        <Option value="all">All</Option>
        <Option value="pending">Pending</Option>
        <Option value="completed">Completed</Option>
      </Select>
      <Input
        placeholder="New task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onPressEnter={handleAdd}
        className="flex-1 rounded-xl shadow-sm hover:shadow-md transition-shadow h-10"
      />
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={handleAdd}
        loading={loading}
        className="rounded-xl shadow-md h-10 px-6 font-semibold bg-indigo-600 hover:bg-indigo-500"
      >
        Add
      </Button>
    </div>
  );
};

export default React.memo(TaskControls);
