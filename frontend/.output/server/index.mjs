globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/arrow-left-B05u1t1-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-9445qoVHF3OHBXjC6sM7pE1o64s\"",
		"mtime": "2026-07-07T17:44:41.713Z",
		"size": 165,
		"path": "../public/assets/arrow-left-B05u1t1-.js"
	},
	"/assets/chat-C8LL_u4z.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"429-ZcsFBrzqLCrs18DLJFGjmIrRbLc\"",
		"mtime": "2026-07-07T17:44:41.755Z",
		"size": 1065,
		"path": "../public/assets/chat-C8LL_u4z.css"
	},
	"/assets/auth-Dwrg9pyH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18f3-3F0XdSr8qCFsVCHg9Ui1mEtDIOQ\"",
		"mtime": "2026-07-07T17:44:41.713Z",
		"size": 6387,
		"path": "../public/assets/auth-Dwrg9pyH.js"
	},
	"/assets/chat.index-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-07-07T17:44:41.715Z",
		"size": 38,
		"path": "../public/assets/chat.index-DJ7LAi8J.js"
	},
	"/assets/AnimatePresence-k8mWz0_W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106f-LYCiwDrpyZxGpcyGOKUEElc0Qm0\"",
		"mtime": "2026-07-07T17:44:41.712Z",
		"size": 4207,
		"path": "../public/assets/AnimatePresence-k8mWz0_W.js"
	},
	"/assets/createLucideIcon-D9MshBZu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d0-eTJ8EZcBaN3jjpDqlCuW/GX8i9c\"",
		"mtime": "2026-07-07T17:44:41.715Z",
		"size": 1232,
		"path": "../public/assets/createLucideIcon-D9MshBZu.js"
	},
	"/assets/chat._threadId-DzkzsBUW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-CTCPyXhizngU15X3U+xYJeSL86s\"",
		"mtime": "2026-07-07T17:44:41.714Z",
		"size": 213,
		"path": "../public/assets/chat._threadId-DzkzsBUW.js"
	},
	"/assets/check-C-wMoSRE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c-vaR5bUdTUx6Lbpxlqjk5l9nd5os\"",
		"mtime": "2026-07-07T17:44:41.715Z",
		"size": 124,
		"path": "../public/assets/check-C-wMoSRE.js"
	},
	"/assets/geist-mono-cyrillic-400-normal-CeA7eGSt.woff": {
		"type": "font/woff",
		"etag": "\"1b44-y2jalNf2lOUfcEBiRU/jit23Ac8\"",
		"mtime": "2026-07-07T17:44:41.755Z",
		"size": 6980,
		"path": "../public/assets/geist-mono-cyrillic-400-normal-CeA7eGSt.woff"
	},
	"/assets/dashboard-BMkOLH3T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a00-gPbBbXhcjuGAR8/C3AUgIL9GQOQ\"",
		"mtime": "2026-07-07T17:44:41.716Z",
		"size": 10752,
		"path": "../public/assets/dashboard-BMkOLH3T.js"
	},
	"/assets/geist-mono-cyrillic-400-normal-DoshcOXv.woff2": {
		"type": "font/woff2",
		"etag": "\"15b0-m8cPdWc2N3MzfPfv5dp1NG0E6eo\"",
		"mtime": "2026-07-07T17:44:41.756Z",
		"size": 5552,
		"path": "../public/assets/geist-mono-cyrillic-400-normal-DoshcOXv.woff2"
	},
	"/assets/geist-mono-cyrillic-500-normal-BkE2O7RC.woff2": {
		"type": "font/woff2",
		"etag": "\"1650-lKhBvM0Tg/CTEonH2GbGFzyiUUI\"",
		"mtime": "2026-07-07T17:44:41.757Z",
		"size": 5712,
		"path": "../public/assets/geist-mono-cyrillic-500-normal-BkE2O7RC.woff2"
	},
	"/assets/geist-mono-latin-400-normal-BXAprPdR.woff": {
		"type": "font/woff",
		"etag": "\"4200-svpyWDKoCOovNMCWUAW+EfE5mEc\"",
		"mtime": "2026-07-07T17:44:41.757Z",
		"size": 16896,
		"path": "../public/assets/geist-mono-latin-400-normal-BXAprPdR.woff"
	},
	"/assets/geist-mono-latin-500-normal-C3sF8Y1B.woff2": {
		"type": "font/woff2",
		"etag": "\"3444-JFC/qY/dtsY1Bxw4ZV2ByZ6oG8w\"",
		"mtime": "2026-07-07T17:44:41.758Z",
		"size": 13380,
		"path": "../public/assets/geist-mono-latin-500-normal-C3sF8Y1B.woff2"
	},
	"/assets/geist-mono-latin-400-normal-DKaoCDn5.woff2": {
		"type": "font/woff2",
		"etag": "\"31f8-4XCZThKxKbPgoG1+GvX1iKTg3KA\"",
		"mtime": "2026-07-07T17:44:41.757Z",
		"size": 12792,
		"path": "../public/assets/geist-mono-latin-400-normal-DKaoCDn5.woff2"
	},
	"/assets/chat._threadId-BQ2w_BQm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5887b-bEqvw1tW2MkCEInYF+GwkDo3+oU\"",
		"mtime": "2026-07-07T17:44:41.714Z",
		"size": 362619,
		"path": "../public/assets/chat._threadId-BQ2w_BQm.js"
	},
	"/assets/geist-mono-latin-500-normal-YfPbDI_o.woff": {
		"type": "font/woff",
		"etag": "\"43e4-/W3MdrXwOxxe+mvB3NhLL0KjP1I\"",
		"mtime": "2026-07-07T17:44:41.759Z",
		"size": 17380,
		"path": "../public/assets/geist-mono-latin-500-normal-YfPbDI_o.woff"
	},
	"/assets/geist-mono-latin-ext-400-normal-a1APXIwD.woff": {
		"type": "font/woff",
		"etag": "\"24a8-uZNajL0c1YXhdWny2scYCa8rGG8\"",
		"mtime": "2026-07-07T17:44:41.760Z",
		"size": 9384,
		"path": "../public/assets/geist-mono-latin-ext-400-normal-a1APXIwD.woff"
	},
	"/assets/geist-mono-latin-ext-500-normal-CDyCFkgU.woff2": {
		"type": "font/woff2",
		"etag": "\"1bac-8IRkTo5IidCbeGaBTNr6tcZlZpE\"",
		"mtime": "2026-07-07T17:44:41.760Z",
		"size": 7084,
		"path": "../public/assets/geist-mono-latin-ext-500-normal-CDyCFkgU.woff2"
	},
	"/assets/geist-mono-latin-ext-400-normal-C1xxG8eb.woff2": {
		"type": "font/woff2",
		"etag": "\"1b74-KOU4L8w7ulTOnqrP5B5Oq6x1IoU\"",
		"mtime": "2026-07-07T17:44:41.759Z",
		"size": 7028,
		"path": "../public/assets/geist-mono-latin-ext-400-normal-C1xxG8eb.woff2"
	},
	"/assets/geist-mono-latin-ext-500-normal-CzSM7th5.woff": {
		"type": "font/woff",
		"etag": "\"2528-JkrhaC2axfC2sARSvVYEBEaQCzM\"",
		"mtime": "2026-07-07T17:44:41.760Z",
		"size": 9512,
		"path": "../public/assets/geist-mono-latin-ext-500-normal-CzSM7th5.woff"
	},
	"/assets/geist-mono-symbols2-500-normal-BYvOiszX.woff": {
		"type": "font/woff",
		"etag": "\"125c-uSt+b7EAGd72b4qiFsUHZWoECME\"",
		"mtime": "2026-07-07T17:44:41.761Z",
		"size": 4700,
		"path": "../public/assets/geist-mono-symbols2-500-normal-BYvOiszX.woff"
	},
	"/assets/geist-mono-symbols2-400-normal-B5fXMCGq.woff": {
		"type": "font/woff",
		"etag": "\"1280-4VffooxZdQ96CV3Oxm9M8om1N+4\"",
		"mtime": "2026-07-07T17:44:41.761Z",
		"size": 4736,
		"path": "../public/assets/geist-mono-symbols2-400-normal-B5fXMCGq.woff"
	},
	"/assets/geist-mono-vietnamese-400-normal-CyOwoevh.woff": {
		"type": "font/woff",
		"etag": "\"1420-genfLuug01mTL5bmtlwlzdVDpio\"",
		"mtime": "2026-07-07T17:44:41.762Z",
		"size": 5152,
		"path": "../public/assets/geist-mono-vietnamese-400-normal-CyOwoevh.woff"
	},
	"/assets/geist-mono-cyrillic-500-normal-BgLpzsdg.woff": {
		"type": "font/woff",
		"etag": "\"1c0c-xtgz8bsK8/hVh+8q4fb+1m6sFiI\"",
		"mtime": "2026-07-07T17:44:41.756Z",
		"size": 7180,
		"path": "../public/assets/geist-mono-cyrillic-500-normal-BgLpzsdg.woff"
	},
	"/assets/geist-mono-vietnamese-500-normal-Do_laDd2.woff": {
		"type": "font/woff",
		"etag": "\"1488-Lyzt/KbainkS/fv0+LheX9rJEmk\"",
		"mtime": "2026-07-07T17:44:41.762Z",
		"size": 5256,
		"path": "../public/assets/geist-mono-vietnamese-500-normal-Do_laDd2.woff"
	},
	"/assets/generate-bjRS4S_w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3438-TvbqoTwCzn1pnHXB6ZAIq4SzcNs\"",
		"mtime": "2026-07-07T17:44:41.716Z",
		"size": 13368,
		"path": "../public/assets/generate-bjRS4S_w.js"
	},
	"/assets/index-B42bzHGq.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"cb08-xrAhevLn3my72nZnHqXqDZpr9vs\"",
		"mtime": "2026-07-07T17:44:41.763Z",
		"size": 51976,
		"path": "../public/assets/index-B42bzHGq.css"
	},
	"/assets/inter-cyrillic-400-normal-obahsSVq.woff2": {
		"type": "font/woff2",
		"etag": "\"1e20-2UATdNvSyhAwBTFW7JWXRnJeZyk\"",
		"mtime": "2026-07-07T17:44:41.763Z",
		"size": 7712,
		"path": "../public/assets/inter-cyrillic-400-normal-obahsSVq.woff2"
	},
	"/assets/inter-cyrillic-500-normal-BasfLYem.woff2": {
		"type": "font/woff2",
		"etag": "\"1edc-4p+L4DlZmQVqry+RH9lMmJQ+P0U\"",
		"mtime": "2026-07-07T17:44:41.764Z",
		"size": 7900,
		"path": "../public/assets/inter-cyrillic-500-normal-BasfLYem.woff2"
	},
	"/assets/inter-cyrillic-600-normal-4D_pXhcN.woff": {
		"type": "font/woff",
		"etag": "\"26d0-I2CCKTFIJy7UNImTmVTFMc8WGWM\"",
		"mtime": "2026-07-07T17:44:41.764Z",
		"size": 9936,
		"path": "../public/assets/inter-cyrillic-600-normal-4D_pXhcN.woff"
	},
	"/assets/inter-cyrillic-500-normal-CxZf_p3X.woff": {
		"type": "font/woff",
		"etag": "\"26d4-lAKYDJFVYDMKcLY/oR+ZyfOsllA\"",
		"mtime": "2026-07-07T17:44:41.764Z",
		"size": 9940,
		"path": "../public/assets/inter-cyrillic-500-normal-CxZf_p3X.woff"
	},
	"/assets/inter-cyrillic-400-normal-HOLc17fK.woff": {
		"type": "font/woff",
		"etag": "\"2634-ivoNz55T3CYjsRGYVvI78V6Hg84\"",
		"mtime": "2026-07-07T17:44:41.763Z",
		"size": 9780,
		"path": "../public/assets/inter-cyrillic-400-normal-HOLc17fK.woff"
	},
	"/assets/inter-cyrillic-600-normal-CWCymEST.woff2": {
		"type": "font/woff2",
		"etag": "\"1f24-tca4CMW+seK3RqmUMU0o0VZmyqg\"",
		"mtime": "2026-07-07T17:44:41.765Z",
		"size": 7972,
		"path": "../public/assets/inter-cyrillic-600-normal-CWCymEST.woff2"
	},
	"/assets/index-mVMezpbZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f6c8-ADs4g5MY9HKuuKiOaNpE/+dU4t0\"",
		"mtime": "2026-07-07T17:44:41.712Z",
		"size": 325320,
		"path": "../public/assets/index-mVMezpbZ.js"
	},
	"/assets/inter-cyrillic-ext-400-normal-BQZuk6qB.woff2": {
		"type": "font/woff2",
		"etag": "\"27f8-vx2gCiZcZIS7BSyHWqEe1Lm5p8Y\"",
		"mtime": "2026-07-07T17:44:41.765Z",
		"size": 10232,
		"path": "../public/assets/inter-cyrillic-ext-400-normal-BQZuk6qB.woff2"
	},
	"/assets/inter-cyrillic-ext-400-normal-DQukG94-.woff": {
		"type": "font/woff",
		"etag": "\"3418-0efK3fiFhInlHHjq0SFm+GVey2Y\"",
		"mtime": "2026-07-07T17:44:41.766Z",
		"size": 13336,
		"path": "../public/assets/inter-cyrillic-ext-400-normal-DQukG94-.woff"
	},
	"/assets/inter-cyrillic-ext-500-normal-B0yAr1jD.woff2": {
		"type": "font/woff2",
		"etag": "\"28c0-a4jJ9g181ZteaPVR7IOs0hVwtQg\"",
		"mtime": "2026-07-07T17:44:41.766Z",
		"size": 10432,
		"path": "../public/assets/inter-cyrillic-ext-500-normal-B0yAr1jD.woff2"
	},
	"/assets/inter-cyrillic-ext-500-normal-BmqWE9Dz.woff": {
		"type": "font/woff",
		"etag": "\"348c-1TbeWRwD3bVotPqIc3c/7sVxfo0\"",
		"mtime": "2026-07-07T17:44:41.766Z",
		"size": 13452,
		"path": "../public/assets/inter-cyrillic-ext-500-normal-BmqWE9Dz.woff"
	},
	"/assets/inter-cyrillic-ext-600-normal-Bcila6Z-.woff": {
		"type": "font/woff",
		"etag": "\"3498-zNJjP5Amk16bEdqbbZNObDtX308\"",
		"mtime": "2026-07-07T17:44:41.767Z",
		"size": 13464,
		"path": "../public/assets/inter-cyrillic-ext-600-normal-Bcila6Z-.woff"
	},
	"/assets/inter-cyrillic-ext-600-normal-Dfes3d0z.woff2": {
		"type": "font/woff2",
		"etag": "\"28f4-KdWYNIoSwUf7MLulzakpM8nepFc\"",
		"mtime": "2026-07-07T17:44:41.767Z",
		"size": 10484,
		"path": "../public/assets/inter-cyrillic-ext-600-normal-Dfes3d0z.woff2"
	},
	"/assets/inter-greek-400-normal-B4URO6DV.woff2": {
		"type": "font/woff2",
		"etag": "\"1e60-ha06h5lB7nxuWvNKf61Dcnc1d1I\"",
		"mtime": "2026-07-07T17:44:41.768Z",
		"size": 7776,
		"path": "../public/assets/inter-greek-400-normal-B4URO6DV.woff2"
	},
	"/assets/inter-greek-400-normal-q2sYcFCs.woff": {
		"type": "font/woff",
		"etag": "\"26c4-bdX1N3nNMZxQdZJFiVUIvfgvPUk\"",
		"mtime": "2026-07-07T17:44:41.768Z",
		"size": 9924,
		"path": "../public/assets/inter-greek-400-normal-q2sYcFCs.woff"
	},
	"/assets/inter-greek-500-normal-BIZE56-Y.woff2": {
		"type": "font/woff2",
		"etag": "\"1ef0-rzB1Hth7JnUPaEXqA8yr0SpwMxk\"",
		"mtime": "2026-07-07T17:44:41.768Z",
		"size": 7920,
		"path": "../public/assets/inter-greek-500-normal-BIZE56-Y.woff2"
	},
	"/assets/inter-greek-500-normal-Xzm54t5V.woff": {
		"type": "font/woff",
		"etag": "\"26fc-aBzOXUzctfu1t0AWou6edVMARPA\"",
		"mtime": "2026-07-07T17:44:41.769Z",
		"size": 9980,
		"path": "../public/assets/inter-greek-500-normal-Xzm54t5V.woff"
	},
	"/assets/inter-greek-600-normal-BZpKdvQh.woff": {
		"type": "font/woff",
		"etag": "\"2730-u0VEy1HjIfUMvAeVgiAlRXW3Gg0\"",
		"mtime": "2026-07-07T17:44:41.769Z",
		"size": 10032,
		"path": "../public/assets/inter-greek-600-normal-BZpKdvQh.woff"
	},
	"/assets/inter-greek-600-normal-plRanbMR.woff2": {
		"type": "font/woff2",
		"etag": "\"1f08-dL8q9T10oywr5Ie+w0fBRkD/K6s\"",
		"mtime": "2026-07-07T17:44:41.770Z",
		"size": 7944,
		"path": "../public/assets/inter-greek-600-normal-plRanbMR.woff2"
	},
	"/assets/inter-greek-ext-400-normal-KugGGMne.woff": {
		"type": "font/woff",
		"etag": "\"1b98-M0BooO/fFnrQlgRJzUMnDMWQ/Qo\"",
		"mtime": "2026-07-07T17:44:41.771Z",
		"size": 7064,
		"path": "../public/assets/inter-greek-ext-400-normal-KugGGMne.woff"
	},
	"/assets/inter-greek-ext-400-normal-DGGRlc-M.woff2": {
		"type": "font/woff2",
		"etag": "\"1490-FueWPOzdNQpScjKjfRcVv5Yv1HM\"",
		"mtime": "2026-07-07T17:44:41.770Z",
		"size": 5264,
		"path": "../public/assets/inter-greek-ext-400-normal-DGGRlc-M.woff2"
	},
	"/assets/inter-greek-ext-500-normal-2j5mBUwD.woff": {
		"type": "font/woff",
		"etag": "\"1c18-qcQk7wkL8ZD2jgfjekhd8K3qWn0\"",
		"mtime": "2026-07-07T17:44:41.771Z",
		"size": 7192,
		"path": "../public/assets/inter-greek-ext-500-normal-2j5mBUwD.woff"
	},
	"/assets/inter-greek-ext-500-normal-C4iEst2y.woff2": {
		"type": "font/woff2",
		"etag": "\"1534-eUg1Jo5WjHY2xgQTOkilC7LKn3I\"",
		"mtime": "2026-07-07T17:44:41.772Z",
		"size": 5428,
		"path": "../public/assets/inter-greek-ext-500-normal-C4iEst2y.woff2"
	},
	"/assets/inter-greek-ext-600-normal-DRtmH8MT.woff2": {
		"type": "font/woff2",
		"etag": "\"1538-GoE9+rMXdldLs0MUbnyI6GfidCU\"",
		"mtime": "2026-07-07T17:44:41.773Z",
		"size": 5432,
		"path": "../public/assets/inter-greek-ext-600-normal-DRtmH8MT.woff2"
	},
	"/assets/inter-greek-ext-600-normal-B8X0CLgF.woff": {
		"type": "font/woff",
		"etag": "\"1c2c-ceWCifetUVyF5uPKYdA318gl/j8\"",
		"mtime": "2026-07-07T17:44:41.773Z",
		"size": 7212,
		"path": "../public/assets/inter-greek-ext-600-normal-B8X0CLgF.woff"
	},
	"/assets/inter-latin-400-normal-CyCys3Eg.woff": {
		"type": "font/woff",
		"etag": "\"77e8-SbvLwKxssThdk7eEO6Aafq1EDIA\"",
		"mtime": "2026-07-07T17:44:41.774Z",
		"size": 30696,
		"path": "../public/assets/inter-latin-400-normal-CyCys3Eg.woff"
	},
	"/assets/inter-latin-400-normal-C38fXH4l.woff2": {
		"type": "font/woff2",
		"etag": "\"5c70-aPZFxrb/EuJcVLE9TtEZ5jHcuyY\"",
		"mtime": "2026-07-07T17:44:41.773Z",
		"size": 23664,
		"path": "../public/assets/inter-latin-400-normal-C38fXH4l.woff2"
	},
	"/assets/inter-latin-500-normal-BL9OpVg8.woff": {
		"type": "font/woff",
		"etag": "\"7a34-RiJoWDij89wbmUrQ9vApTdR9iMs\"",
		"mtime": "2026-07-07T17:44:41.774Z",
		"size": 31284,
		"path": "../public/assets/inter-latin-500-normal-BL9OpVg8.woff"
	},
	"/assets/inter-latin-500-normal-Cerq10X2.woff2": {
		"type": "font/woff2",
		"etag": "\"5ed0-a2bHQb+Lw84kivBLIFGmSKODkdY\"",
		"mtime": "2026-07-07T17:44:41.774Z",
		"size": 24272,
		"path": "../public/assets/inter-latin-500-normal-Cerq10X2.woff2"
	},
	"/assets/inter-latin-600-normal-CiBQ2DWP.woff": {
		"type": "font/woff",
		"etag": "\"7a1c-7yTNkhBBRpiqSdmpUeo8hP6GAv8\"",
		"mtime": "2026-07-07T17:44:41.776Z",
		"size": 31260,
		"path": "../public/assets/inter-latin-600-normal-CiBQ2DWP.woff"
	},
	"/assets/inter-latin-600-normal-LgqL8muc.woff2": {
		"type": "font/woff2",
		"etag": "\"5f84-4NYfbcUR1koHKy9NyU4VXs8btvY\"",
		"mtime": "2026-07-07T17:44:41.776Z",
		"size": 24452,
		"path": "../public/assets/inter-latin-600-normal-LgqL8muc.woff2"
	},
	"/assets/inter-latin-ext-500-normal-BxGbmqWO.woff": {
		"type": "font/woff",
		"etag": "\"bd6c-QCyyMz9w4NbwgJiEMxZozI/r+Ds\"",
		"mtime": "2026-07-07T17:44:41.777Z",
		"size": 48492,
		"path": "../public/assets/inter-latin-ext-500-normal-BxGbmqWO.woff"
	},
	"/assets/inter-latin-ext-400-normal-77YHD8bZ.woff": {
		"type": "font/woff",
		"etag": "\"b9c8-Bhja6T6VCwLwb1wadgBSy3MfJBM\"",
		"mtime": "2026-07-07T17:44:41.776Z",
		"size": 47560,
		"path": "../public/assets/inter-latin-ext-400-normal-77YHD8bZ.woff"
	},
	"/assets/inter-latin-ext-400-normal-C1nco2VV.woff2": {
		"type": "font/woff2",
		"etag": "\"88b8-G/H4NxekwCldh2+r75P8W7SzF98\"",
		"mtime": "2026-07-07T17:44:41.777Z",
		"size": 35e3,
		"path": "../public/assets/inter-latin-ext-400-normal-C1nco2VV.woff2"
	},
	"/assets/inter-latin-ext-600-normal-CIVaiw4L.woff": {
		"type": "font/woff",
		"etag": "\"be1c-8cD1HFH6FU9hlLytWwPGGUY70n4\"",
		"mtime": "2026-07-07T17:44:41.778Z",
		"size": 48668,
		"path": "../public/assets/inter-latin-ext-600-normal-CIVaiw4L.woff"
	},
	"/assets/inter-latin-ext-500-normal-CV4jyFjo.woff2": {
		"type": "font/woff2",
		"etag": "\"8cb8-ncqRX/i2leXjDT1PI3s6qVpmf6g\"",
		"mtime": "2026-07-07T17:44:41.778Z",
		"size": 36024,
		"path": "../public/assets/inter-latin-ext-500-normal-CV4jyFjo.woff2"
	},
	"/assets/inter-vietnamese-400-normal-Bbgyi5SW.woff": {
		"type": "font/woff",
		"etag": "\"1964-Uz2qf+4P37GRYrj2tnfiNdz3cwc\"",
		"mtime": "2026-07-07T17:44:41.779Z",
		"size": 6500,
		"path": "../public/assets/inter-vietnamese-400-normal-Bbgyi5SW.woff"
	},
	"/assets/inter-vietnamese-400-normal-DMkecbls.woff2": {
		"type": "font/woff2",
		"etag": "\"136c-x5LSIOvtcMpNpAaXtHsgRr9Y068\"",
		"mtime": "2026-07-07T17:44:41.779Z",
		"size": 4972,
		"path": "../public/assets/inter-vietnamese-400-normal-DMkecbls.woff2"
	},
	"/assets/inter-latin-ext-600-normal-D2bJ5OIk.woff2": {
		"type": "font/woff2",
		"etag": "\"8da4-7QGAEIYrxx26VfuVX2p4gRkHOKo\"",
		"mtime": "2026-07-07T17:44:41.778Z",
		"size": 36260,
		"path": "../public/assets/inter-latin-ext-600-normal-D2bJ5OIk.woff2"
	},
	"/assets/inter-vietnamese-500-normal-DOriooB6.woff2": {
		"type": "font/woff2",
		"etag": "\"13f8-CUM23jWJKM6nB7lsyh1fHy5MoZ4\"",
		"mtime": "2026-07-07T17:44:41.780Z",
		"size": 5112,
		"path": "../public/assets/inter-vietnamese-500-normal-DOriooB6.woff2"
	},
	"/assets/inter-vietnamese-500-normal-mJboJaSs.woff": {
		"type": "font/woff",
		"etag": "\"19c4-GIi0pWixVrurGnEPzcWNPRmQHPA\"",
		"mtime": "2026-07-07T17:44:41.780Z",
		"size": 6596,
		"path": "../public/assets/inter-vietnamese-500-normal-mJboJaSs.woff"
	},
	"/assets/inter-vietnamese-600-normal-BuLX-rYi.woff": {
		"type": "font/woff",
		"etag": "\"19f0-dZ/EhN2gqjVMAOO8T5PiEnOw62w\"",
		"mtime": "2026-07-07T17:44:41.781Z",
		"size": 6640,
		"path": "../public/assets/inter-vietnamese-600-normal-BuLX-rYi.woff"
	},
	"/assets/inter-vietnamese-600-normal-Cc8MFFhd.woff2": {
		"type": "font/woff2",
		"etag": "\"13ec-+Z5aj32FhioUUaW+56MD6v89VjU\"",
		"mtime": "2026-07-07T17:44:41.781Z",
		"size": 5100,
		"path": "../public/assets/inter-vietnamese-600-normal-Cc8MFFhd.woff2"
	},
	"/assets/jsx-runtime-CZcjcDnw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e3-jCOgwIq6oGNLw0tt5XnD3UYp7FI\"",
		"mtime": "2026-07-07T17:44:41.718Z",
		"size": 1251,
		"path": "../public/assets/jsx-runtime-CZcjcDnw.js"
	},
	"/assets/KaTeX_AMS-Regular-BQhdFMY1.woff2": {
		"type": "font/woff2",
		"etag": "\"6dac-NElHQ3Nv2nVxl9FvzGpuGnkxfIY\"",
		"mtime": "2026-07-07T17:44:41.728Z",
		"size": 28076,
		"path": "../public/assets/KaTeX_AMS-Regular-BQhdFMY1.woff2"
	},
	"/assets/KaTeX_AMS-Regular-DMm9YOAa.woff": {
		"type": "font/woff",
		"etag": "\"82ec-ma2i3jIA55UUPWOSMsNESwgBgjU\"",
		"mtime": "2026-07-07T17:44:41.729Z",
		"size": 33516,
		"path": "../public/assets/KaTeX_AMS-Regular-DMm9YOAa.woff"
	},
	"/assets/KaTeX_AMS-Regular-DRggAlZN.ttf": {
		"type": "font/ttf",
		"etag": "\"f890-Hf0O5uMPihwjmZ2dll24cAtany4\"",
		"mtime": "2026-07-07T17:44:41.729Z",
		"size": 63632,
		"path": "../public/assets/KaTeX_AMS-Regular-DRggAlZN.ttf"
	},
	"/assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf": {
		"type": "font/ttf",
		"etag": "\"3050-j6tziha6j7fnACoHXwNqRVpFxug\"",
		"mtime": "2026-07-07T17:44:41.729Z",
		"size": 12368,
		"path": "../public/assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf"
	},
	"/assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2": {
		"type": "font/woff2",
		"etag": "\"1b00-W/pJysRs0derE1E4jTfBGvWbphU\"",
		"mtime": "2026-07-07T17:44:41.730Z",
		"size": 6912,
		"path": "../public/assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2"
	},
	"/assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff": {
		"type": "font/woff",
		"etag": "\"1de8-Gm85vXDJt0cTB431991hCPm604s\"",
		"mtime": "2026-07-07T17:44:41.731Z",
		"size": 7656,
		"path": "../public/assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff"
	},
	"/assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff": {
		"type": "font/woff",
		"etag": "\"1e24-3SOsD7CsRpsGJEhep41wD2NhQgM\"",
		"mtime": "2026-07-07T17:44:41.730Z",
		"size": 7716,
		"path": "../public/assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff"
	},
	"/assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2": {
		"type": "font/woff2",
		"etag": "\"1afc-n4B34LOKKQzZt7E2sKwpyDdegaY\"",
		"mtime": "2026-07-07T17:44:41.732Z",
		"size": 6908,
		"path": "../public/assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2"
	},
	"/assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf": {
		"type": "font/ttf",
		"etag": "\"3038-JvJqE+an0KabSPYqzTGoGWvOf24\"",
		"mtime": "2026-07-07T17:44:41.732Z",
		"size": 12344,
		"path": "../public/assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf"
	},
	"/assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf": {
		"type": "font/ttf",
		"etag": "\"4c80-TgjdADgxJOfNlpcMyw++NcnvqqM\"",
		"mtime": "2026-07-07T17:44:41.732Z",
		"size": 19584,
		"path": "../public/assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf"
	},
	"/assets/KaTeX_Fraktur-Bold-BsDP51OF.woff": {
		"type": "font/woff",
		"etag": "\"33f0-W7r9UB8mIhlCavfyDBEDu0tzJZI\"",
		"mtime": "2026-07-07T17:44:41.733Z",
		"size": 13296,
		"path": "../public/assets/KaTeX_Fraktur-Bold-BsDP51OF.woff"
	},
	"/assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2": {
		"type": "font/woff2",
		"etag": "\"2c54-+Y+JJy7KEa5BdnLFmg+qaoiAWok\"",
		"mtime": "2026-07-07T17:44:41.733Z",
		"size": 11348,
		"path": "../public/assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2"
	},
	"/assets/KaTeX_Fraktur-Regular-CB_wures.ttf": {
		"type": "font/ttf",
		"etag": "\"4c74-F9tAiC3V8UBiXyjdlMQwReGJPpg\"",
		"mtime": "2026-07-07T17:44:41.734Z",
		"size": 19572,
		"path": "../public/assets/KaTeX_Fraktur-Regular-CB_wures.ttf"
	},
	"/assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2": {
		"type": "font/woff2",
		"etag": "\"2c34-pXZMbieE0CggwLkECJ8/rHmL5Po\"",
		"mtime": "2026-07-07T17:44:41.734Z",
		"size": 11316,
		"path": "../public/assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2"
	},
	"/assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff": {
		"type": "font/woff",
		"etag": "\"3398-b3VjdjYPCBW0SGL1f3let8HNTbI\"",
		"mtime": "2026-07-07T17:44:41.734Z",
		"size": 13208,
		"path": "../public/assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff"
	},
	"/assets/KaTeX_Main-Bold-Jm3AIy58.woff": {
		"type": "font/woff",
		"etag": "\"74d8-9po2JQ6ubooCFzqZCapihCi6IGA\"",
		"mtime": "2026-07-07T17:44:41.735Z",
		"size": 29912,
		"path": "../public/assets/KaTeX_Main-Bold-Jm3AIy58.woff"
	},
	"/assets/KaTeX_Main-Bold-Cx986IdX.woff2": {
		"type": "font/woff2",
		"etag": "\"62ec-MQUKGxsSP7LFnK0fdLff+Q3rj84\"",
		"mtime": "2026-07-07T17:44:41.735Z",
		"size": 25324,
		"path": "../public/assets/KaTeX_Main-Bold-Cx986IdX.woff2"
	},
	"/assets/KaTeX_Main-Bold-waoOVXN0.ttf": {
		"type": "font/ttf",
		"etag": "\"c888-QTqz3D/DpXUidbriyuZ+tY8rMvA\"",
		"mtime": "2026-07-07T17:44:41.736Z",
		"size": 51336,
		"path": "../public/assets/KaTeX_Main-Bold-waoOVXN0.ttf"
	},
	"/assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2": {
		"type": "font/woff2",
		"etag": "\"418c-pKSQW4sSb5/9VT0hpyoMJOlIA0U\"",
		"mtime": "2026-07-07T17:44:41.736Z",
		"size": 16780,
		"path": "../public/assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2"
	},
	"/assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf": {
		"type": "font/ttf",
		"etag": "\"80c8-umRk5EL9UK73Z4kkug8tlYHruwc\"",
		"mtime": "2026-07-07T17:44:41.736Z",
		"size": 32968,
		"path": "../public/assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf"
	},
	"/assets/KaTeX_Main-Italic-3WenGoN9.ttf": {
		"type": "font/ttf",
		"etag": "\"832c-HVZoorlK59vu/dfNaNmP6dWCXgc\"",
		"mtime": "2026-07-07T17:44:41.737Z",
		"size": 33580,
		"path": "../public/assets/KaTeX_Main-Italic-3WenGoN9.ttf"
	},
	"/assets/KaTeX_Main-BoldItalic-SpSLRI95.woff": {
		"type": "font/woff",
		"etag": "\"4bd4-A4u9yIh6lzCtlBR/xXxv9N+0hBE\"",
		"mtime": "2026-07-07T17:44:41.737Z",
		"size": 19412,
		"path": "../public/assets/KaTeX_Main-BoldItalic-SpSLRI95.woff"
	},
	"/assets/KaTeX_Main-Italic-BMLOBm91.woff": {
		"type": "font/woff",
		"etag": "\"4cdc-fIWJITvHAD4sIzS1HKQVKFiYer0\"",
		"mtime": "2026-07-07T17:44:41.738Z",
		"size": 19676,
		"path": "../public/assets/KaTeX_Main-Italic-BMLOBm91.woff"
	},
	"/assets/KaTeX_Main-Italic-NWA7e6Wa.woff2": {
		"type": "font/woff2",
		"etag": "\"425c-ybK1/9LyeqXGtvm6QaeytOZhAtM\"",
		"mtime": "2026-07-07T17:44:41.738Z",
		"size": 16988,
		"path": "../public/assets/KaTeX_Main-Italic-NWA7e6Wa.woff2"
	},
	"/assets/KaTeX_Main-Regular-B22Nviop.woff2": {
		"type": "font/woff2",
		"etag": "\"66a0-yIQIbCXOyFWBYLICb5Bu99o1cKw\"",
		"mtime": "2026-07-07T17:44:41.739Z",
		"size": 26272,
		"path": "../public/assets/KaTeX_Main-Regular-B22Nviop.woff2"
	},
	"/assets/KaTeX_Main-Regular-Dr94JaBh.woff": {
		"type": "font/woff",
		"etag": "\"7834-/crlS6HUY17oWlRizByX5SHP1RU\"",
		"mtime": "2026-07-07T17:44:41.739Z",
		"size": 30772,
		"path": "../public/assets/KaTeX_Main-Regular-Dr94JaBh.woff"
	},
	"/assets/KaTeX_Main-Regular-ypZvNtVU.ttf": {
		"type": "font/ttf",
		"etag": "\"d14c-h0TbbvjDCePchfG76YBSCti3v9Q\"",
		"mtime": "2026-07-07T17:44:41.740Z",
		"size": 53580,
		"path": "../public/assets/KaTeX_Main-Regular-ypZvNtVU.ttf"
	},
	"/assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf": {
		"type": "font/ttf",
		"etag": "\"79dc-6AzEwjLSB192KlLUa+tP+9N6Xxo\"",
		"mtime": "2026-07-07T17:44:41.740Z",
		"size": 31196,
		"path": "../public/assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf"
	},
	"/assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff": {
		"type": "font/woff",
		"etag": "\"48ec-1U5kgNbUBGxqVhmqODuqWXH7igw\"",
		"mtime": "2026-07-07T17:44:41.741Z",
		"size": 18668,
		"path": "../public/assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff"
	},
	"/assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2": {
		"type": "font/woff2",
		"etag": "\"4010-j8udLeZaxxoMT92YYXPbcwWS7Yo\"",
		"mtime": "2026-07-07T17:44:41.741Z",
		"size": 16400,
		"path": "../public/assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2"
	},
	"/assets/KaTeX_Math-Italic-flOr_0UB.ttf": {
		"type": "font/ttf",
		"etag": "\"7a4c-npoQ2Ppa2Iyez6SQKt3U2SWAsrw\"",
		"mtime": "2026-07-07T17:44:41.742Z",
		"size": 31308,
		"path": "../public/assets/KaTeX_Math-Italic-flOr_0UB.ttf"
	},
	"/assets/KaTeX_Math-Italic-DA0__PXp.woff": {
		"type": "font/woff",
		"etag": "\"493c-HBtIc54ctL4T3djAvCed3oUb26A\"",
		"mtime": "2026-07-07T17:44:41.742Z",
		"size": 18748,
		"path": "../public/assets/KaTeX_Math-Italic-DA0__PXp.woff"
	},
	"/assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf": {
		"type": "font/ttf",
		"etag": "\"5fb8-ILRfU0a2htUsRFdFOT0XB7uI7B0\"",
		"mtime": "2026-07-07T17:44:41.743Z",
		"size": 24504,
		"path": "../public/assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf"
	},
	"/assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2": {
		"type": "font/woff2",
		"etag": "\"2fb8-iG5heXpSXUqvzgqvV0FP366huHM\"",
		"mtime": "2026-07-07T17:44:41.743Z",
		"size": 12216,
		"path": "../public/assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2"
	},
	"/assets/KaTeX_Math-Italic-t53AETM-.woff2": {
		"type": "font/woff2",
		"etag": "\"4038-20iD0M/5XstcA0EOMoOnN8Ue1gQ\"",
		"mtime": "2026-07-07T17:44:41.742Z",
		"size": 16440,
		"path": "../public/assets/KaTeX_Math-Italic-t53AETM-.woff2"
	},
	"/assets/KaTeX_SansSerif-Italic-DN2j7dab.woff": {
		"type": "font/woff",
		"etag": "\"3720-dWSjZrdv2DcEHCS+70xVgKWt1A4\"",
		"mtime": "2026-07-07T17:44:41.745Z",
		"size": 14112,
		"path": "../public/assets/KaTeX_SansSerif-Italic-DN2j7dab.woff"
	},
	"/assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff": {
		"type": "font/woff",
		"etag": "\"3848-or7dyKPU0IAo1wd3btvU0k8uwPw\"",
		"mtime": "2026-07-07T17:44:41.744Z",
		"size": 14408,
		"path": "../public/assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff"
	},
	"/assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf": {
		"type": "font/ttf",
		"etag": "\"575c-mR+9wDFouxSkRHz6PlFfCabs/tw\"",
		"mtime": "2026-07-07T17:44:41.746Z",
		"size": 22364,
		"path": "../public/assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf"
	},
	"/assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf": {
		"type": "font/ttf",
		"etag": "\"4bec-So4XoMtYqCKN1EF/vRuJnkHasEU\"",
		"mtime": "2026-07-07T17:44:41.746Z",
		"size": 19436,
		"path": "../public/assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf"
	},
	"/assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2": {
		"type": "font/woff2",
		"etag": "\"2efc-PV+jyzCfjYO03L3SdyXycPYPPus\"",
		"mtime": "2026-07-07T17:44:41.744Z",
		"size": 12028,
		"path": "../public/assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2"
	},
	"/assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff": {
		"type": "font/woff",
		"etag": "\"301c-gEYQ9MsuLq2WlLjaLshOzo0Jw40\"",
		"mtime": "2026-07-07T17:44:41.747Z",
		"size": 12316,
		"path": "../public/assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff"
	},
	"/assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2": {
		"type": "font/woff2",
		"etag": "\"2868-5F1fT0p/L/PcqfzMLxSOeB4j8pI\"",
		"mtime": "2026-07-07T17:44:41.747Z",
		"size": 10344,
		"path": "../public/assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2"
	},
	"/assets/KaTeX_Script-Regular-C5JkGWo-.ttf": {
		"type": "font/ttf",
		"etag": "\"4108-xvZ12oGtKcvySyz3cPeVtNosZI4\"",
		"mtime": "2026-07-07T17:44:41.748Z",
		"size": 16648,
		"path": "../public/assets/KaTeX_Script-Regular-C5JkGWo-.ttf"
	},
	"/assets/KaTeX_Script-Regular-D5yQViql.woff": {
		"type": "font/woff",
		"etag": "\"295c-agXNyk8fcIXmB9w4vt71V1P4b9g\"",
		"mtime": "2026-07-07T17:44:41.748Z",
		"size": 10588,
		"path": "../public/assets/KaTeX_Script-Regular-D5yQViql.woff"
	},
	"/assets/KaTeX_Size1-Regular-C195tn64.woff": {
		"type": "font/woff",
		"etag": "\"1960-rv5mdKVlM2J8c5zXiWOY8USH4Bw\"",
		"mtime": "2026-07-07T17:44:41.749Z",
		"size": 6496,
		"path": "../public/assets/KaTeX_Size1-Regular-C195tn64.woff"
	},
	"/assets/KaTeX_Size1-Regular-Dbsnue_I.ttf": {
		"type": "font/ttf",
		"etag": "\"2fc4-MoC6y8sSRZcf4BAXtHTHbDN8EMk\"",
		"mtime": "2026-07-07T17:44:41.749Z",
		"size": 12228,
		"path": "../public/assets/KaTeX_Size1-Regular-Dbsnue_I.ttf"
	},
	"/assets/KaTeX_Size1-Regular-mCD8mA8B.woff2": {
		"type": "font/woff2",
		"etag": "\"155c-V/pZmXShvAs31fDlzIYCMC8CtXM\"",
		"mtime": "2026-07-07T17:44:41.749Z",
		"size": 5468,
		"path": "../public/assets/KaTeX_Size1-Regular-mCD8mA8B.woff2"
	},
	"/assets/KaTeX_Script-Regular-D3wIWfF6.woff2": {
		"type": "font/woff2",
		"etag": "\"25ac-Y7gJWfH8Voma4hugy7zTmmywg5A\"",
		"mtime": "2026-07-07T17:44:41.748Z",
		"size": 9644,
		"path": "../public/assets/KaTeX_Script-Regular-D3wIWfF6.woff2"
	},
	"/assets/KaTeX_Size2-Regular-B7gKUWhC.ttf": {
		"type": "font/ttf",
		"etag": "\"2cf4-+vc/8+eVGE5UMWZv+v64qg4og00\"",
		"mtime": "2026-07-07T17:44:41.750Z",
		"size": 11508,
		"path": "../public/assets/KaTeX_Size2-Regular-B7gKUWhC.ttf"
	},
	"/assets/KaTeX_Size2-Regular-Dy4dx90m.woff2": {
		"type": "font/woff2",
		"etag": "\"1458-7hhxNjSjvoyZcnaAhVKrGVpZj0M\"",
		"mtime": "2026-07-07T17:44:41.750Z",
		"size": 5208,
		"path": "../public/assets/KaTeX_Size2-Regular-Dy4dx90m.woff2"
	},
	"/assets/KaTeX_Size3-Regular-CTq5MqoE.woff": {
		"type": "font/woff",
		"etag": "\"1144-HaGQWm0dm8q5KwWd9ytSjepwi8s\"",
		"mtime": "2026-07-07T17:44:41.751Z",
		"size": 4420,
		"path": "../public/assets/KaTeX_Size3-Regular-CTq5MqoE.woff"
	},
	"/assets/KaTeX_Size2-Regular-oD1tc_U0.woff": {
		"type": "font/woff",
		"etag": "\"182c-RmmP8YGb0ngm/V0txLpOH2PKzfQ\"",
		"mtime": "2026-07-07T17:44:41.750Z",
		"size": 6188,
		"path": "../public/assets/KaTeX_Size2-Regular-oD1tc_U0.woff"
	},
	"/assets/KaTeX_Size3-Regular-DgpXs0kz.ttf": {
		"type": "font/ttf",
		"etag": "\"1da4-MCphsuzfgtOeZ4D0K9B+5M5nuNU\"",
		"mtime": "2026-07-07T17:44:41.751Z",
		"size": 7588,
		"path": "../public/assets/KaTeX_Size3-Regular-DgpXs0kz.ttf"
	},
	"/assets/KaTeX_Size4-Regular-BF-4gkZK.woff": {
		"type": "font/woff",
		"etag": "\"175c-j93bg1E+wiYjHr7gUHnsRfwBNXg\"",
		"mtime": "2026-07-07T17:44:41.752Z",
		"size": 5980,
		"path": "../public/assets/KaTeX_Size4-Regular-BF-4gkZK.woff"
	},
	"/assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2": {
		"type": "font/woff2",
		"etag": "\"1340-m+0X+5LyZQUB4imGLEDGQH4cVSg\"",
		"mtime": "2026-07-07T17:44:41.753Z",
		"size": 4928,
		"path": "../public/assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2"
	},
	"/assets/KaTeX_Size4-Regular-DWFBv043.ttf": {
		"type": "font/ttf",
		"etag": "\"287c-PY2d1YoDt6RtSX9XYeYNi4RKUZk\"",
		"mtime": "2026-07-07T17:44:41.753Z",
		"size": 10364,
		"path": "../public/assets/KaTeX_Size4-Regular-DWFBv043.ttf"
	},
	"/assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2": {
		"type": "font/woff2",
		"etag": "\"3500-egiIP//GlYxxzAGnWguZzKPktHU\"",
		"mtime": "2026-07-07T17:44:41.754Z",
		"size": 13568,
		"path": "../public/assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2"
	},
	"/assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff": {
		"type": "font/woff",
		"etag": "\"3e9c-9ecp+k/0ZvwH4MerGXmtcMRfpdU\"",
		"mtime": "2026-07-07T17:44:41.754Z",
		"size": 16028,
		"path": "../public/assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff"
	},
	"/assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf": {
		"type": "font/ttf",
		"etag": "\"6ba4-YpuZ+vGNl1KfIaGxAYCT5gvNBY8\"",
		"mtime": "2026-07-07T17:44:41.755Z",
		"size": 27556,
		"path": "../public/assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf"
	},
	"/assets/message-square-BYMNgqyZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9-lRQQ3xzJepuHWbXJMAE4hCtgDsc\"",
		"mtime": "2026-07-07T17:44:41.719Z",
		"size": 233,
		"path": "../public/assets/message-square-BYMNgqyZ.js"
	},
	"/assets/link-Xusu2fCp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6665-zeEYRkmXRNk0blHKot2FFJF4zA0\"",
		"mtime": "2026-07-07T17:44:41.718Z",
		"size": 26213,
		"path": "../public/assets/link-Xusu2fCp.js"
	},
	"/assets/playfair-display-cyrillic-400-italic-24vVh5t9.woff": {
		"type": "font/woff",
		"etag": "\"3bb0-H2aBxFw2ijBBE+ZXnMWV0eWbX5s\"",
		"mtime": "2026-07-07T17:44:41.782Z",
		"size": 15280,
		"path": "../public/assets/playfair-display-cyrillic-400-italic-24vVh5t9.woff"
	},
	"/assets/lib-DeM7BHex.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"269d2-4KA3ZfyK8hj8NF3gSnf+K8cXKLY\"",
		"mtime": "2026-07-07T17:44:41.718Z",
		"size": 158162,
		"path": "../public/assets/lib-DeM7BHex.js"
	},
	"/assets/playfair-display-cyrillic-400-italic-drKdN10-.woff2": {
		"type": "font/woff2",
		"etag": "\"3178-epciB6AJReCF/46Ll+d7UULAWKU\"",
		"mtime": "2026-07-07T17:44:41.782Z",
		"size": 12664,
		"path": "../public/assets/playfair-display-cyrillic-400-italic-drKdN10-.woff2"
	},
	"/assets/playfair-display-cyrillic-400-normal-CjW2EstV.woff2": {
		"type": "font/woff2",
		"etag": "\"2cb4-U3kZ2wuTVhxZPCdQRWsGaZiGiRQ\"",
		"mtime": "2026-07-07T17:44:41.782Z",
		"size": 11444,
		"path": "../public/assets/playfair-display-cyrillic-400-normal-CjW2EstV.woff2"
	},
	"/assets/playfair-display-cyrillic-400-normal-ZiRag6zj.woff": {
		"type": "font/woff",
		"etag": "\"35e0-geaGzjwaIrH8Ri1shWySPRm5u1s\"",
		"mtime": "2026-07-07T17:44:41.783Z",
		"size": 13792,
		"path": "../public/assets/playfair-display-cyrillic-400-normal-ZiRag6zj.woff"
	},
	"/assets/playfair-display-cyrillic-700-normal-Dk1mTcxf.woff": {
		"type": "font/woff",
		"etag": "\"3938-2odH9BJzshqMy9Z+AkdKU6yfugc\"",
		"mtime": "2026-07-07T17:44:41.783Z",
		"size": 14648,
		"path": "../public/assets/playfair-display-cyrillic-700-normal-Dk1mTcxf.woff"
	},
	"/assets/playfair-display-cyrillic-700-normal-Dw3uKy19.woff2": {
		"type": "font/woff2",
		"etag": "\"3048-sv5rJ/xrb8wuPgKdZV/to4vfDLY\"",
		"mtime": "2026-07-07T17:44:41.784Z",
		"size": 12360,
		"path": "../public/assets/playfair-display-cyrillic-700-normal-Dw3uKy19.woff2"
	},
	"/assets/playfair-display-latin-400-italic-hIeePEuE.woff": {
		"type": "font/woff",
		"etag": "\"6a84-tyYofB+tQGFq99vtuRP727KN8rI\"",
		"mtime": "2026-07-07T17:44:41.784Z",
		"size": 27268,
		"path": "../public/assets/playfair-display-latin-400-italic-hIeePEuE.woff"
	},
	"/assets/playfair-display-latin-400-normal-CFtfchNt.woff2": {
		"type": "font/woff2",
		"etag": "\"5560-RGrbpb147hbITzXjO17MXCl2oLs\"",
		"mtime": "2026-07-07T17:44:41.785Z",
		"size": 21856,
		"path": "../public/assets/playfair-display-latin-400-normal-CFtfchNt.woff2"
	},
	"/assets/playfair-display-latin-400-italic-LeeEXsx5.woff2": {
		"type": "font/woff2",
		"etag": "\"557c-Im3zw85T2OhLLQ4knGw5MERHl74\"",
		"mtime": "2026-07-07T17:44:41.784Z",
		"size": 21884,
		"path": "../public/assets/playfair-display-latin-400-italic-LeeEXsx5.woff2"
	},
	"/assets/playfair-display-latin-400-normal-DHYHbkg3.woff": {
		"type": "font/woff",
		"etag": "\"6914-CdMI3cgujfZKdwGXJsVx2srIm5w\"",
		"mtime": "2026-07-07T17:44:41.785Z",
		"size": 26900,
		"path": "../public/assets/playfair-display-latin-400-normal-DHYHbkg3.woff"
	},
	"/assets/playfair-display-latin-700-normal-Bc_1Q1cG.woff": {
		"type": "font/woff",
		"etag": "\"6e88-zQXIPcp4Xi+GoIVe0U7xrbbfGYI\"",
		"mtime": "2026-07-07T17:44:41.786Z",
		"size": 28296,
		"path": "../public/assets/playfair-display-latin-700-normal-Bc_1Q1cG.woff"
	},
	"/assets/playfair-display-latin-700-normal-CuDiGg7c.woff2": {
		"type": "font/woff2",
		"etag": "\"5ab8-6QqUGIWlxoUf5sp1Llt6HMGGKJ8\"",
		"mtime": "2026-07-07T17:44:41.787Z",
		"size": 23224,
		"path": "../public/assets/playfair-display-latin-700-normal-CuDiGg7c.woff2"
	},
	"/assets/playfair-display-latin-ext-400-italic-CZOjvne0.woff": {
		"type": "font/woff",
		"etag": "\"4424-4rqbkKXIR65BAdLrmBz/VXXLAKE\"",
		"mtime": "2026-07-07T17:44:41.787Z",
		"size": 17444,
		"path": "../public/assets/playfair-display-latin-ext-400-italic-CZOjvne0.woff"
	},
	"/assets/playfair-display-latin-ext-400-italic-zVOgzDMq.woff2": {
		"type": "font/woff2",
		"etag": "\"3564-Vu+T3bm4crHrkjgl8l6hzl7d35g\"",
		"mtime": "2026-07-07T17:44:41.788Z",
		"size": 13668,
		"path": "../public/assets/playfair-display-latin-ext-400-italic-zVOgzDMq.woff2"
	},
	"/assets/playfair-display-latin-ext-400-normal-BxlSGspa.woff2": {
		"type": "font/woff2",
		"etag": "\"3030-Wir0wypSJNuMrF30NZAKFlvxWrw\"",
		"mtime": "2026-07-07T17:44:41.788Z",
		"size": 12336,
		"path": "../public/assets/playfair-display-latin-ext-400-normal-BxlSGspa.woff2"
	},
	"/assets/playfair-display-latin-ext-400-normal-qdZwdvNS.woff": {
		"type": "font/woff",
		"etag": "\"3dfc-NmQh4l58M4Hwy/fyGDAmFIaAN/w\"",
		"mtime": "2026-07-07T17:44:41.789Z",
		"size": 15868,
		"path": "../public/assets/playfair-display-latin-ext-400-normal-qdZwdvNS.woff"
	},
	"/assets/playfair-display-latin-ext-700-normal-C58ejOkc.woff2": {
		"type": "font/woff2",
		"etag": "\"3268-BzUUaODOLOSLBQREqdAuI3ZHOG4\"",
		"mtime": "2026-07-07T17:44:41.789Z",
		"size": 12904,
		"path": "../public/assets/playfair-display-latin-ext-700-normal-C58ejOkc.woff2"
	},
	"/assets/playfair-display-vietnamese-400-italic-CD15TOr5.woff2": {
		"type": "font/woff2",
		"etag": "\"16a8-9aHOhB2c+pQkYQCV63tWg6uC4I8\"",
		"mtime": "2026-07-07T17:44:41.790Z",
		"size": 5800,
		"path": "../public/assets/playfair-display-vietnamese-400-italic-CD15TOr5.woff2"
	},
	"/assets/playfair-display-latin-ext-700-normal-D5HUU8GT.woff": {
		"type": "font/woff",
		"etag": "\"4058-taOLF601VOznfMXG6ijTlK4MR8Q\"",
		"mtime": "2026-07-07T17:44:41.790Z",
		"size": 16472,
		"path": "../public/assets/playfair-display-latin-ext-700-normal-D5HUU8GT.woff"
	},
	"/assets/playfair-display-vietnamese-400-italic-Cpv4sfwY.woff": {
		"type": "font/woff",
		"etag": "\"1c70-+zgiMTqQAAVEODicl5NERc4782w\"",
		"mtime": "2026-07-07T17:44:41.790Z",
		"size": 7280,
		"path": "../public/assets/playfair-display-vietnamese-400-italic-Cpv4sfwY.woff"
	},
	"/assets/playfair-display-vietnamese-400-normal-BbvUAu4N.woff": {
		"type": "font/woff",
		"etag": "\"1b78-R4h+a8C8Ds4YQVj/n/EWX2ScJHs\"",
		"mtime": "2026-07-07T17:44:41.791Z",
		"size": 7032,
		"path": "../public/assets/playfair-display-vietnamese-400-normal-BbvUAu4N.woff"
	},
	"/assets/playfair-display-vietnamese-400-normal-BV2APVTb.woff2": {
		"type": "font/woff2",
		"etag": "\"15d0-ksVkAd5ttxjmgzE8QDfwldY3528\"",
		"mtime": "2026-07-07T17:44:41.791Z",
		"size": 5584,
		"path": "../public/assets/playfair-display-vietnamese-400-normal-BV2APVTb.woff2"
	},
	"/assets/playfair-display-vietnamese-700-normal-CaKJSIny.woff2": {
		"type": "font/woff2",
		"etag": "\"1620-236m/jEIUHXrztq7fJas4ZBW8V8\"",
		"mtime": "2026-07-07T17:44:41.791Z",
		"size": 5664,
		"path": "../public/assets/playfair-display-vietnamese-700-normal-CaKJSIny.woff2"
	},
	"/assets/playfair-display-vietnamese-700-normal-Cr1rw0mr.woff": {
		"type": "font/woff",
		"etag": "\"1bfc-s5Mm0WhOcRuBrnKP+wionUqdr4I\"",
		"mtime": "2026-07-07T17:44:41.792Z",
		"size": 7164,
		"path": "../public/assets/playfair-display-vietnamese-700-normal-Cr1rw0mr.woff"
	},
	"/assets/plus-DFhBW9F-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-DowMSJJaUg7Yb22cEFkKdX0KbMo\"",
		"mtime": "2026-07-07T17:44:41.719Z",
		"size": 153,
		"path": "../public/assets/plus-DFhBW9F-.js"
	},
	"/assets/profile-CO7I0WtU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140c-I8tFjuV29ZaOWAlJ8MbYK39LlyM\"",
		"mtime": "2026-07-07T17:44:41.720Z",
		"size": 5132,
		"path": "../public/assets/profile-CO7I0WtU.js"
	},
	"/assets/redirect-C-eRQtnH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22d-XWldT6wFIL00QHpfP609loBAcNQ\"",
		"mtime": "2026-07-07T17:44:41.721Z",
		"size": 557,
		"path": "../public/assets/redirect-C-eRQtnH.js"
	},
	"/assets/roadmap._id.index-CfTmcNoZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b82-HXVxfN+Tftabv+wDdp6FxrPbR+Y\"",
		"mtime": "2026-07-07T17:44:41.721Z",
		"size": 7042,
		"path": "../public/assets/roadmap._id.index-CfTmcNoZ.js"
	},
	"/assets/react-9bo00-YJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d915-5CK/pBhahk7Y8SwMbmywfYXWIsA\"",
		"mtime": "2026-07-07T17:44:41.720Z",
		"size": 121109,
		"path": "../public/assets/react-9bo00-YJ.js"
	},
	"/assets/roadmap._id.module-CYlHEDRF.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"70a3-r83FHM0IpQ6ymowp4hNMKQa+Y4Y\"",
		"mtime": "2026-07-07T17:44:41.792Z",
		"size": 28835,
		"path": "../public/assets/roadmap._id.module-CYlHEDRF.css"
	},
	"/assets/roadmaps-B1lys8PM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"256f-b0vEV4151CzNXQnA9vHwIpU/NeI\"",
		"mtime": "2026-07-07T17:44:41.722Z",
		"size": 9583,
		"path": "../public/assets/roadmaps-B1lys8PM.js"
	},
	"/assets/route-BVd8JQWD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e2b-tzmqdLBISHEPpQyV5NbdSoxee20\"",
		"mtime": "2026-07-07T17:44:41.723Z",
		"size": 7723,
		"path": "../public/assets/route-BVd8JQWD.js"
	},
	"/assets/routes-acsqQuRi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"73b6-2UF8LZf3f1UKBtsa51hyotik2c0\"",
		"mtime": "2026-07-07T17:44:41.723Z",
		"size": 29622,
		"path": "../public/assets/routes-acsqQuRi.js"
	},
	"/assets/roadmaps.functions-DB7M9c0Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"584-QWiHaY8cM6hMNRbn7ojrsBounTs\"",
		"mtime": "2026-07-07T17:44:41.722Z",
		"size": 1412,
		"path": "../public/assets/roadmaps.functions-DB7M9c0Q.js"
	},
	"/assets/search-D5NBkCgZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-9dZ5VBk5f36cMX0RgSAS4xshWBs\"",
		"mtime": "2026-07-07T17:44:41.724Z",
		"size": 174,
		"path": "../public/assets/search-D5NBkCgZ.js"
	},
	"/assets/roadmap._id.module._index-Hr3c_hfY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46f9d-tZ2cfxC2FltL+hMCBg8YzT+Fn30\"",
		"mtime": "2026-07-07T17:44:41.722Z",
		"size": 290717,
		"path": "../public/assets/roadmap._id.module._index-Hr3c_hfY.js"
	},
	"/assets/sparkles-DZTJ5pLP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ee-y/HDBAtiOR8XL9zRUlxO/98QsJk\"",
		"mtime": "2026-07-07T17:44:41.724Z",
		"size": 494,
		"path": "../public/assets/sparkles-DZTJ5pLP.js"
	},
	"/assets/styles-CoOx6wWj.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"fbf6-KvLm4gOBrF66JvsLafxJqrEgvgs\"",
		"mtime": "2026-07-07T17:44:41.793Z",
		"size": 64502,
		"path": "../public/assets/styles-CoOx6wWj.css"
	},
	"/assets/target-xGMJimaI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"32a-zFD1ulda4tON3S/GV1EkCeWkQco\"",
		"mtime": "2026-07-07T17:44:41.725Z",
		"size": 810,
		"path": "../public/assets/target-xGMJimaI.js"
	},
	"/assets/trash-2-DHtTujCF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-zkgcaOEhXl6P8w2JngLzalxNpMA\"",
		"mtime": "2026-07-07T17:44:41.725Z",
		"size": 328,
		"path": "../public/assets/trash-2-DHtTujCF.js"
	},
	"/assets/useMatch-C6T9xM6k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a7-yAG0zTPIUf63JojMgDY8p9kcnRM\"",
		"mtime": "2026-07-07T17:44:41.726Z",
		"size": 679,
		"path": "../public/assets/useMatch-C6T9xM6k.js"
	},
	"/assets/useRouter-BEwYAoL3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"201c-rHafXr0emZY5XEZGoAbeSF3Mejw\"",
		"mtime": "2026-07-07T17:44:41.727Z",
		"size": 8220,
		"path": "../public/assets/useRouter-BEwYAoL3.js"
	},
	"/assets/useQuery-DpPmCay2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"227b-WFcUC3K7D7OiPtbjCRHbT1e1ldo\"",
		"mtime": "2026-07-07T17:44:41.726Z",
		"size": 8827,
		"path": "../public/assets/useQuery-DpPmCay2.js"
	},
	"/assets/x-CWUVX0zb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9a-9u2QGIwEveyLHpKbJyN2UPmahAA\"",
		"mtime": "2026-07-07T17:44:41.727Z",
		"size": 154,
		"path": "../public/assets/x-CWUVX0zb.js"
	},
	"/assets/youtube-C3fHl_Z1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-UxyKuw/CG3a++G4RXuTSevDx2G0\"",
		"mtime": "2026-07-07T17:44:41.728Z",
		"size": 328,
		"path": "../public/assets/youtube-C3fHl_Z1.js"
	},
	"/assets/useServerFn-oLHCI45Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"198-G7oA+A3KAUaso1YeqLU7bklhNs8\"",
		"mtime": "2026-07-07T17:44:41.727Z",
		"size": 408,
		"path": "../public/assets/useServerFn-oLHCI45Q.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy__r2xjT = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy__r2xjT
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
