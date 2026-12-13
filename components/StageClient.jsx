'use client';
import dynamic from 'next/dynamic';
const Stage = dynamic(() => import('./three/Stage'), { ssr: false, loading: () => null });
export default function StageClient({ className, ...props }) {
  return (
    <div className={className}>
      <Stage className="stage-view" {...props} />
      {props.children}
    </div>
  );
}
