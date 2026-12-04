'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';

function SearchParamsReader({
  onChange,
}: {
  onChange: (queryString: string) => void;
}) {
  const searchParams = useSearchParams();
  const queryString = searchParams?.toString() ?? '';

  useEffect(() => {
    onChange(queryString);
  }, [queryString, onChange]);

  return null;
}

/**
 * Reports the current query string to its parent without making the parent
 * depend on `useSearchParams()`.
 *
 * On a statically prerendered page, `useSearchParams()` bails the whole
 * enclosing Suspense boundary out to client-side rendering: the HTML that
 * crawlers receive then contains only the fallback. Calling it from a page-level
 * component shipped tool pages with no <h1> and no content in the static HTML.
 * Here the hook lives in a render-nothing child with its own boundary, so only
 * that empty child bails out and everything around it is prerendered.
 */
export function SearchParamsBridge({
  onChange,
}: {
  onChange: (queryString: string) => void;
}) {
  return (
    <Suspense fallback={null}>
      <SearchParamsReader onChange={onChange} />
    </Suspense>
  );
}

/**
 * Query params that are safe to read from statically prerendered components.
 *
 * `searchParams` is `null` during prerender and until the bridge reports after
 * hydration, then tracks the URL like `useSearchParams()` does. Render `bridge`
 * anywhere in the component's output.
 */
export function useDeferredSearchParams() {
  const [queryString, setQueryString] = useState<string | null>(null);

  const searchParams = useMemo(
    () => (queryString === null ? null : new URLSearchParams(queryString)),
    [queryString]
  );

  const bridge = <SearchParamsBridge onChange={setQueryString} />;

  return { searchParams, bridge };
}
