import { MessageCircle, Mail, Phone, MapPin, Instagram, Linkedin, Twitter, BedDouble, Users, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ContactCards } from "@/components/contact/ContactCards";
import { ContactForm } from "@/components/contact/ContactForm";
import { FAQSection } from "@/components/contact/FAQSection";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <>
      <PageHeader
        icon={MessageCircle}
        eyebrow="Get in touch"
        title="Contact"
        description="Have questions? We'd love to hear from you. Reach out to us for any queries about PIONEER 2027."
      />

      {/* Contact Form with General Info Sidebar */}
      <section className="section-tight">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "clamp(32px, 5vw, 64px)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "clamp(32px, 5vw, 64px)", alignItems: "start" }}>
              
              {/* Left Column: General Contact Info + Map */}
              <div style={{ display: "flex", flexDirection: "column", gap: "clamp(24px, 3vw, 32px)" }}>
                
                {/* General Info Card */}
                <div className="card" style={{ padding: "clamp(24px, 4vw, 32px)" }}>
                  <h3 style={{ fontSize: "clamp(20px, 3vw, 24px)", fontWeight: 700, marginBottom: "clamp(20px, 3vw, 24px)" }}>
                    General Info
                  </h3>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "clamp(16px, 2.5vw, 24px)" }}>
                    {/* Email */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                      <div style={{ 
                        width: "40px", 
                        height: "40px", 
                        borderRadius: "50%", 
                        background: "var(--primary-low)", 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        <Mail size={20} style={{ color: "var(--primary)" }} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, marginBottom: "4px" }}>Email</p>
                        <a 
                          href="mailto:contact@example.com" 
                          style={{ color: "var(--muted)", fontSize: "14px", textDecoration: "none" }}
                          className="link-hover"
                        >
                          [Contact Email]
                        </a>
                      </div>
                    </div>

                    {/* Phone */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                      <div style={{ 
                        width: "40px", 
                        height: "40px", 
                        borderRadius: "50%", 
                        background: "var(--primary-low)", 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        <Phone size={20} style={{ color: "var(--primary)" }} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, marginBottom: "4px" }}>Phone</p>
                        <div style={{ fontSize: "14px", color: "var(--muted)", display: "flex", flexDirection: "column", gap: "4px" }}>
                          <a href="tel:+911234567890" className="link-hover" style={{ textDecoration: "none", color: "inherit" }}>
                            [Contact Person 1] - [Phone Number]
                          </a>
                          <a href="tel:+911234567890" className="link-hover" style={{ textDecoration: "none", color: "inherit" }}>
                            [Contact Person 2] - [Phone Number]
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Location */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                      <div style={{ 
                        width: "40px", 
                        height: "40px", 
                        borderRadius: "50%", 
                        background: "var(--primary-low)", 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "center",
                        flexShrink: 0
                      }}>
                        <MapPin size={20} style={{ color: "var(--primary)" }} />
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, marginBottom: "4px" }}>Location</p>
                        <p style={{ fontSize: "14px", color: "var(--muted)", lineHeight: 1.6 }}>
                          [College Name],<br/>
                          [City, State, PIN]
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div style={{ 
                    marginTop: "clamp(20px, 3vw, 24px)", 
                    paddingTop: "clamp(20px, 3vw, 24px)", 
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    gap: "12px"
                  }}>
                    <a href="#" className="social-link" aria-label="Instagram" style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "var(--muted-bg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--muted)",
                      transition: "all 0.3s ease"
                    }}>
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="social-link" aria-label="LinkedIn" style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "var(--muted-bg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--muted)",
                      transition: "all 0.3s ease"
                    }}>
                      <Linkedin size={20} />
                    </a>
                    <a href="#" className="social-link" aria-label="Twitter" style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "var(--muted-bg)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--muted)",
                      transition: "all 0.3s ease"
                    }}>
                      <Twitter size={20} />
                    </a>
                  </div>
                </div>

                {/* Map */}
                <div className="card" style={{ padding: "8px", height: "280px", overflow: "hidden" }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.4545676335933!2d74.2599192749174!3d16.654121284113344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc0ffb509926fa9%3A0x9af43eb75ec2804!2sKIT's%20College%20of%20Engineering%20Kolhapur%20(Empowered%20Autonomous)!5e0!3m2!1sen!2sin!4v1769778594737!5m2!1sen!2sin"
                    style={{ 
                      width: "100%", 
                      height: "100%", 
                      border: 0,
                      borderRadius: "12px",
                      filter: "invert(90%) hue-rotate(180deg)"
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="KIT College Map"
                  />
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div>
                <SectionHeading
                  eyebrow="Write to us"
                  title="Send a Message"
                  align="left"
                  description="Fill out the form below and we'll get back to you as soon as possible."
                />
                <div style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation Section */}
      <section className="section-tight" style={{ background: "var(--tile)" }}>
        <div className="container">
          <div className="card" style={{ padding: "clamp(40px, 6vw, 64px)", position: "relative", overflow: "hidden" }}>
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", 
              gap: "clamp(32px, 5vw, 48px)",
              alignItems: "center"
            }}>
              <div>
                <div style={{ 
                  display: "inline-flex", 
                  alignItems: "center", 
                  gap: "8px", 
                  padding: "8px 16px", 
                  borderRadius: "50px", 
                  background: "var(--primary-low)", 
                  color: "var(--primary)", 
                  fontSize: "12px", 
                  fontWeight: 700, 
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "clamp(16px, 2vw, 24px)"
                }}>
                  <BedDouble size={16} />
                  Stay With Us
                </div>
                
                <h2 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: 700, marginBottom: "clamp(16px, 2vw, 24px)", lineHeight: 1.2 }}>
                  Need Accommodation?
                </h2>
                
                <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: "var(--muted)", lineHeight: 1.7, marginBottom: "clamp(20px, 3vw, 32px)" }}>
                  Traveling from out of town? We've got you covered. We offer comfortable and affordable accommodation options for participants attending Pioneer 2027.
                </p>

                <ul style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "clamp(24px, 3vw, 32px)" }}>
                  <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--muted)" }}>
                    <MapPin size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
                    Close to the venue
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--muted)" }}>
                    <Users size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
                    Networking opportunities with fellow participants
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--muted)" }}>
                    <TrendingUp size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
                    Accommodation included with event registration
                  </li>
                </ul>

                <a href="#contact-form" className="btn btn-primary">
                  Book My Room
                </a>
              </div>

              {/* Accommodation Visual */}
              <div style={{ 
                position: "relative", 
                height: "320px", 
                borderRadius: "16px", 
                overflow: "hidden",
                background: "var(--muted-bg)"
              }}>
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
                  opacity: 0.1
                }} />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "clamp(16px, 2vw, 20px)",
                  color: "var(--muted)",
                  fontWeight: 600,
                  padding: "32px",
                  textAlign: "center"
                }}>
                  Comfortable stays for innovators
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Contact Cards */}
      <section className="section-tight">
        <div className="container">
          <SectionHeading
            eyebrow="Team"
            title="Event Contacts"
            description="Reach out to our event coordinators for specific queries."
          />
          <ContactCards />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-tight" style={{ paddingBottom: "clamp(64px, 9vw, 112px)" }}>
        <div className="container">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Find answers to common questions about PIONEER 2027."
          />
          <FAQSection />
        </div>
      </section>
    </>
  );
}
