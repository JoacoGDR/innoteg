import { GameCanvas } from './components/GameCanvas';
import { HUD } from './components/HUD/HUD';
import './styles/variables.css';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <GameCanvas />
      <HUD />
    </div>
  );
}

export default App;
