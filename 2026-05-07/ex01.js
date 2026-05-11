// Vong lap for
// let sum = 0;

// for (let i = 0; i < 5; i++) {
//     sum = sum + i;
// }
// console.log(sum);

// const students = [
//     { id: 1, name: "A", age: 20 },
//     { id: 2, name: "B", age: 21 },
//     { id: 3, name: "C", age: 22 },
//     { id: 4, name: "D", age: 23 },
// ];
// // in ra ten hv co tuoi lon hon hoac bang 21

// for (let i = 0; i < students.length; i++) {
//     if (students[i].age >= 21) {
//         console.log(students[i].name);
//     }
// }

// const employee = [
//     { id: 1, name: "A", salary: 200000 },
//     { id: 2, name: "B", salary: 210000 },
//     { id: 3, name: "C", salary: 280000 },
//     { id: 4, name: "D", salary: 180000 },
//     { id: 5, name: "D", salary: null },
// ];
// tinh luong trung binh cua cac nv

// let sum = 0;
// let count = 0;
// for (let i = 0; i < employee.length; i++) {
//     if (employee[i].salary !== null) {
//         sum = sum + employee[i].salary;
//         count++;
//     }
// }

// const argSalary = sum / count;
// console.log(argSalary);

const province = [
    { id: 1, name: "HA NOI" },
    { id: 2, name: "TP HCM" },
    { id: 3, name: "DA NANG" },
    { id: 4, name: "HAI PHONG" },
    { id: 5, name: "CAN THO" },
    { id: 6, name: "QUANG NINH" },
    { id: 7, name: "NGHE AN" },
    { id: 8, name: "THANH HOA" },
    { id: 9, name: "BINH DUONG" },
    { id: 10, name: "DONG NAI" },
];

const customers = [
    { id: 1, name: "Nguyen Cong Minh", provinceId: 1 },
    { id: 2, name: "Tran Thi Lan", provinceId: 2 },
    { id: 3, name: "Le Van Huy", provinceId: 3 },
    { id: 4, name: "Pham Ngoc Anh", provinceId: 1 },
    { id: 5, name: "Hoang Gia Bao", provinceId: 4 },
    { id: 6, name: "Vo Thanh Tung", provinceId: 5 },
    { id: 7, name: "Dang Thu Ha", provinceId: 2 },
    { id: 8, name: "Bui Quoc Dat", provinceId: 6 },
    { id: 9, name: "Do Minh Quan", provinceId: 7 },
    { id: 10, name: "Nguyen Thi Mai", provinceId: 8 },
];

let infoCustomer = "";

for (let i = 0; i < province.length; i++) {
    for (let j = 0; j < customers.length; j++) {
        if (province[i].id === customers[j].provinceId) {
            infoCustomer += province[i].name + " - " + customers[j].name + "\n";
        }
    }
}

console.log(infoCustomer);
