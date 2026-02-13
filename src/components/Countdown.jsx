import React from 'react';

const Countdown = ({ remaining }) => {
  if (!remaining) return null;

  return (
    <div className="countdown-container">
      <div className="countdown-main">
        <div className="time-unit">
          <span className="time-value">{remaining.years}</span>
          <span className="time-label">年</span>
        </div>
        <div className="time-unit">
          <span className="time-value">{remaining.days}</span>
          <span className="time-label">日</span>
        </div>
      </div>

      <div className="countdown-sub">
        <div className="time-unit-small">
          <span className="time-value-small">{String(remaining.hours).padStart(2, '0')}</span>
          <span className="time-label-small">時間</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit-small">
          <span className="time-value-small">{String(remaining.minutes).padStart(2, '0')}</span>
          <span className="time-label-small">分</span>
        </div>
        <span className="separator">:</span>
        <div className="time-unit-small">
          <span className="time-value-small">{String(remaining.seconds).padStart(2, '0')}</span>
          <span className="time-label-small">秒</span>
        </div>
      </div>

      <style>{`
        .countdown-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 1.5rem;
          font-family: 'Courier New', monospace; 
        }
        .countdown-main {
          display: flex;
          gap: 2rem;
          margin-bottom: 1rem;
        }
        .time-unit {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .time-value {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1;
          color: #000;
        }
        .time-label {
          font-size: 1.2rem;
          color: #000;
          font-weight: 800;
          margin-top: 0.5rem;
        }
        .countdown-sub {
          display: flex;
          align-items: baseline;
          gap: 1rem;
        }
        .time-unit-small {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .time-value-small {
          font-size: 2rem;
          font-weight: 700;
          color: #000;
        }
        .time-label-small {
          font-size: 0.9rem;
          color: #000;
          font-weight: 800;
          margin-top: 0.2rem;
        }
        .separator {
          font-size: 2rem;
          color: #000;
          align-self: flex-start;
          margin-top: 5px;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default Countdown;
