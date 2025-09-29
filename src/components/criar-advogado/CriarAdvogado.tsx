import React, { useState, useContext } from 'react';
import type { Advogado } from '../../services/types';
import { useNavigate, useLocation } from 'react-router-dom';
import { AdvogadoContext } from '../../contexts/AdvogadoContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CriarAdvogado: React.FC = () => {
  const location = useLocation();
  const advogadoEdit = location.state as Advogado | undefined;

  // Estado inicial com garantia de cada campo
  const [advogado, setAdvogado] = useState<Advogado>({
    id: advogadoEdit?.id,
    nome: advogadoEdit?.nome ?? '',
    escritorio: advogadoEdit?.escritorio ?? '',
    email: advogadoEdit?.email ?? '',
    oab: advogadoEdit?.oab ?? '',
    ativo: advogadoEdit?.ativo ?? true,
  });

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const context = useContext(AdvogadoContext);

  if (!context) throw new Error('AdvogadoContext não encontrado');
  const { addAdvogado, updateAdvogado } = context;

  // Atualiza o campo correto sem sobrescrever outros
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAdvogado(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!advogado.nome.trim()) {
      toast.error('Você deve informar o nome do advogado', { theme: 'colored' });
      return;
    }

    setIsLoading(true);
    try {
      if (advogado.id) {
        await updateAdvogado(advogado);
        toast.success(`Advogado ${advogado.nome} atualizado com sucesso!`, { theme: 'colored' });
      } else {
        await addAdvogado(advogado);
        toast.success(`Advogado ${advogado.nome} criado com sucesso!`, { theme: 'colored' });
      }

      // Resetar apenas campos do formulário, mantendo softdelete
      setAdvogado({ nome: '', escritorio: '', email: '', oab: '', ativo: true });

      setTimeout(() => navigate('/listar-advogado'), 1000);
    } catch {
      toast.error('Erro ao salvar advogado. Tente novamente.', { theme: 'colored' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center p-4">
      <div className="w-100" style={{ maxWidth: '1200px' }}>
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="row">
          {/* Formulário */}
          <div className="col-12 col-lg-8 col-xl-6 mb-4">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">{advogado.id ? 'Editar Advogado' : 'Criar Novo Advogado'}</h4>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="nome" className="form-label fw-semibold">Nome *</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="nome"
                      name="nome"
                      value={advogado.nome}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="escritorio" className="form-label fw-semibold">Escritório</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="escritorio"
                      name="escritorio"
                      value={advogado.escritorio}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="email"
                      name="email"
                      value={advogado.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="oab" className="form-label fw-semibold">OAB:</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="oab"
                      name="oab"
                      value={advogado.oab}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="d-flex gap-2 justify-content-end">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg"
                      onClick={() => navigate('/listar-advogado')}
                      disabled={isLoading}
                    >
                      Voltar
                    </button>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Salvando...' : advogado.id ? 'Atualizar Advogado' : 'Criar Advogado'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Barra de dicas */}
          <div className="col-12 col-lg-4 col-xl-6 mb-4">
            <div className="card border-info h-100">
              <div className="card-body">
                <h6 className="card-title text-info">Dicas para cadastro</h6>
                <ul className="card-text mb-0">
                  <li>Os campos <strong>Nome e OAB</strong> são obrigatórios</li>
                  <li>Email e escritório são opcionais, mas recomendados</li>
                  <li>Você pode editar essas informações posteriormente</li>
                  <li>Use nomes completos para melhor organização</li>
                </ul>

                <hr />

                <h6 className="text-secondary">Próximos passos</h6>
                <p className="small text-muted">
                  Após registrar o advogado, você poderá atribuir casos a ele e agendar compromissos relacionados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarAdvogado;
