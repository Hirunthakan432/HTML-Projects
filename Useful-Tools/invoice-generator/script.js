const itemsContainer = document.querySelector("#items");
const currency = new Intl.NumberFormat(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
function addItem(description = "", quantity = 1, rate = 0) {
  const row = document.createElement("div");
  row.className = "item-row";
  const desc = document.createElement("input"); desc.placeholder = "Description"; desc.value = description; desc.setAttribute("aria-label","Item description");
  const qty = document.createElement("input"); qty.type = "number"; qty.min = "0"; qty.step = "0.01"; qty.value = quantity; qty.setAttribute("aria-label","Quantity");
  const price = document.createElement("input"); price.type = "number"; price.min = "0"; price.step = "0.01"; price.value = rate; price.setAttribute("aria-label","Rate");
  const remove = document.createElement("button"); remove.type = "button"; remove.className = "remove"; remove.textContent = "×"; remove.setAttribute("aria-label","Remove item");
  [desc,qty,price].forEach(input => input.addEventListener("input", updatePreview));
  remove.addEventListener("click", () => { row.remove(); updatePreview(); });
  row.append(desc,qty,price,remove); itemsContainer.append(row); updatePreview();
}
function value(id) { return document.querySelector("#"+id).value.trim(); }
function safeNumber(input) { const number = Number(input); return Number.isFinite(number) && number > 0 ? number : 0; }
function updatePreview() {
  document.querySelector("#previewBusiness").textContent = value("business") || "Your Business Name";
  document.querySelector("#previewAddress").textContent = value("address");
  document.querySelector("#previewCustomer").textContent = value("customer") || "Customer name";
  document.querySelector("#previewNumber").textContent = value("invoiceNumber") || "—";
  const date = value("invoiceDate");
  document.querySelector("#previewDate").textContent = date ? new Date(date+"T00:00:00").toLocaleDateString() : "";
  const body = document.querySelector("#previewItems"); body.replaceChildren();
  let subtotal = 0;
  [...itemsContainer.children].forEach(row => {
    const inputs = row.querySelectorAll("input");
    const description = inputs[0].value.trim() || "Item or service";
    const quantity = safeNumber(inputs[1].value);
    const rate = safeNumber(inputs[2].value);
    const amount = quantity * rate; subtotal += amount;
    const tr = document.createElement("tr");
    [description, String(quantity), currency.format(rate), currency.format(amount)].forEach((text,index) => {
      const td = document.createElement("td"); td.textContent = text;
      if (index === 3) td.className = "align-right";
      tr.append(td);
    });
    body.append(tr);
  });
  const taxRate = Math.min(100,Math.max(0,safeNumber(value("taxRate"))));
  const tax = subtotal * taxRate / 100;
  document.querySelector("#subtotal").textContent = currency.format(subtotal);
  document.querySelector("#taxAmount").textContent = currency.format(tax);
  document.querySelector("#grandTotal").textContent = currency.format(subtotal+tax);
  document.querySelector("#previewNotes").textContent = value("notes") || "Thank you for your business.";
}
document.querySelectorAll(".editor input,.editor textarea").forEach(input => input.addEventListener("input", updatePreview));
document.querySelector("#addItem").addEventListener("click", () => addItem());
document.querySelector("#print").addEventListener("click", () => window.print());
document.querySelector("#invoiceDate").value = new Date().toISOString().slice(0,10);
addItem("Website design",1,150);
addItem("Maintenance",1,40);