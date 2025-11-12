let fitnessLog = [];

function addEntry() {
  const date = document.getElementById("date").value;
  const steps = document.getElementById("steps").value;
  const calories = document.getElementById("calories").value;
  const workout = document.getElementById("workout").value;

  if (date && steps && calories && workout) {
    fitnessLog.push({ date, steps, calories, workout });
    displayLog();
    clearForm();
  }
}

function displayLog() {
  const table = document.getElementById("logTable");
  table.innerHTML = "";

  fitnessLog.forEach(entry => {
    const row = `<tr>
      <td>${entry.date}</td>
      <td>${entry.steps}</td>
      <td>${entry.calories}</td>
      <td>${entry.workout}</td>
    </tr>`;
    table.innerHTML += row;
  });
}

function clearForm() {
  document.getElementById("date").value = "";
  document.getElementById("steps").value = "";
  document.getElementById("calories").value = "";
  document.getElementById("workout").value = "";
}