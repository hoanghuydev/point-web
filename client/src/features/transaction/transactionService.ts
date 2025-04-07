import { axiosToken } from '@/axios';
import { Transaction, TransactionStatus, TransactionType } from '@/models';
import { Page } from '@/models/Page';
import AbstractResponse from '@/models/responses/AbstractResponseModel';

class TransactionService {
  async getAllTransaction({
    limit = 10,
    page = 1,
    sort = { _id: 1 },
    type,
    status,
  }: {
    limit?: number;
    page?: number;
    sort?: { _id: number };
    type?: TransactionType;
    status?: TransactionStatus;
  }) {
    const res = await axiosToken.get<AbstractResponse<Page<Transaction>>>(
      `/transaction`,
      { params: { limit, page, sort, type, status } }
    );
    return res.data.data;
  }

  async getRewardCode(transactionId: string) {
    const res = await axiosToken.get<AbstractResponse<string>>(
      `/transaction/${transactionId}/reward/code`
    );
    return res.data.data;
  }

  async exchangeReward(rewardId: string) {
    const res = await axiosToken.post<AbstractResponse<Transaction>>(
      `/transaction/exchange/${rewardId}`
    );
    return res.data.data;
  }
}

export default new TransactionService();
