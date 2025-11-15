let container = document.querySelector(".container");

async function localproduct() {
    let x=await fetch("https://dummyjson.com/products");
    let data=await x.json();
    renderProducts(data.products);
}
function getStars(rating) {
    let starsHTML="";
    let rounded=Math.ceil(rating);
    for(let i=1;i<=5;i++){
        starsHTML+=`<span class="fa fa-star ${i<=rounded ?"checked":""}"></span>`
    }

    return starsHTML;
}
function renderProducts(products) {
    container.innerHTML="";
    products.forEach((user) => {
        let product=document.createElement("div");
        product.classList.add("card");

        product.innerHTML= `
        <div class="image">
        <img src="${user.images[0]}" alt="${user.title}">
        <span class="discount-badge">-${user.discountPercentage}%</span>
        </div>
        <h3>${user.title}</h3>
        <p class="description"><b>Description:</b> ${user.description}</p>
        <p class="price"><b>Price:</b> $${user.price}</p>
       <p><b>Rating:</b> <span class="rating">${getStars(user.rating)}</span></p>
        <p><b>Available:</b> ${user.stock}</p>
         <div class="btn-container">
        <button class="btn">Add To Cart</button>
      </div>
        `;
        container.appendChild(product);
        
    });
    
}

localproduct();