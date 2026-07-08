import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DOuXqma4.mjs";
import { t as requireAuth } from "./auth-middleware-u4E2cuVo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/roadmaps.functions-BLYL9-uw.js
var createRoadmap = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => {
	if (!data || typeof data.goal !== "string" || data.goal.trim().length < 3) throw new Error("Goal is required");
	return {
		goal: data.goal.trim(),
		level: data.level || "beginner",
		months: Number(data.months) || 3
	};
}).handler(createSsrRpc("037858952125083bdb82f6f14f291265e58e9764b7e590fc8de161229a8e2743"));
var listRoadmaps = createServerFn({ method: "GET" }).middleware([requireAuth]).handler(createSsrRpc("d678715980f92c17506565324c1a1aeff2598a1e875a7f69e5430f9640580894"));
var getRoadmap = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((data) => ({ id: String(data.id) })).handler(createSsrRpc("fe553487d375427650903b2a195d6d2defe480d1178992857a971c69825a0636"));
var toggleLesson = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	lessonId: String(data.lessonId)
})).handler(createSsrRpc("3fff749e691e19364e58da1a6ffe576c79d1364f919019ec9ed580fbe327fe85"));
createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	score: Number(data.score)
})).handler(createSsrRpc("842cf9d5da9fa06c9e200f011d44228d402deffbd71693269def837dd3274b9c"));
var deleteRoadmap = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({ id: String(data.id) })).handler(createSsrRpc("5843b6982804797ad594e385b20c0b35d238ec7ded49a8a553323e5ebab71d89"));
var getLessonContent = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	lessonId: String(data.lessonId),
	regen: Boolean(data.regen)
})).handler(createSsrRpc("a6ae6854fd021efb01580a680016e88defc903cbb291cd810b0d1c50ef5176f2"));
var saveLessonContent = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	lessonId: String(data.lessonId),
	content: String(data.content ?? "")
})).handler(createSsrRpc("39a37aed920993e1864cd330bf894636f0fea8ea1e0f2cbbd72b0957aa5aaf2c"));
var extendLessonContent = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => {
	const topic = String(data?.topic ?? "").trim();
	if (topic.length < 2) throw new Error("Please describe the topic to add.");
	return {
		id: String(data.id),
		moduleIndex: Number(data.moduleIndex),
		lessonId: String(data.lessonId),
		existing: String(data.existing ?? ""),
		topic
	};
}).handler(createSsrRpc("0a6c1469d9dda983f9724ea79ee2d3fde830fe67175dd217238f97f776f685a9"));
var suggestLessonVideos = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	lessonId: String(data.lessonId),
	article: String(data.article ?? "")
})).handler(createSsrRpc("de037f932023e677560171d36b0bd5109c426487e6d6959bd178d11835a11187"));
var generateModuleQuiz = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	count: Math.max(1, Math.min(40, Number(data.count) || 15))
})).handler(createSsrRpc("0657b1ecbbf88d26ad2d41af6e3b4758b93bc3f8698e3b9513809d1b714aa783"));
//#endregion
export { getLessonContent as a, saveLessonContent as c, generateModuleQuiz as i, suggestLessonVideos as l, deleteRoadmap as n, getRoadmap as o, extendLessonContent as r, listRoadmaps as s, createRoadmap as t, toggleLesson as u };
