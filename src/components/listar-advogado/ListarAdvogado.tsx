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
      title: 'Desativar Advogado?',
      text: 'O advogado não poderá ser vinculado a novos processos!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'var(--warning-color)',
      cancelButtonColor: 'var(--text-secondary)',
      confirmButtonText: 'Sim, desativar',
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'card-premium',
        confirmButton: 'btn btn-warning text-white rounded-pill px-4',
        cancelButton: 'btn btn-light rounded-pill px-4'
      }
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
    <div className="container-fluid py-4">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} theme="colored" />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Advogados</h2>
          <p className="text-secondary m-0">Gerencie a equipe jurídica</p>
        </div>
        <button
          className="btn btn-primary rounded-pill px-4 d-flex align-items-center gap-2 shadow-sm"
          onClick={() => navigate('/criar-advogado')}
        >
          <i className="bi bi-plus-lg"></i> Novo Advogado
        </button>
      </div>

      <div className="card-premium p-0 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-bottom bg-light bg-opacity-50 settings-bar d-flex flex-wrap gap-3 justify-content-between align-items-center">
          <div className="d-flex gap-3 flex-grow-1" style={{ maxWidth: '600px' }}>
            <div className="position-relative flex-grow-1">
              <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
              <input
                type="text"
                className="form-control rounded-pill ps-5 border-0 shadow-sm"
                placeholder="Buscar por nome ou OAB..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>
            <select
              className="form-select rounded-pill border-0 shadow-sm"
              style={{ width: '150px' }}
              value={filtroAtivo}
              onChange={(e) => setFiltroAtivo(e.target.value as any)}
            >
              <option value="todos">Todos</option>
              <option value="ativos">Ativos</option>
              <option value="inativos">Inativos</option>
            </select>
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-light rounded-circle shadow-sm" title="Exportar"><i className="bi bi-download"></i></button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4 py-3 text-uppercase text-secondary small fw-bold border-0">Advogado</th>
                <th className="py-3 text-uppercase text-secondary small fw-bold border-0">OAB / Contato</th>
                <th className="py-3 text-uppercase text-secondary small fw-bold border-0 text-center">Status</th>
                <th className="pe-4 py-3 text-uppercase text-secondary small fw-bold border-0 text-end">Ações</th>
              </tr>
            </thead>
            <tbody>
              {advogadosFiltrados.length > 0 ? (
                advogadosFiltrados.map((advogado) => (
                  <tr key={advogado.id} style={{ cursor: 'pointer' }} className="transition-fast">
                    <td className="ps-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 40, height: 40 }}>
                          <i className="bi bi-person-fill fs-5"></i>
                        </div>
                        <div>
                          <div className="fw-bold text-dark">{advogado.nome}</div>
                          <div className="small text-muted">{advogado.escritorio}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex flex-column gap-1">
                        <div className="d-flex align-items-center text-dark fw-medium small">
                          <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 me-2">OAB</span>
                          {advogado.oab}
                        </div>
                        <div className="text-secondary small">
                          {advogado.email}
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      {advogado.ativo ? (
                        <span className="badge rounded-pill bg-success bg-opacity-10 text-success px-3 py-2">
                          <i className="bi bi-check-circle-fill me-1"></i> Ativo
                        </span>
                      ) : (
                        <span className="badge rounded-pill bg-danger bg-opacity-10 text-danger px-3 py-2">
                          <i className="bi bi-x-circle-fill me-1"></i> Inativo
                        </span>
                      )}
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary border-0 rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: 32, height: 32 }}
                          onClick={(e) => { e.stopPropagation(); navigate('/criar-advogado', { state: advogado }); }}
                          title="Editar"
                        >
                          <i className="bi bi-pencil-fill"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-info border-0 rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: 32, height: 32 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            Swal.fire({
                              title: 'Ficha do Advogado',
                              html: `
                                  <div class="text-start">
                                    <h5 class="text-primary text-center mb-3">${advogado.nome}</h5>
                                    <div class="p-3 bg-light rounded">
                                      <p class="mb-1"><strong>OAB:</strong> ${advogado.oab}</p>
                                      <p class="mb-1"><strong>Escritório:</strong> ${advogado.escritorio}</p>
                                      <p class="mb-1"><strong>Email:</strong> ${advogado.email}</p>
                                      <p class="mb-0"><strong>Situação:</strong> ${advogado.ativo ? 'Ativo' : 'Inativo'}</p>
                                    </div>
                                  </div>
                                `,
                              confirmButtonText: 'Fechar',
                              confirmButtonColor: 'var(--primary-color)'
                            });
                          }}
                          title="Ver Detalhes"
                        >
                          <i className="bi bi-info-circle-fill"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-warning border-0 rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: 32, height: 32 }}
                          onClick={(e) => { e.stopPropagation(); handleDisable(advogado.id!); }}
                          title={advogado.ativo ? "Desativar" : "Ativar (N/A)"}
                          disabled={!advogado.ativo}
                        >
                          <i className="bi bi-power"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-5">
                    <div className="text-muted">
                      <i className="bi bi-search display-4 mb-3 d-block opacity-25"></i>
                      <p className="h5 fw-normal">Nenhum advogado encontrado</p>
                      <p className="small">Tente ajustar os filtros de busca.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="card-footer bg-white border-top py-3">
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">Mostrando {advogadosFiltrados.length} registros</small>
            <nav>
              <ul className="pagination pagination-sm mb-0">
                <li className="page-item disabled"><button className="page-link border-0 text-secondary">Anterior</button></li>
                <li className="page-item active"><button className="page-link border-0 bg-primary shadow-sm">1</button></li>
                <li className="page-item"><button className="page-link border-0 text-secondary">Próximo</button></li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListarAdvogado;
