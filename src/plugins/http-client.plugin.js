const axios = require("axios");

const httpClientPlugin = {
  get: async (url) => {
    //const response = await fetch(url);
    const response = await axios.get(url);
    //console.log(response);
    //const json = await response.json();
    return response.data;
  },
  post: async (url, body) => {},
  delete: async (url, body) => {},
  put: async (url, body) => {},
  patch: async (url, body) => {},
};

module.exports = {
  httpClientPlugin,
};
