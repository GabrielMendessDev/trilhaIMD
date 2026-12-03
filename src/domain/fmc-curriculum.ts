import manifest from "../../conteudos/fmc/manifesto.json";
import { fmcLegacyLength, fmcStepsPerUnit } from "./fmc-units.mjs";
export const fmcCurriculum = manifest;
export { fmcLegacyLength, fmcStepsPerUnit };

export function fmcUnits(publishedCount: number) {
	if (publishedCount !== fmcLegacyLength) return fmcCurriculum.unidades;
	const size = fmcStepsPerUnit(publishedCount);
	return fmcCurriculum.unidades.map((unit) => ({
		...unit,
		inicio: (unit.unidade - 1) * size + 1,
		fim: unit.unidade * size,
	}));
}
