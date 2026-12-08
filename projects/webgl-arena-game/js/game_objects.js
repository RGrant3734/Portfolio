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
		// This function calculates the rotation for the object
		this.xRot = [
					[1,0,0,0],
					[0,Math.cos(RotAngles[0]),Math.sin(RotAngles[0]),0],
					[0,-1*Math.sin(RotAngles[0]),Math.cos(RotAngles[0]),0],
					[0,0,0,1]
				];		
		this.yRot = [
				[Math.cos(RotAngles[1]),0,-1*Math.sin(RotAngles[1]),0],
				[0,1,0,0],
				[Math.sin(RotAngles[1]),0,Math.cos(RotAngles[1]),0],
				[0,0,0,1]	
				];
		this.zRot = [
					[Math.cos(RotAngles[2]),Math.sin(RotAngles[2]),0,0],
					[-1*Math.sin(RotAngles[2]),Math.cos(RotAngles[2]),0,0],
					[0,0,1,0],
					[0,0,0,1]
				]
		this.forward = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[0,1,0,0])))
		this.right = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[1,0,0,0])))
		this.up = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[0,0,1,0])))
	}	

	crossMultiply(M,V)
	{
		// Matrix Multiplication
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
	// GameObject is an abstract class
	constructor() 
	{
		this.loc = [0,0,0];
		this.rot = [0,0,0];
		this.isTrigger = false;
		this.collissionRadius = 0.1;
		this.velocity = [0,0,0];
		this.angVelocity = [0,0,0];
		this.name = "Default";
		this.id = 0;
		this.tranform = new Transform();
		this.prefab;
		this.primitiveType = gl.TRIANGLES;
	}

	Move(){
		//temp points for collision handling
		var tempP = [0,0,0];
		for (var i = 0;  i < 3; i++){
			tempP[i] = this.loc[i];
			tempP[i] += this.velocity[i];
			this.rot[i] += this.angVelocity[i];
		}
		// Checking collision for all objects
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
	//virtual function
	Update()
	{
		console.error(this.name +" update() is NOT IMPLEMENTED!");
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
	   offset = 0;
	   var count = this.vertices.length / 6;	// 6 floats per vertex (x,y,z,r,g,b)
	   gl.drawArrays(this.primitiveType, offset, count);
	}
}

// Became the player class
class Triangle1 extends GameObject
{
	constructor()
	{
		super();
		this.name = "Player";
		this.collissionRadius = 0.05;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
			0, 0.11, 0, 0, 0, 1,
			-0.03, 0, 0, 0, 0, 1,
			0.03, 0, 0, 0, 0, 1,

			0.04, -0.09, 0, 1, 0, 0,
			-0.03, 0, 0, 1, 0, 0,
			0.03, 0, 0, 1, 0, 0,
			
			-0.04, -0.09, 0, 1, 0, 0,
			-0.03, 0, 0, 1, 0, 0,
			0.03, 0, 0, 1, 0, 0,

			0, -0.12, 0, 1, 0, 0,
			0.05, 0, 0, 1, 0, 0,
			-0.05, 0, 0, 1, 0, 0,
		];



	   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
	   this.loc = [0.0,0.0,0.0];
	   this.rot = [0.0,0.0,0.0];
	}
	
	Update()
	{
		if(m.CheckKey("A"))
		{
			this.angVelocity = [0,0,-0.05];

		}
		else if(m.CheckKey("D"))
		{
			this.angVelocity = [0,0,0.05];
		}
		else
		{
			this.angVelocity = [0,0,0];
		}
		if(m.CheckKey("W"))
		{
			this.tranform.doRotations(this.rot);
			var tv = this.tranform.forward;
			for(let i = 0; i < 3; i++)
			{
				this.velocity[i] = tv[i] * 0.006;
			}

		}
		else if(m.CheckKey("S"))
		{
			this.tranform.doRotations(this.rot);
			var tv = this.tranform.forward;
			for(let i = 0; i < 3; i++)
			{
				this.velocity[i] = tv[i] * -0.006;
			}

		} 
		else
		{
			this.velocity = [0,0,0];
		}
		
		
		if(m.CheckKey(" ") && !m.shooting)
		{			
			m.CreateObject(2,Bullet,this.loc, this.rot);
			m.shooting = true;
		}
		this.Move();		
	}

	OnCollisionEnter(other){
		if(other.name == "Enemy"){
			document.getElementById("gameOverText").style.display = "block";
			m.state = true;
		}
	}

	OnTriggerEnter(other){
	
	}
}

class Wall extends GameObject
{
	constructor()
	{
		super();
		this.name = "Wall";
		this.collissionRadius = 0.05
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
		0, 0, 0, 0.8, 0.8, 0.8,
		0.05, 0.05, 0, 0.8, 0.8, 0.8,
		-0.05, 0.05, 0, 0.8, 0.8, 0.8,
			
		0, 0, 0, 0.6, 0.6, 0.6,
		-0.05, 0.05, 0, 0.6, 0.6, 0.6,
		-0.05, -0.05, 0, 0.6, 0.6, 0.6,
		
		0, 0, 0, 0.8, 0.8, 0.8,
		-0.05, -0.05, 0, 0.8, 0.8, 0.8,
		0.05, -0.05, 0, 0.8, 0.8, 0.8,
		
		0, 0, 0, 0.6, 0.6, 0.6,
		0.05, 0.05, 0, 0.6, 0.6, 0.6,
		0.05, -0.05, 0, 0.6, 0.6, 0.6
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	}
	Update()
	{
	
	}
	
	OnCollisionEnter(other){
	
	}

	OnTriggerEnter(other){
		
	}
}

class Coin extends GameObject
{
	constructor()
	{
		super();
		this.name = "Coin";
		this.collissionRadius = 0.05;
		this.isTrigger = true;
		this.primitiveType = gl.TRIANGLE_FAN;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
			0, 0, 0, 1, 0.8, 0,
			0.04,0.0, 0, 1, 0.8, 0,
			0.0360,0.0174, 0, 1, 0.8, 0,
			0.0249,0.0313, 0, 1, 0.8, 0,
			0.0089,0.0390, 0, 1, 0.8, 0,
			-0.0089,0.0390, 0, 1, 0.8, 0,
			-0.0249,0.0313, 0, 1, 0.8, 0,
			-0.0360,0.0174, 0, 1, 0.8, 0,
			-0.04,0.0, 0, 1, 0.8, 0,
			-0.0360,-0.0174, 0, 1, 0.8, 0,
			-0.0249,-0.0313, 0, 1, 0.8, 0,
			-0.0089,-0.0390, 0, 1, 0.8, 0,
			0.0089,-0.0390, 0, 1, 0.8, 0,
			0.0249,-0.0313, 0, 1, 0.8, 0,
			0.0360,-0.0174, 0, 1, 0.8, 0,
			0.04,0.0, 0, 1, 0.8, 0,
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	}
	Update()
	{
		this.angVelocity = [0,-0.1,0];
		this.Move();
	}
	
	OnCollisionEnter(other){

	}

	OnTriggerEnter(other){
		if (other.name == "Player"){
			m.score += 1
			document.getElementById("score").innerHTML = m.score;
			m.DestroyObject(this.id);
		}
	}
}

class Enemy extends GameObject
{
	constructor()
	{
		super();
		this.name = "Enemy";
		this.collissionRadius = 0.08;
		this.direction = false;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
			0, 0.11, 0, 1, 0, 0.8,
			-0.03, 0, 0, 1, 0, 0.8,
			0.03, 0, 0, 1, 0, 0.8,

			0.04, -0.09, 0, 0, 1, 0,
			-0.03, 0, 0, 0, 1, 0,
			0.03, 0, 0, 0, 1, 0,
			
			-0.04, -0.09, 0, 0, 1, 0,
			-0.03, 0, 0, 0, 1, 0,
			0.03, 0, 0, 0, 1, 0,

			0, -0.12, 0, 0, 1, 0,
			0.05, 0, 0, 0, 1, 0,
			-0.05, 0, 0, 0, 1, 0,
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	}
	Update()
	{
			if(this.direction){
				this.tranform.doRotations(this.rot);
				var tv = this.tranform.forward;
				for(let i = 0; i < 3; i++)
				{
					this.velocity[i] = tv[i] * 0.006;
				}
			} else {
				this.tranform.doRotations(this.rot);
				var tv = this.tranform.forward;
				for(let i = 0; i < 3; i++)
				{
					this.velocity[i] = tv[i] * -0.006;
				}
			} 
			this.Move();
	}
	
	OnCollisionEnter(other){
		if (other.name == "Wall" && !this.direction){
			this.direction = true;
		} else if (other.name == "Wall" && this.direction){
			this.direction = false;
		}
	}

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
		this.collissionRadius = 0.05;
		this.primitiveType = gl.TRIANGLE_FAN;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
			0, 0, 0, 0, 0.4, 1,
			0.04,0.0, 0, 0, 0.8, 1,
			0.0360,0.0174, 0, 0, 0.8, 1,
			0.0249,0.0313, 0, 0, 0.8, 1,
			0.0089,0.0390, 0, 0, 0.8, 1,
			-0.0089,0.0390, 0, 0, 0.8, 1,
			-0.0249,0.0313, 0, 0, 0.8, 1,
			-0.0360,0.0174, 0, 0, 0.8, 1,
			-0.04,0.0, 0, 0, 0.8, 1,
			-0.0360,-0.0174, 0, 0, 0.8, 1,
			-0.0249,-0.0313, 0, 0, 0.8, 1,
			-0.0089,-0.0390, 0, 0, 0.8, 1,
			0.0089,-0.0390, 0, 0, 0.8, 1,
			0.0249,-0.0313, 0, 0, 0.8, 1,
			0.0360,-0.0174, 0, 0, 0.8, 1,
			0.04,0.0, 0, 0, 0.8, 1		,
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	}
	Update()
	{
		this.tranform.doRotations(this.rot);
		var tv = this.tranform.forward;
		for(let i = 0; i < 3; i++)
		{
			this.velocity[i] = tv[i] * 0.012;
		}
		this.Move();
	}
	
	OnCollisionEnter(other){
	
	}

	OnTriggerEnter(other){
		if (other.name == "Enemy"){	
			m.DestroyObject(other.id);
			m.DestroyObject(this.id)
		}
		if (other.name == "Wall"){
			m.DestroyObject(this.id);
		}
	}
}
