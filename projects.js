// Your details. Anything left as "" is simply not shown.
const ME = {
	name: "Robert Grant",
	intro: "Computer Science Graduate from Florida Polytechnic University with a concentration in game design.",
	email: "BradleyGrant04@Icloud.com",
	linkedin: "https://www.linkedin.com/in/robert-grant-b032a9187/",
	resume: "resume.pdf"
};

/*
	HOW TO ADD THINGS

	A new tab: copy one of the { section: ... } blocks at the bottom, paste it
	after a comma and change the name. Tabs appear in the order listed here.
	A tab with no projects is hidden on the live site. You only see it when
	you open index.html from your own computer.

	A project with videos and images: copy this into a section and edit it.
	Delete any line you don't need.

			{
				folder: "my-godot-game",
				title: "My Godot Game",
				tech: "Godot, GDScript",
				about: "What the game is.",
				points: ["What you built yourself.", "An award or result."],
				videos: ["https://www.youtube.com/watch?v=..."],
				images: ["screenshot1.png", "screenshot2.png"],
				links: { "Play on itch.io": "https://...", "View the code": "https://..." }
			},

		folder   a folder inside "projects" that holds the images. Use a different name for every project
		points   a bullet list
		videos   YouTube links, or .mp4 files in the folder
		images   image files in the folder, or full web addresses

	A project people can play on the page: copy one from Computer Graphics.
	Its folder needs an index.html.

		preview  image or GIF in the folder, shown behind the Play button
		height   height of the play area in pixels
		touch    add "touch: true" if it works without a keyboard

	A playable project can have videos, images and links too.
*/
const SECTIONS = [
	{
		section: "Godot",
		projects: [
			{
				folder: "planechaser",
				title: "Planechaser",
				tech: "Godot, C#",
				about: "A fast-paced first-person shooter where you shift between three planes of existence to reclaim your soul. Winner of the Florida Polytechnic University Fall Game Expo 2025.",
				points: [
					"Took first place at the expo against 20+ other teams.",
					"My Contributions: the main shifting mechanic, enemy models and AI, technical level design and scripting.",
					"Worked with three teammates who specialized in the player controller, UI, and art and music.",
					"Took the game through full-cycle development, from use cases and class diagrams to implementation and playtesting."
				],
				videos: ["https://youtu.be/yLZUh3iyEzo"],
				links: { "Download on itch.io": "https://chiefb-radgrant.itch.io/planechaser"},
				images: [
					"certificate.JPEG",
					"planechase.JPEG"
				]
			},
			{
				folder: "impossible-dice-game",
				title: "The Impossible Dice Game",
				tech: "Godot, C#, released on Steam",
				about: "Climb a ladder of ten dice, from a coin flip up to a 100-sided die. Upgrades improve your odds, but one failed roll sends you back to the start.",
				points: [
					"Released on Steam in November 2026.",
					"Includes Steam Achievements and Leaderboards."
				],
				images: [
					"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5415250/86420f41bcf89375bc0e3688890ba8e565fcb8fe/ss_86420f41bcf89375bc0e3688890ba8e565fcb8fe.1920x1080.jpg",
					"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5415250/07ec5e0a347724c9827ab986226a5de584d17adf/ss_07ec5e0a347724c9827ab986226a5de584d17adf.1920x1080.jpg",
					"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5415250/6315407907ed5059de7bf36ed2b4b2802eb2a46c/ss_6315407907ed5059de7bf36ed2b4b2802eb2a46c.1920x1080.jpg",
					"https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5415250/7b34953ae6173aed825574581bac2faa2986705e/ss_7b34953ae6173aed825574581bac2faa2986705e.1920x1080.jpg"
				],
				links: { "View on Steam": "https://store.steampowered.com/app/5415250/The_Impossible_Dice_Game/" }
			},
			{
				folder: "crown-protocol",
				title: "Crown Protocol",
				tech: "Godot, C#",
				about: "A multiplayer 1v1 shooter, also shown at the Florida Polytechnic University Spring Game Expo 2026.",
				points: [
					"Worked with the same 3 teammates from Planechaser",
					"Took the game through full-cycle development, from use cases and class diagrams to implementation and playtesting.",
					"My Contribution: level design and implementation, enemy ai and implementation (scrapped due to scope changes)"
				],
				images: ["https://img.itch.zone/aW1nLzI2NzU3NDE2LnBuZw==/original/cZduaF.png"],
				links: { "Download on itch.io": "https://chiefb-radgrant.itch.io/crown-protocol" }
			},
			{
				folder: "motherload",
				title: "Motherload!",
				tech: "Godot, game jam, C#",
				about: "An explosive puzzle game made by a team of four in under 72 hours for Florida Poly's Respawn Game Jam, Spring 2026.",
				points: [
					"Ranked 5th for theme and 6th for visuals out of 23 entries.",
					"One of two game jams, each with a different team.",
					"My Contributions: Created the main explosive placement and detonation and its win/loss conditions as well as map navigation"
				],
				images: ["https://img.itch.zone/aW1nLzI1NzUxMjI2LnBuZw==/original/ANN%2FTR.png"],
				links: { "Download on itch.io": "https://krotom.itch.io/motherload" }
			},
			{
				folder: "something-strange",
				title: "There's Something Strange in the Neighborhood",
				tech: "Godot, game jam, C#",
				about: "A ghostly night-time game made in 72 hours for Florida Poly's Respawn Game Jam, Fall 2025.",
				points: [
					"One of two game jams, each with a different team.",
					"My Contributions: Level design, and enemy sound reactions and navigation"
				],
				images: ["https://img.itch.zone/aW1nLzIzNTgwMzEyLnBuZw==/original/T%2F%2B7Qk.png"],
				links: { "Download on itch.io": "https://matthew-rigg.itch.io/theres-something-strange-in-the-neighborhood" }
			}
		]
	},
	{
		section: "Computer Graphics",
		projects: [
			{
				folder: "placement-lab",
				title: "Placement Lab",
				tech: "JavaScript, WebGL, GLSL",
				about: "Project 1: An early 3D exercise. Three shapes each spin around a different axis, and every click launches another in a random direction.",
				controls: "Click or tap to launch a shape",
				preview: "preview.gif",
				height: 655,
				touch: true
			},
			{
				folder: "paint",
				title: "WebGL Paint",
				tech: "JavaScript, WebGL, GLSL",
				about: "Project 2: A drawing tool for boxes, lines, circles, triangles and polygons, filled or outlined, with a live preview that follows the mouse as you draw.",
				controls: "Pick a shape, color and style, then click to place points. For lines and polygons, press Space before the last point",
				preview: "preview.gif",
				height: 690
			},
			{
				folder: "webgl-arena-game",
				title: "WebGL Arena Game",
				tech: "JavaScript, WebGL, GLSL",
				about: "Project 3: A small top-down arena shooter with a reusable game object system, collision handling, and rotation math that makes ships move and shoot the way they face.",
				controls: "W / S to move, A / D to turn, Space to shoot",
				preview: "gameplay.gif",
				height: 580
			},
			{
				folder: "slimed",
				title: "Slimed",
				tech: "JavaScript, Canvas 2D",
				about: "Project 4: A turn-based grid game where you play the slime and the heroes are the enemies. Each move gives every enemy a turn, rocks and trees are placed at random, and health, attack and defense decide each fight.",
				controls: "W / A / S / D to move. Walk into an enemy to attack, or into a potion to heal",
				preview: "preview.gif",
				height: 530
			},
			{
				folder: "asteroids",
				title: "Asteroids",
				tech: "JavaScript, WebGL, GLSL",
				about: "Project 5: Fly through a 3D field of 200 asteroids and break them apart. Every asteroid gets its own random shape, color and spin, and each one takes three hits to destroy.",
				controls: "W / S to fly, A / D to turn, O / P to go down / up, Space to shoot",
				preview: "preview.gif",
				height: 640
			},
			{
				folder: "spooky-forest",
				title: "Spooky Forest",
				tech: "JavaScript, WebGL, GLSL",
				about: "Project 6: A night-time forest to walk through, with a new layout every time. The shaders combine moonlight, eight torches and a spotlight under a floating eye. Get caught beneath the eye and you are sent back to the start.",
				controls: "W / S to walk, A / D to turn",
				preview: "preview.gif",
				height: 500
			},
			{
				folder: "escape-the-maze",
				title: "Escape the Maze",
				tech: "JavaScript, WebGL, GLSL",
				about: "Project 7: A first-person maze shooter written without a game engine. It has textured walls, torch lighting calculated in the shaders, and three types of animated enemies that always turn to face the player.",
				controls: "W / A / S / D to move, O / P to turn, Space to shoot",
				preview: "preview.gif",
				height: 560
			}
		]
	},
	{
		section: "Unity",
		projects: [
			// Paste projects here
		]
	},
	{
		section: "Unreal",
		projects: [
			// Paste projects here
		]
	}
];
