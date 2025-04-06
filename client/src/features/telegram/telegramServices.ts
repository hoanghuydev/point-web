import { axiosNoToken } from '@/axios';
import AbstractResponse from '@/models/responses/AbstractResponseModel';
const routePath = '/telegram';
const TelegramService = {
  async submitCallBack(phone: string) {
    const response = await axiosNoToken.post<AbstractResponse<undefined>>(
      `${routePath}/callback`,
      {
        phone,
      }
    );
    return response.data;
  },
};
export default TelegramService;
