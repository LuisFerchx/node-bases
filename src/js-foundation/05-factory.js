const { getAgeByString, setUUID } = require("../plugins");

const buildPerson = () => {
  return {
    id: setUUID(),
    name: "Luis",
    birthday: "1995-12-07",
    age: getAgeByString("1995-12-07"),
  };
};

console.log(buildPerson());
