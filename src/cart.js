let label = document.getElementById("label");
let shoppingCart = document.getElementById("shopping-cart");

let basket =JSON.parse(localStorage.getItem("data")) || []; // the first part of the code retrieves the basket from local storage, if it exists, or initializes it as an empty array if it doesn't.

// function to show total items in the cart
let totalItemsInCart = () => {
    let cartIcon = document.getElementById("cartAmount");
    cartIcon.innerHTML = basket.map((x) => x.item).reduce((x,y) => x + y, 0);
    
}
// Initial call to update the cart count. it helps to keep track of our sum even if you refresh the page
totalItemsInCart();


// function to create the cartItems
let createCartItems = () => {
    if (basket.length !== 0) {
       return shoppingCart.innerHTML = basket.map((x) => {
       let {id, item} = x;
       let search = shopItemsData.find((y) => y.id === id) || [];
       let {img, name, price} = search;
        return `
        <div class="cart-item">
            <img width="100" src="${img}" alt="">
            <div class="details">

                <div class="title-price-x">
               <h4 class="title-price">
               <p>${name}</p>
               <p class="cart-item-price">$ ${price}</p>
               </h4>
               <i onclick="removeItem(${id})" class="bi bi-x-lg"></i>
                </div>

                <div class="buttons">
                         <i onclick="decrementQuantity(${id})" class="bi bi-dash-lg"></i>
                         <div id=${id} class="quantity"> ${item}</div>
                        <i onclick="incrementQuantity(${id})" class="bi bi-plus-lg"></i>
                </div>    
               <h3> $ ${price * item} </h3>
            </div>
        </div>
        `;
    }).join("");
    }else{
        shoppingCart.innerHTML = ``;
        label.innerHTML = `
        <h2> Cart is Empty </h2>  
        <a href="index.html">
        <button class="HomeBtn">Back To Home</button>
        </a>
        `;
    }

};
createCartItems();


let incrementQuantity = (id) => {
    let selectedItem = id;
    let search =basket.find((x)=> x.id === selectedItem.id);
    
    if(search === undefined){
    basket.push({
        id: selectedItem.id,
        item: 1,
    });
    }
    else{
        search.item += 1;
    }
    createCartItems();
    updateCartCount(selectedItem.id);
    localStorage.setItem("data", JSON.stringify(basket));// this  saves the basket to local storage
};

// third function to decrement the number of items
let decrementQuantity = (id) => {
    let selectedItem = id;
    let search =basket.find((x)=> x.id === selectedItem.id);
    
    if (search === undefined) return; // If the item is not found in the basket, do nothing.
    else if(search.item === 0) return;
    else{
        search.item -= 1;
    }

    
    updateCartCount(selectedItem.id); // Update the cart count after decrementing the item count.
    basket = basket.filter((x) => x.item !== 0); // If the item count reaches zero, remove it from the basket.
    createCartItems();
   localStorage.setItem("data", JSON.stringify(basket)); // This saves the updated basket to local storage
};

// to update the cart count
let updateCartCount = (id) => {
    let search = basket.find((x) => x.id === id);
    console.log(search.item);
    document.getElementById(id).innerHTML = search.item;
    totalItemsInCart();
    totalAmount(); // Call the function to update the total amount after updating the cart count in the cart page.
};

// remove function to delete the item by pressing X icon
let removeItem = (id) => {
    let selectedItem = id;
    basket = basket.filter((x) => x.id !== selectedItem.id); 
    createCartItems(); // Call the function to update the cart items after removal
    totalAmount(); // Call the function to update the total amount after removing an item
    totalItemsInCart();
    localStorage.setItem("data", JSON.stringify(basket)); // This saves the updated basket to local storage
};


// function to for clearing cart on the cart page
let clearCart = () => {
    basket = []; // Clear the basket array
    createCartItems(); // Update the cart items display
    totalItemsInCart(); // Update the total items count display
    // totalAmount(); // Update the total amount display
    localStorage.setItem("data", JSON.stringify(basket)); // Save the cleared basket to local storage
}

// function to show total amount in the cart page
let totalAmount =() =>{
   if (basket.length !== 0){
let amount = basket.map((x) => {
    let {id, item} = x;
    let search = shopItemsData.find((y) => y.id === id) || [];
    return search.price * item;
}).reduce((x, y) => x + y, 0);
label.innerHTML = `
<h2>Total Amount: $ ${amount}</h2>
<button class="checkOutBtn">Check Out</button>
<button onclick="clearCart()" class="removeAllBtn">Clear Cart</button>

`;
   } else {
       return;
   }
};
totalAmount();