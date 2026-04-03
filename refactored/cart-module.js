/**
 * Shopping Cart using Module Pattern
 * Encapsulates state and exposes only public API
 */
const ShoppingCart = (function() {
  // 🔒 PRIVATE STATE (not accessible from outside)
  let cart = [];
  
  // 🔒 PRIVATE HELPER (internal use only)
  function calculateItemTotal(quantity, price) {
    return quantity * price;
  }
  
  // 🔓 PUBLIC API
  return {
    addItem(name, quantity, price) {
      if (quantity <= 0 || price < 0) {
        throw new Error('Invalid quantity or price');
      }
      
      const existing = cart.find(item => item.name === name);
      
      if (existing) {
        existing.quantity += quantity;
        existing.total = calculateItemTotal(existing.quantity, existing.price);
      } else {
        cart.push({
          name,
          quantity,
          price,
          total: calculateItemTotal(quantity, price)
        });
      }
      return { success: true, message: `Added ${quantity}x ${name}` };
    },
    
    viewCart() {
      if (cart.length === 0) {
        return { items: [], total: 0, display: '🛒 Cart is empty' };
      }
      
      const items = cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.total
      }));
      
      const grandTotal = cart.reduce((sum, item) => sum + item.total, 0);
      
      return {
        items,
        total: grandTotal,
        display: items.map(i => 
          `${i.name} (x${i.quantity}) - ${i.total.toFixed(2)} TND`
        ).join('\n') + `\nTotal: ${grandTotal.toFixed(2)} TND`
      };
    },
    
    removeItem(name) {
      const index = cart.findIndex(item => item.name === name);
      
      if (index !== -1) {
        const removed = cart.splice(index, 1)[0];
        return { success: true, removed: removed.name };
      }
      return { success: false, error: `Item "${name}" not found` };
    },
    
    clearCart() {
      cart = [];
      return { success: true, message: 'Cart cleared' };
    },
    
    // Utility: get item count (for testing)
    getItemCount() {
      return cart.length;
    }
  };
})();

// Export for Node.js
if (typeof module !== 'undefined') {
  module.exports = ShoppingCart;
}