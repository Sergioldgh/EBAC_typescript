function calculateAge (birthDate:string) : number {
    const dateBirth = new Date(birthDate);
    const today = new Date();
    
    let age = today.getFullYear() - dateBirth.getFullYear();
    
    const monthDifference = today.getMonth() - dateBirth.getMonth();
    const dayDifference = today.getDate() - dateBirth.getDate();

    if(monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)){
        age--;
    }

    return age;
}

const birthDate = "1978-06-09";
const age = calculateAge(birthDate);
console.log(`Fecha de nacimiento: ${birthDate} --> Edad: ${age}`);

const birthDate2 = "2002-12-20";
const age2 = calculateAge(birthDate2);
console.log(`Fecha de nacimiento: ${birthDate2} --> Edad: ${age2}`);