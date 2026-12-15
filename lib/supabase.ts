import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Batch {
  id: string;
  name: string;
  timing: string | null;
  created_at?: string;
}

export interface Student {
  id: string;
  batch_id: string;
  name: string;
  parent_phone: string;
  monthly_fee: number;
  fee_paid: boolean;
  fee_month: string;
  created_at?: string;
}

export interface AttendanceRecord {
  id: string;
  student_id: string;
  batch_id: string;
  date: string;
  status: 'present' | 'absent';
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  const formatted = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me{formatted}?text=${encodeURIComponent(message)}`;
}
