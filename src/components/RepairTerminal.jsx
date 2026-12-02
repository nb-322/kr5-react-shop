import { useEffect, useRef, useState } from "react";
export default function RepairTerminal() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("");
  const [output, setOutput] = useState(
    "Введи cmatrix или lava. Все команды: help.",
  );
  const canvas = useRef(null);
  useEffect(() => {
    if (!mode) return;
    const node = canvas.current;
    const ctx = node.getContext("2d");
    let frame;
    let tick = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw() {
      node.width = node.clientWidth * devicePixelRatio;
      node.height = 220 * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      const w = node.clientWidth;
      ctx.fillStyle = "#080e18";
      ctx.fillRect(0, 0, w, 220);
      if (mode === "cmatrix") {
        ctx.font = "14px monospace";
        for (let x = 0; x < w; x += 18) {
          for (let j = 0; j < 7; j++) {
            const y = ((tick * 0.6 + x * 9 + j * 24) % 320) - 70;
            ctx.fillStyle = `rgba(102,206,255,${1 - j * 0.12})`;
            ctx.fillText(
              String.fromCharCode(
                0x30a0 + (Math.floor(x + tick / 12 + j) % 90),
              ),
              x,
              y,
            );
          }
        }
      } else {
        for (let i = 0; i < 6; i++) {
          const x = w * (0.15 + i * 0.14) + Math.sin(tick / 100 + i) * 35;
          const y = 110 + Math.sin(tick / 70 + i * 2) * 65;
          const gradient = ctx.createRadialGradient(x, y, 3, x, y, 60);
          gradient.addColorStop(0, i % 2 ? "#ff5279" : "#66ceff");
          gradient.addColorStop(1, "transparent");
          ctx.fillStyle = gradient;
          ctx.fillRect(x - 60, y - 60, 120, 120);
        }
      }
      tick++;
      if (!reduced) frame = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(frame);
  }, [mode]);
  const submit = (event) => {
    event.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput("");
    if (["cmatrix", "lava", "lavat"].includes(cmd)) {
      setMode(cmd === "cmatrix" ? "cmatrix" : "lava");
      setOutput("Остановка: exit или Escape.");
    } else if (["exit", "clear"].includes(cmd)) {
      setMode("");
      setOutput("Система готова к работе.");
    } else
      setOutput(
        cmd === "help"
          ? "Команды: help, cmatrix, lava, exit, clear."
          : "Команда не найдена. Введи help.",
      );
  };
  return (
    <div
      className="repair-terminal"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setMode("");
          setOutput("Анимация остановлена.");
        }
      }}
    >
      <div className="terminal-toolbar">
        <span className="terminal-dots">
          <i />
          <i />
          <i />
        </span>
        <span>mr-cyborg / repair</span>
        <span>⌘</span>
      </div>
      {mode ? (
        <div className="react-terminal-stage">
          <canvas ref={canvas} aria-label={`Анимация ${mode}`} />
          <button className="terminal-stop" onClick={() => setMode("")}>
            Остановить
          </button>
        </div>
      ) : (
        <div className="terminal-content">
          <p className="terminal-command">
            <span>~</span> ./bring-it-back
          </p>
          {[
            ["Диагностика", "Находим причину"],
            ["Ремонт", "Возвращаем в строй"],
            ["Апгрейд", "Раскрываем потенциал"],
          ].map(([title, description]) => (
            <div className="terminal-line" key={title}>
              <span aria-hidden="true">✓</span>
              <p>
                {title}
                <span className="terminal-comment">{description}</span>
              </p>
            </div>
          ))}
        </div>
      )}
      <div className="terminal-console">
        <p className="terminal-output" role="status">
          {output}
        </p>
        <form className="terminal-form" onSubmit={submit}>
          <label className="terminal-shell" htmlFor="terminal-command">
            cyborg:~$
          </label>
          <input
            id="terminal-command"
            className="terminal-input"
            aria-label="Команда терминала"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={80}
          />
          <button
            className="terminal-enter"
            type="submit"
            aria-label="Выполнить команду"
          >
            Ввод
          </button>
        </form>
      </div>
    </div>
  );
}
