const axios = require('axios');

exports.getMusic = async () => {
  try {
    const response = await axios.get(
      'https://www.theaudiodb.com/api/v1/json/123/search.php?s=coldplay'
    );

    return response.data;
  } catch (err) {
    console.error('TheAudioDB ERROR:', err.response?.status);
    throw err;
  }
};
