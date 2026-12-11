/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?

let costPerDay = 0;
let daysSelected = 0;
let calculatedCost = 0;
let costLabel = document.getElementById("calculated-cost");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

// 1. Select all buttons with the target class
let buttons = document.querySelectorAll(".days");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("clicked") == false) {
      daysSelected += 1;
      button.classList.add("clicked");
    } else {
      daysSelected -= 1;
      button.classList.remove("clicked");
    }
  });
});

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

let clearButton = document.getElementById("clear-button");

clearButton.addEventListener("click", clearPage);

function clearPage() {
  calculatedCost = 0;
  daysSelected = 0;
  buttons.forEach((button) => {
    button.classList.remove("clicked");
  });
  costLabel.innerHTML = calculatedCost;
}

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

let halfDayButton = document.getElementById("half");

halfDayButton.addEventListener("click", calculateHalf);

function calculateHalf() {
  costPerDay = 20;
  halfDayButton.classList.add("clicked");
  fullDayButton.classList.remove("clicked");
  calculatedCost = costPerDay * daysSelected;
  costLabel.innerHTML = calculatedCost;
}

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

let fullDayButton = document.getElementById("full");

fullDayButton.addEventListener("click", calculateFull);

function calculateFull() {
  costPerDay = 35;
  fullDayButton.classList.add("clicked");
  halfDayButton.classList.remove("clicked");
  calculatedCost = costPerDay * daysSelected;
  costLabel.innerHTML = calculatedCost;
}

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
