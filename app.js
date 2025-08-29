var age = +prompt("Enter your age:");
var nationality = prompt("Enter your nationality:");

if (age >= 18) {
    if (nationality === "Pakistani") {
        alert("You can apply for CNIC");
    } else {
        alert("Not eligible");
    }
} else {
    alert("Not eligible");
}
