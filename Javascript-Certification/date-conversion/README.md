# Date Conversion Program

[Live Demo](https://tefol-hub.github.io/freeCodeCamp-Projects-and-Certs/Javascript-Certification/date-conversion/)
[Lab Instructions](https://www.freecodecamp.org/learn/javascript-v9/lab-date-conversion/lab-date-conversion)

## 📸 Preview
![Project Screenshot](./media/screenshot.png)

## 🎯 Project Goals
* **Objective:** Build a JavaScript utility that captures the current date and time and formats a given `Date` instance into numeric (`MM/DD/YYYY`) and long (`Month Day, Year`) representations using the `en-US` locale.
* **Current Timestamp Formatting:** Instantiated `new Date()` and formatted a status string displaying the full current date and time.
* **Locale-Based Short Formatting:** Implemented `formatDateMMDDYYYY()` using `Date.prototype.toLocaleDateString("en-US")`.
* **Long Date Formatting:** Implemented `formatDateLong()` using `getMonth()`, `getDate()`, and `getFullYear()` to output full month names, day numbers, and four-digit years.

## 🛠️ Technologies Used
* **JavaScript (ES6+):** `Date` object, `toLocaleDateString()`, `getMonth()`, `getDate()`, `getFullYear()`, template literals, arrays.
* **HTML5:** Entry page structure for running and inspecting script output.
* **CSS3:** Page styling and layout presentation.

## 🚀 How to Run
1. Navigate to: `cd Javascript-Certification/date-conversion`
2. Open `index.html` in your browser.
3. Open the **Developer Console (F12)** to inspect the formatted date outputs.