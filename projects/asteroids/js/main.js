class main
{	
	constructor()
	{
		this.Visual = [];
		this.Solid = [];
		this.Trigger = [];
		this.ObjectCounter = 0;	
		this.shooting = false;

		this.myWEBGL = new WebGL_Interface();
		//this.myTriangle = [];
		this.Keys = [];
		this.prand = 0;
		for(let i = 0; i < 200; i++)
		{
			this.prand = Math.ceil(Math.random()*8);
			switch(this.prand){
			case 1: 
				this.CreateObject(1,Asteroid,[Math.random()*100,Math.random()*100,Math.random()*100],[0,0,0]);
				break;
			case 2: 
				this.CreateObject(1,Asteroid,[Math.random()*(-100),Math.random()*100,Math.random()*100],[0,0,0]);
				break;
			case 3: 
				this.CreateObject(1,Asteroid,[Math.random()*(-100),Math.random()*(-100),Math.random()*100],[0,0,0]);
				break;
			case 4: 
				this.CreateObject(1,Asteroid,[Math.random()*100,Math.random()*(-100),Math.random()*100],[0,0,0]);
				break;
			case 5: 
				this.CreateObject(1,Asteroid,[Math.random()*100,Math.random()*100,Math.random()*(-100)],[0,0,0]);
				break;
			case 6: 
				this.CreateObject(1,Asteroid,[Math.random()*(-100),Math.random()*100,Math.random()*(-100)],[0,0,0]);
				break;
			case 7: 
				this.CreateObject(1,Asteroid,[Math.random()*(-100),Math.random()*(-100),Math.random()*(-100)],[0,0,0]);
				break;	
			case 8: 
				this.CreateObject(1,Asteroid,[Math.random()*100,Math.random()*(-100),Math.random()*(-100)],[0,0,0]);
				break;
			default:
				this.CreateObject(1,Asteroid,[0,0,0],[0,0,0]);
			}
		}				
		// Keep the starting area clear so the player never spawns inside an asteroid
		for(var i in this.Solid)
		{
			if(this.Solid[i].loc.every(v => Math.abs(v) < 5)){
				this.Solid[i].loc[2] -= 12;
			}
		}
		this.CreateObject(1,Camera,[0,0,0],[0,0,0]);
	}
	
	UpdateAll()
	{
		for(var i in this.Visual)
		{
			this.Visual[i].Update();
		}
		for(var i in this.Solid)
		{
			this.Solid[i].Update();
		}
		for(var i in this.Trigger)
		{
			this.Trigger[i].Update();
		}
	
	}
	
	RenderAll()
	{
		for(var i in this.Visual)
		{
			this.Visual[i].Render(this.myWEBGL.program);
		}
		for(var i in this.Solid)
		{
			this.Solid[i].Render(this.myWEBGL.program);
		}
		for(var i in this.Trigger)
		{
			this.Trigger[i].Render(this.myWEBGL.program);
		}
	
	}
	CheckCollision(loc1,rad1,loc2, rad2)
	{
		this.totalRange = rad1 + rad2;

		return Math.abs(loc1[0] - loc2[0]) < this.totalRange && Math.abs(loc1[1] - loc2[1]) < this.totalRange && Math.abs(loc1[2] - loc2[2]) < this.totalRange;
	}
	
	CreateObject(type, prefab, loc, rot)
	{
		//type 0 = visual
		//type 1 = solid
		//type 2 = trigger
		var temp = new prefab;
		var id = "ID"+this.ObjectCounter;
		this.ObjectCounter ++;
		temp.id = id;
		temp.prefab = prefab;
		for(let i = 0; i < 3; i++){
			temp.loc[i] = loc[i];
			temp.rot[i] = rot[i];
		}
			switch(type)
			{
				case 0:
					this.Visual[id] = temp;
				break;
				case 1:
					this.Solid[id] = temp;
				break;
				case 2:
					this.Trigger[id] = temp;
				break;
				default:
				break;
			}		
		return temp;
	}
	
	
	DestroyObject(id)
	{
		if(id in this.Visual)
		{
			delete this.Visual[id];
		}
		if(id in this.Solid)
		{
			delete this.Solid[id];
		}
		if(id in this.Trigger)
		{
			delete this.Trigger[id];
		}
	}
	
	KeyDown(event)
	{
		// Stop the space bar from scrolling the page while playing
		if (event.keyCode == 32 && event.target.tagName != "BUTTON"){
			event.preventDefault();
		}
		this.Keys[String.fromCharCode(event.keyCode)] = true;
	}
	
	KeyUp(event)
	{
		if (event.keyCode == 32){
			this.shooting = false;
		}
		this.Keys[String.fromCharCode(event.keyCode)] = false;
	}
	
	MouseClick(event)
	{
		var rect = canvas.getBoundingClientRect();
		var realX = event.clientX - rect.left;
		var realY = event.clientY - rect.top;
		var x = -1 + 2*realX/myCanvas.width;
		var y = -1 + 2*(myCanvas.height - realY)/myCanvas.height;
	}

	static keyD(event)
	{
		m.KeyDown(event);
	}
	static keyU(event)
	{
		m.KeyUp(event);
	}

	static mouseH(event)
	{
		m.MouseClick(event);
	}
	
	static MainLoop(now)
	{
		// Update at a fixed 60 steps per second so the game runs at the
		// same speed on 60Hz, 120Hz and 144Hz monitors
		const step = 1000/60;
		m.elapsed = (m.elapsed ?? 0) + Math.min(now - (m.lastTime ?? now), 100);
		m.lastTime = now;
		while(m.elapsed >= step - 2){
			m.UpdateAll();
			m.elapsed -= step;
		}
		m.RenderAll();
		requestAnimationFrame(main.MainLoop);
	}

}
