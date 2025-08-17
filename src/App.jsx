import React, { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { CartProvider } from './contexts/CartContext';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import CartScreen from './screens/CartScreen';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const navigateToMenu = () => {
    setCurrentScreen('menu');
  };

  const navigateToHome = () => {
    setCurrentScreen('home');
  };

  const navigateToCart = () => {
    setCurrentScreen('cart');
  };

  return (
    <CartProvider>
      <div className="app">
        {currentScreen === 'home' && <HomeScreen onNavigateToMenu={navigateToMenu} />}
        {currentScreen === 'menu' && (
          <MenuScreen 
            onNavigateToHome={navigateToHome} 
            onNavigateToCart={navigateToCart}
          />
        )}
        {currentScreen === 'cart' && (
          <CartScreen 
            onNavigateToMenu={navigateToMenu}
            onNavigateToHome={navigateToHome}
          />
        )}
        <WhatsAppButton />
      </div>
    </CartProvider>
  );
}

export default App;

