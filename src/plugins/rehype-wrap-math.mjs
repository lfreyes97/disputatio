import { visit } from 'unist-util-visit';

export function rehypeWrapMath() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || index == null) return;
      if (node.tagName !== 'svg') return;

      const classes = Array.isArray(node.properties?.className)
        ? node.properties.className
        : [String(node.properties?.className ?? '')];
      if (!classes.some(c => String(c).includes('typst-doc'))) return;

      const style = String(node.properties?.style ?? '');
      if (!/display\s*:\s*block/.test(style)) return;

      const parentClasses = Array.isArray(parent.properties?.className)
        ? parent.properties.className
        : [];
      if (parentClasses.includes('math-block')) return;

      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['math-block'] },
        children: [node],
      };
    });
  };
}
