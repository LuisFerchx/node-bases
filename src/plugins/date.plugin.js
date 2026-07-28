const getAge = require("get-age");

const getAgeByString = (birthday) => {
  return getAge(birthday);
};

module.exports = { getAgeByString };
