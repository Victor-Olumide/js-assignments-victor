let studentName = "Victor Olumide"
let nameRegex = /^[A-Za-z\s]+$/
let isNameValid = nameRegex.test(studentName)
// console.log(isNameValid)

let studentPhoneNumber = "08076364031"
let phoneNumberRegex = /^0\d{10}$/
let isPhoneNumberValid = phoneNumberRegex.test(studentPhoneNumber)
// console.log(isPhoneNumberValid)

let universityInitials = "abuad"

let generateEmail = studentName.toLowerCase().split(' ').join('') + studentPhoneNumber.slice(7) + "@" + universityInitials.toLowerCase() + ".edu"
// console.log(generateEmail)

let result = (isNameValid && isPhoneNumberValid) ? "Success... Your university email is: " + generateEmail : "Error: The provided name or phone number is invalid."

console.log(result)