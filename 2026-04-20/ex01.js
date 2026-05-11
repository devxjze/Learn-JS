// const kwh = 250;
// const total = 0;

// if (kwh <= 50) {
//     total = kwh * 1.678;
// } else if (kwh <= 100) {
//     total = 50 * 1.678 + (kwh - 50) * 1.734;
// } else if (kwh <= 200) {
//     total = 50 * 1.678 + 50 * 1.734 + (kwh - 100) * 2.014;
// } else if (kwh <= 300) {
//     total = 50 * 1.678 + 50 * 1.734 + 100 * 2.014 + (kwh - 200) * 2.536;
// } else if (kwh <= 400) {
//     total =
//         50 * 1.678 +
//         50 * 1.734 +
//         100 * 2.014 +
//         200 * 2.536 +
//         (kwh - 300) * 2.834;
// } else if (kwh <= 500) {
//     total =
//         50 * 1.678 +
//         50 * 1.734 +
//         100 * 2.014 +
//         200 * 2.536 +
//         300 * 2.834 +
//         300 * 2.834 +
//         (kwh - 400) * 2.927;
// }

function checkNumber(n) {
    if (n % 2 === 0) {
        console.log(`${n} la so chan`);
    } else console.log(`${n} la so le`);
}

checkNumber(4);
