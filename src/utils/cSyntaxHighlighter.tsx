import type { ReactNode } from 'react';

const CONTROL_KEYWORDS = new Set(['if', 'else', 'for', 'while', 'do', 'return']);
const TYPE_KEYWORDS = new Set(['int', 'char', 'long', 'float', 'double', 'void']);
const STD_FUNCTIONS = new Set(['main', 'printf', 'scanf']);

function renderStringWithSpecifiers(raw: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /(\\[nt\\"]|%lld|%ld|%d|%c|%s|%f)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let seg = 0;

  while ((match = regex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`${keyPrefix}-s-${seg++}`} style={{ color: 'var(--syn-string)' }}>
          {raw.slice(lastIndex, match.index)}
        </span>
      );
    }
    parts.push(
      <span
        key={`${keyPrefix}-e-${seg++}`}
        style={{ color: 'var(--syn-escape)' }}
        className="font-semibold"
      >
        {match[0]}
      </span>
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < raw.length) {
    parts.push(
      <span key={`${keyPrefix}-s-${seg}`} style={{ color: 'var(--syn-string)' }}>
        {raw.slice(lastIndex)}
      </span>
    );
  }

  return parts;
}

export function highlightCLine(line: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  let i = 0;
  let idx = 0;

  // Preserve leading indentation cleanly
  const leadingSpaces = line.match(/^\s*/)?.[0] ?? '';
  if (leadingSpaces) {
    tokens.push(<span key={`sp-${idx++}`}>{leadingSpaces}</span>);
    i = leadingSpaces.length;
  }

  // Handle preprocessor line (#include <stdio.h>)
  if (line.slice(i).startsWith('#')) {
    const rest = line.slice(i);
    const headerMatch = rest.match(/^(#\w+)(\s+)(<[^>]+>|"[^"]+")(.*)$/);
    if (headerMatch) {
      tokens.push(
        <span
          key={`pp-${idx++}`}
          style={{ color: 'var(--syn-preprocessor)' }}
          className="font-semibold"
        >
          {headerMatch[1]}
        </span>
      );
      tokens.push(<span key={`sp-${idx++}`}>{headerMatch[2]}</span>);
      tokens.push(
        <span key={`hdr-${idx++}`} style={{ color: 'var(--syn-string)' }}>
          {headerMatch[3]}
        </span>
      );
      if (headerMatch[4]) {
        tokens.push(
          <span key={`rest-${idx++}`} style={{ color: 'var(--syn-plain)' }}>
            {headerMatch[4]}
          </span>
        );
      }
      return tokens;
    }
  }

  while (i < line.length) {
    const ch = line[i];

    // Whitespace
    if (/\s/.test(ch)) {
      let end = i + 1;
      while (end < line.length && /\s/.test(line[end])) end++;
      tokens.push(<span key={`ws-${idx++}`}>{line.slice(i, end)}</span>);
      i = end;
      continue;
    }

    // String literal "..."
    if (ch === '"') {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === '\\' && end + 1 < line.length) {
          end += 2;
          continue;
        }
        if (line[end] === '"') {
          end++;
          break;
        }
        end++;
      }
      const lit = line.slice(i, end);
      tokens.push(...renderStringWithSpecifiers(lit, `str-${idx++}`));
      i = end;
      continue;
    }

    // Character literal '...'
    if (ch === "'") {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === '\\' && end + 1 < line.length) {
          end += 2;
          continue;
        }
        if (line[end] === "'") {
          end++;
          break;
        }
        end++;
      }
      tokens.push(
        <span
          key={`chr-${idx++}`}
          style={{ color: 'var(--syn-number)' }}
          className="font-semibold"
        >
          {line.slice(i, end)}
        </span>
      );
      i = end;
      continue;
    }

    // Number literal
    if (/\d/.test(ch)) {
      let end = i + 1;
      while (end < line.length && /[\d.]/.test(line[end])) end++;
      tokens.push(
        <span
          key={`num-${idx++}`}
          style={{ color: 'var(--syn-number)' }}
          className="font-semibold"
        >
          {line.slice(i, end)}
        </span>
      );
      i = end;
      continue;
    }

    // Identifier / keyword / function name
    if (/[A-Za-z_]/.test(ch)) {
      let end = i + 1;
      while (end < line.length && /[A-Za-z0-9_]/.test(line[end])) end++;
      const word = line.slice(i, end);

      if (CONTROL_KEYWORDS.has(word)) {
        tokens.push(
          <span
            key={`kw-${idx++}`}
            style={{ color: 'var(--syn-keyword)' }}
            className="font-semibold"
          >
            {word}
          </span>
        );
      } else if (TYPE_KEYWORDS.has(word)) {
        tokens.push(
          <span
            key={`ty-${idx++}`}
            style={{ color: 'var(--syn-type)' }}
            className="font-semibold"
          >
            {word}
          </span>
        );
      } else if (STD_FUNCTIONS.has(word)) {
        tokens.push(
          <span
            key={`fn-${idx++}`}
            style={{ color: 'var(--syn-fn)' }}
            className="font-semibold"
          >
            {word}
          </span>
        );
      } else {
        tokens.push(
          <span key={`id-${idx++}`} style={{ color: 'var(--syn-plain)' }}>
            {word}
          </span>
        );
      }
      i = end;
      continue;
    }

    // Multi-char operators
    const twoChar = line.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '&&', '||', '++', '--'].includes(twoChar)) {
      tokens.push(
        <span
          key={`op-${idx++}`}
          style={{ color: 'var(--syn-op)' }}
          className="font-semibold"
        >
          {twoChar}
        </span>
      );
      i += 2;
      continue;
    }

    // Single-char operators
    if ('=<>+-*/%&|!'.includes(ch)) {
      tokens.push(
        <span
          key={`op-${idx++}`}
          style={{ color: 'var(--syn-op)' }}
          className="font-semibold"
        >
          {ch}
        </span>
      );
      i += 1;
      continue;
    }

    // Punctuation & brackets
    tokens.push(
      <span key={`p-${idx++}`} style={{ color: 'var(--syn-punct)' }}>
        {ch}
      </span>
    );
    i += 1;
  }

  return tokens;
}
