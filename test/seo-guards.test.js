/**
 * SEO Guards Test Suite
 *
 * Validates SEO requirements: title/description length, h1 structure,
 * canonical URLs, and essential meta tags.
 */

import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import { loadPages, forEachPage } from './test-utils.js';

describe('SEO Guards', () => {
  before(async () => {
    await loadPages();
  });

  describe('Meta Tags', () => {
    /**
     * Every page has one title, and it may use the room a SERP actually gives
     * it.
     *
     * This was a hard 60 characters, and it was the reason a page that had
     * ranked on page one for "dandruff treatment" with 1,771 impressions was
     * renamed to something shorter that dropped the head term entirely. The
     * proven title for that page — "Dandruff Treatment San Diego: When Shampoo
     * Isn't Enough | KIAMO Skin" — is 69 characters and could not be
     * published under a 60-character cap.
     *
     * Google renders roughly 60-65 characters on a desktop result and more on
     * mobile, and it rewrites titles when it wants to. A cap below the real
     * render width does not make a title rank better; it forces the writer to
     * drop the phrase the page is actually about. 70 leaves room for a
     * keyword plus a brand without truncating the keyword away.
     */
    test('every page has one title, and it uses no more than 70 characters', () => {
      forEachPage(({ html, file }) => {
        const titles = [...html.matchAll(/<title>([^<]+)<\/title>/g)];
        assert.equal(titles.length, 1, `${file}: found ${titles.length} <title> tags, expected 1`);

        const text = titles[0][1];
        assert.ok(
          text.length <= 70,
          `${file}: title is ${text.length} chars — "${text}"`
        );
      });
    });

    /**
     * The brand name is "KIAMO Skin" — never "KIAMO" on its own.
     *
     * Seven titles had drifted: three truncated the brand to "| KIAMO",
     * three dropped it entirely, and one swapped it for a location
     * phrase. The suffix is what makes a truncated SERP title read as
     * this studio's page rather than a generic one, so it is worth a
     * guard rather than a memory.
     *
     * A title qualifies if it carries the brand anywhere — a leading
     * "About KIAMO Skin — …" is fine, so the rule is containment, not
     * a fixed suffix position.
     */
    test('every title carries the full brand name', () => {
      forEachPage(({ html, file }) => {
        const titles = [...html.matchAll(/<title>([^<]+)<\/title>/g)];
        const text = titles[0][1];

        assert.ok(
          text.includes('KIAMO Skin'),
          `${file}: title is missing "KIAMO Skin" — "${text}"`
        );

        // "KIAMO Skin" must never be truncated to "KIAMO" at the end.
        assert.ok(
          !/\|\s*KIAMO\s*$/.test(text),
          `${file}: title truncates the brand to "KIAMO" — "${text}"`
        );
      });
    });

    /**
     * Meta descriptions may run to 165 characters.
     *
     * Google renders a description at roughly 155-160 characters on desktop
     * and longer on mobile, and rewrites it whenever it judges the text not
     * to answer the query. The cap used to be 155, which is the number Google
     * quotes most often — but a description that has to fit 155 cannot carry
     * the answer, the price and the brand, and the price is the reason
     * somebody clicks a facial-price result. The first clause still does the
     * work: Google shows the opening of the description whatever the length.
     */
    test('every meta description is 165 characters or fewer', () => {
      forEachPage(({ html, file }) => {
        const match = html.match(/<meta name="description" content="([^"]+)"/);
        assert.ok(match, `${file}: no meta description found`);

        const content = match[1];
        assert.ok(
          content.length <= 165,
          `${file}: description is ${content.length} chars`
        );
      });
    });

    test('every page has a canonical and an OG image', () => {
      forEachPage(({ html, file }) => {
        assert.match(
          html,
          /<link rel="canonical" href="https:\/\//,
          `${file}: missing canonical link`
        );
        assert.match(
          html,
          /<meta property="og:image" content="https:\/\//,
          `${file}: missing og:image`
        );
      });
    });
  });

  describe('Heading Structure', () => {
    test('every page has one h1', () => {
      forEachPage(({ html, file }) => {
        const h1s = [...html.matchAll(/<h1\b[^>]*>/g)];
        assert.equal(
          h1s.length,
          1,
          `${file}: found ${h1s.length} <h1> tags, expected exactly 1`
        );
      });
    });
  });

  describe('Schema Validation', () => {
    test('LocalBusiness schema is valid JSON and carries the verified NAP', async () => {
      const { getPage, getJsonLdBlocks, VERIFIED } = await import('./test-utils.js');
      const home = getPage('/');
      const blocks = getJsonLdBlocks(home.html);

      assert.ok(blocks.length >= 2, 'expected LocalBusiness and WebSite schema on homepage');

      const local = blocks.find((p) => String(p['@type']).includes('LocalBusiness'));
      assert.ok(local, 'no LocalBusiness schema found');

      // Verify NAP (Name, Address, Phone)
      assert.equal(local.name, VERIFIED.name, 'business name mismatch');
      assert.equal(local.address.streetAddress, VERIFIED.address.street, 'street address mismatch');
      assert.equal(local.address.postalCode, VERIFIED.address.postalCode, 'postal code mismatch');
      assert.equal(local.telephone, VERIFIED.phone, 'phone number mismatch');

      // Ensure no rating aggregate
      assert.equal(local.aggregateRating, undefined, 'schema contains unverified aggregateRating');
    });

    test('homepage has FAQ schema with at least 4 questions', async () => {
      const { getPage, getJsonLdBlocks } = await import('./test-utils.js');
      const home = getPage('/');
      const blocks = getJsonLdBlocks(home.html);

      const faq = blocks.find((p) => p['@type'] === 'FAQPage');
      assert.ok(faq, 'no FAQPage schema found on homepage');
      assert.ok(
        faq.mainEntity?.length >= 4,
        `FAQPage has ${faq.mainEntity?.length ?? 0} questions, expected at least 4`
      );
    });
  });
});
