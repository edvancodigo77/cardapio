import React from 'react';
import { Button } from '@/components/ui/button.jsx';

function HomeScreen({ onNavigateToMenu }) {
  return (
    <div className="home-screen">
      <div className="home-content">
        <img
          src="/logo.png"
          alt="Logo da Pastelaria"
          className="logo"
        />
        <h1 className="establishment-name">PASTEL DA HORA</h1>
        <p className="subtitle">Os melhores pastéis da cidade!</p>
        <Button 
          onClick={onNavigateToMenu}
          className="menu-button"
          size="lg"
        >
          Ver Cardápio
        </Button>
      </div>
    </div>
  );
}

export default HomeScreen;

