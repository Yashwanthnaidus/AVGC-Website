import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

export const Route = createFileRoute("/antigravity")({
  head: () => ({
    meta: [
      { title: "Google Antigravity" },
      { name: "description", content: "A physics-enabled Google homepage clone — move your mouse and watch gravity take over." },
    ],
  }),
  component: Antigravity,
});

function Antigravity() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!sceneRef.current) return;
    const container = sceneRef.current;

    let triggered = false;
    let cleanup = () => {};

    const start = () => {
      if (triggered) return;
      triggered = true;
      setStarted(true);

      const W = window.innerWidth;
      const H = window.innerHeight;

      const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;
      const engine = Engine.create();
      engine.gravity.y = 1;

      const render = Render.create({
        element: container,
        engine,
        options: { width: W, height: H, wireframes: false, background: "transparent" },
      });

      // walls
      const wallOpts = { isStatic: true, render: { visible: false } };
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, H + 30, W, 60, wallOpts),
        Bodies.rectangle(-30, H / 2, 60, H, wallOpts),
        Bodies.rectangle(W + 30, H / 2, 60, H, wallOpts),
        Bodies.rectangle(W / 2, -30, W, 60, wallOpts),
      ]);

      // turn each .phys element into a body
      const elements = Array.from(container.querySelectorAll<HTMLElement>(".phys"));
      const pairs: { body: Matter.Body; el: HTMLElement }[] = [];
      elements.forEach((el) => {
        const r = el.getBoundingClientRect();
        const body = Bodies.rectangle(r.left + r.width / 2, r.top + r.height / 2, r.width, r.height, {
          restitution: 0.6,
          friction: 0.05,
          frictionAir: 0.01,
          render: { visible: false },
        });
        // freeze original layout, then absolutely position
        el.style.position = "fixed";
        el.style.left = "0px";
        el.style.top = "0px";
        el.style.margin = "0";
        el.style.width = `${r.width}px`;
        el.style.height = `${r.height}px`;
        el.style.transform = `translate(${r.left}px, ${r.top}px)`;
        el.style.willChange = "transform";
        el.style.zIndex = "10";
        (el as any).__w = r.width;
        (el as any).__h = r.height;
        pairs.push({ body, el });
      });
      Composite.add(engine.world, pairs.map((p) => p.body));

      // mouse drag
      const mouse = Mouse.create(render.canvas);
      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });
      Composite.add(engine.world, mc);
      render.mouse = mouse;

      Render.run(render);
      const runner = Runner.create();
      Runner.run(runner, engine);

      // sync DOM with bodies
      let raf = 0;
      const sync = () => {
        pairs.forEach(({ body, el }) => {
          const w = (el as any).__w;
          const h = (el as any).__h;
          el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
        });
        raf = requestAnimationFrame(sync);
      };
      sync();

      const onResize = () => {
        render.canvas.width = window.innerWidth;
        render.canvas.height = window.innerHeight;
      };
      window.addEventListener("resize", onResize);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        Render.stop(render);
        Runner.stop(runner);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
        render.canvas.remove();
      };
    };

    const onMove = () => start();
    window.addEventListener("mousemove", onMove, { once: true });
    window.addEventListener("touchstart", onMove, { once: true });
    const t = window.setTimeout(start, 2000);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onMove);
      clearTimeout(t);
      cleanup();
    };
  }, []);

  return (
    <div ref={sceneRef} className="relative min-h-screen overflow-hidden bg-white text-[#202124]" style={{ fontFamily: "Arial, sans-serif" }}>
      <div className="absolute right-6 top-4 flex items-center gap-4 text-sm">
        <a href="#" className="phys hover:underline">Gmail</a>
        <a href="#" className="phys hover:underline">Images</a>
      </div>

      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <h1 className="phys select-none text-center text-[88px] font-normal leading-none tracking-tight">
          <span style={{ color: "#4285F4" }}>G</span>
          <span style={{ color: "#EA4335" }}>o</span>
          <span style={{ color: "#FBBC05" }}>o</span>
          <span style={{ color: "#4285F4" }}>g</span>
          <span style={{ color: "#34A853" }}>l</span>
          <span style={{ color: "#EA4335" }}>e</span>
        </h1>

        <div className="phys mt-8 flex w-[min(584px,92vw)] items-center gap-3 rounded-full border border-[#dfe1e5] bg-white px-5 py-3 shadow-[0_1px_6px_rgba(32,33,36,0.18)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0z" stroke="#9aa0a6" strokeWidth="2" strokeLinecap="round"/></svg>
          <input className="flex-1 bg-transparent text-base outline-none" />
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button className="phys rounded-md bg-[#f8f9fa] px-4 py-2 text-sm text-[#3c4043] shadow-sm hover:shadow">Google Search</button>
          <button className="phys rounded-md bg-[#f8f9fa] px-4 py-2 text-sm text-[#3c4043] shadow-sm hover:shadow">I'm Feeling Lucky</button>
        </div>

        <p className="mt-10 text-xs text-[#5f6368]">
          {started ? "Drag the pieces around · they bounce." : "Move your mouse to engage gravity…"}
        </p>
      </div>
    </div>
  );
}
