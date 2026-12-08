// @vitest-environment node
/**
 * The STA overlay must remain a single later stylesheet: named --sta-*
 * tokens at the top, mapped onto frappe-ui's CSS variables, hooked from
 * main.js and nowhere else in the SPA entry.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import postcss from 'postcss'

const ROOT = resolve(__dirname, '../..')
const overlay = readFileSync(
	resolve(ROOT, 'src/styles/sta-brand-tokens.css'),
	'utf8'
)
const entry = readFileSync(resolve(ROOT, 'src/main.js'), 'utf8')

const relLuminance = (hex: string): number => {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const c = parseInt(hex.slice(i, i + 2), 16) / 255
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
	})
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string): number => {
	const l1 = relLuminance(a)
	const l2 = relLuminance(b)
	return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

const staValue = (name: string): string => {
	const pattern = new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`)
	const match = overlay.match(pattern)
	if (!match) throw new Error(`missing ${name}`)
	return match[1]
}

describe('STA brand tokens', () => {
	it('is the second stylesheet import in the SPA entry', () => {
		const imports = [
			...entry.matchAll(/import\s+['"]([^'"]+\.css)['"]/g),
		].map((match) => match[1])
		expect(imports).toEqual([
			'./index.css',
			'./styles/sta-brand-tokens.css',
		])
	})

	it('carries an SPDX AGPL header', () => {
		expect(overlay.startsWith('/* SPDX-License-Identifier: AGPL-3.0-or-later')).toBe(
			true
		)
	})

	it('declares named STA tokens before mapping them', () => {
		const named = [
			'--sta-primary',
			'--sta-surface-base',
			'--sta-ink-body',
			'--sta-border',
			'--sta-font-sans',
			'--sta-text-base',
			'--sta-weight-regular',
			'--sta-leading-body',
			'--sta-radius-4',
		]
		for (const token of named) {
			expect(overlay, token).toContain(`${token}:`)
		}
		const primaryAt = overlay.indexOf('--sta-primary:')
		const mappedAt = overlay.indexOf('--surface-base: var(--sta-surface-base)')
		expect(primaryAt).toBeGreaterThan(-1)
		expect(mappedAt).toBeGreaterThan(primaryAt)
	})

	it('maps STA tokens onto the frappe-ui variables the LMS consumes', () => {
		const css = postcss.parse(overlay)
		const mapped: Record<string, string> = {}
		css.walkDecls((decl) => {
			if (decl.variable && decl.prop.startsWith('--') && !decl.prop.startsWith('--sta-')) {
				mapped[decl.prop] = decl.value.trim()
			}
		})

		const expected: Record<string, string> = {
			'--surface-base': 'var(--sta-surface-base)',
			'--surface-sidebar': 'var(--sta-surface-sidebar)',
			'--ink-gray-8': 'var(--sta-ink-body)',
			'--ink-gray-9': 'var(--sta-ink-strong)',
			'--ink-blue-5': 'var(--sta-primary)',
			'--ink-blue-link': 'var(--sta-primary)',
			'--outline-gray-2': 'var(--sta-border)',
			'--radius-4': 'var(--sta-radius-4)',
		}
		for (const [prop, value] of Object.entries(expected)) {
			expect(mapped[prop], prop).toBe(value)
		}
		expect(mapped['--elevation-md']).toContain('var(--sta-ink-strong)')
		expect(mapped['--focus-outline-blue']).toContain('var(--sta-primary)')
	})

	it('keeps primary and body ink above WCAG AA on the white base', () => {
		const surface = staValue('--sta-surface-base')
		const primary = staValue('--sta-primary')
		const body = staValue('--sta-ink-body')
		const muted = staValue('--sta-ink-muted')
		expect(surface.toLowerCase()).toBe('#ffffff')
		expect(contrast(primary, surface)).toBeGreaterThanOrEqual(4.5)
		expect(contrast(body, surface)).toBeGreaterThanOrEqual(4.5)
		expect(contrast(muted, surface)).toBeGreaterThanOrEqual(4.5)
	})

	it('sets the document font from the STA token', () => {
		let family: string | undefined
		postcss.parse(overlay).walkRules((rule) => {
			if (!rule.selectors.some((selector) => selector.trim() === 'html')) return
			rule.walkDecls('font-family', (decl) => {
				family = decl.value
			})
		})
		expect(family).toBe('var(--sta-font-sans)')
	})
})
