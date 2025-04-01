import React from 'react';
import { Button } from 'antd';
import { User } from '@/models';

interface ProfileFieldProps {
  label: string;
  value: string | number | boolean | undefined;
  onEdit: () => void;
}

const ProfileField: React.FC<ProfileFieldProps> = ({
  label,
  value,
  onEdit,
}) => {
  const renderValue = (value: string | number | boolean | undefined) => {
    if (value === undefined || value === '') {
      return <span className="text-red-500">Chưa cập nhật</span>;
    }
    return value.toString();
  };

  return (
    <div className="flex items-center justify-between py-4 border-b">
      <div className="font-medium text-gray-700 w-[150px]">{label}</div>
      <div className="flex-1 text-center">
        <span className="text-gray-600">{renderValue(value)}</span>
      </div>
      <div className="w-[100px] text-right">
        <Button type="primary" className="bg-[#291D4C]" onClick={onEdit}>
          Chỉnh sửa
        </Button>
      </div>
    </div>
  );
};

export default ProfileField;
