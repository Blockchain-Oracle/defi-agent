"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BeamsBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
}

interface Beam {
  x: number;
  y: number;
  width: number;
  length: number;
  angle: number;
  speed: number;
  opacity: number;
  hue: number;
  pulse: number;
  pulseSpeed: number;
}

function createBeam(width: number, height: number): Beam {
  const angle = -35 + Math.random() * 10;
  return {
    x: Math.random() * width * 1.5 - width * 0.25,
    y: Math.random() * height * 1.5 - height * 0.25,
    width: 30 + Math.random() * 60,
    length: height * 0.6 + Math.random() * height * 0.8,
    angle: angle,
    speed: 0.6 + Math.random() * 1.2,
    opacity: 0.12 + Math.random() * 0.16,
    hue: 160 + Math.random() * 40, // Green to cyan range
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: 0.02 + Math.random() * 0.03,
  };
}

export default function BeamsBackground({
  children,
  className,
  intensity = "medium",
}: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beamsRef = useRef<Beam[]>([]);
  const animationFrameRef = useRef<number>(0);
  const BEAM_COUNT_MAP = { subtle: 12, medium: 20, strong: 30 };
  const BEAM_COUNT = BEAM_COUNT_MAP[intensity];

  const initBeams = useCallback(
    (width: number, height: number) => {
      beamsRef.current = Array.from({ length: BEAM_COUNT }, () =>
        createBeam(width, height)
      );
    },
    [BEAM_COUNT]
  );

  const resetBeam = useCallback(
    (beam: Beam, width: number, height: number, index: number) => {
      // Stagger beam respawning
      if (index % 3 === 0) {
        beam.y = height + 100;
        beam.x = Math.random() * width * 1.5 - width * 0.25;
      } else if (index % 3 === 1) {
        beam.x = -beam.length;
        beam.y = Math.random() * height;
      } else {
        beam.y = height + 100;
        beam.x = Math.random() * width;
      }
      beam.opacity = 0.12 + Math.random() * 0.16;
      beam.hue = 160 + Math.random() * 40;
      beam.speed = 0.6 + Math.random() * 1.2;
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      initBeams(rect.width, rect.height);
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    function animate() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Add subtle glow filter
      ctx.filter = "blur(15px)";

      beamsRef.current.forEach((beam, index) => {
        beam.y -= beam.speed;
        beam.pulse += beam.pulseSpeed;
        beam.x += Math.sin(beam.pulse) * 0.3;

        // Check if beam is out of bounds
        if (
          beam.y < -beam.length ||
          beam.x < -beam.length ||
          beam.x > rect.width + beam.length
        ) {
          resetBeam(beam, rect.width, rect.height, index);
        }

        ctx.save();
        ctx.translate(beam.x, beam.y);
        ctx.rotate((beam.angle * Math.PI) / 180);

        // Create gradient for beam
        const pulseOpacity = beam.opacity * (0.8 + Math.sin(beam.pulse) * 0.2);
        const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);
        gradient.addColorStop(
          0,
          `hsla(${beam.hue}, 85%, 55%, 0)`
        );
        gradient.addColorStop(
          0.1,
          `hsla(${beam.hue}, 85%, 55%, ${pulseOpacity * 0.5})`
        );
        gradient.addColorStop(
          0.4,
          `hsla(${beam.hue}, 85%, 55%, ${pulseOpacity})`
        );
        gradient.addColorStop(
          0.6,
          `hsla(${beam.hue}, 85%, 55%, ${pulseOpacity})`
        );
        gradient.addColorStop(
          0.9,
          `hsla(${beam.hue}, 85%, 55%, ${pulseOpacity * 0.5})`
        );
        gradient.addColorStop(
          1,
          `hsla(${beam.hue}, 85%, 55%, 0)`
        );

        ctx.fillStyle = gradient;
        ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
        ctx.restore();
      });

      ctx.filter = "none";
      animationFrameRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [BEAM_COUNT, initBeams, resetBeam]);

  return (
    <div
      className={cn(
        "relative min-h-screen w-full overflow-hidden bg-background",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ filter: "blur(35px)" }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
