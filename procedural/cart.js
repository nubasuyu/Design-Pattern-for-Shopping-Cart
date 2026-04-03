// 🌍 GLOBAL STATE (procedural style)
let cart = [];

/**
 * Add an item to the cart
 * @param {string} name - Item name
 * @param {number} quantity - Quantity
 * @param {number} price - Price per unit (TND)
 */
function addItem(name, quantity, price) {
  const existing = cart.find(item => item.name === name);
  
  if (existing) {
    existing.quantity += quantity;
    existing.total = existing.quantity * existing.price;
  } else {
    cart.push({
      name,
      quantity,
      price,
      total: quantity * price
    });
  }
  console.log(`✓ Added ${quantity}x ${name}`);
}

/**
 * View all items and total price
 */
function viewCart() {
  if (cart.length === 0) {
    console.log('🛒 Cart is empty');
    return;
  }
  
  let output = '';
  let grandTotal = 0;
  
  for (const item of cart) {
    output += `${item.name} (x${item.quantity}) - ${item.total.toFixed(2)} TND\n`;
    grandTotal += item.total;
  }
  
  output += `Total: ${grandTotal.toFixed(2)} TND`;
  console.log(output);
  return grandTotal;
}

/**
 * Remove an item by name
 * @param {string} name - Item name to remove
 */
function removeItem(name) {
  const index = cart.findIndex(item => item.name === name);
  
  if (index !== -1) {
    const removed = cart.splice(index, 1)[0];
    console.log(`✗ Removed ${removed.name}`);
    return true;
  }
  console.log(`⚠ Item "${name}" not found`);
  return false;
}

/**
 * Clear all items from cart
 */
function clearCart() {
  cart = [];
  console.log('🗑️ Cart cleared');
}

// Export for testing (Node.js)
if (typeof module !== 'undefined') {
  module.exports = { addItem, viewCart, removeItem, clearCart, cart };
}