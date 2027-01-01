import React from "react";
import { Link } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useBurgerPhotos } from "./BurgerPreview";
import { describeMenu, formatPrice } from "./describeMenu";
import { calculateMenuTotal, calculateOrderTotal } from "./menu";
import { CHECKOUT_PATH, FIRST_STEP_PATH } from "./orderSteps";
import "./order.css";

export function countMeals(menus, translate) {
  return translate(menus.length === 1 ? TEXTS.cart.oneMeal : TEXTS.cart.manyMeals, { count: menus.length });
}

function MenuCard({ menu, number, photo, onRemove }) {
  const translate = useTranslate();
  const { burger, extras } = describeMenu(menu, translate);
  return (
    <li className="menu-card">
      <header>
        <h2>{translate(TEXTS.cart.meal, { number })}</h2>
        <button
          type="button"
          className="menu-remove"
          onClick={onRemove}
          aria-label={translate(TEXTS.cart.removeMeal, { number })}
        >
          ✕
        </button>
      </header>
      {photo && <img className="burger-photo" src={photo} alt="" width="190" height="190" />}
      <p className="menu-description">🍔 {burger}</p>
      {extras && <p className="menu-extras">+ {extras}</p>}
      <p className="menu-total">
        <span>{translate(TEXTS.cart.subtotal)}</span>
        <span>{formatPrice(calculateMenuTotal(menu))}</span>
      </p>
    </li>
  );
}

function EmptyCart({ onNewMenu }) {
  const translate = useTranslate();
  return (
    <div className="empty-cart">
      <p>{translate(TEXTS.cart.empty)}</p>
      <Link className="button primary" to={FIRST_STEP_PATH} onClick={onNewMenu}>
        {translate(TEXTS.cart.build)}
      </Link>
    </div>
  );
}

function CartPage({ menus, onMenusChange, onNewMenu }) {
  const translate = useTranslate();
  const photos = useBurgerPhotos(menus);
  const removeMenu = (position) => onMenusChange(menus.filter((_, index) => index !== position));

  return (
    <main className="page">
      <header className="page-header">
        <h1>{translate(menus.length > 1 ? TEXTS.cart.manyBurgers : TEXTS.cart.oneBurger)}</h1>
        <p>{countMeals(menus, translate)}</p>
      </header>
      {menus.length === 0 ? (
        <EmptyCart onNewMenu={onNewMenu} />
      ) : (
        <>
          <ul className="menu-cards">
            {menus.map((menu, index) => (
              <MenuCard
                key={index}
                menu={menu}
                number={index + 1}
                photo={photos[index]}
                onRemove={() => removeMenu(index)}
              />
            ))}
          </ul>
          <div className="page-actions">
            <p className="cart-total">
              {translate(TEXTS.cart.total)} <strong>{formatPrice(calculateOrderTotal(menus))}</strong>
            </p>
            <div className="button-group">
              <Link className="button secondary" to={FIRST_STEP_PATH} onClick={onNewMenu}>
                {translate(TEXTS.cart.addAnother)}
              </Link>
              <Link className="button primary" to={CHECKOUT_PATH}>
                {translate(TEXTS.cart.checkout)}
              </Link>
            </div>
          </div>
        </>
      )}
    </main>
  );
}

export default CartPage;
