import React, { useEffect, useState } from 'react';
import { Button, Card, Spin } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { toast } from 'react-toastify';
import { Reward as RewardModel } from '@/models';
import RewardService from '@/features/reward/rewardService';
import RewardTable from './components/RewardTable/RewardTable';
import RewardFormModal from './components/RewardFormModal/RewardFormModal';
import RewardDetailModal from './components/RewardDetailModal/RewardDetailModal';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';

const RewardPage: React.FC = () => {
  const { isMobile } = useResponsive();
  const [rewards, setRewards] = useState<RewardModel[]>([]);
  const [paging, setPaging] = useState({
    current_page: 1,
    total_items: 0,
    total_pages: 1,
    items_per_page: 10,
  });
  const [loading, setLoading] = useState(false);
  const [formModalVisible, setFormModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedReward, setSelectedReward] = useState<RewardModel | null>(
    null
  );
  const [formLoading, setFormLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [keyword, setKeyword] = useState('');

  const fetchRewards = async (
    page = 1,
    limit = 10,
    searchKeyword = keyword
  ) => {
    setLoading(true);
    try {
      const response = await RewardService.getAvailableRewards(
        limit,
        page,
        searchKeyword
      );
      if (response.err === 0) {
        setRewards(response.data.data);
        setPaging(response.data.paging);
      } else {
        toast.error(response.mes || 'Failed to fetch rewards');
      }
    } catch (error) {
      toast.error('Failed to fetch rewards');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRewards();
  }, []);

  const handlePageChange = (page: number, pageSize: number) => {
    fetchRewards(page, pageSize);
  };

  const handleSearch = (value: string) => {
    setKeyword(value);
    fetchRewards(1, paging.items_per_page, value);
  };

  const handleCreateReward = () => {
    setSelectedReward(null);
    setSelectedFile(null);
    setFormModalVisible(true);
  };

  const handleEditReward = (reward: RewardModel) => {
    setSelectedReward(reward);
    setSelectedFile(null);
    setFormModalVisible(true);
  };

  const handleViewReward = (reward: RewardModel) => {
    setSelectedReward(reward);
    setDetailModalVisible(true);
  };

  const handleDeleteReward = async (rewardId: string) => {
    try {
      const response = await RewardService.deleteReward(rewardId);
      if (response.err === 0) {
        toast.success('Reward deleted successfully');
        fetchRewards(paging.current_page, paging.items_per_page);
      } else {
        toast.error(response.mes || 'Failed to delete reward');
      }
    } catch (error) {
      toast.error('Failed to delete reward');
      console.error(error);
    }
  };

  const handleFormSubmit = async (
    values: Partial<RewardModel>,
    codes: string[]
  ) => {
    if (!selectedFile && !selectedReward) {
      toast.error('Please upload an image');
      return;
    }

    setFormLoading(true);
    try {
      const data = {
        ...values,
        code: codes,
      };

      console.log("submit value", values);
      

      let response;

      if (selectedReward) {
        // Update existing reward
        response = await RewardService.updateReward(
          selectedReward._id,
          data,
          selectedFile
        );
      } else {
        // Create new reward
        if (!selectedFile) {
          toast.error('Please upload an image');
          setFormLoading(false);
          return;
        }
        response = await RewardService.createRewardWithCodesAndImage(
          data,
          selectedFile
        );
      }

      if (response.err === 0) {
        toast.success(
          selectedReward
            ? 'Reward updated successfully'
            : 'Reward created successfully'
        );
        setFormModalVisible(false);
        fetchRewards(paging.current_page, paging.items_per_page);
      } else {
        toast.error(response.mes || 'Operation failed');
      }
    } catch (error) {
      toast.error('Operation failed');
      console.error(error);
    } finally {
      setFormLoading(false);
    }
  };

  const handleFileChange = (file: File) => {
    setSelectedFile(file);
  };

  const renderActions = () => (
    <div className={`flex ${isMobile ? 'flex-col gap-2' : 'gap-2'}`}>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={handleCreateReward}
        size={isMobile ? 'small' : 'middle'}
        className={isMobile ? 'mb-2' : ''}
        block={isMobile}
      >
        Tạo phần thưởng
      </Button>
      <Button
        icon={<ReloadOutlined />}
        onClick={() => fetchRewards(paging.current_page, paging.items_per_page)}
        size={isMobile ? 'small' : 'middle'}
        block={isMobile}
      >
        Tải lại
      </Button>
    </div>
  );

  return (
    <div className={`p-2 sm:p-4`}>
      <Card
        title="Quản lý phần thưởng"
        size={isMobile ? 'small' : 'default'}
        bodyStyle={isMobile ? { padding: '12px' } : {}}
        extra={renderActions()}
      >
        {loading && !rewards.length ? (
          <div className="flex justify-center p-2 sm:p-10">
            <Spin size={isMobile ? 'small' : 'large'} />
          </div>
        ) : (
          <RewardTable
            rewards={rewards}
            paging={paging}
            loading={loading}
            onPageChange={handlePageChange}
            onEditReward={handleEditReward}
            onDeleteReward={handleDeleteReward}
            onViewReward={handleViewReward}
            onSearch={handleSearch}
          />
        )}
      </Card>

      <RewardFormModal
        visible={formModalVisible}
        onCancel={() => setFormModalVisible(false)}
        onSubmit={handleFormSubmit}
        reward={selectedReward}
        loading={formLoading}
        onFileChange={handleFileChange}
      />

      <RewardDetailModal
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        reward={selectedReward}
      />
    </div>
  );
};

export default RewardPage;
