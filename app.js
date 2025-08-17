  let number = Math.floor(Math.random() * 10) + 1; 
  let totalChances = 3;  
  let used = 0;          
  let gameOn = true;    

  function makeGuess() {
    if (!gameOn) return; 

    let guess = +(document.getElementById("guessInput").value);

    if ((!guess) || guess < 1 || guess > 10) {
      alert("Select a number 1 to 10!");
    }

    used++;
    let left = totalChances - used;

    document.getElementById("used").innerText = used;
    document.getElementById("left").innerText = left;

    if (guess === number) {
      alert("You Win! You guessed the correct number.");
      gameOn = false;
    } else if (left > 0) {
      alert("Wrong guess! You have" + left + " chances");
    } else {
      alert("You lost! The correct number was" + number);
      gameOn = false;
    }
  }

  function restartGame() {
    number = Math.floor(Math.random() * 10) + 1;
    used = 0;
    gameOn = true;

    document.getElementById("guessInput").value = '';
    document.getElementById("used").innerText = used;
    document.getElementById("left").innerText = totalChances;

    alert("Game restarted. Try your luck again!");
  }

  function stopGame() {
    gameOn = false;
    alert("Game stopped.");
  }