import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

/** Lightweight 3D tilt wrapper driven by pointer position (disabled for touch / reduced motion). */
export default function TiltCard({ as = "div", children, className = "", max = 7, style, ...rest }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 160, damping: 18, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 160, damping: 18, mass: 0.4 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);
  const Tag = motion[as] || motion.div;

  const onMove = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <Tag
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformPerspective: 1100, transformStyle: "preserve-3d", ...style }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}
