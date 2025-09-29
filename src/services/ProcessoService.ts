import type { Processo } from './types';

const BASE_URL = 'http://localhost:4000/api/processos';

export const getProcessos = async (): Promise<Processo[]> => {
  const response = await fetch(BASE_URL);
  return response.json();
};

export const deletarProcesso = async (id: string): Promise<void> => {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
};

export const salvarProcesso = async (processo: Processo): Promise<Processo> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(processo),
  });
  return response.json();
};

export const obterProcesso = async (id: string): Promise<Processo> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response.json();
};

export const editarProcesso = async (id: string, processo: Processo): Promise<Processo> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(processo),
  });
  return response.json();
};
