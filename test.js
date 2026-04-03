console.log('=== 🧪 TESTING PROCEDURAL VERSION ===\n');
const proc = require('./procedural/cart.js');

proc.addItem("Apple", 2, 1.5);
proc.addItem("Orange", 3, 2.0);
proc.viewCart();
proc.removeItem("Apple");
proc.viewCart();
proc.clearCart();
proc.viewCart();

console.log('\n=== 🧪 TESTING REFACTORED (MODULE) VERSION ===\n');
const Cart = require('./refactored/cart-module.js');

console.log(Cart.addItem("Apple", 2, 1.5));
console.log(Cart.addItem("Orange", 3, 2.0));
console.log(Cart.viewCart().display);
console.log(Cart.removeItem("Apple"));
console.log(Cart.viewCart().display);
console.log(Cart.clearCart());
console.log(Cart.viewCart().display);

// Demonstrate encapsulation
console.log('\n🔒 Encapsulation test:');
console.log('Can we access private cart?', typeof Cart.cart); // undefined ✓