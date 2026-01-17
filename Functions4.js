// Create an object called calculator.

// It should have two methods: add and subtract

// Both methods take two parameters, and should return the sum/difference of both numbers.

// Use this to test your code:



let calculator = {

    add: function (number1, number2) { return number1 + number2 },
    subtract: function (number1, number2) { return number1 - number2 }
}

const result1 = calculator.add(20, 1)
const result2 = calculator.subtract(30, 9)


console.log(calculator.add(result1, result2)) //should print 42


