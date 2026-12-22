import { useEffect, useRef, useState } from "react";
import { Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";

/** Animated Prize Pool Section with counter from 0 to total prize pool */
export function PrizePoolSection() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Total prize pool for PIONEER 2027
  const totalPrizePool = 205000; // ₹2,05,000

  // Intersection Observer to detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -10% 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  // Optimized counter animation with requestAnimationFrame
  useEffect(() => {
    if (!isVisible) return;

    const duration = 1800; // 1.8 seconds
    const startTime = performance.now();
    let animationFrameId: number;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(totalPrizePool * easeOutExpo));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isVisible, totalPrizePool]);

  return (
    <section
      ref={sectionRef}
      className="section prize-section"
      aria-label="Prize pool"
    >
      {/* Background decorative texture */}
      <div className="bg-texture" aria-hidden="true" />
      
      <div className="container">
        <SectionHeading
          eyebrow="Win Big"
          title="Total Prize Pool"
          description="Compete in PIONEER 2027 and win from a massive prize pool across all events. The bigger the challenge, the bigger the reward!"
        />
        
        <motion.div
          className="prize-hero"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated Trophy Icon */}
          <motion.span
            className="prize-trophy"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Trophy size={54} strokeWidth={1.4} aria-hidden />
          </motion.span>

          {/* Animated Prize Amount */}
          <motion.span
            className="prize-amount h-display"
            aria-label={`Prize Pool: ₹${totalPrizePool.toLocaleString('en-IN')}`}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            ₹{count.toLocaleString('en-IN')}
          </motion.span>

          {/* Animated Progress Bar */}
          <motion.span
            className="prize-progress"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <motion.i
              initial={{ width: '0%' }}
              animate={{ width: isVisible ? '100%' : '0%' }}
              transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.span>

          {/* Supporting Text */}
          <motion.p
            className="prize-note"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Total prize pool across PRAKALP, ABHIVYAKTI, and Battle Blitz
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
