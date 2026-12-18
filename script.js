const IMG = {
  pizza:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85",
  burger:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
  biryani:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=85",
  samosa:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
  dessert:"https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85",
  salad:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85",
  pasta:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
  noodles:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85",
  thali:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
  dosa:"https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=85",
  momo:"https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=900&q=85",
  coffee:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85",
  sandwich:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
  kebab:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85",
  friedrice:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85",
  taco:"https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=900&q=85",
  soup:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
};

const categories = [
  ["🍕","Pizza","pizza"],["🍔","Burgers","burger"],["🍛","Biryani","biryani"],
  ["🥟","Momos","momo"],["🥞","Dosa","dosa"],["🍝","Pasta","pasta"],
  ["🍜","Noodles","noodles"],["🍚","Rice Bowls","friedrice"],["🌮","Tacos","taco"],
  ["🥪","Sandwiches","sandwich"],["🍢","Kebabs","kebab"],["🥗","Healthy","salad"],
  ["🍰","Desserts","dessert"],["☕","Coffee","coffee"],["🥣","Soups","soup"],["🍱","Thali","thali"]
];

const restaurants = [
  {id:1,name:"Urban Spice Kitchen",cuisine:"North Indian • Biryani • Mughlai",rating:4.8,time:24,price:300,veg:false,offer:"50% OFF up to ₹100",img:IMG.biryani,
   menu:[
    ["Chicken Biryani","Long-grain basmati, tender chicken & aromatic spices",249,IMG.biryani],
    ["Mutton Biryani","Slow-cooked mutton with fragrant basmati rice",329,IMG.biryani],
    ["Butter Chicken","Creamy tomato gravy with tandoori chicken",289,IMG.thali],
    ["Paneer Tikka","Char-grilled cottage cheese with peppers",219,IMG.thali],
    ["Chicken Kebab","Smoky grilled chicken with mint chutney",259,IMG.kebab],
    ["Garlic Naan","Fresh tandoor naan with garlic & butter",79,IMG.thali],
    ["Dal Makhani","Slow-cooked black lentils with butter",199,IMG.thali],
    ["Gulab Jamun","Warm milk dumplings in sugar syrup",99,IMG.dessert]
   ]},
  {id:2,name:"The Burger Lab",cuisine:"Burgers • Fast Food • Beverages",rating:4.7,time:19,price:250,veg:false,offer:"₹125 OFF",img:IMG.burger,
   menu:[
    ["Classic Smash Burger","Double smashed patty, cheddar, lettuce & sauce",229,IMG.burger],
    ["Crispy Chicken Burger","Crunchy chicken fillet with house mayo",249,IMG.burger],
    ["Veggie Supreme Burger","Crispy veggie patty, cheese and fresh salad",199,IMG.burger],
    ["Loaded Fries","Crispy fries, cheese sauce & jalapeños",149,IMG.burger],
    ["Chicken Wings","Crispy wings tossed in spicy house sauce",259,IMG.burger],
    ["Cold Coffee","Chilled creamy coffee",119,IMG.coffee],
    ["Chocolate Shake","Thick chocolate milkshake",159,IMG.dessert],
    ["Brownie","Warm chocolate brownie",129,IMG.dessert]
   ]},
  {id:3,name:"La Pino's Garden",cuisine:"Pizza • Italian • Fast Food",rating:4.6,time:27,price:280,veg:true,offer:"20% OFF",img:IMG.pizza,
   menu:[
    ["Farmhouse Pizza","Mozzarella, onion, capsicum, tomato & corn",299,IMG.pizza],
    ["Margherita","Classic tomato, basil & mozzarella",249,IMG.pizza],
    ["Paneer Tikka Pizza","Spiced paneer, onion, capsicum & cheese",319,IMG.pizza],
    ["Four Cheese Pizza","Mozzarella, cheddar, parmesan & cheese sauce",349,IMG.pizza],
    ["Penne Arrabbiata","Penne pasta in spicy tomato sauce",229,IMG.pasta],
    ["Alfredo Pasta","Creamy white sauce pasta with herbs",249,IMG.pasta],
    ["Garlic Bread","Toasted garlic bread with herbs",139,IMG.pasta],
    ["Tiramisu Cup","Creamy coffee-flavoured Italian dessert",179,IMG.dessert]
   ]},
  {id:4,name:"Green Bowl Cafe",cuisine:"Healthy • Salads • Continental",rating:4.5,time:22,price:220,veg:true,offer:"15% OFF",img:IMG.salad,
   menu:[
    ["Avocado Power Bowl","Greens, avocado, corn, tomato & seeds",279,IMG.salad],
    ["Paneer Protein Bowl","Paneer, rice, greens & house dressing",249,IMG.salad],
    ["Caesar Salad","Crisp lettuce, croutons & creamy dressing",199,IMG.salad],
    ["Greek Salad","Cucumber, tomato, olives, feta & herbs",219,IMG.salad],
    ["Fruit Bowl","Seasonal fresh fruits with honey",179,IMG.salad],
    ["Grilled Veg Sandwich","Multigrain bread, grilled vegetables & cheese",189,IMG.sandwich],
    ["Fresh Lemonade","Fresh lemon, mint & chilled water",99,IMG.dessert],
    ["Cold Coffee","Smooth chilled coffee",129,IMG.coffee]
   ]},
  {id:5,name:"Royal Tandoor",cuisine:"Indian • Tandoor • Kebabs",rating:4.9,time:31,price:350,veg:false,offer:"FREE ITEM",img:IMG.thali,
   menu:[
    ["Tandoori Chicken","Smoky marinated chicken cooked in tandoor",319,IMG.thali],
    ["Chicken Tikka","Juicy grilled chicken pieces",279,IMG.kebab],
    ["Seekh Kebab","Minced meat kebabs with aromatic spices",299,IMG.kebab],
    ["Paneer Tikka","Charred paneer with onion and capsicum",229,IMG.thali],
    ["Butter Naan","Soft tandoor naan with butter",69,IMG.thali],
    ["Jeera Rice","Basmati rice tempered with cumin",149,IMG.friedrice],
    ["Dal Tadka","Yellow lentils with garlic tempering",169,IMG.thali],
    ["Rasmalai","Soft cottage-cheese dumplings in milk",139,IMG.dessert]
   ]},
  {id:6,name:"Wok This Way",cuisine:"Chinese • Asian • Noodles",rating:4.4,time:26,price:260,veg:false,offer:"30% OFF",img:IMG.noodles,
   menu:[
    ["Hakka Noodles","Wok-tossed noodles with vegetables",199,IMG.noodles],
    ["Chicken Hakka Noodles","Wok noodles with juicy chicken",239,IMG.noodles],
    ["Chilli Chicken","Crispy chicken in spicy Indo-Chinese sauce",259,IMG.noodles],
    ["Veg Manchurian","Crispy vegetable balls with gravy",189,IMG.noodles],
    ["Schezwan Fried Rice","Spicy wok-fried rice with vegetables",209,IMG.friedrice],
    ["Chicken Fried Rice","Wok-fried rice with chicken & spring onion",239,IMG.friedrice],
    ["Spring Rolls","Crispy rolls with fresh vegetables",149,IMG.samosa],
    ["Hot & Sour Soup","Spicy, tangy Chinese-style soup",139,IMG.soup]
   ]},
  {id:7,name:"Momo Nation",cuisine:"Momos • Tibetan • Asian",rating:4.6,time:21,price:210,veg:false,offer:"BUY 1 GET 1",img:IMG.momo,
   menu:[
    ["Steamed Chicken Momos","Juicy chicken filling in soft dumpling wrappers",189,IMG.momo],
    ["Steamed Veg Momos","Fresh vegetable filling with house chutney",159,IMG.momo],
    ["Fried Chicken Momos","Crispy pan-fried chicken dumplings",209,IMG.momo],
    ["Tandoori Momos","Smoky tandoori momos with creamy dip",229,IMG.momo],
    ["Cheese Corn Momos","Sweet corn and melted cheese filling",189,IMG.momo],
    ["Chilli Momos","Momos tossed in spicy Indo-Chinese sauce",219,IMG.momo],
    ["Thukpa","Warm Tibetan noodle soup with vegetables",199,IMG.soup],
    ["Masala Lemon Tea","Hot tea with lemon and Indian spices",89,IMG.coffee]
   ]},
  {id:8,name:"South Street",cuisine:"South Indian • Dosa • Idli",rating:4.7,time:25,price:190,veg:true,offer:"₹100 OFF",img:IMG.dosa,
   menu:[
    ["Masala Dosa","Crispy dosa filled with spiced potato",159,IMG.dosa],
    ["Mysore Masala Dosa","Spicy red chutney dosa with potato filling",179,IMG.dosa],
    ["Paneer Dosa","Crispy dosa with spiced paneer filling",199,IMG.dosa],
    ["Idli Sambar","Soft idlis with hot sambar and chutney",129,IMG.dosa],
    ["Medu Vada","Crispy lentil fritters with sambar",119,IMG.dosa],
    ["Uttapam","Thick rice pancake topped with vegetables",149,IMG.dosa],
    ["Curd Rice","South Indian comfort rice with tempered curd",139,IMG.friedrice],
    ["Filter Coffee","Classic South Indian filter coffee",89,IMG.coffee]
   ]},
  {id:9,name:"Kolkata Street Kitchen",cuisine:"Bengali • Indian • Street Food",rating:4.8,time:29,price:230,veg:false,offer:"25% OFF",img:IMG.samosa,
   menu:[
    ["Kolkata Chicken Biryani","Aromatic rice, chicken, potato and egg",269,IMG.biryani],
    ["Egg Chicken Roll","Paratha roll with egg, chicken and onion",179,IMG.sandwich],
    ["Mutton Kosha","Slow-cooked Bengali-style spicy mutton",319,IMG.thali],
    ["Fish Fry","Crispy crumb-coated fish fillet",229,IMG.kebab],
    ["Veg Chop","Crispy Bengali vegetable croquette",99,IMG.samosa],
    ["Samosa Chaat","Samosa topped with chutneys and yogurt",129,IMG.samosa],
    ["Mishti Doi","Traditional sweetened Bengali yogurt",119,IMG.dessert],
    ["Rosogolla","Soft cottage-cheese balls in light syrup",99,IMG.dessert]
   ]},
  {id:10,name:"Sweet Cravings",cuisine:"Desserts • Cakes • Beverages",rating:4.6,time:18,price:180,veg:true,offer:"20% OFF",img:IMG.dessert,
   menu:[
    ["Chocolate Truffle Cake","Rich chocolate sponge with truffle cream",199,IMG.dessert],
    ["Red Velvet Cake","Soft red velvet sponge with cream cheese",219,IMG.dessert],
    ["Chocolate Brownie","Fudgy chocolate brownie",129,IMG.dessert],
    ["Gulab Jamun","Warm Indian milk dumplings in syrup",99,IMG.dessert],
    ["Belgian Waffle","Crispy waffle with chocolate drizzle",189,IMG.dessert],
    ["Chocolate Sundae","Ice cream with chocolate sauce and nuts",179,IMG.dessert],
    ["Mango Shake","Creamy chilled mango shake",149,IMG.dessert],
    ["Cold Coffee","Classic chilled creamy coffee",129,IMG.coffee]
   ]},
  {id:11,name:"Taco Fiesta",cuisine:"Mexican • Tacos • Burritos",rating:4.5,time:28,price:270,veg:true,offer:"15% OFF",img:IMG.taco,
   menu:[
    ["Paneer Tacos","Soft tacos with paneer, salsa and lettuce",219,IMG.taco],
    ["Veggie Tacos","Mexican vegetables, beans and salsa",199,IMG.taco],
    ["Chicken Tacos","Spiced chicken with salsa and cheese",249,IMG.taco],
    ["Bean Burrito","Beans, rice, salsa and cheese wrapped in tortilla",229,IMG.taco],
    ["Cheesy Nachos","Crispy nachos with cheese, jalapeño and salsa",179,IMG.taco],
    ["Mexican Rice Bowl","Rice, beans, corn, salsa and guacamole",239,IMG.friedrice]
   ]},
  {id:12,name:"Daily Dose Coffee",cuisine:"Cafe • Coffee • Sandwiches",rating:4.4,time:17,price:200,veg:true,offer:"FREE COFFEE",img:IMG.coffee,
   menu:[
    ["Cappuccino","Espresso with silky steamed milk foam",139,IMG.coffee],
    ["Cafe Latte","Smooth espresso with steamed milk",149,IMG.coffee],
    ["Iced Mocha","Cold coffee with chocolate and cream",169,IMG.coffee],
    ["Paneer Grilled Sandwich","Grilled bread with paneer, cheese and vegetables",199,IMG.sandwich],
    ["Veg Club Sandwich","Triple-layer sandwich with fresh vegetables",189,IMG.sandwich],
    ["Cheese Garlic Toast","Crispy toast with garlic butter and cheese",139,IMG.sandwich]
   ]}
];

let cart = JSON.parse(localStorage.getItem("foodrushCart") || "[]");
let orders = JSON.parse(localStorage.getItem("foodrushOrders") || "[]");
let favourites = JSON.parse(localStorage.getItem("foodrushFavourites") || "[]");
let activeFilter = "all";
let coupon = null;

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function save(){
  localStorage.setItem("foodrushCart",JSON.stringify(cart));
  localStorage.setItem("foodrushOrders",JSON.stringify(orders));
  localStorage.setItem("foodrushFavourites",JSON.stringify(favourites));
}
function money(n){return `₹${Math.round(n).toLocaleString("en-IN")}`}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}

function renderCategories(){
  $("#categoryRow").innerHTML=categories.map(([icon,name,key])=>`
    <div class="category" data-category="${key}">
      <div class="category-image"><img src="${IMG[key]}" alt="${name}"></div><p>${name}</p>
    </div>`).join("");
  $$(".category").forEach(el=>el.onclick=()=>{
    $("#searchInput").value=el.dataset.category;
    renderRestaurants();
    $("#restaurants").scrollIntoView({behavior:"smooth"});
  });
}

function getFiltered(){
  const q=$("#searchInput").value.toLowerCase().trim();
  let list=restaurants.filter(r=>{
    const search=!q || [r.name,r.cuisine,...r.menu.map(m=>m[0])].join(" ").toLowerCase().includes(q);
    let filter=true;
    if(activeFilter==="veg") filter=r.veg;
    if(activeFilter==="rating") filter=r.rating>=4.5;
    if(activeFilter==="fast") filter=r.time<=30;
    if(activeFilter==="offers") filter=!!r.offer;
    return search && filter;
  });
  const sort=$("#sortSelect").value;
  if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
  if(sort==="delivery")list.sort((a,b)=>a.time-b.time);
  if(sort==="priceLow")list.sort((a,b)=>a.price-b.price);
  return list;
}

function renderRestaurants(){
  const list=getFiltered(), grid=$("#restaurantGrid");
  $("#emptyState").hidden=list.length!==0;
  grid.innerHTML=list.map(r=>`
    <article class="restaurant-card" onclick="openRestaurant(${r.id})">
      <div class="restaurant-img">
        <img src="${r.img}" alt="${r.name}">
        <button class="heart ${favourites.includes(r.id)?"liked":""}" onclick="event.stopPropagation();toggleFavourite(${r.id})">${favourites.includes(r.id)?"♥":"♡"}</button>
        <span class="offer-tag">${r.offer}</span>
      </div>
      <div class="restaurant-info">
        <div class="restaurant-title"><h3>${r.name}</h3><span class="rating">★ ${r.rating}</span></div>
        <p class="meta">${r.cuisine}</p>
        <div class="price-line"><span>₹${r.price} for one</span><span class="${r.time<=30?"delivery-fast":""}">⚡ ${r.time} min</span></div>
      </div>
    </article>`).join("");
}
function toggleFavourite(id){
  favourites.includes(id)?favourites=favourites.filter(x=>x!==id):favourites.push(id);
  save();renderRestaurants();toast(favourites.includes(id)?"Added to favourites":"Removed from favourites");
}

function openRestaurant(id){
  const r=restaurants.find(x=>x.id===id);
  $("#restaurantDetails").innerHTML=`
    <div class="restaurant-hero"><img src="${r.img}" alt="${r.name}"></div>
    <h2 class="modal-title">${r.name}</h2>
    <p class="meta">${r.cuisine}</p>
    <p style="margin-top:9px"><span class="rating">★ ${r.rating}</span> &nbsp; ${r.time} min delivery • ${r.offer}</p>
    <div class="menu-list">${r.menu.map((m,i)=>`
      <div class="menu-item">
        <img src="${m[3]}" alt="${m[0]}">
        <div class="menu-item-info"><h4>${m[0]}</h4><p>${m[1]}</p><span class="menu-price">${money(m[2])}</span></div>
        <button class="add-btn" onclick="addToCart(${r.id},${i})">ADD +</button>
      </div>`).join("")}</div>`;
  $("#restaurantModal").classList.add("show");
}
function addToCart(rid,index){
  const r=restaurants.find(x=>x.id===rid), m=r.menu[index];
  const key=`${rid}-${index}`;
  const existing=cart.find(x=>x.key===key);
  if(existing)existing.qty++;
  else cart.push({key,rid,index,name:m[0],price:m[2],img:m[3],restaurant:r.name,qty:1});
  save();updateCartCount();toast(`${m[0]} added to cart`);
}
function updateCartCount(){$("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0)}
function totals(){
  const subtotal=cart.reduce((s,x)=>s+x.price*x.qty,0);
  let discount=0;
  if(coupon==="FIRST50")discount=Math.min(subtotal*.5,100);
  if(coupon==="WEEKEND")discount=Math.min(100,subtotal);
  const delivery=subtotal>=299||coupon==="FREEDEL"?0:39;
  const tax=Math.round((subtotal-discount)*.05);
  return {subtotal,discount,delivery,tax,total:Math.max(0,subtotal-discount+delivery+tax)};
}
function renderCart(){
  const body=$("#cartItems"), foot=$("#cartFooter");
  if(!cart.length){
    body.innerHTML=`<div class="cart-empty"><div style="font-size:55px">🛒</div><h3>Your cart is empty</h3><p>Add something delicious from a restaurant.</p></div>`;
    foot.innerHTML="";return;
  }
  body.innerHTML=cart.map(x=>`
    <div class="cart-row">
      <img src="${x.img}" alt="${x.name}">
      <div class="cart-row-main"><h4>${x.name}</h4><p>${x.restaurant} • ${money(x.price)}</p>
        <div class="qty"><button onclick="changeQty('${x.key}',-1)">−</button><b>${x.qty}</b><button onclick="changeQty('${x.key}',1)">+</button><span style="margin-left:auto;font-weight:700">${money(x.price*x.qty)}</span></div>
      </div>
    </div>`).join("");
  const t=totals();
  foot.innerHTML=`
    <div class="coupon-box"><input id="couponInput" placeholder="Coupon code" value="${coupon||""}"><button onclick="applyCoupon()">Apply</button></div>
    <div class="bill-row"><span>Subtotal</span><b>${money(t.subtotal)}</b></div>
    <div class="bill-row"><span>Discount</span><b style="color:var(--green)">−${money(t.discount)}</b></div>
    <div class="bill-row"><span>Delivery fee</span><b>${t.delivery?money(t.delivery):"FREE"}</b></div>
    <div class="bill-row"><span>Taxes & fees</span><b>${money(t.tax)}</b></div>
    <div class="bill-row bill-total"><span>Total</span><b>${money(t.total)}</b></div>
    <button class="checkout-btn" onclick="openCheckout()">Proceed to checkout →</button>`;
}
function changeQty(key,d){
  const x=cart.find(i=>i.key===key);if(!x)return;
  x.qty+=d;if(x.qty<=0)cart=cart.filter(i=>i.key!==key);
  save();updateCartCount();renderCart();
}
function applyCoupon(){
  const code=$("#couponInput").value.trim().toUpperCase();
  if(["FIRST50","FREEDEL","WEEKEND"].includes(code)){coupon=code;renderCart();toast(`${code} applied successfully`)}
  else toast("Invalid coupon. Try FIRST50, FREEDEL or WEEKEND");
}
function openCart(){$("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");renderCart()}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show")}
function openCheckout(){
  if(!cart.length)return;
  closeCart();
  const t=totals();
  $("#checkoutContent").innerHTML=`
    <h2>Checkout</h2><p class="meta">Complete your details to place the demo order.</p>
    <div class="checkout-grid">
      <form class="checkout-form" id="checkoutForm">
        <label>Full name</label><input required id="custName" placeholder="Enter your name">
        <label>Mobile number</label><input required pattern="[0-9]{10}" id="custPhone" placeholder="10-digit number">
        <label>Delivery address</label><textarea required id="custAddress" rows="3" placeholder="House / street / area"></textarea>
        <label>Payment method</label>
        <label class="pay-option"><input type="radio" name="pay" value="UPI" checked> UPI / QR</label>
        <label class="pay-option"><input type="radio" name="pay" value="Card"> Card</label>
        <label class="pay-option"><input type="radio" name="pay" value="COD"> Cash on Delivery</label>
        <button class="checkout-btn" type="submit">Place order • ${money(t.total)}</button>
      </form>
      <div><h3>Order summary</h3>${cart.map(x=>`<div class="bill-row"><span>${x.name} × ${x.qty}</span><b>${money(x.price*x.qty)}</b></div>`).join("")}<hr style="border:0;border-top:1px solid var(--border);margin:15px 0"><div class="bill-row bill-total"><span>Total</span><b>${money(t.total)}</b></div></div>
    </div>`;
  $("#checkoutModal").classList.add("show");
  $("#checkoutForm").onsubmit=e=>{e.preventDefault();placeOrder()};
}
function placeOrder(){
  const t=totals(), id="FR"+Date.now().toString().slice(-8);
  orders.unshift({id,date:new Date().toLocaleString(),items:cart,total:t.total,status:"Preparing"});
  cart=[];coupon=null;save();updateCartCount();
  $("#checkoutContent").innerHTML=`<div class="success"><div class="check">✅</div><h2>Order placed!</h2><p>Your FoodRush order <b>#${id}</b> has been confirmed.</p><p class="meta">Estimated delivery: 25–35 minutes</p><button class="checkout-btn" onclick="showOrders()">Track order</button></div>`;
}
function showOrders(){
  $("#checkoutModal").classList.remove("show");
  $("#ordersContent").innerHTML=`<h2>Your Orders</h2><p class="meta">Recent FoodRush orders</p>`+
    (orders.length?orders.map(o=>`<div class="order-card"><b>#${o.id}</b><span class="order-status">${o.status}</span><p class="meta">${o.date} • ${o.items.length} item(s)</p><strong>${money(o.total)}</strong></div>`).join(""):`<div style="padding:50px 0;text-align:center;color:var(--muted)">No orders yet.</div>`);
  $("#ordersModal").classList.add("show");
}

$("#searchInput").addEventListener("input",renderRestaurants);
$("#heroSearch").addEventListener("input",()=>{$("#searchInput").value=$("#heroSearch").value;renderRestaurants()});
$("#heroSearchBtn").onclick=()=>{$("#searchInput").value=$("#heroSearch").value;renderRestaurants();$("#restaurants").scrollIntoView({behavior:"smooth"})};
$("#clearSearch").onclick=()=>{$("#searchInput").value="";$("#heroSearch").value="";renderRestaurants()};
$("#sortSelect").onchange=renderRestaurants;
$$(".filter-btn").forEach(btn=>btn.onclick=()=>{$$(".filter-btn").forEach(x=>x.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter;renderRestaurants()});
$("#cartBtn").onclick=openCart;$("#closeCart").onclick=closeCart;$("#overlay").onclick=closeCart;
$("#ordersBtn").onclick=showOrders;
$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("foodrushTheme",document.body.classList.contains("dark")?"dark":"light")};
if(localStorage.getItem("foodrushTheme")==="dark")document.body.classList.add("dark");
$$("[data-close]").forEach(btn=>btn.onclick=()=>$("#"+btn.dataset.close).classList.remove("show"));
$("#catPrev").onclick=()=>$("#categoryRow").scrollBy({left:-350,behavior:"smooth"});
$("#catNext").onclick=()=>$("#categoryRow").scrollBy({left:350,behavior:"smooth"});
$$(".promo-btn").forEach(btn=>btn.onclick=()=>{coupon=btn.dataset.coupon;openCart();toast(`${coupon} selected — apply it in your cart`)});
$("#locationBtn").onclick=()=>toast("Demo location: Kolkata, India");

document.addEventListener("keydown",e=>{if(e.key==="Escape"){$$(".modal.show").forEach(m=>m.classList.remove("show"));closeCart()}});
renderCategories();renderRestaurants();updateCartCount();
