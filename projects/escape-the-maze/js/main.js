function CreateBrick()
	{
		var myPic2 = [];
		for(i =0; i < 64; i ++)
		{
			for(j =0; j< 64; j ++)
			{
				if(j%16 == 0 || i%8 == 0)
				{
					
					myPic2.push(60,50,20,255);
				}
				else
				{
					myPic2.push(90,75,30,255);//36, 30, 9
				}		
			}
		}
		return myPic2;
	}
	
class main
{	
	constructor()
	{
	this.state = false;
	this.Visual = [];
	this.Solid = [];
	this.Trigger = [];
	this.ObjectCounter = 0;			
	this.shooting = false;
	this.myWEBGL = new WebGL_Interface();
	this.myTriangle = [];
	this.Keys = [];
	}
	
	UpdateAll()
	{
		for (var i in this.Visual) {
			this.Visual[i].Update();
		}
		for (var i in this.Solid) {
			this.Solid[i].Update();
		}
		for (var i in this.Trigger) {
			this.Trigger[i].Update();
		}
	}

	
	RenderAll()
	{
		if (!this.state){
			gl.clear(gl.COLOR_BUFFER_BIT);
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
	}
	CheckCollision(loc1,rad1,loc2, rad2)
	{
		const dx = loc1[0] - loc2[0];
		const dy = loc1[1] - loc2[1];
		const dz = loc1[2] - loc2[2];
		const dx2 = dx *dx;
		const dy2 = dy *dy;
		const dz2 = dz *dz;
		const totalRange = rad1 + rad2;
		const tr2 = totalRange * totalRange;
		if (dx2 < tr2){
			if (dy2 < tr2){
				if (dz2 < tr2){
					return true;
				}
			}
		}	
		return false;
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
		m.elapsed = (m.elapsed ?? 0) + Math.min(now - (m.lastTime ?? now), 100);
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
