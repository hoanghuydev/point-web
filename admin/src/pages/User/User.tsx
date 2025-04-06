import React, { useEffect, useState } from 'react';
import { Card, Button, Spin, Select } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import UserTable from './components/UserTable/UserTable';
import UserUpdateModal from './components/UserUpdateModal/UserUpdateModal';
import { User } from '@/models';
import userService from '@/features/user/userService';
import { toast } from 'react-toastify';
import UserModal from '@/components/UserModal/UserModal';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';

const { Option } = Select;

const UserPage: React.FC = () => {
  const { isMobile } = useResponsive();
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

  const fetchUsers = async (page = 1, limit = paging.items_per_page) => {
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

  const handleLimitChange = (value: number) => {
    setPaging((prev) => ({
      ...prev,
      items_per_page: value,
    }));
    fetchUsers(1, value);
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

  const renderActions = () => (
    <div className={`flex ${isMobile ? 'flex-col gap-2' : 'gap-2'}`}>
      <Button
        icon={<ReloadOutlined />}
        onClick={() => fetchUsers(paging.current_page, paging.items_per_page)}
        size={isMobile ? 'small' : 'middle'}
        block={isMobile}
      >
        Tải lại
      </Button>
    </div>
  );

  const renderTableHeader = () => (
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center">
        <span className="mr-2">Hiển thị:</span>
        <Select
          value={paging.items_per_page}
          onChange={handleLimitChange}
          style={{ width: 80 }}
          size={isMobile ? 'small' : 'middle'}
        >
          <Option value={5}>5</Option>
          <Option value={10}>10</Option>
          <Option value={20}>20</Option>
          <Option value={50}>50</Option>
          <Option value={100}>100</Option>
        </Select>
        <span className="ml-2">người dùng mỗi trang</span>
      </div>
    </div>
  );

  return (
    <div className={`p-2 sm:p-4`}>
      <Card
        title="Quản lý người dùng"
        size={isMobile ? 'small' : 'default'}
        bodyStyle={isMobile ? { padding: '12px' } : {}}
        extra={renderActions()}
      >
        {renderTableHeader()}

        {loading && !users.length ? (
          <div className="flex justify-center p-2 sm:p-10">
            <Spin size={isMobile ? 'small' : 'large'} />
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
