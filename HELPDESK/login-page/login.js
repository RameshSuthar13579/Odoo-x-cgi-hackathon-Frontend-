let tickets = [];
let currentUser = null;

function login() {
  const username = document.getElementById('username').value;
  const role = document.getElementById('role').value;
  if (!username) return alert('Enter your name');
  currentUser = { username, role };
  document.getElementById('loginContainer').style.display = 'none';
  document.getElementById('appContainer').style.display = 'block';
  document.getElementById('createTab').style.display = role === 'user' ? 'inline-block' : 'none';
  document.getElementById('adminTab').style.display = role === 'admin' ? 'inline-block' : 'none';
  showTab('dashboard');
}

function logout() {
  currentUser = null;
  document.getElementById('loginContainer').style.display = 'block';
  document.getElementById('appContainer').style.display = 'none';
}

function showTab(tab) {
  document.querySelectorAll('.tab').forEach(tabEl => tabEl.style.display = 'none');
  document.getElementById(tab).style.display = 'block';
  if (tab === 'dashboard') renderTickets();
  if (tab === 'admin') renderChart();
}

function createTicket() {
  const subject = document.getElementById('subject').value;
  const description = document.getElementById('description').value;
  const category = document.getElementById('category').value;
  if (!subject || !description) return alert('Fill all fields');
  const ticket = {
    id: tickets.length + 1,
    subject,
    description,
    category,
    status: 'open',
    assignedTo: 'Unassigned',
    user: currentUser.username
  };
  tickets.push(ticket);
  alert('Ticket Created!');
  showTab('dashboard');
}

function renderTickets() {
  const tbody = document.querySelector('#ticketTable tbody');
  tbody.innerHTML = '';
  tickets.filter(t => currentUser.role !== 'user' || t.user === currentUser.username)
    .forEach(ticket => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${ticket.subject}</td><td>${ticket.status}</td><td>${ticket.assignedTo}</td>`;
      tbody.appendChild(tr);
    });
}

function renderChart() {
  const ctx = document.getElementById('ticketChart').getContext('2d');
  const data = ['open', 'progress', 'resolved', 'closed'].map(status =>
    tickets.filter(t => t.status === status).length);
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Open', 'In Progress', 'Resolved', 'Closed'],
      datasets: [{ label: 'Status', data, backgroundColor: ['#007bff', '#ffc107', '#28a745', '#6c757d'] }]
    },
    options: { responsive: true }
  });
}
