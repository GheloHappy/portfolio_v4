import styles from "./HeroPortrait.module.css";
import Image from "next/image";
import portrait from "../../public/portrait.png";

export default function HeroPortrait() {
  return (
    <div className={styles.portrait}>
      <svg viewBox="0 0 640 600" aria-hidden="true">
        <defs>
          <path id="spark" d="M0 -13 Q1 -1 10 0 Q1 1 0 13 Q-1 1 -10 0 Q-1 -1 0 -13" />
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth=".8">
          <circle cx="320" cy="300" r="253" opacity=".25" />
          <circle cx="320" cy="300" r="264" opacity=".45" strokeDasharray="1 9" />
          <circle cx="320" cy="300" r="238" opacity=".38" strokeDasharray="135 239" transform="rotate(-60 320 300)" />
          <ellipse cx="320" cy="300" rx="331" ry="155" transform="rotate(-32 320 300)" opacity=".4" />
        </g>
        <g className="mark-orbit" fill="currentColor">
          <use href="#spark" x="446.5" y="81" />
          <use href="#spark" x="193.5" y="519" />
          <circle cx="67" cy="300" r="3" />
          <circle cx="573" cy="300" r="3" />
        </g>
      </svg>
      <Image
        src={portrait}
        alt="Ghelonico Maligaya"
        sizes="(max-width: 760px) 80vw, 42vw"
        preload
      />
    </div>
  );
}
