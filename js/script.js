// console.log("Script loaded successfully!");

// let restaurantName = "BiteBox";
// alert(`Welcome to ${restaurantName}!`);

// let customerName = prompt(`Welcome to ${restaurantName}! Please enter your name:`);
// alert(`Hello, ${customerName}! Enjoy your shopping experience at ${restaurantName}.`);

// let exploreMenu = confirm("Would you like to explore our menu?");
// if (exploreMenu) {
//     alert("Great! Let's explore our menu.");
// }
// else{
//     alert("No worries! You can explore our menu anytime.");
// }

// let choice = prompt( "Choose a BiteBox category:\n" +
//     "1. Pizza\n" +
//     "2. Burgers\n" +
//     "3. Pasta\n" +
//     "4. Desserts"
// );

// switch(choice){
//     case "1":
//         alert("You selected Pizza");
//         break;
//     case "2":
//         alert("You selected Burger");
//         break;
//     case "3":
//         alert("You selected Pasta");
//         break;
//     case "4":
//         alert("You Selected Dessert");
//         break;
//     default:
//         alert("Invalid Choice");
// }

// for(let i = 1; i <= 3; i++){
//     let food = prompt(`Enter the name of food item ${i}:`);
//     let quantity = prompt(`Enter the quantity for ${food}:`);
//     console.log(`Food Item ${i}: ${food}, Quantity: ${quantity}`);
// }

function calculateItemTotal(price, quantity) {
  return price * quantity;
}

let cartRows = document.querySelectorAll("#shopping-cart tbody tr");

function calculateSubtotal() {
  let subtotal = 0;
  let cartRows = document.querySelectorAll("#shopping-cart tbody tr");

  cartRows.forEach(function (row) {
    let price = parseFloat(row.children[1].textContent.replace("₹", ""));

    let quantity = parseInt(
      row.querySelector(".quantity-box span").textContent,
    );
    let itemTotal = calculateItemTotal(price, quantity);
    subtotal += itemTotal;
  });
  return subtotal;
}

function calculateDeliveryCharges(subtotal) {
  if (subtotal === 0) {
    return 0;
  } else {
    return 40;
  }
}

function calculatePackagingCharge(subtotal) {
  if (subtotal === 0) {
    return 0;
  }

  return 20;
}

function calculateDiscount(subtotal) {
  if (subtotal > 500) {
    return subtotal * 0.1;
  }
  return 0;
}

function calculateTotal(subtotal, deliveryCharge, packagingCharge, discount) {
  return subtotal + deliveryCharge + packagingCharge - discount;
}

function updateOrderSummary() {
  let subtotalElement = document.getElementById("subtotal-amount");
  if (!subtotalElement) return;

  let subtotal = calculateSubtotal();
  let deliveryCharge = calculateDeliveryCharges(subtotal);
  let packagingCharge = calculatePackagingCharge(subtotal);
  let discount = calculateDiscount(subtotal);
  let total = calculateTotal(
    subtotal,
    deliveryCharge,
    packagingCharge,
    discount,
  );

  document.getElementById("subtotal-amount").textContent =
    "₹" + subtotal.toFixed(2);
  document.getElementById("delivery-amount").textContent =
    "₹" + deliveryCharge.toFixed(2);
  document.getElementById("packaging-amount").textContent =
    "₹" + packagingCharge.toFixed(2);
  document.getElementById("discount-amount").textContent =
    "-₹" + discount.toFixed(2);
  document.getElementById("total-amount").textContent = "₹" + total.toFixed(2);
}

updateOrderSummary();
