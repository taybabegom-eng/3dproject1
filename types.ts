export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface StrategicPoint {
  id: string;
  label: string;
  description: string;
  position: [number, number, number];
  type: 'mountain' | 'jungle' | 'city' | 'open' | 'fort';
}
