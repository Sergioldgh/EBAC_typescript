function calculateAge(birthDate) {
    var dateBirth = new Date(birthDate);
    var today = new Date();
    var age = today.getFullYear() - dateBirth.getFullYear();
    var monthDifference = today.getMonth() - dateBirth.getMonth();
    var dayDifference = today.getDate() - dateBirth.getDate();
    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
        age--;
    }
    return age;
}
var birthDate = "1978-06-09";
var age = calculateAge(birthDate);
console.log("Fecha de nacimiento: ".concat(birthDate, " --> Edad: ").concat(age));
var birthDate2 = "2002-12-20";
var age2 = calculateAge(birthDate2);
console.log("Fecha de nacimiento: ".concat(birthDate2, " --> Edad: ").concat(age2));
