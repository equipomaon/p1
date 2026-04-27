import { useState } from 'react'


import TestComponente from './TestComponente'


import './styles/_test.scss'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Prueba Sass con Vite</h1>

      <TestComponente />

      <button onClick={() => setCount(count + 1)}>
        Contador: {count}
      </button>
    </div>
  )
}

export default App