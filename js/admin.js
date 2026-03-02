/* Admin Panel JS */
document.addEventListener('DOMContentLoaded', () => {
    const customers = [
        { id: 1, name: 'Ravi Kumar', phone: '9876543210', plan: 'Daily Morning', product: 'Cow Milk', qty: '2L', status: 'Active' },
        { id: 2, name: 'Lakshmi Devi', phone: '9876543211', plan: 'Monthly', product: 'Buffalo Milk', qty: '1L', status: 'Active' },
        { id: 3, name: 'Suresh Reddy', phone: '9876543212', plan: 'Daily Evening', product: 'Cow Milk', qty: '1L', status: 'Paused' },
        { id: 4, name: 'Padma Rani', phone: '9876543213', plan: 'Daily Morning', product: 'Cow Milk', qty: '3L', status: 'Active' },
        { id: 5, name: 'Vijay Kumar', phone: '9876543214', plan: 'Monthly', product: 'Curd', qty: '500ml', status: 'Active' },
        { id: 6, name: 'Anitha Sri', phone: '9876543215', plan: 'Daily Morning', product: 'Buffalo Milk', qty: '2L', status: 'Active' },
        { id: 7, name: 'Naresh Babu', phone: '9876543216', plan: 'Daily Evening', product: 'Cow Milk', qty: '1L', status: 'Paused' },
        { id: 8, name: 'Sridevi M', phone: '9876543217', plan: 'Monthly', product: 'Ghee', qty: '1kg', status: 'Active' },
    ];

    const tbody = document.querySelector('#customerTable tbody');
    const searchInput = document.querySelector('#adminSearch');

    function renderTable(data) {
        if (!tbody) return;
        tbody.innerHTML = data.map(c => `
      <tr>
        <td>#${c.id}</td>
        <td><strong>${c.name}</strong></td>
        <td>${c.phone}</td>
        <td>${c.plan}</td>
        <td>${c.product} (${c.qty})</td>
        <td><span class="status-badge ${c.status === 'Active' ? 'active' : 'paused'}">${c.status}</span></td>
        <td>
          <button class="btn btn-sm btn-outline" onclick="toggleCustomerStatus(${c.id})">
            ${c.status === 'Active' ? 'Pause' : 'Resume'}
          </button>
        </td>
      </tr>
    `).join('');
    }

    renderTable(customers);

    searchInput?.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        const filtered = customers.filter(c =>
            c.name.toLowerCase().includes(q) ||
            c.phone.includes(q) ||
            c.plan.toLowerCase().includes(q) ||
            c.product.toLowerCase().includes(q)
        );
        renderTable(filtered);
    });

    window.toggleCustomerStatus = (id) => {
        const c = customers.find(c => c.id === id);
        if (c) {
            c.status = c.status === 'Active' ? 'Paused' : 'Active';
            const q = searchInput?.value.toLowerCase() || '';
            const filtered = q ? customers.filter(c =>
                c.name.toLowerCase().includes(q) || c.phone.includes(q)
            ) : customers;
            renderTable(filtered);
        }
    };

    // Update stats
    const activeCount = customers.filter(c => c.status === 'Active').length;
    const statEls = document.querySelectorAll('.stat-value');
    if (statEls.length >= 4) {
        statEls[0].textContent = customers.length;
        statEls[1].textContent = activeCount;
        statEls[2].textContent = `₹${(activeCount * 3100).toLocaleString()}`;
        statEls[3].textContent = '4.8★';
    }
});
