import React from 'react';
import { Modal, Form, Input } from 'antd';
import { User } from '@/models';

interface ModalEditInfoProps {
  isOpen: boolean;
  editField: keyof User | '';
  onCancel: () => void;
  onSubmit: () => void;
  form: any;
  fields: { label: string; key: keyof User }[];
}

const ModalEditInfo: React.FC<ModalEditInfoProps> = ({
  isOpen,
  editField,
  onCancel,
  onSubmit,
  form,
  fields,
}) => {
  return (
    <Modal
      title={`Chỉnh sửa ${
        fields.find((f) => f.key === editField)?.label || ''
      }`}
      open={isOpen}
      onOk={onSubmit}
      onCancel={onCancel}
      okButtonProps={{ className: 'bg-[#291D4C]' }}
      destroyOnClose
    >
      <Form form={form} preserve={false}>
        <Form.Item name={editField}>
          <Input
            placeholder={`Nhập ${
              fields.find((f) => f.key === editField)?.label || ''
            }`}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSubmit();
              }
            }}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalEditInfo;
