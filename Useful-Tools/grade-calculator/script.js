const rows = document.querySelector("#gradeRows");
const message = document.querySelector("#message");
const defaultRows = [
  {name:"Assignment", mark:"", weight:"20"},
  {name:"Midterm exam", mark:"", weight:"30"},
  {name:"Final exam", mark:"", weight:"50"}
];
function addRow(data = {name:"",mark:"",weight:""}) {
  const tr = document.createElement("tr");
  const fields = [
    {value:data.name, placeholder:"Assessment name", type:"text", label:"Assessment name"},
    {value:data.mark, placeholder:"0–100", type:"number", label:"Mark percentage"},
    {value:data.weight, placeholder:"Weight", type:"number", label:"Weight percentage"}
  ];
  fields.forEach((field, index) => {
    const td = document.createElement("td");
    const input = document.createElement("input");
    input.type = field.type;
    input.value = field.value;
    input.placeholder = field.placeholder;
    input.setAttribute("aria-label", field.label);
    if (index > 0) { input.min = "0"; input.max = "100"; input.step = "0.01"; }
    td.append(input);
    tr.append(td);
  });
  const action = document.createElement("td");
  const remove = document.createElement("button");
  remove.type = "button"; remove.className = "remove"; remove.textContent = "×";
  remove.setAttribute("aria-label","Remove assessment");
  remove.addEventListener("click", () => { tr.remove(); calculate(); });
  action.append(remove); tr.append(action); rows.append(tr);
}
function calculate() {
  const entries = [...rows.querySelectorAll("tr")].map(tr => {
    const inputs = tr.querySelectorAll("input");
    return {mark:Number(inputs[1].value), weight:Number(inputs[2].value), markText:inputs[1].value, weightText:inputs[2].value};
  }).filter(item => item.markText !== "" || item.weightText !== "");
  let weighted = 0, totalWeight = 0;
  for (const item of entries) {
    if (item.markText === "" || item.weightText === "" || !Number.isFinite(item.mark) || !Number.isFinite(item.weight) || item.mark < 0 || item.mark > 100 || item.weight < 0 || item.weight > 100) {
      message.textContent = "Enter marks and weights between 0 and 100, or leave both fields empty.";
      return;
    }
    weighted += item.mark * item.weight;
    totalWeight += item.weight;
  }
  if (totalWeight === 0) {
    message.textContent = "Add at least one mark and a weight to calculate.";
    showResult(null, 0);
    return;
  }
  const result = weighted / totalWeight;
  message.textContent = totalWeight === 100 ? "Your weights total 100%." : "Your weights total " + totalWeight.toFixed(2) + "%. Result is calculated from the entered weight.";
  showResult(result, totalWeight);
}
function showResult(value, weight) {
  document.querySelector("#result").innerHTML = value === null ? "—<span>%</span>" : value.toFixed(2) + "<span>%</span>";
  document.querySelector("#weightTotal").textContent = weight.toFixed(2) + "%";
  document.querySelector("#meterFill").style.width = (value === null ? 0 : Math.max(0,Math.min(100,value))) + "%";
  const label = value === null ? "Add your marks to begin" : value >= 90 ? "Excellent progress" : value >= 75 ? "Very good progress" : value >= 60 ? "Good progress" : value >= 50 ? "Keep building your skills" : "Review your topics and keep practising";
  document.querySelector("#gradeLabel").textContent = label;
}
document.querySelector("#addRow").addEventListener("click", () => addRow());
document.querySelector("#calculate").addEventListener("click", calculate);
document.querySelector("#reset").addEventListener("click", () => {
  rows.replaceChildren(); defaultRows.forEach(addRow); message.textContent = ""; showResult(null,0);
});
defaultRows.forEach(addRow);