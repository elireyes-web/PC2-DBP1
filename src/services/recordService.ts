import { api } from '../api/client';
import type { MyRecord } from '../types';

export const recordService = {

  getMine: async () => {
    const response = await api.get<MyRecord[]>(
      '/records/me'
    );

    return response.data;
  },
  finish: async (id: number) => {
    const response = await api.patch(
      `/records/${id}/finish`
    );
    return response.data;
  },
};