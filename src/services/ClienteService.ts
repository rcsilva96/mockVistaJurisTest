import type { Cliente } from './types';

const BASE_URL = 'http://localhost:4000/api/clientes';

export const getClientes = async (): Promise<Cliente[]> => {
  const response = await fetch(BASE_URL);
  return response.json();
};

export const deletarCliente = async (id: string): Promise<void> => {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
};

export const salvarCliente = async (cliente: Cliente): Promise<Cliente> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente),
  });
  return response.json();
};

export const obterCliente = async (id: string): Promise<Cliente> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response.json();
};

export const editarCliente = async (id: string, cliente: Cliente): Promise<Cliente> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente),
  });
  return response.json();
};
