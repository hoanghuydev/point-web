import React, { useEffect, useState } from 'react';
import { Modal, Descriptions, Tag, Image, Typography, Divider } from 'antd';
import { Reward } from '@/models';
import { RewardType } from '@/models/enums';
import { formatDate } from '@/utils/dateUtils';
import RewardTypeTag from '@/components/RewardTypeTag/RewardTypeTag';
const { Title } = Typography;

interface RewardDetailModalProps {
  visible: boolean;
  onCancel: () => void;
  reward: Reward | null;
}

const RewardDetailModal: React.FC<RewardDetailModalProps> = ({
  visible,
  onCancel,
  reward,
}) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth < 768;

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  if (!reward) return null;

  return (
    <Modal
      open={visible}
      title="Chi tiết phần thưởng"
      onCancel={onCancel}
      footer={null}
      width={isMobile ? '100%' : 800}
      style={
        isMobile ? { top: 0, maxWidth: '100vw', margin: 0, padding: 0 } : {}
      }
      bodyStyle={isMobile ? { padding: '12px' } : {}}
      className={isMobile ? 'mobile-modal' : ''}
    >
      <div className="text-center mb-5">
        <Image
          src={reward.imageUrl || '/placeholder-image.png'}
          alt={reward.name}
          style={{
            maxWidth: '100%',
            maxHeight: isMobile ? 200 : 300,
            objectFit: 'contain',
          }}
        />
      </div>

      <Descriptions
        bordered
        column={isMobile ? 1 : 2}
        size={isMobile ? 'small' : 'default'}
        labelStyle={isMobile ? { padding: '8px' } : {}}
        contentStyle={isMobile ? { padding: '8px' } : {}}
      >
        <Descriptions.Item label="Tên phần thưởng" span={isMobile ? 1 : 2}>
          {reward.name}
        </Descriptions.Item>
        <Descriptions.Item label="Mô tả" span={isMobile ? 1 : 2}>
          {reward.description || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="Điểm cần thiết">
          {reward.points}
        </Descriptions.Item>
        <Descriptions.Item label="Số lượng tồn kho">
          {reward.stock}
        </Descriptions.Item>
        <Descriptions.Item label="Loại phần thưởng">
          <RewardTypeTag type={reward.type} />
        </Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          <Tag color={reward.isActive ? 'green' : 'red'}>
            {reward.isActive ? 'Hoạt động' : 'Không hoạt động'}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Ngày tạo">
          {formatDate(reward.createdAt)}
        </Descriptions.Item>
        <Descriptions.Item label="Cập nhật lần cuối">
          {formatDate(reward.updatedAt)}
        </Descriptions.Item>
      </Descriptions>

      {reward.type === RewardType.VOUCHER &&
        reward.codes &&
        reward.codes.length > 0 && (
          <>
            <Divider className={isMobile ? 'my-3' : ''} />
            <Title
              level={isMobile ? 5 : 4}
              className={isMobile ? 'text-base' : ''}
            >
              Danh sách mã voucher ({reward.codes.length})
            </Title>
            <div
              className="overflow-y-auto p-2 border border-gray-200 rounded"
              style={{
                maxHeight: isMobile ? 150 : 200,
              }}
            >
              {reward.codes.map((code, index) => (
                <Tag key={index} className="m-1">
                  {code}
                </Tag>
              ))}
            </div>
          </>
        )}
    </Modal>
  );
};

export default RewardDetailModal;
