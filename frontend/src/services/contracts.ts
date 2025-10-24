import { api, type Contract } from '@/lib/api';

export interface ContractFilters {
  status?: string;
  date_from?: string;
  date_to?: string;
  q?: string;
  page?: number;
  per_page?: number;
}

export async function listContracts(filters: ContractFilters = {}) {
  const { data } = await api.get('/contracts', { params: filters });
  return data;
}

export async function createContract(payload: Partial<Contract>) {
  const { data } = await api.post('/contracts', payload);
  return data;
}

export async function updateContract(id: number, payload: Partial<Contract>) {
  const { data } = await api.put(`/contracts/${id}`, payload);
  return data;
}

export async function deleteContract(id: number) {
  return api.delete(`/contracts/${id}`);
}
