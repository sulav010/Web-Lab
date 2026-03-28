var currentDate = new Date();
var displayYear = currentDate.getFullYear();
var displayMonth = currentDate.getMonth();

var monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

function buildCalendar() {
    var grid = document.getElementById("cal-grid");
    var label = document.getElementById("month-year");

    grid.innerHTML = "";
    label.textContent = monthNames[displayMonth] + " " + displayYear;

    var firstDay = new Date(displayYear, displayMonth, 1).getDay();
    var totalDays = new Date(displayYear, displayMonth + 1, 0).getDate();

    var today = new Date();

    for (var i = 0; i < firstDay; i++) {
        var empty = document.createElement("div");
        empty.classList.add("empty");
        grid.appendChild(empty);
    }

    for (var d = 1; d <= totalDays; d++) {
        var cell = document.createElement("div");
        cell.classList.add("day");
        cell.textContent = d;

        if (
            d === today.getDate() &&
            displayMonth === today.getMonth() &&
            displayYear === today.getFullYear()
        ) {
            cell.classList.add("today");
        }

        grid.appendChild(cell);
    }
}

document.getElementById("prev-btn").addEventListener("click", function() {
    displayMonth--;
    if (displayMonth < 0) {
        displayMonth = 11;
        displayYear--;
    }
    buildCalendar();
});

document.getElementById("next-btn").addEventListener("click", function() {
    displayMonth++;
    if (displayMonth > 11) {
        displayMonth = 0;
        displayYear++;
    }
    buildCalendar();
});

buildCalendar();
