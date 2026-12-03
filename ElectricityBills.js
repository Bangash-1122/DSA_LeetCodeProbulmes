// Electricity billing concept

let unit = Number(prompt("Enter the number of units consumed:")); //700
let amount = 0;

if (unit > 400) {
    amount = (unit - 400) * 13; // 3900
    unit = 400;
}// 400
