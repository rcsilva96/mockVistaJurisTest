import React, { useState, useContext } from 'react';
import type { Cliente } from '../../services/types';
import './CriarCliente.css';
import { useNavigate } from 'react-router-dom';
import { ClienteContext } from '../../contexts/ClienteContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CriarCliente: React.FC = () => {
  const [cliente, setCliente] = useState<Cliente>({ nome: '', email: '', telefone: '' });
  const navigate = useNavigate();
  const context = useContext(ClienteContext);

  if (!context) throw new Error('ClienteContext não encontrado');
  const { addCliente } = context;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCliente(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliente.nome.trim()) {
      toast.error('Você deve informar o nome do cliente', { theme: 'colored' });
      return;
    }

    addCliente({ ...cliente, id: Date.now().toString() });
    toast.success(`Cliente ${cliente.nome} criado com sucesso!`, { theme: 'colored' });
    setCliente({ nome: '', email: '', telefone: '' });

    // Navegar após um curto delay para mostrar o toast
    setTimeout(() => navigate('/listar-cliente'), 3500);
  };

  return (
    <div className="form-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1>Criar Cliente</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome:</label>
          <input type="text" name="nome" value={cliente.nome} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={cliente.email} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Telefone:</label>
          <input type="tel" name="telefone" value={cliente.telefone} onChange={handleChange} />
        </div>

        <button type="button" className="btn btn-error float-end" onClick={() => navigate('/listar-cliente')}>
          Voltar
        </button>
        <button type="submit" className="btn btn-success">
          Criar Cliente
        </button>
      </form>
    </div>
  );
};

export default CriarCliente;
