import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import useFishStore from './useStore.jsx'

const App = () => {
  const fish = useFishStore((state) => state.fish);
  const increaseFish = useFishStore((state) => state.increaseFish);
  const decreaseFish = useFishStore((state) => state.decreaseFish);

  return(
    <div>
      <h1>Fish Count: {fish}</h1>
      <button onClick={increaseFish}>Catch Fish</button>
      <button onClick={decreaseFish}>Release Fish</button>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)