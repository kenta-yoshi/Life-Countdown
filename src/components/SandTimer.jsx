import { useEffect, useRef } from 'react';

const SandTimer = ({ progress }) => {
    const canvasRef = useRef(null);
    const requestRef = useRef();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        // キャンバスサイズ
        const width = 240;
        const height = 360;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(dpr, dpr);

        // --- 設定値 ---
        const cx = width / 2;
        const cy = height / 2;
        const glassWidth = 85;
        const glassHeight = 110;
        const capWidth = 110;
        const capHeight = 30;
        const neckWidth = 6;

        const colors = {
            cap: '#2c3e50',
            glassBg: '#ecf0f1',
            glassBorder: '#bdc3c7',
            sand: '#1abc9c',
            sandShadow: '#16a085',
            frame: '#e0e0e0'
        };

        // パーティクル管理
        let particles = [];
        // const maxParticles = 15; // unused

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // --- パス定義: 砂が入る「電球/漏斗」の形 ---
            const defineBulbPath = () => {
                ctx.beginPath();
                // 左上からスタート
                ctx.moveTo(cx - glassWidth, cy - glassHeight);
                // 上部漏斗の左カーブ -> ネック左
                ctx.quadraticCurveTo(cx - glassWidth, cy - glassHeight * 0.2, cx - neckWidth, cy);

                // ネック左 -> 下部バルブの左カーブ -> 左下
                ctx.quadraticCurveTo(cx - glassWidth, cy + glassHeight * 0.2, cx - glassWidth, cy + glassHeight);

                // 左下 -> 右下 (底)
                ctx.lineTo(cx + glassWidth, cy + glassHeight);

                // 右下 -> 下部バルブの右カーブ -> ネック右
                ctx.quadraticCurveTo(cx + glassWidth, cy + glassHeight * 0.2, cx + neckWidth, cy);

                // ネック右 -> 上部バルブの右カーブ -> 右上
                ctx.quadraticCurveTo(cx + glassWidth, cy - glassHeight * 0.2, cx + glassWidth, cy - glassHeight);

                // 右上 -> 左上 (天井)
                ctx.lineTo(cx - glassWidth, cy - glassHeight);

                ctx.closePath();
            };

            // --- 1. ガラス球の背景 (全体を塗りつぶし) ---
            defineBulbPath();
            ctx.fillStyle = colors.glassBg;
            ctx.fill();

            // --- 2. 砂の描画 (クリッピング付き) ---
            ctx.save();
            defineBulbPath();
            ctx.clip();

            // 上部の砂残量
            if (progress < 1) {
                const remainingRatio = 1 - progress;
                const sandH = glassHeight * remainingRatio;
                const sandTopY = cy - sandH;

                ctx.fillStyle = colors.sand;
                ctx.fillRect(cx - glassWidth, sandTopY, glassWidth * 2, sandH);

                // 表面
                ctx.fillStyle = colors.sandShadow;
                ctx.fillRect(cx - glassWidth, sandTopY, glassWidth * 2, 5);
            }

            // 下部の砂堆積
            const sandBottomH = Math.max(glassHeight * progress, 5);
            const sandBottomY = (cy + glassHeight) - sandBottomH;

            ctx.fillStyle = colors.sand;
            ctx.fillRect(cx - glassWidth, sandBottomY, glassWidth * 2, sandBottomH);

            // ★削除: 下部の砂山（盛り上がり）のコードを完全に削除しました

            ctx.restore(); // クリップ解除

            // --- 3. 落ちる砂のアニメーション ---
            ctx.save();
            defineBulbPath();
            ctx.clip();

            if (progress < 1) {
                // メインの垂直ライン
                ctx.beginPath();
                ctx.strokeStyle = colors.sand;
                ctx.lineWidth = 2;
                ctx.moveTo(cx, cy);

                const sandBottomH = Math.max(glassHeight * progress, 5);
                const targetY = (cy + glassHeight) - sandBottomH + 2;

                ctx.lineTo(cx, targetY);
                ctx.stroke();

                // 砂粒パーティクル (超低頻度)
                if (Math.random() < 0.03) {
                    particles.push({
                        x: cx + (Math.random() - 0.5) * 1,
                        y: cy,
                        vx: 0,
                        vy: 0.5 + Math.random() * 0.5,
                        size: 1.2,
                        color: Math.random() > 0.5 ? colors.sand : colors.sandShadow,
                        life: 1.0
                    });
                }
            }

            // パーティクル更新
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                const sandBottomH = Math.max(glassHeight * progress, 5);
                const groundY = (cy + glassHeight) - sandBottomH + 5;

                if (p.y > groundY) {
                    particles.splice(i, 1);
                    continue;
                }

                p.life -= 0.005;
                if (p.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }

                ctx.globalAlpha = p.life;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
                ctx.globalAlpha = 1.0;
            }
            ctx.restore();

            // --- 4. ガラスの枠線 (Glass Outline) とハイライト ---
            // ハイライト (左側)
            ctx.save();
            defineBulbPath();
            ctx.clip();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
            ctx.fillRect(cx - glassWidth, cy - glassHeight, glassWidth, glassHeight * 2);
            ctx.restore();

            // 枠線
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            defineBulbPath();
            ctx.stroke();

            // --- 5. 外枠（支柱）---
            ctx.strokeStyle = '#bdc3c7';
            ctx.lineWidth = 2;
            // 左
            ctx.beginPath();
            ctx.moveTo(cx - capWidth + 10, cy - glassHeight);
            ctx.lineTo(cx - capWidth + 10, cy + glassHeight);
            ctx.stroke();
            // 右
            ctx.beginPath();
            ctx.moveTo(cx + capWidth - 10, cy - glassHeight);
            ctx.lineTo(cx + capWidth - 10, cy + glassHeight);
            ctx.stroke();


            // --- 6. 蓋 (Caps) ---
            drawRoundedRect(ctx, cx - capWidth, cy - glassHeight - capHeight + 5, capWidth * 2, capHeight, 10, colors.cap);
            drawRoundedRect(ctx, cx - capWidth, cy + glassHeight - 5, capWidth * 2, capHeight, 10, colors.cap);

            requestRef.current = requestAnimationFrame(animate);
        };

        function drawRoundedRect(ctx, x, y, w, h, r, color) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.lineTo(x + w - r, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + r);
            ctx.lineTo(x + w, y + h - r);
            ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
            ctx.lineTo(x + r, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - r);
            ctx.lineTo(x, y + r);
            ctx.quadraticCurveTo(x, y, x + r, y);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
        }

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [progress]);

    return (
        <div className="sand-timer-container">
            <canvas ref={canvasRef} />
            <style>{`
        .sand-timer-container {
          display: flex;
          justify-content: center;
          margin: 2rem 0;
          /* ドロップシャドウ */
          filter: drop-shadow(0px 10px 15px rgba(0,0,0,0.1)); 
        }
      `}</style>
        </div>
    );
};

export default SandTimer;
