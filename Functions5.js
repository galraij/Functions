// Complete the following code:


// To complete the above you will need to create both the increaseByNameLength and makeRegal functions.

// You should be able to write the body of both functions in one line; there's no trick here - it's just practice.


const increaseByNameLength = function (money, name) { return name.length * money }
const makeRegal = function (name) { return "his royal highness " + name + "," }

const turnToKing = function (name, money) {
    name = name.toUpperCase()
    money = increaseByNameLength(money, name)
    name = makeRegal(name)

    console.log(name + " has " + money + " gold coins")
}

turnToKing("martin luther", 100) // should print "His Royal Highness, MARTIN LUTHER has 1300 gold coins"

