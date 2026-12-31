import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { sendOrder } from "../api";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { countMeals } from "./CartPage";
import Receipt from "./Receipt";
import { describeMenu, formatPrice } from "./describeMenu";
import { calculateMenuTotal, calculateOrderTotal, toProductIds } from "./menu";
import { CART_PATH } from "./orderSteps";
import "./order.css";

function findFormError({ name, address }) {
  if (!name) return TEXTS.checkout.nameMissing;
  if (!address) return TEXTS.checkout.addressMissing;
  return null;
}

/** Texts of the form without the spaces around them. */
function readCustomer(form) {
  const entries = [...new FormData(form)].map(([field, value]) => [field, value.trim()]);
  return Object.fromEntries(entries);
}

function CheckoutForm({ total, onSubmit, isSending, error }) {
  const translate = useTranslate();
  const texts = TEXTS.checkout;
  return (
    <form className="checkout-form" onSubmit={onSubmit} noValidate>
      <p className="demo-notice">{translate(texts.demoNotice)}</p>
      <label>
        {translate(texts.name)}
        <input
          name="name"
          required
          maxLength="60"
          autoComplete="off"
          placeholder={translate(texts.namePlaceholder)}
        />
      </label>
      <label>
        {translate(texts.address)}
        <input
          name="address"
          required
          maxLength="120"
          autoComplete="off"
          placeholder={translate(texts.addressPlaceholder)}
        />
      </label>
      <label>
        {translate(texts.phone)}
        <input
          name="phone"
          type="tel"
          maxLength="25"
          autoComplete="off"
          placeholder={translate(texts.phonePlaceholder)}
        />
      </label>
      <label>
        {translate(texts.notes)}
        <textarea name="notes" maxLength="300" rows="3" placeholder={translate(texts.notesPlaceholder)} />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {translate(error)}
        </p>
      )}
      <button className="button primary wide" type="submit" disabled={isSending}>
        {isSending ? translate(texts.sending) : translate(texts.placeOrder, { total: formatPrice(total) })}
      </button>
    </form>
  );
}

function OrderSummary({ menus, total }) {
  const translate = useTranslate();
  return (
    <section className="order-summary">
      <h2>{translate(TEXTS.checkout.summary)}</h2>
      <ol>
        {menus.map((menu, index) => {
          const { burger, extras } = describeMenu(menu, translate);
          return (
            <li key={index}>
              <h3>
                <span>{translate(TEXTS.cart.meal, { number: index + 1 })}</span>
                <span>{formatPrice(calculateMenuTotal(menu))}</span>
              </h3>
              <p>🍔 {burger}</p>
              {extras && <p>+ {extras}</p>}
            </li>
          );
        })}
      </ol>
      <p className="menu-total">
        <span>{translate(TEXTS.checkout.total)}</span>
        <span>{formatPrice(total)}</span>
      </p>
    </section>
  );
}

function CheckoutPage({ menus, onOrderPlaced }) {
  const translate = useTranslate();
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(null);
  const [placedOrder, setPlacedOrder] = useState(null);

  async function placeOrder(event) {
    event.preventDefault();
    const customer = readCustomer(event.currentTarget);
    const formError = findFormError(customer);
    setError(formError);
    if (formError) return;
    setIsSending(true);
    try {
      const { order } = await sendOrder(menus.map(toProductIds));
      setPlacedOrder({ ...order, customer, menus });
      onOrderPlaced(); // Going back must not repeat the order.
    } catch (failure) {
      setError(TEXTS.errors[failure.code] ?? TEXTS.errors.unexpected);
    } finally {
      setIsSending(false);
    }
  }

  if (placedOrder) return <Receipt order={placedOrder} />;
  if (menus.length === 0) return <Navigate to={CART_PATH} replace />;

  const total = calculateOrderTotal(menus);
  return (
    <main className="page">
      <header className="page-header">
        <h1>{translate(TEXTS.checkout.title)}</h1>
        <p>
          {countMeals(menus, translate)} · {formatPrice(total)}
        </p>
      </header>
      <div className="checkout">
        <CheckoutForm total={total} onSubmit={placeOrder} isSending={isSending} error={error} />
        <OrderSummary menus={menus} total={total} />
      </div>
      <div className="page-actions">
        <Link className="button secondary" to={CART_PATH}>
          {translate(TEXTS.checkout.backToOrder)}
        </Link>
      </div>
    </main>
  );
}

export default CheckoutPage;
