import { useState } from 'react';
import { Row } from 'antd';
import { Advertisement } from '@/models/Advertisement';
import BonusLeftContainer from './components/BonusLeftContainer';
import BonusRightContainer from './components/BonusRightContainer';
import useDebouncedValue from '@hooks/useDebouncedValue.tsx';
const sampleAds: Advertisement[] = [
  {
    _id: '1',
    title: 'Khuyến mãi tháng 4',
    content: 'Giảm 50% điểm đổi quà',
    imageUrl: 'https://placehold.co/400x150/291D4C/FFF?text=Sale',
    isActive: true,
    createdBy: 'system',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    title: 'Ưu đãi đặc biệt',
    content: 'Tặng thêm 100 điểm',
    imageUrl: 'https://placehold.co/400x150/291D4C/FFF?text=Special',
    isActive: true,
    createdBy: 'system',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    title: 'Quà tặng mới',
    content: 'Sản phẩm độc quyền',
    imageUrl: 'https://placehold.co/400x150/291D4C/FFF?text=New',
    isActive: true,
    createdBy: 'system',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    title: 'Chương trình thành viên',
    content: 'Tích điểm nhận quà',
    imageUrl: 'https://placehold.co/400x150/291D4C/FFF?text=Member',
    isActive: true,
    createdBy: 'system',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const Bonus = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebouncedValue(searchTerm, 500);


  return (
    <div className="p-6">
      <h1 className="mb-6 text-3xl text-[#291D4C] font-bold">Quà tặng</h1>

      <Row gutter={24}>
        {/* Left Column */}
        <BonusLeftContainer
          sampleAds={sampleAds}
          searchTerm={debouncedSearchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Right Column - Vertical Ads */}
        <BonusRightContainer sampleAds={sampleAds} />
      </Row>
    </div>
  );
};

export default Bonus;
