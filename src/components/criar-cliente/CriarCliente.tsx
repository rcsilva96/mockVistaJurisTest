import React, { useState } from 'react';
import type { Cliente } from '../../services/types';
import './CriarCliente.css';

const CriarCliente: React.FC = () => {
  const [cliente, setCliente] = useState<Cliente>({
    nome: '',
    email: '',
    telefone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCliente((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Cliente enviado:', cliente);
    alert(`Cliente criado: ${cliente.nome}`);
    // Aqui você poderia chamar clienteService.salvarCliente(cliente)
    setCliente({ nome: '', email: '', telefone: '' }); // limpa o formulário
  };

  return (
    <div className="form-container">
      <h1>Criar Cliente</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome:</label>
          <input
            type="text"
            name="nome"
            value={cliente.nome}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={cliente.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Telefone:</label>
          <input
            type="tel"
            name="telefone"
            value={cliente.telefone}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Criar Cliente</button>
      </form>
    </div>
  );
};

export default CriarCliente;
