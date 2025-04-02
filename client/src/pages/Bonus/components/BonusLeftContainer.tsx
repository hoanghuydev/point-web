import { Row } from 'antd';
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

const sampleRewards: Reward[] = [
    {
        _id: '1',
        name: 'Thẻ điện thoại 100k',
        description: 'Thẻ cào điện thoại mệnh giá 100.000đ',
        pointsRequired: 1000,
        stock: 50,
        imageUrl: 'https://placehold.co/300x200/291D4C/FFF?text=Phone+Card',
        isActive: true,
        createdBy: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        _id: '2',
        name: 'Voucher Shopee 200k',
        description: 'Voucher giảm giá 200.000đ trên Shopee',
        pointsRequired: 2000,
        stock: 30,
        imageUrl: 'https://placehold.co/300x200/291D4C/FFF?text=Shopee',
        isActive: true,
        createdBy: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        _id: '3',
        name: 'Thẻ Netflix 1 tháng',
        description: 'Gói Premium Netflix 1 tháng',
        pointsRequired: 3000,
        stock: 20,
        imageUrl: 'https://placehold.co/300x200/291D4C/FFF?text=Netflix',
        isActive: true,
        createdBy: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        _id: '4',
        name: 'Tai nghe Bluetooth',
        description: 'Tai nghe không dây chất lượng cao',
        pointsRequired: 5000,
        stock: 10,
        imageUrl: 'https://placehold.co/300x200/291D4C/FFF?text=Headphones',
        isActive: true,
        createdBy: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        _id: '5',
        name: 'Thẻ Game Steam',
        description: 'Thẻ nạp Steam trị giá 500.000đ',
        pointsRequired: 5000,
        stock: 15,
        imageUrl: 'https://placehold.co/300x200/291D4C/FFF?text=Steam',
        isActive: true,
        createdBy: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        _id: '6',
        name: 'Áo thun Limited',
        description: 'Áo thun phiên bản giới hạn',
        pointsRequired: 4000,
        stock: 25,
        imageUrl: 'https://placehold.co/300x200/291D4C/FFF?text=T-Shirt',
        isActive: true,
        createdBy: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
];
const pageSize = 6;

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
    useEffect(() => {
        rewardService.getAvailableReward(limit, currentPage, searchTerm)
            .then(value => {
                console.log(value.data);
                setRewards(value.data);
                setTotal(value.totalItems)
            });

    }, [currentPage, searchTerm]);



    return (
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
                        <RewardCard reward={reward} />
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
    );
};

export default BonusLeftContainer;
