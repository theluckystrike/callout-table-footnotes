import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import CalloutTableFootnotesPlugin from '../src/main';
import { bindPro, resetPro } from '../src/pro';
import { DEFAULT_SETTINGS, HOVER_MAX, normalizeSettings } from '../src/settings';
import manifest from '../manifest.json';

afterEach(() => {
	resetPro();
	vi.restoreAllMocks();
});

function fakeManager(pro: boolean) {
	return {
		isPro: () => pro,
		onChange: () => () => {},
	};
}

describe('CalloutTableFootnotesPlugin', () => {
	it('loads with default settings against an in-memory vault', async () => {
		const app = App.createConfigured__({ files: { 'notes/a.md': '# Hello world' } });
		const plugin = new CalloutTableFootnotesPlugin(app as never, manifest as never);
		await plugin.loadSettings();
		expect(plugin.settings).toEqual(DEFAULT_SETTINGS);
	});

	it('repairs bad saved settings', () => {
		expect(normalizeSettings({ showNumbers: 'yes' as never, hoverPreview: 1 as never, hoverDelayMs: 'x' as never })).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings({ hoverDelayMs: 99999 }).hoverDelayMs).toBe(HOVER_MAX);
		expect(normalizeSettings({ hoverDelayMs: -5 }).hoverDelayMs).toBe(0);
		expect(normalizeSettings({ showNumbers: false }).showNumbers).toBe(false);
	});

	it('exportFootnotesTable is gated behind Pro and copies a Markdown table when Pro is active', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new CalloutTableFootnotesPlugin(app as never, manifest as never);
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
		const replaceRange = vi.fn();
		const editor = {
			getValue: () => 'Text[^a] and [^missing].\n\n[^a]: First note.\n[^unused]: Extra note.',
			getCursor: () => ({ line: 0, ch: 0 }),
			replaceRange,
		};

		expect(await plugin.exportFootnotesTable(editor as never)).toBe(false);
		expect(writeText).not.toHaveBeenCalled();

		bindPro(fakeManager(true) as never);
		expect(await plugin.exportFootnotesTable(editor as never)).toBe(true);
		expect(writeText).toHaveBeenCalledTimes(1);
		expect(writeText.mock.calls[0]?.[0]).toBe(
			[
				'| # | Label | References | Definition | Status |',
				'| --- | --- | --- | --- | --- |',
				'| 1 | [^a] | 1 | First note. | ok |',
				'| - | [^missing] | 1 |  | missing |',
				'| - | [^unused] | 0 | Extra note. | unused |',
				'',
			].join('\n'),
		);

		const emptyEditor = { getValue: () => 'No footnotes here.', getCursor: () => ({ line: 0, ch: 0 }), replaceRange };
		expect(await plugin.exportFootnotesTable(emptyEditor as never)).toBe(false);
	});
});
