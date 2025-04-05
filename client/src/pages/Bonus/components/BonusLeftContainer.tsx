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
                setRewards(value.data.data);
                setTotal(value.data.paging.total_items)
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
