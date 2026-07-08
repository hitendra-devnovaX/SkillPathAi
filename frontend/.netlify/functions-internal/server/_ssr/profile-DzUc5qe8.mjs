import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { A as Lock, H as CircleAlert, J as Calendar, K as Check, O as Mail, i as User } from "../_libs/lucide-react.mjs";
import { t as Route } from "./profile-D7rHtYV_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-DzUc5qe8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const { user } = Route.useRouteContext();
	const [current, setCurrent] = (0, import_react.useState)("");
	const [next, setNext] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [msg, setMsg] = (0, import_react.useState)(null);
	async function updatePassword(e) {
		e.preventDefault();
		setMsg({
			type: "error",
			text: "Updating password is not implemented yet in the new auth."
		});
	}
	const initials = (user?.email || "?").slice(0, 2).toUpperCase();
	const joined = user?.created_at ? new Date(user.created_at).toLocaleDateString(void 0, {
		year: "numeric",
		month: "long",
		day: "numeric"
	}) : "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-6 py-10 space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-serif italic text-4xl tracking-tight",
				children: "Profile"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-[color:var(--color-muted-foreground)] mt-1",
				children: "Manage your account and security."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-[color:var(--color-border)] bg-white p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-16 w-16 place-items-center rounded-full bg-[color:var(--color-accent)] text-white text-lg font-bold",
						children: initials
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium truncate",
							children: user?.email || "Loading…"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[color:var(--color-muted-foreground)]",
							children: "Free plan"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-3 sm:grid-cols-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
							icon: Mail,
							label: "Email",
							value: user?.email || "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
							icon: User,
							label: "User ID",
							value: user?.id ? user.id.slice(0, 8) + "…" : "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
							icon: Calendar,
							label: "Joined",
							value: joined
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoRow, {
							icon: Check,
							label: "Status",
							value: user?.email_confirmed_at ? "Verified" : "Unverified"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-[color:var(--color-border)] bg-white p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-semibold",
							children: "Change password"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-[color:var(--color-muted-foreground)] mb-5",
						children: "Enter your current password to set a new one."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: updatePassword,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Current password",
								type: "password",
								value: current,
								onChange: setCurrent,
								autoComplete: "current-password",
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "New password",
								type: "password",
								value: next,
								onChange: setNext,
								autoComplete: "new-password",
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Confirm new password",
								type: "password",
								value: confirm,
								onChange: setConfirm,
								autoComplete: "new-password",
								required: true
							}),
							msg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-start gap-2 rounded-lg border px-3 py-2 text-sm ${msg.type === "success" ? "border-green-200 bg-green-50 text-green-800" : "border-red-200 bg-red-50 text-red-800"}`,
								children: [msg.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-4 w-4 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.text })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: loading,
								className: "inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[color:var(--color-foreground)] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50",
								children: loading ? "Updating…" : "Update password"
							})
						]
					})
				]
			})
		]
	});
}
function InfoRow({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3 rounded-lg border border-[color:var(--color-border)] px-3 py-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 text-[color:var(--color-muted-foreground)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] uppercase tracking-wider text-[color:var(--color-muted-foreground)]",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm truncate",
				children: value
			})]
		})]
	});
}
function Field({ label, type, value, onChange, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-sm font-medium mb-1.5",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type,
			value,
			onChange: (e) => onChange(e.target.value),
			className: "w-full h-10 rounded-lg border border-[color:var(--color-border)] bg-white px-3 text-sm focus:outline-none focus:border-[color:var(--color-accent)]",
			...rest
		})]
	});
}
//#endregion
export { ProfilePage as component };
