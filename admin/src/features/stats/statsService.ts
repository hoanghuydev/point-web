import AbstractResponse from '@/models/responses/AbstractResponseModel';
import { axiosToken } from '../../axios';
import { User } from '@/models';
import { AxiosError } from 'axios';
import { ErrorResponse } from 'react-router-dom';
const routePath = '/stats';

export interface StatProps {
  title: string;
  value: number;
}
const StatsService = {
  async getHomePageStats() {
    return new Promise<AbstractResponse<StatProps[]>>((resolve, reject) => {
      (async () => {
        try {
          const resp = await axiosToken.get(routePath + '/home');
          resolve(resp.data);
        } catch (error) {
          const axiosError = error as AxiosError<ErrorResponse>;
          reject(axiosError.response?.data || error);
        }
      })();
    });
  },
};

export default StatsService;
