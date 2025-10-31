// ادغام با Telegram Web App API
window.Telegram.WebApp.ready();
window.Telegram.WebApp.expand(); // فول اسکرین کن

// ذخیره سفارشات محلی (برای دمو)
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// نمایش بخش‌ها با انیمیشن
function showSection(id) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if (id === 'admin') loadOrders();
}

// ثبت سفارش
function submitOrder(type) {
    const form = document.querySelector(`#${type} form`);
    const product = form.querySelector('input[type="text"]').value;
    const quantity = form.querySelector('input[type="number"]:nth-child(2)').value;
    const price = form.querySelector('input[type="number"]:nth-child(3)').value;
    
    orders.push({ type, product, quantity, price });
    localStorage.setItem('orders', JSON.stringify(orders));
    alert('سفارش ثبت شد!');
    form.reset();
}

// لود سفارشات در ادمین
function loadOrders() {
    const list = document.getElementById('orders-list');
    list.innerHTML = '';
    orders.forEach(order => {
        const li = document.createElement('li');
        li.textContent = `${order.type}: ${order.product} - ${order.quantity} عدد - ${order.price} تومان`;
        list.appendChild(li);
    });
}

// پاک کردن سفارشات
function clearOrders() {
    orders = [];
    localStorage.removeItem('orders');
    loadOrders();
    alert('همه سفارشات پاک شد!');
}