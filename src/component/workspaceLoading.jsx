export const WorkspaceLoading = () => {
    return (
        <div className="flex-1 px-6 py-4 animate-pulse">

            {/* Channels heading */}
            <div className="flex items-center justify-between py-2">
                <div className="h-3 w-20 rounded bg-gray-700/60" />
                <div className="h-4 w-4 rounded bg-gray-700/40" />
            </div>

            {/* Channel skeletons */}
            <div className="space-y-2 pb-5">
                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="flex items-center gap-3 px-2.5 py-2"
                    >
                        <div className="h-4 w-4 rounded bg-gray-700/50" />
                        <div
                            className={`h-3 rounded bg-gray-700/50 ${
                                item === 1
                                    ? "w-28"
                                    : item === 2
                                    ? "w-20"
                                    : "w-32"
                            }`}
                        />
                    </div>
                ))}
            </div>

            {/* Divider */}
            <div className="border-t border-[#1E222A]" />

            {/* Members heading */}
            <div className="flex items-center justify-between py-4">
                <div className="h-3 w-32 rounded bg-gray-700/60" />
                <div className="h-4 w-4 rounded bg-gray-700/40" />
            </div>

            {/* Member skeletons */}
            <div className="space-y-3">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="flex items-center gap-3 px-2.5 py-2"
                    >
                        {/* Avatar */}
                        <div className="h-9 w-9 shrink-0 rounded-full bg-gray-700/60" />

                        <div className="flex-1 space-y-2">
                            <div className="h-3 w-24 rounded bg-gray-700/60" />
                            <div className="h-2.5 w-16 rounded bg-gray-700/40" />
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};