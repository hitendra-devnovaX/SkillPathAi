import { a as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat._threadId-BpuDwnsU.js
var import_jsx_runtime = require_jsx_runtime();
var SplitErrorComponent = ({ error }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "p-8 text-sm text-red-600",
	children: ["Chat failed to load: ", String(error?.message ?? error)]
});
//#endregion
export { SplitErrorComponent as errorComponent };
