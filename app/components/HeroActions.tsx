import { FiArrowDown, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import profile from "../../data/profile";

export default function HeroActions() {
  return (
    <>
      <div className="hero-actions">
        <a href="#projects">View projects <FiArrowDown /></a>
        <a href="#contact">Get in touch <FiArrowUpRight /></a>
      </div>
      <div className="socials">
        <a href={profile.github} aria-label="GitHub"><FiGithub /></a>
        <a href={profile.linkedin} aria-label="LinkedIn"><FiLinkedin /></a>
        <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
      </div>
    </>
  );
}
