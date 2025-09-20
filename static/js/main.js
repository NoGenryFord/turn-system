//  Initialize function
const NextTurn = function (addEventListener = true) {
  let turn = 1;
  const btnNextTurn = document.getElementById("btnNextTurn");
  const counterTurnValue = document.getElementById("counterTurnValue");
  if (btnNextTurn && counterTurnValue) {
    btnNextTurn.addEventListener("click", () => {
      turn++;
      counterTurnValue.innerText = turn;
      turnScore = 100;
      ShowTurnScore(turnScore);
      updateBtnState(turnScore);
      console.log(`Turn: ${turn}, Score reset to ${turnScore}`);
    });
  } else {
    console.log("Element not found");
  }
};
// End Initialize function

// Call function
NextTurn();
// End Call function

let coins = 0;

let turnScore = 100;

const ShowTurnScore = (actualScore = turnScore) => {
  const scoreElement = document.getElementById("scoreTurnValue");
  scoreElement.innerText = actualScore;
};

const updateBtnState = (score) => {
  const btnAddCoins = document.getElementById("btnAddCoins");
  const btnRemoveCoins = document.getElementById("btnRemoveCoins");
  if (btnAddCoins && btnRemoveCoins) {
    if (score <= 0) {
      btnAddCoins.disabled = true;
      btnRemoveCoins.disabled = true;
    } else {
      btnAddCoins.disabled = false;
      btnRemoveCoins.disabled = false;
    }
  }
};

// Actions Tracker
const TrackAction = function (actionName, cost) {
  if (turnScore <= 0) {
    console.log("No more points left for this turn.");
    updateBtnState(turnScore);
    return turnScore;
  }
  turnScore = Math.max(0, turnScore - cost);
  console.log(
    `${actionName} performed, ${cost} points deducted, ${turnScore} remaining`
  );

  ShowTurnScore(turnScore);
  return turnScore;
};

ShowTurnScore();

const AddCoins = (addEventListener = true) => {
  //   let coins = 0;
  const btnAddCoins = document.getElementById("btnAddCoins");
  const coinValue = document.getElementById("coinsValue");

  if (btnAddCoins && coinValue) {
    btnAddCoins.addEventListener("click", () => {
      if (btnAddCoins.disabled) {
        return;
      }
      let addRandCoins = Math.round(Math.random() * 10);
      coins += addRandCoins;
      coinValue.innerText = coins;

      TrackAction("Add Coins", 15);
    });
  } else {
    console.log("Element not found");
  }
};

AddCoins();

const RemoveCoins = (addEventListener = true) => {
  //   let coins = 0;
  const btnRemoveCoins = document.getElementById("btnRemoveCoins");
  const coinValue = document.getElementById("coinsValue");

  if (btnRemoveCoins && coinValue) {
    btnRemoveCoins.addEventListener("click", () => {
      if (btnRemoveCoins.disabled) {
        return;
      }
      let removeRandCoins = Math.round(Math.random() * 10);
      coins -= removeRandCoins;
      if (coins < 0) {
        coins = 0;
      }
      coinValue.innerText = coins;

      TrackAction("Remove Coins", 15);
    });
  } else {
    console.log("Element not found");
  }
};

RemoveCoins();
