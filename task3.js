    function ConvertNumber() {
      const num = parseInt(document.getElementById("inputNumber").value);
      const format = document.getElementById("formatSelect").value;
      const resultDiv = document.getElementById("result");

      if (isNaN(num)) {
        resultDiv.innerText = "Please enter a valid number.";
        resultDiv.style.color = "red";
        return;
      }

      let result = "";
      if (format === "octal") {
        result = num.toString(8);
      } else if (format === "hexadecimal") {
        result = num.toString(16).toUpperCase();
      } else if (format === "binary") {
        result = num.toString(2);
      } else if (format === "decimal") {
        result = num.toString(10);
      }

      resultDiv.style.color = "black";
      resultDiv.innerText = `Converted Value: ${result}`;
    }
