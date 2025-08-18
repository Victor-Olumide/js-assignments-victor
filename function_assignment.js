//Question 1 - Function declaration
// console.log(calculateGrade(46))

// function calculateGrade (score){
//     let grade = ''
//     if (score > 0 && score <= 100){

//     if (score >70){
//         grade = 'A'
//     }
//     else if (score > 60){
//         grade = 'B'
//     }
//     else if (score > 50){
//         grade = 'C'
//     }
//     else if (score > 45){
//         grade = 'D'
//     }
//     else {
//         grade = 'F'
//     }
//     }
//     else{
//     console.log('Invalid score')
// }

//     return `Grade is : ${grade}`
// }


//Question 2 - Function expression
// const convertToCelsius = function(F){
//     let C
//         C = ((F - 32) * (5 / 9))
//     return (C.toFixed(2)*1)
// }
// console.log(convertToCelsius(245))


//Question 3 - Arrow Function

// const getEvenNumbers = (num) => {
//     // const num = [2, 3, 4, 5, 6, 7, 9, 8]
//     const evenNumbers = num.filter(n => n % 2 === 0)
//     return evenNumbers;
// }
// console.log(getEvenNumbers([23,23,45,68,98,44]));


// //Question 4 - Constructor function
// function Car(brand,model,year){
//     this.brand = brand
//     this.model = model
//     this.year = year

//     //METHOD FUNCTION
//     this. getCarInfo = function(){
//         return `${this.brand} ${this.model} (${this.year})`
//     }
// }
// const car1 = new Car("Toyota","Corolla",2015)
// console.log(car1.getCarInfo())


// //OBJECT METHOD
// const bankAccount = {
//     balance: 0,
//     deposit(amount) {
//         if (amount > 0) {
//             this.balance += amount;
//         } else {
//             console.log('Deposit amount must be positive');
//         }
//     },
//     withdraw(amount) {
//         if (amount > 0 && amount <= this.balance) {
//             this.balance -= amount;
//         } else if (amount > this.balance) {
//             console.log('Insufficient funds');
//         } else {
//             console.log('Withdraw amount must be positive');
//         }
//     },
//     checkBalance() {
//         console.log(`Balance: ${this.balance}`);
//     }
// };

// bankAccount.deposit(100);
// bankAccount.withdraw(30);
// bankAccount.checkBalance();

// //ANONYMOUS FUNCTION
const startCountdown = (tens) => {
    let time = tens;
    console.log(time);
    const interval = setInterval(() => {
        time -= 10;
        if (time > 0) {
            console.log(time);
        } else {
            console.log("Time's up!");
            clearInterval(interval);
        }
    }, 10000); // 10 seconds interval
};

startCountdown(50);