import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { WppListItem } from '../../wpp-list-item/wpp-list-item';
import { WppCheckbox } from '../../wpp-checkbox/wpp-checkbox';
import { WppInlineMessage } from '../../wpp-inline-message/wpp-inline-message';
import { WppSelect } from '../wpp-select';
import { FOCUS_TYPE } from '../../../types/common';
import * as menus from '../../../common/menuListConfig';
import { MOCK_SINGLE_LIST } from './mocks';
import { WppActionButton } from '../../wpp-action-button/wpp-action-button';
const renderSelect = async (variant, props = {}) => {
  const page = await newSpecPage({
    components: [WppSelect, WppListItem, WppCheckbox],
    template: () => (h("wpp-select-v4-8-0", { type: variant === 'text' ? 'single' : variant, isTextSelect: variant === 'text', list: MOCK_SINGLE_LIST, value: variant === 'multiple' ? [] : undefined, showSelectAllOption: false, ...props })),
  });
  await new Promise(resolve => setTimeout(resolve, 0));
  await page.waitForChanges();
  const instance = page.rootInstance;
  const popup = Object.assign(instance['tippyInstance'], {
    state: { isVisible: false, isShown: false, isDestroyed: false },
    show: jest.fn(),
    hide: jest.fn(),
    destroy: jest.fn(),
  });
  const anchor = instance['anchorRef'];
  const portal = instance['portalRef'];
  return { page, instance, popup, anchor, portal };
};
const pressKey = (target, key) => {
  const event = new KeyboardEvent('keydown', { key, bubbles: true, composed: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
};
describe('wpp-select keyboard accessibility', () => {
  afterEach(async () => {
    await new Promise(resolve => setTimeout(resolve, 150));
    jest.restoreAllMocks();
  });
  it.each(['single', 'multiple', 'combined', 'text'])('supports keyboard interaction for the %s variant', async (variant) => {
    const { page, instance, popup, anchor, portal } = await renderSelect(variant);
    const { show, hide } = popup;
    expect(anchor).not.toBeNull();
    expect(portal).not.toBeNull();
    const openKeys = ['Enter', ' ', 'ArrowDown', 'ArrowUp'];
    openKeys.forEach(key => {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      anchor?.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
    });
    expect(show).toHaveBeenCalledTimes(openKeys.length);
    popup.state.isVisible = true;
    instance.isOpen = true;
    await page.waitForChanges();
    const renderedOptions = Array.from(portal?.querySelectorAll('.wpp-list-item[role="option"]') ?? []);
    expect(renderedOptions).toHaveLength(3);
    const enabledOptions = instance['getPortalItems']();
    expect(enabledOptions).toEqual([renderedOptions[0], renderedOptions[2]]);
    const focusNextOption = jest.spyOn(renderedOptions[2], 'focus');
    renderedOptions[0].focus();
    const nextOptionEvent = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
    renderedOptions[0].dispatchEvent(nextOptionEvent);
    expect(nextOptionEvent.defaultPrevented).toBe(true);
    expect(focusNextOption).toHaveBeenCalledTimes(1);
    const focusAnchor = jest.spyOn(anchor, 'focus');
    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    portal?.dispatchEvent(escapeEvent);
    expect(escapeEvent.defaultPrevented).toBe(true);
    expect(escapeEvent.cancelBubble).toBe(true);
    expect(hide).toHaveBeenCalledTimes(1);
    expect(focusAnchor).toHaveBeenCalledTimes(1);
  });
  it('keeps Escape from closing a containing modal while the dropdown is open', async () => {
    const { popup, anchor } = await renderSelect('single');
    popup.state.isVisible = true;
    const event = pressKey(anchor, 'Escape');
    expect(event.defaultPrevented).toBe(true);
    expect(event.cancelBubble).toBe(true);
    expect(popup.hide).toHaveBeenCalledTimes(1);
    popup.state.isVisible = false;
    const closedEvent = pressKey(anchor, 'Escape');
    expect(closedEvent.defaultPrevented).toBe(false);
    expect(closedEvent.cancelBubble).toBe(false);
    expect(popup.hide).toHaveBeenCalledTimes(1);
  });
  describe('single-select focus restoration', () => {
    it.each(['Enter', ' '])('shows the focus outline after keyboard selection with %p', async (key) => {
      const { page, instance, popup, anchor } = await renderSelect('single');
      instance.isOpen = true;
      instance.focusType = FOCUS_TYPE.TAB;
      popup.state.isVisible = true;
      popup.hide.mockImplementation(() => {
        popup.state.isVisible = false;
        instance['onBlur']();
      });
      await page.waitForChanges();
      const option = instance['getPortalItems']()[0];
      option.focus();
      pressKey(option, key);
      await page.waitForChanges();
      expect(instance.value).toBe('car');
      expect(popup.hide).toHaveBeenCalledTimes(1);
      expect(instance.focusType).toBe(FOCUS_TYPE.TAB);
      expect(anchor.classList.contains('tab-focus')).toBe(true);
    });
    it('does not show the focus outline after pointer selection', async () => {
      const { page, instance, popup, anchor } = await renderSelect('single');
      instance.isOpen = true;
      instance.focusType = FOCUS_TYPE.TAB;
      popup.state.isVisible = true;
      popup.hide.mockImplementation(() => {
        popup.state.isVisible = false;
        instance['onBlur']();
      });
      await page.waitForChanges();
      const option = instance['getPortalItems']()[0];
      const clickTarget = option.shadowRoot.querySelector('ul');
      clickTarget.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true }));
      await page.waitForChanges();
      expect(instance.value).toBe('car');
      expect(popup.hide).toHaveBeenCalledTimes(1);
      expect(instance.focusType).toBe(FOCUS_TYPE.NONE);
      expect(anchor.classList.contains('tab-focus')).toBe(false);
    });
  });
  describe.each(['single', 'multiple', 'combined', 'text'])('%s variant', variant => {
    const isSingleType = variant === 'single' || variant === 'text';
    it('returns focus from dropdown sentinels to the trigger', async () => {
      const { instance, popup, anchor, portal } = await renderSelect(variant);
      const sentinels = portal.querySelectorAll('.wpp-popover-focus-sentinel');
      const focusAnchor = jest.spyOn(anchor, 'focus');
      expect(sentinels).toHaveLength(2);
      sentinels[0].dispatchEvent(new Event('focus'));
      expect(focusAnchor).toHaveBeenCalledTimes(1);
      expect(popup.hide).toHaveBeenCalledTimes(1);
      sentinels[1].dispatchEvent(new Event('focus'));
      expect(focusAnchor).toHaveBeenCalledTimes(2);
      expect(popup.hide).toHaveBeenCalledTimes(2);
      expect(instance.focusType).toBe('tab-focus');
    });
    it('navigates options with tabindex -1, skipping disabled and non-interactive rows', async () => {
      const { page, instance } = await renderSelect(variant, {
        list: [
          { label: 'First', value: 'first' },
          { label: 'Disabled', value: 'disabled', disabled: true },
          { label: 'Static', value: 'static', nonInteractive: true },
          { label: 'Last', value: 'last' },
        ],
      });
      instance.isOpen = true;
      await page.waitForChanges();
      const items = instance['getPortalItems']();
      expect(items.map(item => item.value)).toEqual(['first', 'last']);
      expect(items.map(item => item.tabIndex)).toEqual(isSingleType ? [0, -1] : [-1, -1]);
      const firstFocus = jest.spyOn(items[0], 'focus');
      const lastFocus = jest.spyOn(items[1], 'focus');
      pressKey(items[0], 'ArrowDown');
      pressKey(items[1], 'ArrowUp');
      expect(firstFocus).toHaveBeenCalledTimes(1);
      expect(lastFocus).toHaveBeenCalledTimes(1);
      pressKey(items[0], 'End');
      pressKey(items[1], 'Home');
      expect(firstFocus).toHaveBeenCalledTimes(2);
      expect(lastFocus).toHaveBeenCalledTimes(2);
    });
    it.each(['Enter', ' '])('preserves selection behavior for %p', async (key) => {
      const { page, instance, popup } = await renderSelect(variant);
      instance.isOpen = true;
      await page.waitForChanges();
      const option = instance['getPortalItems']()[0];
      const change = jest.fn();
      page.root.addEventListener('wppChange', change);
      pressKey(option, key);
      await page.waitForChanges();
      expect(instance.value).toEqual(variant === 'multiple' ? ['car'] : 'car');
      expect(change).toHaveBeenCalledTimes(1);
      expect(popup.hide).toHaveBeenCalledTimes(variant === 'multiple' ? 0 : 1);
      if (variant === 'multiple') {
        pressKey(option, key);
        await page.waitForChanges();
        expect(instance.value).toEqual([]);
      }
    });
    it('initially focuses the selected option, which is the only Tab stop of a single select', async () => {
      const { page, instance } = await renderSelect(variant, {
        value: variant === 'multiple' ? ['apartment'] : 'apartment',
      });
      instance.isOpen = true;
      await page.waitForChanges();
      const selected = instance['getPortalItems']().find(item => item.value === 'apartment');
      const focus = jest.spyOn(selected, 'focus');
      instance['focusFirstListItem']();
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(focus).toHaveBeenCalledTimes(1);
      expect(selected.tabIndex).toBe(isSingleType ? 0 : -1);
      expect(instance['getPortalItems']().filter(item => item.tabIndex === 0)).toHaveLength(isSingleType ? 1 : 0);
    });
    it('only navigates visible search results and preserves Home/End outside options', async () => {
      const { page, instance, portal } = await renderSelect(variant);
      instance.isOpen = true;
      instance.searchText = 'Apartment';
      await page.waitForChanges();
      const items = instance['getPortalItems']();
      expect(items.map(item => item.value)).toEqual(['apartment']);
      const focus = jest.spyOn(items[0], 'focus');
      expect(pressKey(portal, 'ArrowDown').defaultPrevented).toBe(true);
      expect(focus).toHaveBeenCalledTimes(1);
      expect(pressKey(portal, 'Home').defaultPrevented).toBe(false);
      expect(pressKey(portal, 'End').defaultPrevented).toBe(false);
      expect(pressKey(portal, 'Tab').defaultPrevented).toBe(false);
    });
    it('preserves search focus for single/multiple and option focus for combined/text', async () => {
      const createPopup = jest.spyOn(menus, 'menuListConfig');
      const { instance, popup } = await renderSelect(variant);
      expect(createPopup.mock.calls[createPopup.mock.calls.length - 1][0].role).toBe('');
      instance.shouldShowSearch = true;
      const searchFocus = jest.fn();
      const optionFocus = jest.fn();
      instance['focusSearchInput'] = searchFocus;
      instance['focusFirstListItem'] = optionFocus;
      createPopup.mock.calls[createPopup.mock.calls.length - 1][0].onShown(popup);
      const hasSearch = variant === 'single' || variant === 'multiple';
      expect(searchFocus).toHaveBeenCalledTimes(hasSearch ? 1 : 0);
      expect(optionFocus).toHaveBeenCalledTimes(hasSearch ? 0 : 1);
    });
  });
  describe('multiple-select controls', () => {
    it.each([
      ['keyboard', 0, FOCUS_TYPE.TAB],
      ['pointer', 1, FOCUS_TYPE.NONE],
    ])('restores focus after %s-activated Apply', async (_activation, detail, focusType) => {
      const { page, instance, popup, anchor, portal } = await renderSelect('multiple', {
        withFolder: true,
        showSelectAllOption: true,
      });
      instance.isOpen = true;
      instance.focusType = FOCUS_TYPE.TAB;
      const focusAnchor = jest.fn();
      instance['focusAnchor'] = focusAnchor;
      popup.state.isVisible = true;
      popup.hide.mockImplementation(() => {
        popup.state.isVisible = false;
      });
      await page.waitForChanges();
      const activeElement = Object.getOwnPropertyDescriptor(document, 'activeElement');
      Object.defineProperty(document, 'activeElement', { configurable: true, value: portal });
      try {
        instance['handleApply'](new MouseEvent('click', { detail }));
      }
      finally {
        if (activeElement) {
          Object.defineProperty(document, 'activeElement', activeElement);
        }
        else {
          Reflect.deleteProperty(document, 'activeElement');
        }
      }
      await page.waitForChanges();
      expect(popup.hide).toHaveBeenCalledTimes(1);
      expect(focusAnchor).toHaveBeenCalledWith(detail === 0);
      expect(instance.focusType).toBe(focusType);
      expect(anchor.classList.contains('tab-focus')).toBe(focusType === FOCUS_TYPE.TAB);
    });
    it('keeps Select All outside the listbox and reachable by arrow keys', async () => {
      const { page, instance, portal } = await renderSelect('multiple', {
        showSelectAllOption: true,
        value: ['car'],
        withFolder: true,
      });
      instance.isOpen = true;
      instance.pinnedItems = instance.internalList.filter(item => item.checked);
      await page.waitForChanges();
      const selectAll = portal.querySelector('.select-all-item');
      const listbox = portal.querySelector('[role="listbox"]');
      expect(selectAll.getAttribute('role')).toBe('checkbox');
      expect(selectAll.getAttribute('aria-checked')).toBe('mixed');
      expect(listbox.contains(selectAll)).toBe(false);
      expect(listbox.querySelectorAll('[role="option"]')).toHaveLength(3);
      const items = instance['getPortalItems']();
      expect(items.map(item => item.value)).toEqual([undefined, 'car', 'apartment']);
      const focus = jest.spyOn(selectAll, 'focus');
      pressKey(items[1], 'ArrowUp');
      expect(focus).toHaveBeenCalledTimes(1);
      const firstOptionFocus = jest.spyOn(items[1], 'focus');
      pressKey(items[2], 'Home');
      expect(firstOptionFocus).toHaveBeenCalledTimes(1);
      expect(focus).toHaveBeenCalledTimes(1);
      pressKey(selectAll, ' ');
      await page.waitForChanges();
      expect(instance.value).toEqual(['car', 'apartment']);
      expect(selectAll.getAttribute('aria-checked')).toBe('true');
      pressKey(selectAll, ' ');
      await page.waitForChanges();
      expect(instance.value).toEqual([]);
      expect(selectAll.getAttribute('aria-checked')).toBe('false');
    });
    it('does not expose nested checkbox tab stops in options or the Select All row', async () => {
      const { page, instance, portal } = await renderSelect('multiple', { showSelectAllOption: true });
      instance.isOpen = true;
      await page.waitForChanges();
      const rows = portal.querySelectorAll('wpp-list-item');
      expect(rows.length).toBeGreaterThan(0);
      rows.forEach(row => {
        const checkbox = row.shadowRoot.querySelector('wpp-checkbox');
        expect(checkbox.getAttribute('aria-hidden')).toBe('true');
        expect(checkbox.shadowRoot.querySelector('input')).toBeNull();
      });
    });
    it('preserves non-interactive state on pinned options', async () => {
      const { page, instance } = await renderSelect('multiple', {
        showSelectAllOption: true,
        value: ['static'],
        list: [
          { label: 'Static', value: 'static', nonInteractive: true },
          { label: 'Other', value: 'other' },
        ],
      });
      instance.isOpen = true;
      instance.pinnedItems = instance.internalList.filter(item => item.checked);
      await page.waitForChanges();
      expect(instance['getPortalItems']().map(item => item.value)).toEqual([undefined, 'other']);
    });
    it('skips limit-disabled options and permits unchecking the selected option', async () => {
      const { page, instance } = await renderSelect('multiple', { value: ['car'], maximumSelectedItems: 1 });
      instance.isOpen = true;
      await page.waitForChanges();
      const items = instance['getPortalItems']();
      expect(items.map(item => item.value)).toEqual(['car']);
      pressKey(items[0], ' ');
      await page.waitForChanges();
      expect(instance.value).toEqual([]);
      expect(instance['getPortalItems']().map(item => item.value)).toEqual(['car', 'apartment']);
    });
    it('restores focus after Apply, including focus inside a footer shadow root', async () => {
      const { page, instance, portal, anchor, popup } = await renderSelect('multiple', { withFolder: true });
      instance.isOpen = true;
      await page.waitForChanges();
      const footer = portal.querySelector('.multiple-select-folder');
      const button = document.createElement('span');
      const shadow = button.attachShadow({ mode: 'open' });
      const input = document.createElement('button');
      shadow.appendChild(input);
      footer.appendChild(button);
      const activeElement = Object.getOwnPropertyDescriptor(document, 'activeElement');
      Object.defineProperty(document, 'activeElement', { configurable: true, value: button });
      Object.defineProperty(shadow, 'activeElement', { configurable: true, value: input });
      const focus = jest.spyOn(anchor, 'focus');
      const apply = jest.fn();
      page.root.addEventListener('wppApply', apply);
      try {
        instance['handleApply']();
      }
      finally {
        if (activeElement) {
          Object.defineProperty(document, 'activeElement', activeElement);
        }
        else {
          Reflect.deleteProperty(document, 'activeElement');
        }
      }
      expect(apply).toHaveBeenCalledTimes(1);
      expect(popup.hide).toHaveBeenCalledTimes(1);
      expect(focus).toHaveBeenCalledTimes(1);
    });
  });
  it.each(['single', 'multiple', 'combined', 'text'])('clears stale trigger focus in the %s variant', async (variant) => {
    const { page, instance, anchor } = await renderSelect(variant);
    const tabKeyUpFrom = (...path) => {
      const event = new KeyboardEvent('keyup', { key: 'Tab', bubbles: true, composed: true, cancelable: true });
      Object.defineProperty(event, 'composedPath', { value: () => path });
      return event;
    };
    instance.focusType = FOCUS_TYPE.TAB;
    await page.waitForChanges();
    instance['onKeyUp'](tabKeyUpFrom(anchor));
    await page.waitForChanges();
    expect(anchor).toHaveClass('tab-focus');
    instance['onKeyUp'](tabKeyUpFrom(document.createElement('button'), anchor));
    await page.waitForChanges();
    expect(anchor).not.toHaveClass('tab-focus');
    instance.focusType = FOCUS_TYPE.TAB;
    await page.waitForChanges();
    instance['onKeyUp'](tabKeyUpFrom(document.createElement('button')));
    await page.waitForChanges();
    expect(anchor).not.toHaveClass('tab-focus');
  });
  it('moves the tab focus outline from the trigger to a truncated inline message', async () => {
    const page = await newSpecPage({
      components: [WppSelect, WppInlineMessage, WppListItem, WppCheckbox],
      template: () => (h("wpp-select-v4-8-0", { type: "single", message: "A long error message that is truncated", messageType: "error", maxMessageLength: 1 })),
    });
    await page.waitForChanges();
    const instance = page.rootInstance;
    const anchor = page.root.shadowRoot.querySelector('.anchor');
    const inlineMessage = page.root.shadowRoot.querySelector('wpp-inline-message');
    const messageBlock = inlineMessage.shadowRoot.querySelector('[part="message-block"]');
    expect(messageBlock.tabIndex).toBe(0);
    instance.focusType = FOCUS_TYPE.TAB;
    await page.waitForChanges();
    const tabKeyUp = new KeyboardEvent('keyup', { key: 'Tab', bubbles: true, composed: true });
    Object.defineProperty(tabKeyUp, 'composedPath', { value: () => [messageBlock, inlineMessage, page.root] });
    instance['onKeyUp'](tabKeyUp);
    await page.waitForChanges();
    expect(instance.focusType).toBe(FOCUS_TYPE.NONE);
    expect(anchor).not.toHaveClass('tab-focus');
  });
  it.each(['single', 'multiple'])('keeps a slotted button trigger to one tab stop in the %s variant and restores focus to it', async (variant) => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => (h("wpp-select-v4-8-0", { type: variant, value: variant === 'multiple' ? [] : undefined }, h("button", { slot: "anchor-button", type: "button", tabIndex: 0 }, "Open select"))),
    });
    await page.waitForChanges();
    const instance = page.rootInstance;
    const anchor = page.root.shadowRoot.querySelector('.anchor');
    const trigger = page.root.querySelector('[slot="anchor-button"]');
    expect(anchor.tabIndex).toBe(-1);
    expect(trigger.tabIndex).toBe(0);
    expect([anchor, trigger].filter(element => element.tabIndex >= 0)).toHaveLength(1);
    const triggerFocus = jest.spyOn(trigger, 'focus');
    instance['handleStartSentinelFocus']();
    expect(triggerFocus).toHaveBeenCalledTimes(1);
  });
  it.each(['single', 'multiple'])('uses the slotted action button as the only tab stop in the %s variant', async (variant) => {
    const page = await newSpecPage({
      components: [WppSelect, WppActionButton],
      template: () => (h("wpp-select-v4-8-0", { type: variant, value: variant === 'multiple' ? [] : undefined }, h("wpp-action-button-v4-8-0", { slot: "anchor-button" }, "Open select"))),
    });
    await page.waitForChanges();
    const anchor = page.root.shadowRoot.querySelector('.anchor');
    const trigger = page.root.querySelector('[slot="anchor-button"]');
    const button = trigger.shadowRoot.querySelector('button');
    expect(anchor.tabIndex).toBe(-1);
    expect(button.tagName).toBe('BUTTON');
    expect(button.hasAttribute('tabindex')).toBe(false);
  });
  it.each(['single', 'multiple'])('leaves the focus ring to a slotted anchor button in the %s variant', async (variant) => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => (h("wpp-select-v4-8-0", { type: variant, value: variant === 'multiple' ? [] : undefined }, h("button", { slot: "anchor-button", type: "button" }, "Open select"))),
    });
    await page.waitForChanges();
    page.rootInstance.focusType = FOCUS_TYPE.TAB;
    await page.waitForChanges();
    expect(page.root.shadowRoot.querySelector('.anchor')).not.toHaveClass('tab-focus');
  });
  it.each(['single', 'multiple', 'combined'])('shows the message tooltip of the %s variant when the focus lands inside its anchor', async (variant) => {
    const { instance } = await renderSelect(variant);
    expect(instance['getMessageTooltipConfig']()).toEqual({ trigger: 'mouseenter focusin' });
    instance.tooltipConfig = { trigger: 'click', placement: 'bottom' };
    expect(instance['getMessageTooltipConfig']()).toEqual({ trigger: 'click', placement: 'bottom' });
  });
  it('closes after backward tabbing from the list and keeps the trigger keyboard-operable', async () => {
    const { page, instance, popup, anchor, portal } = await renderSelect('single');
    instance.isOpen = true;
    popup.state.isVisible = true;
    popup.hide.mockImplementation(() => {
      popup.state.isVisible = false;
      instance['onHiddenDropdown'](popup);
    });
    await page.waitForChanges();
    const startSentinel = portal.querySelector('.wpp-popover-focus-sentinel');
    startSentinel.dispatchEvent(new Event('focus'));
    await page.waitForChanges();
    expect(popup.hide).toHaveBeenCalledTimes(1);
    expect(anchor.getAttribute('aria-expanded')).toBe('false');
    expect(anchor).toHaveClass('tab-focus');
    for (const key of ['ArrowDown', 'Enter', ' ']) {
      const event = pressKey(anchor, key);
      expect(event.defaultPrevented).toBe(true);
    }
    expect(popup.show).toHaveBeenCalledTimes(3);
  });
});
