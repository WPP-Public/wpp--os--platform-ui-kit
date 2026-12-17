import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { WppButton } from '../wpp-button';
import { FOCUS_TYPE } from '../../../types/common';
import * as themeUtils from '../../../utils/subscribe-to-theme';
describe('wpp-button', () => {
  it('default init', async () => {
    const myBtn = new WppButton();
    expect(myBtn).toBeTruthy();
  });
  describe('default set props', () => {
    it('should set default size to "m"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.size).toBe('m');
    });
    it('should set default disabled to "false"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.disabled).toBe(false);
    });
    it('should set default loading to "false"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.loading).toBe(false);
    });
    it('should set default variant to "primary"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.variant).toBe('primary');
    });
    it('should set default isMenuBtn to "false"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.isMenuBtn).toBe(false);
    });
    it('should set default inverted to "false"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.inverted).toBe(false);
    });
    it('should set default autoFocus to "false"', async () => {
      const myBtn = new WppButton();
      expect(myBtn.autoFocus).toBe(false);
    });
    it('should not set attribute name on button', async () => {
      const myBtn = new WppButton();
      expect(myBtn.name).toBeUndefined();
    });
  });
  describe('componentWillLoad', () => {
    it('should init with empty slots', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button></wpp-button>`,
      });
      expect(page.rootInstance.hasIconStartSlot).toBe(false);
      expect(page.rootInstance.hasIconEndSlot).toBe(false);
      expect(page.rootInstance.isIconOnly).toBe(false);
      expect(page.root?.shadowRoot?.querySelector('button')?.hasAttribute('aria-haspopup')).toBe(false);
    });
    it('should render a fixed downward chevron for a primary menu button', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `
          <wpp-button is-menu-btn>
            Button
            <span slot="icon-end">Consumer icon</span>
          </wpp-button>
        `,
      });
      const chevron = page.root?.shadowRoot?.querySelector('wpp-icon-chevron');
      const consumerIcon = page.root?.shadowRoot?.querySelector('.icon-end slot');
      expect(chevron).toBeTruthy();
      expect(chevron?.getAttribute('direction')).toBe('down');
      expect(chevron?.getAttribute('color')).toBe('var(--wpp-grey-color-000)');
      expect(consumerIcon).toBeNull();
      expect(page.rootInstance.hasIconEndSlot).toBe(false);
      expect(page.rootInstance.isIconOnly).toBe(false);
      expect(page.root?.shadowRoot?.querySelector('button')?.getAttribute('aria-haspopup')).toBe('menu');
    });
    it('should allow aria-haspopup to be overridden on a menu button', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        template: () => (h("wpp-button-v4-8-0", { isMenuBtn: true, ariaProps: { haspopup: 'dialog' } }, "Button")),
      });
      expect(page.root?.shadowRoot?.querySelector('button')?.getAttribute('aria-haspopup')).toBe('dialog');
    });
    it('should not render a menu chevron for non-primary variants', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button with-menu variant="secondary">Button</wpp-button>`,
      });
      expect(page.root?.shadowRoot?.querySelector('wpp-icon-chevron')).toBeNull();
    });
    it('should detect start icon slot', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `
      <wpp-button>
        <span slot="icon-start">Start Icon</span>
      </wpp-button>
    `,
      });
      expect(page.rootInstance.hasIconStartSlot).toBe(true);
      expect(page.rootInstance.hasIconEndSlot).toBe(false);
      expect(page.rootInstance.isIconOnly).toBe(true);
    });
    it('should detect end icon slot', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `
      <wpp-button>
        <span slot="icon-end">End Icon</span>
      </wpp-button>
    `,
      });
      expect(page.rootInstance.hasIconStartSlot).toBe(false);
      expect(page.rootInstance.hasIconEndSlot).toBe(true);
      expect(page.rootInstance.isIconOnly).toBe(true);
    });
    it('should detect both icon slots', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `
      <wpp-button>
        <span slot="icon-start">Start Icon</span>
        <span slot="icon-end">End Icon</span>
      </wpp-button>
    `,
      });
      expect(page.rootInstance.hasIconStartSlot).toBe(true);
      expect(page.rootInstance.hasIconEndSlot).toBe(true);
      expect(page.rootInstance.isIconOnly).toBe(false);
    });
    it('should detect main content with icon', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `
      <wpp-button>
        <span slot="icon-start">Start Icon</span>
        Main Content
      </wpp-button>
    `,
      });
      expect(page.rootInstance.hasIconStartSlot).toBe(true);
      expect(page.rootInstance.isIconOnly).toBe(false);
    });
    it('should update slot data when content changes', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button></wpp-button>`,
      });
      // Initial state
      expect(page.rootInstance.hasIconStartSlot).toBe(false);
      expect(page.rootInstance.hasIconEndSlot).toBe(false);
      // Add icon-start slot dynamically
      if (!page.root)
        return;
      page.root.innerHTML = '<span slot="icon-start">Start Icon</span>';
      await page.waitForChanges();
      page.rootInstance.updateSlotData();
      expect(page.rootInstance.hasIconStartSlot).toBe(true);
      expect(page.rootInstance.isIconOnly).toBe(true);
    });
  });
  describe('eventHandlers', () => {
    describe('handleClick', () => {
      it('should emit click event', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button></wpp-button>`,
        });
        if (!page.root)
          return;
        const mockEvent = new Event('click');
        mockEvent.stopPropagation = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        expect(mockEvent.stopPropagation).not.toHaveBeenCalled();
      });
      it('should not emit click event when disabled', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button disabled></wpp-button>`,
        });
        if (!page.root)
          return;
        const mockEvent = new Event('click');
        mockEvent.stopPropagation = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
      });
      it('should not emit click event when loading', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button loading></wpp-button>`,
        });
        if (!page.root)
          return;
        const mockEvent = new Event('click');
        mockEvent.stopPropagation = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        expect(mockEvent.stopPropagation).toHaveBeenCalled();
      });
      it('should submit the form when type is submit', async () => {
        const form = document.createElement('form');
        const page = await newSpecPage({
          components: [WppButton],
          template: () => h("wpp-button-v4-8-0", { form: form, type: "submit" }),
        });
        const mockEvent = new Event('click');
        form.requestSubmit = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        await page.waitForChanges();
        expect(form.requestSubmit).toHaveBeenCalled();
        form.remove();
      });
      it('should reset the form when type is reset', async () => {
        const form = document.createElement('form');
        const page = await newSpecPage({
          components: [WppButton],
          template: () => h("wpp-button-v4-8-0", { form: form, type: "reset" }),
        });
        const mockEvent = new Event('click');
        form.reset = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        expect(form.reset).toHaveBeenCalled();
        form.remove();
      });
      it('should submit when form params as a string (form ID)', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          template: () => (h("form", { id: "test-form" }, h("wpp-button-v4-8-0", { form: "test-form", type: "submit" }))),
        });
        const form = page.root?.closest('form');
        const mockEvent = new Event('click');
        form.requestSubmit = jest.fn();
        Object.defineProperty(mockEvent, 'currentTarget', {
          value: page.root,
          enumerable: true,
        });
        page.rootInstance.handleClick(mockEvent);
        expect(form.requestSubmit).toHaveBeenCalled();
        form.remove();
      });
      it('should submit when form params is not defined', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          template: () => (h("form", null, h("wpp-button-v4-8-0", { type: "submit" }))),
        });
        const form = page.root?.closest('form');
        const mockEvent = new Event('click');
        form.requestSubmit = jest.fn();
        Object.defineProperty(mockEvent, 'currentTarget', {
          value: page.root,
          enumerable: true,
        });
        page.rootInstance.handleClick(mockEvent);
        expect(form.requestSubmit).toHaveBeenCalled();
      });
    });
    describe('onBlur', () => {
      it('should call onBlur when blur event is triggered', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button></wpp-button>`,
        });
        const button = page.root.shadowRoot.querySelector('button');
        page.rootInstance.focusType = FOCUS_TYPE.TAB;
        await page.waitForChanges();
        expect(button.classList.contains('tab-focus')).toBe(true);
        button.dispatchEvent(new FocusEvent('blur'));
        await page.waitForChanges();
        expect(page.rootInstance.focusType).toBe(FOCUS_TYPE.NONE);
        expect(button.classList.contains('tab-focus')).toBe(false);
      });
    });
    describe('onMouseDown', () => {
      it('should call onMouseDown when mouse down event is triggered', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button></wpp-button>`,
        });
        page?.root?.dispatchEvent(new MouseEvent('mousedown'));
        await page.waitForChanges();
        expect(page.rootInstance.focusType).toBe(FOCUS_TYPE.MOUSE);
      });
    });
    describe('onKeyUp', () => {
      it('should call onKeyUp when key up event is triggered', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button></wpp-button>`,
        });
        page?.root?.dispatchEvent(new KeyboardEvent('keyup', { key: 'Tab' }));
        await page.waitForChanges();
        expect(page.rootInstance.focusType).toBe(FOCUS_TYPE.TAB);
      });
    });
    describe('onKeyDown', () => {
      it('should call onKeyDown when `Enter` key down event is triggered', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button></wpp-button>`,
        });
        page?.root?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
        await page.waitForChanges();
        const mockEvent = new Event('click');
        mockEvent.stopPropagation = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        expect(mockEvent.stopPropagation).not.toHaveBeenCalled();
      });
      it('should call onKeyDown when `Space` key down event is triggered', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button></wpp-button>`,
        });
        page?.root?.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
        await page.waitForChanges();
        const mockEvent = new Event('click');
        mockEvent.stopPropagation = jest.fn();
        page.rootInstance.handleClick(mockEvent);
        expect(mockEvent.stopPropagation).not.toHaveBeenCalled();
      });
      it('should return undefined if button is disabled', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button disabled></wpp-button>`,
        });
        if (!page.root)
          throw new Error('Root not found');
        const component = page.rootInstance;
        const event = new KeyboardEvent('keydown', { key: 'Enter' });
        const result = component['onKeyDown'](event);
        expect(result).toBeUndefined();
      });
      it('should return undefined if button is loading', async () => {
        const page = await newSpecPage({
          components: [WppButton],
          html: `<wpp-button loading></wpp-button>`,
        });
        if (!page.root)
          throw new Error('Root not found');
        const component = page.rootInstance;
        const event = new KeyboardEvent('keydown', { key: 'Enter' });
        const result = component['onKeyDown'](event);
        expect(result).toBeUndefined();
      });
    });
  });
  describe('getSpinnerColor', () => {
    it('should return `var(--wpp-grey-color-000)` when variant is primary', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button variant="primary"></wpp-button>`,
      });
      expect(page.rootInstance.getSpinnerColor()).toBe('var(--wpp-grey-color-000)');
    });
    it('should return `var(--wpp-grey-color-000)` when variant is destructive', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button variant="destructive"></wpp-button>`,
      });
      expect(page.rootInstance.getSpinnerColor()).toBe('var(--wpp-grey-color-000)');
    });
    it('should return `var(--wpp-primary-color-500)` when variant is secondary', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button variant="secondary"></wpp-button>`,
      });
      expect(page.rootInstance.getSpinnerColor()).toBe('var(--wpp-primary-color-500)');
    });
    it('should return `var(--wpp-danger-color-500)` when variant is destructive-secondary', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button variant="destructive-secondary"></wpp-button>`,
      });
      expect(page.rootInstance.getSpinnerColor()).toBe('var(--wpp-danger-color-500)');
    });
    it('should return `var(--wpp-grey-color-1000)` when button inverted and variant is primary', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button variant="primary" inverted></wpp-button>`,
      });
      expect(page.rootInstance.getSpinnerColor()).toBe('var(--wpp-grey-color-1000)');
    });
    it('should return `var(--wpp-grey-color-000)` when button inverted and variant is secondary', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button variant="secondary" inverted></wpp-button>`,
      });
      expect(page.rootInstance.getSpinnerColor()).toBe('var(--wpp-grey-color-000)');
    });
  });
  describe('Testing accessibility', () => {
    const getButton = (page) => page.root?.shadowRoot?.querySelector('button');
    it('should not expose the transient pressed visual as a toggle state', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button>Save</wpp-button>`,
      });
      expect(getButton(page).hasAttribute('aria-pressed')).toBe(false);
      page.root?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      await page.waitForChanges();
      // The pressed fill is on, but a plain button is still not a toggle button.
      expect(getButton(page).classList.contains('pressed')).toBe(true);
      expect(getButton(page).hasAttribute('aria-pressed')).toBe(false);
    });
    it('should expose a real toggle state passed through ariaProps', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        template: () => h("wpp-button-v4-8-0", { ariaProps: { pressed: true } }, "Bold"),
      });
      expect(getButton(page).getAttribute('aria-pressed')).toBe('true');
    });
    it('should not show the focus ring when focus is restored after a pointer action', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button>Save</wpp-button>`,
      });
      await page.rootInstance.setFocus({ focusVisible: false });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      expect(getButton(page).classList.contains('tab-focus')).toBe(false);
    });
    it('should paint the focus ring when focus is moved here by script after a key press', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button>Save</wpp-button>`,
      });
      // The browser decides `:focus-visible`; the mock DOM cannot, so answer for it.
      getButton(page).matches = (selector) => selector === ':focus-visible';
      page.root?.dispatchEvent(new FocusEvent('focus'));
      await page.waitForChanges();
      expect(getButton(page).classList.contains('tab-focus')).toBe(true);
    });
    it('should not paint the focus ring when the browser would not show focus', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button>Save</wpp-button>`,
      });
      getButton(page).matches = () => false;
      page.root?.dispatchEvent(new MouseEvent('mousedown'));
      page.root?.dispatchEvent(new FocusEvent('focus'));
      await page.waitForChanges();
      expect(getButton(page).classList.contains('tab-focus')).toBe(false);
    });
  });
});
describe('wpp-button snapshots', () => {
  it('should render primary button', async () => {
    const page = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button></wpp-button>`,
    });
    expect(page.root).toMatchSnapshot();
  });
  it('should render disabled primary button with size m', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button size="m" disabled/>`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render primary button with loading spinner and size s', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button size="s" loading={true} />`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render destructive button', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button variant="destructive" />`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render disabled destructive button with size s', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button size="s" variant="destructive" disabled/>`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render destructive-secondary button with size m and loading', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button size="m" variant="destructive-secondary" loading={true} />`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render secondary button', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button variant="secondary" />`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render disabled secondary button with size s', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button size="s" variant="secondary" disabled/>`,
    });
    expect(root).toMatchSnapshot();
  });
  it('should render secondary button with size m and loading', async () => {
    const { root } = await newSpecPage({
      components: [WppButton],
      html: `<wpp-button size="m" variant="secondary" loading />`,
    });
    expect(root).toMatchSnapshot();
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
        components: [WppButton],
        html: `<wpp-button />`,
      });
      expect(mockStart).toHaveBeenCalledTimes(1);
    });
    it('should unsubscribe from theme when component disconnects (disconnectedCallback)', async () => {
      const page = await newSpecPage({
        components: [WppButton],
        html: `<wpp-button />`,
      });
      page.root?.remove();
      expect(mockStop).toHaveBeenCalledTimes(1);
    });
  });
});
