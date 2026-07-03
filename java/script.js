let cart = [];
let total = 0;

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    displayCart();
}

function displayCart() {

    const cartList = document.getElementById("cartList");
    const totalElement = document.getElementById("total");

    cartList.innerHTML = "";

    total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - $${item.price.toFixed(2)}
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartList.appendChild(li);

    });

    totalElement.innerHTML = total.toFixed(2);
}

function removeItem(index){

    cart.splice(index,1);

    displayCart();

}

function clearCart(){

    cart=[];

    displayCart();

}

function searchProducts(){

    let input=document.getElementById("search").value.toLowerCase();

    let cards=document.querySelectorAll(".card");

    cards.forEach(card=>{

        let name=card.querySelector("h3").innerText.toLowerCase();

        if(name.includes(input)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }

    });

}

window.onload=function(){

    displayCart();

}