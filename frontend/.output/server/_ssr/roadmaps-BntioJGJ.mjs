import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as Segmented, l as Spinner, n as Button, o as ProgressBar, r as Card, s as ProgressRing, t as Badge } from "./ui-CkP8UC6C.mjs";
import { F as Grid3x3, M as List, Q as ArrowRight, l as Sparkles, m as Search, o as Trash2, v as Plus } from "../_libs/lucide-react.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { n as deleteRoadmap, s as listRoadmaps } from "./roadmaps.functions-BLYL9-uw.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/roadmaps-BntioJGJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RoadmapsPage() {
	const fetchList = useServerFn(listRoadmaps);
	const removeFn = useServerFn(deleteRoadmap);
	const { data, isLoading, refetch } = useQuery({
		queryKey: ["roadmaps"],
		queryFn: () => fetchList()
	});
	const [view, setView] = (0, import_react.useState)("grid");
	const [level, setLevel] = (0, import_react.useState)("all");
	const [sort, setSort] = (0, import_react.useState)("recent");
	const [q, setQ] = (0, import_react.useState)("");
	async function remove(id) {
		if (!confirm("Delete this roadmap?")) return;
		await removeFn({ data: { id } });
		refetch();
	}
	const items = (0, import_react.useMemo)(() => {
		let list = (data || []).map((r) => {
			const total = (r.modules || []).reduce((n, m) => n + (m.lessons?.length || 0), 0);
			const done = (r.completed_lessons || []).length;
			return {
				...r,
				total,
				done,
				pct: total ? Math.round(done / total * 100) : 0
			};
		});
		if (level !== "all") list = list.filter((r) => (r.level || "beginner").toLowerCase() === level);
		if (q) list = list.filter((r) => r.title?.toLowerCase().includes(q.toLowerCase()));
		if (sort === "progress") list.sort((a, b) => b.pct - a.pct);
		else if (sort === "az") list.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
		return list;
	}, [
		data,
		level,
		sort,
		q
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-6 lg:px-10 py-8 lg:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-4 mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]",
						children: "Library"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-serif text-4xl lg:text-5xl",
						children: "My Roadmaps"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-[color:var(--color-muted-foreground)]",
						children: [
							data?.length ?? 0,
							" saved · ",
							items.length,
							" shown"
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/generate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), " New roadmap"]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-3 mb-6 flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[220px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[color:var(--color-muted-foreground)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search roadmaps…",
							className: "w-full h-10 rounded-lg border border-[color:var(--color-border)] bg-white pl-10 pr-3 text-sm placeholder:text-[color:var(--color-muted-foreground)] focus:border-[color:var(--color-accent)]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
						value: level,
						onChange: setLevel,
						options: [
							{
								value: "all",
								label: "All"
							},
							{
								value: "beginner",
								label: "Beginner"
							},
							{
								value: "intermediate",
								label: "Intermediate"
							},
							{
								value: "advanced",
								label: "Advanced"
							}
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
						value: sort,
						onChange: setSort,
						options: [
							{
								value: "recent",
								label: "Recent"
							},
							{
								value: "progress",
								label: "Progress"
							},
							{
								value: "az",
								label: "A–Z"
							}
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-1 rounded-lg border border-[color:var(--color-border)] p-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setView("grid"),
							"aria-label": "Grid view",
							className: `grid h-8 w-8 place-items-center rounded-md transition ${view === "grid" ? "bg-[color:var(--color-foreground)] text-white" : "text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-surface-2)]"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid3x3, { className: "h-3.5 w-3.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setView("list"),
							"aria-label": "List view",
							className: `grid h-8 w-8 place-items-center rounded-md transition ${view === "list" ? "bg-[color:var(--color-foreground)] text-white" : "text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-surface-2)]"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "h-3.5 w-3.5" })
						})]
					})
				]
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "p-16 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
			}) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { hasAny: (data?.length ?? 0) > 0 }) : view === "grid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
				children: items.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						y: 8
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .28,
						delay: i * .03
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoadmapCard, {
						r,
						onDelete: () => remove(r.id)
					})
				}, r.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl border border-[color:var(--color-border)] bg-white overflow-hidden",
				children: items.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoadmapRow, {
					r,
					onDelete: () => remove(r.id)
				}, r.id))
			})
		]
	});
}
function RoadmapCard({ r, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "group overflow-hidden flex flex-col h-full hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0",
					style: { background: "linear-gradient(135deg, #3730a3 0%, #818cf8 55%, #e0e7ff 100%)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 opacity-30",
					style: { backgroundImage: "radial-gradient(circle at 20% 40%, rgba(255,255,255,0.6), transparent 40%)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-3 left-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						className: "!bg-white/90",
						children: r.level || "Beginner"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute -bottom-6 right-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
						value: r.pct,
						size: 56,
						stroke: 5
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-5 pt-8 flex flex-col gap-3 flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/roadmap/$id",
					params: { id: r.id },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-serif text-xl leading-snug line-clamp-2 group-hover:text-[color:var(--color-accent)] transition",
						children: r.title
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-[color:var(--color-muted-foreground)]",
					children: [
						r.done,
						"/",
						r.total,
						" lessons · ",
						r.modules?.length || 0,
						" modules"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, { value: r.pct })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/roadmap/$id",
						params: { id: r.id },
						className: "inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[color:var(--color-foreground)] text-white text-xs font-medium hover:opacity-90 transition",
						children: ["Open ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onDelete,
						"aria-label": "Delete",
						className: "ml-auto grid h-9 w-9 place-items-center rounded-lg text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-danger)] hover:bg-[color:var(--color-surface-2)] transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
					})]
				})
			]
		})]
	});
}
function RoadmapRow({ r, onDelete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group flex flex-col md:flex-row md:items-center gap-4 px-5 md:px-6 py-5 border-b border-[color:var(--color-border)] last:border-b-0 hover:bg-[color:var(--color-surface-2)]/50 transition",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 mb-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "accent",
					children: r.level || "Beginner"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[10px] font-mono uppercase tracking-wider text-[color:var(--color-muted-foreground)]",
					children: [r.modules?.length || 0, " modules"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/roadmap/$id",
				params: { id: r.id },
				className: "block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-serif text-lg leading-tight truncate group-hover:text-[color:var(--color-accent)] transition",
					children: r.title
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-6 md:gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-[11px] mb-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "uppercase tracking-wider text-[color:var(--color-muted-foreground)]",
						children: "Progress"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono font-medium",
						children: [r.pct, "%"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, { value: r.pct })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/roadmap/$id",
					params: { id: r.id },
					className: "inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[color:var(--color-foreground)] text-white text-xs font-medium hover:opacity-90 transition",
					children: ["Open ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onDelete,
					"aria-label": "Delete",
					className: "grid h-9 w-9 place-items-center rounded-lg border border-[color:var(--color-border)] text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-danger)] hover:border-[color:var(--color-danger)] transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
				})]
			})]
		})]
	});
}
function EmptyState({ hasAny }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "mx-auto mb-6 h-20 w-20 rounded-2xl grid place-items-center",
				style: { background: "linear-gradient(135deg, #e0e7ff, #818cf8)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
					className: "h-8 w-8 text-[color:var(--color-accent-hover)]",
					strokeWidth: 1.75
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-3xl",
				children: hasAny ? "No matches." : "Nothing here yet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-[color:var(--color-muted-foreground)]",
				children: hasAny ? "Try clearing filters." : "Start with a goal — any goal."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "accent",
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/generate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Create roadmap"]
					})
				})
			})
		]
	});
}
//#endregion
export { RoadmapsPage as component };
