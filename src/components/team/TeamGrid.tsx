import { AnimatePresence, motion } from "framer-motion";
import type { TeamMember } from "@/data/team";
import { TeamCard } from "./TeamCard";

export function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <motion.div layout className="grid-team">
      <AnimatePresence mode="popLayout">
        {members.map((m, i) => (
          <motion.div key={m.id} exit={{ opacity: 0, scale: 0.96 }}>
            <TeamCard member={m} index={i} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
