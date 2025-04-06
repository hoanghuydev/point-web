import { Modal, Row } from 'antd';
import { Input } from 'antd';
import { Col } from 'antd';
import AdCard from './AdCard';
import RewardCard from './RewardCard';
import { Pagination } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Advertisement } from '@/models/Advertisement';
import { Reward } from '@/models/Reward';
import { useEffect, useState } from 'react';
import rewardService from '@features/reward/rewardService.ts';
import transactionService from '@/features/transaction/transactionService';
import { toast } from 'react-toastify';


interface BonusLeftContainerProps {
    sampleAds: Advertisement[];
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}



const BonusLeftContainer = ({
                                sampleAds,
                                searchTerm,
                                setSearchTerm,
                            }: BonusLeftContainerProps) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [rewards, setRewards] = useState<Reward[]>([]);
    const [limit, setLimit] = useState<number>(10);
    const [total, setTotal] = useState(1);
    const [reward, setReward] = useState<Reward | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

    useEffect(() => {
        rewardService.getAvailableReward(limit, currentPage, searchTerm)
            .then(value => {
                setRewards(value.data.data);
                setTotal(value.data.paging.total_items)
            });

    }, [currentPage, searchTerm]);

    const handleExchangeReward = (rewardId: string) => {
        setReward(rewards.find(r => r._id === rewardId) || null);
      }

      const handleOk = () => {
        if (!reward) return;
        setConfirmLoading(true);
        transactionService.exchangeReward(reward?._id)
          .then((data) => {
            let newRewards = rewards.map(r => r._id === data.rewardId ? {...r, stock: r.stock - 1} : r);
            setRewards(newRewards);
            toast.success("Đã đổi quà thành công!");
          })
          .catch((error) => {
            if(error.response.data.mes.includes('out of stock')){
                toast.error("Quà đã hết hạn!");
            }else if(error.response.data.mes.includes('points')){
                toast.error("Bạn không có đủ điểm để đổi quà!");
            }else{
                toast.error("Đã xảy ra lỗi!");
            }
          })
          .finally(() => {
              setConfirmLoading(false);
              setReward(null);
          });
      };
    
      const handleCancel = () => {
        setReward(null);
      };

    return (
        <>
            <Col xs={24} xl={18}>
            {/* Search Bar */}
            <div className="mb-6 w-full">
                <Input
                    size="large"
                    placeholder="Tìm kiếm quà tặng..."
                    prefix={<SearchOutlined />}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                />
            </div>

            {/* Top Ads Banner */}
            <Row gutter={[16, 16]} className="mb-8">
                {sampleAds.slice(0, 4).map((ad) => (
                    <Col span={6} key={ad._id}>
                        <AdCard ad={ad} />
                    </Col>
                ))}
            </Row>

            {/* Rewards Grid */}
            <Row gutter={[16, 16]} className="mb-8">
                {rewards.map((reward) => (
                    <Col xs={24} sm={12} key={reward._id}>
                        <RewardCard reward={reward} onExchangeReward={handleExchangeReward} />
                    </Col>
                ))}
            </Row>

            {/* Pagination */}
            <div className="flex justify-center">
                <Pagination
                    current={currentPage}
                    total={total}
                    pageSize={limit}
                    onChange={setCurrentPage}
                />
            </div>
        </Col>
        <Modal
        title={`Xác nhận`}
        open={reward !== null}
        onOk={handleOk}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
      >
        <p>Bạn có muốn dùng <b>{reward?.points}</b> điểm để đổi <b>{reward?.name}</b> không?</p>
      </Modal>
        </>
    );
};

export default BonusLeftContainer;
