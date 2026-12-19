
const PRODUCTS = [
  // MUSTARD OIL
  {id:"mustard-oil-1l",name:"Mustard Oil",hindi:"सरसों का तेल",category:"Oils",size:"1 L",price:249,desc:"DUBEY & SON mustard oil",image:"assets/mustard-oil-trio.webp"},
  {id:"mustard-oil-2l",name:"Mustard Oil",hindi:"सरसों का तेल",category:"Oils",size:"2 L",price:479,desc:"DUBEY & SON mustard oil",image:"assets/mustard-oil-trio.webp"},
  {id:"mustard-oil-5l",name:"Mustard Oil",hindi:"सरसों का तेल",category:"Oils",size:"5 L",price:1149,desc:"DUBEY & SON mustard oil",image:"assets/mustard-oil-trio.webp"},

  // SPICES
  {id:"onion-powder",name:"Onion Powder",hindi:"प्याज पाउडर",category:"Spices",size:"200 g",price:150,desc:"DUBEY & SON onion powder",image:"assets/onion-powder.webp"},
  {id:"garlic-powder",name:"Garlic Powder",hindi:"लहसुन पाउडर",category:"Spices",size:"200 g",price:250,desc:"DUBEY & SON garlic powder",image:"assets/garlic-powder.webp"},
  {id:"ginger-powder",name:"Ginger Powder",hindi:"अदरक पाउडर",category:"Spices",size:"200 g",price:229,desc:"DUBEY & SON ginger powder",image:"assets/ginger-powder.webp"},
  {id:"red-chilli-200g",name:"Red Chilli Powder",hindi:"लाल मिर्च पाउडर",category:"Spices",size:"200 g",price:99,desc:"DUBEY & SON red chilli powder",image:"assets/red-chilli-powder-200g.webp"},
  {id:"turmeric-200g",name:"Turmeric Powder",hindi:"हल्दी पाउडर",category:"Spices",size:"200 g",price:159,desc:"DUBEY & SON turmeric powder",image:"assets/turmeric-powder-200g.webp"},
  {id:"coriander",name:"Coriander Powder",hindi:"धनिया पाउडर",category:"Spices",size:"200 g",price:129,desc:"DUBEY & SON coriander powder",image:"assets/coriander-powder.webp"},
  {id:"cumin",name:"Cumin Powder",hindi:"जीरा पाउडर",category:"Spices",size:"200 g",price:229,desc:"DUBEY & SON cumin powder",image:"assets/cumin-powder.webp"},
  {id:"black-pepper",name:"Black Pepper Powder",hindi:"काली मिर्च पाउडर",category:"Spices",size:"200 g",price:249,desc:"DUBEY & SON black pepper powder",image:"assets/black-pepper.webp"},
  {id:"garam-masala",name:"Garam Masala",hindi:"गरम मसाला",category:"Spices",size:"200 g",price:449,desc:"DUBEY & SON garam masala",image:"assets/garam-masala.webp"},
  {id:"amchur",name:"Amchur Powder",hindi:"अमचूर पाउडर",category:"Spices",size:"200 g",price:99,desc:"DUBEY & SON amchur powder",image:"assets/amchur.webp"},

  // PULSES
  {id:"arhar-dal",name:"Arhar Dal",hindi:"अरहर दाल",category:"Pulses",size:"1 kg",price:189,desc:"DUBEY & SON arhar dal",image:"assets/arhar-dal.webp"},
  {id:"masoor-dal",name:"Masoor Dal",hindi:"मसूर दाल",category:"Pulses",size:"1 kg",price:139,desc:"DUBEY & SON masoor dal",image:"assets/masoor-dal.webp"},
  {id:"moong-dal",name:"Moong Dal",hindi:"मूंग दाल",category:"Pulses",size:"1 kg",price:159,desc:"DUBEY & SON moong dal",image:"assets/moong-dal.webp"},
  {id:"chana-dal",name:"Chana Dal",hindi:"चना दाल",category:"Pulses",size:"1 kg",price:119,desc:"DUBEY & SON chana dal",image:"assets/chana-dal.webp"},

  // GRAINS
  {id:"premium-rice",name:"Basmati Rice",hindi:"बासमती चावल",category:"Grains",size:"5 kg",price:399,desc:"DUBEY & SON basmati rice",image:"assets/premium-rice.jpg"},

  // DAILY ESSENTIALS
  {id:"disposable-plates",name:"Disposable Plates",hindi:"डिस्पोजेबल प्लेट",category:"Daily Essentials",size:"5 Pieces",price:20,desc:"DUBEY & SON disposable plates",image:"assets/disposable.jpg"},
  {id:"disposable-cups",name:"Disposable Cups",hindi:"डिस्पोजेबल कप",category:"Daily Essentials",size:"5 Pieces",price:15,desc:"DUBEY & SON disposable cups",image:"assets/disposable.jpg"}
];

let cart = {};

try {
  cart = JSON.parse(localStorage.getItem("ds-cart") || "{}") || {};
} catch (_) {
  cart = {};
}

if (!cart || typeof cart !== "object" || Array.isArray(cart)) cart = {};

cart = Object.fromEntries(
  Object.entries(cart)
    .filter(([id,q]) => PRODUCTS.some(p => p.id === id) && Number.isFinite(Number(q)) && Number(q) > 0)
    .map(([id,q]) => [id, Math.floor(Number(q))])
);

let category = "All";

const $ = selector => document.querySelector(selector);

const money = amount =>
  Number(amount) > 0
    ? "₹" + Number(amount).toLocaleString("en-IN")
    : "Price on enquiry";

function render() {
  const searchBox = $("#search");
  const grid = $("#productGrid");

  if (!searchBox || !grid) return;

  const query = searchBox.value.toLowerCase();

  const list = PRODUCTS.filter(product =>
    (category === "All" || product.category === category) &&
    (`${product.name} ${product.hindi} ${product.category}`)
      .toLowerCase()
      .includes(query)
  );

  grid.innerHTML = list.map(product => `
    <article class="product">
      <span class="tag">${product.category.toUpperCase()}</span>
      <img
        class="product-photo"
        data-view="${product.id}"
        src="${product.image}"
        alt="DUBEY & SON ${product.name} packaging"
        loading="lazy"
      >
      <h3>${product.name}</h3>
      <div class="hindi">${product.hindi} · ${product.size}</div>
      <div class="meta">
        <span class="price">${money(product.price)}</span>
        <button class="add" data-add="${product.id}">ADD TO BAG +</button>
      </div>
    </article>
  `).join("") || "<p>No matching products. Try another search.</p>";

  grid.querySelectorAll("[data-add]").forEach(button => {
    button.onclick = () => add(button.dataset.add);
  });

  grid.querySelectorAll(".product-photo").forEach(img => {
    img.onerror = () => {
      img.alt = "Product image unavailable: " + img.alt;
      img.style.background = "#eee8da";
      img.style.objectFit = "contain";
    };
  });
}

let shelfTimer = null;

function startProductShelf() {
  const shelf = $("#productGrid");
  if (!shelf) return;

  if (shelfTimer) clearInterval(shelfTimer);

  shelfTimer = setInterval(() => {
    if (
      document.hidden ||
      shelf.matches(":hover") ||
      shelf.contains(document.activeElement)
    ) return;

    const first = shelf.querySelector(".product");
    if (!first) return;

    const step = first.getBoundingClientRect().width + 22;

    if (shelf.scrollLeft + shelf.clientWidth >= shelf.scrollWidth - step / 2) {
      shelf.scrollTo({left:0,behavior:"smooth"});
    } else {
      shelf.scrollBy({left:step,behavior:"smooth"});
    }
  }, 3200);
}

function add(id) {
  cart[id] = (cart[id] || 0) + 1;
  save();
  toast("Added to your bag");
}

function save() {
  localStorage.setItem("ds-cart", JSON.stringify(cart));

  const count = $("#cartCount");
  if (count) {
    count.textContent = Object.values(cart).reduce((a,b) => a+b, 0);
  }

  renderCart();
}

function renderCart() {
  const cartItems = $("#cartItems");
  const subtotal = $("#subtotal");

  if (!cartItems || !subtotal) return;

  const entries = Object.entries(cart).filter(([id,q]) => q > 0);

  cartItems.innerHTML = entries.length
    ? entries.map(([id,q]) => {
        const product = PRODUCTS.find(item => item.id === id);
        if (!product) return "";

        return `
          <div class="cart-row">
            <img src="${product.image}" alt="${product.name}">
            <div>
              <b>${product.name}</b>
              <small>${product.size} · ${money(product.price)}</small>
              <div class="qty">
                <button data-dec="${id}">−</button>
                ${q}
                <button data-inc="${id}">+</button>
              </div>
            </div>
            <strong>${money(product.price * q)}</strong>
          </div>
        `;
      }).join("")
    : '<p class="muted">Your bag is empty. Explore the collection to add products.</p>';

  const total = entries.reduce((sum,[id,q]) => {
    const product = PRODUCTS.find(item => item.id === id);
    return sum + (product ? Number(product.price || 0) * q : 0);
  }, 0);

  subtotal.textContent = money(total);

  cartItems.querySelectorAll("[data-dec]").forEach(button => {
    button.onclick = () => {
      const id = button.dataset.dec;
      cart[id]--;

      if (cart[id] <= 0) delete cart[id];

      save();
    };
  });

  cartItems.querySelectorAll("[data-inc]").forEach(button => {
    button.onclick = () => {
      const id = button.dataset.inc;
      cart[id]++;
      save();
    };
  });
}

function drawer(open) {
  $("#cartDrawer")?.classList.toggle("open", open);
  $("#overlay")?.classList.toggle("show", open);
}

function toast(message) {
  const element = $("#toast");
  if (!element) return;

  element.textContent = message;
  element.classList.add("show");

  setTimeout(() => element.classList.remove("show"), 2100);
}

$("#filters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-cat]");
  if (!button) return;

  category = button.dataset.cat;

  document.querySelectorAll(".filter").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  render();
  $("#productGrid")?.scrollTo({left:0,behavior:"smooth"});
});

$("#search")?.addEventListener("input", () => {
  render();
  $("#productGrid")?.scrollTo({left:0,behavior:"smooth"});
});

$("#cartOpen")?.addEventListener("click", () => drawer(true));
$("#overlay")?.addEventListener("click", () => drawer(false));

document.querySelectorAll("[data-close]").forEach(button => {
  button.onclick = () => {
    drawer(false);
    $("#accountModal")?.classList.remove("show");
  };
});

$("#accountBtn")?.addEventListener("click", () => {
  $("#accountModal")?.classList.add("show");
});

$("#saveAccount")?.addEventListener("click", () => {
  const name = $("#customerName")?.value.trim() || "";
  const email = $("#customerEmail")?.value.trim() || "";
  const message = $("#accountMessage");

  if (!name || !email.includes("@")) {
    if (message) message.textContent = "Please enter your name and a valid email.";
    return;
  }

  localStorage.setItem(
    "ds-demo-customer",
    JSON.stringify({name,email})
  );

  if (message) message.textContent = "Demo profile saved on this device.";
});

$("#orderBtn")?.addEventListener("click", () => {
  const entries = Object.entries(cart).filter(([id,q]) => q > 0);

  if (!entries.length) {
    toast("Your bag is empty");
    return;
  }

  const lines = entries.map(([id,q]) => {
    const product = PRODUCTS.find(item => item.id === id);
    return `${product.name} (${product.size}) x ${q} = ${money(product.price * q)}`;
  });

  const total = entries.reduce((sum,[id,q]) => {
    const product = PRODUCTS.find(item => item.id === id);
    return sum + (product ? Number(product.price || 0) * q : 0);
  }, 0);

  const message = encodeURIComponent(
    "Hello DUBEY & SON, I would like to enquire about this order:\n" +
    lines.join("\n") +
    "\nSubtotal: " + money(total) +
    "\nPlease confirm availability and delivery."
  );

  window.open("https://wa.me/?text=" + message, "_blank");
});

$("#menuBtn")?.addEventListener("click", () => {
  $(".header")?.classList.toggle("navopen");
});

const year = $("#year");
if (year) year.textContent = new Date().getFullYear();

render();
save();
startProductShelf();
