import { Check, Copy } from 'lucide-react';
import type { CodeToken, TokenKind } from '../types';

const TOKEN_CLASSES: Record<TokenKind, string> = {
  plain: 'text-[var(--tn-fg)]',
  keyword: 'text-[var(--tn-magenta)]',
  type: 'text-[var(--tn-cyan)]',
  string: 'text-[var(--tn-green)]',
  number: 'text-[var(--tn-orange)]',
  func: 'text-[var(--tn-blue)]',
  comment: 'text-[var(--tn-fg-muted)] italic',
  operator: 'text-[var(--tn-teal)]',
  prop: 'text-[var(--tn-yellow)]',
};

interface CodeBlockProps {
  lines: CodeToken[][];
  filename?: string;
  language?: string;
  caption?: string;
  copied?: boolean;
  onCopy?: (rawText: string) => void;
}

export function CodeBlock({
  lines,
  filename,
  language,
  caption,
  copied = false,
  onCopy,
}: CodeBlockProps) {
  function handleCopy() {
    if (!onCopy) return;
    const raw = lines.map((tokens) => tokens.map((t) => t.text).join('')).join('\n');
    onCopy(raw);
  }

  return (
    <div className="border border-[var(--tn-border-subtle)] bg-[var(--tn-bg-dark)]">
      {(filename || language || onCopy) && (
        <div className="flex items-center justify-between gap-4 border-b border-[var(--tn-border-subtle)] px-3 py-1.5 text-[11px] text-[var(--tn-fg-muted)]">
          <span className="truncate text-[var(--tn-fg-secondary)]">{filename}</span>
          <div className="flex shrink-0 items-center gap-3">
            {language && <span>{language}</span>}
            {onCopy && (
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy code snippet"
                className="inline-flex cursor-pointer items-center gap-1 text-[var(--tn-fg-muted)] transition-colors hover:text-[var(--tn-fg)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--tn-green)]" aria-hidden="true" />
                    <span className="text-[var(--tn-green)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
      <pre className="tui-scroll overflow-x-auto p-3 text-xs leading-relaxed">
        <code>
          {lines.map((tokens, lineIdx) => (
            <div key={lineIdx} className="flex min-w-max">
              <span
                aria-hidden="true"
                className="mr-4 w-5 shrink-0 select-none text-right text-[var(--tn-fg-gutter)]"
              >
                {lineIdx + 1}
              </span>
              <span>
                {tokens.length === 0 ? ' ' : null}
                {tokens.map((token, tokenIdx) => (
                  <span key={tokenIdx} className={TOKEN_CLASSES[token.kind ?? 'plain']}>
                    {token.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </code>
      </pre>
      {caption && (
        <div className="border-t border-[var(--tn-border-subtle)] px-3 py-1.5 text-[11px] text-[var(--tn-fg-muted)]">
          {caption}
        </div>
      )}
    </div>
  );
}
