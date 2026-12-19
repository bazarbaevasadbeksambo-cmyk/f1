export const F1_POINTS_SYSTEM = [
  { position: 1, label: 'P1 — 25 pts', points: 25, defaultWin: true, defaultPodium: true },
  { position: 2, label: 'P2 — 18 pts', points: 18, defaultWin: false, defaultPodium: true },
  { position: 3, label: 'P3 — 15 pts', points: 15, defaultWin: false, defaultPodium: true },
  { position: 4, label: 'P4 — 12 pts', points: 12, defaultWin: false, defaultPodium: false },
  { position: 5, label: 'P5 — 10 pts', points: 10, defaultWin: false, defaultPodium: false },
  { position: 6, label: 'P6 — 8 pts', points: 8, defaultWin: false, defaultPodium: false },
  { position: 7, label: 'P7 — 6 pts', points: 6, defaultWin: false, defaultPodium: false },
  { position: 8, label: 'P8 — 4 pts', points: 4, defaultWin: false, defaultPodium: false },
  { position: 9, label: 'P9 — 2 pts', points: 2, defaultWin: false, defaultPodium: false },
  { position: 10, label: 'P10 — 1 pt', points: 1, defaultWin: false, defaultPodium: false },
  { position: 0, label: 'Вне топ-10 — 0 pts', points: 0, defaultWin: false, defaultPodium: false },
];

export const STANDINGS_2026 = [
  { id: 1,  season_year: 2026, position: 1,  driver_name: 'Kimi Antonelli',    team: 'Mercedes',        team_color: '#27F4D2', wins: 10, podiums: 18, points: 442 },
  { id: 2,  season_year: 2026, position: 2,  driver_name: 'Max Verstappen',    team: 'Red Bull Racing', team_color: '#3671C6', wins: 5,  podiums: 14, points: 341 },
  { id: 3,  season_year: 2026, position: 3,  driver_name: 'George Russell',    team: 'Mercedes',        team_color: '#27F4D2', wins: 3,  podiums: 9,  points: 294 },
  { id: 4,  season_year: 2026, position: 4,  driver_name: 'Lando Norris',      team: 'McLaren',         team_color: '#FF8000', wins: 3,  podiums: 7,  points: 284 },
  { id: 5,  season_year: 2026, position: 5,  driver_name: 'Lewis Hamilton',    team: 'Ferrari',         team_color: '#E80020', wins: 1,  podiums: 7,  points: 283 },
  { id: 6,  season_year: 2026, position: 6,  driver_name: 'Charles Leclerc',   team: 'Ferrari',         team_color: '#E80020', wins: 1,  podiums: 6,  points: 262 },
  { id: 7,  season_year: 2026, position: 7,  driver_name: 'Oscar Piastri',     team: 'McLaren',         team_color: '#FF8000', wins: 0,  podiums: 5,  points: 200 },
  { id: 8,  season_year: 2026, position: 8,  driver_name: 'Isack Hadjar',      team: 'Red Bull Racing', team_color: '#3671C6', wins: 0,  podiums: 3,  points: 130 },
  { id: 9,  season_year: 2026, position: 9,  driver_name: 'Liam Lawson',       team: 'Racing Bulls',    team_color: '#6692FF', wins: 0,  podiums: 0,  points: 91 },
  { id: 10, season_year: 2026, position: 10, driver_name: 'Pierre Gasly',      team: 'Alpine',          team_color: '#0093CC', wins: 0,  podiums: 0,  points: 54 },
  { id: 11, season_year: 2026, position: 11, driver_name: 'Arvid Lindblad',    team: 'Racing Bulls',    team_color: '#6692FF', wins: 0,  podiums: 0,  points: 38 },
  { id: 12, season_year: 2026, position: 12, driver_name: 'Franco Colapinto',  team: 'Alpine',          team_color: '#0093CC', wins: 0,  podiums: 0,  points: 35 },
  { id: 13, season_year: 2026, position: 13, driver_name: 'Oliver Bearman',    team: 'Haas F1 Team',    team_color: '#B6BABD', wins: 0,  podiums: 0,  points: 24 },
  { id: 14, season_year: 2026, position: 14, driver_name: 'Gabriel Bortoleto', team: 'Audi',            team_color: '#F50537', wins: 0,  podiums: 0,  points: 15 },
  { id: 15, season_year: 2026, position: 15, driver_name: 'Nico Hülkenberg',   team: 'Audi',            team_color: '#F50537', wins: 0,  podiums: 0,  points: 14 },
  { id: 16, season_year: 2026, position: 16, driver_name: 'Carlos Sainz',      team: 'Williams',        team_color: '#64C4FF', wins: 0,  podiums: 0,  points: 11 },
  { id: 17, season_year: 2026, position: 17, driver_name: 'Esteban Ocon',      team: 'Haas F1 Team',    team_color: '#B6BABD', wins: 0,  podiums: 0,  points: 7 },
  { id: 18, season_year: 2026, position: 18, driver_name: 'Fernando Alonso',   team: 'Aston Martin',    team_color: '#229971', wins: 0,  podiums: 0,  points: 7 },
  { id: 19, season_year: 2026, position: 19, driver_name: 'Alexander Albon',   team: 'Williams',        team_color: '#64C4FF', wins: 0,  podiums: 0,  points: 5 },
  { id: 20, season_year: 2026, position: 20, driver_name: 'Yuki Tsunoda',      team: 'Racing Bulls',    team_color: '#6692FF', wins: 0,  podiums: 0,  points: 1 },
];

export const INITIAL_STANDINGS_2027 = STANDINGS_2026.map((driver, idx) => ({
  ...driver,
  id: 21 + idx,
  season_year: 2027,
  position: idx + 1,
  wins: 0,
  podiums: 0,
  points: 0,
}));

export function recalculatePositions(rows) {
  const sorted = [...rows].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.podiums !== a.podiums) return b.podiums - a.podiums;
    return a.driver_name.localeCompare(b.driver_name);
  });

  return sorted.map((row, index) => ({
    ...row,
    position: index + 1,
  }));
}
