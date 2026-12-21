const wigProducts = products.filter(product => product.type === "wig")
const productGrid = document.getElementById("productGrid");

wigProducts.forEach(product => {
    productGrid.innerHTML += `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₦${product.price.toLocaleString()}</p>
                <button type="button" class="add-to-cart">Add to Cart</button>
            </div>
        </div>
    `
})