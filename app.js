
const PRODUCTS = [
{id:"mustard-oil-1l",name:"Mustard Oil",hindi:"सरसों का तेल",category:"Oils",size:"1 L",price:249,desc:"DUBEY & SUN mustard oil",image:"assets/mustard-oil-trio.webp"},
{id:"mustard-oil-2l",name:"Mustard Oil",hindi:"सरसों का तेल",category:"Oils",size:"2 L",price:479,desc:"DUBEY & SUN mustard oil",image:"assets/mustard-oil-trio.webp"},
{id:"mustard-oil-5l",name:"Mustard Oil",hindi:"सरसों का तेल",category:"Oils",size:"5 L",price:1149,desc:"DUBEY & SUN mustard oil",image:"assets/mustard-oil-trio.webp"},

{id:"onion-powder",name:"Onion Powder",hindi:"प्याज पाउडर",category:"Spices",size:"200 g",price:150,desc:"DUBEY & SUN onion powder",image:"assets/onion-powder.webp"},
{id:"garlic-powder",name:"Garlic Powder",hindi:"लहसुन पाउडर",category:"Spices",size:"200 g",price:250,desc:"DUBEY & SUN garlic powder",image:"assets/garlic-powder.webp"},
{id:"ginger-powder",name:"Ginger Powder",hindi:"अदरक पाउडर",category:"Spices",size:"200 g",price:229,desc:"DUBEY & SUN ginger powder",image:"assets/ginger-powder.webp"},
{id:"red-chilli-200g",name:"Red Chilli Powder",hindi:"लाल मिर्च पाउडर",category:"Spices",size:"200 g",price:99,desc:"DUBEY & SUN red chilli powder",image:"assets/red-chilli-200g.jpg"},
{id:"turmeric-200g",name:"Turmeric Powder",hindi:"हल्दी पाउडर",category:"Spices",size:"200 g",price:159,desc:"DUBEY & SUN turmeric powder",image:"assets/turmeric.jpg"},
{id:"coriander",name:"Coriander Powder",hindi:"धनिया पाउडर",category:"Spices",size:"200 g",price:129,desc:"DUBEY & SUN coriander powder",image:"assets/coriander-powder.webp"},
{id:"cumin",name:"Cumin Powder",hindi:"जीरा पाउडर",category:"Spices",size:"200 g",price:229,desc:"DUBEY & SUN cumin powder",image:"assets/cumin-powder.webp"},
{id:"black-pepper",name:"Black Pepper Powder",hindi:"काली मिर्च पाउडर",category:"Spices",size:"200 g",price:249,desc:"DUBEY & SUN black pepper powder",image:"assets/black-pepper.webp"},
{id:"garam-masala",name:"Garam Masala",hindi:"गरम मसाला",category:"Spices",size:"200 g",price:449,desc:"DUBEY & SUN garam masala",image:"assets/garam-masala.webp"},
{id:"amchur",name:"Amchur Powder",hindi:"अमचूर पाउडर",category:"Spices",size:"200 g",price:99,desc:"DUBEY & SUN amchur powder",image:"assets/amchur.webp"},

{id:"arhar-dal",name:"Arhar Dal",hindi:"अरहर दाल",category:"Pulses",size:"1 kg",price:189,desc:"DUBEY & SUN arhar dal",image:"assets/arhar-dal.webp"},
{id:"masoor-dal",name:"Masoor Dal",hindi:"मसूर दाल",category:"Pulses",size:"1 kg",price:139,desc:"DUBEY & SUN masoor dal",image:"assets/masoor-dal.webp"},
{id:"moong-dal",name:"Moong Dal",hindi:"मूंग दाल",category:"Pulses",size:"1 kg",price:159,desc:"DUBEY & SUN moong dal",image:"assets/moong-dal.webp"},
{id:"chana-dal",name:"Chana Dal",hindi:"चना दाल",category:"Pulses",size:"1 kg",price:119,desc:"DUBEY & SUN chana dal",image:"assets/chana-dal.webp"},
{id:"premium-rice",name:"Basmati Rice",hindi:"बासमती चावल",category:"Grains",size:"5 kg",price:399,desc:"DUBEY & SUN basmati rice",image:"assets/premium-rice.jpg"},

{id:"disposable-plates",name:"Disposable Plates",hindi:"डिस्पोजेबल प्लेट",category:"Daily Essentials",size:"5 Pieces",price:20,desc:"DUBEY & SUN disposable plates",image:"assets/disposable.jpg"},
{id:"disposable-cups",name:"Disposable Cups",hindi:"डिस्पोजेबल कप",category:"Daily Essentials",size:"5 Pieces",price:15,desc:"DUBEY & SUN disposable cups",image:"assets/disposable.jpg"}
];

let cart = {};
try {
  cart = JSON.parse(localStorage.getItem('ds-cart') || '{}') || {};
} catch (_) {
  cart = {};
}

if (!cart || typeof cart !== 'object' || Array.isArray(cart)) cart = {};

cart = Object.fromEntries(
  Object.entries(cart)
    .filter(([id,q]) => PRODUCTS.some(p => p.id === id) && Number.isFinite(Number(q)) && Number(q) > 0)
    .map(([id,q]) => [id, Math.floor(Number(q))])
);

let category = 'All';
const $ = s => document.querySelector(s);
const money = n => Number(n) > 0 ? '₹' + Number(n).toLocaleString('en-IN') : 'Price on enquiry';

function render() {
  const q = $('#search').value.toLowerCase();

  const list = PRODUCTS.filter(p =>
    (category === 'All' || p.category === category) &&
    (`${p.name} ${p.hindi} ${p.category}`).toLowerCase().includes(q)
  );

  $('#productGrid').innerHTML = list.map(p => `
    <article class="product">
      <span class="tag">${p.category.toUpperCase()}</span>
      <img class="product-photo" data-view="${p.id}" src="${p.image}" alt="DUBEY & SUN ${p.name} packaging" loading="lazy">
      <h3>${p.name}</h3>
      <div class="hindi">${p.hindi} · ${p.size}</div>
      <div class="meta">
        <span class="price">${money(p.price)}</span>
        <button class="add" data-add="${p.id}">ADD TO BAG +</button>
      </div>
    </article>
  `).join('') || '<p>No matching products. Try another search.</p>';

  document.querySelectorAll('[data-add]').forEach(b => {
    b.onclick = () => add(b.dataset.add);
  });

  document.querySelectorAll('.product-photo').forEach(img => {
    img.onerror = () => {
      img.alt = 'Product image unavailable';
      img.style.background = '#eee8da';
      img.style.objectFit = 'contain';
    };
  });
}

let shelfTimer = null;

function startProductShelf() {
  const shelf = $('#productGrid');
  if (!shelf) return;

  if (shelfTimer) clearInterval(shelfTimer);

  shelfTimer = setInterval(() => {
    if (document.hidden || shelf.matches(':hover') || shelf.contains(document.activeElement)) return;

    const first = shelf.querySelector('.product');
    if (!first) return;

    const step = first.getBoundingClientRect().width + 22;

    if (shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - step / 2) {
      shelf.scrollTo({left:0, behavior:'smooth'});
    } else {
      shelf.scrollBy({left:step, behavior:'smooth'});
    }
  }, 3200);
}

function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  save();
  toast('Added to your bag');
}

function save() {
  localStorage.setItem('ds-cart', JSON.stringify(cart));
  $('#cartCount').textContent = Object.values(cart).reduce((a,b) => a+b, 0);
  renderCart();
}

function renderCart() {
  let entries = Object.entries(cart).filter(([id,q]) => q > 0);

  $('#cartItems').innerHTML = entries.length ? entries.map(([id,q]) => {
    let p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';

    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <b>${p.name}</b>
          <small>${p.size} · ${money(p.price)}</small>
          <div class="qty">
            <button data-dec="${id}">−</button>
            ${q}
            <button data-inc="${id}">+</button>
          </div>
        </div>
        <strong>${money(p.price*q)}</strong>
      </div>
    `;
  }).join('') : '<p class="muted">Your bag is empty. Explore the collection to add products.</p>';

  let total = entries.reduce((s,[id,q]) => {
    let p = PRODUCTS.find(x => x.id === id);
    return s + (p ? Number(p.price || 0) * q : 0);
  }, 0);

  $('#subtotal').textContent = money(total);

  document.querySelectorAll('[data-dec]').forEach(b => {
    b.onclick = () => {
      cart[b.dataset.dec]--;
      if (cart[b.dataset.dec] <= 0) delete cart[b.dataset.dec];
      save();
    };
  });

  document.querySelectorAll('[data-inc]').forEach(b => {
    b.onclick = () => {
      cart[b.dataset.inc]++;
      save();
    };
  });
}

function drawer(open) {
  $('#cartDrawer').classList.toggle('open', open);
  $('#overlay').classList.toggle('show', open);
}

function toast(t) {
  $('#toast').textContent = t;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2100);
}

$('#filters').onclick = e => {
  let b = e.target.closest('[data-cat]');
  if (!b) return;

  category = b.dataset.cat;
  document.querySelectorAll('.filter').forEach(x => {
    x.classList.toggle('active', x === b);
  });

  render();
  $('#productGrid').scrollTo({left:0, behavior:'smooth'});
};

$('#search').oninput = () => {
  render();
  $('#productGrid').scrollTo({left:0, behavior:'smooth'});
};

$('#cartOpen').onclick = () => drawer(true);
$('#overlay').onclick = () => drawer(false);

document.querySelectorAll('[data-close]').forEach(b => {
  b.onclick = () => {
    drawer(false);
    $('#accountModal').classList.remove('show');
  };
});

$('#accountBtn').onclick = () => $('#accountModal').classList.add('show');

$('#saveAccount').onclick = () => {
  let n = $('#customerName').value.trim();
  let e = $('#customerEmail').value.trim();

  if (!n || !e.includes('@')) {
    $('#accountMessage').textContent = 'Please enter your name and a valid email.';
    return;
  }

  localStorage.setItem('ds-demo-customer', JSON.stringify({name:n,email:e}));
  $('#accountMessage').textContent = 'Demo profile saved on this device.';
};

$('#orderBtn').onclick = () => {
  let lines = Object.entries(cart).filter(([id,q]) => q > 0).map(([id,q]) => {
    let p = PRODUCTS.find(x => x.id === id);
    return `${p.name} (${p.size}) x ${q} = ${money(p.price*q)}`;
  });

  if (!lines.length) {
    toast('Your bag is empty');
    return;
  }

  let total = Object.entries(cart).reduce((s,[id,q]) => {
    let p = PRODUCTS.find(x => x.id === id);
    return s + (p ? Number(p.price || 0) * q : 0);
  }, 0);

  let msg = encodeURIComponent(
    'Hello DUBEY & SUN, I would like to enquire about this order:\n' +
    lines.join('\n') +
    '\nSubtotal: ' + money(total) +
    '\nPlease confirm availability and delivery.'
  );

  window.open('https://wa.me/?text=' + msg, '_blank');
};

$('#menuBtn').onclick = () => $('.header').classList.toggle('navopen');
$('#year').textContent = new Date().getFullYear();

render();
save();
startProductShelf();
