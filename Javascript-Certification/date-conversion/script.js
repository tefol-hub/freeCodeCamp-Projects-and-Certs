const currentDate = new Date();
const currentDateFormat = `Current Date and Time: ${currentDate}`;

console.log(currentDateFormat);

function formatDateMMDDYYYY(date) {
  return `Formatted Date (MM/DD/YYYY): ${date.toLocaleDateString("en-US")}`;
}

function formatDateLong(date) {
  const months = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ]
  return `Formatted Date (Month Day, Year): ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

console.log();
console.log(formatDateMMDDYYYY(currentDate), "\n");
console.log(formatDateLong(currentDate), "\n");

// Output Logs
// Current Date and Time: Thu Nov 26 2026 07:31:06 GMT+0200 (South Africa Standard Time)

// Formatted Date (MM/DD/YYYY): 11/26/2026 

// Formatted Date (Month Day, Year): November 26, 2026 
