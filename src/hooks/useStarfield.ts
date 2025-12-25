import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  s: number;
};

type UseStarfieldOptions = {
  starCount?: number;
  fps?: number;
};

export function useStarfield(
  canvasRef: React.RefObject<HTMLCanvasElement>,
  { starCount = 120, fps = 45 }: UseStarfieldOptions = {}
) {
  const frameRef = useRef<number | null>(null);
  const lastFrameTime = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2,
      s: Math.random() * 0.8 + 0.2,
    }));

    const frameInterval = 1000 / fps;

    const animate = (time: number) => {
      if (time - lastFrameTime.current < frameInterval) {
        frameRef.current = requestAnimationFrame(animate);
        return;
      }

      lastFrameTime.current = time;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,0.7)";

      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.s;
        if (star.y > height) star.y = 0;
      });

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [canvasRef, starCount, fps]);
}
