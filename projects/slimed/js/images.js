const IMAGES = {
	fenceImage: { file: "fence", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0ruy7-664bd9fb-d7a5-454e-8d33-a8a96fef0082.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGowcnV5Ny02NjRiZDlmYi1kN2E1LTQ1NGUtOGQzMy1hOGE5NmZlZjAwODIucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.frp8Vu_fgsv2VLYU_ebDWWW26QxUseel2Z3aRQno2Os" },
	fenceDownImage: { file: "fence_side", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0s3k2-449c5837-4b07-4d06-bf2e-0c1f4cdbe8ff.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGowczNrMi00NDljNTgzNy00YjA3LTRkMDYtYmYyZS0wYzFmNGNkYmU4ZmYucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.v53hZIhIjmZJlMBFMs91f1Z2qTN2SCyrQT9LrX4j6BA" },
	fenceCornerImage: { file: "fence_corner", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0s6pl-03104390-0378-49e5-bcfb-3d97304fb778.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGowczZwbC0wMzEwNDM5MC0wMzc4LTQ5ZTUtYmNmYi0zZDk3MzA0ZmI3NzgucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.gFycIeCfkXcdwH5A5J9CoCpjiHSJaoyTD2x4mgpjjpk" },
	slimeImage: { file: "slime", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0s0tk-40355bc4-9f4c-473d-9e40-335379bef384.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGowczB0ay00MDM1NWJjNC05ZjRjLTQ3M2QtOWU0MC0zMzUzNzliZWYzODQucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.33Jl4bYwSpnyho1k-MTC04582zJTOcOa0iKP9Ob2T7w" },
	heroImage: { file: "hero", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0xlfd-f634139d-4336-4389-9d90-f3461ba0e430.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGoweGxmZC1mNjM0MTM5ZC00MzM2LTQzODktOWQ5MC1mMzQ2MWJhMGU0MzAucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.nDMvb_hJSRa1LUd8ug2TSxpUyjJVr_wxLdI7emiFv-c" },
	mageImage: { file: "mage", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0xo8b-2ae50bc0-b4dd-4ebc-a333-cd27f66b4f5e.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGoweG84Yi0yYWU1MGJjMC1iNGRkLTRlYmMtYTMzMy1jZDI3ZjY2YjRmNWUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.xGoR60egrjegBLbFB4fuVwOPQ2taRqINtHufZCdUkzc" },
	bardImage: { file: "bard", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0xrep-31d997b9-a0ea-438a-bcba-b3043fb91ca6.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGoweHJlcC0zMWQ5OTdiOS1hMGVhLTQzOGEtYmNiYS1iMzA0M2ZiOTFjYTYucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.NvQ8olWivkm-5fm9hWmedyHNjSoDXiEOK0bvopQFw_E" },
	potionImage: { file: "potion", web: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3fada8ae-cf13-4956-813d-15e430538649/dj0xs6l-5545a11f-af0b-43f5-9e73-3ba09472e905.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNmYWRhOGFlLWNmMTMtNDk1Ni04MTNkLTE1ZTQzMDUzODY0OVwvZGoweHM2bC01NTQ1YTExZi1hZjBiLTQzZjUtOWU3My0zYmEwOTQ3MmU5MDUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.L6mTY2E8w7kIdQ_gRMeuFFcIHaki5frqaTTRRfmmvDY" }
};

// A plain shape for any image that cannot be loaded, so the game is always playable
function drawStandIn(file) {
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = 64;
	const ctx = canvas.getContext("2d");
	if (file.startsWith("fence")) {
		ctx.fillStyle = "#845933";
		if (file != "fence_side") {
			ctx.fillRect(0, 20, 64, 8);
			ctx.fillRect(0, 40, 64, 8);
		}
		if (file != "fence") {
			ctx.fillRect(28, 0, 8, 64);
		} else {
			ctx.fillRect(12, 10, 8, 46);
			ctx.fillRect(44, 10, 8, 46);
		}
		return canvas;
	}
	const colors = { slime: "#7be05a", hero: "#d8b13c", mage: "#6a5bd6", bard: "#d66a5b", potion: "#e0458b" };
	ctx.fillStyle = colors[file];
	ctx.beginPath();
	ctx.arc(34, 34, file == "potion" ? 14 : 22, 0, 2 * Math.PI);
	ctx.fill();
	ctx.fillStyle = "#000";
	ctx.font = "bold 22px system-ui, sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(file == "potion" ? "+" : file[0].toUpperCase(), 34, 35);
	return canvas;
}
