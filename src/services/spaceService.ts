import { api } from "../api/client";
import type{Space,SpaceDetail,PageResponse,ReservationRequest,} from '../types';

export const spaceService = {
    getAll: async(page=1,size=5) => {
        const response = await api.get<PageResponse<Space>>('/materials',{params:{page,size}});
        return response.data;
    },
    getById: async(id:number) => {
        const response = await api.get<SpaceDetail>(`/materials/${id}`);
        return response.data;
    },
    reserve: async(id:number, data:ReservationRequest) => {
        const response = await api.post<ReservationRequest>(`/materials/${id}/loans`,data);
        return response.data;
    },
};