var myWebGL = null;

var elapsed = 0;
var lastTime;

function update()
{
	for(var i=0; i < m.myTriangle.length; i ++)
	{
		switch(i){
		case 0:
			m.myTriangle[i].rot[0]+= .01;
			break;
		case 1: 
			m.myTriangle[i].rot[1]+= .01;
			break;
		case 2:
			m.myTriangle[i].rot[2]+= .01;
			break;
		default:
			switch(m.myTriangle[i].randomAxis){
				case 0:
					m.myTriangle[i].loc[0] -= 0.03;
					break;
				case 1:
					m.myTriangle[i].loc[0] += 0.03;
					break;
				case 2:
					m.myTriangle[i].loc[1] -= 0.03;
					break;
				case 3:
					m.myTriangle[i].loc[1] += 0.03;
					break;
				case 4:
					m.myTriangle[i].loc[2] -= 0.03;
					break;
				case 5:
					m.myTriangle[i].loc[2] += 0.03;
					break;
				default:
					m.myTriangle[i].loc[0] += 0.03;
			}
		}
	}
	// Remove spawned shapes once they have left the screen
	m.myTriangle = m.myTriangle.filter(t => t.loc.every(v => Math.abs(v) < 3));
}

function loop(now)
{
	// Update at a fixed 60 steps per second on every monitor
	const step = 1000/60;
	elapsed += Math.min(now - (lastTime ?? now), 100);
	lastTime = now;
	while(elapsed >= step - 2){
		update();
		elapsed -= step;
	}
	gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
	for(var i=0; i < m.myTriangle.length; i ++)
	{
		m.myTriangle[i].render(m.myWEBGL.program );
	}
	requestAnimationFrame(loop);
}

class main
{	
	constructor()
	{
	
	this.myWEBGL = new WebGL_Interface();
	myWebGL= this.myWEBGL;
	this.myTriangle = [];
	this.myTriangle.push(new Triangle2());
	this.myTriangle.push(new Triangle3());
	this.myTriangle.push(new Triangle4());
	this.name = "My Class";

	}
	
	static canvasHandle(event)
	{
		var temp = new Triangle1();
		temp.loc = [0,0,0];
		temp.rot = [0,0,0];
		temp.randomAxis = Math.floor(Math.random() *6);
		m.myTriangle.push(temp);
		//temp.render(myWebGL.program);
	}


}
