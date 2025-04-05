import React, { useEffect, useState } from 'react';
import { Modal, Form, Input, Select, InputNumber, Button, Spin } from 'antd';
import { Task } from '@/models';
import { TaskStatus, TaskType } from '@/models/enums';
import UserService from '@/features/user/userService';
import { User } from '@/models';

const { Option } = Select;
const { TextArea } = Input;

interface TaskFormModalProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: Partial<Task>) => Promise<void>;
  task: Task | null;
  loading: boolean;
}

const TaskFormModal: React.FC<TaskFormModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  task,
  loading,
}) => {
  const [form] = Form.useForm();
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const isEditing = !!task;

  useEffect(() => {
    if (visible) {
      form.resetFields();

      if (task) {
        form.setFieldsValue({
          title: task.title,
          description: task.description,
          type: task.type,
          points: task.points,
          status: task.status,
          assignedTo:
            typeof task.assignedTo === 'string'
              ? task.assignedTo
              : task.assignedTo?._id,
          completionDetails: task.completionDetails || '',
        });
      }

      fetchUsers();
    }
  }, [visible, task, form]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const response = await UserService.getAllUsers(1, 100);
      if (response.err === 0) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await onSubmit(values);
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  return (
    <Modal
      title={isEditing ? 'Cập nhật công việc' : 'Tạo công việc mới'}
      open={visible}
      onCancel={onCancel}
      width={700}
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
          {isEditing ? 'Cập nhật' : 'Tạo mới'}
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          title: '',
          description: '',
          type: TaskType.NORMAL,
          points: 0,
          assignedTo: undefined,
          completionDetails: '',
        }}
      >
        <Form.Item
          name="title"
          label="Tiêu đề"
          rules={[
            { required: true, message: 'Vui lòng nhập tiêu đề công việc' },
          ]}
        >
          <Input placeholder="Nhập tiêu đề công việc" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Mô tả"
          rules={[{ required: true, message: 'Vui lòng nhập mô tả công việc' }]}
        >
          <TextArea rows={4} placeholder="Nhập mô tả chi tiết về công việc" />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="type"
            label="Loại công việc"
            rules={[
              { required: true, message: 'Vui lòng chọn loại công việc' },
            ]}
          >
            <Select placeholder="Chọn loại công việc">
              {Object.values(TaskType).map((type) => (
                <Option key={type} value={type}>
                  {type}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="points"
            label="Điểm thưởng"
            rules={[{ required: true, message: 'Vui lòng nhập điểm thưởng' }]}
          >
            <InputNumber
              min={0}
              placeholder="Nhập điểm thưởng"
              style={{ width: '100%' }}
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Form.Item name="assignedTo" label="Giao cho">
            <Select
              placeholder="Chọn người thực hiện"
              loading={loadingUsers}
              allowClear
              showSearch
              optionFilterProp="children"
            >
              {users.map((user) => (
                <Option key={user._id} value={user._id}>
                  {user.fullName} ({user.username})
                </Option>
              ))}
            </Select>
          </Form.Item>
        </div>

        {isEditing && (
          <Form.Item name="completionDetails" label="Chi tiết hoàn thành">
            <TextArea
              rows={3}
              placeholder="Nhập chi tiết về việc hoàn thành công việc (nếu có)"
            />
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
};

export default TaskFormModal;
