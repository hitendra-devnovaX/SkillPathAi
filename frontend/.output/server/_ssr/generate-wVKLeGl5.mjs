import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { d as Textarea, l as Spinner, n as Button, r as Card, t as Badge } from "./ui-CkP8UC6C.mjs";
import { $ as ArrowLeft, B as Cloud, K as Check, Q as ArrowRight, S as Palette, Y as Brain, Z as Blocks, d as ShieldCheck, l as Sparkles, q as ChartColumn, u as Smartphone, z as CodeXml } from "../_libs/lucide-react.mjs";
import { n as AnimatePresence } from "../_libs/framer-motion.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { t as createRoadmap } from "./roadmaps.functions-BLYL9-uw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/generate-wVKLeGl5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DOMAINS = [
	{
		key: "web",
		label: "Web Development",
		desc: "React, Next.js, full-stack",
		icon: CodeXml
	},
	{
		key: "app",
		label: "App Development",
		desc: "iOS, Android, React Native",
		icon: Smartphone
	},
	{
		key: "data",
		label: "Data Science",
		desc: "Python, ML, statistics",
		icon: ChartColumn
	},
	{
		key: "ai",
		label: "AI / Machine Learning",
		desc: "LLMs, deep learning, MLOps",
		icon: Brain
	},
	{
		key: "cloud",
		label: "Cloud & DevOps",
		desc: "AWS, Docker, Kubernetes",
		icon: Cloud
	},
	{
		key: "cyber",
		label: "Cybersecurity",
		desc: "Pentesting, security",
		icon: ShieldCheck
	},
	{
		key: "blockchain",
		label: "Blockchain / Web3",
		desc: "Solidity, smart contracts",
		icon: Blocks
	},
	{
		key: "design",
		label: "UI / UX Design",
		desc: "Figma, design systems",
		icon: Palette
	}
];
var LEVELS = [
	{
		key: "beginner",
		label: "Beginner",
		desc: "Start from zero"
	},
	{
		key: "intermediate",
		label: "Intermediate",
		desc: "Know basics, want depth"
	},
	{
		key: "advanced",
		label: "Advanced",
		desc: "Ready for specialization"
	}
];
var DURATIONS = [
	{
		m: 1,
		label: "1 month",
		desc: "Sprint"
	},
	{
		m: 2,
		label: "2 months",
		desc: "Focused"
	},
	{
		m: 3,
		label: "3 months",
		desc: "Balanced"
	},
	{
		m: 6,
		label: "6 months",
		desc: "Deep dive"
	},
	{
		m: 12,
		label: "12 months",
		desc: "Mastery"
	}
];
var GEN_STEPS = [
	"Analyzing your goal and level",
	"Mapping prerequisites",
	"Structuring modules and timeline",
	"Drafting lessons and content",
	"Designing quizzes and checkpoints",
	"Wiring the pathway"
];
function Generate() {
	const create = useServerFn(createRoadmap);
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(0);
	const [level, setLevel] = (0, import_react.useState)("");
	const [domain, setDomain] = (0, import_react.useState)(null);
	const [customGoal, setCustomGoal] = (0, import_react.useState)("");
	const [months, setMonths] = (0, import_react.useState)(3);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function submit(chosenMonths) {
		setError("");
		setLoading(true);
		setStep(3);
		const goal = `${domain.label} — ${customGoal || `become proficient in ${domain.label}`}`;
		try {
			const row = await create({ data: {
				goal,
				level,
				months: chosenMonths
			} });
			navigate({
				to: "/roadmap/$id",
				params: { id: row.id }
			});
		} catch (err) {
			setError(err.message);
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-6 lg:px-10 py-8 lg:py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-8 flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted-foreground)]",
					children: "Create"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-serif text-4xl lg:text-5xl",
					children: "New roadmap"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[color:var(--color-muted-foreground)]",
					children: "Four quick steps. AI does the heavy lifting."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, { step })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-8 lg:grid-cols-[1fr_360px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatePresence, {
				mode: "wait",
				children: [
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepShell, {
						title: "What's your current level?",
						subtitle: "We'll calibrate depth and pace.",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 md:grid-cols-3",
							children: LEVELS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setLevel(l.key);
									setStep(1);
								},
								className: `text-left rounded-xl border p-5 transition group ${level === l.key ? "border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)]" : "border-[color:var(--color-border)] bg-white hover:border-[color:var(--color-accent)]"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-serif text-2xl",
										children: l.label
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-sm text-[color:var(--color-muted-foreground)]",
										children: l.desc
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4 text-xs uppercase tracking-widest text-[color:var(--color-accent)] opacity-0 group-hover:opacity-100 transition",
										children: "Select →"
									})
								]
							}, l.key))
						})
					}, "0"),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StepShell, {
						title: "What do you want to learn?",
						subtitle: "Pick a domain and add specifics.",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
								children: DOMAINS.map((d) => {
									const Icon = d.icon;
									const active = domain?.key === d.key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setDomain(d),
										className: `text-left rounded-xl border p-4 transition ${active ? "border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)]" : "border-[color:var(--color-border)] bg-white hover:border-[color:var(--color-accent)]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `grid h-9 w-9 place-items-center rounded-lg mb-3 ${active ? "bg-[color:var(--color-accent)] text-white" : "bg-[color:var(--color-surface-2)] text-[color:var(--color-foreground)]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
													className: "h-4 w-4",
													strokeWidth: 1.75
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-sm font-semibold",
												children: d.label
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-0.5 text-xs text-[color:var(--color-muted-foreground)]",
												children: d.desc
											})
										]
									}, d.key);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-muted-foreground)]",
									children: "Specific focus (optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									className: "mt-2 min-h-[92px]",
									placeholder: domain ? `e.g. ${domain.label} with a portfolio project` : "Pick a domain above first",
									value: customGoal,
									onChange: (e) => setCustomGoal(e.target.value),
									disabled: !domain
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									onClick: () => setStep(0),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "accent",
									onClick: () => setStep(2),
									disabled: !domain,
									children: ["Next ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								})]
							})
						]
					}, "1"),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StepShell, {
						title: "How much time do you have?",
						subtitle: "We'll size the roadmap to fit.",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-3 lg:grid-cols-5",
							children: DURATIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setMonths(d.m);
									submit(d.m);
								},
								className: "text-left rounded-xl border border-[color:var(--color-border)] bg-white p-5 transition hover:border-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-soft)]/40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-serif text-2xl",
									children: d.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-xs text-[color:var(--color-muted-foreground)]",
									children: d.desc
								})]
							}, d.m))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 flex justify-between",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								onClick: () => setStep(1),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Back"]
							})
						})]
					}, "2"),
					step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GeneratingView, {
						error,
						months,
						domain,
						level,
						onRetry: () => months && submit(months)
					}, "3")
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:sticky lg:top-20 h-fit",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-[color:var(--color-muted-foreground)]",
							children: "Preview"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "mt-2 font-serif text-2xl leading-snug",
							children: [domain?.label || "Your roadmap", customGoal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "italic text-[color:var(--color-accent)]",
								children: [" — ", customGoal]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [
								level && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "accent",
									children: level
								}),
								domain && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									children: domain.label
								}),
								months && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
									variant: "outline",
									children: [months, " mo"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 space-y-3",
							children: [
								"Fundamentals",
								"Core concepts",
								"Applied practice",
								"Capstone"
							].map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-md bg-[color:var(--color-surface-2)] text-xs font-mono",
									children: String(i + 1).padStart(2, "0")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm",
									children: m
								})]
							}, m))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs text-[color:var(--color-muted-foreground)]",
							children: "Real modules, lessons, and quizzes generated once you finish the last step."
						})
					]
				})
			})]
		})]
	});
}
function StepShell({ title, subtitle, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
		initial: {
			opacity: 0,
			y: 8
		},
		animate: {
			opacity: 1,
			y: 0
		},
		exit: {
			opacity: 0,
			y: -8
		},
		transition: { duration: .25 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-3xl",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[color:var(--color-muted-foreground)]",
				children: subtitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children
			})
		]
	});
}
function Stepper({ step }) {
	const labels = [
		"Level",
		"Topic",
		"Duration",
		"Generate"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "flex items-center gap-2",
		children: labels.map((l, i) => {
			const done = i < step;
			const active = i === step;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `grid h-6 w-6 place-items-center rounded-full text-[10px] font-semibold ${done ? "bg-[color:var(--color-accent)] text-white" : active ? "bg-[color:var(--color-foreground)] text-white" : "bg-[color:var(--color-surface-2)] text-[color:var(--color-muted-foreground)]"}`,
						children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }) : i + 1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-xs font-medium ${active ? "text-[color:var(--color-foreground)]" : "text-[color:var(--color-muted-foreground)]"}`,
						children: l
					}),
					i < labels.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-6 bg-[color:var(--color-border)]" })
				]
			}, l);
		})
	});
}
function GeneratingView({ error, months, domain, level, onRetry }) {
	const [current, setCurrent] = (0, import_react.useState)(0);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (error) return;
		const start = Date.now();
		const tick = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1e3)), 1e3);
		const t = setInterval(() => setCurrent((c) => c < GEN_STEPS.length - 1 ? c + 1 : c), 3500);
		return () => {
			clearInterval(t);
			clearInterval(tick);
		};
	}, [error]);
	const pct = Math.min(96, Math.round((current + 1) / GEN_STEPS.length * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
		initial: {
			opacity: 0,
			y: 8
		},
		animate: {
			opacity: 1,
			y: 0
		},
		className: "rounded-2xl border border-[color:var(--color-border)] bg-white overflow-hidden shadow-[var(--shadow-sm)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-1 bg-[color:var(--color-surface-2)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-[color:var(--color-accent)] transition-all duration-700",
				style: { width: `${pct}%` }
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-10 w-10 place-items-center rounded-lg bg-[color:var(--color-accent-soft)] text-[color:var(--color-accent-hover)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl",
						children: "Building your pathway…"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[color:var(--color-muted-foreground)]",
						children: [
							domain?.label,
							" · ",
							level,
							" · ",
							months,
							" month",
							months > 1 ? "s" : ""
						]
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3",
					children: GEN_STEPS.map((s, i) => {
						const state = error ? i < current ? "done" : "pending" : i < current ? "done" : i === current ? "active" : "pending";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `grid h-7 w-7 place-items-center rounded-full text-[11px] font-mono ${state === "done" ? "bg-[color:var(--color-accent)] text-white" : state === "active" ? "bg-[color:var(--color-foreground)] text-white" : "bg-[color:var(--color-surface-2)] text-[color:var(--color-muted-foreground)]"}`,
								children: state === "done" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }) : state === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spinner, {}) : i + 1
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: state === "pending" ? "text-[color:var(--color-muted-foreground)] text-sm" : "text-sm",
								children: s
							})]
						}, s);
					})
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-lg border border-[color:var(--color-danger)]/30 bg-red-50 p-4 text-sm text-[color:var(--color-danger)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-medium",
							children: "Generation failed"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 break-words",
							children: error
						}),
						onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "accent",
								onClick: onRetry,
								children: "Try again"
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-center text-xs text-[color:var(--color-muted-foreground)]",
					children: error ? "Something went wrong." : `Elapsed: ${elapsed}s · usually 20–90s`
				})
			]
		})]
	});
}
//#endregion
export { Generate as component };
