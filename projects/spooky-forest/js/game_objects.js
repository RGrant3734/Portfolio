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
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		this.vertices =
		[
			-1000,0,-1000,0.25,0.31,0.07,
			1000,0, -1000,0.25,0.31,0.07,
			-1000,0,1000,0.25,0.31,0.07,
			1000, 0,1000,0.25,0.31,0.07
			
		];
	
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
	 
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
	}
}
class Tree extends GameObject
{
	constructor()
	{
		super();
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.name = "Tree";
		this.collissionRadius = 0.1;
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var radius = Math.random()*1.5+1;
		const stacks = 10;
		const sectors = 10;
		this.vertices = [];

		for (let i = 0; i < stacks; ++i) {
			var lat0 = Math.PI * (-0.5 + i / stacks); 
			var lat1 = Math.PI * (-0.5 + (i + 1) / stacks);
			var z0 = Math.sin(lat0);
			var zr0 = Math.cos(lat0);

			var z1 = Math.sin(lat1);
			var zr1 = Math.cos(lat1);

			for (let j = 0; j < sectors; ++j) {
				var lng0 = 2 * Math.PI * (j / sectors);
				var lng1 = 2 * Math.PI * ((j + 1) / sectors);
				var x0 = Math.cos(lng0);
				var y0 = Math.sin(lng0);
				var x1 = Math.cos(lng1);
				var y1 = Math.sin(lng1);

				var offsetY = 3.5;
				var offsetZ = -0.15;
				
				this.vertices.push(radius * x0 * zr0, radius * z0 + offsetY, radius * y0 * zr0 + offsetZ);
				this.vertices.push(0.29, 0.64, 0.14);

				this.vertices.push(radius * x0 * zr1, radius * z1 + offsetY, radius * y0 * zr1 + offsetZ);
				this.vertices.push(0.29, 0.54, 0.14);

				this.vertices.push(radius * x1 * zr1, radius * z1 + offsetY, radius * y1 * zr1 + offsetZ);
				this.vertices.push(0.29, 0.64, 0.14);

				this.vertices.push(radius * x0 * zr0, radius * z0 + offsetY, radius * y0 * zr0 + offsetZ);
				this.vertices.push(0.29, 0.64, 0.14);

				this.vertices.push(radius * x1 * zr1, radius * z1 + offsetY, radius * y1 * zr1 + offsetZ);
				this.vertices.push(0.29, 0.54, 0.14);

				this.vertices.push(radius * x1 * zr0, radius * z0 + offsetY, radius * y1 * zr0 + offsetZ);
				this.vertices.push(0.29, 0.64, 0.14);
			}
		}


		this.vertices.push(
		
			-0.5,4,-0.25,.54,.27,.07,
			-0.5,-0.5,-0.25,.54,.27,.07,
			-0.25,-0.5,-0.5,.54,.27,.07,
			
			-0.25,-0.5,-0.5,.54,.27,.07,
			-0.5,4,-0.25,.54,.27,.07,
			-0.25,4,-0.5,.54,.27,.07,
			
			-0.25,4,-0.5, .54,.27,.07,
			0.0,4,-0.433, .54,.27,.07,
			0.0,-0.5,-0.433, .54,.27,.07,

			0.0,-0.5,-0.433, .54,.27,.07,
			-0.25,-0.5,-0.5, .54,.27,.07,
			-0.25,4,-0.5, .54,.27,.07,

			0.0,4,-0.433, .54,.27,.07,
			0.25,4,-0.25, .54,.27,.07,
			0.25,-0.5,-0.25, .54,.27,.07,

			0.25,-0.5,-0.25, .54,.27,.07,
			0.0,-0.5,-0.433, .54,.27,.07,
			0.0,4,-0.433, .54,.27,.07,

			0.25,4,-0.25, .54,.27,.07,
			0.25,4,0.0, .54,.27,.07,
			0.25,-0.5,0.0, .54,.27,.07,

			0.25,-0.5,0.0, .54,.27,.07,
			0.25,-0.5,-0.25, .54,.27,.07,
			0.25,4,-0.25, .54,.27,.07,

			0.25,4,0.0, .54,.27,.07,
			0.0,4,0.25, .54,.27,.07,
			0.0,-0.5,0.25, .54,.27,.07,

			0.0,-0.5,0.25, .54,.27,.07,
			0.25,-0.5,0.0, .54,.27,.07,
			0.25,4,0.0, .54,.27,.07,

			0.0,4,0.25, .54,.27,.07,
			-0.25,4,0.0, .54,.27,.07,
			-0.25,-0.5,0.0, .54,.27,.07,

			-0.25,-0.5,0.0, .54,.27,.07,
			0.0,-0.5,0.25, .54,.27,.07,
			0.0,4,0.25, .54,.27,.07,
			
			-0.25,4,0.0, .54,.27,.07,
			-0.5,4,-0.25, .54,.27,.07,
			-0.5,-0.5,-0.25, .54,.27,.07,

			-0.5,-0.5,-0.25, .54,.27,.07,
			-0.25,-0.5,0.0, .54,.27,.07,
			-0.25,4,0.0, .54,.27,.07
		);
	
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
	 
	 gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
	OnCollisionEnter(other){

	}
	OnTriggerEnter(other){

	}
}
class Rock extends GameObject
{
	constructor()
	{
		super();
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.name = "Rock";
		this.collissionRadius = 2.0;
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var radius = Math.random()*1.5+1;
		const stacks = 10; 
		const sectors = 10;
		this.vertices = [];

		for (let i = Math.floor(stacks/2); i < stacks; ++i) {
			var lat0 = Math.PI * (-0.5 + i / stacks);      
			var lat1 = Math.PI * (-0.5 + (i + 1) / stacks);
			var z0 = Math.sin(lat0);
			var zr0 = Math.cos(lat0);

			var z1 = Math.sin(lat1);
			var zr1 = Math.cos(lat1);

			for (let j = 0; j < sectors; ++j) {
				var lng0 = 2 * Math.PI * (j / sectors);
				var lng1 = 2 * Math.PI * ((j + 1) / sectors);
				var x0 = Math.cos(lng0);
				var y0 = Math.sin(lng0);
				var x1 = Math.cos(lng1);
				var y1 = Math.sin(lng1);
				
				var offsetY = -0.5;
				var offsetZ = -0.15;
				
				this.vertices.push(radius * x0 * zr0, radius * z0 + offsetY, radius * y0 * zr0);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x0 * zr1, radius * z1 + offsetY, radius * y0 * zr1);
				this.vertices.push(0.62, 0.62, 0.62);

				this.vertices.push(radius * x1 * zr1, radius * z1 + offsetY, radius * y1 * zr1);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x0 * zr0, radius * z0 + offsetY, radius * y0 * zr0);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x1 * zr1, radius * z1 + offsetY, radius * y1 * zr1);
				this.vertices.push(0.62, 0.62, 0.62);

				this.vertices.push(radius * x1 * zr0, radius * z0 + offsetY, radius * y1 * zr0);
				this.vertices.push(0.59, 0.59, 0.59);
			}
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
	 
	 gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
	OnCollisionEnter(other){

	}
	OnTriggerEnter(other){

	}
}

class Enemy extends GameObject
{
	constructor()
	{
		super();
		m.CreateObject(2,Goal,[0,0,0],[0,0,0]);
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.name = "Enemy";
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		var radius = 2.0;
		var stacks = 10; 
		var sectors = 10; 
		this.vertices = [];
		this.dist = 0;
		this.direction = 0;

		for (let i = 0; i < stacks; ++i) {
			var lat0 = Math.PI * (-0.5 + i / stacks);     
			var lat1 = Math.PI * (-0.5 + (i + 1) / stacks);
			var z0 = Math.sin(lat0);
			var zr0 = Math.cos(lat0);
			
			var z1 = Math.sin(lat1);
			var zr1 = Math.cos(lat1);

			for (let j = 0; j < sectors; ++j) {
				var lng0 = 2 * Math.PI * (j / sectors);
				var lng1 = 2 * Math.PI * ((j + 1) / sectors);
				var x0 = Math.cos(lng0);
				var y0 = Math.sin(lng0);
				var x1 = Math.cos(lng1);
				var y1 = Math.sin(lng1);
				
				this.vertices.push(radius * x0 * zr0, radius * z0, radius * y0 * zr0);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x0 * zr1, radius * z1, radius * y0 * zr1);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x1 * zr1, radius * z1, radius * y1 * zr1);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x0 * zr0, radius * z0, radius * y0 * zr0);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x1 * zr1, radius * z1, radius * y1 * zr1);
				this.vertices.push(0.59, 0.59, 0.59);

				this.vertices.push(radius * x1 * zr0, radius * z0, radius * y1 * zr0);
				this.vertices.push(0.59, 0.59, 0.59);
			}
		}
		
		radius = 1;
		stacks = 5; 
		sectors = 5; 

		for (let i = 0; i < stacks; ++i) {
			var lat0 = Math.PI * (-0.5 + i / stacks);     
			var lat1 = Math.PI * (-0.5 + (i + 1) / stacks);
			var z0 = Math.sin(lat0);
			var zr0 = Math.cos(lat0);
			
			var z1 = Math.sin(lat1);
			var zr1 = Math.cos(lat1);

			for (let j = 0; j < sectors; ++j) {
				var lng0 = 2 * Math.PI * (j / sectors);
				var lng1 = 2 * Math.PI * ((j + 1) / sectors);
				var x0 = Math.cos(lng0);
				var y0 = Math.sin(lng0);
				var x1 = Math.cos(lng1);
				var y1 = Math.sin(lng1);
				
				var offsetX = -1.5;
				
				this.vertices.push(radius * x0 * zr0 + offsetX, radius * z0, radius * y0 * zr0);
				this.vertices.push(0.95, 0.28, 0.25);

				this.vertices.push(radius * x0 * zr1 + offsetX, radius * z1, radius * y0 * zr1);
				this.vertices.push(0.95, 0.28, 0.25);

				this.vertices.push(radius * x1 * zr1 + offsetX, radius * z1, radius * y1 * zr1);
				this.vertices.push(0.95, 0.28, 0.25);

				this.vertices.push(radius * x0 * zr0 + offsetX, radius * z0, radius * y0 * zr0);
				this.vertices.push(0.95, 0.28, 0.25);

				this.vertices.push(radius * x1 * zr1 + offsetX, radius * z1, radius * y1 * zr1);
				this.vertices.push(0.95, 0.28, 0.25);

				this.vertices.push(radius * x1 * zr0 + offsetX, radius * z0, radius * y1 * zr0);
				this.vertices.push(0.95, 0.28, 0.25);
			}
		}
		
		for (let i = 0; i < stacks; ++i) {
			var lat0 = Math.PI * (-0.5 + i / stacks);       // from -pi/2 to +pi/2
			var lat1 = Math.PI * (-0.5 + (i + 1) / stacks);
			var z0 = Math.sin(lat0);
			var zr0 = Math.cos(lat0);
			
			var z1 = Math.sin(lat1);
			var zr1 = Math.cos(lat1);

			for (let j = 0; j < sectors; ++j) {
				var lng0 = 2 * Math.PI * (j / sectors);
				var lng1 = 2 * Math.PI * ((j + 1) / sectors);
				var x0 = Math.cos(lng0);
				var y0 = Math.sin(lng0);
				var x1 = Math.cos(lng1);
				var y1 = Math.sin(lng1);
				
				var offsetX = 1.1;
				var offsetY = -0.4;
				this.vertices.push(radius * x0 * zr0 + offsetX, radius * z0 + offsetY, radius * y0 * zr0);
				this.vertices.push(0, 0, 0);

				this.vertices.push(radius * x0 * zr1 + offsetX, radius * z1 + offsetY, radius * y0 * zr1);
				this.vertices.push(0, 0, 0);

				this.vertices.push(radius * x1 * zr1 + offsetX, radius * z1 + offsetY, radius * y1 * zr1);
				this.vertices.push(0, 0, 0);

				this.vertices.push(radius * x0 * zr0 + offsetX, radius * z0 + offsetY, radius * y0 * zr0);
				this.vertices.push(0, 0, 0);

				this.vertices.push(radius * x1 * zr1 + offsetX, radius * z1 + offsetY, radius * y1 * zr1);
				this.vertices.push(0, 0, 0);

				this.vertices.push(radius * x1 * zr0 + offsetX, radius * z0 + offsetY, radius * y1 * zr0);
				this.vertices.push(0, 0, 0);
			}
		}
	
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update() {
	if (this.dist >= 5) {
		this.dist = 0;
		this.direction = Math.floor(Math.random() * 4);

		if (this.direction === 0) {         
			this.rot[1] = 0;
		} else if (this.direction === 1) {  
			this.rot[1] = Math.PI;
		} else if (this.direction === 2) {  
			this.rot[1] = Math.PI / 2;
		} else {                            
			this.rot[1] = -Math.PI / 2;
		}
	}

	if (this.direction === 0) {
		this.loc[0] += 0.05;
	} else if (this.direction === 1) {
		this.loc[0] -= 0.05;
	} else if (this.direction === 2) {
		this.loc[2] -= 0.05;
	} else {
		this.loc[2] += 0.05;
	}

	this.dist += 0.05;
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
	 
	 gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
}

class Camera extends GameObject
{
	constructor()
	{
		super();
		this.collissionRadius = 0.5;	
	}
	Update()
{
	this.velocity = [0, 0, 0];

	if("A" in m.Keys && m.Keys["A"]) {
		this.rot[1] += .07;
	}
	if("D" in m.Keys && m.Keys["D"]) {
		this.rot[1] -= .07;
	}
	if("W" in m.Keys && m.Keys["W"]) {
		this.transform.doRotations(this.rot);
		this.velocity[0] -= this.transform.forward[0] * .25;
		this.velocity[2] -= this.transform.forward[2] * .25;
	}
	if("S" in m.Keys && m.Keys["S"]) {
		this.transform.doRotations(this.rot);
		this.velocity[0] += this.transform.forward[0] * .25;
		this.velocity[2] += this.transform.forward[2] * .25;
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
		
	}
	OnTriggerEnter(other){
		if(other.name == "fail"){
			this.loc = [0,0.5,0];
		}
	}
}

class Moon extends GameObject
{
	constructor()
	{
		super();
		this.angVelocity = [0,0,0];
		this.isTrigger = false;
		this.buffer=gl.createBuffer();
		this.colorBuffer = gl.createBuffer();
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		const radius = 6.0;
		const stacks = 10; 
		const sectors = 10; 
		this.vertices = [];

		for (let i = 0; i < stacks; ++i) {
			var lat0 = Math.PI * (-0.5 + i / stacks); 
			var lat1 = Math.PI * (-0.5 + (i + 1) / stacks);
			var z0 = Math.sin(lat0);
			var zr0 = Math.cos(lat0);

			var z1 = Math.sin(lat1);
			var zr1 = Math.cos(lat1);

			for (let j = 0; j < sectors; ++j) {
				var lng0 = 2 * Math.PI * (j / sectors);
				var lng1 = 2 * Math.PI * ((j + 1) / sectors);
				var x0 = Math.cos(lng0);
				var y0 = Math.sin(lng0);
				var x1 = Math.cos(lng1);
				var y1 = Math.sin(lng1);

				var offsetY = 15;
				var offsetZ = -3;
				
				this.vertices.push(radius * x0 * zr0, radius * z0 + offsetY, radius * y0 * zr0);
				this.vertices.push(0.89, 0.89, 0.89);

				this.vertices.push(radius * x0 * zr1, radius * z1 + offsetY, radius * y0 * zr1);
				this.vertices.push(0.82, 0.82, 0.82);

				this.vertices.push(radius * x1 * zr1, radius * z1 + offsetY, radius * y1 * zr1);
				this.vertices.push(0.89, 0.89, 0.89);

				this.vertices.push(radius * x0 * zr0, radius * z0 + offsetY, radius * y0 * zr0);
				this.vertices.push(0.89, 0.89, 0.89);

				this.vertices.push(radius * x1 * zr1, radius * z1 + offsetY, radius * y1 * zr1);
				this.vertices.push(0.82, 0.82, 0.82);

				this.vertices.push(radius * x1 * zr0, radius * z0 + offsetY, radius * y1 * zr0);
				this.vertices.push(0.89, 0.89, 0.89);
			}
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
	 
	 gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
}

class Goal extends GameObject
{
	constructor()
	{
		super();
		this.angVelocity = [0,0,0];
		this.isTrigger = true;
		this.name = "fail";
		this.collissionRadius = 0.5;
		this.buffer=gl.createBuffer();
		this.loc=[0,0,0];
		this.rot=[0,0,0];
	}
	Update()
	{
	let enemy = null;
	for (let id in m.Solid) {
		if (m.Solid[id].name === "Enemy") {
			enemy = m.Solid[id];
			break;
		}
	}
	if (enemy) {
		this.loc[0] = enemy.loc[0];
		this.loc[2] = enemy.loc[2];
		this.loc[1] = 0;
	}

	this.Move();
	}
	Render(program)
	{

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
	 
	 gl.drawArrays(gl.TRIANGLES, 0, this.vertices.length / 6);
	}
	OnCollisionEnter(other){

	}
	OnTriggerEnter(other){

	}
}
