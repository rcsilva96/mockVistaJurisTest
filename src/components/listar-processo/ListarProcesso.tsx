import React, { useContext, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProcessoContext } from '../../contexts/ProcessoContext';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import Select from 'react-select';
import 'react-toastify/dist/ReactToastify.css';

const ListarProcesso: React.FC = () => {
  const context = useContext(ProcessoContext);
  const navigate = useNavigate();

  if (!context) throw new Error('ProcessoContext não encontrado');
  const { processos, deleteProcesso } = context;

  const [filtroCliente, setFiltroCliente] = useState<string | null>(null);
  const [filtroAdvogado, setFiltroAdvogado] = useState<string | null>(null);
  const [filtroStatus, setFiltroStatus] = useState<string | null>(null);
  const [buscaNumero, setBuscaNumero] = useState('');

  // 🔹 Extrair listas únicas para filtros
  const clientesOptions = Array.from(new Set(processos.map(p => p.clienteNome)))
    .map(nome => ({ value: nome, label: nome }));

  const advogadosOptions = Array.from(new Set(processos.map(p => p.advogadoNome)))
    .map(nome => ({ value: nome, label: nome }));

  const statusOptions = Array.from(new Set(processos.map(p => p.status)))
    .filter(s => s && s.trim() !== "")
    .map(status => ({ value: status, label: status }));

  // 🔹 Aplicar filtros
  const processosFiltrados = useMemo(() => {
    return processos.filter(p => {
      return (
        (!filtroCliente || p.clienteNome === filtroCliente) &&
        (!filtroAdvogado || p.advogadoNome === filtroAdvogado) &&
        (!filtroStatus || p.status === filtroStatus) &&
        (!buscaNumero || p.numero.toLowerCase().includes(buscaNumero.toLowerCase()))
      );
    });
  }, [processos, filtroCliente, filtroAdvogado, filtroStatus, buscaNumero]);

  const handleDelete = (id: number) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: 'Você não poderá reverter isso!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Deletar',
    }).then(result => {
      if (result.isConfirmed) {
        deleteProcesso(id);
        toast.success('Processo deletado com sucesso!', { theme: "colored" });
      }
    });
  };

  return (
    <div className="d-flex justify-content-center p-4">
      <div className="w-100" style={{ maxWidth: '1200px' }}>
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="row">
          <div className="col-12 mb-4">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white d-flex align-items-center justify-content-between">
                <h4 className="mb-0">Lista de Processos</h4>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => navigate('/criar-processo')}
                >
                  Novo Processo
                </button>
              </div>

              <div className="card-body">
                {/* Filtros */}
                <div className="row mb-3">
                  <div className="col-md-3 mb-2">
                    <Select
                      options={clientesOptions}
                      onChange={(opt) => setFiltroCliente(opt?.value || null)}
                      placeholder="Filtrar por cliente"
                      isClearable
                    />
                  </div>
                  <div className="col-md-3 mb-2">
                    <Select
                      options={advogadosOptions}
                      onChange={(opt) => setFiltroAdvogado(opt?.value || null)}
                      placeholder="Filtrar por advogado"
                      isClearable
                    />
                  </div>
                  <div className="col-md-3 mb-2">
                    <Select
                      options={statusOptions}
                      onChange={(opt) => setFiltroStatus(opt?.value || null)}
                      placeholder="Filtrar por status"
                      isClearable
                    />
                  </div>
                  <div className="col-md-3 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Buscar por nº processo"
                      value={buscaNumero}
                      onChange={(e) => setBuscaNumero(e.target.value)}
                    />
                  </div>
                </div>

                {/* Tabela */}
                {processosFiltrados.length > 0 ? (
                  <table className="table table-striped table-hover">
                    <thead className="table-light">
                      <tr>
                        <th>Número</th>
                        <th>Cliente</th>
                        <th>Advogado</th>
                        <th>Status</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {processosFiltrados.map(processo => (
                        <tr key={processo.id}>
                          <td>{processo.numero}</td>
                          <td>{processo.clienteNome}</td>
                          <td>{processo.advogadoNome}</td>
                          <td>{processo.status || "—"}</td>
                          <td>
                            <button
                              className="btn btn-outline-primary btn-sm me-1"
                              onClick={() => navigate('/criar-processo', { state: processo })}
                              data-bs-toggle="tooltip"
                              title="Editar processo"
                            >
                              <i className="fas fa-edit"></i>
                            </button>

                            <button
                              className="btn btn-outline-info btn-sm me-1"
                              onClick={() => Swal.fire({
                                title: 'Detalhes do Processo',
                                html: `
                                  <p><b>Número:</b> ${processo.numero}</p>
                                  <p><b>Descrição:</b> ${processo.descricao || "—"}</p>
                                  <p><b>Status:</b> ${processo.status || "—"}</p>
                                  <p><b>Cliente:</b> ${processo.clienteNome}</p>
                                  <p><b>Advogado:</b> ${processo.advogadoNome}</p>
                                `,
                                confirmButtonText: 'OK',
                              })}
                              data-bs-toggle="tooltip"
                              title="Informações do processo"
                            >
                              <i className="fas fa-eye"></i>
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDelete(processo.id!)}
                              data-bs-toggle="tooltip"
                              title="Excluir processo"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <h5 className="text-center mt-3 text-muted">
                    Nenhum processo encontrado com os filtros aplicados.
                  </h5>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListarProcesso;
