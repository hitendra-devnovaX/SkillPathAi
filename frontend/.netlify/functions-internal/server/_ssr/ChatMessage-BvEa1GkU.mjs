import { o as __toESM } from "../_runtime.mjs";
import { t as require_mongoose } from "../_libs/mongoose+mpath+mquery+sift.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ChatMessage-BvEa1GkU.js
var import_mongoose = /* @__PURE__ */ __toESM(require_mongoose());
var chatThreadSchema = new import_mongoose.default.Schema({
	title: {
		type: String,
		required: true
	},
	user_id: {
		type: import_mongoose.default.Schema.Types.ObjectId,
		ref: "User",
		required: true
	}
}, { timestamps: {
	createdAt: "created_at",
	updatedAt: "updated_at"
} });
var ChatThread = import_mongoose.default.models.ChatThread || import_mongoose.default.model("ChatThread", chatThreadSchema);
var chatMessageSchema = new import_mongoose.default.Schema({
	role: {
		type: String,
		required: true
	},
	content: {
		type: String,
		required: true
	},
	thread_id: {
		type: import_mongoose.default.Schema.Types.ObjectId,
		ref: "ChatThread",
		required: true
	},
	user_id: {
		type: import_mongoose.default.Schema.Types.ObjectId,
		ref: "User",
		required: true
	}
}, { timestamps: {
	createdAt: "created_at",
	updatedAt: "updated_at"
} });
var ChatMessage = import_mongoose.default.models.ChatMessage || import_mongoose.default.model("ChatMessage", chatMessageSchema);
//#endregion
export { ChatThread as n, ChatMessage as t };
