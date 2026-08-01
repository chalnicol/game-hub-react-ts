import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { GAMES } from "../data/game-data";
import {
	Smartphone,
	Monitor,
	Maximize,
	Minimize,
	ChevronLeft,
	MoreHorizontal,
} from "lucide-react";
import { cn } from "../lib/utils";

export const GamePage: React.FC = () => {
	const { id } = useParams<{ id: string }>();

	const game = GAMES.find((g) => g.id === id);

	const [activeView, setActiveView] = useState<string>(() => {
		return game && game.type && game.type.length > 0
			? game.type[0].toLowerCase()
			: "web";
	});

	const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
	const [isPhysicalMobile, setIsPhysicalMobile] = useState<boolean>(false);

	// Detect if the user's actual browser/device screen width is mobile (< 1024px, matching standard Tailwind 'lg')
	useEffect(() => {
		const checkScreenSize = () => {
			const isMobileScreen = window.innerWidth < 1024;
			setIsPhysicalMobile(isMobileScreen);
			// Automatically turn off fullscreen if the user resizes back up to desktop
			if (!isMobileScreen) {
				setIsFullscreen(false);
			}
		};

		checkScreenSize();
		window.addEventListener("resize", checkScreenSize);
		return () => window.removeEventListener("resize", checkScreenSize);
	}, []);

	useEffect(() => {
		if (game && game.type && game.type.length > 0) {
			setActiveView(game.type[0].toLowerCase());
		}
	}, [game]);

	if (!game) {
		return (
			<div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
				<h2 className="text-2xl font-bold mb-4">Game Not Found</h2>
				<p className="mb-6 text-slate-600 dark:text-slate-400">
					The game you are looking for does not exist.
				</p>
				<Link
					to="/"
					className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 font-bold text-white rounded-xl transition-colors shadow-lg shadow-indigo-600/30"
				>
					Return to Hub
				</Link>
			</div>
		);
	}

	const isMobileView = activeView === "mobile";
	const hasViewSwitcher = game.type.length > 1;
	const showDock = hasViewSwitcher || isPhysicalMobile;

	return (
		<div
			className={cn(
				"flex-1 flex flex-col lg:flex-row w-full min-h-[calc(100vh-5rem)] overflow-hidden",
				isFullscreen && "fixed inset-0 z-50 bg-slate-950 min-h-screen",
			)}
		>
			{/* Dynamic Game Container Area */}
			<div className="flex-1 flex items-center justify-center p-4 lg:p-6 relative overflow-hidden bg-slate-100/50 dark:bg-slate-950/40">
				{/* Combined Controls Container (View Switcher + Divider + Fullscreen Button) - Hidden when fullscreen or when dock has no items */}
				{!isFullscreen && showDock && (
					<div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 lg:bottom-auto lg:left-10 lg:top-1/2 lg:-translate-y-1/2 z-30 flex flex-row lg:flex-col items-center p-2 rounded-2xl border backdrop-blur-md shadow-xl bg-white/80 border-slate-200 text-slate-700 dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-300 space-x-2 lg:space-x-0 lg:space-y-2">
						{hasViewSwitcher && (
							<div className="flex flex-row lg:flex-col items-center space-x-2 lg:space-x-0 lg:space-y-2">
								<span className="hidden lg:block text-[9px] font-extrabold uppercase tracking-widest mb-1 px-1 text-indigo-500">
									View
								</span>
								{game.type.map((t) => {
									const isSelected = activeView === t.toLowerCase();
									const isMobile = t.toLowerCase() === "mobile";
									return (
										<button
											key={t}
											onClick={() => setActiveView(t.toLowerCase())}
											title={`${t.toUpperCase()} View`}
											className={cn(
												"p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center group relative",
												isSelected
													? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
													: "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 dark:bg-slate-800/50 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-white",
											)}
										>
											{isMobile ? (
												<Smartphone className="w-5 h-5" />
											) : (
												<Monitor className="w-5 h-5" />
											)}

											<span className="absolute bottom-full mb-3 lg:bottom-auto lg:left-full lg:ml-3 lg:mb-0 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md border border-slate-700">
												{t} View
											</span>
										</button>
									);
								})}
							</div>
						)}

						{/* Ellipses Divider (Shown only when both View Switcher and Fullscreen button are present) */}
						{hasViewSwitcher && isPhysicalMobile && (
							<div className="flex items-center justify-center text-slate-400 dark:text-slate-600 py-0.5 lg:py-1">
								<MoreHorizontal className="w-4 h-4 lg:rotate-90" />
							</div>
						)}

						{/* Fullscreen Toggle Button (Only shown when physical browser screen is mobile size) */}
						{isPhysicalMobile && (
							<button
								onClick={() => setIsFullscreen(!isFullscreen)}
								title={
									isFullscreen ? "Exit Fullscreen" : "Fullscreen Game"
								}
								className="p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center group relative bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 dark:bg-slate-800/50 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-white"
							>
								{isFullscreen ? (
									<Minimize className="w-5 h-5" />
								) : (
									<Maximize className="w-5 h-5" />
								)}

								<span className="absolute bottom-full mb-3 lg:bottom-auto lg:left-full lg:ml-3 lg:mb-0 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md border border-slate-700">
									{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
								</span>
							</button>
						)}
					</div>
				)}

				{/* Floating Exit Fullscreen button when in fullscreen mode */}
				{isFullscreen && (
					<button
						onClick={() => setIsFullscreen(false)}
						title="Exit Fullscreen"
						className="absolute top-4 right-4 z-50 p-3 rounded-2xl border backdrop-blur-md shadow-xl bg-slate-900/80 border-slate-700 text-white hover:bg-slate-800 transition-all cursor-pointer"
					>
						<Minimize className="w-5 h-5" />
					</button>
				)}

				{/* Both iframe components are conditionally switched using standard rendering here. */}
				<div
					className={cn(
						"relative w-full h-full flex items-center justify-center",
						showDock && "pl-0 lg:pl-16",
						isFullscreen && "w-screen h-screen p-0 pl-0",
					)}
				>
					{isMobileView ? (
						<div
							className={cn(
								"relative h-[80vh] min-h-[480px] max-h-[650px] lg:max-h-[850px] aspect-[9/19] rounded-[40px] p-3 border-4 flex flex-col shrink-0 transition-colors duration-300 bg-white border-slate-300 shadow-2xl shadow-gray-900/30 dark:shadow-gray-100/20 dark:bg-slate-900 dark:border-slate-700",
								isFullscreen &&
									"!h-full !max-h-none !aspect-auto !w-full !rounded-none !border-0 !p-0 !shadow-none",
							)}
						>
							{!isFullscreen && (
								<div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-3.5 rounded-full z-10 flex items-center justify-center transition-colors duration-300 bg-slate-200 dark:bg-slate-950">
									<div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-800"></div>
								</div>
							)}
							<div
								className={cn(
									"w-full h-full bg-black rounded-[30px] overflow-hidden relative mt-2",
									isFullscreen && "!rounded-none !mt-0",
								)}
							>
								<iframe
									src={game.path}
									title={`${game.title}-mobile`}
									className="w-full h-full border-none"
									allow="autoplay; fullscreen; gamepad"
								/>
							</div>
						</div>
					) : (
						<div
							className={cn(
								"relative xl:h-[82vh] xl:max-h-[750px] xl:w-auto xl:max-w-full h-auto w-full aspect-[16/9] max-w-6xl rounded-2xl overflow-hidden shadow-2xl border-4 flex flex-col shrink-0 transition-colors duration-300 bg-white border-slate-300 shadow-gray-900/30 dark:shadow-gray-100/20 dark:bg-slate-900 dark:border-slate-700",
								isFullscreen &&
									"!h-full !max-h-none !aspect-auto !w-full !rounded-none !border-0 !shadow-none",
							)}
						>
							{!isFullscreen && (
								<div className="h-10 border-b px-4 flex items-center justify-between shrink-0 transition-colors duration-300 bg-slate-100 border-slate-200 dark:bg-slate-950 dark:border-slate-800">
									<div className="flex items-center space-x-2">
										<div className="w-3 h-3 rounded-full bg-red-500/80"></div>
										<div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
										<div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
									</div>
									<div className="border px-4 py-1 rounded-md text-[11px] font-mono w-72 text-center truncate transition-colors duration-300 bg-white border-slate-300 text-slate-600 shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400">
										{game.path}
									</div>
									<div className="w-12"></div>
								</div>
							)}
							<div className="w-full flex-1 bg-black overflow-hidden relative">
								<iframe
									src={game.path}
									title={`${game.title}-web`}
									className="w-full h-full border-none"
									allow="autoplay; fullscreen; gamepad"
								/>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Details Sidebar */}
			{!isFullscreen && (
				<aside className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l p-6 flex flex-col space-y-6 shrink-0 overflow-y-auto self-stretch transition-colors duration-300 bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800">
					<div>
						<h2 className="text-2xl font-black mb-1">{game.title}</h2>
						{game.type && game.type.length > 0 && (
							<div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
								{game.type.map((t, idx) => (
									<span key={idx}>
										{t}
										{idx < game.type.length - 1 ? " • " : ""}
									</span>
								))}
							</div>
						)}
					</div>

					<div>
						<h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
							Description
						</h3>
						<p className="text-sm leading-relaxed p-4 rounded-xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-950/50 dark:border-slate-800 dark:text-slate-300">
							{game.description}
						</p>
					</div>

					<div>
						<h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
							Tech Stack
						</h3>
						<div className="flex flex-wrap gap-2">
							{game.techStack.map((tech, idx) => (
								<span
									key={idx}
									className="text-xs font-semibold px-3 py-1.5 rounded-lg border bg-slate-100 border-slate-200 text-slate-800 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
								>
									{tech}
								</span>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 dark:text-slate-400">
							Source Target
						</h3>
						<div className="text-xs font-mono px-3 py-2 rounded-lg border truncate bg-slate-50 border-slate-200 text-slate-600 dark:bg-slate-950 dark:border-slate-800 dark:text-slate-400">
							{game.path}
						</div>
					</div>

					<Link
						to="/"
						className="flex items-center mt-auto space-x-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-colors cursor-pointer bg-red-600 border-red-500 text-white hover:bg-red-500 shadow-sm"
					>
						<ChevronLeft className="w-4 h-4 stroke-[2.5]" />
						<span>Back to Dashboard</span>
					</Link>
				</aside>
			)}
		</div>
	);
};
