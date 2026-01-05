const musicRepo = require('../repositories/music.repository');

exports.getMusic = async () => {
  return await musicRepo.getMusic();
};
