const a = id => document.getElementById(id);
let products = catalog.map(normalizeCatalogEntry);
try { const saved = JSON.parse(localStorage.getItem('vial-catalog') || 'null'); if (Array.isArray(saved)) products = saved; } catch {}
let editing = null;
let imageValue = '';
function previewImage(value) {
  imageValue = value || '';
  const img = a('image-preview');
  img.hidden = !imageValue;
  if (imageValue) img.src = imageValue; else img.removeAttribute('src');
}
function resetImage() { a('image-url').value = ''; a('image-file').value = ''; previewImage(''); }
a('image-url').oninput = () => { a('image-file').value = ''; previewImage(a('image-url').value.trim()); };
a('remove-image').onclick = resetImage;
a('image-file').onchange = async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error();
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 640 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close();
    a('image-url').value = ''; previewImage(canvas.toDataURL('image/jpeg', 0.75));
  } catch { a('status').textContent = 'Could not read that image. Try a JPG, PNG or WebP.'; }
};
const panel = document.querySelector('.editor-panel');
function openEditor() { panel.hidden = false; document.querySelector('.admin-workspace').classList.add('editing'); }
function resetForm() { editing = null; a('editor').reset(); resetImage(); a('form-title').textContent = 'Add product'; panel.hidden = true; document.querySelector('.admin-workspace').classList.remove('editing'); }
function persist() {
  try { localStorage.setItem('vial-catalog', JSON.stringify(products)); a('status').textContent = 'Catalog saved in this browser.'; }
  catch { a('status').textContent = 'Storage unavailable. Export your catalog to keep changes.'; }
  render();
}
function action(text, fn) { const b = document.createElement('button'); b.className='button'; b.textContent=text; b.onclick=fn; return b; }
function render() {
  a('stat-all').textContent = products.length;
  a('stat-stock').textContent = products.filter(p => p.stock).length;
  a('stat-out').textContent = products.filter(p => !p.stock).length;
  const list = a('product-list'); list.replaceChildren();
  const query = a('admin-search').value.toLowerCase();
  products.filter(p => p.name.toLowerCase().includes(query)).forEach(p => {
    const row = document.createElement('div'); row.className='admin-product';
    const label = document.createElement('div'); label.className='product-name'; label.textContent = p.name;
    const sub = document.createElement('div'); sub.className='product-meta';
    sub.textContent = '$'+Number(p.price).toFixed(2);
    const badge = document.createElement('small'); badge.className=p.stock?'stock-in':'stock-out'; badge.textContent=p.stock?'In stock':'Out of stock'; sub.append(badge);
    const actions = document.createElement('div'); actions.className='product-actions';
    actions.append(action('Edit', () => {
      openEditor();
      editing=p.id; a('form-title').textContent='Edit product'; a('name').value=p.name;
      a('category-input').value=p.category; a('price').value=p.price;
      a('description').value=p.description; a('stock').checked=p.stock; a('name').focus();
      const image = p.image_url || '';
      a('image-url').value = image.startsWith('https://') || image.startsWith('http://') ? image : '';
      a('image-file').value = ''; previewImage(image);
    }), action('Delete', () => {
      if (!confirm('Delete '+p.name+'?')) return;
      products=products.filter(x => x.id!==p.id); resetForm(); persist();
    })); row.append(label, sub, actions); list.append(row);
  });
}
a('editor').onsubmit = e => {
  e.preventDefault();
  const p = {id:editing ?? ('custom-'+Date.now()+'-'+Math.random().toString(36).slice(2)),
    name:a('name').value.trim(), category:a('category-input').value.trim(),
    price:Number(a('price').value), description:a('description').value.trim(), stock:a('stock').checked, image_url:imageValue};
  if (!p.name || !p.category || !Number.isFinite(p.price) || p.price < 0) return;
  const i=products.findIndex(x => x.id===editing);
  if (i<0) products.push(p); else products[i]=p;
  resetForm(); persist();
};
a('new-product').onclick = () => { resetForm(); openEditor(); a('name').focus(); };
a('cancel').onclick = a('close-editor').onclick = resetForm;
a('admin-search').oninput = render;
a('export').onclick = () => {
  const url=URL.createObjectURL(new Blob([JSON.stringify(products,null,2)],{type:'application/json'}));
  const link=document.createElement('a'); link.href=url; link.download='catalog.json'; link.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
};
a('export-website').onclick = () => {
  const content = 'const catalog = ' + JSON.stringify(products, null, 2) + ';\n' + normalizeCatalogEntry.toString() + '\n';
  const url = URL.createObjectURL(new Blob([content], {type:'text/javascript'}));
  const link = document.createElement('a'); link.href = url; link.download = 'catalog-data.js'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  a('status').textContent = 'Website catalog exported. Upload it to your GitHub repository to publish.';
};
a('import').onchange = async e => {
  if (!e.target.files[0]) return;
  try {
    const data=JSON.parse(await e.target.files[0].text());
    if (!Array.isArray(data) || !data.every(p => p && typeof p.id==='string' && typeof p.name==='string' &&
      typeof p.category==='string' && typeof p.description==='string' && typeof p.stock==='boolean' &&
      Number.isFinite(p.price) && p.price>=0) || new Set(data.map(p=>p.id)).size!==data.length) throw Error();
    if (confirm('Replace the current catalog?')) { products=data; resetForm(); persist(); }
  } catch { a('status').textContent='Invalid catalog file.'; }
  e.target.value='';
};
render();
// Refresh after returning to a cached page or editing in another tab.
function refreshAdminCatalog() {
  try {
    const saved = JSON.parse(localStorage.getItem('vial-catalog') || 'null');
    if (Array.isArray(saved)) { products = saved; resetForm(); render(); }
  } catch {}
}
window.addEventListener('pageshow', e => { if (e.persisted) refreshAdminCatalog(); });
window.addEventListener('storage', e => { if (e.key === 'vial-catalog') refreshAdminCatalog(); });
