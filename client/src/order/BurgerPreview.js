import React, { useEffect, useRef, useState } from "react";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { getProductName } from "./describeMenu";
import { BURGER_FILLINGS, EXTRAS, listProducts } from "./menu";

// The 3D code is only downloaded when a burger is going to be shown.
const loadBurgerScene = () => import(/* webpackChunkName: "burger-3d" */ "../burger3d/burgerScene");

/** Keeps the 3D scene in step with the menu. Returns the canvas and whether 3D is available. */
function useBurgerScene(menu) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const latestMenuRef = useRef(menu);
  const [isUnavailable, setIsUnavailable] = useState(false);

  useEffect(() => {
    let isMounted = true;
    loadBurgerScene()
      .then(({ mountBurger }) => {
        if (!isMounted) return;
        sceneRef.current = mountBurger(canvasRef.current);
        sceneRef.current.update(latestMenuRef.current);
      })
      .catch(() => isMounted && setIsUnavailable(true));
    return () => {
      isMounted = false;
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    latestMenuRef.current = menu;
    sceneRef.current?.update(menu);
  }, [menu]);

  return { canvasRef, isUnavailable };
}

function Tray({ products }) {
  const translate = useTranslate();
  return (
    <div className="tray">
      <h3>{translate(TEXTS.burger.servedWith)}</h3>
      <ul>
        {products.map((product) => {
          const name = getProductName(product, translate);
          return (
            <li key={product.id} title={name}>
              <span role="img" aria-label={name}>
                {product.emoji}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function BurgerPreview({ menu, title }) {
  const translate = useTranslate();
  const { canvasRef, isUnavailable } = useBurgerScene(menu);
  const ingredients = [menu.bread, ...listProducts(menu, BURGER_FILLINGS)]
    .filter(Boolean)
    .map((product) => getProductName(product, translate));
  const extras = listProducts(menu, EXTRAS);
  const hasIngredients = ingredients.length > 0;

  return (
    <section className="burger-preview">
      <h2>{title}</h2>
      {isUnavailable ? (
        <p className="burger-hint">{ingredients.join(" · ") || translate(TEXTS.burger.chooseIngredients)}</p>
      ) : (
        <>
          <canvas
            ref={canvasRef}
            className="burger-canvas"
            role="img"
            aria-label={translate(hasIngredients ? TEXTS.burger.pictureOf : TEXTS.burger.emptyBoard, {
              ingredients: ingredients.join(", "),
            })}
          />
          <p className="burger-hint">
            {translate(hasIngredients ? TEXTS.burger.dragHint : TEXTS.burger.emptyHint)}
          </p>
        </>
      )}
      {extras.length > 0 && <Tray products={extras} />}
    </section>
  );
}

/** Pictures of the burgers in the cart: an empty list while they load or if there is no WebGL. */
export function useBurgerPhotos(menus) {
  const [photos, setPhotos] = useState([]);
  useEffect(() => {
    if (!menus.length) return undefined;
    let isMounted = true;
    loadBurgerScene()
      .then(({ photographBurgers }) => isMounted && setPhotos(photographBurgers(menus)))
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [menus]);
  return photos;
}

export default BurgerPreview;
