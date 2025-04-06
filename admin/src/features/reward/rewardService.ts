import { axiosToken } from '@/axios';
import { Reward } from '@/models';
import { Page } from '@/models/Page';
import AbstractResponse from '@/models/responses/AbstractResponseModel';
const routePath = '/reward';
const RewardService = {
  async getAvailableRewards(
    limit: number,
    page: number,
    keyword: string
  ): Promise<AbstractResponse<Page<Reward>>> {
    const res = await axiosToken.get<AbstractResponse<Page<Reward>>>(
      `${routePath}/available`,
      { params: { page, limit, keyword } }
    );
    return res.data;
  },

  async createRewardWithCodesAndImage(
    data: Partial<Reward>,
    image: File
  ): Promise<AbstractResponse<Reward>> {
    const formData = new FormData();
    formData.append('name', data?.name || '');
    formData.append('description', data?.description || '');
    formData.append('stock', data?.stock?.toString() || '');
    formData.append('type', data?.type || '');
    formData.append('points', data?.points?.toString() || '');
    formData.append('image', image);
    // stock must equal code length when type is Voucher
    data?.codes?.forEach((code) => {
      formData.append('code', code);
    });

    const res = await axiosToken.post<AbstractResponse<Reward>>(
      `${routePath}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return res.data;
  },
  async deleteReward(id: string): Promise<AbstractResponse<Reward>> {
    const res = await axiosToken.delete<AbstractResponse<Reward>>(
      `${routePath}/${id}`
    );
    return res.data;
  },
  async getRewardById(id: string): Promise<AbstractResponse<Reward>> {
    const res = await axiosToken.get<AbstractResponse<Reward>>(
      `${routePath}/${id}`
    );
    return res.data;
  },
  async updateReward(
    id: string,
    data: Partial<Reward>,
    image: File
  ): Promise<AbstractResponse<Reward>> {
    const formData = new FormData();
    formData.append('name', data?.name || '');
    formData.append('description', data?.description || '');
    formData.append('stock', data?.stock?.toString() || '');
    formData.append('type', data?.type || '');
    formData.append('points', data?.points?.toString() || '');
    formData.append('image', image);

    data?.codes?.forEach((code) => {
      formData.append('code', code);
    });
    // stock must equal code length when type is Voucher
    const res = await axiosToken.put<AbstractResponse<Reward>>(
      `${routePath}/${id}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return res.data;
  },
};

export default RewardService;
