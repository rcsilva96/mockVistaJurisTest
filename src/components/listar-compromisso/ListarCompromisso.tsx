import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CompromissoContext } from '../../contexts/CompromissoContext';
import { ClienteContext } from '../../contexts/ClienteContext';
import { AdvogadoContext } from '../../contexts/AdvogadoContext';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import 'react-toastify/dist/ReactToastify.css';

const ListarCompromisso: React.FC = () => {
  const context = useContext(CompromissoContext);
  const clienteContext = useContext(ClienteContext);
  const advogadoContext = useContext(AdvogadoContext);
  const navigate = useNavigate();

  if (!context) throw new Error('CompromissoContext não encontrado');
  const { compromissos, deleteCompromisso } = context;

  if (!clienteContext || !advogadoContext) {
    throw new Error('Contexto não encontrado');
  }

  const { clientes } = clienteContext;
  const { advogados } = advogadoContext;

  const getNomeCliente = (id: number) =>
    clientes.find(c => c.id === id)?.nome ?? '—';

  const getNomeAdvogado = (id: number) =>
    advogados.find(a => a.id === id)?.nome ?? '—';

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
        deleteCompromisso(id);
        toast.success('Compromisso deletado com sucesso!', { theme: "colored" });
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
                <h4 className="mb-0">Lista de Compromissos</h4>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => navigate('/criar-compromisso')}
                >
                  Novo Compromisso
                </button>
              </div>

              <div className="card-body">
                {compromissos.length > 0 ? (
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Cliente</th>
                        <th>Advogado responsável</th>
                        <th>Status</th>
                        <th>Data</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compromissos.map(compromisso => (
                        <tr key={compromisso.id}>
                          <td>{getNomeCliente(compromisso.clienteId)}</td>
                          <td>{getNomeAdvogado(compromisso.advogadoId)}</td>
                          <td>{compromisso.status}</td>
                          <td>{compromisso.data}</td>
                          <td>

                            <button
                              className="btn btn-outline-primary btn-sm me-1"
                              onClick={() => navigate('/criar-compromisso', { state: compromisso })}
                              data-bs-toggle="tooltip"
                              title="Editar compromisso"
                            >
                              <i className="fas fa-edit"></i>
                            </button>

                            <button
                              className="btn btn-outline-info btn-sm me-1"
                              onClick={() => Swal.fire({
                                title: 'Detalhes do compromisso',
                                html: `
                                  <p><b>Nome do cliente:</b> ${getNomeCliente(compromisso.clienteId)}</p>
                                  <p><b>Advogado:</b> ${getNomeAdvogado(compromisso.advogadoId)}</p>
                                  <p><b>Status:</b> ${compromisso.status}</p>
                                  <p><b>Data:</b> ${compromisso.data}</p>
                                  <p><b>Hora:</b> ${compromisso.hora}</p>
                                  <p><b>Local:</b> ${compromisso.local}</p>
                                  <p><b>Anexos:</b> TBA </p>
                                  <p><b>Informações adicionais: </b> ${compromisso.observacoes} </p>
                                  `,
                                confirmButtonText: 'OK',
                              }
                              )}
                              data-bs-toggle="tooltip"
                              title="Informações do compromisso"
                            >
                              <i className="fas fa-eye"></i>
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDelete(compromisso.id!)}
                              data-bs-toggle="tooltip"
                              title="Excluir compromisso"
                            >
                              <i className="fas fa-trash"></i>
                            </button>

                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <h5 className="text-center mt-3">Não há compromissos para exibir!</h5>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default ListarCompromisso;
