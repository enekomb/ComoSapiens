import React from "react";
import { Link } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";

function NotFoundPage() {
  const translate = useTranslate();
  return (
    <main className="message">
      <h1>{translate(TEXTS.app.notFound)}</h1>
      <Link className="button primary" to="/">
        {translate(TEXTS.app.goHome)}
      </Link>
    </main>
  );
}

export default NotFoundPage;
