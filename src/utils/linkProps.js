export const externalLinkProps = (href = '') =>
  /^https?:\/\//.test(href)
    ? { target: '_blank', rel: 'noreferrer' }
    : {};
