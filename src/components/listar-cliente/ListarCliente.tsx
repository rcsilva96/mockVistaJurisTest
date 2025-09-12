import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClienteContext } from '../../contexts/ClienteContext';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import 'react-toastify/dist/ReactToastify.css';

const ListarCliente: React.FC = () => {
  const context = useContext(ClienteContext);
  const navigate = useNavigate();

  if (!context) throw new Error('ClienteContext não encontrado');
  const { clientes, deleteCliente } = context;

  const handleDelete = (id: string) => {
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
        deleteCliente(id);
        toast.success('Cliente deletado com sucesso!', { theme: "colored" });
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
                <h4 className="mb-0">Lista de Clientes</h4>
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => navigate('/criar-cliente')}
                >
                  Novo Cliente
                </button>
              </div>

              <div className="card-body">
                {clientes.length > 0 ? (
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>E-mail</th>
                        <th>Telefone</th>
                        <th>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clientes.map(cliente => (
                        <tr key={cliente.id}>
                          <td>{cliente.nome}</td>
                          <td>{cliente.email}</td>
                          <td>{cliente.telefone}</td>
                          <td>

                            <button
                              className="btn btn-outline-primary btn-sm me-1"
                              onClick={() => navigate('/criar-cliente', { state: cliente })}
                              data-bs-toggle="tooltip"
                              title="Editar cliente"
                            >
                              <i className="fas fa-edit"></i>
                            </button>

                            <button
                              className="btn btn-outline-info btn-sm me-1"
                              onClick={() => Swal.fire({
                                title: 'Detalhes do Cliente',
                                html: `
                                  <p><b>Nome:</b> ${cliente.nome}</p>
                                  <p><b>Email:</b> ${cliente.email}</p>
                                  <p><b>Telefone:</b> ${cliente.telefone}</p>
                                  <p><b>CPF:</b> 123456</p>
                                  <p><b>RG:</b> 654321</p>
                                  <p><b>Endereço:</b> Rua Força pública, 100</p>
                                  <p><b>Bairro:</b> Centro </p>
                                  <p><b>Cidade:</b> Guarulhos </p>
                                  `,
                                confirmButtonText: 'OK',
                              }
                            )}
                            data-bs-toggle="tooltip"
                            title="Informações do cliente"
                            >
                              <i className="fas fa-eye"></i>
                            </button>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDelete(cliente.id!)}
                              data-bs-toggle="tooltip"
                              title="Excluir cliente"
                            >
                              <i className="fas fa-trash"></i>
                            </button>

                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <h5 className="text-center mt-3">Não há clientes para exibir!</h5>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListarCliente;
