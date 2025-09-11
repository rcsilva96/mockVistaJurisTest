import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const sidebarRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { path: '/', icon: 'bi-house-door-fill', label: 'Dashboard' },
    { path: '/listar-cliente', icon: 'bi-people-fill', label: 'Listar Clientes' },
    { path: '/criar-cliente', icon: 'bi-person-plus-fill', label: 'Criar Cliente' }
  ];

  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Dashboard';
      case '/listar-cliente': return 'Listar Clientes';
      case '/criar-cliente': return 'Criar Cliente';
      default: return 'VistaJuris';
    }
  };

  // Fechar ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setSidebarOpen(false);
      }
    };

    if (sidebarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [sidebarOpen]);

  // Fechar sidebar ao mudar de rota
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Navbar Superior */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom sticky-top">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            {/* Botão Hambúrguer */}
            <button 
              className="btn btn-outline-primary me-3 border-0"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ fontSize: '1.2rem' }}
            >
              <i className="bi bi-list"></i>
            </button>
            
            {/* Logo e Título */}
            <div className="d-flex align-items-center">
              <i className="bi bi-briefcase-fill text-primary me-2" style={{ fontSize: '1.5rem' }}></i>
              <span className="navbar-brand mb-0 fw-bold text-primary">VistaJuris</span>
              <span className="text-muted mx-2">|</span>
              <span className="fw-semibold text-dark">{getPageTitle()}</span>
            </div>
          </div>

          {/* Ações da Navbar */}
          <div className="d-flex align-items-center">
            <button className="btn btn-outline-secondary me-2 border-0">
              <i className="bi bi-bell"></i>
            </button>
            
            <div className="dropdown">
              <button 
                className="btn btn-outline-secondary dropdown-toggle border-0" 
                type="button" 
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-person-circle me-1"></i>
                Advogado
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="#"><i className="bi bi-gear me-2"></i>Configurações</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item text-danger" href="#"><i className="bi bi-box-arrow-right me-2"></i>Sair</a></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay para mobile */}
      {sidebarOpen && (
        <div 
          className="position-fixed w-100 h-100 bg-dark"
          style={{ 
            top: 0, 
            left: 0, 
            zIndex: 1040, 
            opacity: 0.5 
          }}
        />
      )}

      {/* Sidebar */}
      <div 
        ref={sidebarRef}
        className={`position-fixed bg-white shadow-lg h-100 ${sidebarOpen ? '' : 'd-none'}`}
        style={{ 
          top: 0, 
          left: 0, 
          width: '280px', 
          zIndex: 1050,
          paddingTop: '76px' // Altura da navbar
        }}
      >
        {/* Lista de Menu */}
        <div className="list-group list-group-flush">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`list-group-item list-group-item-action border-0 py-3 ${
                location.pathname === item.path ? 'bg-primary text-white' : 'text-dark'
              }`}
              style={{
                borderLeft: location.pathname === item.path ? '4px solid #0d6efd' : '4px solid transparent',
                transition: 'all 0.2s ease'
              }}
            >
              <i className={`${item.icon} me-3`} style={{ fontSize: '1.1rem' }}></i>
              <span>{item.label}</span>
              {location.pathname === item.path && (
                <i className="bi bi-chevron-right float-end mt-1"></i>
              )}
            </Link>
          ))}
        </div>

        {/* Rodapé do Menu */}
        <div className="position-absolute bottom-0 w-100 p-3 border-top">
          <div className="text-center">
            <small className="text-muted">
              <i className="bi bi-shield-check me-1"></i>
              VistaJuris v1.0
            </small>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;