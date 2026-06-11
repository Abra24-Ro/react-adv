import { JSX, lazy } from "react";
import { LazyPage3 } from "../01-lazyload";

type JSXCOMPONENT = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  Component: React.LazyExoticComponent<() => JSX.Element> | JSXCOMPONENT;
  name: string;
}

const Lazy1 = lazy(
  () =>
    import(
      /* webpackChunkName: "lazy-page-1" */ "../01-lazyload/pages/LazyPage"
    ),
);

const Lazy2 = lazy(
  () =>
    import(
      /* webpackChunkName: "lazy-page-2" */ "../01-lazyload/pages/LazyPage2"
    ),
);

export const router: Route[] = [
  {
    to: "/lazy1",
    path: "/lazy1",
    Component: Lazy1,
    name: "Lazy-1",
  },
  {
    to: "/lazy2",
    path: "/lazy2",
    Component: Lazy2,
    name: "Lazy-2",
  },
  {
    to: "/lazy3",
    path: "/lazy3",
    Component: LazyPage3,
    name: "Lazy-3",
  },
];
