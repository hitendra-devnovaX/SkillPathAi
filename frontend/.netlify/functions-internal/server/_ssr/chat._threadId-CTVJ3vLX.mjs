import { o as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, n as DefaultChatTransport, o as require_react, t as useChat } from "../_libs/@ai-sdk/react+[...].mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as MessageSquare, K as Check, R as Copy, b as PanelLeftOpen, j as LoaderCircle, l as Sparkles, o as Trash2, p as Send, w as MessageSquarePlus, x as PanelLeftClose } from "../_libs/lucide-react.mjs";
import { i as listThreads, n as createThread, r as deleteThread, t as Route } from "./chat._threadId-C4xm3Bkp.mjs";
import { t as Markdown } from "../_libs/react-markdown+[...].mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
import { t as rehypeHighlight } from "../_libs/rehype-highlight.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat._threadId-CTVJ3vLX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CodeBlock({ className, children }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const lang = (className || "").replace("language-", "") || "text";
	const raw = String(children ?? "").replace(/\n$/, "");
	async function onCopy() {
		try {
			await navigator.clipboard.writeText(raw);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		} catch {}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "my-4 overflow-hidden rounded-xl border border-[#1f2937] bg-[#0d1117] shadow-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between px-4 py-1.5 bg-[#161b22] border-b border-[#1f2937] text-[11px] text-slate-400 font-mono",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lang }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: onCopy,
				className: "inline-flex items-center gap-1 hover:text-white transition",
				children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), copied ? "Copied" : "Copy"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "overflow-x-auto p-4 text-[13px] leading-relaxed",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
				className: `hljs ${className || ""}`,
				children
			})
		})]
	});
}
function ChatMarkdown({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "chat-md text-[15px] leading-relaxed text-[color:var(--color-foreground)]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, {
			remarkPlugins: [remarkGfm],
			rehypePlugins: [[rehypeHighlight, {
				detect: true,
				ignoreMissing: true
			}]],
			components: {
				p: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "my-3 whitespace-pre-wrap",
					...p
				}),
				h1: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-serif text-2xl mt-5 mb-2",
					...p
				}),
				h2: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-xl mt-5 mb-2",
					...p
				}),
				h3: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-semibold text-base mt-4 mb-1.5",
					...p
				}),
				ul: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "my-3 list-disc pl-6 space-y-1",
					...p
				}),
				ol: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "my-3 list-decimal pl-6 space-y-1",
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
					className: "my-4 border-l-4 border-[color:var(--color-accent)] bg-[color:var(--color-accent-soft)]/30 px-3 py-1.5 italic",
					...p
				}),
				table: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "my-4 overflow-x-auto rounded-lg border border-[color:var(--color-border)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
						className: "w-full text-sm border-collapse",
						...p
					})
				}),
				th: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "text-left font-semibold px-3 py-2 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface-2)]",
					...p
				}),
				td: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "px-3 py-2 border-b border-[color:var(--color-border)] align-top",
					...p
				}),
				pre: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children }),
				code({ className, children, ...props }) {
					if (/language-/.test(className || "")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBlock, {
						className,
						children
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "rounded bg-[color:var(--color-surface-2)] px-1.5 py-0.5 font-mono text-[0.88em]",
						...props,
						children
					});
				}
			},
			children
		})
	});
}
function ChatPage() {
	const { threadId } = Route.useParams();
	const { threads: initialThreads, initialMessages } = Route.useLoaderData();
	const nav = useNavigate();
	const [threads, setThreads] = (0, import_react.useState)(initialThreads);
	(0, import_react.useEffect)(() => setThreads(initialThreads), [initialThreads]);
	const { messages, sendMessage, status, error } = useChat({
		id: threadId,
		messages: initialMessages,
		transport: (0, import_react.useMemo)(() => new DefaultChatTransport({
			api: "/api/chat",
			body: { threadId }
		}), [threadId])
	});
	const [input, setInput] = (0, import_react.useState)("");
	const [panelOpen, setPanelOpen] = (0, import_react.useState)(false);
	const inputRef = (0, import_react.useRef)(null);
	const scrollRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		inputRef.current?.focus();
	}, [threadId]);
	(0, import_react.useEffect)(() => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [messages, status]);
	const isBusy = status === "submitted" || status === "streaming";
	async function onSubmit(e) {
		e.preventDefault();
		const text = input.trim();
		if (!text || isBusy) return;
		setInput("");
		await sendMessage({ text });
		setTimeout(async () => {
			try {
				setThreads(await listThreads());
			} catch {}
		}, 1200);
	}
	async function onNewChat() {
		const t = await createThread();
		setThreads((prev) => [t, ...prev]);
		nav({
			to: "/chat/$threadId",
			params: { threadId: t.id }
		});
	}
	async function onDelete(id, e) {
		e.preventDefault();
		e.stopPropagation();
		if (!confirm("Delete this chat?")) return;
		await deleteThread({ data: { id } });
		const remaining = threads.filter((t) => t.id !== id);
		setThreads(remaining);
		if (id === threadId) if (remaining[0]) nav({
			to: "/chat/$threadId",
			params: { threadId: remaining[0].id }
		});
		else {
			const t = await createThread();
			setThreads([t]);
			nav({
				to: "/chat/$threadId",
				params: { threadId: t.id }
			});
		}
	}
	const ThreadList = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-3 border-b border-[color:var(--color-border)] flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: onNewChat,
			className: "flex-1 inline-flex items-center gap-2 justify-center rounded-lg bg-[color:var(--color-foreground)] text-white h-10 text-sm font-medium hover:opacity-90 transition",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "h-4 w-4" }), " New chat"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setPanelOpen(false),
			"aria-label": "Close panel",
			className: "lg:hidden h-10 w-10 grid place-items-center rounded-lg border border-[color:var(--color-border)] hover:bg-[color:var(--color-surface-2)] transition",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftClose, { className: "h-4 w-4" })
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 overflow-y-auto p-2 space-y-0.5",
		children: [threads.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-xs text-[color:var(--color-muted-foreground)] p-3",
			children: "No conversations yet."
		}), threads.map((t) => {
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: () => {
					nav({
						to: "/chat/$threadId",
						params: { threadId: t.id }
					});
					setPanelOpen(false);
				},
				className: `group flex items-center gap-2 rounded-md px-3 py-2 text-sm cursor-pointer transition ${t.id === threadId ? "bg-[color:var(--color-surface-2)] text-[color:var(--color-foreground)]" : "text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-surface-2)]"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate flex-1",
						children: t.title || "New chat"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: (e) => onDelete(t.id, e),
						"aria-label": "Delete",
						className: "opacity-0 group-hover:opacity-100 text-[color:var(--color-muted-foreground)] hover:text-red-600 transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
					})
				]
			}, t.id);
		})]
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-[calc(100dvh-3.5rem)] relative flex bg-[color:var(--color-surface-2)] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "hidden lg:flex flex-col w-72 shrink-0 border-r border-[color:var(--color-border)] bg-white",
				children: ThreadList
			}),
			panelOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setPanelOpen(false),
				className: "lg:hidden absolute inset-0 z-20 bg-black/30 backdrop-blur-[1px]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: `lg:hidden absolute z-30 top-0 left-0 h-full w-72 flex flex-col border-r border-[color:var(--color-border)] bg-white shadow-xl transition-transform duration-200 ease-out ${panelOpen ? "translate-x-0" : "-translate-x-full"}`,
				children: ThreadList
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex-1 flex flex-col min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "h-14 border-b border-[color:var(--color-border)] bg-white/70 backdrop-blur flex items-center px-4 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setPanelOpen((v) => !v),
								"aria-label": "Toggle conversations",
								className: "lg:hidden h-9 w-9 grid place-items-center rounded-lg border border-[color:var(--color-border)] hover:bg-[color:var(--color-surface-2)] transition",
								children: panelOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftClose, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeftOpen, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-[color:var(--color-accent)]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-serif italic text-lg truncate flex-1 min-w-0",
								children: "SkillPath AI"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: onNewChat,
								className: "hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[color:var(--color-border)] text-sm hover:bg-[color:var(--color-surface-2)] transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "h-4 w-4" }), " New"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: scrollRef,
						className: "flex-1 overflow-y-auto bg-gradient-to-b from-white via-white to-[color:var(--color-surface-2)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-3xl px-6 py-10 space-y-8",
							children: [
								messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-center py-20",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[color:var(--color-accent)]/10 ring-1 ring-[color:var(--color-accent)]/20",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-6 w-6 text-[color:var(--color-accent)]" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-serif italic text-3xl tracking-tight",
											children: "How can I help you learn today?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm text-[color:var(--color-muted-foreground)] max-w-md mx-auto",
											children: "Ask about any topic, plan a roadmap, or get a concept explained — thoughtfully, at your pace."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-8 grid sm:grid-cols-2 gap-2.5 max-w-xl mx-auto text-left",
											children: [
												"Explain gradient descent like I'm new to it",
												"Plan a 6-week roadmap to learn Rust",
												"Give me 5 spaced-repetition prompts on SQL joins",
												"Compare Airflow vs Prefect for a solo project"
											].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setInput(s),
												className: "group rounded-xl border border-[color:var(--color-border)] bg-white px-4 py-3 text-sm hover:border-[color:var(--color-accent)] hover:shadow-sm transition text-left flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 mt-0.5 text-[color:var(--color-accent)] opacity-60 group-hover:opacity-100 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s })]
											}, s))
										})
									]
								}),
								messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
									role: m.role,
									parts: m.parts
								}, m.id)),
								status === "submitted" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[color:var(--color-accent)]/10 ring-1 ring-[color:var(--color-accent)]/20 text-[color:var(--color-accent)]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 pt-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)] animate-bounce [animation-delay:-0.3s]" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)] animate-bounce [animation-delay:-0.15s]" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)] animate-bounce" })
										]
									})]
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700",
									children: String(error.message || error)
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
						onSubmit,
						className: "border-t border-[color:var(--color-border)] bg-white/80 backdrop-blur px-4 py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-3xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex items-end rounded-2xl border border-[color:var(--color-border)] bg-white shadow-sm focus-within:border-[color:var(--color-accent)] focus-within:ring-2 focus-within:ring-[color:var(--color-accent)]/15 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									ref: inputRef,
									value: input,
									onChange: (e) => setInput(e.target.value),
									onKeyDown: (e) => {
										if (e.key === "Enter" && !e.shiftKey) {
											e.preventDefault();
											onSubmit(e);
										}
									},
									rows: 1,
									placeholder: "Message SkillPath AI…",
									className: "flex-1 resize-none bg-transparent px-4 py-3.5 pr-14 text-sm min-h-[52px] max-h-48 focus:outline-none placeholder:text-[color:var(--color-muted-foreground)]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isBusy || !input.trim(),
									className: "absolute right-2 bottom-2 h-9 w-9 grid place-items-center rounded-xl bg-[color:var(--color-accent)] text-white hover:bg-[color:var(--color-accent-hover)] disabled:opacity-30 disabled:cursor-not-allowed transition",
									"aria-label": "Send",
									children: isBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[11px] text-[color:var(--color-muted-foreground)] text-center",
								children: "SkillPath AI can make mistakes. Enter to send · Shift+Enter for newline"
							})]
						})
					})
				]
			})
		]
	});
}
function Message({ role, parts }) {
	const text = (parts || []).filter((p) => p.type === "text").map((p) => p.text).join("");
	if (role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-end",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-[80%] rounded-2xl rounded-tr-sm bg-[color:var(--color-foreground)] text-white px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap shadow-sm",
			children: text
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[color:var(--color-accent)]/10 ring-1 ring-[color:var(--color-accent)]/20 text-[color:var(--color-accent)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 min-w-0 pt-1",
			children: text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatMarkdown, { children: text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[color:var(--color-muted-foreground)]",
				children: "…"
			})
		})]
	});
}
//#endregion
export { ChatPage as component };
