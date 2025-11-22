// Cart
let cart = [];
const cartBtn = document.querySelector(".cart");
const cartPopup = document.getElementById("cart-popup");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const closeCartBtn = document.getElementById("close-cart");

document.querySelectorAll(".add-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const prod = btn.parentElement;
    const id = prod.dataset.id;
    const name = prod.dataset.name;
    const price = parseInt(prod.dataset.price);
    const exists = cart.find(item=>item.id===id);
    if(exists) exists.qty++;
    else cart.push({id,name,price,qty:1});
    updateCart();
    showMessage("Added to Cart!");
  });
});

cartBtn.addEventListener("click",()=>{ cartPopup.style.display="block"; });
closeCartBtn.addEventListener("click",()=>{ cartPopup.style.display="none"; });

function updateCart(){
  cartItems.innerHTML="";
  let total=0;
  cart.forEach(item=>{
    total+=item.price*item.qty;
    const div = document.createElement("div");
    div.className="cart-item";
    div.innerHTML=`${item.name} x${item.qty} <span>₹${item.price*item.qty}</span> <button onclick="removeItem('${item.id}')">Remove</button>`;
    cartItems.appendChild(div);
  });
  cartTotal.innerText=total;
}

function removeItem(id){
  cart = cart.filter(item=>item.id!==id);
  updateCart();
}

// Toast
function showMessage(msg){
  const box = document.createElement("div");
  box.innerText=msg;
  box.style.position="fixed";
  box.style.bottom="25px";
  box.style.right="25px";
  box.style.padding="12px 20px";
  box.style.background="#ff9f00";
  box.style.color="#000";
  box.style.fontWeight="bold";
  box.style.borderRadius="6px";
  box.style.boxShadow="0 0 10px rgba(0,0,0,0.3)";
  document.body.appendChild(box);
  setTimeout(()=>box.remove(),2000);
}

// Login
const loginBtn = document.querySelector(".login-btn");
const loginPopup = document.getElementById("login-popup");
const closeLoginBtn = document.getElementById("close-login");
const loginMethod = document.getElementById("login-method");

loginBtn.addEventListener("click",()=>{ loginPopup.style.display="block"; });
closeLoginBtn.addEventListener("click",()=>{ loginPopup.style.display="none"; });

loginMethod.addEventListener("change",()=>{
  document.getElementById("username-fields").style.display="none";
  document.getElementById("email-fields").style.display="none";
  document.getElementById("mobile-fields").style.display="none";
  document.getElementById(loginMethod.value+"-fields").style.display="block";
});

// Dark mode
document.getElementById("dark-mode-toggle").addEventListener("click",()=>{
  document.body.classList.toggle("dark-mode");
});
