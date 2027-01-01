import React from "react";
import { Link } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { FIRST_STEP_PATH, ORDER_STEPS } from "./orderSteps";
import "./HomePage.css";

const STAGES = [...ORDER_STEPS, { field: "order", emoji: "🧾" }];

function HomePage() {
  const translate = useTranslate();
  return (
    <main className="home">
      <p className="home-logo" aria-hidden="true">
        🍔
      </p>
      <h1 className="home-name">ComoSapiens</h1>
      <p className="home-tagline">{translate(TEXTS.home.tagline)}</p>

      <ol className="stages">
        {STAGES.map(({ field, emoji }) => (
          <li key={field} className="stage">
            <span className="stage-emoji" aria-hidden="true">
              {emoji}
            </span>
            {translate(TEXTS.categories[field])}
          </li>
        ))}
      </ol>

      <Link className="flip-button" to={FIRST_STEP_PATH}>
        <span className="flip-front">{translate(TEXTS.home.start)}</span>
        <span className="flip-back" aria-hidden="true">
          {translate(TEXTS.home.startHover)}
        </span>
      </Link>
      <p className="home-hint">{translate(TEXTS.home.hint)}</p>
    </main>
  );
}

export default HomePage;
