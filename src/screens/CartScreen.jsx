import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useCart } from '../contexts/CartContext';

const CartScreen = ({ onNavigateToMenu, onNavigateToHome }) => {
  const { items, total, itemCount, updateQuantity, removeItem, clearCart } = useCart();

  const handleIncreaseQuantity = (productId, currentQuantity) => {
    updateQuantity(productId, currentQuantity + 1);
  };

  const handleDecreaseQuantity = (productId, currentQuantity) => {
    if (currentQuantity > 1) {
      updateQuantity(productId, currentQuantity - 1);
    } else {
      removeItem(productId);
    }
  };

  const handleRemoveItem = (productId) => {
    removeItem(productId);
  };

  const handleClearCart = () => {
    if (window.confirm('Tem certeza que deseja limpar o carrinho?')) {
      clearCart();
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-screen">
        <div className="cart-header">
          <Button 
            onClick={onNavigateToMenu}
            variant="outline"
            className="back-button"
          >
            ← Voltar ao Cardápio
          </Button>
          <h1>Carrinho</h1>
        </div>
        
        <div className="empty-cart">
          <div className="empty-cart-content">
            <h2>Seu carrinho está vazio</h2>
            <p>Adicione alguns produtos deliciosos!</p>
            <Button 
              onClick={onNavigateToMenu}
              className="continue-shopping-button"
            >
              Continuar Comprando
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-screen">
      <div className="cart-header">
        <Button 
          onClick={onNavigateToMenu}
          variant="outline"
          className="back-button"
        >
          ← Voltar ao Cardápio
        </Button>
        <h1>Carrinho ({itemCount} {itemCount === 1 ? 'item' : 'itens'})</h1>
        <Button 
          onClick={handleClearCart}
          variant="outline"
          className="clear-cart-button"
        >
          Limpar Carrinho
        </Button>
      </div>

      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <img 
              src={`/images/${item.image}`} 
              alt={item.name}
              className="cart-item-image"
            />
            <div className="cart-item-info">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-price">R$ {item.price.toFixed(2)}</p>
              
              <div className="cart-item-controls">
                <div className="quantity-controls">
                  <Button 
                    onClick={() => handleDecreaseQuantity(item.id, item.quantity)}
                    variant="outline"
                    size="sm"
                    className="quantity-button"
                  >
                    -
                  </Button>
                  <span className="quantity-display">{item.quantity}</span>
                  <Button 
                    onClick={() => handleIncreaseQuantity(item.id, item.quantity)}
                    variant="outline"
                    size="sm"
                    className="quantity-button"
                  >
                    +
                  </Button>
                </div>
                
                <Button 
                  onClick={() => handleRemoveItem(item.id)}
                  variant="destructive"
                  size="sm"
                  className="remove-button"
                >
                  Remover
                </Button>
              </div>
              
              <div className="cart-item-total">
                Subtotal: R$ {(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <h2>Total: R$ {total.toFixed(2)}</h2>
        </div>
        
        <div className="cart-actions">
          <Button 
            onClick={onNavigateToMenu}
            variant="outline"
            className="continue-shopping-button"
          >
            Continuar Comprando
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CartScreen;

