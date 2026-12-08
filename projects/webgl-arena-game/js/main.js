class main
{	
	constructor()
	{
		this.score = 0;
		this.Visual = [];
		this.Solid = [];
		this.Trigger = [];
		this.state = false;
		this.objectCounter = 0;
		this.Keys = [];
		this.CreateObject(1,Triangle1,[0,0,0],[0,0,0]);
		//Creates the outside border
		for(let i = 0; i <82; i++){
			if (i < 21){
				this.CreateObject(1,Wall,[(i/10)-1,0.95,0],[0,0,0]);
			} else if (i < 42) {
				this.CreateObject(1,Wall,[((i-21)/10)-1,-0.95,0],[0,0,0]);
			} else if (i < 61) {
				this.CreateObject(1,Wall,[-0.95,((i-42)/10)-0.9,0],[0,0,0]);
			} else {
				this.CreateObject(1,Wall,[0.95,((i-61)/10)-0.9,0],[0,0,0]);
			}
		}
		this.CreateObject(2,Coin,[0.5,0.5,0],[0,0,0]);
		this.CreateObject(1,Enemy,[-0.5,0.5,0],[0,0,0]);
		this.CreateObject(1,Wall,[-0.5,0,0],[0,0,0]);
		this.myWEBGL = new WebGL_Interface();
		this.program = this.myWEBGL.program;
		this.shooting = false;
		this.elapsed = 0;
	}
	
	UpdateAll()
	{
		for(var i in this.Visual){
			this.Visual[i].Update();
		}
		for(var i in this.Solid){
			this.Solid[i].Update();
		}
		for(var i in this.Trigger){
			this.Trigger[i].Update();
		}
	
	}

	RenderAll()
	{
		if (!this.state){
			for(var i in this.Visual){
				this.Visual[i].Render(this.program);
			}
			for(var i in this.Solid){
				this.Solid[i].Render(this.program);
			}
			for(var i in this.Trigger){
				this.Trigger[i].Render(this.program);
			}
		}
	}

	CheckCollision(loc1, rad1, loc2, rad2)
	{
		this.totalRange = rad1 + rad2;

		return Math.abs(loc1[0] - loc2[0]) < this.totalRange && Math.abs(loc1[1] - loc2[1]) < this.totalRange;
	}


	CreateObject(type, prefab, loc, rot)
	{
		var temp = new prefab;
		var id = "ID" + this.objectCounter;
		this.objectCounter++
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
		if(id in this.Visual){
			delete this.Visual[id];
		}
		if(id in this.Solid){
			delete this.Solid[id];
		}
		if(id in this.Trigger){
			delete this.Trigger[id];
		}
	}
	
	CheckKey(k)
	{
		if(k in this.Keys){
			return this.Keys[k];
		}
		return false;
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
		this.Keys[String.fromCharCode(event.keyCode)] = false;
		if (event.keyCode == 32){
			this.shooting = false;
		}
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
		m.elapsed += Math.min(now - (m.lastTime ?? now), 100);
		m.lastTime = now;
		while(m.elapsed >= step - 2){
			// Freeze the game once it is over
			if(!m.state){
				m.UpdateAll();
			}
			m.elapsed -= step;
		}
		m.RenderAll();
		requestAnimationFrame(main.MainLoop);
	}

}
