const { setUUID } = require("../plugins/uuid.plugin");
const { getAgeByString } = require("../plugins/date.plugin");
const { httpClientPlugin } = require("../plugins/http-client.plugin");

module.exports = { setUUID, getAgeByString, httpClientPlugin };
