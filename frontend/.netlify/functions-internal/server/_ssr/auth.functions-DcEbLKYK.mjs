import { l as createServerFn } from "./esm-Dova13aH.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DOuXqma4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth.functions-DcEbLKYK.js
var signUp = createServerFn({ method: "POST" }).validator((data) => ({
	email: String(data.email),
	password: String(data.password)
})).handler(createSsrRpc("4304cddda0612e201bf0ae2c9f97e6a4ace85ec0eba71448cb8cc428991aa1b8"));
var signIn = createServerFn({ method: "POST" }).validator((data) => ({
	email: String(data.email),
	password: String(data.password)
})).handler(createSsrRpc("3cd710f4f2092a7142570072b52f90fde347373939866a0b28cc8b4add729142"));
var signOut = createServerFn({ method: "POST" }).handler(createSsrRpc("a061e8f826dda49a01cafe1ca79437443d0bd306bfbe921d67740d8dad0c190c"));
var getSession = createServerFn({ method: "GET" }).handler(createSsrRpc("0fc37e3dbf0dde3d7486e4f31687d1717a70c7bdd11476bd1d6334a82d87afeb"));
//#endregion
export { signUp as i, signIn as n, signOut as r, getSession as t };
