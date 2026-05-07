"use client";

import { useEffect, useRef, useState } from "react";
import type { ElementType } from "react";

import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

export interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
  className?: string;
}

export default function RadialOrbitalTimeline({
  timelineData,
  className,
}: RadialOrbitalTimelineProps) {
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>(
    {},
  );
  const [viewMode] = useState<"orbital">("orbital");
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const rotationAngleRef = useRef<number>(0);
  const rotationTargetRef = useRef<number | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [orbitRadius, setOrbitRadius] = useState<number>(200);
  const [stars, setStars] = useState<Array<{ x: number; y: number; size: number; opacity: number }>>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const getRelatedItems = (itemId: number): number[] => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds : [];
  };

  const centerViewOnNode = (nodeId: number) => {
    if (viewMode !== "orbital" || !nodeRefs.current[nodeId]) return;

    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;

    rotationTargetRef.current = 270 - targetAngle;
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((key) => {
        if (Number(key) !== id) newState[Number(key)] = false;
      });

      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const newPulse: Record<number, boolean> = {};
        relatedItems.forEach((relId) => {
          newPulse[relId] = true;
        });
        setPulseEffect(newPulse);

        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
        rotationTargetRef.current = null;
      }

      return newState;
    });
  };

  useEffect(() => {
    if (!orbitRef.current) return;

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const { width, height } = entry.contentRect;
      const minDim = Math.min(width, height);
      const next = Math.max(140, Math.floor(minDim / 2 - 96));
      setOrbitRadius(next);

      // Generate starfield
      const starCount = Math.floor((width * height) / 8000);
      const newStars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
      }));
      setStars(newStars);
    });

    ro.observe(orbitRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (viewMode !== "orbital") return;

    const speedDegPerSecond = 6; // ~0.3deg every 50ms, but smoother
    const easeStrength = 10; // higher = faster snap-to-center

    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      let next = rotationAngleRef.current;

      if (autoRotate) {
        next = (next + speedDegPerSecond * dt) % 360;
      } else if (rotationTargetRef.current != null) {
        const target = rotationTargetRef.current;
        const delta = ((target - next + 540) % 360) - 180; // shortest signed delta
        const t = 1 - Math.exp(-easeStrength * dt);
        next = (next + delta * t) % 360;

        if (Math.abs(delta) < 0.05) {
          next = ((target % 360) + 360) % 360;
          rotationTargetRef.current = null;
        }
      }

      rotationAngleRef.current = next;
      setRotationAngle(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, viewMode]);

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;

    const x = orbitRadius * Math.cos(radian);
    const y = orbitRadius * Math.sin(radian);

    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(
      0.4,
      Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2)),
    );

    return { x, y, angle, zIndex, opacity };
  };

  const generateSpiralParticles = (radius: number, angleOffset: number) => {
    const particles: Array<{ x: number; y: number; angle: number }> = [];
    const particleCount = 120;
    const spiralTightness = 0.15;

    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const angle = (t * 360 * 2 + angleOffset) % 360;
      const radian = (angle * Math.PI) / 180;
      const spiralRadius = radius * (0.3 + t * 0.7);
      const spiralAngle = angle + t * 360 * spiralTightness;
      const spiralRadian = (spiralAngle * Math.PI) / 180;

      const x = spiralRadius * Math.cos(spiralRadian);
      const y = spiralRadius * Math.sin(spiralRadian);

      particles.push({ x, y, angle: spiralAngle });
    }

    return particles;
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    return getRelatedItems(activeNodeId).includes(itemId);
  };

  return (
    <div
      className={cn(
        "w-full h-full min-h-[560px] flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-blue-950 to-black overflow-hidden relative",
        className,
      )}
      ref={containerRef}
      onClick={handleContainerClick}
    >
      {/* Starfield Background */}
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((star, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}px`,
              top: `${star.y}px`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, 0.8)`,
            }}
          />
        ))}
      </div>

      <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
        <div
          className="absolute inset-0 flex items-center justify-center"
          ref={orbitRef}
          style={{ perspective: "1000px" }}
        >
          {/* Galaxy Core with Lens Flare */}
          <div className="absolute w-24 h-24 rounded-full flex items-center justify-center z-20">
            {/* Outer glow rings */}
            <div 
              className="absolute w-32 h-32 rounded-full blur-xl animate-pulse" 
              style={{
                background: "radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, rgba(59, 130, 246, 0.4) 50%, transparent 100%)"
              }}
            />
            <div 
              className="absolute w-40 h-40 rounded-full blur-2xl animate-pulse" 
              style={{
                background: "radial-gradient(circle, rgba(192, 132, 252, 0.4) 0%, rgba(96, 165, 250, 0.2) 50%, transparent 100%)",
                animationDelay: "0.3s"
              }}
            />
            
            {/* Core */}
            <div className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-blue-300 via-cyan-300 to-white shadow-[0_0_40px_rgba(59,130,246,0.8),0_0_80px_rgba(147,51,234,0.6)] animate-pulse" />
            
            {/* Lens flare horizontal */}
            <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent blur-sm" />
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-white/80 to-transparent blur-md" />
            
            {/* Lens flare vertical */}
            <div className="absolute h-full w-1 bg-gradient-to-b from-transparent via-white/40 to-transparent blur-sm" />
          </div>

          {/* Spiral Arms with Particles */}
          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const particles = generateSpiralParticles(orbitRadius, position.angle);
            const gradientId = `spiral-gradient-${item.id}`;
            
            return (
              <div key={`spiral-${item.id}`} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg 
                  className="absolute w-full h-full" 
                  style={{ 
                    transform: `rotate(${rotationAngle}deg)`,
                    transformOrigin: "center center"
                  }}
                  viewBox={`-${orbitRadius * 1.5} -${orbitRadius * 1.5} ${orbitRadius * 3} ${orbitRadius * 3}`}
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <radialGradient id={gradientId}>
                      <stop offset="0%" stopColor="rgba(147, 197, 253, 0.6)" />
                      <stop offset="50%" stopColor="rgba(196, 181, 253, 0.4)" />
                      <stop offset="100%" stopColor="rgba(147, 197, 253, 0)" />
                    </radialGradient>
                  </defs>
                  {particles.map((particle, pIdx) => {
                    const particleX = particle.x;
                    const particleY = particle.y;
                    const particleOpacity = Math.max(0.2, Math.min(0.8, 0.3 + Math.sin((pIdx / particles.length) * Math.PI * 2) * 0.3));
                    
                    return (
                      <circle
                        key={pIdx}
                        cx={particleX}
                        cy={particleY}
                        r={1.5}
                        fill={`url(#${gradientId})`}
                        opacity={particleOpacity}
                        style={{
                          filter: "blur(0.5px)",
                        }}
                      />
                    );
                  })}
                </svg>
              </div>
            );
          })}

          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            const nodeStyle: React.CSSProperties = {
              transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
              zIndex: isExpanded ? 200 : position.zIndex,
              opacity: isExpanded ? 1 : position.opacity,
            };

            return (
              <div
                key={item.id}
                ref={(el) => {
                  nodeRefs.current[item.id] = el;
                }}
                className="absolute cursor-pointer will-change-transform"
                style={nodeStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
              >
                <div
                  className={cn(
                    "absolute rounded-full -inset-1",
                    isPulsing ? "animate-pulse duration-1000" : "",
                  )}
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)",
                    width: `${item.energy * 0.5 + 64}px`,
                    height: `${item.energy * 0.5 + 64}px`,
                    left: `-${(item.energy * 0.5 + 64 - 64) / 2}px`,
                    top: `-${(item.energy * 0.5 + 64 - 64) / 2}px`,
                  }}
                />

                {/* Glowing celestial node */}
                <div className="relative">
                  {/* Outer glow rings */}
                  <div 
                    className={cn(
                      "absolute inset-0 rounded-full blur-md transition-all duration-300",
                      isExpanded ? "animate-pulse" : isRelated ? "animate-pulse" : ""
                    )}
                    style={{
                      background: isExpanded
                        ? "radial-gradient(circle, rgba(147, 197, 253, 0.8) 0%, rgba(96, 165, 250, 0.6) 50%, transparent 100%)"
                        : isRelated
                          ? "radial-gradient(circle, rgba(96, 165, 250, 0.6) 0%, rgba(147, 51, 234, 0.6) 50%, transparent 100%)"
                          : "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(147, 51, 234, 0.4) 50%, transparent 100%)",
                      boxShadow: isExpanded
                        ? "0 0 30px rgba(147, 197, 253, 0.8)"
                        : isRelated
                          ? "0 0 20px rgba(147, 197, 253, 0.6)"
                          : "0 0 15px rgba(147, 197, 253, 0.4)",
                    }}
                  />
                  
                  {/* Main node circle */}
                  <div
                    className={cn(
                      "w-16 h-16 rounded-full flex items-center justify-center border-2 transition-all duration-300 transform relative z-10",
                      isExpanded
                        ? "bg-gradient-to-br from-blue-200 via-cyan-100 to-white text-blue-900 border-blue-300 shadow-[0_0_40px_rgba(147,197,253,1),inset_0_0_20px_rgba(255,255,255,0.5)]"
                        : isRelated
                          ? "bg-gradient-to-br from-blue-400/80 via-purple-400/80 to-white text-white border-blue-300 shadow-[0_0_25px_rgba(147,197,253,0.8)] animate-pulse"
                          : "bg-gradient-to-br from-blue-500/60 via-purple-500/60 to-cyan-500/60 text-white border-blue-400/60 shadow-[0_0_20px_rgba(147,197,253,0.6)]",
                      isExpanded ? "scale-150" : "",
                    )}
                  >
                    <Icon size={32} className="drop-shadow-lg" />
                    
                    {/* Inner sparkle */}
                    <div 
                      className="absolute inset-0 rounded-full pointer-events-none" 
                      style={{
                        background: "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 70%)"
                      }}
                    />
                  </div>
                  
                  {/* Particle trail effect */}
                  {isExpanded && (
                    <div className="absolute inset-0 rounded-full animate-ping">
                      <div className="absolute inset-0 rounded-full border-2 border-blue-300/50" />
                    </div>
                  )}
                </div>

                <div
                  className={cn(
                    "absolute top-20 whitespace-nowrap text-xs font-semibold tracking-wider transition-all duration-300",
                    isExpanded ? "text-white scale-125" : "text-white/70",
                  )}
                >
                  {item.title}
                </div>

                {isExpanded && (
                  <Card className="absolute top-28 left-1/2 -translate-x-1/2 w-64 bg-black/90 backdrop-blur-lg border-white/30 shadow-xl shadow-white/10 overflow-visible">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3 bg-white/50" />
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs text-white/80">
                      <p>{item.content}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

