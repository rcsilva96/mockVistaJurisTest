import React from 'react';
import LogoVistaJuris from '../../assets/img/logo/vistaJuris.png';
import './Home.css'; // Importa o CSS que vamos criar

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Bem-vindo ao vistaJuris</h1>
        <img src={LogoVistaJuris} alt="Logo VistaJuris" className="logo" width={550} />
      </div>
    </div>
  );
};

export default Home;
