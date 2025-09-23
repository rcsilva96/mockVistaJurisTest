import React, { useState, useContext, useEffect } from 'react';
import Select from 'react-select';
import type { Processo } from '../../services/types';
import { useNavigate, useLocation } from 'react-router-dom';
import { ProcessoContext } from '../../contexts/ProcessoContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface Option {
  value: number;
  label: string;
}

const CriarProcesso: React.FC = () => {
  const location = useLocation();
  const processoEdit = location.state as Processo | undefined;

  const [processo, setProcesso] = useState<Processo>(
    processoEdit ?? {
      numero: '',
      descricao: '',
      status: '',
      clienteId: 0,
      clienteNome: '',
      advogadoId: 0,
      advogadoNome: ''
    }
  );
  const [clientes, setClientes] = useState<Option[]>([]);
  const [advogados, setAdvogados] = useState<Option[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const context = useContext(ProcessoContext);

  const statusOptions = [
    { value: "Em andamento", label: "Em andamento" },
    { value: "Concluído", label: "Concluído" },
    { value: "Arquivado", label: "Arquivado" },
    { value: "Suspenso", label: "Suspenso" }
  ];

  if (!context) throw new Error('ProcessoContext não encontrado');
  const { addProcesso, updateProcesso } = context;

  // 🔹 Buscar clientes e advogados ao carregar a tela
  useEffect(() => {
    const fetchData = async () => {
      try {
        const respClientes = await fetch("http://localhost:8080/api/clientes");
        const dataClientes = await respClientes.json();
        setClientes(dataClientes.map((c: any) => ({ value: c.id, label: c.nome })));

        const respAdvogados = await fetch("http://localhost:8080/api/advogados");
        const dataAdvogados = await respAdvogados.json();
        setAdvogados(dataAdvogados.map((a: any) => ({ value: a.id, label: a.nome })));
      } catch (error) {
        toast.error("Erro ao carregar clientes ou advogados!", { theme: 'colored' });
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!processo.numero.trim()) {
      toast.error('Informe o número do processo!', { theme: 'colored' });
      return;
    }
    if (!processo.clienteId) {
      toast.error('Selecione um cliente!', { theme: 'colored' });
      return;
    }
    if (!processo.advogadoId) {
      toast.error('Selecione um advogado!', { theme: 'colored' });
      return;
    }

    setIsLoading(true);
    try {
      if (processo.id) {
        await updateProcesso(processo);
        toast.success(`Processo ${processo.numero} atualizado com sucesso!`, { theme: 'colored' });
      } else {
        await addProcesso(processo);
        toast.success(`Processo ${processo.numero} criado com sucesso!`, { theme: 'colored' });
      }
      setTimeout(() => navigate('/listar-processo'), 1000);
    } catch {
      toast.error('Erro ao salvar processo. Tente novamente.', { theme: 'colored' });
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
                <h4 className="mb-0">{processo.id ? 'Editar Processo' : 'Criar Novo Processo'}</h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>

                  {/* Número */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Número do processo *</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      value={processo.numero}
                      onChange={(e) => setProcesso({ ...processo, numero: e.target.value })}
                      placeholder="Digite o número único do processo"
                      required
                    />
                  </div>

                  {/* Cliente */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Cliente *</label>
                    <Select
                      options={clientes}
                      value={clientes.find(c => c.value === processo.clienteId) || null}
                      onChange={(opt) =>
                        setProcesso({ ...processo, clienteId: opt?.value || 0, clienteNome: opt?.label || '' })
                      }
                      placeholder="Busque e selecione o cliente"
                      isSearchable
                    />
                  </div>

                  {/* Advogado */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Advogado *</label>
                    <Select
                      options={advogados}
                      value={advogados.find(a => a.value === processo.advogadoId) || null}
                      onChange={(opt) =>
                        setProcesso({ ...processo, advogadoId: opt?.value || 0, advogadoNome: opt?.label || '' })
                      }
                      placeholder="Busque e selecione o advogado"
                      isSearchable
                    />
                  </div>

                  {/* Status */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Status</label>
                    <Select
                      options={statusOptions}
                      value={statusOptions.find(opt => opt.value === processo.status) || null}
                      onChange={(opt) => setProcesso({ ...processo, status: opt?.value || "" })}
                      placeholder="Busque e selecione o status do processo"
                    />
                  </div>

                  {/* Descrição */}
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Descrição</label>
                    <textarea
                      className="form-control form-control-lg"
                      rows={3}
                      value={processo.descricao}
                      onChange={(e) => setProcesso({ ...processo, descricao: e.target.value })}
                      placeholder="Adicione detalhes relevantes do processo"
                    />
                  </div>

                  <div className="d-flex gap-2 justify-content-end">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg"
                      onClick={() => navigate('/listar-processo')}
                      disabled={isLoading}
                    >
                      Voltar
                    </button>
                    <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading}>
                      {isLoading ? 'Salvando...' : processo.id ? 'Atualizar Processo' : 'Criar Processo'}
                    </button>
                  </div>

                </form>
              </div>
            </div>
          </div>

          {/* Dicas */}
          <div className="col-12 col-lg-4 col-xl-6 mb-4">
            <div className="card border-info h-100">
              <div className="card-body">
                <h6 className="card-title text-info">Dicas para cadastro</h6>
                <ul className="card-text mb-0">
                  <li><strong>Número do processo</strong> é obrigatório e único.</li>
                  <li>Selecione um <strong>cliente já cadastrado</strong>.</li>
                  <li>Escolha o <strong>advogado responsável</strong>.</li>
                  <li>Status ajuda no acompanhamento (ex: em andamento, concluído).</li>
                  <li>Descrição é opcional, mas recomendada para contexto.</li>
                </ul>

                <hr />

                <h6 className="text-secondary">Próximos passos</h6>
                <p className="small text-muted">
                  Com o processo aberto e registrado, basta seguir os trâmites legais e aguardar as movimentações jurídicas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarProcesso;
