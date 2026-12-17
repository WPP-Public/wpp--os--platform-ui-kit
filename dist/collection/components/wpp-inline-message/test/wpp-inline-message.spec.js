import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { WppInlineMessage } from '../wpp-inline-message';
import * as themeUtils from '../../../utils/subscribe-to-theme';
import * as markdown from '../markdown';
describe('wpp-inline-message', () => {
  it('should render component', async () => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message />`,
    });
    expect(page.root).toMatchSnapshot();
  });
  it('should render component with warning message', async () => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message message='warning message' message-type='warning' />`,
    });
    expect(page.root).toMatchSnapshot();
  });
  it('should render component with error message', async () => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message message='error message' message-type='error' />`,
    });
    expect(page.root).toMatchSnapshot();
  });
  it('should render component with info message', async () => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message message='information message' message-type='information' />`,
    });
    expect(page.root).toMatchSnapshot();
  });
  it('should render component with success message', async () => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message message='success message' message-type='success' />`,
    });
    expect(page.root).toMatchSnapshot();
  });
  // A clipped message is only reachable by keyboard through its tooltip, so the truncation check
  // has to re-run when the message changes — otherwise the field renders visibly cut-off text with
  // no tab stop and no way to read the rest without a mouse.
  describe('truncated message keyboard access', () => {
    // The mock DOM has no layout, so the widths that decide truncation are stubbed directly.
    const clipMessageEl = (page) => {
      const span = page.root?.shadowRoot?.querySelector('.message');
      Object.defineProperty(span, 'clientWidth', { value: 100, configurable: true });
      Object.defineProperty(span, 'scrollWidth', { value: 400, configurable: true });
    };
    const settle = async (page) => {
      await new Promise(resolve => setTimeout(resolve, 50));
      await page.waitForChanges();
    };
    it('leaves a message that fits out of the tab order', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        html: `<wpp-inline-message message='short' />`,
      });
      await settle(page);
      const block = page.root?.shadowRoot?.querySelector('[part="message-block"]');
      expect(block?.getAttribute('tabindex')).toBeNull();
    });
    it('makes a clipped message focusable and wraps it in a tooltip', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        html: `<wpp-inline-message message='short' />`,
      });
      await settle(page);
      clipMessageEl(page);
      page.root.message = 'a considerably longer message that does not fit inside its box';
      await settle(page);
      const block = page.root?.shadowRoot?.querySelector('[part="message-block"]');
      expect(block?.getAttribute('tabindex')).toBe('0');
      expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).not.toBeNull();
    });
  });
  // The compact message is clamped to two wrapped lines, so it overflows vertically
  // rather than horizontally and truncation has to be measured on the height.
  describe('compact layout', () => {
    const stubMessageSize = (page, size) => {
      const span = page.root?.shadowRoot?.querySelector('.message');
      Object.entries(size).forEach(([key, value]) => Object.defineProperty(span, key, { value, configurable: true }));
    };
    const settle = async (page) => {
      await new Promise(resolve => setTimeout(resolve, 50));
      await page.waitForChanges();
    };
    const renderCompact = async (attributes = '') => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        html: `<wpp-inline-message size='l' type='error' message='short' ${attributes}></wpp-inline-message>`,
      });
      page.root.isCompact = true;
      await settle(page);
      return page;
    };
    it('should apply the compact class on the host only when isCompact is true', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        html: `<wpp-inline-message size='l' type='error' message='error message'></wpp-inline-message>`,
      });
      expect(page.rootInstance.isCompact).toBe(false);
      expect(page.root?.classList.contains('wpp-compact')).toBe(false);
      page.root.isCompact = true;
      await page.waitForChanges();
      expect(page.root?.classList.contains('wpp-compact')).toBe(true);
    });
    it('should match the snapshot of the host classes when isCompact is true', async () => {
      const page = await renderCompact();
      expect(page.rootInstance.hostCssClasses()).toMatchSnapshot();
    });
    it('should show a focusable tooltip with the full message when the message overflows the two lines', async () => {
      const page = await renderCompact();
      const longMessage = 'a considerably longer message that wraps onto more than two lines inside its box';
      stubMessageSize(page, { clientHeight: 40, scrollHeight: 100 });
      page.root.message = longMessage;
      await settle(page);
      // wpp-tooltip is not registered in this spec, so its props are reflected as attributes.
      const tooltip = page.root?.shadowRoot?.querySelector('wpp-tooltip');
      expect(tooltip?.getAttribute('text')).toBe(longMessage);
      expect(page.root?.shadowRoot?.querySelector('.message')?.getAttribute('tabindex')).toBe('0');
    });
    it('should not truncate when the message fits in two lines, even if it is wider than its box', async () => {
      const page = await renderCompact();
      const span = page.root?.shadowRoot?.querySelector('.message');
      stubMessageSize(page, { clientHeight: 40, scrollHeight: 40 });
      Object.defineProperty(span, 'clientWidth', { value: 100, configurable: true });
      Object.defineProperty(span, 'scrollWidth', { value: 400, configurable: true });
      page.root.message = 'a message that fits';
      await settle(page);
      expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
    });
  });
  describe('subscribing to theme changes', () => {
    let mockStart;
    let mockStop;
    beforeEach(() => {
      mockStart = jest.fn();
      mockStop = jest.fn();
      jest.spyOn(themeUtils, 'themeSubscriptionController').mockReturnValue({
        start: mockStart,
        stop: mockStop,
      });
    });
    afterEach(() => {
      jest.restoreAllMocks();
    });
    it('Test the component subscribes when it connects (connectedCallback & componentDidLoad)', async () => {
      await newSpecPage({
        components: [WppInlineMessage],
        html: `<wpp-inline-message message='success message' message-type='success' />`,
      });
      expect(mockStart).toHaveBeenCalledTimes(1);
    });
    it('should unsubscribe from theme when component disconnects (disconnectedCallback)', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        html: `<wpp-inline-message message='success message' message-type='success' />`,
      });
      page.root?.remove();
      expect(mockStop).toHaveBeenCalledTimes(1);
    });
  });
});
describe('wpp-inline-message truncated text for assistive tech', () => {
  const MESSAGE = 'The file is larger than the 5 MB limit for attachments';
  it.each(['s', 'm', 'l'])('keeps the full message readable when size %s cuts it short', async (size) => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message size="${size}" message="${MESSAGE}" show-tooltip-from="10"></wpp-inline-message>`,
    });
    const visible = page.root?.shadowRoot?.querySelector('[aria-hidden="true"]');
    const full = page.root?.shadowRoot?.querySelector('.sr-only');
    expect(visible?.textContent).toBe('The file i ...');
    expect(full?.textContent).toBe(MESSAGE);
  });
  it('renders the message once when it is not cut short', async () => {
    const page = await newSpecPage({
      components: [WppInlineMessage],
      html: `<wpp-inline-message message="${MESSAGE}" show-tooltip-from="100"></wpp-inline-message>`,
    });
    expect(page.root?.shadowRoot?.querySelector('.sr-only')).toBeNull();
    expect(page.root?.shadowRoot?.querySelector('.message')?.textContent).toBe(MESSAGE);
  });
});
// `withMarkdown` reads the message as markdown and renders bold, italic and links inside the shadow
// root, so the page's own CSS can't strip them. Everything else stays exactly as written.
describe('wpp-inline-message markdown formatting', () => {
  const renderMessage = async (message, props = {}) => newSpecPage({
    components: [WppInlineMessage],
    template: () => h("wpp-inline-message-v4-8-0", { withMarkdown: true, message: message, ...props }),
  });
  const sizeProps = (size) => (size === 'compact' ? { size: 'l', isCompact: true } : { size });
  const messageEl = (page) => page.root?.shadowRoot?.querySelector('.message');
  const settle = async (page) => {
    await new Promise(resolve => setTimeout(resolve, 50));
    await page.waitForChanges();
  };
  // The mock DOM has no layout, so overflow is stubbed on the message element.
  const stubOverflow = (page) => {
    const el = messageEl(page);
    Object.defineProperty(el, 'clientWidth', { value: 100, configurable: true });
    Object.defineProperty(el, 'scrollWidth', { value: 400, configurable: true });
    Object.defineProperty(el, 'clientHeight', { value: 40, configurable: true });
    Object.defineProperty(el, 'scrollHeight', { value: 100, configurable: true });
  };
  describe('opting in', () => {
    it('renders markdown syntax as written when withMarkdown is not set', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        template: () => h("wpp-inline-message-v4-8-0", { message: "You have **1** [x](/y)" }),
      });
      expect(messageEl(page).textContent).toBe('You have **1** [x](/y)');
      expect(page.root?.shadowRoot?.querySelectorAll('strong, em, a')).toHaveLength(0);
    });
    it('renders an empty message as nothing', async () => {
      const page = await renderMessage('');
      expect(messageEl(page).textContent).toBe('');
    });
    it('renders a lone marker as written', async () => {
      const page = await renderMessage('**');
      expect(messageEl(page).textContent).toBe('**');
      expect(page.root?.shadowRoot?.querySelectorAll('strong, em')).toHaveLength(0);
    });
  });
  describe('bold and italic', () => {
    it.each(['s', 'm', 'l', 'compact'])('renders bold and italic in size %s', async (size) => {
      const page = await renderMessage('You have **1 licence** and __2 seats__, *one* is _spare_', sizeProps(size));
      const strong = [...messageEl(page).querySelectorAll('strong')].map(el => el.textContent);
      const em = [...messageEl(page).querySelectorAll('em')].map(el => el.textContent);
      expect(strong).toEqual(['1 licence', '2 seats']);
      expect(em).toEqual(['one', 'spare']);
      expect(messageEl(page).textContent).toBe('You have 1 licence and 2 seats, one is spare');
    });
    it('leaves underscores inside a word and escaped markers as plain text', async () => {
      const page = await renderMessage('Field_name is required and a\\*b stays');
      expect(messageEl(page).textContent).toBe('Field_name is required and a*b stays');
      expect(page.root?.shadowRoot?.querySelectorAll('strong, em')).toHaveLength(0);
    });
  });
  describe('links', () => {
    it('renders a link with its href and label, exposed as the link part', async () => {
      const page = await renderMessage('See [your licences](/licences "Licences") for more.');
      const link = messageEl(page).querySelector('a[part="link"]');
      expect(link?.getAttribute('href')).toBe('/licences');
      expect(link?.textContent).toBe('your licences');
      expect(link?.hasAttribute('title')).toBe(false);
    });
    it('nests bold and links both ways and renders every link in the message', async () => {
      const page = await renderMessage('**[Bold link](/a)** and [**Linked bold**](/b)');
      expect(messageEl(page).querySelector('strong > a')?.textContent).toBe('Bold link');
      expect(messageEl(page).querySelector('a > strong')?.textContent).toBe('Linked bold');
      expect(messageEl(page).querySelectorAll('a')).toHaveLength(2);
    });
    it.each([
      'https://example.com',
      'http://example.com',
      'mailto:support@example.com',
      '/licences',
      'licences/seats',
      '?page=2',
      '#details',
      '//example.com/path',
    ])('links to the safe href %s', async (href) => {
      const page = await renderMessage(`Open [details](${href})`);
      expect(messageEl(page).querySelector('a')?.getAttribute('href')).toBe(href);
    });
    it.each([
      '[label](javascript:alert(1))',
      '[label](JavaScript:alert(1))',
      '[label](  javascript:alert(1))',
      '[label](javascript\\:alert(1))',
      '[label](<javascript:alert(1)>)',
      '[label](data:text/html,x)',
      '[label](vbscript:x)',
      '[label](file:///etc/passwd)',
      '[label](http://[)',
      '[label](<http://a b>)',
    ])('shows %s as its label without a link', async (source) => {
      const page = await renderMessage(`Open ${source} now`);
      expect(messageEl(page).querySelector('a')).toBeNull();
      expect(messageEl(page).textContent).toBe('Open label now');
    });
  });
  describe('unsupported syntax', () => {
    it.each([
      '`code`',
      '~~del~~',
      '![img](https://example.com/a.png)',
      '<b>html</b>',
      '<img src=x onerror=alert(1)>',
      '<https://example.com>',
      '<a@b.co>',
      'https://example.com',
      'www.example.com',
      'a@b.co',
      '[](https://example.com)',
      '[label]()',
      'Tom & Jerry &amp; co',
      '[label](http://a b)',
    ])('shows %s exactly as written', async (source) => {
      const page = await renderMessage(`Before ${source} after`);
      expect(messageEl(page).textContent).toBe(`Before ${source} after`);
      expect(page.root?.shadowRoot?.querySelectorAll('img, b, code, del, script, a, br')).toHaveLength(0);
    });
    it('keeps a hard line break as written', async () => {
      const page = await renderMessage('line  \nbreak');
      expect(messageEl(page).textContent).toBe('line  \nbreak');
      expect(page.root?.shadowRoot?.querySelector('br')).toBeNull();
    });
  });
  describe('link clicks', () => {
    const click = (page) => {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      const link = messageEl(page).querySelector('a');
      // Without a link nothing is dispatched and both assertions below would hold vacuously.
      expect(link).not.toBeNull();
      link?.dispatchEvent(event);
      return event;
    };
    it('stops the navigation and emits the path and label by default', async () => {
      const page = await renderMessage('Go to [**Bold** link](/licences)');
      const spy = jest.fn();
      page.root?.addEventListener('wppClickLink', spy);
      const event = click(page);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy.mock.calls[0][0].detail).toEqual({ path: '/licences', label: 'Bold link' });
      expect(event.defaultPrevented).toBe(true);
    });
    it('lets the browser navigate and emits nothing when nativeLink is set', async () => {
      const page = await renderMessage('Go to [licences](/licences)', { nativeLink: true });
      const spy = jest.fn();
      page.root?.addEventListener('wppClickLink', spy);
      const event = click(page);
      expect(spy).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });
  });
  describe('truncation', () => {
    const LONG_LINK = 'Your plan has changed, see [the licence details](/licences) for the seats you can still assign';
    it.each(['s', 'm', 'l', 'compact'])('never cuts short a message with a link in size %s', async (size) => {
      const page = await renderMessage(LONG_LINK, sizeProps(size));
      stubOverflow(page);
      page.root.message = `${LONG_LINK}.`;
      await settle(page);
      const block = page.root?.shadowRoot?.querySelector('[part="message-block"]');
      expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
      expect(messageEl(page).getAttribute('tabindex')).toBeNull();
      expect(block?.getAttribute('tabindex') ?? null).toBeNull();
      expect(block?.classList.contains('tooltip-maxlength-auto') ?? false).toBe(false);
      expect(page.root?.classList.contains('wpp-has-link')).toBe(true);
    });
    it('ignores a character limit for a message with a link', async () => {
      const page = await renderMessage(LONG_LINK, { showTooltipFrom: 10 });
      expect(messageEl(page).textContent).toBe('Your plan has changed, see the licence details for the seats you can still assign');
      expect(page.root?.shadowRoot?.querySelector('.sr-only')).toBeNull();
    });
    it('cuts a bold message short and puts its plain text in the tooltip', async () => {
      const page = await renderMessage('You have **1 licence remaining.**');
      stubOverflow(page);
      page.root.message = 'You have **1 licence remaining.** You cannot add more.';
      await settle(page);
      const tooltip = page.root?.shadowRoot?.querySelector('wpp-tooltip');
      expect(tooltip?.getAttribute('text')).toBe('You have 1 licence remaining. You cannot add more.');
      expect(page.root?.shadowRoot?.querySelector('[part="message-block"]')?.getAttribute('tabindex')).toBe('0');
    });
    it('measures again once the markdown parser has loaded', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        template: () => h("wpp-inline-message-v4-8-0", { message: "You have **1 licence remaining.**" }),
      });
      await settle(page);
      stubOverflow(page);
      page.root.withMarkdown = true;
      await settle(page);
      const tooltip = page.root?.shadowRoot?.querySelector('wpp-tooltip');
      expect(tooltip?.getAttribute('text')).toBe('You have 1 licence remaining.');
    });
    it('keeps the formatting in a message cut to a character limit', async () => {
      const page = await renderMessage('You have **1 licence remaining.**', { showTooltipFrom: 10 });
      const visible = page.root?.shadowRoot?.querySelector('[aria-hidden="true"]');
      expect(visible?.textContent).toBe('You have 1 ...');
      expect(visible?.querySelector('strong')?.textContent).toBe('1');
      expect(page.root?.shadowRoot?.querySelector('.sr-only')?.textContent).toBe('You have 1 licence remaining.');
    });
    it('does not cut a message whose plain text is exactly the character limit', async () => {
      const page = await renderMessage('You have **1 licence**', { showTooltipFrom: 18 });
      expect(messageEl(page).textContent).toBe('You have 1 licence');
      expect(page.root?.shadowRoot?.querySelector('.sr-only')).toBeNull();
    });
  });
  describe('changing props', () => {
    it('switches between written and formatted text as the props change', async () => {
      const page = await newSpecPage({
        components: [WppInlineMessage],
        template: () => h("wpp-inline-message-v4-8-0", { message: "**one**" }),
      });
      page.root.withMarkdown = true;
      await settle(page);
      expect(messageEl(page).querySelector('strong')?.textContent).toBe('one');
      page.root.message = '**two**';
      await page.waitForChanges();
      expect(messageEl(page).querySelector('strong')?.textContent).toBe('two');
      page.root.withMarkdown = false;
      await page.waitForChanges();
      expect(messageEl(page).textContent).toBe('**two**');
      expect(messageEl(page).querySelector('strong')).toBeNull();
    });
    it('shows the message as written when the parser fails to load', async () => {
      const unhandled = jest.fn();
      process.on('unhandledRejection', unhandled);
      jest.spyOn(markdown, 'loadInlineLexer').mockRejectedValue(new Error('offline'));
      const page = await renderMessage('You have **1 licence remaining.**');
      await settle(page);
      expect(messageEl(page).textContent).toBe('You have **1 licence remaining.**');
      expect(unhandled).not.toHaveBeenCalled();
      process.off('unhandledRejection', unhandled);
      jest.restoreAllMocks();
    });
  });
});
