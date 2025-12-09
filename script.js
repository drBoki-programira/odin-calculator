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

let current = {
    number: null,
    operation: null,
    result: null,
}

function enterNumber(event) {
    const newDigit = event.target.textContent
    let currentDisplay = number.textContent
    current.number = parseFloat(currentDisplay + newDigit)
    number.textContent = current.number
}

function enterOperation(event) {
    const op = event.target.textContent
    if (!calculation.textContent) {
        current.result = current.number
    } else {
        current.result = operate(current.result, current.number, current.operation)
    }

    current.operation = op
    calculation.textContent = `${current.result} ${op}`
    number.textContent = ""
}

const digits = document.querySelectorAll(".digit")
const operations = document.querySelectorAll(".operation")
const equal = document.querySelector(".equal")
const calculation = document.querySelector("#calculation")
const number = document.querySelector("#number")

digits.forEach(digit => digit.addEventListener("click", enterNumber))
operations.forEach(operation => operation.addEventListener("click", enterOperation))
equal.addEventListener("click", () => {
    let finalResult = operate(current.result, current.number, current.operation)
    calculation.textContent = `${current.result} ${current.operation} ${current.number} = ${finalResult}`
    number.textContent = finalResult
})



