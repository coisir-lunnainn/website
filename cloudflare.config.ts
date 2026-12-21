import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "london-gaelic-choir",
		compatibilityDate: "2026-12-21",
		compatibilityFlags: [
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		assets: {
			htmlHandling: "drop-trailing-slash",
		},
		domains: [
			"www.coisirlunnainn.org",
		],
		env: {
			SITE_KEY: bindings.text("0x4AAAAAAB-8r-NGIS50M4J6"),
			SITE_VERIFY: bindings.secret(),
			DB: bindings.d1({
				name: "london-gaelic-choir-cms",
			}),
			CONTACT_DETAILS: bindings.kv({}),
			MEDIA: bindings.r2({
				name: "london-gaelic-choir-cms-media",
			}),
			SEND: bindings.sendEmail({
				allowedSenderAddresses: [
					"contact@coisirlunnainn.org",
				],
			}),
			ASSETS: bindings.assets(),
		},
	},
});
