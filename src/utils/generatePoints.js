import { GAME_CONFIG } from '../constants/config';

export const generatePoints = (count) => {
  const points = [];
  
  // Tính toán giới hạn tối đa của X và Y để vòng tròn không bị tràn ra ngoài viền
  // Trừ đi đường kính (bán kính * 2) để giới hạn tọa độ góc trên cùng bên trái của vòng tròn
  const maxX = GAME_CONFIG.BOARD_WIDTH - (GAME_CONFIG.POINT_RADIUS * 2);
  const maxY = GAME_CONFIG.BOARD_HEIGHT - (GAME_CONFIG.POINT_RADIUS * 2);

  for (let i = 1; i <= count; i++) {
    points.push({
      id: i,
      x: Math.random() * maxX,
      y: Math.random() * maxY,
      status: 'normal' // Các trạng thái: 'normal', 'fading', 'removed'
    });
  }
  
  return points;
};