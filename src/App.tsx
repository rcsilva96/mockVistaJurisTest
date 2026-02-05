import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/home/Home';
import Layout from './components/layout/layout';
import Providers from './contexts/Providers'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import CriarCliente from './components/criar-cliente/CriarCliente';
import ListarCliente from './components/listar-cliente/ListarCliente';
import CriarAdvogado from './components/criar-advogado/CriarAdvogado';
import ListarAdvogado from './components/listar-advogado/ListarAdvogado';
import CriarProcesso from './components/criar-processo/CriarProcesso';
import ListarProcesso from './components/listar-processo/ListarProcesso';
import CriarCompromisso from './components/criar-compromisso/CriarCompromisso';
import ListarCompromisso from './components/listar-compromisso/ListarCompromisso';
import NotFound from './components/not-found/NotFound';

function App() {
  return (
    <Providers>
      <Router>
        <div className="container py-4">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listar-cliente" element={<ListarCliente />} />
            <Route path="/criar-cliente" element={<CriarCliente />} />
            <Route path="/listar-advogado" element={<ListarAdvogado />} />
            <Route path="/criar-advogado" element={<CriarAdvogado />} />
            <Route path="/listar-processo" element={<ListarProcesso />} />
            <Route path="/criar-processo" element={<CriarProcesso />} />
            <Route path="/listar-compromisso" element={<ListarCompromisso />} />
            <Route path="/criar-compromisso" element={<CriarCompromisso />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
        </div>
      </Router>
    </Providers>
  );
}

export default App;