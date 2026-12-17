import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { WppSelect } from '../wpp-select';
import { WppListItem } from '../../wpp-list-item/wpp-list-item';
import { WppInput } from '../../wpp-input/wpp-input';
import { WppInlineMessage } from '../../wpp-inline-message/wpp-inline-message';
import { WppLabel } from '../../wpp-label/wpp-label';
import { WppInternalLabel } from '../../wpp-label/components/wpp-internal-label/wpp-internal-label';
import * as themeUtils from '../../../utils/subscribe-to-theme';
import { MOCK_MULTIPLE_LIST, MOCK_SINGLE_LIST } from './mocks';
describe('wpp-select', () => {
  it('should render wpp-select with combined type with options list', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      html: `
        <wpp-select placeholder='placeholder' type='combined'>
          <wpp-list-item value="car" data-id="1"><span slot="label">Car</span></wpp-list-item>
          <wpp-list-item value="house" data-id="2" disabled><span slot="label">House</span></wpp-list-item>
          <wpp-list-item value="apartment" data-id="3"><span slot="label">Apartment</span></wpp-list-item>
        </wpp-select>`,
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root).toMatchSnapshot();
  });
  it('should render wpp-select with combined type with options list and with label, icon and tooltip description', async () => {
    const labelConfig = {
      text: 'Test label',
      locales: {
        optional: 'Optick',
      },
      icon: 'wpp-icon-mail',
      description: 'Your email will be used to send you a confirmation number',
    };
    const page = await newSpecPage({
      components: [WppSelect, WppListItem, WppLabel, WppInternalLabel],
      template: () => (h("wpp-select-v4-8-0", { placeholder: "Placeholder", type: "combined", labelConfig: labelConfig }, h("wpp-list-item-v4-8-0", { value: "car", "data-id": "1" }, h("span", { slot: "label" }, "Car")), h("wpp-list-item-v4-8-0", { value: "house", "data-id": "2", disabled: true }, h("span", { slot: "label" }, "House")), h("wpp-list-item-v4-8-0", { value: "apartment", "data-id": "3" }, h("span", { slot: "label" }, "Apartment")))),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root).toMatchSnapshot();
  });
  it('keeps the combined select input in the keyboard tab order', async () => {
    const page = await newSpecPage({
      components: [WppSelect, WppInput],
      template: () => h("wpp-select-v4-8-0", { type: "combined" }),
    });
    await page.waitForChanges();
    await new Promise(resolve => setTimeout(resolve, 0));
    const inputHost = page.root.shadowRoot.querySelector('wpp-input');
    const input = inputHost.shadowRoot.querySelector('input');
    expect(inputHost.hasAttribute('tabindex')).toBe(false);
    expect(input.getAttribute('tabindex')).toBe('0');
  });
  describe('label info icon tab stop', () => {
    const renderSelectWithInfo = async (type = 'single', labelTooltipConfig = {}) => {
      const page = await newSpecPage({
        components: [WppSelect, WppLabel, WppInternalLabel, WppInput],
        template: () => (h("wpp-select-v4-8-0", { type: type, value: type === 'multiple' ? [] : undefined, labelConfig: { text: 'Select label', icon: 'wpp-icon-info', description: 'More information' }, labelTooltipConfig: labelTooltipConfig, list: MOCK_SINGLE_LIST })),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const infoIcon = page
        .root.shadowRoot.querySelector('wpp-label')
        .querySelector('wpp-internal-label')
        .shadowRoot.querySelector('.icon');
      return { page, infoIcon };
    };
    it.each(['single', 'multiple', 'combined'])('makes the info icon keyboard-accessible by default in the %s variant', async (type) => {
      const { page, infoIcon } = await renderSelectWithInfo(type);
      const anchor = page.root.shadowRoot.querySelector('.anchor');
      expect(infoIcon.getAttribute('tabindex')).toBe('0');
      expect(infoIcon.getAttribute('role')).toBe('button');
      expect(infoIcon.getAttribute('aria-label')).toBe('Show info');
      expect(anchor.tabIndex).toBe(0);
    });
    it('allows the info icon tab stop to be disabled through labelTooltipConfig', async () => {
      const { infoIcon } = await renderSelectWithInfo('single', { tabIndex: -1 });
      expect(infoIcon.getAttribute('tabindex')).toBe('-1');
      expect(infoIcon.getAttribute('role')).toBe('none');
    });
  });
  describe('accessibility semantics', () => {
    describe.each(['single', 'multiple', 'combined'])('inline message descriptions for %s', variant => {
      afterEach(async () => {
        await new Promise(resolve => setTimeout(resolve, 150));
      });
      it.each(['error', 'warning', undefined])('associates the %s message with the trigger', async (messageType) => {
        const message = 'Error message';
        const page = await newSpecPage({
          components: [WppSelect, WppListItem, WppInput, WppInlineMessage],
          template: () => (h("wpp-select-v4-8-0", { type: variant, value: variant === 'multiple' ? [] : undefined, list: MOCK_SINGLE_LIST, message: message, messageType: messageType, ariaProps: { describedby: 'additional-description', description: 'Additional details' } })),
        });
        await page.waitForChanges();
        const shadow = page.root.shadowRoot;
        const anchor = shadow.querySelector('.anchor');
        const inlineMessage = shadow.querySelector('wpp-inline-message');
        expect(anchor.getAttribute('aria-describedby')).toBe(`additional-description ${inlineMessage.id}`);
        if (variant === 'combined') {
          const input = shadow.querySelector('wpp-input').shadowRoot.querySelector('input');
          expect(input.getAttribute('aria-description')).toBe('Additional details Error message');
        }
      });
      it.each(['error', 'warning'])('exposes the %s tooltip message as an accessible description', async (messageType) => {
        const message = messageType === 'error' ? 'Error message' : 'Warning message';
        const page = await newSpecPage({
          components: [WppSelect, WppListItem, WppInput, WppInlineMessage],
          template: () => (h("wpp-select-v4-8-0", { type: variant, value: variant === 'multiple' ? [] : undefined, list: MOCK_SINGLE_LIST, message: message, messageType: messageType, messageInTooltip: true, ariaProps: { describedby: 'additional-description', description: 'Additional details' } })),
        });
        await page.waitForChanges();
        const anchor = page.root.shadowRoot.querySelector('.anchor');
        expect(anchor.getAttribute('aria-describedby')).toBe('additional-description');
        expect(anchor.getAttribute('aria-description')).toBe(`Additional details ${message}`);
        expect(page.root.shadowRoot.querySelector('wpp-inline-message')).toBeNull();
      });
    });
    describe.each(['single', 'multiple', 'combined', 'text'])('accessible names for %s', variant => {
      const renderSelect = async (props = {}) => {
        const page = await newSpecPage({
          components: [WppSelect, WppListItem, WppInput],
          template: () => (h("wpp-select-v4-8-0", { type: variant === 'text' ? 'single' : variant, isTextSelect: variant === 'text', value: variant === 'multiple' ? [] : undefined, list: MOCK_SINGLE_LIST, ...props })),
        });
        await new Promise(resolve => setTimeout(resolve, 0));
        await page.waitForChanges();
        return {
          page,
          instance: page.rootInstance,
          anchor: page.root.shadowRoot.querySelector('.anchor'),
          input: page.root.shadowRoot.querySelector('input.input'),
          listbox: page.root.shadowRoot.querySelector('[role="listbox"]'),
        };
      };
      afterEach(async () => {
        await new Promise(resolve => setTimeout(resolve, 150));
      });
      it('only exposes multiselectable semantics for the multiple variant', async () => {
        const { listbox } = await renderSelect();
        expect(listbox.getAttribute('aria-multiselectable')).toBe(variant === 'multiple' ? 'true' : null);
      });
      it('uses localized select and options defaults, not the search placeholder', async () => {
        const { anchor, input, listbox } = await renderSelect();
        expect(anchor.getAttribute('aria-label')).toBe('Select');
        expect(listbox.getAttribute('aria-label')).toBe('Options');
        if (input)
          expect(input.getAttribute('aria-hidden')).toBe('true');
      });
      it('merges partial locale overrides without coupling select names to search', async () => {
        const { anchor, input, listbox } = await renderSelect({ locales: { searchInputPlaceholder: 'Find fruit' } });
        expect(anchor.getAttribute('aria-label')).toBe('Select');
        expect(listbox.getAttribute('aria-label')).toBe('Options');
        if (input)
          expect(input.getAttribute('aria-hidden')).toBe('true');
      });
      it('uses custom names independently and updates them when locales change', async () => {
        const { page, anchor, input, listbox } = await renderSelect({
          locales: { selectAriaLabel: 'Choose', optionsAriaLabel: 'Choices' },
        });
        expect(anchor.getAttribute('aria-label')).toBe('Choose');
        expect(listbox.getAttribute('aria-label')).toBe('Choices');
        if (input)
          expect(input.getAttribute('aria-hidden')).toBe('true');
        page.root.locales = { selectAriaLabel: 'Pick', optionsAriaLabel: 'Items' };
        await page.waitForChanges();
        expect(anchor.getAttribute('aria-label')).toBe('Pick');
        expect(listbox.getAttribute('aria-label')).toBe('Items');
        if (input)
          expect(input.getAttribute('aria-hidden')).toBe('true');
      });
      it.each([
        {
          props: { ariaProps: { label: 'Explicit' }, labelConfig: { text: 'Visible' }, placeholder: 'Placeholder' },
          name: 'Explicit',
        },
        { props: { labelConfig: { text: 'Visible' }, placeholder: 'Placeholder' }, name: 'Visible' },
        { props: { placeholder: 'Placeholder' }, name: 'Placeholder' },
      ])('preserves explicit name precedence: $name', async ({ props, name }) => {
        const { anchor, input, listbox } = await renderSelect({
          ...props,
          locales: { selectAriaLabel: 'Choose', optionsAriaLabel: 'Choices' },
        });
        expect(anchor.getAttribute('aria-label')).toBe(name);
        expect(listbox.getAttribute('aria-label')).toBe(name);
        if (input)
          expect(input.getAttribute('aria-hidden')).toBe('true');
      });
      it('exposes required and error states on the focusable trigger', async () => {
        const { page, anchor } = await renderSelect({ required: true, messageType: 'error' });
        expect(anchor.getAttribute('aria-required')).toBe('true');
        expect(anchor.getAttribute('aria-invalid')).toBe('true');
        page.root.required = false;
        page.root.messageType = 'warning';
        await page.waitForChanges();
        expect(anchor.hasAttribute('aria-required')).toBe(false);
        expect(anchor.hasAttribute('aria-invalid')).toBe(false);
      });
      it('exposes the loading state on the listbox until options are ready', async () => {
        const { page, listbox } = await renderSelect({ loading: true });
        expect(listbox.getAttribute('aria-busy')).toBe('true');
        page.root.loading = false;
        await page.waitForChanges();
        expect(listbox.hasAttribute('aria-busy')).toBe(false);
      });
      it('labels each editable input explicitly without renaming the select', async () => {
        const { page, instance, anchor } = await renderSelect({
          locales: { selectAriaLabel: 'Choose', searchInputPlaceholder: 'Find fruit' },
        });
        if (variant === 'single' || variant === 'multiple') {
          instance.shouldShowSearch = true;
          await page.waitForChanges();
          const search = page.root.shadowRoot.querySelector('wpp-input');
          expect(search.shadowRoot.querySelector('input').getAttribute('aria-label')).toBe('Find fruit');
        }
        else if (variant === 'combined') {
          const combinedInput = page.root.shadowRoot.querySelector('.inputs-container > wpp-input');
          expect(combinedInput.shadowRoot.querySelector('input').getAttribute('aria-label')).toBe('Choose');
        }
        expect(anchor.getAttribute('aria-label')).toBe('Choose');
      });
      if (variant === 'text') {
        it('localizes truncated text announcements and preserves selected text and tooltips', async () => {
          const { page, instance, anchor } = await renderSelect({
            locales: { selectAriaLabel: 'Choose', showFullSelectedText: 'Full value' },
          });
          instance.renderedText = 'Long selected value';
          instance.shouldTruncate = true;
          await page.waitForChanges();
          expect(anchor.getAttribute('aria-label')).toBe('Full value: Long selected value');
          expect(anchor.querySelector('wpp-tooltip').getAttribute('text')).toBe('Long selected value');
          page.root.ariaProps = { label: 'Explicit' };
          await page.waitForChanges();
          expect(anchor.getAttribute('aria-label')).toBe('Explicit');
        });
      }
    });
    it('should expose combobox and listbox semantics for single select', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppListItem],
        template: () => h("wpp-select-v4-8-0", { labelConfig: { text: 'Fruit' }, list: MOCK_SINGLE_LIST }),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const anchor = page.root?.shadowRoot?.querySelector('.anchor');
      expect(anchor.getAttribute('role')).toBe('combobox');
      expect(anchor.getAttribute('aria-haspopup')).toBe('listbox');
      expect(anchor.getAttribute('aria-expanded')).toBe('false');
      expect(anchor.getAttribute('aria-controls')).toBeNull();
      page.rootInstance.isOpen = true;
      await page.waitForChanges();
      const listbox = page.root?.shadowRoot?.querySelector('.list');
      expect(listbox.getAttribute('role')).toBe('listbox');
      expect(listbox.getAttribute('id')).toBeTruthy();
      expect(anchor.getAttribute('aria-expanded')).toBe('true');
      expect(anchor.getAttribute('aria-controls')).toBe(listbox.getAttribute('id'));
      const firstItem = listbox.querySelector('wpp-list-item');
      expect(firstItem.getAttribute('role')).toBe('option');
      expect(firstItem.getAttribute('aria-selected')).toBe('false');
    });
    it('should keep the internal input out of the accessibility tree, so the combobox value is read once', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppListItem],
        template: () => h("wpp-select-v4-8-0", { labelConfig: { text: 'Fruit' }, list: MOCK_SINGLE_LIST }),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const input = page.root?.shadowRoot?.querySelector('input.input');
      expect(input).not.toBeNull();
      expect(input.getAttribute('aria-hidden')).toBe('true');
      expect(input.hasAttribute('aria-label')).toBe(false);
      expect(page.root?.shadowRoot?.querySelector('[role="combobox"]')?.getAttribute('aria-label')).toBe('Fruit');
    });
    it('should expose multi-select listbox semantics for multiple select', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppListItem],
        template: () => (h("wpp-select-v4-8-0", { labelConfig: { text: 'Fruit' }, type: "multiple", value: ['car'], list: MOCK_SINGLE_LIST })),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const anchor = page.root?.shadowRoot?.querySelector('.anchor');
      expect(anchor.getAttribute('role')).toBe('combobox');
      expect(anchor.getAttribute('aria-haspopup')).toBe('listbox');
      page.rootInstance.isOpen = true;
      await page.waitForChanges();
      const listbox = page.root?.shadowRoot?.querySelector('.options-list');
      expect(listbox.getAttribute('role')).toBe('listbox');
      expect(listbox.getAttribute('aria-multiselectable')).toBe('true');
      const selectedItems = Array.from(listbox.querySelectorAll('wpp-list-item')).filter(item => item.getAttribute('aria-selected') === 'true');
      expect(selectedItems.length).toBeGreaterThan(0);
      expect(selectedItems[0].getAttribute('role')).toBe('option');
    });
  });
  describe('subscribing to theme changes', () => {
    it('Test that the component subscribes to the theme changes when it loads', async () => {
      const mockStart = jest.fn();
      const mockStop = jest.fn();
      jest.spyOn(themeUtils, 'themeSubscriptionController').mockReturnValue({
        start: mockStart,
        stop: mockStop,
      });
      await newSpecPage({
        components: [WppSelect, WppListItem, WppLabel, WppInternalLabel],
        template: () => (h("wpp-select-v4-8-0", { placeholder: "Placeholder", type: "combined" }, h("wpp-list-item-v4-8-0", { value: "car", "data-id": "1" }, h("span", { slot: "label" }, "Car")), h("wpp-list-item-v4-8-0", { value: "house", "data-id": "2", disabled: true }, h("span", { slot: "label" }, "House")), h("wpp-list-item-v4-8-0", { value: "apartment", "data-id": "3" }, h("span", { slot: "label" }, "Apartment")))),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(mockStart).toHaveBeenCalled();
    });
    it('Test that the component unsubscribes to theme changes when it disconnects', async () => {
      const mockStart = jest.fn();
      const mockStop = jest.fn();
      jest.spyOn(themeUtils, 'themeSubscriptionController').mockReturnValue({
        start: mockStart,
        stop: mockStop,
      });
      const page = await newSpecPage({
        components: [WppSelect, WppListItem, WppLabel, WppInternalLabel],
        template: () => (h("wpp-select-v4-8-0", { placeholder: "Placeholder", type: "combined" }, h("wpp-list-item-v4-8-0", { value: "car", "data-id": "1" }, h("span", { slot: "label" }, "Car")), h("wpp-list-item-v4-8-0", { value: "house", "data-id": "2", disabled: true }, h("span", { slot: "label" }, "House")), h("wpp-list-item-v4-8-0", { value: "apartment", "data-id": "3" }, h("span", { slot: "label" }, "Apartment")))),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      page.root?.remove();
      expect(mockStop).toHaveBeenCalled();
    });
  });
  describe('label click behaviour', () => {
    const LABEL_CONFIG = { text: 'Test label' };
    const SELECT_NAME = 'test-select';
    const renderSelectWithLabel = async (type, disabled = false) => {
      const page = await newSpecPage({
        components: [WppSelect, WppLabel, WppInternalLabel],
        template: () => (h("wpp-select-v4-8-0", { name: SELECT_NAME, type: type, placeholder: "Placeholder", list: MOCK_SINGLE_LIST, labelConfig: LABEL_CONFIG, disabled: disabled })),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const anchor = page.root?.shadowRoot?.querySelector('.anchor');
      const wppLabel = page.root?.shadowRoot?.querySelector('wpp-label');
      return {
        wppLabel,
        // The control the label is bound to through `htmlFor`.
        anchorInput: anchor.querySelector('input.input'),
      };
    };
    it.each(['single', 'combined'])('should bind the %s select label to the input rendered inside the anchor', async (type) => {
      const { wppLabel, anchorInput } = await renderSelectWithLabel(type);
      expect(wppLabel.htmlFor).toBe(SELECT_NAME);
      expect(anchorInput.id).toBe(SELECT_NAME);
    });
  });
  it('should render single select warning state without a message', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => h("wpp-select-v4-8-0", { messageType: "warning", list: MOCK_SINGLE_LIST }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('.anchor')).toHaveClass('with-warnings');
    expect(page.root?.shadowRoot?.querySelector('wpp-inline-message')).toBeNull();
    expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
  });
  describe('Testing label hover state', () => {
    it('applies the hover class to a single-select anchor while its label is hovered', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppLabel, WppInternalLabel],
        template: () => h("wpp-select-v4-8-0", { labelConfig: { text: 'Select label' }, list: MOCK_SINGLE_LIST }),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const label = page.root?.shadowRoot?.querySelector('wpp-label');
      const anchor = page.root?.shadowRoot?.querySelector('.anchor');
      label.dispatchEvent(new MouseEvent('mouseenter'));
      await page.waitForChanges();
      expect(anchor).toHaveClass('label-hovered');
      label.dispatchEvent(new MouseEvent('mouseleave'));
      await page.waitForChanges();
      expect(anchor).not.toHaveClass('label-hovered');
    });
    it('does not apply the hover class to a disabled single-select anchor', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppLabel, WppInternalLabel],
        template: () => h("wpp-select-v4-8-0", { disabled: true, labelConfig: { text: 'Select label' }, list: MOCK_SINGLE_LIST }),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const label = page.root?.shadowRoot?.querySelector('wpp-label');
      const anchor = page.root?.shadowRoot?.querySelector('.anchor');
      label.dispatchEvent(new MouseEvent('mouseenter'));
      await page.waitForChanges();
      expect(anchor).not.toHaveClass('label-hovered');
    });
    it('applies the hover class to a multiple-select anchor while its label is hovered', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppLabel, WppInternalLabel],
        template: () => (h("wpp-select-v4-8-0", { type: "multiple", value: [], labelConfig: { text: 'Select label' }, list: MOCK_MULTIPLE_LIST })),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const label = page.root?.shadowRoot?.querySelector('wpp-label');
      const anchor = page.root?.shadowRoot?.querySelector('.anchor');
      label.dispatchEvent(new MouseEvent('mouseenter'));
      await page.waitForChanges();
      expect(anchor).toHaveClass('label-hovered');
      label.dispatchEvent(new MouseEvent('mouseleave'));
      await page.waitForChanges();
      expect(anchor).not.toHaveClass('label-hovered');
    });
    it('applies the hover class to a combined-select container while its label is hovered', async () => {
      const page = await newSpecPage({
        components: [WppSelect, WppLabel, WppInternalLabel],
        template: () => h("wpp-select-v4-8-0", { type: "combined", labelConfig: { text: 'Select label' }, list: MOCK_SINGLE_LIST }),
      });
      await new Promise(resolve => setTimeout(resolve, 0));
      await page.waitForChanges();
      const label = page.root?.shadowRoot?.querySelector('wpp-label');
      const container = page.root?.shadowRoot?.querySelector('.inputs-container');
      label.dispatchEvent(new MouseEvent('mouseenter'));
      await page.waitForChanges();
      expect(container).toHaveClass('label-hovered');
      label.dispatchEvent(new MouseEvent('mouseleave'));
      await page.waitForChanges();
      expect(container).not.toHaveClass('label-hovered');
    });
  });
  it('should render multiple select error state without a message', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => h("wpp-select-v4-8-0", { type: "multiple", value: [], messageType: "error", list: MOCK_MULTIPLE_LIST }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('.anchor')).toHaveClass('with-errors');
    expect(page.root?.shadowRoot?.querySelector('wpp-inline-message')).toBeNull();
    expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
  });
  it('should render combined select warning state without a message', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => h("wpp-select-v4-8-0", { type: "combined", messageType: "warning", list: MOCK_SINGLE_LIST }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('.inputs-container')).toHaveClass('with-warnings');
    expect(page.root?.shadowRoot?.querySelector('wpp-inline-message')).toBeNull();
    expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
  });
  it('should not render a message tooltip when messageInTooltip is enabled without a message', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => h("wpp-select-v4-8-0", { messageType: "error", messageInTooltip: true, list: MOCK_SINGLE_LIST }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('.anchor')).toHaveClass('with-errors');
    expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
  });
  it('should keep rendering an inline message when message is provided', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => h("wpp-select-v4-8-0", { messageType: "warning", message: "Review this value", list: MOCK_SINGLE_LIST }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('.anchor')).toHaveClass('with-warnings');
    expect(page.root?.shadowRoot?.querySelector('wpp-inline-message')).not.toBeNull();
    expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).toBeNull();
  });
  it('should keep rendering a message tooltip when message and messageInTooltip are provided', async () => {
    const page = await newSpecPage({
      components: [WppSelect],
      template: () => (h("wpp-select-v4-8-0", { messageType: "error", message: "This value is invalid", messageInTooltip: true, list: MOCK_SINGLE_LIST })),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    await page.waitForChanges();
    expect(page.root?.shadowRoot?.querySelector('.anchor')).toHaveClass('with-errors');
    expect(page.root?.shadowRoot?.querySelector('wpp-inline-message')).toBeNull();
    expect(page.root?.shadowRoot?.querySelector('wpp-tooltip')).not.toBeNull();
  });
});
