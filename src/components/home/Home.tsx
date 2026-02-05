import React from 'react';
import LogoVistaJuris from '../../assets/img/logo/vistaJuris.png';
import './Home.css'; // Importa o CSS que vamos criar

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Bem-vindo ao vistaJuris</h1>
        <img src={LogoVistaJuris} alt="Logo VistaJuris" className="logo" width={550} />
        <p>Aqui futuramente existirá um dashboard, que exibirá a quantidade de clientes cadastrados, advogados e processos.</p>
        <p>Existirá também uma agenda, onde serão exibidos os compromissos agendados.</p>
        <p>Haverá também um campo para anotações rápidas, tenha cuidado, pois essas não serão salvas. É um rascunho</p>
      </div>
    </div>
  );
};

export default Home;
