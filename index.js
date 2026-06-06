    let basket = [];
let cancelledOrders = {};
  const basketItems = document.getElementById("basketItems");
const totalPriceEl = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

document.querySelectorAll(".addBtn").forEach(btn => {
  btn.addEventListener("click", () => {
  const name = btn.dataset.name;
    const price = Number(btn.dataset.price);

    const existing = basket.find(item => item.name === name);

    if (existing) {
      existing.qty++;
    }   else {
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
    row.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2");

    row.innerHTML = `
      <span>${item.name} (x${item.qty})</span>
      <strong>£${item.price * item.qty}</strong>
    `;

    basketItems.appendChild(row);
  });

  totalPriceEl.textContent = total;
  checkoutBtn.disabled = total === 0;
}

/* ---------------- ORDER TRACKING SYSTEM ---------------- */

let orderNo = 0;

const orderBeingPrepared = (orderNo) => new Promise(resolve => {
  setTimeout(() => {
     if (cancelledOrders[orderNo]) return resolve(orderNo);
    document.getElementById(`order-status-img-${orderNo}`).src = "./assets/process.png";
  document.getElementById(`order-status-text-${orderNo}`).innerText = 'Preparing  your order';
    resolve(orderNo);
  }, 2000);
});

const orderPrepared = (orderNo) => new Promise(resolve => {
  setTimeout(() => {
     if (cancelledOrders[orderNo]) return resolve(orderNo);
    document.getElementById(`order-status-img-${orderNo}`).src = './assets/like.png';
    document.getElementById(`order-status-text-${orderNo}`).innerText = 'Order ready';
    resolve(orderNo);
  }, 10000);
});

const orderHandedOver = (orderNo) => new Promise(resolve => {
  setTimeout(() => {
     if (cancelledOrders[orderNo]) return resolve(orderNo);
    document.getElementById(`order-status-img-${orderNo}`).src = './assets/positive-vote.png';
    document.getElementById(`order-status-text-${orderNo}`).innerText = 'Handed to the driver';
    resolve(orderNo);
  }, 5000);
});

const orderOnTheWay = (orderNo) => new Promise(resolve => {
  setTimeout(() => {
     if (cancelledOrders[orderNo]) return resolve(orderNo);
    document.getElementById(`order-status-img-${orderNo}`).src = './assets/fast-delivery.png';
    document.getElementById(`order-status-text-${orderNo}`).innerText = 'Order is on the way';
    resolve(orderNo);
  }, 3000);
});

const orderReachedDestination = (orderNo) => new Promise(resolve => {
  setTimeout(() => {
     if (cancelledOrders[orderNo]) return resolve(orderNo);
    document.getElementById(`order-status-img-${orderNo}`).src = 'assets/like.png';
    document.getElementById(`order-status-text-${orderNo}`).innerText = 'Order has reached your destination';
    resolve(orderNo);
  }, 8000);
});

const orderDelivered = (orderNo) => new Promise(resolve => {
  setTimeout(() => {
     if (cancelledOrders[orderNo]) return resolve(orderNo);
    document.getElementById(`order-status-img-${orderNo}`).src = 'assets/check.png';
    document.getElementById(`order-status-text-${orderNo}`).innerText = 'Order delivered to you!Enjoy';
    resolve(orderNo);
  }, 4000);
});

checkoutBtn.addEventListener("click", () => {
  if (basket.length === 0) return;

  placeOrder();
  basket = [];
  updateBasket();
});

function placeOrder() {
  orderNo++;
  createOrderCard();

  document.getElementById(`order-status-img-${orderNo}`).src = 'assets/like.png';
  document.getElementById(`order-status-text-${orderNo}`).innerText = 'Order confirmed';

  orderBeingPrepared(orderNo)
    .then(orderPrepared)
    .then(orderHandedOver)
    .then(orderOnTheWay)
    .then(orderReachedDestination)
    .then(orderDelivered)
    .then(() => console.log(`Order ID 2026050000${orderNo} processed!`));
}

function createOrderCard() {
  const orderList = document.getElementById('order-list');

  const colDiv = document.createElement('div');
  colDiv.classList.add('col-md-4', 'mt-4');

  const cardDiv = document.createElement('div');
  cardDiv.classList.add('card', 'text-center');

  const cardHeaderDiv = document.createElement('div');
  cardHeaderDiv.classList.add('card-header');
  cardHeaderDiv.innerText = `Order ID: 2026050000${orderNo}`;

  const cardBodyDiv = document.createElement('div');
  cardBodyDiv.classList.add('card-body');

  const statusImg = document.createElement('img');
  statusImg.id = `order-status-img-${orderNo}`;
  statusImg.src = 'assets/order-confirmed.gif';
  statusImg.style.width = '120px';
  statusImg.classList.add('mb-3');
// status text 
  const statusText = document.createElement('p');
  statusText.id = `order-status-text-${orderNo}`;
  statusText.innerText = 'Order confirmed';
//cancel button
const cancelBtn = document.createElement('button');
cancelBtn.classList.add('btn', 'btn-danger', 'w-100', 'mt-2');
cancelBtn.innerText = 'Cancel Order';

cancelBtn.addEventListener('click', () => cancelOrder(orderNo));

  cardBodyDiv.appendChild(statusImg);
  cardBodyDiv.appendChild(statusText);
  cardBodyDiv.appendChild(cancelBtn);

  const cardFooterDiv = document.createElement('div');
  cardFooterDiv.classList.add('card-footer', 'text-body-secondary');
  cardFooterDiv.innerText = new Date().toLocaleString();

  cardDiv.appendChild(cardHeaderDiv);
  cardDiv.appendChild(cardBodyDiv);
  cardDiv.appendChild(cardFooterDiv);

  colDiv.appendChild(cardDiv);
  orderList.appendChild(colDiv);
}


//cancel function 
function cancelOrder(orderNo) {
  cancelledOrders[orderNo] = true;

  document.getElementById(`order-status-img-${orderNo}`).src = 'assets/cancelled.png';
  document.getElementById(`order-status-text-${orderNo}`).innerText = 'Order Cancelled';

  console.log(`Order ${orderNo} cancelled`);
}