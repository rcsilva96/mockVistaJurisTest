import type { Advogado } from './types';

const BASE_URL = 'http://localhost:4000/api/advogados';

export const getAdvogados = async (): Promise<Advogado[]> => {
  const response = await fetch(BASE_URL);
  return response.json();
};

export const deletarAdvogado = async (id: string): Promise<void> => {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
};

export const salvarAdvogado = async (advogado: Advogado): Promise<Advogado> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(advogado),
  });
  return response.json();
};

export const obterAdvogado = async (id: string): Promise<Advogado> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response.json();
};

export const editarAdvogado = async (id: string, advogado: Advogado): Promise<Advogado> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(advogado),
  });
  return response.json();
};
