const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");

let str = "";

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", (e) => {
    let innerHTML = e.target.innerHTML;

    if (innerHTML === "AC") {
      str = "";
    } else if (innerHTML === "DEL") {
      str = str.substring(0, str.length - 1);
    } else if (innerHTML === "=") {
      try {
        // Prevent "undefined" on empty input and convert result back to string
        str = str === "" ? "" : String(eval(str));
      } catch (error) {
        str = "Error";
      }
    } else {
      // Clear "Error" message before typing a new number
      if (str === "Error") str = "";
      str += innerHTML;
    }

    input.value = str;
  });
}