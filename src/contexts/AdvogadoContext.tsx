import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import api from "../services/api";
import type { Advogado } from '../services/types';

interface AdvogadoContextType {
  advogados: Advogado[];
  addAdvogado: (advogado: Advogado) => Promise<void>;
  updateAdvogado: (advogado: Advogado) => Promise<void>;
  disableAdvogado: (id: number) => Promise<void>;
}

export const AdvogadoContext = createContext<AdvogadoContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const AdvogadoProvider: React.FC<Props> = ({ children }) => {
  const [advogados, setAdvogados] = useState<Advogado[]>([]);

  useEffect(() => {
    api.get<Advogado[]>("/advogados").then((response) => setAdvogados(response.data));
  }, []);

  const addAdvogado = async (advogado: Advogado) => {
    
    const response = await api.post<Advogado>("/advogados", advogado);
    setAdvogados(prev => [...prev, response.data]);

  };

  const updateAdvogado = async (advogado: Advogado) => {
    
    const response = await api.put<Advogado>(`/advogados/${advogado.id}`, advogado);
    setAdvogados(prev => 
      prev.map(a => (a.id === advogado.id ? response.data : a))
    )

  };

  const disableAdvogado = async (id: number) => {

    await api.put(`/advogados/${id}/desativar`);
    setAdvogados(prev => prev.map(a => 
    a.id === id ? { ...a, ativo: false } : a
    
  ));
  };

  return (
    <AdvogadoContext.Provider value={{ advogados, addAdvogado, updateAdvogado, disableAdvogado }}>
      {children}
    </AdvogadoContext.Provider>
  );
};
