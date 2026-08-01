export interface GameItem {
	id: string;
	title: string;
	description: string;
	thumbnail: string;
	path: string;
	techStack: string[];
	type: string[]; // Updated to array of strings
}
