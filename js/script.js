const output = document.getElementById("output");

function showCard(title, content) {
  output.innerHTML += `
    <div class="card">
      <h3>${title}</h3>
      <p>${content}</p>
    </div>
  `;
}


const hobbies = ["reading", "football", "coding", "music", "drawing"];
let hobbiesText = "";
hobbiesText += "First hobby: " + hobbies[0] + "<br>";
hobbiesText += "Number of hobbies: " + hobbies.length + "<br>";

hobbies.push("gaming");
hobbiesText += "After push('gaming'): " + hobbies.join(", ") + "<br>";

hobbies.pop();
hobbiesText += "After pop(): " + hobbies.join(", ") + "<br>";

hobbies[1] = "swimming";
hobbiesText += "After changing index 1: " + hobbies.join(", ");

showCard("Hobbies Array", hobbiesText);


let numbers1to10 = "";
for (let i = 1; i <= 10; i++) {
  numbers1to10 += i + " ";
}
showCard("Numbers 1 to 10 (for loop)", numbers1to10);


const number = 7;
let timesTable = "";
for (let i = 1; i <= 12; i++) {
  timesTable += number + " x " + i + " = " + (number * i) + "<br>";
}
showCard("Times Table of 7", timesTable);


let hobbyList = "";
for (const hobby of hobbies) {
  hobbyList += "I enjoy " + hobby + "<br>";
}
showCard("My Hobbies (for...of loop)", hobbyList);


let countdown = 5;
let countdownText = "";
while (countdown > 0) {
  countdownText += countdown + "<br>";
  countdown--;
}
countdownText += "<strong>Go!</strong>";
showCard("Countdown (while loop)", countdownText);


const numbers = [10, 20, 30, 40, 50];
let total = 0;
for (const num of numbers) {
  total = total + num;
}
showCard(
  "Total of Numbers Array",
  "Numbers: " + numbers.join(", ") + "<br>Total: <strong>" + total + "</strong>"
);
