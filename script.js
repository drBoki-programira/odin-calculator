function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    return a / b
}

function operate(operand_1, operand_2, operation) {
    let result = null
    switch (operation) {
        case "+":
            result = add(operand_1, operand_2)
            break
        case "-":
            result = subtract(operand_1, operand_2)
            break
        case "*":
            result = multiply(operand_1, operand_2)
            break
        case "/":
            result = divide(operand_1, operand_2)
            break
    }
    return result
}