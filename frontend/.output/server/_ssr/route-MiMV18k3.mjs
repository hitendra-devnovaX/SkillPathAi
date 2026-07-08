import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { _ as useNavigate, f as Outlet, g as Link, l as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { r as signOut, t as getSession } from "./auth.functions-DcEbLKYK.mjs";
import { C as MessageSquare, D as Map, N as LayoutDashboard, T as Menu, W as ChevronRight, k as LogOut, l as Sparkles, m as Search, r as X, v as Plus } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-MiMV18k3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard,
		match: (p) => p === "/dashboard"
	},
	{
		to: "/generate",
		label: "New Roadmap",
		icon: Sparkles,
		match: (p) => p === "/generate"
	},
	{
		to: "/roadmaps",
		label: "My Roadmaps",
		icon: Map,
		match: (p) => p === "/roadmaps" || p.startsWith("/roadmap/")
	},
	{
		to: "/chat",
		label: "Assistant",
		icon: MessageSquare,
		match: (p) => p === "/chat" || p.startsWith("/chat/")
	}
];
var CRUMBS = {
	"/dashboard": "Dashboard",
	"/roadmaps": "My Roadmaps",
	"/generate": "New Roadmap"
};
function currentCrumb(path) {
	if (CRUMBS[path]) return CRUMBS[path];
	if (path.startsWith("/roadmap/")) return "Roadmap";
	return "SkillPath AI";
}
function AppSidebar() {
	const nav = useNavigate();
	const [user, setUser] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const path = useRouterState({ select: (s) => s.location.pathname });
	const checkSession = useServerFn(getSession);
	const doSignOut = useServerFn(signOut);
	(0, import_react.useEffect)(() => {
		checkSession().then((res) => {
			if (res?.user) setUser(res.user);
		}).catch(console.error);
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [path]);
	async function signOut$1() {
		await doSignOut();
		nav({
			to: "/",
			replace: true
		});
	}
	const initials = (user?.email || "?").slice(0, 2).toUpperCase();
	const email = user?.email || "Loading…";
	const Rail = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-[color:var(--color-sidebar)] text-[color:var(--color-sidebar-foreground)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-6 pt-7 pb-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/dashboard",
					className: "inline-flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-serif text-xl italic tracking-tight",
						children: "SkillPath AI."
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-1 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-sidebar-muted)]",
					children: "Workspace"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex-1 px-3 space-y-1",
				children: NAV.map((item) => {
					const active = item.match(path);
					const Icon = item.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						className: `group relative flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${active ? "bg-white/[0.06] text-white" : "text-[color:var(--color-sidebar-muted)] hover:bg-white/[0.04] hover:text-white"}`,
						children: [
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r bg-[color:var(--color-accent)]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: `h-[18px] w-[18px] ${active ? "text-[color:var(--color-accent)]" : ""}`,
								strokeWidth: 1.75
							}),
							item.label,
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto h-3.5 w-3.5 opacity-60" })
						]
					}, item.label);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-3 mb-4 rounded-xl border border-white/10 bg-white/[0.03] p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile",
							className: "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-accent)] text-white text-xs font-bold font-mono hover:opacity-90",
							"aria-label": "Profile",
							children: initials
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/profile",
							className: "min-w-0 flex-1 group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs font-semibold text-white group-hover:underline",
								children: email
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] uppercase tracking-wider text-[color:var(--color-sidebar-muted)]",
								children: "View profile"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: signOut$1,
							"aria-label": "Sign out",
							className: "grid h-8 w-8 place-items-center rounded-md text-[color:var(--color-sidebar-muted)] hover:text-white hover:bg-white/[0.06] transition",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
								className: "h-4 w-4",
								strokeWidth: 1.75
							})
						})
					]
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "hidden lg:flex fixed inset-y-0 left-0 w-60 z-30",
			children: Rail
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-[color:var(--color-border)] bg-white/80 backdrop-blur px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/dashboard",
				className: "inline-flex items-center gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-serif italic text-lg",
					children: "SkillPath AI."
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setOpen(true),
				className: "inline-grid h-9 w-9 place-items-center rounded-lg border border-[color:var(--color-border)]",
				"aria-label": "Open menu",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `lg:hidden fixed inset-0 z-40 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setOpen(false),
				className: `absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `absolute left-0 top-0 h-full w-72 transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setOpen(false),
					className: "absolute top-4 right-4 z-10 grid h-8 w-8 place-items-center rounded-md text-white hover:bg-white/10",
					"aria-label": "Close",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				}), Rail]
			})]
		})
	] });
}
function TopBar({ actions }) {
	const crumb = currentCrumb(useRouterState({ select: (s) => s.location.pathname }));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "hidden lg:flex items-center justify-between border-b border-[color:var(--color-border)] bg-white/70 backdrop-blur px-8 h-14 sticky top-0 z-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[color:var(--color-muted-foreground)]",
					children: "SkillPath AI"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5 text-[color:var(--color-muted-foreground)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-[color:var(--color-foreground)]",
					children: crumb
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[color:var(--color-muted-foreground)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					placeholder: "Search roadmaps…",
					className: "h-9 w-64 rounded-lg border border-[color:var(--color-border)] bg-white pl-9 pr-3 text-sm placeholder:text-[color:var(--color-muted-foreground)] focus:border-[color:var(--color-accent)]"
				})]
			}), actions ?? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/generate",
				className: "inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[color:var(--color-accent)] text-white text-sm font-medium hover:bg-[color:var(--color-accent-hover)] transition",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "h-4 w-4",
					strokeWidth: 2
				}), "New"]
			})]
		})]
	});
}
function Layout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-[color:var(--color-background)] text-[color:var(--color-foreground)] font-sans",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:pl-60",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})]
		})]
	});
}
//#endregion
export { Layout as component };
