import React, { useState, useEffect } from 'react';
import { GAME_CONFIG } from '../../constants/config';

const Point = React.memo(({ data, onClick, onRemove }) => {
  const isFading = data.status === 'fading';
  // Đặt thời gian đếm ngược (VD: 3000ms -> 3.0)
  const [countdown, setCountdown] = useState(GAME_CONFIG.FADE_DURATION / 1000);

  useEffect(() => {
    let interval;
    if (isFading) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 0.1) {
            clearInterval(interval);
            onRemove(data.id); // Gọi hàm xóa vòng tròn
            return 0;
          }
          return prev - 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isFading, data.id, onRemove]);

  return (
    <div
      onClick={onClick}
      style={{
        position: 'absolute',
        left: `${data.x}px`,
        top: `${data.y}px`,
        width: `${GAME_CONFIG.POINT_RADIUS * 2}px`,
        height: `${GAME_CONFIG.POINT_RADIUS * 2}px`,
        borderRadius: '50%',
        border: '2px solid black',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: isFading ? '#ff5252' : 'white',
        cursor: isFading ? 'default' : 'pointer',
        fontWeight: 'bold',
        userSelect: 'none',
        zIndex: 10000 - data.id,
        // Làm mờ dần dựa theo thời gian còn lại
        opacity: isFading ? countdown / (GAME_CONFIG.FADE_DURATION / 1000) : 1,
        transition: 'opacity 0.1s linear',
      }}
    >
      <span>{data.id}</span>
      {/* Hiển thị số giây nhỏ bên dưới nếu đang chờ biến mất */}
      {isFading && <span style={{ fontSize: '10px' }}>{countdown.toFixed(1)}s</span>}
    </div>
  );
});

export default Point;