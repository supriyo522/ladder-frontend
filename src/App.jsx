import React, { useState } from "react";
import "./App.css";

const snakes = {
  99: 54,
  70: 55,
  52: 42,
  25: 2,
  95: 72,
};

const ladders = {
  6: 25,
  11: 40,
  60: 85,
  46: 90,
  17: 69,
};

export default function App() {
  const [playerPositions, setPlayerPositions] = useState([1, 1]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [diceValue, setDiceValue] = useState(null);
  const [winner, setWinner] = useState(null);

  const rollDice = () => {
    if (winner) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);

    let newPosition = playerPositions[currentPlayer] + roll;

    if (newPosition > 100) {
      // must land exactly on 100
      setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
      return;
    }

    // Ladder check
    if (ladders[newPosition]) {
      newPosition = ladders[newPosition];
    }

    // Snake check
    if (snakes[newPosition]) {
      newPosition = snakes[newPosition];
    }

    const newPositions = [...playerPositions];
    newPositions[currentPlayer] = newPosition;
    setPlayerPositions(newPositions);

    // Win check
    if (newPosition === 100) {
      setWinner(`Player ${currentPlayer + 1} wins the game!`);
      return;
    }

    setCurrentPlayer((prev) => (prev === 0 ? 1 : 0));
  };

  const resetGame = () => {
    setPlayerPositions([1, 1]);
    setCurrentPlayer(0);
    setDiceValue(null);
    setWinner(null);
  };

  // Render board cells (100–1 in snake pattern)
  const renderBoard = () => {
    const rows = [];
    let number = 100;
    for (let i = 0; i < 10; i++) {
      const row = [];
      for (let j = 0; j < 10; j++) {
        const cellNumber = number - j;
        const playersHere = playerPositions
          .map((pos, index) => (pos === cellNumber ? `P${index + 1}` : null))
          .filter(Boolean);

        row.push(
          <div className="cell" key={cellNumber}>
            <span className="number">{cellNumber}</span>
            <span className="players">{playersHere.join(" ")}</span>
          </div>
        );
      }
      rows.push(
        <div
          key={i}
          className="row"
          style={{ flexDirection: i % 2 === 0 ? "row" : "row-reverse" }}
        >
          {row}
        </div>
      );
      number -= 10;
    }
    return rows;
  };

  return (
    <div className="app">
      <h1>Snakes and Ladders</h1>
      <p className="subtitle">Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.</p>

      <div className="board">{renderBoard()}</div>

      <div className="controls">
        <p className="turn">Current Turn: Player {currentPlayer + 1}</p>
        {diceValue && <p className="dice">Dice Rolled: {diceValue}</p>}
        {!winner && <button onClick={rollDice}>Roll Dice</button>}
        <button onClick={resetGame}>Restart</button>
      </div>

      {winner && <h2 className="winner">{winner}</h2>}
    </div>
  );
}
