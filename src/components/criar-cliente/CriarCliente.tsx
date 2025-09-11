import React, { useState, useContext } from 'react';
import type { Cliente } from '../../services/types';
import { useNavigate } from 'react-router-dom';
import { ClienteContext } from '../../contexts/ClienteContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CriarCliente: React.FC = () => {
  const [cliente, setCliente] = useState<Cliente>({ nome: '', email: '', telefone: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const context = useContext(ClienteContext);
  
  if (!context) throw new Error('ClienteContext não encontrado');
  const { addCliente } = context;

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
      addCliente({ ...cliente, id: Date.now().toString() });
      toast.success(`Cliente ${cliente.nome} criado com sucesso!`, { theme: 'colored' });
      setCliente({ nome: '', email: '', telefone: '' });
      
      setTimeout(() => navigate('/listar-cliente'), 2000);
    } catch (error) {
      toast.error('Erro ao criar cliente. Tente novamente.', { theme: 'colored' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // REMOVE container-fluid - usa largura total
    <div className="w-100 p-4 justify-content-center" style={{ maxWidth: 'none' }}>
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <button 
              className="btn btn-link p-0 text-decoration-none"
              onClick={() => navigate('/dashboard')}
            >
              Dashboard
            </button>
          </li>
          <li className="breadcrumb-item">
            <button 
              className="btn btn-link p-0 text-decoration-none"
              onClick={() => navigate('/listar-cliente')}
            >
              Clientes
            </button>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Criar Cliente</li>
        </ol>
      </nav>

      {/* Card do Formulário - LARGURA OTIMIZADA */}
      <div className="row">
        <div className="col-12 col-lg-8 col-xl-6">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <div className="d-flex align-items-center">
                <i className="bi bi-person-plus-fill me-2 fs-5"></i>
                <h4 className="mb-0">Criar Novo Cliente</h4>
              </div>
            </div>
            
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Campo Nome */}
                <div className="mb-3">
                  <label htmlFor="nome" className="form-label fw-semibold">
                    <i className="bi bi-person me-1"></i>
                    Nome *
                  </label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg" 
                    id="nome"
                    name="nome" 
                    value={cliente.nome} 
                    onChange={handleChange} 
                    placeholder="Digite o nome completo do cliente"
                    required 
                  />
                  <div className="form-text">
                    Este campo é obrigatório
                  </div>
                </div>

                {/* Campo Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    <i className="bi bi-envelope me-1"></i>
                    Email
                  </label>
                  <input 
                    type="email" 
                    className="form-control form-control-lg" 
                    id="email"
                    name="email" 
                    value={cliente.email} 
                    onChange={handleChange}
                    placeholder="cliente@exemplo.com"
                  />
                  <div className="form-text">
                    Email para comunicação com o cliente
                  </div>
                </div>

                {/* Campo Telefone */}
                <div className="mb-4">
                  <label htmlFor="telefone" className="form-label fw-semibold">
                    <i className="bi bi-telephone me-1"></i>
                    Telefone
                  </label>
                  <input 
                    type="tel" 
                    className="form-control form-control-lg" 
                    id="telefone"
                    name="telefone" 
                    value={cliente.telefone} 
                    onChange={handleChange}
                    placeholder="(11) 99999-9999"
                  />
                  <div className="form-text">
                    Telefone para contato
                  </div>
                </div>

                {/* Botões */}
                <div className="d-flex gap-2 justify-content-end">
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary btn-lg"
                    onClick={() => navigate('/listar-cliente')}
                    disabled={isLoading}
                  >
                    <i className="bi bi-arrow-left me-1"></i>
                    Voltar
                  </button>
                  
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Criando...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-lg me-1"></i>
                        Criar Cliente
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Coluna lateral com dicas - USA O ESPAÇO DISPONÍVEL */}
        <div className="col-12 col-lg-4 col-xl-6">
          <div className="card border-info h-100">
            <div className="card-body">
              <h6 className="card-title text-info">
                <i className="bi bi-info-circle me-1"></i>
                Dicas para cadastro
              </h6>
              <ul className="card-text mb-0">
                <li>O campo <strong>Nome</strong> é obrigatório</li>
                <li>Email e telefone são opcionais, mas recomendados</li>
                <li>Você pode editar essas informações posteriormente</li>
                <li>Use nomes completos para melhor organização</li>
              </ul>

              <hr />

              <h6 className="text-secondary">
                <i className="bi bi-lightbulb me-1"></i>
                Próximos passos
              </h6>
              <p className="small text-muted">
                Após criar o cliente, você poderá adicionar casos, 
                documentos e agendar compromissos relacionados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarCliente;