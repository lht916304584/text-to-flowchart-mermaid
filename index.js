export function textToMermaid(rawText, direction = 'TD') {
  const lines = String(rawText || '')
    .split(/\n+/)
    .map((l) => l.trim().replace(/^(\d+[\.\)]\s*|[-*•]\s*)/, ''))
    .filter(Boolean);
  const map = new Map();
  const nodes = [];
  const edges = [];
  const seen = new Set();

  const getNode = (label, isFirst, isLast) => {
    const clean = label.trim();
    const key = clean.toLowerCase();
    if (map.has(key)) return map.get(key);
    const id = `n${nodes.length + 1}`;
    const shape = /\?$/.test(clean) ? 'decision' : isFirst || isLast ? 'terminal' : 'process';
    const node = { id, label: clean.replace(/"/g, "'"), shape };
    map.set(key, node);
    nodes.push(node);
    return node;
  };

  lines.forEach((line, li) => {
    const parts = line.split(/\s*(?:->|→|=>)\s*/).filter(Boolean);
    let prev = null;
    parts.forEach((part, pi) => {
      let edgeLabel = '';
      let text = part;
      const m = part.match(/^\[([^\]]+)\]\s*(.+)$/);
      if (m) { edgeLabel = m[1].trim(); text = m[2].trim(); }
      const n = getNode(text, li === 0 && pi === 0, li === lines.length - 1 && pi === parts.length - 1);
      if (prev && prev.id !== n.id) {
        const ek = `${prev.id}->${n.id}`;
        if (!seen.has(ek)) { seen.add(ek); edges.push({ from: prev.id, to: n.id, label: edgeLabel }); }
      }
      prev = n;
    });
  });

  const out = [`flowchart ${direction}`];
  nodes.forEach((n) => {
    if (n.shape === 'decision') out.push(`  ${n.id}{"${n.label}"}`);
    else if (n.shape === 'terminal') out.push(`  ${n.id}(["${n.label}"])`);
    else out.push(`  ${n.id}["${n.label}"]`);
  });
  edges.forEach((e) => out.push(e.label ? `  ${e.from} -->|${e.label}| ${e.to}` : `  ${e.from} --> ${e.to}`));
  return out.join('\n');
}
