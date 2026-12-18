import type { ReactNode, RefObject } from 'react';

interface TuiPaneProps {
  title: string;
  paneKey?: string;
  meta?: string;
  focused?: boolean;
  onFocus?: () => void;
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
  scrollRef?: RefObject<HTMLDivElement | null>;
  ariaLabel?: string;
}

export function TuiPane({
  title,
  paneKey,
  meta,
  focused = false,
  onFocus,
  children,
  header,
  footer,
  className = '',
  bodyClassName = '',
  scrollRef,
  ariaLabel,
}: TuiPaneProps) {
  return (
    <section
      aria-label={ariaLabel ?? title}
      onMouseDown={onFocus}
      className={`relative mt-1.5 flex min-h-0 flex-col border bg-[var(--tn-bg)] transition-colors duration-150 ${
        focused ? 'border-[var(--tn-blue)]' : 'border-[var(--tn-border)]'
      } ${className}`}
    >
      {/* Floating inline border title (ratatui / lazygit style) */}
      <div className="pointer-events-none absolute -top-[8px] right-2.5 left-2.5 flex items-center justify-between gap-2 text-[11px] leading-none">
        <span
          className={`flex items-center gap-1.5 bg-[linear-gradient(to_bottom,var(--tn-bg-dark)_50%,var(--tn-bg)_50%)] px-1.5 font-medium whitespace-nowrap transition-colors duration-150 ${
            focused ? 'text-[var(--tn-blue)]' : 'text-[var(--tn-fg-muted)]'
          }`}
        >
          {paneKey && (
            <span className={focused ? 'text-[var(--tn-cyan)]' : 'text-[var(--tn-fg-gutter)]'}>
              [{paneKey}]
            </span>
          )}
          <span>{title}</span>
        </span>

        {meta && (
          <span className="truncate bg-[linear-gradient(to_bottom,var(--tn-bg-dark)_50%,var(--tn-bg)_50%)] px-1.5 text-[var(--tn-fg-muted)]">
            {meta}
          </span>
        )}
      </div>

      {header && (
        <div className="shrink-0 border-b border-[var(--tn-border-subtle)] pt-2">
          {header}
        </div>
      )}

      <div
        ref={scrollRef}
        className={`tui-scroll min-h-0 flex-1 overflow-y-auto ${header ? '' : 'pt-2'} ${bodyClassName}`}
      >
        {children}
      </div>

      {footer && (
        <div className="shrink-0 border-t border-[var(--tn-border-subtle)]">{footer}</div>
      )}
    </section>
  );
}
