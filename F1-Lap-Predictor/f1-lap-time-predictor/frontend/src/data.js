export const CIRCUITS = [
  { id: 'bah', name: 'Bahrain', flag: '🇧🇭', laps: 57, baseLap: 91.5, s1: 28.2, s2: 38.4, s3: 24.9, type: 'technical' },
  { id: 'jed', name: 'Jeddah', flag: '🇸🇦', laps: 50, baseLap: 89.2, s1: 27.1, s2: 37.8, s3: 24.3, type: 'street' },
  { id: 'aus', name: 'Melbourne', flag: '🇦🇺', laps: 58, baseLap: 80.2, s1: 25.1, s2: 32.8, s3: 22.3, type: 'street' },
  { id: 'esp', name: 'Barcelona', flag: '🇪🇸', laps: 66, baseLap: 82.3, s1: 23.4, s2: 36.8, s3: 22.1, type: 'technical' },
  { id: 'mon', name: 'Monaco', flag: '🇲🇨', laps: 78, baseLap: 74.1, s1: 20.2, s2: 31.8, s3: 22.1, type: 'street' },
  { id: 'gbr', name: 'Silverstone', flag: '🇬🇧', laps: 52, baseLap: 88.3, s1: 25.8, s2: 37.4, s3: 25.1, type: 'power' },
  { id: 'ita', name: 'Monza', flag: '🇮🇹', laps: 53, baseLap: 81.0, s1: 26.3, s2: 28.9, s3: 25.8, type: 'power' },
  { id: 'sgp', name: 'Singapore', flag: '🇸🇬', laps: 62, baseLap: 100.9, s1: 32.8, s2: 41.4, s3: 26.7, type: 'street' },
  { id: 'jpn', name: 'Suzuka', flag: '🇯🇵', laps: 53, baseLap: 91.3, s1: 28.7, s2: 36.4, s3: 26.2, type: 'technical' }
];

export const TEAMS = [
  { id: 'rbr', name: 'Red Bull', rating: 98, driver1: 'Max Verstappen', driver2: 'Sergio Perez' },
  { id: 'fer', name: 'Ferrari', rating: 95, driver1: 'Charles Leclerc', driver2: 'Carlos Sainz' },
  { id: 'mer', name: 'Mercedes', rating: 93, driver1: 'Lewis Hamilton', driver2: 'George Russell' },
  { id: 'mcl', name: 'McLaren', rating: 91, driver1: 'Lando Norris', driver2: 'Oscar Piastri' },
  { id: 'ast', name: 'Aston Martin', rating: 87, driver1: 'Fernando Alonso', driver2: 'Lance Stroll' }
];

export const COMPOUNDS = [
  { id: 'S', name: 'Soft', color: '#ff0a0a', deg: 0.14, grip: 1.0 },
  { id: 'M', name: 'Medium', color: '#ffd700', deg: 0.08, grip: 0.97 },
  { id: 'H', name: 'Hard', color: '#e8e8e8', deg: 0.05, grip: 0.94 }
];

export const DRIVERS = [
  { name: 'Max Verstappen', skill: 98 },
  { name: 'Charles Leclerc', skill: 96 },
  { name: 'Lewis Hamilton', skill: 97 },
  { name: 'Lando Norris', skill: 94 },
  { name: 'Fernando Alonso', skill: 95 },
  { name: 'George Russell', skill: 92 },
  { name: 'Carlos Sainz', skill: 91 },
  { name: 'Sergio Perez', skill: 89 }
];

export const styleLabels = ['Conservative', 'Measured', 'Balanced', 'Aggressive', 'Max Attack'];

export function formatTime(value) {
  const minutes = Math.floor(value / 60);
  const seconds = (value % 60).toFixed(3).padStart(6, '0');
  return `${minutes}:${seconds}`;
}

export function formatSec(value) {
  return `${value.toFixed(3)}s`;
}
