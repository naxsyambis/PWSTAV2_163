async function loadUsers() {
  try {
    const users = await apiFetch('/admin/users');
    const tbody = document.getElementById('users');
    tbody.innerHTML = '';

    users.forEach(u => {
      tbody.innerHTML += `
        <tr>
          <td>${u.id}</td>
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td>${u.role}</td>
          <td>
            <button onclick="deleteUser(${u.id})">Delete</button>
          </td>
        </tr>
      `;
    });
  } catch (err) {
    alert(err.message);
  }
}

async function deleteUser(id) {
  if (!confirm('Delete user?')) return;
  try {
    await apiFetch(`/admin/users/${id}`, { method: 'DELETE' });
    loadUsers();
  } catch (err) {
    alert(err.message);
  }
}

function logout() {
  localStorage.removeItem('token');
  window.location.href = 'index.html';
}

loadUsers();
