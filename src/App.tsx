import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/home/Home';
import ListarCliente from './components/listar-cliente/ListarCliente';
import CriarCliente from './components/criar-cliente/CriarCliente';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="sidebar">
          <h2>Menu</h2>
          <Link to="/">Home</Link>
          <Link to="/listar-cliente">Listar Clientes</Link>
          <Link to="/criar-cliente">Criar Cliente</Link>
        </div>

        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listar-cliente" element={<ListarCliente />} />
            <Route path="/criar-cliente" element={<CriarCliente />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
