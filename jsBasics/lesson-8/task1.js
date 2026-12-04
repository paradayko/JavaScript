const numbers = [0,1,2,3,4,5,6,-1,-2,-6,-7]

const detectNumbers = (numbersArr) => {
    let positiveNum = 0
    let negativenum = 0
    let zero = 0
    for (const num of numbersArr){
        if (num > 0) positiveNum++
        if (num < 0) negativenum++
        if (num === 0) zero++
    }
    console.log(`Кількість позитивних чисел: ${positiveNum}` +  '\n' + `Кількість негативних чисел: ${negativenum}` + '\n' + `Кількість нульових чисел: ${zero}`)
}

detectNumbers(numbers)