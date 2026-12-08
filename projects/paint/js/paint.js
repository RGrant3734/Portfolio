// WebGL_Interface class from class
class WebGL_Interface
	{
		constructor()
		{
			gl.viewport(0,0, gl.canvas.width, gl.canvas.height);
			gl.clearColor(1,1,1,1);
			gl.clear(gl.COLOR_BUFFER_BIT);
			var vertexShaderSource = document.getElementById("2dVertexShader").text;
			var fragmentShaderSource = document.getElementById("2dFragmentShader").text;
			var vertexShader = this.createShader(gl.VERTEX_SHADER, vertexShaderSource);
			var fragmentShader = this.createShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
			this.program = this.createProgram(vertexShader, fragmentShader);
			gl.useProgram(this.program);					
		}
		createShader(type,source)
		{
			var shader = gl.createShader(type);
			gl.shaderSource(shader,source);
			gl.compileShader(shader);
			var success = gl.getShaderParameter(shader,gl.COMPILE_STATUS);
			if(success){
				return shader;
			}
			console.error(gl.getShaderInfoLog(shader));
			gl.deleteShader(shader);
		}
	
		createProgram(vs,fs)
		{
			var program = gl.createProgram();
			gl.attachShader(program, vs);
			gl.attachShader(program, fs);
			gl.linkProgram(program);
			var success = gl.getProgramParameter(program,gl.LINK_STATUS);
			if(success){
				return program;
			}
			console.error(gl.getProgramInfoLog(program));
			gl.deleteProgram(program);
		}
	}
	
class main
{	
	constructor()
	{
	this.x = 10;
	this.myWEBGL = new WebGL_Interface;
	this.program = this.myWEBGL.program;
	this.myShapes = [];
	// Specific variables for shapes
	this.space = false;
	this.pointsx = [];
	this.pointsy = [];
	}
	
	keyDown(event)
	{
		// Pressing spacebar allows 1 more input for line and polygon
		if(String.fromCharCode(event.keyCode) == " "){
			if(event.target.tagName != "BUTTON"){
				event.preventDefault();
			}
			this.space = true;
		}				
	}

	canvasHandle(event)
	{
		var rect = canvas.getBoundingClientRect();
		var realX = event.clientX - rect.left;
		var realY = event.clientY - rect.top;
		var x = -1 + 2*realX/myCanvas.width;
		var y = -1 + 2*(myCanvas.height - realY)/myCanvas.height;
		if (this.myShapes.length == 0 || this.myShapes[this.myShapes.length - 1].IsFinished) {
		// Creates new shape with selected design choices
			var temp = new Shape(myShape, myColor, myDesign);
			temp.addPoint(x, y);
			this.myShapes.push(temp);
			// Saves first point for box and circle
			if (myShape == "Box" || myShape == "Circle" ) {
				Shape.firstX = x;
				Shape.firstY = y;
				// Circle starts with no radius until the mouse moves
				this.pointsx = Array(32).fill(x);
				this.pointsy = Array(32).fill(y);
			}
		} else if (myShape == "Box") {
			// Box requires points to be input in a certain way for outline and fill
			if (myDesign == "Outline"){
				this.myShapes[this.myShapes.length - 1].addPoint(x - (x - Shape.firstX), y);
				this.myShapes[this.myShapes.length - 1].addPoint(x, y);
				this.myShapes[this.myShapes.length - 1].addPoint(x, y + (Shape.firstY - y));
			} else {
				this.myShapes[this.myShapes.length - 1].addPoint(x, y + (Shape.firstY - y));
				this.myShapes[this.myShapes.length - 1].addPoint(x - (x - Shape.firstX), y);
				this.myShapes[this.myShapes.length - 1].addPoint(x, y);
			}
		} else if (myShape == "Circle") {
			// Inputs circles points that are calculated during mouse movement
			for(let i = 0; i < 32; i++){
				this.myShapes[this.myShapes.length - 1].addPoint(this.pointsx[i], this.pointsy[i]);
			}
		} else {
			this.myShapes[this.myShapes.length - 1].addPoint(x, y);
		}
		gl.clear(gl.COLOR_BUFFER_BIT);
		this.renderAll();
	}
	
	mouseMove(event) 
	{
		if (this.myShapes.length != 0 && !this.myShapes[this.myShapes.length - 1].IsFinished) {
			gl.clear(gl.COLOR_BUFFER_BIT);
			var rect = canvas.getBoundingClientRect();
			var realX = event.clientX - rect.left;
			var realY = event.clientY - rect.top;
			var x = -1 + 2*realX/myCanvas.width;
			var y = -1 + 2*(myCanvas.height - realY)/myCanvas.height;
			// Creates box
			if (myShape == "Box"){
				this.myShapes[this.myShapes.length - 1].tempAdd(Shape.firstX, y);
				this.myShapes[this.myShapes.length - 1].tempAdd(x, y);
				this.myShapes[this.myShapes.length - 1].tempAdd(x, Shape.firstY);
				this.renderAll();
				this.myShapes[this.myShapes.length - 1].tempRemove();
				this.myShapes[this.myShapes.length - 1].tempRemove();
				this.myShapes[this.myShapes.length - 1].tempRemove();
			} else if (myShape == "Circle"){
				// Generates circle based on first point and mouse location
				this.myShapes[this.myShapes.length - 1].tempAdd(x, Shape.firstY);
				this.renderAll();
				this.myShapes[this.myShapes.length - 1].tempRemove();
				this.radius = Math.abs(Shape.firstX - x);
				for (let i = 0; i < 32; i++){
					this.angle = 2 * Math.PI * i / 31;
					this.tempx = Shape.firstX + this.radius * Math.cos(this.angle);
					this.tempy = Shape.firstY + this.radius * Math.sin(this.angle);
					this.pointsx[i] = this.tempx;
					this.pointsy[i] = this.tempy;
					this.myShapes[this.myShapes.length - 1].tempAdd(this.tempx, this.tempy);
				}
				this.renderAll();
				for (let i = 0; i < 32; i++){
					this.myShapes[this.myShapes.length - 1].tempRemove();
				}
			} else {
				this.myShapes[this.myShapes.length - 1].tempAdd(x, y);
				this.renderAll();
				this.myShapes[this.myShapes.length - 1].tempRemove();
			}
		}
	}
		
	renderAll()
	{
		for(let i = 0; i < this.myShapes.length;i++){
			this.myShapes[i].render(this.program);
		}
	}

	clear()
	{
		this.myShapes = [];
		gl.clear(gl.COLOR_BUFFER_BIT);
	}

	menuHandle(menu)
	{
		// Changing a setting cancels a shape that is only half drawn
		if (this.myShapes.length != 0 && !this.myShapes[this.myShapes.length - 1].IsFinished) {
			this.myShapes.pop();
			gl.clear(gl.COLOR_BUFFER_BIT);
			this.renderAll();
		}				
		// Gives shapes the selected values from the menu
		switch (menu.id){
			case "myShape":
				myShape = menu.value;
				break;
			case "myColor":
				myColor = menu.value;
				break;
			case "myDesign":
				myDesign = menu.value;
				break;
			default:
				console.warn("Switch Case default");
			}
	}
		
	
	static keyD(event)
	{
		m.keyDown(event);
	}
	
	static slideH()
	{
		m.slideHandle(this);
	}
	
	static mouseH(event)
	{
		m.canvasHandle(event);
	}
	
	static mouseM(event)
	{
		m.mouseMove(event);
	}
	static menuH()
	{
		m.menuHandle(this);
	}
	
	static buttonH()
	{
		m.buttonHandle();
	}
}

class Shape
	{
		constructor(myShape, myColor, myDesign)
		{
			this.IsFinished = false;
			this.VertCount = 0;
			this.positions = [];
			this.shapeType = myShape;
			// Box and Circle require access to first point
			switch (this.shapeType){
			case "Box":
				this.firstX = 0;
				this.firstY = 0;
				break;
			case "Circle":
				this.firstX = 0;
				this.firstY = 0;
				break;
			default:
			}
			this.shapeStyle = myDesign;
			// Different colors available in the menu
			switch (myColor){
			case "R":
				this.shapeColor = [1, 0, 0];
				break;
			case "B":
				this.shapeColor = [0, 0, 1];
				break;
			case "G":
				this.shapeColor = [0, 1, 0];
				break;
			case "Bl":
				this.shapeColor = [0, 0, 0];
				break;
			case "W":
				this.shapeColor = [1, 1, 1];
				break;
			default:
				this.shapeColor = [1, 0, 0];
			}
			this.positionBuffer = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
		}
		
		addPoint(x, y)
		{
			// Each shape type has a slightly different way of either pushing points or knowing when the shape is finished
			switch (this.shapeType){
			case "Box":
				this.positions.push(x, y, 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
				if ( this.VertCount == 2){
					this.IsFinished = true;
				}
				break;
			case "Line":
				this.positions.push(x, y, 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
				if ( m.space){
					this.IsFinished = true;
					m.space = false;
				}
				break;
			case "Circle":
				if (this.VertCount == 0) {
					this.positions.push(x, y, 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
					gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
					gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
					this.VertCount++
				} else {
					this.positions.push(m.pointsx[this.VertCount - 1], m.pointsy[this.VertCount - 1], 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
					gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
					gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
					this.VertCount++
					if ( this.VertCount == 33){
						this.IsFinished = true;
					}
				}
				break;
			case "Triangle": 
				this.positions.push(x, y, 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
				if ( this.VertCount == 3){
					this.IsFinished = true;
				}
				break;
			case "Polygon":	
				this.positions.push(x, y, 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
				if ( m.space){
					this.IsFinished = true;
					m.space = false;
				}
				break;
			default:
				//Red Outline Triangle
				this.positions.push(x, y, 0, this.shapeColor[0], this.shapeColor[1], this.shapeColor[2]);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
				if ( this.VertCount == 3){
					this.IsFinished = true;
				}
			}
		}
		
		tempAdd(x, y)
		{
			// Adds the temporary point from mouse
			if (this.shapeType == "Box") {
				this.positions.push(x, y, 0, this.shapeColor[0] + 0.7, this.shapeColor[1]+ 0.7, this.shapeColor[2]+ 0.7);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
			} else if (this.shapeType == "Circle"){
				this.positions.push(x, y, 0, this.shapeColor[0] + 0.7, this.shapeColor[1]+ 0.7, this.shapeColor[2]+ 0.7);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
			} else {
				this.positions.push(x, y, 0, this.shapeColor[0] + 0.7, this.shapeColor[1]+ 0.7, this.shapeColor[2]+ 0.7);
				gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
				gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
				this.VertCount++
			}
		}
		
		tempRemove()
		{
			// Removes temporary point
			for(let i = 0; i < 6; i++){
				this.positions.pop();
			}
			gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.positions), gl.STATIC_DRAW);
			this.VertCount--
		}
		
		render(program)
		{
			gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
			var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
			var colorAttributeLocation = gl.getAttribLocation(program, "a_color");
			gl.enableVertexAttribArray(positionAttributeLocation);
			gl.enableVertexAttribArray(colorAttributeLocation);
			
			// Renders each shape, very slight differences between shapes, mainly due to prim type
			switch (this.shapeType){
			case "Box":
				var size = 3;
				var type = gl.FLOAT;
				var normalize = false;
				var stride = 6*Float32Array.BYTES_PER_ELEMENT;
				var offset = 0;	
				gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
				gl.vertexAttribPointer(colorAttributeLocation, 
				3,
				gl.FLOAT, 
				gl.FALSE,  
				6*Float32Array.BYTES_PER_ELEMENT,
				3*Float32Array.BYTES_PER_ELEMENT)
				var primitiveType = gl.LINE_LOOP;
				if(this.IsFinished && this.shapeStyle == "Fill"){
					primitiveType = gl.TRIANGLE_STRIP;
				}
				var offset = 0;
				gl.drawArrays(primitiveType, offset, this.VertCount);
				break;
			case "Line":
				var size = 3;
				var type = gl.FLOAT;
				var normalize = false;
				var stride = 6*Float32Array.BYTES_PER_ELEMENT;
				var offset = 0;	
				gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
				gl.vertexAttribPointer(colorAttributeLocation, 
				3,
				gl.FLOAT, 
				gl.FALSE,  
				6*Float32Array.BYTES_PER_ELEMENT,
				3*Float32Array.BYTES_PER_ELEMENT)
				var primitiveType = gl.LINE_STRIP;
				var offset = 0;
				gl.drawArrays(primitiveType, offset, this.VertCount);
				break;
			case "Circle":
				var size = 3;
				var type = gl.FLOAT;
				var normalize = false;
				var stride = 6*Float32Array.BYTES_PER_ELEMENT;
				var offset = 0;	
				gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
				gl.vertexAttribPointer(colorAttributeLocation, 
				3,
				gl.FLOAT, 
				gl.FALSE,  
				6*Float32Array.BYTES_PER_ELEMENT,
				3*Float32Array.BYTES_PER_ELEMENT)
				var primitiveType = gl.LINE_LOOP;
				if(this.IsFinished && this.shapeStyle == "Fill"){
					primitiveType = gl.TRIANGLE_FAN;
				}
				var offset = 0;
				if(primitiveType == gl.LINE_LOOP && this.VertCount > 2){
					// The first point is the center, which an outline leaves out
					gl.drawArrays(primitiveType, 1, this.VertCount - 1);
				} else {
					gl.drawArrays(primitiveType, offset, this.VertCount);
				}
				break;
			case "Triangle": 
				var size = 3;
				var type = gl.FLOAT;
				var normalize = false;
				var stride = 6*Float32Array.BYTES_PER_ELEMENT;
				var offset = 0;	
				gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
				gl.vertexAttribPointer(colorAttributeLocation, 
				3,
				gl.FLOAT, 
				gl.FALSE,  
				6*Float32Array.BYTES_PER_ELEMENT,
				3*Float32Array.BYTES_PER_ELEMENT)
				var primitiveType = gl.LINE_LOOP;
				if(this.IsFinished && this.shapeStyle == "Fill"){
					primitiveType = gl.TRIANGLES;
				}
				var offset = 0;
				gl.drawArrays(primitiveType, offset, this.VertCount);
				break;
			case "Polygon":	
				var size = 3;
				var type = gl.FLOAT;
				var normalize = false;
				var stride = 6*Float32Array.BYTES_PER_ELEMENT;
				var offset = 0;	
				gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
				gl.vertexAttribPointer(colorAttributeLocation, 
				3,
				gl.FLOAT, 
				gl.FALSE,  
				6*Float32Array.BYTES_PER_ELEMENT,
				3*Float32Array.BYTES_PER_ELEMENT)
				var primitiveType = gl.LINE_LOOP;
				if(this.IsFinished && this.shapeStyle == "Fill"){
					primitiveType = gl.TRIANGLE_FAN;
				}
				var offset = 0;
				gl.drawArrays(primitiveType, offset, this.VertCount);
				break;
			default:
				//Triangle 
				var size = 3;
				var type = gl.FLOAT;
				var normalize = false;
				var stride = 6*Float32Array.BYTES_PER_ELEMENT;
				var offset = 0;
				gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
				gl.vertexAttribPointer(colorAttributeLocation, 
				3,
				gl.FLOAT, 
				gl.FALSE,  
				6*Float32Array.BYTES_PER_ELEMENT,
				3*Float32Array.BYTES_PER_ELEMENT)
				var primitiveType = gl.LINE_LOOP;
				if(this.IsFinished && this.shapeStyle == "Fill"){
					primitiveType = gl.TRIANGLES;
				}
				var offset = 0;
				gl.drawArrays(primitiveType, offset, this.VertCount);
			}				
		}
	}
