import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

export interface Contract {
  id: number;
  title: string;
  contractor_name: string;
  amount: number;
  status: 'draft'|'active'|'closed'|'cancelled';
  start_date: string;
  end_date?: string | null;
  description?: string | null;
}
