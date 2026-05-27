const birthDateEl = document.getElementById("birth-date");
const calculateBtnEl = document.getElementById("calculate-btn");
const resultInfoEl = document.getElementById("result-info");

function updateAge() {
  const birthDateElValue = birthDateEl.value;
  if (birthDateElValue === "") {
    resultInfoEl.textContent = "Please enter your birth date.";
  }
  else {
    const age = getAge(birthDateElValue);
    resultInfoEl.textContent = `Your age is ${age} ${age>1 ? "years" : "year"} old.`;
  }

}

function getAge(birthDateElValue) {
  const today = new Date();
  const birthDate = new Date(birthDateElValue);
  let age = today.getFullYear() - birthDate.getFullYear();
  const month = today.getMonth() - birthDate.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
calculateBtnEl.addEventListener("click", updateAge);