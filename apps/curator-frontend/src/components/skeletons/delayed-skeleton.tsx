import React from 'react';

interface DelayedSkeletonProps {
  delay?: number;
}
export function DelayedSkeleton({ children, delay = 500 }: React.PropsWithChildren<DelayedSkeletonProps>) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return <div className={`skeleton-fade-in ${visible ? 'visible' : ''}`}>{children}</div>;
}
