import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/home/Home';
import ListarCliente from './components/listar-cliente/ListarCliente';
import CriarCliente from './components/criar-cliente/CriarCliente';
import Layout from './components/layout/layout';
import { ClienteProvider } from './contexts/ClienteContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <ClienteProvider>
      <Router>
        <div className="container py-4">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listar-cliente" element={<ListarCliente />} />
            <Route path="/criar-cliente" element={<CriarCliente />} />
          </Routes>
        </Layout>
        </div>
      </Router>
    </ClienteProvider>
  );
}

export default App;