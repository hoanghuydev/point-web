import { Table, Button, Space, Popconfirm, Input, Tooltip } from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { Reward } from '@/models';
import type { ColumnsType } from 'antd/es/table';
import { formatDate } from '@/utils/dateUtils';
import RewardTypeTag from '@/components/RewardTypeTag/RewardTypeTag';
import StatusTag from '@/components/StatusTag/StatusTag';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';
import useDebouncedValue from '@/hooks/useDebouncedValue';
import { useEffect, useState } from 'react';

interface RewardTableProps {
  rewards: Reward[];
  paging: {
    current_page: number;
    total_items: number;
    total_pages: number;
    items_per_page: number;
  };
  loading: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEditReward: (reward: Reward) => void;
  onDeleteReward: (rewardId: string) => void;
  onViewReward: (reward: Reward) => void;
  onSearch: (value: string) => void;
}

// Extracted action buttons to a separate component
const ActionButtons: React.FC<{
  record: Reward;
  onView: (reward: Reward) => void;
  onEdit: (reward: Reward) => void;
  onDelete: (rewardId: string) => void;
  size?: 'small' | 'middle' | 'large';
}> = ({ record, onView, onEdit, onDelete, size = 'small' }) => (
  <Space size={size === 'small' ? 'small' : 'middle'}>
    <Button icon={<EyeOutlined />} size={size} onClick={() => onView(record)} />
    <Button
      icon={<EditOutlined />}
      size={size}
      onClick={() => onEdit(record)}
    />
    <Popconfirm
      title="Bạn có chắc chắn muốn xóa phần thưởng này?"
      onConfirm={() => onDelete(record._id)}
      okText="Có"
      cancelText="Không"
      placement="left"
    >
      <Button icon={<DeleteOutlined />} size={size} danger />
    </Popconfirm>
  </Space>
);

const RewardTable: React.FC<RewardTableProps> = ({
  rewards,
  paging,
  loading,
  onPageChange,
  onEditReward,
  onDeleteReward,
  onViewReward,
  onSearch,
}) => {
  const { isMobile } = useResponsive();

  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebouncedValue(searchTerm, 500);

  

  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  const mobileColumns = [
    {
      title: 'Thông tin phần thưởng',
      key: 'info',
      render: (record: Reward) => (
        <div className="flex items-start">
          <img
            src={record.imageUrl || '/placeholder-image.png'}
            alt="Reward"
            style={{
              width: 50,
              height: 50,
              objectFit: 'cover',
              borderRadius: '4px',
              marginRight: '12px',
            }}
          />
          <div style={{ flexGrow: 1, minWidth: 0 }}>
            <div
              className="font-bold text-sm"
              style={{ wordBreak: 'break-word' }}
            >
              {record.name}
            </div>
            <Tooltip title={record.description}>
              <div
                className="text-xs text-gray-500 mt-1 mb-1"
                style={{
                  width: '100%',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {record.description}
              </div>
            </Tooltip>
            <div className="flex flex-wrap gap-1 mt-1">
              <RewardTypeTag type={record.type} />
              <StatusTag isActive={record.isActive} />
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Điểm: {record.points} | Số lượng: {record.stock}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 110,
      render: (_: any, record: Reward) => (
        <ActionButtons
          record={record}
          onView={onViewReward}
          onEdit={onEditReward}
          onDelete={onDeleteReward}
          size="small"
        />
      ),
    },
  ];

  const desktopColumns: ColumnsType<Reward> = [
    {
      title: 'Hình ảnh',
      dataIndex: 'imageUrl',
      key: 'imageUrl',
      width: 80,
      render: (imageUrl: string) => (
        <img
          src={imageUrl || '/placeholder-image.png'}
          alt="Reward"
          style={{
            width: 60,
            height: 60,
            objectFit: 'cover',
            borderRadius: '4px',
          }}
        />
      ),
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      width: 180,
      ellipsis: {
        showTitle: false,
      },
      render: (name: string) => (
        <Tooltip placement="topLeft" title={name}>
          <span>{name}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      render: (description: string) => (
        <Tooltip placement="topLeft" title={description}>
          <span>{description}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Điểm',
      dataIndex: 'points',
      key: 'points',
      width: 80,
      render: (points: number) => <span>{points}</span>,
    },
    {
      title: 'Số lượng',
      dataIndex: 'stock',
      key: 'stock',
      width: 80,
    },
    {
      title: 'Loại',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type) => <RewardTypeTag type={type} />,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 100,
      render: (isActive) => <StatusTag isActive={isActive} />,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 130,
      render: (date: string) => <span>{formatDate(date)}</span>,
    },
    {
      title: 'Thao tác',
      key: 'action',
      fixed: 'right' as const,
      width: 120,
      render: (_: any, record: Reward) => (
        <ActionButtons
          record={record}
          onView={onViewReward}
          onEdit={onEditReward}
          onDelete={onDeleteReward}
        />
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }} className="w-full sm:w-auto">
        <Input
          placeholder="Tìm kiếm phần thưởng"
          prefix={<SearchOutlined />}
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
          style={{ width: isMobile ? '100%' : 300 }}
        />
      </div>
      <div className="overflow-hidden">
        <Table
          rowKey="_id"
          columns={isMobile ? mobileColumns : desktopColumns}
          dataSource={rewards}
          loading={loading}
          pagination={{
            current: paging.current_page,
            pageSize: paging.items_per_page,
            total: paging.total_items,
            onChange: onPageChange,
            responsive: true,
            size: isMobile ? 'small' : 'default',
            showSizeChanger: !isMobile,
          }}
          size={isMobile ? 'small' : 'middle'}
          scroll={isMobile ? undefined : { x: 1050 }}
          className="reward-table"
          style={{ overflowX: 'auto' }}
        />
      </div>
    </div>
  );
};

export default RewardTable;
