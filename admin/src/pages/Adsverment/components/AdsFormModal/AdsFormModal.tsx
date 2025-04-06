import React, { useEffect, useState } from 'react';
import {
  Modal,
  Form,
  Input,
  Button,
  InputNumber,
  Upload,
  message,
  Typography,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { Advertisement } from '@/models';
import type { RcFile, UploadFile, UploadProps } from 'antd/es/upload/interface';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';

const { TextArea } = Input;

interface AdsFormModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: Partial<Advertisement>) => void;
  ad: Advertisement | null;
  loading: boolean;
  onFileChange: (file: File) => void;
}

const AdsFormModal: React.FC<AdsFormModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  ad,
  loading,
  onFileChange,
}) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const { isMobile } = useResponsive();

  useEffect(() => {
    if (visible) {
      form.resetFields();
      if (ad) {
        form.setFieldsValue({
          title: ad.title,
          content: ad.content,
          url: ad.url,
          priority: ad.priority,
        });

        // Display existing image
        if (ad.imageUrl) {
          setFileList([
            {
              uid: '-1',
              name: 'image.png',
              status: 'done',
              url: ad.imageUrl,
            },
          ]);
        } else {
          setFileList([]);
        }
      } else {
        setFileList([]);
      }
    }
  }, [visible, ad, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onSubmit(values);
    });
  };

  const beforeUpload = (file: RcFile) => {
    const isJpgOrPng =
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/webp';
    if (!isJpgOrPng) {
      message.error('Chỉ hỗ trợ upload file JPG/PNG/WEBP!');
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('Kích thước ảnh phải nhỏ hơn 2MB!');
      return false;
    }
    onFileChange(file);
    return false;
  };

  const uploadProps: UploadProps = {
    beforeUpload,
    fileList,
    onRemove: () => {
      setFileList([]);
    },
    onChange(info) {
      if (info.file.status !== 'uploading') {
        setFileList(info.fileList);
      }
    },
  };

  return (
    <Modal
      open={visible}
      title={ad ? 'Chỉnh sửa quảng cáo' : 'Tạo quảng cáo mới'}
      onCancel={onCancel}
      footer={[
        <Button key="back" onClick={onCancel}>
          Hủy
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={handleSubmit}
        >
          {ad ? 'Cập nhật' : 'Tạo mới'}
        </Button>,
      ]}
      width={isMobile ? '100%' : 800}
      style={
        isMobile ? { top: 0, maxWidth: '100vw', margin: 0, padding: 0 } : {}
      }
      bodyStyle={isMobile ? { padding: '12px' } : {}}
      className={isMobile ? 'mobile-modal' : ''}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          priority: 0,
        }}
      >
        <Form.Item
          name="title"
          label="Tiêu đề"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
        >
          <Input placeholder="Nhập tiêu đề quảng cáo" />
        </Form.Item>

        <Form.Item
          name="content"
          label="Nội dung"
          rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
        >
          <TextArea
            rows={isMobile ? 3 : 4}
            placeholder="Nhập nội dung chi tiết"
          />
        </Form.Item>

        <Form.Item name="url" label="URL">
          <Input placeholder="Nhập URL đích (nếu có)" />
        </Form.Item>

        <Form.Item
          name="priority"
          label="Mức độ ưu tiên"
          rules={[{ required: true, message: 'Vui lòng nhập mức độ ưu tiên' }]}
        >
          <InputNumber
            min={0}
            placeholder="Nhập mức độ ưu tiên"
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="Hình ảnh"
          rules={[
            {
              validator: (_, value) => {
                if (!ad && fileList.length === 0) {
                  return Promise.reject('Vui lòng tải lên hình ảnh');
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Upload listType="picture-card" maxCount={1} {...uploadProps}>
            {fileList.length >= 1 ? null : (
              <div>
                <UploadOutlined />
                <div style={{ marginTop: 8 }}>Tải lên</div>
              </div>
            )}
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AdsFormModal;
