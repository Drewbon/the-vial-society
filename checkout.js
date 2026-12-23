// Order requests can be handed to WhatsApp when a business number is configured.
const checkoutSettings = { whatsapp: '' };
const ce = id => document.getElementById(id);
const form = ce('checkout-form');
let items = [];
try {
  const custom = JSON.parse(localStorage.getItem('vial-catalog') || 'null');
  const products = Array.isArray(custom) ? custom : catalog.map(normalizeCatalogEntry);
  const basket = JSON.parse(localStorage.getItem('vial-basket') || '{}') || {};
  items = products.filter(p => p.stock && Number(basket[p.id]) > 0)
    .map(p => ({...p, qty:Math.min(99, Math.floor(Number(basket[p.id])))}));
} catch {}
const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const subtotal = items.reduce((n,p) => n + p.price*p.qty, 0);
items.forEach(p => {
  const row = document.createElement('div'); row.className='basket-row';
  row.textContent = p.name + ' × ' + p.qty + ' · ' + money(p.price*p.qty); ce('order-summary').append(row);
});
if (!items.length) ce('order-summary').textContent = 'No items selected.';
const states = 'AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC'.split(' ');
states.forEach(s => form.elements.state.add(new Option(s,s)));
function updateTotal() {
  const shipping = form.elements.shipping.value;
  ce('order-total').textContent = shipping ? money(subtotal + Number(shipping)) : 'Select shipping';
}
form.addEventListener('change', updateTotal); updateTotal();
function orderText() {
  const f = Object.fromEntries(new FormData(form));
  return ['Order request', ...items.map(p => p.name+' × '+p.qty+' — '+money(p.price*p.qty)),
    'Shipping: '+money(Number(f.shipping)), 'Total: '+money(subtotal+Number(f.shipping)),
    'Name: '+f.first+' '+f.last, 'Email: '+f.email, 'Username: '+f.username,
    'Address: '+[f.street,f.unit,f.city,f.state,f.zip].filter(Boolean).join(', '),
    'Payment: '+f.method, 'Notes: '+f.notes].join('\n');
}
function handoff() {
  if (!items.length) { ce('checkout-message').textContent='Add items to your basket first.'; return; }
  if (!form.reportValidity()) return;
  const f = Object.fromEntries(new FormData(form));
  ce('review-summary').textContent = 'Total '+money(subtotal+Number(f.shipping))+' · '+f.method;
  ce('review-status').textContent = 'This request has not been sent. No payment has been collected.';
  ce('review-send').disabled = !checkoutSettings.whatsapp;
  if (!checkoutSettings.whatsapp) ce('review-status').textContent += ' Order delivery is not configured yet.';
  ce('review-dialog').showModal();
}
ce('review-close').onclick = () => ce('review-dialog').close();
ce('review-send').onclick = () => {
  if (!checkoutSettings.whatsapp || !form.reportValidity()) return;
  window.open('https://wa.me/'+checkoutSettings.whatsapp+'?text='+encodeURIComponent(orderText()), '_blank', 'noopener');
  ce('review-status').textContent = 'WhatsApp opened. Send the message there to submit your request. Payment remains pending.';
};
form.onsubmit = e => { e.preventDefault(); handoff(); };
ce('whatsapp').onclick = handoff;
