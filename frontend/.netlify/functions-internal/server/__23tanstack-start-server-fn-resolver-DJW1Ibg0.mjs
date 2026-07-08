//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DJW1Ibg0.js
var manifest = {
	"037858952125083bdb82f6f14f291265e58e9764b7e590fc8de161229a8e2743": {
		functionName: "createRoadmap_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"0657b1ecbbf88d26ad2d41af6e3b4758b93bc3f8698e3b9513809d1b714aa783": {
		functionName: "generateModuleQuiz_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"0a6c1469d9dda983f9724ea79ee2d3fde830fe67175dd217238f97f776f685a9": {
		functionName: "extendLessonContent_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"0fc37e3dbf0dde3d7486e4f31687d1717a70c7bdd11476bd1d6334a82d87afeb": {
		functionName: "getSession_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-CqZjsheh.mjs")
	},
	"39a37aed920993e1864cd330bf894636f0fea8ea1e0f2cbbd72b0957aa5aaf2c": {
		functionName: "saveLessonContent_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"3cd710f4f2092a7142570072b52f90fde347373939866a0b28cc8b4add729142": {
		functionName: "signIn_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-CqZjsheh.mjs")
	},
	"3fff749e691e19364e58da1a6ffe576c79d1364f919019ec9ed580fbe327fe85": {
		functionName: "toggleLesson_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"41bcda8d3f0ef9e5ba7037252c972a295263c3e1c349f8e04bb80890695f3c8e": {
		functionName: "listThreads_createServerFn_handler",
		importer: () => import("./_ssr/chat.functions-C5emBTQo.mjs")
	},
	"4304cddda0612e201bf0ae2c9f97e6a4ace85ec0eba71448cb8cc428991aa1b8": {
		functionName: "signUp_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-CqZjsheh.mjs")
	},
	"5843b6982804797ad594e385b20c0b35d238ec7ded49a8a553323e5ebab71d89": {
		functionName: "deleteRoadmap_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"7b9c39f01ce4e996f6c4b9bd7b2b608597bda3fb230f145cf0110a3303f5c426": {
		functionName: "getThreadMessages_createServerFn_handler",
		importer: () => import("./_ssr/chat.functions-C5emBTQo.mjs")
	},
	"842cf9d5da9fa06c9e200f011d44228d402deffbd71693269def837dd3274b9c": {
		functionName: "saveQuizScore_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"962ec1b02c6ddb1e17656e5efe146d556c82f3e5f71d800170ac09f9b5ec12e6": {
		functionName: "deleteThread_createServerFn_handler",
		importer: () => import("./_ssr/chat.functions-C5emBTQo.mjs")
	},
	"a061e8f826dda49a01cafe1ca79437443d0bd306bfbe921d67740d8dad0c190c": {
		functionName: "signOut_createServerFn_handler",
		importer: () => import("./_ssr/auth.functions-CqZjsheh.mjs")
	},
	"a6ae6854fd021efb01580a680016e88defc903cbb291cd810b0d1c50ef5176f2": {
		functionName: "getLessonContent_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"d678715980f92c17506565324c1a1aeff2598a1e875a7f69e5430f9640580894": {
		functionName: "listRoadmaps_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"de037f932023e677560171d36b0bd5109c426487e6d6959bd178d11835a11187": {
		functionName: "suggestLessonVideos_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"f0cd782bdde5f22305b79c90772b9f23fdb394ed0ec7c6214241c1fa6effa75b": {
		functionName: "createThread_createServerFn_handler",
		importer: () => import("./_ssr/chat.functions-C5emBTQo.mjs")
	},
	"fe553487d375427650903b2a195d6d2defe480d1178992857a971c69825a0636": {
		functionName: "getRoadmap_createServerFn_handler",
		importer: () => import("./_ssr/roadmaps.functions-B7YTepAD.mjs")
	},
	"ff1cb86c1aa96fa7f5e3a2c0f5c5a4dad05803f8e89e38d6a6e5767dbe11d76a": {
		functionName: "renameThread_createServerFn_handler",
		importer: () => import("./_ssr/chat.functions-C5emBTQo.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
