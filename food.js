// Food Items
const foods = [
    {name: "Noodles", price: 80},
    {name: "Chicken Biryani", price: 150},
    {name: "Masala Dosa", price: 60},
    {name: "Sandwich", price: 50},
    {name: "burger", price: 40}
];

let cart = [];

// Add Food to Cart
function addToCart(index) {
    let item = cart.find(food => food.name === foods[index].name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...foods[index],
            quantity: 1
        });
    }

    displayCart();
}

// Display Cart
function displayCart() {
    let result = "";

    cart.forEach((item, index) => {
        result += `
            <p>${item.name} - ₹${item.price}
            | Quantity: ${item.quantity}</p>

            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
            <hr>
        `;
    });

    document.getElementById("cart").innerHTML = result;

    calculateBill();
}

// Change Quantity
function changeQuantity(index, value) {
    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Calculate Subtotal
function calculateSubtotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    return total;
}

// Calculate GST
const calculateGST = function(total) {
    return total * 0.05;
};

// Calculate Discount
const calculateDiscount = total => total * 0.10;

// Calculate Final Bill
function calculateBill() {
    let subtotal = calculateSubtotal();
    let gst = calculateGST(subtotal);
    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;

    document.getElementById("bill").innerHTML = `
        <p>Subtotal: ₹${subtotal.toFixed(2)}</p>
        <p>GST (5%): ₹${gst.toFixed(2)}</p>
        <p>Discount (10%): ₹${discount.toFixed(2)}</p>
        <h3>Final Total: ₹${finalTotal.toFixed(2)}</h3>
    `;
}

// Place Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let confirmOrder = confirm("Do you want to place your order?");

    if (confirmOrder) {
        let name = prompt("Enter your name:");

        if (name !== null && name.trim() !== "") {
            alert("Thank you " + name +
                  "! Your order placed successfully.");

            cart = [];
            displayCart();
        }
    }
}
var app = document.getElementById("typing");

var typewriter = new Typewriter(app, {
    loop: true,
    delay: 50
});

typewriter
    .typeString("Welcome to Campus Canteen!")
    .pauseFor(1000)
    .deleteAll()
    .typeString("Order Your Delicious Food!")
    .pauseFor(1000)
    .deleteAll()
    .typeString("Fresh Food,Enjoy your Food!")
    .pauseFor(1000)
    .deleteAll()
    .start();
var appp = document.getElementById("camp");

var typewriter = new Typewriter(appp, {
    loop: true,
    delay: 50
});
typewriter
    .typeString("Campus Canteen - Food Menu!")
    .pauseFor(1000)
    .deleteAll()
    .start();
//particles.js
particlesJS("particles-js", {

    particles: {

        number: {
            value: 50
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.1
        },

        size: {
            value: 50
        },

        line_linked: {
            enable: false,
            distance: 150,
            color: "rgb(255, 255, 255)",
            opacity: 0.9,
            width: 1
        },

        move: {
            enable: true,
            speed: 10
        }
    },

    interactivity: {

        events: {
            onhover: {
                enable: true,
                mode: "repulse"
            },

            onclick: {
                enable: true,
                mode: "push"
            }
        }

    }

});
//gsap
document.querySelectorAll(".food-card").forEach(function(card) {

    let image = card.querySelector("img");

    card.addEventListener("mouseenter", function() {

        gsap.to(image, {
            y: -60,
            scale: 1.15,
            rotation: 5,
            duration: 0.5,
            ease: "back.out(2)"
        });

    });

    card.addEventListener("mouseleave", function() {

        gsap.to(image, {
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "elastic.out(1,0.3)"
        });

    });

});
window.addEventListener("load",function(){
AOS.init({
    duration:1000,
    delay:200,
    once:true,
    offset:100
});
AOS.refresh();
});
