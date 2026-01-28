import React from "react";

/**
 * Component hiển thị kết quả sau mỗi lần đoán
 * props:
 * - message: thông báo (cao/thấp/đúng/hết lượt)
 */
function GuessResult({ message }) {
  if (!message) return null;

  return <p>{message}</p>;
}

export default GuessResult;
