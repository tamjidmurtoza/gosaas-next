import { useEffect, useRef, useState } from "react";

export function useStickyHeader(threshold = 0): string {
	const [isSticky, setIsSticky] = useState("");
	const prevScrollPos = useRef(0);
	const ticking = useRef(false);

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollPos = window.scrollY;

			if (!ticking.current) {
				window.requestAnimationFrame(() => {
					if (currentScrollPos > prevScrollPos.current + threshold) {
						// Scrolling down
						setIsSticky("cs_gescout_sticky");
					} else if (currentScrollPos < prevScrollPos.current - threshold) {
						// Scrolling up
						setIsSticky("cs_gescout_sticky cs_gescout_show");
					}

					if (currentScrollPos === 0) setIsSticky("");

					prevScrollPos.current = currentScrollPos;
					ticking.current = false;
				});

				ticking.current = true;
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [threshold]);

	return isSticky;
}
