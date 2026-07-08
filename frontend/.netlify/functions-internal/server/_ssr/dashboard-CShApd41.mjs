import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { g as Link, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { l as Spinner, n as Button, o as ProgressBar, r as Card, s as ProgressRing, t as Badge, u as StatCard } from "./ui-CkP8UC6C.mjs";
import { P as Layers, Q as ArrowRight, V as Clock, X as BookOpen, a as TrendingUp, l as Sparkles, o as Trash2, s as Target, v as Plus } from "../_libs/lucide-react.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as Route } from "./dashboard-BSd3sjkr.mjs";
import { n as deleteRoadmap, s as listRoadmaps } from "./roadmaps.functions-BLYL9-uw.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-CShApd41.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function stats(roadmaps) {
	const list = roadmaps || [];
	const totals = list.reduce((acc, r) => {
		const total = (r.modules || []).reduce((n, m) => n + (m.lessons?.length || 0), 0);
		const done = (r.completed_lessons || []).length;
		acc.total += total;
		acc.done += done;
		return acc;
	}, {
		total: 0,
		done: 0
	});
	const pct = totals.total ? Math.round(totals.done / totals.total * 100) : 0;
	const active = list[0];
	const activeTotal = active ? (active.modules || []).reduce((n, m) => n + (m.lessons?.length || 0), 0) : 0;
	const activeDone = active ? (active.completed_lessons || []).length : 0;
	const activePct = activeTotal ? Math.round(activeDone / activeTotal * 100) : 0;
	return {
		pct,
		total: totals.total,
		done: totals.done,
		active,
		activeTotal,
		activeDone,
		activePct
	};
}
function Dashboard() {
	const fetchList = useServerFn(listRoadmaps);
	const del = useServerFn(deleteRoadmap);
	const router = useRouter();
	const [firstName, setFirstName] = (0, import_react.useState)("there");
	const { data, isLoading } = useQuery({
		queryKey: ["roadmaps"],
		queryFn: () => fetchList()
	});
	const { user } = Route.useRouteContext();
	(0, import_react.useEffect)(() => {
		const email = user?.email || "";
		const name = email ? email.split("@")[0] : "there";
		setFirstName(name.split(/[.\s]/)[0].replace(/^./, (c) => c.toUpperCase()));
	}, [user]);
	async function remove(id) {
		if (!confirm("Delete this roadmap?")) return;
		await del({ data: { id } });
		router.invalidate();
	}
	const s = stats(data);
	const goalLabel = s.active?.goal?.split("—")[0]?.trim() || "Set your first goal";
	const spark = (0, import_react.useMemo)(() => {
		const base = Math.max(1, s.done);
		return Array.from({ length: 7 }, (_, i) => Math.max(0, Math.round(Math.sin(i / 1.3) * (base / 3) + base / 2 + i)));
	}, [s.done]);
	const recent = (data || []).slice(0, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
				initial: {
					opacity: 0,
					y: 8
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: .4 },
				className: "relative overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-white p-5 sm:p-8 lg:p-10 mb-8 shadow-[var(--shadow-sm)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl",
					style: { background: "radial-gradient(circle, #e0e7ff, transparent 70%)" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" }), (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, { weekday: "long" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight",
							children: [
								"Welcome back, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "italic text-[color:var(--color-accent)]",
									children: firstName
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-[color:var(--color-muted-foreground)] max-w-xl",
							children: [
								"You're ",
								s.pct,
								"% through your learning plan. Small steps compound — pick up where you left off."
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3",
						children: [s.active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/roadmap/$id",
							params: { id: s.active.id },
							className: "inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[color:var(--color-border-strong)] bg-white text-sm font-medium hover:bg-[color:var(--color-surface-2)] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "h-4 w-4",
								strokeWidth: 1.75
							}), "Resume last lesson"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/generate",
							className: "inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[color:var(--color-accent)] text-white text-sm font-medium hover:bg-[color:var(--color-accent-hover)] shadow-[var(--shadow-sm)] transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "h-4 w-4",
								strokeWidth: 2
							}), "New roadmap"]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Overall Progress",
						value: `${s.pct}%`,
						icon: TrendingUp,
						delta: s.pct > 0 ? 4 : 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Lessons Done",
						value: s.done,
						icon: BookOpen,
						sparkline: spark
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Roadmaps",
						value: String(data?.length ?? 0).padStart(2, "0"),
						icon: Layers
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Focus",
						value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-lg",
							children: goalLabel
						}),
						icon: Target
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-6 lg:grid-cols-12 mb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-8 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": true,
							className: "h-24 w-full",
							style: { background: "linear-gradient(120deg, #3730a3 0%, #6366f1 60%, #e0e7ff 100%)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-4 left-4 sm:left-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: "!bg-white/90",
								children: "Continue learning"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4 sm:p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between",
						children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-[color:var(--color-muted-foreground)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}), " Loading…"]
						}) : s.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 w-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-muted-foreground)]",
									children: "Currently learning"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-1 font-serif text-xl sm:text-2xl lg:text-3xl truncate",
									children: s.active.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-[color:var(--color-muted-foreground)]",
									children: [
										s.activeDone,
										" of ",
										s.activeTotal,
										" lessons complete · ",
										s.active.modules?.length || 0,
										" modules"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 max-w-md",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, { value: s.activePct })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4 sm:gap-5 w-full md:w-auto justify-between md:justify-end shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
								value: s.activePct,
								size: 72,
								stroke: 7
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/roadmap/$id",
								params: { id: s.active.id },
								className: "inline-flex items-center gap-2 h-11 px-4 sm:px-5 rounded-lg bg-[color:var(--color-foreground)] text-white text-sm font-medium hover:opacity-90 transition whitespace-nowrap",
								children: ["Resume ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "h-4 w-4",
									strokeWidth: 2
								})]
							})]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-serif text-xl sm:text-2xl",
									children: "No roadmap yet."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[color:var(--color-muted-foreground)]",
									children: "Turn any goal into a step-by-step plan."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "accent",
								size: "lg",
								className: "w-full sm:w-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/generate",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), " Create your first"]
								})
							})]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-4 p-4 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-serif text-lg",
							children: "Quick actions"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionRow, {
								to: "/generate",
								icon: Plus,
								title: "New roadmap",
								subtitle: "Generate from a goal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionRow, {
								to: "/roadmaps",
								icon: Layers,
								title: "All roadmaps",
								subtitle: `${data?.length ?? 0} saved`
							}),
							s.active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionRow, {
								to: `/roadmap/${s.active.id}`,
								icon: BookOpen,
								title: "Continue current",
								subtitle: s.active.title
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: "Recent roadmaps"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/roadmaps",
					className: "text-sm text-[color:var(--color-accent)] hover:underline underline-offset-4",
					children: "See all →"
				})]
			}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "p-10 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {})
			}) : recent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-10 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-serif text-2xl",
					children: "Nothing here yet."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-[color:var(--color-muted-foreground)]",
					children: "Generate your first roadmap to get started."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3",
				children: recent.map((r, i) => {
					const total = (r.modules || []).reduce((n, m) => n + (m.lessons?.length || 0), 0);
					const done = (r.completed_lessons || []).length;
					const pct = total ? Math.round(done / total * 100) : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 8
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .3,
							delay: i * .04
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "group p-5 flex flex-col gap-4 h-full hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "accent",
										children: r.level || "Beginner"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "Delete roadmap",
										onClick: () => remove(r.id),
										className: "opacity-0 group-hover:opacity-100 h-8 w-8 grid place-items-center rounded-md text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-danger)] hover:bg-[color:var(--color-surface-2)] transition",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/roadmap/$id",
									params: { id: r.id },
									className: "block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-serif text-xl leading-snug line-clamp-2 group-hover:text-[color:var(--color-accent)] transition",
										children: r.title
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-muted-foreground)]",
											children: [
												done,
												"/",
												total,
												" lessons"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-xs font-medium",
											children: [pct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, { value: pct })]
								})
							]
						})
					}, r.id);
				})
			})] })
		]
	});
}
function ActionRow({ to, icon: Icon, title, subtitle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "group flex items-center gap-3 rounded-lg border border-[color:var(--color-border)] px-3 py-3 hover:border-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-soft)]/40 transition",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-9 w-9 place-items-center rounded-lg bg-[color:var(--color-surface-2)] text-[color:var(--color-foreground)] group-hover:bg-white group-hover:text-[color:var(--color-accent)] transition",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-4 w-4",
					strokeWidth: 1.75
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium truncate",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[color:var(--color-muted-foreground)] truncate",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 text-[color:var(--color-muted-foreground)] group-hover:text-[color:var(--color-accent)] group-hover:translate-x-0.5 transition" })
		]
	});
}
//#endregion
export { Dashboard as component };
