import './index.css';
import HeaderControls from './components/HeaderControls/HeaderControls';
import GameBoard from './components/GameBoard/GameBoard';
import { useGameEngine } from './hooks/useGameEngine';
import { useTimer } from './hooks/useTimer'; // 1. Import Timer
import { useAutoPlay } from './hooks/useAutoPlay'; // 1. Import hook

function App() {
  // 2. Lấy thêm hàm removePoint từ GameEngine
  const { points, nextNumber, gameStatus, startGame, handlePointClick, removePoint } = useGameEngine();
  // 3. Khởi tạo Timer
  const { formattedTime, resetTimer } = useTimer(gameStatus);

  const { isAutoPlaying, toggleAutoPlay } = useAutoPlay(
    gameStatus, 
    nextNumber, 
    points, 
    handlePointClick
  );

  const handlePlay = (count) => {
    resetTimer();
    startGame(count);
  };

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
      <HeaderControls 
        gameStatus={gameStatus} 
        onPlay={handlePlay} 
        formattedTime={formattedTime}
        isAutoPlaying={isAutoPlaying}
        onToggleAutoPlay={toggleAutoPlay}// 4. Truyền thời gian vào Header
      />
      <GameBoard 
        points={points} 
        onPointClick={handlePointClick} 
        onPointRemove={removePoint}   // 5. Truyền hàm xóa vào GameBoard
      />
      <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
        Next: {gameStatus === 'playing' ? nextNumber : ''}
      </div>
    </div>
  );
}
export default App;