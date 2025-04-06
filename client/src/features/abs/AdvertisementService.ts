import { axiosNoToken } from '@/axios.ts';
import AbstractResponse from '@models/responses/AbstractResponseModel.ts';
import { Page } from '@models/Page.ts';
import { Advertisement } from '@/models';

class AdvertisementService{
    async findAll(limit :number, page :number) : Promise<Page<Advertisement>>{
        const rs = await axiosNoToken.get<AbstractResponse<Page<Advertisement>>>("/ads", { params: { page, limit } })
        console.log(rs.data);
        return rs.data.data

    }
}

export default new AdvertisementService();