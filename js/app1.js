let string = "";
let memory = 0;

let buttons = document.querySelectorAll(".button");
let input = document.querySelector(".input");

Array.from(buttons).forEach((button) => {
  button.addEventListener("click", (e) => {
    let value = e.target.innerText;

    
    if (value === "C") {
      string = "";
      input.value = "";
    }

  
    else if (value === "=") {
      try {
        string = eval(string).toString();
        input.value = string;
      } catch {
        input.value = "Error";
        string = "";
      }
    }

  
    else if (value === "%") {
      try {
        string = (eval(string) / 100).toString();
        input.value = string;
      } catch {
        input.value = "Error";
        string = "";
      }
    }

    
    else if (value === "M+") {
      if (string !== "") {
        memory += Number(eval(string));
      }
    }

    
    else if (value === "M-") {
      if (string !== "") {
        memory -= Number(eval(string));
      }
    }

    
    else {
      string += value;
      input.value = string;
    }
  });
});
