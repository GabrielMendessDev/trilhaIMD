export const fmcLegacyLength = 18;

/** @param {number} publishedCount */
export function fmcStepsPerUnit(publishedCount) {
	return publishedCount === fmcLegacyLength ? 6 : 20;
}
