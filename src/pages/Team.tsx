import { Users } from "lucide-react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TeamCard } from "@/components/team/TeamCard";
import { TEAM } from "@/data/team";

export function Team() {
  // Separate team members by category
  const leadership = useMemo(() => TEAM.filter((m) => m.category === "leadership"), []);
  const eventsHead = useMemo(() => TEAM.filter((m) => m.category === "events-head"), []);
  const eventsCoHead = useMemo(() => TEAM.filter((m) => m.category === "events-cohead"), []);

  return (
    <>
      <PageHeader
        icon={Users}
        eyebrow="People"
        title="Our Team"
        description="Meet the passionate individuals behind PIONEER 2027. Our dedicated team of leaders, coordinators, and volunteers work tirelessly to make this event a grand success."
      />

      {/* Team Pioneer Section */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title="Team Pioneer"
            description="The visionary leaders guiding PIONEER 2027 to success."
            align="center"
          />
          <motion.div 
            className="grid-team"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {leadership.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Central Core Committee Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Committee"
            title="Central Core Committee"
            description="The dedicated coordinators managing all aspects of PIONEER 2027."
            align="center"
          />

          {/* Events Head */}
          <div className="team-subsection">
            <h3 className="team-subsection-title">Events Head</h3>
            <motion.div 
              className="grid-team"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {eventsHead.map((member, i) => (
                <TeamCard key={member.id} member={member} index={i} />
              ))}
            </motion.div>
          </div>

          {/* Events Co-Head */}
          <div className="team-subsection">
            <h3 className="team-subsection-title">Events Co-Head</h3>
            <motion.div 
              className="grid-team"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {eventsCoHead.map((member, i) => (
                <TeamCard key={member.id} member={member} index={i} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
