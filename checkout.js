// Configure your business WhatsApp number with country code, digits only.
// Use a payment link supplied by your payment provider.
const checkoutSettings = { whatsapp: '', paymentUrl: '' };
const ce = id => document.getElementById(id);
const defaultProducts = catalog.map(([name, size, price, stock = true], i) => ({
  id: String(i), name: name + ' · ' + size, price, stock
}));
let items = [], saved = {};
try {
  const custom = JSON.parse(localStorage.getItem('vial-catalog') || 'null');
  const products = Array.isArray(custom) ? custom : defaultProducts;
  saved = JSON.parse(localStorage.getItem('vial-basket') || '{}') || {};
  items = products.filter(p => p.stock && Number(saved[p.id]) > 0)
    .map(p => ({...p, qty: Math.min(99, Math.floor(Number(saved[p.id])))}));
} catch {}
const format = n => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(n);
const subtotal = items.reduce((n, p) => n + p.price * p.qty, 0);
items.forEach(p => {
  const row = document.createElement('div'); row.className = 'basket-row';
  row.textContent = p.name + ' × ' + p.qty + ' · ' + format(p.price * p.qty);
  ce('order-summary').append(row);
});
if (!items.length) ce('order-summary').textContent = 'Your basket is empty.';
ce('order-total').textContent = 'Subtotal ' + format(subtotal);
const form = ce('checkout-form');
function orderText() {
  const f = Object.fromEntries(new FormData(form));
  return ['Order request', ...items.map(p => p.name + ' × ' + p.qty + ' — ' + format(p.price*p.qty)),
    'Subtotal: ' + format(subtotal), 'Name: ' + f.name, 'Email: ' + f.email, 'Phone: ' + f.phone,
    'Shipping: ' + [f.street,f.unit,f.city,f.region,f.postal,f.country].filter(Boolean).join(', '),
    'Payment: ' + f.method].join('\n');
}
function whatsapp() {
  if (!items.length || !form.reportValidity()) return;
  if (!checkoutSettings.whatsapp) { ce('checkout-message').textContent = 'WhatsApp is not configured yet.'; return; }
  window.open('https://wa.me/' + checkoutSettings.whatsapp + '?text=' + encodeURIComponent(orderText()), '_blank', 'noopener');
}
ce('whatsapp').onclick = whatsapp;
form.onsubmit = e => {
  e.preventDefault(); if (!items.length) return;
  if (form.elements.method.value === 'Arrange via WhatsApp') return whatsapp();
  if (!checkoutSettings.paymentUrl) { ce('checkout-message').textContent = 'Payment collection is not configured yet.'; return; }
  window.location.href = checkoutSettings.paymentUrl;
};
