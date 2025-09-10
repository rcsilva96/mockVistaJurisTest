import React from 'react';
import LogoVistaJuris from '../../assets/img/logo/vistaJuris.png';

const Home: React.FC = () => {
  return (
    <div>
      <h1>Bem-vindo ao vistaJuris</h1>
      <img src={LogoVistaJuris} alt="Logo VistaJuris" className="logo" width={550} />
    </div>
  );
};

export default Home;
