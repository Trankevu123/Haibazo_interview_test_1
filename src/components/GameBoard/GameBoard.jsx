import { GAME_CONFIG } from '../../constants/config';
import Point from '../Point/Point';

// Thêm prop onPointRemove
export default function GameBoard({ points, onPointClick, onPointRemove }) {
  return (
    <div 
      style={{ 
        width: GAME_CONFIG.BOARD_WIDTH, 
        height: GAME_CONFIG.BOARD_HEIGHT, 
        border: '2px solid black', 
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {points.map(point => (
        <Point 
          key={point.id} 
          data={point} 
          onClick={() => onPointClick(point.id)}
          onRemove={onPointRemove} // Truyền xuống đây
        />
      ))}
    </div>
  );
}