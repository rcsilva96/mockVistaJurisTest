export interface Cliente {
  id?: string;         // opcional porque ainda não existe para novos clientes
  nome: string;
  email?: string;
  telefone?: string;
}