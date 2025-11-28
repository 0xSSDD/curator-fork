import { DelayedSkeleton } from './delayed-skeleton';
import Skeleton from './skeleton';

export function SkeletonSidebarMenu({ count = 3 }) {
  return (
    <DelayedSkeleton delay={500}>
      <ul className="flex w-full min-w-0 flex-col gap-1">
        {Array.from({ length: count }).map((_, i) => (
          <li key={`i${i + 1}`} className="group/menu-item relative">
            <Skeleton className="sidebar-menu-button variant-default size-default nav-link h-9" />
          </li>
        ))}
      </ul>
    </DelayedSkeleton>
  );
}
