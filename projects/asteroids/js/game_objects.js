class Transform
{
	constructor()
	{
		this.forward = [0,0,1];
		this.right = [1,0,0];
		this.up = [0,1,0];
	}

	doRotations(RotAngles)
	{
		this.xRot = [
					[1,0,0,0],
					[0,Math.cos(RotAngles[0]),-1*Math.sin(RotAngles[0]),0],
					[0,Math.sin(RotAngles[0]),Math.cos(RotAngles[0]),0],
					[0,0,0,1]
				];		
		this.yRot = [
				[Math.cos(RotAngles[1]),0,Math.sin(RotAngles[1]),0],
				[0,1,0,0],
				[-1*Math.sin(RotAngles[1]),0,Math.cos(RotAngles[1]),0],
				[0,0,0,1]	
				];
		this.zRot = [
					[Math.cos(RotAngles[2]),-1*Math.sin(RotAngles[2]),0,0],
					[Math.sin(RotAngles[2]),Math.cos(RotAngles[2]),0,0],
					[0,0,1,0],
					[0,0,0,1]
				]
		this.forward = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[0,0,1,0])))
		this.right = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[1,0,0,0])))
		this.up = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[0,1,0,0])))
	}			
	crossMultiply(M,V)
	{
	var temp = [
				M[0][0]*V[0]+M[0][1]*V[1]+M[0][2] * V[2]+ M[0][3]*V[3],
				M[1][0]*V[0]+M[1][1]*V[1]+M[1][2] * V[2]+ M[1][3]*V[3],
				M[2][0]*V[0]+M[2][1]*V[1]+M[2][2] * V[2]+ M[2][3]*V[3],
				M[3][0]*V[0]+M[3][1]*V[1]+M[3][2] * V[2]+ M[3][3]*V[3]
				]
		return temp;
	}
	
}


class GameObject
{
	constructor() 
	{
		this.loc = [0,0,0];
		this.rot = [0,0,0];
		this.isTrigger = false;
		this.collissionRadius = 1.0;
		this.velocity = [0,0,0];
		this.angVelocity = [0,0,0];
		this.name = "default";
		this.id = 0;
		this.prefab;
		this.transform = new Transform();
	}
	
	Move(){
		var tempP = [0,0,0];
		for (var i = 0;  i < 3; i++){
			tempP[i] = this.loc[i];
			tempP[i] += this.velocity[i];
			this.rot[i] += this.angVelocity[i];
		}
		if(!this.isTrigger){
			var clear = true;
			for(var so in m.Solid)
			{ 
				if(m.Solid[so] != this){
					if(m.CheckCollision(tempP, this.collissionRadius, m.Solid[so].loc, m.Solid[so].collissionRadius))
					{
						this.OnCollisionEnter(m.Solid[so]);
						try
						{
							m.Solid[so].OnCollisionEnter(this);
						}
						catch{}
						clear = false;
					}
				}
			}
			if(clear){
				this.loc = tempP;
			}
		} else {
			this.loc = tempP;
			for(var so in m.Solid){
				if(m.CheckCollision(tempP, this.collissionRadius,m.Solid[so].loc,m.Solid[so].collissionRadius)){
					this.OnTriggerEnter(m.Solid[so]);
					try
					{
						m.Solid[so].OnTriggerEnter(this);
					}
					catch
					{

					}
				}

			}
			for(var so in m.Trigger){
				if(this != m.Trigger[so]){
					if(m.CheckCollision(tempP, this.collissionRadius,m.Trigger[so].loc,m.Trigger[so].collissionRadius)){
						this.OnTriggerEnter(m.Trigger[so]);
						try
						{
							m.Trigger[so].OnTriggerEnter(this);
						}
						catch
						{
	
						}
					}
				}
			}
		}
	}

	//virtural function
	OnCollisionEnter(other){

	}
	//virtual function
	OnTriggerEnter(other){

	}
	
	Update()
	{
		console.error(this.name +" update() is NOT IMPLEMENTED!");
	}
	Render(program)
	{
		
		console.error(this.name + " render() is NOT IMPLEMENTED!");
	}	
}

class Asteroid extends GameObject
 {
	 constructor()
	 {
		super();
		 this.buffer=gl.createBuffer();
		 gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		 this.collissionRadius = 2;
		 this.name = "Asteroid";
		 this.health = 3;
		 
		 this.v1 = [(Math.random()*1)+1, Math.random()*1, (Math.random()*1)+1];
		 this.v2 = [(Math.random()*(-1))-1, Math.random()*(-1), (Math.random()*1)+1];
		 this.v3 = [(Math.random()*(-1))-1, Math.random()*1, (Math.random()*(-1))-1];
		 this.v4 = [(Math.random()*1)+1, Math.random()*(-1), (Math.random()*(-1))-1];
		 this.v5 = [Math.random()*1, (Math.random()*1)+1.5, Math.random()*1];
		 this.v6 = [Math.random()*1, (Math.random()*(-1))-1.5, Math.random()*1];
		 this.color =  [Math.random()*0.8, Math.random()*0.8, 1];
		 this.color2 =  [Math.random()*0.8, Math.random()*0.8, 1];
		 this.randx = Math.random()*0.01;
		 this.randy = Math.random()*0.01;
		 this.randz = Math.random()*0.01;
		 this.vertices =
		 [	
			this.v5[0], this.v5[1], this.v5[2], this.color2[0], this.color2[1], this.color2[2],
			this.v1[0], this.v1[1], this.v1[2], this.color[0], this.color[1], this.color[2],
			this.v2[0], this.v2[1], this.v2[2], this.color[0], this.color[1], this.color[2],
		 
			this.v5[0], this.v5[1], this.v5[2], this.color2[0], this.color2[1], this.color2[2],
			this.v2[0], this.v2[1], this.v2[2], this.color[0], this.color[1], this.color[2],
			this.v3[0], this.v3[1], this.v3[2], this.color[0], this.color[1], this.color[2],
			
			this.v5[0], this.v5[1], this.v5[2], this.color2[0], this.color2[1], this.color2[2],
			this.v3[0], this.v3[1], this.v3[2], this.color[0], this.color[1], this.color[2],
			this.v4[0], this.v4[1], this.v4[2], this.color[0], this.color[1], this.color[2],

			this.v5[0], this.v5[1], this.v5[2], this.color2[0], this.color2[1], this.color2[2],
			this.v4[0], this.v4[1], this.v4[2], this.color[0], this.color[1], this.color[2],
			this.v1[0], this.v1[1], this.v1[2], this.color[0], this.color[1], this.color[2],
			
			this.v6[0], this.v6[1], this.v6[2], this.color2[0], this.color2[1], this.color2[2],
			this.v1[0], this.v1[1], this.v1[2], this.color[0], this.color[1], this.color[2],
			this.v2[0], this.v2[1], this.v2[2], this.color[0], this.color[1], this.color[2],
		 
			this.v6[0], this.v6[1], this.v6[2], this.color2[0], this.color2[1], this.color2[2],
			this.v2[0], this.v2[1], this.v2[2], this.color[0], this.color[1], this.color[2],
			this.v3[0], this.v3[1], this.v3[2], this.color[0], this.color[1], this.color[2],
			
			this.v6[0], this.v6[1], this.v6[2], this.color2[0], this.color2[1], this.color2[2],
			this.v3[0], this.v3[1], this.v3[2], this.color[0], this.color[1], this.color[2],
			this.v4[0], this.v4[1], this.v4[2], this.color[0], this.color[1], this.color[2],

			this.v6[0], this.v6[1], this.v6[2], this.color2[0], this.color2[1], this.color2[2],
			this.v4[0], this.v4[1], this.v4[2], this.color[0], this.color[1], this.color[2],
			this.v1[0], this.v1[1], this.v1[2], this.color[0], this.color[1], this.color[2]
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	 }
	 
	 Render(program)
	 {
		 
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		var size = 3;          
		var type = gl.FLOAT;   
		var normalize = false;
		var stride = 6*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;        
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"vert_color");
		size = 3;
		type = gl.FLOAT;
		normalize = false;
		stride = 6*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;									//size of the offset
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
		
		
		var primitiveType = gl.TRIANGLES;
		offset = 0;
		var count = 24;
		gl.drawArrays(primitiveType, offset, count);
	 }
	 
	 Update()
	 {
		this.angVelocity = [this.randx, this.randy, this.randz];
		this.Move();
	 }
	 
	 //virtural function
	OnCollisionEnter(other){

	}
	//virtual function
	OnTriggerEnter(other){

	}
 }

class Camera extends GameObject
{
	constructor()
	{
		super();

		this.collissionRadius = 0.1;
		this.loc = [0,0,0];
		this.rot = [0,0,0];
	}

	Update()
	{
		var wLoc = gl.getUniformLocation(m.myWEBGL.program, 'worldLoc');
		gl.uniform3fv(wLoc, new Float32Array([this.loc[0],this.loc[1],this.loc[2]]));
		var wRot = gl.getUniformLocation(m.myWEBGL.program, 'worldRotation');
		gl.uniform3fv(wRot, new Float32Array([this.rot[0],this.rot[1],this.rot[2]]));
		
		this.velocity = [0,0,0];
		this.angVelocity = [0,0,0];
		if("A" in m.Keys && m.Keys["A"])
		{
			this.angVelocity[1] = 0.01;
		}
		else if("D" in m.Keys && m.Keys["D"])
		{
			this.angVelocity[1] = -0.01;
		}
		this.transform.doRotations(this.rot);
		if("W" in m.Keys && m.Keys["W"])
		{
			this.velocity[0] -= this.transform.forward[0]*.25;
			this.velocity[2] -= this.transform.forward[2]*.25;
		}
		if("S" in m.Keys && m.Keys["S"])
		{
			this.velocity[0] += this.transform.forward[0]*.40;
			this.velocity[2] += this.transform.forward[2]*.40;
		}
		if("O" in m.Keys && m.Keys["O"])
		{
			this.velocity[1] = -0.5;
		}
		else if("P" in m.Keys && m.Keys["P"])
		{
			this.velocity[1] = 0.5;
		}
		if(!m.shooting && " " in m.Keys && m.Keys[" "])
		{
			m.CreateObject(2,Bullet,this.loc, this.rot);
			m.shooting = true;
		}
		this.Move();
	}

	Render(program)
	{
		// No need to render since the camera has no verticies!
	}	
	
	//virtural function
	OnCollisionEnter(other){
	}
	//virtual function
	OnTriggerEnter(other){

	}
}

class Bullet extends GameObject
{
	constructor()
	{
		super();
		this.name = "Bullet";
		this.isTrigger = true;
		this.collissionRadius = 0.2;
		this.life = 400;	// updates before the bullet disappears
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
			-.5,-.5,0,0,0,0,
		 .5,-.5,0,1,0,0,
		 0,.5,0,1,0,0,
		 
		 -.5,-.5,0,0,1,0,
		 0,0,-.5,0,1,0,
		 .5,-.5,0,0,1,0,
		 
		 0,0,-.5,0,0,1,
		 .5,-.5,0,0,0,1,
		 0,.5,0,0,0,1,
		 
		 0,.5,0,1,1,0,
		 0,0,-.5,1,1,0,
		 -.5,-.5,0,1,1,0
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
	}
	Update()
	{
		this.transform.doRotations(this.rot);
		var tempF = this.transform.forward;
		for(let i = 0; i < 3; i++)
		{
			this.velocity[i] = tempF[i] * (-0.5);
		}
		this.Move();
		this.life--;
		if(this.life <= 0){
			m.DestroyObject(this.id);
		}
	}
	
		 Render(program)
	 {
		 
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		var size = 3;         
		var type = gl.FLOAT;   
		var normalize = false; 
		var stride = 6*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;        
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"vert_color");
		
		size = 3;
		type = gl.FLOAT;
		normalize = false;
		stride = 6*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;	
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
		
		
		var primitiveType = gl.TRIANGLES;
		offset = 0;
		var count = 12;
		gl.drawArrays(primitiveType, offset, count);
	 }
	
	OnCollisionEnter(other){
	
	}

	OnTriggerEnter(other){
		if (other.name == "Asteroid"){	
			if(other.health > 1){
				other.health--;
				m.DestroyObject(this.id);
			} else {
			other.health--;
			m.DestroyObject(other.id);
			m.DestroyObject(this.id)
			}
		}
	}
}
