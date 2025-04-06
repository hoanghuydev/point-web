import React from 'react';
import { Card, Form, Button, Select, InputNumber, Space } from 'antd';
import { TaskStatus, TaskType, UserRole } from '@/models/enums';
import UserSelect from '../../../../components/UserSelect/UserSelect';
import TaskStatusTag from '@/components/TaskStatusTag/TaskStatusTag';
import TaskTypeTag from '@/components/TaskTypeTag/TaskTypeTag';
const { Option } = Select;

interface TaskFilterProps {
  onFilter: (values: any) => void;
  isAdmin: boolean;
  loading: boolean;
}

const TaskFilter: React.FC<TaskFilterProps> = ({
  onFilter,
  isAdmin,
  loading,
}) => {
  const [form] = Form.useForm();

  const handleReset = () => {
    form.resetFields();
    onFilter({});
  };

  const handleFinish = (values: any) => {
    onFilter(values);
  };

  return (
    <div className="mb-4">
      <Card title="Lọc công việc">
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Form.Item name="status" label="Trạng thái">
              <Select mode="multiple" placeholder="Select status" allowClear>
                {Object.values(TaskStatus).map((status) => (
                  <Option key={status} value={status}>
                    <TaskStatusTag status={status} />
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="type" label="Loại công việc">
              <Select
                mode="multiple"
                placeholder="Chọn loại công việc"
                allowClear
              >
                {Object.values(TaskType).map((type) => (
                  <Option key={type} value={type}>
                    <TaskTypeTag type={type} />
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="assignedTo" label="Giao cho">
              <UserSelect
                mode="multiple"
                placeholder="Chọn người thực hiện"
                roles={[
                  UserRole.COLLABORATOR,
                  UserRole.SETTLEMENT_COLLABORATOR,
                ]}
              />
            </Form.Item>

            {isAdmin && (
              <Form.Item name="createdBy" label="Người tạo">
                <UserSelect
                  mode="multiple"
                  placeholder="Chọn người tạo"
                  roles={[UserRole.SETTLEMENT_AGENT]}
                />
              </Form.Item>
            )}

            <Form.Item name="points" label="Điểm tối thiểu">
              <InputNumber
                min={0}
                placeholder="Điểm ≥"
                style={{ width: '100%' }}
              />
            </Form.Item>
          </div>

          <div className="flex justify-end">
            <Space>
              <Button onClick={handleReset}>Làm mới</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Áp dụng
              </Button>
            </Space>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default TaskFilter;
