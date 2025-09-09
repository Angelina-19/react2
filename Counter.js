import React, { useState } from 'react';

function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);
  return (
    <div>
      <p>Кількість кліків: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>Збільшити</button>
      <button onClick={() => setCount(c => c - 1)}>Зменшити</button>
    </div>
  );
}

export default Counter;