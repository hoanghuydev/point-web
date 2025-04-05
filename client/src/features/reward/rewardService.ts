import Page from '@models/Page.ts';
import { Reward } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';

class RewardService {

    async getAvailableReward(limit: number, page: number, keyword: string): Promise<AbstractResponse<Reward[]> & { paging: Page }> {
        const res = await axiosToken.get<AbstractResponse<Reward[]> & { paging: Page }>(
            '/reward/available',
            { params: { page, limit, keyword } },
        );
        return res.data;
    }
}


export default new RewardService();