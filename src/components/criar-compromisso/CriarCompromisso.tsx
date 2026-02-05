import React, { useContext, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import type { Compromisso } from '../../services/types';
import { CompromissoContext } from '../../contexts/CompromissoContext';
import { ClienteContext } from '../../contexts/ClienteContext';
import { AdvogadoContext } from '../../contexts/AdvogadoContext';
import { ProcessoContext } from '../../contexts/ProcessoContext';

import type { TipoCompromisso } from '../../models/tipo-compromisso';
import { TIPOS_COMPROMISSO } from '../../models/tipo-compromisso';
import { STATUS_COMPROMISSO } from '../../models/status-compromisso';

const CriarCompromisso: React.FC = () => {
  const location = useLocation();
  const compromissoEdit = location.state as Compromisso | undefined;

  const [compromisso, setCompromisso] = useState<Compromisso>(
    compromissoEdit ?? {
      clienteId: 0,
      advogadoId: 0,
      processoId: undefined,
      data: '',
      hora: '',
      tipo: 'AUDIENCIA',
      status: 'AGENDADO',
      local: '',
      observacoes: ''
    }
  );

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const compromissoCtx = useContext(CompromissoContext);
  const clienteCtx = useContext(ClienteContext);
  const advogadoCtx = useContext(AdvogadoContext);
  const processoCtx = useContext(ProcessoContext);

  if (!compromissoCtx || !clienteCtx || !advogadoCtx || !processoCtx) {
    throw new Error('Contexto não encontrado');
  }

  const { addCompromisso, updateCompromisso } = compromissoCtx;
  const { clientes } = clienteCtx;
  const { advogados } = advogadoCtx;
  const { processos } = processoCtx;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setCompromisso(prev => ({
      ...prev,
      [name]:
        name === 'clienteId' || name === 'advogadoId' || name === 'processoId'
          ? value === '' ? undefined : Number(value)
          : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!compromisso.clienteId || !compromisso.advogadoId) {
      toast.error('Cliente e Advogado são obrigatórios', { theme: 'colored' });
      return;
    }

    if (!compromisso.data || !compromisso.hora) {
      toast.error('Data e hora são obrigatórias', { theme: 'colored' });
      return;
    }

    setIsLoading(true);

    try {
      if (compromisso.id) {
        await updateCompromisso(compromisso);
        toast.success('Compromisso atualizado com sucesso!', { theme: 'colored' });
      } else {
        await addCompromisso(compromisso);
        toast.success('Compromisso criado com sucesso!', { theme: 'colored' });
      }

      setTimeout(() => navigate('/listar-compromisso'), 1000);
    } catch {
      toast.error('Erro ao salvar compromisso', { theme: 'colored' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center p-4">
      <div className="w-100" style={{ maxWidth: '1200px' }}>
        <ToastContainer position="top-right" autoClose={3000} />

        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">
              {compromisso.id ? 'Editar Compromisso' : 'Criar Compromisso'}
            </h4>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>

              {/* Cliente */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Cliente *</label>
                <select
                  className="form-select form-select-lg"
                  name="clienteId"
                  value={compromisso.clienteId}
                  onChange={handleChange}
                  required
                >
                  <option value={0}>Selecione</option>
                  {clientes.map(c => (
                    <option key={c.id} value={c.id}>{c.nome}</option>
                  ))}
                </select>
              </div>

              {/* Advogado */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Advogado *</label>
                <select
                  className="form-select form-select-lg"
                  name="advogadoId"
                  value={compromisso.advogadoId}
                  onChange={handleChange}
                  required
                >
                  <option value={0}>Selecione</option>
                  {advogados.map(a => (
                    <option key={a.id} value={a.id}>{a.nome}</option>
                  ))}
                </select>
              </div>

              {/* Processo */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Processo</label>
                <select
                  className="form-select form-select-lg"
                  name="processoId"
                  value={compromisso.processoId ?? ''}
                  onChange={handleChange}
                >
                  <option value="">Nenhum</option>
                  {processos.map(p => (
                    <option key={p.id} value={p.id}>{p.numero}</option>
                  ))}
                </select>
              </div>

              {/* Data / Hora */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label fw-semibold">Data *</label>
                  <input
                    type="date"
                    className="form-control form-control-lg"
                    name="data"
                    value={compromisso.data}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col">
                  <label className="form-label fw-semibold">Hora *</label>
                  <input
                    type="time"
                    className="form-control form-control-lg"
                    name="hora"
                    value={compromisso.hora}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Tipo */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Tipo *</label>
                <select
                  className="form-select form-select-lg"
                  name="tipo"
                  value={compromisso.tipo}
                  onChange={handleChange}
                  required
                >
                  {TIPOS_COMPROMISSO.map(tipo => (
                    <option key={tipo} value={tipo}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </div>

              {/* Local */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Local</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="local"
                  value={compromisso.local}
                  onChange={handleChange}
                />
              </div>

            {/* Status */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Status *</label>
                <select
                  className="form-select form-select-lg"
                  name="status"
                  value={compromisso.status}
                  onChange={handleChange}
                  required
                >
                  {STATUS_COMPROMISSO.map(tipo => (
                    <option key={tipo} value={tipo}>
                      {tipo}
                    </option>
                  ))}
                </select>
              </div>

              {/* Observações */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Observações</label>
                <textarea
                  className="form-control"
                  rows={3}
                  name="observacoes"
                  value={compromisso.observacoes}
                  onChange={handleChange}
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg"
                  onClick={() => navigate('/listar-compromisso')}
                >
                  Voltar
                </button>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={isLoading}
                >
                  {isLoading ? 'Salvando...' : 'Salvar Compromisso'}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CriarCompromisso;
