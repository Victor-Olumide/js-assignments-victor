let attendeeName = "Victor Olumide";
let attendeeAge = 20;
let numberOfTickets = 3;

let ticketPricePerPerson;

ticketPricePerPerson = attendeeAge < 18 ? 1500 : attendeeAge <= 25 ? 2500 : 3500;

let totalCost = ticketPricePerPerson * numberOfTickets;

let nameRegex = /^[A-Za-z\s]+$/;
let isNameValid = nameRegex.test(attendeeName);

let finalPrice;
let isStudentDiscountApplied = "No";

let isEligibleForDiscount = attendeeAge <= 25;
isStudentDiscountApplied = isEligibleForDiscount ? "Yes" : "No";
finalPrice = isEligibleForDiscount ? totalCost * 0.9 : totalCost;

console.log(`Hello ${attendeeName},
You are eligible for a student discount: ${isStudentDiscountApplied}
Total tickets: ${numberOfTickets}
Total price to pay: ${finalPrice}`);