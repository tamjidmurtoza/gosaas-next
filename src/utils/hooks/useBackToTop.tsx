// useBackToTop.ts
import { useEffect, useState } from "react";

export const useBackToTop = (threshold = 300, delay = 200) => {
	const [isVisible, setIsVisible] = useState<boolean>(false);
	const [isMounted, setIsMounted] = useState<boolean>(false);

	// throttle function
	const throttle = (fn: () => void, limit: number) => {
		let inThrottle = false;
		return () => {
			if (!inThrottle) {
				fn();
				inThrottle = true;
				setTimeout(() => (inThrottle = false), limit);
			}
		};
	};

	useEffect(() => {
		setIsMounted(true);
		
		const handleScroll = throttle(() => {
			setIsVisible(window.scrollY > threshold);
		}, delay);

		window.addEventListener("scroll", handleScroll);
		handleScroll(); // initial check

		return () => window.removeEventListener("scroll", handleScroll);
	}, [threshold, delay]);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return { isVisible, scrollToTop, isMounted };
};
