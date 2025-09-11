import React, { useState, useContext } from 'react';
import type { Cliente } from '../../services/types';
import './CriarCliente.css';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ClienteContext } from '../../contexts/ClienteContext';

const CriarCliente: React.FC = () => {
  const [cliente, setCliente] = useState<Cliente>({ nome: '', email: '', telefone: '' });
  const [editId, setEditId] = useState<string | null>(null);
  const navigate = useNavigate();
  const context = useContext(ClienteContext);

  if (!context) throw new Error('ClienteContext não encontrado');
  const { addCliente, updateCliente } = context;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCliente(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliente.nome.trim()) {
      toast.error('Você deve informar o nome do cliente');
      return;
    }

    if (editId) {
      updateCliente(editId, cliente);
      toast.success(`Cliente ${cliente.nome} atualizado com sucesso!`);
      setEditId(null);
    } else {
      addCliente(cliente);
      toast.success(`Cliente ${cliente.nome} criado com sucesso!`);
    }

    setCliente({ nome: '', email: '', telefone: '' });
  };

  return (
    <div className="form-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1>{editId ? 'Editar Cliente' : 'Criar Cliente'}</h1>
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

        <button 
          className="btn btn-error float-end" 
          onClick={() => navigate('/listar-cliente')}
        >
          Voltar
        </button>

        <button 
          type="submit"
          onClick={() => navigate('/listar-cliente')}
        >
          Criar Cliente
        </button>
      </form>
    </div>
  );
};

export default CriarCliente;
