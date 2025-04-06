import React from 'react';
import { Modal, Descriptions, Image, Typography, Divider } from 'antd';
import { Advertisement } from '@/models';
import { formatDate } from '@/utils/dateUtils';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';

const { Title } = Typography;

interface AdsDetailModalProps {
  visible: boolean;
  onCancel: () => void;
  ad: Advertisement | null;
}

const AdsDetailModal: React.FC<AdsDetailModalProps> = ({
  visible,
  onCancel,
  ad,
}) => {
  const { isMobile } = useResponsive();

  if (!ad) return null;

  return (
    <Modal
      open={visible}
      title="Chi tiết quảng cáo"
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
          src={ad.imageUrl || '/placeholder-image.png'}
          alt={ad.title}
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
        <Descriptions.Item label="Tiêu đề" span={isMobile ? 1 : 2}>
          {ad.title}
        </Descriptions.Item>
        <Descriptions.Item label="Nội dung" span={isMobile ? 1 : 2}>
          {ad.content || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="URL" span={isMobile ? 1 : 2}>
          {ad.url ? (
            <a href={ad.url} target="_blank" rel="noopener noreferrer">
              {ad.url}
            </a>
          ) : (
            '-'
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Mức độ ưu tiên">
          {ad.priority || 0}
        </Descriptions.Item>
        <Descriptions.Item label="Ngày tạo">
          {formatDate(ad.createdAt)}
        </Descriptions.Item>
        <Descriptions.Item label="Cập nhật lần cuối">
          {formatDate(ad.updatedAt)}
        </Descriptions.Item>
        <Descriptions.Item label="Người tạo">
          {typeof ad.createdBy === 'string'
            ? ad.createdBy
            : ad.createdBy?.email || '-'}
        </Descriptions.Item>
      </Descriptions>

      {ad.url && (
        <>
          <Divider className={isMobile ? 'my-3' : ''} />
          <Title
            level={isMobile ? 5 : 4}
            className={isMobile ? 'text-base' : ''}
          >
            Preview URL
          </Title>
          <div className="overflow-hidden border border-gray-200 rounded">
            <iframe
              src={ad.url}
              title="Advertisement URL Preview"
              style={{
                width: '100%',
                height: isMobile ? '200px' : '300px',
                border: 'none',
              }}
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </>
      )}
    </Modal>
  );
};

export default AdsDetailModal;
