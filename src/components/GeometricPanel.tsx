import React, { useState, useRef } from 'react';

interface GeometricPanelProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  insetOffset?: number;
  showCornerMarks?: boolean;
  tag?: string;
}

export const GeometricPanel: React.FC<GeometricPanelProps> = ({
  children,
  className = '',
  id,
  insetOffset = 6,
  showCornerMarks = true,
  tag
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos(null);
  };

  return (
    <div
      ref={containerRef}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative bg-[#080808] border border-[#1A1A1A] rounded-none overflow-hidden transition-all duration-300 group ${className}`}
      style={{
        borderRadius: '0px'
      }}
    >
      {/* Outer Border Glowing Stroke that reacts to mouse hover */}
      {isHovered && mousePos && (
        <>
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20"
            style={{
              background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 194, 0.5), transparent 70%)`,
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
              padding: '1px'
            }}
          />
          {/* Subtle Ambient Radial Highlight inside card */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-70 z-0"
            style={{
              background: `radial-gradient(240px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 194, 0.05), transparent 80%)`
            }}
          />
        </>
      )}

      {/* Inset Border Highlight Frame with 90-Degree Geometry */}
      <div
        className="absolute pointer-events-none border transition-all duration-300 z-10"
        style={{
          top: `${insetOffset}px`,
          left: `${insetOffset}px`,
          right: `${insetOffset}px`,
          bottom: `${insetOffset}px`,
          borderColor: isHovered ? 'rgba(0, 255, 194, 0.3)' : 'rgba(255, 255, 255, 0.05)',
          boxShadow: isHovered ? 'inset 0 0 16px rgba(0, 255, 194, 0.06), 0 0 10px rgba(0, 255, 194, 0.08)' : 'none',
          borderRadius: '0px'
        }}
      >
        {/* Dynamic Glowing Inset Stroke */}
        {isHovered && mousePos && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(220px circle at ${mousePos.x - insetOffset}px ${mousePos.y - insetOffset}px, rgba(0, 255, 194, 0.7), transparent 70%)`,
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
              WebkitMaskComposite: 'xor',
              padding: '1px'
            }}
          />
        )}

        {/* Sharp 90-Degree Inset Corner Brackets */}
        {showCornerMarks && (
          <>
            {/* Top-Left */}
            <div
              className={`absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-t-2 border-l-2 transition-colors duration-200 ${
                isHovered ? 'border-[#00FFC2]' : 'border-[#333]'
              }`}
            />
            {/* Top-Right */}
            <div
              className={`absolute -top-[1px] -right-[1px] w-2.5 h-2.5 border-t-2 border-r-2 transition-colors duration-200 ${
                isHovered ? 'border-[#00FFC2]' : 'border-[#333]'
              }`}
            />
            {/* Bottom-Left */}
            <div
              className={`absolute -bottom-[1px] -left-[1px] w-2.5 h-2.5 border-b-2 border-l-2 transition-colors duration-200 ${
                isHovered ? 'border-[#00FFC2]' : 'border-[#333]'
              }`}
            />
            {/* Bottom-Right */}
            <div
              className={`absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-b-2 border-r-2 transition-colors duration-200 ${
                isHovered ? 'border-[#00FFC2]' : 'border-[#333]'
              }`}
            />
          </>
        )}

        {/* Technical Corner Stamp */}
        {tag && (
          <div
            className={`absolute top-1 right-1 font-mono text-[8px] tracking-widest px-1 py-0.5 select-none uppercase transition-colors duration-200 ${
              isHovered ? 'text-[#00FFC2] bg-[#00FFC2]/15 border border-[#00FFC2]/30' : 'text-[#555] bg-[#050505] border border-[#1A1A1A]'
            }`}
          >
            {tag}
          </div>
        )}
      </div>

      {/* Internal Content Frame with sharp padding */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};
