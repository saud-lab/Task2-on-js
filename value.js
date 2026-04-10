  const form = document.getElementById("myForm");
    const input = document.getElementById("userInput");
    const result = document.getElementById("result");

    const givenValue = "804"; // 🔹 yahan apni value set karo

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      if (input.value === givenValue) {
        result.textContent = "True ✅";
        result.className = "result true";

        // Submit simulation (real submit ke liye redirect ya API call kar sakte ho)
        console.log("Form Submitted Successfully");
      } else {
        result.textContent = "False ❌";
        result.className = "result false";
      }
    });