

const users = [
    { id: 1, name: 'Luis' },
    { id: 2, name: 'Martin' },
    { id: 3, name: 'Cabeza de Bolo' },
]

function getUserById(id) {
    const user = users.find(user => user.id === id);
    return user;
    
}

console.log(getUserById(1));