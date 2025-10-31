function calculateAge() {
  const dobInput = document.getElementById("dob").value;
  if (!dobInput) {
    alert("Please select your date of birth!");
    return;
  }

  const dob = new Date(dobInput);
  const currentDate = new Date();

  let years = currentDate.getFullYear() - dob.getFullYear();
  let months = currentDate.getMonth() - dob.getMonth();
  let days = currentDate.getDate() - dob.getDate();

  // Adjust for negative days
  if (days < 0) {
    months--;
    const prevMonth = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      0
    );
    days += prevMonth.getDate();
  }

  // Adjust for negative months
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById(
    "ageResult"
  ).textContent = `${years} years, ${months} months, ${days} days`;
}
