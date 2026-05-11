// const numbers = [1, 5, 7, 8, 7, 9, 2];
// console.log(typeof numbers);

// const doSomeThing = () => console.log("Do smthing");

// doSomeThing();

// const sum = (a, b) => a + b;

// console.log(sum(2, 3));

const doSt = (prev, next) => {
    prev();
    next();
};

const goToStore = () => {
    console.log("Go CH");
};

const goBuye = () => {
    console.log("Go buy ");
};

const goHome = () => {
    console.log("Go home");
};

doSt(goToStore, goHome);
