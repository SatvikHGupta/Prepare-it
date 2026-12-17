import NextLink from 'next/link';

// prefetch is off by default: every prefetched link costs requests and can trigger a server render
export default function Link({ prefetch = false, ...props }) {
  return <NextLink prefetch={prefetch} {...props} />;
}
