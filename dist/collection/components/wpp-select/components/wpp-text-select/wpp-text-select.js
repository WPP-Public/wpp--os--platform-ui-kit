import { Fragment, h, Host } from '@stencil/core';
import { FOCUS_TYPE } from '../../../../types/common';
/**
 * @internal
 */
export function renderTextSelect() {
  const renderAnchor = () => (h(Fragment, null, h("wpp-typography-v4-8-0", { id: "select-text", type: "s-body" }, this.renderedText || this.placeholder), h("wpp-icon-chevron-v4-8-0", { class: this.isOpen ? 'isOpen' : '', direction: 'down' })));
  const getAnchorCSSClasses = () => ({
    anchor: true,
    disabled: this.disabled,
    opened: this.isOpen,
    'truncated-text': this.truncate,
    'should-truncate': this.shouldTruncate,
    'tab-focus': this.focusType === FOCUS_TYPE.TAB,
  });
  const getInlineMessage = () => (h(Fragment, null, this.message && (h("wpp-inline-message-v4-8-0", { id: this.messageId, class: "inline-message", showTooltipFrom: this.maxMessageLength, message: this.message, type: this.messageType, tooltipConfig: this.tooltipConfig }))));
  return (h(Host, { class: "wpp-text-select", onKeyUp: this.onKeyUp, "aria-disabled": this.disabled, onFocus: this.onFocus, onBlur: this.onBlur }, h("div", { class: getAnchorCSSClasses(), ref: el => (this.anchorRef = el), tabIndex: this.disabled ? -1 : 0, onClick: () => this.handleClick(), role: this.ariaProps.role || 'combobox', "aria-label": this.ariaProps.label ||
      this.labelConfig?.text ||
      (this.truncate && this.shouldTruncate
        ? `${this._locales.showFullSelectedText}: ${this.renderedText || this.getTriggerLabel()}`
        : this.renderedText || this.getTriggerLabel()), "aria-haspopup": "listbox", "aria-expanded": this.isOpen ? 'true' : 'false', "aria-controls": this.isOpen ? this.listboxId : undefined, "aria-disabled": this.disabled ? 'true' : 'false', "aria-required": this.required ? 'true' : undefined, "aria-invalid": this.messageType === 'error' ? 'true' : undefined, "aria-describedby": this.getMessageDescribedBy(), onKeyDown: this.onKeyDown }, this.truncate && this.shouldTruncate ? (h("wpp-tooltip-v4-8-0", { text: this.renderedText || this.placeholder, config: { placement: 'right' }, class: "tooltip" }, renderAnchor())) : (renderAnchor())), getInlineMessage(), h("div", { class: "wpp-select-portal", onKeyDown: this.onPortalKeyDown, ref: el => (this.portalRef = el) }, h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleStartSentinelFocus }), h("div", { class: "list", id: this.listboxId, role: "listbox", "aria-label": this.getListboxLabel(), "aria-busy": this.loading ? 'true' : undefined }, this.renderList()), this.renderEmptyText(), h("div", { tabindex: "0", class: "wpp-popover-focus-sentinel", onFocus: this.handleEndSentinelFocus }))));
}
