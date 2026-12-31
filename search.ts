// Copied from pi.providers' search.ts: the folding the picker's search uses.

/**
 * The words of `text`, folded as the things layer folds names (`things/fold.ts`: decomposed, marks dropped,
 * lowercased, so "elan" finds "Élan" and "fine" finds "ﬁne"): runs of letters and digits.
 */
export function searchWords(text: string): string[] {
	return (
		text
			.normalize("NFKD")
			.replace(/\p{M}/gu, "")
			.toLowerCase()
			.match(/[\p{L}\p{N}]+/gu) ?? []
	);
}
