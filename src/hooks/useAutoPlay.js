import { useState, useEffect, useRef } from 'react';

export const useAutoPlay = (gameStatus, nextNumber, points, onPointClick) => {
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const autoPlayRef = useRef(null);

  const toggleAutoPlay = () => {
    setIsAutoPlaying((prev) => !prev);
  };

  // Tự động tắt Auto Play nếu game không còn ở trạng thái 'playing' (thắng, thua, hoặc restart)
  useEffect(() => {
    if (gameStatus !== 'playing') {
      setIsAutoPlaying(false);
    }
  }, [gameStatus]);

  // Logic bot tự động click
  useEffect(() => {
    if (isAutoPlaying && gameStatus === 'playing') {
      autoPlayRef.current = setInterval(() => {
        // Tìm vòng tròn có id bằng với nextNumber và chưa bị click (trạng thái 'normal')
        const targetPoint = points.find(p => p.id === nextNumber && p.status === 'normal');
        
        if (targetPoint) {
          onPointClick(targetPoint.id);
        }
      }, 1000); // 1000ms = Bot click 1 lần mỗi giây. Bạn có thể giảm xuống để test cho nhanh.
    } else {
      clearInterval(autoPlayRef.current);
    }

    // Dọn dẹp interval để tránh rò rỉ bộ nhớ
    return () => clearInterval(autoPlayRef.current);
  }, [isAutoPlaying, gameStatus, nextNumber, points, onPointClick]);

  return { isAutoPlaying, toggleAutoPlay };
};