import React from "react";
import { Link } from "react-router-dom";
import { getLocale } from "../i18n/language";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { describeMenu, formatPrice } from "./describeMenu";
import { calculateMenuTotal } from "./menu";
import "./Receipt.css";

const DELIVERY_MINUTES = 30;
const MILLISECONDS_PER_MINUTE = 60_000;

function formatDate(date) {
  return date.toLocaleString(getLocale(), { dateStyle: "short", timeStyle: "short" });
}

function formatTime(date) {
  return date.toLocaleTimeString(getLocale(), { hour: "2-digit", minute: "2-digit" });
}

function Receipt({ order }) {
  const translate = useTranslate();
  const texts = TEXTS.receipt;
  const createdAt = new Date(order.createdAt);
  const deliveryTime = new Date(createdAt.getTime() + DELIVERY_MINUTES * MILLISECONDS_PER_MINUTE);
  const { name, address, phone, notes } = order.customer;
  const details = [
    { label: texts.customer, value: name },
    { label: texts.address, value: address },
    { label: texts.phone, value: phone },
    { label: texts.date, value: formatDate(createdAt) },
    { label: texts.notes, value: notes },
  ].filter(({ value }) => value);

  return (
    <main className="receipt-page">
      <article className="receipt">
        <header className="receipt-header">
          <p>🍔 ComoSapiens</p>
          <h1>{translate(texts.orderNumber, { number: String(order.id).padStart(4, "0") })}</h1>
        </header>
        <dl className="receipt-details">
          {details.map(({ label, value }) => (
            <div key={label.en}>
              <dt>{translate(label)}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ol className="receipt-menus">
          {order.menus.map((menu, index) => {
            const { burger, extras } = describeMenu(menu, translate);
            return (
              <li key={index}>
                <h2>
                  <span>{translate(TEXTS.cart.meal, { number: index + 1 })}</span>
                  <span>{formatPrice(calculateMenuTotal(menu))}</span>
                </h2>
                <p>🍔 {burger}</p>
                {extras && <p className="receipt-extras">+ {extras}</p>}
              </li>
            );
          })}
        </ol>
        <p className="receipt-total">
          <span>{translate(TEXTS.checkout.total)}</span>
          <span>{formatPrice(order.total)}</span>
        </p>
        <p className="receipt-status">
          {translate(texts.registered)}
          <span>{translate(texts.estimatedDelivery, { time: formatTime(deliveryTime) })}</span>
        </p>
        <footer>{translate(texts.thanks)}</footer>
      </article>
      <div className="receipt-actions">
        <button type="button" className="button primary" onClick={() => window.print()}>
          {translate(texts.print)}
        </button>
        <Link className="button secondary" to="/">
          {translate(texts.newOrder)}
        </Link>
      </div>
    </main>
  );
}

export default Receipt;
