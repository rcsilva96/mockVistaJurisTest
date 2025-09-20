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