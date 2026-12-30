import { Link as RRLink } from 'react-router';

export default function Link({ href, prefetch, scroll, replace, ...props }) {
  return <RRLink to={href} replace={replace} state={scroll === false ? { scroll: false } : undefined} {...props} />;
}
