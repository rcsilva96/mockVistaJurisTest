import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import api from "../services/api";
import type { Processo } from '../services/types';

interface ProcessoContextType {
  processos: Processo[];
  addProcesso: (processo: Processo) => Promise<void>;
  updateProcesso: (processo: Processo) => Promise<void>;
  deleteProcesso: (id: number) => Promise<void>;
}

export const ProcessoContext = createContext<ProcessoContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const ProcessoProvider: React.FC<Props> = ({ children }) => {
  const [processos, setProcessos] = useState<Processo[]>([]);

  useEffect(() => {
    api.get<Processo[]>("/processos").then((response) => setProcessos(response.data));
  }, []);

  const addProcesso = async (processo: Processo) => {
    
    const response = await api.post<Processo>("/processos", processo);
    setProcessos(prev => [...prev, response.data]);

  };

  const updateProcesso = async (processo: Processo) => {
    
    const response = await api.put<Processo>(`/processos/${processo.id}`, processo);
    setProcessos(prev => 
      prev.map(p => (p.id === processo.id ? response.data : p))
    )

  };

  const deleteProcesso = async (id: number) => {
    await api.delete(`/processos/${id}`);
    setProcessos(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ProcessoContext.Provider value={{ processos, addProcesso, updateProcesso, deleteProcesso }}>
      {children}
    </ProcessoContext.Provider>
  );
};
