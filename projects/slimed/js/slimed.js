// Dictionary of all living entities
const Creature = {};

class Main {
	constructor() {
		this.width = 15;
		this.height = 8;
		this.ready = false;
		this.over = false;
		// Initialize the 2D array for mapping
		this.grid = Array.from({ length: this.height }, () => Array(this.width).fill(0));
		
		// Gather all the images for the game, then create and render once they are all ready
		const loading = [];
		for (const name in IMAGES) {
			loading.push(this.loadImage(name));
		}
		Promise.all(loading).then(() => {
			this.generateMap();
			Creature["player"] = new Player(6, 64*1, 64*1, 2, 17, 5);
			Creature["hero"] = new Enemy(7, 64*6, 64*13, 3, 11, 10);
			Creature["mage"] = new Enemy(8, 64*6, 64*12, 2, 9, 8);
			Creature["bard"] = new Enemy(9, 64*5, 64*13, 1, 7, 5);
			this.ready = true;
			this.render();
		});
	}
	
	// Uses images/<file>.png if it is there, then the web copy, then a simple drawn stand-in
	loadImage(name) {
		return new Promise(resolve => {
			const sources = ["images/" + IMAGES[name].file + ".png", IMAGES[name].web];
			const image = new Image();
			image.onload = () => {
				this[name] = image;
				resolve();
			};
			image.onerror = () => {
				if (sources.length > 0) {
					image.src = sources.shift();
				} else {
					this[name] = drawStandIn(IMAGES[name].file);
					resolve();
				}
			};
			image.src = sources.shift();
		});
	}
	
	// Covers the map with a message when the game ends
	showEnd(text, color) {
		this.over = true;
		const canvas = document.getElementById("myCanvas");
		const ctx = canvas.getContext("2d");
		ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
		ctx.fillRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = color;
		ctx.font = "bold 96px system-ui, sans-serif";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(text, canvas.width / 2, canvas.height / 2);
	}
	
	// Loads the array with values tied to sprites to generate the map
	 generateMap() {
		for (let i = 0; i < this.height; i++) {
			for (let j = 0; j < this.width; j++) {
				if (i == 0 || i == this.height - 1) {
					if (j == 0 || j == this.width - 1) {
						this.grid[i][j] = 5; //cornerFence
					} else {
						this.grid[i][j] = 1; // Fence
					}
				} else if (j == 0 || j == this.width - 1) {
					this.grid[i][j] = 4; // sideFence
				} else {
					if (i == 1 && j == 1) {
						this.grid[i][j] = 6; // Slime
					} else if (i == this.height - 2 && j == this.width - 2){
						this.grid[i][j] = 7; // Hero
					} else if (i == this.height - 3 && j == this.width - 2){
						this.grid[i][j] = 9; // Mage
					} else if (i == this.height - 2 && j == this.width - 3){
						this.grid[i][j] = 8; // Bard
					} else if ((j == 7) && ((i == 1) || (i == 6))){
						this.grid[i][j] = 10; // Potion
					} else {
						//randomly generates rocks and trees in the map with some designated spots to be empty
						const randomValue = Math.floor(Math.random() *60);
						if (randomValue == 59 && (i != 4) && (j % 2 == 0)) {
							this.grid[i][j] = 2; // Rock
						} else if (randomValue == 58 && (i != 4) && (j % 2 == 0)) {
							this.grid[i][j] = 3; // Tree
						}
					}
				}
			}
		}
	}
	
	render() {
		const canvas = document.getElementById("myCanvas");
		const ctx = canvas.getContext("2d");
		const cellWidth = canvas.width / this.width;
		const cellHeight = canvas.height / this.height;
		
		// Draws each part of the grid based off of the grid array
		for (let i = 0; i < this.height; i++) {
			for (let j = 0; j < this.width; j++) {
				switch (this.grid[i][j]) {
					case 0: // Plains
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						break;
					case 1: // Fence
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.fenceImage, j * cellWidth, i * cellHeight, 64, 64);
						break;
					case 2: // Rock
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.fillStyle = "#ffe9d5";
						ctx.lineJoin = "Bevel";
						ctx.beginPath();
						ctx.moveTo(j * cellWidth + 16, i * cellHeight + 16);
						ctx.lineTo(j * cellWidth + 8, i * cellHeight + 32);
						ctx.lineTo(j * cellWidth + 16, i * cellHeight + 48);
						ctx.lineTo(j * cellWidth + 32, i * cellHeight + 56);
						ctx.lineTo(j * cellWidth + 48, i * cellHeight + 48);
						ctx.lineTo(j * cellWidth + 56, i * cellHeight + 32);
						ctx.lineTo(j * cellWidth + 48, i * cellHeight + 16);
						ctx.lineTo(j * cellWidth + 32, i * cellHeight + 8);
						ctx.lineTo(j * cellWidth + 16, i * cellHeight + 16);
						ctx.fill();
						ctx.fillStyle = "#5b8840";
						ctx.lineJoin = "Miter";
						break;
					case 3: // Tree
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.fillStyle = "#845933";
						ctx.lineJoin = "Bevel";
						ctx.beginPath();
						ctx.moveTo(j * cellWidth + 16, i * cellHeight + 16);
						ctx.lineTo(j * cellWidth + 8, i * cellHeight + 32);
						ctx.lineTo(j * cellWidth + 16, i * cellHeight + 48);
						ctx.lineTo(j * cellWidth + 32, i * cellHeight + 48);
						ctx.lineTo(j * cellWidth + 48, i * cellHeight + 48);
						ctx.lineTo(j * cellWidth + 56, i * cellHeight + 32);
						ctx.lineTo(j * cellWidth + 48, i * cellHeight + 16);
						ctx.lineTo(j * cellWidth + 32, i * cellHeight + 16);
						ctx.lineTo(j * cellWidth + 16, i * cellHeight + 16);
						ctx.fill();
						ctx.fillStyle = "#5b8840";
						ctx.lineJoin = "Miter";
						break;
					case 4: // sideFence
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.fenceDownImage, j * cellWidth, i * cellHeight, 64, 64);
						break;
					case 5: // cornerFence
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.fenceCornerImage, j * cellWidth, i * cellHeight, 64, 64);
						break;
					case 6: // Player
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.slimeImage, j * cellWidth, i * cellHeight, 64, 64);
						ctx.beginPath();
						ctx.strokeStyle = "#F00";
						ctx.lineWidth = 3;
						ctx.moveTo(j * cellWidth + 3, i * cellHeight + 64);
						ctx.lineTo(j * cellWidth + 3, i * cellHeight + 64 - Math.floor(Creature.player.playerCharacter.currHP/Creature.player.playerCharacter.HPmulti));
						ctx.stroke();
						ctx.strokeStyle = "#000";
						ctx.lineWidth = 1;
						break;
					case 7: // Hero
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.heroImage, j * cellWidth, i * cellHeight, 64, 64);
						ctx.strokeStyle = "#F00";
						ctx.lineWidth = 3;
						ctx.beginPath();
						ctx.moveTo(j * cellWidth + 3, i * cellHeight + 64);
						ctx.lineTo(j * cellWidth + 3, i * cellHeight + 64 - Math.floor(Creature.hero.enemyCharacter.currHP/Creature.hero.enemyCharacter.HPmulti));
						ctx.stroke();
						ctx.strokeStyle = "#000";
						ctx.lineWidth = 1;
						break;
					case 8: // Mage
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.mageImage, j * cellWidth, i * cellHeight, 64, 64);
						ctx.strokeStyle = "#F00";
						ctx.lineWidth = 3;
						ctx.beginPath();
						ctx.moveTo(j * cellWidth + 3, i * cellHeight + 64);
						ctx.lineTo(j * cellWidth + 3, i * cellHeight + 64 - Math.floor(Creature.mage.enemyCharacter.currHP/Creature.mage.enemyCharacter.HPmulti));
						ctx.stroke();
						ctx.strokeStyle = "#000";
						ctx.lineWidth = 1;
						break;
					case 9: // Bard
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.bardImage, j * cellWidth, i * cellHeight, 64, 64);
						ctx.strokeStyle = "#F00";
						ctx.lineWidth = 3;
						ctx.beginPath();
						ctx.moveTo(j * cellWidth + 3, i * cellHeight + 64);
						ctx.lineTo(j * cellWidth + 3, i * cellHeight + 64 - Math.floor(Creature.bard.enemyCharacter.currHP/Creature.bard.enemyCharacter.HPmulti));
						ctx.stroke();
						ctx.strokeStyle = "#000";
						ctx.lineWidth = 1;
						break;
					case 10: // Potion
						ctx.fillStyle = "#5b8840";
						ctx.fillRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
						ctx.drawImage(this.potionImage, j * cellWidth, i * cellHeight, 64, 64);
						break;
				}
				ctx.strokeRect(j * cellWidth, i * cellHeight, cellWidth, cellHeight);
			}
		}
	}
}

// The base of enemies and players
class Entity
{
	constructor(caseNUM, spawnX, spawnY, maxHPmulti, ATK, DEF) {
		this.HPmulti = maxHPmulti;
		this.maxHP = this.HPmulti * 64;
		this.currHP = this.maxHP;
		this.ATK = ATK;
		this.DEF = DEF;
		this.X = spawnX;
		this.Y = spawnY;
		this.case = caseNUM;
	}
}

// Controllable character
class Player
{
	constructor(caseNUM, spawnX, spawnY, maxHPmulti, ATK, DEF) {
		this.playerCharacter = new Entity(caseNUM, spawnX, spawnY, maxHPmulti, ATK, DEF);
	}
	
	movePlayer(key, type) {
		const pgridX = Math.floor(this.playerCharacter.X / 64);
		const pgridY = Math.floor(this.playerCharacter.Y / 64);
		
		// Checks what's in the direction and plays based on what is there
		switch (key) {
			case 'w': // Move up
			case 'W':
				if (myMain.grid[pgridX - 1][pgridY] == 1 || myMain.grid[pgridX - 1][pgridY] == 2 || myMain.grid[pgridX - 1][pgridY] == 3 || myMain.grid[pgridX - 1][pgridY] == 4 || myMain.grid[pgridX - 1][pgridY] == 5) {
				} else if (myMain.grid[pgridX - 1][pgridY] == 8 || myMain.grid[pgridX - 1][pgridY] == 9 || myMain.grid[pgridX - 1][pgridY] == 7) {
					if (myMain.grid[pgridX - 1][pgridY] == 7) {
						Creature.hero.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.hero.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX - 1][pgridY] == 8) {
						Creature.mage.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.mage.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX - 1][pgridY] == 9){
						Creature.bard.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.bard.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else {
						console.log("No Target");
					}
				} else if (myMain.grid[pgridX - 1][pgridY] == 10) {
					Creature.player.playerCharacter.currHP = Math.min(Creature.player.playerCharacter.currHP + 64, Creature.player.playerCharacter.maxHP);
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX - 1][pgridY] = 6;
					Creature.player.playerCharacter.X -= 64;
				} else {
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX - 1][pgridY] = 6;
					Creature.player.playerCharacter.X -= 64;
				}
				break;
			case 'a': // Move left
			case 'A':
				if (myMain.grid[pgridX][pgridY - 1] == 1 || myMain.grid[pgridX][pgridY - 1] == 2 || myMain.grid[pgridX][pgridY - 1] == 3 || myMain.grid[pgridX][pgridY - 1] == 4 || myMain.grid[pgridX][pgridY - 1] == 5) {
				} else if (myMain.grid[pgridX][pgridY - 1] == 8 || myMain.grid[pgridX][pgridY - 1] == 9 || myMain.grid[pgridX][pgridY - 1] == 7) {
					if (myMain.grid[pgridX][pgridY - 1] == 7) {
						Creature.hero.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.hero.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX][pgridY - 1] == 8) {
						Creature.mage.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.mage.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX][pgridY - 1] == 9){
						Creature.bard.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.bard.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else {
						console.log("No Target");
					}
				} else if (myMain.grid[pgridX][pgridY - 1] == 10) {
					Creature.player.playerCharacter.currHP = Math.min(Creature.player.playerCharacter.currHP + 64, Creature.player.playerCharacter.maxHP);
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX][pgridY - 1] = 6;
					Creature.player.playerCharacter.Y -= 64;
				} else {
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX][pgridY - 1] = 6;
					Creature.player.playerCharacter.Y -= 64;
				}
				break;
			case 's': // Move down
			case 'S':
				if (myMain.grid[pgridX + 1][pgridY] == 1 || myMain.grid[pgridX + 1][pgridY] == 2 || myMain.grid[pgridX + 1][pgridY] == 3 || myMain.grid[pgridX + 1][pgridY] == 4 || myMain.grid[pgridX + 1][pgridY] == 5) {
				} else if (myMain.grid[pgridX + 1][pgridY] == 8 || myMain.grid[pgridX + 1][pgridY] == 9 || myMain.grid[pgridX + 1][pgridY] == 7) {
					if (myMain.grid[pgridX + 1][pgridY] == 7) {
						Creature.hero.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.hero.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX + 1][pgridY] == 8) {
						Creature.mage.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.mage.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX + 1][pgridY] == 9){
						Creature.bard.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.bard.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else {
						console.log("No Target");
					}
				} else if (myMain.grid[pgridX + 1][pgridY] == 10) {
					Creature.player.playerCharacter.currHP = Math.min(Creature.player.playerCharacter.currHP + 64, Creature.player.playerCharacter.maxHP);
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX + 1][pgridY] = 6;
					Creature.player.playerCharacter.X += 64;
				} else {
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX + 1][pgridY] = 6;
					Creature.player.playerCharacter.X += 64;
				}
				break;
			case 'd': // Move right
			case 'D':
				if (myMain.grid[pgridX][pgridY + 1] == 1 || myMain.grid[pgridX][pgridY + 1] == 2 || myMain.grid[pgridX][pgridY + 1] == 3 || myMain.grid[pgridX][pgridY + 1] == 4 || myMain.grid[pgridX][pgridY + 1] == 5) {
				} else if (myMain.grid[pgridX][pgridY + 1] == 8 || myMain.grid[pgridX][pgridY + 1] == 9 || myMain.grid[pgridX][pgridY + 1] == 7) {
					if (myMain.grid[pgridX][pgridY + 1] == 7) {
						Creature.hero.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.hero.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX][pgridY + 1] == 8) {
						Creature.mage.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.mage.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else if (myMain.grid[pgridX][pgridY + 1] == 9){
						Creature.bard.enemyCharacter.currHP -= Math.max(this.playerCharacter.ATK - Creature.bard.enemyCharacter.DEF, 1) * (Math.floor(Math.random()*7));
					} else {
						console.log("No Target");
					}
				} else if (myMain.grid[pgridX][pgridY + 1] == 10) {
					Creature.player.playerCharacter.currHP = Math.min(Creature.player.playerCharacter.currHP + 64, Creature.player.playerCharacter.maxHP);
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX][pgridY + 1] = 6;
					Creature.player.playerCharacter.Y += 64;
				} else {
					myMain.grid[pgridX][pgridY] = 0;
					myMain.grid[pgridX][pgridY + 1] = 6;
					Creature.player.playerCharacter.Y += 64;
				}
				break;
			default:
				console.log(`Key "${key}" pressed, but no action.`);
		}
		myMain.render();
	}
}

// Moving character that attacks the player
class Enemy
{
	constructor(caseNUM, spawnX, spawnY, maxHPmulti, ATK, DEF) {
	this.enemyCharacter = new Entity(caseNUM, spawnX, spawnY, maxHPmulti, ATK, DEF);
	}
	
	// Similar to player, but it attacks the player instead of other enemies, also cannot drink potions
	move(type){
		const direction = Math.floor(Math.random() * 5);
		const gridX = Math.floor(this.enemyCharacter.X / 64);
		const gridY = Math.floor(this.enemyCharacter.Y / 64);
		
		switch(direction) {
			case 0: // Move up
				if (myMain.grid[gridX - 1][gridY] == 1 || myMain.grid[gridX - 1][gridY] == 2 || myMain.grid[gridX - 1][gridY] == 10 || myMain.grid[gridX - 1][gridY] == 3 || myMain.grid[gridX - 1][gridY] == 4 || myMain.grid[gridX - 1][gridY] == 5 || Number(myMain.grid[gridX - 1][gridY]) == 8 || Number(myMain.grid[gridX - 1][gridY]) == 9 || Number(myMain.grid[gridX - 1][gridY]) == 7) {
					this.move();
				} else if (myMain.grid[gridX - 1][gridY] == 6) {
					Creature.player.playerCharacter.currHP -= Math.max(this.enemyCharacter.ATK - Creature.player.playerCharacter.DEF, 1) * (Math.floor(Math.random()*7));
				} else {
					myMain.grid[gridX][gridY] = 0;
					myMain.grid[gridX - 1][gridY] = this.enemyCharacter.case;
					this.enemyCharacter.X -= 64;
				}
				break;
			case 1: // Move left
				if (myMain.grid[gridX][gridY - 1] == 1 || myMain.grid[gridX][gridY - 1] == 2 || myMain.grid[gridX][gridY - 1] == 10 || myMain.grid[gridX][gridY - 1] == 3 || myMain.grid[gridX][gridY - 1] == 4 || myMain.grid[gridX][gridY - 1] == 5 || myMain.grid[gridX][gridY - 1] == 8 || myMain.grid[gridX][gridY - 1] == 9 || myMain.grid[gridX][gridY - 1] == 7) {
					this.move();
				} else if (myMain.grid[gridX][gridY - 1] == 6) {
					Creature.player.playerCharacter.currHP -= Math.max(this.enemyCharacter.ATK - Creature.player.playerCharacter.DEF, 1) * (Math.floor(Math.random()*7));
				} else {
					myMain.grid[gridX][gridY] = 0;
					myMain.grid[gridX][gridY - 1] = this.enemyCharacter.case;
					this.enemyCharacter.Y -= 64;
				}
				break;
			case 2: // Move down
				if (myMain.grid[gridX + 1][gridY] == 1 || myMain.grid[gridX + 1][gridY] == 2 || myMain.grid[gridX + 1][gridY] == 10 || myMain.grid[gridX + 1][gridY] == 3 || myMain.grid[gridX + 1][gridY] == 4 || myMain.grid[gridX + 1][gridY] == 5 || myMain.grid[gridX + 1][gridY] == 8 || myMain.grid[gridX + 1][gridY] == 9 || myMain.grid[gridX + 1][gridY] == 7) {
					this.move();
				} else if (myMain.grid[gridX + 1][gridY] == 6) {
					Creature.player.playerCharacter.currHP -= Math.max(this.enemyCharacter.ATK - Creature.player.playerCharacter.DEF, 1) * (Math.floor(Math.random()*7));
				} else {
					myMain.grid[gridX][gridY] = 0;
					myMain.grid[gridX + 1][gridY] = this.enemyCharacter.case;
					this.enemyCharacter.X += 64;
				}
				break;
			case 3: // Move right
				if (myMain.grid[gridX][gridY + 1] == 1 || myMain.grid[gridX][gridY + 1] == 2 || myMain.grid[gridX][gridY + 1] == 10 || myMain.grid[gridX][gridY + 1] == 3 || myMain.grid[gridX][gridY + 1] == 4 || myMain.grid[gridX][gridY + 1] == 5 || myMain.grid[gridX][gridY + 1] == 8 || myMain.grid[gridX][gridY + 1] == 9 || myMain.grid[gridX][gridY + 1] == 7) {
					this.move();
				} else if (myMain.grid[gridX][gridY + 1] == 6) {
					Creature.player.playerCharacter.currHP -= Math.max(this.enemyCharacter.ATK - Creature.player.playerCharacter.DEF, 1) * (Math.floor(Math.random()*7));
				} else {
					myMain.grid[gridX][gridY] = 0;
					myMain.grid[gridX][gridY + 1] = this.enemyCharacter.case;
					this.enemyCharacter.Y += 64;
				}
				break;
			case 4:
				break;
			default:
				console.log(direction);
				console.log("Enemy Failed to Move");
		}
		myMain.render();
	}
}
