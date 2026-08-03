import { useCallback, useEffect, useRef, type UIEvent } from 'react';

interface SectionSpyOptions<Id extends string> {
  /** Section ids in the order they appear in the scroll container. */
  ids: readonly Id[];
  /** The id the nav currently shows as selected. */
  activeId?: Id;
  onActiveChange?: (id: Id) => void;
}

/**
 * Two-way link between a scrolling stack of cards and the sub-nav beside it:
 * scrolling reports the topmost card, and selecting a nav item scrolls to it.
 *
 * The two directions would otherwise fight, so the last scroll-derived id is
 * remembered — an incoming `activeId` only scrolls when it did not come from
 * here.
 */
export function useSectionSpy<Id extends string>({
  ids,
  activeId,
  onActiveChange,
}: SectionSpyOptions<Id>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef(new Map<Id, HTMLElement>());
  const reportedRef = useRef<Id | undefined>(activeId);

  const registerSection = useCallback(
    (id: Id) => (node: HTMLElement | null) => {
      if (node) sectionRefs.current.set(id, node);
      else sectionRefs.current.delete(id);
    },
    [],
  );

  const handleScroll = useCallback(
    (event: UIEvent<HTMLDivElement>) => {
      const container = event.currentTarget;
      const threshold = container.scrollTop + 32;

      let next = ids[0];
      ids.forEach((id) => {
        const node = sectionRefs.current.get(id);
        if (node && node.offsetTop - container.offsetTop <= threshold) next = id;
      });

      // Snap to the last card once the container bottoms out, so a short final
      // card still selects itself.
      if (container.scrollTop >= container.scrollHeight - container.clientHeight - 4) {
        next = ids[ids.length - 1];
      }

      if (next !== reportedRef.current) {
        reportedRef.current = next;
        onActiveChange?.(next);
      }
    },
    [ids, onActiveChange],
  );

  useEffect(() => {
    if (!activeId || activeId === reportedRef.current) return;

    const node = sectionRefs.current.get(activeId);
    const container = containerRef.current;
    if (!node || !container) return;

    reportedRef.current = activeId;
    container.scrollTo({ top: node.offsetTop - container.offsetTop - 24, behavior: 'smooth' });
  }, [activeId]);

  return { containerRef, registerSection, handleScroll };
}
