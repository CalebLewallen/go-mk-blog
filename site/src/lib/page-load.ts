import { lensPages, type Lens } from './themes';

export function lensLoad(lens: Lens) {
	const copy = lensPages[lens];
	return {
		lens,
		title: lens === 'all' ? 'Caleb Lewallen' : copy.label,
		summary: copy.lede
	};
}
