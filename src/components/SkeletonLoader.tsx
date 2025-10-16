import { motion } from "framer-motion";

export const SkeletonLoader = ({ className = "" }: { className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`bg-gradient-to-r from-muted via-muted-foreground/10 to-muted bg-[length:200%_100%] animate-shimmer rounded ${className}`}
    />
  );
};

export const CardSkeleton = () => {
  return (
    <div className="rounded-xl border bg-card p-6 space-y-4">
      <div className="flex items-center space-x-4">
        <SkeletonLoader className="h-12 w-12 rounded-lg" />
        <div className="space-y-2 flex-1">
          <SkeletonLoader className="h-4 w-3/4" />
          <SkeletonLoader className="h-3 w-1/2" />
        </div>
      </div>
      <SkeletonLoader className="h-24 w-full" />
      <div className="flex gap-2">
        <SkeletonLoader className="h-9 w-24" />
        <SkeletonLoader className="h-9 w-24" />
      </div>
    </div>
  );
};

export const ProjectCardSkeleton = () => {
  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <SkeletonLoader className="h-48 w-full" />
      <div className="p-4 space-y-3">
        <SkeletonLoader className="h-5 w-3/4" />
        <SkeletonLoader className="h-4 w-1/2" />
        <div className="flex gap-2 pt-2">
          <SkeletonLoader className="h-8 flex-1" />
          <SkeletonLoader className="h-8 flex-1" />
        </div>
      </div>
    </div>
  );
};
