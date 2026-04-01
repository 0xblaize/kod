'use client'

// Random hex address generator
function randomHex() {
  return '0x' + Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toLowerCase()
    .padStart(4, '0')
}

const CELL_COUNT = 20 

export function DebugBackground() {
  const cells = Array.from({ length: CELL_COUNT }, () => randomHex())

  return (
    <>
      <style>{`
        .debug-bg {
            position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
        }
        .debug-bg-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          width: 100%;
          height: 100%;
          opacity: 0.07;
        }
        .debug-cell {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 28px 36px;
          border-right: 1px solid #ffffff06;
          border-bottom: 1px solid #ffffff06;
        }
        .debug-hex {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.02em;
          line-height: 1.3;
        }
        .debug-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 14px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: 0.03em;
          line-height: 1.5;
        }
      `}</style>

      <div className="debug-bg">
        <div className="debug-bg-grid">
          {cells.map((hex, i) => (
            <div key={i} className="debug-cell">
              <div className="debug-hex">{hex}</div>
              <div className="debug-label">DEBUG_ERR_LOG</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
