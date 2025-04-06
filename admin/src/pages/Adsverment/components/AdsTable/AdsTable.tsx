import React from 'react';
import { Table, Button, Space, Popconfirm, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Advertisement } from '@/models';
import type { ColumnsType } from 'antd/es/table';
import { formatDate } from '@/utils/dateUtils';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';

interface AdsTableProps {
  ads: Advertisement[];
  paging: {
    current_page: number;
    total_items: number;
    total_pages: number;
    items_per_page: number;
  };
  loading: boolean;
  onPageChange: (page: number, pageSize: number) => void;
  onEditAd: (ad: Advertisement) => void;
  onDeleteAd: (adId: string) => void;
  onViewAd: (ad: Advertisement) => void;
}

// Extracted action buttons to a separate component
const ActionButtons: React.FC<{
  record: Advertisement;
  onView: (ad: Advertisement) => void;
  onEdit: (ad: Advertisement) => void;
  onDelete: (adId: string) => void;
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
      title="Bạn có chắc chắn muốn xóa quảng cáo này?"
      onConfirm={() => onDelete(record._id)}
      okText="Có"
      cancelText="Không"
      placement="left"
    >
      <Button icon={<DeleteOutlined />} size={size} danger />
    </Popconfirm>
  </Space>
);

const AdsTable: React.FC<AdsTableProps> = ({
  ads,
  paging,
  loading,
  onPageChange,
  onEditAd,
  onDeleteAd,
  onViewAd,
}) => {
  const { isMobile } = useResponsive();

  const mobileColumns = [
    {
      title: 'Thông tin quảng cáo',
      key: 'info',
      render: (record: Advertisement) => (
        <div className="flex items-start">
          <img
            src={record.imageUrl || '/placeholder-image.png'}
            alt="Advertisement"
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
              {record.title}
            </div>
            <Tooltip title={record.content}>
              <div
                className="text-xs text-gray-500 mt-1 mb-1"
                style={{
                  width: '100%',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {record.content}
              </div>
            </Tooltip>
            <div className="text-xs text-gray-500 mt-1">
              URL:{' '}
              {record.url ? (
                <a href={record.url} target="_blank" rel="noopener noreferrer">
                  Xem
                </a>
              ) : (
                'N/A'
              )}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Ưu tiên: {record.priority || 0}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 110,
      render: (_: any, record: Advertisement) => (
        <ActionButtons
          record={record}
          onView={onViewAd}
          onEdit={onEditAd}
          onDelete={onDeleteAd}
          size="small"
        />
      ),
    },
  ];

  const desktopColumns: ColumnsType<Advertisement> = [
    {
      title: 'Hình ảnh',
      dataIndex: 'imageUrl',
      key: 'imageUrl',
      width: 80,
      render: (imageUrl: string) => (
        <img
          src={imageUrl || '/placeholder-image.png'}
          alt="Advertisement"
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
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      width: 180,
      ellipsis: {
        showTitle: false,
      },
      render: (title: string) => (
        <Tooltip placement="topLeft" title={title}>
          <span>{title}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Nội dung',
      dataIndex: 'content',
      key: 'content',
      width: 200,
      ellipsis: {
        showTitle: false,
      },
      render: (content: string) => (
        <Tooltip placement="topLeft" title={content}>
          <span>{content}</span>
        </Tooltip>
      ),
    },
    {
      title: 'URL',
      dataIndex: 'url',
      key: 'url',
      width: 150,
      ellipsis: {
        showTitle: false,
      },
      render: (url: string) =>
        url ? (
          <Tooltip placement="topLeft" title={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url}
            </a>
          </Tooltip>
        ) : (
          'N/A'
        ),
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      width: 80,
      render: (priority: number) => <span>{priority || 0}</span>,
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
      render: (_: any, record: Advertisement) => (
        <ActionButtons
          record={record}
          onView={onViewAd}
          onEdit={onEditAd}
          onDelete={onDeleteAd}
        />
      ),
    },
  ];

  return (
    <div>
      <div className="overflow-hidden">
        <Table
          rowKey="_id"
          columns={isMobile ? mobileColumns : desktopColumns}
          dataSource={ads}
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
          className="ads-table"
          style={{ overflowX: 'auto' }}
        />
      </div>
    </div>
  );
};

export default AdsTable;
