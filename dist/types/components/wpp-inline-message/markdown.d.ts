import type { Token } from 'marked';
export type InlineLexer = (source: string) => Token[];
export type InlineMessageNode = {
  type: 'text';
  text: string;
} | {
  type: 'strong';
  children: InlineMessageNode[];
} | {
  type: 'em';
  children: InlineMessageNode[];
} | {
  type: 'link';
  href: string;
  children: InlineMessageNode[];
};
/**
 * Loads `marked` the first time a message opts into markdown, so the many form components that
 * embed an inline message never download the parser.
 *
 * GFM is off: bare URLs, `www.` hosts and e-mail addresses stay plain text, and only an explicit
 * `[label](url)` becomes a link.
 */
export declare const loadInlineLexer: () => Promise<InlineLexer>;
export declare const isSafeHref: (href: string) => boolean;
export declare const toPlainText: (nodes: InlineMessageNode[]) => string;
export declare const containsLink: (nodes: InlineMessageNode[]) => boolean;
/**
 * Maps `marked`'s inline tokens onto the three formats the inline message supports. Anything else
 * (inline code, images, raw HTML, line breaks) renders as its literal source text, so nothing in
 * the message is ever turned into markup it did not ask for.
 */
export declare const toMessageNodes: (tokens?: Token[]) => InlineMessageNode[];
/**
 * Keeps the first `limit` characters of the message's plain text, dropping whatever formatting
 * falls past the cut.
 */
export declare const truncateNodes: (nodes: InlineMessageNode[], limit: number) => InlineMessageNode[];
