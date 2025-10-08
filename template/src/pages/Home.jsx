import React from 'react';
import { useCounter } from '../store/useCounter';
import Card from '../components/Card';
import Button from '../components/Button';

const Home = () => {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
             React + Tailwind + Zustand +Axios
          </h1>
          <p className="text-gray-600">
            Template base para proyectos YUHMAK
          </p>
        </div>
        
        <Card>
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Contador 
            </h2>
            <p className="text-3xl font-bold text-primary-600 mb-6">
              {count}
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                variant="danger"
                size="lg"
                onClick={decrement}
              >
                -
              </Button>
              <Button
                variant="secondary"
                onClick={reset}
              >
                Reset
              </Button>
              <Button
                variant="success"
                size="lg"
                onClick={increment}
              >
                +
              </Button>
            </div>
          </div>
        </Card>
        
        <div className="text-center text-sm text-gray-500 mt-8">
          <p>✨ Comienza editando <code className="bg-white px-2 py-1 rounded border">src/App.jsx</code></p>
          <p className="mt-2">🎨 Este template incluye login y dashboard completos</p>
        </div>
      </div>
    </div>
  );
};

export default Home;