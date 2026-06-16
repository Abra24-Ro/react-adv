import { JSX} from "react";
import { ShoppingPage } from  "../02-component-patters/pages/ShoppingPage"

type JSXCOMPONENT = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  Component: React.LazyExoticComponent<() => JSX.Element> | JSXCOMPONENT;
  name: string;
}

export const router: Route[] = [
  {
    to: "/nolazy",
    path: "/nolazy",
    Component: ShoppingPage,
    name: "Shopping Page",
  },
];
