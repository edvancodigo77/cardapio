import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { useCart } from '../contexts/CartContext';

const WhatsAppButton = () => {
  const phoneNumber = '5561998765421'; // Substitua pelo número real
  const { items, total, itemCount } = useCart();
  
  const generateOrderMessage = () => {
    if (items.length === 0) {
      return 'Olá, gostaria de fazer um pedido!';
    }

    let message = '🍽️ *Meu Pedido - Pastel da Hora*\n\n';
    
    items.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Quantidade: ${item.quantity}\n`;
      message += `   Preço unitário: R$ ${item.price.toFixed(2)}\n`;
      message += `   Subtotal: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    
    message += `📊 *Resumo do Pedido:*\n`;
    message += `Total de itens: ${itemCount}\n`;
    message += `💰 *Valor Total: R$ ${total.toFixed(2)}*\n\n`;
    message += `Gostaria de confirmar este pedido. Obrigado!`;
    
    return message;
  };
  
  const handleWhatsAppClick = () => {
    const message = generateOrderMessage();
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="whatsapp-button"
      size="lg"
    >
      💬 {items.length > 0 ? `Enviar Pedido (${itemCount})` : 'WhatsApp'}
    </Button>
  );
};

export default WhatsAppButton;

