import { h } from '@stencil/core';
import { newSpecPage } from '@stencil/core/testing';
import { WppSelect } from '../wpp-select';
import { WppTypography } from '../../wpp-typography/wpp-typography';
describe('wpp-select: empty state colour', () => {
  it('renders the empty state in grey-700 rather than the default text colour', async () => {
    const page = await newSpecPage({
      components: [WppSelect, WppTypography],
      template: () => h("wpp-select-v4-8-0", { type: "multiple", list: [], value: [], placeholder: "Choose option" }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    page.rootInstance['isOpen'] = true;
    await page.waitForChanges();
    const emptyState = page.root?.shadowRoot?.querySelector('.nothing-found');
    expect(emptyState).toBeTruthy();
    // wpp-typography writes its `color` prop as an inline custom property on its own host,
    // so a `--wpp-typography-color` set by an ancestor can never reach it. The colour has
    // to ride the prop.
    expect(emptyState.style.getPropertyValue('--typography-color')).toBe('var(--wpp-grey-color-700)');
  });
  // A listbox may only own options, so the empty-state text sits beside it (axe aria-required-children)
  it.each([
    ['single', [], undefined],
    ['multiple', [], []],
    ['single, every option filtered out', [{ label: 'Apple', value: 'apple' }], undefined],
  ])('renders the %s empty state outside the listbox', async (_, list, value) => {
    const type = _.startsWith('multiple') ? 'multiple' : 'single';
    const page = await newSpecPage({
      components: [WppSelect, WppTypography],
      template: () => h("wpp-select-v4-8-0", { type: type, list: list, value: value, placeholder: "Choose option" }),
    });
    await new Promise(resolve => setTimeout(resolve, 0));
    const instance = page.rootInstance;
    // A search that matches nothing marks every item hidden
    instance['internalList'] = instance['internalList'].map(item => ({ ...item, hidden: true }));
    instance['isOpen'] = true;
    await page.waitForChanges();
    const listbox = page.root?.shadowRoot?.querySelector('[role="listbox"]');
    const emptyState = page.root?.shadowRoot?.querySelector('.nothing-found');
    expect(listbox).toBeTruthy();
    expect(emptyState?.textContent).toBe('Nothing Found');
    expect(listbox?.contains(emptyState)).toBe(false);
    expect(listbox?.children.length).toBe(0);
  });
});
