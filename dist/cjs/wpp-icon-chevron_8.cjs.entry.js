'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-7d205426.js');
const WppIcon = require('./WppIcon-0da0cae5.js');
const common = require('./common-ee802540.js');
const utils = require('./utils-a3d5f316.js');
const subscribeToTheme = require('./subscribe-to-theme-f2fa6289.js');
const WrappedSlot = require('./WrappedSlot-1f8b2d26.js');
require('./consts-d8f5ef98.js');
require('./theme-observer-4179316e.js');

const wppIconCss$4 = ":host{display:-ms-inline-flexbox;display:inline-flex;color:var(--wpp-prop-icon-color)}";

const CHEVRON_ICON_PATH = 'M5.20921 7.21967C5.48816 6.92678 5.94042 6.92678 6.21936 7.21967L10 11.1893L13.7806 7.21967C14.0596 6.92678 14.5118 6.92678 14.7908 7.21967C15.0697 7.51256 15.0697 7.98744 14.7908 8.28033L10.5051 12.7803C10.2261 13.0732 9.77387 13.0732 9.49492 12.7803L5.20921 8.28033C4.93026 7.98744 4.93026 7.51256 5.20921 7.21967Z';
const ChevronDirectionTransform = {
  up: 'rotate(180 10 10)',
  right: 'rotate(-90 10 10)',
  down: undefined,
  left: 'rotate(90 10 10)',
};
const WppIconChevron = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.size = 'm';
    this.width = undefined;
    this.height = undefined;
    this.color = 'var(--wpp-icon-color)';
    this.direction = 'right';
  }
  render() {
    return (index.h(WppIcon.WppIcon, { name: "wpp-icon-chevron", width: this.width, height: this.height, size: this.size, color: this.color }, index.h("path", { "fill-rule": "evenodd", "clip-rule": "evenodd", d: CHEVRON_ICON_PATH, fill: "currentColor", transform: ChevronDirectionTransform[this.direction] })));
  }
  static get registryIs() { return "wpp-icon-chevron-v4-8-0"; }
};
WppIconChevron.style = wppIconCss$4;

const wppIconCss$3 = ":host{display:-ms-inline-flexbox;display:inline-flex;color:var(--wpp-prop-icon-color)}";

const WppIconDash = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.size = 'm';
    this.width = undefined;
    this.height = undefined;
    this.color = 'var(--wpp-icon-color)';
  }
  render() {
    return (index.h(WppIcon.WppIcon, { name: "wpp-icon-dash", width: this.width, height: this.height, size: this.size, color: this.color }, index.h("line", { x1: "7", y1: "10", x2: "13", y2: "10", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" })));
  }
  static get registryIs() { return "wpp-icon-dash-v4-8-0"; }
};
WppIconDash.style = wppIconCss$3;

const wppIconCss$2 = ":host{display:-ms-inline-flexbox;display:inline-flex;color:var(--wpp-prop-icon-color)}";

const WppIconInfoMessage = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.size = 'm';
    this.width = undefined;
    this.height = undefined;
    this.color = 'var(--wpp-icon-color)';
  }
  render() {
    return (index.h(WppIcon.WppIcon, { name: "wpp-icon-info-message", width: this.width, height: this.height, size: this.size, color: this.color }, index.h("path", { d: "M13.073 15L12.6891 16.6051C12.5048 17.3763 11.8236 17.935 11.0181 17.9947L10.8748 18H9.12546C8.30655 18 7.59 17.4839 7.34866 16.7385L7.31108 16.6047L6.928 15H13.073ZM10 2C13.3137 2 16 4.59693 16 7.80041C16 9.47737 15.2546 11.0164 13.7961 12.3942C13.7324 12.4544 13.6831 12.5269 13.6512 12.6065L13.6251 12.6883L13.311 14H10.5002V9.49707C10.5002 9.22093 10.2764 8.99707 10.0002 8.99707C9.7241 8.99707 9.50024 9.22093 9.50024 9.49707V14H6.689L6.37626 12.6886C6.34955 12.5766 6.29016 12.4745 6.20516 12.3942C4.8153 11.0819 4.07265 9.62354 4.00507 8.03903L4 7.80041L4.00321 7.60894C4.1077 4.49409 6.75257 2 10 2ZM9.5 6.50238V7.50391C9.5 7.78005 9.72386 8.00391 10 8.00391C10.2761 8.00391 10.5 7.78005 10.5 7.50391V6.50238C10.5 6.22624 10.2761 6.00238 10 6.00238C9.72386 6.00238 9.5 6.22624 9.5 6.50238ZM12.8506 7.44332C12.6553 7.24806 12.3388 7.24806 12.1435 7.44332L11.4353 8.15151C11.2401 8.34677 11.2401 8.66335 11.4353 8.85861C11.6306 9.05388 11.9472 9.05388 12.1424 8.85861L12.8506 8.15043C13.0459 7.95517 13.0459 7.63858 12.8506 7.44332ZM7.8521 7.44332C7.65684 7.24806 7.34026 7.24806 7.145 7.44332C6.94973 7.63858 6.94973 7.95517 7.145 8.15043L7.85318 8.85861C8.04844 9.05388 8.36503 9.05388 8.56029 8.85861C8.75555 8.66335 8.75555 8.34677 8.56029 8.15151L7.8521 7.44332Z", fill: "currentColor" })));
  }
  static get registryIs() { return "wpp-icon-info-message-v4-8-0"; }
};
WppIconInfoMessage.style = wppIconCss$2;

const wppIconCss$1 = ":host{display:-ms-inline-flexbox;display:inline-flex;color:var(--wpp-prop-icon-color)}";

const WppIconSuccess = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.size = 'm';
    this.width = undefined;
    this.height = undefined;
    this.color = 'var(--wpp-success-color-400)';
  }
  render() {
    return (index.h(WppIcon.WppIcon, { name: "wpp-icon-success", width: this.width, height: this.height, size: this.size, color: this.color }, index.h("path", { "fill-rule": "evenodd", "clip-rule": "evenodd", d: "M2 10C2 5.58172 5.58172 2 10 2C14.4183 2 18 5.58172 18 10C18 14.4183 14.4183 18 10 18C5.58172 18 2 14.4183 2 10ZM13.6067 8.89925C13.9742 8.5317 13.9742 7.93578 13.6067 7.56823C13.2391 7.20068 12.6432 7.20068 12.2757 7.56823L9.01961 10.8243L7.72433 9.52901C7.35678 9.16146 6.76086 9.16146 6.39331 9.52901C6.02576 9.89657 6.02576 10.4925 6.39331 10.86L8.35409 12.8208C8.72165 13.1884 9.31757 13.1884 9.68512 12.8208L13.6067 8.89925Z", fill: "currentColor" })));
  }
  static get registryIs() { return "wpp-icon-success-v4-8-0"; }
};
WppIconSuccess.style = wppIconCss$1;

const wppIconCss = ":host{display:-ms-inline-flexbox;display:inline-flex;color:var(--wpp-prop-icon-color)}";

const WppIconTick = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.size = 'm';
    this.width = undefined;
    this.height = undefined;
    this.color = 'var(--wpp-icon-color)';
  }
  render() {
    return (index.h(WppIcon.WppIcon, { name: "wpp-icon-tick", width: this.width, height: this.height, size: this.size, color: this.color }, index.h("path", { d: "M6.25 10L8.5747 12.1794C8.76703 12.3597 9.06631 12.3597 9.25864 12.1794L14.25 7.5", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" })));
  }
  static get registryIs() { return "wpp-icon-tick-v4-8-0"; }
};
WppIconTick.style = wppIconCss;

const LOCALES_DEFAULTS$1 = {
  close: 'Close inline message button',
};

// Only these schemes become links. Relative paths, queries, hashes and `//host` resolve to the
// base's https:, so they are allowed too.
const SAFE_PROTOCOLS = ['http:', 'https:', 'mailto:'];
const URL_BASE = 'https://inline-message.invalid/';
let lexerPromise;
/**
 * Loads `marked` the first time a message opts into markdown, so the many form components that
 * embed an inline message never download the parser.
 *
 * GFM is off: bare URLs, `www.` hosts and e-mail addresses stay plain text, and only an explicit
 * `[label](url)` becomes a link.
 */
const loadInlineLexer = () => {
  if (!lexerPromise) {
    lexerPromise = Promise.resolve().then(function () { return require('./marked.umd-1bd299ba.js'); }).then(function (n) { return n.marked_umd; }).then(({ Lexer, getDefaults }) => (source) => Lexer.lexInline(source, { ...getDefaults(), gfm: false }));
    // A failed load is not cached, so the next message that opts in can try again.
    lexerPromise.catch(() => (lexerPromise = undefined));
  }
  return lexerPromise;
};
// `marked` passes any scheme through, so the href is resolved the way the browser would resolve
// it (trimmed, tabs and newlines dropped, scheme lower-cased) before the scheme is checked.
const isSafeHref = (href) => {
  if (!href.trim())
    return false;
  try {
    return SAFE_PROTOCOLS.includes(new URL(href, URL_BASE).protocol);
  }
  catch {
    return false;
  }
};
const toPlainText = (nodes) => nodes.map(node => (node.type === 'text' ? node.text : toPlainText(node.children))).join('');
const containsLink = (nodes) => nodes.some(node => node.type === 'link' || (node.type !== 'text' && containsLink(node.children)));
const toLinkNode = (token, children) => {
  // Angle-bracket autolinks (`<https://…>`), empty labels and empty hrefs are not links written
  // as `[label](url)`, so they keep their source text rather than becoming a link with no name.
  if (!token.raw.startsWith('[') || !toPlainText(children).trim() || !token.href) {
    return [{ type: 'text', text: token.raw }];
  }
  return isSafeHref(token.href) ? [{ type: 'link', href: token.href, children }] : children;
};
/**
 * Maps `marked`'s inline tokens onto the three formats the inline message supports. Anything else
 * (inline code, images, raw HTML, line breaks) renders as its literal source text, so nothing in
 * the message is ever turned into markup it did not ask for.
 */
const toMessageNodes = (tokens = []) => tokens.flatMap((token) => {
  switch (token.type) {
    case 'strong':
      return [{ type: 'strong', children: toMessageNodes(token.tokens) }];
    case 'em':
      return [{ type: 'em', children: toMessageNodes(token.tokens) }];
    case 'link':
      return toLinkNode(token, toMessageNodes(token.tokens));
    case 'escape':
      return [{ type: 'text', text: token.text }];
    default:
      return [{ type: 'text', text: token.raw }];
  }
});
/**
 * Keeps the first `limit` characters of the message's plain text, dropping whatever formatting
 * falls past the cut.
 */
const truncateNodes = (nodes, limit) => {
  let remaining = limit;
  const take = (list) => list.flatMap((node) => {
    if (remaining <= 0)
      return [];
    if (node.type === 'text') {
      const text = node.text.substring(0, remaining);
      remaining -= text.length;
      return [{ type: 'text', text }];
    }
    const children = take(node.children);
    return children.length ? [{ ...node, children }] : [];
  });
  return take(nodes);
};

const wppInlineMessageCss = ":host{--im-m-icon-gap:var(--wpp-inline-message-m-icon-gap, 4px);--im-l-icon-gap:var(--wpp-inline-message-l-icon-gap, 8px);--im-m-padding:var(--wpp-inline-message-m-padding, 5px 8px);--im-l-padding:var(--wpp-inline-message-l-padding, 12px 12px 12px 16px);--im-line-height:var(--wpp-inline-message-line-height, 22px);--im-border-radius:var(--wpp-inline-message-border-radius, var(--wpp-border-radius-s));--im-text-color:var(--wpp-inline-message-text-color, var(--wpp-grey-color-1000));--im-empty-type-text-color:var(--wpp-inline-message-empty-type-text-color, var(--wpp-grey-color-800));--im-warning-text-color:var(--wpp-inline-message-warning-text-color, var(--wpp-text-color-warning));--im-error-text-color:var(--wpp-inline-message-error-text-color, var(--wpp-text-color-danger));--im-information-text-color:var(--wpp-inline-message-information-text-color, var(--wpp-text-color-info));--im-success-text-color:var(--wpp-inline-message-success-text-color, var(--wpp-text-color-success));--im-warning-background-color:var(--wpp-inline-message-warning-background-color, var(--wpp-warning-color-200));--im-error-background-color:var(--wpp-inline-message-error-background-color, var(--wpp-danger-color-200));--im-information-background-color:var(--wpp-inline-message-information-background-color, var(--wpp-grey-color-300));--im-success-background-color:var(--wpp-inline-message-success-background-color, var(--wpp-success-color-200));--im-l-min-width:var(--wpp-l-inline-message-min-width, 376px);--im-l-action-btn-padding:var(--wpp-inline-message-l-action-btn-padding, 5px 6px);--im-l-action-btn-margin-right:var(--wpp-inline-message-l-action-btn-margin-right, 4px);--im-l-body-padding-left:var(--wpp-inline-message-l-body-padding-left, 30px);--im-l-header-gap:var(--wpp-inline-message-l-header-gap, 3px);--im-strong-font-weight:var(--wpp-inline-message-strong-font-weight, var(--wpp-typography-s-strong-font-weight));--im-link-color:var(--wpp-inline-message-link-color, currentcolor);--im-link-hover-underline-thickness:var(--wpp-inline-message-link-hover-underline-thickness, 2px)}:host(.wpp-size-s),:host(.wpp-compact){--im-strong-font-weight:var(--wpp-inline-message-strong-font-weight, var(--wpp-typography-xs-strong-font-weight))}.inline-message-wrapper{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:var(--im-width);color:var(--im-text-color)}.inline-message-wrapper.size-s{font-size:var(--wpp-typography-xs-midi-font-size, 12px);line-height:var(--wpp-typography-xs-midi-line-height, 20px);font-weight:var(--wpp-typography-xs-midi-font-weight, 500);color:var(--wpp-typography-xs-midi-color, var(--wpp-text-color));font-family:var(--wpp-typography-xs-midi-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-xs-midi-letter-spacing, 0)}.inline-message-wrapper.size-s.warning-message{color:var(--im-warning-text-color)}.inline-message-wrapper.size-s.error-message{color:var(--im-error-text-color)}.inline-message-wrapper.size-s.information-message{color:var(--im-information-text-color)}.inline-message-wrapper.size-s.success-message{color:var(--im-success-text-color)}.inline-message-wrapper:not(.warning-message,.error-message,.information-message,.success-message){color:var(--im-empty-type-text-color)}.inline-message-wrapper.size-l,.inline-message-wrapper.size-m{padding:var(--im-m-padding);border-radius:var(--im-border-radius);font-size:var(--wpp-typography-s-body-font-size, 14px);line-height:var(--wpp-typography-s-body-line-height, 22px);font-weight:var(--wpp-typography-s-body-font-weight, 400);color:var(--wpp-typography-s-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-s-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-s-body-letter-spacing, 0)}.inline-message-wrapper.size-l.warning-message,.inline-message-wrapper.size-m.warning-message{background-color:var(--im-warning-background-color)}.inline-message-wrapper.size-l.error-message,.inline-message-wrapper.size-m.error-message{background-color:var(--im-error-background-color)}.inline-message-wrapper.size-l.information-message,.inline-message-wrapper.size-m.information-message{background-color:var(--im-information-background-color);background-color:color-mix(in srgb, var(--im-information-background-color) 60%, transparent)}.inline-message-wrapper.size-l.success-message,.inline-message-wrapper.size-m.success-message{background-color:var(--im-success-background-color)}.inline-message-wrapper.size-l .message,.inline-message-wrapper.size-m .message{line-height:var(--im-line-height)}.inline-message-wrapper .left-icon{display:-ms-inline-flexbox;display:inline-flex}.inline-message-wrapper.size-m .message-block .wpp-icon{margin-top:1px}.inline-message-wrapper.size-l{padding:var(--im-l-padding);min-width:var(--im-l-min-width);-webkit-box-sizing:border-box;box-sizing:border-box}.inline-message-wrapper.size-l .container{display:-ms-flexbox;display:flex;gap:24px;-ms-flex-wrap:nowrap;flex-wrap:nowrap;width:100%}.inline-message-wrapper.size-l .container-content{display:-ms-flexbox;display:flex;width:100%;gap:var(--im-l-icon-gap);padding:4px 0}.inline-message-wrapper.size-l .container-content .wpp-icon{margin-top:2px}.inline-message-wrapper.size-l .container .title{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.inline-message-wrapper.size-l .container-actions{display:-ms-flexbox;display:flex;-ms-flex-item-align:start;align-self:flex-start}.inline-message-wrapper.size-l .container-actions .action-btn{width:-webkit-max-content;width:-moz-max-content;width:max-content;--wpp-action-button-padding:var(--im-l-action-btn-padding);margin-right:var(--im-l-action-btn-margin-right)}.inline-message-wrapper.size-l .container-actions .close-btn{--wpp-action-button-padding:6px}.inline-message-wrapper.size-l .container-body .tooltip:hover{cursor:pointer}.inline-message-wrapper.size-l .content-wrapper{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--im-l-header-gap);width:100%}.inline-message-wrapper.size-l .container-body{width:100%}.inline-message-wrapper .message-block{display:-ms-flexbox;display:flex;-ms-flex-align:start;align-items:flex-start;gap:var(--im-m-icon-gap);border-radius:var(--im-border-radius);outline:none}.inline-message-wrapper .message-block.tab-focus{border-radius:\"\";outline:none;-webkit-box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color);box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color)}.inline-message-wrapper .message-block.tooltip-maxlength-auto{display:grid;grid-auto-flow:column;-ms-flex-pack:start;justify-content:flex-start;width:100%;gap:var(--im-m-icon-gap)}.inline-message-wrapper .message-block.tooltip-maxlength-auto .message{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.inline-message-wrapper .message-block.truncated{cursor:pointer}.inline-message-wrapper .message-block .message{width:100%;overflow-wrap:break-word}.inline-message-wrapper .message{border-radius:var(--im-border-radius);outline:none}.inline-message-wrapper .message.tab-focus{border-radius:\"\";outline:none;-webkit-box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color);box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color)}.inline-message-wrapper .message strong{font-weight:var(--im-strong-font-weight)}.inline-message-wrapper .message em{font-style:italic}.inline-message-wrapper .message .link{color:var(--im-link-color);text-decoration:underline;border-radius:var(--wpp-border-radius-xs);-webkit-box-decoration-break:clone;box-decoration-break:clone}.inline-message-wrapper .message .link:focus-visible{border-radius:\"\";outline:none;-webkit-box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color);box-shadow:0 0 0 1px var(--wpp-grey-color-000), 0 0 0 3px var(--wpp-brand-color)}.inline-message-wrapper .message .link:hover{text-decoration-thickness:var(--im-link-hover-underline-thickness)}:host(.wpp-compact){--im-l-padding:var(--wpp-inline-message-l-padding, 4px 4px 4px 8px);--im-l-min-width:var(--wpp-l-inline-message-min-width, 100%);--im-line-height:var(--wpp-inline-message-line-height, var(--wpp-typography-xs-body-line-height))}:host(.wpp-compact) .inline-message-wrapper.size-l{font-size:var(--wpp-typography-xs-body-font-size, 12px);line-height:var(--wpp-typography-xs-body-line-height, 20px);font-weight:var(--wpp-typography-xs-body-font-weight, 400);color:var(--wpp-typography-xs-body-color, var(--wpp-text-color));font-family:var(--wpp-typography-xs-body-font-family, var(--wpp-font-family, system-ui, sans-serif));letter-spacing:var(--wpp-typography-xs-body-letter-spacing, 0)}:host(.wpp-compact) .inline-message-wrapper .container{gap:16px}:host(.wpp-compact) .inline-message-wrapper .message{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;white-space:normal;overflow-wrap:anywhere;min-width:0}:host(.wpp-compact.wpp-has-link) .inline-message-wrapper .message{display:inline;overflow:visible;line-clamp:none;-webkit-line-clamp:none}:host(.wpp-information.wpp-size-l),:host(.wpp-information.wpp-size-m){background-color:white;border-radius:var(--im-border-radius)}:host(.wpp-information.wpp-size-l[data-wpp-theme=dark]) .inline-message-wrapper,:host(.wpp-information.wpp-size-m[data-wpp-theme=dark]) .inline-message-wrapper{background:var(--wpp-grey-color-300)}.sr-only{position:absolute !important;width:1px !important;height:1px !important;padding:0 !important;margin:-1px !important;overflow:hidden !important;clip:rect(0, 0, 0, 0) !important;-webkit-clip-path:inset(50%) !important;clip-path:inset(50%) !important;border:0 !important;white-space:nowrap !important}";

const WppInlineMessage = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.wppClickActionBtn = index.createEvent(this, "wppClickActionBtn", 1);
    this.wppClickCloseBtn = index.createEvent(this, "wppClickCloseBtn", 1);
    this.wppClickLink = index.createEvent(this, "wppClickLink", 1);
    this.themeSubscription = subscribeToTheme.themeSubscriptionController(() => this.host);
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
      this.focusType = common.FOCUS_TYPE.NONE;
    };
    this.onMouseDown = () => {
      this.focusType = common.FOCUS_TYPE.MOUSE;
    };
    this.onKeyUp = (event) => {
      if (event.key === 'Tab' && this.host.shadowRoot?.activeElement === this.messageRef)
        this.focusType = common.FOCUS_TYPE.TAB;
    };
    this.inlineMessageWrapperCssClasses = () => ({
      'inline-message-wrapper': true,
      [`size-${this.size}`]: true,
      [`${this.type}-message`]: !!this.type,
    });
    this.messageBlockCssClasses = () => ({
      'message-block': true,
      truncated: this.isTruncated,
      'tab-focus': this.focusType === common.FOCUS_TYPE.TAB,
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
      'tab-focus': this.focusType === common.FOCUS_TYPE.TAB,
    });
    this.titleCssClasses = () => ({
      title: true,
    });
    this.getMessageTypesIcons = () => {
      if (this.type === 'warning')
        return index.h("wpp-icon-warning-v4-8-0", { class: "left-icon", part: "message-icon", role: "presentation" });
      if (this.type === 'error')
        return index.h("wpp-icon-error-v4-8-0", { class: "left-icon", part: "message-icon", role: "presentation" });
      if (this.type === 'information')
        return (index.h("wpp-icon-info-message-v4-8-0", { color: "var(--wpp-grey-color-700)", class: "left-icon", part: "message-icon", role: "presentation" }));
      if (this.type === 'success')
        return index.h("wpp-icon-success-v4-8-0", { class: "left-icon", part: "message-icon", role: "presentation" });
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
        return index.h("strong", null, this.renderNodes(node.children));
      if (node.type === 'em')
        return index.h("em", null, this.renderNodes(node.children));
      return (index.h("a", { class: "link", part: "link", href: node.href, onClick: this.createLinkClickHandler(node.href, toPlainText(node.children)) }, this.renderNodes(node.children)));
    });
    // A message cut to `showTooltipFrom` characters only shows the rest in its tooltip, which assistive tech
    // cannot reach from inside this shadow root, so the full text stays in the accessibility tree instead.
    this.renderMessageText = (message) => toPlainText(message) === this.plainMessage ? (this.renderNodes(message)) : (index.h(index.Fragment, null, index.h("span", { "aria-hidden": "true" }, this.renderNodes(message)), index.h("span", { class: "sr-only" }, this.plainMessage)));
    this.renderContent = () => {
      const message = this.getMessage();
      return this.size === 'l' ? (index.h("div", { class: "container", part: "container" }, index.h("div", { class: "container-content" }, this.getMessageTypesIcons(), index.h("div", { class: "content-wrapper" }, this.titleText && (index.h("wpp-typography-v4-8-0", { class: this.titleCssClasses(), tag: "h4", type: "m-strong", part: "title" }, this.titleText)), index.h("div", { class: "container-body" }, this.isTruncated ? (index.h("wpp-tooltip-v4-8-0", { class: "tooltip", text: this.plainMessage, config: { placement: 'bottom', triggerTarget: this.messageRef, ...this.tooltipConfig }, part: "tooltip" }, index.h("span", { ref: ref => (this.messageRef = ref), class: this.messageCssClasses(), tabIndex: 0, part: "message", onBlur: this.onBlur }, this.renderMessageText(message)))) : (index.h("span", { class: "message", part: "message" }, this.renderMessageText(message)))))), this.actionBtnText || !this.hideCloseBtn ? (index.h("div", { class: "container-actions" }, this.actionBtnText?.length > 0 && (index.h("wpp-action-button-v4-8-0", { part: "action-btn", class: "action-btn", variant: "secondary", onClick: this.handleClickActionBtn }, this.actionBtnText)), !this.hideCloseBtn && (index.h("wpp-action-button-v4-8-0", { class: "close-btn", ariaProps: { label: this._locales.close }, variant: "secondary", onClick: this.handleClickClose }, index.h("wpp-icon-cross-v4-8-0", { color: "var(--ab-secondary-icon-color)", size: "m" }))))) : null)) : this.isTruncated ? (index.h("wpp-tooltip-v4-8-0", { text: this.plainMessage, config: { placement: 'bottom', ...this.tooltipConfig }, part: "tooltip" }, index.h("div", { class: this.messageBlockCssClasses(), part: "message-block", ref: ref => (this.messageRef = ref), onBlur: this.onBlur, tabIndex: 0 }, this.getMessageTypesIcons(), index.h("span", { class: "message", part: "message" }, this.renderMessageText(message))))) : (index.h("div", { class: this.messageBlockCssClasses(), part: "message-block" }, this.getMessageTypesIcons(), index.h("span", { class: "message", part: "message" }, this.renderMessageText(message))));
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
    return utils.mergeLocales(LOCALES_DEFAULTS$1, this.locales);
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
    this.resizeObserver = new ResizeObserver(utils.debounce(() => {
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
    return (index.h(index.Host, { class: this.hostCssClasses(), onBlur: this.onBlur, onKeyUp: this.onKeyUp, exportparts: this.getExportParts() }, index.h("div", { class: this.inlineMessageWrapperCssClasses(), part: "wrapper" }, this.renderContent())));
  }
  static get registryIs() { return "wpp-inline-message-v4-8-0"; }
  get host() { return index.getElement(this); }
  static get watchers() { return {
    "message": ["onMessageChange"],
    "showTooltipFrom": ["onMessageChange"],
    "withMarkdown": ["onWithMarkdownChange"]
  }; }
};
WppInlineMessage.style = wppInlineMessageCss;

const LOCALES_DEFAULTS = {
  optional: 'Optional',
  showInfo: 'Show info',
};

const wppInternalLabelCss = ":host{--label-tooltip-width:var(--wpp-label-tooltip-width, 100%);--label-optional-text-color:var(--wpp-label-optional-text-color, var(--wpp-text-color-info));--label-optional-margin:var(--wpp-label-optional-margin, 0 0 0 4px);--label-info-wrapper-margin:var(--wpp-label-info-wrapper-margin, 0 4px 0 0);--label-icon-color:var(--wpp-label-icon-color, var(--wpp-icon-color));--label-s-strong-text-color:var(--wpp-label-s-strong-text-color, var(--wpp-text-color-info));--label-s-body-text-color:var(--wpp-label-s-body-text-color, var(--wpp-text-color));--icon-first-border-color-focus:var(--wpp-icon-first-border-color-focus, var(--wpp-grey-color-000));--icon-second-border-color-focus:var(--wpp-icon-second-border-color-focus, var(--wpp-brand-color));display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center}:host .info-wrapper{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;cursor:pointer}:host .info-wrapper .optional{color:var(--label-optional-text-color);margin:var(--label-optional-margin)}:host .info-wrapper.with-icon{margin:var(--label-info-wrapper-margin)}:host .tooltip{--tooltip-width:var(--label-tooltip-width)}:host .icon{display:-ms-inline-flexbox;display:inline-flex;color:var(--label-icon-color);cursor:pointer;outline:none;border-radius:50%}:host .icon.slot-hidden{display:none}:host .icon.tab-focus.tab-focus{border-radius:\"\";outline:none;-webkit-box-shadow:0 0 0 1px var(--icon-first-border-color-focus), 0 0 0 3px var(--icon-second-border-color-focus);box-shadow:0 0 0 1px var(--icon-first-border-color-focus), 0 0 0 3px var(--icon-second-border-color-focus)}:host:host(.s-strong) .info-wrapper .text{color:var(--label-s-strong-text-color)}:host:host(.s-body) .info-wrapper .text{color:var(--label-s-body-text-color)}:host(.disabled) .info-wrapper{cursor:not-allowed}";

const WppInternalLabel = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.updateSlotData = () => {
      const emptyStates = utils.getSlotEmptyStates(this.host.childNodes, {
        icon: '[slot="icon"]',
      });
      this.hasIconSlot = !emptyStates.icon;
    };
    this.onBlur = () => {
      this.focusType = common.FOCUS_TYPE.NONE;
    };
    this.onKeyUp = (event) => {
      if (event.key === 'Tab')
        this.focusType = common.FOCUS_TYPE.TAB;
    };
    this.iconCssClasses = () => ({
      icon: true,
      'slot-hidden': !this.hasIconSlot,
      'tab-focus': this.focusType === common.FOCUS_TYPE.TAB,
    });
    this.hostCssClasses = () => ({
      'wpp-internal-label': true,
      [this.typography]: true,
      disabled: this.disabled,
    });
    this.infoWrapperCssClasses = () => ({
      'info-wrapper': true,
      'with-icon': this.hasIconSlot,
    });
    // The info icon is a help affordance rather than the field's control, but while the field is
    // disabled it must not be a tab stop either: everything else in the field is inert, so the icon
    // would be the only thing focus could land on. Produces the same non-interactive shape the
    // existing `tooltipConfig.tabIndex: -1` escape hatch already gives consumers, so both branches
    // of the render stay in step.
    this.infoIconInteractiveProps = () => {
      const tabIndex = this.disabled ? -1 : (this.tooltipConfig.tabIndex ?? 0);
      const isInteractive = tabIndex !== -1;
      return {
        role: isInteractive ? 'button' : 'none',
        tabIndex,
        ...(isInteractive
          ? {
            'aria-label': this._locales.showInfo,
            // The tooltip points aria-describedby at its popup, which lives in the document while this
            // button sits inside shadow roots, so that reference never resolves. Carry the text here so
            // the button announces what it reveals.
            ...(this.description ? { 'aria-description': this.description } : {}),
          }
          : {}),
      };
    };
    this.hasIconSlot = true;
    this.focusType = undefined;
    this.labelText = undefined;
    this.description = undefined;
    this.optional = false;
    this.typography = 's-body';
    this.disabled = false;
    this.locales = {};
    this.tooltipConfig = {};
    this.role = 'presentation';
  }
  componentWillLoad() {
    this.updateSlotData();
  }
  get _locales() {
    return utils.mergeLocales(LOCALES_DEFAULTS, this.locales);
  }
  render() {
    return (index.h(index.Host, { class: this.hostCssClasses(), onKeyUp: this.onKeyUp, onBlur: this.onBlur, exportparts: "info-wrapper, text, optional-text, tooltip, icon, icon-wrapper" }, !!this.labelText && (index.h("div", { class: this.infoWrapperCssClasses(), part: "info-wrapper", role: this.role }, index.h("wpp-typography-v4-8-0", { type: this.typography, class: "text", part: "text" }, this.labelText), this.optional && (index.h("wpp-typography-v4-8-0", { type: "s-body", class: "optional", part: "optional-text" }, "(", this._locales.optional, ")")))), !!this.description && this.hasIconSlot ? (index.h("wpp-tooltip-v4-8-0", { class: "tooltip", text: this.description, config: this.tooltipConfig, part: "tooltip" }, index.h(WrappedSlot.WrappedSlot, { wrapperClass: this.iconCssClasses(), name: "icon", onSlotchange: this.updateSlotData, ...this.infoIconInteractiveProps() }))) : (index.h(WrappedSlot.WrappedSlot, { wrapperClass: this.iconCssClasses(), name: "icon", onSlotchange: this.updateSlotData, ...this.infoIconInteractiveProps() }))));
  }
  static get registryIs() { return "wpp-internal-label-v4-8-0"; }
  get host() { return index.getElement(this); }
};
WppInternalLabel.style = wppInternalLabelCss;

const wppLabelCss = ".sc-wpp-label-h{display:-ms-flexbox;display:flex}.sc-wpp-label-h .internal-label-wrapper.sc-wpp-label{display:-ms-flexbox;display:flex;margin:0}";

const WppLabel = class {
  constructor(hostRef) {
    index.registerInstance(this, hostRef);
    this.hostCssClasses = () => ({
      'wpp-label': true,
    });
    this.renderContent = () => (index.h("wpp-internal-label-v4-8-0", { labelText: this.config?.text, description: this.config?.description, optional: this.optional, typography: this.typography, disabled: this.disabled, locales: this.config?.locales, tooltipConfig: this.tooltipConfig, part: "content", id: this.labelId }, this.config?.icon && index.h(utils.transformToVersionedTag(this.config?.icon), { slot: 'icon', part: 'icon' })));
    this.description = undefined;
    this.htmlFor = undefined;
    this.optional = false;
    this.typography = 's-strong';
    this.disabled = false;
    this.config = undefined;
    this.tag = 'label';
    this.tooltipConfig = {
      popperOptions: { strategy: 'fixed' },
    };
    this.labelId = undefined;
  }
  render() {
    return (index.h(index.Host, { class: this.hostCssClasses(), exportparts: "wrapper, content, icon" }, index.h(this.tag, { class: "internal-label-wrapper", part: "wrapper", ...(this.tag === 'label' && {
        htmlFor: this.htmlFor,
        // The visible text renders inside `wpp-internal-label`'s shadow root, which the label's
        // own accessible-name computation cannot reach, so the element reads as an empty label.
        // Mirror the text here. This previously carried `htmlFor`, naming the label with a DOM
        // id rather than anything that describes the field.
        ...(this.config?.text ? { 'aria-label': this.config.text } : {}),
      }) }, this.renderContent())));
  }
  static get registryIs() { return "wpp-label-v4-8-0"; }
};
WppLabel.style = wppLabelCss;

exports.wpp_icon_chevron = WppIconChevron;
exports.wpp_icon_dash = WppIconDash;
exports.wpp_icon_info_message = WppIconInfoMessage;
exports.wpp_icon_success = WppIconSuccess;
exports.wpp_icon_tick = WppIconTick;
exports.wpp_inline_message = WppInlineMessage;
exports.wpp_internal_label = WppInternalLabel;
exports.wpp_label = WppLabel;
