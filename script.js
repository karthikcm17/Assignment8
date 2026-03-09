let display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";

function getNum(num)
{
    if(operator == "")
    {
        firstNumber = firstNumber + num;
        display.value = firstNumber;
    }
    else
    {
        secondNumber = secondNumber + num;
        display.value = firstNumber + operator + secondNumber;
    }
}

function getOperator(op)
{
    if(firstNumber != "")
    {
        operator = op;
        display.value = firstNumber + operator;
    }
}

function clearDisplay()
{
    firstNumber = "";
    secondNumber = "";
    operator = "";
    display.value = "";
}

function deleteLast()
{
    if(secondNumber != "")
    {
        secondNumber = secondNumber.slice(0,-1);
    }
    else if(operator != "")
    {
        operator = "";
    }
    else
    {
        firstNumber = firstNumber.slice(0,-1);
    }

    display.value = firstNumber + operator + secondNumber;
}

function calculate()
{
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let result = 0;

    if(operator == "+")
        result = num1 + num2;

    else if(operator == "-")
        result = num1 - num2;

    else if(operator == "*")
        result = num1 * num2;

    else if(operator == "/")
    {
        if(num2 == 0)
        {
            display.value = "Error";
            return;
        }

        result = num1 / num2;
    }

    display.value = result;

    firstNumber = "";
    secondNumber = "";
    operator = "";
}