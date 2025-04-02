import Page from '@models/Page.ts';
import { Reward } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';

class RewardService {

    async getAvailableReward(limit: number, page: number, keyword: string): Promise<Page<Reward>> {
        const res = await axiosToken.get<AbstractResponse<Reward[]>>(
            '/reward/available',
            { params: { page, limit, keyword } },
        );
        const data = res.data;
        return {
            page,
            limit,
            data: data.data,
            totalItems: data.paging ? data.paging.total_items : 1,
            totalPages: data.paging ? data.paging.total_pages : 1,
        };
    }
}


export default new RewardService();