let basket = [];
let cancelledOrders = {};
const basketItems = document.getElementById("basketItems");
const totalPriceEl = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

// ---------- Basket

document.querySelectorAll(".addBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);

    const existing = basket.find(item => item.name === name);
    if (existing) {
      existing.qty++;
    } else {
      basket.push({ name, price, qty: 1 });
    }
    updateBasket();
  });
});

function updateBasket() {
  basketItems.innerHTML = "";
  let total = 0;

  basket.forEach(item => {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.classList.add("d-flex", "justify-content-between", "mb-1");
    row.innerHTML = `<span>${item.name} (x${item.qty})</span><strong>£${item.price * item.qty}</strong>`;
    basketItems.appendChild(row);
  });

  totalPriceEl.textContent = total;
  checkoutBtn.disabled = total === 0;
}

// ---------- Order tracking 

let orderNo = 0;

const orderBeingPrepared = (n) => new Promise(resolve => {
  setTimeout(() => {
    if (cancelledOrders[n]) return resolve(n);
    document.getElementById(`order-status-img-${n}`).src = "assets/process.png";
    document.getElementById(`order-status-text-${n}`).innerText = "Preparing your order";
    resolve(n);
  }, 2000);
});

const orderPrepared = (n) => new Promise(resolve => {
  setTimeout(() => {
    if (cancelledOrders[n]) return resolve(n);
    document.getElementById(`order-status-img-${n}`).src = "assets/positive-vote.png";
    document.getElementById(`order-status-text-${n}`).innerText = "Order ready";
    resolve(n);
  }, 3000);
});

const orderdelivery = (n) => new Promise(resolve => {
  setTimeout(() => {
    if (cancelledOrders[n]) return resolve(n);
    document.getElementById(`order-status-img-${n}`).src = "assets/fast-delivery.png";
    document.getElementById(`order-status-text-${n}`).innerText = "Order on its way";
    resolve(n);
  }, 3000);
});

const orderDelivered = (n) => new Promise(resolve => {
  setTimeout(() => {
    if (cancelledOrders[n]) return resolve(n);
    document.getElementById(`order-status-img-${n}`).src = "assets/check.png";
    document.getElementById(`order-status-text-${n}`).innerText = "Order delivered! enjoy";
    resolve(n);
  }, 4000);
});

/* --------------- Checkout ---------- */

checkoutBtn.addEventListener("click", () => {
  if (basket.length === 0) return;

  let orderTotal = 0;
  for (let i = 0; i < basket.length; i++) {
    orderTotal += basket[i].price * basket[i].qty;
  }

  placeOrder(orderTotal);
  basket = [];
  updateBasket();
});

/* --------------- Place order ---------- */

function placeOrder(orderTotal) {
  orderNo++;
  const currentOrderNo = orderNo; // freeze this order number
  createOrderCard(currentOrderNo, orderTotal);

  document.getElementById(`order-status-img-${currentOrderNo}`).src = "assets/like.png";
  document.getElementById(`order-status-text-${currentOrderNo}`).innerText = "Order confirmed";

  orderBeingPrepared(currentOrderNo)
    .then(orderPrepared)
    .then(orderDelivered)
    .then((finalOrderNo) => {
      const btn = document.getElementById(`cancel-btn-${finalOrderNo}`);
      if (btn) {
        btn.disabled = true;
        btn.classList.remove("btn-danger");
        btn.classList.add("btn-secondary");
        btn.innerText = "Completed";
      }
      console.log("Order finished:", finalOrderNo);
    });
}

/* ------------- Create order card ---------- */

function createOrderCard(n, orderTotal) {
  const orderList = document.getElementById("order-list");

  const colDiv = document.createElement("div");
  colDiv.classList.add("col-md-4", "mt-3");

  const cardDiv = document.createElement("div");
  cardDiv.classList.add("card", "text-center", "p-2");

  const header = document.createElement("div");
  header.classList.add("card-header");
  header.innerText = `Order ID: 2026050000${n}`;

  const body = document.createElement("div");
  body.classList.add("card-body");

  const img = document.createElement("img");
  img.id = `order-status-img-${n}`;
  img.src = "assets/like.png";
  img.classList.add("mb-2");
  img.style.width = "100px"

  const status = document.createElement("p");
  status.id = `order-status-text-${n}`;
  status.innerText = "Order confirmed";

  const totalText = document.createElement("p");
  totalText.classList.add("fw-bold");
  totalText.innerText = `Total: £${orderTotal}`;

  const cancelBtn = document.createElement("button");
  cancelBtn.classList.add("btn", "btn-danger", "w-100", "mt-2");
  cancelBtn.id = `cancel-btn-${n}`;
  cancelBtn.innerText = "Cancel Order";
  cancelBtn.addEventListener("click", () => cancelOrder(n));

  body.appendChild(img);
  body.appendChild(status);
  body.appendChild(totalText);
  body.appendChild(cancelBtn);

  const footer = document.createElement("div");
  footer.classList.add("card-footer", "text-body-secondary");
  footer.innerText = new Date().toLocaleString();

  cardDiv.appendChild(header);
  cardDiv.appendChild(body);
  cardDiv.appendChild(footer);

  colDiv.appendChild(cardDiv);
  orderList.appendChild(colDiv);
}

//--------------Cancel 

function cancelOrder(n) {
  cancelledOrders[n] = true;
  document.getElementById(`order-status-img-${n}`).src = "assets/cancelled.png";
  document.getElementById(`order-status-text-${n}`).innerText = "Order cancelled";

  const btn = document.getElementById(`cancel-btn-${n}`);
  if (btn) {
    btn.disabled = true;
    btn.classList.remove("btn-danger");
    btn.classList.add("btn-secondary");
    btn.innerText = "Cancelled";
  }

  console.log("Order cancelled:", n);
}