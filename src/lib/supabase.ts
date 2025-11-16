import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para o banco de dados
export interface Participant {
  id: string;
  name: string;
  email: string;
  phone: string;
  ticket_numbers: string[];
  payment_method: string;
  amount_paid: number;
  created_at: string;
  draw_date: string;
}

export interface DrawResult {
  id: string;
  draw_date: string;
  winning_number: string;
  winner_id: string;
  prize_type: string;
  prize_value: number;
  created_at: string;
}

// Funções para interagir com o banco
export const saveParticipant = async (participantData: Omit<Participant, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('participants')
    .insert([participantData])
    .select();
  
  if (error) {
    console.error('Erro ao salvar participante:', error);
    throw error;
  }
  
  return data;
};

export const getParticipants = async () => {
  const { data, error } = await supabase
    .from('participants')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Erro ao buscar participantes:', error);
    throw error;
  }
  
  return data;
};

export const getParticipantCount = async () => {
  const { count, error } = await supabase
    .from('participants')
    .select('*', { count: 'exact', head: true });
  
  if (error) {
    console.error('Erro ao contar participantes:', error);
    throw error;
  }
  
  return count || 0;
};