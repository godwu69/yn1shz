import React, { useState } from "react";
import { useSpring, animated } from "@react-spring/web";
import styles from "./Intro.module.css";

const AnimFeTurbulence = animated("feTurbulence");
const AnimFeDisplacementMap = animated("feDisplacementMap");

function Intro({ onFinish }) {
  const [open] = useState(false);

  const [{ freq, factor, scale, opacity }] = useSpring(
    () => ({
      reverse: open,
      from: { factor: 10, opacity: 0, scale: 0.9, freq: "0.0175, 0.0" },
      to: { factor: 150, opacity: 1, scale: 1, freq: "0.0, 0.0" },
      config: { duration: 4000 },
      onRest: () => {
        setTimeout(onFinish, 1000);
      },
    }),
    [open]
  );

  return (
    <div className={styles.intro}>
      <animated.svg
        className={styles.svg}
        style={{ scale, opacity }}
        viewBox="0 0 1278 446"
      >
        <defs>
          <filter id="water">
            <AnimFeTurbulence
              type="fractalNoise"
              baseFrequency={freq}
              numOctaves="2"
              result="TURB"
              seed="8"
            />
            <AnimFeDisplacementMap
              xChannelSelector="R"
              yChannelSelector="G"
              in="SourceGraphic"
              in2="TURB"
              result="DISP"
              scale={factor}
            />
          </filter>
        </defs>
        <g filter="url(#water)">
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="black"
            fontSize="100"
            fontWeight="bold"
          >
            Hi I'm Yn1shZ
          </text>
        </g>
      </animated.svg>
    </div>
  );
}

export default Intro;
