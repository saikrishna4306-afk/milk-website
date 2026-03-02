/* Dashboard JS */
document.addEventListener('DOMContentLoaded', () => {
    // Simulate dashboard data
    const subscriptionData = {
        plan: 'Daily Morning Delivery',
        product: 'Cow Milk',
        quantity: 2,
        status: 'active',
        startDate: '2026-01-15',
        nextDelivery: '2026-02-26',
        amountDue: '₹3,100'
    };

    const billingHistory = [
        { date: '2026-02-01', desc: 'Monthly - Cow Milk (2L/day)', amount: '₹3,100', status: 'Paid' },
        { date: '2026-01-01', desc: 'Monthly - Cow Milk (2L/day)', amount: '₹3,100', status: 'Paid' },
        { date: '2025-12-01', desc: 'Monthly - Cow Milk (2L/day)', amount: '₹3,100', status: 'Paid' },
        { date: '2025-11-01', desc: 'Monthly - Cow Milk (1L/day)', amount: '₹1,550', status: 'Paid' },
    ];

    // Render billing history
    const tbody = document.querySelector('#billingTable tbody');
    if (tbody) {
        tbody.innerHTML = billingHistory.map(b => `
      <tr>
        <td>${b.date}</td>
        <td>${b.desc}</td>
        <td><strong>${b.amount}</strong></td>
        <td><span class="status-badge active">${b.status}</span></td>
      </tr>
    `).join('');
    }
});
