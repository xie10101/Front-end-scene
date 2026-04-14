
import { useEffect, useRef } from 'react';
import './ballScroll.css';

const BallScroll = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布尺寸
    canvas.width = 400;
    canvas.height = 200;

    // 小球参数
    const ball = {
      x: 30,
      y: 100,
      radius: 20,
      dx: 3,
      dy: 2,
      rotation: 0,
    };

    // 阴影颜色
    const shadowColor = 'rgba(0, 0, 0, 0.3)';

    const drawBall = () => {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      // 绘制阴影
      ctx!.beginPath();
      ctx!.ellipse(ball.x, ball.y + ball.radius + 5, ball.radius * 0.8, 5, 0, 0, Math.PI * 2);
      ctx!.fillStyle = shadowColor;
      ctx!.fill();

      // 保存当前状态
      ctx!.save();
      ctx!.translate(ball.x, ball.y);
      ctx!.rotate(ball.rotation);

      // 绘制小球主体（渐变效果）
      const gradient = ctx!.createRadialGradient(-5, -5, 0, 0, 0, ball.radius);
      gradient.addColorStop(0, '#ff6b6b');
      gradient.addColorStop(1, '#ee5a5a');

      ctx!.beginPath();
      ctx!.arc(0, 0, ball.radius, 0, Math.PI * 2);
      ctx!.fillStyle = gradient;
      ctx!.fill();

      // 绘制高光
      ctx!.beginPath();
      ctx!.arc(-6, -6, 6, 0, Math.PI * 2);
      ctx!.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx!.fill();

      // 绘制滚动参考线（模拟滚动的标记）
      ctx!.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx!.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const lineAngle = (Math.PI * 2 / 3) * i;
        ctx!.beginPath();
        ctx!.moveTo(Math.cos(lineAngle) * ball.radius * 0.3, Math.sin(lineAngle) * ball.radius * 0.3);
        ctx!.lineTo(Math.cos(lineAngle) * ball.radius * 0.8, Math.sin(lineAngle) * ball.radius * 0.8);
        ctx!.stroke();
      }

      ctx!.restore();

      // 更新位置和旋转角度
      ball.x += ball.dx;
      ball.y += ball.dy;
      ball.rotation += ball.dx / ball.radius; // 根据移动距离计算旋转角度

      // 边界碰撞检测
      if (ball.x + ball.radius > canvas!.width || ball.x - ball.radius < 0) {
        ball.dx = -ball.dx;
      }
      if (ball.y + ball.radius > canvas!.height || ball.y - ball.radius < 0) {
        ball.dy = -ball.dy;
      }

      requestAnimationFrame(drawBall);
    };

    drawBall();
  }, []);

  return (
    <div className="ball-container">
      <canvas ref={canvasRef} className="ball-canvas" />
    </div>
  );
};

export default BallScroll;