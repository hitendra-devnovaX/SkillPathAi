import { o as __toESM } from "../_runtime.mjs";
import { t as require_mongoose } from "../_libs/mongoose+mpath+mquery+sift.mjs";
import { t as require_jsonwebtoken } from "../_libs/jsonwebtoken+[...].mjs";
import { t as bcryptjs_default } from "../_libs/bcryptjs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-Dv52riWL.js
var import_mongoose = /* @__PURE__ */ __toESM(require_mongoose());
var import_jsonwebtoken = /* @__PURE__ */ __toESM(require_jsonwebtoken());
var MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/skillpath";
var cached = global.mongoose;
if (!cached) cached = global.mongoose = {
	conn: null,
	promise: null
};
async function connectToDatabase() {
	if (cached.conn) return cached.conn;
	if (!cached.promise) cached.promise = import_mongoose.default.connect(MONGODB_URI, { bufferCommands: false }).then((mongoose) => {
		console.log("Connected to MongoDB.");
		return mongoose;
	});
	try {
		cached.conn = await cached.promise;
	} catch (e) {
		cached.promise = null;
		throw e;
	}
	return cached.conn;
}
var JWT_SECRET = process.env.JWT_SECRET || "default_jwt_secret_change_me_in_production";
function signToken(payload) {
	return import_jsonwebtoken.default.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}
function verifyToken(token) {
	try {
		return import_jsonwebtoken.default.verify(token, JWT_SECRET);
	} catch (error) {
		return null;
	}
}
async function hashPassword(password) {
	const salt = await bcryptjs_default.genSalt(10);
	return bcryptjs_default.hash(password, salt);
}
async function comparePassword(password, hash) {
	return bcryptjs_default.compare(password, hash);
}
//#endregion
export { verifyToken as a, signToken as i, connectToDatabase as n, hashPassword as r, comparePassword as t };
