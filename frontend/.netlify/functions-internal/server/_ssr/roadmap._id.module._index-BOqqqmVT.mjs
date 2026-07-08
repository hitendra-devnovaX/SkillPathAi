import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { i as Input, l as Spinner, n as Button, o as ProgressBar, r as Card, t as Badge } from "./ui-CkP8UC6C.mjs";
import { $ as ArrowLeft, E as Maximize, G as ChevronDown, I as Flag, K as Check, L as ExternalLink, Q as ArrowRight, U as ChevronUp, g as RefreshCw, h as Save, l as Sparkles, n as Youtube, p as Send, r as X } from "../_libs/lucide-react.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
import { a as getLessonContent, c as saveLessonContent, i as generateModuleQuiz, l as suggestLessonVideos, o as getRoadmap, r as extendLessonContent, u as toggleLesson } from "./roadmaps.functions-BLYL9-uw.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Route } from "./roadmap._id.module._index-Dlc9Rxj3.mjs";
import { t as remarkMath } from "../_libs/remark-math.mjs";
import { t as rehypeKatex } from "../_libs/rehype-katex.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/roadmap._id.module._index-BOqqqmVT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MarkdownArticle({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `article-prose max-w-none text-[15.5px] leading-[1.75] text-[color:var(--color-foreground)]/90 ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
			remarkPlugins: [remarkGfm, remarkMath],
			rehypePlugins: [rehypeKatex],
			components: {
				h1: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-serif text-3xl mt-8 mb-3",
					...p
				}),
				h2: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl mt-8 mb-3 pb-1 border-b border-[color:var(--color-border)]",
					...p
				}),
				h3: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-serif text-xl mt-6 mb-2",
					...p
				}),
				h4: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "font-semibold text-base mt-5 mb-2",
					...p
				}),
				p: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "my-4",
					...p
				}),
				ul: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "my-4 list-disc pl-6 space-y-1.5",
					...p
				}),
				ol: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "my-4 list-decimal pl-6 space-y-1.5",
					...p
				}),
				li: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "leading-relaxed",
					...p
				}),
				a: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "text-[color:var(--color-accent)] underline underline-offset-2 hover:opacity-80",
					target: "_blank",
					rel: "noreferrer",
					...p
				}),
				blockquote: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "my-5 border-l-4 border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)]/40 px-4 py-2 italic text-[color:var(--color-foreground)]/85",
					...p
				}),
				hr: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-8 border-[color:var(--color-border)]" }),
				table: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "my-5 overflow-x-auto rounded-lg border border-[color:var(--color-border)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
						className: "w-full text-sm border-collapse",
						...p
					})
				}),
				thead: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-[color:var(--color-surface-2)]",
					...p
				}),
				th: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "text-left font-semibold px-3 py-2 border-b border-[color:var(--color-border)]",
					...p
				}),
				td: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "px-3 py-2 border-b border-[color:var(--color-border)] align-top",
					...p
				}),
				code({ className, children, ...props }) {
					if (!/language-/.test(className || "")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "rounded bg-[color:var(--color-surface-2)] px-1.5 py-0.5 font-mono text-[0.88em] text-[color:var(--color-foreground)]",
						...props,
						children
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: `font-mono text-[13px] ${className || ""}`,
						...props,
						children
					});
				},
				pre: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "my-5 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-[13px] leading-relaxed text-slate-100",
					...p
				}),
				strong: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-semibold",
					...p
				}),
				em: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
					className: "italic",
					...p
				})
			},
			children
		})
	});
}
function ModuleLessons({ module, moduleIndex, roadmap, onChange }) {
	const toggle = useServerFn(toggleLesson);
	const fetchContent = useServerFn(getLessonContent);
	const saveContent = useServerFn(saveLessonContent);
	const extendContent = useServerFn(extendLessonContent);
	const fetchVideos = useServerFn(suggestLessonVideos);
	const done = new Set(roadmap.completed_lessons || []);
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const [contents, setContents] = (0, import_react.useState)({});
	const [fullScreenLesson, setFullScreenLesson] = (0, import_react.useState)(null);
	function patch(id, next) {
		setContents((c) => ({
			...c,
			[id]: {
				...c[id] || {},
				...next
			}
		}));
	}
	async function flip(lessonId) {
		await toggle({ data: {
			id: roadmap.id,
			lessonId
		} });
		onChange();
	}
	async function loadLesson(lesson, { regen = false } = {}) {
		patch(lesson.id, {
			loading: true,
			error: null
		});
		try {
			const { content, saved } = await fetchContent({ data: {
				id: roadmap.id,
				moduleIndex,
				lessonId: lesson.id,
				regen
			} });
			patch(lesson.id, {
				content,
				saved: !!saved,
				loading: false
			});
		} catch (err) {
			patch(lesson.id, {
				loading: false,
				error: err.message
			});
		}
	}
	async function openLesson(lesson) {
		const isOpen = expanded === lesson.id;
		setExpanded(isOpen ? null : lesson.id);
		if (isOpen) return;
		if (contents[lesson.id]?.content) return;
		if (lesson.content && lesson.content.trim()) {
			patch(lesson.id, {
				content: lesson.content,
				saved: true
			});
			return;
		}
		loadLesson(lesson);
	}
	async function save(lesson) {
		const body = contents[lesson.id]?.content;
		if (!body) return;
		patch(lesson.id, { saving: true });
		try {
			await saveContent({ data: {
				id: roadmap.id,
				moduleIndex,
				lessonId: lesson.id,
				content: body
			} });
			patch(lesson.id, {
				saving: false,
				saved: true
			});
			onChange?.();
		} catch (err) {
			patch(lesson.id, {
				saving: false,
				error: err.message
			});
		}
	}
	async function extend(lesson) {
		const state = contents[lesson.id] || {};
		const topic = (state.topic || "").trim();
		const body = state.content || lesson.content || "";
		if (!topic || !body) return;
		patch(lesson.id, {
			extending: true,
			error: null
		});
		try {
			const { addition } = await extendContent({ data: {
				id: roadmap.id,
				moduleIndex,
				lessonId: lesson.id,
				existing: body,
				topic
			} });
			const merged = `${body.trimEnd()}\n\n${addition.trim()}\n`;
			patch(lesson.id, {
				content: merged,
				extending: false,
				topic: "",
				saved: false
			});
		} catch (err) {
			patch(lesson.id, {
				extending: false,
				error: err.message
			});
		}
	}
	async function loadVideos(lesson) {
		const body = contents[lesson.id]?.content || lesson.content || "";
		patch(lesson.id, {
			videosLoading: true,
			videosError: null
		});
		try {
			const { videos } = await fetchVideos({ data: {
				id: roadmap.id,
				moduleIndex,
				lessonId: lesson.id,
				article: body
			} });
			patch(lesson.id, {
				videos,
				videosLoading: false
			});
		} catch (err) {
			patch(lesson.id, {
				videosLoading: false,
				videosError: err.message
			});
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
		className: "space-y-2",
		children: [(module.lessons || []).map((l, i) => {
			const isOpen = expanded === l.id;
			const isDone = done.has(l.id);
			const state = contents[l.id] || {};
			const body = state.content || l.content;
			const isPersisted = !!l.content;
			const canSave = !!body && !state.saved && !isPersisted;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: `rounded-xl border transition ${isDone ? "border-emerald-200 bg-emerald-50/30" : "border-[color:var(--color-border)] bg-white"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => flip(l.id),
						"aria-label": isDone ? "Mark incomplete" : "Mark complete",
						className: `mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border transition ${isDone ? "bg-[color:var(--color-accent)] border-[color:var(--color-accent)] text-white" : "border-[color:var(--color-border-strong)] hover:border-[color:var(--color-accent)]"}`,
						children: isDone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "h-3 w-3",
							strokeWidth: 3
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 flex items-center justify-between gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "flex-1 text-left min-w-0 py-1",
							onClick: () => openLesson(l),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-[15px] font-medium ${isDone ? "line-through text-[color:var(--color-muted-foreground)]" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-[color:var(--color-muted-foreground)] mr-2",
									children: String(i + 1).padStart(2, "0")
								}), l.title]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 pr-2",
							children: [isOpen && body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: (e) => {
									e.stopPropagation();
									setFullScreenLesson(l);
								},
								className: "p-1.5 hover:bg-[color:var(--color-surface-2)] rounded transition",
								title: "Read Fullscreen",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { className: "h-4 w-4 text-[color:var(--color-muted-foreground)] shrink-0" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => openLesson(l),
								className: "p-1.5 hover:bg-[color:var(--color-surface-2)] rounded transition",
								children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4 text-[color:var(--color-muted-foreground)] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 text-[color:var(--color-muted-foreground)] shrink-0" })
							})]
						})]
					})]
				}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-[color:var(--color-border)] px-5 py-5",
					children: [
						state.loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 rounded shimmer bg-[color:var(--color-surface-2)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 rounded shimmer bg-[color:var(--color-surface-2)] w-11/12" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 rounded shimmer bg-[color:var(--color-surface-2)] w-4/5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-2 text-[color:var(--color-muted-foreground)] text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}), " Writing this lesson…"]
								})
							]
						}),
						state.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 rounded-md border border-[color:var(--color-danger)]/30 bg-red-50 p-3 text-sm text-[color:var(--color-danger)]",
							children: state.error
						}),
						body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownArticle, { children: body }),
						body && !state.loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap items-center gap-2 border-t border-[color:var(--color-border)] pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => loadLesson(l, { regen: true }),
									disabled: state.loading,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), " Regenerate"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "accent",
									size: "sm",
									onClick: () => save(l),
									disabled: !canSave || state.saving,
									children: [state.saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3.5 w-3.5" }), state.saved || isPersisted ? "Saved" : "Save"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => loadVideos(l),
									disabled: state.videosLoading,
									children: [state.videosLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Youtube, { className: "h-3.5 w-3.5" }), state.videosLoading ? "Finding…" : state.videos ? "Refresh videos" : "Suggest videos"]
								}),
								(state.saved || isPersisted) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-[color:var(--color-muted-foreground)]",
									children: "Stored with your roadmap"
								})
							]
						}),
						state.videosError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 rounded-md border border-[color:var(--color-danger)]/30 bg-red-50 p-3 text-xs text-[color:var(--color-danger)]",
							children: state.videosError
						}),
						Array.isArray(state.videos) && state.videos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)]/40 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-muted-foreground)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Youtube, { className: "h-3.5 w-3.5 text-red-600" }), " Recommended videos"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-2",
									children: state.videos.map((v, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: v.url,
												target: "_blank",
												rel: "noreferrer",
												className: "inline-flex items-center gap-1 font-medium text-[color:var(--color-accent)] hover:underline",
												children: [v.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
											}),
											v.channel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-2 text-xs text-[color:var(--color-muted-foreground)]",
												children: ["· ", v.channel]
											}),
											v.why && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[color:var(--color-muted-foreground)]",
												children: v.why
											})
										]
									}, idx))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[11px] text-[color:var(--color-muted-foreground)]",
									children: "Links open a YouTube search for the suggested video."
								})
							]
						}),
						body && !state.loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								extend(l);
							},
							className: "mt-4 rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)]/40 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-muted-foreground)] mb-2",
									children: "Add a topic to this lesson"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: state.topic || "",
										onChange: (e) => patch(l.id, { topic: e.target.value }),
										placeholder: "e.g. explain gradient descent with an example",
										disabled: state.extending,
										className: "flex-1 h-10 rounded-lg border border-[color:var(--color-border)] bg-white px-3 text-sm placeholder:text-[color:var(--color-muted-foreground)] focus:border-[color:var(--color-accent)] focus:outline-none"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										variant: "accent",
										size: "sm",
										disabled: state.extending || !(state.topic || "").trim(),
										children: [state.extending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), state.extending ? "Extending…" : "Extend"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[11px] text-[color:var(--color-muted-foreground)]",
									children: "The rest of the article stays the same — a new section is appended. Click Save to keep it."
								})
							]
						})
					]
				})]
			}, l.id);
		}), fullScreenLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-[100] bg-white overflow-auto p-4 md:p-10 flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between items-center mb-8 max-w-4xl mx-auto w-full pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-bold text-[color:var(--color-foreground)] pr-4",
					children: fullScreenLesson.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setFullScreenLesson(null),
					className: "p-2 hover:bg-[color:var(--color-surface-2)] rounded-full transition flex-shrink-0",
					title: "Close Fullscreen",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6 text-[color:var(--color-muted-foreground)]" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-4xl mx-auto w-full pb-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownArticle, { children: contents[fullScreenLesson.id]?.content || fullScreenLesson.content })
			})]
		})]
	});
}
function ModuleQuiz({ module, moduleIndex, roadmap }) {
	const [answers, setAnswers] = (0, import_react.useState)({});
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const [quiz, setQuiz] = (0, import_react.useState)([]);
	const [count, setCount] = (0, import_react.useState)(15);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [isOpen, setIsOpen] = (0, import_react.useState)(true);
	const gen = useServerFn(generateModuleQuiz);
	async function generate() {
		setLoading(true);
		setError("");
		setSubmitted(false);
		setAnswers({});
		try {
			const n = Math.max(1, Math.min(40, Number(count) || 15));
			const { quiz: q } = await gen({ data: {
				id: roadmap.id,
				moduleIndex,
				count: n
			} });
			if (!q?.length) throw new Error("No questions returned");
			setQuiz(q);
		} catch (e) {
			setError(e.message || "Failed to generate quiz");
		} finally {
			setLoading(false);
		}
	}
	const score = quiz.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-6 lg:p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-4 flex-wrap cursor-pointer group select-none",
			onClick: () => setIsOpen(!isOpen),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]",
						children: "Checkpoint"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-serif text-2xl mt-1",
						children: "Module quiz"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[color:var(--color-muted-foreground)] mt-1",
						children: "Generate a custom quiz for this module. Default 15, max 40."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-2 hover:bg-[color:var(--color-surface-2)] rounded-full transition text-[color:var(--color-muted-foreground)]",
				children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-5 w-5" })
			})]
		}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 rounded-lg border border-dashed border-[color:var(--color-border)] p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[color:var(--color-accent)]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-medium",
						children: "Generate quiz"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 ml-auto",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-[color:var(--color-muted-foreground)]",
								children: "Questions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 1,
								max: 40,
								value: count,
								onChange: (e) => setCount(e.target.value),
								className: "!h-9 !w-20 !px-2 text-center"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "accent",
								size: "sm",
								onClick: generate,
								disabled: loading,
								children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), loading ? "Generating…" : quiz.length ? "Regenerate" : "Generate"]
							})
						]
					})
				]
			}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-[color:var(--color-danger)]",
				children: error
			})]
		}), quiz.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 space-y-6",
			children: [quiz.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[15px] font-medium",
				children: [
					i + 1,
					". ",
					q.q
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2.5 space-y-1.5",
				children: q.options.map((o, j) => {
					const picked = answers[i] === j;
					const correct = submitted && j === q.answer;
					const wrong = submitted && picked && j !== q.answer;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: `flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm transition ${correct ? "border-emerald-500 bg-emerald-50" : wrong ? "border-[color:var(--color-danger)] bg-red-50" : picked ? "border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)]" : "border-[color:var(--color-border)] hover:border-[color:var(--color-border-strong)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: `q${moduleIndex}-${i}`,
							checked: picked,
							onChange: () => !submitted && setAnswers({
								...answers,
								[i]: j
							}),
							className: "accent-[color:var(--color-accent)]"
						}), o]
					}, j);
				})
			})] }, i)), !submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "accent",
				onClick: () => setSubmitted(true),
				disabled: Object.keys(answers).length !== quiz.length,
				children: "Submit answers"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-[color:var(--color-muted-foreground)]",
				children: [
					"Scored ",
					score,
					"/",
					quiz.length
				]
			})]
		})] })]
	});
}
function ModulePage() {
	const { id, index } = Route.useParams();
	const navigate = useNavigate();
	const idx = parseInt(index, 10);
	const fetchOne = useServerFn(getRoadmap);
	const { data: r, isLoading, refetch } = useQuery({
		queryKey: ["roadmap", id],
		queryFn: () => fetchOne({ data: { id } })
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[60vh] items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
	});
	if (!r || !r.modules?.[idx]) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-6 py-20 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-serif text-4xl",
			children: "Module not found"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "accent",
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/roadmap/$id",
				params: { id },
				children: "Back to pathway"
			})
		})]
	});
	const modules = r.modules;
	const module = modules[idx];
	const completed = new Set(r.completed_lessons || []);
	const totalL = module.lessons?.length || 0;
	const doneL = (module.lessons || []).filter((l) => completed.has(l.id)).length;
	const pct = totalL ? Math.round(doneL / totalL * 100) : 0;
	const hasPrev = idx > 0;
	const hasNext = idx < modules.length - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.main, {
		initial: {
			opacity: 0,
			y: 8
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: { duration: .25 },
		className: "mx-auto max-w-3xl px-6 lg:px-8 py-8 lg:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/roadmap/$id",
					params: { id },
					className: "inline-flex items-center gap-1.5 text-sm text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back to pathway"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-[color:var(--color-muted-foreground)] truncate",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: r.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-2",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[color:var(--color-foreground)]",
							children: ["Module ", idx + 1]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "p-6 lg:p-8 mb-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "accent",
									children: [
										"Module ",
										idx + 1,
										" of ",
										modules.length
									]
								}), module.duration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: module.duration
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-serif text-3xl lg:text-4xl leading-tight",
								children: module.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[color:var(--color-muted-foreground)]",
								children: module.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 max-w-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-xs mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "uppercase tracking-wider text-[color:var(--color-muted-foreground)]",
										children: [
											doneL,
											"/",
											totalL,
											" lessons"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-medium",
										children: [pct, "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, { value: pct })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							disabled: !hasPrev,
							onClick: () => hasPrev && navigate({
								to: "/roadmap/$id/module/$index",
								params: {
									id,
									index: String(idx - 1)
								}
							}),
							"aria-label": "Previous module",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Prev"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							disabled: !hasNext,
							onClick: () => hasNext && navigate({
								to: "/roadmap/$id/module/$index",
								params: {
									id,
									index: String(idx + 1)
								}
							}),
							"aria-label": "Next module",
							children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]",
						children: ["Lessons · ", totalL]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleLessons, {
					module,
					moduleIndex: idx,
					roadmap: r,
					onChange: refetch
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mb-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleQuiz, {
					module,
					moduleIndex: idx,
					roadmap: r,
					onChange: refetch
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[color:var(--color-border)] pt-6",
				children: [hasPrev ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/roadmap/$id/module/$index",
						params: {
							id,
							index: String(idx - 1)
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Previous module"]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), hasNext ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/roadmap/$id/module/$index",
						params: {
							id,
							index: String(idx + 1)
						},
						children: ["Next module ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/roadmap/$id",
						params: { id },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-4 w-4" }), " Finish roadmap"]
					})
				})]
			})
		]
	});
}
//#endregion
export { ModulePage as component };
