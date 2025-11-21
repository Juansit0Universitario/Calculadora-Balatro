export class Renderer{
  constructor(){
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl')
    if(!gl) throw new Error('WebGL not supported')
    this.gl = gl
    this.canvas = canvas
  }
  setSize(w,h){
    const gl = this.gl
    this.canvas.width = Math.max(1, Math.floor(w))
    this.canvas.height = Math.max(1, Math.floor(h))
    gl.viewport(0,0,this.canvas.width, this.canvas.height)
  }
  render({scene}){
    const gl = this.gl
    gl.clear(gl.COLOR_BUFFER_BIT)
    scene.draw(gl)
  }
}

export class Program{
  constructor(gl, { vertex, fragment, uniforms }){
    this.gl = gl
    this.program = this._createProgram(vertex, fragment)
    this.uniforms = uniforms || {}
    this._uniformLocations = {}
    for(const key of Object.keys(this.uniforms)){
      this._uniformLocations[key] = gl.getUniformLocation(this.program, key)
    }
  }
  _compile(type, src){
    const gl = this.gl
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if(!gl.getShaderParameter(sh, gl.COMPILE_STATUS)){
      throw new Error(gl.getShaderInfoLog(sh)||'Shader compile error')
    }
    return sh
  }
  _createProgram(vs, fs){
    const gl = this.gl
    const p = gl.createProgram()
    const v = this._compile(gl.VERTEX_SHADER, vs)
    const f = this._compile(gl.FRAGMENT_SHADER, fs)
    gl.attachShader(p, v); gl.attachShader(p, f)
    gl.linkProgram(p)
    if(!gl.getProgramParameter(p, gl.LINK_STATUS)){
      throw new Error(gl.getProgramInfoLog(p)||'Program link error')
    }
    return p
  }
  use(){ this.gl.useProgram(this.program) }
  setUniforms(){
    const gl = this.gl
    for(const [key, obj] of Object.entries(this.uniforms)){
      const loc = this._uniformLocations[key]
      if(!loc) continue
      const v = obj.value
      if(typeof v === 'number') gl.uniform1f(loc, v)
      else if(Array.isArray(v)){
        if(v.length===2) gl.uniform2f(loc, v[0], v[1])
        else if(v.length===3) gl.uniform3f(loc, v[0], v[1], v[2])
        else if(v.length===4) gl.uniform4f(loc, v[0], v[1], v[2], v[3])
      } else if(typeof v === 'boolean') gl.uniform1i(loc, v?1:0)
    }
  }
}

export class Triangle{
  constructor(gl){
    this.gl = gl
    // Fullscreen triangle
    this.positions = new Float32Array([-1,-1, 3,-1, -1,3])
    this.uvs = new Float32Array([0,0, 2,0, 0,2])
  }
}

export class Mesh{
  constructor(gl, { geometry, program }){
    this.gl = gl
    this.geometry = geometry
    this.program = program
    this._posBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this._posBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, this.geometry.positions, gl.STATIC_DRAW)
    this._uvBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, this._uvBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, this.geometry.uvs, gl.STATIC_DRAW)
    this._posLoc = gl.getAttribLocation(this.program.program, 'position')
    this._uvLoc = gl.getAttribLocation(this.program.program, 'uv')
  }
  draw(gl){
    this.program.use()
    this.program.setUniforms()
    // position
    gl.bindBuffer(gl.ARRAY_BUFFER, this._posBuffer)
    gl.enableVertexAttribArray(this._posLoc)
    gl.vertexAttribPointer(this._posLoc, 2, gl.FLOAT, false, 0, 0)
    // uv
    gl.bindBuffer(gl.ARRAY_BUFFER, this._uvBuffer)
    gl.enableVertexAttribArray(this._uvLoc)
    gl.vertexAttribPointer(this._uvLoc, 2, gl.FLOAT, false, 0, 0)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}