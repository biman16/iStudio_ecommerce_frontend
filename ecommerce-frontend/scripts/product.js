document.addEventListener('DOMContentLoaded', function () {
    const productInfoContainer = document.getElementById('product-info');
    const cartCount = document.getElementById('cart-count');

    // Function to get product ID from URL
    function getProductIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    }

    // Function to fetch and display product details
    async function fetchProductDetails() {
        const productId = getProductIdFromUrl();
        if (!productId) {
            productInfoContainer.innerHTML = '<div class="error">Product ID not found.</div>';
            return;
        }

        productInfoContainer.innerHTML = '<div class="loading">Loading product details...</div>';

        try {
            const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const product = await response.json();
            displayProductDetails(product);
        } catch (error) {
            console.error('Error fetching product details:', error);
            productInfoContainer.innerHTML = '<div class="error">Failed to load product details. Please try again later.</div>';
        }
    }

    // Function to display product details
    function displayProductDetails(product) {
        productInfoContainer.innerHTML = `
            <div class="product-header">
                <h1 class="product-title">${product.title}</h1>
            </div>
            <div class="product-main-content">
                <div class="product-image-gallery">
                    <img src="${product.image}" alt="${product.title}" class="main-product-image">
                    <!-- Additional smaller images could go here -->
                </div>
                <div class="product-info">
                    <p class="product-price">$${product.price}</p>
                    <p class="product-category">Category: ${product.category}</p>
                    <div class="product-rating">
                        Rating: ${product.rating.rate} (${product.rating.count} reviews)
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-actions">
                        <button class="add-to-cart-button" data-product-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;

        const addToCartButton = productInfoContainer.querySelector('.add-to-cart-button');
        addToCartButton.addEventListener('click', function() {
            addToCart(product);
        });
    }

    // Function to add a product to the cart
    function addToCart(product) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingProductIndex = cart.findIndex(item => item.id === product.id);

        if (existingProductIndex > -1) {
            cart[existingProductIndex].quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.title} added to cart!`);
    }

    // Function to update cart count in the navbar
    function updateCartCount() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = count;
    }

    // Initial calls
    fetchProductDetails();
    updateCartCount();
});