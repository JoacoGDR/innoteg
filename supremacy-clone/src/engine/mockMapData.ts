export interface Point {
  x: number;
  y: number;
}

export interface ProvinceData {
  id: string;
  name: string;
  polygon: Point[];
  color: number;
  ownerId: string;
  morale: number;
}

// Generate a random polygon around a center point
const generatePolygon = (centerX: number, centerY: number, radius: number, pointsCount: number = 6): Point[] => {
  const points: Point[] = [];
  for (let i = 0; i < pointsCount; i++) {
    const angle = (i / pointsCount) * Math.PI * 2;
    // Add some randomness to the radius to make it look less like a perfect circle
    const r = radius * (0.7 + Math.random() * 0.6);
    points.push({
      x: centerX + Math.cos(angle) * r,
      y: centerY + Math.sin(angle) * r,
    });
  }
  return points;
};

export const generateMockMapData = (count: number = 25): ProvinceData[] => {
  const provinces: ProvinceData[] = [];
  const mapWidth = 2000;
  const mapHeight = 1000;
  const colors = [0x4a90e2, 0xe24a4a, 0x4ae24a, 0xe2e24a, 0x904ae2];

  for (let i = 0; i < count; i++) {
    const centerX = Math.random() * mapWidth;
    const centerY = Math.random() * mapHeight;
    const radius = 50 + Math.random() * 50;
    
    provinces.push({
      id: `province_${i}`,
      name: `Province ${i + 1}`,
      polygon: generatePolygon(centerX, centerY, radius, 6 + Math.floor(Math.random() * 4)),
      color: colors[Math.floor(Math.random() * colors.length)],
      ownerId: `player_${Math.floor(Math.random() * 3)}`,
      morale: 50 + Math.floor(Math.random() * 50),
    });
  }

  return provinces;
};
