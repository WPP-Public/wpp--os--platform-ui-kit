import { h, Fragment, Host, proxyCustomElement, HTMLElement, createEvent } from '@stencil/core/internal/client';
import { m as menuListConfig } from './menuListConfig.js';
import { F as FOCUS_TYPE } from './common.js';
import { Z as Z_INDEX } from './consts.js';
import { x as getHighestContainerInDOM, k as transformToVersionedTag, g as getSlotEmptyStates, H as version, z as mergeLocales, b as isEventTargetContained } from './utils.js';
import { l as lodash } from './lodash.js';
import { W as WrappedSlot } from './WrappedSlot.js';
import { t as themeSubscriptionController } from './subscribe-to-theme.js';
import { d as defineCustomElement$l } from './wpp-action-button2.js';
import { d as defineCustomElement$k } from './wpp-checkbox2.js';
import { d as defineCustomElement$j } from './wpp-divider2.js';
import { d as defineCustomElement$i } from './wpp-icon-chevron2.js';
import { d as defineCustomElement$h } from './wpp-icon-cross2.js';
import { d as defineCustomElement$g } from './wpp-icon-dash2.js';
import { d as defineCustomElement$f } from './wpp-icon-error2.js';
import { d as defineCustomElement$e } from './wpp-icon-info-message2.js';
import { d as defineCustomElement$d } from './wpp-icon-search2.js';
import { d as defineCustomElement$c } from './wpp-icon-success2.js';
import { d as defineCustomElement$b } from './wpp-icon-tick2.js';
import { d as defineCustomElement$a } from './wpp-icon-warning2.js';
import { d as defineCustomElement$9 } from './wpp-inline-message2.js';
import { d as defineCustomElement$8 } from './wpp-input2.js';
import { d as defineCustomElement$7 } from './wpp-internal-label2.js';
import { d as defineCustomElement$6 } from './wpp-internal-tooltip2.js';
import { d as defineCustomElement$5 } from './wpp-label2.js';
import { d as defineCustomElement$4 } from './wpp-list-item2.js';
import { d as defineCustomElement$3 } from './wpp-spinner2.js';
import { d as defineCustomElement$2 } from './wpp-tooltip2.js';
import { d as defineCustomElement$1 } from './wpp-typography2.js';

const DEFAULT_DROPDOWN_CONFIG = {
  maxWidth: 'none',
  hideOnClick: false,
  trigger: 'manual',
  role: '',
  placement: 'bottom-start',
  offset: [0, 4],
  zIndex: Z_INDEX.CONTEXT_MENU,
  appendTo: () => getHighestContainerInDOM(),
};
const LOCALES_DEFAULTS = {
  emptyText: 'Nothing Found',
  clearAllText: 'Clear',
  selectAllText: 'Select All',
  searchInputPlaceholder: 'Search',
  selectAriaLabel: 'Select',
  optionsAriaLabel: 'Options',
  showFullSelectedText: 'Show full selected text',
  allSelectedText: 'All selected',
  selectLabel: 'selected',
  loadingText: 'Loading...',
  clearText: 'Clear',
  applyText: 'Apply',
};
const MULTIPLE_SELECT_SINGLE_VALUE_ERROR = 'Value should be an Array in the multiple select.';

function renderSingleSelect(isBaseComponent = true, customSize, isRenderMessageInTooltip) {
  const getAnchorCSSClasses = () => ({
    anchor: true,
    [`size-${customSize || this.size}`]: true,
    disabled: this.disabled,
    opened: this.isOpen,
    'with-errors': this.hasErrorsOrWarnings('error'),
    'with-warnings': this.hasErrorsOrWarnings('warning'),
    // A slotted anchor button is the tab stop and draws its own ring; the select never sees it blur.
    'tab-focus': this.focusType === FOCUS_TYPE.TAB && !this.anchorButton,
    'anchor-button': this.anchorButton,
    'label-hovered': isBaseComponent && this.isLabelHovered,
  });
  const getSelectPlaceholder = () => {
    if (isBaseComponent) {
      return this.displayValue || this.renderedText || this.placeholder;
    }
    return this.renderedText;
  };
  const getInlineMessage = () => (h(Fragment, null, this.message && isBaseComponent && (h("wpp-inline-message-v4-8-0", { id: this.messageId, class: !this.messageType ? 'default-message' : '', showTooltipFrom: this.maxMessageLength, message: this.message, type: this.messageType || 'information', tooltipConfig: this.tooltipConfig }))));
  const renderAnchor = () => (h("div", { class: getAnchorCSSClasses(), ref: el => (this.anchorRef = el), tabIndex: this.disabled || this.anchorButton ? -1 : 0, onClick: () => this.handleClick(), onKeyDown: this.onKeyDown, role: this.ariaProps.role || 'combobox', "aria-label": this.getTriggerLabel(), "aria-haspopup": "listbox", "aria-expanded": this.isOpen ? 'true' : 'false', "aria-controls": this.isOpen ? this.listboxId : undefined, "aria-disabled": this.disabled ? 'true' : 'false', "aria-required": this.required ? 'true' : undefined, "aria-invalid": this.messageType === 'error' ? 'true' : undefined, "aria-describedby": this.getMessageDescribedBy(), "aria-description": this.getTooltipMessageDescription() }, this.anchorButton ? (h("slot", { name: "anchor-button", onSlotchange: this.updateSlotData })) : (h(Fragment, null,
    h(WrappedSlot, { wrapperClass: this.iconStartCssClasses(), name: "icon-start", onSlotchange: this.updateSlotData }),
    h("div", { class: "overflow-container", ref: refEl => (this.overflowContainerRef = refEl) }, this.textOverflows ? (h("wpp-tooltip-v4-8-0", { text: getSelectPlaceholder() },
      h("p", null, getSelectPlaceholder()))) : (h("p", null, getSelectPlaceholder()))),
    h("input", { class: "input", ref: refEl => (this.inputRef = refEl), type: "text", id: this.name, name: this.name, onChange: () => this.checkIfTextOverflows(), disabled: this.disabled, value: getSelectPlaceholder(), tabIndex: -1, readonly: true, "aria-hidden": "true", title: "", style: { width: this.overflowContainerRef ? `${this.overflowContainerRef.clientWidth}px` : 'auto' }, required: this.required }),
    h("wpp-icon-chevron-v4-8-0", { class: this.isOpen || this.isDropdownOpen ? 'isOpen' : '', direction: 'down' })))));
  const RootTag = isBaseComponent ? Host : Fragment;
  return (h(RootTag, { onKeyUp: this.onKeyUp, class: "wpp-single-select", "aria-disabled": this.disabled, onFocus: this.onFocus, onBlur: this.onBlur },
    this.labelConfig?.text && isBaseComponent && (h("wpp-label-v4-8-0", { class: this.labelCssClasses(), optional: !this.required, htmlFor: this.name, disabled: this.disabled, config: this.labelConfig, tooltipConfig: { tabIndex: 0, ...this.labelTooltipConfig }, onMouseEnter: () => (this.isLabelHovered = !this.disabled), onMouseLeave: () => (this.isLabelHovered = false) })),
    h("div", { class: "anchor-container" }, isRenderMessageInTooltip ? (h("wpp-tooltip-v4-8-0", { text: this.message, error: this.messageType === 'error', warning: this.messageType === 'warning', config: this.getMessageTooltipConfig() }, renderAnchor())) : (renderAnchor())),
    h("div", null, !isRenderMessageInTooltip && getInlineMessage()),
    h("div", { class: "wpp-select-portal", onKeyDown: this.onPortalKeyDown, ref: el => (this.portalRef = el) },
      h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleStartSentinelFocus }),
      this.shouldShowSearch && (h(Fragment, null,
        h("wpp-input-v4-8-0", { type: "search", class: "select-portal-search-input", value: this.searchText, onWppChange: this.handleSearch, name: this.name && `${this.name}-search-input`, placeholder: this._locales.searchInputPlaceholder, ariaProps: { label: this._locales.searchInputPlaceholder } }),
        h("wpp-divider-v4-8-0", { color: "var(--wpp-grey-color-300)" }))),
      h("div", { class: "list", ref: el => (this.listRef = el), id: this.listboxId, role: "listbox", "aria-label": this.getListboxLabel(), "aria-busy": this.loading ? 'true' : undefined }, this.renderList()),
      this.renderEmptyText(),
      h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleEndSentinelFocus }))));
}

function renderMultipleSelect() {
  const shouldRenderTopSelectAll = this.showSelectAllOption && this.isOpen;
  const hasPinnedItems = this.filteredPinnedItems.length > 0;
  const getAnchorCSSClasses = () => ({
    anchor: true,
    [`size-${this.size}`]: true,
    disabled: this.disabled,
    opened: this.isOpen,
    'with-errors': this.hasErrorsOrWarnings('error'),
    'with-warnings': this.hasErrorsOrWarnings('warning'),
    // A slotted anchor button is the tab stop and draws its own ring; the select never sees it blur.
    'tab-focus': this.focusType === FOCUS_TYPE.TAB && !this.anchorButton,
    'anchor-button': this.anchorButton,
    'label-hovered': this.isLabelHovered,
  });
  const getRenderedText = () => {
    if (this.internalList.length) {
      if (this.checkedItems === this.internalList.length - this.disabledItems && this.showSelectAllText) {
        // In case all items are checked, we display the "locales.allSelectedText" text.
        return this._locales.allSelectedText;
      }
      if (this.textOverflows) {
        return `${this.checkedItems} ${this._locales.selectLabel}`;
      }
    }
    return this.renderedText || this.placeholder;
  };
  const getInlineMessage = () => (h(Fragment, null, this.message && (h("wpp-inline-message-v4-8-0", { id: this.messageId, class: !this.messageType ? 'default-message' : '', showTooltipFrom: this.maxMessageLength, message: this.message, type: this.messageType || 'information', tooltipConfig: this.tooltipConfig }))));
  const renderAnchor = () => (h("div", { class: getAnchorCSSClasses(), ref: el => (this.anchorRef = el), tabIndex: this.disabled || this.anchorButton ? -1 : 0, onClick: () => this.handleClick(), onKeyDown: this.onKeyDown, role: this.ariaProps.role || 'combobox', "aria-label": this.getTriggerLabel(), "aria-haspopup": "listbox", "aria-expanded": this.isOpen ? 'true' : 'false', "aria-controls": this.isOpen ? this.listboxId : undefined, "aria-disabled": this.disabled ? 'true' : 'false', "aria-required": this.required ? 'true' : undefined, "aria-invalid": this.messageType === 'error' ? 'true' : undefined, "aria-describedby": this.getMessageDescribedBy(), "aria-description": this.getTooltipMessageDescription() }, this.anchorButton ? (h("slot", { name: "anchor-button", onSlotchange: this.updateSlotData })) : (h(Fragment, null,
    h(WrappedSlot, { wrapperClass: this.iconStartCssClasses(), name: "icon-start", onSlotchange: this.updateSlotData }),
    h("div", { class: "overflow-container", ref: refEl => (this.overflowContainerRef = refEl) },
      h("p", null, getRenderedText())),
    h("input", { class: "input", type: "text", ref: refEl => (this.inputRef = refEl), name: this.name, onChange: () => this.checkIfTextOverflows(), disabled: this.disabled, value: this.renderedText, tabIndex: -1, readonly: true, "aria-hidden": "true", title: "", style: { width: this.overflowContainerRef ? `${this.overflowContainerRef.clientWidth}px` : 'auto' }, required: this.required }),
    h("wpp-icon-chevron-v4-8-0", { class: this.isOpen ? 'isOpen' : '', direction: 'down' })))));
  return (h(Host, { class: "wpp-multiple-select", onKeyUp: this.onKeyUp, "aria-disabled": this.disabled, onFocus: this.onFocus, onBlur: this.onBlur },
    this.labelConfig?.text && (h("wpp-label-v4-8-0", { class: this.labelCssClasses(), optional: !this.required, htmlFor: this.name, disabled: this.disabled, config: this.labelConfig, tooltipConfig: { tabIndex: 0, ...this.labelTooltipConfig }, onClick: () => this.handleClick(), onMouseEnter: () => (this.isLabelHovered = !this.disabled), onMouseLeave: () => (this.isLabelHovered = false) })),
    h("div", { class: "anchor-container" }, this.isRenderMessageInTooltip ? (h("wpp-tooltip-v4-8-0", { text: this.message, error: this.messageType === 'error', warning: this.messageType === 'warning', config: this.getMessageTooltipConfig() }, renderAnchor())) : (renderAnchor())),
    h("div", null, !this.isRenderMessageInTooltip && getInlineMessage()),
    h("div", { class: "wpp-select-portal", onKeyDown: this.onPortalKeyDown, ref: el => (this.portalRef = el) },
      h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleStartSentinelFocus }),
      this.shouldShowSearch && (h(Fragment, null,
        h("wpp-input-v4-8-0", { type: "search", class: "select-portal-search-input", value: this.searchText, onWppChange: this.handleSearch, name: this.name && `${this.name}-search-input`, placeholder: this._locales.searchInputPlaceholder, ariaProps: { label: this._locales.searchInputPlaceholder } }),
        h("wpp-divider-v4-8-0", { color: "var(--wpp-grey-color-300)" }))),
      h("div", { class: "list list-with-scrollable" },
        h("div", { class: "list-scrollable", ref: refEl => (this.listRef = refEl) },
          shouldRenderTopSelectAll && !this.maximumSelectedItems && (h("div", { class: "select-all-section" },
            h("wpp-list-item-v4-8-0", { role: "checkbox", multiple: true, checked: this.isSelectAllChecked, indeterminate: this.isSelectAllIndeterminate, disabled: this.isSelectAllDisabled, onWppChangeListItem: e => {
                e.stopPropagation();
                this.handleSelectAllToggle();
              }, isDarkTheme: this.isDarkTheme, class: "select-all-item" },
              h("p", { slot: "label" },
                this._locales.selectAllText,
                " (",
                this.selectAllCount,
                ")")),
            h("wpp-divider-v4-8-0", { class: "select-all-divider", color: "var(--wpp-grey-color-300)" }))),
          h("div", { class: "options-list", id: this.listboxId, role: "listbox", "aria-label": this.getListboxLabel(), "aria-busy": this.loading ? 'true' : undefined, "aria-multiselectable": "true" },
            shouldRenderTopSelectAll && hasPinnedItems && (h("div", { class: "pinned-items-section" },
              this.renderPinnedItems(),
              h("wpp-divider-v4-8-0", { class: "pinned-items-divider", color: "var(--wpp-grey-color-300)" }))),
            this.renderList()),
          this.renderEmptyText())),
      this.withFolder && this.isOpen && (h("div", { class: "multiple-select-folder" },
        this.withScroll && h("wpp-divider-v4-8-0", null),
        this.showSelectAllOption ? (h("div", { class: `multiple-select-folder-buttons select-all-mode${this.withScroll ? ' with-divider' : ''}` },
          this.canClearVisible && (h("wpp-action-button-v4-8-0", { variant: "secondary", disabled: this.loading, onClick: this.handleClearAll }, this._locales.clearText)),
          h("wpp-action-button-v4-8-0", { class: "apply-button", variant: "primary", disabled: this.loading, onClick: this.handleApply }, this._locales.applyText))) : (h("div", { class: `multiple-select-folder-buttons${this.withScroll ? ' with-divider' : ''}` },
          h("wpp-action-button-v4-8-0", { variant: "secondary", disabled: !this.canSelectAll || this.loading, onClick: this.handleSelectAll }, this._locales.selectAllText),
          this.canClearAll && (h("wpp-action-button-v4-8-0", { variant: "secondary", disabled: this.loading, onClick: this.handleClearAll }, this._locales.clearAllText)))))),
      h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleEndSentinelFocus }))));
}

/**
 * @internal
 */
function renderTextSelect() {
  const renderAnchor = () => (h(Fragment, null,
    h("wpp-typography-v4-8-0", { id: "select-text", type: "s-body" }, this.renderedText || this.placeholder),
    h("wpp-icon-chevron-v4-8-0", { class: this.isOpen ? 'isOpen' : '', direction: 'down' })));
  const getAnchorCSSClasses = () => ({
    anchor: true,
    disabled: this.disabled,
    opened: this.isOpen,
    'truncated-text': this.truncate,
    'should-truncate': this.shouldTruncate,
    'tab-focus': this.focusType === FOCUS_TYPE.TAB,
  });
  const getInlineMessage = () => (h(Fragment, null, this.message && (h("wpp-inline-message-v4-8-0", { id: this.messageId, class: "inline-message", showTooltipFrom: this.maxMessageLength, message: this.message, type: this.messageType, tooltipConfig: this.tooltipConfig }))));
  return (h(Host, { class: "wpp-text-select", onKeyUp: this.onKeyUp, "aria-disabled": this.disabled, onFocus: this.onFocus, onBlur: this.onBlur },
    h("div", { class: getAnchorCSSClasses(), ref: el => (this.anchorRef = el), tabIndex: this.disabled ? -1 : 0, onClick: () => this.handleClick(), role: this.ariaProps.role || 'combobox', "aria-label": this.ariaProps.label ||
        this.labelConfig?.text ||
        (this.truncate && this.shouldTruncate
          ? `${this._locales.showFullSelectedText}: ${this.renderedText || this.getTriggerLabel()}`
          : this.renderedText || this.getTriggerLabel()), "aria-haspopup": "listbox", "aria-expanded": this.isOpen ? 'true' : 'false', "aria-controls": this.isOpen ? this.listboxId : undefined, "aria-disabled": this.disabled ? 'true' : 'false', "aria-required": this.required ? 'true' : undefined, "aria-invalid": this.messageType === 'error' ? 'true' : undefined, "aria-describedby": this.getMessageDescribedBy(), onKeyDown: this.onKeyDown }, this.truncate && this.shouldTruncate ? (h("wpp-tooltip-v4-8-0", { text: this.renderedText || this.placeholder, config: { placement: 'right' }, class: "tooltip" }, renderAnchor())) : (renderAnchor())),
    getInlineMessage(),
    h("div", { class: "wpp-select-portal", onKeyDown: this.onPortalKeyDown, ref: el => (this.portalRef = el) },
      h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleStartSentinelFocus }),
      h("div", { class: "list", id: this.listboxId, role: "listbox", "aria-label": this.getListboxLabel(), "aria-busy": this.loading ? 'true' : undefined }, this.renderList()),
      this.renderEmptyText(),
      h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleEndSentinelFocus }))));
}

function renderCombinedSelect() {
  const handleInputChange = (event) => {
    this.inputValue = String(event.detail.value);
    const selectedItems = this.internalList.filter((listItem) => listItem.checked);
    this.wppChange.emit({
      value: this.value,
      selectedItems,
      inputValue: this.inputValue,
      ...(this.name !== undefined && { name: this.name }),
    });
  };
  const onFocusInput = () => {
    if (this.disabled)
      return;
    this.isContainerFocused = true;
    if (this.tippyInstance?.state.isShown) {
      this.handleClick();
    }
  };
  const onBlurInput = () => {
    this.isContainerFocused = false;
  };
  const getInlineMessage = () => (h(Fragment, null, this.message && (h("wpp-inline-message-v4-8-0", { id: this.messageId, message: this.message, type: this.messageType, showTooltipFrom: this.maxMessageLength, tooltipConfig: this.tooltipConfig }))));
  const combinedInputWrapperCssClasses = () => ({
    'inputs-container': true,
    'with-errors': this.hasErrorsOrWarnings('error'),
    'with-warnings': this.hasErrorsOrWarnings('warning'),
    disabled: this.disabled,
    'is-active': this.isOpen || this.isContainerFocused,
    'label-hovered': this.isLabelHovered,
  });
  const getHostCssClasses = () => ({
    'wpp-combined-select': true,
    disabled: this.disabled,
  });
  const renderAnchor = () => (h("div", { class: combinedInputWrapperCssClasses() },
    renderSingleSelect.call(this, false, this.size, false),
    h("wpp-input-v4-8-0", { onWppChange: handleInputChange, value: this.inputValue, disabled: this.disabled, type: this.inputType, maskOptions: this.maskOptions, messageType: this.messageType, placeholder: this.placeholder, ariaProps: {
        label: this.getTriggerLabel(),
        tabIndex: 0,
        description: [this.ariaProps.description, this.message].filter(Boolean).join(' ') || undefined,
      }, size: this.size, onFocus: onFocusInput, onBlur: onBlurInput, onClick: (event) => event.stopPropagation() })));
  return (h(Host, { class: getHostCssClasses(), onKeyUp: this.onKeyUp, "aria-disabled": this.disabled, onFocus: this.onFocus, onBlur: this.onBlur },
    this.labelConfig?.text && (h("wpp-label-v4-8-0", { class: this.labelCssClasses(), htmlFor: this.name, optional: !this.required, disabled: this.disabled, config: this.labelConfig, tooltipConfig: { tabIndex: 0, ...this.labelTooltipConfig }, onMouseEnter: () => (this.isLabelHovered = !this.disabled), onMouseLeave: () => (this.isLabelHovered = false) })),
    h("div", { class: "combined-anchor-container" }, this.isRenderMessageInTooltip ? (h("wpp-tooltip-v4-8-0", { text: this.message, error: this.messageType === 'error', warning: this.messageType === 'warning', config: this.getMessageTooltipConfig() }, renderAnchor())) : (renderAnchor())),
    h("div", null, !this.isRenderMessageInTooltip && getInlineMessage())));
}

const wppSelectCss = ":host{--select-min-width:var(--wpp-select-min-width, 120px);display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;min-width:var(--select-min-width)}:host .wpp-label{display:-ms-inline-flexbox;display:inline-flex;margin-bottom:8px}:host>.wpp-tooltip{width:100%}:host>.wpp-tooltip::part(anchor){width:100%}:host .anchor-container .wpp-tooltip{width:100%}:host .anchor-container .wpp-tooltip::part(anchor){width:100%}:host .anchor{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:justify;justify-content:space-between;width:100%;border-radius:var(--wpp-border-radius-m);border:1px solid var(--wpp-grey-color-500);position:relative;-webkit-box-sizing:border-box;box-sizing:border-box;outline:none}:host .anchor.tab-focus{border-radius:\"\";outline:none;-webkit-box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color);box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color)}:host .anchor .icon-start{height:20px;margin-right:9px}:host .anchor.size-s{height:32px;padding:4px 10px}:host .anchor.size-s .overflow-container{left:5px}:host .anchor.size-m{height:40px;padding:8px 10px}:host .anchor.size-m p .overflow-container{left:9px}:host .anchor .slot-hidden{display:none}:host .anchor .input{position:absolute;pointer-events:none;outline:none;padding:0;border:none;left:0;bottom:0;opacity:0;color:var(--grey-color-1000);font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .input:hover{cursor:pointer}:host .anchor .input::-webkit-input-placeholder{font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .input::-moz-placeholder{font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .input:-ms-input-placeholder{font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .input::-ms-input-placeholder{font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .input::placeholder{font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .wpp-icon-chevron{-webkit-transition:-webkit-transform 0.2s;transition:-webkit-transform 0.2s;transition:transform 0.2s;transition:transform 0.2s, -webkit-transform 0.2s;-webkit-transform:rotateZ(0deg);transform:rotateZ(0deg);margin-left:4px}:host .anchor .wpp-icon-chevron.isOpen{-webkit-transform:rotateZ(180deg);transform:rotateZ(180deg)}:host .anchor .overflow-container{display:-ms-flexbox;display:flex;width:100%;min-width:32px;-ms-flex-align:center;align-items:center;color:var(--grey-color-1000);padding:0 2px}:host .anchor .overflow-container p{width:100%;margin:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}:host .anchor .overflow-container .wpp-tooltip{width:100%}:host .anchor .overflow-container .wpp-tooltip::part(anchor){width:100%}:host .anchor.opened{border-color:var(--wpp-grey-color-800)}:host .anchor:hover,:host .anchor.label-hovered{cursor:pointer;background-color:var(--wpp-grey-color-200);border-color:var(--wpp-grey-color-700);--wpp-icon-color:var(--wpp-grey-color-800)}:host .anchor:hover .input,:host .anchor.label-hovered .input{background-color:var(--wpp-grey-color-200)}:host .anchor:hover .overflow-container,:host .anchor.label-hovered .overflow-container{background-color:var(--wpp-grey-color-200)}:host .anchor:active{background-color:var(--wpp-grey-color-300);border-color:var(--wpp-grey-color-800);--wpp-icon-color:var(--wpp-grey-color-900)}:host .anchor:active .input{background-color:var(--wpp-grey-color-300)}:host .anchor:active .overflow-container{background-color:var(--wpp-grey-color-300)}:host .anchor.with-errors{border-color:var(--wpp-danger-color-400)}:host .anchor.with-warnings{border-color:var(--wpp-warning-color-400)}:host .anchor.disabled{background-color:var(--wpp-grey-color-100);border-color:var(--wpp-grey-color-400);--wpp-text-color:var(--wpp-text-color-disabled);--wpp-icon-color:var(--wpp-grey-color-400)}:host .anchor.disabled:hover{cursor:not-allowed}:host .anchor.disabled .input{background-color:var(--wpp-grey-color-100);color:var(--wpp-text-color-disabled)}:host .anchor.disabled .input:hover{cursor:not-allowed}:host .anchor.disabled .input::-webkit-input-placeholder{color:var(--wpp-text-color-disabled)}:host .anchor.disabled .input::-moz-placeholder{color:var(--wpp-text-color-disabled)}:host .anchor.disabled .input:-ms-input-placeholder{color:var(--wpp-text-color-disabled)}:host .anchor.disabled .input::-ms-input-placeholder{color:var(--wpp-text-color-disabled)}:host .anchor.disabled .input::placeholder{color:var(--wpp-text-color-disabled)}:host .anchor.disabled .overflow-container{background-color:var(--wpp-grey-color-100)}:host .anchor.disabled .overflow-container p{color:var(--wpp-text-color-disabled)}:host .anchor.anchor-button{height:auto;padding:0;border:none;background:none;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}:host .wpp-select-portal{-webkit-box-shadow:var(--wpp-box-shadow-m);box-shadow:var(--wpp-box-shadow-m);border-radius:var(--wpp-border-radius-s);display:none;-ms-flex-align:start;align-items:flex-start;-ms-flex-direction:column;flex-direction:column;width:100%;overflow:hidden;max-height:372px;background-color:var(--wpp-grey-color-000)}:host .wpp-select-portal .wpp-input{--text-input-height-m:var(--wpp-input-select-search-input-height, 40px);--wpp-border-radius-m:0;--text-input-border-width:0;--text-input-second-border-color-focus:transparent;--text-input-first-border-color-focus:transparent;width:100%}:host .wpp-select-portal .nothing-found{padding:5px 8px}:host .wpp-select-portal .wpp-divider{width:100%}:host .wpp-select-portal .list{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:100%;gap:4px;padding:8px;-webkit-box-sizing:border-box;box-sizing:border-box;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--wpp-grey-color-400) transparent}:host .wpp-select-portal .list::-webkit-scrollbar{width:4px;height:4px}:host .wpp-select-portal .list::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:4px;-webkit-box-shadow:inset 0 0 0 2px var(--wpp-grey-color-400);box-shadow:inset 0 0 0 2px var(--wpp-grey-color-400)}:host .wpp-select-portal .list .wpp-list-item{--wpp-list-item-width:100%;width:100%}:host .wpp-select-portal .list .wpp-list-item p{margin:0}:host .wpp-select-portal .list.list-with-scrollable{gap:0;padding:0;overflow:hidden}:host .wpp-select-portal .list-scrollable{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:4px;width:100%;padding:8px;-webkit-box-sizing:border-box;box-sizing:border-box;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--wpp-grey-color-400) transparent}:host .wpp-select-portal .list-scrollable::-webkit-scrollbar{width:4px;height:4px}:host .wpp-select-portal .list-scrollable::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:4px;-webkit-box-shadow:inset 0 0 0 2px var(--wpp-grey-color-400);box-shadow:inset 0 0 0 2px var(--wpp-grey-color-400)}:host .wpp-select-portal .list-scrollable .options-list,:host .wpp-select-portal .list-scrollable .select-all-section,:host .wpp-select-portal .list-scrollable .pinned-items-section{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:4px}:host .wpp-select-portal .list-scrollable .options-list .select-all-divider,:host .wpp-select-portal .list-scrollable .options-list .pinned-items-divider,:host .wpp-select-portal .list-scrollable .select-all-section .select-all-divider,:host .wpp-select-portal .list-scrollable .select-all-section .pinned-items-divider,:host .wpp-select-portal .list-scrollable .pinned-items-section .select-all-divider,:host .wpp-select-portal .list-scrollable .pinned-items-section .pinned-items-divider{margin:4px 0}:host .wpp-select-portal .list-scrollable .options-list .wpp-list-item,:host .wpp-select-portal .list-scrollable .select-all-section .wpp-list-item,:host .wpp-select-portal .list-scrollable .pinned-items-section .wpp-list-item{--wpp-list-item-width:100%;width:100%}:host .wpp-select-portal .list-scrollable .options-list .wpp-list-item p,:host .wpp-select-portal .list-scrollable .select-all-section .wpp-list-item p,:host .wpp-select-portal .list-scrollable .pinned-items-section .wpp-list-item p{margin:0}:host .wpp-select-portal .list-scrollable .wpp-list-item{--wpp-list-item-width:100%;width:100%}:host .wpp-select-portal .list-scrollable .wpp-list-item::part(info-wrapper){-ms-flex-align:center;align-items:center}:host .wpp-select-portal .list-scrollable .wpp-list-item::part(checkbox){-ms-flex-item-align:center;align-self:center}:host .wpp-select-portal .list-scrollable .wpp-list-item p{margin:0}:host .wpp-select-portal .list-scrollable .loading-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;height:32px;gap:4px}:host .wpp-select-portal .multiple-select-folder{width:100%}:host .wpp-select-portal .multiple-select-folder-buttons{padding:0 8px 8px;-webkit-box-sizing:border-box;box-sizing:border-box;width:100%;display:-ms-flexbox;display:flex;-ms-flex-pack:justify;justify-content:space-between;-ms-flex-align:center;align-items:center}:host .wpp-select-portal .multiple-select-folder-buttons.with-divider{padding:7px 8px 8px}:host .wpp-select-portal .multiple-select-folder-buttons.select-all-mode{-ms-flex-pack:justify;justify-content:space-between}:host .wpp-select-portal .multiple-select-folder-buttons.select-all-mode .apply-button{margin-left:auto}:host .wpp-select-portal[data-wpp-theme=dark]{background-color:var(--wpp-grey-color-200)}:host .wpp-inline-message{display:-ms-inline-flexbox;display:inline-flex;margin-top:4px}:host .default-message::part(message-icon){display:none}:host(.wpp-text-select){width:auto;--wpp-select-min-width:auto}:host(.wpp-text-select) .anchor{height:auto;border-radius:var(--wpp-border-radius-s);-ms-flex-pack:start;justify-content:flex-start;padding:1px 6px 1px 8px;border:none;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}:host(.wpp-text-select) .truncated-text{max-width:100%;overflow:hidden;-webkit-box-sizing:border-box;box-sizing:border-box}:host(.wpp-text-select) .truncated-text .tooltip{max-width:100%}:host(.wpp-text-select) .truncated-text .tooltip::part(anchor){max-width:100%}:host(.wpp-text-select) .truncated-text .wpp-typography{white-space:nowrap;text-overflow:ellipsis}:host(.wpp-text-select) .should-truncate .wpp-typography{overflow:hidden}:host(.wpp-combined-select){--combined-select-width:var(--wpp-combined-select-width, 274px);--combined-select-element-width:var(--wpp-combined-select-element-width, 112px);--select-min-width:80px;--combined-select-min-width:250px;width:var(--combined-select-width);min-width:var(--combined-select-min-width);display:-ms-inline-flexbox;display:inline-flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:start;align-items:flex-start}:host(.wpp-combined-select) .wpp-label{margin-bottom:8px}:host(.wpp-combined-select) .combined-anchor-container{width:100%}:host(.wpp-combined-select) .inputs-container{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:start;justify-content:flex-start;width:100%}:host(.wpp-combined-select) .inputs-container .anchor{width:var(--combined-select-element-width);min-width:var(--select-min-width);border:1px solid var(--wpp-grey-color-500);border-radius:var(--wpp-border-radius-m) 0 0 var(--wpp-border-radius-m)}:host(.wpp-combined-select) .inputs-container .anchor.size-s{padding:4px 10px 4px 12px}:host(.wpp-combined-select) .inputs-container .wpp-input{-webkit-box-sizing:border-box;box-sizing:border-box;height:40px;border:1px solid var(--wpp-grey-color-500);border-radius:0 var(--wpp-border-radius-m) var(--wpp-border-radius-m) 0;border-left:none;width:100%}:host(.wpp-combined-select) .inputs-container .wpp-input.wpp-size-s{height:32px}:host(.wpp-combined-select) .inputs-container .wpp-input::part(body),:host(.wpp-combined-select) .inputs-container .wpp-input::part(anchor),:host(.wpp-combined-select) .inputs-container .wpp-input::part(input){height:100%}:host(.wpp-combined-select) .inputs-container .wpp-input::part(input){border:none;border-radius:0 var(--wpp-border-radius-m) var(--wpp-border-radius-m) 0}:host(.wpp-combined-select) .inputs-container .wpp-input.wpp-size-s::part(input){border-radius:0 var(--wpp-border-radius-s) var(--wpp-border-radius-s) 0}:host(.wpp-combined-select) .inputs-container:hover,:host(.wpp-combined-select) .inputs-container.label-hovered{background-color:var(--wpp-grey-color-200)}:host(.wpp-combined-select) .inputs-container:hover .overflow-container,:host(.wpp-combined-select) .inputs-container.label-hovered .overflow-container{background-color:var(--wpp-grey-color-200)}:host(.wpp-combined-select) .inputs-container:hover .anchor,:host(.wpp-combined-select) .inputs-container:hover .wpp-input,:host(.wpp-combined-select) .inputs-container.label-hovered .anchor,:host(.wpp-combined-select) .inputs-container.label-hovered .wpp-input{background-color:var(--wpp-grey-color-200);border:1px solid var(--wpp-grey-color-700)}:host(.wpp-combined-select) .inputs-container:hover .wpp-input,:host(.wpp-combined-select) .inputs-container.label-hovered .wpp-input{border-left:none}:host(.wpp-combined-select) .inputs-container.is-active{background-color:transparent}:host(.wpp-combined-select) .inputs-container.is-active .anchor,:host(.wpp-combined-select) .inputs-container.is-active .wpp-input{border:1px solid var(--wpp-grey-color-800)}:host(.wpp-combined-select) .inputs-container.is-active .wpp-input{border-left:none}:host(.wpp-combined-select) .inputs-container.is-active .wpp-input::part(input):hover{background-color:transparent}:host(.wpp-combined-select) .inputs-container.is-active:hover .overflow-container{background-color:transparent}:host(.wpp-combined-select) .inputs-container.is-active:hover .anchor,:host(.wpp-combined-select) .inputs-container.is-active:hover .wpp-input{background-color:transparent}:host(.wpp-combined-select) .inputs-container.disabled{background-color:var(--wpp-grey-color-100);color:var(--wpp-text-color-disabled)}:host(.wpp-combined-select) .inputs-container.disabled .anchor,:host(.wpp-combined-select) .inputs-container.disabled .wpp-input{border-color:var(--wpp-grey-color-400)}:host(.wpp-combined-select) .inputs-container.disabled:hover .anchor,:host(.wpp-combined-select) .inputs-container.disabled:hover .wpp-input{background-color:var(--wpp-grey-color-100);border:1px solid var(--wpp-grey-color-400)}:host(.wpp-combined-select) .inputs-container.disabled:hover .wpp-input{border-left:none}:host(.wpp-combined-select) .inputs-container.disabled:hover .overflow-container{background-color:var(--wpp-grey-color-100)}:host(.wpp-combined-select) .inputs-container.with-errors .anchor,:host(.wpp-combined-select) .inputs-container.with-errors .wpp-input{border-color:var(--wpp-danger-color-400)}:host(.wpp-combined-select) .inputs-container.with-warnings .anchor,:host(.wpp-combined-select) .inputs-container.with-warnings .wpp-input{border-color:var(--wpp-warning-color-400)}";

const MINIMUM_ITEMS_COUNT_TO_DISPLAY_SEARCH = 10;
const TRUNCATION_DELAY = 100;
let selectInstanceId = 0;
const WppSelect = /*@__PURE__*/ proxyCustomElement(class WppSelect extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    this.wppChange = createEvent(this, "wppChange", 1);
    this.wppFocus = createEvent(this, "wppFocus", 1);
    this.wppBlur = createEvent(this, "wppBlur", 1);
    this.wppApply = createEvent(this, "wppApply", 1);
    this.hasReachedLimit = false;
    this.themeSubscription = themeSubscriptionController(() => this.portalRef, (theme) => {
      this.isDarkTheme = theme === 'dark';
    });
    this.canSelectAll = false;
    this.canClearAll = false;
    // ************************************
    this.LIB_COMPONENTS_PREFIX = 'wpp-';
    this.listboxId = `wpp-select-listbox-${++selectInstanceId}`;
    this.messageId = `wpp-select-message-${selectInstanceId}`;
    this.getSelectedItems = () => {
      if (this.type === 'multiple') {
        const selectedItems = this.internalList?.filter((item) => this.emittedValue.some((emittedValueItem) => lodash.isEqual(emittedValueItem, item.value)));
        return selectedItems;
      }
      else {
        const selectedItem = this.internalList?.find((listItem) => lodash.isEqual(listItem.value, this.emittedValue));
        return [selectedItem];
      }
    };
    this.checkMessageInTooltip = () => {
      const shouldRenderInTooltip = !!(this.messageInTooltip &&
        this.message &&
        (this.messageType === 'error' || this.messageType === 'warning'));
      if (this.isRenderMessageInTooltip !== shouldRenderInTooltip) {
        this.isRenderMessageInTooltip = shouldRenderInTooltip;
        if (this.tippyInstance)
          this.tippyInstance.destroy();
        setTimeout(() => {
          if (this.portalRef && this.anchorRef) {
            this.createTippyInstance();
          }
        }, 100);
      }
      else {
        this.isRenderMessageInTooltip = shouldRenderInTooltip;
      }
    };
    this.checkTruncationInTextSelect = () => {
      this.shouldTruncate = false;
      setTimeout(() => {
        const textEl = this.host.shadowRoot?.querySelector('#select-text');
        if (textEl) {
          this.shouldTruncate = textEl.clientWidth > this.host.clientWidth;
        }
      }, TRUNCATION_DELAY);
    };
    this.onUpdateListSingle = () => {
      // This function is called when "this.list" has been updated in the single select.
      const searchTextLowerCase = this.searchText.toLowerCase().trim();
      this.internalList = [
        ...this.list.map((listItem) => {
          const hidden = !listItem.label.toLowerCase().includes(searchTextLowerCase);
          const checked = lodash.isEqual(listItem.value, this.value);
          if (checked) {
            this.renderedText = listItem.label;
          }
          return {
            ...listItem,
            checked,
            hidden,
            highlight: this.searchText,
          };
        }),
      ];
    };
    this.onUpdateListMultiple = () => {
      // This function is called when "this.list" has been updated in the multiple select.
      // We count again all checked and visible items and all disabled or hidden items.
      let checkedItems = 0;
      let disabledItems = 0;
      const searchTextLowerCase = this.searchText.toLowerCase().trim();
      this.internalList = [
        ...this.list.map((listItem) => {
          const hidden = !listItem.label.toLowerCase().includes(searchTextLowerCase);
          const checked = this.value?.some((valueItem) => lodash.isEqual(listItem.value, valueItem)) ?? false;
          if (listItem.disabled) {
            disabledItems++;
          }
          else if (checked) {
            checkedItems++;
          }
          return {
            ...listItem,
            hidden,
            checked,
            selectable: true,
            multiple: true,
            highlight: this.searchText,
          };
        }),
      ];
      this.updateItemsAfterChangeMultiple(checkedItems, disabledItems);
    };
    this.updateItemsAfterChangeMultiple = (checkedItems, disabledItems) => {
      this.checkedItems = checkedItems;
      this.disabledItems = disabledItems;
      this.setRenderedTextMultiple();
      if (this.maximumSelectedItems) {
        if (this.checkedItems >= this.maximumSelectedItems) {
          this.disableOtherElements();
        }
        else {
          this.enablePreviousElements();
        }
      }
      if (this.internalList?.length === 0) {
        this.canSelectAll = false;
        this.canClearAll = false;
      }
      else {
        this.canSelectAll = this.maximumSelectedItems
          ? false
          : this.checkedItems < this.internalList?.length - this.disabledItems;
        this.canClearAll = this.checkedItems >= 1;
      }
    };
    this.checkListAgainstValueSingle = () => {
      // Check items against value provided to component and set renderedText in input. This function is called for single-select.
      this.internalList?.forEach((listItem) => {
        const checked = lodash.isEqual(listItem.value, this.value);
        if (checked) {
          this.renderedText = listItem.label;
        }
        listItem.checked = checked;
      });
    };
    this.checkListAgainstValueMultiple = () => {
      // Every time value changes, we make updates to the list and count again
      // the "checked and visible" items and "disabled or hidden" ones.
      let checkedItems = 0;
      let disabledItems = 0;
      this.internalList?.forEach((listItem) => {
        const checked = this.value?.some((item) => lodash.isEqual(listItem.value, item)) ?? false;
        if (listItem.disabled) {
          disabledItems++;
        }
        else if (checked) {
          checkedItems++;
        }
        listItem.checked = checked;
      });
      this.updateItemsAfterChangeMultiple(checkedItems, disabledItems);
    };
    this.convertValueToKey = (value) => {
      if (typeof value === 'object') {
        return this.getItemKey ? this.getItemKey(value) : undefined;
      }
      return value;
    };
    this.renderList = () => {
      if (!this.isOpen) {
        return h(Fragment, null);
      }
      if (this.loading) {
        return (h("div", { class: "loading-container" }, h("wpp-spinner-v4-8-0", null), h("wpp-typography-v4-8-0", { type: "s-body" }, this._locales.loadingText)));
      }
      // Options take real focus, so a scrollable single-select list needs one tab stop (APG roving
      // tabindex): the selected option, or the first one when nothing is selected.
      const isFocusable = (item) => !item.hidden && !item.disabled && !item.nonInteractive;
      const rovingTabStopItem = this.type === 'single'
        ? (this.internalList?.find(item => item.checked && isFocusable(item)) ?? this.internalList?.find(isFocusable))
        : undefined;
      return (h(Fragment, null, this.internalList?.map((item) => {
        const { label, hidden, ...rest } = item;
        const isPinned = this.filteredPinnedItems.some(p => lodash.isEqual(p.value, item.value));
        if (hidden || isPinned)
          return null;
        return (h("wpp-list-item-v4-8-0", { onWppChangeListItem: this.handleClickListItem, key: this.convertValueToKey(item.value), ref: item.checked && this.type === 'single'
            ? el => (this.selectedItemRef = el)
            : undefined, isDarkTheme: this.isDarkTheme, isRovingTabStop: item === rovingTabStopItem, role: "option", "aria-selected": item.checked ? 'true' : 'false', "aria-disabled": item.disabled ? 'true' : 'false', ...rest, id: item.id !== undefined ? `${this.LIB_COMPONENTS_PREFIX}list-item-${item.id}` : undefined }, h("p", { slot: "label" }, label), item?.slots && this.renderSlotsInListItem(item.slots, Boolean(label)).map((slotNode) => slotNode)));
      })));
    };
    // Rendered beside the listbox rather than inside it, as a listbox may only own options
    this.renderEmptyText = () => {
      if (!this.isOpen || this.loading || this.internalList?.some(item => !item.hidden))
        return null;
      return (h("wpp-typography-v4-8-0", { class: "nothing-found", type: "s-body", color: "var(--wpp-grey-color-700)" }, this._locales.emptyText));
    };
    this.renderPinnedItems = () => {
      const items = this.filteredPinnedItems;
      if (items.length === 0)
        return h(Fragment, null);
      return (h(Fragment, null, items.map((item) => {
        // The pinned list is a snapshot captured when the dropdown opens. The live checked/disabled
        // state must be read from the current internalList, otherwise toggling a pinned item (or a
        // parent passing a new `list` reference) leaves the rendered checkbox out of sync.
        const current = this.internalList?.find(listItem => lodash.isEqual(listItem.value, item.value));
        if (!current)
          return null;
        const { label, value, checked, disabled, id, slots } = current;
        const itemValueKey = this.convertValueToKey(value);
        return (h("wpp-list-item-v4-8-0", { onWppChangeListItem: this.handleClickListItem, key: `pinned-${itemValueKey}`, value: value, checked: checked, disabled: disabled, nonInteractive: current.nonInteractive, multiple: true, role: "option", "aria-selected": checked ? 'true' : 'false', "aria-disabled": disabled ? 'true' : 'false', isDarkTheme: this.isDarkTheme, id: id !== undefined ? `${this.LIB_COMPONENTS_PREFIX}list-item-${id}` : undefined, class: "pinned-item" }, h("p", { slot: "label" }, label), slots && this.renderSlotsInListItem(slots, Boolean(label)).map((slotNode) => slotNode)));
      })));
    };
    this.renderSlotsInListItem = (slots, isLabelExists) => slots
      .map(slotElement => {
      if (!slotElement)
        return null;
      const { type, props, slot, children } = slotElement;
      if (props.slot === 'label' && isLabelExists)
        return null;
      if (!type.startsWith(this.LIB_COMPONENTS_PREFIX)) {
        const { children: text, ...restProps } = props;
        const Tag = type;
        return (h(Tag, { ...restProps }, text));
      }
      if (!children)
        return h(transformToVersionedTag(type), { slot, ...props });
      const slotNode = h(transformToVersionedTag(type), { slot, ...props });
      slotNode.$children$ = Array.isArray(children)
        ? this.renderSlotsInListItem(Array.from(children), isLabelExists)
        : this.renderSlotsInListItem([children], isLabelExists);
      return slotNode;
    })
      .filter(item => item !== null);
    this.setHasBeenInternallyDisabled = (listItem) => {
      if (listItem.hasBeenInternallyDisabled)
        return true;
      if (listItem.disabled || listItem.checked)
        return null;
      return true;
    };
    this.disableOtherElements = () => {
      if (this.hasReachedLimit)
        return;
      let disabledItems = 0;
      // This function is called when items in the list are checked
      // and "maximumSelectedItems" property is defined.
      this.internalList?.forEach((listItem) => {
        if (listItem.hasBeenInternallyDisabled || listItem.disabled || !(listItem.disabled || listItem.checked)) {
          disabledItems++;
        }
        listItem.hasBeenInternallyDisabled = this.setHasBeenInternallyDisabled(listItem);
        listItem.disabled = listItem.disabled ? listItem.disabled : !listItem.checked;
      });
      this.disabledItems = disabledItems;
      this.hasReachedLimit = true;
    };
    this.enablePreviousElements = () => {
      if (!this.hasReachedLimit)
        return;
      let disabledItems = 0;
      // This function is called to revert the effects of "this.disableOtherElements"
      this.internalList?.forEach((listItem) => {
        if (listItem.hasBeenInternallyDisabled) {
          listItem.disabled = false;
          listItem.hasBeenInternallyDisabled = null;
        }
        if (this.disabled) {
          disabledItems++;
        }
      });
      this.disabledItems = disabledItems;
      this.hasReachedLimit = false;
    };
    this.checkIfTextOverflows = () => {
      if (this.inputRef) {
        this.inputRef.style.width = this.overflowContainerRef ? `${this.overflowContainerRef.clientWidth}px` : 'auto';
        this.textOverflows = this.inputRef.scrollWidth > this.inputRef.clientWidth;
      }
    };
    this.setRenderedTextMultiple = () => {
      const labels = [];
      let numberOfExtraItems = 0;
      // We need to parse this.value in order to get the labels in the exact order they
      // were selected.
      this.value?.forEach((valueItem) => {
        const listItem = this.internalList?.find((listItem) => lodash.isEqual(valueItem, listItem.value));
        if (listItem) {
          if (labels.length >= this.maxItemsToDisplay) {
            numberOfExtraItems++;
          }
          else {
            labels.push(listItem.label);
          }
        }
      });
      if (numberOfExtraItems > 0) {
        this.renderedText = `${labels.join(', ')}, +${numberOfExtraItems}`;
      }
      else {
        this.renderedText = labels.join(', ');
      }
    };
    this.onShowDropdown = (instance) => {
      if (!this.anchorRef)
        return false;
      if (this.isTextSelect) {
        this.onShowDropdownText(instance);
      }
      else {
        // Set width of dropdown based on "dropdownWidth" property and "this.anchorRef"
        if (this.dropdownWidth !== 'auto') {
          instance.popper.style.width = `${Math.max(this.anchorRef.clientWidth, parseInt(this.dropdownWidth, 10))}px`;
        }
        else {
          instance.popper.style.width = `${this.anchorRef.clientWidth}px`;
        }
      }
      if (this.dropdownConfig?.onShow) {
        if (this.dropdownConfig.onShow(instance) === false) {
          return false;
        }
        this.dropdownConfig?.onShow(instance);
      }
      this.isOpen = true;
      if (this.showSelectAllOption && this.type === 'multiple') {
        this.pinnedItems = this.internalList?.filter(item => item.checked) ?? [];
      }
    };
    this.onShowDropdownText = (instance) => {
      if (!this.anchorRef)
        return;
      if (this.dropdownWidth === 'auto') {
        if (this.anchorRef.clientWidth < 350) {
          instance.setProps({ maxWidth: '350px' });
          instance.popper.style.width = 'auto';
        }
        else {
          instance.setProps({ maxWidth: `${this.anchorRef.clientWidth}px` });
          instance.popper.style.width = `${this.anchorRef.clientWidth}px`;
        }
      }
      else {
        const widthValue = Math.max(this.anchorRef.clientWidth, parseInt(this.dropdownWidth));
        instance.setProps({ maxWidth: `${widthValue}px` });
        instance.popper.style.width = `${widthValue}px`;
      }
    };
    this.onHiddenDropdown = (instance) => {
      this.isOpen = false;
      this.pinnedItems = [];
      if (!this.consistentSearch) {
        this.searchText = '';
      }
      if (this.dropdownConfig?.onHidden) {
        this.dropdownConfig?.onHidden(instance);
      }
    };
    this.scrollSelectedListItemIntoView = () => {
      if (!this.scrollSelectedItemIntoView || this.type !== 'single' || !this.selectedItemRef || !this.listRef)
        return;
      const itemBottom = this.selectedItemRef.offsetTop + this.selectedItemRef.offsetHeight;
      // Need to add 4px due to gap in list items
      this.listRef.scrollTo({ top: Math.max(0, itemBottom + 4 - this.listRef.clientHeight), behavior: 'smooth' });
    };
    this.createTippyInstance = () => {
      if (!this.anchorRef || !this.portalRef)
        return;
      this.tippyInstance = menuListConfig({
        anchor: this.anchorRef,
        content: this.portalRef,
        ...DEFAULT_DROPDOWN_CONFIG,
        ...this.dropdownConfig,
        onShow: (instance) => {
          if (this.disabled)
            return false;
          this.setShouldShowSearch();
          // Re-position in case it was not position correctly initially.
          setTimeout(() => {
            instance.popperInstance?.update();
          }, 0);
          return this.onShowDropdown(instance);
        },
        onShown: (instance) => {
          this.updateScrollState();
          // Text selects render no search input, so the search-focus branch silently dropped
          // keyboard focus on the anchor — the list itself must receive it instead.
          if (!this.isTextSelect && ['single', 'multiple'].includes(this.type) && this.shouldShowSearch) {
            this.focusSearchInput();
          }
          else {
            this.focusFirstListItem();
          }
          this.scrollSelectedListItemIntoView();
          if (this.dropdownConfig?.onShown) {
            this.dropdownConfig?.onShown(instance);
          }
        },
        onHide: (instance) => {
          this.onBlur();
          if (this.dropdownConfig?.onHide) {
            return this.dropdownConfig.onHide(instance);
          }
        },
        onHidden: this.onHiddenDropdown,
        onClickOutside: (instance, event) => {
          if (this.tippyInstance && !isEventTargetContained(this.host, event)) {
            this.tippyInstance.hide();
          }
          if (this.dropdownConfig?.onClickOutside) {
            this.dropdownConfig.onClickOutside(instance, event);
          }
        },
      });
    };
    this.focusFirstListItem = () => {
      const items = this.getPortalItems();
      const firstFocusable = items.find(item => item.getAttribute('aria-selected') === 'true') ||
        items.find(item => item.getAttribute('role') === 'option') ||
        items[0];
      if (!firstFocusable)
        return;
      firstFocusable.focus();
    };
    this.focusSearchInput = () => {
      if (!this.portalRef)
        return;
      const inputEl = this.portalRef.querySelector('.select-portal-search-input');
      setTimeout(() => {
        if (!inputEl)
          return;
        inputEl.setFocus();
      }, 0);
    };
    this.handleSearch = (event) => {
      const searchValue = event.detail.value;
      if (searchValue === undefined) {
        this.searchText = '';
        return;
      }
      this.searchText = searchValue;
    };
    this.handleClickListItem = (event) => {
      const listItemValue = event.detail.value;
      if (listItemValue === undefined)
        return;
      if (this.type === 'multiple') {
        this.onClickListItemMultiple(listItemValue);
      }
      else {
        this.onClickListItemSingle(listItemValue);
      }
    };
    this.onClickListItemSingle = (listItemValue) => {
      if (!lodash.isEqual(this.value, listItemValue)) {
        this.emittedValue = listItemValue;
      }
      this.hideDropdownAndRestoreFocus();
    };
    this.hideDropdownAndRestoreFocus = (restoreKeyboardFocus = false, focusVisible = true) => {
      let activeEl = document.activeElement;
      let focusWasInPortal = false;
      // Check each shadow host as well as the deepest node, including footer button inputs.
      while (activeEl) {
        if (this.portalRef?.contains(activeEl)) {
          focusWasInPortal = true;
          break;
        }
        activeEl = activeEl.shadowRoot?.activeElement ?? null;
      }
      this.tippyInstance?.hide();
      if (focusWasInPortal) {
        if (restoreKeyboardFocus)
          this.focusType = FOCUS_TYPE.TAB;
        this.focusAnchor(focusVisible);
      }
    };
    this.onClickListItemMultiple = (listItemValue) => {
      const valueIndex = this.value?.findIndex((item) => lodash.isEqual(item, listItemValue)) ?? -1;
      if (valueIndex >= 0) {
        this.emittedValue = this.value ? [...this.value.filter((item) => !lodash.isEqual(item, listItemValue))] : [];
      }
      else {
        this.emittedValue = [...(this.value ?? []), listItemValue];
      }
    };
    this.updateScrollState = () => {
      if (!this.listRef)
        return;
      this.withScroll = this.listRef.scrollHeight > this.listRef.clientHeight;
    };
    this.handleSelectAll = () => {
      const valueOfItems = [];
      this.internalList?.forEach((listItem) => {
        if (listItem.hidden || listItem.disabled) {
          if (listItem.checked)
            valueOfItems.push(listItem.value);
          return;
        }
        valueOfItems.push(listItem.value);
        listItem.checked = true;
      });
      this.emittedValue = [...valueOfItems];
    };
    this.handleClearAll = () => {
      const valuesToClear = new Set();
      this.internalList?.forEach((listItem) => {
        if (listItem.checked && listItem.disabled)
          return;
        if (this.showSelectAllOption && listItem.hidden)
          return;
        if (listItem.checked) {
          valuesToClear.add(JSON.stringify(listItem.value));
          listItem.checked = false;
        }
      });
      const currentValue = Array.isArray(this.value) ? this.value : [];
      this.emittedValue = currentValue.filter(v => !valuesToClear.has(JSON.stringify(v)));
    };
    this.handleSelectAllToggle = () => {
      if (this.isSelectAllDisabled)
        return;
      if (this.isSelectAllChecked) {
        this.handleClearAll();
      }
      else {
        this.handleSelectAll();
      }
    };
    this.handleApply = (event) => {
      if (!this.isOpen)
        return;
      this.wppApply.emit();
      const restoreKeyboardFocus = event?.detail === 0;
      if (!restoreKeyboardFocus)
        this.focusType = FOCUS_TYPE.NONE;
      this.hideDropdownAndRestoreFocus(restoreKeyboardFocus, restoreKeyboardFocus);
    };
    this.setShouldShowSearch = () => {
      if (!this.host)
        return false;
      if (this.isTextSelect) {
        this.shouldShowSearch = false;
        return;
      }
      this.shouldShowSearch =
        (this.host?.getAttributeNames().includes('with-search') && !['auto', false].includes(this.withSearch)) ||
          (this.withSearch === 'auto' && this.list.length >= MINIMUM_ITEMS_COUNT_TO_DISPLAY_SEARCH);
    };
    this.handleClick = (shouldFocus) => {
      if (!this.tippyInstance || this.disabled || this.displayValue !== undefined)
        return;
      if (shouldFocus) {
        this.focusType = FOCUS_TYPE.TAB;
        this.focusAnchor();
      }
      if (this.tippyInstance.state.isVisible) {
        this.tippyInstance.hide();
      }
      else {
        this.tippyInstance.show();
      }
    };
    this.updateSlotData = () => {
      const emptyStates = getSlotEmptyStates(this.host.childNodes, {
        icon: '[slot="icon-start"]',
        anchorButton: '[slot="anchor-button"]',
      });
      this.hasIconStartSlot = !emptyStates.icon;
      this.anchorButton = !emptyStates.anchorButton;
    };
    this.focusAnchor = (focusVisible = true) => {
      const trigger = this.anchorButton ? this.host.querySelector('[slot="anchor-button"]') : undefined;
      if (!trigger) {
        this.anchorRef?.focus();
        return;
      }
      const triggerWithFocusMethod = trigger;
      if (triggerWithFocusMethod.setFocus) {
        void triggerWithFocusMethod.setFocus({ focusVisible });
        return;
      }
      trigger.focus();
    };
    this.onKeyUp = (event) => {
      if (event.key !== 'Tab')
        return;
      this.focusType = this.anchorRef && event.composedPath()[0] === this.anchorRef ? FOCUS_TYPE.TAB : FOCUS_TYPE.NONE;
    };
    this.onKeyDown = (event) => {
      if (this.disabled)
        return;
      if (event.key === 'Escape' && this.tippyInstance?.state.isVisible) {
        this.onPortalKeyDown(event);
        return;
      }
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!this.tippyInstance?.state.isVisible) {
          this.tippyInstance?.show();
        }
      }
    };
    // The `.wpp-list-item` class is stable even though the tag carries the versioned-build postfix.
    this.getPortalItems = () => Array.from(this.portalRef?.querySelectorAll('.wpp-list-item[role="option"], .select-all-item') ?? []).filter(el => !el.disabled && !el.nonInteractive && !el.hidden && el.getAttribute('aria-disabled') !== 'true');
    this.getTriggerLabel = () => this.ariaProps.label || this.labelConfig?.text || this.placeholder || this._locales.selectAriaLabel;
    this.getListboxLabel = () => this.ariaProps.label || this.labelConfig?.text || this.placeholder || this._locales.optionsAriaLabel;
    this.getMessageDescribedBy = () => [
      this.ariaProps.describedby,
      this.message && (!this.isRenderMessageInTooltip || this.isTextSelect) ? this.messageId : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined;
    // `focusin` because the tooltip wraps the controls that take the focus (the combined select's input, a slotted
    // anchor button) and `focus` does not bubble up to it.
    this.getMessageTooltipConfig = () => ({ trigger: 'mouseenter focusin', ...this.tooltipConfig });
    this.getTooltipMessageDescription = () => this.isRenderMessageInTooltip
      ? [this.ariaProps.description, this.message].filter(Boolean).join(' ') || undefined
      : undefined;
    // Programmatic focus for the open listbox: Up/Down move DOM
    // focus between options, Escape closes the popup and returns the focus ring to the anchor.
    // Bound on the portal, so it keeps working after tippy relocates it into its body-level root.
    this.onPortalKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        this.tippyInstance?.hide();
        this.focusAnchor();
        this.focusType = FOCUS_TYPE.TAB;
        return;
      }
      const path = event.composedPath();
      const isOptionActivation = event.key === 'Enter' || event.key === ' ';
      if (this.type !== 'multiple' &&
        isOptionActivation &&
        this.tippyInstance?.state.isVisible === false &&
        this.getPortalItems().some(item => path.includes(item))) {
        this.focusType = FOCUS_TYPE.TAB;
        return;
      }
      const isArrowKey = event.key === 'ArrowDown' || event.key === 'ArrowUp';
      const isBoundaryKey = event.key === 'Home' || event.key === 'End';
      if (!isArrowKey && !isBoundaryKey)
        return;
      const items = this.getPortalItems();
      if (!items.length)
        return;
      const currentIndex = items.findIndex(item => path.includes(item));
      // Home/End must keep their native text-editing behavior in the search input.
      if (isBoundaryKey && currentIndex === -1)
        return;
      event.preventDefault();
      if (isBoundaryKey) {
        const options = items.filter(item => item.getAttribute('role') === 'option');
        options[event.key === 'Home' ? 0 : options.length - 1]?.focus();
        return;
      }
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = currentIndex === -1
        ? step === 1
          ? 0
          : items.length - 1
        : Math.min(items.length - 1, Math.max(0, currentIndex + step));
      items[nextIndex]?.focus();
    };
    this.handleStartSentinelFocus = () => {
      this.tippyInstance?.hide();
      this.focusType = FOCUS_TYPE.TAB;
      this.focusAnchor();
    };
    this.handleEndSentinelFocus = () => {
      this.focusType = FOCUS_TYPE.TAB;
      this.focusAnchor();
      this.tippyInstance?.hide();
    };
    this.onFocus = (event) => {
      this.wppFocus.emit(event);
    };
    this.onBlur = (event) => {
      if (event?.relatedTarget && this.portalRef && this.portalRef.contains(event.relatedTarget)) {
        return;
      }
      this.focusType = FOCUS_TYPE.NONE;
      this.wppBlur.emit(event);
    };
    this.hasErrorsOrWarnings = (type) => this.messageType === type;
    this.iconStartCssClasses = () => ({
      'icon-start': true,
      'slot-hidden': !this.hasIconStartSlot,
      disabled: this.disabled,
    });
    this.labelCssClasses = () => ({
      disabled: this.disabled,
    });
    this.isOpen = false;
    this.searchText = '';
    this.internalList = undefined;
    this.renderedText = undefined;
    this.emittedValue = undefined;
    this.hasIconStartSlot = false;
    this.anchorButton = false;
    this.shouldShowSearch = false;
    this.focusType = undefined;
    this.isLabelHovered = false;
    this.isRenderMessageInTooltip = false;
    this.isDarkTheme = undefined;
    this.withScroll = false;
    this.checkedItems = 0;
    this.disabledItems = 0;
    this.textOverflows = false;
    this.pinnedItems = [];
    this.isContainerFocused = false;
    this.shouldTruncate = false;
    this.consistentSearch = false;
    this.value = undefined;
    this.list = [];
    this.type = 'single';
    this.isTextSelect = false;
    this.withSearch = 'auto';
    this.disabled = false;
    this.required = false;
    this.autoFocus = false;
    this.loading = false;
    this.withFolder = false;
    this.truncate = true;
    this.maximumSelectedItems = undefined;
    this.getItemKey = undefined;
    this.placeholder = undefined;
    this.name = undefined;
    this.labelConfig = undefined;
    this.labelTooltipConfig = {
      popperOptions: { strategy: 'fixed' },
      tabIndex: 0,
    };
    this.size = 'm';
    this.enableStaticOptions = false;
    this.maxItemsToDisplay = 2;
    this.dropdownWidth = 'auto';
    this.displayValue = undefined;
    this.isDropdownOpen = false;
    this.ariaProps = {};
    this.message = undefined;
    this.messageType = undefined;
    this.maxMessageLength = undefined;
    this.dropdownConfig = {};
    this.locales = {};
    this.showSelectAllText = true;
    this.showSelectAllOption = true;
    this.inputValue = undefined;
    this.maskOptions = undefined;
    this.inputType = 'text';
    this.tooltipConfig = {};
    this.messageInTooltip = false;
    this.scrollSelectedItemIntoView = false;
  }
  onUpdateDisplayValue() {
    if (this.type === 'single' && this.displayValue !== undefined) {
      setTimeout(() => {
        this.checkIfTextOverflows();
      }, 50);
    }
  }
  onUpdateValue() {
    if (this.type === 'multiple' && !Array.isArray(this.value)) {
      throw new Error(MULTIPLE_SELECT_SINGLE_VALUE_ERROR);
    }
    // Every time this.value changes the text in the anchor is changed.
    this.renderedText = '';
    this.emittedValue = this.value;
    // We filter the whole list passed to the component, not just the renderedList,
    // because we can select items programatically that are not currently visible
    if (this.type === 'multiple') {
      this.checkListAgainstValueMultiple();
    }
    else {
      this.checkListAgainstValueSingle();
    }
    if (this.isTextSelect) {
      if (this.truncate) {
        this.checkTruncationInTextSelect();
      }
    }
    else {
      requestAnimationFrame(() => {
        this.checkIfTextOverflows();
      });
    }
  }
  onUpdateEmittedValue() {
    // Every time this.emittedValue is changed, we emit it, except when it is equal to this.value. The user will change
    // the value of the component on his side and this.onUpdateValue is triggered.
    if (lodash.isEqual(this.value, this.emittedValue))
      return;
    this.value = this.type === 'multiple' ? [...this.emittedValue] : this.emittedValue;
    this.wppChange.emit({
      value: this.value,
      selectedItems: this.getSelectedItems(),
      ...(this.name !== undefined && { name: this.name }),
      ...(this.type === 'combined'
        ? { inputValue: this.inputValue || '' }
        : this.shouldShowSearch && { inputValue: this.searchText }),
    });
  }
  onUpdateList() {
    // When "enableStaticOptions=true", only the initial list is taken into consideration.
    if (this.enableStaticOptions)
      return;
    this.renderedText = '';
    if (this.type === 'multiple') {
      this.onUpdateListMultiple();
    }
    else {
      this.onUpdateListSingle();
    }
    // Every time "this.list" changes, we check if we can still render search input.
    this.setShouldShowSearch();
  }
  onUpdateSearchText() {
    if (this.searchText === '') {
      this.internalList?.forEach((listItem) => {
        listItem.highlight = '';
        listItem.hidden = false;
      });
      setTimeout(() => this.updateScrollState(), 0);
      return;
    }
    // When search changes, we also set "highlight=this.searchText" in order to
    // highlight characters in each label.
    const searchTextLowerCase = this.searchText.toLowerCase().trim();
    this.internalList?.forEach((listItem) => {
      listItem.highlight = this.searchText;
      listItem.hidden = !listItem.label.toLowerCase().includes(searchTextLowerCase);
    });
    setTimeout(() => this.updateScrollState(), 0);
  }
  onUpdateLoading() {
    if (!this.loading) {
      setTimeout(() => {
        this.updateScrollState();
      }, 50);
    }
  }
  onUpdateMaximumSelectedItems() {
    this.canSelectAll = this.maximumSelectedItems ? false : true;
    if (this.maximumSelectedItems) {
      if (this.checkedItems === this.maximumSelectedItems) {
        this.hasReachedLimit = false;
        this.disableOtherElements();
        this.setRenderedTextMultiple();
        return;
      }
      else if (this.checkedItems > this.maximumSelectedItems) {
        this.hasReachedLimit = false;
        const values = this.value.slice(0, this.maximumSelectedItems);
        this.emittedValue = values;
        return;
      }
    }
    this.enablePreviousElements();
    this.setRenderedTextMultiple();
  }
  onUpdateMessage() {
    this.checkMessageInTooltip();
  }
  /**
   * Sets focus on the select and opens the dropdown.
   */
  async setFocus() {
    this.handleClick(true);
  }
  componentWillLoad() {
    this.versionToCompare = version.slice(1).split('-').join('');
    this.updateSlotData();
    this.checkMessageInTooltip();
    // Specific "componentWillLoad()" behaviour based on type of component.
    if (this.type === 'multiple') {
      if (!Array.isArray(this.value)) {
        throw new Error(MULTIPLE_SELECT_SINGLE_VALUE_ERROR);
      }
      // Search is controlled by the component, so initially all items should have "hidden: false"
      this.internalList = [
        ...this.list.map((item) => ({
          ...item,
          selectable: true,
          multiple: true,
          hidden: false,
          checked: false,
        })),
      ];
      if (this.value?.length > 0) {
        this.checkListAgainstValueMultiple();
      }
      else {
        this.canClearAll = false;
        this.canSelectAll = true;
      }
    }
    else {
      this.internalList = [
        ...this.list.map((listItem) => ({ ...listItem, hidden: false, checked: false })),
      ];
      if (this.value === undefined)
        return;
      this.checkListAgainstValueSingle();
    }
  }
  componentDidLoad() {
    this.themeSubscription.start();
    setTimeout(() => {
      if (this.displayValue === undefined) {
        this.createTippyInstance();
      }
      if (this.anchorRef &&
        this.autoFocus &&
        document.activeElement?.tagName.toLowerCase() !== transformToVersionedTag(`${this.LIB_COMPONENTS_PREFIX}select`)) {
        // If multiple select elements on a page have the "this.autoFocus=true" property,
        // we should open only the first select with this property.
        this.handleClick(true);
      }
      if (!this.isTextSelect) {
        this.resizeObserver = new ResizeObserver(this.checkIfTextOverflows);
        if (this.resizeObserver && this.anchorRef) {
          this.resizeObserver.observe(this.anchorRef);
        }
      }
      else {
        if (this.truncate) {
          this.checkTruncationInTextSelect();
        }
      }
    });
  }
  connectedCallback() {
    this.themeSubscription.start();
    // Reinitialize tippy and mutation observer if disconnectedCallback was called and
    // the same instance of component was deattached and attached to DOM again
    if (this.tippyInstance?.state.isDestroyed) {
      this.createTippyInstance();
    }
  }
  disconnectedCallback() {
    this.themeSubscription.stop();
    if (this.tippyInstance) {
      this.tippyInstance.destroy();
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  }
  get _locales() {
    return mergeLocales(LOCALES_DEFAULTS, this.locales);
  }
  get filteredPinnedItems() {
    if (!this.searchText)
      return this.pinnedItems;
    const searchTextLowerCase = this.searchText.toLowerCase().trim();
    return this.pinnedItems.filter(item => item.label.toLowerCase().includes(searchTextLowerCase));
  }
  get visibleItems() {
    return this.internalList?.filter(item => !item.hidden) ?? [];
  }
  get canClearVisible() {
    return this.visibleItems.some(item => item.checked && !item.disabled);
  }
  get isSelectAllChecked() {
    const selectableVisible = this.visibleItems.filter(item => !item.disabled);
    return selectableVisible.length > 0 && selectableVisible.every(item => item.checked);
  }
  get isSelectAllIndeterminate() {
    const visible = this.visibleItems;
    const selectableVisible = visible.filter(item => !item.disabled);
    const checkedSelectable = selectableVisible.filter(item => item.checked);
    const hasCheckedDisabled = visible.some(item => item.disabled && item.checked);
    if (selectableVisible.length === 0)
      return hasCheckedDisabled;
    return ((checkedSelectable.length > 0 && checkedSelectable.length < selectableVisible.length) ||
      (checkedSelectable.length === 0 && hasCheckedDisabled));
  }
  get selectAllCount() {
    return this.visibleItems.filter(item => !item.disabled).length;
  }
  get isSelectAllDisabled() {
    return this.selectAllCount === 0;
  }
  render() {
    if (this.type === 'single' && !this.isTextSelect) {
      return renderSingleSelect.call(this, true, this.size, this.isRenderMessageInTooltip);
    }
    if (this.type === 'multiple') {
      return renderMultipleSelect.call(this);
    }
    if (this.isTextSelect) {
      return renderTextSelect.call(this);
    }
    return renderCombinedSelect.call(this);
  }
  static get registryIs() { return "wpp-select-v4-8-0"; }
  get host() { return this; }
  static get watchers() { return {
    "displayValue": ["onUpdateDisplayValue"],
    "value": ["onUpdateValue"],
    "emittedValue": ["onUpdateEmittedValue"],
    "list": ["onUpdateList"],
    "searchText": ["onUpdateSearchText"],
    "loading": ["onUpdateLoading"],
    "maximumSelectedItems": ["onUpdateMaximumSelectedItems"],
    "messageInTooltip": ["onUpdateMessage"],
    "message": ["onUpdateMessage"],
    "messageType": ["onUpdateMessage"]
  }; }
  static get style() { return wppSelectCss; }
}, [1, "wpp-select", "wpp-select-v4-8-0", {
    "consistentSearch": [4, "consistent-search"],
    "value": [1032],
    "list": [16],
    "type": [513],
    "isTextSelect": [4, "is-text-select"],
    "withSearch": [520, "with-search"],
    "disabled": [516],
    "required": [516],
    "autoFocus": [516, "auto-focus"],
    "loading": [4],
    "withFolder": [516, "with-folder"],
    "truncate": [4],
    "maximumSelectedItems": [2, "maximum-selected-items"],
    "getItemKey": [16],
    "placeholder": [1],
    "name": [1],
    "labelConfig": [1040],
    "labelTooltipConfig": [16],
    "size": [1],
    "enableStaticOptions": [4, "enable-static-options"],
    "maxItemsToDisplay": [2, "max-items-to-display"],
    "dropdownWidth": [1, "dropdown-width"],
    "displayValue": [1025, "display-value"],
    "isDropdownOpen": [4, "is-dropdown-open"],
    "ariaProps": [16],
    "message": [1],
    "messageType": [1, "message-type"],
    "maxMessageLength": [2, "max-message-length"],
    "dropdownConfig": [1040],
    "locales": [16],
    "showSelectAllText": [4, "show-select-all-text"],
    "showSelectAllOption": [4, "show-select-all-option"],
    "inputValue": [1025, "input-value"],
    "maskOptions": [16],
    "inputType": [1, "input-type"],
    "tooltipConfig": [1040],
    "messageInTooltip": [4, "message-in-tooltip"],
    "scrollSelectedItemIntoView": [516, "scroll-selected-item-into-view"],
    "isOpen": [32],
    "searchText": [32],
    "internalList": [32],
    "renderedText": [32],
    "emittedValue": [32],
    "hasIconStartSlot": [32],
    "anchorButton": [32],
    "shouldShowSearch": [32],
    "focusType": [32],
    "isLabelHovered": [32],
    "isRenderMessageInTooltip": [32],
    "isDarkTheme": [32],
    "withScroll": [32],
    "checkedItems": [32],
    "disabledItems": [32],
    "textOverflows": [32],
    "pinnedItems": [32],
    "isContainerFocused": [32],
    "shouldTruncate": [32],
    "setFocus": [64]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wpp-select-v4-8-0", "wpp-action-button-v4-8-0", "wpp-checkbox-v4-8-0", "wpp-divider-v4-8-0", "wpp-icon-chevron-v4-8-0", "wpp-icon-cross-v4-8-0", "wpp-icon-dash-v4-8-0", "wpp-icon-error-v4-8-0", "wpp-icon-info-message-v4-8-0", "wpp-icon-search-v4-8-0", "wpp-icon-success-v4-8-0", "wpp-icon-tick-v4-8-0", "wpp-icon-warning-v4-8-0", "wpp-inline-message-v4-8-0", "wpp-input-v4-8-0", "wpp-internal-label-v4-8-0", "wpp-internal-tooltip-v4-8-0", "wpp-label-v4-8-0", "wpp-list-item-v4-8-0", "wpp-spinner-v4-8-0", "wpp-tooltip-v4-8-0", "wpp-typography-v4-8-0"];
  components.forEach(tagName => { switch (tagName) {
    case "wpp-select-v4-8-0":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WppSelect);
      }
      break;
    case "wpp-action-button-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$l();
      }
      break;
    case "wpp-checkbox-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$k();
      }
      break;
    case "wpp-divider-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$j();
      }
      break;
    case "wpp-icon-chevron-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$i();
      }
      break;
    case "wpp-icon-cross-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$h();
      }
      break;
    case "wpp-icon-dash-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$g();
      }
      break;
    case "wpp-icon-error-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$f();
      }
      break;
    case "wpp-icon-info-message-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$e();
      }
      break;
    case "wpp-icon-search-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$d();
      }
      break;
    case "wpp-icon-success-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$c();
      }
      break;
    case "wpp-icon-tick-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$b();
      }
      break;
    case "wpp-icon-warning-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$a();
      }
      break;
    case "wpp-inline-message-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$9();
      }
      break;
    case "wpp-input-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$8();
      }
      break;
    case "wpp-internal-label-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$7();
      }
      break;
    case "wpp-internal-tooltip-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$6();
      }
      break;
    case "wpp-label-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$5();
      }
      break;
    case "wpp-list-item-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$4();
      }
      break;
    case "wpp-spinner-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$3();
      }
      break;
    case "wpp-tooltip-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$2();
      }
      break;
    case "wpp-typography-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$1();
      }
      break;
  } });
}

export { WppSelect as W, defineCustomElement as d };
