import { t as createMiddleware } from "./createStart-Dt05N14y.mjs";
import { n as getRequestHeader, t as getCookie } from "./request-response-sz9lhEiK.mjs";
import { a as verifyToken, n as connectToDatabase } from "./auth-Dv52riWL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-middleware-u4E2cuVo.js
var requireAuth = createMiddleware({ type: "function" }).server(async ({ next }) => {
	let token = getCookie("auth_token");
	if (!token) {
		const authHeader = getRequestHeader("authorization");
		if (authHeader && authHeader.startsWith("Bearer ")) token = authHeader.replace("Bearer ", "");
	}
	if (!token) throw new Error("Unauthorized: No token provided");
	const decoded = verifyToken(token);
	if (!decoded || !decoded.userId) throw new Error("Unauthorized: Invalid token");
	await connectToDatabase();
	return next({ context: { userId: decoded.userId } });
});
//#endregion
export { requireAuth as t };
