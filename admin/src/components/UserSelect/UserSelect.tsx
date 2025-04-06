import React, { useEffect, useState } from 'react';
import { Select } from 'antd';
import { User } from '@/models';
import UserService from '@/features/user/userService';
import { debounce } from 'lodash';
import { UserRole } from '@/models/enums';

const { Option } = Select;

interface UserSelectProps {
  mode?: 'multiple' | 'tags';
  placeholder: string;
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  roles: UserRole[];
  label?: string;
}

const UserSelect: React.FC<UserSelectProps> = ({
  mode,
  placeholder,
  value,
  onChange,
  roles,
  label,
}) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    hasMore: true,
    searchText: '',
  });

  const fetchUsers = async (page = 1, searchQuery = '') => {
    setLoading(true);
    try {
      const query: any = {
        role: roles,
      };

      if (searchQuery) {
        query.username = searchQuery;
        query.fullName = searchQuery;
      }

      const response = await UserService.getAllUsers(page, 20, query);
      if (response.err === 0) {
        setUsers((prev) =>
          page === 1 ? response.data.data : [...prev, ...response.data.data]
        );

        setPagination((prev) => ({
          ...prev,
          hasMore:
            response.data.paging.current_page <
            response.data.paging.total_pages,
        }));
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreUsers = () => {
    if (!loading && pagination.hasMore) {
      const nextPage = pagination.page + 1;
      setPagination((prev) => ({
        ...prev,
        page: nextPage,
      }));
      fetchUsers(nextPage, pagination.searchText);
    }
  };

  const handleSearch = debounce((value: string) => {
    setPagination({
      page: 1,
      hasMore: true,
      searchText: value,
    });
    fetchUsers(1, value);
  }, 300);

  useEffect(() => {
    fetchUsers(1);
  }, []);

  return (
    <Select
      mode={mode}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      allowClear
      filterOption={false}
      onSearch={handleSearch}
      loading={loading}
      onPopupScroll={(e) => {
        const target = e.target as HTMLDivElement;
        if (
          target.scrollTop + target.clientHeight >=
          target.scrollHeight - 20
        ) {
          loadMoreUsers();
        }
      }}
    >
      {users.map((user) => (
        <Option key={user._id} value={user._id}>
          {user.fullName || user.username} ({user.username})
        </Option>
      ))}
    </Select>
  );
};

export default UserSelect;
