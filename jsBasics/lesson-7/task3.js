const devide = (numerator, denominator) => {
    if (typeof numerator !== 'number' || typeof denominator !== 'number'){
        throw new Error('Значення має бути числом')
    }
    if (denominator === 0){
        throw new Error('Ділення на 0 неможливе')
    }
    return numerator/denominator
}

try {
    console.log(devide(8,2))
} catch(error){
    console.log(error.message)
} finally {
    console.log('Робота завершена')
}

try {
    console.log(devide(8,0))
} catch(error){
    console.log(error.message)
} finally {
    console.log('Робота завершена')
}

try {
    console.log(devide('5',2))
} catch(error){
    console.log(error.message)
} finally {
    console.log('Робота завершена')
}