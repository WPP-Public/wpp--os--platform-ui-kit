import { proxyCustomElement, HTMLElement, h, Host } from '@stencil/core/internal/client';
import { c as isEqual_1, m as menuListConfig } from './menuListConfig.js';
import { Z as Z_INDEX } from './consts.js';
import { x as getHighestContainerInDOM, G as isWppElement } from './utils.js';
import { g as getDeepActiveElement } from './dialog-focus.js';
import { t as themeSubscriptionController } from './subscribe-to-theme.js';
import { t as themeObserver } from './theme-observer.js';
import { d as defineCustomElement$3 } from './wpp-icon-error2.js';
import { d as defineCustomElement$2 } from './wpp-icon-warning2.js';
import { d as defineCustomElement$1 } from './wpp-internal-tooltip2.js';

const ARROW_COLORS = {
  dark: 'var(--wpp-text-color-info)',
  light: 'var(--wpp-grey-color-000)',
  error: 'var(--wpp-danger-color-200)',
  warning: 'var(--wpp-warning-color-200)',
};

const defaultTooltipConfig = {
  placement: 'top',
  offset: [0, 7.2],
  trigger: 'mouseenter focus',
  zIndex: Z_INDEX.TOOLTIP,
  popperOptions: {
    modifiers: [
      {
        name: 'arrow',
        options: {
          padding: 0,
        },
      },
    ],
  },
  appendTo: () => getHighestContainerInDOM(),
};

const wppTooltipCss = ":host{display:-ms-inline-flexbox;display:inline-flex;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content}:host .anchor{display:-ms-inline-flexbox;display:inline-flex;max-width:100%}:host .content-wrapper.hidden{position:absolute;display:none}:host .tooltip-custom-content{width:100%;background-color:var(--wpp-text-color-info);padding:6px 8px;border-radius:var(--wpp-border-radius-s);overflow-wrap:break-word}:host .tooltip-custom-content.light{-webkit-box-shadow:var(--wpp-box-shadow-m);box-shadow:var(--wpp-box-shadow-m);background-color:var(--wpp-grey-color-000)}";

const WppTooltip = /*@__PURE__*/ proxyCustomElement(class WppTooltip extends HTMLElement {
  constructor() {
    super();
    this.__registerHost();
    this.__attachShadow();
    // What this tooltip added to its trigger's description, so it replaces only that and keeps one set by anyone else.
    this.ownDescription = '';
    this.themeSubscription = themeSubscriptionController(() => (this.config.allowHTML ? this.customContentEl : this.contentEl), () => this.updateTippyProps({ arrow: this.arrowSVG() }));
    this.handleSlotChange = () => {
      this.anchorRef = this.slotRef?.assignedElements()[0];
    };
    /**
     * Focus only shows the tooltip to keyboard users, the same way `:focus-visible` paints a ring. Otherwise a popover
     * closed with the pointer would pop it when it hands the focus back to its trigger, although the pointer is elsewhere.
     */
    this.isFocusedWithPointer = (anchor) => {
      if (!anchor?.matches(':focus-within') || anchor.matches(':hover'))
        return false;
      return !getDeepActiveElement()?.matches(':focus-visible');
    };
    this.getArrowBgColor = () => {
      const isDarkTheme = themeObserver.getThemeAttribute() === 'dark';
      if (isDarkTheme && !this.warning && !this.error) {
        return 'var(--wpp-grey-color-200)';
      }
      const currColor = this.error ? 'error' : this.warning ? 'warning' : this.theme;
      return ARROW_COLORS[currColor];
    };
    this.hostCssClasses = () => ({
      'wpp-tooltip': true,
    });
    this.contentWrapperCssClasses = () => ({
      'content-wrapper': true,
      hidden: this.hidden || this.disabled,
    });
    this.hidden = true;
    this.style = {};
    this.disabled = false;
    this.header = undefined;
    this.text = undefined;
    this.value = undefined;
    this.error = false;
    this.warning = false;
    this.wordBreak = 'break-word';
    this.theme = 'dark';
    this.config = {};
    this.externalClass = '';
    this.dropdownWidth = 'auto';
    this.ariaProps = {};
    this.anchorTabIndex = 0;
  }
  updateConfig(newConfig, oldConfig) {
    if (!isEqual_1(newConfig, oldConfig)) {
      this.tippyInstance?.setProps(newConfig);
    }
  }
  updateTheme() {
    this.updateTippyProps({ arrow: this.arrowSVG() });
  }
  textChanged(newText, oldText) {
    if (newText !== oldText && this.contentEl) {
      const contentEl = this.contentEl;
      contentEl.text = newText;
      requestAnimationFrame(() => {
        this.tippyInstance?.setProps({
          placement: this.config.placement || 'top',
        });
        this.tippyInstance?.popperInstance?.update();
      });
    }
  }
  updateAnchorDescription() {
    this.describeAnchor();
  }
  handleDisabledChange(newDisabled) {
    if (newDisabled) {
      clearTimeout(this.creationTimer);
      this.creationTimer = undefined;
      if (this.tippyInstance) {
        this.tippyInstance.destroy();
        this.tippyInstance = undefined;
      }
      this.describeAnchor();
    }
    else if (this.host.isConnected) {
      this.createTippyInstance();
    }
  }
  componentDidLoad() {
    this.themeSubscription.start();
    this.handleSlotChange();
    const hostElement = this.host;
    this.creationTimer = setTimeout(() => {
      if (hostElement.isConnected) {
        this.creationTimer = undefined;
        this.createTippyInstance();
      }
    }, 0);
    if (this.config.allowHTML) {
      const content = hostElement.querySelector('[slot="tooltip-content"]');
      if (content && this.customContentEl) {
        this.customContentEl.appendChild(content);
      }
    }
  }
  disconnectedCallback() {
    this.themeSubscription.stop();
    clearTimeout(this.creationTimer);
    this.creationTimer = undefined;
    if (this.tippyInstance) {
      this.tippyInstance.destroy();
      this.tippyInstance = undefined;
    }
  }
  connectedCallback() {
    this.themeSubscription.start();
    if (this.tippyInstance && !this.tippyInstance.state?.isDestroyed) {
      this.tippyInstance.setProps({
        arrow: this.arrowSVG(),
      });
    }
    if (!this.tippyInstance || this.tippyInstance.state?.isDestroyed) {
      this.createTippyInstance();
    }
  }
  updateTippyProps(props) {
    this.tippyInstance?.setProps({ ...props });
    this.tippyInstance?.popperInstance?.update();
  }
  arrowSVG() {
    const arrowSVG = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    arrowSVG.setAttribute('width', '8');
    arrowSVG.setAttribute('height', '4');
    const arrowPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arrowPath.setAttribute('fill', this.getArrowBgColor());
    arrowPath.setAttribute('fill-rule', 'evenodd');
    arrowPath.setAttribute('clip-rule', 'evenodd');
    arrowPath.setAttribute('d', 'M3.29289 0.707106C3.68342 0.316582 4.31658 0.316583 4.70711 0.707107L8 4L0 4L3.29289 0.707106Z');
    arrowSVG.appendChild(arrowPath);
    return arrowSVG;
  }
  createTippyInstance() {
    if (!this.host.isConnected || this.disabled || (this.tippyInstance && !this.tippyInstance.state.isDestroyed)) {
      return;
    }
    const config = this.config;
    const content = config.allowHTML ? this.customContentEl : this.contentEl;
    if (this.anchorRef && content) {
      this.tippyInstance = menuListConfig({
        anchor: this.anchorRef,
        content,
        triggerElementWidth: false,
        arrow: this.arrowSVG(),
        hideOnEsc: true,
        aria: {
          expanded: undefined,
        },
        ...defaultTooltipConfig,
        ...config,
        // Duration and Delay are not configurable,
        duration: [150, 100],
        delay: [500, 30],
        onTrigger: (instance, event) => {
          // A dev re-rendering the trigger's `ariaProps` replaces the description, so it is put back on every trigger
          this.describeAnchor();
          config.onTrigger?.(instance, event);
        },
        onShow: (instance) => {
          if (this.isFocusedWithPointer(instance.reference))
            return false;
          if (this.dropdownWidth !== 'auto') {
            instance.popper.style.width = this.dropdownWidth;
            instance.popper.style.maxWidth = this.dropdownWidth;
          }
          else {
            instance.popper.style.maxWidth = '350px';
          }
          if (config.onShow) {
            return config.onShow(instance);
          }
        },
        popperOptions: {
          strategy: 'fixed',
          ...(config.popperOptions || {}),
          modifiers: [
            {
              name: 'autoUpdate',
              enabled: true,
            },
            ...(config.popperOptions?.modifiers || []),
          ],
        },
      });
      this.hidden = false;
      this.describeAnchor();
    }
  }
  /**
   * The trigger carries the tooltip's words as its description from the start, after any description it already has, so
   * a screen reader reads them as focus lands rather than after the show delay. It is a string rather than an
   * `aria-describedby` to the popup: the popup only exists while it is shown, and an id never resolves from the control
   * inside a `wpp-*` trigger's shadow root.
   */
  describeAnchor() {
    const anchor = this.anchorRef;
    if (!anchor)
      return;
    const text = this.tippyInstance && !this.disabled ? this.getDescription() : '';
    const current = (isWppElement(anchor) ? anchor.ariaProps?.description : anchor.getAttribute('aria-description')) ?? '';
    const others = this.ownDescription && current.endsWith(this.ownDescription)
      ? current.slice(0, -this.ownDescription.length).trim()
      : current;
    // Not added again when the trigger already says it (a select describes itself with its tooltip message)
    const own = others.includes(text) ? '' : text;
    const description = [others, own].filter(Boolean).join(' ');
    this.ownDescription = own;
    if (isWppElement(anchor)) {
      const { description: _previous, ...ariaProps } = anchor.ariaProps ?? {};
      anchor.ariaProps = description ? { ...ariaProps, description } : ariaProps;
    }
    else if (description) {
      anchor.setAttribute('aria-description', description);
    }
    else {
      anchor.removeAttribute('aria-description');
    }
  }
  getDescription() {
    const text = this.config.allowHTML
      ? this.customContentEl?.textContent
      : [this.header, this.text, this.value].filter(Boolean).join(' ');
    return (text ?? '').replace(/\s+/g, ' ').trim();
  }
  render() {
    // Use ariaProps.role if provided; otherwise for elements with aria-label,
    // use 'img' role for non-interactive content (per ARIA specs, aria-label
    // is not well-supported on a div without a valid role)
    const hasAriaLabel = Boolean(this.ariaProps?.label);
    const anchorRole = this.ariaProps?.role ?? (hasAriaLabel ? 'img' : undefined);
    const config = this.config;
    return (h(Host, { class: this.hostCssClasses(), role: "presentation" }, h("div", { "aria-label": this.ariaProps?.label, role: anchorRole, part: "anchor", class: "anchor", ...(this.anchorTabIndex ? { tabIndex: this.anchorTabIndex } : {}) }, h("slot", { part: "inner", ref: (slotRef) => (this.slotRef = slotRef), onSlotchange: this.handleSlotChange })), h("div", { class: this.contentWrapperCssClasses() }, !config.allowHTML ? (h("wpp-internal-tooltip-v4-8-0", { cssStyle: this.style, ref: contentEl => (this.contentEl = contentEl), header: this.header, text: this.text, value: this.value, error: this.error, wordBreak: this.wordBreak, warning: this.warning, theme: this.theme, externalClass: this.externalClass, ariaProp: this.ariaProps })) : (h("div", { ref: customContentEl => (this.customContentEl = customContentEl), class: `tooltip-custom-content ${this.theme}`, id: this.ariaProps?.describedby })))));
  }
  static get registryIs() { return "wpp-tooltip-v4-8-0"; }
  get host() { return this; }
  static get watchers() { return {
    "config": ["updateConfig"],
    "theme": ["updateTheme"],
    "error": ["updateTheme"],
    "warning": ["updateTheme"],
    "text": ["textChanged", "updateAnchorDescription"],
    "header": ["updateAnchorDescription"],
    "value": ["updateAnchorDescription"],
    "disabled": ["handleDisabledChange"]
  }; }
  static get style() { return wppTooltipCss; }
}, [1, "wpp-tooltip", "wpp-tooltip-v4-8-0", {
    "disabled": [4],
    "header": [1],
    "text": [1],
    "value": [1],
    "error": [4],
    "warning": [4],
    "wordBreak": [1, "word-break"],
    "theme": [1],
    "config": [1040],
    "externalClass": [1, "external-class"],
    "dropdownWidth": [513, "dropdown-width"],
    "ariaProps": [16],
    "anchorTabIndex": [2, "anchor-tab-index"],
    "hidden": [32],
    "style": [32]
  }]);
function defineCustomElement() {
  if (typeof customElements === "undefined") {
    return;
  }
  const components = ["wpp-tooltip-v4-8-0", "wpp-icon-error-v4-8-0", "wpp-icon-warning-v4-8-0", "wpp-internal-tooltip-v4-8-0"];
  components.forEach(tagName => { switch (tagName) {
    case "wpp-tooltip-v4-8-0":
      if (!customElements.get(tagName)) {
        customElements.define(tagName, WppTooltip);
      }
      break;
    case "wpp-icon-error-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$3();
      }
      break;
    case "wpp-icon-warning-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$2();
      }
      break;
    case "wpp-internal-tooltip-v4-8-0":
      if (!customElements.get(tagName)) {
        defineCustomElement$1();
      }
      break;
  } });
}

export { WppTooltip as W, defineCustomElement as d };
