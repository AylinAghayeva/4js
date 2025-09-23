let a = prompt("Write the month");
if (a == 1 || a == "01") {
    console.log("January")
}
else if (a == 2 || a == "02") {
    console.log("February")
}
else if (a == 3 || a == "03") {
    console.log("March")
}
else if (a == 4 || a == "04") {
    console.log("April")
}
else if (a == 5 || a == "05") {
    console.log("May")
}
else if (a == 6 || a == "06") {
    console.log("June")
}
else if (a == 7 || a == "07") {
    console.log("July")
}
else if (a == 8 || a == "08") {
    console.log("Auqust")
}
else if (a == 9 || a == "09") {
    console.log("September")
}
else if (a == 10 || a == "10") {
    console.log("October")
}
else if (a == 11 || a == "11") {
    console.log("November")
}
else if (a == 12 || a == "12") {
    console.log("December")
}
else {
    console.log("Invalid month number")
}


let q = prompt("M or F?")
if (q == "M") {
    console.log("Male")
}
else {
    console.log("Female")
}

let u = prompt("M or F?")
switch (u) {
    case "M":
        console.log("Male")
        break;
    case "F":
        console.log("Female")
        break;
}


// let e = prompt("M or F?")
// e == M ? "Male" : e == F ? "Female" : "Invalid input"