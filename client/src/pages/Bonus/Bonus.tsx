import { useEffect, useState } from 'react';
import { Row } from 'antd';
import { Advertisement } from '@/models/Advertisement';
import BonusLeftContainer from './components/BonusLeftContainer';
import BonusRightContainer from './components/BonusRightContainer';
import useDebouncedValue from '@hooks/useDebouncedValue.tsx';
import advertisementService from '@features/abs/AdvertisementService.ts';
import transactionService from '@features/transaction/transactionService.ts';
import { TransactionStatus } from '@/models';




const Bonus = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebouncedValue(searchTerm, 500);
  const [ads, setAds] = useState<Advertisement[]>([]);
  useEffect(() => {
    advertisementService.findAll(8, 1)
        .then((d) => setAds(d.data))
  }, []);

 


  return (
    <div className="p-6">
      <h1 className="mb-6 text-3xl text-[#291D4C] font-bold">Quà tặng</h1>

      <Row gutter={24}>
        {/* Left Column */}
        <BonusLeftContainer
          sampleAds={ads.slice(0, 5)}
          searchTerm={debouncedSearchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Right Column - Vertical Ads */}
        <BonusRightContainer sampleAds={ads.slice(4, 10)} />
      </Row>
    </div>
  );
};

export default Bonus;
