import { useState, useCallback } from 'react';
import { generatePoints } from '../utils/generatePoints';

export const useGameEngine = () => {
  const [points, setPoints] = useState([]);
  const [nextNumber, setNextNumber] = useState(1);
  // Các trạng thái của game: 'idle' (chưa chơi), 'playing' (đang chơi), 'won' (thắng), 'lost' (thua)
  const [gameStatus, setGameStatus] = useState('idle'); 

  // Hàm khởi tạo ván mới
  const startGame = useCallback((count) => {
    setPoints(generatePoints(count));
    setNextNumber(1);
    setGameStatus('playing');
  }, []);

  // Hàm xử lý khi click vào vòng tròn
  const handlePointClick = useCallback((id) => {
    if (gameStatus !== 'playing') return;

    if (id === nextNumber) {
      // Click đúng thứ tự: Đổi trạng thái point thành 'fading' (chờ biến mất) và tăng số cần tìm lên 1
      setPoints(prevPoints => 
        prevPoints.map(p => (p.id === id ? { ...p, status: 'fading' } : p))
      );
      setNextNumber(prev => prev + 1);
    } else {
      // Click sai thứ tự: Lập tức thua cuộc
      setGameStatus('lost');
    }
  }, [nextNumber, gameStatus]);

  // Hàm này sẽ được gọi sau khi hiệu ứng đếm ngược 3s kết thúc để xóa hẳn vòng tròn khỏi mảng
  const removePoint = useCallback((id) => {
    setPoints(prevPoints => {
      const remainingPoints = prevPoints.filter(p => p.id !== id);
      // Nếu không còn point nào trên màn hình và game chưa thua, nghĩa là đã hoàn thành tất cả
      if (remainingPoints.length === 0) {
        setGameStatus('won'); 
      }
      return remainingPoints;
    });
  }, []);

  return {
    points,
    nextNumber,
    gameStatus,
    startGame,
    handlePointClick,
    removePoint
  };
};