import React, { useEffect, useState } from "react";
import GuessInput from "./gameInput";
import GuessResult from "./gameResult";

/**
 * Game đoán số từ 1 - 100
 * Người chơi có tối đa 10 lượt
 */
function GuessGame() {
  const [randomNumber, setRandomNumber] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);

  // Sinh số ngẫu nhiên khi bắt đầu game
  useEffect(() => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  }, []);

  const handleGuess = (guess) => {
    if (gameOver) return;

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guess < randomNumber) {
      setMessage("Bạn đoán quá thấp!");
    } else if (guess > randomNumber) {
      setMessage("Bạn đoán quá cao!");
    } else {
      setMessage(" Bạn đã đúng!");
      setGameOver(true);
      return;
    }

    // Hết 10 lượt
    if (newAttempts === 10) {
      setMessage(` Bạn đã hết lượt! Số đúng là ${randomNumber}.`);
      setGameOver(true);
    }
  };

  return (
    <div>
      <h2> Trò chơi đoán số</h2>
      <p>Lượt còn lại: {10 - attempts}</p>

      <GuessInput onGuess={handleGuess} disabled={gameOver} />
      <GuessResult message={message} />
    </div>
  );
}

export default GuessGame;
