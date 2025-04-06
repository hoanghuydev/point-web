import { axiosNoToken, axiosToken } from '@/axios';
import { Advertisement } from '@/models';
import { Page } from '@/models/Page';
import AbstractResponse from '@/models/responses/AbstractResponseModel';
const routePath = '/ads';
const AdsvermentService = {
  async findAll(limit: number, page: number): Promise<Page<Advertisement>> {
    const rs = await axiosNoToken.get<AbstractResponse<Page<Advertisement>>>(
      routePath,
      { params: { page, limit } }
    );
    return rs.data.data;
  },
  async create(
    data: Partial<Advertisement>,
    image: File
  ): Promise<Advertisement> {
    const formData = new FormData();
    formData.append('title', data.title || '');
    formData.append('content', data.content || '');
    formData.append('image', image);
    formData.append('url', data.url || '');
    formData.append('priority', data.priority?.toString() || '');
    formData.append('createdBy', (data.createdBy as string) || '');

    const res = await axiosToken.post<AbstractResponse<Advertisement>>(
      routePath,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return res.data.data;
  },
  async update(
    id: string,
    data: Partial<Advertisement>,
    image: File
  ): Promise<Advertisement> {
    const formData = new FormData();
    formData.append('title', data.title || '');
    formData.append('content', data.content || '');
    formData.append('image', image);
    formData.append('url', data.url || '');
    formData.append('priority', data.priority?.toString() || '');
    formData.append('createdBy', (data.createdBy as string) || '');

    const res = await axiosToken.put<AbstractResponse<Advertisement>>(
      `${routePath}/${id}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return res.data.data;
  },
  async delete(id: string): Promise<void> {
    await axiosToken.delete(`${routePath}/${id}`);
  },
  async getById(id: string): Promise<Advertisement> {
    const res = await axiosToken.get<AbstractResponse<Advertisement>>(
      `${routePath}/${id}`
    );
    return res.data.data;
  },
};

export default AdsvermentService;
