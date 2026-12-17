import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_THEMES,
  DEFAULT_BACKGROUND_THEME,
  getBackgroundTheme,
  normalizeBackgroundTheme,
  resolveEffectiveThemeState,
} from './backgrounds';

test('catalog contains 9 distinct reading and scenic backgrounds', () => {
  assert.equal(BACKGROUND_THEMES.length, 9);
  const ids = new Set(BACKGROUND_THEMES.map((b) => b.id));
  assert.equal(ids.size, 9);
  const scenic = BACKGROUND_THEMES.filter((b) => b.category === 'scenic');
  const tints = BACKGROUND_THEMES.filter((b) => b.category === 'tint');
  assert.equal(scenic.length, 4);
  assert.equal(tints.length, 5);
});

test('normalizeBackgroundTheme falls back safely on unknown or empty values', () => {
  assert.equal(normalizeBackgroundTheme(undefined), DEFAULT_BACKGROUND_THEME);
  assert.equal(normalizeBackgroundTheme(null), DEFAULT_BACKGROUND_THEME);
  assert.equal(normalizeBackgroundTheme('invalid-theme'), DEFAULT_BACKGROUND_THEME);
  assert.equal(normalizeBackgroundTheme('warm-paper'), 'warm-paper');
  assert.equal(normalizeBackgroundTheme('morning-garden'), 'morning-garden');
});

test('getBackgroundTheme returns matching theme metadata', () => {
  const dark = getBackgroundTheme('evening-slate');
  assert.equal(dark.isDark, true);
  assert.equal(dark.canvasBg, '#0F172A');

  const lotus = getBackgroundTheme('golden-lotus');
  assert.equal(lotus.category, 'scenic');
  assert.ok(lotus.imageUrl?.includes('bg_golden_lotus_'));
});

test('resolveEffectiveThemeState prioritizes highContrast accessibility over scenic or dark themes', () => {
  const hcFromDark = resolveEffectiveThemeState('evening-slate', true);
  assert.equal(hcFromDark.isHighContrast, true);
  assert.equal(hcFromDark.isDark, false);
  assert.equal(hcFromDark.showScenicImage, false);

  const hcFromScenic = resolveEffectiveThemeState('morning-garden', true);
  assert.equal(hcFromScenic.isHighContrast, true);
  assert.equal(hcFromScenic.showScenicImage, false);

  const normalScenic = resolveEffectiveThemeState('peaceful-hills', false);
  assert.equal(normalScenic.isHighContrast, false);
  assert.equal(normalScenic.isDark, false);
  assert.equal(normalScenic.showScenicImage, true);

  const normalDark = resolveEffectiveThemeState('evening-slate', false);
  assert.equal(normalDark.isDark, true);
  assert.equal(normalDark.showScenicImage, false);
});
