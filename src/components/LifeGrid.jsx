import { useEffect, useRef } from 'react';

const LifeGrid = ({ totalWeeks, passedWeeks }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // コンテナの幅に合わせてCanvasサイズを調整（レスポンシブ対応のため再描画が必要）
        // ここでは簡易的に親要素の幅を取得するか、固定幅で描画してからCSSで縮小するアプローチを取る
        // 描画品質維持のため、デバイスピクセル比を考慮する

        const dpr = window.devicePixelRatio || 1;
        const blocksPerRow = 52; // 1行あたり1年（52週）
        const blockSize = 10;
        const gap = 2;
        const padding = 10;

        const totalRows = Math.ceil(totalWeeks / blocksPerRow);

        const contentWidth = blocksPerRow * (blockSize + gap) - gap + (padding * 2);
        const contentHeight = totalRows * (blockSize + gap) - gap + (padding * 2);

        canvas.width = contentWidth * dpr;
        canvas.height = contentHeight * dpr;

        canvas.style.width = `${contentWidth}px`;
        canvas.style.height = `${contentHeight}px`;

        ctx.scale(dpr, dpr);

        // 描画クリア
        ctx.clearRect(0, 0, contentWidth, contentHeight);

        // ブロック描画
        for (let i = 0; i < totalWeeks; i++) {
            const row = Math.floor(i / blocksPerRow);
            const col = i % blocksPerRow;

            const x = padding + col * (blockSize + gap);
            const y = padding + row * (blockSize + gap);

            if (i < passedWeeks) {
                ctx.fillStyle = '#2c3e50'; // 経過した週（黒っぽい色）
                ctx.fillRect(x, y, blockSize, blockSize);
            } else {
                ctx.fillStyle = '#e0e0e0'; // 残りの週（薄いグレー）
                ctx.fillRect(x, y, blockSize, blockSize);
            }
        }

    }, [totalWeeks, passedWeeks]);

    return (
        <div className="life-grid-container" style={{ overflowX: 'auto', display: 'flex', justifyContent: 'center' }}>
            <canvas ref={canvasRef} />
        </div>
    );
};

export default LifeGrid;
