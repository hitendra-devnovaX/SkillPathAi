import { a as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { l as Spinner, n as Button, o as ProgressBar, r as Card, s as ProgressRing, t as Badge } from "./ui-CkP8UC6C.mjs";
import { $ as ArrowLeft, K as Check, Q as ArrowRight, f as Share2, y as Play } from "../_libs/lucide-react.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { o as getRoadmap } from "./roadmaps.functions-BLYL9-uw.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Route } from "./roadmap._id.index-CulcNmFn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/roadmap._id.index-C-a6RYJh.js
var import_jsx_runtime = require_jsx_runtime();
function RoadmapPage() {
	const { id } = Route.useParams();
	const fetchOne = useServerFn(getRoadmap);
	const { data: r, isLoading } = useQuery({
		queryKey: ["roadmap", id],
		queryFn: () => fetchOne({ data: { id } })
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-[60vh] items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
	});
	if (!r) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-6 py-20 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif text-4xl",
				children: "Roadmap not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-[color:var(--color-muted-foreground)]",
				children: "It may have been deleted."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "accent",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/roadmaps",
					children: "Back to library"
				})
			})
		]
	});
	const modules = r.modules || [];
	const completed = new Set(r.completed_lessons || []);
	const total = modules.reduce((n, m) => n + (m.lessons?.length || 0), 0);
	const done = completed.size;
	const pct = total ? Math.round(done / total * 100) : 0;
	const nextIndex = modules.findIndex((m) => (m.lessons || []).some((l) => !completed.has(l.id)));
	const resumeIndex = nextIndex >= 0 ? nextIndex : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-6 lg:px-8 py-8 lg:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/roadmaps",
					className: "inline-flex items-center gap-1.5 text-sm text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Library"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "p-6 lg:p-8 mb-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 mb-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "accent",
										children: r.level || "Beginner"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										variant: "outline",
										children: [modules.length, " modules"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										variant: "outline",
										children: [total, " lessons"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-serif text-3xl lg:text-5xl leading-tight",
								children: r.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[color:var(--color-muted-foreground)]",
								children: r.goal
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 max-w-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-xs mb-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "uppercase tracking-wider text-[color:var(--color-muted-foreground)]",
										children: [
											done,
											"/",
											total,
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
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
							value: pct,
							size: 92,
							stroke: 7
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "accent",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/roadmap/$id/module/$index",
									params: {
										id: r.id,
										index: String(resumeIndex)
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }),
										" ",
										nextIndex >= 0 ? "Resume" : "Review"
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								"aria-label": "Share",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-3.5 w-3.5" }), " Share"]
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]",
					children: [
						"Pathway · ",
						modules.length,
						" modules"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center",
				children: [modules.map((m, i) => {
					const modDone = (m.lessons || []).filter((l) => completed.has(l.id)).length;
					const totalL = m.lessons?.length || 0;
					const isDone = totalL > 0 && modDone === totalL;
					const score = r.quiz_scores?.[i];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex w-full flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PathwayNode, {
							roadmapId: r.id,
							index: i,
							module: m,
							done: modDone,
							total: totalL,
							completed: isDone,
							score
						}), i < modules.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connector, { done: isDone })]
					}, i);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-[color:var(--color-border-strong)] text-[color:var(--color-muted-foreground)]",
						children: "★"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]",
						children: "Goal reached"
					})]
				})]
			})
		]
	});
}
function PathwayNode({ roadmapId, index, module, done, total, completed, score }) {
	const pct = total ? Math.round(done / total * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		whileHover: { y: -2 },
		className: "w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/roadmap/$id/module/$index",
			params: {
				id: roadmapId,
				index: String(index)
			},
			className: `group block w-full rounded-2xl border bg-white p-6 transition-all ${completed ? "border-emerald-400/60" : "border-[color:var(--color-border)] hover:border-[color:var(--color-accent)]/60 hover:shadow-[var(--shadow-md)]"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `grid h-12 w-12 shrink-0 place-items-center rounded-xl font-mono text-sm font-semibold ${completed ? "bg-emerald-600 text-white" : "bg-[color:var(--color-surface-2)] text-[color:var(--color-foreground)] group-hover:bg-[color:var(--color-accent)] group-hover:text-white"}`,
					children: completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-5 w-5" }) : String(index + 1).padStart(2, "0")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-muted-foreground)]",
								children: [
									"Module ",
									index + 1,
									module.duration ? ` · ${module.duration}` : ""
								]
							}), score != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "accent",
								children: [
									"Quiz ",
									score,
									"/",
									module.quiz?.length || 3
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-1.5 font-serif text-2xl leading-snug",
							children: module.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-[color:var(--color-muted-foreground)] line-clamp-2",
							children: module.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
									value: pct,
									className: "flex-1"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-[11px] text-[color:var(--color-muted-foreground)]",
									children: [
										done,
										"/",
										total
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 text-[color:var(--color-muted-foreground)] transition group-hover:translate-x-0.5 group-hover:text-[color:var(--color-accent)]" })
							]
						})
					]
				})]
			})
		})
	});
}
function Connector({ done }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "2",
		height: "48",
		className: "my-0",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "1",
			y1: "0",
			x2: "1",
			y2: "48",
			stroke: done ? "var(--color-accent)" : "var(--color-border-strong)",
			strokeWidth: "2",
			strokeDasharray: done ? "0" : "4 4"
		})
	});
}
//#endregion
export { RoadmapPage as component };
