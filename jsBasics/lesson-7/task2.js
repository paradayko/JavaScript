function numDiscount (num) {
    console.log(num)
    if (num <= 0) {
        return
    }
    return numDiscount(num - 1)
}

numDiscount(5)