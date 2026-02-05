import type { Compromisso } from './types';

const BASE_URL = 'http://localhost:4000/api/compromissos';

export const getCompromissos = async (): Promise<Compromisso[]> => {
  const response = await fetch(BASE_URL);
  return response.json();
};

export const deletarCompromisso = async (id: string): Promise<void> => {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
};

export const salvarCompromisso = async (compromisso: Compromisso): Promise<Compromisso> => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(compromisso),
  });
  return response.json();
};

export const obterCompromisso = async (id: string): Promise<Compromisso> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response.json();
};

export const editarCompromisso = async (id: string, compromisso: Compromisso): Promise<Compromisso> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(compromisso),
  });
  return response.json();
}