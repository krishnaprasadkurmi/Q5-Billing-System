/* =========================================================
   Q5: JavaScript Supermarket Billing Program
   Demonstrates: Variables & Data Types, Literals, Operators,
   Statements (Selection & Iteration), User-defined Functions
   ========================================================= */

const DISCOUNT_THRESHOLD = 2000;
const DISCOUNT_RATE = 0.10;

function calculateProductAmount(quantity, price) {
  return quantity * price;
}

function calculateTotalBill(amounts) {
  let total = 0;
  for (let i = 0; i < amounts.length; i++) {
    total = total + amounts[i];
  }
  return total;
}

function applyDiscount(total) {
  let discountAmount = 0;
  let finalAmount = total;

  if (total > DISCOUNT_THRESHOLD) {
    discountAmount = total * DISCOUNT_RATE;
    finalAmount = total - discountAmount;
  }

  return { discountAmount: discountAmount, finalAmount: finalAmount };
}

function isValidNumber(value) {
  const num = Number(value);
  return value !== "" && !isNaN(num) && num >= 0;
}

function generateBill() {
  const productIds = [
    { qty: "qty1", price: "price1", name: "Product 1" },
    { qty: "qty2", price: "price2", name: "Product 2" },
    { qty: "qty3", price: "price3", name: "Product 3" }
  ];

  let products = [];
  let isValid = true;
  let amounts = [];

  for (const item of productIds) {
    const qtyVal = document.getElementById(item.qty).value;
    const priceVal = document.getElementById(item.price).value;

    if (!isValidNumber(qtyVal) || !isValidNumber(priceVal)) {
      isValid = false;
    }

    const qty = Number(qtyVal);
    const price = Number(priceVal);
    const amount = calculateProductAmount(qty, price);

    products.push({ name: item.name, qty: qty, price: price, amount: amount });
    amounts.push(amount);
  }

  const errMsg = document.getElementById("errMsg");
  const billDiv = document.getElementById("bill");

  if (!isValid) {
    errMsg.style.display = "block";
    billDiv.style.display = "none";
    return;
  }
  errMsg.style.display = "none";

  const totalBill = calculateTotalBill(amounts);
  const { discountAmount, finalAmount } = applyDiscount(totalBill);

  let rowsHtml = products.map(p =>
    `<tr>
      <td>${p.name}</td>
      <td>${p.qty}</td>
      <td>₹${p.price.toFixed(2)}</td>
      <td>₹${p.amount.toFixed(2)}</td>
    </tr>`
  ).join("");

  let discountRowHtml = discountAmount > 0
    ? `<tr class="discount-row"><td colspan="3">Discount (10%)</td><td>- ₹${discountAmount.toFixed(2)}</td></tr>`
    : `<tr><td colspan="3">Discount</td><td>Not Applicable</td></tr>`;

  billDiv.innerHTML = `
    <h3>🧾 FINAL BILL RECEIPT</h3>
    <table>
      <tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>
      ${rowsHtml}
      <tr><td colspan="3">Subtotal</td><td>₹${totalBill.toFixed(2)}</td></tr>
      ${discountRowHtml}
      <tr class="total-row"><td colspan="3">Payable Amount</td><td>₹${finalAmount.toFixed(2)}</td></tr>
    </table>
  `;

  billDiv.style.display = "block";
}