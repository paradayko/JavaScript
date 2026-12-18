const person = {
    firstName: 'Andrii',
    lastName: 'Poshtaruk',
    age: 25
}

person.email = 'someemail@gmail.com'

delete person.age
console.log(person)