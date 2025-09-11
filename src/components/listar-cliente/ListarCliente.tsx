import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Cliente } from '../../services/types';
import * as clienteService from '../../services/ClienteService';
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import 'react-toastify/dist/ReactToastify.css';
import './ListarCliente.css'; 


const ListarCliente: React.FC = () => {

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const obterClientes = async() => {

    setLoading(true);
    try{

      const data = await clienteService.getClientes();
      setClientes(data);

    } catch (err) {

      console.error(err);
      toast.error('Erro ao carregar o registro de clientes!')

    } finally {

      setLoading(false);

    }

  };

  const deletarCliente = async(id: string) => {

    const result = await Swal.fire({

      title: 'Tem certeza?',
      text: 'Você não poderá reverter isso!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Deletar',

    });

    if (result.isConfirmed){

      try{

        await clienteService.deletarCliente(id);
        toast.success('Cliente deletado com sucesso!');
        obterClientes();

      } catch (err) {

        console.log(err);
        toast.error('Erro ao deletar o cliente!');

      }

    }

  }

  useEffect( () => {

    obterClientes();

  }, []);

  if (loading) return <p>Carregando lista de clientes...</p>;

  return (

    <div className="container mt-5">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="row">
        <div className="col-lg-8 offset-lg-2">
          <div className="card">
            <div className="card-body text-center">
              <span className="titulo">LISTA DE CLIENTES</span>

              <button
                className="btn btn-success float-end"
                onClick={() => navigate('/criar-cliente')}
              >
                Novo cliente
              </button>

              {clientes.length > 0 ? (
                <table className="table table-striped mt-2">
                  <thead>
                    <tr>
                      <th>Nome</th>
                      <th>E-mail</th>
                      <th>Telefone</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clientes.map((cliente) => (
                      <tr key={cliente.id}>
                        <td>{cliente.nome}</td>
                        <td>{cliente.email}</td>
                        <td>{cliente.telefone}</td>
                        <td>
                          <i
                            className="fas fa-edit text-primary"
                            style={{ cursor: 'pointer', marginRight: '10px' }}
                            onClick={() => window.alert('Será implementado!')}//navigate(`/editar-cliente/${p._id}`)}
                          ></i>
                          <i
                            className="fas fa-trash text-danger"
                            style={{ cursor: 'pointer' }}
                            onClick={() => deletarCliente(cliente.id!)} // Revisar isso aqui!
                          ></i>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <h5 style={{ textAlign: 'start', marginTop: '10px' }}>
                  Não há clientes para exibir!
                </h5>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

};

export default ListarCliente;
