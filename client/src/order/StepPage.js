import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import BurgerPreview from "./BurgerPreview";
import { formatPrice, getProductName } from "./describeMenu";
import { calculateMenuTotal, countProduct, findMissingPart, removeLastOf, toggleProduct } from "./menu";
import { CART_PATH, ORDER_STEPS, PATH_TO_FIX } from "./orderSteps";
import "./order.css";

const MISSING_PART_TEXTS = { bread: TEXTS.step.missingBread, filling: TEXTS.step.missingFilling };

function ProductCard({ product, amount, isRepeatable, onChoose, onRemove }) {
  const translate = useTranslate();
  const name = getProductName(product, translate);
  return (
    <li className="product">
      <button
        type="button"
        className={amount > 0 ? "product-card selected" : "product-card"}
        aria-pressed={amount > 0}
        onClick={onChoose}
      >
        {amount > 0 && <span className="product-badge">{isRepeatable ? `×${amount}` : "✓"}</span>}
        <span className="product-emoji" aria-hidden="true">
          {product.emoji}
        </span>
        <span className="product-name">{name}</span>
        <span className="product-price">{formatPrice(product.price)}</span>
      </button>
      {isRepeatable && amount > 0 && (
        <button
          type="button"
          className="product-remove"
          onClick={onRemove}
          aria-label={translate(TEXTS.step.removeOne, { product: name })}
        >
          −
        </button>
      )}
    </li>
  );
}

function StepPage({ stepIndex, products, menu, onMenuChange, menuNumber, onFinish }) {
  const translate = useTranslate();
  const navigate = useNavigate();
  const step = ORDER_STEPS[stepIndex];
  const isLastStep = stepIndex === ORDER_STEPS.length - 1;
  const missingPart = isLastStep ? findMissingPart(menu) : null;
  const previousPath = ORDER_STEPS[stepIndex - 1]?.path ?? "/";
  const nextPath = ORDER_STEPS[stepIndex + 1]?.path ?? CART_PATH;
  const burgerTitle = menuNumber > 1 ? TEXTS.burger.numbered : TEXTS.burger.yours;

  function getNextButtonText() {
    if (missingPart) return MISSING_PART_TEXTS[missingPart];
    return isLastStep ? TEXTS.step.addToOrder : TEXTS.step.next;
  }

  function goToNextStep() {
    if (missingPart) {
      navigate(PATH_TO_FIX[missingPart]);
      return;
    }
    if (isLastStep) onFinish();
    navigate(nextPath);
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>{translate(TEXTS.stepTitles[step.field])}</h1>
        <p>
          {menuNumber > 1 && (
            <span className="badge">{translate(TEXTS.burger.numbered, { number: menuNumber })}</span>
          )}
          {step.limit && translate(TEXTS.step.chosen, { count: menu[step.field].length, limit: step.limit })}
        </p>
      </header>

      <div className="step-layout">
        <ul className="products">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              amount={countProduct(menu, step.field, product)}
              isRepeatable={Boolean(step.limit)}
              onChoose={() => onMenuChange(toggleProduct(menu, step, product))}
              onRemove={() => onMenuChange(removeLastOf(menu, step.field, product))}
            />
          ))}
        </ul>
        <aside className="step-preview">
          <BurgerPreview menu={menu} title={translate(burgerTitle, { number: menuNumber })} />
        </aside>
      </div>

      <div className="page-actions">
        <Link className="button secondary" to={previousPath}>
          {translate(TEXTS.step.back)}
        </Link>
        <p className="running-total">
          {translate(TEXTS.step.menuPrice)} <strong>{formatPrice(calculateMenuTotal(menu))}</strong>
        </p>
        <button type="button" className="button primary" onClick={goToNextStep}>
          {translate(getNextButtonText())}
        </button>
      </div>
    </main>
  );
}

export default StepPage;
