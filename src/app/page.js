"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const ROLL_DURATION = 2600;

export default function HomePage() {
  const [isRolling, setIsRolling] = useState(false);
  const [rolls, setRolls] = useState(0);
  const [lastAction, setLastAction] = useState("Автожужжание запускает первую бочку…");
  const timeoutRef = useRef(null);
  const rafRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const scheduleRoll = useCallback(
    (sourceLabel) => {
      clearTimers();
      setIsRolling(false);

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          setIsRolling(true);
          setRolls((value) => value + 1);
          setLastAction(sourceLabel);

          timeoutRef.current = setTimeout(() => {
            setIsRolling(false);
          }, ROLL_DURATION);
        });
      });
    },
    [clearTimers]
  );

  const handleRollClick = useCallback(() => scheduleRoll("По кнопке"), [scheduleRoll]);

  useEffect(() => {
    const handleKey = (event) => {
      if ([" ", "Spacebar", "r", "R"].includes(event.key)) {
        event.preventDefault();
        scheduleRoll("С клавиатуры");
      }
    };

    window.addEventListener("keydown", handleKey);
    timeoutRef.current = setTimeout(() => scheduleRoll("Автозапуск"), 700);

    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimers();
    };
  }, [clearTimers, scheduleRoll]);

  return (
    <main>
      <section>
        <h1>Сделай бочку</h1>
        <p>
          Легендарный barrel roll на мягкой стерео-подсветке. Жмите кнопку или клавишу
          пробел/«R», и бочка сойдёт с катушек с безупречной анимацией прямо у вас на экране.
        </p>
      </section>

      <section className="stage" aria-label="Виртуальная сцена с бочкой">
        <div className="track" aria-hidden="true" />
        <div className={`barrel${isRolling ? " barrel--rolling" : ""}`}>
          <div className="barrel__grain" aria-hidden="true" />
          <div className="barrel__hoop barrel__hoop--top" aria-hidden="true" />
          <div className="barrel__hoop barrel__hoop--mid" aria-hidden="true" />
          <div className="barrel__hoop barrel__hoop--bottom" aria-hidden="true" />
          <div className="barrel__spark" aria-hidden="true" />
          <div className="barrel__shadow" aria-hidden="true" />
        </div>
      </section>

      <section className="controls" aria-label="Панель управления">
        <button type="button" className="button" onClick={handleRollClick}>
          Сделать бочку
        </button>
      </section>

      <section className="info-card" aria-live="polite">
        <h2 className="info-card__title">Детали полёта</h2>
        <ul className="info-card__list">
          <li className="info-card__item">
            Последнее действие: <strong>{lastAction}</strong>
          </li>
          <li className="info-card__item">
            Всего бочек: <strong>{rolls}</strong>
          </li>
          <li className="info-card__item">
            Продолжительность манёвра: <strong>{(ROLL_DURATION / 1000).toFixed(1)}&nbsp;с</strong>
          </li>
        </ul>
        <p className="hint">
          Секретный жест: удержите пробел, чтобы запускать бочки ровно в ритме ваших нажатий.
        </p>
      </section>
    </main>
  );
}
