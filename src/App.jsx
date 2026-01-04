import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Form>

        <label htmlFor="name">Nombre</label>
        <input type="text" id="name" name="name" />
        
        <label htmlFor="team">Equipo</label>
        <input type="number" id="team" name="team" />

        
      </Form>

    
    </>
  )
}

export default App
