import type { TipoCompromisso } from './tipo-compromisso';
import type { StatusCompromisso } from './status-compromisso';

export interface Compromisso {
  id?: number;

  clienteId: number;
  advogadoId: number;
  processoId?: number | null;

  data: string;
  hora: string;

  tipo: TipoCompromisso;
  status: StatusCompromisso;

  local?: string;
  observacoes?: string;

  criadoEm?: string;
  atualizadoEm?: string | null;
}
