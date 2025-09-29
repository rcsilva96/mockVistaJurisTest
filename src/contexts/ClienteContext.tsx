import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import api from "../services/api";
import type { Cliente } from '../services/types';

interface ClienteContextType {
  clientes: Cliente[];
  addCliente: (cliente: Cliente) => Promise<void>;
  updateCliente: (cliente: Cliente) => Promise<void>;
  deleteCliente: (id: number) => Promise<void>;
}

export const ClienteContext = createContext<ClienteContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const ClienteProvider: React.FC<Props> = ({ children }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    api.get<Cliente[]>("/clientes").then((response) => setClientes(response.data));
  }, []);

  const addCliente = async (cliente: Cliente) => {
    
    const response = await api.post<Cliente>("/clientes", cliente);
    setClientes(prev => [...prev, response.data]);

  };

  const updateCliente = async (cliente: Cliente) => {
    
    const response = await api.put<Cliente>(`/clientes/${cliente.id}`, cliente);
    setClientes(prev => 
      prev.map(c => (c.id === cliente.id ? response.data : c))
    )

  };

  const deleteCliente = async (id: number) => {
    await api.delete(`/clientes/${id}`);
    setClientes(prev => prev.filter(c => c.id !== id));
  };

  return (
    <ClienteContext.Provider value={{ clientes, addCliente, updateCliente, deleteCliente }}>
      {children}
    </ClienteContext.Provider>
  );
};
