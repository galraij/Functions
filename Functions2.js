// Write a function called isEven that accepts a number as a parameter and checks if the number is even or not. Return true if it is even or false if it is odd. Don't Google this one ;) Use modulo %


const isEven = function (numbers) {
    for (let number of numbers) {

        if (number % 2 == 0) {
            console.log(number + " is even")
        } else {
            console.log(number + " is odd")
        }
    }
}

isEven([47, 2, 23, 26, 90, 355, 1, 6])