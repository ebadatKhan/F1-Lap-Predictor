import { useEffect, useMemo, useState } from 'react';
import { CIRCUITS, COMPOUNDS, DRIVERS, TEAMS, formatSec, formatTime, styleLabels } from './data';
import SelectorGrid from './components/SelectorGrid';

const strategySet = [
  { name: '1-Stop: M → H', stops: 1, stints: ['M', 'H'] },
  { name: '1-Stop: S → H', stops: 1, stints: ['S', 'H'] },
  { name: '2-Stop: S → M → H', stops: 2, stints: ['S', 'M', 'H'] }
];

function predictLocal(payload) {
  const circuit = CIRCUITS.find((c) => c.id === payload.circuitId) ?? CIRCUITS[0];
  const compound = COMPOUNDS.find((c) => c.id === payload.compoundId) ?? COMPOUNDS[1];
  const team = TEAMS.find((t) => t.id === payload.teamId) ?? TEAMS[0];
  const driver = DRIVERS.find((d) => d.name === payload.driverName) ?? DRIVERS[0];
  const fuelPenalty = (payload.fuel - 1) * 0.035;
  const tireEffect = payload.tireAge * compound.deg * 0.9 * (1 + payload.tireAge * 0.015);
  const compoundPenalty = (1 - compound.grip) * circuit.baseLap;
  const tempEffect = Math.abs(payload.trackTemp - 38) * 0.04 + Math.abs(payload.airTemp - 25) * 0.02;
  const windEffect = payload.wind * 0.008;
  const humEffect = payload.humidity > 70 ? (payload.humidity - 70) * 0.08 : 0;
  const dfDelta = circuit.type === 'power' ? (payload.downforce - 3) * -0.12 : (payload.downforce - 3) * 0.1;
  const bbEffect = Math.abs(payload.brakeBalance - 50) * 0.06;
  const perfBonus = (100 - team.rating) * 0.08 + (100 - driver.skill) * 0.05;
  const total = circuit.baseLap + fuelPenalty + tireEffect + compoundPenalty + tempEffect + windEffect + humEffect + dfDelta + bbEffect + perfBonus;
  const resultTime = Math.max(total + (Math.random() - 0.5) * 0.15, circuit.baseLap * 0.98);
  return {
    time: resultTime,
    s1: circuit.s1 * (1 + (resultTime - circuit.baseLap) / circuit.baseLap),
    s2: circuit.s2 * (1 + (resultTime - circuit.baseLap) / circuit.baseLap),
    s3: circuit.s3 * (1 + (resultTime - circuit.baseLap) / circuit.baseLap),
    vsPole: resultTime - (circuit.baseLap + 0.3),
    fuelEffect: fuelPenalty,
    tireDeg: tireEffect
  };
}

function App() {
  const [tab, setTab] = useState('predict');
  const [circuit, setCircuit] = useState(CIRCUITS[0]);
  const [compound, setCompound] = useState(COMPOUNDS[0]);
  const [teamId, setTeamId] = useState(TEAMS[0].id);
  const [driver, setDriver] = useState(TEAMS[0].driver1);
  const [trackTemp, setTrackTemp] = useState(35);
  const [airTemp, setAirTemp] = useState(28);
  const [humidity, setHumidity] = useState(45);
  const [wind, setWind] = useState(8);
  const [fuel, setFuel] = useState(100);
  const [lap, setLap] = useState(1);
  const [tireAge, setTireAge] = useState(0);
  const [downforce, setDownforce] = useState(3);
  const [brakeBalance, setBrakeBalance] = useState(50);
  const [stintCompound, setStintCompound] = useState('Soft');
  const [stintLength, setStintLength] = useState(15);
  const [drivingStyle, setDrivingStyle] = useState(3);
  const [compareA, setCompareA] = useState(DRIVERS[0].name);
  const [compareB, setCompareB] = useState(DRIVERS[1].name);
  const [raceLaps, setRaceLaps] = useState(51);
  const [pitDelta, setPitDelta] = useState(22);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const team = useMemo(() => TEAMS.find((item) => item.id === teamId) ?? TEAMS[0], [teamId]);
  const drivers = useMemo(() => [team.driver1, team.driver2], [team]);

  useEffect(() => {
    if (!drivers.includes(driver)) {
      setDriver(drivers[0]);
    }
  }, [drivers, driver]);

  const weatherMode = humidity > 70 ? 'Wet' : 'Dry';
  const weatherClass = humidity > 70 ? 'badge badge-wet' : 'badge badge-dry';

  const compareResult = useMemo(() => {
    const a = DRIVERS.find((item) => item.name === compareA) ?? DRIVERS[0];
    const b = DRIVERS.find((item) => item.name === compareB) ?? DRIVERS[1];
    const categories = ['Quali Pace', 'Race Pace', 'Wet Perf', 'Tire Mgmt', 'Overtaking', 'Consistency'];
    const aScores = categories.map((_, index) => Math.min(100, a.skill + index * 2 + 1));
    const bScores = categories.map((_, index) => Math.min(100, b.skill + index * 2 - 2));
    return { a, b, categories, aScores, bScores };
  }, [compareA, compareB]);

  const strategyOptions = useMemo(() => {
    return strategySet.map((strategy) => {
      const totalTime = strategy.stints.reduce((acc, code) => {
        const compoundItem = COMPOUNDS.find((item) => item.id === code) ?? COMPOUNDS[1];
        return acc + lapsTotal(raceLaps, compoundItem);
      }, 0);
      return { ...strategy, totalTime };
    });
  }, [raceLaps]);

  function lapsTotal(laps, compoundItem) {
    return laps * (circuit.baseLap + (1 - compoundItem.grip) * circuit.baseLap * 0.02 + compoundItem.deg * laps * 0.2);
  }

  function buildRequest() {
    return {
      circuitId: circuit.id,
      compoundId: compound.id,
      teamId,
      driverName: driver,
      fuel,
      lap,
      tireAge,
      trackTemp,
      airTemp,
      humidity,
      wind,
      downforce,
      brakeBalance
    };
  }

  async function handlePredict() {
    setLoading(true);
    setResult(null);
    const payload = buildRequest();
    try {
      const response = await fetch('http://localhost:8080/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        setResult(predictLocal(payload));
      }
    } catch {
      setResult(predictLocal(payload));
    } finally {
      setLoading(false);
    }
  }

  const strategyList = [
    { name: '1-Stop: M → H', stops: 1, stints: 'Medium to Hard' },
    { name: '1-Stop: S → H', stops: 1, stints: 'Soft to Hard' },
    { name: '2-Stop: S → M → H', stops: 2, stints: 'Soft, Medium, Hard' }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <div className="logo-icon">F1</div>
          <div>
            <div className="logo-text">LAP TIME PREDICTOR</div>
            <div className="logo-sub">Advanced Race Simulation</div>
          </div>
        </div>
        <div className="header-right">
          <span className="live-dot" />
          <span className="session-badge">2025 Season</span>
        </div>
      </header>

      <div className="tabs">
        {['predict', 'stint', 'compare', 'strategy'].map((item) => (
          <button
            key={item}
            type="button"
            className={`tab ${tab === item ? 'active' : ''}`}
            onClick={() => setTab(item)}
          >
            {item === 'predict' ? 'Predict' : item === 'stint' ? 'Stint Simulator' : item === 'compare' ? 'Driver Compare' : 'Strategy'}
          </button>
        ))}
      </div>

      <div className="main">
        <main className="panel">
          {tab === 'predict' && (
            <section className="section">
              <div className="page-header">
                <div>
                  <h1 className="page-title">Lap Time Predictor</h1>
                  <p className="page-subtitle">Machine learning style predictor with race conditions.</p>
                </div>
                <span className={weatherClass}>{weatherMode}</span>
              </div>

              <div className="section-title">Circuit</div>
              <SelectorGrid
                items={CIRCUITS}
                selectedId={circuit.id}
                onSelect={setCircuit}
                renderItem={(item) => (
                  <>
                    <div className="flag">{item.flag}</div>
                    <div className="item-name">{item.name}</div>
                    <div className="item-sub">{item.type}</div>
                  </>
                )}
              />

              <div className="section-title">Team & Driver</div>
              <div className="grid2">
                <label>
                  Team
                  <select value={teamId} onChange={(event) => setTeamId(event.target.value)}>
                    {TEAMS.map((item) => (
                      <option key={item.id} value={item.id}>{item.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Driver
                  <select value={driver} onChange={(event) => setDriver(event.target.value)}>
                    {drivers.map((name) => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="section-title">Compound</div>
              <SelectorGrid
                items={COMPOUNDS}
                selectedId={compound.id}
                onSelect={setCompound}
                renderItem={(item) => (
                  <>
                    <div className={`tire tire-${item.id}`}>{item.id}</div>
                    <div className="item-name">{item.name}</div>
                  </>
                )}
              />

              <div className="grid3 cards-row">
                <div className="card">
                  <div className="card-label">Fuel Load</div>
                  <div className="card-value">{fuel}<span className="card-unit">kg</span></div>
                </div>
                <div className="card">
                  <div className="card-label">Lap</div>
                  <div className="card-value">{lap}</div>
                </div>
                <div className="card">
                  <div className="card-label">Tire Age</div>
                  <div className="card-value">{tireAge}<span className="card-unit">lap</span></div>
                </div>
              </div>
            </section>
          )}

          {tab === 'stint' && (
            <section className="section">
              <div className="page-header">
                <div>
                  <h1 className="page-title">Stint Simulator</h1>
                  <p className="page-subtitle">Model degradation and lap consistency.</p>
                </div>
              </div>
              <div className="grid2">
                <label>
                  Compound
                  <select value={stintCompound} onChange={(event) => setStintCompound(event.target.value)}>
                    <option>Soft</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </label>
                <label>
                  Length
                  <select value={stintLength} onChange={(event) => setStintLength(Number(event.target.value))}>
                    {[10, 15, 20, 25, 30].map((len) => (
                      <option key={len} value={len}>{len} laps</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="slider-row">
                <div className="slider-header">
                  <span className="slider-label">Driving Style</span>
                  <span className="slider-val">{styleLabels[drivingStyle - 1]}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={drivingStyle}
                  onChange={(event) => setDrivingStyle(Number(event.target.value))}
                />
              </div>
              <div className="summary-block">
                <div className="stat-card">
                  <div className="stat-title">Compound</div>
                  <div className="stat-value">{stintCompound}</div>
                </div>
                <div className="stat-card">
                  <div className="stat-title">Length</div>
                  <div className="stat-value">{stintLength} laps</div>
                </div>
                <div className="stat-card">
                  <div className="stat-title">Style</div>
                  <div className="stat-value">{styleLabels[drivingStyle - 1]}</div>
                </div>
              </div>
            </section>
          )}

          {tab === 'compare' && (
            <section className="section">
              <div className="page-header">
                <div>
                  <h1 className="page-title">Driver Comparison</h1>
                  <p className="page-subtitle">Compare two drivers by performance metrics.</p>
                </div>
              </div>
              <div className="grid2">
                <label>
                  Driver A
                  <select value={compareA} onChange={(event) => setCompareA(event.target.value)}>
                    {DRIVERS.map((driverItem) => (
                      <option key={driverItem.name} value={driverItem.name}>{driverItem.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Driver B
                  <select value={compareB} onChange={(event) => setCompareB(event.target.value)}>
                    {DRIVERS.map((driverItem) => (
                      <option key={driverItem.name} value={driverItem.name}>{driverItem.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="compare-grid">
                {compareResult.categories.map((category, index) => (
                  <div key={category} className="compare-row">
                    <div className="compare-label">{category}</div>
                    <div className="compare-bar-wrap">
                      <div className="compare-bar" style={{ width: `${compareResult.aScores[index]}%`, background: '#00bfff' }} />
                      <div className="compare-bar compare-bar-secondary" style={{ width: `${compareResult.bScores[index]}%`, background: '#ff6b00' }} />
                    </div>
                    <div className="compare-values">
                      <span>{compareResult.aScores[index]}</span>
                      <span>{compareResult.bScores[index]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {tab === 'strategy' && (
            <section className="section">
              <div className="page-header">
                <div>
                  <h1 className="page-title">Race Strategy</h1>
                  <p className="page-subtitle">Compare pit stop and stint combinations.</p>
                </div>
              </div>
              <div className="grid2">
                <label>
                  Race Laps
                  <select value={raceLaps} onChange={(event) => setRaceLaps(Number(event.target.value))}>
                    <option value={44}>44 laps (Monaco)</option>
                    <option value={51}>51 laps (Silverstone)</option>
                    <option value={57}>57 laps (Bahrain)</option>
                  </select>
                </label>
                <label>
                  Pit Delta
                  <select value={pitDelta} onChange={(event) => setPitDelta(Number(event.target.value))}>
                    <option value={20}>20s</option>
                    <option value={22}>22s</option>
                    <option value={25}>25s</option>
                  </select>
                </label>
              </div>
              <div className="strategy-list">
                {strategyList.map((strategy) => (
                  <div key={strategy.name} className="card strategy-card">
                    <div>
                      <div className="card-label">{strategy.name}</div>
                      <div className="card-sub">{strategy.stints}</div>
                    </div>
                    <div className="strategy-chip">{strategy.stops} stop{strategy.stops > 1 ? 's' : ''}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>

        <aside className="sidebar">
          <section className="section sidebar-section">
            <div className="section-title">Conditions</div>
            <label className="slider-row">
              <span>Track Temp</span>
              <input type="range" min="15" max="60" value={trackTemp} onChange={(event) => setTrackTemp(Number(event.target.value))} />
              <span>{trackTemp}°C</span>
            </label>
            <label className="slider-row">
              <span>Air Temp</span>
              <input type="range" min="10" max="45" value={airTemp} onChange={(event) => setAirTemp(Number(event.target.value))} />
              <span>{airTemp}°C</span>
            </label>
            <label className="slider-row">
              <span>Humidity</span>
              <input type="range" min="10" max="95" value={humidity} onChange={(event) => setHumidity(Number(event.target.value))} />
              <span>{humidity}%</span>
            </label>
            <label className="slider-row">
              <span>Wind</span>
              <input type="range" min="0" max="60" value={wind} onChange={(event) => setWind(Number(event.target.value))} />
              <span>{wind} km/h</span>
            </label>
          </section>

          <section className="section sidebar-section">
            <div className="section-title">Setup</div>
            <label className="slider-row">
              <span>Fuel Load</span>
              <input type="range" min="1" max="110" value={fuel} onChange={(event) => setFuel(Number(event.target.value))} />
              <span>{fuel} kg</span>
            </label>
            <label className="slider-row">
              <span>Lap Number</span>
              <input type="range" min="1" max="70" value={lap} onChange={(event) => setLap(Number(event.target.value))} />
              <span>{lap}</span>
            </label>
            <label className="slider-row">
              <span>Tire Age</span>
              <input type="range" min="0" max="40" value={tireAge} onChange={(event) => setTireAge(Number(event.target.value))} />
              <span>{tireAge} laps</span>
            </label>
            <label className="slider-row">
              <span>Downforce</span>
              <input type="range" min="1" max="5" value={downforce} onChange={(event) => setDownforce(Number(event.target.value))} />
              <span>{['Low', 'Med-Low', 'Medium', 'Med-High', 'High'][downforce - 1]}</span>
            </label>
            <label className="slider-row">
              <span>Brake Balance</span>
              <input type="range" min="40" max="60" value={brakeBalance} onChange={(event) => setBrakeBalance(Number(event.target.value))} />
              <span>{brakeBalance}%</span>
            </label>
          </section>

          <button className="predict-btn" type="button" onClick={handlePredict} disabled={loading}>
            {loading ? 'Calculating...' : 'Predict Lap Time'}
          </button>

          {result && (
            <div className="result-box">
              <div className="result-time">{formatTime(result.time)}</div>
              <div className="result-label">Predicted Lap Time</div>
              <div className="result-breakdown">
                <div className="rb-item">
                  <div className="rb-val">{formatSec(result.s1)}</div>
                  <div className="rb-lbl">Sector 1</div>
                </div>
                <div className="rb-item">
                  <div className="rb-val">{formatSec(result.s2)}</div>
                  <div className="rb-lbl">Sector 2</div>
                </div>
                <div className="rb-item">
                  <div className="rb-val">{formatSec(result.s3)}</div>
                  <div className="rb-lbl">Sector 3</div>
                </div>
              </div>
              <div className="result-meta">
                <div>vs Pole: <strong>+{result.vsPole.toFixed(3)}s</strong></div>
                <div>Fuel Effect: <strong>+{result.fuelEffect.toFixed(3)}s</strong></div>
                <div>Tire Deg: <strong>+{result.tireDeg.toFixed(3)}s</strong></div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;
