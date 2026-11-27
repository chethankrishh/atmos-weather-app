import { useEffect, useRef } from "react";

// Returns a draw function and particle factory for each weather condition
function getWeatherEffect(condition, canvas) {
  const W = canvas.width;
  const H = canvas.height;

  if (condition === "Rain" || condition === "Drizzle") {
    const count = condition === "Rain" ? 120 : 60;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      len: Math.random() * 18 + 8,
      speed: Math.random() * 6 + 8,
      alpha: Math.random() * 0.3 + 0.1,
    }));

    return (ctx, color) => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len * 0.2, p.y + p.len);
        ctx.strokeStyle =
          color +
          Math.floor(p.alpha * 255)
            .toString(16)
            .padStart(2, "0");
        ctx.lineWidth = 1;
        ctx.stroke();

        p.y += p.speed;
        p.x -= p.speed * 0.2;
        if (p.y > H + p.len) {
          p.y = -p.len;
          p.x = Math.random() * W;
        }
        if (p.x < -10) p.x = W + 10;
      });
    };
  }

  if (condition === "Snow") {
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 4 + 2,
      speed: Math.random() * 1.2 + 0.4,
      drift: (Math.random() - 0.5) * 0.6,
      alpha: Math.random() * 0.5 + 0.2,
      wobble: Math.random() * Math.PI * 2,
    }));

    return (ctx, color) => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.wobble += 0.025;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          color +
          Math.floor(p.alpha * 255)
            .toString(16)
            .padStart(2, "0");
        ctx.fill();

        p.y += p.speed;
        p.x += p.drift + Math.sin(p.wobble) * 0.4;
        if (p.y > H + p.r) {
          p.y = -p.r;
          p.x = Math.random() * W;
        }
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
      });
    };
  }

  if (condition === "Thunderstorm") {
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      len: Math.random() * 20 + 10,
      speed: Math.random() * 8 + 10,
      alpha: Math.random() * 0.3 + 0.1,
    }));

    let lightningTimer = 0;
    let lightningAlpha = 0;

    return (ctx, color) => {
      ctx.clearRect(0, 0, W, H);

      // lightning flash overlay
      lightningTimer++;
      if (lightningTimer > 90 + Math.random() * 60) {
        lightningAlpha = 0.18;
        lightningTimer = 0;
      }
      if (lightningAlpha > 0) {
        ctx.fillStyle = `rgba(200,180,255,${lightningAlpha})`;
        ctx.fillRect(0, 0, W, H);
        lightningAlpha -= 0.02;
      }

      // heavy rain streaks
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len * 0.2, p.y + p.len);
        ctx.strokeStyle =
          color +
          Math.floor(p.alpha * 255)
            .toString(16)
            .padStart(2, "0");
        ctx.lineWidth = 1.2;
        ctx.stroke();

        p.y += p.speed;
        p.x -= p.speed * 0.2;
        if (p.y > H + p.len) {
          p.y = -p.len;
          p.x = Math.random() * W;
        }
        if (p.x < -10) p.x = W + 10;
      });
    };
  }

  if (condition === "Mist" || condition === "Haze" || condition === "Fog") {
    const particles = Array.from({ length: 18 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 80 + 40,
      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.1,
      alpha: Math.random() * 0.06 + 0.02,
    }));

    return (ctx, color) => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(
          0,
          color +
            Math.floor(p.alpha * 255)
              .toString(16)
              .padStart(2, "0"),
        );
        grad.addColorStop(1, color + "00");
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        if (p.x < -p.r) p.x = W + p.r;
        if (p.x > W + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = H + p.r;
        if (p.y > H + p.r) p.y = -p.r;
      });
    };
  }

  // Default: gentle floating dots (Clear / Clouds / fallback)
  const particles = Array.from({ length: 35 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 2.5 + 0.5,
    dx: (Math.random() - 0.5) * 0.3,
    dy: -Math.random() * 0.5 - 0.15,
    alpha: Math.random() * 0.22 + 0.05,
  }));

  return (ctx, color) => {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle =
        color +
        Math.floor(p.alpha * 255)
          .toString(16)
          .padStart(2, "0");
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10 || p.x > canvas.width + 10) {
        p.x = Math.random() * canvas.width;
      }
    });
  };
}

export default function ParticleBackground({
  color = "#ffffff",
  condition = "Clear",
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const drawFn = getWeatherEffect(condition, canvas);

    const loop = () => {
      drawFn(ctx, color);
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [color, condition]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        mixBlendMode: "screen",
      }}
    />
  );
}
