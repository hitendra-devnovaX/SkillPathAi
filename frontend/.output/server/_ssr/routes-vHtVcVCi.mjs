import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as MessageSquare, K as Check, P as Layers, Q as ArrowRight, X as BookOpen, _ as Quote, c as Star, l as Sparkles, n as Youtube, s as Target, t as Zap } from "../_libs/lucide-react.mjs";
import { n as AnimatePresence } from "../_libs/framer-motion.mjs";
import { t as motion } from "../_libs/motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-vHtVcVCi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Landing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh overflow-x-hidden bg-[color:var(--color-background)] text-[color:var(--color-foreground)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HowItWorks, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQ, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTA, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Header() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-30 bg-[color:var(--color-background)]/80 backdrop-blur border-b border-[color:var(--color-border)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "inline-flex items-center gap-2 min-w-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-serif italic text-xl truncate",
						children: "SkillPath AI."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden md:flex items-center gap-8 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#features",
						className: "text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]",
						children: "Features"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#how",
						className: "text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]",
						children: "How it works"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						search: { mode: "signin" },
						className: "hidden sm:inline-flex items-center h-9 px-3 rounded-lg text-sm font-medium text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface-2)] transition",
						children: "Sign in"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/auth",
						search: { mode: "signup" },
						className: "inline-flex items-center gap-1.5 h-9 px-3 sm:px-4 rounded-lg bg-[color:var(--color-accent)] text-white text-sm font-medium hover:bg-[color:var(--color-accent-hover)] transition",
						children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
					})]
				})
			]
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-3xl",
				style: { background: "radial-gradient(circle, #e0e7ff, transparent 70%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-20 pb-16 sm:pb-24 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 8
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .5 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1 text-[11px] sm:text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-[color:var(--color-accent)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[color:var(--color-muted-foreground)]",
								children: "Learning plans that actually finish"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mx-auto mt-5 sm:mt-6 max-w-4xl font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.05]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TypedHeadline, {
								prefix: "Turn any goal into a ",
								accent: "roadmap.",
								speed: 55
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-5 max-w-xl text-base sm:text-lg text-[color:var(--color-muted-foreground)] px-2",
							children: "SkillPath AI breaks your ambition into modules, lessons, and quizzes — and adjusts to how you actually learn."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/auth",
								search: { mode: "signup" },
								className: "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[color:var(--color-accent)] text-white text-sm font-medium hover:bg-[color:var(--color-accent-hover)] shadow-[0_8px_24px_-8px_rgba(232,93,58,0.5)] transition",
								children: ["Start free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#how",
								className: "inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg border border-[color:var(--color-border-strong)] bg-white text-sm font-medium hover:bg-[color:var(--color-surface-2)] transition",
								children: "See how it works"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-center justify-center gap-3 text-xs text-[color:var(--color-muted-foreground)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex text-[color:var(--color-warning)]",
								children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3 fill-current" }, i))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Loved by 4,200+ self-taught learners" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 24
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .6,
						delay: .15
					},
					className: "relative mx-auto mt-12 sm:mt-20 max-w-4xl rounded-2xl border border-[color:var(--color-border)] bg-white shadow-[var(--shadow-lg)] overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 h-9 px-4 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface-2)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-[#ff5f57]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-[#febc2e]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-[#28c840]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-auto text-xs text-[color:var(--color-muted-foreground)] font-mono",
								children: "skillpath.ai/new"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveRoadmapDemo, {})]
				})]
			})
		]
	});
}
var DEMO_GOALS = [
	{
		prompt: "Learn 3D animation in Blender in 10 weeks",
		tag: "Creative",
		modules: [
			["Interface & first render", "2 lessons"],
			["Modeling fundamentals", "5 lessons"],
			["Rigging & armatures", "4 lessons"],
			["Animation principles", "6 lessons"]
		]
	},
	{
		prompt: "Pass the AWS Solutions Architect exam",
		tag: "Career",
		modules: [
			["Core services tour", "3 lessons"],
			["Networking & VPC", "5 lessons"],
			["Storage & databases", "4 lessons"],
			["Practice exam sprint", "2 quizzes"]
		]
	},
	{
		prompt: "Ship an iOS app with SwiftUI",
		tag: "Build",
		modules: [
			["Swift essentials", "4 lessons"],
			["SwiftUI layout system", "5 lessons"],
			["State & data flow", "3 lessons"],
			["App Store submission", "2 lessons"]
		]
	},
	{
		prompt: "Reach conversational Japanese (N4)",
		tag: "Language",
		modules: [
			["Hiragana & katakana", "3 lessons"],
			["Core 600 vocabulary", "6 lessons"],
			["Particles & sentence order", "4 lessons"],
			["Listening drills", "5 quizzes"]
		]
	}
];
function useTyped(text, speed = 45) {
	const [out, setOut] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setOut("");
		let i = 0;
		const id = setInterval(() => {
			i += 1;
			setOut(text.slice(0, i));
			if (i >= text.length) clearInterval(id);
		}, speed);
		return () => clearInterval(id);
	}, [text, speed]);
	return out;
}
function TypedHeadline({ prefix, accent, speed = 70 }) {
	const full = prefix + accent;
	const [n, setN] = (0, import_react.useState)(0);
	const [phase, setPhase] = (0, import_react.useState)("typing");
	(0, import_react.useEffect)(() => {
		let t;
		if (phase === "typing") if (n < full.length) t = setTimeout(() => setN(n + 1), speed);
		else t = setTimeout(() => setPhase("hold"), 2200);
		else if (phase === "hold") t = setTimeout(() => setPhase("erasing"), 1600);
		else if (n > 0) t = setTimeout(() => setN(n - 1), 25);
		else t = setTimeout(() => setPhase("typing"), 400);
		return () => clearTimeout(t);
	}, [
		n,
		phase,
		full.length,
		speed
	]);
	const shown = full.slice(0, Math.min(n, prefix.length));
	const accentShown = n > prefix.length ? full.slice(prefix.length, n) : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
		shown,
		accentShown && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "italic text-[color:var(--color-accent)]",
			children: accentShown
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": true,
			className: "ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.12em] bg-[color:var(--color-accent)] animate-pulse"
		})
	] });
}
function LiveRoadmapDemo() {
	const [idx, setIdx] = (0, import_react.useState)(0);
	const goal = DEMO_GOALS[idx];
	const typed = useTyped(goal.prompt, 38);
	const done = typed.length === goal.prompt.length;
	(0, import_react.useEffect)(() => {
		if (!done) return;
		const id = setTimeout(() => setIdx((i) => (i + 1) % DEMO_GOALS.length), 4200);
		return () => clearTimeout(id);
	}, [done, idx]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid md:grid-cols-[1.05fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-6 md:p-8 border-b md:border-b-0 md:border-r border-[color:var(--color-border)] bg-gradient-to-br from-white to-[color:var(--color-surface-2)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-[10px] uppercase tracking-widest text-[color:var(--color-muted-foreground)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-[color:var(--color-accent)]" }), "Your goal"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 rounded-xl border border-[color:var(--color-border)] bg-white p-4 shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-h-[56px] sm:min-h-[64px] text-left font-serif text-lg sm:text-xl md:text-2xl leading-snug break-words",
						children: [typed, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-[color:var(--color-accent)] animate-pulse" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-surface-2)] px-2 py-0.5 text-[10px] font-medium text-[color:var(--color-muted-foreground)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" }), goal.tag]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "inline-flex items-center gap-1.5 rounded-md bg-[color:var(--color-foreground)] px-2.5 py-1.5 text-[11px] font-medium text-white",
							children: ["Generate ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center gap-2 text-[11px] text-[color:var(--color-muted-foreground)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative flex h-2 w-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute inline-flex h-full w-full rounded-full bg-[color:var(--color-accent)] ${done ? "opacity-0" : "animate-ping opacity-60"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `relative inline-flex h-2 w-2 rounded-full ${done ? "bg-emerald-500" : "bg-[color:var(--color-accent)]"}` })]
					}), done ? "Roadmap ready" : "SkillPath AI is drafting your roadmap…"]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4 sm:p-6 md:p-8 text-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] uppercase tracking-widest text-[color:var(--color-muted-foreground)]",
						children: "Generated plan"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-[10px] text-[color:var(--color-muted-foreground)]",
						children: "4 modules · ~10 wks"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.ul, {
						initial: "hidden",
						animate: "show",
						exit: {
							opacity: 0,
							transition: { duration: .15 }
						},
						variants: { show: { transition: {
							staggerChildren: .09,
							delayChildren: .1
						} } },
						className: "mt-4 space-y-2",
						children: goal.modules.map(([title, meta], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
							variants: {
								hidden: {
									opacity: 0,
									y: 8,
									filter: "blur(4px)"
								},
								show: {
									opacity: 1,
									y: 0,
									filter: "blur(0px)",
									transition: { duration: .35 }
								}
							},
							className: "group flex items-center gap-3 rounded-lg border border-[color:var(--color-border)] bg-white p-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-7 w-7 place-items-center rounded-md bg-[color:var(--color-surface-2)] font-mono text-[11px]",
									children: String(i + 1).padStart(2, "0")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-medium truncate",
										children: title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] text-[color:var(--color-muted-foreground)]",
										children: meta
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-[color:var(--color-accent)] opacity-0 group-hover:opacity-100 transition" })
							]
						}, title))
					}, idx)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex items-center gap-1.5",
					children: DEMO_GOALS.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1 rounded-full transition-all ${i === idx ? "w-6 bg-[color:var(--color-accent)]" : "w-2 bg-[color:var(--color-border-strong)]"}` }, i))
				})
			]
		})]
	});
}
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "features",
		className: "mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]",
				children: "What you get"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.05]",
				children: "Everything you need. Nothing you don't."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 sm:mt-12 grid gap-4 md:grid-cols-4 md:auto-rows-[168px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoCard, {
					className: "md:col-span-2 md:row-span-2",
					icon: Target,
					title: "Personalised plans",
					desc: "Answer a few questions. The AI drafts a roadmap sized to your level and your timeline.",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-2",
						children: [
							[
								"01",
								"Python foundations",
								100
							],
							[
								"02",
								"SQL & modeling",
								100
							],
							[
								"03",
								"Airflow pipelines",
								42
							],
							[
								"04",
								"Cloud warehousing",
								0
							]
						].map(([n, t, p]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-lg border border-[color:var(--color-border)] bg-white/70 p-2.5 transition group-hover:translate-x-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `grid h-6 w-6 shrink-0 place-items-center rounded-md text-[10px] font-mono ${p === 100 ? "bg-emerald-600 text-white" : "bg-[color:var(--color-surface-2)]"}`,
									children: p === 100 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }) : n
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "min-w-0 flex-1 truncate text-xs",
									children: t
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1 w-16 shrink-0 overflow-hidden rounded-full bg-[color:var(--color-surface-2)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-[color:var(--color-accent)] transition-[width] duration-700 group-hover:[width:var(--w)]",
										style: {
											width: `${p}%`,
											"--w": `${Math.min(100, p + 15)}%`
										}
									})
								})
							]
						}, n))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoCard, {
					className: "md:col-span-2",
					icon: BookOpen,
					title: "Lessons on demand",
					desc: "Long-form markdown articles — headings, code, tables and LaTeX — streamed the moment you open a lesson. Nothing pre-generated, nothing wasted.",
					compact: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 rounded-lg border border-[color:var(--color-border)] bg-[#0d0d0d] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 border-b border-white/10 px-3 py-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-red-400/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-yellow-400/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-emerald-400/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 font-mono text-[9.5px] text-white/40",
									children: "lesson.md"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ml-auto flex items-center gap-1 font-mono text-[9.5px] text-[color:var(--color-accent)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--color-accent)]" }), "streaming"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 font-mono text-[10.5px] leading-relaxed text-white/80 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-white font-semibold text-[12px]",
									children: "# Airflow DAGs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-white/60",
									children: "Orchestrate ETL as a directed graph of tasks…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[color:var(--color-accent)] mt-1.5",
									children: "## Example"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-400",
										children: "def"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sky-300",
										children: "extract"
									}),
									"()",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-white/60",
										children: ":"
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pl-3 text-white/60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-white/40",
										children: "return"
									}), " read_source()"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[color:var(--color-accent)] mt-1.5",
									children: "## Latency model"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-white/70",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/50",
											children: "$$"
										}),
										"T = \\sum_i t_i + \\tau",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-white/50",
											children: "$$"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 pt-1 text-white/40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-24 animate-pulse rounded bg-white/10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-16 animate-pulse rounded bg-white/10" })]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoCard, {
					icon: Zap,
					title: "Custom quizzes",
					desc: "1–40 questions, on demand.",
					tiny: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto flex items-end justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1",
							children: [
								1,
								1,
								0,
								1,
								0,
								1,
								1,
								1
							].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2 w-2 rounded-full ${v ? "bg-[color:var(--color-accent)]" : "bg-[color:var(--color-border-strong)]"}` }, i))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[10px] text-[color:var(--color-muted-foreground)]",
							children: "6/8"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoCard, {
					icon: MessageSquare,
					title: "Chat to extend",
					desc: "Grow any lesson with a prompt.",
					tiny: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "ml-auto w-fit max-w-full truncate rounded-lg rounded-br-sm bg-[color:var(--color-accent)] px-2 py-1 text-[10px] text-white",
							children: "Add pytest examples"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-fit max-w-full truncate rounded-lg rounded-bl-sm bg-[color:var(--color-surface-2)] px-2 py-1 text-[10px]",
							children: "## Pytest examples…"
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoCard, {
					className: "md:col-span-2",
					icon: Youtube,
					title: "Curated videos",
					desc: "One click surfaces YouTube lessons tuned to your level.",
					compact: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-3 gap-2",
						children: [
							0,
							1,
							2
						].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative aspect-video overflow-hidden rounded-md border border-[color:var(--color-border)] bg-gradient-to-br from-[#2a1a14] to-[#0d0d0d]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-0 grid place-items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-6 w-6 place-items-center rounded-full bg-white/90",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ml-[1px] h-0 w-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-[color:var(--color-accent)]" })
								})
							})
						}, i))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoCard, {
					className: "md:col-span-2",
					icon: Layers,
					title: "Track real progress",
					desc: "Every lesson and quiz feeds a ring you can watch grow.",
					compact: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressDial, { value: 64 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "min-w-0 flex-1 space-y-1.5",
							children: [[
								"Lessons",
								24,
								38
							], [
								"Quizzes",
								9,
								12
							]].map(([l, a, b]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-[10px] text-[color:var(--color-muted-foreground)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: [
										a,
										"/",
										b
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 h-1 overflow-hidden rounded-full bg-[color:var(--color-surface-2)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-[color:var(--color-accent)]",
									style: { width: `${a / b * 100}%` }
								})
							})] }, l))
						})]
					})
				})
			]
		})]
	});
}
function BentoCard({ icon: Icon, title, desc, className = "", children, compact, tiny }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `group relative flex flex-col overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] hover:border-[color:var(--color-accent)]/40 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[color:var(--color-accent-soft)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[color:var(--color-accent-soft)] text-[color:var(--color-accent-hover)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "h-4.5 w-4.5",
						strokeWidth: 1.75
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `font-serif leading-tight ${tiny ? "text-lg" : compact ? "text-xl" : "text-2xl"}`,
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[color:var(--color-muted-foreground)] ${tiny ? "text-[11px]" : "text-xs"}`,
						children: desc
					})]
				})]
			}),
			children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative mt-3 flex flex-1 flex-col",
				children
			})
		]
	});
}
function ProgressDial({ value }) {
	const r = 22;
	const c = 2 * Math.PI * r;
	const off = c - value / 100 * c;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-14 w-14 shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 56 56",
			className: "h-full w-full -rotate-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "28",
				cy: "28",
				r,
				fill: "none",
				stroke: "var(--color-surface-2)",
				strokeWidth: "5"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "28",
				cy: "28",
				r,
				fill: "none",
				stroke: "var(--color-accent)",
				strokeWidth: "5",
				strokeLinecap: "round",
				strokeDasharray: c,
				strokeDashoffset: off,
				className: "transition-[stroke-dashoffset] duration-700 group-hover:[stroke-dashoffset:0]"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "absolute inset-0 grid place-items-center font-mono text-[11px] font-semibold",
			children: [value, "%"]
		})]
	});
}
function HowItWorks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "how",
		className: "bg-white border-y border-[color:var(--color-border)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]",
					children: "How it works"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.05]",
					children: "Three steps. Zero guesswork."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "hidden md:block absolute left-0 right-0 top-10 h-px",
					style: { backgroundImage: "repeating-linear-gradient(to right, var(--color-border-strong) 0 8px, transparent 8px 16px)" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "relative grid gap-8 md:grid-cols-3 md:gap-6",
					children: [
						{
							n: "01",
							t: "Tell us your goal",
							d: "One sentence. Pick a level and a timeline. That's the whole intake.",
							hint: "e.g. Become a data engineer in 12 weeks"
						},
						{
							n: "02",
							t: "AI drafts your path",
							d: "A full roadmap of modules and lessons, sized to your level. Ready in under a minute.",
							hint: "4–8 modules · 3–4 lessons each"
						},
						{
							n: "03",
							t: "Learn & track",
							d: "Open lessons on demand, generate custom quizzes, watch the ring fill.",
							hint: "Custom quiz · 1–40 questions"
						}
					].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
						initial: {
							opacity: 0,
							y: 16
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: {
							once: true,
							margin: "-80px"
						},
						transition: {
							duration: .5,
							delay: i * .1
						},
						className: `relative ${i === 1 ? "md:mt-12" : ""} ${i === 2 ? "md:mt-4" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative flex md:block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative z-10 grid h-20 w-20 place-items-center rounded-full border border-[color:var(--color-border)] bg-white shadow-[var(--shadow-sm)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-3xl italic text-[color:var(--color-accent)]",
									children: s.n
								})
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-background)] p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-serif text-2xl leading-tight",
									children: s.t
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-[color:var(--color-muted-foreground)]",
									children: s.d
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 inline-flex items-center gap-2 rounded-full border border-dashed border-[color:var(--color-border-strong)] bg-white px-3 py-1.5 text-[11px] font-mono text-[color:var(--color-muted-foreground)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" }), s.hint]
								})
							]
						})]
					}, s.n))
				})]
			})]
		})
	});
}
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-[color:var(--color-background)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]",
					children: "Loved by learners"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.05]",
					children: "Real plans. Real progress."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 sm:mt-12 grid gap-5 md:grid-cols-3",
				children: [
					{
						q: "I've bookmarked a hundred courses I never finished. SkillPath AI is the first plan I actually stuck with — modules are the right size and the quizzes catch what I skimmed.",
						n: "Amelia R.",
						r: "Career-switcher → Data engineer"
					},
					{
						q: "The chat-to-extend feature is the killer move. When a lesson glossed over something, I asked for more and it just… appended a real section. No re-generation, no losing my place.",
						n: "Marcus T.",
						r: "Self-taught ML engineer"
					},
					{
						q: "I use the custom quiz before every interview loop. 40 sharp questions per module, unlimited attempts. Nothing else on the market does this.",
						n: "Priya S.",
						r: "Senior backend, prepping for staff"
					}
				].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "rounded-2xl border border-[color:var(--color-border)] bg-white p-6 flex flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "h-6 w-6 text-[color:var(--color-accent)]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
							className: "mt-4 text-[15px] leading-relaxed text-[color:var(--color-foreground)] flex-1",
							children: [
								"\"",
								t.q,
								"\""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "mt-6 pt-4 border-t border-[color:var(--color-border)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium text-sm",
								children: t.n
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-[color:var(--color-muted-foreground)] mt-0.5",
								children: t.r
							})]
						})
					]
				}, t.n))
			})]
		})
	});
}
function FAQ() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-y border-[color:var(--color-border)] bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]",
					children: "FAQ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.05]",
					children: "Answers, briefly."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 sm:mt-12 divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)]",
				children: [
					{
						q: "How is this different from a chatbot?",
						a: "You get a persistent, structured plan — modules, lessons, quizzes, progress — not a chat history. The AI is under the hood; the surface is a roadmap you can return to."
					},
					{
						q: "How long does a roadmap take to generate?",
						a: "The skeleton (modules + lesson titles) is ready in under a minute. Full lesson articles are generated on demand when you open a lesson, so nothing is wasted."
					},
					{
						q: "Can I customise a roadmap after it's generated?",
						a: "Yes. Every lesson supports a chat-to-extend box: ask for a topic and a new section is appended without touching the rest of the article. Quizzes can be regenerated at any size."
					},
					{
						q: "Is my progress saved?",
						a: "All roadmaps, completions and best quiz scores are saved to your account and sync across devices."
					}
				].map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "group py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
						className: "flex cursor-pointer items-center justify-between gap-4 list-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-serif text-base sm:text-lg",
							children: it.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-7 w-7 place-items-center rounded-full border border-[color:var(--color-border)] text-[color:var(--color-muted-foreground)] transition group-open:rotate-45 group-open:bg-[color:var(--color-accent)] group-open:text-white group-open:border-transparent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg leading-none",
								children: "+"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-[color:var(--color-muted-foreground)]",
						children: it.a
					})]
				}, it.q))
			})]
		})
	});
}
function CTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative overflow-hidden rounded-3xl p-8 sm:p-12 text-white text-center",
			style: { background: "linear-gradient(135deg, #0d0d0d 0%, #312e81 50%, #3730a3 130%)" },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-20",
				style: {
					backgroundImage: "radial-gradient(#fff 1px, transparent 0)",
					backgroundSize: "28px 28px"
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl sm:text-4xl md:text-5xl leading-tight",
						children: "Pick a goal. We'll draw the map."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-white/70 max-w-lg mx-auto text-sm sm:text-base",
						children: "Free to start. No credit card. Your first roadmap in under a minute."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/auth",
						search: { mode: "signup" },
						className: "mt-7 sm:mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-lg bg-[color:var(--color-accent)] text-white font-medium hover:bg-[color:var(--color-accent-hover)] transition",
						children: ["Get started ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})
				]
			})]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-[color:var(--color-border)] bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6 py-10 flex flex-wrap items-center justify-between gap-4 text-sm text-[color:var(--color-muted-foreground)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex items-center gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-serif italic",
					children: "SkillPath AI."
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" SkillPath AI. Built with care."
			] })]
		})
	});
}
//#endregion
export { Landing as component };
