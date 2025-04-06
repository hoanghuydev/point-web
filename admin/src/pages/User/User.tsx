import React, { useEffect, useState } from 'react';
import { Card, Button, Spin } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import UserTable from './components/UserTable/UserTable';
import UserUpdateModal from './components/UserUpdateModal/UserUpdateModal';
import { User } from '@/models';
import userService from '@/features/user/userService';
import { toast } from 'react-toastify';
import UserModal from '@/components/UserModal/UserModal';

const UserPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [paging, setPaging] = useState({
    current_page: 1,
    total_items: 0,
    total_pages: 1,
    items_per_page: 10,
  });
  const [loading, setLoading] = useState(false);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const fetchUsers = async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const response = await userService.getAllUsers(page, limit);
      if (response.err === 0) {
        setUsers(response.data.data);
        setPaging(response.data.paging);
      } else {
        toast.error(response.mes || 'Failed to fetch users');
      }
    } catch (error) {
      toast.error('Failed to fetch users');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handlePageChange = (page: number, pageSize: number) => {
    fetchUsers(page, pageSize);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setUpdateModalVisible(true);
  };

  const handleViewUser = (userId: string) => {
    setSelectedUserId(userId);
    setViewModalVisible(true);
  };

  const handleUpdateUser = async (values: Partial<User>) => {
    if (!selectedUser) return;

    setUpdateLoading(true);
    try {
      const response = await userService.updateUserInfo(
        selectedUser._id,
        values
      );
      if (response.err === 0) {
        toast.success('User updated successfully');
        setUpdateModalVisible(false);
        fetchUsers(paging.current_page, paging.items_per_page);
      } else {
        toast.error(response.mes || 'Failed to update user');
      }
    } catch (error) {
      toast.error('Failed to update user');
      console.error(error);
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    setLoading(true);
    try {
      const response = await userService.deleteUser(userId);
      if (response.err === 0) {
        toast.success('User deleted successfully');
        fetchUsers(paging.current_page, paging.items_per_page);
      } else {
        toast.error(response.mes || 'Failed to delete user');
      }
    } catch (error) {
      toast.error('Failed to delete user');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <Card
        title="Quản lý người dùng"
        extra={
          <div className="flex gap-2">
            <Button
              icon={<ReloadOutlined />}
              onClick={() =>
                fetchUsers(paging.current_page, paging.items_per_page)
              }
            >
              Tải lại
            </Button>
          </div>
        }
      >
        {loading && !users.length ? (
          <div className="flex justify-center p-10">
            <Spin size="large" />
          </div>
        ) : (
          <UserTable
            users={users}
            paging={paging}
            loading={loading}
            onPageChange={handlePageChange}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onViewUser={handleViewUser}
          />
        )}
      </Card>

      <UserUpdateModal
        visible={updateModalVisible}
        onCancel={() => setUpdateModalVisible(false)}
        onSubmit={handleUpdateUser}
        user={selectedUser}
        loading={updateLoading}
      />

      <UserModal
        userId={selectedUserId || ''}
        open={viewModalVisible}
        onClose={() => setViewModalVisible(false)}
      />
    </div>
  );
};

export default UserPage;
