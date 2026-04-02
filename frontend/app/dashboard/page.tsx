"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Card, List, message, Modal, Skeleton, Pagination, Statistic, Empty, Typography } from "antd";
import { useRouter } from "next/navigation";
import API from "../../services/api";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import TaskControls from "../../components/tasks/TaskControls";
import TaskItem, { Task } from "../../components/tasks/TaskItem";

const { Text } = Typography;

export default function Dashboard() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 10 });
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [userName, setUserName] = useState("User");
  const isSearchMounted = useRef(false);

  useEffect(() => {
    if (!isSearchMounted.current) {
      isSearchMounted.current = true;
      return;
    }
    const timer = setTimeout(() => {
      setPage(1);
      fetchTasks(1, searchTerm, statusFilter);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const token = localStorage.getItem("accessToken") || localStorage.getItem("token");
    if (!token) {
      router.push("/");
    } else {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (user.name) setUserName(user.name);
      fetchTasks(1, searchTerm, statusFilter);
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) await API.post("/auth/logout", { refreshToken });
    } catch (e) {}
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    message.success("Logged out successfully");
    router.push("/");
  }, [router]);

  const fetchTasks = async (currentPage = page, search = searchTerm, status = statusFilter) => {
    setFetchLoading(true);
    try {
      const res = await API.get(`/tasks?page=${currentPage}&limit=10&status=${status}&search=${search}`);
      if (res.data.success) {
        setTasks(res.data.data);
        setMeta(res.data.meta || { total: res.data.data.length, page: 1, limit: 10 });
      } else {
        message.error(res.data.message);
      }
    } catch {
      message.error("Failed to load tasks");
    } finally {
      setFetchLoading(false);
    }
  };

  const handleSearchChange = useCallback((val: string) => setSearchTerm(val), []);
  
  const handleFilterChange = useCallback((val: string) => {
    setStatusFilter(val);
    setPage(1);
    fetchTasks(1, searchTerm, val);
  }, [searchTerm]);
  
  const handleSearchSubmit = useCallback(() => {
    setPage(1);
    fetchTasks(1, searchTerm, statusFilter);
  }, [searchTerm, statusFilter]);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
    fetchTasks(newPage, searchTerm, statusFilter);
  }, [searchTerm, statusFilter]);

  const addTask = useCallback(async (title: string, setTitle: React.Dispatch<React.SetStateAction<string>>) => {
    if (!title.trim()) return message.warning("Please enter a task title");
    setLoading(true);
    try {
      const res = await API.post("/tasks", { title: title.trim() });
      if (res.data.success) {
        message.success("Task added smoothly!");
        setTitle("");
        fetchTasks(page, searchTerm, statusFilter);
      } else {
        message.error(res.data.message);
      }
    } catch {
      message.error("Error adding task");
    } finally {
      setLoading(false);
    }
  }, [page, searchTerm, statusFilter]);

  const openDeleteModal = useCallback((task: Task) => {
    setTaskToDelete(task);
    setDeleteModalVisible(true);
  }, []);

  const deleteTask = async () => {
    if (!taskToDelete) return;
    try {
      const res = await API.delete(`/tasks/${taskToDelete._id}`);
      if (res.data.success) {
        message.success("Task permanently removed");
        fetchTasks(page, searchTerm, statusFilter);
      } else {
        message.error(res.data.message);
      }
    } catch {
      message.error("Delete failed");
    } finally {
      setDeleteModalVisible(false);
      setTaskToDelete(null);
    }
  };

  const editTask = useCallback(async (id: string, newTitle: string) => {
    try {
      const res = await API.put(`/tasks/${id}`, { title: newTitle.trim() });
      if (res.data.success) {
        message.success("Task perfectly updated");
        fetchTasks(page, searchTerm, statusFilter);
      } else {
        message.error(res.data.message);
      }
    } catch {
      message.error("Update failed");
    }
  }, [page, searchTerm, statusFilter]);

  const toggleTaskStatus = useCallback(async (id: string) => {
    try {
      const res = await API.patch(`/tasks/${id}/toggle`);
      if (res.data.success) {
        fetchTasks(page, searchTerm, statusFilter);
      }
    } catch {
      message.error("Toggle failed, sync error");
    }
  }, [page, searchTerm, statusFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 text-slate-800 pb-12">
      <DashboardHeader userName={userName} onLogout={handleLogout} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-slide-up">
        <div className="mb-8 p-6 glass-panel rounded-3xl flex items-center justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
              Your Tasks
            </h2>
            <p className="text-gray-500 text-sm mt-1">Manage and track your daily goals</p>
          </div>
          <Statistic
            title="Total Tasks"
            value={meta.total || 0}
            valueStyle={{ color: "#4f46e5", fontWeight: 700, fontSize: "1.25rem" }}
          />
        </div>

        <TaskControls 
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          statusFilter={statusFilter}
          onFilterChange={handleFilterChange}
          onSearchSubmit={handleSearchSubmit}
          onAddTask={addTask}
          loading={loading}
        />

        {fetchLoading ? (
          <div className="space-y-4 mt-6">
            {[1, 2, 3].map((i) => (
              <Skeleton.Input key={i} active block size="large" className="!h-20 !rounded-xl" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="mt-12 glass-panel p-8 rounded-3xl">
            <Empty
              description={<span className="text-gray-500 font-medium">No tasks found. Time to relax or add a new one!</span>}
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
          </div>
        ) : (
          <div className="mt-6">
            <List
              dataSource={tasks}
              renderItem={(item) => (
                <TaskItem
                  key={item._id}
                  item={item}
                  onToggle={toggleTaskStatus}
                  onEdit={editTask}
                  onDeleteRequest={openDeleteModal}
                />
              )}
            />
            <div className="flex justify-center mt-8">
              <Pagination
                current={meta.page}
                pageSize={meta.limit}
                total={meta.total}
                onChange={handlePageChange}
                showSizeChanger={false}
                className="custom-pagination bg-white py-2 px-4 rounded-full shadow-sm border border-gray-100"
              />
            </div>
          </div>
        )}
      </main>

      <Modal
        title={<span className="font-semibold text-lg">Delete Task</span>}
        open={deleteModalVisible}
        onOk={deleteTask}
        onCancel={() => setDeleteModalVisible(false)}
        okText="Delete"
        cancelText="Cancel"
        okButtonProps={{ danger: true, className: 'rounded-lg font-medium' }}
        cancelButtonProps={{ className: 'rounded-lg font-medium' }}
        centered
        className="glass-modal"
      >
        <p className="text-gray-600 mb-3">Are you sure you want to permanently delete this task?</p>
        <div className="p-3 bg-red-50 text-red-700 rounded-lg border border-red-100">
          <Text strong className="text-red-800">{taskToDelete?.title}</Text>
        </div>
      </Modal>
    </div>
  );
}
