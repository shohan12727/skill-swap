// import { useTrail, animated } from "@react-spring/web";
// import {  useState } from "react";
// import { useInView } from "react-intersection-observer";

// const AnimatedCardList = ({ items, children, animationType = "fade" }) => {
//   // const [trail, setTrail] = useState([]);
//   const [ref, inView] = useInView({
//     threshold: 0.1,
//     triggerOnce: true,
//   });

//   const animations = {
//     fade: {
//       from: { opacity: 0 },
//       to: {
//         opacity: inView ? 1 : 0,
//       },
//     },
//     slideIn: {
//       from: { opacity: 0, transform: "translateX(-30px)" },
//       to: {
//         opacity: inView ? 1 : 0,
//         transform: inView ? "translateX(0)" : "translateX(-30px)",
//       },
//     },
//     float: {
//       from: { opacity: 0, transform: "translateY(30px)" },
//       to: {
//         opacity: inView ? 1 : 0,
//         transform: inView ? "translateY(0)" : "translateY(30px)",
//       },
//     },
//     slideRight: {
//       from: { opacity: 0, transform: "translateX(30px)" },
//       to: {
//         opacity: inView ? 1 : 0,
//         transform: inView ? "translateX(0)" : "translateX(30px)",
//       },
//     },
//     blur: {
//       from: { opacity: 0, filter: "blur(8px)" },
//       to: {
//         opacity: inView ? 1 : 0,
//         filter: inView ? "blur(0px)" : "blur(8px)",
//       },
//     },
//   };

//   const selectedAnimation = animations[animationType] || animations.fade;

 
//    const trail = useTrail(items.length, {
//     ...selectedAnimation,
//     config: { mass: 0.8, tension: 180, friction: 24 },
//     delay: 50,
//   });


//   return (
//     <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
//       {trail.map((style, i) => (
//         <animated.div
//           key={i}
//           style={style}
//         >
//           {children(items[i], i)}
//         </animated.div>
//       ))}
//     </div>
//   );
// };

// export default AnimatedCardList;
import React from 'react';

const AnimatedCardList = () => {
  return (
    <div>
      
    </div>
  );
};

export default AnimatedCardList;