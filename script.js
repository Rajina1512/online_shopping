let products=[
 {id:1,name:'Wireless Headphones',price:79.99,category:'Electronics',emoji:'🎧'},
 {id:2,name:'Smart Watch',price:129.99,category:'Electronics',emoji:'⌚'},
 {id:3,name:'Classic Sneakers',price:64.99,category:'Fashion',emoji:'👟'},
 {id:4,name:'Leather Handbag',price:89.99,category:'Fashion',emoji:'👜'},
 {id:5,name:'Ceramic Vase',price:39.99,category:'Home',emoji:'🏺'},
 {id:6,name:'Desk Lamp',price:49.99,category:'Home',emoji:'💡'},
 {id:7,name:'Fitness Bottle',price:24.99,category:'Sports',emoji:'🏃'},
 {id:8,name:'Yoga Mat',price:34.99,category:'Sports',emoji:'🧘'}
];
let cart=JSON.parse(localStorage.getItem('shophub-cart')||'[]');
let selectedCategory='All';
const categories=[['All','🛍️'],['Electronics','💻'],['Fashion','👕'],['Home','🏠'],['Sports','⚽'],['Beauty','✨'],['Books','📚']];

function renderCategories(){document.getElementById('categories').innerHTML=categories.map(([n,i])=>`<div class="category ${n===selectedCategory?'active':''}" onclick="setCategory('${n}')"><div class="icon">${i}</div><b>${n}</b></div>`).join('')}
function setCategory(category){selectedCategory=category;document.getElementById('productsTitle').textContent=category==='All'?'Featured Products':category+' Products';renderCategories();renderProducts()}
function renderProducts(){
 const q=document.getElementById('searchInput').value.toLowerCase();
 const list=products.filter(p=>(selectedCategory==='All'||p.category===selectedCategory)&&p.name.toLowerCase().includes(q));
 document.getElementById('products').innerHTML=list.length?list.map(p=>`<article class="card"><div class="card-img">${p.emoji}</div><div class="card-body"><div class="card-category">${p.category}</div><h3>${p.name}</h3><div class="price-row"><span class="price">$${p.price.toFixed(2)}</span><button class="add" onclick="addToCart(${p.id})">Add to Cart</button></div></div></article>`).join(''):'<p>No products found.</p>';
 renderAdmin()
}
function addToCart(id){const item=cart.find(i=>i.id===id);item?item.qty++:cart.push({id,qty:1});saveCart();showToast('Added to cart')}
function saveCart(){localStorage.setItem('shophub-cart',JSON.stringify(cart));renderCart()}
function renderCart(){
 document.getElementById('cartCount').textContent=cart.reduce((s,i)=>s+i.qty,0);
 let total=0;document.getElementById('cartItems').innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return'';total+=p.price*item.qty;return `<div class="cart-item"><div class="emoji">${p.emoji}</div><div class="cart-info"><b>${p.name}</b><br>$${p.price.toFixed(2)}</div><div class="qty"><button onclick="changeQty(${item.id},-1)">−</button><span>${item.qty}</span><button onclick="changeQty(${item.id},1)">+</button></div></div>`}).join(''):'<p>Your cart is empty.</p>';document.getElementById('cartTotal').textContent='$'+total.toFixed(2)
}
function changeQty(id,delta){const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);saveCart()}
function openPanel(id){closePanels();document.getElementById(id).classList.add('open');document.getElementById('overlay').classList.add('show')}
function closePanels(){document.querySelectorAll('.panel').forEach(p=>p.classList.remove('open'));document.getElementById('overlay').classList.remove('show')}
function checkout(){if(!cart.length)return showToast('Your cart is empty');showToast('Order placed successfully!');cart=[];saveCart();closePanels()}
function renderAdmin(){document.getElementById('adminTable').innerHTML=products.map(p=>`<tr><td>${p.emoji} ${p.name}</td><td>$${p.price.toFixed(2)}</td><td><button class="delete" onclick="deleteProduct(${p.id})">Delete</button></td></tr>`).join('')}
function deleteProduct(id){products=products.filter(p=>p.id!==id);cart=cart.filter(i=>i.id!==id);saveCart();renderProducts();showToast('Product deleted')}
function showToast(text){const t=document.getElementById('toast');t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}

document.getElementById('productForm').addEventListener('submit',e=>{e.preventDefault();products.push({id:Date.now(),name:document.getElementById('name').value,price:Number(document.getElementById('price').value),category:document.getElementById('category').value,emoji:document.getElementById('emoji').value||'📦'});e.target.reset();renderProducts();showToast('Product added')});
document.getElementById('searchInput').addEventListener('input',renderProducts);
renderCategories();renderProducts();renderCart(); 
