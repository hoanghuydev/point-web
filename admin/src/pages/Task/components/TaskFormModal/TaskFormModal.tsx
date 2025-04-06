import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber, Button } from 'antd';
import { Task } from '@/models';
import { TaskStatus, TaskType, UserRole } from '@/models/enums';
import UserSelect from '../../../../components/UserSelect/UserSelect';
import TaskStatusTag from '@/components/TaskStatusTag/TaskStatusTag';
import TaskTypeTag from '@/components/TaskTypeTag/TaskTypeTag';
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
    }
  }, [visible, task, form]);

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
          {isEditing ? 'Cập nhật' : 'Tạo'}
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
          <TextArea rows={4} placeholder="Nhập chi tiết mô tả công việc" />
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
                  <TaskTypeTag type={type} />
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="points"
            label="Điểm"
            rules={[{ required: true, message: 'Vui lòng nhập điểm' }]}
          >
            <InputNumber
              min={0}
              placeholder="Nhập điểm"
              style={{ width: '100%' }}
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Form.Item name="assignedTo" label="Giao cho">
            <UserSelect
              placeholder="Chọn người thực hiện"
              roles={[UserRole.COLLABORATOR, UserRole.SETTLEMENT_COLLABORATOR]}
            />
          </Form.Item>
        </div>

        {isEditing && (
          <>
            <Form.Item name="status" label="Trạng thái">
              <Select placeholder="Chọn trạng thái">
                {Object.values(TaskStatus).map((status) => (
                  <Option key={status} value={status}>
                    <TaskStatusTag status={status} />
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="completionDetails" label="Chi tiết hoàn thành">
              <TextArea
                rows={3}
                placeholder="Nhập chi tiết hoàn thành công việc (nếu có)"
              />
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default TaskFormModal;
