const student = {
    name: "Tran van a",
    age: 18,
    adress: "Saigon",
    doHomeWork: function () {
        console.log(`${this.name} is do home work`);
    },
};

// console.log(student);

const mentor = { ...student };
// mentor.name = "bang";
console.log(mentor);
