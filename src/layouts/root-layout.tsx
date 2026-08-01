import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../components/navbar";
import { useTheme } from "../context/theme-context";

// ScrollToTop helper component
const ScrollToTop: React.FC = () => {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return null;
};

export const RootLayout: React.FC = () => {
	const { isDarkMode } = useTheme();

	return (
		<div
			className={`min-h-screen flex flex-col transition-colors duration-300 scrollbar-thin ${
				isDarkMode
					? "bg-slate-950 text-slate-100 scrollbar-thumb-slate-800 scrollbar-track-slate-950"
					: "bg-slate-50 text-slate-900 scrollbar-thumb-slate-300 scrollbar-track-slate-50"
			}`}
		>
			<ScrollToTop />
			<Navbar />
			<main className="flex-1 flex flex-col">
				<Outlet />
			</main>
			<footer
				className={`border-t py-6 text-center text-xs transition-colors duration-300 ${
					isDarkMode
						? "border-slate-900 text-slate-500"
						: "border-slate-200 text-slate-400"
				}`}
			>
				Arcade Hub • Built with React, Vite & Tailwind CSS
			</footer>
		</div>
	);
};
