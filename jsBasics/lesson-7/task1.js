const handleNum = (number, callbackOdd, callbackEven) => {
    if (typeof number !== 'number') {
        throw new Error('value should be number')
    }

    if (number % 2 === 0){
       return callbackOdd()
    }
    return callbackEven()
}

const handleEven = () => `number is even`
const handleOdd = () => `number is odd`

console.log(handleNum(5, handleOdd, handleEven))