// ----------------------
// ====== Main UI Toggles ======
const searchForm = document.querySelector('.search-form');
const shoppingCart = document.querySelector('.shopping-cart');
const loginForm = document.querySelector('.login-form');
const navbar = document.querySelector('.navbar');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
};
document.querySelector('#cart-btn').onclick = () => {
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
};
document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
};
document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
};
window.onscroll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
};

// ----------------------
// ====== Register Popup ======
const registerPopup = document.getElementById('register-popup');
const openRegisterBtns = document.querySelectorAll('.open-register');
const closeRegister = document.getElementById('close-register');
const loginLink = document.getElementById('login-link');
const registerForm = document.getElementById('register-form');

openRegisterBtns.forEach(btn => btn.addEventListener('click', e => {
    e.preventDefault();
    registerPopup.style.display = 'flex';
    loginForm.classList.remove('active');
}));
closeRegister.addEventListener('click', () => registerPopup.style.display = 'none');
loginLink.addEventListener('click', e => {
    e.preventDefault();
    registerPopup.style.display = 'none';
    loginForm.classList.add('active');
});
registerPopup.addEventListener('click', e => {
    if (e.target === registerPopup) registerPopup.style.display = 'none';
});

// ----------------------
// ====== Registration ======
registerForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (password !== confirm) return alert('Passwords do not match!');

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.email === email)) return alert('User already registered!');

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful!');
    registerForm.reset();
    registerPopup.style.display = 'none';
});

// ----------------------
// ====== Login ======
const loginFormEl = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
let loggedUser = JSON.parse(localStorage.getItem('loggedUser')) || null;
let cart = loggedUser?.cart || [];

loginFormEl.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('loggedUser', JSON.stringify(user));
        cart = user.cart || [];
        updateCartDisplay();
        renderUserUI(user);
        updateCartVisibility();
        loginFormEl.classList.remove('active');
    } else {
        loginMessage.style.color = 'red';
        loginMessage.textContent = 'Invalid email or password!';
    }
});

// ----------------------
// ====== User UI & Profile ======
function renderUserUI(user) {
    const userInfo = document.getElementById('user-info');
    if (!user) {
        document.querySelector('#login-btn').style.display = '';
        userInfo.innerHTML = '';
        return;
    }

    document.querySelector('#login-btn').style.display = 'none';
    userInfo.innerHTML = `
        <div class="user-dropdown">
            <button id="user-btn">${user.name} <i class="fas fa-caret-down"></i></button>
            <div class="user-dropdown-content" id="user-dropdown-menu">
                <a href="#" id="cart-link">Cart</a>
                <a href="#" id="profile-link">Profile</a>
                <a href="#" id="logout-btn">Logout</a>
            </div>
        </div>
       <div class="profile-popup" id="profile-popup">

            <h3>Your Profile</h3>
            <p><strong>Name:</strong> <span id="profile-name">${user.name}</span></p>
            <p><strong>Gender:</strong> <span id="profile-gender">${user.gender || ''}</span></p>
            <p><strong>DOB:</strong> <span id="profile-dob">${user.dob || ''}</span></p>
            <p><strong>Email:</strong> <span id="profile-email">${user.email}</span></p>
            <p><strong>Address:</strong> <span id="profile-address">${user.address || ''}</span></p>
            <button id="edit-profile-btn">Edit</button>
        </div>
    `;

    const userBtn = document.getElementById('user-btn');
    const userMenu = document.getElementById('user-dropdown-menu');
    const cartLink = document.getElementById('cart-link');
    const profileLink = document.getElementById('profile-link');
    const logoutBtn = document.getElementById('logout-btn');
    const profilePopup = document.getElementById('profile-popup');

    userBtn.addEventListener('click', e => { e.stopPropagation(); userMenu.style.display = userMenu.style.display === 'block' ? 'none' : 'block'; });
    cartLink.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); shoppingCart.classList.toggle('active'); });
    profileLink.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); profilePopup.style.display = profilePopup.style.display === 'block' ? 'none' : 'block'; });
    logoutBtn.addEventListener('click', e => {
        e.preventDefault();
        localStorage.removeItem('loggedUser');
        cart = [];
        renderUserUI(null);
        updateCartDisplay();
        updateCartVisibility();
    });

    // Close dropdown and profile popup when clicking outside
window.addEventListener('click', (e) => {
    // Close dropdown if clicked outside
    if (!userMenu.contains(e.target) && !userBtn.contains(e.target)) {
        userMenu.style.display = 'none';
    }
    // Close profile popup if clicked outside
    if (!profilePopup.contains(e.target) && !profileLink.contains(e.target)) {
        profilePopup.style.display = 'none';
    }
});

// Prevent clicks inside profile popup from closing it
profilePopup.addEventListener('click', e => e.stopPropagation());


    document.getElementById('edit-profile-btn').addEventListener('click', e => {
        e.stopPropagation();
        profilePopup.innerHTML = `
            <h3>Edit Profile</h3>
            <p><strong>Name:</strong> <input type="text" id="edit-name" value="${user.name}"></p>
            <p><strong>Gender:</strong> 
                <select id="edit-gender">
                    <option value="">Select Gender</option>
                    <option value="Male" ${user.gender==='Male'?'selected':''}>Male</option>
                    <option value="Female" ${user.gender==='Female'?'selected':''}>Female</option>
                    <option value="Other" ${user.gender==='Other'?'selected':''}>Other</option>
                </select>
            </p>
            <p><strong>DOB:</strong> <input type="date" id="edit-dob" value="${user.dob || ''}"></p>
            <p><strong>Email:</strong> <input type="email" id="edit-email" value="${user.email}" disabled></p>
            <p><strong>Address:</strong> <input type="text" id="edit-address" value="${user.address || ''}"></p>
            <button id="save-profile-btn">Save</button>
            <button id="cancel-profile-btn">Cancel</button>
        `;

        document.getElementById('save-profile-btn').addEventListener('click', e => {
            user.name = document.getElementById('edit-name').value.trim();
            user.gender = document.getElementById('edit-gender').value;
            user.dob = document.getElementById('edit-dob').value;
            user.address = document.getElementById('edit-address').value.trim();

            localStorage.setItem('loggedUser', JSON.stringify(user));
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const idx = users.findIndex(u => u.email === user.email);
            if (idx !== -1) { users[idx] = user; localStorage.setItem('users', JSON.stringify(users)); }
            renderUserUI(user);
        });

        document.getElementById('cancel-profile-btn').addEventListener('click', e => renderUserUI(user));
    });
}

// ----------------------
// ====== Cart System ======
function saveCart() {
    if (!loggedUser) return;
    loggedUser.cart = cart;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const idx = users.findIndex(u => u.email === loggedUser.email);
    if (idx !== -1) { users[idx] = loggedUser; localStorage.setItem('users', JSON.stringify(users)); }
    localStorage.setItem('loggedUser', JSON.stringify(loggedUser));
}

function addToCart(name, price, image) {
    const existing = cart.find(i => i.name===name);
    if (existing) existing.quantity += 1;
    else cart.push({ name, price, image, quantity: 1 });
    saveCart(); updateCartDisplay();
}

function changeQuantity(idx, delta) {
    cart[idx].quantity += delta;
    if (cart[idx].quantity <= 0) cart.splice(idx,1);
    saveCart(); updateCartDisplay();
}

function removeFromCart(idx) { cart.splice(idx,1); saveCart(); updateCartDisplay(); }

function updateCartDisplay() {
    const container = document.querySelector(".shopping-cart");
    if (!container) return;
    container.innerHTML = "";
    if (cart.length===0) { container.innerHTML="<p>Your cart is empty.</p>"; return; }

    cart.forEach((item,i)=>{
        const box = document.createElement("div");
        box.classList.add("box");
        box.innerHTML=`
            <i class="fas fa-trash" onclick="removeFromCart(${i})"></i>
            <img src="${item.image}" alt="${item.name}">
            <div class="content">
                <h3>${item.name}</h3>
                <span class="price">$${item.price.toFixed(2)}/-</span>
                <div class="quantity-control">
                    <button class="qty-btn" onclick="changeQuantity(${i},-1)">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${i},1)">+</button>
                </div>
            </div>
        `;
        container.appendChild(box);
    });

    const total = cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
    const totalDiv = document.createElement("div");
    totalDiv.classList.add("total");
    totalDiv.textContent=`Total : $${total.toFixed(2)}/-`;
    container.appendChild(totalDiv);

    const checkoutBtn = document.createElement("a");
    checkoutBtn.classList.add("btn");
    checkoutBtn.textContent="Checkout";
    checkoutBtn.href="#";
    container.appendChild(checkoutBtn);
}

// Initialize cart buttons and user UI
document.addEventListener("DOMContentLoaded", ()=>{
    updateCartDisplay();
    document.querySelectorAll(".products .btn").forEach(btn=>{
        btn.addEventListener("click", e=>{
            e.preventDefault();
            const box = btn.closest(".box");
            const name = box.querySelector("h3").innerText;
            const price = parseFloat(box.querySelector(".price").innerText.replace("$","").split("/")[0]);
            const image = box.querySelector("img").src;
            addToCart(name, price, image);
        });
    });
    loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if(loggedUser) renderUserUI(loggedUser);
    updateCartVisibility();
});

// ----------------------
// ====== Swiper Sliders ======
new Swiper(".product-slider",{ loop:true, spaceBetween:20, slidesPerView:4, breakpoints:{0:{slidesPerView:1},768:{slidesPerView:2},991:{slidesPerView:3},1200:{slidesPerView:4}} });
new Swiper(".review-slider",{ loop:true, spaceBetween:20, slidesPerView:3, centeredSlides:true, breakpoints:{0:{slidesPerView:1},768:{slidesPerView:2},920:{slidesPerView:3}} });

// ----------------------
// ====== Cart Visibility ======
function updateCartVisibility() {
    const loggedIn = !!JSON.parse(localStorage.getItem('loggedUser')||'null');
    const headerCartBtn = document.querySelector('#cart-btn');
    if(headerCartBtn) headerCartBtn.style.display = loggedIn?'none':'';
    document.querySelectorAll('.navbar a').forEach(a=>{
        if((a.textContent||'').toLowerCase().includes('cart')||a.href.includes('cart')) a.style.display=loggedIn?'none':'';
    });
}
window.updateCartVisibility=updateCartVisibility;
window.addEventListener('storage', e=>{ if(e.key==='loggedUser') updateCartVisibility(); });


