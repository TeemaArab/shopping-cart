let shop = document.getElementById("shop");


let basket =JSON.parse(localStorage.getItem("data")) || []; // the first part of the code retrieves the basket from local storage, if it exists, or initializes it as an empty array if it doesn't.

let createShop = () =>{
    return (shop.innerHTML= shopItemsData.map((x)=>{
        let {id, name, price, img, description} = x; // Destructuring the object to extract properties

        let search = basket.find((x) => x.id === id) || []; // This line checks if the item is already in the basket. If it is, it retrieves the item; otherwise, it initializes an empty array.
        return `
        <div id=product-id-${id} class="item">
            <img  width="220" src="${img}" alt="">
            <div class="details">
                <h3>${name}</h3>
                <p>${description}</p>
                <div class="price-quantity">
                     <h2>$ ${price}</h2>
                     <div class="buttons">
                         <i onclick="decrementQuantity(${id})" class="bi bi-dash-lg"></i>
                         <div id=${id} class="quantity">
                         ${search.item === undefined ? 0 : search.item}
                         </div>
                        <i onclick="incrementQuantity(${id})" class="bi bi-plus-lg"></i>
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join(""));

}
createShop();

//Second function to increment the number of items
// This function will be called when the plus icon is clicked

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
    localStorage.setItem("data", JSON.stringify(basket));// this  saves the basket to local storage
    updateCartCount(selectedItem.id);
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
   localStorage.setItem("data", JSON.stringify(basket)); // This saves the updated basket to local storage
};

// to update the cart count
let updateCartCount = (id) => {
    let search = basket.find((x) => x.id === id);
    console.log(search.item);
    document.getElementById(id).innerHTML = search.item;
    totalItemsInCart();
};

// function to show total items in the cart
let totalItemsInCart = () => {
    let cartIcon = document.getElementById("cartAmount");
    cartIcon.innerHTML = basket.map((x) => x.item).reduce((x,y) => x + y, 0);
    
}
// Initial call to update the cart count. it helps to keep track of our sum even if you refresh the page
totalItemsInCart();
