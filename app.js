/* ===== CONFIG (edit here) ===== */
const WA_NUMBER="917974580644";   // business WhatsApp number (country code + number)
const DELIVERY_FEE=null;          // null = "to be confirmed"; set a number when known
/* Photos: put image URLs/paths here, keyed by product id. Empty = branded placeholder. */
const IMG={
  12: "images/12.jpg",
  14: "images/14.jpg",
  18: "images/18.jpg",
  8: "images/8.jpg",
  20: "images/20.jpg",
  13: "images/13.jpg",
  7: "images/7.jpg",
  21: "images/21.jpg",
  1: "images/1.jpg",
  2: "images/2.jpg",
  3: "images/3.jpg",
  4: "images/4.jpg",
  5: "images/5.jpg",
  6: "images/6.jpg",
  9: "images/9.jpg",
  10: "images/10.jpg",
  11: "images/11.jpg",
  19: "images/19.jpg",
  15: "images/15.jpg",
  16: "images/16.jpg",
  17: "images/17.jpg",
  "custom": "images/custom.jpg",
  "combos": "images/combos.jpg",
  "hero": "images/hero.jpg"
};
/* ===== CATALOGUE: [name, category, description, [[size, price],...]] — price null = to be added ===== */
const cakeSz=p=>[["500 g",p],["1 kg",1300]];
const P=[
["Dark Chocolate Cake","Cakes","Layers of chocolate sponge filled with dense dark chocolate.",cakeSz(700)],
["Rainbow Cake","Cakes","Classic vanilla cake with six differently coloured layers.",cakeSz(700)],
["Chocolate Chips Cake","Cakes","Layers of chocolate sponge and cream with crunchy chocolate chips.",cakeSz(700)],
["Black Forest Cake","Cakes","Chocolate sponge layered with vanilla cream, cherry compote and chocolate flakes.",cakeSz(700)],
["Butterscotch Cake","Cakes","Sponge layered with cream and butterscotch nuts.",cakeSz(700)],
["Fresh Fruit Cake","Cakes","Vanilla cake with mixed fruit chunks, cream and fresh fruit garnish.",cakeSz(700)],
["Chocolate Truffle Cake","Cakes","Description to be added when confirmed.",cakeSz(850)],
["Red Velvet Cake","Cakes","Description to be added when confirmed.",cakeSz(850)],
["Dutch Truffle Pastry","Pastries","Moist chocolate cake with layers of chocolate ganache.",[["",180]]],
["Dark Chocolate Pastry","Pastries","Layers of chocolate sponge filled with dense dark chocolate.",[["",170]]],
["Triple Chocolate Pastry","Pastries","Three layers of chocolate mousse combining white, milk and dark chocolate.",[["",195]]],
["Blueberry Muffin","Cupcakes & Muffins","Sweet quick bread filled with juicy blueberries.",[["",165]]],
["Chocochip Muffin","Cupcakes & Muffins","Soft, fluffy muffin with chocolate chips.",[["",165]]],
["Cappuccino with Choco Chip Muffin","Cupcakes & Muffins","A coffee and chocolate muffin pairing.",[["",294]]],
["Hot Chocolate Fudge Brownie","Brownies","Rich chocolate fudge brownie.",[["",195]]],
["KitKat White Choco Brownie","Brownies","Chocolate brownie with KitKat white chocolate.",[["",199]]],
["Nutella Brownie Jar","Brownies","Chocolate brownie dessert served in a jar.",[["",299]]],
["Blueberry Cheesecake Slice","Cheesecakes","Creamy, light, cold cheesecake topped with blueberry compote.",[["",200]]],
["Lotus Biscoff Slice","Cheesecakes","Lotus Biscoff cheesecake.",[["",320]]],
["Whole Wheat Bread","Breads","Whole wheat bakery bread.",[["1 loaf",100]]],
["Multigrain Bread","Breads","Multigrain bakery bread.",[["1 loaf",100]]]
].map((a,i)=>({id:i+1,name:a[0],cat:a[1],desc:a[2],sz:a[3]}));
const CATS=[["Cakes","Celebration cakes in 500 g and 1 kg."],["Pastries","Single-serve chocolatey layers."],["Cupcakes & Muffins","Soft, fluffy and fun."],["Brownies","Fudgy, gooey, indulgent."],["Cheesecakes","Creamy slices."],["Breads","Whole wheat and multigrain."],["Customised Cakes","Share your inspiration."],["Combos & Gift Boxes","Sweet surprises for every occasion."]];
const CI={"Cakes":1,"Pastries":9,"Cupcakes & Muffins":12,"Brownies":15,"Cheesecakes":19,"Breads":20,"Customised Cakes":"custom","Combos & Gift Boxes":"combos"};
const FAV=[1,2,4,15,18,9,12,17];
/* ===== HELPERS ===== */
const $=s=>document.querySelector(s),app=$("#app");
const money=n=>"₹"+n.toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cart=store.get("sc_cart",[]);
const saveCart=()=>{store.set("sc_cart",cart);$("#cnt").textContent=cart.reduce((a,c)=>a+c.q,0)};
function toast(m){const t=$("#toast");t.textContent=m;t.className="show";clearTimeout(toast.t);toast.t=setTimeout(()=>t.className="",1800)}
const byId=id=>P.find(p=>p.id==id);
const from=p=>{const v=p.sz.map(s=>s[1]).filter(x=>x!=null);return v.length?(p.sz.length>1?"From ":"")+money(Math.min(...v)):"Price to be added"};
function ph(p,cls=""){const u=IMG[p.id];return u?`<img class="ph ${cls}" src="${esc(u)}" alt="${esc(p.name)}" loading="lazy">`:`<div class="ph ${cls}" role="img" aria-label="Photo of ${esc(p.name)} to be added">Photo to be added:<br>${slug(p.name)}.jpg</div>`}
function card(p){const multi=p.sz.length>1,np=p.sz[0][1]==null;return `<article class="card">${ph(p)}<div class="b"><span class="tag">Eggless</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="price">${from(p)}</div><div class="row"><a class="btn alt" href="#item-${p.id}">View Details</a>${np?`<button class="btn" disabled>Price TBA</button>`:multi?`<a class="btn" href="#item-${p.id}">Choose size</a>`:`<button class="btn" onclick="add(${p.id},0,1)">Add to Cart</button>`}</div></div></article>`}
function add(id,si,q){const k=cart.find(c=>c.id==id&&c.s==si);k?k.q+=q:cart.push({id:+id,s:+si,q:+q});saveCart();{const c=$("#cnt");c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}toast("Added to your cart")}
const total=()=>cart.reduce((a,c)=>a+(byId(c.id).sz[c.s][1]||0)*c.q,0);
const lineName=c=>{const p=byId(c.id),s=p.sz[c.s][0];return p.name+(s?` (${s})`:"")};
function waLink(txt){return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(txt)}`}
function cartMsg(name,mode){return `Hello Sugarcloud Bakery! I’d like to order:\n`+cart.map(c=>`• ${lineName(c)} × ${c.q} = ${money((byId(c.id).sz[c.s][1]||0)*c.q)}`).join("\n")+`\nTotal: ${money(total())}\n${mode||"Delivery/Pickup: to be confirmed"}${name?`\nName: ${name}`:""}`}
/* ===== VIEWS ===== */
const V={};
V.home=()=>`<section class="hero">${[8,22,38,55,70,88].map((l,i)=>`<i class="sp" style="left:${l}%;animation-delay:${i*1.1}s;background:${["#fff","#F8C8D8","#51352D","#E8DDF8","#F9E7A5","#fff"][i]}"></i>`).join("")}<div><h1>A Little Happiness in Every Bite.</h1><p>From delicious cakes to irresistible brownies, discover freshly baked treats made to make every moment sweeter.</p><p class="hand">Every product on our menu is eggless</p><div class="row"><a class="btn" href="#menu">Explore Our Menu</a><a class="btn ghost" href="#menu">Order Your Favourites</a></div></div>${IMG.hero?`<img class="ph" src="${IMG.hero}" alt="A bakery display of cakes, pastries and cupcakes" style="aspect-ratio:1;border-radius:28px">`:`<div class="ph" style="aspect-ratio:1;border-radius:28px">Hero photo to be added</div>`}</section>
<div class="tick" aria-hidden="true"><div>${"Cakes ✦ Pastries ✦ Cupcakes &amp; Muffins ✦ Brownies ✦ Cheesecakes ✦ Breads ✦ Custom Cakes ✦ Gift Boxes ✦ ".repeat(4)}</div></div><h2 style="margin-top:34px">Explore by Category</h2><div class="grid">${CATS.map(c=>{const to=c[0]=="Customised Cakes"?"custom":c[0].startsWith("Combos")?"combos":"menu-"+slug(c[0]);return `<article class="card">${IMG[CI[c[0]]]?`<img class="ph" src="${IMG[CI[c[0]]]}" alt="${esc(c[0])}" loading="lazy"${c[0]=="Customised Cakes"?` style="aspect-ratio:900/764"`:""}>`:`<div class="ph">${esc(c[0])} photo to be added</div>`}<div class="b"><h3>${esc(c[0])}</h3><p>${c[1]}</p><a class="btn alt" href="#${to}">Explore</a></div></article>`}).join("")}</div>
<h2 style="margin-top:34px">Customer Favourites</h2><div class="grid">${FAV.map(i=>card(byId(i))).join("")}</div>
<div class="band" style="background:var(--lav)"><h2>Your Celebration, Your Cake!</h2><p>Have a special design in mind? Share your inspiration and let us help bring it to life.</p><a class="btn" href="#custom">Create Your Custom Cake</a></div>
<div class="band" style="background:var(--peach)"><h2>Make Every Occasion Sweeter.</h2><p>Gift boxes and seasonal combinations, put together around your budget and what’s in season.</p><a class="btn" href="#combos">Plan a Gift Box</a></div>
<h2>Welcome to Sugarcloud</h2><p>Sugarcloud Bakery is on Airport Road, Lalghati, Bhopal. We bake cakes, pastries, muffins, brownies, cheesecakes and bread for birthdays, anniversaries and everyday cravings, and every product on our menu is eggless. Need something special? We also make custom cakes and gift boxes.</p>`;
let MC="All",MQ="",MS="";
V.menu=()=>`<h1>Our Menu</h1><p class="hand">Browse the range and add your favourites to the cart</p><div class="row"><input id="q" type="search" placeholder="Search products…" aria-label="Search products" value="${esc(MQ)}" style="flex:2;min-width:180px"><select id="so" aria-label="Sort by price" style="flex:1;min-width:150px"><option value="">Sort: default</option><option value="a" ${MS=="a"?"selected":""}>Price: Low to High</option><option value="d" ${MS=="d"?"selected":""}>Price: High to Low</option></select></div>
<div class="tabs" id="tabs">${["All",...CATS.slice(0,6).map(c=>c[0])].map(c=>`<button class="${c==MC?"on":""}" onclick="MC='${c.replace("'","\\'")}';V_upd()">${esc(c)}</button>`).join("")}</div><div id="g" class="grid"></div>`;
function V_upd(){const mp=p=>Math.min(...p.sz.map(s=>s[1]??1e9));let l=P.filter(p=>(MC=="All"||p.cat==MC)&&p.name.toLowerCase().includes(MQ.toLowerCase()));if(MS)l.sort((a,b)=>MS=="a"?mp(a)-mp(b):mp(b)-mp(a));
$("#g").innerHTML=l.length?l.map(card).join(""):"<p>No products match your search.</p>";document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on",b.textContent==MC))}
V.item=id=>{const p=byId(id);if(!p)return V.menu();const np=p.sz[0][1]==null,multi=p.sz.length>1;
return `<a href="#menu">← Back to Menu</a><div class="hero" style="margin-top:12px;background:var(--card);color:var(--ink)">${ph(p)}<div><span class="tag">Eggless</span><h1>${esc(p.name)}</h1><p>${esc(p.desc)}</p>
${np?`<p class="price">Price to be added</p>`:`${multi?`<label for="sz">Size (required)</label><select id="sz" onchange="$('#pp').textContent=money(+this.selectedOptions[0].dataset.p)"><option value="">Select a size</option>${p.sz.map((s,i)=>`<option value="${i}" data-p="${s[1]}">${s[0]} – ${money(s[1])}</option>`).join("")}</select>`:""}<p class="price" id="pp">${multi?"":money(p.sz[0][1])}</p>
<label for="qt">Quantity</label><input id="qt" type="number" min="1" max="20" value="1" style="width:100px"><p><button class="btn" onclick="addD(${p.id},${multi})">Add to Cart</button></p>`}</div></div>
<h2 style="margin-top:28px">You may also like</h2><div class="grid">${P.filter(x=>x.cat==p.cat&&x.id!=p.id).slice(0,4).map(card).join("")||"<p>More treats coming soon.</p>"}</div>`};
function addD(id,multi){const si=multi?$("#sz").value:"0";if(si===""){toast("Please choose a size first");return}add(id,si,Math.max(1,Math.min(20,+$("#qt").value||1)))}
const f=(id,l,t="text",req=0,x="")=>`<label for="${id}">${l}${req?" *":""}</label><input id="${id}" name="${l}" type="${t}" ${req?"required":""} ${x}>`;
V.custom=()=>`<h1>Customised Cakes</h1><p>Your Celebration, Your Cake! Final price depends on the design, size and requirements. A request is not a confirmed booking until the bakery confirms it.</p>${IMG.custom?`<figure style="margin:14px auto;max-width:640px"><img class="ph" src="${IMG.custom}" alt="Examples of customised celebration cakes: tiered, floral and drip designs" style="aspect-ratio:900/764;border-radius:22px"><figcaption class="note">Example of a customised design.</figcaption></figure>`:""}
<form onsubmit="return enq(event,'Custom cake request')"><div class="two">${f("n1","Customer name","text",1)}${f("n2","Phone number","tel",1)}${f("n3","Email (optional)","email")}${f("n4","Occasion","text",1)}${f("n5","Preferred cake flavour")}${f("n6","Cake size or weight")}${f("n7","Number of servings","number")}${f("n8","Required date","date",1)}${f("n9","Budget")}${f("n10","Message to be written on the cake")}</div>
<label for="n11">Desired design</label><textarea id="n11" name="Desired design" rows="3"></textarea><label for="n12">Reference image</label><input id="n12" type="file" accept="image/*"><div class="note">Image upload needs a real backend. For now, please send your reference image in the WhatsApp chat that opens.</div>
<label for="n13">Additional instructions</label><textarea id="n13" name="Additional instructions" rows="2"></textarea><p><button class="btn">Share Your Cake Inspiration</button></p></form>`;
V.combos=()=>`<h1>Sweet Surprises for Every Occasion.</h1><p>Create thoughtful combinations of bakery favourites based on your budget, occasion and seasonal availability. Final combinations are subject to seasonal availability and bakery confirmation. No fixed combo prices are listed.</p>${IMG.combos?`<img class="ph" src="${IMG.combos}" alt="A selection of brownies, cookies and baked treats" style="aspect-ratio:16/9;border-radius:22px;margin:10px 0">`:""}
<form onsubmit="return enq(event,'Combo / gift box enquiry')"><div class="two">${f("c1","Your name","text",1)}${f("c2","Phone number","tel",1)}${f("c3","Budget","text",1)}${f("c4","Occasion")}${f("c5","Preferred products")}${f("c6","Gift packaging preference")}${f("c7","Delivery date","date")}</div><label for="c8">Personal message</label><textarea id="c8" name="Personal message" rows="3"></textarea><p><button class="btn">Send Gift Enquiry</button></p></form>`;
V.about=()=>`<h1>Life Is Better With Something Sweet.</h1>${["Our story","Our baking philosophy","Our commitment to quality","Our products"].map((t,i)=>`<div class="band" style="background:${["var(--pink)","var(--peach)","var(--yellow)","var(--lav)"][i]}"><h2>${t}</h2><p>${["Sugarcloud Bakery is on Airport Road, Lalghati, Bhopal, making sweet treats for birthdays, anniversaries, gifting and everyday cravings.","Desserts should feel cheerful. Everything on our menu is eggless, so more people can share the same cake.","We keep our menu, sizes and prices clear, and we confirm custom cakes and gift boxes with you before we start.","Cakes, pastries, cupcakes and muffins, brownies, cheesecakes and breads. Everything on our menu is eggless."][i]}</p></div>`).join("")}`;
V.contact=()=>`<h1>Contact Us</h1><div class="two" style="gap:18px"><div><p>Phone / WhatsApp: <a href="tel:+917974580644">+91 79745 80644</a><br>Address: Lalghati, Airport Road, Bhopal<br>Open 11 a.m. to 9 p.m.</p><p><a class="btn alt" href="https://wa.me/917974580644" target="_blank" rel="noopener">Chat on WhatsApp</a></p></div>
<form onsubmit="return enq(event,'Contact message')">${f("m1","Your name","text",1)}${f("m2","Phone or email","text",1)}<label for="m3">Message *</label><textarea id="m3" name="Message" rows="4" required></textarea><p><button class="btn">Send via WhatsApp</button></p></form></div>`;
function enq(e,title){e.preventDefault();const d=[...e.target.querySelectorAll("input:not([type=file]),textarea")].filter(x=>x.value).map(x=>`${x.name}: ${x.value}`).join("\n");
const l=store.get("sc_enq",[]);l.push({title,d,t:Date.now()});store.set("sc_enq",l);window.open(waLink(`Hello Sugarcloud Bakery! ${title}:\n${d}`),"_blank","noopener");toast("Opening WhatsApp… not confirmed until the bakery replies");return false}
V.cart=()=>{if(!cart.length)return `<h1>Your Cart</h1><p>Your cart is feeling a little empty. Let’s add something sweet!</p><a class="btn" href="#menu">Explore Our Menu</a>`;
return `<h1>Your Cart</h1>${cart.map((c,i)=>{const p=byId(c.id),pr=p.sz[c.s][1];return `<div class="cartrow">${ph(p)}<div><b>${esc(lineName(c))}</b><br>${money(pr)} each<div class="qty row"><button aria-label="Decrease" onclick="qty(${i},-1)">−</button><b>${c.q}</b><button aria-label="Increase" onclick="qty(${i},1)">+</button><button aria-label="Remove" onclick="qty(${i},-99)">Remove</button></div></div><b>${money(pr*c.q)}</b></div>`}).join("")}
<div class="sum"><div><span>Subtotal</span><b>${money(total())}</b></div><div><span>Delivery</span><span>${DELIVERY_FEE==null?"To be confirmed":money(DELIVERY_FEE)}</span></div><div><span>Total</span><b>${money(total()+(DELIVERY_FEE||0))}</b></div><div class="row"><a class="btn" href="#checkout">Checkout</a><a class="btn alt" target="_blank" rel="noopener" href="${waLink(cartMsg())}">Order on WhatsApp</a></div></div>`};
function qty(i,d){cart[i].q+=d;if(cart[i].q<=0)cart.splice(i,1);saveCart();render()}
V.checkout=()=>{if(!cart.length)return V.cart();return `<h1>Checkout</h1><form id="ck" onsubmit="return place(event)" novalidate><h3>1. Your details</h3><div class="two"><div>${f("k1","Full name","text",1)}<span class="err" id="e1"></span></div><div>${f("k2","Phone number","tel",1,'placeholder="10-digit number"')}<span class="err" id="e2"></span></div></div>${f("k3","Email (optional)","email")}
<h3>2. Delivery</h3><div class="row"><label><input type="radio" name="dm" value="Home Delivery" checked onchange="dm()" style="width:auto"> Home Delivery</label><label><input type="radio" name="dm" value="Store Pickup" onchange="dm()" style="width:auto"> Store Pickup</label></div>
<div id="addr"><div class="two">${f("a1","House/Flat number")}${f("a2","Street")}${f("a3","Area")}${f("a4","City")}${f("a5","Pincode","text",0,'inputmode="numeric"')}</div><span class="err" id="e3"></span>${f("a6","Delivery instructions")}</div>
<h3>3. Order details</h3>${cart.map(c=>`<div class="row" style="justify-content:space-between"><span>${esc(lineName(c))} × ${c.q}</span><b>${money((byId(c.id).sz[c.s][1]||0)*c.q)}</b></div>`).join("")}<div class="sum"><div><span>Subtotal</span><b>${money(total())}</b></div><div><span>Delivery</span><span>${DELIVERY_FEE==null?"To be confirmed":money(DELIVERY_FEE)}</span></div><div><span>Total</span><b>${money(total()+(DELIVERY_FEE||0))}</b></div></div>
<h3>4. Payment</h3><label><input type="radio" name="pm" value="Cash on Delivery / Pay on Pickup" checked style="width:auto"> Cash on Delivery / Pay on Pickup</label><label><input type="radio" name="pm" disabled style="width:auto"> UPI (coming soon)</label><label><input type="radio" name="pm" disabled style="width:auto"> Online payment (coming soon)</label>
<div class="note">Placing your order opens WhatsApp with your order details ready to send to the bakery. Your order is confirmed once the bakery replies. Pay by cash on delivery or at pickup.</div><p><button class="btn">Place Order</button></p></form>`};
function dm(){$("#addr").style.display=document.querySelector("[name=dm]:checked").value=="Home Delivery"?"":"none"}
function place(e){e.preventDefault();const v=id=>$("#"+id).value.trim(),home=document.querySelector("[name=dm]:checked").value=="Home Delivery";let ok=true;
const chk=(id,bad,m)=>{$("#"+id).textContent=bad?m:"";if(bad)ok=false};
chk("e1",v("k1").length<2,"Please enter your name.");chk("e2",!/^[6-9]\d{9}$/.test(v("k2").replace(/[\s-]/g,"")),"Enter a valid 10-digit mobile number.");
chk("e3",home&&(!v("a1")||!v("a2")||!v("a3")||!v("a4")||!/^\d{6}$/.test(v("a5"))),"Please complete the address with a 6-digit pincode.");
if(!ok)return false;
const o={ref:"SC-"+Date.now().toString(36).toUpperCase(),name:v("k1"),mode:document.querySelector("[name=dm]:checked").value,pay:document.querySelector("[name=pm]:checked").value,
items:cart.map(c=>({n:lineName(c),q:c.q})),total:total(),status:"Awaiting confirmation",wa:waLink(cartMsg(v("k1"),(home?"Home delivery: "+[v("a1"),v("a2"),v("a3"),v("a4"),v("a5")].filter(Boolean).join(", "):"Store pickup")+"\nPhone: "+v("k2")+(v("a6")?"\nInstructions: "+v("a6"):"")))};
window.open(o.wa,"_blank","noopener");
store.set("sc_order",o);cart=[];saveCart();location.hash="done";return false}
V.done=()=>{const o=store.get("sc_order");if(!o)return `<h1>No order yet</h1><a class="btn" href="#menu">Explore Our Menu</a>`;
return `<h1>Your Sweet Order Is In!</h1><div class="sum"><div><span>Order reference</span><b>${esc(o.ref)}</b></div><div><span>Name</span><span>${esc(o.name)}</span></div><div><span>Method</span><span>${esc(o.mode)}</span></div><div><span>Status</span><span>${o.status}</span></div><div><span>Total</span><b>${money(o.total)}</b></div><hr>${o.items.map(i=>`<div><span>${esc(i.n)}</span><span>× ${i.q}</span></div>`).join("")}</div><div class="note">Your order is ready to send. If WhatsApp didn’t open, tap the button below. The bakery confirms your order once they reply.</div><div class="row"><a class="btn" target="_blank" rel="noopener" href="${esc(o.wa||"#")}">Send order on WhatsApp</a><a class="btn alt" href="#menu">Continue Shopping</a><button class="btn alt" onclick="window.scrollTo({top:0,behavior:'smooth'})">View Order Summary</button></div>`};
/* ===== ROUTER ===== */
function render(){let h=location.hash.slice(1)||"home",html;
if(h.startsWith("item-"))html=V.item(h.slice(5));
else if(h.startsWith("menu-")){const c=CATS.find(c=>slug(c[0])==h.slice(5));MC=c?c[0]:"All";html=V.menu()}
else html=(V[h]||V.home)();
app.innerHTML=html;document.title=(h=="home"?"":h.replace(/-/g," ")+" – ")+"Sugarcloud Bakery";
document.querySelectorAll("#links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+h));$("#links").classList.remove("open");
if(h=="menu"||h.startsWith("menu-")){V_upd();$("#q").oninput=e=>{MQ=e.target.value;V_upd()};$("#so").onchange=e=>{MS=e.target.value;V_upd()}}
window.scrollTo(0,0)}
addEventListener("click",e=>{const t=e.target.closest(".btn,button");if(!t||t.disabled||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const cs=["#F8C8D8","#F9E7A5","#E8DDF8","#FFD6C2","#51352D","#fff"];for(let i=0;i<24;i++){const s=document.createElement("i");s.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${4+Math.random()*3}px;height:${12+Math.random()*6}px;background:${cs[i%6]};pointer-events:none;z-index:99`;document.body.appendChild(s);const a=-Math.PI*(.05+Math.random()*.9),d=50+Math.random()*80;s.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+70}px) rotate(${Math.random()*540}deg)`,opacity:0}],{duration:900,easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish=()=>s.remove()}});
addEventListener("hashchange",render);saveCart();$("#wa").href=waLink("Hello Sugarcloud Bakery! I’d like to place an order.");render();