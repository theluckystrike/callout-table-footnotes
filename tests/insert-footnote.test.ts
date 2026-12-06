import { describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import { applyChanges, planInsertFootnote } from '../src/footnotes';
import CalloutTableFootnotesPlugin from '../src/main';
import manifest from '../manifest.json';

describe('planInsertFootnote', () => {
	it('inserts [^1] and its definition in an empty note', () => {
		const plan = planInsertFootnote('', 0);
		expect(plan.id).toBe('1');
		const result = applyChanges('', plan.changes);
		expect(result).toBe('[^1]\n\n[^1]: ');
		expect(plan.cursorOffset).toBe(result.length);
	});

	it('inserts inside a table cell and appends a definition after a blank line', () => {
		const doc = '| Region | Sales |\n| --- | --- |\n| North | 120 |';
		const offset = doc.indexOf('North') + 'North'.length;
		const plan = planInsertFootnote(doc, offset);
		expect(plan.id).toBe('1');
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('| Region | Sales |\n| --- | --- |\n| North[^1] | 120 |\n\n[^1]: ');
		expect(plan.cursorOffset).toBe(result.length);
	});

	it('picks the lowest unused positive integer id across existing refs and defs', () => {
		const doc = '> [!note] Sales\n> Up in March.[^1] Also April.\n\n[^1]: March report.\n[^3]: Unused def.\n';
		const offset = doc.indexOf('April.') + 'April.'.length;
		const plan = planInsertFootnote(doc, offset);
		expect(plan.id).toBe('2');
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('> [!note] Sales\n> Up in March.[^1] Also April.[^2]\n\n[^1]: March report.\n[^3]: Unused def.\n[^2]: \n');
		expect(result.slice(0, plan.cursorOffset)).toBe(
			'> [!note] Sales\n> Up in March.[^1] Also April.[^2]\n\n[^1]: March report.\n[^3]: Unused def.\n[^2]: ',
		);
	});

	it('appends without an extra blank line when the note already ends with a footnote definition', () => {
		const doc = 'Alpha[^1] and Beta.\n\n[^1]: First note.';
		const offset = doc.indexOf('Beta.') + 'Beta.'.length;
		const plan = planInsertFootnote(doc, offset);
		expect(plan.id).toBe('2');
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('Alpha[^1] and Beta.[^2]\n\n[^1]: First note.\n[^2]: ');
		expect(plan.cursorOffset).toBe(result.length);
	});

	it('preserves CRLF line endings', () => {
		const doc = 'Line one\r\nLine two';
		const offset = 'Line one'.length;
		const plan = planInsertFootnote(doc, offset);
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('Line one[^1]\r\nLine two\r\n\r\n[^1]: ');
		expect(plan.cursorOffset).toBe(result.length);
	});

	it('handles cursor at the very end of a note with trailing blank lines', () => {
		const doc = 'Summary\n\n';
		const plan = planInsertFootnote(doc, doc.length);
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('Summary\n\n[^1]\n\n[^1]: \n');
		expect(result.slice(0, plan.cursorOffset)).toBe('Summary\n\n[^1]\n\n[^1]: ');
	});

	it('replaces a non-empty selection with the footnote reference', () => {
		const doc = 'Keep [placeholder] here.';
		const from = doc.indexOf('[placeholder]');
		const to = from + '[placeholder]'.length;
		const plan = planInsertFootnote(doc, from, to);
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('Keep [^1] here.\n\n[^1]: ');
		expect(plan.cursorOffset).toBe(result.length);
	});

	it('clamps out-of-range offsets safely', () => {
		const doc = 'Short';
		const plan = planInsertFootnote(doc, -10, 999);
		expect(plan.id).toBe('1');
		const result = applyChanges(doc, plan.changes);
		expect(result).toBe('[^1]\n\n[^1]: ');
		expect(plan.cursorOffset).toBe(result.length);
	});
});

describe('CalloutTableFootnotesPlugin.insertNextFootnote', () => {
	it('applies changes in one transaction and places the cursor at the new definition', () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new CalloutTableFootnotesPlugin(app as never, manifest as never);
		let value = '> [!info]\n> Claim in callout.';
		const offsetToPos = (offset: number) => {
			const lines = value.slice(0, offset).split('\n');
			return { line: lines.length - 1, ch: (lines[lines.length - 1] ?? '').length };
		};
		const posToOffset = (pos: { line: number; ch: number }) => {
			const lines = value.split('\n');
			let off = 0;
			for (let i = 0; i < pos.line; i++) off += (lines[i]?.length ?? 0) + 1;
			return off + pos.ch;
		};
		let cursor = { line: 1, ch: '> Claim in callout.'.length };
		const scrollIntoView = vi.fn();
		const transaction = vi.fn(({ changes }: { changes: Array<{ from: { line: number; ch: number }; to: { line: number; ch: number }; text: string }> }) => {
			const mapped = changes.map((c) => ({ from: posToOffset(c.from), to: posToOffset(c.to), insert: c.text }));
			value = applyChanges(value, mapped);
		});
		const editor = {
			getValue: () => value,
			getCursor: () => cursor,
			posToOffset,
			offsetToPos,
			transaction,
			setCursor: (pos: { line: number; ch: number }) => {
				cursor = pos;
			},
			scrollIntoView,
		};

		const id = plugin.insertNextFootnote(editor as never);
		expect(id).toBe('1');
		expect(transaction).toHaveBeenCalledTimes(1);
		expect(value).toBe('> [!info]\n> Claim in callout.[^1]\n\n[^1]: ');
		expect(cursor).toEqual({ line: 3, ch: '[^1]: '.length });
		expect(scrollIntoView).toHaveBeenCalledTimes(1);
	});
});
