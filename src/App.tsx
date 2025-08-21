import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-bree">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Vite + React + Tailwind
        </h1>
        <div className="bg-white rounded-lg shadow-md p-6">
          <button 
            onClick={() => setCount((count) => count + 1)}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            count is {count}
          </button>
          <p className="mt-4 text-gray-600">
            Edit <code className="bg-gray-200 px-1 rounded">src/App.tsx</code> and save to test HMR
          </p>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Tailwind CSS is working! 🎉
        </p>
      </div>
    </div>
  )
}

export default App
