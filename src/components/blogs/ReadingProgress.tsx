
"use client";

import { useEffect, useState } from "react";

export default function ReadingProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const scrollable =
                document.documentElement.scrollHeight - window.innerHeight;

            const current =
                scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

            setProgress(Math.min(100, Math.max(0, current)));
        };

        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);

        return () => {
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    return (
        <div className="fixed top-0 left-0 z-[100] h-1 w-full bg-transparent">
            <div
                className="h-full bg-blue-600 transition-[width] duration-100"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
