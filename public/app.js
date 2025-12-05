const API = '/api/products';


async function fetchProducts() {
const list = document.getElementById('products-list');
const loading = document.getElementById('loading');
loading.style.display = 'block';
list.innerHTML = '';


try {
const res = await fetch(API);
if (!res.ok) throw new Error('Erro ao buscar produtos');
const products = await res.json();


if (products.length === 0) {
list.innerHTML = '<li>Nenhum produto encontrado.</li>';
} else {
products.forEach(p => {
const li = document.createElement('li');
li.innerHTML = `<strong>${escapeHtml(p.name)}</strong> — R$ ${Number(p.price).toFixed(2)}<br><small>${escapeHtml(p.description || '')}</small>`;
list.appendChild(li);
});
}
} catch (err) {
list.innerHTML = `<li style="color:crimson">Erro: ${err.message}</li>`;
} finally {
loading.style.display = 'none';
}
}


function escapeHtml(s){
if (!s) return '';
return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}


// Form submit
const form = document.getElementById('product-form');
form.addEventListener('submit', async (e) => {
e.preventDefault();
const name = document.getElementById('name').value.trim();
const description = document.getElementById('description').value.trim();
const price = parseFloat(document.getElementById('price').value);
const msg = document.getElementById('form-msg');
msg.textContent = '';


try {
const res = await fetch(API, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ name, description, price })
});


if (!res.ok) {
const err = await res.json();
throw new Error(err.error || 'Erro ao adicionar');
}


const created = await res.json();
msg.textContent = `Produto "${created.name}" adicionado com sucesso!`;
form.reset();
fetchProducts();
} catch (err) {
msg.textContent = `Erro: ${err.message}`;
msg.style.color = 'crimson';
}
});


// Inicializa
fetchProducts();