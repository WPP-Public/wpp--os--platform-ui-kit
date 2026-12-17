import { Fragment, h, Host } from '@stencil/core';
import { FOCUS_TYPE } from '../../types/common';
import { debounce, mergeLocales } from '../../utils/utils';
import { LOCALES_DEFAULTS } from './const';
import { containsLink, loadInlineLexer, toMessageNodes, toPlainText, truncateNodes, } from './markdown';
import { themeSubscriptionController } from '../../utils/subscribe-to-theme';
/**
 * @part message-block - Wrapper around the icon and message.
 *
 * @part message-icon - message icon element
 * @part message-block - message block element
 * @part message - message element
 * @part wrapper - component wrapper element
 * @part tooltip - tooltip wrapper content
 * @part link - a link written in the message with `withMarkdown`
 */
export class WppInlineMessage {
  constructor() {
    this.themeSubscription = themeSubscriptionController(() => this.host);
    this.getMessage = () => {
      const nodes = this.messageNodes;
      if (this.hasLink) {
        this.isTruncated = false;
        return nodes;
      }
      if (this.showTooltipFrom === 'auto' || this.isCompact)
        return nodes;
      this.isTruncated = this.plainMessage.length > this.showTooltipFrom;
      return this.isTruncated ? [...truncateNodes(nodes, this.showTooltipFrom), { type: 'text', text: ' ...' }] : nodes;
    };
    this.onBlur = () => {
      this.focusType = FOCUS_TYPE.NONE;
    };
    this.onMouseDown = () => {
      this.focusType = FOCUS_TYPE.MOUSE;
    };
    this.onKeyUp = (event) => {
      if (event.key === 'Tab' && this.host.shadowRoot?.activeElement === this.messageRef)
        this.focusType = FOCUS_TYPE.TAB;
    };
    this.inlineMessageWrapperCssClasses = () => ({
      'inline-message-wrapper': true,
      [`size-${this.size}`]: true,
      [`${this.type}-message`]: !!this.type,
    });
    this.messageBlockCssClasses = () => ({
      'message-block': true,
      truncated: this.isTruncated,
      'tab-focus': this.focusType === FOCUS_TYPE.TAB,
      'tooltip-maxlength-auto': this.showTooltipFrom === 'auto' && !this.hasLink,
    });
    this.hostCssClasses = () => ({
      'wpp-inline-message': true,
      [`wpp-${this.type}`]: !!this.type,
      [`wpp-size-${this.size}`]: true,
      'wpp-compact': this.isCompact,
      'wpp-has-link': this.hasLink,
    });
    this.messageCssClasses = () => ({
      message: true,
      'tab-focus': this.focusType === FOCUS_TYPE.TAB,
    });
    this.titleCssClasses = () => ({
      title: true,
    });
    this.getMessageTypesIcons = () => {
      if (this.type === 'warning')
        return h("wpp-icon-warning-v4-8-0", { class: "left-icon", part: "message-icon", role: "presentation" });
      if (this.type === 'error')
        return h("wpp-icon-error-v4-8-0", { class: "left-icon", part: "message-icon", role: "presentation" });
      if (this.type === 'information')
        return (h("wpp-icon-info-message-v4-8-0", { color: "var(--wpp-grey-color-700)", class: "left-icon", part: "message-icon", role: "presentation" }));
      if (this.type === 'success')
        return h("wpp-icon-success-v4-8-0", { class: "left-icon", part: "message-icon", role: "presentation" });
      return null;
    };
    this.handleClickClose = () => {
      const wrapper = this.host.shadowRoot?.querySelector('[part="wrapper"]');
      if (wrapper) {
        const wrapperEl = wrapper;
        wrapperEl.style.display = 'none';
      }
      this.wppClickCloseBtn.emit();
    };
    this.handleClickActionBtn = () => {
      this.wppClickActionBtn.emit();
    };
    this.createLinkClickHandler = (path, label) => (event) => {
      if (this.nativeLink)
        return;
      event.preventDefault();
      this.wppClickLink.emit({ path, label });
    };
    this.renderNodes = (nodes) => nodes.map(node => {
      if (node.type === 'text')
        return node.text;
      if (node.type === 'strong')
        return h("strong", null, this.renderNodes(node.children));
      if (node.type === 'em')
        return h("em", null, this.renderNodes(node.children));
      return (h("a", { class: "link", part: "link", href: node.href, onClick: this.createLinkClickHandler(node.href, toPlainText(node.children)) }, this.renderNodes(node.children)));
    });
    // A message cut to `showTooltipFrom` characters only shows the rest in its tooltip, which assistive tech
    // cannot reach from inside this shadow root, so the full text stays in the accessibility tree instead.
    this.renderMessageText = (message) => toPlainText(message) === this.plainMessage ? (this.renderNodes(message)) : (h(Fragment, null, h("span", { "aria-hidden": "true" }, this.renderNodes(message)), h("span", { class: "sr-only" }, this.plainMessage)));
    this.renderContent = () => {
      const message = this.getMessage();
      return this.size === 'l' ? (h("div", { class: "container", part: "container" }, h("div", { class: "container-content" }, this.getMessageTypesIcons(), h("div", { class: "content-wrapper" }, this.titleText && (h("wpp-typography-v4-8-0", { class: this.titleCssClasses(), tag: "h4", type: "m-strong", part: "title" }, this.titleText)), h("div", { class: "container-body" }, this.isTruncated ? (h("wpp-tooltip-v4-8-0", { class: "tooltip", text: this.plainMessage, config: { placement: 'bottom', triggerTarget: this.messageRef, ...this.tooltipConfig }, part: "tooltip" }, h("span", { ref: ref => (this.messageRef = ref), class: this.messageCssClasses(), tabIndex: 0, part: "message", onBlur: this.onBlur }, this.renderMessageText(message)))) : (h("span", { class: "message", part: "message" }, this.renderMessageText(message)))))), this.actionBtnText || !this.hideCloseBtn ? (h("div", { class: "container-actions" }, this.actionBtnText?.length > 0 && (h("wpp-action-button-v4-8-0", { part: "action-btn", class: "action-btn", variant: "secondary", onClick: this.handleClickActionBtn }, this.actionBtnText)), !this.hideCloseBtn && (h("wpp-action-button-v4-8-0", { class: "close-btn", ariaProps: { label: this._locales.close }, variant: "secondary", onClick: this.handleClickClose }, h("wpp-icon-cross-v4-8-0", { color: "var(--ab-secondary-icon-color)", size: "m" }))))) : null)) : this.isTruncated ? (h("wpp-tooltip-v4-8-0", { text: this.plainMessage, config: { placement: 'bottom', ...this.tooltipConfig }, part: "tooltip" }, h("div", { class: this.messageBlockCssClasses(), part: "message-block", ref: ref => (this.messageRef = ref), onBlur: this.onBlur, tabIndex: 0 }, this.getMessageTypesIcons(), h("span", { class: "message", part: "message" }, this.renderMessageText(message))))) : (h("div", { class: this.messageBlockCssClasses(), part: "message-block" }, this.getMessageTypesIcons(), h("span", { class: "message", part: "message" }, this.renderMessageText(message))));
    };
    this.getExportParts = () => {
      let defaultParts = 'wrapper, message-icon, message';
      if (this.size === 'l') {
        this.isTruncated ? (defaultParts += ',tooltip') : (defaultParts += '');
        defaultParts += ', container, title, action-btn';
      }
      else {
        this.isTruncated ? (defaultParts += ',tooltip, message-block') : (defaultParts += ', message-block');
      }
      return defaultParts;
    };
    this.isTruncated = false;
    this.focusType = undefined;
    this.inlineLexer = undefined;
    this.titleText = '';
    this.actionBtnText = '';
    this.message = '';
    this.type = undefined;
    this.size = 's';
    this.tooltipConfig = {};
    this.showTooltipFrom = 'auto';
    this.hideCloseBtn = false;
    this.isCompact = false;
    this.withMarkdown = false;
    this.nativeLink = false;
    this.locales = {};
  }
  async componentWillLoad() {
    await this.loadMarkdown();
  }
  componentDidLoad() {
    this.setupResizeObserver();
    this.queueTruncationCheck();
  }
  componentDidRender() {
    // Keep the observer on the live message node: rendering the truncated branch replaces it, and
    // an observer left on the detached node would never report a later width change.
    this.observeMessageEl();
  }
  // A message that changes after mount is a different string in the same box, so the previous
  // measurement no longer holds. Without this the field can render visibly clipped text with no
  // tooltip and no tab stop, leaving the full message unreachable by keyboard (WCAG 2.1.1).
  onMessageChange() {
    this.queueTruncationCheck();
  }
  async onWithMarkdownChange() {
    await this.loadMarkdown();
    this.queueTruncationCheck();
  }
  connectedCallback() {
    this.themeSubscription.start();
  }
  disconnectedCallback() {
    this.themeSubscription.stop();
    if (this.resizeObserver)
      this.resizeObserver.disconnect();
    if (this.truncationFrame !== undefined)
      cancelAnimationFrame(this.truncationFrame);
    this.observedMessageEl = undefined;
  }
  get _locales() {
    return mergeLocales(LOCALES_DEFAULTS, this.locales);
  }
  // A parser that fails to load leaves the message as plain text.
  async loadMarkdown() {
    if (!this.withMarkdown || this.inlineLexer)
      return;
    try {
      this.inlineLexer = await loadInlineLexer();
    }
    catch {
      this.inlineLexer = undefined;
    }
  }
  get messageNodes() {
    const lexer = this.inlineLexer;
    if (!this.withMarkdown || !lexer)
      return [{ type: 'text', text: this.message }];
    if (this.parsedMessage?.source !== this.message || this.parsedMessage.lexer !== lexer) {
      this.parsedMessage = { source: this.message, lexer, nodes: toMessageNodes(lexer(this.message)) };
    }
    return this.parsedMessage.nodes;
  }
  get plainMessage() {
    return toPlainText(this.messageNodes);
  }
  get hasLink() {
    return containsLink(this.messageNodes);
  }
  setupResizeObserver() {
    this.resizeObserver = new ResizeObserver(debounce(() => {
      this.checkTruncation();
    }, 50));
    if (this.resizeObserver)
      this.resizeObserver.observe(this.host);
    this.observeMessageEl();
  }
  // The host can keep its size while the message box inside it does not (a longer string, a font
  // finishing loading), so measure the message element itself as well as the host.
  observeMessageEl() {
    const messageEl = this.host?.shadowRoot?.querySelector('.message');
    if (!this.resizeObserver || !messageEl || messageEl === this.observedMessageEl)
      return;
    if (this.observedMessageEl)
      this.resizeObserver.unobserve(this.observedMessageEl);
    this.observedMessageEl = messageEl;
    this.resizeObserver.observe(messageEl);
  }
  // Widths are only meaningful after layout, so defer a frame rather than reading mid-render.
  queueTruncationCheck() {
    if (this.truncationFrame !== undefined)
      cancelAnimationFrame(this.truncationFrame);
    this.truncationFrame = requestAnimationFrame(() => {
      this.truncationFrame = undefined;
      this.checkTruncation();
    });
  }
  checkTruncation() {
    const messageSpan = this.host?.shadowRoot?.querySelector('.message');
    if (!messageSpan)
      return;
    if (this.hasLink) {
      this.isTruncated = false;
      return;
    }
    // The compact message is clamped to two lines, so it overflows vertically rather than horizontally.
    this.isTruncated = this.isCompact
      ? messageSpan.clientHeight < messageSpan.scrollHeight
      : messageSpan.clientWidth < messageSpan.scrollWidth;
  }
  render() {
    return (h(Host, { class: this.hostCssClasses(), onBlur: this.onBlur, onKeyUp: this.onKeyUp, exportparts: this.getExportParts() }, h("div", { class: this.inlineMessageWrapperCssClasses(), part: "wrapper" }, this.renderContent())));
  }
  static get is() { return "wpp-inline-message"; }
  static get registryIs() { return "wpp-inline-message-v4-8-0"; }
  static get encapsulation() { return "shadow"; }
  static get originalStyleUrls() {
    return {
      "$": ["wpp-inline-message.scss"]
    };
  }
  static get styleUrls() {
    return {
      "$": ["wpp-inline-message.css"]
    };
  }
  static get properties() {
    return {
      "titleText": {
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
          "text": "Defines the title of the component. This prop is available only for inline-messages with size=\"l\"."
        },
        "attribute": "title-text",
        "reflect": false,
        "defaultValue": "''"
      },
      "actionBtnText": {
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
          "text": "Defines the text of the action button. This prop is available only for inline-messages with size=\"l\"."
        },
        "attribute": "action-btn-text",
        "reflect": false,
        "defaultValue": "''"
      },
      "message": {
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
          "text": "Defines the inline message."
        },
        "attribute": "message",
        "reflect": false,
        "defaultValue": "''"
      },
      "type": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "MessageTypes",
          "resolved": "\"error\" | \"information\" | \"success\" | \"warning\"",
          "references": {
            "MessageTypes": {
              "location": "import",
              "path": "../../types/common",
              "id": "src/types/common.ts::MessageTypes"
            }
          }
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Defines the inline message style based on the available types."
        },
        "attribute": "type",
        "reflect": false
      },
      "size": {
        "type": "string",
        "mutable": false,
        "complexType": {
          "original": "'s' | 'm' | 'l'",
          "resolved": "\"l\" | \"m\" | \"s\"",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Defines the inline message size."
        },
        "attribute": "size",
        "reflect": false,
        "defaultValue": "'s'"
      },
      "tooltipConfig": {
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
          "text": "Defines the dropdown configuration. Under the hood dropdown using tippy.js,\nall information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`"
        },
        "defaultValue": "{}"
      },
      "showTooltipFrom": {
        "type": "any",
        "mutable": true,
        "complexType": {
          "original": "number | 'auto'",
          "resolved": "\"auto\" | number",
          "references": {}
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Controls message truncation behavior. When set to a number, limits visible characters to that value.\nWhen set to 'auto' (default), truncates based on input width. In both cases, full message appears in tooltip when truncated.\nIgnored for a `withMarkdown` message that contains a link: that message always wraps, because a link cannot be reached inside a tooltip or once it is cut off."
        },
        "attribute": "show-tooltip-from",
        "reflect": false,
        "defaultValue": "'auto'"
      },
      "hideCloseBtn": {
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
          "text": "If `true`, the close button on the right of the container for the inline-message with size='l' will not be displayed."
        },
        "attribute": "hide-close-btn",
        "reflect": false,
        "defaultValue": "false"
      },
      "isCompact": {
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
              "text": "- This prop is set by other components of the library (e.g. the error state of the Basic Node)."
            }],
          "text": "If `true`, the inline message is rendered in a compact layout: reduced padding, full width,\n`xs-body` typography and a message clamped to a maximum of two lines, with the full message shown in a tooltip when truncated."
        },
        "attribute": "is-compact",
        "reflect": false,
        "defaultValue": "false"
      },
      "withMarkdown": {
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
          "text": "If `true`, `message` is read as markdown and three formats are rendered: `**bold**`, `*italic*` and `[link text](url)`.\nAnything else (inline code, images, HTML, bare URLs) is shown as written. Links only accept `http:`, `https:`, `mailto:` and relative URLs;\nany other link is shown as its text. A message that contains a link always wraps and is never cut short, whatever `showTooltipFrom` is.\nUse it for messages your app writes, not for text that comes from users."
        },
        "attribute": "with-markdown",
        "reflect": false,
        "defaultValue": "false"
      },
      "nativeLink": {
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
          "text": "If the links in a `withMarkdown` message behave as an `a` tag. If the app uses `client side render`, leave as `false` and navigate on `wppClickLink`, and if the app uses `server side render`, change to `true`."
        },
        "attribute": "native-link",
        "reflect": false,
        "defaultValue": "false"
      },
      "locales": {
        "type": "unknown",
        "mutable": false,
        "complexType": {
          "original": "Partial<InlineMessageLocalesType>",
          "resolved": "{ close?: string | undefined; }",
          "references": {
            "Partial": {
              "location": "global",
              "id": "global::Partial"
            },
            "InlineMessageLocalesType": {
              "location": "import",
              "path": "./types",
              "id": "src/components/wpp-inline-message/types.ts::InlineMessageLocalesType"
            }
          }
        },
        "required": false,
        "optional": false,
        "docs": {
          "tags": [],
          "text": "Defines the component locale types."
        },
        "defaultValue": "{}"
      }
    };
  }
  static get states() {
    return {
      "isTruncated": {},
      "focusType": {},
      "inlineLexer": {}
    };
  }
  static get events() {
    return [{
        "method": "wppClickActionBtn",
        "name": "wppClickActionBtn",
        "bubbles": false,
        "cancelable": true,
        "composed": false,
        "docs": {
          "tags": [],
          "text": "Emitted when the action button is clicked. This event is emitted only for the inline-messages with size=\"l\"."
        },
        "complexType": {
          "original": "void",
          "resolved": "void",
          "references": {}
        }
      }, {
        "method": "wppClickCloseBtn",
        "name": "wppClickCloseBtn",
        "bubbles": false,
        "cancelable": true,
        "composed": false,
        "docs": {
          "tags": [],
          "text": "Emitted when the close button is clicked. This event is emitted only for the inline-messages with size=\"l\"."
        },
        "complexType": {
          "original": "void",
          "resolved": "void",
          "references": {}
        }
      }, {
        "method": "wppClickLink",
        "name": "wppClickLink",
        "bubbles": false,
        "cancelable": true,
        "composed": false,
        "docs": {
          "tags": [],
          "text": "Emitted when a link in a `withMarkdown` message is clicked and `nativeLink` is `false`. Returns an object like { path: '/licences', label: 'View licences' }."
        },
        "complexType": {
          "original": "InlineMessageLinkEventDetail",
          "resolved": "InlineMessageLinkEventDetail",
          "references": {
            "InlineMessageLinkEventDetail": {
              "location": "import",
              "path": "./types",
              "id": "src/components/wpp-inline-message/types.ts::InlineMessageLinkEventDetail"
            }
          }
        }
      }];
  }
  static get elementRef() { return "host"; }
  static get watchers() {
    return [{
        "propName": "message",
        "methodName": "onMessageChange"
      }, {
        "propName": "showTooltipFrom",
        "methodName": "onMessageChange"
      }, {
        "propName": "withMarkdown",
        "methodName": "onWithMarkdownChange"
      }];
  }
}
