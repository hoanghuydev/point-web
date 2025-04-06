import React, { useEffect, useState } from 'react';
import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import TaskTable from './components/TaskTable/TaskTable';
import TaskFormModal from './components/TaskFormModal/TaskFormModal';
import TaskFilter from './components/TaskFilter/TaskFilter';
import TaskService from '@/features/task/taskService';
import { Task as TaskModel, User as UserModel } from '@/models';
import { UserRole } from '@/models/enums';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { authStateSelector } from '@/redux/selector';
import TaskReviewService from '@/features/task/taskReviewService';
import UserModal from '@/components/UserModal/UserModal';
const Task: React.FC = () => {
  const [state, setState] = useState({
    tasks: [] as TaskModel[],
    paging: {
      current_page: 1,
      total_items: 0,
      total_pages: 0,
      items_per_page: 10,
    },
    loading: false,
    modalVisible: false,
    modalLoading: false,
    selectedTask: null as TaskModel | null,
    filterCriteria: {} as any,
    userModalVisible: false,
    userModalLoading: false,
    selectedUserId: null as string | null,
  });

  const { me } = useSelector(authStateSelector);
  const isAdmin = me?.role === UserRole.ADMIN;

  const fetchTasks = async (
    page = 1,
    limit = 10,
    filters = state.filterCriteria
  ) => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      const response = await TaskService.findTasks(limit, page, filters);
      if (response.err === 0) {
        setState((prev) => ({
          ...prev,
          tasks: response.data.data,
          paging: {
            current_page: response.data.paging.current_page,
            total_items: response.data.paging.total_items,
            total_pages: response.data.paging.total_pages,
            items_per_page: response.data.paging.items_per_page,
          },
        }));
      } else {
        toast.error(response.mes || 'Failed to fetch tasks');
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast.error('Failed to fetch tasks');
    } finally {
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handlePageChange = (page: number, pageSize: number) => {
    fetchTasks(page, pageSize);
  };

  const handleFilter = (values: any) => {
    const filters = { ...values };
    setState((prev) => ({ ...prev, filterCriteria: filters }));
    fetchTasks(1, state.paging.items_per_page, filters);
  };

  const handleCreateTask = () => {
    setState((prev) => ({
      ...prev,
      modalVisible: true,
      selectedTask: null,
    }));
  };

  const handleEditTask = (task: TaskModel) => {
    setState((prev) => ({
      ...prev,
      modalVisible: true,
      selectedTask: task,
    }));
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      const response = await TaskService.deleteTask(taskId);
      if (response.err === 0) {
        toast.success('Task deleted successfully');
        fetchTasks(state.paging.current_page, state.paging.items_per_page);
      } else {
        toast.error(response.mes || 'Failed to delete task');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
    }
  };

  const handleApproveTask = async (taskId: string) => {
    try {
      const response = await TaskReviewService.approveTask(taskId);
      if (response.err === 0) {
        toast.success('Task approved successfully');
        fetchTasks(state.paging.current_page, state.paging.items_per_page);
      } else {
        toast.error(response.mes || 'Failed to approve task');
      }
    } catch (error) {
      console.error('Error approving task:', error);
      toast.error('Failed to approve task');
    }
  };

  const handleRejectTask = async (taskId: string) => {
    try {
      const response = await TaskReviewService.rejectTask(taskId);
      if (response.err === 0) {
        toast.success('Task rejected successfully');
        fetchTasks(state.paging.current_page, state.paging.items_per_page);
      } else {
        toast.error(response.mes || 'Failed to reject task');
      }
    } catch (error) {
      console.error('Error rejecting task:', error);
      toast.error('Failed to reject task');
    }
  };

  const handleModalCancel = () => {
    setState((prev) => ({ ...prev, modalVisible: false }));
  };

  const handleModalSubmit = async (values: Partial<TaskModel>) => {
    setState((prev) => ({ ...prev, modalLoading: true }));
    try {
      let response;
      if (state.selectedTask) {
        // Update existing task
        response = await TaskService.updateTask(state.selectedTask._id, values);
      } else {
        // Create new task
        response = await TaskService.createTask(values);
      }

      if (response.err === 0) {
        toast.success(
          state.selectedTask
            ? 'Task updated successfully'
            : 'Task created successfully'
        );
        setState((prev) => ({ ...prev, modalVisible: false }));
        fetchTasks(state.paging.current_page, state.paging.items_per_page);
      } else {
        toast.error(response.mes || 'Operation failed');
      }
    } catch (error) {
      console.error('Error submitting task:', error);
      toast.error('Operation failed');
    } finally {
      setState((prev) => ({ ...prev, modalLoading: false }));
    }
  };

  const handleViewUser = (userId: string) => {
    setState((prev) => ({
      ...prev,
      userModalVisible: true,
      selectedUserId: userId,
    }));
  };

  return (
    <div className="p-0 sm:p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Quản lý công việc</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreateTask}
        >
          Tạo công việc
        </Button>
      </div>

      <TaskFilter
        onFilter={handleFilter}
        isAdmin={isAdmin}
        loading={state.loading}
      />

      <TaskTable
        tasks={state.tasks}
        paging={state.paging}
        loading={state.loading}
        onPageChange={handlePageChange}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
        onApproveTask={handleApproveTask}
        onRejectTask={handleRejectTask}
        onViewUser={handleViewUser}
      />

      <TaskFormModal
        visible={state.modalVisible}
        onCancel={handleModalCancel}
        onSubmit={handleModalSubmit}
        task={state.selectedTask}
        loading={state.modalLoading}
      />

      <UserModal
        userId={state.selectedUserId || ''}
        open={state.userModalVisible}
        onClose={() =>
          setState((prev) => ({ ...prev, userModalVisible: false }))
        }
      />
    </div>
  );
};

export default Task;
