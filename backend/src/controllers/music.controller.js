const musicService = require('../services/music.service');

exports.getMusic = async (req, res) => {
  try {
    const data = await musicService.getMusic();
    console.log('MUSIC DATA FROM API:', data); // ⬅️ TAMBAH INI
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch music data' });
  }
};