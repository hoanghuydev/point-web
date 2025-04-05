import React, { useEffect, useState } from 'react';
import { Card, Button, Spin } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import { UserRole } from '@/models/enums';
import TaskService from '@/features/task/taskService';
import { Task } from '@/models';
import TaskTable from './components/TaskTable/TaskTable';
import TaskFormModal from './components/TaskFormModal/TaskFormModal';
import { toast } from 'react-toastify';

const TaskPage: React.FC = () => {
  const { me } = useSelector(authStateSelector);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [paging, setPaging] = useState({
    current_page: 1,
    total_items: 0,
    total_pages: 1,
    items_per_page: 10,
  });
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const isAdmin = me?.role === UserRole.ADMIN;

  const fetchTasks = async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      let response;
      if (isAdmin) {
        response = await TaskService.findTasks(limit, page, false);
      } else {
        response = await TaskService.findMyTasks(limit, page);
      }

      if (response.err === 0) {
        setTasks(response.data.data);
        setPaging(response.data.paging);
      } else {
        toast.error(response.mes || 'Không thể tải danh sách công việc');
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast.error('Đã xảy ra lỗi khi tải danh sách công việc');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [isAdmin]);

  const handlePageChange = (page: number, pageSize: number) => {
    fetchTasks(page, pageSize);
  };

  const handleOpenCreateModal = () => {
    setSelectedTask(null);
    setModalVisible(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setSelectedTask(task);
    setModalVisible(true);
  };

  const handleDeleteTask = async (taskId: string) => {
    setLoading(true);
    try {
      const response = await TaskService.deleteTask(taskId);
      if (response.err === 0) {
        toast.success('Xóa công việc thành công');
        fetchTasks(paging.current_page, paging.items_per_page);
      } else {
        toast.error(response.mes || 'Không thể xóa công việc');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Đã xảy ra lỗi khi xóa công việc');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitTask = async (values: Partial<Task>) => {
    setFormLoading(true);
    try {
      let response;
      if (selectedTask) {
        response = await TaskService.updateTask(selectedTask._id, values);
        if (response.err == 0) {
          toast.success('Cập nhật công việc thành công');
          setModalVisible(false);
          fetchTasks(paging.current_page, paging.items_per_page);
        } else {
          toast.error(response.mes || 'Không thể cập nhật công việc');
        }
      } else {
        response = await TaskService.createTask(values);
        if (response.err === 0) {
          toast.success('Tạo công việc thành công');
          setModalVisible(false);
          fetchTasks(paging.current_page, paging.items_per_page);
        } else {
          toast.error(response.mes || 'Không thể tạo công việc mới');
        }
      }
    } catch (error) {
      console.error('Error submitting task:', error);
      toast.error('Đã xảy ra lỗi khi lưu công việc');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="p-4">
      <Card
        title="Quản lý công việc"
        extra={
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleOpenCreateModal}
            >
              Tạo công việc
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={() =>
                fetchTasks(paging.current_page, paging.items_per_page)
              }
            >
              Làm mới
            </Button>
          </div>
        }
      >
        {loading && !tasks.length ? (
          <div className="flex justify-center p-10">
            <Spin size="large" />
          </div>
        ) : (
          <TaskTable
            tasks={tasks}
            paging={paging}
            loading={loading}
            onPageChange={handlePageChange}
            onEditTask={handleOpenEditModal}
            onDeleteTask={handleDeleteTask}
          />
        )}
      </Card>

      <TaskFormModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onSubmit={handleSubmitTask}
        task={selectedTask}
        loading={formLoading}
      />
    </div>
  );
};

export default TaskPage;
