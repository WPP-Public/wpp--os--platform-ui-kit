import { containsLink, isSafeHref, loadInlineLexer, toMessageNodes, toPlainText, truncateNodes, } from '../markdown';
const parse = async (source) => toMessageNodes((await loadInlineLexer())(source));
const text = (value) => ({ type: 'text', text: value });
// A source that must render exactly as written: only text nodes, and nothing lost or added.
const expectLiteral = async (source) => {
  const nodes = await parse(source);
  expect(nodes.every(node => node.type === 'text')).toBe(true);
  expect(toPlainText(nodes)).toBe(source);
};
describe('wpp-inline-message', () => {
  describe('markdown', () => {
    describe('loadInlineLexer', () => {
      it('loads the parser once and shares it between messages', async () => {
        const first = loadInlineLexer();
        expect(loadInlineLexer()).toBe(first);
        expect(typeof (await first)).toBe('function');
      });
    });
    describe('isSafeHref', () => {
      it.each([
        'https://wpp.com/licences',
        'http://wpp.com',
        'mailto:support@wpp.com',
        '/settings/licences',
        'settings/licences',
        '?tab=licences',
        '#licences',
        '//cdn.wpp.com/guide',
      ])('allows %s', href => {
        expect(isSafeHref(href)).toBe(true);
      });
      /* eslint-disable no-script-url -- these script URLs are the input under test */
      it.each([
        'javascript:alert(1)',
        'JavaScript:alert(1)',
        ' javascript:alert(1)',
        'java\tscript:alert(1)',
        'java\nscript:alert(1)',
        'data:text/html,<script>alert(1)</script>',
        'vbscript:msgbox(1)',
        'file:///etc/passwd',
        'tel:+441234567890',
        'http://[invalid',
        '',
        '   ',
      ])('rejects %j', href => {
        expect(isSafeHref(href)).toBe(false);
      });
      /* eslint-enable no-script-url */
    });
    describe('toMessageNodes', () => {
      it('maps bold, in both markers', async () => {
        expect(await parse('You have **1 licence remaining.**')).toEqual([
          text('You have '),
          { type: 'strong', children: [text('1 licence remaining.')] },
        ]);
        expect(await parse('__bold__')).toEqual([{ type: 'strong', children: [text('bold')] }]);
      });
      it('maps italic, in both markers', async () => {
        expect(await parse('*italic*')).toEqual([{ type: 'em', children: [text('italic')] }]);
        expect(await parse('_italic_')).toEqual([{ type: 'em', children: [text('italic')] }]);
      });
      it('maps bold italic as nested formats', async () => {
        expect(toPlainText(await parse('***both***'))).toBe('both');
        const [outer] = await parse('***both***');
        const [inner] = outer.type === 'text' ? [] : outer.children;
        expect([outer.type, inner?.type].sort()).toEqual(['em', 'strong']);
      });
      it('maps a [label](url) link and keeps the href as written', async () => {
        expect(await parse('See [the guide](https://wpp.com/guide?a=1#b).')).toEqual([
          text('See '),
          { type: 'link', href: 'https://wpp.com/guide?a=1#b', children: [text('the guide')] },
          text('.'),
        ]);
      });
      it('keeps formatting inside a link and a link inside formatting', async () => {
        expect(await parse('[**Upgrade** now](/billing)')).toEqual([
          {
            type: 'link',
            href: '/billing',
            children: [{ type: 'strong', children: [text('Upgrade')] }, text(' now')],
          },
        ]);
        expect(await parse('**[Upgrade](/billing)**')).toEqual([
          { type: 'strong', children: [{ type: 'link', href: '/billing', children: [text('Upgrade')] }] },
        ]);
      });
      it('renders an unsafe link as its label only', async () => {
        expect(await parse('[click me](javascript:alert(1))')).toEqual([text('click me')]);
        expect(await parse('[**click** me](data:text/html,x)')).toEqual([
          { type: 'strong', children: [text('click')] },
          text(' me'),
        ]);
      });
      // marked does not decode entities or percent-escapes in an href, and the component sets the
      // href without HTML parsing, so an encoded scheme stays a harmless relative path.
      it.each(['&#106;avascript:alert(1)', 'javascript&colon;alert(1)', '%6Aavascript:alert(1)'])('keeps the encoded href %s literal, as a relative path', async (href) => {
        expect(await parse(`[click](${href})`)).toEqual([{ type: 'link', href, children: [text('click')] }]);
        expect(new URL(href, 'https://app.wpp.com/page/').protocol).toBe('https:');
      });
      it.each(['[](https://wpp.com)', '[label]()', '<https://wpp.com>'])('keeps %s as written instead of an unnamed or implicit link', async (source) => {
        await expectLiteral(source);
      });
      it.each([
        'Visit https://wpp.com today',
        'Visit www.wpp.com today',
        'Mail support@wpp.com',
        '~~struck~~',
        'Run `npm i`',
        '![logo](/logo.png)',
        '<b>bold</b> and <a href="/x">link</a>',
        '[label](http://a b)',
      ])('renders unsupported syntax %j as written', async (source) => {
        await expectLiteral(source);
      });
      it('drops the backslash from an escaped marker', async () => {
        const nodes = await parse('\\*not italic\\*');
        expect(nodes.every(node => node.type === 'text')).toBe(true);
        expect(toPlainText(nodes)).toBe('*not italic*');
      });
      it('returns no nodes for an empty message', async () => {
        expect(await parse('')).toEqual([]);
        expect(toMessageNodes()).toEqual([]);
      });
    });
    describe('toPlainText', () => {
      it('joins the text of every node, at any depth', () => {
        expect(toPlainText([
          text('You have '),
          { type: 'strong', children: [text('1 '), { type: 'em', children: [text('licence')] }] },
          text(' left, '),
          { type: 'link', href: '/billing', children: [text('upgrade')] },
        ])).toBe('You have 1 licence left, upgrade');
      });
    });
    describe('containsLink', () => {
      it('finds a link at any depth', () => {
        expect(containsLink([{ type: 'link', href: '/a', children: [text('a')] }])).toBe(true);
        expect(containsLink([
          {
            type: 'strong',
            children: [{ type: 'em', children: [{ type: 'link', href: '/a', children: [text('a')] }] }],
          },
        ])).toBe(true);
      });
      it('is false for text and formatting only', () => {
        expect(containsLink([])).toBe(false);
        expect(containsLink([text('a'), { type: 'strong', children: [{ type: 'em', children: [text('b')] }] }])).toBe(false);
      });
    });
    describe('truncateNodes', () => {
      const message = [
        text('You have '),
        { type: 'strong', children: [text('1 licence remaining.')] },
        text(' Upgrade'),
      ];
      it('cuts inside a format and keeps the format around what is left', () => {
        expect(truncateNodes(message, 12)).toEqual([text('You have '), { type: 'strong', children: [text('1 l')] }]);
      });
      it('drops a format that would be left empty', () => {
        expect(truncateNodes(message, 9)).toEqual([text('You have ')]);
      });
      it('keeps the whole message when the limit is longer than it', () => {
        expect(truncateNodes(message, 100)).toEqual(message);
        expect(toPlainText(truncateNodes(message, 37))).toBe(toPlainText(message));
      });
      it('returns nothing for a limit of zero', () => {
        expect(truncateNodes(message, 0)).toEqual([]);
      });
      it('leaves the original nodes untouched', () => {
        const before = JSON.stringify(message);
        truncateNodes(message, 5);
        expect(JSON.stringify(message)).toBe(before);
      });
    });
  });
});
