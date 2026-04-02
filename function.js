let x= "";
let y="";
let z="";
const dis = document.getElementById("display");
const buttons = document.querySelectorAll(".new button")

buttons.forEach(button =>{
    button.addEventListener("click", ()=>{
        const value = button.value;

      if (!isNaN(value)) {
        // It's a number
        if (y === "") {
          x += value;
          dis.textContent = x;
        } else {
          z += value;
          dis.textContent = z;
        }
      } else if (["+", "-", "*", "/"].includes(value)) {
        // It's an operator
        y = value;
        dis.textContent = y;
      } else if (value === "=") {
        // Do the calculation
        let result = eval(x + y + z);
        dis.textContent = result;
        
        // Reset for next calculation
        x = result.toString();
        y = "";
       z = "";
      } else if (value === "C") {
        // Clear everything
        x = "";
       y = "";
        z = "";
        dis.textContent = "";
      }
    });
  });