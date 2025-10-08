import { useCounter } from "./store/useCounter";
import Card from "./components/Card";

export default function App() {
  const { count, increment, decrement } = useCounter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-4xl font-bold text-blue-600">🚀 React + Tailwind + Zustand</h1>
      <Card>
        <p className="text-xl">Contador: {count}</p>
        <div className="flex gap-4 mt-4">
          <button
            onClick={decrement}
            className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
          >
            -
          </button>
          <button
            onClick={increment}
            className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600"
          >
            +
          </button>
        </div>
      </Card>
    </div>
  );
}
