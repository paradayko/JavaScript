const numbers = [4,5,6,2,3,4,5]

const mapNumbers = (numbersArr) => numbersArr.map((num, index) => num * index)

console.log(mapNumbers(numbers))