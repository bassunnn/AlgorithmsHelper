import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
}

const CSHARP_KEYWORDS = new Set([
  'public', 'private', 'protected', 'internal', 'class', 'struct', 'interface',
  'void', 'return', 'if', 'else', 'for', 'foreach', 'while', 'do', 'switch',
  'case', 'break', 'continue', 'new', 'var', 'in', 'out', 'ref', 'readonly',
  'static', 'null', 'true', 'false', 'using', 'namespace', 'this', 'try', 'catch',
]);

const CSHARP_TYPES = new Set([
  'int', 'long', 'double', 'float', 'bool', 'char', 'string', 'object', 'byte',
  'List', 'Dictionary', 'HashSet', 'Stack', 'Queue', 'PriorityQueue', 'LinkedList',
  'StringBuilder', 'Span', 'ReadOnlySpan', 'IList', 'Array', 'Math', 'Console',
  'ListNode', 'TreeNode', 'Trie', 'Node', 'DisjointSet', 'SegmentTree', 'Comparer',
  'Enumerable', 'Solution', 'SortedSet', 'SortedDictionary',
]);

function highlightCSharpLine(line: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const regex = /(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?L?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      tokens.push(line.slice(lastIdx, match.index));
    }
    const val = match[0];
    if (val.startsWith('//')) {
      tokens.push(<span key={k++} className="tok-com">{val}</span>);
    } else if (val.startsWith('"') || val.startsWith("'")) {
      tokens.push(<span key={k++} className="tok-str">{val}</span>);
    } else if (/^\d/.test(val)) {
      tokens.push(<span key={k++} className="tok-num">{val}</span>);
    } else if (CSHARP_KEYWORDS.has(val)) {
      tokens.push(<span key={k++} className="tok-kw">{val}</span>);
    } else if (CSHARP_TYPES.has(val)) {
      tokens.push(<span key={k++} className="tok-type">{val}</span>);
    } else {
      tokens.push(val);
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < line.length) {
    tokens.push(line.slice(lastIdx));
  }
  return tokens;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, title = 'C# (.NET)' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const lines = code.trimEnd().split('\n');

  return (
    <div className="code-block-wrap">
      <div className="code-block-header">
        <span>{title}</span>
        <button className="btn btn-sm" onClick={handleCopy} style={{ padding: '3px 8px', background: '#1e293b', borderColor: '#334155', color: '#e2e8f0' }}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Скопировано' : 'Копировать'}
        </button>
      </div>
      <pre className="code-pre">
        <code>
          {lines.map((line, i) => (
            <div key={i}>{highlightCSharpLine(line)}</div>
          ))}
        </code>
      </pre>
    </div>
  );
};

