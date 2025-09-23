import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdvogadoContext } from '../../contexts/AdvogadoContext';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import 'react-toastify/dist/ReactToastify.css';

const ListarAdvogado: React.FC = () => {
  const context = useContext(AdvogadoContext);
  const navigate = useNavigate();

  if (!context) throw new Error('AdvogadoContext não encontrado');
  const { advogados, disableAdvogado } = context;

  const [filtroAtivo, setFiltroAtivo] = useState<'todos' | 'ativos' | 'inativos'>('todos');
  const [busca, setBusca] = useState('');

  const handleDisable = (id: number) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: 'O advogado será desativado e não poderá ser usado em novos processos!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Desativar',
    }).then(result => {
      if (result.isConfirmed) {
        disableAdvogado(id);
        toast.success('Advogado desativado com sucesso!', { theme: 'colored' });
      }
    });
  };

  // Aplica os filtros
  const advogadosFiltrados = advogados.filter((advogado) => {
    const passaStatus =
      filtroAtivo === 'todos' ||
      (filtroAtivo === 'ativos' && advogado.ativo) ||
      (filtroAtivo === 'inativos' && !advogado.ativo);

    const passaBusca =
      advogado.nome.toLowerCase().includes(busca.toLowerCase()) ||
      advogado.oab.toLowerCase().includes(busca.toLowerCase());

    return passaStatus && passaBusca;
  });

  return (
    <div className="d-flex justify-content-center p-4">
      <div className="w-100" style={{ maxWidth: '1200px' }}>
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="row">
          <div className="col-12 mb-4">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
                <h4 className="mb-0">Lista de Advogados</h4>
                <div className="d-flex gap-2">
                  <input
                    type="text"
                    placeholder="Buscar por nome ou OAB..."
                    className="form-control"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                  />
                  <select
                    className="form-select"
                    value={filtroAtivo}
                    onChange={(e) => setFiltroAtivo(e.target.value as any)}
                  >
                    <option value="todos">Todos</option>
                    <option value="ativos">Ativos</option>
                    <option value="inativos">Inativos</option>
                  </select>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => navigate('/criar-advogado')}
                  >
                    Novo Advogado
                  </button>
                </div>
              </div>

              <div className="card-body">
                {advogadosFiltrados.length > 0 ? (
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Escritório</th>
                        <th>E-mail</th>
                        <th>OAB</th>
                        <th>Ativo?</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {advogadosFiltrados.map((advogado) => (
                        <tr key={advogado.id}>
                          <td>{advogado.nome}</td>
                          <td>{advogado.escritorio}</td>
                          <td>{advogado.email}</td>
                          <td>{advogado.oab}</td>
                          <td>{advogado.ativo ? 'Sim' : 'Não'}</td>
                          <td>
                            <button
                              className="btn btn-outline-primary btn-sm me-1"
                              onClick={() => navigate('/criar-advogado', { state: advogado })}
                              data-bs-toggle="tooltip"
                              title="Editar advogado"
                            >
                              <i className="fas fa-edit"></i>
                            </button>

                            <button
                              className="btn btn-outline-info btn-sm me-1"
                              onClick={() =>
                                Swal.fire({
                                  title: 'Detalhes do Advogado',
                                  html: `
                                  <p><b>Nome:</b> ${advogado.nome}</p>
                                  <p><b>Escritório:</b> ${advogado.escritorio}</p>
                                  <p><b>Email:</b> ${advogado.email}</p>
                                  <p><b>OAB:</b> ${advogado.oab}</p>
                                  <p><b>Ativo?:</b> ${advogado.ativo ? 'Sim' : 'Não'}</p>
                                  `,
                                  confirmButtonText: 'OK',
                                })
                              }
                              data-bs-toggle="tooltip"
                              title="Informações do advogado"
                            >
                              <i className="fas fa-eye"></i>
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDisable(advogado.id!)}
                              data-bs-toggle="tooltip"
                              title="Desativar advogado"
                            >
                              <i className="fas fa-power-off"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <h5 className="text-center mt-3">Nenhum advogado encontrado!</h5>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListarAdvogado;
