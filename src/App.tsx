import React, { useEffect, useState } from "react";
import "./App.css";
import Block from "./components/Block";

function App() {
  const [state, setState] = useState<Array<"X" | "O" | null>>(
    Array(9).fill(null),
  );
  const [player, setPlayer] = useState<"X" | "O" | null>("X");

  const checkWinner = (state: any[]) => {
    const win = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < win.length; i++) {
      const [a, b, c] = win[i];
      if (state[a] !== null && state[a] === state[b] && state[a] === state[c])
        return state[a];
    }
    return false;
  };

  const winner = checkWinner(state);

  const handleBlockClick = (idx: number) => {
    const stateCopy = Array.from(state);

    if (stateCopy[idx] !== null) return;

    stateCopy[idx] = player;

    // if (checkWinner(stateCopy)) {
    //   alert(`${player} won`);
    // }

    setPlayer(player === "X" ? "O" : "X");
    setState(stateCopy);
  };

  useEffect(() => {
  if (winner) {
    setTimeout(() => {
      alert(`${winner} won`);
    }, 0);
  }
}, [winner]);

  //console.log(state);

  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="board">
      <div className="row">
        {arr
          .filter((ind) => ind <= 2)
          .map((ind) => (
            <Block
              key={ind}
              onClick={() => handleBlockClick(ind)}
              value={state[ind]}
            />
          ))}
      </div>
      <div className="row">
        {arr
          .filter((ind) => ind > 2 && ind < 6)
          .map((ind) => (
            <Block
              key={ind}
              onClick={() => handleBlockClick(ind)}
              value={state[ind]}
            />
          ))}
      </div>
      <div className="row">
        {arr
          .filter((ind) => ind > 5)
          .map((ind) => (
            <Block
              key={ind}
              onClick={() => handleBlockClick(ind)}
              value={state[ind]}
            />
          ))}
      </div>
    </div>
  );
}

export default App;
