import { useState, useEffect } from 'react'
import { calculateLifeStats } from './utils/timeCalculations';

import Countdown from './components/Countdown';
import SandTimer from './components/SandTimer';

function App() {
  const [birthDate, setBirthDate] = useState(() => {
    return localStorage.getItem('life-countdown-birthdate') || '';
  });
  const [stats, setStats] = useState(null);

  // 生年月日が変更されたら保存
  useEffect(() => {
    if (birthDate) {
      localStorage.setItem('life-countdown-birthdate', birthDate);
    }
  }, [birthDate]);

  // タイマー更新
  useEffect(() => {
    if (!birthDate) {
      setStats(null);
      return;
    }

    const tick = () => {
      const currentStats = calculateLifeStats(birthDate);
      setStats(currentStats);
    };

    tick(); // 初回実行
    const timerId = setInterval(tick, 1000);

    return () => clearInterval(timerId);
  }, [birthDate]);

  const handleDateChange = (e) => {
    setBirthDate(e.target.value);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Life Countdown</h1>
        <p className="zen-text">時は金なり</p>
      </header>

      <div className="input-area">
        <label htmlFor="birthdate" className="input-label">誕生日</label>
        <input
          type="date"
          id="birthdate"
          value={birthDate}
          onChange={handleDateChange}
          className="date-input-minimal"
        />
      </div>

      {stats ? (
        <div className="main-content fade-in">

          <div className="content-row">
            {/* 左側: 砂時計 */}
            <div className="timer-section">
              <SandTimer progress={stats.progress} />
            </div>

            {/* 右側: 残り時間情報 */}
            <div className="info-section">
              <div className="section-header-simple">
                <span className="remaining-label">残りの人生時間</span>
              </div>

              <Countdown remaining={stats.remaining} />

              <p className="progress-text">
                時は得がたくして失い易し
              </p>
            </div>
          </div>

          <div className="controls">
            <button
              onClick={() => {
                if (confirm('Are you sure you want to reset your birth date?')) {
                  setBirthDate('');
                  localStorage.removeItem('life-countdown-birthdate');
                }
              }}
              className="reset-button"
            >
              Reset Data
            </button>
          </div>

        </div>
      ) : (
        <div className="placeholder-content fade-in">
          <p className="instruction-text">Enter your birth date above to visualize your life time.</p>
        </div>
      )}

      <style>{`
        .app-container {
          width: 100%;
          min-height: 100vh;
          padding: 3rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: 'Inter', sans-serif;
        }
        
        .app-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        
        h1 {
          font-size: 2.5rem;
          font-weight: 700;
          letter-spacing: -1px;
          margin-bottom: 0.5rem;
          color: var(--color-primary);
        }
        
        .zen-text {
          font-family: 'Shippori Mincho', serif;
          font-size: 1.5rem;
          font-weight: 400;
          margin-top: 0.5rem;
          color: #555;
          letter-spacing: 0.1em;
        }

        .input-area {
          margin-bottom: 3rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          background: #fff;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .input-label {
          font-size: 1rem;
          color: #000;
          font-weight: 800;
          margin-right: 0.5rem;
        }

        .date-input-minimal {
          border: none;
          font-size: 1rem;
          color: #2c3e50;
          font-family: inherit;
          outline: none;
          cursor: pointer;
        }

        .main-content {
          width: 100%;
          max-width: 900px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* -----------------------
           レイアウト用CSS
           ----------------------- */
        .content-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3rem;
          width: 100%;
        }

        /* PC画面などで横並び (768px以上) */
        @media (min-width: 768px) {
          .content-row {
            flex-direction: row;
            align-items: center; /* 垂直方向中央揃え */
            justify-content: center;
            gap: 5rem;
          }
          
          .timer-section {
            flex: 0 0 auto;
          }
          
          .info-section {
            display: flex;
            flex-direction: column;
            align-items: flex-start; /* 左揃え */
          }
        }

        .section-header-simple {
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .remaining-label {
          font-size: 1.5rem;
          color: #000000;
          font-weight: 800;
          letter-spacing: 0.1em;
          border-bottom: 3px solid #000;
          padding-bottom: 0.5rem;
          display: inline-block;
        }

        .progress-text {
          margin-top: 2rem;
          font-size: 1.1rem;
          color: #000;
          font-weight: 700;
          font-family: 'Shippori Mincho', serif;
          letter-spacing: 0.1em;
        }

        .instruction-text {
          color: #95a5a6;
          margin-top: 2rem;
        }

        .controls {
          margin-top: 4rem;
          margin-bottom: 2rem;
        }
        .reset-button {
          background-color: transparent;
          color: #bdc3c7;
          border: 1px solid #e0e0e0;
          padding: 0.6rem 1.2rem;
          font-size: 0.8rem;
          border-radius: 30px;
          transition: all 0.3s;
        }
        .reset-button:hover {
          background-color: #fff;
          color: #e74c3c;
          border-color: #e74c3c;
          box-shadow: 0 2px 8px rgba(231, 76, 60, 0.2);
        }

        .fade-in {
          animation: fadeIn 1s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default App
