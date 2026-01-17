// Write a JavaScript function that accepts two parameters: one being an array of integers, and the other being a number. The function should return true or false depending on whether the number exists in the array.

// Hint: You should loop through the array, and for each item in the array, check if it equals the number that was passed.

// checkExists([1, 2, 3], 2) - should return true

// checkExists([1, 2, 3], 5) - should return false

const checkExists = function (array, numberCheck) {

    for (let number of array) {

        if (number == numberCheck) {
            return true;
        }
    }
    return false;
}




console.log(checkExists([453, 668, 543, 567], 668))
console.log(checkExists([453, 668, 543, 567], 1))