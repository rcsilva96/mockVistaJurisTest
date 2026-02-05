import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClienteContext } from '../../contexts/ClienteContext';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import 'react-toastify/dist/ReactToastify.css';

const ListarCliente: React.FC = () => {
  const context = useContext(ClienteContext);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  if (!context) throw new Error('ClienteContext não encontrado');
  const { clientes, deleteCliente } = context;

  const filteredClientes = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    Swal.fire({
      title: 'Tem certeza?',
      text: 'Essa ação não pode ser desfeita!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: 'var(--danger-color)',
      cancelButtonColor: 'var(--text-secondary)',
      confirmButtonText: 'Sim, excluir',
      cancelButtonText: 'Cancelar',
      customClass: {
        popup: 'card-premium',
        confirmButton: 'btn btn-danger text-white rounded-pill px-4',
        cancelButton: 'btn btn-light rounded-pill px-4'
      }
    }).then(result => {
      if (result.isConfirmed) {
        deleteCliente(id);
        toast.success('Cliente removido com sucesso!', { theme: "colored" });
      }
    });
  };

  return (
    <div className="container-fluid py-4">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Clientes</h2>
          <p className="text-secondary m-0">Gerencie sua base de clientes</p>
        </div>
        <button
          className="btn btn-primary rounded-pill px-4 d-flex align-items-center gap-2 shadow-sm"
          onClick={() => navigate('/criar-cliente')}
        >
          <i className="bi bi-plus-lg"></i> Novo Cliente
        </button>
      </div>

      <div className="card-premium p-0 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-bottom bg-light bg-opacity-50 settings-bar d-flex flex-wrap gap-3 justify-content-between align-items-center">
          <div className="position-relative" style={{ maxWidth: '300px', width: '100%' }}>
            <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <input
              type="text"
              className="form-control rounded-pill ps-5 border-0 shadow-sm"
              placeholder="Buscar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-light rounded-circle shadow-sm" title="Filtrar"><i className="bi bi-funnel"></i></button>
            <button className="btn btn-light rounded-circle shadow-sm" title="Exportar"><i className="bi bi-download"></i></button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4 py-3 text-uppercase text-secondary small fw-bold border-0">Nome</th>
                <th className="py-3 text-uppercase text-secondary small fw-bold border-0">Contato</th>
                <th className="py-3 text-uppercase text-secondary small fw-bold border-0 text-center">Status</th>
                <th className="pe-4 py-3 text-uppercase text-secondary small fw-bold border-0 text-end">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredClientes.length > 0 ? (
                filteredClientes.map((cliente) => (
                  <tr key={cliente.id} style={{ cursor: 'pointer' }} className="transition-fast">
                    <td className="ps-4">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 40, height: 40, fontSize: '1.2rem' }}>
                          {cliente.nome.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-bold text-dark">{cliente.nome}</div>
                          <div className="small text-muted">ID: #{cliente.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex flex-column gap-1">
                        {cliente.email && (
                          <div className="d-flex align-items-center text-secondary small">
                            <i className="bi bi-envelope me-2"></i> {cliente.email}
                          </div>
                        )}
                        {cliente.telefone && (
                          <div className="d-flex align-items-center text-secondary small">
                            <i className="bi bi-telephone me-2"></i> {cliente.telefone}
                          </div>
                        )}
                        {!cliente.email && !cliente.telefone && <span className="text-muted fst-italic">Sem contato</span>}
                      </div>
                    </td>
                    <td className="text-center">
                      <span className="badge rounded-pill bg-success bg-opacity-10 text-success px-3 py-2">
                        Ativo
                      </span>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary border-0 rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: 32, height: 32 }}
                          onClick={(e) => { e.stopPropagation(); navigate('/criar-cliente', { state: cliente }); }}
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
                              title: 'Detalhes do Cliente',
                              html: `
                                  <div class="text-start">
                                    <p class="mb-1"><strong>Nome:</strong> ${cliente.nome}</p>
                                    <p class="mb-1"><strong>Email:</strong> ${cliente.email || '-'}</p>
                                    <p class="mb-1"><strong>Telefone:</strong> ${cliente.telefone || '-'}</p>
                                    <hr class="my-2"/>
                                    <p class="mb-1 small text-muted"><strong>CPF:</strong> 123.456.789-00 (Mock)</p>
                                    <p class="mb-1 small text-muted"><strong>Endereço:</strong> Rua Exemplo, 123 (Mock)</p>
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
                          className="btn btn-sm btn-outline-danger border-0 rounded-circle d-flex align-items-center justify-content-center"
                          style={{ width: 32, height: 32 }}
                          onClick={(e) => { e.stopPropagation(); handleDelete(cliente.id!); }}
                          title="Excluir"
                        >
                          <i className="bi bi-trash-fill"></i>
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
                      <p className="h5 fw-normal">Nenhum cliente encontrado</p>
                      {searchTerm && <p className="small">Tente buscar por outro termo.</p>}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="card-footer bg-white border-top py-3">
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">Mostrando {filteredClientes.length} registros</small>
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

export default ListarCliente;
