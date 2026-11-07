import { useEffect, useRef } from "react";
import gsap from "gsap";

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    if (!cursor || !follower) return;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
    });

    gsap.set(follower, {
      xPercent: -50,
      yPercent: -50,
    });

    const pos = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const mouse = {
      x: pos.x,
      y: pos.y,
    };

    const speed = 0.18;

    const xSet = gsap.quickSetter(follower, "x", "px");
    const ySet = gsap.quickSetter(follower, "y", "px");

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      gsap.set(cursor, {
        x: mouse.x,
        y: mouse.y,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const updateFollower = () => {
      const dt =
        1.0 - Math.pow(1.0 - speed, gsap.ticker.deltaRatio());

      pos.x += (mouse.x - pos.x) * dt;
      pos.y += (mouse.y - pos.y) * dt;

      xSet(pos.x);
      ySet(pos.y);
    };

    gsap.ticker.add(updateFollower);

    const handleHoverEnter = () => {
      gsap.to(follower, {
        scale: 1.25,
        duration: 0.2,
        backgroundColor: "rgba(30,58,138,0.12)",
        ease: "power2.out",
      });

      gsap.to(cursor, {
        scale: 0.7,
        duration: 0.2,
      });
    };

    const handleHoverLeave = () => {
      gsap.to(follower, {
        scale: 1,
        duration: 0.2,
        backgroundColor: "transparent",
        ease: "power2.out",
      });

      gsap.to(cursor, {
        scale: 1,
        duration: 0.2,
      });
    };

    const addHoverEvents = () => {
      const elements = document.querySelectorAll(
        "a, button, input, textarea, select, [role='button']"
      );

      elements.forEach((el) => {
        el.removeEventListener(
          "mouseenter",
          handleHoverEnter
        );
        el.removeEventListener(
          "mouseleave",
          handleHoverLeave
        );

        el.addEventListener(
          "mouseenter",
          handleHoverEnter
        );
        el.addEventListener(
          "mouseleave",
          handleHoverLeave
        );
      });
    };

    addHoverEvents();

    const observer = new MutationObserver(() => {
      addHoverEvents();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      gsap.ticker.remove(updateFollower);

      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={followerRef}
        className="
          pointer-events-none
          fixed
          top-0
          left-0
          w-5
          h-5
          rounded-full
          border
          border-[#1a237e]
          z-[9998]
          hidden
          lg:block
        "
        style={{
          willChange: "transform",
        }}
      />

      {/* Center Dot */}
      <div
        ref={cursorRef}
        className="
          pointer-events-none
          fixed
          top-0
          left-0
          w-1.5
          h-1.5
          rounded-full
          bg-[#1a237e]
          z-[9999]
          hidden
          lg:block
        "
        style={{
          willChange: "transform",
        }}
      />
    </>
  );
};