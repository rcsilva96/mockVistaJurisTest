import React from 'react';
import type { ReactNode, FC } from 'react';
import { ClienteProvider } from './ClienteContext';
import { AdvogadoProvider } from './AdvogadoContext';

// Adicione aqui todos os providers que você tiver
const allProviders: FC<{ children: ReactNode }>[] = [
  ClienteProvider,
  AdvogadoProvider,
];

interface Props {
  children: ReactNode;
}

const Providers: React.FC<Props> = ({ children }) => {
  // Empilha os providers dinamicamente
  return allProviders.reduceRight(
    (acc, Provider) => <Provider>{acc}</Provider>,
    children
  );
};

export default Providers;
