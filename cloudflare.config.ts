import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "reaction-game",
		compatibilityDate: "2026-09-01",
		entrypoint: "src/worker.js",
		domains: ["reaction.tommasolopiparo.com"],
		workersDev: true,
		env: {
			DB: bindings.d1({
				name: "reaction",
				id: "eece7dbb-f0bf-4080-b94c-f6ce71e12584",
			}),
		},
	},
});
