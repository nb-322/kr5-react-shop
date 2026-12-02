import { useEffect, useRef } from "react";
import { mountTerminal } from "../utils/terminalEngine";
export default function RepairTerminal() {
  const root = useRef();
  useEffect(() => mountTerminal(root.current), []);
  return (
    <div
      className="repair-terminal"
      ref={root}
      aria-label="Интерактивный терминал MR CYBORG"
    >
      <div className="terminal-toolbar">
        <span className="terminal-dots">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span>{"mr-cyborg / repair"}</span>
        <span>{"⌘"}</span>
      </div>
      <div className="terminal-content" id="terminal-home">
        <p className="terminal-command">
          <span>{"~"}</span>
          {" ./bring-it-back"}
        </p>
        <div className="terminal-line">
          <span>{"01"}</span>
          <p>
            {"Диагностика"}
            <span className="terminal-comment">{"Находим причину"}</span>
          </p>
        </div>
        <div className="terminal-line">
          <span>{"02"}</span>
          <p>
            {"Ремонт"}
            <span className="terminal-comment">{"Возвращаем в строй"}</span>
          </p>
        </div>
        <div className="terminal-line">
          <span>{"03"}</span>
          <p>
            {"Апгрейд"}
            <span className="terminal-comment">{"Раскрываем потенциал"}</span>
          </p>
        </div>
      </div>
      <div className="terminal-stage" id="terminal-stage" hidden={true}>
        <canvas id="terminal-canvas" aria-label="Анимация терминала"></canvas>
        <span className="terminal-mode" id="terminal-mode"></span>
        <button className="terminal-stop" id="terminal-stop" type="button">
          {"Остановить ×"}
        </button>
      </div>
      <div className="terminal-console">
        <p className="terminal-output" id="terminal-output" role="status">
          {"Введи cmatrix или lava и нажми Enter. Все команды: help."}
        </p>
        <form className="terminal-form" id="terminal-form" autoComplete="off">
          <label className="terminal-shell" htmlFor="terminal-input">
            {"cyborg:~$"}
          </label>
          <input
            id="terminal-input"
            className="terminal-input"
            type="text"
            placeholder="help"
            aria-label="Команда терминала"
            maxLength="80"
            spellCheck="false"
            autoCapitalize="off"
            autoCorrect="off"
          />
          <button
            className="terminal-enter"
            type="submit"
            aria-label="Выполнить команду"
          >
            {"↵"}
          </button>
        </form>
      </div>
    </div>
  );
}
