import React, { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { fetchProducts } from "./api";
import { BASE_PATH } from "./basePath";
import LanguageSwitch from "./i18n/LanguageSwitch";
import { TEXTS } from "./i18n/texts";
import useTranslate from "./i18n/useTranslate";
import CartPage from "./order/CartPage";
import CheckoutPage from "./order/CheckoutPage";
import HomePage from "./order/HomePage";
import NotFoundPage from "./order/NotFoundPage";
import StepPage from "./order/StepPage";
import { createEmptyMenu } from "./order/menu";
import { CART_PATH, CHECKOUT_PATH, ORDER_STEPS } from "./order/orderSteps";
import { readSavedOrder, saveOrder } from "./order/savedOrder";
import "./fonts.css";
import "./App.css";

function LoadFailed({ onRetry }) {
  const translate = useTranslate();
  return (
    <main className="message" role="alert">
      <p>{translate(TEXTS.app.loadFailed)}</p>
      <button type="button" className="button primary" onClick={onRetry}>
        {translate(TEXTS.app.tryAgain)}
      </button>
    </main>
  );
}

function App() {
  const translate = useTranslate();
  const [products, setProducts] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [menus, setMenus] = useState([]);
  const [currentMenu, setCurrentMenu] = useState(createEmptyMenu);

  const loadProducts = useCallback(async () => {
    setHasFailed(false);
    try {
      const catalogue = await fetchProducts();
      const savedOrder = readSavedOrder(catalogue);
      setMenus(savedOrder.menus);
      setCurrentMenu(savedOrder.currentMenu);
      setProducts(catalogue);
    } catch {
      setHasFailed(true);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (products) saveOrder(menus, currentMenu);
  }, [products, menus, currentMenu]);

  useEffect(() => {
    document.title = translate(TEXTS.app.title);
  });

  const startNewMenu = () => setCurrentMenu(createEmptyMenu());
  const addCurrentMenu = () => {
    setMenus([...menus, currentMenu]);
    startNewMenu();
  };
  const clearOrder = () => {
    setMenus([]);
    startNewMenu();
  };

  function renderPages() {
    if (hasFailed) return <LoadFailed onRetry={loadProducts} />;
    if (!products) return <main className="message">{translate(TEXTS.app.loading)}</main>;
    return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        {ORDER_STEPS.map((step, stepIndex) => (
          <Route
            key={step.path}
            path={step.path}
            element={
              <StepPage
                stepIndex={stepIndex}
                products={products.filter((product) => product.type === step.productType)}
                menu={currentMenu}
                onMenuChange={setCurrentMenu}
                menuNumber={menus.length + 1}
                onFinish={addCurrentMenu}
              />
            }
          />
        ))}
        <Route
          path={CART_PATH}
          element={<CartPage menus={menus} onMenusChange={setMenus} onNewMenu={startNewMenu} />}
        />
        <Route path={CHECKOUT_PATH} element={<CheckoutPage menus={menus} onOrderPlaced={clearOrder} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    );
  }

  return (
    <BrowserRouter basename={BASE_PATH}>
      <div className="app-shell">
        <header className="app-header">
          <LanguageSwitch />
        </header>
        {renderPages()}
      </div>
    </BrowserRouter>
  );
}

export default App;
