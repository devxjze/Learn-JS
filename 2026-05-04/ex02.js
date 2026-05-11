// const student = {
//     name: "Tran van a",
//     age: 18,
//     adress: "Saigon",
//     doHomeWork: function () {
//         console.log(`${this.name} is do home work`);
//     },
// };

// console.log(student);

// const mentor = { ...student };
// mentor.name = "bang";
// mentor.doHomeWork();

const student = {
    name: "Tran van b",
    age: 18,
    adress: {
        city: "SG",
    },
};

// const teacher = {
//     name: "Tran van c",
//     age: 18,
//     adress: "Saigon",
// };

const teacher = structuredClone(student);
teacher.adress.city = "HN";

console.log(student);
console.log(teacher);
