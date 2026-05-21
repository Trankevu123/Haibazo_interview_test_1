import { useState } from 'react';

export default function HeaderControls({ gameStatus, onPlay, formattedTime, isAutoPlaying, onToggleAutoPlay }) {
  // Khởi tạo state rỗng để input không bị dính số 0
  const [pointInput, setPointInput] = useState('5');

  const handleAction = () => {
    // Nếu để trống thì mặc định chạy 5 điểm
    const count = Number(pointInput) 
    onPlay(count);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    // Dùng Regex chặn hoàn toàn việc nhập chữ hoặc ký tự đặc biệt, chỉ cho nhập số
    if (/^\d*$/.test(value)) {
      setPointInput(value);
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h2 style={{ marginBottom: '10px', color: gameStatus === 'won' ? 'green' : gameStatus === 'lost' ? 'red' : 'black' }}>
        {gameStatus === 'won' ? 'ALL CLEARED' : gameStatus === 'lost' ? 'GAME OVER' : "LET'S PLAY"}
      </h2>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
        <span style={{ width: '60px' }}>Points:</span>
        <input 
          type="text" // Dùng type="text" để triệt tiêu 2 mũi tên lên xuống mặc định
          value={pointInput} 
          onChange={handleInputChange}
          style={{ width: '150px' }} 
        />
      </div>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
        <span style={{ width: '60px' }}>Time:</span>
        {/* Cập nhật chỗ này */}
        <span>{formattedTime || '0.0s'}</span> 
      </div>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={handleAction}>
          {gameStatus === 'idle' ? 'Play' : 'Restart'}
        </button>
        
        {/* Chỉ hiển thị nút Auto Play khi ở trạng thái 'idle' hoặc 'playing' */}
        {(gameStatus === 'idle' || gameStatus === 'playing') && (
          <button 
            onClick={onToggleAutoPlay}
            style={{ backgroundColor: isAutoPlaying ? '#d3d3d3' : 'white', cursor: 'pointer' }}
          >
            Auto Play {isAutoPlaying ? 'OFF' : 'ON'}
          </button>
        )}
      </div>
    </div>
  );
}