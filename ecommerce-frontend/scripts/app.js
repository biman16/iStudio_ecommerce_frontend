document.addEventListener('DOMContentLoaded', function () {
    const searchIcon = document.getElementById('searchIcon');
    const searchBar = document.getElementById('searchBar');
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navigationMenu = document.getElementById('navigationMenu');

    searchIcon.addEventListener('click', function (event) {
        event.preventDefault();
        searchBar.classList.toggle('active');
    });

    hamburgerMenu.addEventListener('click', function () {
        navigationMenu.classList.toggle('active');
    });

    // Function to fetch products from an API
    async function fetchProducts() {
        const productGrid = document.querySelector('.product-grid');
        productGrid.innerHTML = '<div class="loading">Loading products...</div>'; // Show loading state

        try {
            const response = await fetch('https://fakestoreapi.com/products');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const products = await response.json();
            displayProducts(products);
        } catch (error) {
            console.error('Error fetching products:', error);
            productGrid.innerHTML = '<div class="error">Failed to load products. Please try again later.</div>';
        }
    }

    // Function to display products
    function displayProducts(products) {
        const productGrid = document.querySelector('.product-grid');
        productGrid.innerHTML = ''; // Clear loading message

        products.forEach(product => {
            const productCard = `
                <a href="product.html?id=${product.id}" class="product-card-link">
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.title}" loading="lazy">
                        <h3>${product.title}</h3>
                        <p class="price">$${product.price}</p>
                        <button>Add to Cart</button>
                    </div>
                </a>
            `;
            productGrid.innerHTML += productCard;
        });
    }

    // Initial call to fetch and display products when the page loads
    fetchProducts();
});