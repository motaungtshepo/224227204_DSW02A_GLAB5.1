(function() {
    "use strict";

    const cars = [
        //Base six cars
        { name: "Beetle",      type: "Classic",   make: "VW",     image: "vw.png" },
        { name: "2002",        type: "Sedan",     make: "BMW",    image: "bmw.png" },
        { name: "300SL",       type: "Coupe",     make: "Benz",   image: "benz.png" },
        { name: "Quattro",     type: "Rally",     make: "Audi",   image: "audi.png" },
        { name: "Mustang",     type: "Fastback",  make: "Ford",   image: "ford.png" },
        { name: "2000GT",      type: "Sports",    make: "Toyota", image: "toyota.png" },
        // extra cars 
        { name: "E-Type",      type: "Roadster",  make: "Jaguar",    image: "jaguar.png" },
        { name: "Corvette",    type: "Stingray",  make: "Chevrolet", image: "chevrolet.png" }
    ];

    const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota","Jaguar", "Chevrolet"];

    
    const makeList    = document.getElementById("make-list");
    const carNameSpan = document.getElementById("car-name");
    const carTypeSpan = document.getElementById("car-type");
    const carImg      = document.getElementById("car-img");
    const guessBtn    = document.getElementById("guess-btn");
    const correctSpan = document.getElementById("correct");
    const totalSpan   = document.getElementById("total");

     
    let currentCar   = null;
    let correctCount = 0;
    let totalGuesses = 0;

    function populateMakeDropdown() {
        makes.forEach(make => {
            const option = document.createElement("option");
            option.value = make;
            option.textContent = make;
            makeList.appendChild(option);
        });
    }

    function getRandomCar() {
        const randomIndex = Math.floor(Math.random() * cars.length);
        return cars[randomIndex];
    }

    function displayCar(car) {
        carNameSpan.textContent = car.name;
        carTypeSpan.textContent = car.type;
        carImg.src = car.image;
        carImg.alt = `${car.make} ${car.name}`;
        carImg.classList.remove("hidden");
    }

    function updateCounters() {
        correctSpan.textContent = correctCount;
        totalSpan.textContent = totalGuesses;
    }

    function enableGuessButton() {
        guessBtn.classList.remove("disabled");
        guessBtn.disabled = false;
    }

    function disableGuessButton() {
        guessBtn.classList.add("disabled");
        guessBtn.disabled = true;
    }

    function initGame() {
        populateMakeDropdown();
        currentCar = getRandomCar();
        displayCar(currentCar);
        enableGuessButton();
        correctCount = 0;
        totalGuesses = 0;
        updateCounters();
    }

    //Guessing
    function handleGuess() {
        //Disable button while processing
        disableGuessButton();

        //dropdown
        const selectedMake = makeList.value;

        //Check if it is right
        if (selectedMake === currentCar.make) {
            correctCount++;
        }
        totalGuesses++;
        updateCounters();

        //Pick a new random car and display it
        currentCar = getRandomCar();
        displayCar(currentCar);

        
        enableGuessButton();
    }

    guessBtn.addEventListener("click", handleGuess);

    window.addEventListener("DOMContentLoaded", initGame);
})();