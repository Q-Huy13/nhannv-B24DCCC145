import React, { useState } from "react";

/**
 * Component nhập số đoán
 * props:
 * - onGuess(number): hàm gửi số đoán lên component cha
 * - disabled: khóa input khi game kết thúc
 */
function GuessInput({ onGuess, disabled }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value === "") return;

    onGuess(Number(value));
    setValue(""); // reset input
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        min="1"
        max="100"
        value={value}
        disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập số từ 1 đến 100"
      />
      <button type="submit" disabled={disabled}>
        Đoán
      </button>
    </form>
  );
}

export default GuessInput;
