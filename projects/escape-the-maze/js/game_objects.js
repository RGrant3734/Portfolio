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
		this.collissionRadius = 0.75;
		this.velocity = [0,0,0];
		this.angVelocity = [0,0,0];
		this.name = "default";
		this.id = 0;
		this.prefab;
		this.transform = new Transform();
	}
	
	Move()
	{
		var tempP = [
			this.loc[0] + this.velocity[0],
			this.loc[1] + this.velocity[1],
			this.loc[2] + this.velocity[2]
		];

		var collided = false;

		if (!this.isTrigger) {
			for (var so in m.Solid) {
				if (m.Solid[so] !== this) {
					if (m.CheckCollision(tempP, this.collissionRadius, m.Solid[so].loc, m.Solid[so].collissionRadius)) {
						this.OnCollisionEnter(m.Solid[so]);
						try {
							m.Solid[so].OnCollisionEnter(this);
						} catch {}
						collided = true;
						break;
					}
				}
			}

			if (!collided) {
				this.loc = tempP;
			}
		} else {
			this.loc = tempP;
			for (var so in m.Solid) {
				if (m.CheckCollision(tempP, this.collissionRadius, m.Solid[so].loc, m.Solid[so].collissionRadius)) {
					this.OnTriggerEnter(m.Solid[so]);
					try {
						m.Solid[so].OnTriggerEnter(this);
					} catch {}
				}
			}
			for (var so in m.Trigger) {
				if (this !== m.Trigger[so]) {
					if (m.CheckCollision(tempP, this.collissionRadius, m.Trigger[so].loc, m.Trigger[so].collissionRadius)) {
						this.OnTriggerEnter(m.Trigger[so]);
						try {
							m.Trigger[so].OnTriggerEnter(this);
						} catch {}
					}
				}
			}
		}
		for (let i = 0; i < 3; i++) {
			this.rot[i] += this.angVelocity[i];
		}
	}
	
	Update()
	{
		console.error(this.name +" update() is NOT IMPLEMENTED!");
	}
	Render(program)
	{
		console.error(this.name + " render() is NOT IMPLEMENTED!");
	}	
	OnCollisionEnter(other){

	}
	OnTriggerEnter(other){

	}
}

class Ground extends GameObject
{
	constructor()
	{
		super();
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		this.picture = CreateBrick();
		this.name = "Ground";
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices =
		[
			-1000,0,-1000,0,0,
			1000,0, -1000,100,0,
			-1000,0,1000,0,100,
			1000, 0,1000,100,100,
			
		];
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.picture));

		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		//Do Nothing
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;         
		var type = gl.FLOAT;   
		var normalize = false; 
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;       
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var TexAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;									
		gl.enableVertexAttribArray(TexAttributeLocation);
		gl.vertexAttribPointer(TexAttributeLocation, size, type, normalize, stride, offset);
		
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);//gl.AVERAGE?
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);	
		
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
	 
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
	}
}

class Camera extends GameObject
{
	constructor()
	{
		super();
		this.health = 5;
		this.collissionRadius = 0.5;	
		this.name = "Player";
	}
	Update()
	{
		this.velocity = [0, 0, 0];

		if("O" in m.Keys && m.Keys["O"]) {
			this.rot[1] += .07;
		}
		if("P" in m.Keys && m.Keys["P"]) {
			this.rot[1] -= .07;
		}
		if("A" in m.Keys && m.Keys["A"]) {
			this.transform.doRotations(this.rot);
			this.velocity[0] -= this.transform.right[0] * .09;
			this.velocity[2] -= this.transform.right[2] * .09;
		}
		if("D" in m.Keys && m.Keys["D"]) {
			this.transform.doRotations(this.rot);
			this.velocity[0] += this.transform.right[0] * .09;
			this.velocity[2] += this.transform.right[2] * .09;
		}
		if("W" in m.Keys && m.Keys["W"]) {
			this.transform.doRotations(this.rot);
			this.velocity[0] -= this.transform.forward[0] * .09;
			this.velocity[2] -= this.transform.forward[2] * .09;
		}
		if("S" in m.Keys && m.Keys["S"]) {
			this.transform.doRotations(this.rot);
			this.velocity[0] += this.transform.forward[0] * .09;
			this.velocity[2] += this.transform.forward[2] * .09;
		}
		if(" " in m.Keys && m.Keys[" "] && !m.shooting)
		{			
			m.CreateObject(2,PlayerBullet,this.loc, this.rot);
			m.shooting = true;
		}
		this.Move();
	}

	Render(program)
	{
		var camLoc  = gl.getUniformLocation(program,'worldLoc');
		gl.uniform3fv(camLoc,new Float32Array(this.loc));
		var worldLoc = gl.getUniformLocation(program,'worldRotation');
		gl.uniform3fv(worldLoc,new Float32Array(this.rot));
	}
	OnCollisionEnter(other){
		if(other.name == "Enemy1"||other.name == "Enemy2"||other.name == "Enemy3"){
			document.getElementById("gameOverText").style.display = "block";
			m.state = true;
		}
		if(other.name == "Goal"){
			document.getElementById("winText").style.display = "block";
			m.state = true;
		}
	}
	OnTriggerEnter(other){
	
	}
}

class Torch extends GameObject
{
	constructor()
	{
		super();
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.name = "Torch";
		this.collissionRadius = 0.5;
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
			0.1,0,0.1,0.77,0.56,0.28,
			0.1,0.4,0.1,0.77,0.56,0.28,
			-0.1,0.4,0.1,0.77,0.56,0.28,
			
			-0.1,0.4,0.1,0.77,0.56,0.28,
			0.1,0,0.1,0.77,0.56,0.28,
			-0.1,0,0.1,0.77,0.56,0.28,
			
			-0.1,0,0.1,0.77,0.56,0.28,
			-0.1,0.4,0.1,0.77,0.56,0.28,
			-0.1,0,-0.1,0.77,0.56,0.28,
			
			-0.1,0,-0.1,0.77,0.56,0.28,
			-0.1,0.4,0.1,0.77,0.56,0.28,
			-0.1,0.4,-0.1,0.77,0.56,0.28,
			
			-0.1,0.4,-0.1,0.77,0.56,0.28,
			-0.1,0,-0.1,0.77,0.56,0.28,
			0.1,0,-0.1,0.77,0.56,0.28,
			
			0.1,0,-0.1,0.77,0.56,0.28,
			-0.1,0.4,-0.1,0.77,0.56,0.28,
			0.1,0.4,-0.1,0.77,0.56,0.28,
			
			0.1,0.4,-0.1,0.77,0.56,0.28,
			0.1,0,-0.1,0.77,0.56,0.28,
			0.1,0,0.1,0.77,0.56,0.28,
			
			0.1,0,0.1,0.77,0.56,0.28,
			0.1,0.4,0.1,0.77,0.56,0.28,
			0.1,0.4,-0.1,0.77,0.56,0.28,
			
			0.1,0.4,0.1,0.93,0.93,0,
			0.1,0.5,0.1,0.93,0.93,0,
			-0.1,0.5,0.1,0.93,0.93,0,
			
			-0.1,0.5,0.1,0.93,0.93,0,
			0.1,0.4,0.1,0.93,0.93,0,
			-0.1,0.4,0.1,0.93,0.93,0,
			
			-0.1,0.4,0.1,0.93,0.93,0,
			-0.1,0.5,0.1,0.93,0.93,0,
			-0.1,0.4,-0.1,0.93,0.93,0,
			
			-0.1,0.4,-0.1,0.93,0.93,0,
			-0.1,0.5,0.1,0.93,0.93,0,
			-0.1,0.5,-0.1,0.93,0.93,0,
			
			-0.1,0.5,-0.1,0.93,0.93,0,
			-0.1,0.4,-0.1,0.93,0.93,0,
			0.1,0.4,-0.1,0.93,0.93,0,
			
			0.1,0.4,-0.1,0.93,0.93,0,
			-0.1,0.5,-0.1,0.93,0.93,0,
			0.1,0.5,-0.1,0.93,0.93,0,
			
			0.1,0.5,-0.1,0.93,0.93,0,
			0.1,0.4,-0.1,0.93,0.93,0,
			0.1,0.4,0.1,0.93,0.93,0,
			
			0.1,0.4,0.1,0.93,0.93,0,
			0.1,0.5,0.1,0.93,0.93,0,
			0.1,0.5,-0.1,0.93,0.93,0,
			
			0.1,0.5,0.1,0.93,0.93,0,
			0.1,0.5,-0.1,0.93,0.93,0,
			-0.1,0.5,-0.1,0.93,0.93,0,
			
			-0.1,0.5,-0.1,0.93,0.93,0,
			-0.1,0.5,0.1,0.93,0.93,0,
			0.1,0.5,0.1,0.93,0.93,0
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		this.Move();
	}
	Render(program)
	{
			var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;         
		var type = gl.FLOAT; 
		var normalize = false; 
		var stride = 6*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;       
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		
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
	 
	 gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
	OnCollisionEnter(other){

	}
	OnTriggerEnter(other){

	}
}

class Enemy1 extends GameObject
{
	constructor()
	{
		super();
		this.name = "Enemy1";
		this.health = 2;
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.buffer=gl.createBuffer();
		this.count = 0;
		this.state = 0;
		this.ShotCooldown = 0;
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		this.MyPicture = enemy1_1;

		this.vertices =
		[
			//X 	Y 	Z   S   T
			-1,		-1,	0, 0,   1,
			1,		-1, 0, 1,   1,
			-1,      1, 0, 0,   0,
			1,		1,  0, 1,   0
		];
		
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		let player = null;
		for (let id in m.Solid) {
			if (m.Solid[id].name == "Player") {
				player = m.Solid[id];
				break;
			}
		}
		this.count++;
		this.ShotCooldown++;
		if(this.count == 30){
			this.MyPicture = enemy1_1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 60){
			this.MyPicture = enemy1_2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 90){
			this.MyPicture = enemy1_3;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 150){
			this.MyPicture = enemy1_2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
			this.count = 0;
		}
		if(this.ShotCooldown == 360){
			m.CreateObject(2,EnemyBullet,this.loc, player.rot);
			this.ShotCooldown = 0;
		}
		if(this.state == 0){
		this.velocity[0] = 0.05;
		} else if (this.state == 1){
		this.velocity[0] = -0.05;
		} else if (this.state == 2){
		this.velocity[2] = 0.05;
		} else {
		this.velocity[2] = -0.05;
		}
		
		this.Move();
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;
		var normalize = false; 
		
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;        
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;									
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);			
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
	 
		var FaceCamLoc = gl.getUniformLocation(program,'FaceCam');
		gl.uniform1i(FaceCamLoc,true);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		 
		gl.uniform1i(FaceCamLoc,false);
	}
	
	OnCollisionEnter(other){
		if(other.name == "Wall"||other.name == "Enemy1"||other.name == "Enemy2"||other.name == "Enemy3"){
			this.state = Math.floor(Math.random()*4);
		}
	}
	
	OnTriggerEnter(other){
		
	}
}

class Enemy2 extends GameObject
{
	constructor()
	{
		super();
		this.name = "Enemy2";
		this.health = 5;
		this.state = false;
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.buffer=gl.createBuffer();
		this.count = 0;
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		this.MyPicture = enemy2_1;

		this.vertices =
		[
			//X 	Y 	Z   S   T
			-1,		-1,	0, 0,   1,
			1,		-1, 0, 1,   1,
			-1,      1, 0, 0,   0,
			1,		1,  0, 1,   0
		];
		
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		
		this.count++;
		if(this.count == 30){
			this.MyPicture = enemy2_1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 60){
			this.MyPicture = enemy2_2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 90){
			this.MyPicture = enemy2_3;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
			this.count = 0;
		}
		if(this.state){
		this.velocity[0] = 0.15;
		} else {
		this.velocity[0] = -0.15;
		}
		this.Move();
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;
		var normalize = false; 
		
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;        
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;									
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);			
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
	 
		var FaceCamLoc = gl.getUniformLocation(program,'FaceCam');
		gl.uniform1i(FaceCamLoc,true);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		 
		gl.uniform1i(FaceCamLoc,false);
	}
	
	OnCollisionEnter(other){
		if(other.name == "Wall"||other.name == "Enemy1"||other.name == "Enemy2"||other.name == "Enemy3"){
			if(this.state){
				this.state = false;
			} else {
				this.state = true;
			}
		}
	}
	
	OnTriggerEnter(other){

	}
}

class Enemy3 extends GameObject
{
	constructor()
	{
		super();
		this.name = "Enemy3";
		this.health = 3;
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.buffer=gl.createBuffer();
		this.count = 0;
		this.state = 0;
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		this.MyPicture = enemy3_1;

		this.vertices =
		[
			//X 	Y 	Z   S   T
			-1,		-1,	0, 0,   1,
			1,		-1, 0, 1,   1,
			-1,      1, 0, 0,   0,
			1,		1,  0, 1,   0
		];
		
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		
		this.count++;
		if(this.count == 30){
			this.MyPicture = enemy3_1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 60){
			this.MyPicture = enemy3_2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 90){
			this.MyPicture = enemy3_3;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 120){
			this.MyPicture = enemy3_2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
			this.count = 0;
		}
		if(this.state == 0){
		this.velocity[0] = 0.15;
		} else if (this.state == 1){
		this.velocity[0] = -0.15;
		} else if (this.state == 2){
		this.velocity[2] = 0.15;
		} else {
		this.velocity[2] = -0.15;
		}
		
		this.Move();
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;
		var normalize = false; 
		
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;        
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;									
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);			
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
	 
		var FaceCamLoc = gl.getUniformLocation(program,'FaceCam');
		gl.uniform1i(FaceCamLoc,true);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		 
		gl.uniform1i(FaceCamLoc,false);
	}
	
	OnCollisionEnter(other){
		if(other.name == "Wall"||other.name == "Enemy1"||other.name == "Enemy2"||other.name == "Enemy3"){
			this.state = Math.floor(Math.random()*4);
		}
	}
	
	OnTriggerEnter(other){
		
	}
}

class PlayerBullet extends GameObject
{
	constructor()
	{
		super();
		this.name = "PlayerBullet";
		this.isTrigger = true;
		this.count = 0;
		this.collissionRadius = 0.5;
		this.primitiveType = gl.TRIANGLE_FAN;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.MyPicture = bullet1;
		this.vertices = [
			//X 	Y 	Z   S   T
			-1,		-1,	0, 0,   1,
			1,		-1, 0, 1,   1,
			-1,      1, 0, 0,   0,
			1,		1,  0, 1,   0
		];
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	}
	
	Update()
	{
		this.transform.doRotations(this.rot);
		var tv = this.transform.forward;
		for(let i = 0; i < 3; i++)
		{
			this.velocity[i] = tv[i] * -0.32;
		}
		this.count++;
		if(this.count == 5){
			this.MyPicture = bullet1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 10){
			this.MyPicture = bullet2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
			this.count = 0;
		}
		this.Move();
	}
	
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;   
		var normalize = false; 
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;
		var offset = 0;       
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;			
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
	}
	
	OnCollisionEnter(other){
		
	}
	
	OnTriggerEnter(other){
		if (other.name == "Wall"){
			m.CreateObject(0,Explosion,this.loc, this.rot);
			m.DestroyObject(this.id);
		}
		if(other.name == "Enemy1"||other.name == "Enemy2"||other.name == "Enemy3"){
			other.health--;
			if(other.health == 0){
			m.CreateObject(0,Explosion,this.loc, this.rot);
			m.DestroyObject(other.id);
			m.DestroyObject(this.id);
			}
			m.CreateObject(0,Explosion,this.loc, this.rot);
			m.DestroyObject(this.id);
		}
	}
}

class EnemyBullet extends GameObject
{
	constructor()
	{
		super();
		this.name = "EnemyBullet";
		this.isTrigger = true;
		this.count = 0;
		this.collissionRadius = 0.05;
		this.primitiveType = gl.TRIANGLE_FAN;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.MyPicture = bullet1;
		this.vertices = [
			//X 	Y 	Z   S   T
			-1,		-1,	0, 0,   1,
			1,		-1, 0, 1,   1,
			-1,      1, 0, 0,   0,
			1,		1,  0, 1,   0
		];
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc = [0.0,0.0,0.0];
		this.rot = [0.0,0.0,0.0];
	}
	
	Update()
	{
		this.transform.doRotations(this.rot);
		var tv = this.transform.forward;
		for(let i = 0; i < 3; i++)
		{
			this.velocity[i] = tv[i] * 0.32;
		}
		if(this.count == 5){
			this.MyPicture = bullet1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 10){
			this.MyPicture = bullet2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
			this.count = 0;
		}
		this.Move();
	}
	
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;   
		var normalize = false; 
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;
		var offset = 0;       
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;			
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
	}
	
	OnCollisionEnter(other){
					
	}
	
	OnTriggerEnter(other){
		if (other.name == "Wall"){
			m.CreateObject(0,Explosion,this.loc, this.rot);
			m.DestroyObject(this.id);
		}
		if(other.name == "Player"){
			other.health--;
			if(other.health == 0){
			m.CreateObject(0,Explosion,this.loc, this.rot);
			document.getElementById("gameOverText").style.display = "block";
			m.state = true;
			m.DestroyObject(this.id);
			}
			m.CreateObject(0,Explosion,this.loc, this.rot);
			m.DestroyObject(this.id);
		}
	}
}

class Wall extends GameObject
{
	constructor()
	{
		super();
		this.name = "Wall";
		this.wallType = Math.floor(Math.random()*4);
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.buffer=gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		this.vertices = [
		  -1, -1,  1, 0, 1,
		   1, -1,  1, 1, 1,
		   1,  1,  1, 1, 0,
		  -1, -1,  1, 0, 1,
		   1,  1,  1, 1, 0,
		  -1,  1,  1, 0, 0,

		   1, -1, -1, 0, 1,
		  -1, -1, -1, 1, 1,
		  -1,  1, -1, 1, 0,
		   1, -1, -1, 0, 1,
		  -1,  1, -1, 1, 0,
		   1,  1, -1, 0, 0,

		  -1, -1, -1, 0, 1,
		  -1, -1,  1, 1, 1,
		  -1,  1,  1, 1, 0,
		  -1, -1, -1, 0, 1,
		  -1,  1,  1, 1, 0,
		  -1,  1, -1, 0, 0,

		   1, -1,  1, 0, 1,
		   1, -1, -1, 1, 1,
		   1,  1, -1, 1, 0,
		   1, -1,  1, 0, 1,
		   1,  1, -1, 1, 0,
		   1,  1,  1, 0, 0,

		  -1,  1,  1, 0, 1,
		   1,  1,  1, 1, 1,
		   1,  1, -1, 1, 0,
		  -1,  1,  1, 0, 1,
		   1,  1, -1, 1, 0,
		  -1,  1, -1, 0, 0,

		  -1, -1, -1, 0, 1,
		   1, -1, -1, 1, 1,
		   1, -1,  1, 1, 0,
		  -1, -1, -1, 0, 1,
		   1, -1,  1, 1, 0,
		  -1, -1,  1, 0, 0,
		];
		
		if(this.wallType == 0){
			this.MyPicture = wall1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else {
			this.MyPicture = wall2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		}
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		this.Move();
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;   
		var normalize = false; 
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;
		var offset = 0;       
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;			
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
		gl.drawArrays(gl.TRIANGLES, 0, 36);
	}
}

class Goal extends GameObject
{
	constructor()
	{
		super();
		this.isTrigger = true;
		this.name = "Goal";
		this.collissionRadius = 0.5;
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices = [
		
			-0.5,4,-0.25,.98,.93,.36,
			-0.5,-0.5,-0.25,.98,.93,.36,
			-0.25,-0.5,-0.5,.98,.93,.36,
			
			-0.25,-0.5,-0.5,.98,.93,.36,
			-0.5,4,-0.25,.98,.93,.36,
			-0.25,4,-0.5,.98,.93,.36,
			
			-0.25,4,-0.5, .98,.93,.36,
			0.0,4,-0.433, .98,.93,.36,
			0.0,-0.5,-0.433, .98,.93,.36,

			0.0,-0.5,-0.433, .98,.93,.36,
			-0.25,-0.5,-0.5, .98,.93,.36,
			-0.25,4,-0.5, .98,.93,.36,

			0.0,4,-0.433, .98,.93,.36,
			0.25,4,-0.25, .98,.93,.36,
			0.25,-0.5,-0.25, .98,.93,.36,

			0.25,-0.5,-0.25, .98,.93,.36,
			0.0,-0.5,-0.433, .98,.93,.36,
			0.0,4,-0.433, .98,.93,.36,

			0.25,4,-0.25, .98,.93,.36,
			0.25,4,0.0, .98,.93,.36,
			0.25,-0.5,0.0, .98,.93,.36,

			0.25,-0.5,0.0, .98,.93,.36,
			0.25,-0.5,-0.25, .98,.93,.36,
			0.25,4,-0.25, .98,.93,.36,

			0.25,4,0.0, .98,.93,.36,
			0.0,4,0.25, .98,.93,.36,
			0.0,-0.5,0.25, .98,.93,.36,

			0.0,-0.5,0.25, .98,.93,.36,
			0.25,-0.5,0.0, .98,.93,.36,
			0.25,4,0.0, .98,.93,.36,

			0.0,4,0.25, .98,.93,.36,
			-0.25,4,0.0, .98,.93,.36,
			-0.25,-0.5,0.0, .98,.93,.36,

			-0.25,-0.5,0.0, .98,.93,.36,
			0.0,-0.5,0.25, .98,.93,.36,
			0.0,4,0.25, .98,.93,.36,
			
			-0.25,4,0.0, .98,.93,.36,
			-0.5,4,-0.25, .98,.93,.36,
			-0.5,-0.5,-0.25, .98,.93,.36,

			-0.5,-0.5,-0.25, .98,.93,.36,
			-0.25,-0.5,0.0, .98,.93,.36,
			-0.25,4,0.0, .98,.93,.36
		];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		this.Move();
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;         
		var type = gl.FLOAT; 
		var normalize = false; 
		var stride = 6*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;       
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		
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
	 
		gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
	OnCollisionEnter(other){

	}
	OnTriggerEnter(other){

	}
}

class Explosion extends GameObject
{
	constructor()
	{
		super();
		this.buffer=gl.createBuffer();
		this.count = 0;
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		this.MyPicture = explosion2;

		this.vertices =
		[
			//X 	Y 	Z   S   T
			-1,		-1,	0, 0,   1,
			1,		-1, 0, 1,   1,
			-1,      1, 0, 0,   0,
			1,		1,  0, 1,   0
		];
		
		this.MyTexture = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
		
		this.count++;
		if(this.count == 5){
			this.MyPicture = explosion2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 10){
			this.MyPicture = explosion1;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
		} else if(this.count == 15){
			this.MyPicture = explosion2;
			this.MyTexture = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
			gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,64,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(this.MyPicture));
			m.DestroyObject(this.id);
		}
		
		this.Move();
	}
	Render(program)
	{
		var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var size = 3;          
		var type = gl.FLOAT;
		var normalize = false; 
		
		var stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		var offset = 0;        
		gl.enableVertexAttribArray(positionAttributeLocation);
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset);
		
		var colorAttributeLocation = gl.getAttribLocation(program,"texcord");
		size = 2;
		type = gl.FLOAT;
		normalize = false;
		stride = 5*Float32Array.BYTES_PER_ELEMENT;	
		offset = 3*Float32Array.BYTES_PER_ELEMENT;									
		gl.enableVertexAttribArray(colorAttributeLocation);
		gl.vertexAttribPointer(colorAttributeLocation, size, type, normalize, stride, offset);
				
		gl.bindTexture(gl.TEXTURE_2D, this.MyTexture);
		//setup S
		gl.texParameteri(gl.TEXTURE_2D,	gl.TEXTURE_WRAP_S,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE
		//Sets up our T
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT); //gl.MIRRORED_REPEAT//gl.CLAMP_TO_EDGE                   
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER, gl.NEAREST);
		gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);			
		var tranLoc  = gl.getUniformLocation(program,'transform');
		gl.uniform3fv(tranLoc,new Float32Array(this.loc));
		var thetaLoc = gl.getUniformLocation(program,'rotation');
		gl.uniform3fv(thetaLoc,new Float32Array(this.rot));
	 
		var FaceCamLoc = gl.getUniformLocation(program,'FaceCam');
		gl.uniform1i(FaceCamLoc,true);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		 
		gl.uniform1i(FaceCamLoc,false);
	}
}
