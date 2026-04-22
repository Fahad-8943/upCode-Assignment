function createProductCard(p) {
    return `<div class="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div class="card h-100 d-flex flex-column product-card">
                    <img src="${p.image}" class="card-img-top product-img" alt="${p.title}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-truncate" title="${p.title}">${p.title}</h5>
                        <p class="card-text price-tag">₹${p.price}</p>
                        <a href="#" class="btn btn-primary mt-auto">Buy Now</a>
                    </div>
                </div>
            </div>`;
}

async function fetchProducts() {
    // Implementation for fetching products
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json();
    let productListContainer = '';

    for (let p of products) {
        productListContainer += createProductCard(p);
    }
    document.getElementById('productContainer').innerHTML = productListContainer;
}

fetchProducts();