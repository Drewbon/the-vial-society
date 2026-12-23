// Order requests can be handed to WhatsApp when a business number is configured.
const checkoutSettings = { whatsapp: '' };
const ce = id => document.getElementById(id);
const form = ce('checkout-form');
let proofFile = null, previewUrl = '';
function clearProof() {
  proofFile = null; ce('proof-file').value = '';
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = ''; ce('proof-preview').removeAttribute('src'); ce('proof-preview').hidden = true;
  ce('proof-name').textContent = ''; ce('proof-remove').hidden = true;
}
function selectProof(file) {
  if (!file) return;
  clearProof();
  if (!/\.(jpe?g|png|gif|webp|heic|heif)$/i.test(file.name) || file.size > 25 * 1024 * 1024) {
    ce('proof-name').textContent = 'Choose a supported image up to 25 MB.'; return;
  }
  proofFile = file; ce('proof-name').textContent = 'Selected: '+file.name;
  ce('proof-remove').hidden = false;
  if (!/\.(heic|heif)$/i.test(file.name)) {
    previewUrl = URL.createObjectURL(file); ce('proof-preview').src = previewUrl; ce('proof-preview').hidden = false;
  }
}
ce('proof-file').onchange = e => selectProof(e.target.files[0]);
ce('proof-remove').onclick = clearProof;
const drop = ce('proof-drop');
for (const event of ['dragenter','dragover']) drop.addEventListener(event, e => { e.preventDefault(); drop.classList.add('dragging'); });
for (const event of ['dragleave','drop']) drop.addEventListener(event, e => { e.preventDefault(); drop.classList.remove('dragging'); });
drop.addEventListener('drop', e => selectProof(e.dataTransfer.files[0]));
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
  ce('review-send').disabled = false;
  if (proofFile) ce('review-status').textContent += ' Screenshot selected for sharing.';
  ce('review-dialog').showModal();
}
ce('review-close').onclick = () => ce('review-dialog').close();
ce('review-send').onclick = async () => {
  if (!form.reportValidity()) return;
  if (proofFile && navigator.canShare && navigator.canShare({files:[proofFile]})) {
    try { await navigator.share({text:orderText(), files:[proofFile]}); }
    catch { return; }
    ce('review-status').textContent = 'Share completed on your device. Payment is still pending review.'; return;
  }
  if (checkoutSettings.whatsapp) {
    window.open('https://wa.me/'+checkoutSettings.whatsapp+'?text='+encodeURIComponent(orderText()), '_blank', 'noopener');
    ce('review-status').textContent = 'Send the message in WhatsApp and attach your screenshot there.'; return;
  }
  if (navigator.share) {
    try { await navigator.share({text:orderText()}); } catch { return; }
    ce('review-status').textContent = 'Share completed. Attach the screenshot separately if needed.'; return;
  }
  ce('review-status').textContent = 'Sharing is unavailable in this browser. Send your order details and screenshot to the seller directly.';
};
form.onsubmit = e => { e.preventDefault(); handoff(); };
ce('whatsapp').onclick = handoff;
