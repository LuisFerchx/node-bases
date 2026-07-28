const users = [
  { id: 1, name: "Luis" },
  { id: 2, name: "Martin" },
  { id: 3, name: "Cabeza de Bolo" },
];

function getUserById(id) {
  const user = users.find((user) => user.id === id);
  return user;
}

let getUserById2 = (id) => users.find((user) => user.id === id);

let getUserById3 = (id, callback) => {
  let user = users.find((user) => user.id === id);

  if (!user) {
    return callback("Buenas noches hay error!");
  }

  return callback(null, user);
};

console.log(getUserById(1));
console.log(getUserById2(1));
console.log(
  getUserById3(1, (error, user) => {
    if (error) {
      console.log(error);
    } else {
      console.log(user);
    }
  }),
);
