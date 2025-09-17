function SkeletonCard() {
    return (
        <div className="bg-surface border border-border rounded shadow-sm overflow-hidden">
            <div className="bg-skeleton aspect-square w-full animate-pulse"></div>
            <div className="p-4">
                <div className="h-5 bg-skeleton rounded w-full animate-pulse mb-2"></div>
                <div className="h-5 bg-skeleton rounded w-3/4 animate-pulse mb-4"></div>
                <div className="h-4 bg-skeleton rounded w-1/3 animate-pulse mb-4"></div>
                <div className="h-10 bg-skeleton rounded w-full animate-pulse"></div>
            </div>
        </div>
    );
}

export default SkeletonCard;