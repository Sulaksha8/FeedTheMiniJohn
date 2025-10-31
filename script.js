    // Fun plant facts
    const facts = [
      "Mini Johns are a minature version of John",
      "Mini Johns have all the powers of every John but the powers are weaker.",
      "Mini Johns are the second most smallest type of John. The smallest is a Small John.",
      "Mini Johns were created when John crammed every John except John and Joe John John with a Small John.",
      "Mini Johns may be small but do not underestimate their power, they can lift a double-decker bus."
      // "Mini Johns are amazing."
    ];

    // Load saved data
    let days = localStorage.getItem('daysMiniJohnCaredFor') || 0;
    let lastFed = localStorage.getItem('lastFed');
    let miniJohnName = localStorage.getItem('miniJohnName') || 'Mini John';

    document.getElementById('miniJohnName').textContent = miniJohnName;
    document.getElementById('days').textContent = days;
    document.getElementById('fact').textContent = randomFact();

    // Pick a random fact
    function randomFact() {
      return facts[Math.floor(Math.random() * facts.length)];
    }

    // Water the plant
    function feedMiniJohn() {
      const today = new Date().toDateString();
      if (today !== lastFed) {
        days++;
        localStorage.setItem('daysMiniJohnCaredFor', days);
        localStorage.setItem('lastFed', today);
        document.getElementById('days').textContent = days;
        document.getElementById('fact').textContent = randomFact();
        // updatePlantImage();
      } else {
        alert("You already fed Mini John today!");
      }
    }

    // Set plant name
    function setminiJohnName() {
      const input = document.getElementById('nameInput').value.trim();
      if (input) {
        miniJohnName = input;
        localStorage.setItem('miniJohnName', input);
        document.getElementById('miniJohnName').textContent = input;
      }
    }

    // // Change plant image as it grows
    // function updatePlantImage() {
    //   const plant = document.getElementById('plant');
    //   if (days < 3)
    //     plant.src = "https://i.imgur.com/TrVnM9K.png"; // Seed
    //   else if (days < 7)
    //     plant.src = "https://i.imgur.com/x3gZk0m.png"; // Sprout
    //   else
    //     plant.src = "https://i.imgur.com/nUN9xsv.png"; // Flower
    // }

    // updatePlantImage();