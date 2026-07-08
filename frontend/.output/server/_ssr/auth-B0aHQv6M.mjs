import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-B0aHQv6M.js
var $$splitComponentImporter = () => import("./auth-BZZ543Gp.mjs");
var Route = createFileRoute("/auth")({
	validateSearch: (s) => ({ mode: s?.mode === "signup" ? "signup" : "signin" }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
