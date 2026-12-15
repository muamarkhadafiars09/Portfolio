import type { gsap, ScrollTrigger } from "@/src/lib/gsap";

// Ease just the edges of the sweep. Scrubbing back follows the same curve
// in reverse, so the words keep their position when scroll direction changes.
function mottoEase(progress: number) {
  const ramp = 0.13;
  const speed = 1 / (1 - ramp);
  if (progress < ramp) return speed * progress * progress / (2 * ramp);
  if (progress > 1 - ramp) return 1 - speed * (1 - progress) ** 2 / (2 * ramp);
  return speed * (progress - ramp / 2);
}

// Camera travel in viewport widths, from distant ridge to foreground.
const panWidths = [0.88, 1.16, 1.52];

// Paint the landscape once per size. Scroll only moves the composited layers.
function paintLandscape(root: HTMLElement) {
  const layers = root.querySelectorAll<HTMLCanvasElement>("[data-dune]");
  const curves = [
    [0.44, 0.23, 0.35, 0.52, 0.87, 1, 0.46],
    [0.81, 0.46, 0.88, 0.72, 0.3, 1, 0.4],
    [0.58, 0.39, 0.47, 0.64, 1.01, 1, 0.74],
  ];
  const colors = [
    ["#f4b480", "#ab5031", "#723623", "#431f16"],
    ["#ffe2ae", "#c27245", "#803e2c", "#442720"],
    ["#d19162", "#8d4e36", "#512e25", "#241912"],
  ];
  // Continue the original silhouettes beyond the right edge without stretching the first view.
  const extensions = [
    [0.28, 0.62, 0.70, 0.56],
    [0.22, 0.63, 0.88, 0.64],
    [0.18, 0.70, 0.92, 0.76],
  ];
  const sky = layers[0].parentElement!;
  const grain = root.querySelector<HTMLElement>("[data-grain]")!;
  const tile = document.createElement("canvas");
  tile.width = tile.height = 160;
  const context = tile.getContext("2d")!;
  const noise = context.createImageData(160, 160);
  for (let i = 0; i < noise.data.length; i += 4) {
    const shade = Math.random() * 255;
    noise.data.set([shade, shade, shade, 255], i);
  }
  context.putImageData(noise, 0, 0);
  grain.style.backgroundImage = "url(" + tile.toDataURL() + ")";
  root.querySelector<HTMLElement>("[data-paper]")!.style.backgroundImage = grain.style.backgroundImage;

  function paint() {
    const viewWidth = sky.clientWidth;
    const viewHeight = sky.clientHeight;
    if (!viewWidth || !viewHeight) return;
    const panoramic = root.hasAttribute("data-cinematic");
    layers.forEach((canvas, index) => {
      const extra = panoramic ? panWidths[index] : 0;
      const extent = 1 + extra;
      canvas.style.width = (extent * 100) + "%";
      // Bound backing-store size on high-DPI and ultrawide displays.
      const density = Math.min(window.devicePixelRatio, 2, 7680 / (viewWidth * extent),
        Math.sqrt(6500000 / (viewWidth * extent * viewHeight)));
      const width = Math.round(viewWidth * extent * density);
      const height = Math.round(viewHeight * density);
      if (!width || !height || (width === canvas.width && height === canvas.height)) return;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      const [y, x1, y1, x2, y2, x3, y3] = curves[index];
      ctx.scale(width / extent, height);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      if (extra) {
        const [reach, controlX, controlY, end] = extensions[index];
        // Match the incoming tangent where the two curves join.
        const dx = extra * reach;
        const dy = dx * (y3 - y2) / (x3 - x2);
        ctx.bezierCurveTo(x3 + dx, y3 + dy, 1 + extra * controlX, controlY, extent, end);
      }
      ctx.lineTo(extent, 1);
      ctx.lineTo(0, 1);
      ctx.closePath();
      const light = index === 1 ? 0.9 : 0.14;
      const shading = ctx.createRadialGradient(light, y - 0.07, 0, light, y - 0.07, 0.69);
      colors[index].forEach((color, stop) => shading.addColorStop([0, 0.19, 0.48, 1][stop], color));
      ctx.fillStyle = shading;
      ctx.fill();
    });
  }
  const observer = new ResizeObserver(paint);
  observer.observe(sky);
  return {
    paint,
    dispose() {
      observer.disconnect();
      layers.forEach(canvas => canvas.style.removeProperty("width"));
    },
  };
}

// The leading glyph stays near the horizontal midpoint. Older glyphs trail
// along the same curve, spaced by the advance of the actual font.
function closingMotion(line: HTMLElement, contact: HTMLElement) {
  const spans = Array.from(line.querySelectorAll("span"));
  const slopes = [-44, -42, -26, 5, 35, 38, 14, -18, -28, -8, 22];
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  const smooth = (t: number) => t * t * (3 - 2 * t);
  function slope(t: number) {
    const position = t * (slopes.length - 1);
    const i = Math.min(slopes.length - 2, Math.floor(position));
    return slopes[i] + (slopes[i + 1] - slopes[i]) * smooth(position - i);
  }

  function measure() {
    const width = line.clientWidth;
    const height = line.clientHeight;
    const em = parseFloat(getComputedStyle(line).fontSize);
    const radius = Math.hypot(contact.offsetWidth, contact.offsetHeight) / 2 + 1;
    const landing = contact.offsetTop + contact.offsetHeight / 2;
    // offsetWidth is independent of the scale/rotation from the previous frame.
    const advances = spans.map((span, i) => span.offsetWidth + (i === spans.length - 1 ? em * 0.09 : 0));
    const length = Math.max(1, advances.reduce((a, b) => a + b, 0) - (advances[0] + advances[advances.length - 1]) / 2);
    const dotOffset = em * 0.28;
    const dotSpan = spans[spans.length - 1];
    let distance = 0, x = 0, y = 0;
    const points = spans.map((span, i) => {
      const step = i ? (advances[i - 1] + advances[i]) / 2 : 0;
      const angle = slope(clamp((distance + step / 2) / length)) * Math.PI / 180;
      distance += step;
      x += step * Math.cos(angle);
      y += step * Math.sin(angle);
      const t = clamp(distance / length);
      const rotation = slope(t);
      const tangent = rotation * Math.PI / 180;
      // Lay out the ribbon once. Only the camera moves during the sweep.
      if (span !== dotSpan) {
        span.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${rotation}deg)`;
      }
      return { span, t, x, y, dx: Math.cos(tangent), dy: Math.sin(tangent), opacity: -1 };
    });
    const endY = height / 2 - dotOffset;
    const lift = Math.max(0, endY - contact.offsetTop * 0.48);
    return (progress: number) => {
      const p = mottoEase(clamp((progress - 0.02) / 0.70));
      const fall = clamp((progress - 0.755) / 0.115);
      const open = clamp((progress - 0.87) / 0.13);
      const zoom = (1 + 0.08 * p) / 1.08;
      // Keep the writing tip in the middle band; settle the period on both axes.
      const focus = height * (0.5 + 0.04 * Math.sin(3 * Math.PI * p));
      const headY = focus + (endY - focus) * smooth(clamp((p - 0.9) / 0.1)) - smooth(fall) * lift;
      // Cubic Hermite segments share the same tangent at every glyph, so the
      // camera doesn't change velocity at a letter boundary, even in reverse.
      let i = 1;
      while (i < points.length - 1 && points[i].t < p) i++;
      const a = points[i - 1], b = points[i];
      const step = b.t - a.t;
      const f = clamp((p - a.t) / Math.max(0.0001, step));
      const blend = smooth(f);
      const lead = length * step * f * (1 - f) ** 2;
      const trail = -length * step * f ** 2 * (1 - f);
      const cameraX = a.x + (b.x - a.x) * blend + lead * a.dx + trail * b.dx;
      const cameraY = a.y + (b.y - a.y) * blend + lead * a.dy + trail * b.dy;
      const left = width / 2 - cameraX * zoom;
      const top = headY - cameraY * zoom;
      line.style.transform = `translate3d(${left}px,${top}px,0) scale(${zoom})`;
      for (const point of points) {
        const opacity = point.t === 0 ? smooth(clamp(progress / 0.02)) : smooth(clamp(1 + (p - point.t) / 0.02));
        if (opacity !== point.opacity) {
          point.span.style.opacity = String(opacity);
          point.opacity = opacity;
        }
      }
      // Counter the text's lift so the detached period drops vertically.
      const drop = smooth(fall) * lift + (landing - height / 2) * fall ** 3;
      dotSpan.style.transform = `translate(${x}px,${y + dotOffset + drop}px) translate(-50%,-50%)`;
      contact.style.clipPath = open >= 1 ? "none" : `circle(${radius * smooth(open)}px at 50% 50%)`;
    };
  }
  let draw = measure();
  return {
    render: (progress: number) => draw(progress),
    refresh: (progress: number) => { draw = measure(); draw(progress); },
    clear: () => {
      line.style.removeProperty("transform");
      spans.forEach(span => {
        span.style.removeProperty("transform");
        span.style.removeProperty("opacity");
      });
      contact.style.removeProperty("clip-path");
    },
  };
}

// Hit-test the original letter boxes. Moving only the ink keeps the active
// letter stable while its neighbours make room for the 4:5 print.
function bindNameHover(root: HTMLElement, animation: typeof gsap, opening: gsap.core.Timeline, arrival: number) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)").matches) return;
  const events = new AbortController();
  const options = { signal: events.signal };
  const name = root.querySelector<HTMLElement>("[data-name]")!;
  const rows = Array.from(name.querySelectorAll<HTMLElement>("[data-name-row]"));
  const lines = rows.map(row => Array.from(row.querySelectorAll<HTMLElement>("[data-glyph]"), el => {
    const ink = el.querySelector<HTMLElement>("[data-ink]")!;
    const move = animation.quickTo(ink, "x", { duration: 0.28, ease: "power3.out" });
    return { el, move };
  }));
  let active: HTMLElement | null = null;
  const clearPrint = () => {
    active?.removeAttribute("data-swapped");
    active?.style.removeProperty("--mx");
    active?.style.removeProperty("--my");
    active = null;
  };
  const reset = () => {
    if (!active) return;
    clearPrint();
    lines.forEach(line => line.forEach(({ move }) => move(0)));
  };
  const ready = () => opening.time() >= arrival - 0.04 && opening.time() <= arrival + 0.22;
  opening.eventCallback("onUpdate", () => { if (active && !ready()) reset(); });
  rows.forEach((row, index) => {
    row.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || !ready()) return;
      const box = row.getBoundingClientRect();
      const x = event.clientX - box.left;
      const selected = lines[index].findIndex(({ el }) => x >= el.offsetLeft && x < el.offsetLeft + el.offsetWidth);
      if (selected < 0) return reset();
      const glyph = lines[index][selected].el;
      const mx = (x - glyph.offsetLeft) / Math.max(1, glyph.offsetWidth) * 2 - 1;
      const my = (event.clientY - box.top) / box.height * 2 - 1;
      if (active !== glyph) {
        const printWidth = glyph.offsetHeight * 0.94 * 0.8;
        const space = Math.max(0, (printWidth - glyph.offsetWidth) / 2) + box.height * (index ? 0.14 : 0.085);
        clearPrint();
        active = glyph;
        active.setAttribute("data-swapped", "");
        lines.forEach((line, r) => line.forEach(({ move }, i) => {
          move(r === index ? Math.sign(i - selected) * space : 0);
        }));
      }
      glyph.style.setProperty("--mx", String(mx));
      glyph.style.setProperty("--my", String(my));
    }, options);
    row.addEventListener("pointerleave", reset, options);
    row.addEventListener("pointercancel", reset, options);
  });
  window.addEventListener("blur", reset, options);
  window.addEventListener("resize", reset, options);
  return () => {
    events.abort();
    opening.eventCallback("onUpdate", null);
    clearPrint();
  };
}

export function bindPortfolio(root: HTMLElement, animation: typeof gsap, scroll: typeof ScrollTrigger) {
  const get = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const landscape = paintLandscape(root);
  // Native smoothing would start a second scroll on each ScrollToPlugin frame.
  const previousBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = "auto";
  const media = animation.matchMedia();
  const stack = get("[data-folder-stack]");
  const sheets = all("[data-sheet]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const cue = get("[data-scroll]");
  const homebar = get("[data-homebar]");
  const header = homebar.parentElement!;
  const contact = get("#folder-contact");
  // The pan and coin share one playhead. Extra travel only extends the intro.
  const panDuration = 4.24;
  const arrival = panDuration + 0.6;
  const mottoAt = arrival + 0.34;
  const waveDuration = 4.23;
  const travelFactor = (mottoAt + waveDuration) / (1.94 + waveDuration);
  const identityStop = arrival / (mottoAt + waveDuration);
  let showingBar = false;
  let syncBarToHash: (() => void) | undefined;
  let intro: ScrollTrigger | undefined;
  let navigation: gsap.core.Timeline | undefined;
  let activeSheet: HTMLElement | undefined;

  const cinematic = "(prefers-reduced-motion: no-preference) and (min-height: 480px)";
  function addWave(timeline: gsap.core.Timeline, stage: HTMLElement, line: HTMLElement, at: number) {
    const letters = Array.from(line.querySelectorAll("span")).filter(letter => letter.textContent?.trim());
    const writeY = letters.map(letter => animation.quickSetter(letter, "y", "px"));
    const writeOpacity = letters.map(letter => animation.quickSetter(letter, "opacity"));
    const wave = { progress: 0 };
    const duration = waveDuration;
    const ease = mottoEase;
    // For the long line, align the reveal with real glyph positions, not an average width.
    let marks = letters.map((_, i) => i / letters.length);
    animation.set(letters, { opacity: 0 });
    timeline.fromTo(line, { x: () => stage.clientWidth * 0.54 }, {
      x: () => {
        const width = line.offsetWidth;
        const first = letters[0].offsetLeft;
        marks = letters.map(letter => (letter.offsetLeft - first) / Math.max(1, width));
        return stage.clientWidth * 0.89 - width;
      },
      duration, ease,
    }, at);
    timeline.to(wave, {
      progress: 1, duration, ease,
      onUpdate: () => {
        const p = wave.progress;
        const amplitude = Math.min(stage.clientHeight * 0.065, stage.clientWidth * 0.08);
        const reveal = p / 0.98;
        const phase = Math.PI * 4 * p;
        writeY.forEach((set, i) => {
          const t = Math.max(0, Math.min(1, (reveal - marks[i]) * letters.length));
          const visible = t * t * (3 - 2 * t);
          writeOpacity[i](visible);
          set((Math.sin(i * 0.39 + phase) + (1 - visible) * 0.65) * amplitude);
        });
      },
    }, at);
    return () => letters.forEach(letter => letter.style.removeProperty("transform"));
  }

  media.add(cinematic, () => {
    root.dataset.cinematic = "";
    landscape.paint();
    const stage = get("[data-stage]");
    const line = get("[data-motto]");
    const sun = get("[data-sun]");
    const mark = get("[data-mark]");
    const model = get("[data-model]");
    const face = model.lastElementChild as HTMLElement;
    const hover = new AbortController();
    const light = animation.to(face, {
      "--light": 1, duration: 0.18, ease: "sine.inOut", paused: true,
    });
    const dim = () => { light.reverse(); };
    const reflect = (event: PointerEvent) => {
      if (!mark.hasAttribute("data-idle") || event.pointerType === "touch") return;
      // Offsets are local to the transformed face, even on its foreshortened side.
      face.style.setProperty("--light-x", event.offsetX + "px");
      face.style.setProperty("--light-y", event.offsetY + "px");
      light.play();
    };
    face.addEventListener("pointerenter", reflect, { signal: hover.signal });
    face.addEventListener("pointermove", reflect, { signal: hover.signal });
    face.addEventListener("pointerleave", dim, { signal: hover.signal });
    face.addEventListener("pointercancel", dim, { signal: hover.signal });
    window.addEventListener("blur", dim, { signal: hover.signal });
    const updateShine = () => {
      const idle = window.scrollY <= 1;
      if (!idle && mark.hasAttribute("data-idle")) light.pause(0);
      mark.toggleAttribute("data-idle", idle);
    };
    animation.from(sun, { top: "69%", duration: 1.45, ease: "power3.out" });
    const opening = animation.timeline({ defaults: { ease: "power2.inOut" } });
    const clearNameHover = bindNameHover(root, animation, opening, arrival);
    const pan = { duration: panDuration, ease: "sine.inOut" };
    // The header keeps the destination slot. Measure it without the moving logo's transform.
    opening.fromTo(model, {
      x: () => stage.clientWidth / 2 - mark.offsetLeft - mark.offsetWidth / 2,
      scale: 1, rotationY: -24, rotationX: 14, rotation: -5,
      transformPerspective: 1100,
    }, {
      x: 0, rotationY: -366, rotationX: 4, rotation: 0,
      scale: () => mark.clientHeight / parseFloat(getComputedStyle(model).fontSize),
      ...pan,
    }, 0).fromTo(model, {
      y: () => stage.clientHeight / 2 - mark.offsetTop - mark.offsetHeight / 2,
    }, {
      y: 0, duration: panDuration, ease: "sine.out",
    }, 0);
    opening.to(sun, { x: () => -0.68 * stage.clientWidth, ...pan }, 0)
      .to(all("[data-dune]"), {
        x: (i: number) => -panWidths[i] * stage.clientWidth, ...pan,
      }, 0)
      // Keep the horizon intact through the turn, then let the ridges clear the text.
      .to(all("[data-dune]"), {
        yPercent: (i: number) => [58, 56, 49][i], duration: panDuration * 0.58, ease: "sine.inOut",
      }, panDuration * 0.42)
      .fromTo(cue, { color: "#f5f0e7" }, { color: "#30241f", duration: 0.48 }, panDuration * 0.64)
      .to(sun.parentElement!, { opacity: 0, duration: panDuration * 0.23, ease: "sine.inOut" }, panDuration * 0.77)
      .fromTo(get("[data-paper]"), { opacity: 0 }, { opacity: 0.07, duration: 0.62 }, panDuration - 0.42)
      .from(all("[data-name-row]"), {
        x: () => stage.clientWidth, duration: 0.69, stagger: 0.10, ease: "power2.inOut",
      }, panDuration - 0.424)
      .from(get("[data-identity] p"), {
        x: () => stage.clientWidth * 0.22, opacity: 0, duration: 0.46, ease: "power2.out",
      }, panDuration + 0.06)
      .to(get("[data-identity]"), { yPercent: -14, opacity: 0, duration: 0.55 }, arrival + 0.22);
    const clearWave = addWave(opening, stage, line, mottoAt);
    // Give the bar its own clock. Scrubbing cannot skip the reveal or stall it
    // when the visitor lifts their finger at the name.
    const reveal = animation.timeline({
      paused: true,
      onComplete: () => {
        showingBar = false;
        homebar.inert = false;
      },
    }).fromTo(homebar, {
      autoAlpha: 0, y: -14, scale: 0.83,
    }, {
      autoAlpha: 1, y: 0, scale: 1, duration: 0.58, ease: "power3.out",
    }, 0.22);
    let armed = true;
    const setBar = (visible: boolean) => {
      armed = !visible;
      showingBar = false;
      homebar.inert = !visible;
      reveal.pause().progress(visible ? 1 : 0, true);
    };
    setBar(false);
    syncBarToHash = () => setBar(location.hash !== "#top");

    const handleIntro = (trigger: ScrollTrigger) => {
      updateShine();
      const stop = Math.round(trigger.start + (trigger.end - trigger.start) * identityStop);
      if (trigger.progress < identityStop * 0.72 && !armed) {
        setBar(false);
      } else if (armed && window.scrollY >= stop) {
        armed = false;
        showingBar = true;
        reveal.restart();
      }
      if (showingBar && window.scrollY > stop) trigger.scroll(stop);
    };
    intro = scroll.create({
      trigger: get("[data-opening]"), pin: stage, animation: opening,
      start: "top top", end: () => "+=" + Math.round((stage.clientHeight * 2 + line.offsetWidth * 0.48) * travelFactor),
      scrub: 0.33, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: handleIntro,
      onRefresh: (trigger) => {
        updateShine();
        if (!showingBar) setBar(trigger.progress >= identityStop - 0.001);
      },
    });
    return () => {
      intro = undefined;
      syncBarToHash = undefined;
      showingBar = false;
      homebar.inert = false;
      delete root.dataset.cinematic;
      landscape.paint();
      hover.abort();
      face.style.removeProperty("--light-x");
      face.style.removeProperty("--light-y");
      mark.removeAttribute("data-idle");
      clearWave();
    };
  });

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const pieces = all("[data-piece]").sort((a, b) => Number(a.style.zIndex) - Number(b.style.zIndex));
    const lean = (index: number) => index % 2 ? 1 : -1;
    const stackMotion = animation.timeline({
      scrollTrigger: { trigger: get("#folders"), start: "top bottom", end: "bottom top", scrub: 0.32 },
    });
    // Leave a settled interval for the tab hit areas in the middle of the viewport.
    stackMotion.from(pieces, {
      xPercent: (i: number) => lean(i) * 12, yPercent: 36, scale: 0.84,
      opacity: 0, rotation: (i: number) => lean(i) * 13,
      stagger: 0.06, duration: 0.56, ease: "back.inOut(1.35)",
    }, 0).to(pieces, {
      xPercent: (i: number) => lean(i) * 10, yPercent: -30, scale: 0.86,
      opacity: 0, rotation: (i: number) => lean(i) * -11,
      stagger: { each: 0.06, from: "end" }, duration: 0.56, ease: "back.inOut(1.35)",
    }, 1.14);
  });

  media.add("(prefers-reduced-motion: no-preference) and (min-height: 640px) and (min-width: 721px)", () => {
    const about = get("[data-about]");
    if (about.offsetHeight > window.innerHeight + 2) return;
    animation.timeline({
      scrollTrigger: {
        trigger: get("#folder-about"), pin: about, start: "top top",
        end: "+=65%", scrub: 0.28, invalidateOnRefresh: true,
      },
    })
      .from(get("[data-education]"), { y: 36, opacity: 0, duration: 0.5 }, 0.22);
  });

  media.add({
    motion: "(prefers-reduced-motion: no-preference)",
    narrow: "(max-width: 720px)",
    short: "(max-height: 639px)",
    always: "all",
  }, ({ conditions }) => {
    if (!conditions?.motion) return;
    const stage = get("[data-experience-stage]");
    const track = get("[data-experience-track]");
    const panels = all("[data-experience]");
    stage.dataset.slides = "";
    if (stage.offsetHeight > window.innerHeight + 2 || panels.length < 2) {
      delete stage.dataset.slides;
      for (const panel of panels) {
        animation.from(panel, {
          xPercent: 45, opacity: 0, ease: "power2.out",
          scrollTrigger: { trigger: panel, start: "top 95%", end: "top 38%", scrub: 0.3 },
        });
      }
      return;
    }
    animation.from(panels[0], {
      xPercent: 36, opacity: 0, ease: "power2.out",
      scrollTrigger: { trigger: stage, start: "top 82%", end: "top 10%", scrub: 0.25 },
    });
    const slides = animation.timeline({
      scrollTrigger: {
        trigger: get("#folder-experience"), pin: stage, start: "top top",
        end: () => "+=" + Math.round(window.innerHeight * 1.22 * (panels.length - 1)),
        scrub: 0.4, invalidateOnRefresh: true,
      },
    });
    panels.slice(1).forEach((panel, i) => {
      slides.to(track, {
        xPercent: -100 * (i + 1), duration: 0.72, ease: "power2.inOut",
      }, i + 0.18)
        .from(panel.querySelector("img"), { rotation: 6, scale: 0.83, duration: 0.54, ease: "power2.out" }, i + 0.44)
        .from(panel.querySelector("div"), { xPercent: 12, opacity: 0, duration: 0.44, ease: "power2.out" }, i + 0.56);
    });
    return () => { delete stage.dataset.slides; };
  });

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const tools = get("[data-tools]");
    const cards = all("[data-card]");
    tools.dataset.stacked = "";
    if (tools.offsetHeight > window.innerHeight + 2 || cards.length < 2) {
      delete tools.dataset.stacked;
      for (const card of cards) {
        animation.from(card, {
          y: 64, rotation: -4, opacity: 0, ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 98%", end: "top 66%", scrub: 0.25 },
        });
      }
      return;
    }
    animation.from(cards[0].parentElement!, {
      yPercent: 32, opacity: 0, rotation: -7, ease: "back.out(1.2)",
      scrollTrigger: { trigger: tools, start: "top 80%", end: "top 8%", scrub: 0.3 },
    });
    const timeline = animation.timeline({
      scrollTrigger: {
        trigger: get("#toolkit"), pin: tools, start: "top top",
        end: () => "+=" + Math.round(window.innerHeight * 0.86 * (cards.length - 1)),
        scrub: 0.32, invalidateOnRefresh: true,
      },
    });
    cards.slice(1).forEach((card, i) => {
      const angle = i % 2 ? -1 : 1;
      timeline.to(cards[i], {
        yPercent: -20, scale: 0.78, rotation: -9 * angle, opacity: 0, duration: 0.46, ease: "power2.inOut",
      }, i + 0.23).from(card, {
        rotation: angle * 14, yPercent: 135, opacity: 0, duration: 0.6, ease: "back.out(1.12)",
      }, i + 0.4);
    });
    return () => { delete tools.dataset.stacked; };
  });

  media.add(cinematic, () => {
    const section = get("[data-closing]");
    const line = get("[data-closing-line]");
    const motion = closingMotion(line, contact);
    const playhead = { progress: 0 };
    const refresh = () => motion.refresh(playhead.progress);
    animation.to(playhead, {
      progress: 1, ease: "none", onUpdate: () => motion.render(playhead.progress),
      scrollTrigger: { trigger: section, start: "top 11%", end: "bottom bottom", scrub: 0.5, onRefresh: refresh },
    });
    const observer = new ResizeObserver(refresh);
    observer.observe(line);
    observer.observe(contact);
    document.fonts.addEventListener("loadingdone", refresh);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", refresh);
      motion.clear();
    };
  });

  media.add("(prefers-reduced-motion: no-preference)", () => {
    for (const title of all("[data-rise], [data-project] h3")) {
      animation.from(title, {
        yPercent: 42, opacity: 0, ease: "power2.out", duration: 0.75,
        scrollTrigger: { trigger: title.parentElement, start: "top 92%", toggleActions: "play none none reverse" },
      });
    }
  });

  media.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
    const signal = new AbortController();
    const options = { signal: signal.signal };
    const rotateX = animation.quickTo(stack, "rotationX", { duration: 0.5, ease: "power3.out" });
    const rotateY = animation.quickTo(stack, "rotationY", { duration: 0.5, ease: "power3.out" });
    animation.set(stack, { transformPerspective: 1200 });
    stack.addEventListener("pointermove", (event) => {
      const box = stack.getBoundingClientRect();
      rotateX(6 * (0.5 - (event.clientY - box.top) / box.height));
      rotateY(9 * ((event.clientX - box.left) / box.width - 0.5));
    }, options);
    stack.addEventListener("pointerleave", () => { rotateX(0); rotateY(0); }, options);

    for (const row of all("[data-project]")) {
      const image = row.querySelector("img")!;
      image.dataset.floating = "";
      animation.set(image, { yPercent: -50, xPercent: -50 });
      const move = animation.quickTo(image, "x", { duration: 0.35, ease: "power3.out" });
      const reveal = (x: number) => {
        move(x, x);
        animation.fromTo(image, { scale: 0.72, rotation: -8, autoAlpha: 0 },
          { scale: 1, rotation: 5, autoAlpha: 1, duration: 0.32, overwrite: "auto" });
      };
      const hide = () => {
        animation.to(image, { autoAlpha: 0, scale: 0.86, duration: 0.18, overwrite: "auto" });
      };
      row.addEventListener("pointerenter", e => reveal(e.clientX - row.getBoundingClientRect().left), options);
      row.addEventListener("pointermove", e => move(e.clientX - row.getBoundingClientRect().left), options);
      row.addEventListener("focus", () => reveal(row.clientWidth * 0.74), options);
      row.addEventListener("pointerleave", hide, options);
      row.addEventListener("blur", hide, options);
    }
    return () => {
      signal.abort();
      for (const image of all("[data-floating]")) {
        animation.killTweensOf(image);
        delete image.dataset.floating;
        image.style.removeProperty("visibility");
        image.style.removeProperty("opacity");
      }
    };
  });

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  // Ignore touchpad jitter and the intro's own scroll correction.
  let lastY = Math.max(0, window.scrollY);
  const followDirection = () => {
    const y = Math.max(0, window.scrollY);
    if (showingBar || y < 12 || (intro && intro.progress <= identityStop + 0.001)) {
      header.removeAttribute("data-tucked");
      lastY = y;
    } else if (Math.abs(y - lastY) >= 8) {
      header.toggleAttribute("data-tucked", y > lastY);
      lastY = y;
    }
  };
  window.addEventListener("scroll", followDirection, { ...options, passive: true });

  // The visible footer is sticky; its layout offset is not the end of the reveal.
  const stickyContact = (target: HTMLElement) => target === contact && root.hasAttribute("data-cinematic");
  contact.addEventListener("focusin", (event) => {
    if (stickyContact(contact) && (event.target as Element).matches(":focus-visible")) {
      window.scrollTo({ top: scroll.maxScroll(window), behavior: "instant" });
    }
  }, options);
  for (const link of all("[data-folder-pick]")) {
    const sheet = sheets.find(item => item.dataset.sheet === link.dataset.folderPick)!;
    const lift = (over: boolean) => {
      if (reduced.matches || activeSheet === sheet) return;
      animation.to(sheet, {
        yPercent: over ? -8 : 0, rotation: over ? -2.5 : 0,
        duration: 0.42, ease: over ? "back.out(1.8)" : "back.inOut(1.1)", overwrite: "auto",
      });
    };
    link.addEventListener("pointerenter", () => lift(true), options);
    link.addEventListener("pointerleave", () => lift(false), options);
    link.addEventListener("focus", () => lift(true), options);
    link.addEventListener("blur", () => lift(false), options);
  }

  function stopNavigation() {
    navigation?.kill();
    navigation = undefined;
    if (activeSheet) {
      animation.set(activeSheet, { clearProps: "transform" });
      activeSheet = undefined;
    }
  }

  root.addEventListener("click", (event) => {
    const project = (event.target as Element).closest<HTMLAnchorElement>("[data-project]");
    if (!project || reduced.matches || event.defaultPrevented || event.button || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    stopNavigation();
    navigation = animation.timeline({ onComplete: () => {
      navigation?.revert();
      navigation = undefined;
      location.assign(project.href);
    } });
    navigation.to(project.querySelector("img"), {
      scale: 1.12, rotation: 0, duration: 0.32, ease: "power2.out", overwrite: "auto",
    });
  }, options);

  root.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href^='#']");
    if (!link) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (showingBar && target !== root) return;
    stopNavigation();
    if (link === cue && intro && intro.progress < 0.98) {
      const next = intro.progress < identityStop - 0.001 ? identityStop : Math.min(1, intro.progress + 0.18);
      navigation = animation.timeline().to(window, {
        scrollTo: { y: intro.start + (intro.end - intro.start) * next, autoKill: true },
        duration: 0.95, ease: "power2.inOut",
      });
      return;
    }
    function arrive() {
      if (location.hash !== link!.hash) history.pushState(null, "", link!.hash);
      target!.focus({ preventScroll: true });
      stopNavigation();
    }
    if (reduced.matches) {
      target.scrollIntoView({ behavior: "instant" });
      arrive();
      return;
    }
    activeSheet = sheets.find(sheet => sheet.dataset.sheet === link.dataset.folderPick);
    navigation = animation.timeline({ onComplete: arrive });
    if (activeSheet) {
      animation.killTweensOf(activeSheet);
      navigation.to(activeSheet, { yPercent: -32, rotation: -5, duration: 0.48, ease: "back.inOut(1.3)" });
    }
    navigation.to(window, {
      scrollTo: { y: stickyContact(target) ? "max" : target, autoKill: true, onAutoKill: stopNavigation },
      duration: 1.1, ease: "power3.inOut",
    }, activeSheet ? 0.27 : 0);
  }, options);

  function alignHash() {
    stopNavigation();
    const target = document.getElementById(location.hash.slice(1));
    if (target && root.contains(target)) {
      syncBarToHash?.();
      if (stickyContact(target)) window.scrollTo({ top: scroll.maxScroll(window), behavior: "instant" });
      else target.scrollIntoView({ behavior: "instant" });
    }
  }
  window.addEventListener("hashchange", alignHash, options);
  const frame = requestAnimationFrame(() => {
    scroll.refresh();
    alignHash();
  });
  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    header.removeAttribute("data-tucked");
    stopNavigation();
    document.documentElement.style.scrollBehavior = previousBehavior;
    media.revert();
    landscape.dispose();
    animation.killTweensOf(sheets);
  };
}
