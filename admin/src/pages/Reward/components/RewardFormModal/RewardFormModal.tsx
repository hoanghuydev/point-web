import React, { useEffect, useState } from 'react';
import {
  Modal,
  Form,
  Input,
  Button,
  InputNumber,
  Select,
  Upload,
  Space,
  Tag,
  message,
  Switch,
  Typography,
} from 'antd';
import {
  PlusOutlined,
  UploadOutlined,
  MinusCircleOutlined,
} from '@ant-design/icons';
import { Reward } from '@/models';
import { RewardType } from '@/models/enums';
import type { RcFile, UploadFile, UploadProps } from 'antd/es/upload/interface';
import { toast } from 'react-toastify';

const { Option } = Select;
const { TextArea } = Input;
const { Title } = Typography;

interface RewardFormModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: Partial<Reward>, codes: string[]) => void;
  reward: Reward | null;
  loading: boolean;
  onFileChange: (file: File) => void;
}

const RewardFormModal: React.FC<RewardFormModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  reward,
  loading,
  onFileChange,
}) => {
  const [form] = Form.useForm();
  const [codes, setCodes] = useState<string[]>([]);
  const [inputVisible, setInputVisible] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [rewardType, setRewardType] = useState<RewardType>(RewardType.PHYSICAL);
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

  useEffect(() => {
    if (visible) {
      form.resetFields();
      if (reward) {
        form.setFieldsValue({
          name: reward.name,
          description: reward.description,
          points: reward.points,
          stock: reward.stock,
          type: reward.type,
          isActive: reward.isActive,
        });
        setCodes(reward.codes || []);
        setRewardType(reward.type);

        // Display existing image
        if (reward.imageUrl) {
          setFileList([
            {
              uid: '-1',
              name: 'image.png',
              status: 'done',
              url: reward.imageUrl,
            },
          ]);
        } else {
          setFileList([]);
        }
      } else {
        setCodes([]);
        setFileList([]);
        setRewardType(RewardType.PHYSICAL);
      }
    }
  }, [visible, reward, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      // Check if codes length matches stock for vouchers
      if (values.type === RewardType.VOUCHER && codes.length !== values.stock) {
        toast.error('Số lượng mã voucher phải bằng số lượng tồn kho');
        return;
      }

      onSubmit(values, codes);
    });
  };

  const handleClose = (removedTag: string) => {
    const newCodes = codes.filter((code) => code !== removedTag);
    setCodes(newCodes);
  };

  const showInput = () => {
    setInputVisible(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = () => {
    if (inputValue && !codes.includes(inputValue)) {
      setCodes([...codes, inputValue]);
    }
    setInputVisible(false);
    setInputValue('');
  };

  const beforeUpload = (file: RcFile) => {
    const isJpgOrPng =
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/webp';
    if (!isJpgOrPng) {
      toast.error('Chỉ hỗ trợ upload file JPG/PNG/WEBP!');
      return false;
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      toast.error('Kích thước ảnh phải nhỏ hơn 2MB!');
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

  const handleTypeChange = (value: RewardType) => {
    setRewardType(value);
    if (value === RewardType.VOUCHER && form.getFieldValue('stock') > 0) {
      // Generate suggestion codes for vouchers
      const newCodes = [];
      for (let i = 0; i < form.getFieldValue('stock'); i++) {
        newCodes.push(
          `CODE${Math.random().toString(36).substring(2, 8).toUpperCase()}`
        );
      }
      setCodes(newCodes);
    }
  };

  return (
    <Modal
      open={visible}
      title={reward ? 'Chỉnh sửa phần thưởng' : 'Tạo phần thưởng mới'}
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
          {reward ? 'Cập nhật' : 'Tạo mới'}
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
          isActive: true,
          type: RewardType.PHYSICAL,
        }}
      >
        <Form.Item
          name="name"
          label="Tên phần thưởng"
          rules={[{ required: true, message: 'Vui lòng nhập tên phần thưởng' }]}
        >
          <Input placeholder="Nhập tên phần thưởng" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Mô tả"
          rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
        >
          <TextArea rows={isMobile ? 3 : 4} placeholder="Nhập mô tả chi tiết" />
        </Form.Item>

        <div className="flex flex-col sm:flex-row sm:gap-4">
          <Form.Item
            name="points"
            label="Điểm cần thiết"
            rules={[
              { required: true, message: 'Vui lòng nhập điểm cần thiết' },
            ]}
            className="w-full sm:w-1/2"
          >
            <InputNumber
              min={1}
              placeholder="Nhập số điểm"
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item
            name="stock"
            label="Số lượng tồn kho"
            rules={[
              { required: true, message: 'Vui lòng nhập số lượng tồn kho' },
            ]}
            className="w-full sm:w-1/2"
          >
            <InputNumber
              min={1}
              placeholder="Nhập số lượng tồn kho"
              style={{ width: '100%' }}
              onChange={(value) => {
                if (rewardType === RewardType.VOUCHER && value) {
                  // Reset codes when stock changes for vouchers
                  setCodes([]);
                }
              }}
            />
          </Form.Item>
        </div>

        <div className="flex flex-col sm:flex-row sm:gap-4">
          <Form.Item
            name="type"
            label="Loại phần thưởng"
            rules={[
              { required: true, message: 'Vui lòng chọn loại phần thưởng' },
            ]}
            className="w-full sm:w-1/2"
          >
            <Select onChange={handleTypeChange}>
              <Option value={RewardType.PHYSICAL}>Vật phẩm</Option>
              <Option value={RewardType.DIGITAL}>Số hóa</Option>
              <Option value={RewardType.VOUCHER}>Voucher</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="isActive"
            label="Trạng thái"
            valuePropName="checked"
            className="w-full sm:w-1/2"
          >
            <Switch
              checkedChildren="Hoạt động"
              unCheckedChildren="Không hoạt động"
            />
          </Form.Item>
        </div>

        <Form.Item
          label="Hình ảnh"
          rules={[
            {
              validator: (_, value) => {
                if (!reward && fileList.length === 0) {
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

        {rewardType === RewardType.VOUCHER && (
          <div className={isMobile ? 'mb-4' : ''}>
            <Title level={5}>Mã Voucher</Title>
            <div className="mb-4 max-h-40 overflow-y-auto p-2 border border-gray-200 rounded">
              <Space size={[0, 8]} wrap>
                {codes.map((code) => (
                  <Tag
                    key={code}
                    closable
                    onClose={() => handleClose(code)}
                    style={{ marginBottom: 8 }}
                  >
                    {code}
                  </Tag>
                ))}
                {inputVisible ? (
                  <Input
                    type="text"
                    size="small"
                    style={{ width: isMobile ? 80 : 100 }}
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleInputConfirm}
                    onPressEnter={handleInputConfirm}
                    autoFocus
                  />
                ) : (
                  <Tag onClick={showInput} style={{ cursor: 'pointer' }}>
                    <PlusOutlined /> Thêm mã
                  </Tag>
                )}
              </Space>
            </div>
            <p style={{ color: '#ff4d4f' }}>
              {form.getFieldValue('stock') &&
              codes.length !== form.getFieldValue('stock')
                ? `Cần thêm ${
                    form.getFieldValue('stock') - codes.length
                  } mã nữa`
                : ''}
            </p>
          </div>
        )}
      </Form>
    </Modal>
  );
};

export default RewardFormModal;
