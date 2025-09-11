import React, { createContext, useState } from 'react';
import type {ReactNode} from 'react';
import type { Cliente } from '../services/types';

interface ClienteContextType {
  clientes: Cliente[];
  addCliente: (cliente: Cliente) => void;
  updateCliente: (id: string, cliente: Cliente) => void;
  deleteCliente: (id: string) => void;
}

export const ClienteContext = createContext<ClienteContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const ClienteProvider: React.FC<Props> = ({ children }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const addCliente = (cliente: Cliente) => {
    setClientes(prev => [...prev, { ...cliente, id: Date.now().toString() }]);
  };

  const updateCliente = (id: string, cliente: Cliente) => {
    setClientes(prev => prev.map(c => (c.id === id ? { ...cliente, id } : c)));
  };

  const deleteCliente = (id: string) => {
    setClientes(prev => prev.filter(c => c.id !== id));
  };

  return (
    <ClienteContext.Provider value={{ clientes, addCliente, updateCliente, deleteCliente }}>
      {children}
    </ClienteContext.Provider>
  );
};
