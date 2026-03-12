    //1. Construct if and if… else statements that meet the following:

    //a) Display a dialog box confirming a user is 25 years old and up.
    let userAge = prompt("Please enter your age:");

    if (userAge >= 25) {
        alert("Confirmed: You are 25 years old or above.");
    } else {
        alert("You are younger than 25.");
    }

    //b) Display a dialog box confirming a user entered a number less than 100
    let userNumber = prompt("Enter any number:");

    if (userNumber < 100) {
        alert("You entered a value less than 100.");
    } else {
        alert("The number you entered is 100 or greater.");
    }

    //2. Construct for loops that meet the following tasks: 

    let result = "Numbers from 0 to 30:\n";

    //a) Print the numbers 0-30, one number per line.
    for (let i = 0; i <= 30; i++) {
        result += i + "\n";
    }

    //  b) Print only the even values from 0-40, one number per line.

    result += "\nEven numbers from 0 to 40:\n";

    for (let i = 0; i <= 40; i++) {
        if (i % 2 === 0) {
            result += i + "\n";
        }
    }

    //c) Print the numbers 40 to 10 in descending order, but only if the numbers are multiples of 3.
    result += "\nMultiples of 3 from 40 down to 10:\n";

    for (let i = 40; i >= 10; i--) {
        if (i % 3 === 0) {
            result += i + "\n";
        }
    }

    document.getElementById("output").textContent = result;