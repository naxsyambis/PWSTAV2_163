async function login() {
  try {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const res = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    // 🔐 SIMPAN TOKEN
    localStorage.setItem('token', data.token);

    // decode JWT (tanpa library)
    const payload = JSON.parse(atob(data.token.split('.')[1]));

    if (payload.role === 'ADMIN') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'client.html';
    }

  } catch (err) {
    alert(err.message);
  }
}
