import assert from "node:assert/strict";
import { test } from "node:test";
import type { ProviderRows } from "@earendil-works/pi-roam/v1/providers";
import { listedProviders } from "../model-list.ts";
import { sectionedModels } from "../sections.ts";

const row = (name: string, ...ids: string[]) =>
	({
		provider: name,
		name,
		providerName: name,
		models: ids.map((model) => ({ model, name: model })),
	}) as unknown as ProviderRows;

test("latest: the newest Claude of each family and Strata; the rest legacy", () => {
	const [latest, legacy] = sectionedModels(
		listedProviders([
			row("Radius", "claude-opus-5-6", "gpt-6-sol"),
			row("strata", "qwen4"),
			row("Anthropic", "claude-opus-5", "claude-opus-5-6", "claude-haiku-4-5-20251001", "claude-fable-5-2"),
		]),
		new Map(),
		undefined,
	);
	assert.deepEqual(
		latest!.models.map((m) => `${m.providerLabel}/${m.info.model}`),
		[
			"Anthropic/claude-fable-5-2",
			"Anthropic/claude-opus-5-6",
			"Anthropic/claude-haiku-4-5-20251001",
			"strata/qwen4",
		],
	);
	assert.deepEqual(
		legacy!.models.map((m) => `${m.providerLabel}/${m.info.model}`),
		["Anthropic/claude-opus-5", "Radius/claude-opus-5-6", "Radius/gpt-6-sol"],
	);
});
