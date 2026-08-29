/* =====================================
   GET CART FROM BROWSER STORAGE
===================================== */

// Agar cart pehle se saved hai to usay load karo
// Agar saved nahi hai to empty array banao

let cart = JSON.parse(localStorage.getItem("cart")) || [];


/* =====================================
   ADD PRODUCT TO CART
===================================== */

function addToCart(productName, price) {

    // Product ka object create kar rahe hain

    let product = {

        name: productName,

        price: price

    };


    // Product ko cart array mein add karo

    cart.push(product);


    // Cart ko browser mein save karo

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    // Cart counter update karo

    updateCartCount();


    // User ko message show karo

    alert(productName + " added to cart!");

}


/* =====================================
   UPDATE CART COUNTER
===================================== */

function updateCartCount() {

    // Page par cart-count element find karo

    let count =
        document.getElementById("cart-count");


    // Agar element page par exist karta hai

    if (count) {

        // Cart ki total items show karo

        count.innerText = cart.length;

    }

}


/* =====================================
   DISPLAY CART PRODUCTS
===================================== */

function displayCart() {

    // Cart container find karo

    let cartItems =
        document.getElementById("cart-items");


    // Agar cart page nahi hai to function stop

    if (!cartItems) {

        return;

    }


    // Agar cart empty hai

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<h3>Your cart is empty 🛒</h3>";

        document.getElementById("cart-total")
            .innerText = "0";

        return;

    }


    // Starting HTML

    cartItems.innerHTML = "";


    // Total price

    let total = 0;


    // Har product ke liye loop

    cart.forEach(function (product, index) {


        // Total mein price add karo

        total = total + product.price;


        // Cart item create karo

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>${product.name}</h3>

                    <p>
                        Rs. ${product.price}
                    </p>

                </div>


                <button
                    class="btn remove-btn"
                    onclick="removeFromCart(${index})">

                    Remove

                </button>

            </div>

        `;

    });


    // Total price show karo

    document.getElementById("cart-total")
        .innerText = total;

}


/* =====================================
   REMOVE PRODUCT
===================================== */

function removeFromCart(index) {

    // Given index wala product delete karo

    cart.splice(index, 1);


    // Updated cart save karo

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    // Cart dobara display karo

    displayCart();


    // Counter update karo

    updateCartCount();

}


/* =====================================
   CLEAR CART
===================================== */

function clearCart() {

    // Cart ko empty karo

    cart = [];


    // Browser storage se bhi remove karo

    localStorage.removeItem("cart");


    // Cart display update karo

    displayCart();


    // Counter update karo

    updateCartCount();

}


/* =====================================
   CHECKOUT
===================================== */

function checkout() {

    // Agar cart empty hai

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    // Simple checkout message

    alert(
        "Thank you for your order! " +
        "Checkout system can be connected with a payment gateway."
    );

}


/* =====================================
   CONTACT FORM
===================================== */

function sendMessage(event) {

    // Form ko refresh hone se roko

    event.preventDefault();


    // Success message

    alert(
        "Thank you! Your message has been sent."
    );

}


/* =====================================
   RUN FUNCTIONS WHEN PAGE LOADS
===================================== */

updateCartCount();

displayCart();