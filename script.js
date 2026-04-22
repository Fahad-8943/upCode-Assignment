function createProductCard(p) {
    return `<div class="col-3 mb-4">
                    <div class="card mb-4 h-100 d-flex flex-column" 
                    style="background: linear-gradient(to bottom, #1a1f5c, #0a0f3c); 
                    color: #f8f9fa; 
                    border: none; 
                    border-radius: 15px; 
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);">

                        <img src="${p.image}" class="card-img-top" alt="${p.title}" style="height: 200px; object-fit: contain; padding: 10px;">
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title">${p.title}</h5>
                                <p class="card-text">₹${p.price}</p>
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
        productContainer = createProductCard(p);
        productListContainer += productContainer;
    }
    document.getElementById('productContainer').innerHTML = productListContainer;


}
fetchProducts();