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
export const loadInlineLexer = () => {
  if (!lexerPromise) {
    lexerPromise = import('marked').then(({ Lexer, getDefaults }) => (source) => Lexer.lexInline(source, { ...getDefaults(), gfm: false }));
    // A failed load is not cached, so the next message that opts in can try again.
    lexerPromise.catch(() => (lexerPromise = undefined));
  }
  return lexerPromise;
};
// `marked` passes any scheme through, so the href is resolved the way the browser would resolve
// it (trimmed, tabs and newlines dropped, scheme lower-cased) before the scheme is checked.
export const isSafeHref = (href) => {
  if (!href.trim())
    return false;
  try {
    return SAFE_PROTOCOLS.includes(new URL(href, URL_BASE).protocol);
  }
  catch {
    return false;
  }
};
export const toPlainText = (nodes) => nodes.map(node => (node.type === 'text' ? node.text : toPlainText(node.children))).join('');
export const containsLink = (nodes) => nodes.some(node => node.type === 'link' || (node.type !== 'text' && containsLink(node.children)));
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
export const toMessageNodes = (tokens = []) => tokens.flatMap((token) => {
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
export const truncateNodes = (nodes, limit) => {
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
