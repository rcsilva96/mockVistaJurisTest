import React, { useContext } from 'react'; 
import { useNavigate } from 'react-router-dom';
import { ClienteContext } from '../../contexts/ClienteContext';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import 'react-toastify/dist/ReactToastify.css';
import './ListarCliente.css';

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
        toast.success('Cliente deletado com sucesso!', {
          theme: "colored"
        });
      }
    });
  };

  return (
    <div className="container mt-5">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="row">
        <div className="col-lg-8 offset-lg-2">
          <div className="card">
            <div className="card-body text-center">
              <span className="titulo">LISTA DE CLIENTES</span>
              <button className="btn btn-success float-end" onClick={() => navigate('/criar-cliente')}>
                Novo cliente
              </button>

              {clientes.length > 0 ? (
                <table className="table table-striped mt-2">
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
                            className="action-btn edit"
                            onClick={() => window.alert('Será implementado!')}
                          >
                            <i className="fas fa-edit"></i> Editar
                          </button>
                          <button
                            className="action-btn delete"
                            onClick={() => handleDelete(cliente.id!)}
                          >
                            <i className="fas fa-trash"></i> Excluir
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <h5 style={{ textAlign: 'start', marginTop: '10px' }}>Não há clientes para exibir!</h5>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListarCliente;
