import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  const handleAddToCart = () => {
    addItem(product);
  };

  const handleIncreaseQuantity = () => {
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1);
    } else {
      updateQuantity(product.id, 0); // Remove o item
    }
  };

  return (
    <div className="product-card">
      <img 
        src={`/images/${product.image}`} 
        alt={product.name}
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-price">R$ {product.price.toFixed(2)}</p>
        
        <div className="product-actions">
          {quantity === 0 ? (
            <Button 
              onClick={handleAddToCart}
              className="add-to-cart-button"
              size="sm"
            >
              Adicionar ao Carrinho
            </Button>
          ) : (
            <div className="quantity-controls">
              <Button 
                onClick={handleDecreaseQuantity}
                variant="outline"
                size="sm"
                className="quantity-button"
              >
                -
              </Button>
              <span className="quantity-display">{quantity}</span>
              <Button 
                onClick={handleIncreaseQuantity}
                variant="outline"
                size="sm"
                className="quantity-button"
              >
                +
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

