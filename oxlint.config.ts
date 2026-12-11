// Copied from checkfu/checkfu oxlint.config.ts (general rules only). Keep the two in step.
import cloudflare from "@cloudflare/oxlint-config"
import { defineConfig } from "oxlint"

export default defineConfig({
	...cloudflare,
	ignorePatterns: [...(cloudflare.ignorePatterns ?? []), "dist", "src/generated", "catalog"],
	rules: {
		...cloudflare.rules,
		"@typescript-eslint/ban-ts-comment": [
			"error",
			{ "ts-expect-error": true, "ts-ignore": true, "ts-nocheck": true, "ts-check": false },
		],
		"no-warning-comments": [
			"error",
			{ terms: ["oxlint-disable", "eslint-disable"], location: "anywhere" },
		],
		"import/no-cycle": "error",
		"import/no-duplicates": "error",
		"no-proto": "error",
		"no-sequences": "error",
		"promise/no-new-statics": "error",
		"promise/valid-params": "error",
		"vitest/no-focused-tests": "error",
		"vitest/no-disabled-tests": "error",
		// Off after the pilot: 53 findings, and the suggested rewrite is harder to read with exactOptionalPropertyTypes.
		"quality/no-conditional-empty-object-spread": "off",
		"import-x/no-namespace": "off",
		// Off: 28 findings. Vendor payloads and catalog YAML stay unknown mappings until each field is checked, and several are public result types.
		"quality/no-unsafe-dictionary-type": "off",
	},
	overrides: [
		...(cloudflare.overrides ?? []),
		{
			files: ["**/*.{test,spec}.{ts,tsx,mts,cts,mjs}"],
			rules: { "unicorn/consistent-function-scoping": "off" },
		},
		{
			// These parse untrusted bodies; their results stay unknown until each caller narrows them.
			files: ["src/json-response.ts", "src/webhook-values.ts"],
			rules: {
				"quality/no-known-value-widening": "off",
				"quality/no-object-parameters": "off",
				"quality/no-unknown-returns": "off",
			},
		},
		{
			// Command-line scripts run under Bun and report to the terminal.
			files: ["scripts/**"],
			globals: { Bun: "readonly" },
			rules: { "no-console": "off" },
		},
		{
			// Tests and scripts are JavaScript, typed with JSDoc casts.
			files: ["**/test/**/*.{ts,tsx,mts,mjs}", "scripts/**/*.mjs"],
			rules: {
				"quality/no-chained-type-assertions": "off",
				"typescript/no-unsafe-type-assertion": "off",
				// Lint types these files without tsconfig.test.json, so it calls casts unnecessary that the typecheck needs.
				"typescript/no-unnecessary-type-assertion": "off",
			},
		},
	],
})
