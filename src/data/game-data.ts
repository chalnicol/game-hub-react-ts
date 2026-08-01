import type { GameItem } from "../types";
export const GAMES: GameItem[] = [
	{
		id: "solitaire",
		title: "Solitaire",
		type: ["web"],
		description:
			"Lightweight and fluid digital version of the classic card game.",
		techStack: ["Phaser 3"],
		thumbnail:
			"https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=600&q=80",
		path: "/games/solitaire/index.html",
	},
	{
		id: "block-puzzle",
		title: "Block Puzzle",
		type: ["mobile", "web"],
		description:
			"Mobile-optimized puzzle game with responsive grid mechanics.",
		techStack: ["Phaser 3"],
		thumbnail:
			"https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80",
		path: "/games/blockpuzzle/index.html",
	},
	{
		id: "connect-4",
		title: "Connect 4",
		type: ["web"],
		description:
			"Web-based grid matching game with slick win-detection logic.",
		techStack: ["Phaser 3"],
		thumbnail:
			"https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80",
		path: "https://connectfour2020.onrender.com/",
	},
];
