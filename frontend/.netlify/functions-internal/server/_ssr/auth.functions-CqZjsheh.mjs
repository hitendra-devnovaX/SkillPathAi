import { o as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { a as setCookie$1, t as getCookie } from "./request-response-sz9lhEiK.mjs";
import { t as createServerRpc } from "./createServerRpc-WJgk8O8C.mjs";
import { t as require_mongoose } from "../_libs/mongoose+mpath+mquery+sift.mjs";
import { a as verifyToken, i as signToken, n as connectToDatabase, r as hashPassword, t as comparePassword } from "./auth-Dv52riWL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.functions-CqZjsheh.js
var import_mongoose = /* @__PURE__ */ __toESM(require_mongoose());
var userSchema = new import_mongoose.default.Schema({
	email: {
		type: String,
		required: true,
		unique: true
	},
	passwordHash: {
		type: String,
		required: true
	}
}, { timestamps: {
	createdAt: "created_at",
	updatedAt: "updated_at"
} });
var User = import_mongoose.default.models.User || import_mongoose.default.model("User", userSchema);
var signUp_createServerFn_handler = createServerRpc({
	id: "4304cddda0612e201bf0ae2c9f97e6a4ace85ec0eba71448cb8cc428991aa1b8",
	name: "signUp",
	filename: "src/lib/auth.functions.js"
}, (opts) => signUp.__executeServer(opts));
var signUp = createServerFn({ method: "POST" }).validator((data) => ({
	email: String(data.email),
	password: String(data.password)
})).handler(signUp_createServerFn_handler, async ({ data }) => {
	await connectToDatabase();
	if (await User.findOne({ email: data.email })) throw new Error("Email already in use");
	const passwordHash = await hashPassword(data.password);
	const user = await User.create({
		email: data.email,
		passwordHash
	});
	setCookie$1("auth_token", signToken({ userId: user._id }), {
		path: "/",
		httpOnly: true,
		secure: true,
		maxAge: 3600 * 24 * 7
	});
	return { user: {
		id: user._id.toString(),
		email: user.email
	} };
});
var signIn_createServerFn_handler = createServerRpc({
	id: "3cd710f4f2092a7142570072b52f90fde347373939866a0b28cc8b4add729142",
	name: "signIn",
	filename: "src/lib/auth.functions.js"
}, (opts) => signIn.__executeServer(opts));
var signIn = createServerFn({ method: "POST" }).validator((data) => ({
	email: String(data.email),
	password: String(data.password)
})).handler(signIn_createServerFn_handler, async ({ data }) => {
	await connectToDatabase();
	const user = await User.findOne({ email: data.email });
	if (!user) throw new Error("Invalid email or password");
	if (!await comparePassword(data.password, user.passwordHash)) throw new Error("Invalid email or password");
	setCookie$1("auth_token", signToken({ userId: user._id }), {
		path: "/",
		httpOnly: true,
		secure: true,
		maxAge: 3600 * 24 * 7
	});
	return { user: {
		id: user._id.toString(),
		email: user.email
	} };
});
var signOut_createServerFn_handler = createServerRpc({
	id: "a061e8f826dda49a01cafe1ca79437443d0bd306bfbe921d67740d8dad0c190c",
	name: "signOut",
	filename: "src/lib/auth.functions.js"
}, (opts) => signOut.__executeServer(opts));
var signOut = createServerFn({ method: "POST" }).handler(signOut_createServerFn_handler, async () => {
	setCookie$1("auth_token", "", {
		path: "/",
		httpOnly: true,
		secure: true,
		maxAge: 0
	});
	return { ok: true };
});
var getSession_createServerFn_handler = createServerRpc({
	id: "0fc37e3dbf0dde3d7486e4f31687d1717a70c7bdd11476bd1d6334a82d87afeb",
	name: "getSession",
	filename: "src/lib/auth.functions.js"
}, (opts) => getSession.__executeServer(opts));
var getSession = createServerFn({ method: "GET" }).handler(getSession_createServerFn_handler, async () => {
	const token = getCookie("auth_token");
	if (!token) return null;
	const decoded = verifyToken(token);
	if (!decoded || !decoded.userId) return null;
	await connectToDatabase();
	const user = await User.findById(decoded.userId).select("-passwordHash");
	if (!user) return null;
	return {
		session: true,
		user: {
			id: user._id.toString(),
			email: user.email
		}
	};
});
//#endregion
export { getSession_createServerFn_handler, signIn_createServerFn_handler, signOut_createServerFn_handler, signUp_createServerFn_handler };
