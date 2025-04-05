import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { authStateSelector } from '@/redux/selector';
import { Form } from 'antd';
import UserService from '@/features/user/userService';
import { User } from '@/models';
import { useAppDispatch } from '@/redux/hook';
import { getProfile } from '@/features/auth/authSlice';
import ProfileField from './components/ProfileField';
import ModalEditInfo from './components/ModalEditInfo';
import { toast } from 'react-toastify';
const Profile: React.FC = () => {
  const { me } = useSelector(authStateSelector);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editField, setEditField] = useState<keyof User | ''>('');
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getProfile());
  }, []);

  const profileFields = [
    { label: 'Số điện thoại', key: 'phone' as keyof User },
    { label: 'Địa chỉ', key: 'address' as keyof User },
    { label: 'Họ và tên', key: 'fullName' as keyof User },
    { label: 'Email', key: 'email' as keyof User },
    { label: 'Zalo', key: 'zalo' as keyof User },
    { label: 'Facebook', key: 'facebook' as keyof User },
    { label: 'Telegram', key: 'telegram' as keyof User },
    { label: 'Whatsapp', key: 'whatsapp' as keyof User },
    { label: 'Viber', key: 'viber' as keyof User },
    { label: 'Tiktok', key: 'tiktok' as keyof User },
    { label: 'Shopee', key: 'shopee' as keyof User },
  ];

  const handleEdit = (field: keyof User) => {
    setEditField(field);
    form.setFieldsValue({ [field]: me?.[field]?.toString() || '' });
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditField('');
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (me?._id && editField) {
        const updateData: Partial<User> = { [editField]: values[editField] };
        await UserService.updateUserInfo(me._id, updateData as User);
        toast.success('Cập nhật thành công');
        dispatch(getProfile());
        setIsModalOpen(false);
        setEditField('');
        form.resetFields();
      }
    } catch (error) {
      toast.error('Cập nhật thất bại');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold">Xin chào, {me?.fullName}</h1>
        <div className="text-xl font-bold">Điểm hiện có là {me?.points}</div>
      </div>
      <div className="space-y-4">
        {profileFields.map((field) => (
          <ProfileField
            key={field.key}
            label={field.label}
            value={me?.[field.key]}
            onEdit={() => handleEdit(field.key)}
          />
        ))}
      </div>

      <ModalEditInfo
        isOpen={isModalOpen}
        editField={editField}
        onCancel={handleCancel}
        onSubmit={handleSubmit}
        form={form}
        fields={profileFields}
      />
    </div>
  );
};

export default Profile;
