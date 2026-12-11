import { routeLinks } from "./Routes";

export const linksInterno = routeLinks
  .filter((i) => i.menu === "logged")
  .map((i) => ({
    name: i.name,
    link: i.path,
    logged: i.logged,
    internal: i.internal,
  }));

export const links = routeLinks
  .filter((i) => i.home === true)
  .map((i) => ({
    name: i.name,
    link: i.path,
    logged: i.logged,
    internal: i.internal,
    internal: i.home,
  }));
