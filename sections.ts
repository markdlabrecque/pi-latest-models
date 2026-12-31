// The picker's two sections. "Latest": the newest Claude model of each family, then every Strata model. "Legacy": all
// the others, in the built-in picker's order (the provider in use first, then the latest picked, each by name).

import type { ProviderId } from "@earendil-works/pi-roam/v1/providers";
import { groupedModels, type ListedModel, type ModelGroup } from "./model-list.ts";

export type ModelSection = { readonly id: "latest" | "legacy"; readonly models: readonly ListedModel[] };

/** The Claude families, in the order the list shows them. */
const FAMILIES = ["fable", "opus", "sonnet", "haiku"];

/** `claude-opus-5-6`, `claude-opus-5`, `claude-haiku-4-5-20251001`: family, major, minor, date. */
const CLAUDE = /^claude-([a-z]+)-(\d{1,2})(?:-(\d{1,2}))?(-\d{8})?$/;

export function sectionedModels(
	listed: readonly ModelGroup[],
	recent: ReadonlyMap<ProviderId, number>,
	current: ProviderId | undefined,
): readonly ModelSection[] {
	const all = groupedModels(listed, recent, current).flatMap((group) => group.models);
	const latest = [...latestClaude(all), ...all.filter(isStrata)];
	const top = new Set(latest);
	const sections: ModelSection[] = [
		{ id: "latest", models: latest },
		{ id: "legacy", models: all.filter((model) => !top.has(model)) },
	];
	return sections.filter((section) => section.models.length > 0);
}

/** A Strata model: its provider or its name says so. */
function isStrata({ providerLabel, nameText }: ListedModel): boolean {
	return /strata/i.test(providerLabel) || nameText.split(" ").includes("strata");
}

/**
 * One model per Claude family, the highest version. Anthropic's own provider where it has Claude models (a proxy such
 * as Radius offers the same ones again), else whoever offers them.
 */
function latestClaude(all: readonly ListedModel[]): readonly ListedModel[] {
	const claude = all.filter((model) => CLAUDE.test(model.info.model));
	const own = claude.filter((model) => /anthropic/i.test(model.providerLabel));
	const best = new Map<string, { model: ListedModel; version: number }>();
	for (const model of own.length > 0 ? own : claude) {
		const [, family, major, minor = "0", date] = CLAUDE.exec(model.info.model)!;
		// An undated id wins over the same version's dated one.
		const version = Number(major) * 1000 + Number(minor) * 10 + (date === undefined ? 1 : 0);
		const last = best.get(family!);
		if (last === undefined || version > last.version) best.set(family!, { model, version });
	}
	const at = (family: string) => (FAMILIES.includes(family) ? FAMILIES.indexOf(family) : FAMILIES.length);
	return [...best].sort(([a], [b]) => at(a) - at(b)).map(([, { model }]) => model);
}
