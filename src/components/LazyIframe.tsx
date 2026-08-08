import { useEffect, useRef, useState } from "react";

interface LazyIframeProps {
  src: string;
  title: string;
  className?: string;
  style?: React.CSSProperties;
  /** How far ahead of the viewport to start loading. */
  rootMargin?: string;
}

/**
 * An iframe that only sets its `src` once it is close to the viewport.
 *
 * `loading="lazy"` alone is not enough here: Chrome's lazy-loading distance
 * threshold for iframes grows on slow connections, so the reviews widget was
 * still being fetched during initial page load. That single iframe pulls in a
 * ~246 KB third-party bundle plus a Google Fonts request, which is a large
 * amount of bandwidth to spend before the page above the fold has finished.
 *
 * Rendering no `src` on both the server and the first client render keeps the
 * markup identical across hydration. The placeholder reserves the same box, so
 * swapping the real iframe in causes no layout shift.
 */
export function LazyIframe({
  src,
  title,
  className,
  style,
  rootMargin = "300px",
}: LazyIframeProps) {
  const holder = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el || visible) return;

    // Without IntersectionObserver, load immediately rather than never.
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={holder} style={style}>
      {visible ? (
        <iframe
          title={title}
          src={src}
          loading="lazy"
          className={className}
          frameBorder="0"
          scrolling="no"
          style={{ minWidth: "100%", width: "100%" }}
        />
      ) : null}
    </div>
  );
}
