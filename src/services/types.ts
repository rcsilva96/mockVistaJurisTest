export interface Cliente {
  id?: number;         // opcional porque ainda não existe para novos clientes
  nome: string;
  email?: string;
  telefone?: string;
}