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