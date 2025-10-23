import { useTrail, animated } from "@react-spring/web";
import { useInView } from "react-intersection-observer";

const AnimatedCardList = ({ items, children, animationType = "slideUp" }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const animations = {
    slideUp: {
      from: { opacity: 0, transform: "translateY(20px)" },
      to: {
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
      },
    },
    slideIn: {
      from: { opacity: 0, transform: "translateX(-30px)" },
      to: {
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-30px)",
      },
    },
    zoom: {
      from: { opacity: 0, transform: "scale(0.9)" },
      to: {
        opacity: inView ? 1 : 0,
        transform: inView ? "scale(1)" : "scale(0.9)",
      },
    },
    flip: {
      from: { opacity: 0, transform: "perspective(600px) rotateX(-15deg)" },
      to: {
        opacity: inView ? 1 : 0,
        transform: inView ? "perspective(600px) rotateX(0deg)" : "perspective(600px) rotateX(-15deg)",
      },
    },
    bounce: {
      from: { opacity: 0, transform: "translateY(-30px)" },
      to: {
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(-30px)",
      },
    },
  };

  const selectedAnimation = animations[animationType] || animations.slideUp;

  const trail = useTrail(items.length, {
    ...selectedAnimation,
    config: { mass: 1, tension: 200, friction: 26 },
    delay: 100,
  });

  return (
    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {trail.map((style, i) => (
        <animated.div
          key={i}
          style={style}
          className="hover:translate-y-[-2px] transition-transform duration-300"
        >
          {children(items[i], i)}
        </animated.div>
      ))}
    </div>
  );
};

export default AnimatedCardList;