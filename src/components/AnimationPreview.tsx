"use client";

import React from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";
import { AnimationEffect } from "@/data/animations";

function PreviewTransitionFadeIn() {
  return (
    <AnimatePresence mode="wait">
      <motion.div key="fade-in" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
        淡入效果
      </motion.div>
    </AnimatePresence>
  );
}

function PreviewTransitionFadeOut() {
  const [hidden, setHidden] = React.useState(false);
  React.useEffect(() => { const t = setInterval(() => setHidden(h => !h), 2000); return () => clearInterval(t); }, []);
  return (
    <motion.div animate={{ opacity: hidden ? 0 : 1 }} transition={{ duration: 0.4, ease: "easeIn" }}
      className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      淡出效果
    </motion.div>
  );
}

function PreviewTransitionSlideLeft() {
  return (
    <motion.div initial={{ x: "-100%", opacity: 0 }} animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full h-full bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      左侧滑入
    </motion.div>
  );
}

function PreviewTransitionSlideRight() {
  return (
    <motion.div initial={{ x: "100%", opacity: 0 }} animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full h-full bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      右侧滑入
    </motion.div>
  );
}

function PreviewTransitionSlideUp() {
  return (
    <motion.div initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full h-full bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      上滑入
    </motion.div>
  );
}

function PreviewTransitionScaleSpring() {
  return (
    <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="w-full h-full bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      弹性缩放
    </motion.div>
  );
}

function PreviewTransitionRotateY() {
  return (
    <motion.div initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }} style={{ perspective: 1000 }}
      className="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      Y轴翻转
    </motion.div>
  );
}

function PreviewFeedbackScaleButton() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.button whileTap={{ scale: 0.85 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold text-sm shadow-lg">
        点击试试
      </motion.button>
    </div>
  );
}

function PreviewFeedbackShake() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.button animate={{ x: [0, -8, 8, -8, 8, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
        className="px-6 py-3 bg-red-500 text-white rounded-lg font-bold text-sm">
        抖动反馈
      </motion.button>
    </div>
  );
}

function PreviewFeedbackGlow() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.button
        animate={{ boxShadow: ["0 0 5px rgba(59,130,246,0.5)", "0 0 20px rgba(59,130,246,0.8), 0 0 40px rgba(59,130,246,0.3)", "0 0 5px rgba(59,130,246,0.5)"] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold text-sm">
        脉冲发光
      </motion.button>
    </div>
  );
}

function PreviewFeedbackBounce() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.div animate={{ y: [0, -20, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
        className="text-3xl">
        ⭐
      </motion.div>
    </div>
  );
}

function PreviewFeedbackFadeScaleText() {
  const [show, setShow] = React.useState(true);
  React.useEffect(() => { const t = setInterval(() => setShow(s => !s), 2000); return () => clearInterval(t); }, []);
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <AnimatePresence mode="wait">
        {show && (
          <motion.p key="msg" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-green-600 font-bold text-sm bg-green-50 px-4 py-2 rounded-lg">
            ✓ 操作成功！
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function PreviewLoadingSpinner() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-10 h-10 border-4 border-gray-200 border-t-blue-500 rounded-full" />
    </div>
  );
}

function PreviewLoadingDots() {
  return (
    <div className="w-full h-full flex items-center justify-center gap-2 bg-gray-50 rounded-lg">
      {[0, 1, 2].map((i) => (
        <motion.div key={i} className="w-3 h-3 bg-blue-500 rounded-full"
          animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }} />
      ))}
    </div>
  );
}

function PreviewLoadingSkeleton() {
  return (
    <div className="w-full h-full flex flex-col justify-center gap-3 bg-gray-50 rounded-lg p-4">
      {[1, 2, 3].map((i) => (
        <motion.div key={i}
          className="h-4 rounded bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]"
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
          style={{ width: i === 3 ? "60%" : "100%" }} />
      ))}
    </div>
  );
}

function PreviewLoadingProgress() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gray-50 rounded-lg p-4">
      <motion.div className="h-3 bg-blue-500 rounded-full w-full"
        initial={{ width: "0%" }} animate={{ width: ["0%", "100%"] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
      <motion.span className="text-xs text-gray-500"
        animate={{ opacity: [1, 1, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        加载中...
      </motion.span>
    </div>
  );
}

function PreviewMicroHoverScale() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="px-6 py-3 bg-indigo-500 text-white rounded-lg font-bold text-sm shadow-lg">
        悬停放大
      </motion.button>
    </div>
  );
}

function PreviewMicroMorph() {
  const [done, setDone] = React.useState(false);
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.button onClick={() => setDone(!done)}
        className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
        animate={{ backgroundColor: done ? "#22c55e" : "#d1d5db" }}>
        <motion.svg viewBox="0 0 24 24" className="w-6 h-6">
          <motion.path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" fill="none"
            strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: done ? 1 : 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }} />
        </motion.svg>
      </motion.button>
    </div>
  );
}

function PreviewMicroToggle() {
  const [on, setOn] = React.useState(false);
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.button className="relative w-14 h-8 rounded-full cursor-pointer" onClick={() => setOn(!on)}
        animate={{ backgroundColor: on ? "#3b82f6" : "#d1d5db" }}>
        <motion.div className="w-6 h-6 bg-white rounded-full absolute top-1 shadow-md"
          animate={{ left: on ? 30 : 4 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
      </motion.button>
    </div>
  );
}

function PreviewMicroDrawPath() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.svg viewBox="0 0 200 100" className="w-3/4 h-3/4">
        <motion.path d="M10 80 C 40 10, 65 10, 95 80 S 150 150, 180 80"
          stroke="#3b82f6" strokeWidth="3" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
      </motion.svg>
    </div>
  );
}

function PreviewScrollFadeUp() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full h-full bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      上浮淡入
    </motion.div>
  );
}

function PreviewScrollStaggerList() {
  const items = ["项目 A", "项目 B", "项目 C", "项目 D"];
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gray-50 rounded-lg p-3">
      {items.map((item, i) => (
        <motion.div key={item} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.1 }}
          className="w-full px-3 py-2 bg-white rounded-lg shadow-sm text-xs text-gray-700 font-medium text-center">
          {item}
        </motion.div>
      ))}
    </div>
  );
}

function PreviewScrollScaleCard() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full h-full bg-gradient-to-br from-teal-400 to-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg">
      缩放显现
    </motion.div>
  );
}

function PreviewVisualParticleBurst() {
  const particles = Array.from({ length: 12 });
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg relative overflow-hidden">
      {particles.map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const distance = 50;
        return (
          <motion.div key={i} className="w-2 h-2 rounded-full absolute"
            style={{ backgroundColor: ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#22c55e", "#06b6d4"][i % 6] }}
            animate={{ x: [0, Math.cos(angle) * distance, 0], y: [0, Math.sin(angle) * distance, 0], opacity: [1, 0, 0], scale: [1, 0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: i * 0.02 }} />
        );
      })}
    </div>
  );
}

function PreviewVisualBlurFocus() {
  const [blur, setBlur] = React.useState(true);
  React.useEffect(() => { const t = setInterval(() => setBlur(b => !b), 2500); return () => clearInterval(t); }, []);
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.h2 className="text-xl font-bold text-gray-800"
        animate={{ opacity: blur ? 0 : 1, filter: blur ? "blur(8px)" : "blur(0px)" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}>
        聚焦效果
      </motion.h2>
    </div>
  );
}

function PreviewVisualGlowBorder() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg p-3">
      <motion.div className="w-full h-full rounded-xl p-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundSize: "200% 100%" }}>
        <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center text-sm font-bold text-gray-700">
          流光边框
        </div>
      </motion.div>
    </div>
  );
}

function PreviewTransitionFlipX() {
  return (
    <motion.div initial={{ rotateX: 90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }} style={{ perspective: 1000 }}
      className="w-full h-full bg-gradient-to-br from-fuchsia-500 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      X轴翻转
    </motion.div>
  );
}

function PreviewTransitionSlideBlur() {
  return (
    <motion.div initial={{ x: "-100%", opacity: 0, filter: "blur(10px)" }}
      animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full h-full bg-gradient-to-br from-sky-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
      模糊滑入
    </motion.div>
  );
}

function PreviewFeedbackRipple() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <div className="relative">
        <motion.button className="px-6 py-3 bg-blue-500 text-white rounded-lg font-bold text-sm relative overflow-hidden">
          点击波纹
        </motion.button>
        {[0, 1, 2].map((i) => (
          <motion.div key={i} className="absolute rounded-full border-2 border-blue-400"
            initial={{ width: 0, height: 0, opacity: 0.6 }}
            animate={{ width: 100, height: 100, opacity: 0 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut", delay: i * 0.3 }}
            style={{ top: "50%", left: "50%", x: "-50%", y: "-50%" }} />
        ))}
      </div>
    </div>
  );
}

function PreviewFeedbackConfetti() {
  const colors = ["#f43f5e", "#3b82f6", "#22c55e", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4"];
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg relative overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const dist = 40 + (i % 5) * 10;
        return (
          <motion.div key={i} className="absolute w-2 h-1.5 rounded-sm"
            style={{ backgroundColor: colors[i % 7] }}
            animate={{ x: [0, Math.cos(angle) * dist, Math.cos(angle) * dist * 1.5], y: [0, Math.sin(angle) * dist - 20, Math.sin(angle) * dist * 1.5 + 40], opacity: [1, 1, 0], rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.03 }} />
        );
      })}
      <div className="absolute text-lg font-bold text-gray-700 z-10">🎉</div>
    </div>
  );
}

function PreviewFeedbackTypewriter() {
  const text = "Hello World";
  const [key, setKey] = React.useState(0);
  React.useEffect(() => { const t = setInterval(() => setKey(k => k + 1), 3000); return () => clearInterval(t); }, []);
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900 rounded-lg">
      <div key={key} className="flex items-center">
        {text.split("").map((char, i) => (
          <motion.span key={`${key}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 0.08, delay: i * 0.12 }}
            className="text-green-400 font-mono text-lg font-bold">{char}</motion.span>
        ))}
        <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.3 }}
          className="border-r-2 border-green-400 ml-0.5 h-5" />
      </div>
    </div>
  );
}

function PreviewLoadingWaveBars() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <div className="flex items-end gap-1.5 h-10">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div key={i} className="w-2 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full"
            animate={{ height: [8, 28, 8] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.12 }} />
        ))}
      </div>
    </div>
  );
}

function PreviewLoadingOrbitDots() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <div className="relative w-14 h-14">
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const r = 20;
          return (
            <motion.div key={i} className="absolute w-2.5 h-2.5 rounded-full bg-blue-500"
              animate={{ x: [0, Math.cos(angle) * r], y: [0, Math.sin(angle) * r], opacity: [0.2, 1, 0.2], scale: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.15 }} />
          );
        })}
      </div>
    </div>
  );
}

function PreviewLoadingFlipCard() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg"
        animate={{ rotateY: [0, 180, 360] }} transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        style={{ perspective: 200 }} />
    </div>
  );
}

function PreviewMicroMagneticHover() {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.width / 2, cy = rect.height / 2;
        setOffset({ x: ((e.clientX - rect.left - cx) / cx) * 8, y: ((e.clientY - rect.top - cy) / cy) * 8 });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}>
      <motion.button className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg font-bold text-sm shadow-lg"
        animate={{ x: offset.x, y: offset.y }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
        磁性按钮
      </motion.button>
    </div>
  );
}

function PreviewMicroDragHandle() {
  const [isDragging, setIsDragging] = React.useState(false);
  const [hasSnapped, setHasSnapped] = React.useState(false);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 rounded-lg gap-4">
      {/* 提示文字 */}
      <p className="text-xs text-gray-400">
        {isDragging ? "松手试试！" : hasSnapped ? "已吸附！拖回重试" : "← 拖拽圆形手柄 →"}
      </p>
      {/* 拖拽轨道 */}
      <div className="relative w-56 h-2 bg-gray-200 rounded-full">
        {/* 吸附目标区域 */}
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-10 h-10 -mr-5 rounded-full border-2 border-dashed border-indigo-300 flex items-center justify-center">
          <span className="text-[8px] text-indigo-300">目标</span>
        </div>
        {/* 可拖拽手柄 */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full cursor-grab active:cursor-grabbing shadow-lg flex items-center justify-center z-10"
          drag="x"
          dragConstraints={{ left: 0, right: 180 }}
          dragElastic={0.3}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={(_, info) => {
            setIsDragging(false);
            if (info.offset.x > 120) {
              setHasSnapped(true);
            } else {
              setHasSnapped(false);
            }
          }}
          onDrag={() => setHasSnapped(false)}
          animate={hasSnapped ? { x: 180 } : { x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          whileDrag={{ scale: 1.15, boxShadow: "0 10px 30px rgba(79,70,229,0.4)" }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-4 h-0.5 bg-white/60 rounded-full" />
          <div className="w-0.5 h-4 bg-white/60 rounded-full absolute" />
        </motion.div>
      </div>
      {/* 状态指示 */}
      <div className="flex items-center gap-2">
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{ backgroundColor: isDragging ? "#818cf8" : hasSnapped ? "#22c55e" : "#d1d5db" }}
          transition={{ duration: 0.2 }}
        />
        <span className="text-[10px] text-gray-400">
          {isDragging ? "拖拽中" : hasSnapped ? "已吸附" : "等待拖拽"}
        </span>
      </div>
    </div>
  );
}

function PreviewMicroCountUp() {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v).toLocaleString());
  const [display, setDisplay] = React.useState("0");
  React.useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return unsub;
  }, [rounded]);

  const runCountUp = React.useCallback(() => {
    const controls = animate(count, 9999, {
      duration: 2,
      ease: "easeOut",
    });
    return controls;
  }, [count]);

  React.useEffect(() => {
    const controls = runCountUp();
    const t = setInterval(() => {
      count.set(0);
      runCountUp();
    }, 4000);
    return () => { clearInterval(t); controls.stop(); };
  }, [runCountUp, count]);

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <div className="text-center">
        <motion.span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 tabular-nums">
          {display}
        </motion.span>
        <p className="text-xs text-gray-400 mt-1">数据统计</p>
      </div>
    </div>
  );
}

function PreviewScrollParallax() {
  return (
    <div className="w-full h-full relative overflow-hidden rounded-lg">
      <motion.div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-lg"
        animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute inset-0 bg-gradient-to-br from-purple-300 to-pink-200 rounded-lg opacity-60"
        animate={{ y: [0, -20, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} />
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <span className="text-white font-bold text-sm drop-shadow-lg bg-black/20 px-3 py-1 rounded-lg">视差滚动</span>
      </div>
    </div>
  );
}

function PreviewScrollRevealMask() {
  const [key, setKey] = React.useState(0);
  React.useEffect(() => { const t = setInterval(() => setKey(k => k + 1), 3000); return () => clearInterval(t); }, []);
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900 rounded-lg">
      <div key={key} className="overflow-hidden">
        <motion.p className="text-2xl font-bold text-white whitespace-nowrap"
          initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}>
          遮罩揭示文字效果
        </motion.p>
      </div>
    </div>
  );
}

function PreviewScroll3DRotate() {
  return (
    <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ perspective: 600 }}>
      <motion.div
        animate={{ rotateY: [90, 0, -90, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
        className="w-4/5 h-4/5 bg-gradient-to-br from-rose-400 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-2xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-lg">🃏</span>
          <span>3D 翻转卡片</span>
        </div>
      </motion.div>
    </div>
  );
}

function PreviewVisualRippleWater() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg relative overflow-hidden">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div key={i} className="absolute rounded-full border-2 border-cyan-400"
          initial={{ width: 0, height: 0, opacity: 0.8 }} animate={{ width: 140, height: 140, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: i * 0.4 }}
          style={{ top: "50%", left: "50%", x: "-50%", y: "-50%" }} />
      ))}
      <div className="w-3 h-3 bg-cyan-500 rounded-full z-10" />
    </div>
  );
}

function PreviewVisualNeonFlicker() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900 rounded-lg">
      <motion.span className="text-xl font-bold"
        animate={{ textShadow: ["0 0 7px #fff, 0 0 10px #fff, 0 0 21px #fff, 0 0 42px #bc13fe, 0 0 82px #bc13fe", "0 0 4px #fff", "0 0 7px #fff, 0 0 10px #fff, 0 0 21px #fff, 0 0 42px #bc13fe, 0 0 82px #bc13fe", "none", "0 0 7px #fff, 0 0 10px #fff, 0 0 21px #fff, 0 0 42px #bc13fe, 0 0 82px #bc13fe"] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ color: "#fff" }}>
        NEON
      </motion.span>
    </div>
  );
}

function PreviewVisualMorphShape() {
  const N = 72;
  const cx = 50, cy = 50, R = 40;

  // 将关键顶点等距重采样为 N 个点，保证所有形状路径结构完全一致
  const resample = (verts: [number, number][]): [number, number][] => {
    const dists = [0];
    for (let i = 1; i <= verts.length; i++) {
      const p = verts[i - 1], c = verts[i % verts.length];
      dists.push(dists[i - 1] + Math.hypot(c[0] - p[0], c[1] - p[1]));
    }
    const total = dists[verts.length];
    const result: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      const target = (i / N) * total;
      let seg = 0;
      while (seg < verts.length - 1 && dists[seg + 1] < target) seg++;
      const segLen = dists[seg + 1] - dists[seg];
      const t = segLen > 0 ? (target - dists[seg]) / segLen : 0;
      const a = verts[seg], b = verts[(seg + 1) % verts.length];
      result.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return result;
  };

  const toPath = (pts: [number, number][]) =>
    "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ") + " Z";

  // 各形状的关键顶点
  const circle = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2 - Math.PI / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as [number, number];
  });

  const star: [number, number][] = [];
  for (let j = 0; j < 5; j++) {
    const aO = (j / 5) * Math.PI * 2 - Math.PI / 2;
    const aI = ((j + 0.5) / 5) * Math.PI * 2 - Math.PI / 2;
    star.push([cx + R * Math.cos(aO), cy + R * Math.sin(aO)]);
    star.push([cx + R * 0.38 * Math.cos(aI), cy + R * 0.38 * Math.sin(aI)]);
  }

  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as [number, number];
  });

  const heart = Array.from({ length: 72 }, (_, i) => {
    const t = (i / 72) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return [cx + x * 2.3, cy + y * 2.3 - 3] as [number, number];
  });

  const diamond: [number, number][] = [
    [cx, cy - R], [cx + R * 0.65, cy], [cx, cy + R], [cx - R * 0.65, cy],
  ];

  const blob = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = R * (0.75 + 0.25 * Math.sin(i * 3.1 + 1));
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number];
  });

  const paths = [circle, star, hex, heart, diamond, blob].map(resample).map(toPath);

  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % paths.length), 1200);
    return () => clearInterval(t);
  }, [paths.length]);

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
      <motion.svg viewBox="0 0 100 100" className="w-28 h-28 drop-shadow-lg">
        <motion.path
          d={paths[idx]}
          fill="url(#morphGrad)"
          animate={{ d: paths[idx], rotate: [0, 0] }}
          transition={{ duration: 0.8, ease: [0.45, 0, 0.15, 1] }}
        />
        <defs>
          <linearGradient id="morphGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}

function PreviewVisualDigitalRain() {
  const chars = Array.from({ length: 15 }, (_, i) => String.fromCharCode(0x30A0 + ((i * 7 + 3) % 96)));
  return (
    <div className="w-full h-full relative overflow-hidden bg-black rounded-lg">
      {chars.map((char, i) => (
        <motion.div key={i} className="absolute text-green-400 font-mono text-xs"
          style={{ left: `${(i / 15) * 100}%` }}
          animate={{ y: ["-20px", "200px"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2 + (i % 3), repeat: Infinity, ease: "linear", delay: i * 0.25 }}>
          {char}
        </motion.div>
      ))}
    </div>
  );
}

// ===== Transition (8) =====

function PreviewTransitionBlindsVertical() {
  const [revealed, setRevealed] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setRevealed(r => !r), 3000);
    return () => clearInterval(t);
  }, []);
  const strips = 8;
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-900 to-indigo-900 rounded-lg">
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm z-0">百叶窗翻转</div>
      {Array.from({ length: strips }).map((_, i) => (
        <motion.div key={i} className="absolute w-full bg-gradient-to-r from-cyan-500 to-blue-600 z-10"
          style={{ top: `${(i / strips) * 100}%`, height: `${100 / strips}%` }}
          animate={{ rotateX: revealed ? 90 : 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.08 }}
        />
      ))}
    </div>
  );
}

function PreviewTransitionDissolve() {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setVisible(v => !v), 3000);
    return () => clearInterval(t);
  }, []);
  const blocks = Array.from({ length: 64 }, (_, i) => ({
    id: i, col: i % 8, row: Math.floor(i / 8), delay: Math.random() * 0.8,
  }));
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-900 to-purple-900 rounded-lg">
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm z-0">交叉溶解</div>
      {blocks.map(b => (
        <motion.div key={b.id}
          className="absolute bg-gradient-to-br from-violet-500 to-fuchsia-600"
          style={{ left: `${(b.col / 8) * 100}%`, top: `${(b.row / 8) * 100}%`, width: "12.5%", height: "12.5%" }}
          animate={{ opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut", delay: b.delay }}
        />
      ))}
    </div>
  );
}

function PreviewTransitionZoomBlur() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-900 rounded-lg">
      <motion.div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm"
        animate={{ scale: phase === 0 ? [0.3, 1] : [1, 0.3], filter: phase === 0 ? ["blur(10px)", "blur(0px)"] : ["blur(0px)", "blur(10px)"] }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">缩放模糊</div>
      </motion.div>
    </div>
  );
}

function PreviewTransitionSlideStack() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  const colors = ["from-rose-500 to-pink-600", "from-orange-500 to-amber-600", "from-emerald-500 to-teal-600"];
  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-900 rounded-lg">
      {colors.map((c, i) => (
        <motion.div key={i}
          className={`absolute inset-0 bg-gradient-to-br ${c} flex items-center justify-center text-white font-bold text-sm`}
          style={{ zIndex: colors.length - i }}
          animate={{ x: phase === 0 ? `${-100 + i * 15}%` : "0%", opacity: phase === 0 ? 0.6 + i * 0.15 : 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.12 }}
        >
          {i === 2 ? "堆叠滑入" : ""}
        </motion.div>
      ))}
    </div>
  );
}

function PreviewTransitionWipeDown() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-900 to-indigo-900 rounded-lg">
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">垂直擦除</div>
      <motion.div className="absolute left-0 right-0 top-0 bg-gradient-to-b from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm"
        animate={{ height: phase === 0 ? ["0%", "100%"] : ["100%", "0%"] }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </div>
  );
}

function PreviewTransitionDoorOpen() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setOpen(o => !o), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-900 to-gray-800 rounded-lg">
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm z-0">开门转场</div>
      <motion.div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-amber-600 to-yellow-500 z-10"
        style={{ transformOrigin: "left center" }}
        animate={{ rotateY: open ? -90 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-600 to-yellow-500 z-10"
        style={{ transformOrigin: "right center" }}
        animate={{ rotateY: open ? 90 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}

function PreviewTransitionCircularReveal() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  const size = 300;
  return (
    <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-slate-900 to-violet-900 rounded-lg">
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm z-0">圆形揭示</div>
      <motion.div className="absolute bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm"
        style={{ width: size * 2, height: size * 2, top: "50%", left: "50%", borderRadius: "50%" }}
        animate={{ x: "-50%", y: "-50%", scale: phase === 0 ? [0, 1] : [1, 0] }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        圆形揭示
      </motion.div>
    </div>
  );
}

function PreviewTransitionGlitch() {
  const [glitch, setGlitch] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => { setGlitch(true); setTimeout(() => setGlitch(false), 300); }, 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full relative overflow-hidden bg-black rounded-lg">
      <motion.div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm z-10"
        animate={glitch ? { x: [0, -3, 3, -2, 2, 0], opacity: [1, 0.8, 1, 0.7, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        GLITCH
      </motion.div>
      {glitch && (
        <>
          <motion.div className="absolute inset-0 bg-red-500 mix-blend-screen z-20"
            animate={{ x: [0, 5, -5, 0], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 0.2 }} />
          <motion.div className="absolute inset-0 bg-cyan-500 mix-blend-screen z-20"
            animate={{ x: [0, -5, 5, 0], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 0.2 }} />
        </>
      )}
      <motion.div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0"
        animate={{ opacity: glitch ? [1, 0.5, 1] : 1 }} transition={{ duration: 0.15 }} />
    </div>
  );
}

// ===== Feedback (8) =====

function PreviewFeedbackHeartbeat() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-rose-900 to-red-950 rounded-lg flex items-center justify-center">
      <motion.div className="text-4xl"
        animate={{ scale: [1, 1.3, 1, 1.2, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        ❤️
      </motion.div>
    </div>
  );
}

function PreviewFeedbackJelly() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-violet-900 to-purple-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-20 h-20 bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/40"
        animate={{ scale: [1, 1.15, 0.9, 1.05, 0.95, 1], borderRadius: ["16px", "24px", "12px", "20px", "16px"] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
      >
        Jelly
      </motion.div>
    </div>
  );
}

function PreviewFeedbackSlideCheck() {
  const [checked, setChecked] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setChecked(c => !c), 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-emerald-900 to-teal-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-16 h-16 rounded-full border-2 border-emerald-400 flex items-center justify-center"
        animate={{ backgroundColor: checked ? "rgba(52,211,153,0.2)" : "rgba(52,211,153,0)" }}
      >
        <motion.svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
          <motion.path d="M5 13l4 4L19 7"
            initial={{ pathLength: 0 }} animate={{ pathLength: checked ? 1 : 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}

function PreviewFeedbackExpand() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-sky-900 to-blue-950 rounded-lg flex items-center justify-center">
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="absolute w-16 h-16 rounded-full border-2 border-sky-400"
          animate={{ scale: [0.5, 2.5], opacity: [0.8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: i * 0.5 }}
        />
      ))}
      <div className="w-10 h-10 rounded-full bg-sky-400 z-10" />
    </div>
  );
}

function PreviewFeedbackTilt3D() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-gray-800 rounded-lg flex items-center justify-center" style={{ perspective: 600 }}>
      <motion.div className="w-28 h-28 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-lg shadow-orange-500/30 flex items-center justify-center text-white font-bold"
        animate={{ rotateX: [0, 15, -15, 0], rotateY: [0, -15, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        3D Tilt
      </motion.div>
    </div>
  );
}

function PreviewFeedbackFlash() {
  const [flashed, setFlashed] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => { setFlashed(true); setTimeout(() => setFlashed(false), 400); }, 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-gray-800 rounded-lg flex items-center justify-center">
      <motion.div className="px-6 py-3 rounded-lg font-bold text-sm relative overflow-hidden"
        animate={{ backgroundColor: flashed ? ["#fbbf24", "#22c55e", "#22c55e"] : "#fbbf24", color: flashed ? "#fff" : "#000" }}
        transition={{ duration: 0.4 }}
      >
        Confirm
        {flashed && (
          <motion.div className="absolute inset-0 bg-white"
            initial={{ opacity: 0.8 }} animate={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
    </div>
  );
}

function PreviewFeedbackSwing() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-violet-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xl shadow-lg"
        style={{ transformOrigin: "top center" }}
        animate={{ rotate: [0, 25, -25, 15, -15, 8, -8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.5 }}
      >
        🔔
      </motion.div>
    </div>
  );
}

function PreviewFeedbackColorShift() {
  const colors = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899"];
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % colors.length), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-gray-800 rounded-lg flex items-center justify-center">
      <motion.button className="px-6 py-3 rounded-lg font-bold text-sm text-white shadow-lg"
        animate={{ backgroundColor: colors[idx], boxShadow: `0 0 20px ${colors[idx]}66` }}
        transition={{ duration: 0.5 }}
      >
        Color Shift
      </motion.button>
    </div>
  );
}

// ===== Loading (8) =====

function PreviewLoadingDnaHelix() {
  const totalDots = 16;
  const [offset, setOffset] = React.useState(0);

  React.useEffect(() => {
    const t = setInterval(() => setOffset(o => o + 0.04), 25);
    return () => clearInterval(t);
  }, []);

  // 生成所有点，包含纵向滚动偏移
  const points = Array.from({ length: totalDots }, (_, i) => {
    const rawY = ((i / totalDots) * 120 + offset * 15) % 120 - 10;
    const phase = i * (Math.PI * 2 / 8) + offset * 3; // offset 同时驱动螺旋旋转
    const x1 = Math.sin(phase) * 30;
    const x2 = Math.sin(phase + Math.PI) * 30;
    const depth1 = Math.cos(phase);
    const depth2 = Math.cos(phase + Math.PI);
    return { y: rawY, x1, x2, depth1, depth2 };
  });

  // 按深度排序实现正确遮挡
  const renderItems: { type: 'dot1' | 'dot2' | 'line'; y: number; x1: number; x2: number; depth: number; depth1: number; depth2: number; i: number }[] = [];
  points.forEach((p, i) => {
    renderItems.push({ type: 'dot1', y: p.y, x1: p.x1, x2: p.x2, depth: p.depth1, depth1: p.depth1, depth2: p.depth2, i });
    renderItems.push({ type: 'dot2', y: p.y, x1: p.x1, x2: p.x2, depth: p.depth2, depth1: p.depth1, depth2: p.depth2, i });
  });
  renderItems.sort((a, b) => a.depth - b.depth);

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-cyan-950 rounded-lg flex items-center justify-center overflow-hidden">
      <div className="relative w-24 h-full">
        {renderItems.map((item, idx) => {
          if (item.y < -5 || item.y > 105) return null;
          const isCyan = item.type === 'dot1';
          const depth = item.depth; // -1 to 1
          const normalizedDepth = (depth + 1) / 2; // 0 to 1
          const size = 5 + normalizedDepth * 5;
          const opacity = 0.3 + normalizedDepth * 0.7;
          const glow = normalizedDepth * 10;
          const color = isCyan
            ? `rgba(34,211,238,${opacity})`
            : `rgba(244,114,182,${opacity})`;
          const shadow = isCyan
            ? `0 0 ${glow}px rgba(34,211,238,${normalizedDepth * 0.6})`
            : `0 0 ${glow}px rgba(244,114,182,${normalizedDepth * 0.6})`;

          return (
            <div
              key={`${item.type}-${item.i}`}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                left: `calc(50% + ${isCyan ? item.x1 : item.x2}px - ${size / 2}px)`,
                top: `${item.y}%`,
                backgroundColor: color,
                boxShadow: shadow,
                zIndex: Math.round(normalizedDepth * 20),
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function PreviewLoadingRadarSweep() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-green-950 rounded-lg flex items-center justify-center">
      <div className="relative w-32 h-32">
        {[0.4, 0.7, 1].map((s, i) => (
          <motion.div key={i} className="absolute inset-0 rounded-full border border-green-500/30"
            style={{ margin: `${(1 - s) * 50}%` }}
          />
        ))}
        <motion.div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500/40 to-transparent"
          style={{ transformOrigin: "center center" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div className="absolute w-2 h-2 rounded-full bg-green-400 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </div>
    </div>
  );
}

function PreviewLoadingCubeRotate() {
  const faces = [
    { transform: "translateZ(30px)", bg: "from-blue-500 to-cyan-500" },
    { transform: "rotateY(90deg) translateZ(30px)", bg: "from-cyan-500 to-teal-500" },
    { transform: "rotateY(180deg) translateZ(30px)", bg: "from-teal-500 to-emerald-500" },
    { transform: "rotateY(-90deg) translateZ(30px)", bg: "from-emerald-500 to-green-500" },
  ];
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-blue-950 rounded-lg flex items-center justify-center" style={{ perspective: 400 }}>
      <motion.div className="relative w-16 h-16" style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: [0, 360], rotateX: [0, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {faces.map((f, i) => (
          <div key={i} className={`absolute inset-0 bg-gradient-to-br ${f.bg} rounded-lg flex items-center justify-center text-white text-xs font-bold`}
            style={{ transform: f.transform, backfaceVisibility: "hidden" }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function PreviewLoadingRingPulse() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-violet-950 rounded-lg flex items-center justify-center">
      {[0, 1, 2, 3].map(i => (
        <motion.div key={i} className="absolute w-16 h-16 rounded-full border-2 border-violet-400"
          animate={{ scale: [0.5, 2], opacity: [0.8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: i * 0.4 }}
        />
      ))}
      <div className="w-4 h-4 rounded-full bg-violet-400 z-10" />
    </div>
  );
}

function PreviewLoadingGridShuffle() {
  const size = 4;
  const total = size * size;
  const gap = 8;
  const dotSize = 24;
  const [order, setOrder] = React.useState<number[]>(() =>
    Array.from({ length: total }, (_, i) => i)
  );

  React.useEffect(() => {
    const t = setInterval(() => {
      setOrder(prev => {
        const next = [...prev];
        const a = Math.floor(Math.random() * total);
        let b = Math.floor(Math.random() * total);
        while (b === a) b = Math.floor(Math.random() * total);
        [next[a], next[b]] = [next[b], next[a]];
        return next;
      });
    }, 800);
    return () => clearInterval(t);
  }, [total]);

  const getPos = (index: number) => {
    const col = index % size;
    const row = Math.floor(index / size);
    return { x: col * (dotSize + gap), y: row * (dotSize + gap) };
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-amber-950 rounded-lg flex items-center justify-center">
      <div className="relative" style={{ width: size * (dotSize + gap) - gap, height: size * (dotSize + gap) - gap }}>
        {order.map((origIndex, slotIndex) => {
          const target = getPos(slotIndex);
          const hue = (origIndex / total) * 40 + 20;
          return (
            <motion.div
              key={origIndex}
              className="absolute rounded-md"
              style={{ width: dotSize, height: dotSize, background: `linear-gradient(135deg, hsl(${hue},90%,60%), hsl(${hue + 20},80%,45%))` }}
              animate={{ x: target.x, y: target.y }}
              transition={{ duration: 0.6, ease: [0.45, 0, 0.15, 1] }}
            />
          );
        })}
      </div>
    </div>
  );
}

function PreviewLoadingAtomOrbit() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-blue-950 rounded-lg flex items-center justify-center">
      <div className="relative w-28 h-28">
        <div className="absolute w-4 h-4 rounded-full bg-blue-400 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-lg shadow-blue-400/60" />
        {[0, 60, 120].map((angle, i) => (
          <motion.div key={i} className="absolute inset-0"
            animate={{ rotate: [angle, angle + 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <motion.div className="absolute w-3 h-3 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/60"
              style={{ top: 0, left: "50%", marginLeft: -6 }}
              animate={{ scale: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PreviewLoadingLiquidFill() {
  const [level, setLevel] = React.useState(0);
  React.useEffect(() => {
    let l = 0;
    const dir = { val: 1 };
    const t = setInterval(() => {
      l += dir.val * 2;
      if (l >= 100) { l = 100; dir.val = -1; }
      if (l <= 0) { l = 0; dir.val = 1; }
      setLevel(l);
    }, 50);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-cyan-950 rounded-lg flex items-center justify-center">
      <div className="relative w-16 h-28 border-2 border-cyan-400/50 rounded-b-lg overflow-hidden">
        <motion.div className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-500 to-blue-400"
          animate={{ height: `${level}%` }}
          transition={{ duration: 0.05 }}
        />
        <motion.div className="absolute bottom-0 w-full"
          style={{ height: `${level}%` }}
          animate={{ y: [0, -3, 0, 3, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 20" className="w-full" preserveAspectRatio="none">
            <path d="M0 10 Q25 0 50 10 Q75 20 100 10 V20 H0 Z" fill="rgba(34,211,238,0.3)" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

function PreviewLoadingMorphingDot() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-pink-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 shadow-lg shadow-pink-500/40"
        animate={{
          borderRadius: ["50%", "30% 70% 70% 30% / 30% 30% 70% 70%", "50%", "70% 30% 30% 70% / 70% 70% 30% 30%", "50%"],
          rotate: [0, 90, 180, 270, 360],
          scale: [1, 1.2, 1, 1.2, 1],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

// ===== Micro Interaction (9) =====

function PreviewMicroCursorTrail() {
  const dots = 6;
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-indigo-950 rounded-lg flex items-center justify-center overflow-hidden">
      {Array.from({ length: dots }).map((_, i) => (
        <motion.div key={i} className="absolute w-3 h-3 rounded-full bg-indigo-400"
          animate={{
            x: [0, 40, 80, 40, 0, -40, -80, -40, 0],
            y: [0, -30, 0, 30, 0, -30, 0, 30, 0],
            scale: [1 - i * 0.12],
            opacity: [1 - i * 0.15],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
        />
      ))}
    </div>
  );
}

function PreviewMicroStaggerReveal() {
  const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];
  const [key, setKey] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setKey(k => k + 1), 3500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-emerald-950 rounded-lg flex flex-col items-center justify-center gap-2 px-4">
      {items.map((item, i) => (
        <motion.div key={`${key}-${i}`}
          className="w-full px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.12 }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
}

function PreviewMicroNumberFlip() {
  const [num, setNum] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setNum(n => (n + 1) % 10), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-amber-950 rounded-lg flex items-center justify-center">
      <div className="relative w-16 h-20 overflow-hidden">
        <motion.div key={num} className="absolute inset-0 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center text-white text-3xl font-bold shadow-lg"
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {num}
        </motion.div>
      </div>
    </div>
  );
}

function PreviewMicroTooltipPop() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setShow(s => !s), 2000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-gray-800 rounded-lg flex flex-col items-center justify-center">
      <div className="relative">
        <div className="px-4 py-2 bg-gray-700 rounded-lg text-gray-300 text-xs">Hover me</div>
        <AnimatePresence>
          {show && (
            <motion.div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-gray-800 border border-gray-600 rounded text-gray-200 text-xs whitespace-nowrap"
              initial={{ opacity: 0, y: 5, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              Tooltip text
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PreviewMicroProgressRing() {
  const [progress, setProgress] = React.useState(0);
  const radius = 30;
  const circumference = 2 * Math.PI * radius;

  const runCycle = React.useCallback(() => {
    setProgress(0);
    const controls = animate(0, 75, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => setProgress(Math.round(v)),
    });
    return controls;
  }, []);

  React.useEffect(() => {
    const controls = runCycle();
    const t = setInterval(() => {
      controls.stop();
      runCycle();
    }, 3000);
    return () => { clearInterval(t); controls.stop(); };
  }, [runCycle]);

  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-violet-950 rounded-lg flex items-center justify-center relative">
      <svg width="80" height="80" className="-rotate-90">
        <circle cx="40" cy="40" r={radius} stroke="rgba(139,92,246,0.2)" strokeWidth="6" fill="none" />
        <circle cx="40" cy="40" r={radius} stroke="url(#ringGrad)" strokeWidth="6" fill="none"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-violet-300 text-sm font-bold tabular-nums">{progress}%</div>
    </div>
  );
}

function PreviewMicroTextHighlight() {
  const [highlighted, setHighlighted] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setHighlighted(h => !h), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-yellow-950 rounded-lg flex items-center justify-center">
      <div className="relative px-4 py-2">
        <span className="text-yellow-200 font-bold text-sm relative z-10">Highlight Text</span>
        <motion.div className="absolute bottom-0 left-0 h-full bg-yellow-400/30 rounded"
          animate={{ width: highlighted ? "100%" : "0%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

function PreviewMicroAvatarStack() {
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setExpanded(e => !e), 2500);
    return () => clearInterval(t);
  }, []);
  const colors = ["bg-rose-500", "bg-amber-500", "bg-emerald-500", "bg-blue-500"];
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-gray-800 rounded-lg flex items-center justify-center">
      <div className="flex items-center">
        {colors.map((c, i) => (
          <motion.div key={i} className={`w-10 h-10 rounded-full ${c} border-2 border-slate-900 flex items-center justify-center text-white text-xs font-bold`}
            animate={{ x: expanded ? i * 16 : 0, marginLeft: expanded ? 0 : i === 0 ? 0 : -12 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.05 }}
          >
            {String.fromCharCode(65 + i)}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PreviewMicroTagPop() {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const t = setInterval(() => setVisible(v => !v), 3000);
    return () => clearInterval(t);
  }, []);
  const tags = ["React", "Motion", "Animate", "UI"];
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-teal-950 rounded-lg flex flex-wrap items-center justify-center gap-2 px-4">
      {tags.map((tag, i) => (
        <motion.div key={tag}
          className="px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-medium"
          animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.5, y: 10 }}
          transition={{ duration: 0.3, ease: "easeOut", delay: i * 0.1 }}
        >
          {tag}
        </motion.div>
      ))}
    </div>
  );
}

function PreviewMicroSliderGlow() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-cyan-950 rounded-lg flex items-center justify-center">
      <div className="relative w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
        <motion.div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-cyan-400 shadow-lg"
          animate={{ left: ["0%", "90%", "0%"], boxShadow: ["0 0 10px #22d3ee", "0 0 25px #22d3ee", "0 0 10px #22d3ee"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full"
          animate={{ width: ["0%", "90%", "0%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

// ===== Scroll (8) =====

function PreviewScrollClipReveal() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-rose-950 rounded-lg flex items-end justify-center overflow-hidden pb-8">
      <motion.div className="text-rose-300 font-bold text-lg"
        animate={{ y: phase === 0 ? [60, 0] : [0, 60], opacity: phase === 0 ? [0, 1] : [1, 0] }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        Clip Reveal
      </motion.div>
    </div>
  );
}

function PreviewScrollZoomRotate() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-emerald-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-emerald-500/30"
        animate={{
          scale: phase === 0 ? [0.3, 1] : [1, 0.3],
          rotate: phase === 0 ? [-15, 0] : [0, -15],
          opacity: phase === 0 ? [0, 1] : [1, 0],
        }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        Zoom Rotate
      </motion.div>
    </div>
  );
}

function PreviewScrollSlideBlur() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  const items = ["Alpha", "Beta", "Gamma"];
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-blue-950 rounded-lg flex flex-col items-center justify-center gap-3">
      {items.map((item, i) => (
        <motion.div key={item}
          className="w-3/4 px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-medium"
          animate={{
            x: phase === 0 ? [40, 0] : [0, 40],
            opacity: phase === 0 ? [0, 1] : [1, 0],
            filter: phase === 0 ? ["blur(4px)", "blur(0px)"] : ["blur(0px)", "blur(4px)"],
          }}
          transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.15 }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
}

function PreviewScrollSplitText() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-violet-950 rounded-lg flex items-center justify-center overflow-hidden">
      <div className="flex gap-1">
        {"SPLIT".split("").map((ch, i) => (
          <motion.span key={i} className="text-violet-300 font-bold text-xl"
            animate={phase === 0
              ? { y: [0, -10, 0], opacity: [0.3, 1, 0.3] }
              : { y: [0, 10, 0], opacity: [0.3, 1, 0.3] }
            }
            transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.1 }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function PreviewScrollPinch() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-amber-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-amber-500/30"
        animate={{ scale: phase === 0 ? [0, 1.1, 1] : [1, 0] }}
        transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
      >
        Pinch
      </motion.div>
    </div>
  );
}

function PreviewScrollGradientMask() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-pink-950 rounded-lg flex items-center justify-center overflow-hidden">
      <motion.div className="text-pink-300 font-bold text-lg"
        animate={{ opacity: phase === 0 ? [0, 1] : [1, 0] }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          background: "linear-gradient(90deg, #f9a8d4, #ec4899, #f9a8d4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Gradient Mask
      </motion.div>
    </div>
  );
}

function PreviewScrollBounce() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-green-950 rounded-lg flex items-center justify-center">
      <motion.div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-green-500/30"
        animate={{
          y: phase === 0 ? [80, -10, 5, -2, 0] : [0, 80],
          opacity: phase === 0 ? [0, 1] : [1, 0],
        }}
        transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
      >
        Bounce
      </motion.div>
    </div>
  );
}

function PreviewScrollRotateX() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-cyan-950 rounded-lg flex items-center justify-center" style={{ perspective: 400 }}>
      <motion.div className="w-28 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-cyan-500/30"
        style={{ backfaceVisibility: "hidden" }}
        animate={{ rotateX: phase === 0 ? [-90, 0] : [0, 90], opacity: phase === 0 ? [0, 1] : [1, 0] }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Flip X
      </motion.div>
    </div>
  );
}

// ===== Visual Effect (9) =====

function PreviewVisualAurora() {
  return (
    <div className="w-full h-full bg-slate-950 rounded-lg overflow-hidden relative">
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="absolute w-full h-1/3 opacity-40"
          style={{ background: `linear-gradient(90deg, transparent, ${["#06b6d4", "#8b5cf6", "#ec4899"][i]}88, transparent)`, top: `${i * 25}%` }}
          animate={{ x: ["-100%", "100%"], y: [0, 10, -10, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
        />
      ))}
    </div>
  );
}

function PreviewVisualFirework() {
  const [particles, setParticles] = React.useState<{ id: number; x: number; y: number; color: string }[]>([]);
  const colors = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899"];
  React.useEffect(() => {
    let id = 0;
    const t = setInterval(() => {
      const newParticles = Array.from({ length: 12 }, () => ({
        id: id++,
        x: (Math.random() - 0.5) * 120,
        y: (Math.random() - 0.5) * 120,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setParticles(prev => [...prev.slice(-24), ...newParticles]);
    }, 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-black rounded-lg flex items-center justify-center overflow-hidden">
      <div className="relative">
        {particles.map(p => (
          <motion.div key={p.id} className="absolute w-2 h-2 rounded-full left-1/2 top-1/2"
            style={{ backgroundColor: p.color }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        ))}
      </div>
    </div>
  );
}

function PreviewVisualMatrixRain() {
  const columns = 12;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";
  return (
    <div className="w-full h-full bg-black rounded-lg overflow-hidden relative">
      {Array.from({ length: columns }).map((_, i) => {
        const str = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join("\n");
        return (
          <motion.div key={i} className="absolute text-green-500 font-mono text-xs leading-4 whitespace-pre"
            style={{ left: `${(i / columns) * 100}%`, opacity: 0.6 + (i % 3) * 0.15 }}
            animate={{ y: ["-100px", "300px"] }}
            transition={{ duration: 3 + (i % 3), repeat: Infinity, ease: "linear", delay: i * 0.3 }}
          >
            {str}
          </motion.div>
        );
      })}
    </div>
  );
}

function PreviewVisualPlasmaBall() {
  return (
    <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
      <div className="relative w-32 h-32">
        <motion.div className="absolute inset-4 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 opacity-80"
          animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 30px #a855f7, 0 0 60px #a855f788", "0 0 50px #a855f7, 0 0 80px #a855f788", "0 0 30px #a855f7, 0 0 60px #a855f788"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 1, 2, 3, 4].map(i => (
          <motion.div key={i} className="absolute w-1 h-8 bg-gradient-to-t from-fuchsia-400 to-transparent rounded-full"
            style={{ left: "50%", top: "50%", transformOrigin: "bottom center" }}
            animate={{ rotate: [i * 72, i * 72 + 30, i * 72], scaleY: [0.5, 1.2, 0.5], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}

function PreviewVisualSpiral() {
  const dots = 20;
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-indigo-950 rounded-lg flex items-center justify-center">
      <div className="relative w-40 h-40">
        {Array.from({ length: dots }).map((_, i) => {
          const angle = (i / dots) * Math.PI * 4;
          const radius = 10 + (i / dots) * 50;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          return (
            <motion.div key={i} className="absolute w-2 h-2 rounded-full bg-indigo-400"
              style={{ left: "50%", top: "50%", marginLeft: -4, marginTop: -4 }}
              animate={{ x: [x, x + 5, x], y: [y, y + 5, y], opacity: [0.3 + (i / dots) * 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.05 }}
            />
          );
        })}
        <motion.div className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: dots }).map((_, i) => {
            const angle = (i / dots) * Math.PI * 4;
            const radius = 10 + (i / dots) * 50;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <motion.div key={`b-${i}`} className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400"
                style={{ left: "50%", top: "50%", marginLeft: -3, marginTop: -3 }}
                animate={{ opacity: [0.2 + (i / dots) * 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
              />
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

function PreviewVisualLightning() {
  const [bolts, setBolts] = React.useState<{ id: number; points: string }[]>([]);
  React.useEffect(() => {
    let id = 0;
    const t = setInterval(() => {
      const points: string[] = [];
      let x = 50;
      let y = 10;
      for (let i = 0; i < 6; i++) {
        points.push(`${x},${y}`);
        x += (Math.random() - 0.5) * 30;
        y += 10 + Math.random() * 8;
      }
      setBolts(prev => [...prev.slice(-3), { id: id++, points: points.join(" ") }]);
    }, 600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-full h-full bg-slate-950 rounded-lg flex items-center justify-center overflow-hidden">
      <svg width="100" height="100" viewBox="0 0 100 100" className="absolute">
        {bolts.map(b => (
          <motion.polyline key={b.id} points={b.points} fill="none" stroke="#fbbf24" strokeWidth="2"
            initial={{ opacity: 1, filter: "brightness(3)" }}
            animate={{ opacity: 0, filter: "brightness(1)" }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </svg>
    </div>
  );
}

function PreviewVisualBubbleRise() {
  const bubbles = React.useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      size: 6 + (i * 7 + 3) % 14,
      x: 8 + (i * 13 + 7) % 84,
      duration: 8 + (i * 3) % 5,
      delay: (i * 0.8) % 7,
      sway: 10 + (i * 5) % 14,
      color: ["bg-cyan-400/70", "bg-blue-400/60", "bg-violet-400/55", "bg-pink-400/60", "bg-emerald-400/55"][i % 5],
    }))
  , []);

  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-900 via-blue-950 to-indigo-950 rounded-lg overflow-hidden relative">
      {bubbles.map(b => (
        <motion.div key={b.id} className={`absolute rounded-full ${b.color}`}
          style={{ width: b.size, height: b.size, left: `${b.x}%`, bottom: 0 }}
          animate={{
            y: [0, -40, -80, -120, -160, -200, -240, -280, -320],
            x: [0, b.sway, -b.sway * 0.7, b.sway * 0.9, -b.sway * 0.5, b.sway * 0.6, -b.sway * 0.4, b.sway * 0.3, 0],
            opacity: [0, 0.7, 0.7, 0.65, 0.6, 0.55, 0.45, 0.3, 0],
            scale: [0.3, 0.9, 1, 1.05, 1, 0.95, 0.9, 0.8, 0.5],
          }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            ease: "linear",
            delay: b.delay,
          }}
        />
      ))}
    </div>
  );
}

function PreviewVisualGradientWave() {
  return (
    <div className="w-full h-full bg-slate-950 rounded-lg overflow-hidden relative">
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="absolute w-[200%] h-1/3 -left-1/2"
          style={{
            background: `linear-gradient(90deg, transparent, ${["#06b6d4", "#8b5cf6", "#ec4899"][i]}44, transparent)`,
            bottom: `${i * 25}%`,
            borderRadius: "50%",
          }}
          animate={{ x: ["-25%", "0%", "-25%"], y: [0, -5, 0] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function PreviewVisualPixelDissolve() {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % 2), 3000);
    return () => clearInterval(t);
  }, []);
  const gridSize = 8;
  const blocks = Array.from({ length: gridSize * gridSize }, (_, i) => ({
    id: i,
    col: i % gridSize,
    row: Math.floor(i / gridSize),
    delay: Math.random() * 0.6,
    dx: (Math.random() - 0.5) * 100,
    dy: (Math.random() - 0.5) * 100,
    rot: (Math.random() - 0.5) * 180,
  }));
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 to-fuchsia-950 rounded-lg flex items-center justify-center">
      <div className="relative w-28 h-28">
        {blocks.map(b => (
          <motion.div key={b.id}
            className="absolute bg-gradient-to-br from-fuchsia-500 to-pink-600"
            style={{ left: `${(b.col / gridSize) * 100}%`, top: `${(b.row / gridSize) * 100}%`, width: `${100 / gridSize}%`, height: `${100 / gridSize}%` }}
            animate={phase === 0
              ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }
              : { opacity: 0, x: b.dx, y: b.dy, rotate: b.rot, scale: 0 }
            }
            transition={{ duration: 0.8, ease: "easeOut", delay: b.delay }}
          />
        ))}
      </div>
    </div>
  );
}

const previewMap: Record<string, React.FC> = {
  transition_fade_in_ease_out_page: PreviewTransitionFadeIn,
  transition_fade_out_ease_in_page: PreviewTransitionFadeOut,
  transition_slide_left_ease_out_page: PreviewTransitionSlideLeft,
  transition_slide_right_ease_out_page: PreviewTransitionSlideRight,
  transition_slide_up_ease_out_page: PreviewTransitionSlideUp,
  transition_scale_center_spring_card: PreviewTransitionScaleSpring,
  transition_rotate_y_ease_out_card: PreviewTransitionRotateY,
  feedback_scale_center_spring_button: PreviewFeedbackScaleButton,
  feedback_shake_center_linear_button: PreviewFeedbackShake,
  feedback_glow_center_ease_in_out_button: PreviewFeedbackGlow,
  feedback_bounce_center_bounce_icon: PreviewFeedbackBounce,
  feedback_fade_scale_center_ease_out_text: PreviewFeedbackFadeScaleText,
  loading_rotate_center_linear_spinner: PreviewLoadingSpinner,
  loading_pulse_center_ease_in_out_dots: PreviewLoadingDots,
  loading_skeleton_shimmer_left_right_text: PreviewLoadingSkeleton,
  loading_progress_left_ease_out_bar: PreviewLoadingProgress,
  micro_hover_scale_ease_out_button: PreviewMicroHoverScale,
  micro_morph_circle_check_icon: PreviewMicroMorph,
  micro_slide_right_ease_out_toggle: PreviewMicroToggle,
  micro_draw_center_ease_in_out_path: PreviewMicroDrawPath,
  scroll_fade_up_ease_out_text: PreviewScrollFadeUp,
  scroll_stagger_left_ease_out_list: PreviewScrollStaggerList,
  scroll_scale_center_ease_out_card: PreviewScrollScaleCard,
  visual_particle_center_ease_out_burst: PreviewVisualParticleBurst,
  visual_blur_center_ease_in_out_text: PreviewVisualBlurFocus,
  visual_glow_border_ease_in_out_card: PreviewVisualGlowBorder,
  transition_flip_x_ease_out_card: PreviewTransitionFlipX,
  transition_slide_blur_left_ease_out_page: PreviewTransitionSlideBlur,
  feedback_ripple_center_ease_out_button: PreviewFeedbackRipple,
  feedback_confetti_center_ease_out_button: PreviewFeedbackConfetti,
  feedback_typewriter_center_linear_text: PreviewFeedbackTypewriter,
  loading_wave_center_ease_in_out_bars: PreviewLoadingWaveBars,
  loading_orbit_center_linear_dots: PreviewLoadingOrbitDots,
  loading_flip_center_ease_in_out_card: PreviewLoadingFlipCard,
  micro_magnetic_hover_center_spring_button: PreviewMicroMagneticHover,
  micro_drag_spring_button: PreviewMicroDragHandle,
  micro_count_up_center_ease_out_text: PreviewMicroCountUp,
  scroll_parallax_center_linear_image: PreviewScrollParallax,
  scroll_reveal_mask_left_ease_out_text: PreviewScrollRevealMask,
  scroll_3d_rotate_y_ease_out_card: PreviewScroll3DRotate,
  visual_ripple_water_center_ease_out_burst: PreviewVisualRippleWater,
  visual_neon_flicker_center_ease_in_out_text: PreviewVisualNeonFlicker,
  visual_morph_shape_center_ease_in_out_shape: PreviewVisualMorphShape,
  visual_rain_center_linear_particles: PreviewVisualDigitalRain,
  transition_blinds_vertical_center_ease_out_page: PreviewTransitionBlindsVertical,
  transition_dissolve_center_ease_in_out_page: PreviewTransitionDissolve,
  transition_zoom_blur_center_ease_out_page: PreviewTransitionZoomBlur,
  transition_slide_stack_left_ease_out_page: PreviewTransitionSlideStack,
  transition_wipe_down_ease_in_out_page: PreviewTransitionWipeDown,
  transition_door_open_center_ease_out_page: PreviewTransitionDoorOpen,
  transition_circular_reveal_center_ease_out_page: PreviewTransitionCircularReveal,
  transition_glitch_center_linear_page: PreviewTransitionGlitch,
  feedback_heartbeat_center_ease_in_out_icon: PreviewFeedbackHeartbeat,
  feedback_jelly_center_spring_button: PreviewFeedbackJelly,
  feedback_slide_check_center_ease_out_icon: PreviewFeedbackSlideCheck,
  feedback_expand_center_spring_button: PreviewFeedbackExpand,
  feedback_tilt_3d_center_spring_card: PreviewFeedbackTilt3D,
  feedback_flash_center_ease_out_button: PreviewFeedbackFlash,
  feedback_swing_center_ease_in_out_icon: PreviewFeedbackSwing,
  feedback_color_shift_center_ease_in_out_button: PreviewFeedbackColorShift,
  loading_dna_helix_center_linear_dots: PreviewLoadingDnaHelix,
  loading_radar_sweep_center_linear_spinner: PreviewLoadingRadarSweep,
  loading_cube_rotate_center_ease_in_out_3d: PreviewLoadingCubeRotate,
  loading_ring_pulse_center_ease_out_spinner: PreviewLoadingRingPulse,
  loading_grid_shuffle_center_ease_in_out_dots: PreviewLoadingGridShuffle,
  loading_atom_orbit_center_linear_dots: PreviewLoadingAtomOrbit,
  loading_liquid_fill_up_ease_out_bar: PreviewLoadingLiquidFill,
  loading_morphing_dot_center_ease_in_out_shape: PreviewLoadingMorphingDot,
  micro_cursor_trail_center_ease_out_particles: PreviewMicroCursorTrail,
  micro_stagger_reveal_up_ease_out_list: PreviewMicroStaggerReveal,
  micro_number_flip_center_ease_in_out_text: PreviewMicroNumberFlip,
  micro_tooltip_pop_up_ease_out_text: PreviewMicroTooltipPop,
  micro_progress_ring_center_ease_out_shape: PreviewMicroProgressRing,
  micro_text_highlight_center_ease_in_out_text: PreviewMicroTextHighlight,
  micro_avatar_stack_spring_center_avatar: PreviewMicroAvatarStack,
  micro_tag_pop_center_spring_button: PreviewMicroTagPop,
  micro_slider_glow_center_ease_in_out_toggle: PreviewMicroSliderGlow,
  scroll_clip_reveal_up_ease_out_text: PreviewScrollClipReveal,
  scroll_zoom_rotate_center_ease_out_card: PreviewScrollZoomRotate,
  scroll_slide_blur_up_ease_out_list: PreviewScrollSlideBlur,
  scroll_split_left_right_ease_out_text: PreviewScrollSplitText,
  scroll_pinch_center_spring_card: PreviewScrollPinch,
  scroll_gradient_mask_up_ease_out_text: PreviewScrollGradientMask,
  scroll_bounce_up_bounce_card: PreviewScrollBounce,
  scroll_rotate_x_center_ease_out_card: PreviewScrollRotateX,
  visual_aurora_center_ease_in_out_shape: PreviewVisualAurora,
  visual_firework_center_ease_out_particles: PreviewVisualFirework,
  visual_matrix_rain_center_linear_particles: PreviewVisualMatrixRain,
  visual_plasma_ball_center_ease_in_out_shape: PreviewVisualPlasmaBall,
  visual_spiral_center_linear_shape: PreviewVisualSpiral,
  visual_lightning_center_ease_out_shape: PreviewVisualLightning,
  visual_bubble_rise_up_ease_out_particles: PreviewVisualBubbleRise,
  visual_gradient_wave_center_ease_in_out_shape: PreviewVisualGradientWave,
  visual_pixel_dissolve_center_ease_out_shape: PreviewVisualPixelDissolve,
};

function SkeletonShimmer() {
  return (
    <div className="w-full h-full rounded-lg bg-gray-100 p-4 flex flex-col gap-3 overflow-hidden">
      <div className="relative h-4 w-3/4 rounded bg-gray-200 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <div className="relative h-3 w-1/2 rounded bg-gray-200 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.1 }}
        />
      </div>
      <div className="flex-1 relative rounded bg-gray-200 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.2 }}
        />
      </div>
      <div className="flex gap-2">
        <div className="relative h-3 w-1/3 rounded bg-gray-200 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
              backgroundSize: "200% 100%",
            }}
            animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.3 }}
          />
        </div>
        <div className="relative h-3 w-1/4 rounded bg-gray-200 overflow-hidden">
          <motion.div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
              backgroundSize: "200% 100%",
            }}
            animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.4 }}
          />
        </div>
      </div>
    </div>
  );
}

export function AnimationPreview({ animation }: { animation: AnimationEffect }) {
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 600 + Math.random() * 800);
    return () => clearTimeout(timer);
  }, [animation.id]);

  const PreviewComponent = previewMap[animation.id];
  if (!PreviewComponent) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg text-gray-400 text-sm">
        预览暂不可用
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!loaded ? (
        <motion.div
          key="skeleton"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          <SkeletonShimmer />
        </motion.div>
      ) : (
        <motion.div
          key="preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          <PreviewComponent />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
