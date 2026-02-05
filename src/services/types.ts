import type { TipoCompromisso } from '../models/tipo-compromisso';
import type { StatusCompromisso } from '../models/status-compromisso';

export interface Cliente {
  id?: number;         
  nome: string;
  email?: string;
  telefone?: string;
}

export interface Advogado {

  id?: number;
  nome: string;
  escritorio: string;
  email: string;
  oab: string;
  ativo: boolean;

}

export interface Processo {

  id?: number;
  numero: string;
  descricao: string;
  status: string;

  clienteId: number;
  clienteNome: string;

  advogadoId: number;
  advogadoNome: string;

}

export interface Compromisso {
  id?: number;

  clienteId: number;
  advogadoId: number;
  processoId?: number | null;

  data: string; // yyyy-MM-dd
  hora: string; // HH:mm:ss

  tipo: TipoCompromisso;
  status: StatusCompromisso;

  local?: string;
  observacoes?: string;

  criadoEm?: string;     // ISO string
  atualizadoEm?: string | null;
}