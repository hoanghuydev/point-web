import React, { useEffect, useState } from 'react';
import { Button, Card, Spin } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { toast } from 'react-toastify';
import { Advertisement } from '@/models';
import AdsvermentService from '@/features/adsverment/adsvermentService';
import AdsTable from './components/AdsTable/AdsTable';
import AdsFormModal from './components/AdsFormModal/AdsFormModal';
import AdsDetailModal from './components/AdsDetailModal/AdsDetailModal';
import { useResponsive } from '@/components/ResponsiveWrapper/ResponsiveWrapper';

const AdsvermentPage: React.FC = () => {
  const { isMobile } = useResponsive();
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [paging, setPaging] = useState({
    current_page: 1,
    total_items: 0,
    total_pages: 1,
    items_per_page: 10,
  });
  const [loading, setLoading] = useState(false);
  const [formModalVisible, setFormModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Advertisement | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const fetchAds = async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const response = await AdsvermentService.findAll(limit, page);
      setAds(response.data);
      setPaging({
        current_page: response.paging.current_page,
        total_items: response.paging.total_items,
        total_pages: response.paging.total_pages,
        items_per_page: response.paging.items_per_page,
      });
    } catch (error) {
      toast.error('Failed to fetch advertisements');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, []);

  const handlePageChange = (page: number, pageSize: number) => {
    fetchAds(page, pageSize);
  };

  const handleCreateAd = () => {
    setSelectedAd(null);
    setSelectedFile(null);
    setFormModalVisible(true);
  };

  const handleEditAd = (ad: Advertisement) => {
    setSelectedAd(ad);
    setSelectedFile(null);
    setFormModalVisible(true);
  };

  const handleViewAd = (ad: Advertisement) => {
    setSelectedAd(ad);
    setDetailModalVisible(true);
  };

  const handleDeleteAd = async (adId: string) => {
    try {
      await AdsvermentService.delete(adId);
      toast.success('Advertisement deleted successfully');
      fetchAds(paging.current_page, paging.items_per_page);
    } catch (error) {
      toast.error('Failed to delete advertisement');
      console.error(error);
    }
  };

  const handleFormSubmit = async (values: Partial<Advertisement>) => {
    if (!selectedFile && !selectedAd) {
      toast.error('Please upload an image');
      return;
    }
    console.log("submit value", values);

    setFormLoading(true);
    try {
      if (selectedAd) {
        // Update existing ad
        await AdsvermentService.update(
          selectedAd._id,
          values,
          selectedFile
        );
        toast.success('Advertisement updated successfully');
      } else {
        // Create new ad
        if (!selectedFile) {
          toast.error('Please upload an image');
          setFormLoading(false);
          return;
        }
        await AdsvermentService.create(values, selectedFile);
        toast.success('Advertisement created successfully');
      }
      setFormModalVisible(false);
      fetchAds(paging.current_page, paging.items_per_page);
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
        onClick={handleCreateAd}
        size={isMobile ? 'small' : 'middle'}
        className={isMobile ? 'mb-2' : ''}
        block={isMobile}
      >
        Tạo quảng cáo
      </Button>
      <Button
        icon={<ReloadOutlined />}
        onClick={() => fetchAds(paging.current_page, paging.items_per_page)}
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
        title="Quản lý quảng cáo"
        size={isMobile ? 'small' : 'default'}
        bodyStyle={isMobile ? { padding: '12px' } : {}}
        extra={renderActions()}
      >
        {loading && !ads.length ? (
          <div className="flex justify-center p-2 sm:p-10">
            <Spin size={isMobile ? 'small' : 'large'} />
          </div>
        ) : (
          <AdsTable
            ads={ads}
            paging={paging}
            loading={loading}
            onPageChange={handlePageChange}
            onEditAd={handleEditAd}
            onDeleteAd={handleDeleteAd}
            onViewAd={handleViewAd}
          />
        )}
      </Card>

      <AdsFormModal
        visible={formModalVisible}
        onCancel={() => setFormModalVisible(false)}
        onSubmit={handleFormSubmit}
        ad={selectedAd}
        loading={formLoading}
        onFileChange={handleFileChange}
      />

      <AdsDetailModal
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        ad={selectedAd}
      />
    </div>
  );
};

export default AdsvermentPage;
