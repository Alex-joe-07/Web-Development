// object ko json me convert karta h 
const bike = { 
    model: "Classic 350", 
    cc: 349, 
    modified: true 
};

// console.log(JSON.stringify(bike))

// compare.js: A small cart array with two product objects. Write code to check if a given product is already in the cart — try object equality first (will fail), then fix it by comparing the unique IDs.

// // compare.js

// const cart = [
//   { id: 1', name: 'Mouse' },
//   { id: 2', name: 'Keyboard' }
// ];

// const product = { id: &#39;p1', name: 'Mouse' };

// // GALAT: object equality — alag memory, hamesha false
// console.log(cart.includes(product));            // false!
// console.log(cart[0] === product);               // false (dikhne mein same, jagah alag)

// // SAHI: unique id compare
// const found = cart.find(item => item.id === product.id);
// console.log(&#39;Cart mein hai?', Boolean(found));  // true

const cart = [
    {
        product_1 : "pant",
        product_2:"shirt"
    }
]
console.log(typeof cart[0].product_1);
cart[0].push({product_3:"tshirt"})
console.log(cart)

