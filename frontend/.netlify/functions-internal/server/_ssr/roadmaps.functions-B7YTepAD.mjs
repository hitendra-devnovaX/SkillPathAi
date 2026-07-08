import { o as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
import { t as require_mongoose } from "../_libs/mongoose+mpath+mquery+sift.mjs";
import { t as requireAuth } from "./auth-middleware-u4E2cuVo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/roadmaps.functions-B7YTepAD.js
var import_mongoose = /* @__PURE__ */ __toESM(require_mongoose());
var roadmapSchema = new import_mongoose.default.Schema({
	goal: {
		type: String,
		required: true
	},
	level: {
		type: String,
		default: "beginner"
	},
	title: {
		type: String,
		required: true
	},
	modules: {
		type: import_mongoose.default.Schema.Types.Mixed,
		default: []
	},
	quiz_scores: {
		type: import_mongoose.default.Schema.Types.Mixed,
		default: {}
	},
	completed_lessons: {
		type: import_mongoose.default.Schema.Types.Mixed,
		default: []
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
var Roadmap = import_mongoose.default.models.Roadmap || import_mongoose.default.model("Roadmap", roadmapSchema);
var createRoadmap_createServerFn_handler = createServerRpc({
	id: "037858952125083bdb82f6f14f291265e58e9764b7e590fc8de161229a8e2743",
	name: "createRoadmap",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => createRoadmap.__executeServer(opts));
var createRoadmap = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => {
	if (!data || typeof data.goal !== "string" || data.goal.trim().length < 3) throw new Error("Goal is required");
	return {
		goal: data.goal.trim(),
		level: data.level || "beginner",
		months: Number(data.months) || 3
	};
}).handler(createRoadmap_createServerFn_handler, async ({ data, context }) => {
	const { generateRoadmap } = await import("./ai.server-CiGMNoKI.mjs");
	const ai = await generateRoadmap(data);
	const roadmap = await Roadmap.create({
		user_id: context.userId,
		title: ai.title || data.goal,
		goal: `${data.goal} — ${data.months} month${data.months > 1 ? "s" : ""}`,
		level: data.level,
		modules: ai.modules || []
	});
	return JSON.parse(JSON.stringify({
		...roadmap.toObject(),
		id: roadmap._id.toString()
	}));
});
var listRoadmaps_createServerFn_handler = createServerRpc({
	id: "d678715980f92c17506565324c1a1aeff2598a1e875a7f69e5430f9640580894",
	name: "listRoadmaps",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => listRoadmaps.__executeServer(opts));
var listRoadmaps = createServerFn({ method: "GET" }).middleware([requireAuth]).handler(listRoadmaps_createServerFn_handler, async ({ context }) => {
	return (await Roadmap.find({ user_id: context.userId }).select("id title goal level modules completed_lessons created_at").sort({ created_at: -1 })).map((r) => JSON.parse(JSON.stringify({
		...r.toObject(),
		id: r._id.toString()
	})));
});
var getRoadmap_createServerFn_handler = createServerRpc({
	id: "fe553487d375427650903b2a195d6d2defe480d1178992857a971c69825a0636",
	name: "getRoadmap",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => getRoadmap.__executeServer(opts));
var getRoadmap = createServerFn({ method: "GET" }).middleware([requireAuth]).validator((data) => ({ id: String(data.id) })).handler(getRoadmap_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	});
	if (!roadmap) throw new Error("Roadmap not found");
	return JSON.parse(JSON.stringify({
		...roadmap.toObject(),
		id: roadmap._id.toString()
	}));
});
var toggleLesson_createServerFn_handler = createServerRpc({
	id: "3fff749e691e19364e58da1a6ffe576c79d1364f919019ec9ed580fbe327fe85",
	name: "toggleLesson",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => toggleLesson.__executeServer(opts));
var toggleLesson = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	lessonId: String(data.lessonId)
})).handler(toggleLesson_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("completed_lessons");
	if (!roadmap) throw new Error("Roadmap not found");
	const done = new Set(roadmap.completed_lessons || []);
	done.has(data.lessonId) ? done.delete(data.lessonId) : done.add(data.lessonId);
	const completed = [...done];
	await Roadmap.updateOne({ _id: data.id }, { completed_lessons: completed });
	return completed;
});
var saveQuizScore_createServerFn_handler = createServerRpc({
	id: "842cf9d5da9fa06c9e200f011d44228d402deffbd71693269def837dd3274b9c",
	name: "saveQuizScore",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => saveQuizScore.__executeServer(opts));
var saveQuizScore = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	score: Number(data.score)
})).handler(saveQuizScore_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("quiz_scores");
	if (!roadmap) throw new Error("Roadmap not found");
	const scores = {
		...roadmap.quiz_scores || {},
		[data.moduleIndex]: data.score
	};
	await Roadmap.updateOne({ _id: data.id }, { quiz_scores: scores });
	return scores;
});
var deleteRoadmap_createServerFn_handler = createServerRpc({
	id: "5843b6982804797ad594e385b20c0b35d238ec7ded49a8a553323e5ebab71d89",
	name: "deleteRoadmap",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => deleteRoadmap.__executeServer(opts));
var deleteRoadmap = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({ id: String(data.id) })).handler(deleteRoadmap_createServerFn_handler, async ({ data, context }) => {
	await Roadmap.deleteOne({
		_id: data.id,
		user_id: context.userId
	});
	return { ok: true };
});
var getLessonContent_createServerFn_handler = createServerRpc({
	id: "a6ae6854fd021efb01580a680016e88defc903cbb291cd810b0d1c50ef5176f2",
	name: "getLessonContent",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => getLessonContent.__executeServer(opts));
var getLessonContent = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	lessonId: String(data.lessonId),
	regen: Boolean(data.regen)
})).handler(getLessonContent_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("goal level modules");
	if (!roadmap) throw new Error("Roadmap not found");
	const mod = (roadmap.modules || [])[data.moduleIndex];
	if (!mod) throw new Error("Module not found");
	const lesson = (mod.lessons || []).find((l) => l.id === data.lessonId);
	if (!lesson) throw new Error("Lesson not found");
	if (!data.regen && lesson.content && lesson.content.trim()) return {
		content: lesson.content,
		saved: true
	};
	const { generateLessonContent } = await import("./ai.server-CiGMNoKI.mjs");
	return {
		content: await generateLessonContent({
			goal: roadmap.goal,
			level: roadmap.level,
			moduleTitle: mod.title,
			lessonTitle: lesson.title
		}),
		saved: false
	};
});
var saveLessonContent_createServerFn_handler = createServerRpc({
	id: "39a37aed920993e1864cd330bf894636f0fea8ea1e0f2cbbd72b0957aa5aaf2c",
	name: "saveLessonContent",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => saveLessonContent.__executeServer(opts));
var saveLessonContent = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	lessonId: String(data.lessonId),
	content: String(data.content ?? "")
})).handler(saveLessonContent_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("modules");
	if (!roadmap) throw new Error("Roadmap not found");
	const modules = roadmap.modules || [];
	const mod = modules[data.moduleIndex];
	if (!mod) throw new Error("Module not found");
	const lesson = (mod.lessons || []).find((l) => l.id === data.lessonId);
	if (!lesson) throw new Error("Lesson not found");
	lesson.content = data.content;
	await Roadmap.updateOne({ _id: data.id }, { modules });
	return { ok: true };
});
var extendLessonContent_createServerFn_handler = createServerRpc({
	id: "0a6c1469d9dda983f9724ea79ee2d3fde830fe67175dd217238f97f776f685a9",
	name: "extendLessonContent",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => extendLessonContent.__executeServer(opts));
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
}).handler(extendLessonContent_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("goal level modules");
	if (!roadmap) throw new Error("Roadmap not found");
	const mod = (roadmap.modules || [])[data.moduleIndex];
	if (!mod) throw new Error("Module not found");
	const lesson = (mod.lessons || []).find((l) => l.id === data.lessonId);
	if (!lesson) throw new Error("Lesson not found");
	const { generateLessonExtension } = await import("./ai.server-CiGMNoKI.mjs");
	return { addition: await generateLessonExtension({
		goal: roadmap.goal,
		level: roadmap.level,
		moduleTitle: mod.title,
		lessonTitle: lesson.title,
		existing: data.existing || lesson.content || "",
		topic: data.topic
	}) };
});
var suggestLessonVideos_createServerFn_handler = createServerRpc({
	id: "de037f932023e677560171d36b0bd5109c426487e6d6959bd178d11835a11187",
	name: "suggestLessonVideos",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => suggestLessonVideos.__executeServer(opts));
var suggestLessonVideos = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	lessonId: String(data.lessonId),
	article: String(data.article ?? "")
})).handler(suggestLessonVideos_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("goal level modules");
	if (!roadmap) throw new Error("Roadmap not found");
	const mod = (roadmap.modules || [])[data.moduleIndex];
	if (!mod) throw new Error("Module not found");
	const lesson = (mod.lessons || []).find((l) => l.id === data.lessonId);
	if (!lesson) throw new Error("Lesson not found");
	const { generateLessonVideos } = await import("./ai.server-CiGMNoKI.mjs");
	return { videos: await generateLessonVideos({
		goal: roadmap.goal,
		level: roadmap.level,
		moduleTitle: mod.title,
		lessonTitle: lesson.title,
		article: data.article || lesson.content || ""
	}) };
});
var generateModuleQuiz_createServerFn_handler = createServerRpc({
	id: "0657b1ecbbf88d26ad2d41af6e3b4758b93bc3f8698e3b9513809d1b714aa783",
	name: "generateModuleQuiz",
	filename: "src/lib/roadmaps.functions.js"
}, (opts) => generateModuleQuiz.__executeServer(opts));
var generateModuleQuiz = createServerFn({ method: "POST" }).middleware([requireAuth]).validator((data) => ({
	id: String(data.id),
	moduleIndex: Number(data.moduleIndex),
	count: Math.max(1, Math.min(40, Number(data.count) || 15))
})).handler(generateModuleQuiz_createServerFn_handler, async ({ data, context }) => {
	const roadmap = await Roadmap.findOne({
		_id: data.id,
		user_id: context.userId
	}).select("goal level modules");
	if (!roadmap) throw new Error("Roadmap not found");
	const mod = (roadmap.modules || [])[data.moduleIndex];
	if (!mod) throw new Error("Module not found");
	const { generateModuleQuiz: gen } = await import("./ai.server-CiGMNoKI.mjs");
	return { quiz: await gen({
		goal: roadmap.goal,
		level: roadmap.level,
		moduleTitle: mod.title,
		moduleSummary: mod.summary,
		lessons: mod.lessons || [],
		count: data.count
	}) };
});
//#endregion
export { createRoadmap_createServerFn_handler, deleteRoadmap_createServerFn_handler, extendLessonContent_createServerFn_handler, generateModuleQuiz_createServerFn_handler, getLessonContent_createServerFn_handler, getRoadmap_createServerFn_handler, listRoadmaps_createServerFn_handler, saveLessonContent_createServerFn_handler, saveQuizScore_createServerFn_handler, suggestLessonVideos_createServerFn_handler, toggleLesson_createServerFn_handler };
