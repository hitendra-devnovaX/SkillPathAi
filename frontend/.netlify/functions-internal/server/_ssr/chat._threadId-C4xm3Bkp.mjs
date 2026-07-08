import { m as createFileRoute, p as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DOuXqma4.mjs";
import { t as requireAuth } from "./auth-middleware-u4E2cuVo.mjs";
import { At as stringType, kt as objectType } from "../_libs/@ai-sdk/gateway+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat._threadId-C4xm3Bkp.js
var listThreads = createServerFn({ method: "GET" }).middleware([requireAuth]).handler(createSsrRpc("41bcda8d3f0ef9e5ba7037252c972a295263c3e1c349f8e04bb80890695f3c8e"));
var createThread = createServerFn({ method: "POST" }).middleware([requireAuth]).handler(createSsrRpc("f0cd782bdde5f22305b79c90772b9f23fdb394ed0ec7c6214241c1fa6effa75b"));
var deleteThread = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((d) => objectType({ id: stringType() }).parse(d)).handler(createSsrRpc("962ec1b02c6ddb1e17656e5efe146d556c82f3e5f71d800170ac09f9b5ec12e6"));
createServerFn({ method: "POST" }).middleware([requireAuth]).inputValidator((d) => objectType({
	id: stringType(),
	title: stringType().min(1).max(120)
}).parse(d)).handler(createSsrRpc("ff1cb86c1aa96fa7f5e3a2c0f5c5a4dad05803f8e89e38d6a6e5767dbe11d76a"));
var getThreadMessages = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((d) => objectType({ threadId: stringType() }).parse(d)).handler(createSsrRpc("7b9c39f01ce4e996f6c4b9bd7b2b608597bda3fb230f145cf0110a3303f5c426"));
var $$splitErrorComponentImporter = () => import("./chat._threadId-BpuDwnsU.mjs");
var $$splitComponentImporter = () => import("./chat._threadId-CTVJ3vLX.mjs");
var Route = createFileRoute("/_authenticated/chat/$threadId")({
	loader: async ({ params }) => {
		const [threads, messages] = await Promise.all([listThreads(), getThreadMessages({ data: { threadId: params.threadId } })]);
		return {
			threads,
			initialMessages: messages
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent")
});
//#endregion
export { listThreads as i, createThread as n, deleteThread as r, Route as t };
