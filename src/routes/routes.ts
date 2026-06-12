import { JSX, lazy } from "react";
// import { LazyPage3 } from "../01-lazyload";
import { NoLazy } from "../01-lazyload/pages/NoLazy";

type JSXCOMPONENT = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  Component: React.LazyExoticComponent<() => JSX.Element> | JSXCOMPONENT;
  name: string;
}

const LazyLayout = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyLayout" */ "../01-lazyload/layout/LazyLayout"
    ),
);

export const router: Route[] = [
  {
    to: "/lazyload", // sin wildcard ni slash final
    path: "/lazyload/*",
    Component: LazyLayout,
    name: "Dashboard",
  },

  {
    to: "/nolazy",
    path: "/nolazy",
    Component: NoLazy,
    name: "No lazy",
  },
];
