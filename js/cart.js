(function(){
  const STORAGE_KEY = 'bookverse_cart_v1';
  const CURRENCY = 'PKR';

  const CartStore = {
    load() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
    },
    save(items) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    },
    addItem(item) {
      const items = this.load();
      const idx = items.findIndex(i => i.id === item.id);
      if (idx >= 0) {
        items[idx].qty += item.qty || 1;
      } else {
        items.push({ id: item.id, title: item.title, price: Number(item.price)||0, qty: item.qty || 1 });
      }
      this.save(items);
      return items;
    },
    setQty(id, qty) {
      const items = this.load();
      const idx = items.findIndex(i => i.id === id);
      if (idx >= 0) {
        items[idx].qty = Math.max(1, Number(qty)||1);
        this.save(items);
      }
    },
    remove(id) {
      const items = this.load().filter(i => i.id !== id);
      this.save(items);
      return items;
    },
    clear() { this.save([]); },
    total() { return this.load().reduce((s,i)=>s + i.price * i.qty, 0); },
  };

  function formatPKR(n){ try { return `${Number(n).toLocaleString('en-US')} ${CURRENCY}`; } catch { return `${n} ${CURRENCY}`; } }

  const CartUI = {
    initCatalogAddToCart() {
      document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const el = e.currentTarget;
          const id = el.getAttribute('data-id');
          const title = el.getAttribute('data-title');
          const price = Number(el.getAttribute('data-price')) || 0;
          CartStore.addItem({ id, title, price, qty: 1 });
          const original = el.textContent;
          el.textContent = 'Added ✓';
          el.classList.add('added');
          setTimeout(()=>{ el.textContent = original; el.classList.remove('added'); }, 900);
        });
      });
    },

    buildCartRow(item){
      const tr = document.createElement('tr');
      tr.dataset.id = item.id;
      tr.innerHTML = `
        <td>${item.title}</td>
        <td data-price="${item.price}" class="price-cell">${formatPKR(item.price)}</td>
        <td><input type="number" class="form-control form-control-sm qty-input" min="1" value="${item.qty}" aria-label="Quantity for ${item.title}"></td>
        <td class="subtotal-cell">${formatPKR(item.price * item.qty)}</td>
        <td class="text-end"><button class="btn btn-sm btn-outline-danger remove-btn" aria-label="Remove ${item.title}">Remove</button></td>
      `;
      return tr;
    },

    renderCartTable(){
      const table = document.getElementById('cart-table');
      const tbody = table?.querySelector('tbody');
      if (!tbody) return;
      tbody.innerHTML = '';
      const items = CartStore.load();
      if (!items.length){
        const empty = document.createElement('tr');
        empty.innerHTML = `<td colspan="5" class="text-center text-muted">Your cart is empty.</td>`;
        tbody.appendChild(empty);
        CartUI.updateTotal();
        return;
      }
      items.forEach(item => tbody.appendChild(CartUI.buildCartRow(item)));
      CartUI.updateTotal();
    },

    rowSubtotal(row){
      const price = Number(row.querySelector('.price-cell')?.dataset.price || 0);
      const qty = Math.max(1, Number(row.querySelector('.qty-input')?.value || 1));
      return price * qty;
    },

    updateRow(row){
      const qtyInput = row.querySelector('.qty-input');
      if (qtyInput && (!qtyInput.value || Number(qtyInput.value) < 1)) qtyInput.value = 1;
      const subtotal = CartUI.rowSubtotal(row);
      const subtotalCell = row.querySelector('.subtotal-cell');
      if (subtotalCell) subtotalCell.textContent = formatPKR(subtotal);
    },

    updateTotal(){
      const tbody = document.querySelector('#cart-table tbody');
      const totalCell = document.getElementById('cart-total');
      let total = 0;
      tbody?.querySelectorAll('tr')?.forEach(row => {
        const priceCell = row.querySelector('.price-cell');
        if (priceCell) total += CartUI.rowSubtotal(row);
      });
      if (totalCell) totalCell.textContent = formatPKR(total);
    },

    attachCartHandlers(){
      const tbody = document.querySelector('#cart-table tbody');
      tbody?.addEventListener('input', (e) => {
        if (e.target.classList.contains('qty-input')){
          const row = e.target.closest('tr');
          CartUI.updateRow(row);
          CartUI.updateTotal();
          const id = row?.dataset.id;
          if (id) CartStore.setQty(id, e.target.value);
        }
      });
      tbody?.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')){
          const row = e.target.closest('tr');
          const id = row?.dataset.id;
          row?.parentNode?.removeChild(row);
          if (id) CartStore.remove(id);
          CartUI.updateTotal();
          if (!tbody.querySelector('tr')){
            const empty = document.createElement('tr');
            empty.innerHTML = `<td colspan="5" class="text-center text-muted">Your cart is empty.</td>`;
            tbody.appendChild(empty);
          }
        }
      });
    },

    initCheckout(){
      const form = document.getElementById('checkout-form');
      if (!form) return;
      form.addEventListener('submit', function(event){
        event.preventDefault();
        event.stopPropagation();
        const items = CartStore.load();
        if (!items.length){
          alert('Your cart is empty. Please add items first.');
          return;
        }
        if (!form.checkValidity()){
          form.classList.add('was-validated');
          // Trigger native validation bubble even with custom styles
          if (typeof form.reportValidity === 'function') form.reportValidity();
          return;
        }
        const toastEl = document.getElementById('checkoutToast');
        if (toastEl && window.bootstrap){ new window.bootstrap.Toast(toastEl).show(); }
        else { alert('Order placed!'); }
        CartStore.clear();
        form.reset();
        form.classList.remove('was-validated');
        CartUI.renderCartTable();
      });
    },

    initCartPage(){
      this.renderCartTable();
      this.attachCartHandlers();
      this.initCheckout();
    }
  };

  // Auto-init based on page content
  document.addEventListener('DOMContentLoaded', function(){
    if (document.querySelector('.add-to-cart')) CartUI.initCatalogAddToCart();
    if (document.getElementById('cart-table')) CartUI.initCartPage();
  });

  // Expose for debugging
  window.BookverseCart = { CartStore, CartUI };
})();
