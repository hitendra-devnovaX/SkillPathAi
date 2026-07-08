import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
import { t as requireAuth } from "./auth-middleware-u4E2cuVo.mjs";
import { At as stringType, kt as objectType } from "../_libs/@ai-sdk/gateway+[...].mjs";
import { n as ChatThread, t as ChatMessage } from "./ChatMessage-BvEa1GkU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat.functions-C5emBTQo.js
var listThreads_createServerFn_handler = createServerRpc({
	id: "41bcda8d3f0ef9e5ba7037252c972a295263c3e1c349f8e04bb80890695f3c8e",
	name: "listThreads",
	filename: "src/lib/chat.functions.js"
}, (opts) => listThreads.__executeServer(opts));
var listThreads = createServerFn({ method: "GET" }).middleware([requireAuth]).handler(listThreads_createServerFn_handler, async ({ context }) => {
	return (await ChatThread.find({ user_id: context.userId }).select("title updated_at").sort({ updated_at: -1 })).map((t) => ({
		id: t._id.toString(),
		title: t.title,
		updated_at: t.updated_at
	}));
});
var createThread_createServerFn_handler = createServerRpc({
	id: "f0cd782bdde5f22305b79c90772b9f23fdb394ed0ec7c6214241c1fa6effa75b",
	name: "createThread",
	filename: "src/lib/chat.functions.js"
}, (opts) => createThread.__executeServer(opts));
var createThread = createServerFn({ method: "POST" }).middleware([requireAuth]).handler(createThread_createServerFn_handler, async ({ context }) => {
	const thread = await ChatThread.create({
		user_id: context.userId,
		title: "New chat"
	});
	return {
		id: thread._id.toString(),
		title: thread.title,
		updated_at: thread.updated_at
	};
});
var deleteThread_createServerFn_handler = createServerRpc({
	id: "962ec1b02c6ddb1e17656e5efe146d556c82f3e5f71d800170ac09f9b5ec12e6",
	name: "deleteThread",
	filename: "src/lib/chat.functions.js"
}, (opts) => deleteThread.__executeServer(opts));
var deleteThread = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((d) => objectType({ id: stringType() }).parse(d)).handler(deleteThread_createServerFn_handler, async ({ data, context }) => {
	await ChatThread.deleteOne({
		_id: data.id,
		user_id: context.userId
	});
	await ChatMessage.deleteMany({ thread_id: data.id });
	return { ok: true };
});
var renameThread_createServerFn_handler = createServerRpc({
	id: "ff1cb86c1aa96fa7f5e3a2c0f5c5a4dad05803f8e89e38d6a6e5767dbe11d76a",
	name: "renameThread",
	filename: "src/lib/chat.functions.js"
}, (opts) => renameThread.__executeServer(opts));
var renameThread = createServerFn({ method: "POST" }).middleware([requireAuth]).inputValidator((d) => objectType({
	id: stringType(),
	title: stringType().min(1).max(120)
}).parse(d)).handler(renameThread_createServerFn_handler, async ({ data, context }) => {
	await ChatThread.updateOne({
		_id: data.id,
		user_id: context.userId
	}, { title: data.title });
	return { ok: true };
});
var getThreadMessages_createServerFn_handler = createServerRpc({
	id: "7b9c39f01ce4e996f6c4b9bd7b2b608597bda3fb230f145cf0110a3303f5c426",
	name: "getThreadMessages",
	filename: "src/lib/chat.functions.js"
}, (opts) => getThreadMessages.__executeServer(opts));
var getThreadMessages = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((d) => objectType({ threadId: stringType() }).parse(d)).handler(getThreadMessages_createServerFn_handler, async ({ data, context }) => {
	return (await ChatMessage.find({ thread_id: data.threadId }).select("role content created_at").sort({ created_at: 1 })).map((m) => ({
		id: m._id.toString(),
		role: m.role,
		parts: [{
			type: "text",
			text: m.content
		}]
	}));
});
//#endregion
export { createThread_createServerFn_handler, deleteThread_createServerFn_handler, getThreadMessages_createServerFn_handler, listThreads_createServerFn_handler, renameThread_createServerFn_handler };
