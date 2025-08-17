import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.jsx';
import ProductCard from '../components/ProductCard';
import { useCart } from '../contexts/CartContext';
import productsData from '../data/products.json';

const MenuScreen = ({ onNavigateToHome, onNavigateToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { itemCount } = useCart();

  useEffect(() => {
    if (selectedCategory === 'Todos') {
      setFilteredProducts(productsData);
    } else {
      setFilteredProducts(productsData.filter(product => product.category === selectedCategory));
    }
  }, [selectedCategory]);

  const categories = ['Todos', ...new Set(productsData.map(product => product.category))];

  return (
    <div className="menu-screen">
      <div className="menu-header">
        <Button 
          onClick={onNavigateToHome}
          variant="outline"
          className="back-button"
        >
          ← Voltar
        </Button>
        <h1>Cardápio</h1>
        <Button 
          onClick={onNavigateToCart}
          className="cart-button"
          variant="outline"
        >
          🛒 Carrinho ({itemCount})
        </Button>
      </div>
      
      <div className="category-filter">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className="category-button"
          >
            {category}
          </Button>
        ))}
      </div>
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default MenuScreen;

