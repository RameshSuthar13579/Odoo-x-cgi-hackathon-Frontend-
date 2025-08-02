let tickets = [];

function showTab(tabId) {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.style.display = 'none';
  });
  document.getElementById(tabId).style.display = 'block';
  if (tabId === 'dashboard') renderTickets();
  if (tabId === 'admin') renderAdminStats();
}

function createTicket() {
  const subject = document.getElementById('subject').value;
  const description = document.getElementById('description').value;
  const category = document.getElementById('category').value;

  if (!subject || !description) {
    alert('Please fill out all fields');
    return;
  }

  const ticket = {
    id: tickets.length + 1,
    subject,
    description,
    category,
    status: 'open',
    assignedTo: 'Unassigned'
  };

  tickets.push(ticket);
  document.getElementById('subject').value = '';
  document.getElementById('description').value = '';
  renderTickets();
  alert('Ticket submitted!');
  showTab('dashboard');
}

function renderTickets() {
  const tbody = document.querySelector('#ticketTable tbody');
  tbody.innerHTML = '';
  tickets.forEach(ticket => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${ticket.subject}</td><td>${ticket.status}</td><td>${ticket.assignedTo}</td>`;
    tbody.appendChild(tr);
  });
}

function renderAdminStats() {
  document.getElementById('totalTickets').innerText = tickets.length;
  document.getElementById('openTickets').innerText = tickets.filter(t => t.status === 'open').length;
  document.getElementById('resolvedTickets').innerText = tickets.filter(t => t.status === 'resolved').length;
}