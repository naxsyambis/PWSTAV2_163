async function loadMusic() {
  const token = localStorage.getItem('token');
  if (!token) return window.location.href = 'index.html';

  try {
    const res = await fetch('http://localhost:3000/music', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    console.log('DATA FROM BACKEND:', data); // DEBUG

    const list = document.getElementById('music');
    list.innerHTML = '';

    // 🔐 VALIDASI DATA
    if (!data.artists || data.artists.length === 0) {
      list.innerHTML = '<li>No artist data found</li>';
      return;
    }

    data.artists.forEach(a => {
      list.innerHTML += `<li>${a.strArtist}</li>`;
    });

  } catch (err) {
    alert(err.message);
  }
}

loadMusic();
