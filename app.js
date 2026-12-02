"use strict";
document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number(document.querySelector("#amount").value),
    tip = Number(document.querySelector("#tip").value),
    people = Number(document.querySelector("#people").value);
  const out = document.querySelector("#result");
  if (
    !Number.isFinite(amount) ||
    amount < 0 ||
    !Number.isInteger(people) ||
    people < 1 ||
    tip < 0 ||
    tip > 100
  ) {
    out.textContent = "Check the bill, tip and number of people.";
    return;
  }
  const total = Math.round(amount * 100) + Math.round(amount * tip);
  const each = Math.floor(total / people),
    extra = total % people;
  out.textContent =
    "Total: " +
    (total / 100).toFixed(2) +
    ". Each person pays " +
    (each / 100).toFixed(2) +
    (extra
      ? "; " + extra + " person(s) add 0.01 to cover the remainder."
      : ".");
});
