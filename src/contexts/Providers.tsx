import React from 'react';
import type { ReactNode, FC } from 'react';
import { ClienteProvider } from './ClienteContext';
import { AdvogadoProvider } from './AdvogadoContext';
import { ProcessoProvider } from './ProcessoContext';
import { CompromissoProvider } from './CompromissoContext';

// Adicione aqui todos os providers que você tiver
const allProviders: FC<{ children: ReactNode }>[] = [
  ClienteProvider,
  AdvogadoProvider,
  ProcessoProvider,
  CompromissoProvider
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
