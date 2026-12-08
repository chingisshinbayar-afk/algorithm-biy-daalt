// ===== 1. ӨГӨГДӨЛ (const) =====
// const – дахин оноож болохгүй. Барааны массив өөрчлөгдөхгүй тул const.
const products = [
  { id: 1, name: "Талх", price: 2500, category: "Хүнс", emoji: "🍞" },
  { id: 2, name: "Сүү", price: 3200, category: "Сүүн бүтээгдэхүүн", emoji: "🥛" },
  { id: 3, name: "Алим", price: 1500, category: "Жимс", emoji: "🍎" },
  { id: 4, name: "Өндөг", price: 600, category: "Хүнс", emoji: "🥚" },
  { id: 5, name: "Бяслаг", price: 8900, category: "Сүүн бүтээгдэхүүн", emoji: "🧀" },
  { id: 6, name: "Банана", price: 4500, category: "Жимс", emoji: "🍌" }
];

// Сагс – const массив. Массивыг дахин оноохгүй ч push/splice хийж болно.
const cart = [];

// Талбаруудын монгол нэр (for...in-д ашиглана)
const labels = {
  id: "Дугаар",
  name: "Нэр",
  price: "Үнэ",
  category: "Ангилал",
  emoji: "Зураг"
};

// ===== 2. ӨӨРЧЛӨГДӨХ ХУВЬСАГЧ (let) =====
let total = 0;       // нийт дүн – бараа нэмэх бүрт өөрчлөгдөнө
let itemCount = 0;   // сагсан дахь барааны тоо


// ===== 3. ТУСЛАХ ФУНКЦ =====
// Тоог мөнгөн дүн хэлбэрт оруулна: 12500 -> "12,500₮"
function formatPrice(amount) {
  return amount.toLocaleString("en-US") + "₮";
}


// ===== 4. БАРААНЫ ЖАГСААЛТ ҮҮСГЭХ (forEach) =====
function renderProducts(list) {
  const ul = document.getElementById("product-list");
  ul.innerHTML = "";

  list.forEach(function (product) {
    const li = document.createElement("li");
    li.className = "product";
    li.innerHTML =
      '<div class="emoji">' + product.emoji + '</div>' +
      '<div class="name">' + product.name + '</div>' +
      '<div class="price">' + formatPrice(product.price) + '</div>' +
      '<button class="btn small" onclick="addToCart(' + product.id + ')">Сагсанд нэмэх</button> ' +
      '<button class="btn small light" onclick="showDetails(' + product.id + ')">Дэлгэрэнгүй</button>';
    ul.appendChild(li);
  });
}


// ===== 5. БАРАА ХАЙХ (for) =====
// id-аар нь барааг энгийн for давталтаар хайна
function findProduct(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}


// ===== 6. САГСАНД НЭМЭХ (onclick event) =====
function addToCart(id) {
  const product = findProduct(id);
  let found = false;

  // Сагсанд аль хэдийн байгаа эсэхийг for...of-оор шалгана
  for (const item of cart) {
    if (item.id === id) {
      item.qty++;
      found = true;
    }
  }

  if (!found) {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }

  renderCart();
  showMessage('"' + product.name + '" сагсанд нэмэгдлээ ✔');
}


// ===== 7. САГСНААС ХАСАХ (for + splice) =====
function removeFromCart(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);   // i-р байрлалаас 1 элемент устгана
      break;
    }
  }
  renderCart();
  showMessage("Бараа сагснаас хасагдлаа");
}


// ===== 8. САГС ХАРУУЛАХ (for...of) =====
function renderCart() {
  const ul = document.getElementById("cart-list");
  ul.innerHTML = "";

  if (cart.length === 0) {
    ul.innerHTML = '<li class="empty">Сагс хоосон байна</li>';
  }

  for (const item of cart) {
    const li = document.createElement("li");
    li.innerHTML =
      '<span>' + item.name + ' × ' + item.qty + '</span>' +
      '<span>' + formatPrice(item.price * item.qty) +
      ' <button class="btn red" onclick="removeFromCart(' + item.id + ')">✕</button></span>';
    ul.appendChild(li);
  }

  calculateTotal();
  document.getElementById("total").textContent = formatPrice(total);
  document.getElementById("cart-count").textContent = itemCount;
}


// ===== 9. НИЙТ ДҮН ТООЦООЛОХ (forEach + let) =====
function calculateTotal() {
  total = 0;
  itemCount = 0;
  cart.forEach(function (item) {
    total += item.price * item.qty;
    itemCount += item.qty;
  });
  return total;
}


// ===== 10. ДЭЛГЭРЭНГҮЙ ХАРУУЛАХ (for...in) =====
// Объектын бүх түлхүүр (key) ба утгыг for...in-ээр гаргана
function showDetails(id) {
  const product = findProduct(id);
  const table = document.getElementById("details-table");
  let rows = "";

  for (const key in product) {
    let value = product[key];
    if (key === "price") {
      value = formatPrice(value);
    }
    rows += "<tr><td>" + labels[key] + "</td><td>" + value + "</td></tr>";
  }

  table.innerHTML = rows;
  document.getElementById("details").classList.remove("hidden");
}

function closeDetails() {
  document.getElementById("details").classList.add("hidden");
}


// ===== 11. ХАЙЛТ (oninput event + forEach) =====
function searchProducts() {
  const text = document.getElementById("search").value.toLowerCase();
  const result = [];

  products.forEach(function (product) {
    if (product.name.toLowerCase().includes(text)) {
      result.push(product);
    }
  });

  renderProducts(result);
}


// ===== 12. САГС ХООСЛОХ, ЗАХИАЛАХ =====
function clearCart() {
  cart.length = 0;   // const массивыг хоосолно (дахин оноохгүй)
  renderCart();
  showMessage("Сагс хоосорлоо");
}

function checkout() {
  if (cart.length === 0) {
    alert("Сагс хоосон байна!");
    return;
  }
  alert("Захиалга амжилттай!\nНийт: " + itemCount + " бараа\nТөлөх дүн: " + formatPrice(total));
  clearCart();
}

function showMessage(text) {
  document.getElementById("message").textContent = text;
}


// ===== 13. ЭХЛҮҮЛЭХ (onload event + addEventListener) =====
function init() {
  renderProducts(products);
  renderCart();
  // addEventListener ашиглан click event холбоно
  document.getElementById("clear-btn").addEventListener("click", clearCart);
}
