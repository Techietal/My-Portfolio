import { Fragment } from 'react';

const renderMarkedText = (child, index) => {
  const marks = child.marks || [];
  let node = child.text || '';

  if (marks.includes('strong')) {
    node = <strong>{node}</strong>;
  }

  if (marks.includes('em')) {
    node = <em>{node}</em>;
  }

  return <Fragment key={child._key || index}>{node}</Fragment>;
};

const PortableText = ({ value = [] }) => {
  if (!Array.isArray(value)) return null;

  return value.map((block, index) => {
    if (typeof block === 'string') {
      return <p key={index}>{block}</p>;
    }

    if (block?._type !== 'block') return null;

    const children = block.children || [];

    if (block.style === 'h3') {
      return <h3 key={block._key || index}>{children.map(renderMarkedText)}</h3>;
    }

    return <p key={block._key || index}>{children.map(renderMarkedText)}</p>;
  });
};

export default PortableText;
