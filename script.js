function calculateAge() {
    let birthDate = document.getElementById("birthDate").value;
    if (!birthDate) {
        document.getElementById("result").innerHTML = "Please select your birth date.";
        return;
    }

    let birth = new Date(birthDate);
    let today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }
    if (days < 0) {
        let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }

    document.getElementById("result").innerHTML = 
        `You are ${years} years, ${months} months, and ${days} days old.`;
}
