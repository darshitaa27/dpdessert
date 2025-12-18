document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const products = document.querySelectorAll('.product-card');
    products.forEach((product, index) => {
        product.style.opacity = "0";
        product.style.transform = "translateY(30px)";
        product.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(product);
    });

    // --- CART FUNCTIONALITY ---
    const cartBtn = document.getElementById('cart-btn');
    const badge = document.querySelector('.bad');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const closeCartBtn = document.querySelector('.close-cart');
    const overlay = document.querySelector('.overlay');
    const cartItemsContainer = document.querySelector('.cart-items');
    const totalPriceEl = document.querySelector('.total-price');
    const orderBtns = document.querySelectorAll('.order-btn');

    let cart = [];

    // Open Cart
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });

    // Close Cart
    closeCartBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    function openCart() {
        cartSidebar.classList.add('open');
        overlay.classList.add('active');
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('active');
    }

    // Add to Cart Logic
    orderBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const name = card.getAttribute('data-name');
            const price = parseFloat(card.getAttribute('data-price'));

            addToCart(name, price);

            // Button Feedback
            const originalText = e.target.textContent;
            e.target.textContent = "ADDED";
            e.target.style.background = "#fff";
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.background = "#dac08e";
            }, 1000);
        });
    });

    function addToCart(name, price) {
        cart.push({ name, price });
        updateCartUI();
        openCart(); // Auto open cart to show user
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartUI();
    }

    function updateCartUI() {
        // Update Badge
        badge.textContent = cart.length;

        // Update Total
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        totalPriceEl.textContent = '$' + total.toFixed(2);

        // Render Items
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
            return;
        }

        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
                <button class="remove-item" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        // Add Listeners to Remove Buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.closest('button').dataset.index);
                removeFromCart(index);
            });
        });
    }


    // --- MOBILE MENU FUNCTIONALITY ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    mobileToggle.addEventListener('click', () => {
        const isFlex = navLinks.style.display === 'flex';

        if (!isFlex) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(18,18,18,0.98)';
            navLinks.style.padding = '2rem';
            navLinks.style.backdropFilter = 'blur(10px)';
            navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        } else {
            navLinks.style.display = 'none';
        }
    });

    // Reset Nav on Resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.padding = '0';
            navLinks.style.border = 'none';
        } else {
            navLinks.style.display = 'none'; // Default hidden on mobile
        }
    });
});
