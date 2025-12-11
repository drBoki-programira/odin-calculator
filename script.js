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
    if (b === 0) {
        alert("Zero division! I'm gonna ignore that.\nContinue with your previous number.")
        return a
    }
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

let calc = {
    operand_1: null,
    operand_2: null,
    operation: null,
    result: null,
    getResult: function() {
        this.result = operate(this.operand_1, this.operand_2, this.operation)
    }
}

function enterNumber(event) {
    // clear screen after final calculation
    if (calculation.textContent.includes("=")) {
        calculation.textContent = ""
    }
    // maximum digits to be entered
    if (number.textContent.length < 11) {
        const newDigit = event.target.textContent
        number.textContent += newDigit
        current.number = parseFloat(number.textContent)    
    }
}

function enterOperation(event) {
    // only works if at least one number is entered first
    if (number.textContent) {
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
}

const digits = document.querySelectorAll(".digit")
const operations = document.querySelectorAll(".operation")
const equal = document.querySelector(".equal")
const dot = document.querySelector(".dot")
const clear = document.querySelector(".clear")
const del = document.querySelector(".delete")
const calculation = document.querySelector("#calculation")
const number = document.querySelector("#number")

digits.forEach(digit => digit.addEventListener("click", enterNumber))
operations.forEach(operation => operation.addEventListener("click", enterOperation))

equal.addEventListener("click", () => {
    // only works if at least one number is entered and operation was previously selected
    if (number.textContent && current.operation) {
        let finalResult = operate(current.result, current.number, current.operation)
        calculation.textContent = `${current.result} ${current.operation} ${current.number} = ${finalResult}`
        current.operation = ""
        number.textContent = ""
    }
})
dot.addEventListener("click", () => {
    if (!number.textContent.includes(".")) {
        number.textContent += "."
    }
})
clear.addEventListener("click", () => {
    current.operation = ""
    calculation.textContent = ""
    number.textContent = ""
})
del.addEventListener("click", () => {
    number.textContent = number.textContent.slice(0, -1)
})


