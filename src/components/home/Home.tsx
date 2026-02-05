import React, { useEffect, useState } from 'react';
import { getClientes } from '../../services/ClienteService';
import { getAdvogados } from '../../services/AdvogadoService';
import { getProcessos } from '../../services/ProcessoService';
import { getCompromissos } from '../../services/CompromissoService';
import type { Compromisso } from '../../services/types';

const Home: React.FC = () => {
  const [stats, setStats] = useState({ clientes: 0, advogados: 0, processos: 0 });
  const [compromissos, setCompromissos] = useState<Compromisso[]>([]);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [clientes, advogados, processos, agenda] = await Promise.all([
        getClientes().catch(() => []),
        getAdvogados().catch(() => []),
        getProcessos().catch(() => []),
        getCompromissos().catch(() => [])
      ]);

      setStats({
        clientes: clientes.length,
        advogados: advogados.length,
        processos: processos.length
      });

      // Filter upcoming appointments and sort by date
      const sortedAgenda = agenda
        .sort((a, b) => new Date(`${a.data}T${a.hora}`).getTime() - new Date(`${b.data}T${b.hora}`).getTime())
        .slice(0, 5); // Take top 5

      setCompromissos(sortedAgenda);
    } catch (error) {
      console.error("Erro ao carregar dashboard", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="container-fluid py-4">
      {/* Welcome Section */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-secondary">Bem-vindo ao VistaJuris. Aqui está o resumo do seu escritório.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card-premium p-4 h-100 border-start border-4 border-primary stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-secondary mb-1 fw-medium">Clientes Ativos</p>
                <h3 className="fw-bold m-0">{loading ? '...' : stats.clientes}</h3>
              </div>
              <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary">
                <i className="bi bi-people-fill fs-4"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card-premium p-4 h-100 border-start border-4 border-warning stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-secondary mb-1 fw-medium">Advogados</p>
                <h3 className="fw-bold m-0">{loading ? '...' : stats.advogados}</h3>
              </div>
              <div className="bg-warning bg-opacity-10 p-3 rounded-circle text-warning">
                <i className="bi bi-briefcase-fill fs-4"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card-premium p-4 h-100 border-start border-4 border-success stat-card">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="text-secondary mb-1 fw-medium">Processos</p>
                <h3 className="fw-bold m-0">{loading ? '...' : stats.processos}</h3>
              </div>
              <div className="bg-success bg-opacity-10 p-3 rounded-circle text-success">
                <i className="bi bi-file-earmark-text-fill fs-4"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Agenda Section */}
        <div className="col-lg-8">
          <div className="card-premium shadow-sm h-100">
            <div className="card-header bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
              <h5 className="mb-0 fw-bold"><i className="bi bi-calendar-event me-2 text-primary"></i>Próximos Compromissos</h5>
              <button className="btn btn-sm btn-outline-primary rounded-pill px-3">Ver Todos</button>
            </div>
            <div className="card-body p-0">
              {loading ? (
                <div className="d-flex justify-content-center p-5">
                  <div className="spinner-border text-primary" role="status"></div>
                </div>
              ) : compromissos.length > 0 ? (
                <div className="list-group list-group-flush">
                  {compromissos.map((item, index) => (
                    <div key={index} className="list-group-item px-4 py-3 border-light hover-bg-light transition-fast">
                      <div className="d-flex w-100 justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div className="me-3 text-center border rounded p-2 bg-light" style={{ minWidth: '60px' }}>
                            <div className="small text-uppercase text-danger fw-bold">{new Date(item.data).toLocaleString('pt-BR', { month: 'short' })}</div>
                            <div className="h4 m-0 fw-bold">{new Date(item.data).getDate()}</div>
                          </div>
                          <div>
                            <h6 className="mb-1 fw-bold text-dark">{item.tipo}</h6>
                            <small className="text-muted"><i className="bi bi-clock me-1"></i>{item.hora} - {item.local || 'Local não definido'}</small>
                          </div>
                        </div>
                        <span className={`badge rounded-pill ${item.status === 'AGENDADO' ? 'bg-primary' : 'bg-secondary'}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-5 text-muted">
                  <i className="bi bi-calendar-x fs-1 mb-3 d-block"></i>
                  Nenhum compromisso agendado.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Notes Section */}
        <div className="col-lg-4">
          <div className="card-premium shadow-sm h-100 bg-warning bg-opacity-10 border-warning">
            <div className="card-body d-flex flex-column">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-warning text-white rounded-circle p-2 me-2 shadow-sm">
                  <i className="bi bi-sticky-fill"></i>
                </div>
                <h5 className="card-title fw-bold mb-0 text-dark">Anotações Rápidas</h5>
              </div>
              <p className="card-text small text-muted fst-italic mb-2">
                <i className="bi bi-info-circle me-1"></i>
                Rascunho temporário (não salvo no banco).
              </p>
              <textarea
                className="form-control border-0 shadow-none flex-grow-1 bg-white"
                style={{ resize: 'none', borderRadius: '12px' }}
                placeholder="Digite algo aqui..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
