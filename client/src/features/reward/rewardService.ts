import { Reward } from '@/models';
import { axiosToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Page } from '@models/Page.ts';

class RewardService {

    async getAvailableReward(limit: number, page: number, keyword: string): Promise<AbstractResponse<Page<Reward>>> {
        const res = await axiosToken.get<AbstractResponse<Page<Reward>>>(
            '/reward/available',
            { params: { page, limit, keyword } },
        );
        return res.data;
    }
}


export default new RewardService();