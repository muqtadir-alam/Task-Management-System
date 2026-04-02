import React, { useState } from "react";
import { List, Checkbox, Input, Button, Typography, Tag } from "antd";
import { CheckOutlined, CloseOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const { Text } = Typography;

export interface Task {
  _id: string;
  title: string;
  status: "pending" | "completed";
}

interface Props {
  item: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, newTitle: string) => Promise<void>;
  onDeleteRequest: (task: Task) => void;
}

const TaskItem: React.FC<Props> = ({ item, onToggle, onEdit, onDeleteRequest }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.title);

  const handleSave = async () => {
    if (editValue.trim() && editValue !== item.title) {
      await onEdit(item._id, editValue);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue(item.title);
  };

  return (
    <List.Item
      className={`!p-4 hover:bg-white/80 transition-all rounded-xl shadow-sm mb-3 border border-gray-100 ${
        item.status === 'completed' ? 'opacity-60 bg-gray-50' : 'bg-white'
      } delay-100 animate-slide-up group`}
      actions={
        isEditing
          ? [
              <Button
                key="save"
                type="primary"
                size="small"
                icon={<CheckOutlined />}
                onClick={handleSave}
                className="rounded-full shadow-sm"
              />,
              <Button
                key="cancel"
                size="small"
                icon={<CloseOutlined />}
                onClick={handleCancel}
                className="rounded-full shadow-sm"
              />,
            ]
          : [
              <Button
                key="edit"
                type="text"
                icon={<EditOutlined />}
                onClick={() => setIsEditing(true)}
                className="text-indigo-500 hover:text-indigo-700 opacity-60 group-hover:opacity-100 transition-opacity"
              />,
              <Button
                key="delete"
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => onDeleteRequest(item)}
                className="hover:text-red-700 opacity-60 group-hover:opacity-100 transition-opacity"
              />,
            ]
      }
    >
      <div className="flex items-center gap-4 w-full cursor-pointer" onClick={() => !isEditing && onToggle(item._id)}>
        <div className="mt-1">
          <Checkbox 
            checked={item.status === 'completed'} 
            onChange={() => onToggle(item._id)} 
            className="scale-125 hover:border-indigo-500"
          />
        </div>
        {isEditing ? (
          <Input
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onPressEnter={handleSave}
            autoFocus
            className="rounded-lg flex-1 ring-2 ring-indigo-200"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <div className="flex flex-col">
            <Text 
              className={`text-base font-medium transition-all ${
                item.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
            >
              {item.title}
            </Text>
            <div>
              <Tag color={item.status === 'completed' ? 'green' : 'blue'} className="mt-1 border-0 rounded-full px-2 text-[10px] shadow-sm font-semibold">
                {item.status.toUpperCase()}
              </Tag>
            </div>
          </div>
        )}
      </div>
    </List.Item>
  );
};

export default React.memo(TaskItem);
