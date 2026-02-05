import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: 'bi-house-door-fill', label: 'Dashboard' },
    { path: '/listar-cliente', icon: 'bi-people-fill', label: 'Clientes' },
    { path: '/listar-advogado', icon: 'bi-briefcase-fill', label: 'Advogados'},
    { path: '/listar-processo', icon: 'bi-file-earmark-text-fill', label: 'Processos'},
    { path: '/listar-compromisso', icon: 'bi-calendar-check-fill', label: 'Compromissos'}
  ];

  const getPageTitle = () => {
    const currentItem = menuItems.find(item => item.path === location.pathname);
    return currentItem ? currentItem.label : 'VistaJuris';
  };

  return (
    <>
      {/* Navbar Superior FIXA */}
      <nav className="navbar navbar-expand-lg border-bottom fixed-top" style={{ height: '70px', zIndex: 1030 }}>
        <div className="container-fluid px-4">
          <div className="d-flex align-items-center">
            {/* Botão Hambúrguer */}
            <button 
              className="btn btn-link text-dark p-0 me-3 border-0 d-lg-none"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ fontSize: '1.5rem' }}
            >
              <i className="bi bi-list"></i>
            </button>
            
            {/* Logo e Título */}
            <div className="d-flex align-items-center">
              <div className="bg-primary text-white rounded-3 d-flex align-items-center justify-content-center me-2" style={{ width: 40, height: 40 }}>
                <i className="bi bi-shield-fill-check" style={{ fontSize: '1.2rem' }}></i>
              </div>
              <span className="navbar-brand mb-0 fw-bold" style={{ color: 'var(--primary-color)', letterSpacing: '-0.5px' }}>VistaJuris</span>
              <span className="text-muted mx-2 d-none d-md-inline">/</span>
              <span className="fw-semibold text-secondary d-none d-md-inline">{getPageTitle()}</span>
            </div>
          </div>

          {/* Ações da Navbar */}
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-light rounded-circle position-relative" style={{ width: 40, height: 40 }}>
              <i className="bi bi-bell"></i>
              <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
                <span className="visually-hidden">New alerts</span>
              </span>
            </button>
            
            <div className="dropdown">
              <button 
                className="btn border-0 d-flex align-items-center gap-2 p-1 pe-3 rounded-pill hover-bg-light" 
                type="button" 
                data-bs-toggle="dropdown"
                style={{ transition: 'background 0.2s' }}
              >
                <div className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                  A
                </div>
                <span className="d-none d-md-inline fw-medium small">Advogado</span>
                <i className="bi bi-chevron-down small text-muted"></i>
              </button>
              <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2">
                <li><a className="dropdown-item py-2" href="#"><i className="bi bi-gear me-2 text-muted"></i>Configurações</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item text-danger py-2" href="#"><i className="bi bi-box-arrow-right me-2"></i>Sair</a></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay para Sidebar Mobile */}
      {sidebarOpen && (
        <div 
          className="d-lg-none position-fixed w-100 h-100 bg-dark bg-opacity-50"
          style={{ top: 0, left: 0, zIndex: 1040 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Lateral */}
      {/* Mobile: Offcanvas logic. Desktop: Static Sidebar logic if desired, but sticking to offcanvas for valid structure or custom fixed div */}
      <aside 
        className={`bg-dark text-white position-fixed h-100 start-0 top-0 pt-5 transition-all ${sidebarOpen ? 'translate-0' : 'translate-middle-x-negative'}`}
        style={{ 
          width: '260px', 
          zIndex: 1050, 
          transition: 'transform 0.3s ease',
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)', // Default hidden on mobile
          backgroundColor: 'var(--primary-color) !important'
        }}
      >
        {/* Only visible on mobile/small screens essentially, but implemented as always fixed div that toggles */}
         {/* WAIT: Original used offcanvas class. Let's make it a permanent sidebar on desktop and overlay on mobile. */}
      </aside>

      {/* Let's redo sidebar to be responsive: Persistent on Desktop, Drawer on Mobile */}
      <div 
        className={`d-flex flex-column flex-shrink-0 p-3 text-white fixed-top h-100 ${sidebarOpen ? 'd-flex' : 'd-none d-lg-flex'}`}
        style={{ 
          width: '260px', 
          zIndex: 1040, 
          backgroundColor: 'var(--primary-color)',
          top: 0,
          left: 0,
          paddingTop: '80px !important', // clear navbar
          transition: 'transform 0.3s ease-in-out',
        }}
      >
        <div className="d-flex align-items-center justify-content-between d-lg-none px-2 mb-4">
           <span className="h5 mb-0">Menu</span>
           <button type="button" className="btn-close btn-close-white" onClick={() => setSidebarOpen(false)}></button>
        </div>

        <ul className="nav nav-pills flex-column mb-auto mt-4 px-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li className="nav-item mb-1" key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link text-white d-flex align-items-center sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                  style={{ 
                    opacity: isActive ? 1 : 0.8,
                    fontWeight: isActive ? 600 : 400
                  }}
                >
                  <i className={`${item.icon} me-3`}></i>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        
        <div className="mt-auto p-3 text-center opacity-50 small">
          <p className="mb-0">&copy; 2024 VistaJuris</p>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <main 
        className="bg-light"
        style={{ 
          marginTop: '70px', 
          marginLeft: '0',
          transition: 'margin-left 0.3s ease',
          paddingLeft: '0',
          minHeight: 'calc(100vh - 70px)'
        }}
      >
         {/* On desktop, push content to right */}
         <div className="d-none d-lg-block" style={{ width: '260px', float: 'left', height: '1px' }}></div>
         
         <div className="p-4" style={{ width: '100%', overflowX: 'hidden' }}>
            {children}
         </div>
      </main>
    </>
  );
};

export default Layout;