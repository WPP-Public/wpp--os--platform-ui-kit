import { EventEmitter } from '../../stencil-public-runtime';
import { DropdownConfig, FOCUS_TYPE, MessageTypes } from '../../types/common';
import { InlineMessageLinkEventDetail, InlineMessageLocalesType } from './types';
import { InlineLexer } from './markdown';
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
export declare class WppInlineMessage {
  private themeSubscription;
  host: HTMLWppInlineMessageElement;
  isTruncated: boolean;
  focusType: FOCUS_TYPE;
  inlineLexer?: InlineLexer;
  private messageRef?;
  private resizeObserver;
  private observedMessageEl?;
  private truncationFrame?;
  private parsedMessage?;
  /**
   * Defines the title of the component. This prop is available only for inline-messages with size="l".
   */
  readonly titleText: string;
  /**
   * Defines the text of the action button. This prop is available only for inline-messages with size="l".
   */
  readonly actionBtnText: string;
  /**
   * Defines the inline message.
   */
  readonly message: string;
  /**
   * Defines the inline message style based on the available types.
   */
  readonly type: MessageTypes;
  /**
   * Defines the inline message size.
   */
  readonly size: 's' | 'm' | 'l';
  /**
   * Defines the dropdown configuration. Under the hood dropdown using tippy.js,
   * all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
   */
  readonly tooltipConfig: DropdownConfig;
  /**
   * Controls message truncation behavior. When set to a number, limits visible characters to that value.
   * When set to 'auto' (default), truncates based on input width. In both cases, full message appears in tooltip when truncated.
   * Ignored for a `withMarkdown` message that contains a link: that message always wraps, because a link cannot be reached inside a tooltip or once it is cut off.
   */
  readonly showTooltipFrom: number | 'auto';
  /**
   * If `true`, the close button on the right of the container for the inline-message with size='l' will not be displayed.
   */
  readonly hideCloseBtn: boolean;
  /**
   * If `true`, the inline message is rendered in a compact layout: reduced padding, full width,
   * `xs-body` typography and a message clamped to a maximum of two lines, with the full message shown in a tooltip when truncated.
   *
   * @internal - This prop is set by other components of the library (e.g. the error state of the Basic Node).
   */
  readonly isCompact: boolean;
  /**
   * If `true`, `message` is read as markdown and three formats are rendered: `**bold**`, `*italic*` and `[link text](url)`.
   * Anything else (inline code, images, HTML, bare URLs) is shown as written. Links only accept `http:`, `https:`, `mailto:` and relative URLs;
   * any other link is shown as its text. A message that contains a link always wraps and is never cut short, whatever `showTooltipFrom` is.
   * Use it for messages your app writes, not for text that comes from users.
   */
  readonly withMarkdown: boolean;
  /**
   * If the links in a `withMarkdown` message behave as an `a` tag. If the app uses `client side render`, leave as `false` and navigate on `wppClickLink`, and if the app uses `server side render`, change to `true`.
   */
  readonly nativeLink: boolean;
  /**
   * Defines the component locale types.
   */
  readonly locales: Partial<InlineMessageLocalesType>;
  /**
   * Emitted when the action button is clicked. This event is emitted only for the inline-messages with size="l".
   */
  wppClickActionBtn: EventEmitter<void>;
  /**
   * Emitted when the close button is clicked. This event is emitted only for the inline-messages with size="l".
   */
  wppClickCloseBtn: EventEmitter<void>;
  /**
   * Emitted when a link in a `withMarkdown` message is clicked and `nativeLink` is `false`. Returns an object like { path: '/licences', label: 'View licences' }.
   */
  wppClickLink: EventEmitter<InlineMessageLinkEventDetail>;
  componentWillLoad(): Promise<void>;
  componentDidLoad(): void;
  componentDidRender(): void;
  onMessageChange(): void;
  onWithMarkdownChange(): Promise<void>;
  connectedCallback(): void;
  disconnectedCallback(): void;
  private get _locales();
  private loadMarkdown;
  private get messageNodes();
  private get plainMessage();
  private get hasLink();
  private setupResizeObserver;
  private observeMessageEl;
  private queueTruncationCheck;
  private checkTruncation;
  private getMessage;
  private onBlur;
  private onMouseDown;
  private onKeyUp;
  private inlineMessageWrapperCssClasses;
  private messageBlockCssClasses;
  private hostCssClasses;
  private messageCssClasses;
  private titleCssClasses;
  private getMessageTypesIcons;
  private handleClickClose;
  private handleClickActionBtn;
  private createLinkClickHandler;
  private renderNodes;
  private renderMessageText;
  private renderContent;
  private getExportParts;
  render(): any;
}
