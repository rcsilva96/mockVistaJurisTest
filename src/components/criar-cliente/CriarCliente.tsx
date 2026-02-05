import React, { useState, useContext } from 'react';
import type { Cliente } from '../../services/types';
import { useNavigate, useLocation } from 'react-router-dom';
import { ClienteContext } from '../../contexts/ClienteContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CriarCliente: React.FC = () => {
  const location = useLocation();
  const clienteEdit = location.state as Cliente | undefined;

  const [cliente, setCliente] = useState<Cliente>(
    clienteEdit ?? { nome: '', email: '', telefone: '' }
  );
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const context = useContext(ClienteContext);

  if (!context) throw new Error('ClienteContext não encontrado');
  const { addCliente, updateCliente } = context;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCliente(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!cliente.nome.trim()) {
      toast.error('Você deve informar o nome do cliente', { theme: 'colored' });
      return;
    }

    setIsLoading(true);
    try {
      if (cliente.id) {
        await updateCliente(cliente);
        toast.success(`Cliente ${cliente.nome} atualizado com sucesso!`, { theme: 'colored' });
      } else {
        await addCliente(cliente);
        toast.success(`Cliente ${cliente.nome} criado com sucesso!`, { theme: 'colored' });
      }
      setCliente({ nome: '', email: '', telefone: '' });
      setTimeout(() => navigate('/listar-cliente'), 1000);
    } catch {
      toast.error('Erro ao salvar cliente. Tente novamente.', { theme: 'colored' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} theme="colored" />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">{cliente.id ? 'Editar Cliente' : 'Novo Cliente'}</h2>
          <p className="text-secondary m-0">Preencha as informações abaixo</p>
        </div>
        <button
          className="btn btn-outline-secondary rounded-pill px-4 ms-2"
          onClick={() => navigate('/listar-cliente')}
        >
          <i className="bi bi-arrow-left me-2"></i> Voltar
        </button>
      </div>

      <div className="row justify-content-center">
        {/* Formulário */}
        <div className="col-12 col-lg-8">
          <div className="card-premium p-4">
            <form onSubmit={handleSubmit}>
              <h5 className="mb-4 fw-bold border-bottom pb-2">Dados Pessoais</h5>

              <div className="row g-3 mb-4">
                <div className="col-12">
                  <label htmlFor="nome" className="form-label text-secondary small fw-bold text-uppercase">Nome Completo *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-person text-muted"></i></span>
                    <input
                      type="text"
                      className="form-control form-control-lg bg-light border-start-0"
                      id="nome"
                      name="nome"
                      placeholder="Ex: João da Silva"
                      value={cliente.nome}
                      onChange={handleChange}
                      required
                      style={{ fontSize: '1rem' }}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="email" className="form-label text-secondary small fw-bold text-uppercase">Email</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope text-muted"></i></span>
                    <input
                      type="email"
                      className="form-control bg-light border-start-0"
                      id="email"
                      name="email"
                      placeholder="joao@exemplo.com"
                      value={cliente.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="telefone" className="form-label text-secondary small fw-bold text-uppercase">Telefone</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0"><i className="bi bi-telephone text-muted"></i></span>
                    <input
                      type="tel"
                      className="form-control bg-light border-start-0"
                      id="telefone"
                      name="telefone"
                      placeholder="(11) 99999-9999"
                      value={cliente.telefone}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                <button
                  type="button"
                  className="btn btn-light rounded-pill px-4"
                  onClick={() => navigate('/listar-cliente')}
                  disabled={isLoading}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="btn btn-primary rounded-pill px-4 shadow-sm"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Salvando...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-lg me-2"></i>
                      {cliente.id ? 'Salvar Alterações' : 'Cadastrar Cliente'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Barra de dicas */}
        <div className="col-12 col-lg-4 mt-4 mt-lg-0">
          <div className="card-premium p-4 bg-primary bg-opacity-10 border-primary border-opacity-10">
            <h6 className="card-title fw-bold text-primary mb-3"><i className="bi bi-lightbulb me-2"></i>Dicas úteis</h6>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2 text-secondary small">
              <li className="d-flex align-items-start">
                <i className="bi bi-check-circle-fill text-primary me-2 mt-1"></i>
                <span>Use o <strong>nome completo</strong> do cliente para facilitar a busca em processos judiciais.</span>
              </li>
              <li className="d-flex align-items-start">
                <i className="bi bi-check-circle-fill text-primary me-2 mt-1"></i>
                <span>Mantenha o <strong>email</strong> atualizado para notificações automáticas.</span>
              </li>
              <li className="d-flex align-items-start">
                <i className="bi bi-check-circle-fill text-primary me-2 mt-1"></i>
                <span>O telefone deve incluir o <strong>DDD</strong> para integração com WhatsApp.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarCliente;
