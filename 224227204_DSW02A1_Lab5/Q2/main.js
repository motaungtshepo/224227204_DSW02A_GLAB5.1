(function() {
    "use strict";


    const surnameInput = document.getElementById("surname");
    const fontSelect = document.getElementById("font");
    const outputDiv = document.getElementById("output");
    const blendBtn= document.getElementById("blendBtn");

    // Radio buttons
    const sequentialRadio = document.querySelector('input[value="seq"]');
    const randomRadio = document.querySelector('input[value="rand"]');
    const reverseRadio = document.querySelector('input[value="rev"]');


    // Helper Functions
    function clearOutput() {
        outputDiv.innerHTML = "";
    }

    function getSelectedPositionMode() {
        if (sequentialRadio.checked) return "seq";
        if (randomRadio.checked)    return "rand";
        return "rev";
    }

    //Blend function
    function blendSurname() {
        clearOutput();

        const surname = surnameInput.value.trim();
        if (surname === "") return;   // Nothing to do if empty

        // Get styling values
        const fontFamily = fontSelect.value;

        const color      = "black";         
        const baseSize   = 16;                 
        const spacing    = 0;                  
        const letterSize = 40;      
        
        const mode       = getSelectedPositionMode();

        const letters = surname.split("");
        const totalLetters = letters.length;

        // sequential/reverse positions
        const step = 15 + spacing;   // 15px base interval + extra spacing

        letters.forEach((char, index) => {
            const span = document.createElement("span");
            span.className = "letter";
            span.textContent = char;
            span.style.fontFamily = fontFamily;
            span.style.fontSize = (baseSize + letterSize) + "px";
            

            let x, y;

            if (mode === "seq") {
                
                x = 15 + index * step;
                y = 15 + index * step;
            } else if (mode === "rev") {
                //Reverse
                const revIndex = totalLetters - 1 - index;
                x = 15 + revIndex * step;
                y = 15 + revIndex * step;
            } else {
                
                x = Math.floor(Math.random() * 301);
                y = Math.floor(Math.random() * 101);
            }

            span.style.left = x + "px";
            span.style.top = y + "px";

            outputDiv.appendChild(span);
        });
    }

    
    blendBtn.addEventListener("click", blendSurname);

})();