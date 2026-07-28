const { v4: uuidv4 } = require("uuid");

const setUUID = () => uuidv4();

module.exports = { setUUID };
