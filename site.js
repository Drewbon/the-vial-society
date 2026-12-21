// Add verified products as { id, name, category, description, price }.
// Prices are in USD. Set email to enable order requests.

const settings = { email: '', products: catalog.map(([name, size, price, stock = true], i) => ({
  id: String(i), name: name + ' · ' + size, category: /water|prep kit/i.test(name) ? 'Supplies' : 'Products',
  description: '', price, stock
})) };
try {
  const saved = JSON.parse(localStorage.getItem('vial-catalog') || 'null');
  if (Array.isArray(saved)) settings.products = saved;
} catch {}
const el = id => document.getElementById(id);
const money = n => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'}).format(n);
let basket = {};
try { basket = JSON.parse(localStorage.getItem('vial-basket') || '{}') || {}; } catch {}
const products = settings.products;
const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
categories.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; el('category').append(o); });
function save() { try { localStorage.setItem('vial-basket', JSON.stringify(basket)); } catch {} }
function button(label, action) { const b = document.createElement('button'); b.textContent = label; b.className = 'button'; b.onclick = action; return b; }
function add(id, delta) {
  basket[id] = Math.max(0, Math.min(99, (Number(basket[id]) || 0) + delta));
  if (!basket[id]) delete basket[id];
  save(); renderBasket();
}
function renderCatalog() {
  const query = el('search').value.toLowerCase(), category = el('category').value;
  const shown = products.filter(p => (!category || p.category === category) && (p.name + ' ' + p.description).toLowerCase().includes(query));
  el('cards').replaceChildren();
  el('catalog-status').textContent = !products.length ? 'Catalog coming soon.' : shown.length + ' products';
  shown.forEach(p => {
    const card = document.createElement('article'); card.className = 'card';
    const tag = document.createElement('p'); tag.className = 'eyebrow'; tag.textContent = p.category || 'Collection';
    const title = document.createElement('h3'); title.textContent = p.name;
    const desc = document.createElement('p'); desc.textContent = p.description;
    const price = document.createElement('strong'); price.textContent = money(p.price);
    const purchase = button(p.stock ? 'Add to basket' : 'Out of stock', () => { add(p.id, 1); el('basket').showModal(); });
    purchase.disabled = !p.stock;
    if (p.image_url) {
      const img = document.createElement('img'); img.className = 'catalog-image';
      img.alt = p.name; img.loading = 'lazy'; img.src = p.image_url;
      img.onerror = () => img.remove(); card.append(img);
    }
    card.append(tag, title, desc, price, purchase);
    el('cards').append(card);
  });
}
function renderBasket() {
  el('basket-items').replaceChildren(); let total = 0, count = 0;
  products.forEach(p => {
    const qty = Number(basket[p.id]) || 0; if (!qty) return;
    total += qty * p.price; count += qty;
    const row = document.createElement('div'); row.className = 'basket-row';
    const name = document.createElement('span'); name.textContent = p.name + ' · ' + money(qty * p.price);
    row.append(name, button('−', () => add(p.id, -1)), document.createTextNode(' ' + qty + ' '), button('+', () => add(p.id, 1)));
    el('basket-items').append(row);
  });
  el('count').textContent = count;
  el('total').textContent = 'Total ' + money(total);
  el('checkout').disabled = !count;
  el('checkout-status').textContent = '';
  if (!count) el('basket-items').textContent = 'Your basket is empty.';
}
el('basket-open').onclick = () => el('basket').showModal();
el('basket-close').onclick = () => el('basket').close();
el('search').oninput = renderCatalog; el('category').onchange = renderCatalog;
el('checkout').onclick = () => {
  location.href = 'checkout.html';
};
if (settings.email) { el('email').href = 'mailto:' + settings.email; el('email').hidden = false; el('contact-status').textContent = settings.email; }
el('year').textContent = new Date().getFullYear();
renderCatalog(); renderBasket();


function refreshStoreCatalog() {
  try {
    const saved = JSON.parse(localStorage.getItem('vial-catalog') || 'null');
    if (!Array.isArray(saved)) return;
    products.splice(0, products.length, ...saved);
    el('category').replaceChildren(new Option('All categories', ''));
    [...new Set(products.map(p => p.category).filter(Boolean))]
      .forEach(c => el('category').add(new Option(c, c)));
    renderCatalog(); renderBasket();
  } catch {}
}
window.addEventListener('pageshow', e => { if (e.persisted) refreshStoreCatalog(); });
window.addEventListener('storage', e => { if (e.key === 'vial-catalog') refreshStoreCatalog(); });
