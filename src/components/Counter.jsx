import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="border p-4 rounded-lg shadow-md max-w-xs mx-auto mt-6">
      <h3 className="text-lg font-semibold mb-2">Count: {count}</h3>
      {count === 0 && <p className="text-blue-500 text-sm">Counter is at zero!</p>}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => setCount(c => c + 1)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Increment
        </button>
        <button
          onClick={() => setCount(c => c - 1)}
          disabled={count === 0}
          className="bg-red-500 text-white px-3 py-1 rounded disabled:opacity-50"
        >
          Decrement
        </button>
        <button
          onClick={() => setCount(0)}
          disabled={count === 0}
          className="bg-gray-500 text-white px-3 py-1 rounded disabled:opacity-50"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;