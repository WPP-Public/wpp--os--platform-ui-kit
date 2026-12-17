import { Host, h, Fragment, forceUpdate, } from '@stencil/core';
import highlightWords from 'highlight-words';
import { WrappedSlot } from '../common/WrappedSlot/WrappedSlot';
import { debounce, getSlotEmptyStates, transformToVersionedTag, uuidv4 } from '../../utils/utils';
import { EVENT_SOURCE, INTERACTIVE_RIGHT_SLOT_COMPONENT_TAGS, INTERACTIVE_RIGHT_SLOT_ROLES, INTERACTIVE_RIGHT_SLOT_SELECTOR, OPTION_ROLE, PRESENTATION_ROLE, } from './const';
import { getThemeColor, isValidThemeColor } from './utils';
import { themeSubscriptionController } from '../../utils/subscribe-to-theme';
/**
 * @slot left - May contain an icon or avatar that will be placed before the label, e.g. a plus icon, avatar
 * @slot right - May contain an icon, text or tag, action button that will be placed after the label, e.g. a plus icon, action button
 * @slot label - Main text
 * @slot caption - Caption text
 * @slot subtitle - Subtitle text
 *
 * @part item - Wrapper that contains label, icon, caption
 * @part info-wrapper - Wrapper that contains left-icon, label and caption
 * @part body-wrapper - Wrapper that contains label and caption
 * @part checkbox - checkbox element
 */
export class WppListItem {
  constructor() {
    this.tooltipId = uuidv4();
    this.eventSource = null;
    this.hasRightSlotIcon = false;
    this.previousLabelText = '';
    this.themeSubscription = themeSubscriptionController(() => this.host);
    this.removeTriggerWrapperAttributes = () => {
      const menuContextTag = transformToVersionedTag('wpp-menu-context').toUpperCase();
      const menuContext = this.hostElement?.querySelector(`${menuContextTag}[slot="right"]`);
      if (menuContext) {
        let triggerWrapper = menuContext.querySelector('.trigger-wrapper');
        if (triggerWrapper) {
          triggerWrapper.removeAttribute('tabindex');
          triggerWrapper.removeAttribute('role');
        }
        else {
          this.triggerWrapperObserver = new MutationObserver(() => {
            triggerWrapper = menuContext.querySelector('.trigger-wrapper');
            if (triggerWrapper) {
              triggerWrapper.removeAttribute('tabindex');
              triggerWrapper.removeAttribute('role');
              this.triggerWrapperObserver?.disconnect();
              this.triggerWrapperObserver = undefined;
            }
          });
          this.triggerWrapperObserver.observe(menuContext, { childList: true, subtree: true });
        }
      }
    };
    this.setupLabelContentObserver = () => {
      const labelEl = this.host.querySelector('[slot="label"]');
      if (!labelEl)
        return;
      // Create a new observer that will watch for text changes
      this.labelObserver = new MutationObserver(() => {
        const currentLabelText = labelEl.textContent || '';
        if (currentLabelText !== this.previousLabelText) {
          this.previousLabelText = currentLabelText;
          this.updateSlotData();
          this.queueTooltipCheck();
        }
      });
      // Configure the observer to watch for changes in text content and child nodes
      this.labelObserver.observe(labelEl, {
        characterData: true,
        childList: true,
        subtree: true,
      });
    };
    this.checkHasTooltip = () => {
      if (!this.isHostConnected())
        return;
      const hostElement = this.hostElement;
      let labelWrapper = hostElement?.shadowRoot?.querySelector('[part="label-wrapper"]');
      if (labelWrapper?.classList.contains('slot-hidden')) {
        labelWrapper = hostElement?.shadowRoot?.querySelector('.highlight-text');
        this.hasTooltip = labelWrapper.clientWidth < labelWrapper.scrollWidth;
        return;
      }
      const labelEl = hostElement?.querySelector('[slot="label"]');
      if (!labelEl)
        return;
      const textEl = labelEl?.shadowRoot?.querySelector('.typography');
      if (textEl) {
        this.hasTooltip = textEl.clientWidth < textEl.scrollWidth;
      }
      else {
        this.hasTooltip = labelEl.clientWidth < labelEl.scrollWidth;
      }
    };
    this.handleComponentMount = () => {
      if (!this.isHostConnected())
        return;
      this.mounted = true;
      this.queueTooltipCheck();
      this.loading = false;
      // An item that hydrated while detached inside a menu-context Tippy popup can
      // end up with a stuck render queue: setting `loading` here updates the state
      // but never re-renders, so the host keeps the `wpp-loading` (opacity: 0) class
      // and stays invisible. Force the host to reconcile so it becomes visible.
      forceUpdate(this);
    };
    this.isHostConnected = () => this.hostElement?.isConnected ?? false;
    this.queueTooltipCheck = () => {
      if (this.tooltipAnimationFrame !== undefined)
        cancelAnimationFrame(this.tooltipAnimationFrame);
      this.tooltipAnimationFrame = requestAnimationFrame(() => {
        this.tooltipAnimationFrame = undefined;
        this.checkHasTooltip();
      });
    };
    this.clearPendingCallbacks = () => {
      if (this.focusTimeout)
        clearTimeout(this.focusTimeout);
      if (this.rightSlotIconTimeout)
        clearTimeout(this.rightSlotIconTimeout);
      if (this.toggleSlotTimeout)
        clearTimeout(this.toggleSlotTimeout);
      if (this.mountTimeout)
        clearTimeout(this.mountTimeout);
      if (this.tooltipAnimationFrame !== undefined)
        cancelAnimationFrame(this.tooltipAnimationFrame);
      this.focusTimeout = undefined;
      this.rightSlotIconTimeout = undefined;
      this.toggleSlotTimeout = undefined;
      this.mountTimeout = undefined;
      this.tooltipAnimationFrame = undefined;
    };
    this.getSlotText = (slotName) => {
      const slotEl = this.host.querySelector(`[slot="${slotName}"]`);
      return slotEl?.textContent || '';
    };
    this.subtitleSlotCssClasses = () => ({
      subtitle: true,
      'slot-hidden': !this.hasSubtitleSlot,
    });
    this.updateComponentState = (updateData) => {
      if (this.nonInteractive)
        return;
      this.componentState = {
        ...this.componentState,
        ...updateData,
      };
    };
    this.updateSlotData = () => {
      const emptyStates = getSlotEmptyStates(this.host.childNodes, {
        caption: '[slot="caption"]',
        left: '[slot="left"]',
        right: '[slot="right"]',
        subtitle: '[slot="subtitle"]',
      });
      this.hasCaptionSlot = !emptyStates.caption;
      this.hasLeftSlot = !emptyStates.left;
      this.hasRightSlot = !emptyStates.right;
      this.hasSubtitleSlot = !emptyStates.subtitle;
    };
    this.handleItemClick = () => {
      if (this.eventSource === EVENT_SOURCE.RIGHT_SLOT) {
        this.eventSource = null;
        return;
      }
      if (this.disabled || this.nonInteractive)
        return;
      if (this.selectable && !this.nonInteractive) {
        this.checked = !this.checked;
      }
      this.wppChangeListItem.emit({
        value: this.value,
        checked: this.checked,
        label: this.host.querySelector('[slot="label"]')?.textContent || '',
        target: this.host,
        isSelectBasedEvent: !!this.host.closest('.wpp-select-portal'),
        isAutocompleteBasedEvent: !!this.host.closest(transformToVersionedTag('wpp-autocomplete')),
      });
    };
    this.isInteractiveRightSlotElement = (eventTarget) => {
      const element = eventTarget;
      if (typeof element?.tagName !== 'string')
        return false;
      const tagName = element.tagName.toLowerCase();
      const role = element.getAttribute?.('role')?.toLowerCase();
      const tabIndex = element.getAttribute?.('tabindex');
      return (INTERACTIVE_RIGHT_SLOT_COMPONENT_TAGS.some(componentTagName => tagName === componentTagName || tagName.startsWith(`${componentTagName}-`)) ||
        (typeof element.matches === 'function' && element.matches(INTERACTIVE_RIGHT_SLOT_SELECTOR)) ||
        (role !== undefined && INTERACTIVE_RIGHT_SLOT_ROLES.includes(role)) ||
        (tabIndex !== null && Number(tabIndex) >= 0));
    };
    this.isInteractiveRightSlotEvent = (event) => {
      const composedPath = event.composedPath();
      const currentTargetIndex = composedPath.indexOf(event.currentTarget);
      const slottedContentPath = currentTargetIndex === -1 ? [event.target] : composedPath.slice(0, currentTargetIndex);
      return slottedContentPath.some(this.isInteractiveRightSlotElement);
    };
    this.handleRightWrapperClick = (event) => {
      this.eventSource = this.isInteractiveRightSlotEvent(event) ? EVENT_SOURCE.RIGHT_SLOT : null;
    };
    this.hostCssClasses = () => ({
      'wpp-list-item': true,
      'wpp-disabled': this.disabled,
      'wpp-hidden': this.hidden,
      'wpp-mounted': this.mounted,
      'wpp-loading': this.loading,
    });
    this.itemWrapperCssClasses = () => ({
      item: true,
      checked: this.checked,
      'interaction-active': this.componentState.active,
      'has-toggle': this.hasToggle,
      selectable: this.selectable,
      multiple: this.multiple,
      disabled: this.disabled,
      'with-caption': this.hasCaptionSlot || this.hasCaptionHighlight,
      active: this.active,
      link: this.linkConfig?.href,
      'loading-item': this.isLoadingItem,
      'with-right-icon': this.hasRightSlotIcon,
      'with-right-slot': this.hasRightSlot,
      'non-interactive': this.nonInteractive,
      'custom-typography': !!this.labelTypography || !!this.captionTypography,
    });
    this.labelSlotCssClasses = () => ({
      label: true,
      'slot-hidden': Boolean(this.highlight),
      'custom-typography': !!this.labelTypography,
    });
    this.leftSlotCssClasses = () => ({
      left: true,
      'slot-hidden': !this.hasLeftSlot,
    });
    this.rightSlotCssClasses = () => ({
      right: true,
      'slot-hidden': !this.hasRightSlot && !this.isExtended && !this.active,
    });
    this.captionSlotCssClasses = () => ({
      caption: true,
      'slot-hidden': !this.hasCaptionSlot || Boolean(this.highlight),
      'custom-typography': !!this.captionTypography,
    });
    this.ulWrapperCssClasses = () => ({
      'ul-wrapper': true,
    });
    this.getHostRole = () => this.host.getAttribute('role') || PRESENTATION_ROLE;
    this.getHostTabIndex = () => {
      // A `role="option"` is driven by its combobox parent (real focus stays in the combobox input),
      // so an option must never be its own tab stop.
      if (this.disabled || this.nonInteractive)
        return -1;
      if (this.getHostRole() === OPTION_ROLE)
        return this.isRovingTabStop ? 0 : -1;
      const tabIndex = this.host.getAttribute('tabindex');
      return tabIndex === null ? 0 : Number(tabIndex);
    };
    this.renderBody = () => {
      const hasHighlight = Boolean(this.highlight);
      return (h("div", { ref: ref => (this.wrapperRef = ref), class: "body-wrapper", part: "body-wrapper", style: { width: 'auto' } }, h(WrappedSlot, { wrapperClass: this.labelSlotCssClasses(), name: "label", onSlotchange: this.updateSlotData }), hasHighlight && (h("div", { class: "label highlight-text-wrapper", ref: highlightRef => (this.highlightRef = highlightRef) }, h("span", { class: "highlight-text" }, this.getHighlightedText('label')))), h(WrappedSlot, { wrapperClass: this.captionSlotCssClasses(), name: "caption", onSlotchange: this.updateSlotData }), hasHighlight && (h("div", { class: "caption" }, h("span", { class: "highlight-text" }, this.getHighlightedText('caption'))))));
    };
    this.renderRightSlot = () => (h(WrappedSlot, { wrapperClass: this.rightSlotCssClasses(), name: "right", onSlotchange: this.updateSlotData, onClick: this.handleRightWrapperClick }, this.isExtended && h("wpp-icon-chevron-v4-8-0", { class: "fallback-icon", size: "s", part: "icon-extended" }), !this.isExtended && this.active && h("wpp-icon-tick-v4-8-0", { class: "fallback-icon", part: "icon-active" })));
    this.renderLeftSlot = () => (h(WrappedSlot, { wrapperClass: this.leftSlotCssClasses(), name: "left", onSlotchange: this.updateSlotData }));
    this.handleMouseEnter = () => {
      this.updateComponentState({ hover: true });
    };
    this.handleMouseLeave = () => {
      this.updateComponentState({ hover: false });
    };
    this.handleMouseDown = () => {
      this.updateComponentState({ active: true });
    };
    this.handleMouseUp = () => {
      this.updateComponentState({ active: false });
    };
    this.isManagedByMenuContext = () => this.host.getAttribute('role') === 'menuitem' ||
      Boolean(this.host.closest('wpp-menu-context') || this.host.closest(transformToVersionedTag('wpp-menu-context')));
    this.handleKeyDown = (event) => {
      if (this.disabled || this.nonInteractive)
        return;
      if (this.isManagedByMenuContext())
        return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!event.repeat) {
          this.updateComponentState({ active: true });
        }
        this.handleItemClick();
      }
    };
    this.handleKeyUp = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        this.updateComponentState({ active: false });
      }
    };
    this.handleBlur = () => {
      // The pressed state is normally cleared on keyup, but a listbox that advances the highlight
      // on selection (the time picker moves from hours to minutes) takes focus away while the key
      // is still down, so the keyup lands on the next item and this one would stay pressed for
      // good. An element that no longer has focus cannot be mid-activation, so clear it here.
      if (this.componentState.active) {
        this.updateComponentState({ active: false });
      }
    };
    this.loading = true;
    this.mounted = false;
    this.hasCaptionSlot = false;
    this.hasLeftSlot = false;
    this.hasRightSlot = false;
    this.hasCaptionHighlight = false;
    this.hasTooltip = false;
    this.hasToggle = false;
    this.hasSubtitleSlot = false;
    this.componentState = {
      hover: false,
      active: false,
    };
    this.labelTypography = undefined;
    this.captionTypography = undefined;
    this.value = undefined;
    this.label = '';
    this.checked = false;
    this.active = false;
    this.selectable = false;
    this.multiple = false;
    this.indeterminate = false;
    this.disabled = false;
    this.highlight = '';
    this.containerState = undefined;
    this.isExtended = false;
    this.tooltipConfig = {};
    this.labelTooltipConfig = {};
    this.linkConfig = {};
    this.hidden = false;
    this.isLoadingItem = false;
    this.isDarkTheme = undefined;
    this.nonInteractive = false;
    this.checkboxName = undefined;
    this.role = PRESENTATION_ROLE;
    this.isRovingTabStop = false;
  }
  /**
   * Sets focus on the list-item element.
   */
  async setFocus() {
    const hostElement = this.hostElement || this.host;
    this.focusTimeout = setTimeout(() => {
      if (!hostElement.isConnected)
        return;
      hostElement.focus();
      this.focusTimeout = undefined;
    }, 0);
  }
  onResize() {
    if (this.debouncedResizeHandler) {
      this.debouncedResizeHandler();
    }
  }
  typographyLabel() {
    this.applyTypographyVariables('label', this.labelTypography || {});
  }
  onUpdateDarkTheme() {
    // In case the `list-item` component subscribed to theme changes before the parent component starts controlling the `isDarkTheme` prop.
    if (this.isDarkTheme !== undefined) {
      this.themeSubscription.stop();
    }
  }
  typographyCaption() {
    this.applyTypographyVariables('caption', this.captionTypography || {});
  }
  componentWillLoad() {
    this.hostElement = this.host;
    this.updateSlotData();
    this.hasRightSlot = !!this.hostElement.querySelector('[slot="right"]');
    this.rightSlotIconTimeout = setTimeout(() => {
      if (!this.isHostConnected())
        return;
      this.hasRightSlotIcon = !!this.hostElement?.querySelector('[slot="right"].wpp-icon');
      this.rightSlotIconTimeout = undefined;
    }, 0);
    this.toggleSlotTimeout = setTimeout(() => {
      if (!this.isHostConnected())
        return;
      this.hasToggle = !!this.hostElement?.querySelector('[slot="right"].wpp-toggle');
      this.toggleSlotTimeout = undefined;
    }, 0);
    this.debouncedResizeHandler = debounce(() => {
      this.checkHasTooltip();
    }, 50);
  }
  componentDidLoad() {
    this.handleComponentMount();
    this.setupLabelContentObserver();
    this.removeTriggerWrapperAttributes();
    this.typographyLabel();
    this.typographyCaption();
  }
  applyTypographyVariables(slotName, props) {
    if (!props)
      return;
    const prefix = `--wpp-list-item-${slotName}`;
    const cssAttrs = ['font-weight', 'font-size', 'font-family', 'line-height', 'letter-spacing', 'text-transform'];
    if (props.type) {
      cssAttrs.forEach(attr => {
        const varName = `--wpp-typography-${props.type}-${attr}`;
        let value = getComputedStyle(this.host).getPropertyValue(varName).trim();
        if (!value)
          value = getComputedStyle(document.body).getPropertyValue(varName).trim();
        if (value)
          this.host.style.setProperty(`${prefix}-${attr}`, value);
      });
    }
    // Only apply custom color if the component is not disabled
    if (props.color && !this.disabled) {
      // Validate and normalize the color
      const normalizedColor = getThemeColor(props.color);
      if (!isValidThemeColor(props.color)) {
        console.warn(`[WppListItem] Using non-theme color "${props.color}". ` +
          `Consider using theme colors CSS variables like "var(--wpp-brand-color)"`);
      }
      this.host.style.setProperty(`${prefix}-color`, normalizedColor);
    }
    else if (this.disabled && props.color) {
      // Remove custom color when disabled to let the disabled state color take effect
      this.host.style.removeProperty(`${prefix}-color`);
    }
  }
  connectedCallback() {
    // By default, the component will subscribe to theme changes, unless the `isDarkTheme` property is passed explicitly from the parent component (from select, autocomplete).
    // This is needed in order to avoid unnecessary subscription to theme changes for each list-item.
    if (this.isDarkTheme === undefined) {
      this.themeSubscription.start();
    }
    this.handleComponentMount();
  }
  disconnectedCallback() {
    if (this.isDarkTheme === undefined) {
      this.themeSubscription.stop();
    }
    this.tooltipId = uuidv4();
    this.clearPendingCallbacks();
    if (this.labelObserver) {
      this.labelObserver.disconnect();
    }
    if (this.triggerWrapperObserver) {
      this.triggerWrapperObserver.disconnect();
      this.triggerWrapperObserver = undefined;
    }
  }
  highlightUpdate(newValue) {
    const captionText = this.host.querySelector('[slot="caption"]')?.textContent || '';
    const chunks = highlightWords({
      text: captionText,
      query: newValue || '',
      matchExactly: true,
    });
    this.hasCaptionHighlight = chunks.some(el => el.match);
  }
  handleViewChange(newContainerState) {
    if (newContainerState === 'shown') {
      this.mounted = false;
      this.loading = false;
      this.hasTooltip = false;
      this.mountTimeout = setTimeout(() => {
        this.handleComponentMount();
        this.mountTimeout = undefined;
      }, 100);
    }
    // Special state for cases when we have list items inside a context menu.
    // When hosted in a menu-context, the item hydrates while detached inside the
    // Tippy popup, so componentDidLoad's handleComponentMount bails on the
    // isHostConnected guard and the item stays stuck in the loading (opacity: 0)
    // state. The menu sets container-state='tooltipTrigger' as the popup opens,
    // but the popup may not be attached yet when this watcher fires, so defer the
    // mount to the next tick once the item is reconnected. Otherwise just run the
    // tooltip check.
    if (newContainerState === 'tooltipTrigger') {
      if (this.loading) {
        this.mountTimeout = setTimeout(() => {
          this.handleComponentMount();
          this.mountTimeout = undefined;
        }, 0);
      }
      else {
        this.queueTooltipCheck();
      }
    }
  }
  disabledChanged() {
    this.typographyLabel();
    this.typographyCaption();
  }
  getHighlightedText(slotName) {
    const slotEl = this.host.querySelector(`[slot="${slotName}"]`);
    const slotText = slotEl?.textContent || '';
    const chunks = highlightWords({
      text: slotText,
      query: this.highlight || '',
      matchExactly: true,
    });
    if (this.highlight && chunks.some(el => el.match)) {
      return (h("span", { class: "highlight-wrapper" }, chunks.map(({ text, match }) => match && !this.disabled ? (h("span", { key: text, class: "highlight", part: "highlight" }, text)) : (h("span", { key: text }, text)))));
    }
    return slotText;
  }
  componentWillRender() {
    this.itemWrapper = this.linkConfig?.href ? 'a' : 'li';
  }
  render() {
    const displayState = this.componentState.active ? 'active' : this.componentState.hover ? 'hover' : '';
    const hostRole = this.getHostRole();
    return (h(Host, { class: this.hostCssClasses(), role: hostRole, exportparts: "item, info-wrapper, checkbox, body-wrapper, left, label, caption, right, left-wrapper, label-wrapper, caption-wrapper, right-wrapper", tabIndex: this.getHostTabIndex(), "aria-selected": hostRole === OPTION_ROLE ? (this.checked ? 'true' : 'false') : undefined, "aria-checked": hostRole === 'checkbox' ? (this.indeterminate ? 'mixed' : this.checked ? 'true' : 'false') : undefined, "aria-disabled": this.disabled ? 'true' : 'false', ...(this.isDarkTheme !== undefined ? { 'data-wpp-theme': this.isDarkTheme ? 'dark' : 'light' } : {}), onKeyDown: this.handleKeyDown, onKeyUp: this.handleKeyUp, onBlur: this.handleBlur }, this.hasSubtitleSlot && (h(WrappedSlot, { wrapperClass: this.subtitleSlotCssClasses(), name: "subtitle", onSlotchange: this.updateSlotData })), h("ul", { onClick: this.handleItemClick, onMouseEnter: this.handleMouseEnter, onMouseLeave: this.handleMouseLeave, onMouseDown: this.handleMouseDown, onMouseUp: this.handleMouseUp, class: this.ulWrapperCssClasses(), part: "ul-wrapper", role: this.linkConfig?.href ? PRESENTATION_ROLE : undefined }, h(this.itemWrapper, { class: this.itemWrapperCssClasses(), part: "item", ...(this.linkConfig?.href && this.linkConfig) }, h("div", { class: "info-wrapper", part: "info-wrapper" }, this.multiple ? (h("wpp-checkbox-v4-8-0", { decorative: hostRole === OPTION_ROLE || hostRole === 'checkbox', isDarkTheme: this.isDarkTheme, disabled: this.disabled, checked: this.checked, indeterminate: this.indeterminate, internalState: displayState, ariaProps: { label: this.getSlotText('label') }, part: "checkbox", name: this.checkboxName || 'wpp-list-item-checkbox' })) : (h(Fragment, null, this.tooltipConfig.leftSlot ? (h("wpp-tooltip-v4-8-0", { key: this.tooltipId, header: this.tooltipConfig.leftSlot.header, text: this.tooltipConfig.leftSlot.text, value: this.tooltipConfig.leftSlot.value, error: this.tooltipConfig.leftSlot.error, warning: this.tooltipConfig.leftSlot.warning, theme: this.tooltipConfig.leftSlot.theme, config: this.tooltipConfig.leftSlot.config, externalClass: this.tooltipConfig.leftSlot.externalClass }, this.renderLeftSlot())) : (this.renderLeftSlot()))), this.hasTooltip ? (h("wpp-tooltip-v4-8-0", { text: this.getSlotText('label'),
      // The tooltip anchor lives in this shadow root and is not focusable, so the
      // default `focus` trigger never fires and a truncated label stays unreadable
      // for keyboard users (SC 1.4.13). The host is the element that takes focus,
      // so it drives the tooltip while the anchor still positions it.
      config: { placement: 'right', triggerTarget: this.host, ...this.labelTooltipConfig }, class: "tooltip" }, this.renderBody())) : (this.renderBody())), this.tooltipConfig.rightSlot ? (h("wpp-tooltip-v4-8-0", { key: this.tooltipId, header: this.tooltipConfig.rightSlot.header, text: this.tooltipConfig.rightSlot.text, value: this.tooltipConfig.rightSlot.value, error: this.tooltipConfig.rightSlot.error, warning: this.tooltipConfig.rightSlot.warning, theme: this.tooltipConfig.rightSlot.theme, config: this.tooltipConfig.rightSlot.config, externalClass: this.tooltipConfig.rightSlot.externalClass }, this.renderRightSlot())) : (this.renderRightSlot())))));
  }
  static get is() { return "wpp-list-item"; }
  static get registryIs() { return "wpp-list-item-v4-8-0"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() {
    return {
      "$": ["wpp-list-item.scss"]
    };
  }
  static get styleUrls() {
    return {
      "$": ["wpp-list-item.css"]
    };
  }
  static get properties() {
    return {
      "labelTypography": {
        "type": "unknown",
        "mutable": false,
        "complexType": {
          "original": "{\n    color?: ThemeColorValue\n    type?: TypographyType\n  }",
          "resolved": "undefined | { color?: ThemeColorValue | undefined; type?: TypographyType | undefined; }",
          "references": {
            "ThemeColorValue": {
              "location": "import",
              "path": "../../../src/types/theme-tokens",
              "id": "src/types/theme-tokens.ts::ThemeColorValue"
            },
            "TypographyType": {
              "location": "import",
              "path": "../wpp-typography/types",
              "id": "src/components/wpp-typography/types.ts::TypographyType"
            }
          }
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [{
              "name": "example",
              "text": "labelTypography={{ color: var(--wpp-brand-color), type: 's-midi' }}"
            }],
          "text": "Custom Typography for label text"
        }
      },
      "captionTypography": {
        "type": "unknown",
        "mutable": false,
        "complexType": {
          "original": "{\n    color?: ThemeColorValue\n    type?: TypographyType\n  }",
          "resolved": "undefined | { color?: ThemeColorValue | undefined; type?: TypographyType | undefined; }",
          "references": {
            "ThemeColorValue": {
              "location": "import",
              "path": "../../../src/types/theme-tokens",
              "id": "src/types/theme-tokens.ts::ThemeColorValue"
            },
            "TypographyType": {
              "location": "import",
              "path": "../wpp-typography/types",
              "id": "src/components/wpp-typography/types.ts::TypographyType"
            }
          }
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [{
              "name": "example",
              "text": "captionTypography={{ color: var(--wpp-warning-color-500), type: 's-midi' }}"
            }],
          "text": "Custom Typography for caption text"
        }
      },
      "value": {
        "type": "any",
        "mutable": false,
        "complexType": {
          "original": "ListValue",
          "resolved": "number | string | undefined | { [x: string]: any; }",
          "references": {
            "ListValue": {
              "location": "import",
              "path": "./types",
              "id": "src/components/wpp-list-item/types.ts::ListValue"
            }
          }
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Indicates the value of list item"
        },
        "attribute": "value",
        "reflect": true
      },
      "label": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "string",
          "resolved": "string | undefined",
          "references": {}
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Indicates the label of list item"
        },
        "attribute": "label",
        "reflect": true,
        "defaultValue": "''"
      },
      "checked": {
        "type": "boolean",
        "mutable": true,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If `true`, the component is checked."
        },
        "attribute": "checked",
        "reflect": true,
        "defaultValue": "false"
      },
      "active": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If the component is active."
        },
        "attribute": "active",
        "reflect": true,
        "defaultValue": "false"
      },
      "selectable": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If `true`, the component is selectable."
        },
        "attribute": "selectable",
        "reflect": true,
        "defaultValue": "false"
      },
      "multiple": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If `true`, the component is multiple."
        },
        "attribute": "multiple",
        "reflect": true,
        "defaultValue": "false"
      },
      "indeterminate": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [{
              "name": "internal",
              "text": "- This prop is controlled by WppSelect when the list item is used inside the select dropdown with `showSelectAllOption` enabled"
            }],
          "text": "If `true`, the checkbox is in indeterminate state. Only applies when `multiple` is true."
        },
        "attribute": "indeterminate",
        "reflect": true,
        "defaultValue": "false"
      },
      "disabled": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If `true`, the component is disabled"
        },
        "attribute": "disabled",
        "reflect": true,
        "defaultValue": "false"
      },
      "highlight": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "string",
          "resolved": "string",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If `true`, it will be used to highlight matching parts of the label or caption text in the component."
        },
        "attribute": "highlight",
        "reflect": true,
        "defaultValue": "''"
      },
      "containerState": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "ContainerStateType",
          "resolved": "\"hidden\" | \"shown\" | \"tooltipTrigger\" | undefined",
          "references": {
            "ContainerStateType": {
              "location": "import",
              "path": "./types",
              "id": "src/components/wpp-list-item/types.ts::ContainerStateType"
            }
          }
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Show if the item list container is visible."
        },
        "attribute": "container-state",
        "reflect": true
      },
      "isExtended": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If the component is extended."
        },
        "attribute": "is-extended",
        "reflect": true,
        "defaultValue": "false"
      },
      "tooltipConfig": {
        "type": "unknown",
        "mutable": false,
        "complexType": {
          "original": "TooltipConfig",
          "resolved": "TooltipConfig",
          "references": {
            "TooltipConfig": {
              "location": "import",
              "path": "./types",
              "id": "src/components/wpp-list-item/types.ts::TooltipConfig"
            }
          }
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Tooltip config for the slots."
        },
        "defaultValue": "{}"
      },
      "labelTooltipConfig": {
        "type": "unknown",
        "mutable": false,
        "complexType": {
          "original": "DropdownConfig",
          "resolved": "DropdownConfig",
          "references": {
            "DropdownConfig": {
              "location": "import",
              "path": "../../types/common",
              "id": "src/types/common.ts::DropdownConfig"
            }
          }
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Configuration of tooltip's dropdown."
        },
        "defaultValue": "{}"
      },
      "linkConfig": {
        "type": "unknown",
        "mutable": false,
        "complexType": {
          "original": "{\n    href?: string\n    rel?: string\n    target?: string\n    onClick?: (e: PointerEvent) => void\n  }",
          "resolved": "{ href?: string | undefined; rel?: string | undefined; target?: string | undefined; onClick?: ((e: PointerEvent) => void) | undefined; }",
          "references": {
            "PointerEvent": {
              "location": "global",
              "id": "global::PointerEvent"
            }
          }
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If you pass a href here menu-item will be rendered as a tag. This config allow you to customize link"
        },
        "defaultValue": "{}"
      },
      "hidden": {
        "type": "boolean",
        "mutable": true,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [{
              "name": "internal",
              "text": "- This prop is controlled by Autocomplete"
            }],
          "text": "If 'true', the component is hidden."
        },
        "attribute": "hidden",
        "reflect": true,
        "defaultValue": "false"
      },
      "isLoadingItem": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [{
              "name": "internal",
              "text": "- This prop is controlled by Autocomplete"
            }],
          "text": "If 'true', the component won't have hover effects."
        },
        "attribute": "is-loading-item",
        "reflect": true,
        "defaultValue": "false"
      },
      "isDarkTheme": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean | undefined",
          "references": {}
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [{
              "name": "internal",
              "text": "- This prop is controlled by Select / Autocomplete"
            }],
          "text": "If 'true', the component has dark theme styles applied to it."
        },
        "attribute": "is-dark-theme",
        "reflect": false,
        "defaultValue": "undefined"
      },
      "nonInteractive": {
        "type": "boolean",
        "mutable": true,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "If 'false', the component will have hover/active style states"
        },
        "attribute": "non-interactive",
        "reflect": true,
        "defaultValue": "false"
      },
      "checkboxName": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "string",
          "resolved": "string | undefined",
          "references": {}
        },
        "required": false,
        "optional": true,
        "docs": {
          "tags": [],
          "text": "Value for a name attribute on checkbox input\nUsed in WppSelect component"
        },
        "attribute": "checkbox-name",
        "reflect": true
      },
      "role": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "string",
          "resolved": "string",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Defines the ARIA role of the component. Combobox-style parents (e.g. WppSearch)\nset this to `option` to expose items as options inside a `listbox`. When the role\nis `option` the item is removed from the tab order, as it is meant to be driven by\nthe combobox via `aria-activedescendant` rather than receiving its own tab stop, unless\nit is its listbox's roving tab stop."
        },
        "attribute": "role",
        "reflect": true,
        "defaultValue": "PRESENTATION_ROLE"
      },
      "isRovingTabStop": {
        "type": "boolean",
        "mutable": false,
        "complexType": {
          "original": "boolean",
          "resolved": "boolean",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [{
              "name": "internal",
              "text": "- This prop is controlled by Time Picker"
            }],
          "text": "Makes an `option` its listbox's single tab stop, for listboxes whose options take real focus\n(the W3C APG roving tabindex) instead of being driven through `aria-activedescendant`."
        },
        "attribute": "is-roving-tab-stop",
        "reflect": false,
        "defaultValue": "false"
      }
    };
  }
  static get states() {
    return {
      "loading": {},
      "mounted": {},
      "hasCaptionSlot": {},
      "hasLeftSlot": {},
      "hasRightSlot": {},
      "hasCaptionHighlight": {},
      "hasTooltip": {},
      "hasToggle": {},
      "hasSubtitleSlot": {},
      "componentState": {}
    };
  }
  static get events() {
    return [{
        "method": "wppChangeListItem",
        "name": "wppChangeListItem",
        "bubbles": false,
        "cancelable": true,
        "composed": false,
        "docs": {
          "tags": [],
          "text": "Emitted when the list item was clicked"
        },
        "complexType": {
          "original": "ListItemChangeEventDetail",
          "resolved": "ListItemChangeEventDetail",
          "references": {
            "ListItemChangeEventDetail": {
              "location": "import",
              "path": "./types",
              "id": "src/components/wpp-list-item/types.ts::ListItemChangeEventDetail"
            }
          }
        }
      }];
  }
  static get methods() {
    return {
      "setFocus": {
        "complexType": {
          "signature": "() => Promise<void>",
          "parameters": [],
          "references": {
            "Promise": {
              "location": "global",
              "id": "global::Promise"
            }
          },
          "return": "Promise<void>"
        },
        "docs": {
          "text": "Sets focus on the list-item element.",
          "tags": []
        }
      }
    };
  }
  static get elementRef() { return "host"; }
  static get watchers() {
    return [{
        "propName": "labelTypography",
        "methodName": "typographyLabel"
      }, {
        "propName": "isDarkTheme",
        "methodName": "onUpdateDarkTheme"
      }, {
        "propName": "captionTypography",
        "methodName": "typographyCaption"
      }, {
        "propName": "highlight",
        "methodName": "highlightUpdate"
      }, {
        "propName": "containerState",
        "methodName": "handleViewChange"
      }, {
        "propName": "disabled",
        "methodName": "disabledChanged"
      }];
  }
  static get listeners() {
    return [{
        "name": "resize",
        "method": "onResize",
        "target": "window",
        "capture": false,
        "passive": true
      }];
  }
}
