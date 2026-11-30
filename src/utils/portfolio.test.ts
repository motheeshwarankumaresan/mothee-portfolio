import test from 'node:test';
import assert from 'node:assert/strict';
import { ARSENAL_TOOLS } from '../data/arsenal';
import { INTEL_ARTICLES } from '../data/intel';
import { NAV_SECTIONS } from '../data/navigation';
import {
  buildMailtoHref,
  countArsenalByCategory,
  filterArsenalTools,
  filterIntelArticles,
  filterNavigationCommands,
  formatDispatchClipboardText,
  validateContactForm,
} from './portfolio';

test('filterArsenalTools returns all tools for ALL category', () => {
  const result = filterArsenalTools(ARSENAL_TOOLS, 'ALL', '');
  assert.equal(result.length, ARSENAL_TOOLS.length);
  assert.equal(countArsenalByCategory(ARSENAL_TOOLS, 'ALL'), ARSENAL_TOOLS.length);
});

test('filterArsenalTools includes shared tools like Nmap in both WEB and INFRASTRUCTURE', () => {
  const webTools = filterArsenalTools(ARSENAL_TOOLS, 'WEB', '');
  const infraTools = filterArsenalTools(ARSENAL_TOOLS, 'INFRASTRUCTURE', '');

  assert.ok(webTools.some((t) => t.id === 'nmap'));
  assert.ok(infraTools.some((t) => t.id === 'nmap'));
  assert.ok(webTools.some((t) => t.id === 'burp-suite'));
  assert.ok(!infraTools.some((t) => t.id === 'burp-suite'));
});

test('filterArsenalTools narrows results by search query', () => {
  const mobileMatch = filterArsenalTools(ARSENAL_TOOLS, 'MOBILE', 'jadx');
  assert.equal(mobileMatch.length, 1);
  assert.equal(mobileMatch[0].name, 'JADX');

  const emptyMatch = filterArsenalTools(ARSENAL_TOOLS, 'OS', 'nonexistent-tool-xyz');
  assert.equal(emptyMatch.length, 0);
});

test('filterIntelArticles filters by category and technology keyword', () => {
  const ctfOnly = filterIntelArticles(INTEL_ARTICLES, 'CTF Writeups', '');
  assert.ok(ctfOnly.length >= 1);
  assert.ok(ctfOnly.every((item) => item.category === 'CTF Writeups'));

  const burpMatches = filterIntelArticles(INTEL_ARTICLES, 'All', 'Burp Suite');
  assert.ok(burpMatches.length >= 1);
});

test('filterNavigationCommands filters command palette options', () => {
  const all = filterNavigationCommands(NAV_SECTIONS, '');
  assert.equal(all.length, NAV_SECTIONS.length);

  const arsenal = filterNavigationCommands(NAV_SECTIONS, 'arsenal');
  assert.equal(arsenal.length, 1);
  assert.equal(arsenal[0].id, 'arsenal');
});

test('validateContactForm catches invalid inputs and passes valid inputs', () => {
  const invalidErrors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.subject);
  assert.ok(invalidErrors.message);

  const validErrors = validateContactForm({
    name: 'Mothee Reviewer',
    email: 'reviewer@example.com',
    subject: 'Security Internship Inquiry',
    message: 'Hello Motheeshwaran, we reviewed your CTF write-ups and would like to connect.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildMailtoHref and formatDispatchClipboardText format payloads cleanly', () => {
  const payload = {
    name: 'Alex',
    email: 'alex@example.com',
    subject: 'Collaboration',
    message: 'Let us collaborate on a CTF writeup.',
  };
  const href = buildMailtoHref('motheeshwaranmottukumaresan@gmail.com', payload);
  assert.ok(href.startsWith('mailto:motheeshwaranmottukumaresan@gmail.com?subject='));
  assert.ok(href.includes('Collaboration'));

  const clip = formatDispatchClipboardText(payload);
  assert.ok(clip.includes('Name: Alex'));
  assert.ok(clip.includes('Email: alex@example.com'));
});
