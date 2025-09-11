import React, { createContext, useState, type ReactNode } from 'react';
import type { Cliente } from '../services/types';

interface ClienteContextType {
  clientes: Cliente[];
  adicionarCliente: (cliente: Cliente) => void;
  editarCliente: (id: string, cliente: Cliente) => void;
  deletarCliente: (id: string) => void;
}

export const ClienteContext = createContext<ClienteContextType | undefined>(undefined);

export const ClienteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const adicionarCliente = (cliente: Cliente) => {
    setClientes((prev) => [...prev, { ...cliente, id: Date.now().toString() }]);
  };

  const editarCliente = (id: string, clienteAtualizado: Cliente) => {
    setClientes((prev) =>
      prev.map((c) => (c.id === id ? { ...clienteAtualizado, id } : c))
    );
  };

  const deletarCliente = (id: string) => {
    setClientes((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <ClienteContext.Provider value={{ clientes, adicionarCliente, editarCliente, deletarCliente }}>
      {children}
    </ClienteContext.Provider>
  );
};
