import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import api from "../services/api";
import type { Compromisso } from '../services/types';

interface CompromissoContextType {
  compromissos: Compromisso[];
  addCompromisso: (compromisso: Compromisso) => Promise<void>;
  updateCompromisso: (compromisso: Compromisso) => Promise<void>;
  deleteCompromisso: (id: number) => Promise<void>;
}

export const CompromissoContext = createContext<CompromissoContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const CompromissoProvider: React.FC<Props> = ({ children }) => {
  const [compromissos, setCompromissos] = useState<Compromisso[]>([]);

  useEffect(() => {
    api.get<Compromisso[]>("/compromissos").then((response) => setCompromissos(response.data));
  }, []);

  const addCompromisso = async (compromisso: Compromisso) => {
    
    const response = await api.post<Compromisso>("/compromissos", compromisso);
    setCompromissos(prev => [...prev, response.data]);

  };

  const updateCompromisso = async (compromisso: Compromisso) => {
    
    const response = await api.put<Compromisso>(`/compromissos/${compromisso.id}`, compromisso);
    setCompromissos(prev => 
      prev.map(c => (c.id === compromisso.id ? response.data : c))
    )

  };

  const deleteCompromisso = async (id: number) => {
    await api.delete(`/compromissos/${id}`);
    setCompromissos(prev => prev.filter(c => c.id !== id));
  };

  return (
    <CompromissoContext.Provider value={{ compromissos, addCompromisso, updateCompromisso, deleteCompromisso }}>
      {children}
    </CompromissoContext.Provider>
  );
}