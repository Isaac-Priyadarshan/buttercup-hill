var v1=Object.defineProperty,mr=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(i){throw r=[i],i}},fd=(e,t)=>{for(var r in t)v1(e,r,{get:t[r],enumerable:!0})};function Ri(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(lr[e&255]+lr[e>>8&255]+lr[e>>16&255]+lr[e>>24&255]+"-"+lr[t&255]+lr[t>>8&255]+"-"+lr[t>>16&15|64]+lr[t>>24&255]+"-"+lr[r&63|128]+lr[r>>8&255]+"-"+lr[r>>16&255]+lr[r>>24&255]+lr[i&255]+lr[i>>8&255]+lr[i>>16&255]+lr[i>>24&255]).toLowerCase()}function or(e,t,r){return Math.max(t,Math.min(r,e))}function x1(e,t){return(e%t+t)%t}function Lh(e,t,r){return(1-r)*e+r*t}function ui(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Pt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}function gd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ho(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function y1(){let e=ho("canvas");return e.style.display="block",e}function is(e){e in mc||(mc[e]=!0,console.warn(e))}function _1(e,t,r){return new Promise(function(i,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,r);break;default:i()}}setTimeout(n,r)})}function M1(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function b1(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Pi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function on(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function Ih(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Sp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Uh(e,t,r,i,a){for(let n=0,s=e.length-3;n<=s;n+=3){sa.fromArray(e,n);let o=a.x*Math.abs(sa.x)+a.y*Math.abs(sa.y)+a.z*Math.abs(sa.z),l=t.dot(sa),h=r.dot(sa),c=i.dot(sa);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function Dh(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}function S1(e,t,r,i,a,n,s,o){let l;if(t.side===ur?l=i.intersectTriangle(s,n,a,!0,o):l=i.intersectTriangle(a,n,s,t.side===Ni,o),l===null)return null;Ds.copy(o),Ds.applyMatrix4(e.matrixWorld);let h=r.ray.origin.distanceTo(Ds);return h<r.near||h>r.far?null:{distance:h,point:Ds.clone(),object:e}}function co(e,t,r,i,a,n,s,o,l,h){e.getVertexPosition(o,Ns),e.getVertexPosition(l,Ls),e.getVertexPosition(h,Is);let c=S1(e,t,r,i,Ns,Ls,Is,Oc);if(c){let u=new W;Va.getBarycoord(Oc,Ns,Ls,Is,u),a&&(c.uv=Va.getInterpolatedAttribute(a,o,l,h,u,new Me)),n&&(c.uv1=Va.getInterpolatedAttribute(n,o,l,h,u,new Me)),s&&(c.normal=Va.getInterpolatedAttribute(s,o,l,h,u,new W),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new W,materialIndex:0};Va.getNormal(Ns,Ls,Is,p.normal),c.face=p,c.barycoord=u}return c}function ln(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let a=e[r][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=a.clone():Array.isArray(a)?t[r][i]=a.slice():t[r][i]=a}}return t}function fr(e){let t={};for(let r=0;r<e.length;r++){let i=ln(e[r]);for(let a in i)t[a]=i[a]}return t}function w1(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function vd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yt.workingColorSpace}function xd(){let e=null,t=!1,r=null,i=null;function a(n,s){r(n,s),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){r=n},setContext:function(n){e=n}}}function E1(e){let t=new WeakMap;function r(o,l){let h=o.array,c=o.usage,u=h.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((f,b)=>f.start-b.start);let p=0;for(let f=1;f<u.length;f++){let b=u[p],S=u[f];S.start<=b.start+b.count+1?b.count=Math.max(b.count,S.start+S.count-b.start):(++p,u[p]=S)}u.length=p+1;for(let f=0,b=u.length;f<b;f++){let S=u[f];e.bufferSubData(h,S.start*c.BYTES_PER_ELEMENT,c,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,r(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}function T1(e,t,r,i,a,n,s){let o=new tt(0),l=n===!0?0:1,h,c,u=null,p=0,f=null;function b(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?r:t).get(w)),w}function S(R){let w=!1,I=b(R);I===null?d(o,l):I&&I.isColor&&(d(I,1),w=!0);let ie=e.xr.getEnvironmentBlendMode();ie==="additive"?i.buffers.color.setClear(0,0,0,1,s):ie==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(R,w){let I=b(w);I&&(I.isCubeTexture||I.mapping===cs)?(c===void 0&&(c=new Nt(new ri(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ln(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(ie,z,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),ua.copy(w.backgroundRotation),ua.x*=-1,ua.y*=-1,ua.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ua.y*=-1,ua.z*=-1),c.material.uniforms.envMap.value=I,c.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(ua)),c.material.toneMapped=yt.getTransfer(I.colorSpace)!==At,(u!==I||p!==I.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=I,p=I.version,f=e.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):I&&I.isTexture&&(h===void 0&&(h=new Nt(new Xa(2,2),new $t({name:"BackgroundMaterial",uniforms:ln(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=yt.getTransfer(I.colorSpace)!==At,I.matrixAutoUpdate===!0&&I.updateMatrix(),h.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||p!==I.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=I,p=I.version,f=e.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function d(R,w){R.getRGB(Fs,vd(e)),i.buffers.color.setClear(Fs.r,Fs.g,Fs.b,w,s)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),l=w,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,d(o,l)},render:S,addToRenderList:v}}function A1(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=p(null),n=a,s=!1;function o(x,P,N,G,J){let ee=!1,X=u(G,N,P);n!==X&&(n=X,h(n.object)),ee=f(x,G,N,J),ee&&b(x,G,N,J),J!==null&&t.update(J,e.ELEMENT_ARRAY_BUFFER),(ee||s)&&(s=!1,I(x,P,N,G),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return e.createVertexArray()}function h(x){return e.bindVertexArray(x)}function c(x){return e.deleteVertexArray(x)}function u(x,P,N){let G=N.wireframe===!0,J=i[x.id];J===void 0&&(J={},i[x.id]=J);let ee=J[P.id];ee===void 0&&(ee={},J[P.id]=ee);let X=ee[G];return X===void 0&&(X=p(l()),ee[G]=X),X}function p(x){let P=[],N=[],G=[];for(let J=0;J<r;J++)P[J]=0,N[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:G,object:x,attributes:{},index:null}}function f(x,P,N,G){let J=n.attributes,ee=P.attributes,X=0,ae=N.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let xe=J[Y],ge=ee[Y];if(ge===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(ge=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(ge=x.instanceColor)),xe===void 0||xe.attribute!==ge||ge&&xe.data!==ge.data)return!0;X++}return n.attributesNum!==X||n.index!==G}function b(x,P,N,G){let J={},ee=P.attributes,X=0,ae=N.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let xe=ee[Y];xe===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(xe=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(xe=x.instanceColor));let ge={};ge.attribute=xe,xe&&xe.data&&(ge.data=xe.data),J[Y]=ge,X++}n.attributes=J,n.attributesNum=X,n.index=G}function S(){let x=n.newAttributes;for(let P=0,N=x.length;P<N;P++)x[P]=0}function v(x){d(x,0)}function d(x,P){let N=n.newAttributes,G=n.enabledAttributes,J=n.attributeDivisors;N[x]=1,G[x]===0&&(e.enableVertexAttribArray(x),G[x]=1),J[x]!==P&&(e.vertexAttribDivisor(x,P),J[x]=P)}function R(){let x=n.newAttributes,P=n.enabledAttributes;for(let N=0,G=P.length;N<G;N++)P[N]!==x[N]&&(e.disableVertexAttribArray(N),P[N]=0)}function w(x,P,N,G,J,ee,X){X===!0?e.vertexAttribIPointer(x,P,N,J,ee):e.vertexAttribPointer(x,P,N,G,J,ee)}function I(x,P,N,G){S();let J=G.attributes,ee=N.getAttributes(),X=P.defaultAttributeValues;for(let ae in ee){let Y=ee[ae];if(Y.location>=0){let xe=J[ae];if(xe===void 0&&(ae==="instanceMatrix"&&x.instanceMatrix&&(xe=x.instanceMatrix),ae==="instanceColor"&&x.instanceColor&&(xe=x.instanceColor)),xe!==void 0){let ge=xe.normalized,Te=xe.itemSize,Pe=t.get(xe);if(Pe===void 0)continue;let ne=Pe.buffer,oe=Pe.type,Ae=Pe.bytesPerElement,Ne=oe===e.INT||oe===e.UNSIGNED_INT||xe.gpuType===Uo;if(xe.isInterleavedBufferAttribute){let be=xe.data,Xe=be.stride,Qe=xe.offset;if(be.isInstancedInterleavedBuffer){for(let et=0;et<Y.locationSize;et++)d(Y.location+et,be.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let et=0;et<Y.locationSize;et++)v(Y.location+et);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let et=0;et<Y.locationSize;et++)w(Y.location+et,Te/Y.locationSize,oe,ge,Xe*Ae,(Qe+Te/Y.locationSize*et)*Ae,Ne)}else{if(xe.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)d(Y.location+be,xe.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let be=0;be<Y.locationSize;be++)v(Y.location+be);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let be=0;be<Y.locationSize;be++)w(Y.location+be,Te/Y.locationSize,oe,ge,Te*Ae,Te/Y.locationSize*be*Ae,Ne)}}else if(X!==void 0){let ge=X[ae];if(ge!==void 0)switch(ge.length){case 2:e.vertexAttrib2fv(Y.location,ge);break;case 3:e.vertexAttrib3fv(Y.location,ge);break;case 4:e.vertexAttrib4fv(Y.location,ge);break;default:e.vertexAttrib1fv(Y.location,ge)}}}}R()}function ie(){C();for(let x in i){let P=i[x];for(let N in P){let G=P[N];for(let J in G)c(G[J].object),delete G[J];delete P[N]}delete i[x]}}function z(x){if(i[x.id]===void 0)return;let P=i[x.id];for(let N in P){let G=P[N];for(let J in G)c(G[J].object),delete G[J];delete P[N]}delete i[x.id]}function B(x){for(let P in i){let N=i[P];if(N[x.id]===void 0)continue;let G=N[x.id];for(let J in G)c(G[J].object),delete G[J];delete N[x.id]}}function C(){T(),s=!0,n!==a&&(n=a,h(n.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:ie,releaseStatesOfGeometry:z,releaseStatesOfProgram:B,initAttributes:S,enableAttribute:v,disableUnusedAttributes:R}}function C1(e,t,r){let i;function a(h){i=h}function n(h,c){e.drawArrays(i,h,c),r.update(c,i,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(i,h,c,u),r.update(c,i,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];r.update(p,i,1)}function l(h,c,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let b=0;b<h.length;b++)s(h[b],c[b],p[b]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,p,0,u);let b=0;for(let S=0;S<u;S++)b+=c[S]*p[S];r.update(b,i,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function R1(e,t,r,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(B){return!(B!==Vr&&i.convert(B)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let C=B===Hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==mi&&i.convert(B)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ti&&!C)}function l(B){if(B==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=r.precision!==void 0?r.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=r.logarithmicDepthBuffer===!0,p=r.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),I=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),ie=b>0,z=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:b,maxTextureSize:S,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:I,vertexTextures:ie,maxSamples:z}}function P1(e){let t=this,r=null,i=0,a=!1,n=!1,s=new ha,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||a;return a=p,i=u.length,f},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,p){r=c(u,p,0)},this.setState=function(u,p,f){let b=u.clippingPlanes,S=u.clipIntersection,v=u.clipShadows,d=e.get(u);if(!a||b===null||b.length===0||n&&!v)n?c(null):h();else{let R=n?0:i,w=R*4,I=d.clippingState||null;l.value=I,I=c(b,p,w,f);for(let ie=0;ie!==w;++ie)I[ie]=r[ie];d.clippingState=I,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function h(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,p,f,b){let S=u!==null?u.length:0,v=null;if(S!==0){if(v=l.value,b!==!0||v===null){let d=f+S*4,R=p.matrixWorldInverse;o.getNormalMatrix(R),(v===null||v.length<d)&&(v=new Float32Array(d));for(let w=0,I=f;w!==S;++w,I+=4)s.copy(u[w]).applyMatrix4(R,o),s.normal.toArray(v,I),v[I+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}function N1(e){let t=new WeakMap;function r(s,o){return o===Po?s.mapping=Ea:o===No&&(s.mapping=Ta),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===Po||o===No)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Bp(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),r(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:i,dispose:n}}function L1(e){let t=[],r=[],i=[],a=e,n=e-qa+1+Hc.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);r.push(o);let l=1/o;s>e-qa?l=Hc[s-e+qa-1]:s===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,p=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,b=6,S=3,v=2,d=1,R=new Float32Array(S*b*f),w=new Float32Array(v*b*f),I=new Float32Array(d*b*f);for(let z=0;z<f;z++){let B=z%3*2/3-1,C=z>2?0:-1,T=[B,C,0,B+2/3,C,0,B+2/3,C+1,0,B,C,0,B+2/3,C+1,0,B,C+1,0];R.set(T,S*b*z),w.set(p,v*b*z);let x=[z,z,z,z,z,z];I.set(x,d*b*z)}let ie=new Gt;ie.setAttribute("position",new rr(R,S)),ie.setAttribute("uv",new rr(w,v)),ie.setAttribute("faceIndex",new rr(I,d)),t.push(ie),a>qa&&a--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function yd(e,t,r){let i=new Sr(e,t,r);return i.texture.mapping=cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(e,t,r,i,a){e.viewport.set(t,r,i,a),e.scissor.set(t,r,i,a)}function I1(e,t,r){let i=new Float32Array(da),a=new W(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:da,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function _d(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Md(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U1(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Po||l===No,c=l===Ea||l===Ta;if(h||c){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return r===null&&(r=new Wc(e)),u=h?r.fromEquirectangular(o,u):r.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&a(f)?(r===null&&(r=new Wc(e)),u=h?r.fromEquirectangular(o):r.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function D1(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return t[i]=a,a}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let a=r(i);return a===null&&is("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function O1(e,t,r,i){let a={},n=new WeakMap;function s(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let b in p.attributes)t.remove(p.attributes[b]);for(let b in p.morphAttributes){let S=p.morphAttributes[b];for(let v=0,d=S.length;v<d;v++)t.remove(S[v])}p.removeEventListener("dispose",s),delete a[p.id];let f=n.get(p);f&&(t.remove(f),n.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,r.memory.geometries--}function o(u,p){return a[p.id]===!0||(p.addEventListener("dispose",s),a[p.id]=!0,r.memory.geometries++),p}function l(u){let p=u.attributes;for(let b in p)t.update(p[b],e.ARRAY_BUFFER);let f=u.morphAttributes;for(let b in f){let S=f[b];for(let v=0,d=S.length;v<d;v++)t.update(S[v],e.ARRAY_BUFFER)}}function h(u){let p=[],f=u.index,b=u.attributes.position,S=0;if(f!==null){let R=f.array;S=f.version;for(let w=0,I=R.length;w<I;w+=3){let ie=R[w+0],z=R[w+1],B=R[w+2];p.push(ie,z,z,B,B,ie)}}else if(b!==void 0){let R=b.array;S=b.version;for(let w=0,I=R.length/3-1;w<I;w+=3){let ie=w+0,z=w+1,B=w+2;p.push(ie,z,z,B,B,ie)}}else return;let v=new(gd(p)?Ic:Lc)(p,1);v.version=S;let d=n.get(u);d&&t.remove(d),n.set(u,v)}function c(u){let p=n.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function F1(e,t,r){let i;function a(p){i=p}let n,s;function o(p){n=p.type,s=p.bytesPerElement}function l(p,f){e.drawElements(i,f,n,p*s),r.update(f,i,1)}function h(p,f,b){b!==0&&(e.drawElementsInstanced(i,f,n,p*s,b),r.update(f,i,b))}function c(p,f,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,n,p,0,b);let S=0;for(let v=0;v<b;v++)S+=f[v];r.update(S,i,1)}function u(p,f,b,S){if(b===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let d=0;d<p.length;d++)h(p[d]/s,f[d],S[d]);else{v.multiDrawElementsInstancedWEBGL(i,f,0,n,p,0,S,0,b);let d=0;for(let R=0;R<b;R++)d+=f[R]*S[R];r.update(d,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function k1(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(n/3);break;case e.LINES:r.lines+=o*(n/2);break;case e.LINE_STRIP:r.lines+=o*(n-1);break;case e.LINE_LOOP:r.lines+=o*n;break;case e.POINTS:r.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:a,update:i}}function z1(e,t,r){let i=new WeakMap,a=new It;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,p=i.get(o);if(p===void 0||p.count!==u){let f=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",f)};p!==void 0&&p.texture.dispose();let b=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],R=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;b===!0&&(I=1),S===!0&&(I=2),v===!0&&(I=3);let ie=o.attributes.position.count*I,z=1;ie>t.maxTextureSize&&(z=Math.ceil(ie/t.maxTextureSize),ie=t.maxTextureSize);let B=new Float32Array(ie*z*4*u),C=new Mc(B,ie,z,u);C.type=ti,C.needsUpdate=!0;let T=I*4;for(let x=0;x<u;x++){let P=d[x],N=R[x],G=w[x],J=ie*z*4*x;for(let ee=0;ee<P.count;ee++){let X=ee*T;b===!0&&(a.fromBufferAttribute(P,ee),B[J+X+0]=a.x,B[J+X+1]=a.y,B[J+X+2]=a.z,B[J+X+3]=0),S===!0&&(a.fromBufferAttribute(N,ee),B[J+X+4]=a.x,B[J+X+5]=a.y,B[J+X+6]=a.z,B[J+X+7]=0),v===!0&&(a.fromBufferAttribute(G,ee),B[J+X+8]=a.x,B[J+X+9]=a.y,B[J+X+10]=a.z,B[J+X+11]=G.itemSize===4?a.w:1)}}p={count:u,texture:C,size:new Me(ie,z)},i.set(o,p),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let f=0;for(let S=0;S<h.length;S++)f+=h[S];let b=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:n}}function B1(e,t,r,i){let a=new WeakMap;function n(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),r.remove(h.instanceMatrix),h.instanceColor!==null&&r.remove(h.instanceColor)}return{update:n,dispose:s}}function hn(e,t,r){let i=e[0];if(i<=0||i>0)return e;let a=t*r,n=Jc[a];if(n===void 0&&(n=new Float32Array(a),Jc[a]=n),t!==0){i.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(n,o)}return n}function er(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function tr(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function po(e,t){let r=Kc[t];r===void 0&&(r=new Int32Array(t),Kc[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function H1(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function V1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(er(r,t))return;e.uniform2fv(this.addr,t),tr(r,t)}}function G1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(er(r,t))return;e.uniform3fv(this.addr,t),tr(r,t)}}function W1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(er(r,t))return;e.uniform4fv(this.addr,t),tr(r,t)}}function j1(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(er(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),tr(r,t)}else{if(er(r,i))return;tu.set(i),e.uniformMatrix2fv(this.addr,!1,tu),tr(r,i)}}function X1(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(er(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),tr(r,t)}else{if(er(r,i))return;eu.set(i),e.uniformMatrix3fv(this.addr,!1,eu),tr(r,i)}}function q1(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(er(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),tr(r,t)}else{if(er(r,i))return;Qc.set(i),e.uniformMatrix4fv(this.addr,!1,Qc),tr(r,i)}}function Y1(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Z1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(er(r,t))return;e.uniform2iv(this.addr,t),tr(r,t)}}function $1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(er(r,t))return;e.uniform3iv(this.addr,t),tr(r,t)}}function J1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(er(r,t))return;e.uniform4iv(this.addr,t),tr(r,t)}}function K1(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Q1(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(er(r,t))return;e.uniform2uiv(this.addr,t),tr(r,t)}}function ex(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(er(r,t))return;e.uniform3uiv(this.addr,t),tr(r,t)}}function tx(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(er(r,t))return;e.uniform4uiv(this.addr,t),tr(r,t)}}function rx(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(qc.compareFunction=dc,n=qc):n=Xc,r.setTexture2D(t||n,a)}function ix(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture3D(t||Zc,a)}function ax(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTextureCube(t||$c,a)}function nx(e,t,r){let i=this.cache,a=r.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),r.setTexture2DArray(t||Yc,a)}function sx(e){switch(e){case 5126:return H1;case 35664:return V1;case 35665:return G1;case 35666:return W1;case 35674:return j1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return Q1;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return nx}}function ox(e,t){e.uniform1fv(this.addr,t)}function lx(e,t){let r=hn(t,this.size,2);e.uniform2fv(this.addr,r)}function hx(e,t){let r=hn(t,this.size,3);e.uniform3fv(this.addr,r)}function cx(e,t){let r=hn(t,this.size,4);e.uniform4fv(this.addr,r)}function ux(e,t){let r=hn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function dx(e,t){let r=hn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function px(e,t){let r=hn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function mx(e,t){e.uniform1iv(this.addr,t)}function fx(e,t){e.uniform2iv(this.addr,t)}function gx(e,t){e.uniform3iv(this.addr,t)}function vx(e,t){e.uniform4iv(this.addr,t)}function xx(e,t){e.uniform1uiv(this.addr,t)}function yx(e,t){e.uniform2uiv(this.addr,t)}function _x(e,t){e.uniform3uiv(this.addr,t)}function Mx(e,t){e.uniform4uiv(this.addr,t)}function bx(e,t,r){let i=this.cache,a=t.length,n=po(r,a);er(i,n)||(e.uniform1iv(this.addr,n),tr(i,n));for(let s=0;s!==a;++s)r.setTexture2D(t[s]||Xc,n[s])}function Sx(e,t,r){let i=this.cache,a=t.length,n=po(r,a);er(i,n)||(e.uniform1iv(this.addr,n),tr(i,n));for(let s=0;s!==a;++s)r.setTexture3D(t[s]||Zc,n[s])}function wx(e,t,r){let i=this.cache,a=t.length,n=po(r,a);er(i,n)||(e.uniform1iv(this.addr,n),tr(i,n));for(let s=0;s!==a;++s)r.setTextureCube(t[s]||$c,n[s])}function Ex(e,t,r){let i=this.cache,a=t.length,n=po(r,a);er(i,n)||(e.uniform1iv(this.addr,n),tr(i,n));for(let s=0;s!==a;++s)r.setTexture2DArray(t[s]||Yc,n[s])}function Tx(e){switch(e){case 5126:return ox;case 35664:return lx;case 35665:return hx;case 35666:return cx;case 35674:return ux;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return fx;case 35668:case 35672:return gx;case 35669:case 35673:return vx;case 5125:return xx;case 36294:return yx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}function bd(e,t){e.seq.push(t),e.map[t.id]=t}function Ax(e,t,r){let i=e.name,a=i.length;for(jl.lastIndex=0;;){let n=jl.exec(i),s=jl.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){bd(r,h===void 0?new w0(o,e,t):new E0(o,e,t));break}else{let c=r.map[o];c===void 0&&(c=new T0(o),bd(r,c)),r=c}}}function Sd(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}function Cx(e,t){let r=e.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,r.length);for(let s=a;s<n;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}function Rx(e){yt._getMatrix(ru,yt.workingColorSpace,e);let t=`mat3( ${ru.elements.map(r=>r.toFixed(4))} )`;switch(yt.getTransfer(e)){case ys:return[t,"LinearTransferOETF"];case At:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function wd(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(i&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return r.toUpperCase()+`

`+a+`

`+Cx(e.getShaderSource(t),s)}else return a}function Px(e,t){let r=Rx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function Nx(e,t){let r;switch(t){case qh:r="Linear";break;case Yh:r="Reinhard";break;case Zh:r="Cineon";break;case Ro:r="ACESFilmic";break;case $h:r="AgX";break;case Jh:r="Neutral";break;case up:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}function Lx(){yt.getLuminanceCoefficients(zs);let e=zs.x.toFixed(4),t=zs.y.toFixed(4),r=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function Ux(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Dx(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),r[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function as(e){return e!==""}function Ed(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Td(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Fh(e){return e.replace(R0,Ox)}function Ox(e,t){let r=pt[t];if(r===void 0){let i=P0.get(t);if(i!==void 0)r=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fh(r)}function Ad(e){return e.replace(N0,Fx)}function Fx(e,t,r,i){let a="";for(let n=parseInt(t);n<parseInt(r);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Cd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kx(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ea:case Ta:t="ENVMAP_TYPE_CUBE";break;case cs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bx(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Ta&&(t="ENVMAP_MODE_REFRACTION"),t}function Hx(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Co:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case cp:t="ENVMAP_BLENDING_ADD";break}return t}function Vx(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function Gx(e,t,r,i){let a=e.getContext(),n=r.defines,s=r.vertexShader,o=r.fragmentShader,l=kx(r),h=zx(r),c=Bx(r),u=Hx(r),p=Vx(r),f=Ix(r),b=Ux(n),S=a.createProgram(),v,d,R=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(v=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,b].filter(as).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,b].filter(as).join(`
`),d.length>0&&(d+=`
`)):(v=[Cd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,b,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),d=[Cd(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,b,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.envMap?"#define "+c:"",r.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Li?"#define TONE_MAPPING":"",r.toneMapping!==Li?pt.tonemapping_pars_fragment:"",r.toneMapping!==Li?Nx("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Px("linearToOutputTexel",r.outputColorSpace),Lx(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(as).join(`
`)),s=Fh(s),s=Ed(s,r),s=Td(s,r),o=Fh(o),o=Ed(o,r),o=Td(o,r),s=Ad(s),o=Ad(o),r.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",r.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=R+v+s,I=R+d+o,ie=Sd(a,a.VERTEX_SHADER,w),z=Sd(a,a.FRAGMENT_SHADER,I);a.attachShader(S,ie),a.attachShader(S,z),r.index0AttributeName!==void 0?a.bindAttribLocation(S,0,r.index0AttributeName):r.morphTargets===!0&&a.bindAttribLocation(S,0,"position"),a.linkProgram(S);function B(P){if(e.debug.checkShaderErrors){let N=a.getProgramInfoLog(S).trim(),G=a.getShaderInfoLog(ie).trim(),J=a.getShaderInfoLog(z).trim(),ee=!0,X=!0;if(a.getProgramParameter(S,a.LINK_STATUS)===!1)if(ee=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,S,ie,z);else{let ae=wd(a,ie,"vertex"),Y=wd(a,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(S,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+ae+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(G===""||J==="")&&(X=!1);X&&(P.diagnostics={runnable:ee,programLog:N,vertexShader:{log:G,prefix:v},fragmentShader:{log:J,prefix:d}})}a.deleteShader(ie),a.deleteShader(z),C=new ks(a,S),T=Dx(a,S)}let C;this.getUniforms=function(){return C===void 0&&B(this),C};let T;this.getAttributes=function(){return T===void 0&&B(this),T};let x=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=a.getProgramParameter(S,A0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(S),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=C0++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=ie,this.fragmentShader=z,this}function Wx(e,t,r,i,a,n,s){let o=new Tl,l=new I0,h=new Set,c=[],u=a.logarithmicDepthBuffer,p=a.vertexTextures,f=a.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return h.add(T),T===0?"uv":`uv${T}`}function v(T,x,P,N,G){let J=N.fog,ee=G.geometry,X=T.isMeshStandardMaterial?N.environment:null,ae=(T.isMeshStandardMaterial?r:t).get(T.envMap||X),Y=ae&&ae.mapping===cs?ae.image.height:null,xe=b[T.type];T.precision!==null&&(f=a.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let ge=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Te=ge!==void 0?ge.length:0,Pe=0;ee.morphAttributes.position!==void 0&&(Pe=1),ee.morphAttributes.normal!==void 0&&(Pe=2),ee.morphAttributes.color!==void 0&&(Pe=3);let ne,oe,Ae,Ne;if(xe){let A=ii[xe];ne=A.vertexShader,oe=A.fragmentShader}else ne=T.vertexShader,oe=T.fragmentShader,l.update(T),Ae=l.getVertexShaderID(T),Ne=l.getFragmentShaderID(T);let be=e.getRenderTarget(),Xe=e.state.buffers.depth.getReversed(),Qe=G.isInstancedMesh===!0,et=G.isBatchedMesh===!0,me=!!T.map,we=!!T.matcap,k=!!ae,De=!!T.aoMap,Ee=!!T.lightMap,qe=!!T.bumpMap,Se=!!T.normalMap,rt=!!T.displacementMap,Be=!!T.emissiveMap,Ye=!!T.metalnessMap,F=!!T.roughnessMap,E=T.anisotropy>0,re=T.clearcoat>0,ce=T.dispersion>0,ye=T.iridescence>0,le=T.sheen>0,ze=T.transmission>0,Oe=E&&!!T.anisotropyMap,Ze=re&&!!T.clearcoatMap,ot=re&&!!T.clearcoatNormalMap,Re=re&&!!T.clearcoatRoughnessMap,We=ye&&!!T.iridescenceMap,dt=ye&&!!T.iridescenceThicknessMap,nt=le&&!!T.sheenColorMap,je=le&&!!T.sheenRoughnessMap,it=!!T.specularMap,ct=!!T.specularColorMap,bt=!!T.specularIntensityMap,Z=ze&&!!T.transmissionMap,Ce=ze&&!!T.thicknessMap,fe=!!T.gradientMap,_e=!!T.alphaMap,Ve=T.alphaTest>0,Ie=!!T.alphaHash,gt=!!T.extensions,Lt=Li;T.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Lt=e.toneMapping);let Ft={shaderID:xe,shaderType:T.type,shaderName:T.name,vertexShader:ne,fragmentShader:oe,defines:T.defines,customVertexShaderID:Ae,customFragmentShaderID:Ne,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:et,batchingColor:et&&G._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&G.instanceColor!==null,instancingMorph:Qe&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Pa,alphaToCoverage:!!T.alphaToCoverage,map:me,matcap:we,envMap:k,envMapMode:k&&ae.mapping,envMapCubeUVHeight:Y,aoMap:De,lightMap:Ee,bumpMap:qe,normalMap:Se,displacementMap:p&&rt,emissiveMap:Be,normalMapObjectSpace:Se&&T.normalMapType===fp,normalMapTangentSpace:Se&&T.normalMapType===fl,metalnessMap:Ye,roughnessMap:F,anisotropy:E,anisotropyMap:Oe,clearcoat:re,clearcoatMap:Ze,clearcoatNormalMap:ot,clearcoatRoughnessMap:Re,dispersion:ce,iridescence:ye,iridescenceMap:We,iridescenceThicknessMap:dt,sheen:le,sheenColorMap:nt,sheenRoughnessMap:je,specularMap:it,specularColorMap:ct,specularIntensityMap:bt,transmission:ze,transmissionMap:Z,thicknessMap:Ce,gradientMap:fe,opaque:T.transparent===!1&&T.blending===Ki&&T.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ve,alphaHash:Ie,combine:T.combine,mapUv:me&&S(T.map.channel),aoMapUv:De&&S(T.aoMap.channel),lightMapUv:Ee&&S(T.lightMap.channel),bumpMapUv:qe&&S(T.bumpMap.channel),normalMapUv:Se&&S(T.normalMap.channel),displacementMapUv:rt&&S(T.displacementMap.channel),emissiveMapUv:Be&&S(T.emissiveMap.channel),metalnessMapUv:Ye&&S(T.metalnessMap.channel),roughnessMapUv:F&&S(T.roughnessMap.channel),anisotropyMapUv:Oe&&S(T.anisotropyMap.channel),clearcoatMapUv:Ze&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:ot&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:je&&S(T.sheenRoughnessMap.channel),specularMapUv:it&&S(T.specularMap.channel),specularColorMapUv:ct&&S(T.specularColorMap.channel),specularIntensityMapUv:bt&&S(T.specularIntensityMap.channel),transmissionMapUv:Z&&S(T.transmissionMap.channel),thicknessMapUv:Ce&&S(T.thicknessMap.channel),alphaMapUv:_e&&S(T.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(Se||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!ee.attributes.uv&&(me||_e),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Xe,skinning:G.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Pe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Lt,decodeVideoTexture:me&&T.map.isVideoTexture===!0&&yt.getTransfer(T.map.colorSpace)===At,decodeVideoTextureEmissive:Be&&T.emissiveMap.isVideoTexture===!0&&yt.getTransfer(T.emissiveMap.colorSpace)===At,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===gr,flipSided:T.side===ur,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:gt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&T.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ft.vertexUv1s=h.has(1),Ft.vertexUv2s=h.has(2),Ft.vertexUv3s=h.has(3),h.clear(),Ft}function d(T){let x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)x.push(P),x.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(R(x,T),w(x,T),x.push(e.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function R(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function w(T,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),T.push(o.mask)}function I(T){let x=b[T.type],P;if(x){let N=ii[x];P=vn.clone(N.uniforms)}else P=T.uniforms;return P}function ie(T,x){let P;for(let N=0,G=c.length;N<G;N++){let J=c[N];if(J.cacheKey===x){P=J,++P.usedTimes;break}}return P===void 0&&(P=new Gx(e,x,T,n),c.push(P)),P}function z(T){if(--T.usedTimes===0){let x=c.indexOf(T);c[x]=c[c.length-1],c.pop(),T.destroy()}}function B(T){l.remove(T)}function C(){l.dispose()}return{getParameters:v,getProgramCacheKey:d,getUniforms:I,acquireProgram:ie,releaseProgram:z,releaseShaderCache:B,programs:c,dispose:C}}function jx(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:r,remove:i,update:a,dispose:n}}function Xx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Rd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Pd(){let e=[],t=0,r=[],i=[],a=[];function n(){t=0,r.length=0,i.length=0,a.length=0}function s(u,p,f,b,S,v){let d=e[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:b,renderOrder:u.renderOrder,z:S,group:v},e[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=b,d.renderOrder=u.renderOrder,d.z=S,d.group=v),t++,d}function o(u,p,f,b,S,v){let d=s(u,p,f,b,S,v);f.transmission>0?i.push(d):f.transparent===!0?a.push(d):r.push(d)}function l(u,p,f,b,S,v){let d=s(u,p,f,b,S,v);f.transmission>0?i.unshift(d):f.transparent===!0?a.unshift(d):r.unshift(d)}function h(u,p){r.length>1&&r.sort(u||Xx),i.length>1&&i.sort(p||Rd),a.length>1&&a.sort(p||Rd)}function c(){for(let u=t,p=e.length;u<p;u++){let f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:r,transmissive:i,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function qx(){let e=new WeakMap;function t(i,a){let n=e.get(i),s;return n===void 0?(s=new Pd,e.set(i,[s])):a>=n.length?(s=new Pd,n.push(s)):s=n[a],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function Yx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new W,color:new tt};break;case"SpotLight":r={position:new W,direction:new W,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new W,color:new tt,distance:0,decay:0};break;case"HemisphereLight":r={direction:new W,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":r={color:new tt,position:new W,halfWidth:new W,halfHeight:new W};break}return e[t.id]=r,r}}}function Zx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}function $x(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Jx(e){let t=new Yx,r=Zx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let a=new W,n=new Et,s=new Et;function o(h){let c=0,u=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let f=0,b=0,S=0,v=0,d=0,R=0,w=0,I=0,ie=0,z=0,B=0;h.sort($x);for(let T=0,x=h.length;T<x;T++){let P=h[T],N=P.color,G=P.intensity,J=P.distance,ee=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=N.r*G,u+=N.g*G,p+=N.b*G;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],G);B++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ae=P.shadow,Y=r.get(P);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=ee,i.directionalShadowMatrix[f]=P.shadow.matrix,R++}i.directional[f]=X,f++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(G),X.distance=J,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[S]=X;let ae=P.shadow;if(P.map&&(i.spotLightMap[ie]=P.map,ie++,ae.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[S]=ae.matrix,P.castShadow){let Y=r.get(P);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=ee,I++}S++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(N).multiplyScalar(G),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[v]=X,v++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ae=P.shadow,Y=r.get(P);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,Y.shadowCameraNear=ae.camera.near,Y.shadowCameraFar=ae.camera.far,i.pointShadow[b]=Y,i.pointShadowMap[b]=ee,i.pointShadowMatrix[b]=P.shadow.matrix,w++}i.point[b]=X,b++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(G),X.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[d]=X,d++}}v>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=p;let C=i.hash;(C.directionalLength!==f||C.pointLength!==b||C.spotLength!==S||C.rectAreaLength!==v||C.hemiLength!==d||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==I||C.numSpotMaps!==ie||C.numLightProbes!==B)&&(i.directional.length=f,i.spot.length=S,i.rectArea.length=v,i.point.length=b,i.hemi.length=d,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=I,i.spotShadowMap.length=I,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=I+ie-z,i.spotLightMap.length=ie,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=B,C.directionalLength=f,C.pointLength=b,C.spotLength=S,C.rectAreaLength=v,C.hemiLength=d,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=I,C.numSpotMaps=ie,C.numLightProbes=B,i.version=D0++)}function l(h,c){let u=0,p=0,f=0,b=0,S=0,v=c.matrixWorldInverse;for(let d=0,R=h.length;d<R;d++){let w=h[d];if(w.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(a),I.direction.transformDirection(v),u++}else if(w.isSpotLight){let I=i.spot[f];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(v),I.direction.setFromMatrixPosition(w.matrixWorld),a.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(a),I.direction.transformDirection(v),f++}else if(w.isRectAreaLight){let I=i.rectArea[b];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(v),s.identity(),n.copy(w.matrixWorld),n.premultiply(v),s.extractRotation(n),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(s),I.halfHeight.applyMatrix4(s),b++}else if(w.isPointLight){let I=i.point[p];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(v),p++}else if(w.isHemisphereLight){let I=i.hemi[S];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(v),S++}}}return{setup:o,setupView:l,state:i}}function Nd(e){let t=new Jx(e),r=[],i=[];function a(c){h.camera=c,r.length=0,i.length=0}function n(c){r.push(c)}function s(c){i.push(c)}function o(){t.setup(r)}function l(c){t.setupView(r,c)}let h={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Kx(e){let t=new WeakMap;function r(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Nd(e),t.set(a,[o])):n>=s.length?(o=new Nd(e),s.push(o)):o=s[n],o}function i(){t=new WeakMap}return{get:r,dispose:i}}function Qx(e,t,r){let i=new kl,a=new Me,n=new Me,s=new It,o=new O0({depthPacking:mp}),l=new F0,h={},c=r.maxTextureSize,u={[Ni]:ur,[ur]:Ni,[gr]:gr},p=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:k0,fragmentShader:z0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let b=new Gt;b.setAttribute("position",new rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Nt(b,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let d=this.type;this.render=function(z,B,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||z.length===0)return;let T=e.getRenderTarget(),x=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),N=e.state;N.setBlending(pi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=d!==di&&this.type===di,J=d===di&&this.type!==di;for(let ee=0,X=z.length;ee<X;ee++){let ae=z[ee],Y=ae.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;a.copy(Y.mapSize);let xe=Y.getFrameExtents();if(a.multiply(xe),n.copy(Y.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/xe.x),a.x=n.x*xe.x,Y.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/xe.y),a.y=n.y*xe.y,Y.mapSize.y=n.y)),Y.map===null||G===!0||J===!0){let Te=this.type!==di?{minFilter:Mr,magFilter:Mr}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Sr(a.x,a.y,Te),Y.map.texture.name=ae.name+".shadowMap",Y.camera.updateProjectionMatrix()}e.setRenderTarget(Y.map),e.clear();let ge=Y.getViewportCount();for(let Te=0;Te<ge;Te++){let Pe=Y.getViewport(Te);s.set(n.x*Pe.x,n.y*Pe.y,n.x*Pe.z,n.y*Pe.w),N.viewport(s),Y.updateMatrices(ae,Te),i=Y.getFrustum(),I(B,C,Y.camera,ae,this.type)}Y.isPointLightShadow!==!0&&this.type===di&&R(Y,C),Y.needsUpdate=!1}d=this.type,v.needsUpdate=!1,e.setRenderTarget(T,x,P)};function R(z,B){let C=t.update(S);p.defines.VSM_SAMPLES!==z.blurSamples&&(p.defines.VSM_SAMPLES=z.blurSamples,f.defines.VSM_SAMPLES=z.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Sr(a.x,a.y)),p.uniforms.shadow_pass.value=z.map.texture,p.uniforms.resolution.value=z.mapSize,p.uniforms.radius.value=z.radius,e.setRenderTarget(z.mapPass),e.clear(),e.renderBufferDirect(B,null,C,p,S,null),f.uniforms.shadow_pass.value=z.mapPass.texture,f.uniforms.resolution.value=z.mapSize,f.uniforms.radius.value=z.radius,e.setRenderTarget(z.map),e.clear(),e.renderBufferDirect(B,null,C,f,S,null)}function w(z,B,C,T){let x=null,P=C.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(P!==void 0)x=P;else if(x=C.isPointLight===!0?l:o,e.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let N=x.uuid,G=B.uuid,J=h[N];J===void 0&&(J={},h[N]=J);let ee=J[G];ee===void 0&&(ee=x.clone(),J[G]=ee,B.addEventListener("dispose",ie)),x=ee}if(x.visible=B.visible,x.wireframe=B.wireframe,T===di?x.side=B.shadowSide!==null?B.shadowSide:B.side:x.side=B.shadowSide!==null?B.shadowSide:u[B.side],x.alphaMap=B.alphaMap,x.alphaTest=B.alphaTest,x.map=B.map,x.clipShadows=B.clipShadows,x.clippingPlanes=B.clippingPlanes,x.clipIntersection=B.clipIntersection,x.displacementMap=B.displacementMap,x.displacementScale=B.displacementScale,x.displacementBias=B.displacementBias,x.wireframeLinewidth=B.wireframeLinewidth,x.linewidth=B.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=e.properties.get(x);N.light=C}return x}function I(z,B,C,T,x){if(z.visible===!1)return;if(z.layers.test(B.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&x===di)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,z.matrixWorld);let N=t.update(z),G=z.material;if(Array.isArray(G)){let J=N.groups;for(let ee=0,X=J.length;ee<X;ee++){let ae=J[ee],Y=G[ae.materialIndex];if(Y&&Y.visible){let xe=w(z,Y,T,x);z.onBeforeShadow(e,z,B,C,N,xe,ae),e.renderBufferDirect(C,null,N,xe,z,ae),z.onAfterShadow(e,z,B,C,N,xe,ae)}}}else if(G.visible){let J=w(z,G,T,x);z.onBeforeShadow(e,z,B,C,N,J,null),e.renderBufferDirect(C,null,N,J,z,null),z.onAfterShadow(e,z,B,C,N,J,null)}}let P=z.children;for(let N=0,G=P.length;N<G;N++)I(P[N],B,C,T,x)}function ie(z){z.target.removeEventListener("dispose",ie);for(let B in h){let C=h[B],T=z.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function ey(e,t){function r(){let Z=!1,Ce=new It,fe=null,_e=new It(0,0,0,0);return{setMask:function(Ve){fe!==Ve&&!Z&&(e.colorMask(Ve,Ve,Ve,Ve),fe=Ve)},setLocked:function(Ve){Z=Ve},setClear:function(Ve,Ie,gt,Lt,Ft){Ft===!0&&(Ve*=Lt,Ie*=Lt,gt*=Lt),Ce.set(Ve,Ie,gt,Lt),_e.equals(Ce)===!1&&(e.clearColor(Ve,Ie,gt,Lt),_e.copy(Ce))},reset:function(){Z=!1,fe=null,_e.set(-1,0,0,0)}}}function i(){let Z=!1,Ce=!1,fe=null,_e=null,Ve=null;return{setReversed:function(Ie){if(Ce!==Ie){let gt=t.get("EXT_clip_control");Ce?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT);let Lt=Ve;Ve=null,this.setClear(Lt)}Ce=Ie},getReversed:function(){return Ce},setTest:function(Ie){Ie?be(e.DEPTH_TEST):Xe(e.DEPTH_TEST)},setMask:function(Ie){fe!==Ie&&!Z&&(e.depthMask(Ie),fe=Ie)},setFunc:function(Ie){if(Ce&&(Ie=B0[Ie]),_e!==Ie){switch(Ie){case Mo:e.depthFunc(e.NEVER);break;case bo:e.depthFunc(e.ALWAYS);break;case So:e.depthFunc(e.LESS);break;case wa:e.depthFunc(e.LEQUAL);break;case wo:e.depthFunc(e.EQUAL);break;case Eo:e.depthFunc(e.GEQUAL);break;case To:e.depthFunc(e.GREATER);break;case Ao:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=Ie}},setLocked:function(Ie){Z=Ie},setClear:function(Ie){Ve!==Ie&&(Ce&&(Ie=1-Ie),e.clearDepth(Ie),Ve=Ie)},reset:function(){Z=!1,fe=null,_e=null,Ve=null,Ce=!1}}}function a(){let Z=!1,Ce=null,fe=null,_e=null,Ve=null,Ie=null,gt=null,Lt=null,Ft=null;return{setTest:function(A){Z||(A?be(e.STENCIL_TEST):Xe(e.STENCIL_TEST))},setMask:function(A){Ce!==A&&!Z&&(e.stencilMask(A),Ce=A)},setFunc:function(A,se,de){(fe!==A||_e!==se||Ve!==de)&&(e.stencilFunc(A,se,de),fe=A,_e=se,Ve=de)},setOp:function(A,se,de){(Ie!==A||gt!==se||Lt!==de)&&(e.stencilOp(A,se,de),Ie=A,gt=se,Lt=de)},setLocked:function(A){Z=A},setClear:function(A){Ft!==A&&(e.clearStencil(A),Ft=A)},reset:function(){Z=!1,Ce=null,fe=null,_e=null,Ve=null,Ie=null,gt=null,Lt=null,Ft=null}}}let n=new r,s=new i,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},p=new WeakMap,f=[],b=null,S=!1,v=null,d=null,R=null,w=null,I=null,ie=null,z=null,B=new tt(0,0,0),C=0,T=!1,x=null,P=null,N=null,G=null,J=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ae>=2);let xe=null,ge={},Te=e.getParameter(e.SCISSOR_BOX),Pe=e.getParameter(e.VIEWPORT),ne=new It().fromArray(Te),oe=new It().fromArray(Pe);function Ae(Z,Ce,fe,_e){let Ve=new Uint8Array(4),Ie=e.createTexture();e.bindTexture(Z,Ie),e.texParameteri(Z,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(Z,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let gt=0;gt<fe;gt++)Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?e.texImage3D(Ce,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,Ve):e.texImage2D(Ce+gt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ve);return Ie}let Ne={};Ne[e.TEXTURE_2D]=Ae(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=Ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=Ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=Ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),be(e.DEPTH_TEST),s.setFunc(wa),qe(!1),Se(Vh),be(e.CULL_FACE),De(pi);function be(Z){c[Z]!==!0&&(e.enable(Z),c[Z]=!0)}function Xe(Z){c[Z]!==!1&&(e.disable(Z),c[Z]=!1)}function Qe(Z,Ce){return u[Z]!==Ce?(e.bindFramebuffer(Z,Ce),u[Z]=Ce,Z===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=Ce),Z===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=Ce),!0):!1}function et(Z,Ce){let fe=f,_e=!1;if(Z){fe=p.get(Ce),fe===void 0&&(fe=[],p.set(Ce,fe));let Ve=Z.textures;if(fe.length!==Ve.length||fe[0]!==e.COLOR_ATTACHMENT0){for(let Ie=0,gt=Ve.length;Ie<gt;Ie++)fe[Ie]=e.COLOR_ATTACHMENT0+Ie;fe.length=Ve.length,_e=!0}}else fe[0]!==e.BACK&&(fe[0]=e.BACK,_e=!0);_e&&e.drawBuffers(fe)}function me(Z){return b!==Z?(e.useProgram(Z),b=Z,!0):!1}let we={[ea]:e.FUNC_ADD,[Xd]:e.FUNC_SUBTRACT,[qd]:e.FUNC_REVERSE_SUBTRACT};we[Yd]=e.MIN,we[Zd]=e.MAX;let k={[$d]:e.ZERO,[Jd]:e.ONE,[Kd]:e.SRC_COLOR,[yo]:e.SRC_ALPHA,[ap]:e.SRC_ALPHA_SATURATE,[rp]:e.DST_COLOR,[ep]:e.DST_ALPHA,[Qd]:e.ONE_MINUS_SRC_COLOR,[_o]:e.ONE_MINUS_SRC_ALPHA,[ip]:e.ONE_MINUS_DST_COLOR,[tp]:e.ONE_MINUS_DST_ALPHA,[np]:e.CONSTANT_COLOR,[sp]:e.ONE_MINUS_CONSTANT_COLOR,[op]:e.CONSTANT_ALPHA,[lp]:e.ONE_MINUS_CONSTANT_ALPHA};function De(Z,Ce,fe,_e,Ve,Ie,gt,Lt,Ft,A){if(Z===pi){S===!0&&(Xe(e.BLEND),S=!1);return}if(S===!1&&(be(e.BLEND),S=!0),Z!==jd){if(Z!==v||A!==T){if((d!==ea||I!==ea)&&(e.blendEquation(e.FUNC_ADD),d=ea,I=ea),A)switch(Z){case Ki:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qi:e.blendFunc(e.ONE,e.ONE);break;case jh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xh:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Ki:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case jh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xh:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}R=null,w=null,ie=null,z=null,B.set(0,0,0),C=0,v=Z,T=A}return}Ve=Ve||Ce,Ie=Ie||fe,gt=gt||_e,(Ce!==d||Ve!==I)&&(e.blendEquationSeparate(we[Ce],we[Ve]),d=Ce,I=Ve),(fe!==R||_e!==w||Ie!==ie||gt!==z)&&(e.blendFuncSeparate(k[fe],k[_e],k[Ie],k[gt]),R=fe,w=_e,ie=Ie,z=gt),(Lt.equals(B)===!1||Ft!==C)&&(e.blendColor(Lt.r,Lt.g,Lt.b,Ft),B.copy(Lt),C=Ft),v=Z,T=!1}function Ee(Z,Ce){Z.side===gr?Xe(e.CULL_FACE):be(e.CULL_FACE);let fe=Z.side===ur;Ce&&(fe=!fe),qe(fe),Z.blending===Ki&&Z.transparent===!1?De(pi):De(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),s.setFunc(Z.depthFunc),s.setTest(Z.depthTest),s.setMask(Z.depthWrite),n.setMask(Z.colorWrite);let _e=Z.stencilWrite;o.setTest(_e),_e&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Be(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?be(e.SAMPLE_ALPHA_TO_COVERAGE):Xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function qe(Z){x!==Z&&(Z?e.frontFace(e.CW):e.frontFace(e.CCW),x=Z)}function Se(Z){Z!==Gd?(be(e.CULL_FACE),Z!==P&&(Z===Vh?e.cullFace(e.BACK):Z===Wd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Xe(e.CULL_FACE),P=Z}function rt(Z){Z!==N&&(X&&e.lineWidth(Z),N=Z)}function Be(Z,Ce,fe){Z?(be(e.POLYGON_OFFSET_FILL),(G!==Ce||J!==fe)&&(e.polygonOffset(Ce,fe),G=Ce,J=fe)):Xe(e.POLYGON_OFFSET_FILL)}function Ye(Z){Z?be(e.SCISSOR_TEST):Xe(e.SCISSOR_TEST)}function F(Z){Z===void 0&&(Z=e.TEXTURE0+ee-1),xe!==Z&&(e.activeTexture(Z),xe=Z)}function E(Z,Ce,fe){fe===void 0&&(xe===null?fe=e.TEXTURE0+ee-1:fe=xe);let _e=ge[fe];_e===void 0&&(_e={type:void 0,texture:void 0},ge[fe]=_e),(_e.type!==Z||_e.texture!==Ce)&&(xe!==fe&&(e.activeTexture(fe),xe=fe),e.bindTexture(Z,Ce||Ne[Z]),_e.type=Z,_e.texture=Ce)}function re(){let Z=ge[xe];Z!==void 0&&Z.type!==void 0&&(e.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ce(){try{e.compressedTexImage2D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ye(){try{e.compressedTexImage3D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{e.texSubImage2D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ze(){try{e.texSubImage3D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Oe(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ze(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ot(){try{e.texStorage2D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Re(){try{e.texStorage3D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function We(){try{e.texImage2D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(){try{e.texImage3D.apply(e,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function nt(Z){ne.equals(Z)===!1&&(e.scissor(Z.x,Z.y,Z.z,Z.w),ne.copy(Z))}function je(Z){oe.equals(Z)===!1&&(e.viewport(Z.x,Z.y,Z.z,Z.w),oe.copy(Z))}function it(Z,Ce){let fe=h.get(Ce);fe===void 0&&(fe=new WeakMap,h.set(Ce,fe));let _e=fe.get(Z);_e===void 0&&(_e=e.getUniformBlockIndex(Ce,Z.name),fe.set(Z,_e))}function ct(Z,Ce){let fe=h.get(Ce).get(Z);l.get(Ce)!==fe&&(e.uniformBlockBinding(Ce,fe,Z.__bindingPointIndex),l.set(Ce,fe))}function bt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},xe=null,ge={},u={},p=new WeakMap,f=[],b=null,S=!1,v=null,d=null,R=null,w=null,I=null,ie=null,z=null,B=new tt(0,0,0),C=0,T=!1,x=null,P=null,N=null,G=null,J=null,ne.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:be,disable:Xe,bindFramebuffer:Qe,drawBuffers:et,useProgram:me,setBlending:De,setMaterial:Ee,setFlipSided:qe,setCullFace:Se,setLineWidth:rt,setPolygonOffset:Be,setScissorTest:Ye,activeTexture:F,bindTexture:E,unbindTexture:re,compressedTexImage2D:ce,compressedTexImage3D:ye,texImage2D:We,texImage3D:dt,updateUBOMapping:it,uniformBlockBinding:ct,texStorage2D:ot,texStorage3D:Re,texSubImage2D:le,texSubImage3D:ze,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ze,scissor:nt,viewport:je,reset:bt}}function Ld(e,t,r,i){let a=ty(i);switch(r){case rc:return e*t;case ac:return e*t;case nc:return e*t*2;case Fo:return e*t/a.components*a.byteLength;case ko:return e*t/a.components*a.byteLength;case sc:return e*t*2/a.components*a.byteLength;case zo:return e*t*2/a.components*a.byteLength;case ic:return e*t*3/a.components*a.byteLength;case Vr:return e*t*4/a.components*a.byteLength;case Bo:return e*t*4/a.components*a.byteLength;case ps:case ms:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fs:case gs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(e,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(e,8)*Math.max(t,8)/2;case jo:case Xo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vs:case ll:case hl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case oc:case cl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ul:case dl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function ty(e){switch(e){case mi:case Qh:return{byteLength:1,components:1};case un:case ec:case Hr:return{byteLength:2,components:1};case Do:case Oo:return{byteLength:2,components:4};case ia:case Uo:case ti:return{byteLength:4,components:1};case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function ry(e,t,r,i,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Me,c=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(F,E){return f?new OffscreenCanvas(F,E):ho("canvas")}function S(F,E,re){let ce=1,ye=Ye(F);if((ye.width>re||ye.height>re)&&(ce=re/Math.max(ye.width,ye.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let le=Math.floor(ce*ye.width),ze=Math.floor(ce*ye.height);u===void 0&&(u=b(le,ze));let Oe=E?b(le,ze):u;return Oe.width=le,Oe.height=ze,Oe.getContext("2d").drawImage(F,0,0,le,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+le+"x"+ze+")."),Oe}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),F;return F}function v(F){return F.generateMipmaps}function d(F){e.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?e.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(F,E,re,ce,ye=!1){if(F!==null){if(e[F]!==void 0)return e[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let le=E;if(E===e.RED&&(re===e.FLOAT&&(le=e.R32F),re===e.HALF_FLOAT&&(le=e.R16F),re===e.UNSIGNED_BYTE&&(le=e.R8)),E===e.RED_INTEGER&&(re===e.UNSIGNED_BYTE&&(le=e.R8UI),re===e.UNSIGNED_SHORT&&(le=e.R16UI),re===e.UNSIGNED_INT&&(le=e.R32UI),re===e.BYTE&&(le=e.R8I),re===e.SHORT&&(le=e.R16I),re===e.INT&&(le=e.R32I)),E===e.RG&&(re===e.FLOAT&&(le=e.RG32F),re===e.HALF_FLOAT&&(le=e.RG16F),re===e.UNSIGNED_BYTE&&(le=e.RG8)),E===e.RG_INTEGER&&(re===e.UNSIGNED_BYTE&&(le=e.RG8UI),re===e.UNSIGNED_SHORT&&(le=e.RG16UI),re===e.UNSIGNED_INT&&(le=e.RG32UI),re===e.BYTE&&(le=e.RG8I),re===e.SHORT&&(le=e.RG16I),re===e.INT&&(le=e.RG32I)),E===e.RGB_INTEGER&&(re===e.UNSIGNED_BYTE&&(le=e.RGB8UI),re===e.UNSIGNED_SHORT&&(le=e.RGB16UI),re===e.UNSIGNED_INT&&(le=e.RGB32UI),re===e.BYTE&&(le=e.RGB8I),re===e.SHORT&&(le=e.RGB16I),re===e.INT&&(le=e.RGB32I)),E===e.RGBA_INTEGER&&(re===e.UNSIGNED_BYTE&&(le=e.RGBA8UI),re===e.UNSIGNED_SHORT&&(le=e.RGBA16UI),re===e.UNSIGNED_INT&&(le=e.RGBA32UI),re===e.BYTE&&(le=e.RGBA8I),re===e.SHORT&&(le=e.RGBA16I),re===e.INT&&(le=e.RGBA32I)),E===e.RGB&&re===e.UNSIGNED_INT_5_9_9_9_REV&&(le=e.RGB9_E5),E===e.RGBA){let ze=ye?ys:yt.getTransfer(ce);re===e.FLOAT&&(le=e.RGBA32F),re===e.HALF_FLOAT&&(le=e.RGBA16F),re===e.UNSIGNED_BYTE&&(le=ze===At?e.SRGB8_ALPHA8:e.RGBA8),re===e.UNSIGNED_SHORT_4_4_4_4&&(le=e.RGBA4),re===e.UNSIGNED_SHORT_5_5_5_1&&(le=e.RGB5_A1)}return(le===e.R16F||le===e.R32F||le===e.RG16F||le===e.RG32F||le===e.RGBA16F||le===e.RGBA32F)&&t.get("EXT_color_buffer_float"),le}function I(F,E){let re;return F?E===null||E===ia||E===Aa?re=e.DEPTH24_STENCIL8:E===ti?re=e.DEPTH32F_STENCIL8:E===un&&(re=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ia||E===Aa?re=e.DEPTH_COMPONENT24:E===ti?re=e.DEPTH_COMPONENT32F:E===un&&(re=e.DEPTH_COMPONENT16),re}function ie(F,E){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==Mr&&F.minFilter!==ei?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function z(F){let E=F.target;E.removeEventListener("dispose",z),C(E),E.isVideoTexture&&c.delete(E)}function B(F){let E=F.target;E.removeEventListener("dispose",B),x(E)}function C(F){let E=i.get(F);if(E.__webglInit===void 0)return;let re=F.source,ce=p.get(re);if(ce){let ye=ce[E.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&T(F),Object.keys(ce).length===0&&p.delete(re)}i.remove(F)}function T(F){let E=i.get(F);e.deleteTexture(E.__webglTexture);let re=F.source,ce=p.get(re);delete ce[E.__cacheKey],s.memory.textures--}function x(F){let E=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let ye=0;ye<E.__webglFramebuffer[ce].length;ye++)e.deleteFramebuffer(E.__webglFramebuffer[ce][ye]);else e.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)e.deleteFramebuffer(E.__webglFramebuffer[ce]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=F.textures;for(let ce=0,ye=re.length;ce<ye;ce++){let le=i.get(re[ce]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(re[ce])}i.remove(F)}let P=0;function N(){P=0}function G(){let F=P;return F>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+a.maxTextures),P+=1,F}function J(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function ee(F,E){let re=i.get(F);if(F.isVideoTexture&&rt(F),F.isRenderTargetTexture===!1&&F.version>0&&re.__version!==F.version){let ce=F.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(re,F,E);return}}r.bindTexture(e.TEXTURE_2D,re.__webglTexture,e.TEXTURE0+E)}function X(F,E){let re=i.get(F);if(F.version>0&&re.__version!==F.version){oe(re,F,E);return}r.bindTexture(e.TEXTURE_2D_ARRAY,re.__webglTexture,e.TEXTURE0+E)}function ae(F,E){let re=i.get(F);if(F.version>0&&re.__version!==F.version){oe(re,F,E);return}r.bindTexture(e.TEXTURE_3D,re.__webglTexture,e.TEXTURE0+E)}function Y(F,E){let re=i.get(F);if(F.version>0&&re.__version!==F.version){Ae(re,F,E);return}r.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture,e.TEXTURE0+E)}let xe={[us]:e.REPEAT,[ta]:e.CLAMP_TO_EDGE,[Lo]:e.MIRRORED_REPEAT},ge={[Mr]:e.NEAREST,[dp]:e.NEAREST_MIPMAP_NEAREST,[ds]:e.NEAREST_MIPMAP_LINEAR,[ei]:e.LINEAR,[Io]:e.LINEAR_MIPMAP_NEAREST,[ra]:e.LINEAR_MIPMAP_LINEAR},Te={[gp]:e.NEVER,[bp]:e.ALWAYS,[vp]:e.LESS,[dc]:e.LEQUAL,[xp]:e.EQUAL,[Mp]:e.GEQUAL,[yp]:e.GREATER,[_p]:e.NOTEQUAL};function Pe(F,E){if(E.type===ti&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ei||E.magFilter===Io||E.magFilter===ds||E.magFilter===ra||E.minFilter===ei||E.minFilter===Io||E.minFilter===ds||E.minFilter===ra)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(F,e.TEXTURE_WRAP_S,xe[E.wrapS]),e.texParameteri(F,e.TEXTURE_WRAP_T,xe[E.wrapT]),(F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY)&&e.texParameteri(F,e.TEXTURE_WRAP_R,xe[E.wrapR]),e.texParameteri(F,e.TEXTURE_MAG_FILTER,ge[E.magFilter]),e.texParameteri(F,e.TEXTURE_MIN_FILTER,ge[E.minFilter]),E.compareFunction&&(e.texParameteri(F,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(F,e.TEXTURE_COMPARE_FUNC,Te[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mr||E.minFilter!==ds&&E.minFilter!==ra||E.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(F,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ne(F,E){let re=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",z));let ce=E.source,ye=p.get(ce);ye===void 0&&(ye={},p.set(ce,ye));let le=J(E);if(le!==F.__cacheKey){ye[le]===void 0&&(ye[le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,re=!0),ye[le].usedTimes++;let ze=ye[F.__cacheKey];ze!==void 0&&(ye[F.__cacheKey].usedTimes--,ze.usedTimes===0&&T(E)),F.__cacheKey=le,F.__webglTexture=ye[le].texture}return re}function oe(F,E,re){let ce=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=e.TEXTURE_3D);let ye=ne(F,E),le=E.source;r.bindTexture(ce,F.__webglTexture,e.TEXTURE0+re);let ze=i.get(le);if(le.version!==ze.__version||ye===!0){r.activeTexture(e.TEXTURE0+re);let Oe=yt.getPrimaries(yt.workingColorSpace),Ze=E.colorSpace===Ii?null:yt.getPrimaries(E.colorSpace),ot=E.colorSpace===Ii||Oe===Ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Re=S(E.image,!1,a.maxTextureSize);Re=Be(E,Re);let We=n.convert(E.format,E.colorSpace),dt=n.convert(E.type),nt=w(E.internalFormat,We,dt,E.colorSpace,E.isVideoTexture);Pe(ce,E);let je,it=E.mipmaps,ct=E.isVideoTexture!==!0,bt=ze.__version===void 0||ye===!0,Z=le.dataReady,Ce=ie(E,Re);if(E.isDepthTexture)nt=I(E.format===Ra,E.type),bt&&(ct?r.texStorage2D(e.TEXTURE_2D,1,nt,Re.width,Re.height):r.texImage2D(e.TEXTURE_2D,0,nt,Re.width,Re.height,0,We,dt,null));else if(E.isDataTexture)if(it.length>0){ct&&bt&&r.texStorage2D(e.TEXTURE_2D,Ce,nt,it[0].width,it[0].height);for(let fe=0,_e=it.length;fe<_e;fe++)je=it[fe],ct?Z&&r.texSubImage2D(e.TEXTURE_2D,fe,0,0,je.width,je.height,We,dt,je.data):r.texImage2D(e.TEXTURE_2D,fe,nt,je.width,je.height,0,We,dt,je.data);E.generateMipmaps=!1}else ct?(bt&&r.texStorage2D(e.TEXTURE_2D,Ce,nt,Re.width,Re.height),Z&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Re.width,Re.height,We,dt,Re.data)):r.texImage2D(e.TEXTURE_2D,0,nt,Re.width,Re.height,0,We,dt,Re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&bt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,nt,it[0].width,it[0].height,Re.depth);for(let fe=0,_e=it.length;fe<_e;fe++)if(je=it[fe],E.format!==Vr)if(We!==null)if(ct){if(Z)if(E.layerUpdates.size>0){let Ve=Ld(je.width,je.height,E.format,E.type);for(let Ie of E.layerUpdates){let gt=je.data.subarray(Ie*Ve/je.data.BYTES_PER_ELEMENT,(Ie+1)*Ve/je.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,Ie,je.width,je.height,1,We,gt)}E.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,je.width,je.height,Re.depth,We,je.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,fe,nt,je.width,je.height,Re.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Z&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,fe,0,0,0,je.width,je.height,Re.depth,We,dt,je.data):r.texImage3D(e.TEXTURE_2D_ARRAY,fe,nt,je.width,je.height,Re.depth,0,We,dt,je.data)}else{ct&&bt&&r.texStorage2D(e.TEXTURE_2D,Ce,nt,it[0].width,it[0].height);for(let fe=0,_e=it.length;fe<_e;fe++)je=it[fe],E.format!==Vr?We!==null?ct?Z&&r.compressedTexSubImage2D(e.TEXTURE_2D,fe,0,0,je.width,je.height,We,je.data):r.compressedTexImage2D(e.TEXTURE_2D,fe,nt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Z&&r.texSubImage2D(e.TEXTURE_2D,fe,0,0,je.width,je.height,We,dt,je.data):r.texImage2D(e.TEXTURE_2D,fe,nt,je.width,je.height,0,We,dt,je.data)}else if(E.isDataArrayTexture)if(ct){if(bt&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,nt,Re.width,Re.height,Re.depth),Z)if(E.layerUpdates.size>0){let fe=Ld(Re.width,Re.height,E.format,E.type);for(let _e of E.layerUpdates){let Ve=Re.data.subarray(_e*fe/Re.data.BYTES_PER_ELEMENT,(_e+1)*fe/Re.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,_e,Re.width,Re.height,1,We,dt,Ve)}E.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,We,dt,Re.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,nt,Re.width,Re.height,Re.depth,0,We,dt,Re.data);else if(E.isData3DTexture)ct?(bt&&r.texStorage3D(e.TEXTURE_3D,Ce,nt,Re.width,Re.height,Re.depth),Z&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,We,dt,Re.data)):r.texImage3D(e.TEXTURE_3D,0,nt,Re.width,Re.height,Re.depth,0,We,dt,Re.data);else if(E.isFramebufferTexture){if(bt)if(ct)r.texStorage2D(e.TEXTURE_2D,Ce,nt,Re.width,Re.height);else{let fe=Re.width,_e=Re.height;for(let Ve=0;Ve<Ce;Ve++)r.texImage2D(e.TEXTURE_2D,Ve,nt,fe,_e,0,We,dt,null),fe>>=1,_e>>=1}}else if(it.length>0){if(ct&&bt){let fe=Ye(it[0]);r.texStorage2D(e.TEXTURE_2D,Ce,nt,fe.width,fe.height)}for(let fe=0,_e=it.length;fe<_e;fe++)je=it[fe],ct?Z&&r.texSubImage2D(e.TEXTURE_2D,fe,0,0,We,dt,je):r.texImage2D(e.TEXTURE_2D,fe,nt,We,dt,je);E.generateMipmaps=!1}else if(ct){if(bt){let fe=Ye(Re);r.texStorage2D(e.TEXTURE_2D,Ce,nt,fe.width,fe.height)}Z&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,We,dt,Re)}else r.texImage2D(e.TEXTURE_2D,0,nt,We,dt,Re);v(E)&&d(ce),ze.__version=le.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function Ae(F,E,re){if(E.image.length!==6)return;let ce=ne(F,E),ye=E.source;r.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+re);let le=i.get(ye);if(ye.version!==le.__version||ce===!0){r.activeTexture(e.TEXTURE0+re);let ze=yt.getPrimaries(yt.workingColorSpace),Oe=E.colorSpace===Ii?null:yt.getPrimaries(E.colorSpace),Ze=E.colorSpace===Ii||ze===Oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let ot=E.isCompressedTexture||E.image[0].isCompressedTexture,Re=E.image[0]&&E.image[0].isDataTexture,We=[];for(let _e=0;_e<6;_e++)!ot&&!Re?We[_e]=S(E.image[_e],!0,a.maxCubemapSize):We[_e]=Re?E.image[_e].image:E.image[_e],We[_e]=Be(E,We[_e]);let dt=We[0],nt=n.convert(E.format,E.colorSpace),je=n.convert(E.type),it=w(E.internalFormat,nt,je,E.colorSpace),ct=E.isVideoTexture!==!0,bt=le.__version===void 0||ce===!0,Z=ye.dataReady,Ce=ie(E,dt);Pe(e.TEXTURE_CUBE_MAP,E);let fe;if(ot){ct&&bt&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,it,dt.width,dt.height);for(let _e=0;_e<6;_e++){fe=We[_e].mipmaps;for(let Ve=0;Ve<fe.length;Ve++){let Ie=fe[Ve];E.format!==Vr?nt!==null?ct?Z&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Ie.width,Ie.height,nt,Ie.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,it,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?Z&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,0,0,Ie.width,Ie.height,nt,je,Ie.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve,it,Ie.width,Ie.height,0,nt,je,Ie.data)}}}else{if(fe=E.mipmaps,ct&&bt){fe.length>0&&Ce++;let _e=Ye(We[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ce,it,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Re){ct?Z&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,We[_e].width,We[_e].height,nt,je,We[_e].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,it,We[_e].width,We[_e].height,0,nt,je,We[_e].data);for(let Ve=0;Ve<fe.length;Ve++){let Ie=fe[Ve].image[_e].image;ct?Z&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,Ie.width,Ie.height,nt,je,Ie.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,it,Ie.width,Ie.height,0,nt,je,Ie.data)}}else{ct?Z&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,nt,je,We[_e]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,it,nt,je,We[_e]);for(let Ve=0;Ve<fe.length;Ve++){let Ie=fe[Ve];ct?Z&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,0,0,nt,je,Ie.image[_e]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ve+1,it,nt,je,Ie.image[_e])}}}v(E)&&d(e.TEXTURE_CUBE_MAP),le.__version=ye.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function Ne(F,E,re,ce,ye,le){let ze=n.convert(re.format,re.colorSpace),Oe=n.convert(re.type),Ze=w(re.internalFormat,ze,Oe,re.colorSpace),ot=i.get(E),Re=i.get(re);if(Re.__renderTarget=E,!ot.__hasExternalTextures){let We=Math.max(1,E.width>>le),dt=Math.max(1,E.height>>le);ye===e.TEXTURE_3D||ye===e.TEXTURE_2D_ARRAY?r.texImage3D(ye,le,Ze,We,dt,E.depth,0,ze,Oe,null):r.texImage2D(ye,le,Ze,We,dt,0,ze,Oe,null)}r.bindFramebuffer(e.FRAMEBUFFER,F),Se(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ye,Re.__webglTexture,0,qe(E)):(ye===e.TEXTURE_2D||ye>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,ye,Re.__webglTexture,le),r.bindFramebuffer(e.FRAMEBUFFER,null)}function be(F,E,re){if(e.bindRenderbuffer(e.RENDERBUFFER,F),E.depthBuffer){let ce=E.depthTexture,ye=ce&&ce.isDepthTexture?ce.type:null,le=I(E.stencilBuffer,ye),ze=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Oe=qe(E);Se(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,le,E.width,E.height):re?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,le,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,le,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ze,e.RENDERBUFFER,F)}else{let ce=E.textures;for(let ye=0;ye<ce.length;ye++){let le=ce[ye],ze=n.convert(le.format,le.colorSpace),Oe=n.convert(le.type),Ze=w(le.internalFormat,ze,Oe,le.colorSpace),ot=qe(E);re&&Se(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ot,Ze,E.width,E.height):Se(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ot,Ze,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Ze,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Xe(F,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(E.depthTexture);re.__renderTarget=E,(!re.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ee(E.depthTexture,0);let ce=re.__webglTexture,ye=qe(E);if(E.depthTexture.format===Ca)Se(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0,ye):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0);else if(E.depthTexture.format===Ra)Se(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0,ye):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Qe(F){let E=i.get(F),re=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let ce=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let ye=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ye)};ce.addEventListener("dispose",ye),E.__depthDisposeCallback=ye}E.__boundDepthTexture=ce}if(F.depthTexture&&!E.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Xe(E.__webglFramebuffer,F)}else if(re){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(r.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=e.createRenderbuffer(),be(E.__webglDepthbuffer[ce],F,!1);else{let ye=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,le)}}else if(r.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),be(E.__webglDepthbuffer,F,!1);else{let ce=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ye),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,ye)}r.bindFramebuffer(e.FRAMEBUFFER,null)}function et(F,E,re){let ce=i.get(F);E!==void 0&&Ne(ce.__webglFramebuffer,F,F.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),re!==void 0&&Qe(F)}function me(F){let E=F.texture,re=i.get(F),ce=i.get(E);F.addEventListener("dispose",B);let ye=F.textures,le=F.isWebGLCubeRenderTarget===!0,ze=ye.length>1;if(ze||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=E.version,s.memory.textures++),le){re.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(E.mipmaps&&E.mipmaps.length>0){re.__webglFramebuffer[Oe]=[];for(let Ze=0;Ze<E.mipmaps.length;Ze++)re.__webglFramebuffer[Oe][Ze]=e.createFramebuffer()}else re.__webglFramebuffer[Oe]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){re.__webglFramebuffer=[];for(let Oe=0;Oe<E.mipmaps.length;Oe++)re.__webglFramebuffer[Oe]=e.createFramebuffer()}else re.__webglFramebuffer=e.createFramebuffer();if(ze)for(let Oe=0,Ze=ye.length;Oe<Ze;Oe++){let ot=i.get(ye[Oe]);ot.__webglTexture===void 0&&(ot.__webglTexture=e.createTexture(),s.memory.textures++)}if(F.samples>0&&Se(F)===!1){re.__webglMultisampledFramebuffer=e.createFramebuffer(),re.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Oe=0;Oe<ye.length;Oe++){let Ze=ye[Oe];re.__webglColorRenderbuffer[Oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,re.__webglColorRenderbuffer[Oe]);let ot=n.convert(Ze.format,Ze.colorSpace),Re=n.convert(Ze.type),We=w(Ze.internalFormat,ot,Re,Ze.colorSpace,F.isXRRenderTarget===!0),dt=qe(F);e.renderbufferStorageMultisample(e.RENDERBUFFER,dt,We,F.width,F.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,re.__webglColorRenderbuffer[Oe])}e.bindRenderbuffer(e.RENDERBUFFER,null),F.depthBuffer&&(re.__webglDepthRenderbuffer=e.createRenderbuffer(),be(re.__webglDepthRenderbuffer,F,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){r.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Pe(e.TEXTURE_CUBE_MAP,E);for(let Oe=0;Oe<6;Oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ze=0;Ze<E.mipmaps.length;Ze++)Ne(re.__webglFramebuffer[Oe][Ze],F,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze);else Ne(re.__webglFramebuffer[Oe],F,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);v(E)&&d(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(ze){for(let Oe=0,Ze=ye.length;Oe<Ze;Oe++){let ot=ye[Oe],Re=i.get(ot);r.bindTexture(e.TEXTURE_2D,Re.__webglTexture),Pe(e.TEXTURE_2D,ot),Ne(re.__webglFramebuffer,F,ot,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,0),v(ot)&&d(e.TEXTURE_2D)}r.unbindTexture()}else{let Oe=e.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Oe=F.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Oe,ce.__webglTexture),Pe(Oe,E),E.mipmaps&&E.mipmaps.length>0)for(let Ze=0;Ze<E.mipmaps.length;Ze++)Ne(re.__webglFramebuffer[Ze],F,E,e.COLOR_ATTACHMENT0,Oe,Ze);else Ne(re.__webglFramebuffer,F,E,e.COLOR_ATTACHMENT0,Oe,0);v(E)&&d(Oe),r.unbindTexture()}F.depthBuffer&&Qe(F)}function we(F){let E=F.textures;for(let re=0,ce=E.length;re<ce;re++){let ye=E[re];if(v(ye)){let le=R(F),ze=i.get(ye).__webglTexture;r.bindTexture(le,ze),d(le),r.unbindTexture()}}}let k=[],De=[];function Ee(F){if(F.samples>0){if(Se(F)===!1){let E=F.textures,re=F.width,ce=F.height,ye=e.COLOR_BUFFER_BIT,le=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ze=i.get(F),Oe=E.length>1;if(Oe)for(let Ze=0;Ze<E.length;Ze++)r.bindFramebuffer(e.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ze,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,ze.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ze,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Ze=0;Ze<E.length;Ze++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ye|=e.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ye|=e.STENCIL_BUFFER_BIT)),Oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ze.__webglColorRenderbuffer[Ze]);let ot=i.get(E[Ze]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ot,0)}e.blitFramebuffer(0,0,re,ce,0,0,re,ce,ye,e.NEAREST),l===!0&&(k.length=0,De.length=0,k.push(e.COLOR_ATTACHMENT0+Ze),F.depthBuffer&&F.resolveDepthBuffer===!1&&(k.push(le),De.push(le),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,De)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,k))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Oe)for(let Ze=0;Ze<E.length;Ze++){r.bindFramebuffer(e.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ze,e.RENDERBUFFER,ze.__webglColorRenderbuffer[Ze]);let ot=i.get(E[Ze]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,ze.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ze,e.TEXTURE_2D,ot,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let E=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function qe(F){return Math.min(a.maxSamples,F.samples)}function Se(F){let E=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rt(F){let E=s.render.frame;c.get(F)!==E&&(c.set(F,E),F.update())}function Be(F,E){let re=F.colorSpace,ce=F.format,ye=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||re!==Pa&&re!==Ii&&(yt.getTransfer(re)===At?(ce!==Vr||ye!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),E}function Ye(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=ee,this.setTexture2DArray=X,this.setTexture3D=ae,this.setTextureCube=Y,this.rebindTextures=et,this.setupRenderTarget=me,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Se}function iy(e,t){function r(i,a=Ii){let n,s=yt.getTransfer(a);if(i===mi)return e.UNSIGNED_BYTE;if(i===Do)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===tc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return e.BYTE;if(i===ec)return e.SHORT;if(i===un)return e.UNSIGNED_SHORT;if(i===Uo)return e.INT;if(i===ia)return e.UNSIGNED_INT;if(i===ti)return e.FLOAT;if(i===Hr)return e.HALF_FLOAT;if(i===rc)return e.ALPHA;if(i===ic)return e.RGB;if(i===Vr)return e.RGBA;if(i===ac)return e.LUMINANCE;if(i===nc)return e.LUMINANCE_ALPHA;if(i===Ca)return e.DEPTH_COMPONENT;if(i===Ra)return e.DEPTH_STENCIL;if(i===Fo)return e.RED;if(i===ko)return e.RED_INTEGER;if(i===sc)return e.RG;if(i===zo)return e.RG_INTEGER;if(i===Bo)return e.RGBA_INTEGER;if(i===ps||i===ms||i===fs||i===gs)if(s===At)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ps)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ms)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ps)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ms)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fs)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Go||i===Wo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Ho)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jo||i===Xo||i===qo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===jo||i===Xo)return s===At?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===qo)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===Zo||i===$o||i===Jo||i===Ko||i===Qo||i===el||i===tl||i===rl||i===il||i===al||i===nl||i===sl||i===ol)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Yo)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return s===At?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vs||i===ll||i===hl)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===vs)return s===At?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oc||i===cl||i===ul||i===dl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===vs)return n.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Aa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}function ay(e,t){function r(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,vd(e)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function a(v,d,R,w,I){d.isMeshBasicMaterial||d.isMeshLambertMaterial?n(v,d):d.isMeshToonMaterial?(n(v,d),u(v,d)):d.isMeshPhongMaterial?(n(v,d),c(v,d)):d.isMeshStandardMaterial?(n(v,d),p(v,d),d.isMeshPhysicalMaterial&&f(v,d,I)):d.isMeshMatcapMaterial?(n(v,d),b(v,d)):d.isMeshDepthMaterial?n(v,d):d.isMeshDistanceMaterial?(n(v,d),S(v,d)):d.isMeshNormalMaterial?n(v,d):d.isLineBasicMaterial?(s(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?l(v,d,R,w):d.isSpriteMaterial?h(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function n(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,r(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,r(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,r(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===ur&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,r(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===ur&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,r(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,r(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,r(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let R=t.get(d),w=R.envMap,I=R.envMapRotation;w&&(v.envMap.value=w,ma.copy(I),ma.x*=-1,ma.y*=-1,ma.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ma.y*=-1,ma.z*=-1),v.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(ma)),v.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,r(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,r(d.aoMap,v.aoMapTransform))}function s(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,r(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,R,w){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*R,v.scale.value=w*.5,d.map&&(v.map.value=d.map,r(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,r(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,r(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,r(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function u(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function p(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,r(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,r(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function f(v,d,R){v.ior.value=d.ior,d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,r(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,r(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,r(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,r(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,r(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ur&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,r(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,r(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=R.texture,v.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,r(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,r(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,r(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,r(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,r(d.specularIntensityMap,v.specularIntensityMapTransform))}function b(v,d){d.matcap&&(v.matcap.value=d.matcap)}function S(v,d){let R=t.get(d).light;v.referencePosition.value.setFromMatrixPosition(R.matrixWorld),v.nearDistance.value=R.shadow.camera.near,v.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ny(e,t,r,i){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,w){let I=w.program;i.uniformBlockBinding(R,I)}function h(R,w){let I=a[R.id];I===void 0&&(b(R),I=c(R),a[R.id]=I,R.addEventListener("dispose",v));let ie=w.program;i.updateUBOMapping(R,ie);let z=t.render.frame;n[R.id]!==z&&(p(R),n[R.id]=z)}function c(R){let w=u();R.__bindingPointIndex=w;let I=e.createBuffer(),ie=R.__size,z=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,I),e.bufferData(e.UNIFORM_BUFFER,ie,z),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,I),I}function u(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let w=a[R.id],I=R.uniforms,ie=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let z=0,B=I.length;z<B;z++){let C=Array.isArray(I[z])?I[z]:[I[z]];for(let T=0,x=C.length;T<x;T++){let P=C[T];if(f(P,z,T,ie)===!0){let N=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],J=0;for(let ee=0;ee<G.length;ee++){let X=G[ee],ae=S(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,N+J,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,J),J+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(R,w,I,ie){let z=R.value,B=w+"_"+I;if(ie[B]===void 0)return typeof z=="number"||typeof z=="boolean"?ie[B]=z:ie[B]=z.clone(),!0;{let C=ie[B];if(typeof z=="number"||typeof z=="boolean"){if(C!==z)return ie[B]=z,!0}else if(C.equals(z)===!1)return C.copy(z),!0}return!1}function b(R){let w=R.uniforms,I=0,ie=16;for(let B=0,C=w.length;B<C;B++){let T=Array.isArray(w[B])?w[B]:[w[B]];for(let x=0,P=T.length;x<P;x++){let N=T[x],G=Array.isArray(N.value)?N.value:[N.value];for(let J=0,ee=G.length;J<ee;J++){let X=G[J],ae=S(X),Y=I%ie,xe=Y%ae.boundary,ge=Y+xe;I+=xe,ge!==0&&ie-ge<ae.storage&&(I+=ie-ge),N.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=I,I+=ae.storage}}}let z=I%ie;return z>0&&(I+=ie-z),R.__size=I,R.__cache={},this}function S(R){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function v(R){let w=R.target;w.removeEventListener("dispose",v);let I=s.indexOf(w.__bindingPointIndex);s.splice(I,1),e.deleteBuffer(a[w.id]),delete a[w.id],delete n[w.id]}function d(){for(let R in a)e.deleteBuffer(a[R]);s=[],a={},n={}}return{bind:l,update:h,dispose:d}}function mo(e,t,r,i,a,n){Ja.subVectors(e,r).addScalar(.5).multiply(i),a!==void 0?(_n.x=n*Ja.x-a*Ja.y,_n.y=a*Ja.x+n*Ja.y):_n.copy(Ja),e.copy(t),e.x+=_n.x,e.y+=_n.y,e.applyMatrix4(nu)}function Id(e,t,r,i,a,n,s){let o=Zl.distanceSqToPoint(e);if(o<r){let l=new W;Zl.closestPointToPoint(e,l),l.applyMatrix4(i);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function kh(){let e=0,t=0,r=0,i=0;function a(n,s,o,l){e=n,t=o,r=-3*n+3*s-2*o-l,i=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let p=(s-n)/h-(o-n)/(h+c)+(o-s)/c,f=(o-s)/c-(l-s)/(c+u)+(l-o)/u;p*=c,f*=c,a(s,o,p,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+r*s+i*o}}}function Ud(e,t,r,i,a){let n=(i-t)*.5,s=(a-r)*.5,o=e*e,l=e*o;return(2*r-2*i+n+s)*l+(-3*r+3*i-2*n-s)*o+n*e+r}function sy(e,t){let r=1-e;return r*r*t}function oy(e,t){return 2*(1-e)*e*t}function ly(e,t){return e*e*t}function ns(e,t,r,i){return sy(e,t)+oy(e,r)+ly(e,i)}function hy(e,t){let r=1-e;return r*r*r*t}function cy(e,t){let r=1-e;return 3*r*r*e*t}function uy(e,t){return 3*(1-e)*e*e*t}function dy(e,t){return e*e*e*t}function ss(e,t,r,i,a){return hy(e,t)+cy(e,r)+uy(e,i)+dy(e,a)}function Dd(e,t,r,i,a){let n,s;if(a===Cy(e,t,r,i)>0)for(n=t;n<r;n+=i)s=kd(n,e[n],e[n+1],s);else for(n=r-i;n>=t;n-=i)s=kd(n,e[n],e[n+1],s);return s&&fo(s,s.next)&&(hs(s),s=s.next),s}function Sa(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(fo(r,r.next)||Bt(r.prev,r,r.next)===0)){if(hs(r),r=t=r.prev,r===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function os(e,t,r,i,a,n,s){if(!e)return;!s&&n&&by(e,i,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?my(e,i,a,n):py(e)){t.push(l.i/r|0),t.push(e.i/r|0),t.push(h.i/r|0),hs(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=fy(Sa(e),t,r),os(e,t,r,i,a,n,2)):s===2&&gy(e,t,r,i,a,n):os(Sa(e),t,r,i,a,n,1);break}}}function py(e){let t=e.prev,r=e,i=e.next;if(Bt(t,r,i)>=0)return!1;let a=t.x,n=r.x,s=i.x,o=t.y,l=r.y,h=i.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,p=a>n?a>s?a:s:n>s?n:s,f=o>l?o>h?o:h:l>h?l:h,b=i.next;for(;b!==t;){if(b.x>=c&&b.x<=p&&b.y>=u&&b.y<=f&&cn(a,o,n,l,s,h,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function my(e,t,r,i){let a=e.prev,n=e,s=e.next;if(Bt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,p=s.y,f=o<l?o<h?o:h:l<h?l:h,b=c<u?c<p?c:p:u<p?u:p,S=o>l?o>h?o:h:l>h?l:h,v=c>u?c>p?c:p:u>p?u:p,d=zh(f,b,t,r,i),R=zh(S,v,t,r,i),w=e.prevZ,I=e.nextZ;for(;w&&w.z>=d&&I&&I.z<=R;){if(w.x>=f&&w.x<=S&&w.y>=b&&w.y<=v&&w!==a&&w!==s&&cn(o,c,l,u,h,p,w.x,w.y)&&Bt(w.prev,w,w.next)>=0||(w=w.prevZ,I.x>=f&&I.x<=S&&I.y>=b&&I.y<=v&&I!==a&&I!==s&&cn(o,c,l,u,h,p,I.x,I.y)&&Bt(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;w&&w.z>=d;){if(w.x>=f&&w.x<=S&&w.y>=b&&w.y<=v&&w!==a&&w!==s&&cn(o,c,l,u,h,p,w.x,w.y)&&Bt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;I&&I.z<=R;){if(I.x>=f&&I.x<=S&&I.y>=b&&I.y<=v&&I!==a&&I!==s&&cn(o,c,l,u,h,p,I.x,I.y)&&Bt(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function fy(e,t,r){let i=e;do{let a=i.prev,n=i.next.next;!fo(a,n)&&Od(a,i,i.next,n)&&ls(a,n)&&ls(n,a)&&(t.push(a.i/r|0),t.push(i.i/r|0),t.push(n.i/r|0),hs(i),hs(i.next),i=e=n),i=i.next}while(i!==e);return Sa(i)}function gy(e,t,r,i,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ey(s,o)){let l=Fd(s,o);s=Sa(s,s.next),l=Sa(l,l.next),os(s,t,r,i,a,n,0),os(l,t,r,i,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function vy(e,t,r,i){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*i,l=n<s-1?t[n+1]*i:e.length,h=Dd(e,o,l,i,!1),h===h.next&&(h.steiner=!0),a.push(wy(h));for(a.sort(xy),n=0;n<a.length;n++)r=yy(a[n],r);return r}function xy(e,t){return e.x-t.x}function yy(e,t){let r=_y(e,t);if(!r)return t;let i=Fd(r,e);return Sa(i,i.next),Sa(r,r.next)}function _y(e,t){let r=t,i=-1/0,a,n=e.x,s=e.y;do{if(s<=r.y&&s>=r.next.y&&r.next.y!==r.y){let p=r.x+(s-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(p<=n&&p>i&&(i=p,a=r.x<r.next.x?r:r.next,p===n))return a}r=r.next}while(r!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;r=a;do n>=r.x&&r.x>=l&&n!==r.x&&cn(s<h?n:i,s,l,h,s<h?i:n,s,r.x,r.y)&&(u=Math.abs(s-r.y)/(n-r.x),ls(r,e)&&(u<c||u===c&&(r.x>a.x||r.x===a.x&&My(a,r)))&&(a=r,c=u)),r=r.next;while(r!==o);return a}function My(e,t){return Bt(e.prev,e,t.prev)<0&&Bt(t.next,e,e.next)<0}function by(e,t,r,i){let a=e;do a.z===0&&(a.z=zh(a.x,a.y,t,r,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Sy(a)}function Sy(e){let t,r,i,a,n,s,o,l,h=1;do{for(r=e,e=null,n=null,s=0;r;){for(s++,i=r,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||r.z<=i.z)?(a=r,r=r.nextZ,o--):(a=i,i=i.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=i}n.nextZ=null,h*=2}while(s>1);return e}function zh(e,t,r,i,a){return e=(e-r)*a|0,t=(t-i)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function wy(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}function cn(e,t,r,i,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(i-o)>=(r-s)*(t-o)&&(r-s)*(n-o)>=(a-s)*(i-o)}function Ey(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ty(e,t)&&(ls(e,t)&&ls(t,e)&&Ay(e,t)&&(Bt(e.prev,e,t.prev)||Bt(e,t.prev,t))||fo(e,t)&&Bt(e.prev,e,e.next)>0&&Bt(t.prev,t,t.next)>0)}function Bt(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function fo(e,t){return e.x===t.x&&e.y===t.y}function Od(e,t,r,i){let a=vo(Bt(e,t,r)),n=vo(Bt(e,t,i)),s=vo(Bt(r,i,e)),o=vo(Bt(r,i,t));return!!(a!==n&&s!==o||a===0&&go(e,r,t)||n===0&&go(e,i,t)||s===0&&go(r,e,i)||o===0&&go(r,t,i))}function go(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function vo(e){return e>0?1:e<0?-1:0}function Ty(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&Od(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}function ls(e,t){return Bt(e.prev,e,e.next)<0?Bt(e,t,e.next)>=0&&Bt(e,e.prev,t)>=0:Bt(e,t,e.prev)<0||Bt(e,e.next,t)<0}function Ay(e,t){let r=e,i=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do r.y>n!=r.next.y>n&&r.next.y!==r.y&&a<(r.next.x-r.x)*(n-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}function Fd(e,t){let r=new Bh(e.i,e.x,e.y),i=new Bh(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,r.next=a,a.prev=r,i.next=r,r.prev=i,n.next=i,i.prev=n,i}function kd(e,t,r,i){let a=new Bh(e,t,r);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function hs(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Bh(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cy(e,t,r,i){let a=0;for(let n=t,s=r-i;n<r;n+=i)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function zd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Bd(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}function Ry(e,t,r){if(r.shapes=[],Array.isArray(e))for(let i=0,a=e.length;i<a;i++){let n=e[i];r.shapes.push(n.uuid)}else r.shapes.push(e.uuid);return r.options=Object.assign({},t),t.extrudePath!==void 0&&(r.options.extrudePath=t.extrudePath.toJSON()),r}function Py(e,t){if(t.shapes=[],Array.isArray(e))for(let r=0,i=e.length;r<i;r++){let a=e[r];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}function xo(e,t,r){return!e||!r&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ny(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Hd(){return performance.now()}function Vd(e,t){return e.distance-t.distance}function Hh(e,t,r,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,r)===!1&&(a=!1),a===!0&&i===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Hh(n[s],t,r,!0)}}var Gd,Vh,Wd,Gh,Wh,di,Ni,ur,gr,pi,Ki,Qi,jh,Xh,jd,ea,Xd,qd,Yd,Zd,$d,Jd,Kd,Qd,yo,_o,ep,tp,rp,ip,ap,np,sp,op,lp,Mo,bo,So,wa,wo,Eo,To,Ao,Co,hp,cp,Li,qh,Yh,Zh,Ro,up,$h,Jh,Kh,Ea,Ta,Po,No,cs,us,ta,Lo,Mr,dp,ds,ei,Io,ra,mi,Qh,ec,un,Uo,ia,ti,Hr,Do,Oo,Aa,tc,rc,ic,Vr,ac,nc,Ca,Ra,Fo,ko,sc,zo,Bo,ps,ms,fs,gs,Ho,Vo,Go,Wo,jo,Xo,qo,Yo,Zo,$o,Jo,Ko,Qo,el,tl,rl,il,al,nl,sl,ol,vs,ll,hl,oc,cl,ul,dl,xs,pl,ml,lc,hc,cc,pp,mp,fl,fp,Ii,br,Pa,ys,At,Na,uc,gp,vp,xp,dc,yp,_p,Mp,bp,gl,pc,fi,_s,La,lr,vl,xl,Me,mt,yl,mc,yt,fc,gc,vc,xc,yc,dn,Sp,wp,_c,Ep,Ur,It,Tp,Sr,Mc,Ap,Ui,W,_l,bc,aa,gi,Gr,Ms,Ia,Ua,Da,Di,Oi,na,pn,bs,Ss,sa,Cp,mn,Ml,Oa,vi,bl,ws,Fi,Sl,Es,wl,El,Et,Fa,Wr,Rp,Pp,ki,Ts,wr,Sc,wc,jr,Tl,Np,Ec,ka,xi,As,fn,Lp,Ip,Tc,Ac,Cc,Rc,Up,za,Al,Zt,Xr,yi,Cl,_i,Ba,Ha,Pc,Rl,Pl,Nl,Ll,Il,Ul,Va,Nc,zi,Cs,tt,hr,Dp,Bi,oa,Xt,Rs,rr,Lc,Ic,vt,Op,Dr,Dl,Ga,Er,gn,ir,Gt,Uc,la,Ps,Dc,Ns,Ls,Is,Ol,Us,Oc,Ds,Nt,ri,vn,Fp,kp,$t,Fc,Hi,kc,zc,Tr,Wa,ja,zp,Bc,Bp,Fl,Hp,Vp,ha,ca,Os,kl,Xa,Gp,Wp,jp,Xp,qp,Yp,Zp,$p,Jp,Kp,Qp,em,tm,rm,im,am,nm,sm,om,lm,hm,cm,um,dm,pm,mm,fm,gm,vm,xm,ym,_m,Mm,bm,Sm,wm,Em,Tm,Am,Cm,Rm,Pm,Nm,Lm,Im,Um,Dm,Om,Fm,km,zm,Bm,Hm,Vm,Gm,Wm,jm,Xm,qm,Ym,Zm,$m,Jm,Km,Qm,ef,tf,rf,af,nf,sf,of,lf,hf,cf,uf,df,pf,mf,ff,gf,vf,xf,yf,_f,Mf,bf,Sf,wf,Ef,Tf,Af,Cf,Rf,Pf,Nf,Lf,If,Uf,Df,Of,Ff,kf,zf,Bf,Hf,Vf,Gf,Wf,jf,Xf,qf,Yf,Zf,$f,Jf,Kf,Qf,e0,t0,r0,i0,a0,n0,s0,o0,l0,h0,c0,u0,d0,p0,m0,f0,g0,v0,x0,y0,_0,M0,b0,pt,He,ii,Fs,ua,S0,zl,qa,Hc,da,Bl,Vc,Hl,Vl,Gl,Wl,pa,Ya,Gc,Wc,jc,Xc,qc,Yc,Zc,$c,Jc,Kc,Qc,eu,tu,w0,E0,T0,jl,ks,A0,C0,ru,zs,R0,P0,N0,L0,I0,U0,D0,O0,F0,k0,z0,B0,H0,Mi,V0,Xl,G0,W0,j0,X0,ma,q0,Y0,Z0,$0,J0,dr,iu,au,xn,yn,Za,$a,Ja,_n,nu,Bs,Mn,Hs,su,ql,ou,K0,Q0,lu,Ka,hu,Vs,cu,eg,bn,Sn,Gs,Yl,uu,Zl,Ws,js,du,tg,ai,$l,rg,Xs,Jl,Kl,Ql,eh,pu,ig,mu,ag,fu,ng,gu,th,sg,vu,og,lg,Or,Qa,wn,hg,en,xu,cg,ug,bi,dg,qs,rh,Ys,pg,mg,fg,Si,En,gg,vg,xg,yu,Tn,yg,_g,Mg,bg,ih,Sg,ah,_u,Mu,bu,Su,An,nh,wg,Eg,Tg,Ag,Cg,sh,Rg,oh,Pg,Ng,Lg,Ig,Ug,Dg,Og,Fg,Ht,Ly,wu,kg,ni=mr(()=>{Gd=0,Vh=1,Wd=2,Gh=1,Wh=2,di=3,Ni=0,ur=1,gr=2,pi=0,Ki=1,Qi=2,jh=3,Xh=4,jd=5,ea=100,Xd=101,qd=102,Yd=103,Zd=104,$d=200,Jd=201,Kd=202,Qd=203,yo=204,_o=205,ep=206,tp=207,rp=208,ip=209,ap=210,np=211,sp=212,op=213,lp=214,Mo=0,bo=1,So=2,wa=3,wo=4,Eo=5,To=6,Ao=7,Co=0,hp=1,cp=2,Li=0,qh=1,Yh=2,Zh=3,Ro=4,up=5,$h=6,Jh=7,Kh=300,Ea=301,Ta=302,Po=303,No=304,cs=306,us=1e3,ta=1001,Lo=1002,Mr=1003,dp=1004,ds=1005,ei=1006,Io=1007,ra=1008,mi=1009,Qh=1010,ec=1011,un=1012,Uo=1013,ia=1014,ti=1015,Hr=1016,Do=1017,Oo=1018,Aa=1020,tc=35902,rc=1021,ic=1022,Vr=1023,ac=1024,nc=1025,Ca=1026,Ra=1027,Fo=1028,ko=1029,sc=1030,zo=1031,Bo=1033,ps=33776,ms=33777,fs=33778,gs=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,jo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,$o=37810,Jo=37811,Ko=37812,Qo=37813,el=37814,tl=37815,rl=37816,il=37817,al=37818,nl=37819,sl=37820,ol=37821,vs=36492,ll=36494,hl=36495,oc=36283,cl=36284,ul=36285,dl=36286,xs=2300,pl=2301,ml=2302,lc=2400,hc=2401,cc=2402,pp=3200,mp=3201,fl=0,fp=1,Ii="",br="srgb",Pa="srgb-linear",ys="linear",At="srgb",Na=7680,uc=519,gp=512,vp=513,xp=514,dc=515,yp=516,_p=517,Mp=518,bp=519,gl=35044,pc="300 es",fi=2e3,_s=2001,La=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let i=r.indexOf(t);i!==-1&&r.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let r=t.slice(0);for(let i=0,a=r.length;i<a;i++)r[i].call(this,e);e.target=null}}},lr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vl=Math.PI/180,xl=180/Math.PI,Me=class Qv{constructor(t=0,r=0){Qv.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6],this.y=a[1]*r+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(or(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),a=Math.sin(r),n=this.x-t.x,s=this.y-t.y;return this.x=n*i-s*a+t.x,this.y=n*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class e1{constructor(t,r,i,a,n,s,o,l,h){e1.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h)}set(t,r,i,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=r,c[4]=n,c[5]=l,c[6]=i,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],p=i[2],f=i[5],b=i[8],S=a[0],v=a[3],d=a[6],R=a[1],w=a[4],I=a[7],ie=a[2],z=a[5],B=a[8];return n[0]=s*S+o*R+l*ie,n[3]=s*v+o*w+l*z,n[6]=s*d+o*I+l*B,n[1]=h*S+c*R+u*ie,n[4]=h*v+c*w+u*z,n[7]=h*d+c*I+u*B,n[2]=p*S+f*R+b*ie,n[5]=p*v+f*w+b*z,n[8]=p*d+f*I+b*B,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return r*s*c-r*o*h-i*n*c+i*o*l+a*n*h-a*s*l}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,p=o*l-c*n,f=h*n-s*l,b=r*u+i*p+a*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=u*S,t[1]=(a*h-c*i)*S,t[2]=(o*i-a*s)*S,t[3]=p*S,t[4]=(c*r-a*l)*S,t[5]=(a*n-o*r)*S,t[6]=f*S,t[7]=(i*l-h*r)*S,t[8]=(s*r-i*n)*S,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(i*l,i*h,-i*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(yl.makeScale(t,r)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,r){return this.premultiply(yl.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<9;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new mt,mc={},yt={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(e,t,r){return this.enabled===!1||t===r||!t||!r||(this.spaces[t].transfer===At&&(e.r=Pi(e.r),e.g=Pi(e.g),e.b=Pi(e.b)),this.spaces[t].primaries!==this.spaces[r].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(e.r=on(e.r),e.g=on(e.g),e.b=on(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Ii?ys:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,r){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},fc=[.64,.33,.3,.6,.15,.06],gc=[.2126,.7152,.0722],vc=[.3127,.329],xc=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yt.define({[Pa]:{primaries:fc,whitePoint:vc,transfer:ys,toXYZ:xc,fromXYZ:yc,luminanceCoefficients:gc,workingColorSpaceConfig:{unpackColorSpace:br},outputColorSpaceConfig:{drawingBufferColorSpace:br}},[br]:{primaries:fc,whitePoint:vc,transfer:At,toXYZ:xc,fromXYZ:yc,luminanceCoefficients:gc,outputColorSpaceConfig:{drawingBufferColorSpace:br}}}),Sp=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{dn===void 0&&(dn=ho("canvas")),dn.width=e.width,dn.height=e.height;let r=dn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=dn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),a=i.data;for(let n=0;n<a.length;n++)a[n]=Pi(a[n]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Pi(t[r]/255)*255):t[r]=Pi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wp=0,_c=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?a.push(Ih(i[n].image)):a.push(Ih(i[n]))}else a=Ih(i);r.url=a}return t||(e.images[this.uuid]=r),r}},Ep=0,Ur=class Ph extends La{constructor(t=Ph.DEFAULT_IMAGE,r=Ph.DEFAULT_MAPPING,i=ta,a=ta,n=ei,s=ra,o=Vr,l=mi,h=Ph.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ri(),this.name="",this.source=new _c(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case ta:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case ta:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}},Ur.DEFAULT_IMAGE=null,Ur.DEFAULT_MAPPING=Kh,Ur.DEFAULT_ANISOTROPY=1,It=class t1{constructor(t=0,r=0,i=0,a=1){t1.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,a){return this.x=t,this.y=r,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*a+s[12]*n,this.y=s[1]*r+s[5]*i+s[9]*a+s[13]*n,this.z=s[2]*r+s[6]*i+s[10]*a+s[14]*n,this.w=s[3]*r+s[7]*i+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],p=s[9],f=s[2],b=s[6],S=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-f)<.01&&Math.abs(p-b)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+f)<.1&&Math.abs(p+b)<.1&&Math.abs(o+u+S-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let d=(o+1)/2,R=(u+1)/2,w=(S+1)/2,I=(l+c)/4,ie=(h+f)/4,z=(p+b)/4;return d>R&&d>w?d<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(d),a=I/i,n=ie/i):R>w?R<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(R),i=I/a,n=z/a):w<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(w),i=ie/n,a=z/n),this.set(i,a,n,r),this}let v=Math.sqrt((b-p)*(b-p)+(h-f)*(h-f)+(c-l)*(c-l));return Math.abs(v)<.001&&(v=1),this.x=(b-p)/v,this.y=(h-f)/v,this.z=(c-l)/v,this.w=Math.acos((o+u+S-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this.w=Math.max(t.w,Math.min(r.w,this.w)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this.w=Math.max(t,Math.min(r,this.w)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tp=class extends La{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let i={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);let a=new Ur(i,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];let n=r.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,i=e.textures.length;r<i;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _c(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sr=class extends Tp{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Mc=class extends Ur{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Mr,this.minFilter=Mr,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ap=class extends Ur{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Mr,this.minFilter=Mr,this.wrapR=ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ui=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,a,n,s){let o=r[i+0],l=r[i+1],h=r[i+2],c=r[i+3],u=a[n+0],p=a[n+1],f=a[n+2],b=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=p,e[t+2]=f,e[t+3]=b;return}if(c!==b||o!==u||l!==p||h!==f){let S=1-s,v=o*u+l*p+h*f+c*b,d=v>=0?1:-1,R=1-v*v;if(R>Number.EPSILON){let I=Math.sqrt(R),ie=Math.atan2(I,v*d);S=Math.sin(S*ie)/I,s=Math.sin(s*ie)/I}let w=s*d;if(o=o*S+u*w,l=l*S+p*w,h=h*S+f*w,c=c*S+b*w,S===1-s){let I=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=I,l*=I,h*=I,c*=I}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,a,n){let s=r[i],o=r[i+1],l=r[i+2],h=r[i+3],c=a[n],u=a[n+1],p=a[n+2],f=a[n+3];return e[t]=s*f+h*c+o*p-l*u,e[t+1]=o*f+h*u+l*c-s*p,e[t+2]=l*f+h*p+s*u-o*c,e[t+3]=h*f-s*c-o*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(r/2),h=s(i/2),c=s(a/2),u=o(r/2),p=o(i/2),f=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*p*f,this._y=l*p*c-u*h*f,this._z=l*h*f+u*p*c,this._w=l*h*c-u*p*f;break;case"YXZ":this._x=u*h*c+l*p*f,this._y=l*p*c-u*h*f,this._z=l*h*f-u*p*c,this._w=l*h*c+u*p*f;break;case"ZXY":this._x=u*h*c-l*p*f,this._y=l*p*c+u*h*f,this._z=l*h*f+u*p*c,this._w=l*h*c-u*p*f;break;case"ZYX":this._x=u*h*c-l*p*f,this._y=l*p*c+u*h*f,this._z=l*h*f-u*p*c,this._w=l*h*c+u*p*f;break;case"YZX":this._x=u*h*c+l*p*f,this._y=l*p*c+u*h*f,this._z=l*h*f-u*p*c,this._w=l*h*c-u*p*f;break;case"XZY":this._x=u*h*c-l*p*f,this._y=l*p*c-u*h*f,this._z=l*h*f+u*p*c,this._w=l*h*c+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=r+s+c;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-o)*p,this._y=(a-l)*p,this._z=(n-i)*p}else if(r>s&&r>c){let p=2*Math.sqrt(1+r-s-c);this._w=(h-o)/p,this._x=.25*p,this._y=(i+n)/p,this._z=(a+l)/p}else if(s>c){let p=2*Math.sqrt(1+s-r-c);this._w=(a-l)/p,this._x=(i+n)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+c-r-s);this._w=(n-i)/p,this._x=(a+l)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(or(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=r*h+n*s+i*l-a*o,this._y=i*h+n*o+a*s-r*l,this._z=a*h+n*l+r*o-i*s,this._w=n*h-r*s-i*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,a=this._z,n=this._w,s=n*e._w+r*e._x+i*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=r,this._y=i,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let p=1-t;return this._w=p*n+t*this._w,this._x=p*r+t*this._x,this._y=p*i+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=r*c+this._x*u,this._y=i*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class r1{constructor(t=0,r=0,i=0){r1.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(bc.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(bc.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6]*a,this.y=n[1]*r+n[4]*i+n[7]*a,this.z=n[2]*r+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,a=this.z,n=t.elements,s=1/(n[3]*r+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*r+n[4]*i+n[8]*a+n[12])*s,this.y=(n[1]*r+n[5]*i+n[9]*a+n[13])*s,this.z=(n[2]*r+n[6]*i+n[10]*a+n[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*i),c=2*(o*r-n*a),u=2*(n*i-s*r);return this.x=r+l*h+s*u-o*c,this.y=i+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*r+n[4]*i+n[8]*a,this.y=n[1]*r+n[5]*i+n[9]*a,this.z=n[2]*r+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Math.max(t.x,Math.min(r.x,this.x)),this.y=Math.max(t.y,Math.min(r.y,this.y)),this.z=Math.max(t.z,Math.min(r.z,this.z)),this}clampScalar(t,r){return this.x=Math.max(t,Math.min(r,this.x)),this.y=Math.max(t,Math.min(r,this.y)),this.z=Math.max(t,Math.min(r,this.z)),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(r,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,a=t.y,n=t.z,s=r.x,o=r.y,l=r.z;return this.x=a*l-n*o,this.y=n*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(or(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return r*r+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let a=Math.sin(r)*t;return this.x=a*Math.sin(i),this.y=Math.cos(r)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=a,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new W,bc=new Ui,aa=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Gr):Gr.fromBufferAttribute(a,n),Gr.applyMatrix4(e.matrixWorld),this.expandByPoint(Gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ms.copy(r.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}let i=e.children;for(let a=0,n=i.length;a<n;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gr),Gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pn),bs.subVectors(this.max,pn),Ia.subVectors(e.a,pn),Ua.subVectors(e.b,pn),Da.subVectors(e.c,pn),Di.subVectors(Ua,Ia),Oi.subVectors(Da,Ua),na.subVectors(Ia,Da);let t=[0,-Di.z,Di.y,0,-Oi.z,Oi.y,0,-na.z,na.y,Di.z,0,-Di.x,Oi.z,0,-Oi.x,na.z,0,-na.x,-Di.y,Di.x,0,-Oi.y,Oi.x,0,-na.y,na.x,0];return!Uh(t,Ia,Ua,Da,bs)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,Ia,Ua,Da,bs))?!1:(Ss.crossVectors(Di,Oi),t=[Ss.x,Ss.y,Ss.z],Uh(t,Ia,Ua,Da,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new W,new W,new W,new W,new W,new W,new W,new W],Gr=new W,Ms=new aa,Ia=new W,Ua=new W,Da=new W,Di=new W,Oi=new W,na=new W,pn=new W,bs=new W,Ss=new W,sa=new W,Cp=new aa,mn=new W,Ml=new W,Oa=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Cp.setFromPoints(e).getCenter(r);let i=0;for(let a=0,n=e.length;a<n;a++)i=Math.max(i,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mn.subVectors(e,this.center);let t=mn.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(mn,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mn.copy(e.center).add(Ml)),this.expandByPoint(mn.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new W,bl=new W,ws=new W,Fi=new W,Sl=new W,Es=new W,wl=new W,El=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){bl.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(bl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ws),s=Fi.dot(this.direction),o=-Fi.dot(ws),l=Fi.lengthSq(),h=Math.abs(1-n*n),c,u,p,f;if(h>0)if(c=n*o-s,u=n*s-o,f=a*h,c>=0)if(u>=-f)if(u<=f){let b=1/h;c*=b,u*=b,p=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),p=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),p=-c*c+u*(u+2*o)+l;else u<=-f?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),p=-c*c+u*(u+2*o)+l):u<=f?(c=0,u=Math.min(Math.max(-a,-o),a),p=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),p=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),p=-c*c+u*(u+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(bl).addScaledVector(ws,u),p}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let r=vi.dot(this.direction),i=vi.dot(vi)-r*r,a=e.radius*e.radius;if(i>a)return null;let n=Math.sqrt(a-i),s=r-n,o=r+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(r=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(r=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),r>n||a>i||((a>r||isNaN(r))&&(r=a),(n<i||isNaN(i))&&(i=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,r,i,a){Sl.subVectors(t,e),Es.subVectors(r,e),wl.crossVectors(Sl,Es);let n=this.direction.dot(wl),s;if(n>0){if(i)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Fi.subVectors(this.origin,e);let o=s*this.direction.dot(Es.crossVectors(Fi,Es));if(o<0)return null;let l=s*this.direction.dot(Sl.cross(Fi));if(l<0||o+l>n)return null;let h=-s*Fi.dot(wl);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class dd{constructor(t,r,i,a,n,s,o,l,h,c,u,p,f,b,S,v){dd.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,a,n,s,o,l,h,c,u,p,f,b,S,v)}set(t,r,i,a,n,s,o,l,h,c,u,p,f,b,S,v){let d=this.elements;return d[0]=t,d[4]=r,d[8]=i,d[12]=a,d[1]=n,d[5]=s,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=u,d[14]=p,d[3]=f,d[7]=b,d[11]=S,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dd().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,a=1/Fa.setFromMatrixColumn(t,0).length(),n=1/Fa.setFromMatrixColumn(t,1).length(),s=1/Fa.setFromMatrixColumn(t,2).length();return r[0]=i[0]*a,r[1]=i[1]*a,r[2]=i[2]*a,r[3]=0,r[4]=i[4]*n,r[5]=i[5]*n,r[6]=i[6]*n,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,a=t.y,n=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let p=s*c,f=s*u,b=o*c,S=o*u;r[0]=l*c,r[4]=-l*u,r[8]=h,r[1]=f+b*h,r[5]=p-S*h,r[9]=-o*l,r[2]=S-p*h,r[6]=b+f*h,r[10]=s*l}else if(t.order==="YXZ"){let p=l*c,f=l*u,b=h*c,S=h*u;r[0]=p+S*o,r[4]=b*o-f,r[8]=s*h,r[1]=s*u,r[5]=s*c,r[9]=-o,r[2]=f*o-b,r[6]=S+p*o,r[10]=s*l}else if(t.order==="ZXY"){let p=l*c,f=l*u,b=h*c,S=h*u;r[0]=p-S*o,r[4]=-s*u,r[8]=b+f*o,r[1]=f+b*o,r[5]=s*c,r[9]=S-p*o,r[2]=-s*h,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let p=s*c,f=s*u,b=o*c,S=o*u;r[0]=l*c,r[4]=b*h-f,r[8]=p*h+S,r[1]=l*u,r[5]=S*h+p,r[9]=f*h-b,r[2]=-h,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let p=s*l,f=s*h,b=o*l,S=o*h;r[0]=l*c,r[4]=S-p*u,r[8]=b*u+f,r[1]=u,r[5]=s*c,r[9]=-o*c,r[2]=-h*c,r[6]=f*u+b,r[10]=p-S*u}else if(t.order==="XZY"){let p=s*l,f=s*h,b=o*l,S=o*h;r[0]=l*c,r[4]=-u,r[8]=h*c,r[1]=p*u+S,r[5]=s*c,r[9]=f*u-b,r[2]=b*u-f,r[6]=o*c,r[10]=S*u+p}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Pp)}lookAt(t,r,i){let a=this.elements;return wr.subVectors(t,r),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),ki.crossVectors(i,wr),ki.lengthSq()===0&&(Math.abs(i.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),ki.crossVectors(i,wr)),ki.normalize(),Ts.crossVectors(wr,ki),a[0]=ki.x,a[4]=Ts.x,a[8]=wr.x,a[1]=ki.y,a[5]=Ts.y,a[9]=wr.y,a[2]=ki.z,a[6]=Ts.z,a[10]=wr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,a=r.elements,n=this.elements,s=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],p=i[9],f=i[13],b=i[2],S=i[6],v=i[10],d=i[14],R=i[3],w=i[7],I=i[11],ie=i[15],z=a[0],B=a[4],C=a[8],T=a[12],x=a[1],P=a[5],N=a[9],G=a[13],J=a[2],ee=a[6],X=a[10],ae=a[14],Y=a[3],xe=a[7],ge=a[11],Te=a[15];return n[0]=s*z+o*x+l*J+h*Y,n[4]=s*B+o*P+l*ee+h*xe,n[8]=s*C+o*N+l*X+h*ge,n[12]=s*T+o*G+l*ae+h*Te,n[1]=c*z+u*x+p*J+f*Y,n[5]=c*B+u*P+p*ee+f*xe,n[9]=c*C+u*N+p*X+f*ge,n[13]=c*T+u*G+p*ae+f*Te,n[2]=b*z+S*x+v*J+d*Y,n[6]=b*B+S*P+v*ee+d*xe,n[10]=b*C+S*N+v*X+d*ge,n[14]=b*T+S*G+v*ae+d*Te,n[3]=R*z+w*x+I*J+ie*Y,n[7]=R*B+w*P+I*ee+ie*xe,n[11]=R*C+w*N+I*X+ie*ge,n[15]=R*T+w*G+I*ae+ie*Te,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],f=t[14],b=t[3],S=t[7],v=t[11],d=t[15];return b*(+n*l*u-a*h*u-n*o*p+i*h*p+a*o*f-i*l*f)+S*(+r*l*f-r*h*p+n*s*p-a*s*f+a*h*c-n*l*c)+v*(+r*h*u-r*o*f-n*s*u+i*s*f+n*o*c-i*h*c)+d*(-a*o*c-r*l*u+r*o*p+a*s*u-i*s*p+i*l*c)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=r,a[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],f=t[11],b=t[12],S=t[13],v=t[14],d=t[15],R=u*v*h-S*p*h+S*l*f-o*v*f-u*l*d+o*p*d,w=b*p*h-c*v*h-b*l*f+s*v*f+c*l*d-s*p*d,I=c*S*h-b*u*h+b*o*f-s*S*f-c*o*d+s*u*d,ie=b*u*l-c*S*l-b*o*p+s*S*p+c*o*v-s*u*v,z=r*R+i*w+a*I+n*ie;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/z;return t[0]=R*B,t[1]=(S*p*n-u*v*n-S*a*f+i*v*f+u*a*d-i*p*d)*B,t[2]=(o*v*n-S*l*n+S*a*h-i*v*h-o*a*d+i*l*d)*B,t[3]=(u*l*n-o*p*n-u*a*h+i*p*h+o*a*f-i*l*f)*B,t[4]=w*B,t[5]=(c*v*n-b*p*n+b*a*f-r*v*f-c*a*d+r*p*d)*B,t[6]=(b*l*n-s*v*n-b*a*h+r*v*h+s*a*d-r*l*d)*B,t[7]=(s*p*n-c*l*n+c*a*h-r*p*h-s*a*f+r*l*f)*B,t[8]=I*B,t[9]=(b*u*n-c*S*n-b*i*f+r*S*f+c*i*d-r*u*d)*B,t[10]=(s*S*n-b*o*n+b*i*h-r*S*h-s*i*d+r*o*d)*B,t[11]=(c*o*n-s*u*n-c*i*h+r*u*h+s*i*f-r*o*f)*B,t[12]=ie*B,t[13]=(c*S*a-b*u*a+b*i*p-r*S*p-c*i*v+r*u*v)*B,t[14]=(b*o*a-s*S*a-b*i*l+r*S*l+s*i*v-r*o*v)*B,t[15]=(s*u*a-c*o*a+c*i*l-r*u*l-s*i*p+r*o*p)*B,this}scale(t){let r=this.elements,i=t.x,a=t.y,n=t.z;return r[0]*=i,r[4]*=a,r[8]*=n,r[1]*=i,r[5]*=a,r[9]*=n,r[2]*=i,r[6]*=a,r[10]*=n,r[3]*=i,r[7]*=a,r[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,a))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),a=Math.sin(r),n=1-i,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+i,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+i,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,a,n,s){return this.set(1,i,n,0,t,1,s,0,r,a,1,0,0,0,0,1),this}compose(t,r,i){let a=this.elements,n=r._x,s=r._y,o=r._z,l=r._w,h=n+n,c=s+s,u=o+o,p=n*h,f=n*c,b=n*u,S=s*c,v=s*u,d=o*u,R=l*h,w=l*c,I=l*u,ie=i.x,z=i.y,B=i.z;return a[0]=(1-(S+d))*ie,a[1]=(f+I)*ie,a[2]=(b-w)*ie,a[3]=0,a[4]=(f-I)*z,a[5]=(1-(p+d))*z,a[6]=(v+R)*z,a[7]=0,a[8]=(b+w)*B,a[9]=(v-R)*B,a[10]=(1-(p+S))*B,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,r,i){let a=this.elements,n=Fa.set(a[0],a[1],a[2]).length(),s=Fa.set(a[4],a[5],a[6]).length(),o=Fa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Wr.copy(this);let l=1/n,h=1/s,c=1/o;return Wr.elements[0]*=l,Wr.elements[1]*=l,Wr.elements[2]*=l,Wr.elements[4]*=h,Wr.elements[5]*=h,Wr.elements[6]*=h,Wr.elements[8]*=c,Wr.elements[9]*=c,Wr.elements[10]*=c,r.setFromRotationMatrix(Wr),i.x=n,i.y=s,i.z=o,this}makePerspective(t,r,i,a,n,s,o=fi){let l=this.elements,h=2*n/(r-t),c=2*n/(i-a),u=(r+t)/(r-t),p=(i+a)/(i-a),f,b;if(o===fi)f=-(s+n)/(s-n),b=-2*s*n/(s-n);else if(o===_s)f=-s/(s-n),b=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,r,i,a,n,s,o=fi){let l=this.elements,h=1/(r-t),c=1/(i-a),u=1/(s-n),p=(r+t)*h,f=(i+a)*c,b,S;if(o===fi)b=(s+n)*u,S=-2*u;else if(o===_s)b=n*u,S=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=S,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let a=0;a<16;a++)if(r[a]!==i[a])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Fa=new W,Wr=new Et,Rp=new W(0,0,0),Pp=new W(1,1,1),ki=new W,Ts=new W,wr=new W,Sc=new Et,wc=new Ui,jr=class i1{constructor(t=0,r=0,i=0,a=i1.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,a=this._order){return this._x=t,this._y=r,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],p=a[6],f=a[10];switch(r){case"XYZ":this._y=Math.asin(or(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-or(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(or(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-or(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(or(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-or(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},jr.DEFAULT_ORDER="XYZ",Tl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,Ec=new W,ka=new Ui,xi=new Et,As=new W,fn=new W,Lp=new W,Ip=new Ui,Tc=new W(1,0,0),Ac=new W(0,1,0),Cc=new W(0,0,1),Rc={type:"added"},Up={type:"removed"},za={type:"childadded",child:null},Al={type:"childremoved",child:null},Zt=class Nh extends La{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nh.DEFAULT_UP.clone();let t=new W,r=new jr,i=new Ui,a=new W(1,1,1);function n(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Et},normalMatrix:{value:new mt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Nh.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nh.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return ka.setFromAxisAngle(t,r),this.quaternion.multiply(ka),this}rotateOnWorldAxis(t,r){return ka.setFromAxisAngle(t,r),this.quaternion.premultiply(ka),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ac,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,r){return Ec.copy(t).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ac,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?As.copy(t):As.set(t,r,i);let a=this.parent;this.updateWorldMatrix(!0,!1),fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(fn,As,this.up):xi.lookAt(As,fn,this.up),this.quaternion.setFromRotationMatrix(xi),a&&(xi.extractRotation(a.matrixWorld),ka.setFromRotationMatrix(xi),this.quaternion.premultiply(ka.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),za.child=t,this.dispatchEvent(za),za.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(Up),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),za.child=t,this.dispatchEvent(za),za.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,a=this.children.length;i<a;i++){let n=this.children[i].getObjectByProperty(t,r);if(n!==void 0)return n}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fn,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),p=s(t.skeletons),f=s(t.animations),b=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),b.length>0&&(i.nodes=b)}return i.object=a,i;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let a=t.children[i];this.add(a.clone())}return this}},Zt.DEFAULT_UP=new W(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,Xr=new W,yi=new W,Cl=new W,_i=new W,Ba=new W,Ha=new W,Pc=new W,Rl=new W,Pl=new W,Nl=new W,Ll=new It,Il=new It,Ul=new It,Va=class Kn{constructor(t=new W,r=new W,i=new W){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,a){a.subVectors(i,r),Xr.subVectors(t,r),a.cross(Xr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,r,i,a,n){Xr.subVectors(a,r),yi.subVectors(i,r),Cl.subVectors(t,r);let s=Xr.dot(Xr),o=Xr.dot(yi),l=Xr.dot(Cl),h=yi.dot(yi),c=yi.dot(Cl),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let p=1/u,f=(h*l-o*c)*p,b=(s*c-o*l)*p;return n.set(1-f-b,b,f)}static containsPoint(t,r,i,a){return this.getBarycoord(t,r,i,a,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,r,i,a,n,s,o,l){return this.getBarycoord(t,r,i,a,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,_i.x),l.addScaledVector(s,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,r,i,a,n,s){return Ll.setScalar(0),Il.setScalar(0),Ul.setScalar(0),Ll.fromBufferAttribute(t,r),Il.fromBufferAttribute(t,i),Ul.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ll,n.x),s.addScaledVector(Il,n.y),s.addScaledVector(Ul,n.z),s}static isFrontFacing(t,r,i,a){return Xr.subVectors(i,r),yi.subVectors(t,r),Xr.cross(yi).dot(a)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,a){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,r,i,a){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xr.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xr.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Kn.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,a,n){return Kn.getInterpolation(t,this.a,this.b,this.c,r,i,a,n)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,a=this.b,n=this.c,s,o;Ba.subVectors(a,i),Ha.subVectors(n,i),Rl.subVectors(t,i);let l=Ba.dot(Rl),h=Ha.dot(Rl);if(l<=0&&h<=0)return r.copy(i);Pl.subVectors(t,a);let c=Ba.dot(Pl),u=Ha.dot(Pl);if(c>=0&&u<=c)return r.copy(a);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0)return s=l/(l-c),r.copy(i).addScaledVector(Ba,s);Nl.subVectors(t,n);let f=Ba.dot(Nl),b=Ha.dot(Nl);if(b>=0&&f<=b)return r.copy(n);let S=f*h-l*b;if(S<=0&&h>=0&&b<=0)return o=h/(h-b),r.copy(i).addScaledVector(Ha,o);let v=c*b-f*u;if(v<=0&&u-c>=0&&f-b>=0)return Pc.subVectors(n,a),o=(u-c)/(u-c+(f-b)),r.copy(a).addScaledVector(Pc,o);let d=1/(v+S+p);return s=S*d,o=p*d,r.copy(i).addScaledVector(Ba,s).addScaledVector(Ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Cs={h:0,s:0,l:0},tt=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=br){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,i=yt.workingColorSpace){return this.r=e,this.g=t,this.b=r,yt.toWorkingColorSpace(this,i),this}setHSL(e,t,r,i=yt.workingColorSpace){if(e=x1(e,1),t=or(t,0,1),r=or(r,0,1),t===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+t):r+t-r*t,n=2*r-a;this.r=Dh(n,a,e+1/3),this.g=Dh(n,a,e),this.b=Dh(n,a,e-1/3)}return yt.toWorkingColorSpace(this,i),this}setStyle(e,t=br){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=i[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=br){let r=Nc[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=br){return yt.fromWorkingColorSpace(hr.copy(this),e),Math.round(or(hr.r*255,0,255))*65536+Math.round(or(hr.g*255,0,255))*256+Math.round(or(hr.b*255,0,255))}getHexString(e=br){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.fromWorkingColorSpace(hr.copy(this),t);let r=hr.r,i=hr.g,a=hr.b,n=Math.max(r,i,a),s=Math.min(r,i,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case r:o=(i-a)/c+(i<a?6:0);break;case i:o=(a-r)/c+2;break;case a:o=(r-i)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.fromWorkingColorSpace(hr.copy(this),t),e.r=hr.r,e.g=hr.g,e.b=hr.b,e}getStyle(e=br){yt.fromWorkingColorSpace(hr.copy(this),e);let t=hr.r,r=hr.g,i=hr.b;return e!==br?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Cs);let r=Lh(zi.h,Cs.h,t),i=Lh(zi.s,Cs.s,t),a=Lh(zi.l,Cs.l,t);return this.setHSL(r,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*i,this.g=a[1]*t+a[4]*r+a[7]*i,this.b=a[2]*t+a[5]*r+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hr=new tt,tt.NAMES=Nc,Dp=0,Bi=class extends La{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ri(),this.name="",this.blending=Ki,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=_o,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(r.blending=this.blending),this.side!==Ni&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==yo&&(r.blendSrc=this.blendSrc),this.blendDst!==_o&&(r.blendDst=this.blendDst),this.blendEquation!==ea&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Na&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Na&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Na&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=i(e.textures),n=i(e.images);a.length>0&&(r.textures=a),n.length>0&&(r.images=n)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let a=0;a!==i;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oa=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xt=new W,Rs=new Me,rr=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=gl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ui(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Pt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,a){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),r=Pt(r,this.array),i=Pt(i,this.array),a=Pt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gl&&(e.usage=this.usage),e}},Lc=class extends rr{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Ic=class extends rr{constructor(e,t,r){super(new Uint32Array(e),t,r)}},vt=class extends rr{constructor(e,t,r){super(new Float32Array(e),t,r)}},Op=0,Dr=new Et,Dl=new Zt,Ga=new W,Er=new aa,gn=new aa,ir=new W,Gt=class a1 extends La{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?Ic:Lc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new mt().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dr.makeRotationFromQuaternion(t),this.applyMatrix4(Dr),this}rotateX(t){return Dr.makeRotationX(t),this.applyMatrix4(Dr),this}rotateY(t){return Dr.makeRotationY(t),this.applyMatrix4(Dr),this}rotateZ(t){return Dr.makeRotationZ(t),this.applyMatrix4(Dr),this}translate(t,r,i){return Dr.makeTranslation(t,r,i),this.applyMatrix4(Dr),this}scale(t,r,i){return Dr.makeScale(t,r,i),this.applyMatrix4(Dr),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,a=r.count;i<a;i++){let n=t[i];r.setXYZ(i,n.x,n.y,n.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,a=r.length;i<a;i++){let n=r[i];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(ir.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(ir),ir.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Er.setFromBufferAttribute(t),r)for(let n=0,s=r.length;n<s;n++){let o=r[n];gn.setFromBufferAttribute(o),this.morphTargetsRelative?(ir.addVectors(Er.min,gn.min),Er.expandByPoint(ir),ir.addVectors(Er.max,gn.max),Er.expandByPoint(ir)):(Er.expandByPoint(gn.min),Er.expandByPoint(gn.max))}Er.getCenter(i);let a=0;for(let n=0,s=t.count;n<s;n++)ir.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(ir));if(r)for(let n=0,s=r.length;n<s;n++){let o=r[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ir.fromBufferAttribute(o,h),l&&(Ga.fromBufferAttribute(t,h),ir.add(Ga)),a=Math.max(a,i.distanceToSquared(ir))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,a=r.normal,n=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rr(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new W,l[C]=new W;let h=new W,c=new W,u=new W,p=new Me,f=new Me,b=new Me,S=new W,v=new W;function d(C,T,x){h.fromBufferAttribute(i,C),c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,x),p.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),b.fromBufferAttribute(n,x),c.sub(h),u.sub(h),f.sub(p),b.sub(p);let P=1/(f.x*b.y-b.x*f.y);isFinite(P)&&(S.copy(c).multiplyScalar(b.y).addScaledVector(u,-f.y).multiplyScalar(P),v.copy(u).multiplyScalar(f.x).addScaledVector(c,-b.x).multiplyScalar(P),o[C].add(S),o[T].add(S),o[x].add(S),l[C].add(v),l[T].add(v),l[x].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let C=0,T=R.length;C<T;++C){let x=R[C],P=x.start,N=x.count;for(let G=P,J=P+N;G<J;G+=3)d(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new W,I=new W,ie=new W,z=new W;function B(C){ie.fromBufferAttribute(a,C),z.copy(ie);let T=o[C];w.copy(T),w.sub(ie.multiplyScalar(ie.dot(T))).normalize(),I.crossVectors(z,T);let x=I.dot(l[C])<0?-1:1;s.setXYZW(C,w.x,w.y,w.z,x)}for(let C=0,T=R.length;C<T;++C){let x=R[C],P=x.start,N=x.count;for(let G=P,J=P+N;G<J;G+=3)B(t.getX(G+0)),B(t.getX(G+1)),B(t.getX(G+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rr(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let a=new W,n=new W,s=new W,o=new W,l=new W,h=new W,c=new W,u=new W;if(t)for(let p=0,f=t.count;p<f;p+=3){let b=t.getX(p+0),S=t.getX(p+1),v=t.getX(p+2);a.fromBufferAttribute(r,b),n.fromBufferAttribute(r,S),s.fromBufferAttribute(r,v),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(i,b),l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),o.add(c),l.add(c),h.add(c),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,f=r.count;p<f;p+=3)a.fromBufferAttribute(r,p+0),n.fromBufferAttribute(r,p+1),s.fromBufferAttribute(r,p+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)ir.fromBufferAttribute(t,r),ir.normalize(),t.setXYZ(r,ir.x,ir.y,ir.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,p=new h.constructor(l.length*c),f=0,b=0;for(let S=0,v=l.length;S<v;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*c;for(let d=0;d<c;d++)p[b++]=h[f++]}return new rr(p,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new a1,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,i);r.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let p=h[c],f=t(p,i);l.push(f)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(r));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(r))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let p=0,f=u.length;p<f;p++)c.push(u[p].clone(r));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new Et,la=new El,Ps=new Oa,Dc=new W,Ns=new W,Ls=new W,Is=new W,Ol=new W,Us=new W,Oc=new W,Ds=new W,Nt=class extends Zt{constructor(e=new Gt,t=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,a=r.morphAttributes.position,n=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(a&&s){Us.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Ol.fromBufferAttribute(c,e),n?Us.addScaledVector(Ol,h):Us.addScaledVector(Ol.sub(t),h))}t.add(Us)}return t}raycast(e,t){let r=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ps.copy(r.boundingSphere),Ps.applyMatrix4(a),la.copy(e.ray).recast(e.near),!(Ps.containsPoint(la.origin)===!1&&(la.intersectSphere(Ps,Dc)===null||la.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Uc.copy(a).invert(),la.copy(e.ray).applyMatrix4(Uc),!(r.boundingBox!==null&&la.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}_computeIntersections(e,t,r){let i,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,b=u.length;f<b;f++){let S=u[f],v=n[S.materialIndex],d=Math.max(S.start,p.start),R=Math.min(s.count,Math.min(S.start+S.count,p.start+p.count));for(let w=d,I=R;w<I;w+=3){let ie=s.getX(w),z=s.getX(w+1),B=s.getX(w+2);i=co(this,v,e,r,l,h,c,ie,z,B),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=S.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),b=Math.min(s.count,p.start+p.count);for(let S=f,v=b;S<v;S+=3){let d=s.getX(S),R=s.getX(S+1),w=s.getX(S+2);i=co(this,n,e,r,l,h,c,d,R,w),i&&(i.faceIndex=Math.floor(S/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,b=u.length;f<b;f++){let S=u[f],v=n[S.materialIndex],d=Math.max(S.start,p.start),R=Math.min(o.count,Math.min(S.start+S.count,p.start+p.count));for(let w=d,I=R;w<I;w+=3){let ie=w,z=w+1,B=w+2;i=co(this,v,e,r,l,h,c,ie,z,B),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=S.materialIndex,t.push(i))}}else{let f=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let S=f,v=b;S<v;S+=3){let d=S,R=S+1,w=S+2;i=co(this,n,e,r,l,h,c,d,R,w),i&&(i.faceIndex=Math.floor(S/3),t.push(i))}}}},ri=class n1 extends Gt{constructor(t=1,r=1,i=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],p=0,f=0;b("z","y","x",-1,-1,i,r,t,s,n,0),b("z","y","x",1,-1,i,r,-t,s,n,1),b("x","z","y",1,1,t,i,r,a,s,2),b("x","z","y",1,-1,t,i,-r,a,s,3),b("x","y","z",1,-1,t,r,i,a,n,4),b("x","y","z",-1,-1,t,r,-i,a,n,5),this.setIndex(l),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2));function b(S,v,d,R,w,I,ie,z,B,C,T){let x=I/B,P=ie/C,N=I/2,G=ie/2,J=z/2,ee=B+1,X=C+1,ae=0,Y=0,xe=new W;for(let ge=0;ge<X;ge++){let Te=ge*P-G;for(let Pe=0;Pe<ee;Pe++){let ne=Pe*x-N;xe[S]=ne*R,xe[v]=Te*w,xe[d]=J,h.push(xe.x,xe.y,xe.z),xe[S]=0,xe[v]=0,xe[d]=z>0?1:-1,c.push(xe.x,xe.y,xe.z),u.push(Pe/B),u.push(1-ge/C),ae+=1}}for(let ge=0;ge<C;ge++)for(let Te=0;Te<B;Te++){let Pe=p+Te+ee*ge,ne=p+Te+ee*(ge+1),oe=p+(Te+1)+ee*(ge+1),Ae=p+(Te+1)+ee*ge;l.push(Pe,ne,Ae),l.push(ne,oe,Ae),Y+=6}o.addGroup(f,Y,T),f+=Y,p+=ae}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n1(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vn={clone:ln,merge:fr},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ln(e.uniforms),this.uniformsGroups=w1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Fc=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new W,kc=new Me,zc=new Me,Tr=class extends Fc{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,kc,zc),t.subVectors(zc,kc)}setViewOffset(e,t,r,i,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,a=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*i/o,t-=n.offsetY*r/l,i*=n.width/o,r*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wa=-90,ja=1,zp=class extends Zt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tr(Wa,ja,e,t);i.layers=this.layers,this.add(i);let a=new Tr(Wa,ja,e,t);a.layers=this.layers,this.add(a);let n=new Tr(Wa,ja,e,t);n.layers=this.layers,this.add(n);let s=new Tr(Wa,ja,e,t);s.layers=this.layers,this.add(s);let o=new Tr(Wa,ja,e,t);o.layers=this.layers,this.add(o);let l=new Tr(Wa,ja,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===fi)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===_s)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,a),e.setRenderTarget(r,1,i),e.render(t,n),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,i),e.render(t,h),e.setRenderTarget(c,u,p),e.xr.enabled=f,r.texture.needsPMREMUpdate=!0}},Bc=class extends Ur{constructor(e,t,r,i,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ea,super(e,t,r,i,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bp=class extends Sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Bc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ri(5,5,5),a=new $t({name:"CubemapFromEquirect",uniforms:ln(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ur,blending:pi});a.uniforms.tEquirect.value=t;let n=new Nt(i,a),s=t.minFilter;return t.minFilter===ra&&(t.minFilter=ei),new zp(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,r,i){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(a)}},Fl=new W,Hp=new W,Vp=new mt,ha=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Fl.subVectors(r,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Fl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Vp.getNormalMatrix(e),i=this.coplanarPoint(Fl).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ca=new Oa,Os=new W,kl=class{constructor(e=new ha,t=new ha,r=new ha,i=new ha,a=new ha,n=new ha){this.planes=[e,t,r,i,a,n]}set(e,t,r,i,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=fi){let r=this.planes,i=e.elements,a=i[0],n=i[1],s=i[2],o=i[3],l=i[4],h=i[5],c=i[6],u=i[7],p=i[8],f=i[9],b=i[10],S=i[11],v=i[12],d=i[13],R=i[14],w=i[15];if(r[0].setComponents(o-a,u-l,S-p,w-v).normalize(),r[1].setComponents(o+a,u+l,S+p,w+v).normalize(),r[2].setComponents(o+n,u+h,S+f,w+d).normalize(),r[3].setComponents(o-n,u-h,S-f,w-d).normalize(),r[4].setComponents(o-s,u-c,S-b,w-R).normalize(),t===fi)r[5].setComponents(o+s,u+c,S+b,w+R).normalize();else if(t===_s)r[5].setComponents(s,c,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(e){return ca.center.set(0,0,0),ca.radius=.7071067811865476,ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(Os.x=i.normal.x>0?e.max.x:e.min.x,Os.y=i.normal.y>0?e.max.y:e.min.y,Os.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xa=class s1 extends Gt{constructor(t=1,r=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:a};let n=t/2,s=r/2,o=Math.floor(i),l=Math.floor(a),h=o+1,c=l+1,u=t/o,p=r/l,f=[],b=[],S=[],v=[];for(let d=0;d<c;d++){let R=d*p-s;for(let w=0;w<h;w++){let I=w*u-n;b.push(I,-R,0),S.push(0,0,1),v.push(w/o),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let R=0;R<o;R++){let w=R+h*d,I=R+h*(d+1),ie=R+1+h*(d+1),z=R+1+h*d;f.push(w,I,z),f.push(I,ie,z)}this.setIndex(f),this.setAttribute("position",new vt(b,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s1(t.width,t.height,t.widthSegments,t.heightSegments)}},Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,im=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Km=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,df=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,If=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ff=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$f=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,l0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,c0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,m0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,M0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:Gp,alphahash_pars_fragment:Wp,alphamap_fragment:jp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:$p,batching_pars_vertex:Jp,batching_vertex:Kp,begin_vertex:Qp,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:rm,bumpmap_pars_fragment:im,clipping_planes_fragment:am,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:sm,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:hm,color_pars_vertex:cm,color_vertex:um,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:fm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:ym,colorspace_pars_fragment:_m,envmap_fragment:Mm,envmap_common_pars_fragment:bm,envmap_pars_fragment:Sm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Dm,envmap_vertex:Em,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Cm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Im,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:Fm,lights_phong_fragment:km,lights_phong_pars_fragment:zm,lights_physical_fragment:Bm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Gm,lights_fragment_end:Wm,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:$m,map_particle_fragment:Jm,map_particle_pars_fragment:Km,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:ef,morphinstance_vertex:tf,morphcolor_vertex:rf,morphnormal_vertex:af,morphtarget_pars_vertex:nf,morphtarget_vertex:sf,normal_fragment_begin:of,normal_fragment_maps:lf,normal_pars_fragment:hf,normal_pars_vertex:cf,normal_vertex:uf,normalmap_pars_fragment:df,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:gf,opaque_fragment:vf,packing:xf,premultiplied_alpha_fragment:yf,project_vertex:_f,dithering_fragment:Mf,dithering_pars_fragment:bf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:Ef,shadowmap_pars_vertex:Tf,shadowmap_vertex:Af,shadowmask_pars_fragment:Cf,skinbase_vertex:Rf,skinning_pars_vertex:Pf,skinning_vertex:Nf,skinnormal_vertex:Lf,specularmap_fragment:If,specularmap_pars_fragment:Uf,tonemapping_fragment:Df,tonemapping_pars_fragment:Of,transmission_fragment:Ff,transmission_pars_fragment:kf,uv_pars_fragment:zf,uv_pars_vertex:Bf,uv_vertex:Hf,worldpos_vertex:Vf,background_vert:Gf,background_frag:Wf,backgroundCube_vert:jf,backgroundCube_frag:Xf,cube_vert:qf,cube_frag:Yf,depth_vert:Zf,depth_frag:$f,distanceRGBA_vert:Jf,distanceRGBA_frag:Kf,equirect_vert:Qf,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:r0,meshbasic_vert:i0,meshbasic_frag:a0,meshlambert_vert:n0,meshlambert_frag:s0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:h0,meshnormal_frag:c0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:f0,meshtoon_frag:g0,points_vert:v0,points_frag:x0,shadow_vert:y0,shadow_frag:_0,sprite_vert:M0,sprite_frag:b0},He={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ii={basic:{uniforms:fr([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:fr([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new tt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:fr([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:fr([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:fr([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new tt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:fr([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:fr([He.points,He.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:fr([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:fr([He.common,He.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:fr([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:fr([He.sprite,He.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:fr([He.common,He.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:fr([He.lights,He.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}},ii.physical={uniforms:fr([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},Fs={r:0,b:0,g:0},ua=new jr,S0=new Et,zl=class extends Fc{constructor(e=-1,t=1,r=1,i=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=r-e,n=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qa=4,Hc=[.125,.215,.35,.446,.526,.582],da=20,Bl=new zl,Vc=new tt,Hl=null,Vl=0,Gl=0,Wl=!1,pa=(1+Math.sqrt(5))/2,Ya=1/pa,Gc=[new W(-pa,Ya,0),new W(pa,Ya,0),new W(-Ya,0,pa),new W(Ya,0,pa),new W(0,pa,-Ya),new W(0,pa,Ya),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100){Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,r,i,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Vl,Gl),this._renderer.xr.enabled=Wl,e.scissorTest=!1,uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ea||e.mapping===Ta?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Hr,format:Vr,colorSpace:Pa,depthBuffer:!1},i=yd(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L1(a)),this._blurMaterial=I1(a,e,t)}return i}_compileMaterial(e){let t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,r,i){let a=new Tr(90,1,t,r),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(Vc),o.toneMapping=Li,o.autoClear=!1;let c=new oa({name:"PMREM.Background",side:ur,depthWrite:!1,depthTest:!1}),u=new Nt(new ri,c),p=!1,f=e.background;f?f.isColor&&(c.color.copy(f),e.background=null,p=!0):(c.color.copy(Vc),p=!0);for(let b=0;b<6;b++){let S=b%3;S===0?(a.up.set(0,n[b],0),a.lookAt(s[b],0,0)):S===1?(a.up.set(0,0,n[b]),a.lookAt(0,s[b],0)):(a.up.set(0,n[b],0),a.lookAt(0,0,s[b]));let v=this._cubeSize;uo(i,S*v,b>2?v:0,v,v),o.setRenderTarget(i),p&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=f}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Ea||e.mapping===Ta;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let a=i?this._cubemapMaterial:this._equirectMaterial,n=new Nt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;uo(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(n,Bl)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Gc[(i-a-1)%Gc.length];this._blur(e,a-1,a,n,s)}t.autoClear=r}_blur(e,t,r,i,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,r,i,"latitudinal",a),this._halfBlur(n,e,r,r,i,"longitudinal",a)}_halfBlur(e,t,r,i,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Nt(this._lodPlanes[i],l),u=l.uniforms,p=this._sizeLods[r]-1,f=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*da-1),b=a/f,S=isFinite(a)?1+Math.floor(h*b):da;S>da&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${da}`);let v=[],d=0;for(let z=0;z<da;++z){let B=z/b,C=Math.exp(-B*B/2);v.push(C),z===0?d+=C:z<S&&(d+=2*C)}for(let z=0;z<v.length;z++)v[z]=v[z]/d;u.envMap.value=e.texture,u.samples.value=S,u.weights.value=v,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:R}=this;u.dTheta.value=f,u.mipInt.value=R-r;let w=this._sizeLods[i],I=3*w*(i>R-qa?i-R+qa:0),ie=4*(this._cubeSize-w);uo(t,I,ie,3*w,2*w),o.setRenderTarget(t),o.render(c,Bl)}},jc=class extends Ur{constructor(e,t,r,i,a,n,s,o,l,h=Ca){if(h!==Ca&&h!==Ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&h===Ca&&(r=ia),r===void 0&&h===Ra&&(r=Aa),super(null,i,a,n,s,o,h,r,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Mr,this.minFilter=o!==void 0?o:Mr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xc=new Ur,qc=new jc(1,1),Yc=new Mc,Zc=new Ap,$c=new Bc,Jc=[],Kc=[],Qc=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4),w0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},E0=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},T0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let a=0,n=i.length;a!==n;++a){let s=i[a];s.setValue(e,t[s.id],r)}}},jl=/(\w+)(\])?(\[|\.)?/g,ks=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let a=e.getActiveUniform(t,i),n=e.getUniformLocation(t,a.name);Ax(a,n,this)}}setValue(e,t,r,i){let a=this.map[t];a!==void 0&&a.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,a=e.length;i!==a;++i){let n=e[i];n.id in t&&r.push(n)}return r}},A0=37297,C0=0,ru=new mt,zs=new W,R0=/^[ \t]*#include +<([\w\d./]+)>/gm,P0=new Map,N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,L0=0,I0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),a=this._getShaderStage(r),n=this._getShaderCacheForMaterial(e);return n.has(i)===!1&&(n.add(i),i.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new U0(e),t.set(e,r)),r}},U0=class{constructor(e){this.id=L0++,this.code=e,this.usedTimes=0}},D0=0,O0=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},F0=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,B0={[Mo]:bo,[So]:To,[wo]:Ao,[wa]:Eo,[bo]:Mo,[To]:So,[Ao]:wo,[Eo]:wa},H0=class extends Tr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mi=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},Xl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let b of e.hand.values()){let S=t.getJointPose(b,r),v=this._getHandJoint(l,b);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),p=.02,f=.005;l.inputState.pinching&&u>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Mi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,j0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){let i=new Ur,a=e.properties.get(i);a.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new $t({vertexShader:G0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Xa(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},X0=class extends La{constructor(e,t){super();let r=this,i=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,p=null,f=null,b=new j0,S=t.getContextAttributes(),v=null,d=null,R=[],w=[],I=new Me,ie=null,z=new Tr;z.viewport=new It;let B=new Tr;B.viewport=new It;let C=[z,B],T=new H0,x=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let oe=R[ne];return oe===void 0&&(oe=new Xl,R[ne]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ne){let oe=R[ne];return oe===void 0&&(oe=new Xl,R[ne]=oe),oe.getGripSpace()},this.getHand=function(ne){let oe=R[ne];return oe===void 0&&(oe=new Xl,R[ne]=oe),oe.getHandSpace()};function N(ne){let oe=w.indexOf(ne.inputSource);if(oe===-1)return;let Ae=R[oe];Ae!==void 0&&(Ae.update(ne.inputSource,ne.frame,l||n),Ae.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let ne=0;ne<R.length;ne++){let oe=w[ne];oe!==null&&(w[ne]=null,R[ne].disconnect(oe))}x=null,P=null,b.reset(),e.setRenderTarget(v),p=null,u=null,c=null,i=null,d=null,Pe.stop(),r.isPresenting=!1,e.setPixelRatio(ie),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){a=ne,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){s=ne,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return c},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),ie=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Sr(p.framebufferWidth,p.framebufferHeight,{format:Vr,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let oe=null,Ae=null,Ne=null;S.depth&&(Ne=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=S.stencil?Ra:Ca,Ae=S.stencil?Aa:ia);let be={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:a};c=new XRWebGLBinding(i,t),u=c.createProjectionLayer(be),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new Sr(u.textureWidth,u.textureHeight,{format:Vr,type:mi,depthTexture:new jc(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await i.requestReferenceSpace(s),Pe.setContext(i),Pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function J(ne){for(let oe=0;oe<ne.removed.length;oe++){let Ae=ne.removed[oe],Ne=w.indexOf(Ae);Ne>=0&&(w[Ne]=null,R[Ne].disconnect(Ae))}for(let oe=0;oe<ne.added.length;oe++){let Ae=ne.added[oe],Ne=w.indexOf(Ae);if(Ne===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=w.length){w.push(Ae),Ne=Xe;break}else if(w[Xe]===null){w[Xe]=Ae,Ne=Xe;break}if(Ne===-1)break}let be=R[Ne];be&&be.connect(Ae)}}let ee=new W,X=new W;function ae(ne,oe,Ae){ee.setFromMatrixPosition(oe.matrixWorld),X.setFromMatrixPosition(Ae.matrixWorld);let Ne=ee.distanceTo(X),be=oe.projectionMatrix.elements,Xe=Ae.projectionMatrix.elements,Qe=be[14]/(be[10]-1),et=be[14]/(be[10]+1),me=(be[9]+1)/be[5],we=(be[9]-1)/be[5],k=(be[8]-1)/be[0],De=(Xe[8]+1)/Xe[0],Ee=Qe*k,qe=Qe*De,Se=Ne/(-k+De),rt=Se*-k;if(oe.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(rt),ne.translateZ(Se),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),be[10]===-1)ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Be=Qe+Se,Ye=et+Se,F=Ee-rt,E=qe+(Ne-rt),re=me*et/Ye*Be,ce=we*et/Ye*Be;ne.projectionMatrix.makePerspective(F,E,re,ce,Be,Ye),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Y(ne,oe){oe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(oe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let oe=ne.near,Ae=ne.far;b.texture!==null&&(b.depthNear>0&&(oe=b.depthNear),b.depthFar>0&&(Ae=b.depthFar)),T.near=B.near=z.near=oe,T.far=B.far=z.far=Ae,(x!==T.near||P!==T.far)&&(i.updateRenderState({depthNear:T.near,depthFar:T.far}),x=T.near,P=T.far),z.layers.mask=ne.layers.mask|2,B.layers.mask=ne.layers.mask|4,T.layers.mask=z.layers.mask|B.layers.mask;let Ne=ne.parent,be=T.cameras;Y(T,Ne);for(let Xe=0;Xe<be.length;Xe++)Y(be[Xe],Ne);be.length===2?ae(T,z,B):T.projectionMatrix.copy(z.projectionMatrix),xe(ne,T,Ne)};function xe(ne,oe,Ae){Ae===null?ne.matrix.copy(oe.matrixWorld):(ne.matrix.copy(Ae.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(oe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(oe.projectionMatrix),ne.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=xl*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&p===null))return o},this.setFoveation=function(ne){o=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(T)};let ge=null;function Te(ne,oe){if(h=oe.getViewerPose(l||n),f=oe,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let Ne=!1;Ae.length!==T.cameras.length&&(T.cameras.length=0,Ne=!0);for(let Xe=0;Xe<Ae.length;Xe++){let Qe=Ae[Xe],et=null;if(p!==null)et=p.getViewport(Qe);else{let we=c.getViewSubImage(u,Qe);et=we.viewport,Xe===0&&(e.setRenderTargetTextures(d,we.colorTexture,u.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(d))}let me=C[Xe];me===void 0&&(me=new Tr,me.layers.enable(Xe),me.viewport=new It,C[Xe]=me),me.matrix.fromArray(Qe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Qe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(et.x,et.y,et.width,et.height),Xe===0&&(T.matrix.copy(me.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ne===!0&&T.cameras.push(me)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")){let Xe=c.getDepthInformation(Ae[0]);Xe&&Xe.isValid&&Xe.texture&&b.init(e,Xe,i.renderState)}}for(let Ae=0;Ae<R.length;Ae++){let Ne=w[Ae],be=R[Ae];Ne!==null&&be!==void 0&&be.update(Ne,oe,l||n)}ge&&ge(ne,oe),oe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:oe}),f=null}let Pe=new xd;Pe.setAnimationLoop(Te),this.setAnimationLoop=function(ne){ge=ne},this.dispose=function(){}}},ma=new jr,q0=new Et,Y0=class{constructor(e={}){let{canvas:t=y1(),context:r=null,depth:i=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=n;let f=new Uint32Array(4),b=new Int32Array(4),S=null,v=null,d=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=br,this.toneMapping=Li,this.toneMappingExposure=1;let w=this,I=!1,ie=0,z=0,B=null,C=-1,T=null,x=new It,P=new It,N=null,G=new tt(0),J=0,ee=t.width,X=t.height,ae=1,Y=null,xe=null,ge=new It(0,0,ee,X),Te=new It(0,0,ee,X),Pe=!1,ne=new kl,oe=!1,Ae=!1,Ne=new Et,be=new Et,Xe=new W,Qe=new It,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function we(){return B===null?ae:1}let k=r;function De(y,U){return t.getContext(y,U)}try{let y={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),k===null){let U="webgl2";if(k=De(U,y),k===null)throw De(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ee,qe,Se,rt,Be,Ye,F,E,re,ce,ye,le,ze,Oe,Ze,ot,Re,We,dt,nt,je,it,ct,bt;function Z(){Ee=new D1(k),Ee.init(),it=new iy(k,Ee),qe=new R1(k,Ee,e,it),Se=new ey(k,Ee),qe.reverseDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),rt=new k1(k),Be=new jx,Ye=new ry(k,Ee,Se,Be,qe,it,rt),F=new N1(w),E=new U1(w),re=new E1(k),ct=new A1(k,re),ce=new O1(k,re,rt,ct),ye=new B1(k,ce,re,rt),dt=new z1(k,qe,Ye),ot=new P1(Be),le=new Wx(w,F,E,Ee,qe,ct,ot),ze=new ay(w,Be),Oe=new qx,Ze=new Kx(Ee),We=new T1(w,F,E,Se,ye,p,o),Re=new Qx(w,ye,qe),bt=new ny(k,rt,qe,Se),nt=new C1(k,Ee,rt),je=new F1(k,Ee,rt),rt.programs=le.programs,w.capabilities=qe,w.extensions=Ee,w.properties=Be,w.renderLists=Oe,w.shadowMap=Re,w.state=Se,w.info=rt}Z();let Ce=new X0(w,k);this.xr=Ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let y=Ee.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ee.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(y){y!==void 0&&(ae=y,this.setSize(ee,X,!1))},this.getSize=function(y){return y.set(ee,X)},this.setSize=function(y,U,j=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=y,X=U,t.width=Math.floor(y*ae),t.height=Math.floor(U*ae),j===!0&&(t.style.width=y+"px",t.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(ee*ae,X*ae).floor()},this.setDrawingBufferSize=function(y,U,j){ee=y,X=U,ae=j,t.width=Math.floor(y*j),t.height=Math.floor(U*j),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(x)},this.getViewport=function(y){return y.copy(ge)},this.setViewport=function(y,U,j,K){y.isVector4?ge.set(y.x,y.y,y.z,y.w):ge.set(y,U,j,K),Se.viewport(x.copy(ge).multiplyScalar(ae).round())},this.getScissor=function(y){return y.copy(Te)},this.setScissor=function(y,U,j,K){y.isVector4?Te.set(y.x,y.y,y.z,y.w):Te.set(y,U,j,K),Se.scissor(P.copy(Te).multiplyScalar(ae).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(y){Se.setScissorTest(Pe=y)},this.setOpaqueSort=function(y){Y=y},this.setTransparentSort=function(y){xe=y},this.getClearColor=function(y){return y.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(y=!0,U=!0,j=!0){let K=0;if(y){let H=!1;if(B!==null){let he=B.texture.format;H=he===Bo||he===zo||he===ko}if(H){let he=B.texture.type,ve=he===mi||he===ia||he===un||he===Aa||he===Do||he===Oo,Ue=We.getClearColor(),Fe=We.getClearAlpha(),$e=Ue.r,Le=Ue.g,Ge=Ue.b;ve?(f[0]=$e,f[1]=Le,f[2]=Ge,f[3]=Fe,k.clearBufferuiv(k.COLOR,0,f)):(b[0]=$e,b[1]=Le,b[2]=Ge,b[3]=Fe,k.clearBufferiv(k.COLOR,0,b))}else K|=k.COLOR_BUFFER_BIT}U&&(K|=k.DEPTH_BUFFER_BIT),j&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Oe.dispose(),Ze.dispose(),Be.dispose(),F.dispose(),E.dispose(),ye.dispose(),ct.dispose(),bt.dispose(),le.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",de),Ce.removeEventListener("sessionend",ue),pe.stop()};function fe(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let y=rt.autoReset,U=Re.enabled,j=Re.autoUpdate,K=Re.needsUpdate,H=Re.type;Z(),rt.autoReset=y,Re.enabled=U,Re.autoUpdate=j,Re.needsUpdate=K,Re.type=H}function Ve(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ie(y){let U=y.target;U.removeEventListener("dispose",Ie),gt(U)}function gt(y){Lt(y),Be.remove(y)}function Lt(y){let U=Be.get(y).programs;U!==void 0&&(U.forEach(function(j){le.releaseProgram(j)}),y.isShaderMaterial&&le.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,j,K,H,he){U===null&&(U=et);let ve=H.isMesh&&H.matrixWorld.determinant()<0,Ue=te(y,U,j,K,H);Se.setMaterial(K,ve);let Fe=j.index,$e=1;if(K.wireframe===!0){if(Fe=ce.getWireframeAttribute(j),Fe===void 0)return;$e=2}let Le=j.drawRange,Ge=j.attributes.position,lt=Le.start*$e,St=(Le.start+Le.count)*$e;he!==null&&(lt=Math.max(lt,he.start*$e),St=Math.min(St,(he.start+he.count)*$e)),Fe!==null?(lt=Math.max(lt,0),St=Math.min(St,Fe.count)):Ge!=null&&(lt=Math.max(lt,0),St=Math.min(St,Ge.count));let Rt=St-lt;if(Rt<0||Rt===1/0)return;ct.setup(H,K,Ue,j,Fe);let Yt,kt=nt;if(Fe!==null&&(Yt=re.get(Fe),kt=je,kt.setIndex(Yt)),H.isMesh)K.wireframe===!0?(Se.setLineWidth(K.wireframeLinewidth*we()),kt.setMode(k.LINES)):kt.setMode(k.TRIANGLES);else if(H.isLine){let at=K.linewidth;at===void 0&&(at=1),Se.setLineWidth(at*we()),H.isLineSegments?kt.setMode(k.LINES):H.isLineLoop?kt.setMode(k.LINE_LOOP):kt.setMode(k.LINE_STRIP)}else H.isPoints?kt.setMode(k.POINTS):H.isSprite&&kt.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)kt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))kt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let at=H._multiDrawStarts,Ma=H._multiDrawCounts,ba=H._multiDrawCount,Qr=Fe?re.get(Fe).bytesPerElement:1,sn=Be.get(K).currentProgram.getUniforms();for(let Ir=0;Ir<ba;Ir++)sn.setValue(k,"_gl_DrawID",Ir),kt.render(at[Ir]/Qr,Ma[Ir])}else if(H.isInstancedMesh)kt.renderInstances(lt,Rt,H.count);else if(j.isInstancedBufferGeometry){let at=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ma=Math.min(j.instanceCount,at);kt.renderInstances(lt,Rt,Ma)}else kt.render(lt,Rt)};function Ft(y,U,j){y.transparent===!0&&y.side===gr&&y.forceSinglePass===!1?(y.side=ur,y.needsUpdate=!0,V(y,U,j),y.side=Ni,y.needsUpdate=!0,V(y,U,j),y.side=gr):V(y,U,j)}this.compile=function(y,U,j=null){j===null&&(j=y),v=Ze.get(j),v.init(U),R.push(v),j.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),y!==j&&y.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights();let K=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let Ue=he[ve];Ft(Ue,j,H),K.add(Ue)}else Ft(he,j,H),K.add(he)}),R.pop(),v=null,K},this.compileAsync=function(y,U,j=null){let K=this.compile(y,U,j);return new Promise(H=>{function he(){if(K.forEach(function(ve){Be.get(ve).currentProgram.isReady()&&K.delete(ve)}),K.size===0){H(y);return}setTimeout(he,10)}Ee.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let A=null;function se(y){A&&A(y)}function de(){pe.stop()}function ue(){pe.start()}let pe=new xd;pe.setAnimationLoop(se),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(y){A=y,Ce.setAnimationLoop(y),y===null?pe.stop():pe.start()},Ce.addEventListener("sessionstart",de),Ce.addEventListener("sessionend",ue),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(U),U=Ce.getCamera()),y.isScene===!0&&y.onBeforeRender(w,y,U,B),v=Ze.get(y,R.length),v.init(U),R.push(v),be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ne.setFromProjectionMatrix(be),Ae=this.localClippingEnabled,oe=ot.init(this.clippingPlanes,Ae),S=Oe.get(y,d.length),S.init(),d.push(S),Ce.enabled===!0&&Ce.isPresenting===!0){let he=w.xr.getDepthSensingMesh();he!==null&&m(he,U,-1/0,w.sortObjects)}m(y,U,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(Y,xe),me=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,me&&We.addToRenderList(S,y),this.info.render.frame++,oe===!0&&ot.beginShadows();let j=v.state.shadowsArray;Re.render(j,y,U),oe===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=S.opaque,H=S.transmissive;if(v.setupLights(),U.isArrayCamera){let he=U.cameras;if(H.length>0)for(let ve=0,Ue=he.length;ve<Ue;ve++){let Fe=he[ve];_(K,H,y,Fe)}me&&We.render(y);for(let ve=0,Ue=he.length;ve<Ue;ve++){let Fe=he[ve];M(S,y,Fe,Fe.viewport)}}else H.length>0&&_(K,H,y,U),me&&We.render(y),M(S,y,U);B!==null&&(Ye.updateMultisampleRenderTarget(B),Ye.updateRenderTargetMipmap(B)),y.isScene===!0&&y.onAfterRender(w,y,U),ct.resetDefaultState(),C=-1,T=null,R.pop(),R.length>0?(v=R[R.length-1],oe===!0&&ot.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,d.pop(),d.length>0?S=d[d.length-1]:S=null};function m(y,U,j,K){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)j=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)v.pushLight(y),y.castShadow&&v.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ne.intersectsSprite(y)){K&&Qe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(be);let he=ye.update(y),ve=y.material;ve.visible&&S.push(y,he,ve,j,Qe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ne.intersectsObject(y))){let he=ye.update(y),ve=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Qe.copy(y.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Qe.copy(he.boundingSphere.center)),Qe.applyMatrix4(y.matrixWorld).applyMatrix4(be)),Array.isArray(ve)){let Ue=he.groups;for(let Fe=0,$e=Ue.length;Fe<$e;Fe++){let Le=Ue[Fe],Ge=ve[Le.materialIndex];Ge&&Ge.visible&&S.push(y,he,Ge,j,Qe.z,Le)}}else ve.visible&&S.push(y,he,ve,j,Qe.z,null)}}let H=y.children;for(let he=0,ve=H.length;he<ve;he++)m(H[he],U,j,K)}function M(y,U,j,K){let H=y.opaque,he=y.transmissive,ve=y.transparent;v.setupLightsView(j),oe===!0&&ot.setGlobalState(w.clippingPlanes,j),K&&Se.viewport(x.copy(K)),H.length>0&&L(H,U,j),he.length>0&&L(he,U,j),ve.length>0&&L(ve,U,j),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function _(y,U,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[K.id]===void 0&&(v.state.transmissionRenderTarget[K.id]=new Sr(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Hr:mi,minFilter:ra,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let H=v.state.transmissionRenderTarget[K.id],he=K.viewport||x;H.setSize(he.z,he.w);let ve=w.getRenderTarget();w.setRenderTarget(H),w.getClearColor(G),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),me&&We.render(j);let Ue=w.toneMapping;w.toneMapping=Li;let Fe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),oe===!0&&ot.setGlobalState(w.clippingPlanes,K),L(y,j,K),Ye.updateMultisampleRenderTarget(H),Ye.updateRenderTargetMipmap(H),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Le=0,Ge=U.length;Le<Ge;Le++){let lt=U[Le],St=lt.object,Rt=lt.geometry,Yt=lt.material,kt=lt.group;if(Yt.side===gr&&St.layers.test(K.layers)){let at=Yt.side;Yt.side=ur,Yt.needsUpdate=!0,O(St,j,K,Rt,Yt,kt),Yt.side=at,Yt.needsUpdate=!0,$e=!0}}$e===!0&&(Ye.updateMultisampleRenderTarget(H),Ye.updateRenderTargetMipmap(H))}w.setRenderTarget(ve),w.setClearColor(G,J),Fe!==void 0&&(K.viewport=Fe),w.toneMapping=Ue}function L(y,U,j){let K=U.isScene===!0?U.overrideMaterial:null;for(let H=0,he=y.length;H<he;H++){let ve=y[H],Ue=ve.object,Fe=ve.geometry,$e=K===null?ve.material:K,Le=ve.group;Ue.layers.test(j.layers)&&O(Ue,U,j,Fe,$e,Le)}}function O(y,U,j,K,H,he){y.onBeforeRender(w,U,j,K,H,he),y.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(w,U,j,K,y,he),H.transparent===!0&&H.side===gr&&H.forceSinglePass===!1?(H.side=ur,H.needsUpdate=!0,w.renderBufferDirect(j,U,K,H,y,he),H.side=Ni,H.needsUpdate=!0,w.renderBufferDirect(j,U,K,H,y,he),H.side=gr):w.renderBufferDirect(j,U,K,H,y,he),y.onAfterRender(w,U,j,K,H,he)}function V(y,U,j){U.isScene!==!0&&(U=et);let K=Be.get(y),H=v.state.lights,he=v.state.shadowsArray,ve=H.state.version,Ue=le.getParameters(y,H.state,he,U,j),Fe=le.getProgramCacheKey(Ue),$e=K.programs;K.environment=y.isMeshStandardMaterial?U.environment:null,K.fog=U.fog,K.envMap=(y.isMeshStandardMaterial?E:F).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,$e===void 0&&(y.addEventListener("dispose",Ie),$e=new Map,K.programs=$e);let Le=$e.get(Fe);if(Le!==void 0){if(K.currentProgram===Le&&K.lightsStateVersion===ve)return D(y,Ue),Le}else Ue.uniforms=le.getUniforms(y),y.onBeforeCompile(Ue,w),Le=le.acquireProgram(Ue,Fe),$e.set(Fe,Le),K.uniforms=Ue.uniforms;let Ge=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ge.clippingPlanes=ot.uniform),D(y,Ue),K.needsLights=$(y),K.lightsStateVersion=ve,K.needsLights&&(Ge.ambientLightColor.value=H.state.ambient,Ge.lightProbe.value=H.state.probe,Ge.directionalLights.value=H.state.directional,Ge.directionalLightShadows.value=H.state.directionalShadow,Ge.spotLights.value=H.state.spot,Ge.spotLightShadows.value=H.state.spotShadow,Ge.rectAreaLights.value=H.state.rectArea,Ge.ltc_1.value=H.state.rectAreaLTC1,Ge.ltc_2.value=H.state.rectAreaLTC2,Ge.pointLights.value=H.state.point,Ge.pointLightShadows.value=H.state.pointShadow,Ge.hemisphereLights.value=H.state.hemi,Ge.directionalShadowMap.value=H.state.directionalShadowMap,Ge.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ge.spotShadowMap.value=H.state.spotShadowMap,Ge.spotLightMatrix.value=H.state.spotLightMatrix,Ge.spotLightMap.value=H.state.spotLightMap,Ge.pointShadowMap.value=H.state.pointShadowMap,Ge.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=Le,K.uniformsList=null,Le}function q(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=ks.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function D(y,U){let j=Be.get(y);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function te(y,U,j,K,H){U.isScene!==!0&&(U=et),Ye.resetTextureUnits();let he=U.fog,ve=K.isMeshStandardMaterial?U.environment:null,Ue=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Pa,Fe=(K.isMeshStandardMaterial?E:F).get(K.envMap||ve),$e=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Le=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!j.morphAttributes.position,lt=!!j.morphAttributes.normal,St=!!j.morphAttributes.color,Rt=Li;K.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Rt=w.toneMapping);let Yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,kt=Yt!==void 0?Yt.length:0,at=Be.get(K),Ma=v.state.lights;if(oe===!0&&(Ae===!0||y!==T)){let _r=y===T&&K.id===C;ot.setState(K,y,_r)}let ba=!1;K.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Ma.state.version||at.outputColorSpace!==Ue||H.isBatchedMesh&&at.batching===!1||!H.isBatchedMesh&&at.batching===!0||H.isBatchedMesh&&at.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&at.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&at.instancing===!1||!H.isInstancedMesh&&at.instancing===!0||H.isSkinnedMesh&&at.skinning===!1||!H.isSkinnedMesh&&at.skinning===!0||H.isInstancedMesh&&at.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&at.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&at.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&at.instancingMorph===!1&&H.morphTexture!==null||at.envMap!==Fe||K.fog===!0&&at.fog!==he||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==ot.numPlanes||at.numIntersection!==ot.numIntersection)||at.vertexAlphas!==$e||at.vertexTangents!==Le||at.morphTargets!==Ge||at.morphNormals!==lt||at.morphColors!==St||at.toneMapping!==Rt||at.morphTargetsCount!==kt)&&(ba=!0):(ba=!0,at.__version=K.version);let Qr=at.currentProgram;ba===!0&&(Qr=V(K,U,H));let sn=!1,Ir=!1,es=!1,Ot=Qr.getUniforms(),ci=at.uniforms;if(Se.useProgram(Qr.program)&&(sn=!0,Ir=!0,es=!0),K.id!==C&&(C=K.id,Ir=!0),sn||T!==y){Se.buffers.depth.getReversed()?(Ne.copy(y.projectionMatrix),M1(Ne),b1(Ne),Ot.setValue(k,"projectionMatrix",Ne)):Ot.setValue(k,"projectionMatrix",y.projectionMatrix),Ot.setValue(k,"viewMatrix",y.matrixWorldInverse);let _r=Ot.map.cameraPosition;_r!==void 0&&_r.setValue(k,Xe.setFromMatrixPosition(y.matrixWorld)),qe.logarithmicDepthBuffer&&Ot.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ot.setValue(k,"isOrthographic",y.isOrthographicCamera===!0),T!==y&&(T=y,Ir=!0,es=!0)}if(H.isSkinnedMesh){Ot.setOptional(k,H,"bindMatrix"),Ot.setOptional(k,H,"bindMatrixInverse");let _r=H.skeleton;_r&&(_r.boneTexture===null&&_r.computeBoneTexture(),Ot.setValue(k,"boneTexture",_r.boneTexture,Ye))}H.isBatchedMesh&&(Ot.setOptional(k,H,"batchingTexture"),Ot.setValue(k,"batchingTexture",H._matricesTexture,Ye),Ot.setOptional(k,H,"batchingIdTexture"),Ot.setValue(k,"batchingIdTexture",H._indirectTexture,Ye),Ot.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&Ot.setValue(k,"batchingColorTexture",H._colorsTexture,Ye));let ts=j.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&dt.update(H,j,Qr),(Ir||at.receiveShadow!==H.receiveShadow)&&(at.receiveShadow=H.receiveShadow,Ot.setValue(k,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ci.envMap.value=Fe,ci.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&U.environment!==null&&(ci.envMapIntensity.value=U.environmentIntensity),Ir&&(Ot.setValue(k,"toneMappingExposure",w.toneMappingExposure),at.needsLights&&Q(ci,es),he&&K.fog===!0&&ze.refreshFogUniforms(ci,he),ze.refreshMaterialUniforms(ci,K,ae,X,v.state.transmissionRenderTarget[y.id]),ks.upload(k,q(at),ci,Ye)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ks.upload(k,q(at),ci,Ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ot.setValue(k,"center",H.center),Ot.setValue(k,"modelViewMatrix",H.modelViewMatrix),Ot.setValue(k,"normalMatrix",H.normalMatrix),Ot.setValue(k,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let _r=K.uniformsGroups;for(let rs=0,Ji=_r.length;rs<Ji;rs++){let md=_r[rs];bt.update(md,Qr),bt.bind(md,Qr)}}return Qr}function Q(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function $(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(y,U,j){Be.get(y.texture).__webglTexture=U,Be.get(y.depthTexture).__webglTexture=j;let K=Be.get(y);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,U){let j=Be.get(y);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,j=0){B=y,ie=U,z=j;let K=!0,H=null,he=!1,ve=!1;if(y){let Ue=Be.get(y);if(Ue.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(Ue.__webglFramebuffer===void 0)Ye.setupRenderTarget(y);else if(Ue.__hasExternalTextures)Ye.rebindTextures(y,Be.get(y.texture).__webglTexture,Be.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Le=y.depthTexture;if(Ue.__boundDepthTexture!==Le){if(Le!==null&&Be.has(Le)&&(y.width!==Le.image.width||y.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(y)}}let Fe=y.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);let $e=Be.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray($e[U])?H=$e[U][j]:H=$e[U],he=!0):y.samples>0&&Ye.useMultisampledRTT(y)===!1?H=Be.get(y).__webglMultisampledFramebuffer:Array.isArray($e)?H=$e[j]:H=$e,x.copy(y.viewport),P.copy(y.scissor),N=y.scissorTest}else x.copy(ge).multiplyScalar(ae).floor(),P.copy(Te).multiplyScalar(ae).floor(),N=Pe;if(Se.bindFramebuffer(k.FRAMEBUFFER,H)&&K&&Se.drawBuffers(y,H),Se.viewport(x),Se.scissor(P),Se.setScissorTest(N),he){let Ue=Be.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ue.__webglTexture,j)}else if(ve){let Ue=Be.get(y.texture),Fe=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.__webglTexture,j||0,Fe)}C=-1},this.readRenderTargetPixels=function(y,U,j,K,H,he,ve){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(Ue=Ue[ve]),Ue){Se.bindFramebuffer(k.FRAMEBUFFER,Ue);try{let Fe=y.texture,$e=Fe.format,Le=Fe.type;if(!qe.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-K&&j>=0&&j<=y.height-H&&k.readPixels(U,j,K,H,it.convert($e),it.convert(Le),he)}finally{let Fe=B!==null?Be.get(B).__webglFramebuffer:null;Se.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(y,U,j,K,H,he,ve){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ve!==void 0&&(Ue=Ue[ve]),Ue){let Fe=y.texture,$e=Fe.format,Le=Fe.type;if(!qe.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=y.width-K&&j>=0&&j<=y.height-H){Se.bindFramebuffer(k.FRAMEBUFFER,Ue);let Ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.bufferData(k.PIXEL_PACK_BUFFER,he.byteLength,k.STREAM_READ),k.readPixels(U,j,K,H,it.convert($e),it.convert(Le),0);let lt=B!==null?Be.get(B).__webglFramebuffer:null;Se.bindFramebuffer(k.FRAMEBUFFER,lt);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await _1(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,he),k.deleteBuffer(Ge),k.deleteSync(St),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,U=null,j=0){y.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,y=arguments[1]);let K=Math.pow(2,-j),H=Math.floor(y.image.width*K),he=Math.floor(y.image.height*K),ve=U!==null?U.x:0,Ue=U!==null?U.y:0;Ye.setTexture2D(y,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,ve,Ue,H,he),Se.unbindTexture()},this.copyTextureToTexture=function(y,U,j=null,K=null,H=0){y.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,y=arguments[1],U=arguments[2],H=arguments[3]||0,j=null);let he,ve,Ue,Fe,$e,Le,Ge,lt,St,Rt=y.isCompressedTexture?y.mipmaps[H]:y.image;j!==null?(he=j.max.x-j.min.x,ve=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,$e=j.min.y,Le=j.isBox3?j.min.z:0):(he=Rt.width,ve=Rt.height,Ue=Rt.depth||1,Fe=0,$e=0,Le=0),K!==null?(Ge=K.x,lt=K.y,St=K.z):(Ge=0,lt=0,St=0);let Yt=it.convert(U.format),kt=it.convert(U.type),at;U.isData3DTexture?(Ye.setTexture3D(U,0),at=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ye.setTexture2DArray(U,0),at=k.TEXTURE_2D_ARRAY):(Ye.setTexture2D(U,0),at=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let Ma=k.getParameter(k.UNPACK_ROW_LENGTH),ba=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Qr=k.getParameter(k.UNPACK_SKIP_PIXELS),sn=k.getParameter(k.UNPACK_SKIP_ROWS),Ir=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Rt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Rt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,$e),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Le);let es=y.isDataArrayTexture||y.isData3DTexture,Ot=U.isDataArrayTexture||U.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let ci=Be.get(y),ts=Be.get(U),_r=Be.get(ci.__renderTarget),rs=Be.get(ts.__renderTarget);Se.bindFramebuffer(k.READ_FRAMEBUFFER,_r.__webglFramebuffer),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let Ji=0;Ji<Ue;Ji++)es&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.get(y).__webglTexture,H,Le+Ji),y.isDepthTexture?(Ot&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Be.get(U).__webglTexture,H,St+Ji),k.blitFramebuffer(Fe,$e,he,ve,Ge,lt,he,ve,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ot?k.copyTexSubImage3D(at,H,Ge,lt,St+Ji,Fe,$e,he,ve):k.copyTexSubImage2D(at,H,Ge,lt,St+Ji,Fe,$e,he,ve);Se.bindFramebuffer(k.READ_FRAMEBUFFER,null),Se.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ot?y.isDataTexture||y.isData3DTexture?k.texSubImage3D(at,H,Ge,lt,St,he,ve,Ue,Yt,kt,Rt.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(at,H,Ge,lt,St,he,ve,Ue,Yt,Rt.data):k.texSubImage3D(at,H,Ge,lt,St,he,ve,Ue,Yt,kt,Rt):y.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,H,Ge,lt,he,ve,Yt,kt,Rt.data):y.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,H,Ge,lt,Rt.width,Rt.height,Yt,Rt.data):k.texSubImage2D(k.TEXTURE_2D,H,Ge,lt,he,ve,Yt,kt,Rt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ma),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ba),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Qr),k.pixelStorei(k.UNPACK_SKIP_ROWS,sn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ir),H===0&&U.generateMipmaps&&k.generateMipmap(at),Se.unbindTexture()},this.copyTextureToTexture3D=function(y,U,j=null,K=null,H=0){return y.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,y=arguments[2],U=arguments[3],H=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,j,K,H)},this.initRenderTarget=function(y){Be.get(y).__webglFramebuffer===void 0&&Ye.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ye.setTextureCube(y,0):y.isData3DTexture?Ye.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ye.setTexture2DArray(y,0):Ye.setTexture2D(y,0),Se.unbindTexture()},this.resetState=function(){ie=0,z=0,B=null,Se.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}},Z0=class o1{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new tt(t),this.near=r,this.far=i}clone(){return new o1(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$0=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jr,this.environmentIntensity=1,this.environmentRotation=new jr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},J0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,a=this.stride;i<a;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dr=new W,iu=class l1{constructor(t,r,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)dr.fromBufferAttribute(this,r),dr.applyMatrix4(t),this.setXYZ(r,dr.x,dr.y,dr.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)dr.fromBufferAttribute(this,r),dr.applyNormalMatrix(t),this.setXYZ(r,dr.x,dr.y,dr.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)dr.fromBufferAttribute(this,r),dr.transformDirection(t),this.setXYZ(r,dr.x,dr.y,dr.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=Pt(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=Pt(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=Pt(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=Pt(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=Pt(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=ui(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=ui(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=ui(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=ui(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=Pt(r,this.array),i=Pt(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=Pt(r,this.array),i=Pt(i,this.array),a=Pt(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,r,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=Pt(r,this.array),i=Pt(i,this.array),a=Pt(a,this.array),n=Pt(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return new rr(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new l1(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)r.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},au=class extends Bi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yn=new W,Za=new W,$a=new W,Ja=new Me,_n=new Me,nu=new Et,Bs=new W,Mn=new W,Hs=new W,su=new Me,ql=new Me,ou=new Me,K0=class extends Zt{constructor(e=new au){if(super(),this.isSprite=!0,this.type="Sprite",xn===void 0){xn=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new J0(t,5);xn.setIndex([0,1,2,0,2,3]),xn.setAttribute("position",new iu(r,3,0,!1)),xn.setAttribute("uv",new iu(r,2,3,!1))}this.geometry=xn,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Za.setFromMatrixScale(this.matrixWorld),nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Za.multiplyScalar(-$a.z);let r=this.material.rotation,i,a;r!==0&&(a=Math.cos(r),i=Math.sin(r));let n=this.center;mo(Bs.set(-.5,-.5,0),$a,n,Za,i,a),mo(Mn.set(.5,-.5,0),$a,n,Za,i,a),mo(Hs.set(.5,.5,0),$a,n,Za,i,a),su.set(0,0),ql.set(1,0),ou.set(1,1);let s=e.ray.intersectTriangle(Bs,Mn,Hs,!1,yn);if(s===null&&(mo(Mn.set(-.5,.5,0),$a,n,Za,i,a),ql.set(0,1),s=e.ray.intersectTriangle(Bs,Hs,Mn,!1,yn),s===null))return;let o=e.ray.origin.distanceTo(yn);o<e.near||o>e.far||t.push({distance:o,point:yn.clone(),uv:Va.getInterpolation(yn,Bs,Mn,Hs,su,ql,ou,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}},Q0=class extends Ur{constructor(e=null,t=1,r=1,i,a,n,s,o,l=Mr,h=Mr,c,u){super(null,n,s,o,l,h,i,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lu=class extends rr{constructor(e,t,r,i=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ka=new Et,hu=new Et,Vs=[],cu=new aa,eg=new Et,bn=new Nt,Sn=new Oa,Gs=class extends Nt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lu(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<r;i++)this.setMatrixAt(i,eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Ka),cu.copy(e.boundingBox).applyMatrix4(Ka),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Ka),Sn.copy(e.boundingSphere).applyMatrix4(Ka),this.boundingSphere.union(Sn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=r.length+1,n=e*a+1;for(let s=0;s<r.length;s++)r[s]=i[n+s]}raycast(e,t){let r=this.matrixWorld,i=this.count;if(bn.geometry=this.geometry,bn.material=this.material,bn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sn.copy(this.boundingSphere),Sn.applyMatrix4(r),e.ray.intersectsSphere(Sn)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Ka),hu.multiplyMatrices(r,Ka),bn.matrixWorld=hu,bn.raycast(e,Vs);for(let n=0,s=Vs.length;n<s;n++){let o=Vs[n];o.instanceId=a,o.object=this,t.push(o)}Vs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,i=r.length+1;this.morphTexture===null&&(this.morphTexture=new Q0(new Float32Array(i*this.count),i,this.count,Fo,ti));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<r.length;l++)n+=r[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*e;a[o]=s,a.set(r,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Yl=class extends Bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new Et,Zl=new El,Ws=new Oa,js=new W,du=class extends Zt{constructor(e=new Gt,t=new Yl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let r=this.geometry,i=this.matrixWorld,a=e.params.Points.threshold,n=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ws.copy(r.boundingSphere),Ws.applyMatrix4(i),Ws.radius+=a,e.ray.intersectsSphere(Ws)===!1)return;uu.copy(i).invert(),Zl.copy(e.ray).applyMatrix4(uu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=r.index,h=r.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let p=c,f=u;p<f;p++){let b=l.getX(p);js.fromBufferAttribute(h,b),Id(js,b,o,i,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let p=c,f=u;p<f;p++)js.fromBufferAttribute(h,p),Id(js,p,o,i,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,a=r.length;i<a;i++){let n=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}},tg=class extends Ur{constructor(e,t,r,i,a,n,s,o,l){super(e,t,r,i,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){let t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],r,i=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)r=this.getPoint(n/e),a+=r.distanceTo(i),t.push(a),i=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let r=this.getLengths(),i=0,a=r.length,n;t?n=t:n=e*r[a-1];let s=0,o=a-1,l;for(;s<=o;)if(i=Math.floor(s+(o-s)/2),l=r[i]-n,l<0)s=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,r[i]===n)return i/(a-1);let h=r[i],c=r[i+1]-h,u=(n-h)/c;return(i+u)/(a-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),n=this.getPoint(i),s=t||(a.isVector2?new Me:new W);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){let r=new W,i=[],a=[],n=[],s=new W,o=new Et;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new W)}a[0]=new W,n[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),c=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,r.set(1,0,0)),c<=l&&(l=c,r.set(0,1,0)),u<=l&&r.set(0,0,1),s.crossVectors(i[0],r).normalize(),a[0].crossVectors(i[0],s),n[0].crossVectors(i[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),n[p]=n[p-1].clone(),s.crossVectors(i[p-1],i[p]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(or(i[p-1].dot(i[p]),-1,1));a[p].applyMatrix4(o.makeRotationAxis(s,f))}n[p].crossVectors(i[p],a[p])}if(t===!0){let p=Math.acos(or(a[0].dot(a[e]),-1,1));p/=e,i[0].dot(s.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(i[f],p*f)),n[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$l=class extends ai{constructor(e=0,t=0,r=1,i=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Me){let r=t,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(n?a=0:a=i),this.aClockwise===!0&&!n&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,p=l-this.aY;o=u*h-p*c+this.aX,l=u*c+p*h+this.aY}return r.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rg=class extends $l{constructor(e,t,r,i,a,n){super(e,t,r,r,i,a,n),this.isArcCurve=!0,this.type="ArcCurve"}},Xs=new W,Jl=new kh,Kl=new kh,Ql=new kh,eh=class extends ai{constructor(e=[],t=!1,r="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=i}getPoint(e,t=new W){let r=t,i=this.points,a=i.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=i[(s-1)%a]:(Xs.subVectors(i[0],i[1]).add(i[0]),l=Xs);let c=i[s%a],u=i[(s+1)%a];if(this.closed||s+2<a?h=i[(s+2)%a]:(Xs.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(c),p),b=Math.pow(c.distanceToSquared(u),p),S=Math.pow(u.distanceToSquared(h),p);b<1e-4&&(b=1),f<1e-4&&(f=b),S<1e-4&&(S=b),Jl.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,f,b,S),Kl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,f,b,S),Ql.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,f,b,S)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),Kl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),Ql.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return r.set(Jl.calc(o),Kl.calc(o),Ql.calc(o)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new W().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},pu=class extends ai{constructor(e=new Me,t=new Me,r=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new Me){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(ss(e,i.x,a.x,n.x,s.x),ss(e,i.y,a.y,n.y,s.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ig=class extends ai{constructor(e=new W,t=new W,r=new W,i=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=i}getPoint(e,t=new W){let r=t,i=this.v0,a=this.v1,n=this.v2,s=this.v3;return r.set(ss(e,i.x,a.x,n.x,s.x),ss(e,i.y,a.y,n.y,s.y),ss(e,i.z,a.z,n.z,s.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends ai{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ag=class extends ai{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends ai{constructor(e=new Me,t=new Me,r=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Me){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(ns(e,i.x,a.x,n.x),ns(e,i.y,a.y,n.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ng=class extends ai{constructor(e=new W,t=new W,r=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new W){let r=t,i=this.v0,a=this.v1,n=this.v2;return r.set(ns(e,i.x,a.x,n.x),ns(e,i.y,a.y,n.y),ns(e,i.z,a.z,n.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let r=t,i=this.points,a=(i.length-1)*e,n=Math.floor(a),s=a-n,o=i[n===0?n:n-1],l=i[n],h=i[n>i.length-2?i.length-1:n+1],c=i[n>i.length-3?i.length-1:n+2];return r.set(Ud(s,o.x,l.x,h.x,c.x),Ud(s,o.y,l.y,h.y,c.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},th=Object.freeze({__proto__:null,ArcCurve:rg,CatmullRomCurve3:eh,CubicBezierCurve:pu,CubicBezierCurve3:ig,EllipseCurve:$l,LineCurve:mu,LineCurve3:ag,QuadraticBezierCurve:fu,QuadraticBezierCurve3:ng,SplineCurve:gu}),sg=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[r](t,e))}return this}getPoint(e,t){let r=e*this.getLength(),i=this.getCurveLengths(),a=0;for(;a<i.length;){if(i[a]>=r){let n=i[a]-r,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let r=0,i=this.curves.length;r<i;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],r;for(let i=0,a=this.curves;i<a.length;i++){let n=a[i],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];r&&r.equals(h)||(t.push(h),r=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){let i=e.curves[t];this.curves.push(new th[i.type]().fromJSON(i))}return this}},vu=class extends sg{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let r=new mu(this.currentPoint.clone(),new Me(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,i){let a=new fu(this.currentPoint.clone(),new Me(e,t),new Me(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}bezierCurveTo(e,t,r,i,a,n){let s=new pu(this.currentPoint.clone(),new Me(e,t),new Me(r,i),new Me(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),r=new gu(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,i,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,r,i,a,n),this}absarc(e,t,r,i,a,n){return this.absellipse(e,t,r,r,i,a,n),this}ellipse(e,t,r,i,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,r,i,a,n,s,o),this}absellipse(e,t,r,i,a,n,s,o){let l=new $l(e,t,r,i,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},og=class h1 extends Gt{constructor(t=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],r=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:r,phiStart:i,phiLength:a},r=Math.floor(r),a=or(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/r,u=new W,p=new Me,f=new W,b=new W,S=new W,v=0,d=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:v=t[R+1].x-t[R].x,d=t[R+1].y-t[R].y,f.x=d*1,f.y=-v,f.z=d*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(S.x,S.y,S.z);break;default:v=t[R+1].x-t[R].x,d=t[R+1].y-t[R].y,f.x=d*1,f.y=-v,f.z=d*0,b.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(b)}for(let R=0;R<=r;R++){let w=i+R*c*a,I=Math.sin(w),ie=Math.cos(w);for(let z=0;z<=t.length-1;z++){u.x=t[z].x*I,u.y=t[z].y,u.z=t[z].x*ie,s.push(u.x,u.y,u.z),p.x=R/r,p.y=z/(t.length-1),o.push(p.x,p.y);let B=l[3*z+0]*I,C=l[3*z+1],T=l[3*z+0]*ie;h.push(B,C,T)}}for(let R=0;R<r;R++)for(let w=0;w<t.length-1;w++){let I=w+R*t.length,ie=I,z=I+t.length,B=I+t.length+1,C=I+1;n.push(ie,z,C),n.push(B,C,z)}this.setIndex(n),this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new h1(t.points,t.segments,t.phiStart,t.phiLength)}},lg=class c1 extends Gt{constructor(t=1,r=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:r,thetaStart:i,thetaLength:a},r=Math.max(3,r);let n=[],s=[],o=[],l=[],h=new W,c=new Me;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=r;u++,p+=3){let f=i+u/r*a;h.x=t*Math.cos(f),h.y=t*Math.sin(f),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[p]/t+1)/2,c.y=(s[p+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=r;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c1(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Or=class u1 extends Gt{constructor(t=1,r=1,i=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],p=[],f=[],b=0,S=[],v=i/2,d=0;R(),s===!1&&(t>0&&w(!0),r>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(p,3)),this.setAttribute("uv",new vt(f,2));function R(){let I=new W,ie=new W,z=0,B=(r-t)/i;for(let C=0;C<=n;C++){let T=[],x=C/n,P=x*(r-t)+t;for(let N=0;N<=a;N++){let G=N/a,J=G*l+o,ee=Math.sin(J),X=Math.cos(J);ie.x=P*ee,ie.y=-x*i+v,ie.z=P*X,u.push(ie.x,ie.y,ie.z),I.set(ee,B,X).normalize(),p.push(I.x,I.y,I.z),f.push(G,1-x),T.push(b++)}S.push(T)}for(let C=0;C<a;C++)for(let T=0;T<n;T++){let x=S[T][C],P=S[T+1][C],N=S[T+1][C+1],G=S[T][C+1];(t>0||T!==0)&&(c.push(x,P,G),z+=3),(r>0||T!==n-1)&&(c.push(P,N,G),z+=3)}h.addGroup(d,z,0),d+=z}function w(I){let ie=b,z=new Me,B=new W,C=0,T=I===!0?t:r,x=I===!0?1:-1;for(let N=1;N<=a;N++)u.push(0,v*x,0),p.push(0,x,0),f.push(.5,.5),b++;let P=b;for(let N=0;N<=a;N++){let G=N/a*l+o,J=Math.cos(G),ee=Math.sin(G);B.x=T*ee,B.y=v*x,B.z=T*J,u.push(B.x,B.y,B.z),p.push(0,x,0),z.x=J*.5+.5,z.y=ee*.5*x+.5,f.push(z.x,z.y),b++}for(let N=0;N<a;N++){let G=ie+N,J=P+N;I===!0?c.push(J,J+1,G):c.push(J+1,J,G),C+=3}h.addGroup(d,C,I===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u1(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class d1 extends Or{constructor(t=1,r=1,i=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,r,i,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:r,radialSegments:i,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new d1(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wn=class extends vu{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let r=0,i=this.holes.length;r<i;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){let i=e.holes[t];this.holes.push(new vu().fromJSON(i))}return this}},hg={triangulate:function(e,t,r=2){let i=t&&t.length,a=i?t[0]*r:e.length,n=Dd(e,0,a,r,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,p,f;if(i&&(n=vy(e,t,n,r)),e.length>80*r){o=h=e[0],l=c=e[1];for(let b=r;b<a;b+=r)u=e[b],p=e[b+1],u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>c&&(c=p);f=Math.max(h-o,c-l),f=f!==0?32767/f:0}return os(n,s,r,o,l,f,0),s}},en=class p1{static area(t){let r=t.length,i=0;for(let a=r-1,n=0;n<r;a=n++)i+=t[a].x*t[n].y-t[n].x*t[a].y;return i*.5}static isClockWise(t){return p1.area(t)<0}static triangulateShape(t,r){let i=[],a=[],n=[];zd(t),Bd(i,t);let s=t.length;r.forEach(zd);for(let l=0;l<r.length;l++)a.push(s),s+=r[l].length,Bd(i,r[l]);let o=hg.triangulate(i,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}},xu=class m1 extends Gt{constructor(t=new wn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),r={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:r},t=Array.isArray(t)?t:[t];let i=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=r.curveSegments!==void 0?r.curveSegments:12,c=r.steps!==void 0?r.steps:1,u=r.depth!==void 0?r.depth:1,p=r.bevelEnabled!==void 0?r.bevelEnabled:!0,f=r.bevelThickness!==void 0?r.bevelThickness:.2,b=r.bevelSize!==void 0?r.bevelSize:f-.1,S=r.bevelOffset!==void 0?r.bevelOffset:0,v=r.bevelSegments!==void 0?r.bevelSegments:3,d=r.extrudePath,R=r.UVGenerator!==void 0?r.UVGenerator:cg,w,I=!1,ie,z,B,C;d&&(w=d.getSpacedPoints(c),I=!0,p=!1,ie=d.computeFrenetFrames(c,!1),z=new W,B=new W,C=new W),p||(v=0,f=0,b=0,S=0);let T=o.extractPoints(h),x=T.shape,P=T.holes;if(!en.isClockWise(x)){x=x.reverse();for(let me=0,we=P.length;me<we;me++){let k=P[me];en.isClockWise(k)&&(P[me]=k.reverse())}}let N=en.triangulateShape(x,P),G=x;for(let me=0,we=P.length;me<we;me++){let k=P[me];x=x.concat(k)}function J(me,we,k){return we||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(we,k)}let ee=x.length,X=N.length;function ae(me,we,k){let De,Ee,qe,Se=me.x-we.x,rt=me.y-we.y,Be=k.x-me.x,Ye=k.y-me.y,F=Se*Se+rt*rt,E=Se*Ye-rt*Be;if(Math.abs(E)>Number.EPSILON){let re=Math.sqrt(F),ce=Math.sqrt(Be*Be+Ye*Ye),ye=we.x-rt/re,le=we.y+Se/re,ze=k.x-Ye/ce,Oe=k.y+Be/ce,Ze=((ze-ye)*Ye-(Oe-le)*Be)/(Se*Ye-rt*Be);De=ye+Se*Ze-me.x,Ee=le+rt*Ze-me.y;let ot=De*De+Ee*Ee;if(ot<=2)return new Me(De,Ee);qe=Math.sqrt(ot/2)}else{let re=!1;Se>Number.EPSILON?Be>Number.EPSILON&&(re=!0):Se<-Number.EPSILON?Be<-Number.EPSILON&&(re=!0):Math.sign(rt)===Math.sign(Ye)&&(re=!0),re?(De=-rt,Ee=Se,qe=Math.sqrt(F)):(De=Se,Ee=rt,qe=Math.sqrt(F/2))}return new Me(De/qe,Ee/qe)}let Y=[];for(let me=0,we=G.length,k=we-1,De=me+1;me<we;me++,k++,De++)k===we&&(k=0),De===we&&(De=0),Y[me]=ae(G[me],G[k],G[De]);let xe=[],ge,Te=Y.concat();for(let me=0,we=P.length;me<we;me++){let k=P[me];ge=[];for(let De=0,Ee=k.length,qe=Ee-1,Se=De+1;De<Ee;De++,qe++,Se++)qe===Ee&&(qe=0),Se===Ee&&(Se=0),ge[De]=ae(k[De],k[qe],k[Se]);xe.push(ge),Te=Te.concat(ge)}for(let me=0;me<v;me++){let we=me/v,k=f*Math.cos(we*Math.PI/2),De=b*Math.sin(we*Math.PI/2)+S;for(let Ee=0,qe=G.length;Ee<qe;Ee++){let Se=J(G[Ee],Y[Ee],De);Ne(Se.x,Se.y,-k)}for(let Ee=0,qe=P.length;Ee<qe;Ee++){let Se=P[Ee];ge=xe[Ee];for(let rt=0,Be=Se.length;rt<Be;rt++){let Ye=J(Se[rt],ge[rt],De);Ne(Ye.x,Ye.y,-k)}}}let Pe=b+S;for(let me=0;me<ee;me++){let we=p?J(x[me],Te[me],Pe):x[me];I?(B.copy(ie.normals[0]).multiplyScalar(we.x),z.copy(ie.binormals[0]).multiplyScalar(we.y),C.copy(w[0]).add(B).add(z),Ne(C.x,C.y,C.z)):Ne(we.x,we.y,0)}for(let me=1;me<=c;me++)for(let we=0;we<ee;we++){let k=p?J(x[we],Te[we],Pe):x[we];I?(B.copy(ie.normals[me]).multiplyScalar(k.x),z.copy(ie.binormals[me]).multiplyScalar(k.y),C.copy(w[me]).add(B).add(z),Ne(C.x,C.y,C.z)):Ne(k.x,k.y,u/c*me)}for(let me=v-1;me>=0;me--){let we=me/v,k=f*Math.cos(we*Math.PI/2),De=b*Math.sin(we*Math.PI/2)+S;for(let Ee=0,qe=G.length;Ee<qe;Ee++){let Se=J(G[Ee],Y[Ee],De);Ne(Se.x,Se.y,u+k)}for(let Ee=0,qe=P.length;Ee<qe;Ee++){let Se=P[Ee];ge=xe[Ee];for(let rt=0,Be=Se.length;rt<Be;rt++){let Ye=J(Se[rt],ge[rt],De);I?Ne(Ye.x,Ye.y+w[c-1].y,w[c-1].x+k):Ne(Ye.x,Ye.y,u+k)}}}ne(),oe();function ne(){let me=a.length/3;if(p){let we=0,k=ee*we;for(let De=0;De<X;De++){let Ee=N[De];be(Ee[2]+k,Ee[1]+k,Ee[0]+k)}we=c+v*2,k=ee*we;for(let De=0;De<X;De++){let Ee=N[De];be(Ee[0]+k,Ee[1]+k,Ee[2]+k)}}else{for(let we=0;we<X;we++){let k=N[we];be(k[2],k[1],k[0])}for(let we=0;we<X;we++){let k=N[we];be(k[0]+ee*c,k[1]+ee*c,k[2]+ee*c)}}i.addGroup(me,a.length/3-me,0)}function oe(){let me=a.length/3,we=0;Ae(G,we),we+=G.length;for(let k=0,De=P.length;k<De;k++){let Ee=P[k];Ae(Ee,we),we+=Ee.length}i.addGroup(me,a.length/3-me,1)}function Ae(me,we){let k=me.length;for(;--k>=0;){let De=k,Ee=k-1;Ee<0&&(Ee=me.length-1);for(let qe=0,Se=c+v*2;qe<Se;qe++){let rt=ee*qe,Be=ee*(qe+1),Ye=we+De+rt,F=we+Ee+rt,E=we+Ee+Be,re=we+De+Be;Xe(Ye,F,E,re)}}}function Ne(me,we,k){l.push(me),l.push(we),l.push(k)}function be(me,we,k){Qe(me),Qe(we),Qe(k);let De=a.length/3,Ee=R.generateTopUV(i,a,De-3,De-2,De-1);et(Ee[0]),et(Ee[1]),et(Ee[2])}function Xe(me,we,k,De){Qe(me),Qe(we),Qe(De),Qe(we),Qe(k),Qe(De);let Ee=a.length/3,qe=R.generateSideWallUV(i,a,Ee-6,Ee-3,Ee-2,Ee-1);et(qe[0]),et(qe[1]),et(qe[3]),et(qe[1]),et(qe[2]),et(qe[3])}function Qe(me){a.push(l[me*3+0]),a.push(l[me*3+1]),a.push(l[me*3+2])}function et(me){n.push(me.x),n.push(me.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes,i=this.parameters.options;return Ry(r,i,t)}static fromJSON(t,r){let i=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=r[t.shapes[n]];i.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new th[a.type]().fromJSON(a)),new m1(i,t.options)}},cg={generateTopUV:function(e,t,r,i,a){let n=t[r*3],s=t[r*3+1],o=t[i*3],l=t[i*3+1],h=t[a*3],c=t[a*3+1];return[new Me(n,s),new Me(o,l),new Me(h,c)]},generateSideWallUV:function(e,t,r,i,a,n){let s=t[r*3],o=t[r*3+1],l=t[r*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],p=t[a*3],f=t[a*3+1],b=t[a*3+2],S=t[n*3],v=t[n*3+1],d=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Me(s,1-l),new Me(h,1-u),new Me(p,1-b),new Me(S,1-d)]:[new Me(o,1-l),new Me(c,1-u),new Me(f,1-b),new Me(v,1-d)]}},ug=class f1 extends Gt{constructor(t=new wn([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),r=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:r};let i=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(n,3)),this.setAttribute("uv",new vt(s,2));function h(c){let u=a.length/3,p=c.extractPoints(r),f=p.shape,b=p.holes;en.isClockWise(f)===!1&&(f=f.reverse());for(let v=0,d=b.length;v<d;v++){let R=b[v];en.isClockWise(R)===!0&&(b[v]=R.reverse())}let S=en.triangulateShape(f,b);for(let v=0,d=b.length;v<d;v++){let R=b[v];f=f.concat(R)}for(let v=0,d=f.length;v<d;v++){let R=f[v];a.push(R.x,R.y,0),n.push(0,0,1),s.push(R.x,R.y)}for(let v=0,d=S.length;v<d;v++){let R=S[v],w=R[0]+u,I=R[1]+u,ie=R[2]+u;i.push(w,I,ie),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),r=this.parameters.shapes;return Py(r,t)}static fromJSON(t,r){let i=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=r[t.shapes[a]];i.push(s)}return new f1(i,t.curveSegments)}},bi=class g1 extends Gt{constructor(t=1,r=32,i=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new W,p=new W,f=[],b=[],S=[],v=[];for(let d=0;d<=i;d++){let R=[],w=d/i,I=0;d===0&&s===0?I=.5/r:d===i&&l===Math.PI&&(I=-.5/r);for(let ie=0;ie<=r;ie++){let z=ie/r;u.x=-t*Math.cos(a+z*n)*Math.sin(s+w*o),u.y=t*Math.cos(s+w*o),u.z=t*Math.sin(a+z*n)*Math.sin(s+w*o),b.push(u.x,u.y,u.z),p.copy(u).normalize(),S.push(p.x,p.y,p.z),v.push(z+I,1-w),R.push(h++)}c.push(R)}for(let d=0;d<i;d++)for(let R=0;R<r;R++){let w=c[d][R+1],I=c[d][R],ie=c[d+1][R],z=c[d+1][R+1];(d!==0||s>0)&&f.push(w,I,z),(d!==i-1||l<Math.PI)&&f.push(I,ie,z)}this.setIndex(f),this.setAttribute("position",new vt(b,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new g1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dg=class extends $t{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},qs=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rh=class extends Bi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jr,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ys=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],a=t[r-1];r:{e:{let n;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<a)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(a=i,i=t[++r],e<i)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(r=2,a=s);for(let o=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=a,a=t[--r-1],e>=a)break e}n=r,r=0;break t}break r}for(;r<n;){let s=r+n>>>1;e<t[s]?n=s:r=s+1}if(i=t[r],a=t[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,i)}return this.interpolate_(r,a,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,a=e*i;for(let n=0;n!==i;++n)t[n]=r[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pg=class extends Ys{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,r){let i=this.parameterPositions,a=e-2,n=e+1,s=i[a],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case hc:a=e,s=2*t-r;break;case cc:a=i.length-2,s=t+i[a]-i[a+1];break;default:a=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case hc:n=e,o=2*r-t;break;case cc:n=1,o=r+i[1]-i[0];break;default:n=e-1,o=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(r-t)/(i-t),b=f*f,S=b*f,v=-u*S+2*u*b-u*f,d=(1+u)*S+(-1.5-2*u)*b+(-.5+u)*f+1,R=(-1-p)*S+(1.5+p)*b+.5*f,w=p*S-p*b;for(let I=0;I!==s;++I)a[I]=v*n[h+I]+d*n[l+I]+R*n[o+I]+w*n[c+I];return a}},mg=class extends Ys{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(r-t)/(i-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},fg=class extends Ys{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new fg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,a=0,n=i-1;for(;a!==i&&r[a]<e;)++a;for(;n!==-1&&r[n]>t;)--n;if(++n,a!==0||n!==i){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=r.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(i!==void 0&&Ny(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===ml,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(i)o=!0;else{let c=s*r,u=c-r,p=c+r;for(let f=0;f!==r;++f){let b=t[c+f];if(b!==t[u+f]||b!==t[p+f]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*r,u=n*r;for(let p=0;p!==r;++p)t[u+p]=t[c+p]}++n}}if(a>0){e[n]=e[a];for(let s=a*r,o=n*r,l=0;l!==r;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}},Si.prototype.TimeBufferType=Float32Array,Si.prototype.ValueBufferType=Float32Array,Si.prototype.DefaultInterpolation=pl,En=class extends Si{constructor(e,t,r){super(e,t,r)}},En.prototype.ValueTypeName="bool",En.prototype.ValueBufferType=Array,En.prototype.DefaultInterpolation=xs,En.prototype.InterpolantFactoryMethodLinear=void 0,En.prototype.InterpolantFactoryMethodSmooth=void 0,gg=class extends Si{},gg.prototype.ValueTypeName="color",vg=class extends Si{},vg.prototype.ValueTypeName="number",xg=class extends Ys{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let h=l+s;l!==h;l+=4)Ui.slerpFlat(a,0,n,l-s,n,l,o);return a}},yu=class extends Si{InterpolantFactoryMethodLinear(e){return new xg(this.times,this.values,this.getValueSize(),e)}},yu.prototype.ValueTypeName="quaternion",yu.prototype.InterpolantFactoryMethodSmooth=void 0,Tn=class extends Si{constructor(e,t,r){super(e,t,r)}},Tn.prototype.ValueTypeName="string",Tn.prototype.ValueBufferType=Array,Tn.prototype.DefaultInterpolation=xs,Tn.prototype.InterpolantFactoryMethodLinear=void 0,Tn.prototype.InterpolantFactoryMethodSmooth=void 0,yg=class extends Si{},yg.prototype.ValueTypeName="vector",_g=class{constructor(e,t,r){let i=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(h){s++,a===!1&&i.onStart!==void 0&&i.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,i.onProgress!==void 0&&i.onProgress(h,n,s),n===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let p=l[c],f=l[c+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Mg=new _g,bg=class{constructor(e){this.manager=e!==void 0?e:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,a){r.load(e,i,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}},bg.DEFAULT_MATERIAL_NAME="__DEFAULT",ih=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sg=class extends ih{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new Et,_u=new W,Mu=new W,bu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),Mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mu),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Su=new Et,An=new W,nh=new W,wg=class extends bu{constructor(){super(new Tr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,a=e.distance||r.far;a!==r.far&&(r.far=a,r.updateProjectionMatrix()),An.setFromMatrixPosition(e.matrixWorld),r.position.copy(An),nh.copy(r.position),nh.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(nh),r.updateMatrixWorld(),i.makeTranslation(-An.x,-An.y,-An.z),Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su)}},Eg=class extends ih{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new wg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tg=class extends bu{constructor(){super(new zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ag=class extends ih{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Tg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cg=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Hd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},sh="\\[\\]\\.:\\/",Rg=new RegExp("["+sh+"]","g"),oh="[^"+sh+"]",Pg="[^"+sh.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",oh),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Dg=new RegExp("^"+Ng+Lg+Ig+Ug+"$"),Og=["material","materials","bones","map"],Fg=class{constructor(e,t,r){let i=r||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=r.length;i!==a;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Ht=class Qn{constructor(t,r,i){this.path=r,this.parsedPath=i||Qn.parseTrackName(r),this.node=Qn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Qn.Composite(t,r,i):new Qn(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let r=Dg.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=i.nodeName.substring(a+1);Og.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[r++]=i[a]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,a=r.propertyName,n=r.propertyIndex;if(t||(t=Qn.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Ht.Composite=Fg,Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray],Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],Ly=new Float32Array(1),wu=new Et,kg=class{constructor(e,t,r=0,i=1/0){this.ray=new El(e,t),this.near=r,this.far=i,this.camera=null,this.layers=new Tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(e,t=!0,r=[]){return Hh(e,this,r,t),r.sort(Vd),r}intersectObjects(e,t=!0,r=[]){for(let i=0,a=e.length;i<a;i++)Hh(e[i],this,r,t);return r.sort(Vd),r}},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")}),Eu,zg=mr(()=>{Eu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}}),fa,Bg,Hg,Vg,Cn,Rn=mr(()=>{ni(),fa=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Bg=new zl(-1,1,1,-1,0,1),Hg=class extends Gt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},Vg=new Hg,Cn=class{constructor(e){this._mesh=new Nt(Vg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}}),Tu,Gg=mr(()=>{ni(),Rn(),Tu=class extends fa{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vn.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Cn(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}}),Au,Wg,jg=mr(()=>{Rn(),Au=class extends fa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},Wg=class extends fa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}}),Xg,Iy=mr(()=>{ni(),zg(),Gg(),jg(),jg(),Xg=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let r=e.getSize(new Me);this._width=r.width,this._height=r.height,t=new Sr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tu(Eu),this.copyPass.material.blending=pi,this.clock=new Cg}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),r=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),n.needsSwap){if(r){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Au!==void 0&&(n instanceof Au?r=!0:n instanceof Wg&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}}),qg,Uy=mr(()=>{ni(),Rn(),qg=class extends fa{constructor(e,t,r=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tt}render(e,t,r){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}}}),Yg,Dy=mr(()=>{ni(),Yg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}}),lh,Oy=mr(()=>{ni(),Rn(),zg(),Dy(),lh=class pd extends fa{constructor(t,r,i,a){super(),this.strength=r!==void 0?r:1,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new Me(t.x,t.y):new Me(256,256),this.clearColor=new tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Sr(n,s,{type:Hr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Sr(n,s,{type:Hr});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new Sr(n,s,{type:Hr});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),s=Math.round(s/2)}let o=Yg;this.highPassUniforms=vn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Eu;this.copyUniforms=vn.clone(c.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Qi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tt,this.oldClearAlpha=1,this.basic=new oa,this.fsQuad=new Cn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,r){let i=Math.round(t/2),a=Math.round(r/2);this.renderTargetBright.setSize(i,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(i,a),this.renderTargetsVertical[n].setSize(i,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Me(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,r,i,a,n){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=pd.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=pd.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=s}getSeperableBlurMaterial(t){let r=[];for(let i=0;i<t;i++)r.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new $t({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:r}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new $t({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}},lh.BlurDirectionX=new Me(1,0),lh.BlurDirectionY=new Me(0,1)}),Zg,Fy=mr(()=>{Zg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}}),$g,ky=mr(()=>{ni(),Rn(),Fy(),$g=class extends fa{constructor(){super();let e=Zg;this.uniforms=vn.clone(e.uniforms),this.material=new dg({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Cn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$h?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function hh(e,t=!1){let r=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new Gt,h=0;for(let c=0;c<e.length;++c){let u=e[c],p=0;if(r!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.morphAttributes[f])}if(t){let f;if(r)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(r){let c=0,u=[];for(let p=0;p<e.length;++p){let f=e[p].index;for(let b=0;b<f.count;++b)u.push(f.getX(b)+c);c+=e[p].attributes.position.count}l.setIndex(u)}for(let c in n){let u=Jg(n[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let p=0;p<u;++p){let f=[];for(let S=0;S<s[c].length;++S)f.push(s[c][S][p]);let b=Jg(f);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(b)}}return l}function Jg(e){let t,r,i,a=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=c.itemSize),r!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*r}let s=new t(n),o=new rr(s,r,i),l=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let u=l/r;for(let p=0,f=c.count;p<f;p++)for(let b=0;b<r;b++){let S=c.getComponent(p,b);o.setComponent(p+u,b,S)}}else s.set(c.array,l);l+=c.count*r}return a!==void 0&&(o.gpuType=a),o}var zy=mr(()=>{ni()});function By({S:e,M:t,kit:r,litMat:i,room:a,height:n,rnd:s,spr:o,plant:l,crown:h,small:c,lane:u,off:p,near:f,HOUSE:b,FARM:S,CAFE:v,su:d,smokes:R,puff:w}){let I=[1,2,3].map(J=>i(a(30+J),1.15,"home")),ie=[];Pn.forEach(([J,ee,X,ae,Y],xe)=>{let ge={x:J,y:n(J,ee),z:ee},Te=r(ge,ae),Pe=2.3,ne=3,oe=I[xe%3],Ae=xe%3===1?t.red:t.cream;Te.box(Y+.3,.4,ne+.3,t.stone,0,-.02,0),Te.box(Y,Pe,ne,Ae,0,.2+Pe/2,0),Te.gable(ne,1.9,Y,Ae,0,.2+Pe,0,Math.PI/2),Te.roof(ne,1.9,Y,t.slate,0,.2+Pe,0,Math.PI/2,.22),Te.win(1.5,1.7,oe,-Y*.2,1.25,ne/2+.02,0,0),Te.box(.85,1.95,.08,t.oakV,Y*.25,1.2,ne/2+.03),Te.win(1.1,1.3,oe,Y/2+.02,1.4,0,Math.PI/2,0),Te.box(.5,1.7,.5,t.stone,-Y*.32,Pe+1.9,-.4),Te.done();let Ne=o("#ffa24a",7);if(Ne.position.set(J,ge.y+1.3,ee+2),e.add(Ne),ie.push(Ne),xe%2===0)for(let be=0;be<4;be++){let Xe=o("#fff",1,0,w,!1),Qe=Math.cos(ae),et=Math.sin(ae);Xe.userData={b:[J-Y*.32*Qe-.4*et,ge.y+Pe+2.9,ee+Y*.32*et-.4*Qe],p:be/4,g:"home"},e.add(Xe),R.push(Xe)}});let z=(J,ee,X)=>{let ae=[],Y=[],xe=[],ge=new tt;for(let Pe=0;Pe<J;Pe++){let ne=s()*6.28,oe=Math.acos(s()),Ae=ee*(.8+.24*s()),Ne=Math.sin(oe)*Math.cos(ne)*Ae,be=Math.cos(oe)*Ae*.82+.1,Xe=Math.sin(oe)*Math.sin(ne)*Ae,Qe=.045+s()*.04,et=new W(s()-.5,s()-.5,s()-.5).normalize(),me=new W(s()-.5,s()-.5,s()-.5).cross(et).normalize(),we=(De,Ee)=>ae.push(Ne+et.x*De*Qe+me.x*Ee*Qe,be+et.y*De*Qe+me.y*Ee*Qe,Xe+et.z*De*Qe+me.z*Ee*Qe);we(-1,0),we(0,-.6),we(1,0),we(-1,0),we(1,0),we(0,.6);let k=Math.hypot(Ne,be,Xe)||1;for(let De=0;De<6;De++)Y.push(Ne/k,be/k*.8+.35,Xe/k);ge.setHSL(X+(s()-.5)*.03,.24+s()*.1,.055+.085*(be/ee)+s()*.02);for(let De=0;De<6;De++)xe.push(ge.r,ge.g,ge.b)}let Te=new Gt;return Te.setAttribute("position",new vt(ae,3)),Te.setAttribute("normal",new vt(Y,3)),Te.setAttribute("color",new vt(xe,3)),Te},B=(J,ee,X=1.7)=>p(J,ee)>X&&Math.hypot(J-Vt.x,ee-Vt.z)>Vt.r+.8&&!f(J,ee,{x:b.x+1,z:b.z+1},6.4,4.6)&&!f(J,ee,{x:v.x,z:v.z+1.6},5.2,6)&&!f(J,ee,{x:S.x+1,z:S.z+4},9,9.5)&&!Pn.some(ae=>Math.hypot(J-ae[0],ee-ae[1])<3.4),C=[],T=c?.5:1,x=0;for(;C.length<150*T&&x++<4e3;){let J=u[s()*u.length|0],ee=J.x+(s()-.5)*8,X=J.z+(s()-.5)*6;if(B(ee,X,2.2))for(let ae=0;ae<6;ae++){let Y=ee+(s()-.5)*2.4,xe=X+(s()-.5)*1.6;B(Y,xe)&&C.push([Y,xe,.35+s()*.55])}}l(z(620*T,.9,.24),C,!c),l(h(4200*T+300,7,.235),[[-29.5,-9,1.5],[-20.5,-14.5,1.35],[26,-11,1.5],[17,-11,1.3],[34,-17,1.6],[-38,-10,1.5],[34,1,1.3],[-21,15.5,1.25]]);let P=99;for(let J=0;J<24;J++)P=Math.min(P,n(Vt.x+Math.cos(J*.262)*Vt.r,Vt.z+Math.sin(J*.262)*Vt.r));let N=new wn;for(let J=0;J<=64;J++){let ee=J/64*6.2832,X=Vt.r*(1.06+.1*Math.sin(ee*2+1)+.05*Math.sin(ee*3));N[J?"lineTo":"moveTo"](Math.cos(ee)*X*1.25,Math.sin(ee)*X)}let G=new Nt(new ug(N,1),new $t({transparent:!0,uniforms:d,vertexShader:"varying vec3 w;varying vec2 q;void main(){q=position.xy;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;varying vec2 q;uniform vec3 top,mid,hor,sun,sunC;uniform float t,night;
    void main(){vec2 p=w.xz;vec3 n=normalize(vec3(sin(p.x*1.1+t*.5+sin(p.y*.9))*.014,1.,cos(p.y*1.3-t*.4+sin(p.x*.7))*.014)),v=normalize(w-cameraPosition),r=reflect(v,n);float y=max(r.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.25,y));c=mix(c,top,smoothstep(.2,.7,y));float f=.3+.7*pow(1.-max(dot(-v,n),0.),3.);c=mix(vec3(.02,.05,.05),c,f*.85);float e=smoothstep(1.12,.86,length(q*vec2(.8,1.))/${Vt.r.toFixed(1)});gl_FragColor=vec4(c,e*.96);}`}));return G.rotation.x=-Math.PI/2,G.position.set(Vt.x,P+.12,Vt.z),e.add(G),{tick(J,ee){ie.forEach(X=>X.material.opacity=.13*ee)}}}var Pn,Kg,Vt,Hy=mr(()=>{ni(),Pn=[[-25,-11,4.2,.35,4.4],[-16.5,-17,4,.12,3.8],[-34,-4,4,.6,4],[22,-6,4,-.5,4.2],[30,-14,4.2,-.45,4.6],[38,-4,4,-.7,4],[-42,-15,4.2,.6,4.2]],Kg=[[[-5.2,4.2],[-7.5,-1.5],[-11,-7],[-17,-9.5],[-24,-6.4],[-32,.8],[-42,3]],[[2.4,-2.6],[8,-3],[14,-.5],[20.5,-1.6],[28,-8.4],[36,1.5],[46,4]]],Vt={x:-9.6,z:16.2,r:4}}),Cu,Qg,Vy=mr(()=>{ni(),Rn(),Cu="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Qg=class extends fa{constructor(){super();let e={type:Hr,depthBuffer:!1};this.t=[0,1,2,3].map(()=>new Sr(4,4,e)),this.blur=new $t({uniforms:{t:{value:null},d:{value:new Me}},vertexShader:Cu,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"}),this.u={s:{value:null},t:{value:null},h:{value:800},y:{value:9999},n:{value:0},frost:{value:.5}},this.mat=new $t({uniforms:this.u,vertexShader:Cu,fragmentShader:`varying vec2 u;uniform sampler2D s,t;uniform float h,y,n,frost;
      void main(){float p=(1.-u.y)*h,k=smoothstep(y-90.,y+30.,p);vec3 a=texture2D(s,u).rgb;if(k>0.){vec3 b=texture2D(t,u).rgb;float l=dot(b,vec3(.3,.59,.11));b=mix(vec3(l)*vec3(.96,1.,1.07),b,.5);b=b*mix(.95,.6,frost)+vec3(.02,.025,.034);l=dot(b,vec3(.3,.59,.11));b*=min(1.,0.24/max(l,.001));a=mix(a,b,k);}
        float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(a+(g-.5)/255.,1.);}`}),this.q=new Cn(this.blur),this.f=new Cn(this.mat)}setSize(e,t){this.t.forEach((r,i)=>{let a=i<2?5:14;r.setSize(Math.max(8,e/a|0),Math.max(8,t/a|0))})}css(e,t){this.u.h.value=t}set(e,t){this.u.y.value=e,this.u.frost.value=t}render(e,t,r){let i=this.t;if(this.u.y.value<this.u.h.value+90){let a=(n,s,o,l)=>{this.blur.uniforms.t.value=n,this.blur.uniforms.d.value.set(o/s.width,l/s.height),e.setRenderTarget(s),this.q.render(e)};a(r.texture,i[0],1,0),a(i[0].texture,i[1],0,1),a(i[1].texture,i[2],1,0),a(i[2].texture,i[3],0,1);for(let n=0;n<2;n++)a(i[3].texture,i[2],1.3,0),a(i[2].texture,i[3],0,1.3)}this.u.s.value=r.texture,this.u.t.value=i[3].texture,e.setRenderTarget(this.renderToScreen?null:t),this.f.render(e)}}}),ev={};fd(ev,{createScene:()=>Wy,nightness:()=>Iu});function Ar(e,t){let r=Ru(e,t);for(let a of Pu){let n=Math.hypot(e-a.x,t-a.z);n<a.r*1.7&&(r+=(a.y-r)*ar(a.r*1.7,a.r*.72,n))}let i=Math.hypot(e-Vt.x,t-Vt.z);return i<Vt.r*1.5&&(r-=.55*ar(Vt.r*1.25,Vt.r*.6,i)),r}function tv(e,t,r){let i=Ln(e*.09+3,t*.09),a=Fr(e*.6,t*.6);return r.copy(Zs[0]).lerp(Zs[1],ar(.3,.62,i)).lerp(Zs[2],ar(.58,.8,i)*.55).lerp(Zs[3],a*.32)}function Gy(e){let t=0;for(;t<$s.length-2&&$s[t+1][0]<=e;)t++;let r=$s[t],i=$s[t+1],a=ar(0,1,(e-r[0])/(i[0]-r[0]));return r.map((n,s)=>n.isColor?n.clone().lerp(i[s],a):n+(i[s]-n)*a)}function si(e,t,r,i,a=!0){let n=document.createElement("canvas");n.width=e,n.height=t,r(n.getContext("2d"),e,t);let s=new tg(n);return a&&(s.colorSpace=br),i&&(s.wrapS=s.wrapT=us),s.anisotropy=8,s}function Wy(e,{small:t=!1,sign:r="Haven Bakehouse"}={}){let i=new Y0({canvas:e,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Ro,i.shadowMap.enabled=!0,i.shadowMap.type=Wh,i.shadowMap.autoUpdate=!1;let a=new $0,n=new Tr(40,1,.3,900);a.fog=new Z0("#000",34,190);let s=ov(),o=lv(),l={value:0},h=A=>new qs({roughness:.85,...A}),c=(A,se,de=0,ue=s,pe=!0)=>{let m=new K0(new au({map:ue,color:A,transparent:!0,opacity:de,depthWrite:!1,fog:!pe,blending:pe?Qi:Ki}));return m.scale.set(se,se,1),m},u={top:{value:new tt},mid:{value:new tt},hor:{value:new tt},sun:{value:new W},sunC:{value:new tt},moon:{value:new W},night:{value:0},t:{value:0}},p=new Nt(new bi(600,48,32),new $t({side:ur,depthWrite:!1,fog:!1,uniforms:u,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,sun,sunC,moon;uniform float night,t;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.04+vec2(7.3,3.1);a*=.5;}return s;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.2,y));c=mix(c,top,smoothstep(.14,.66,y));
      float sd=max(dot(v,sun),0.);c+=sunC*(pow(sd,900.)*9.+pow(sd,60.)*.5+pow(sd,6.)*.24)*(1.-night);
      if(night>.02){float sn=smoothstep(.45,1.,night);vec2 g=vec2(atan(v.x,-v.z)*95.,v.y*150.);vec2 id=floor(g);float r=h(id);vec2 o=vec2(h(id+3.1),h(id+7.7))*.7+.15;float q=length(fract(g)-o);
        c+=sn*step(.87,r)*(.65+.35*sin(t*(1.+r*3.)+r*90.))*smoothstep(.17*h(id+1.3)+.05,.0,q)*mix(vec3(.7,.82,1.),vec3(1.,.88,.7),h(id+9.))*1.7*smoothstep(.03,.2,y);
        float band=exp(-pow((v.x*.75+v.y*.9-.42)*4.2,2.));c+=sn*band*fb(v.xy*9.)*fb(v.xy*23.+4.)*vec3(.42,.46,.85)*.8;
        float md=dot(v,moon);vec3 u=normalize(cross(moon,vec3(0,1,0))),w=cross(u,moon);vec2 mp=vec2(dot(v,u),dot(v,w))/.034;float mr=length(mp),disc=smoothstep(1.,.96,mr),lim=sqrt(max(0.,1.-mr*mr));
        vec3 mc=mix(vec3(1.,.96,.87),vec3(.55,.56,.62),smoothstep(.42,.68,fb(mp*1.7+11.))*.75)*(.72+.45*fb(mp*7.))*(.55+.45*lim);
        c=mix(c,mc,disc*night);c+=night*(1.-disc)*vec3(.55,.65,1.)*(pow(max(md,0.),1400.)*.4+pow(max(md,0.),160.)*.12);}
      if(v.y>.015){vec2 p=v.xz/(v.y+.13)*.95+vec2(t*.006,t*.002);float f=fb(p*1.15),f2=fb(p*1.15+sun.xz*.09),a=smoothstep(.47,.76,f)*smoothstep(.015,.16,v.y);
        vec3 lit=mix(mix(vec3(1.),sunC*1.15,.55),mid*.75+vec3(.03,.04,.08),night),sh=mix(mix(mid,vec3(.62,.66,.75),.35),top*.9,night*.8);c=mix(c,mix(sh,lit,clamp(.45+(f-f2)*4.5+.25*(1.-f),0.,1.)),a*mix(.85,.42,night));}
      gl_FragColor=vec4(c,1.);}`}));p.frustumCulled=!1,a.add(p);let f=new Ag("#fff",3);f.castShadow=!0,f.shadow.mapSize.set(t?1536:3072,t?1536:3072),Object.assign(f.shadow.camera,{left:-34,right:34,top:28,bottom:-26,near:1,far:200}),f.shadow.bias=-5e-4,f.shadow.normalBias=.05,f.target.position.set(0,2,0);let b=new Sg("#fff","#444",1);a.add(f,f.target,b);let S=t?[]:[[Wt.x+4.1,Wt.y+2.1,Wt.z+1,13],[Kt.x,Kt.y+2.6,Kt.z+3.6,12],[Jt.x+1,Jt.y+2.4,Jt.z+3.4,11]].map(([A,se,de,ue])=>{let pe=new Eg("#ffb35a",0,ue,1.6);return pe.position.set(A,se,de),a.add(pe),pe}),v=t?66:42;{let A=t?190:280,se=t?170:250,de=new Xa(2,1,A,se),ue=de.attributes.position,pe=new Float32Array(ue.count*3),m=new tt,M=new tt("#8b8172"),_=new tt("#77736b"),L=new tt("#eef3fb"),O=new tt("#4c5b41");for(let D=0;D<ue.count;D++){let te=ue.getX(D),Q=.5+ue.getY(D),$=v-(156+v)*Math.pow(Q,1.75),y=te*(46+Math.pow(Q,1.3)*190);ue.setXYZ(D,y,Ar(y,$),$)}de.computeVertexNormals();let V=de.attributes.normal;for(let D=0;D<ue.count;D++){let te=ue.getX(D),Q=ue.getY(D),$=ue.getZ(D);if(tv(te,$,m),$>-24&&Math.abs(te)<48){let y=In(te,$);m.lerp(M,ar(1.35,.7,y+(Fr(te*2.4,$*2.4)-.5)*.7)),kr(te,$,Jt,6.2,5)&&m.lerp(M,.25*Fr(te*.8,$*.8))}else m.lerp(O,.35),m.lerp(_,ar(.86,.66,V.getY(D)+(Fr(te*.3,$*.3)-.5)*.1)*ar(8,18,Q)),m.lerp(L,ar(26,36,Q+Fr(te*.12,$*.12)*9)*ar(.45,.72,V.getY(D)));m.multiplyScalar(.93+.13*Fr(te*1.9,$*1.9)),m.toArray(pe,D*3)}de.setAttribute("color",new rr(pe,3));let q=new Nt(de,h({vertexColors:!0,roughness:1}));q.receiveShadow=!0,a.add(q)}let d=(A,se,de)=>(A.customProgramCacheKey=()=>"sway"+se+"_"+de,A.onBeforeCompile=ue=>{ue.fragmentShader=ue.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),ue.uniforms.wt=l,ue.vertexShader=`uniform float wt;
`+ue.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 wp=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float gust=sin(wp.x*.22+wp.z*.13+wt*1.25)*.6+sin(wp.x*.71-wp.z*.4+wt*2.3)*.3+sin(wt*4.1+wp.x*3.)*.12;float bend=pow(max(position.y,0.)/${de.toFixed(2)},1.7)*${se.toFixed(3)};transformed.x+=(gust+.3)*bend;transformed.z+=gust*.4*bend;`)},A),R=null;{let A=[],se=[],de=[],ue=[];for(let q=0;q<(t?8:11);q++){let D=ke()*6.28,te=ke()*.17,Q=.0105+ke()*.007,$=.13+ke()*.17,y=(ke()-.5)*.22,U=Math.cos(D)*te,j=Math.sin(D)*te,K=Math.cos(D+1.3)*Q,H=Math.sin(D+1.3)*Q,he=A.length/3;for(let[ve,Ue]of[[0,1],[.5,.8]])for(let Fe of[-1,1])A.push(U+K*Fe*Ue+y*ve*ve,$*ve,j+H*Fe*Ue),se.push(...Array(3).fill(.88+.2*ve));A.push(U+y,$,j),se.push(1.16,1.14,1.02),de.push(he,he+1,he+2,he+1,he+3,he+2,he+2,he+3,he+4)}for(let q=0;q<A.length;q+=3)ue.push(0,1,0);let pe=new Gt;pe.setAttribute("position",new vt(A,3)),pe.setAttribute("normal",new vt(ue,3)),pe.setAttribute("color",new vt(se,3)),pe.setIndex(de);let m=t?13e3:38e3,M=new Gs(pe,d(new rh({vertexColors:!0,side:gr}),.07,.3),m),_=new Zt,L=new tt,O=0,V=0;for(;O<m&&V++<m*4;){let q=Math.pow(ke(),1.25),D=(t?42:29)-q*(t?65:52),te=(ke()*2-1)*(13+q*32);if(In(te,D)<.95+ke()*.35||kr(te,D,{x:Wt.x+1,z:Wt.z},6,3)||kr(te,D,Kt,4.6,4.8)||kr(te,D,Jt,3.7,3)||Math.hypot(te-Vt.x,D-Vt.z)<Vt.r+.1||Pn.some($=>Math.hypot(te-$[0],D-$[1])<2))continue;let Q=.75+q*1.1+ke()*.35;_.position.set(te,Ar(te,D)-.02,D),_.rotation.set(0,ke()*6.3,0),_.scale.set(Q,Q*(kr(te,D,Jt,8,8)?.6:1),Q),_.updateMatrix(),M.setMatrixAt(O,_.matrix),tv(te,D,L).multiplyScalar(1.02+ke()*.1),M.setColorAt(O++,L)}M.count=O,M.receiveShadow=!0,M.frustumCulled=!1,a.add(M),R=M}{let A=[],se=new Or(.006,.008,.34,3);se.translate(0,.17,0);let de=(q,D)=>{let te=q.attributes.position.count,Q=new Float32Array(te*3);for(let $=0;$<te;$++)Q.set(D,$*3);return q.setAttribute("color",new rr(Q,3)),q.index?q.toNonIndexed():q};A.push(de(se,[.12,.25,.06]));for(let q=0;q<5;q++){let D=new lg(.045,5);D.rotateX(-1.15),D.translate(0,.35,.045),D.rotateY(q*1.257),A.push(de(D,[1,1,1]))}let ue=new bi(.022,5,4);ue.translate(0,.352,0),A.push(de(ue,[.9,.55,.05]));let pe=hh(A),m=t?260:760,M=new Gs(pe,d(new rh({vertexColors:!0,side:gr}),.13,.4),m),_=new Zt,L=new tt,O=0,V=0;for(;O<m&&V++<m*9;){let q=Math.pow(ke(),1.3),D=27-q*42,te=(ke()*2-1)*(13+q*25);if(Fr(te*.22+9,D*.22)<.5||In(te,D)<1.25||kr(te,D,{x:Wt.x+1,z:Wt.z},6.2,3.2)||kr(te,D,{x:Kt.x,z:Kt.z+2},5.6,6)||kr(te,D,Jt,7,6)||Math.hypot(te-Vt.x,D-Vt.z)<Vt.r+.2)continue;_.position.set(te,Ar(te,D),D),_.rotation.set((ke()-.5)*.4,ke()*6,(ke()-.5)*.4),_.scale.setScalar(.62+ke()*.45+q*.8),_.updateMatrix(),M.setMatrixAt(O,_.matrix);let Q=Fr(te*.15,D*.15+40);L.set(Q<.6?"#efe6cf":"#d8c9a2"),M.setColorAt(O++,L)}M.count=O,M.frustumCulled=!1,a.add(M)}let w=(A,se)=>In(A,se)<2.6||Pn.some(de=>Math.abs(A-de[0])<4.5&&se-de[1]>-3&&se-de[1]<9)||kr(A,se,{x:Wt.x+1,z:Wt.z+3},9,8)||kr(A,se,{x:Kt.x,z:Kt.z+2},7.4,9)||kr(A,se,{x:Jt.x+1,z:Jt.z+2},9,8),I=(A,se,de,ue)=>{let pe=new Gt,m=[],M=[],_=[],L=new tt,O=new Or(.09,.2,2.1,7).toNonIndexed();O.translate(0,1.05,0),m.push(...O.attributes.position.array),M.push(...O.attributes.normal.array);for(let q=0;q<O.attributes.position.count;q++)_.push(.16,.1,.06);let V=Array.from({length:se},(q,D)=>D?[(ke()-.5)*1.9,2.3+ke()*1.5,(ke()-.5)*1.9,.62+ke()*.38]:[0,3,0,1.12]);for(let q=0;q<A;q++){let D=V[ke()*se|0],te=ke()*6.28,Q=Math.acos(2*ke()-1),$=D[3]*(.72+.32*ke()),y=Math.sin(Q)*Math.cos(te),U=Math.cos(Q),j=Math.sin(Q)*Math.sin(te),K=D[0]+y*$,H=D[1]+U*$*.86,he=D[2]+j*$,ve=.055+ke()*.05,Ue=new W(ke()-.5,ke()-.5,ke()-.5).normalize(),Fe=new W(ke()-.5,ke()-.5,ke()-.5).cross(Ue).normalize(),$e=(Ge,lt)=>m.push(K+Ue.x*Ge*ve+Fe.x*lt*ve,H+Ue.y*Ge*ve+Fe.y*lt*ve,he+Ue.z*Ge*ve+Fe.z*lt*ve);$e(-1,0),$e(0,-.6),$e(1,0),$e(-1,0),$e(1,0),$e(0,.6);let Le=Math.hypot(K,H-2.7,he)||1;for(let Ge=0;Ge<6;Ge++)M.push(K/Le,(H-2.7)/Le*.8+.35,he/Le);ue&&ke()<ue?L.setHSL(.09+ke()*.03,.22,.62+ke()*.14):L.setHSL(de-.02+(ke()-.5)*.04,.24+ke()*.12,.06+.1*ar(1.6,3.9,H)+ke()*.035);for(let Ge=0;Ge<6;Ge++)_.push(L.r,L.g,L.b)}return pe.setAttribute("position",new vt(m,3)),pe.setAttribute("normal",new vt(M,3)),pe.setAttribute("color",new vt(_,3)),pe},ie=(A,se,de=!0)=>{let ue=d(new rh({vertexColors:!0,side:gr}),.09,3.4),pe=new Gs(A,ue,se.length),m=new Zt,M=new tt;se.forEach(([_,L,O],V)=>{m.position.set(_,Ar(_,L)-.12,L),m.rotation.y=ke()*6,m.scale.set(O,O*(.92+ke()*.2),O),m.updateMatrix(),pe.setMatrixAt(V,m.matrix),M.setHSL(.2,.12,.82+ke()*.18),pe.setColorAt(V,M)}),pe.castShadow=de,pe.receiveShadow=!0,pe.frustumCulled=!1,a.add(pe)},z=t?.45:1;ie(I(5200*z,6,.24),[[-3.8,-8.5,1.7],[14.5,-9.5,1.5],[-22.5,3,1.55],[19.5,5.5,1.6],[-24,-8,1.9],[24,-5,1.9],[-8.5,-9,1.35],[20.5,14,1.45]]),ie(I(4600*z,5,.27,.62),[[-2.6,-4.4,.95],[15.4,8,1.05],[12.6,-6.4,.95]]);{let A=[],se=0;for(;A.length<(t?80:170)&&se++<4e3;){let de=-16-ke()*42,ue=(ke()-.5)*(80+-de*1.3);w(ue,de)||Ln(ue*.06+4,de*.06,3)<.46||A.push([ue,de,1.2+ke()*1.3])}ie(I(900*z,5,.26),A,!1)}{let A=(V,q,D)=>{let te=new Qa(V,q,8,2);te.translate(0,D,0);let Q=te.attributes.position;for(let $=0;$<Q.count;$++){let y=Math.atan2(Q.getZ($),Q.getX($)),U=1+.18*Math.sin(y*5+D*3);Q.setX($,Q.getX($)*U),Q.setZ($,Q.getZ($)*U)}return te},se=new Or(.09,.14,.8,5);se.translate(0,.3,0);let de=[se,A(1.05,1.6,1.25),A(.84,1.5,2.05),A(.6,1.35,2.85),A(.36,1.1,3.6)];de.forEach((V,q)=>{let D=V.attributes.position.count,te=new Float32Array(D*3),Q=V.attributes.position;for(let $=0;$<D;$++){let y=q?.55+.45*Math.min(1,Math.hypot(Q.getX($),Q.getZ($))/.9):1;te.set(q?[.08*y,.155*y,.075*y]:[.2,.13,.08],$*3)}V.setAttribute("color",new rr(te,3))});let ue=hh(de);ue.computeVertexNormals();let pe=t?500:1300,m=new Gs(ue,h({vertexColors:!0}),pe),M=new Zt,_=new tt,L=0,O=0;for(;L<pe&&O++<3e4;){let V=Math.pow(ke(),1.4),q=-24-V*105,D=(ke()-.5)*(90+V*250),te=Ar(D,q);te>27||Ln(D*.045+14,q*.045,3)<.43||(M.position.set(D,te-.1,q),M.scale.setScalar(.9+ke()*1.1),M.scale.y*=1+ke()*.5,M.rotation.y=ke()*6,M.updateMatrix(),m.setMatrixAt(L,M.matrix),_.setHSL(.2+ke()*.14,.12+ke()*.25,.6+ke()*.4),m.setColorAt(L++,_))}m.count=L,m.frustumCulled=!1,a.add(m)}let B=()=>h({color:"#cfc6b4",side:gr,roughness:.95}),C={cream:h({map:nv("#ddd8cc")}),white:h({color:"#232527",roughness:.55,metalness:.25}),stone:h({map:av("#77736c")}),oak:h({map:Un("#6f4f35")}),oakV:h({map:Un("#7a5638",1)}),red:h({map:Un("#2b2826",1),roughness:.8}),slate:h({map:Uu("#34383d"),roughness:.45,metalness:.45}),terra:h({map:Uu("#34383d"),roughness:.45,metalness:.45}),dark:h({color:"#1c1d20",metalness:.4,roughness:.5}),steel:h({color:"#9da2a9",metalness:.8,roughness:.35}),teal:h({map:Un("#262a2b",1)}),awn:B(),awn2:B(),hay:h({map:Un("#a58d57")}),leaf:h({color:"#33432a"}),rubber:h({color:"#2a2c30",roughness:.9}),mirror:h({color:"#cfe0ea",metalness:1,roughness:.12}),soil:h({color:"#3f3226"}),brass:h({color:"#c8a868",metalness:.7,roughness:.35}),bagr:h({color:"#e4dccb",roughness:.7}),glass:new qs({color:"#bfe3ee",transparent:!0,opacity:.17,roughness:.05,metalness:.6,depthWrite:!1})},T=[],x=(A,se,de,ue="#2a2f36")=>{let pe=new qs({color:ue,roughness:.25,metalness:.2,emissive:"#fff",emissiveMap:A,emissiveIntensity:0});return T.push([pe,se,de]),pe};function P(A,se=0){let de=new Map,ue=new Mi;ue.position.set(A.x,A.y,A.z),ue.rotation.y=se;let pe=(M,_,L=0,O=0,V=0,q=0,D=0,te=0)=>{M=M.index?M.toNonIndexed():M,M.applyMatrix4(new Et().compose(new W(L,O,V),new Ui().setFromEuler(new jr(q,D,te)),new W(1,1,1)));for(let Q of Object.keys(M.attributes))["position","normal","uv"].includes(Q)||M.deleteAttribute(Q);(de.get(_)||de.set(_,[]).get(_)).push(M)},m=(M,_,L,O,V=1.6)=>{let q=M.attributes.uv,D=[[O,L],[O,L],[_,O],[_,O],[_,L],[_,L]];for(let te=0;te<24;te++){let Q=D[te/4|0];q.setXY(te,q.getX(te)*Q[0]/V,q.getY(te)*Q[1]/V)}return M};return{G:ue,put:pe,box:(M,_,L,O,V,q,D,te,Q,$)=>pe(m(new ri(M,_,L),M,_,L),O,V,q,D,te,Q,$),plain:(M,_,L,O,V,q,D,te,Q,$)=>pe(new ri(M,_,L),O,V,q,D,te,Q,$),cyl:(M,_,L,O,V,q,D,te,Q,$,y=12)=>pe(new Or(M,_,L,y),O,V,q,D,te,Q,$),ball:(M,_,L,O,V,q=10)=>pe(new bi(M,q,q*.7|0),_,L,O,V),gable(M,_,L,O,V,q,D,te=0){let Q=new wn([new Me(-M/2,0),new Me(M/2,0),new Me(0,_)]),$=new xu(Q,{depth:L,bevelEnabled:!1});$.translate(0,0,-L/2);let y=$.attributes.uv;for(let U=0;U<y.count;U++)y.setXY(U,y.getX(U)/1.6,y.getY(U)/1.6);pe($,O,V,q,D,0,te,0)},roof(M,_,L,O,V,q,D,te=0,Q=.35){let $=Math.atan2(_,M/2),y=Math.hypot(M/2,_)+Q;for(let j of[-1,1]){let K=m(new ri(y,.13,L+Q*2),y,.13,L+Q*2,1.9);K.translate(y/2,0,0),K.applyMatrix4(new Et().makeRotationZ(-$)),j<0&&K.applyMatrix4(new Et().makeRotationY(Math.PI)),K.translate(0,_+.05,0),pe(K,O,V,q,D,0,te,0)}let U=new Or(.09,.09,L+Q*2,8);U.rotateX(Math.PI/2),U.translate(0,_+.12,0),pe(U,O,V,q,D,0,te,0)},win(M,_,L,O,V,q,D=0,te=1){let Q=Math.cos(D),$=Math.sin(D),y=(U,j,K,H,he,ve,Ue)=>pe(new ri(U,j,K),H,O+he*Q+Ue*$,V+ve,q-he*$+Ue*Q,0,D,0);pe(new Xa(M,_),L,O+.03*$,V,q+.03*Q,0,D,0),y(M+.2,.1,.12,C.white,0,_/2+.04,.03),y(M+.26,.11,.2,C.white,0,-_/2-.04,.06);for(let U of[-1,1])y(.09,_+.1,.12,C.white,U*(M/2+.04),0,.03);if(y(.04,_,.07,C.white,0,0,.04),y(M,.04,.07,C.white,0,_*.12,.04),te){y(M+.1,.17,.22,C.oak,0,-_/2-.18,.16);for(let U=0;U<9;U++){let j=(U/8-.5)*M;y(.13,.13,.13,C.leaf,j,-_/2-.05,.17),pe(new bi(.052,6,5),U%3?C.brass:C.bagr,O+j*Q+.23*$,V-_/2+.03+U%2*.05,q-j*$+.23*Q)}}},done(){for(let[M,_]of de){let L=hh(_),O=new Nt(L,M);O.castShadow=M!==C.glass,O.receiveShadow=!0,M===C.glass&&(O.renderOrder=3),ue.add(O)}return a.add(ue),ue}}}let N=[],G=(A,se,de,ue,pe,m=0,M=0)=>{let _=new Nt(new ri(de,ue,pe),new oa({visible:!1}));_.position.set(se.x+m,se.y+ue/2,se.z+M),_.userData={id:A,top:ue},a.add(_),N.push(_)};{let A=P(Wt,-.1),se=x(Dn(3),1,"home"),de=x(Dn(8),1,"home");A.box(5.4,.5,4.2,C.stone,-.9,.05,0),A.box(5,2.5,3.8,C.cream,-.9,1.5,0),A.gable(3.8,2,5,C.cream,-.9,2.75,0,Math.PI/2),A.roof(3.8,2,5,C.slate,-.9,2.75,0,Math.PI/2),A.box(2.1,2.5,1,C.cream,-1.9,1.5,2.2),A.gable(2.1,1.35,2.6,C.cream,-1.9,2.75,1.4),A.roof(2.1,1.35,2.6,C.slate,-1.9,2.75,1.4,0,.24),A.win(1.15,1.25,se,-1.9,1.55,2.72),A.win(.6,.65,de,-1.9,3.25,2.72,0,0),A.box(2.7,.22,1.5,C.oak,.55,.28,2.55),A.box(2.9,.1,1.7,C.slate,.55,2.72,2.6,.16);for(let m of[-.65,1.75])A.box(.13,2.3,.13,C.white,m,1.5,3.2);A.box(.95,1.95,.1,C.teal,.1,1.35,1.95),A.plain(1.15,.1,.14,C.white,.1,2.38,1.96),A.ball(.05,C.brass,.44,1.3,2.04),A.win(.85,1,de,1.15,1.6,1.93),A.box(1.1,.16,.5,C.stone,.1,.12,3.5),A.win(1.2,1.1,se,-3.42,1.6,.2,-Math.PI/2),A.box(.5,.07,.5,C.oak,1.35,.72,2.8),A.box(.5,.6,.06,C.oak,1.35,1.05,2.56,-.2);for(let m of[1.13,1.57])A.box(.05,.4,.5,C.oak,m,.53,2.8);for(let[m,M]of[[-.75,3.55],[1.9,3.5],[-3.3,2.6]]){A.cyl(.2,.15,.32,C.terra,m,.2,M),A.ball(.27,C.leaf,m,.5,M);for(let _=0;_<7;_++)A.ball(.05,_%2?C.brass:C.bagr,m+Math.cos(_)*.2,.62+_%3*.05,M+Math.sin(_)*.2,6)}for(let m=0;m<70;m++){let M=m/70;A.ball(.09+ke()*.07,C.leaf,-.72+Math.sin(M*9)*.18+(M>.7?(M-.7)*7:0),.4+Math.min(M,.7)*3.4,2.05+ke()*.15,5),m%3===0&&A.ball(.055,C.bagr,-.7+Math.sin(M*9)*.2+(M>.7?(M-.7)*7:0),.45+Math.min(M,.7)*3.4,2.24,5)}A.box(.75,2.6,.75,C.stone,-2.7,4.3,-.5),A.box(.9,.16,.9,C.stone,-2.7,5.6,-.5),A.cyl(.13,.16,.35,C.terra,-2.7,5.85,-.5);let ue=4,pe=x(si(256,128,(m,M,_)=>{let L=m.createLinearGradient(0,0,0,_);L.addColorStop(0,"#fff2cf"),L.addColorStop(1,"#e8b06a"),m.fillStyle=L,m.fillRect(0,0,M,_);for(let O=0;O<9;O++)m.fillStyle="rgba(120,70,30,.22)",m.fillRect(O*30,0,2,_)}),.8,"gym","#b98f5e");A.box(4.4,.4,4,C.stone,ue,.05,.2),A.plain(4.1,.06,3.7,C.rubber,ue,.29,.2),A.plain(4,2.5,.1,pe,ue,1.55,-1.6),A.plain(1.5,1.7,.05,C.mirror,ue-.9,1.45,-1.52),A.box(4.7,.16,4.3,C.oak,ue,2.95,.2,.05),A.box(4.7,.05,4.3,C.dark,ue,3.06,.2,.05);for(let m of[-2.1,-.7,.7,2.1])A.plain(.09,2.7,.09,C.dark,ue+m,1.6,2.15);A.plain(4.3,.09,.09,C.dark,ue,.38,2.15),A.plain(4.3,.09,.09,C.dark,ue,2.86,2.15);for(let m of[-1.65,.3])A.plain(.09,2.7,.09,C.dark,ue+2.1,1.6,m);A.plain(4.2,2.5,.02,C.glass,ue,1.6,2.13),A.plain(.02,2.5,3.7,C.glass,ue+2.1,1.6,.25),A.plain(.6,.14,1.45,C.dark,ue+1.35,.42,.7),A.plain(.46,.02,1.3,C.rubber,ue+1.35,.5,.7);for(let m of[-.28,.28])A.plain(.05,1,.05,C.steel,ue+1.35+m,.95,.12,-.12);A.plain(.62,.34,.06,C.dark,ue+1.35,1.45,.02,-.4);for(let m of[-.6,.6])A.plain(.09,2,.09,C.bagr,ue-.95+m,1.3,-.9),A.plain(.09,.07,.9,C.bagr,ue-.95+m,.34,-.6);A.plain(1.3,.08,.08,C.bagr,ue-.95,2.28,-.9),A.cyl(.025,.025,2.1,C.steel,ue-.95,1.55,-.78,0,0,Math.PI/2);for(let m of[-.92,.92])for(let M of[0,.07])A.cyl(.24-M,.24-M,.05,C.dark,ue-.95+m+Math.sign(m)*M,1.55,-.78,0,0,Math.PI/2,18);A.plain(.38,.1,1.15,C.bagr,ue-.9,.72,.45);for(let m of[0,.9])A.plain(.3,.35,.07,C.dark,ue-.9,.5,m);A.plain(1.3,.06,.35,C.dark,ue+1,.75,-1.3),A.plain(1.3,.06,.35,C.dark,ue+1,1.1,-1.3);for(let m=0;m<2;m++)for(let M=0;M<5;M++){let _=ue+.5+M*.25;A.cyl(.03,.03,.2,C.steel,_,.85+m*.35,-1.3,Math.PI/2);for(let L of[-.09,.09])A.cyl(.075,.075,.07,C.dark,_,.85+m*.35,-1.3+L,Math.PI/2,0,0,6)}A.ball(.32,C.teal,ue-1.6,.64,1.5,16),A.cyl(.17,.17,1,C.bagr,ue+.25,1.65,-.4,0,0,0,16),A.cyl(.012,.012,.7,C.steel,ue+.25,2.5,-.4),A.plain(.6,.03,1.4,C.teal,ue+.25,.34,1.1),A.done(),G("house",Wt,9.8,5.4,5.4,.9,0)}{let A=P(Jt,.22),se=x(Dn(21,256,256,0),.85,"farm");A.box(5.4,.4,4.6,C.stone,0,.05,-.6),A.box(5,2.4,4.2,C.red,0,1.4,-.6);{let pe=new wn([[-2.5,0],[2.5,0],[1.75,1.25],[0,2.1],[-1.75,1.25]].map(_=>new Me(..._))),m=new xu(pe,{depth:4.2,bevelEnabled:!1});m.translate(0,0,-2.1);let M=m.attributes.uv;for(let _=0;_<M.count;_++)M.setXY(_,M.getX(_)/1.6,M.getY(_)/1.6);A.put(m,C.red,0,2.6,-.6);for(let _ of[-1,1]){let L=Math.atan2(1.25,.75),O=Math.atan2(.85,1.75);A.box(1.7,.12,4.9,C.slate,_*2.2,3.15,-.6,0,0,-_*L),A.box(2.05,.12,4.9,C.slate,_*.9,4.36,-.6,0,0,-_*O)}}A.plain(1.9,2.1,.04,se,0,1.3,1.52);for(let pe of[-1,1]){A.plain(.12,2.2,.12,C.white,pe*1,1.35,1.56),A.box(1.05,2.05,.09,C.red,pe*1.62,1.3,1.66);for(let m of[.85,-.85])A.plain(.09,1.5,.04,C.white,pe*1.62,1.3,1.73,0,0,m*pe);A.plain(1.05,.1,.05,C.white,pe*1.62,2.28,1.73),A.plain(1.05,.1,.05,C.white,pe*1.62,.32,1.73),A.plain(.14,2.5,.14,C.white,pe*2.5,1.45,1.52)}A.plain(2.2,.12,.12,C.white,0,2.42,1.56),A.plain(.95,.95,.05,se,0,3.55,1.52);for(let pe of[.785,-.785])A.plain(.07,1.25,.05,C.white,0,3.55,1.56,0,0,pe);A.plain(1.1,.09,.08,C.white,0,4.05,1.56),A.plain(1.1,.09,.08,C.white,0,3.05,1.56),A.cyl(.95,.95,4.4,C.stone,-3.6,2.3,-1.2,0,0,0,20),A.put(new bi(.98,20,10,0,6.3,0,1.57),C.steel,-3.6,4.5,-1.2);for(let[pe,m,M,_]of[[3.3,.45,1.6,.3],[4.1,.45,1.2,-.2],[3.7,1.2,1.4,.1],[3.2,.45,.3,1.2]])A.cyl(.44,.44,.75,C.hay,pe,m,M,Math.PI/2,0,_,16);for(let[pe,m]of[[-1.7,2.4],[-2.1,2.6]])A.cyl(.15,.17,.42,C.steel,pe,.35,m),A.cyl(.08,.14,.14,C.steel,pe,.63,m),A.cyl(.1,.1,.06,C.steel,pe,.72,m);A.plain(.03,.7,.03,C.dark,0,5.05,1.2),A.plain(.5,.03,.03,C.dark,0,5.2,1.2),A.plain(.03,.12,.12,C.brass,.25,5.2,1.2),A.box(1.6,.36,.5,C.oak,3.1,.25,4.6),A.plain(1.45,.04,.38,C.mirror,3.1,.4,4.6),A.done(),G("farm",Jt,8,5.2,6,0,0);let de=P({x:0,y:0,z:0}),ue=[[-20.5,5],[-21,9.4],[-18,12.2],[-12.6,12.4],[-8.2,11.3],[-6.6,9.2]];for(let pe=0;pe<ue.length-1;pe++){let[m,M]=[ue[pe],ue[pe+1]],_=Math.round(Math.hypot(M[0]-m[0],M[1]-m[1])/1.5);for(let L=0;L<_;L++){let O=$=>{let y=m[0]+(M[0]-m[0])*$,U=m[1]+(M[1]-m[1])*$;return[y,Ar(y,U),U]},V=O(L/_),q=O((L+1)/_),D=Math.hypot(q[0]-V[0],q[1]-V[1],q[2]-V[2]),te=-Math.atan2(q[2]-V[2],q[0]-V[0]),Q=Math.asin((q[1]-V[1])/D);de.plain(.13,1.15,.13,C.white,V[0],V[1]+.5,V[2]);for(let $ of[.45,.85])de.plain(D,.09,.05,C.white,(V[0]+q[0])/2,(V[1]+q[1])/2+$,(V[2]+q[2])/2,0,te,Q)}}de.done()}let J=()=>{let A=[];for(let se=0;se<=34;se++){let de=se/34*2-1;A.push(new Me(Math.max(.001,.43*Math.pow(1-Math.pow(Math.abs(de),3.4),.5)*(1+.05*Math.cos(de*5))),de*.86))}return new og(A,36)},ee=[];function X(A){let se=A%3===1,de=A%4===3,ue=A*7.3,pe=new Mi,m=se?[.84,.76,.64]:[.94,.92,.88],M=se?[.3,.19,.12]:[.05,.045,.045],_=[.86,.55,.5],L=[.09,.07,.06],O=(U,j,K,H,he,ve=0,Ue=0,Fe=0,$e=[1,1,1])=>{U=U.index?U.toNonIndexed():U,U.applyMatrix4(new Et().compose(new W(K,H,he),new Ui().setFromEuler(new jr(ve,Ue,Fe)),new W(...$e)));let Le=U.attributes.position,Ge=new Float32Array(Le.count*3);for(let lt=0;lt<Le.count;lt++){let St=Fr(Le.getX(lt)*2.1+ue+20,Le.getY(lt)*1.9+ue+Math.sign(Le.getZ(lt))*(Math.abs(Le.getZ(lt))>.03?7:0)*0+Le.getZ(lt)*1.5);Ge.set(j==="p"?_:j==="h"?L:j==="w"?m:j==="d"?M:j==="o"?[.86,.8,.66]:St>.5?M:m,lt*3)}return U.setAttribute("color",new rr(Ge,3)),U.deleteAttribute("uv"),U},V=U=>{let j=new Nt(hh(U),ae);return j.castShadow=!0,j},q=(U,j=22,K=16)=>new bi(U,j,K),D=(U,j)=>[O(new Or(.1,.062,.5,8),"x",U,.62,j),O(new Or(.06,.055,.34,8),"w",U,.28,j),O(new Or(.068,.08,.1,8),"h",U,.07,j)];pe.add(V([O(J(),"x",0,1.08,0,0,0,Math.PI/2),O(q(.4),"x",-.5,1.16,0,0,0,0,[1,.98,.95]),O(q(.38),"x",.5,1.12,0),O(q(.36),"w",0,.9,0,0,0,0,[1.7,.75,.95]),O(q(.17),"p",-.36,.7,0,0,0,0,[1.1,.8,1]),...D(.52,.2),...D(.5,-.2),...D(-.56,.21),...D(-.54,-.21)]));let te=new Mi;te.position.set(.62,1.2,0),te.add(V([O(new Or(.15,.3,.62,18,8),"x",.2,.2,0,0,0,-.82),...[O(q(.19),"d",.1,0,0,0,0,-.35,[1.25,.95,.86]),O(q(.13),"w",.2,.04,0,0,0,-.5,[1.3,.7,.55]),O(q(.13),"p",.36,-.13,0,0,0,-.4,[1,.85,1.05]),O(q(.09),"d",.02,.06,.22,0,.4,0,[.6,.55,1.35]),O(q(.09),"d",.02,.06,-.22,0,-.4,0,[.6,.55,1.35]),O(new Qa(.032,.18,7),"o",.02,.2,.1,.45),O(new Qa(.032,.18,7),"o",.02,.2,-.1,-.45),O(q(.026,8,6),"h",.2,.06,.135),O(q(.026,8,6),"h",.2,.06,-.135),O(q(.018,6,5),"h",.475,-.12,.05),O(q(.018,6,5),"h",.475,-.12,-.05)].map(U=>U.translate(.42,.4,0))])),pe.add(te);let Q=new Mi;Q.position.set(-.9,1.34,0),Q.add(V([O(new Or(.022,.018,.75,6),"x",-.04,-.36,0),O(q(.06,8,6),"d",-.04,-.78,0,0,0,0,[1,1.7,1])])),pe.add(Q);let $=new Nt(new Or(.03,.06,.09,10),C.brass);$.position.set(.4,.1,0),te.add($);let y=[[-12.6,8.7,.4],[-16.2,9.6,2.7],[-9.6,9.3,-2.5],[-14.6,10.7,.2],[-18.4,7.3,1.2],[-11.2,10.9,3.4],[-17.4,10.9,-.6],[-19.3,9.3,2]][A];return pe.position.set(y[0],Ar(y[0],y[1]),y[1]),pe.rotation.y=y[2],pe.scale.setScalar(de?.68:1.04),pe.userData={head:te,tail:Q,p:ke()*9,up:0,base:pe.scale.x,home:y},a.add(pe),ee.push(pe),pe}let ae=h({vertexColors:!0,roughness:.75});for(let A=0;A<8;A++)X(A);let Y=[];for(let A=0;A<4;A++){let se=new Mi,de=h({color:["#f3ece0","#b4602c","#3a2a22","#d9b98a"][A]}),ue=new Nt(new bi(.13,12,10),de);ue.scale.set(1.25,1,.9),ue.position.y=.24;let pe=new Nt(new bi(.065,10,8),de);pe.position.set(.15,.38,0);let m=new Nt(new bi(.03,6,5),C.bagr);m.position.set(.15,.45,0);let M=new Nt(new Qa(.02,.06,5),C.brass);M.rotation.z=-1.57,M.position.set(.23,.38,0);let _=new Nt(new Qa(.08,.22,7),de);_.rotation.z=.9,_.position.set(-.17,.34,0),se.add(ue,pe,m,M,_),se.children.forEach(V=>V.castShadow=!0);let L=-11.6+A*.75,O=6.1+Math.sin(A*2)*.5;se.position.set(L,Ar(L,O),O),se.userData={x:L,z:O,p:A*2.1},a.add(se),Y.push(se)}let xe=A=>si(1024,160,(se,de,ue)=>{se.fillStyle="#17191b",se.fillRect(0,0,de,ue),se.fillStyle="#ffe9c4";try{se.letterSpacing="10px"}catch{}se.textAlign="center",se.textBaseline="middle";let pe=74;do se.font=`500 ${pe}px Figtree,"Helvetica Neue",Arial,sans-serif`,pe-=4;while(se.measureText(A).width>de-90&&pe>30);se.fillText(A,de/2,ue/2+4)}),ge=new qs({roughness:.5,emissive:"#fff",emissiveIntensity:0});T.push([ge,.75,"cafe"]);let Te=A=>{ge.map=ge.emissiveMap=xe(A),ge.needsUpdate=!0};Te(r);let Pe=[];{let A=P(Kt,-.32),se=x(sv(),1.05,"cafe"),de=x(Dn(14),1,"cafe");A.box(6.2,.4,4.4,C.stone,0,.05,-.6),A.box(5.8,3.25,4,C.cream,0,1.8,-.6),A.gable(4,2,5.8,C.cream,0,3.42,-.6,Math.PI/2),A.roof(4,2,5.8,C.terra,0,3.42,-.6,Math.PI/2),A.gable(2.3,1.5,1.6,C.cream,0,3.42,.7),A.roof(2.3,1.5,1.7,C.terra,0,3.42,.75,0,.22),A.win(.8,.85,de,0,4.15,1.52),A.box(5.9,.75,.12,C.teal,0,.58,1.44),A.plain(2.05,1.35,.04,se,-1.75,1.6,1.44),A.plain(2.05,1.35,.04,se,1.75,1.6,1.44);for(let _ of[-2.8,-.7,.7,2.8])A.plain(.12,1.5,.12,C.teal,_,1.65,1.48);for(let _ of[-1.75,1.75])A.plain(2.2,.1,.14,C.teal,_,2.34,1.48),A.plain(2.3,.09,.28,C.oak,_,.92,1.54),A.plain(.04,1.35,.06,C.teal,_,1.6,1.48);A.box(1.1,2,.1,C.oakV,0,1.2,1.46),A.plain(.7,1,.03,de,0,1.55,1.52),A.ball(.045,C.brass,.42,1.15,1.55),A.plain(1.4,.12,.7,C.stone,0,.12,1.95),A.plain(4.4,.66,.09,ge,0,2.98,1.6);for(let _ of[-1.75,1.75]){let L=new ri(2.5,.04,1.15);A.put(L,(_<0,C.awn),_,2.32,1.98,.42);let O=new Xa(2.5,.2,20,1),V=O.attributes.position;for(let q=0;q<V.count;q++)V.getY(q)<0&&V.setY(q,-.09);A.put(O,C.awn,_,2.02,2.5)}A.box(.8,1.9,.8,C.stone,2.1,5.1,-.9),A.box(.95,.14,.95,C.stone,2.1,6.1,-.9),A.win(1,1.1,de,-2.92,1.6,-.5,-Math.PI/2),A.box(6.6,.12,3.6,C.oak,.2,.1,4);for(let[_,L,O]of[[-2.1,4.4,0],[.4,4.9,1],[2.5,4.2,2]]){A.cyl(.48,.48,.05,C.white,_,.9,L,0,0,0,24),A.cyl(.04,.04,.75,C.dark,_,.52,L),A.cyl(.24,.27,.04,C.dark,_,.18,L,0,0,0,18);for(let V=0;V<2;V++){let q=O+V*Math.PI+.4,D=_+Math.cos(q)*.78,te=L+Math.sin(q)*.78;A.cyl(.2,.2,.05,C.oak,D,.6,te,0,0,0,14);for(let Q=0;Q<4;Q++)A.cyl(.018,.018,.46,C.dark,D+Math.cos(Q*1.57)*.14,.37,te+Math.sin(Q*1.57)*.14);A.box(.36,.42,.04,C.oak,D+Math.cos(q)*.19,.86,te+Math.sin(q)*.19,0,-q+Math.PI/2)}if(A.cyl(.045,.035,.08,C.bagr,_+.15,.97,L),A.cyl(.045,.035,.08,C.brass,_-.17,.97,L+.1),A.cyl(.11,.11,.02,C.white,_,.94,L-.16),A.ball(.07,C.hay,_,.98,L-.16),O!==1){A.cyl(.03,.03,1.75,C.oak,_,1.72,L);let V=new Qa(1.02,.42,8,1,!0),q=V.attributes.uv;for(let D=0;D<q.count;D++)q.setX(D,q.getX(D)*2);A.put(V,O?C.awn:C.awn2,_,2.55,L)}}A.box(.6,.95,.05,C.oak,-3.3,.62,2.7,-.18,.3),A.plain(.5,.8,.02,C.dark,-3.29,.64,2.74,-.18,.3);for(let _ of[-2.95,3.35]){A.box(.5,.5,.5,C.oak,_,.35,2.05),A.ball(.36,C.leaf,_,.85,2.05,12);for(let L=0;L<9;L++)A.ball(.05,C.brass,_+Math.cos(L*2.4)*.3,.85+Math.sin(L*1.7)*.24,2.05+Math.sin(L*2.4)*.3,6)}for(let[_,L]of[[-3,5.6],[3.4,5.6],[-3,2.3],[3.4,2.3]])A.cyl(.045,.055,3,C.oak,_,1.6,L);let ue=A.done();G("cafe",Kt,7.6,5.6,8,0,1);let pe=[],m=(_,L,O)=>{for(let V=0;V<=O;V++){let q=V/O;pe.push(_[0]+(L[0]-_[0])*q,_[1]+(L[1]-_[1])*q-Math.sin(q*Math.PI)*.45,_[2]+(L[2]-_[2])*q)}};m([-3,3.1,5.6],[3.4,3.1,5.6],15),m([-3,3.1,2.3],[-3,3.1,5.6],8),m([3.4,3.1,2.3],[3.4,3.1,5.6],8),m([-3,3.1,5.6],[3.4,3.1,2.3],16),m([-3,3.1,2.3],[3.4,3.1,5.6],16);let M=new Gt;M.setAttribute("position",new vt(pe,3));for(let[_,L]of[[.5,.9],[.13,1]]){let O=new Yl({map:s,color:_<.2?"#fff3cf":"#ffb95a",size:_,transparent:!0,depthWrite:!1,blending:Qi}),V=new du(M,O);V.userData.o=L,ue.add(V),Pe.push(V)}}let ne=[],oe=By({S:a,M:C,kit:P,std:h,litMat:x,room:Dn,height:Ar,rnd:ke,spr:c,sway:d,plant:ie,crown:I,small:t,lane:Lu,mainPath:Nu,off:In,near:kr,HOUSE:Wt,FARM:Jt,CAFE:Kt,su:u,tex:si,smokes:ne,puff:o,sm:ar,vn:Fr}),Ae=[];{let A=P({x:0,y:0,z:0});for(let se=10;se<146;se+=t?20:14){let de=uh[se],ue=uh[se+1],pe=Math.atan2(ue.z-de.z,ue.x-de.x)+1.57,m=se%28<14?1:-1,M=de.x+Math.cos(pe)*1.45*m,_=de.z+Math.sin(pe)*1.45*m,L=Ar(M,_);A.cyl(.03,.045,1,C.dark,M,L+.5,_),A.plain(.17,.03,.17,C.dark,M,L+1.22,_);let O=new Nt(new ri(.11,.17,.11),new oa({color:"#ffd9a0"}));O.position.set(M,L+1.1,_);let V=c("#ffae52",2.3);V.position.copy(O.position),a.add(O,V),Ae.push([O,V,se])}A.done()}let Ne=(A,se,de,ue,pe)=>{let m=new Nt(new Xa(ue,pe),new oa({map:s,color:"#ff9f45",blending:Qi,transparent:!0,opacity:0,depthWrite:!1}));return m.rotation.x=-Math.PI/2,m.position.set(A.x+se,A.y+.36,A.z+de),a.add(m),m},be=[[Ne(Wt,.6,3.6,11,6),"home"],[Ne(Kt,0,4,10,7),"cafe"],[Ne(Jt,.6,3.2,7,5),"farm"]],Xe=[[Wt,-.8,1.8,3,9,"home"],[Wt,4.4,1.7,3,8,"gym"],[Kt,0,1.9,3,11,"cafe"],[Jt,.4,1.7,3,7,"farm"]].map(([A,se,de,ue,pe,m])=>{let M=c("#ffa040",pe);return M.position.set(A.x+se,A.y+de,A.z+ue),a.add(M),[M,m]});for(let[A,se,de,ue,pe]of[[Wt,-2.65,6,-.77,"home"],[Kt,2.27,6.3,-.2,"cafe"]])for(let m=0;m<(t?7:11);m++){let M=c("#fff",1,0,o,!1);M.userData={b:[A.x+se,A.y+de,A.z+ue],p:m/(t?7:11),g:pe},a.add(M),ne.push(M)}let Qe=[];{let A=new Gt;A.setAttribute("position",new vt([0,0,0,-.55,.1,.12,-.1,0,.22,0,0,0,.1,0,.22,.55,.1,.12],3));for(let se=0;se<7;se++){let de=new Nt(A.clone(),new oa({color:"#2a2f3a",side:gr}));a.add(de),Qe.push(de)}}let et=t?50:110,me=new Float32Array(et*3),we=[];for(let A=0;A<et;A++){let se=(ke()-.5)*44,de=22-ke()*30;we.push([se,Ar(se,de)+.5+ke()*1.8,de,ke()*6])}let k=new Gt;k.setAttribute("position",new rr(me,3));let De=new du(k,new Yl({map:s,color:"#e2ff7a",size:.34,transparent:!0,depthWrite:!1,blending:Qi}));De.frustumCulled=!1,a.add(De);let Ee=[];for(let A=0;A<8;A++){let se=c("#fff",1,.1,s,!1);se.scale.set(62+A*9,8+A*1.4,1),se.position.set(-58+A*17,6+A%3*2,-34-A*9),a.add(se),Ee.push(se)}let qe=new Sr(4,4,{type:Hr,samples:4}),Se=new Xg(i,qe);Se.addPass(new qg(a,n));let rt=new lh(new Me(4,4),.4,.6,.9);Se.addPass(rt),Se.addPass(new $g);let Be=new Tu({uniforms:{tDiffuse:{value:null},n:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float n;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,mix(.86,.92,n));c=mix(c,c*c*(3.-2.*c),.3);l=dot(c,vec3(.3,.59,.11));c+=mix(vec3(-.012,.004,.02),vec3(.03,.012,-.022),smoothstep(.1,.75,l))*(1.-n*.4);vec2 p=u-.5;c*=1.-dot(p,p)*.45;gl_FragColor=vec4(c,1.);}"});Se.addPass(Be);let Ye=new Qg;Se.addPass(Ye);let F=(A,se,de,ue)=>[A.x+se,A.y+de,A.z+ue],E={home:[[[-3.4,9,39.5],[-3.7,4.3,-4]],[[-1.8,12.8,60],[-2.1,4.2,-4]]],plan:[[F(Kt,-6.5,2.5,11.5),F(Kt,-1.6,1.9,0)],[F(Kt,-5,3.4,16),F(Kt,-.2,2.2,0)]],me:[[F(Wt,7.4,2.3,11),F(Wt,1.4,1.7,0)],[F(Wt,6.6,3,15.5),F(Wt,2.6,1.9,0)]],house:[[F(Jt,8.4,2.3,14.5),F(Jt,.6,1.6,2.4)],[F(Jt,6.5,3.6,20),F(Jt,.4,1.9,2.4)]],money:[[[-23,14.5,27],[4,4,-7]],[[-20,18,38],[1,5.5,-6]]],dreams:[[[17,11.5,27],[-3,3.6,-3]],[[15,15,42],[-1.5,5,-3]]]},re={home:.4,gym:.4,cafe:.5,farm:.5,cows:3},ce={home:0,gym:0,cafe:0,farm:0},ye=12,le=0,ze=0,Oe=0,Ze=0,ot=0,Re=0,We=-9,dt=1,nt=1,je="home",it=null,ct=null,bt=0,Z=0;function Ce(){let A=Gy(ye);le=Iu(ye),u.top.value.copy(A[1]),u.mid.value.copy(A[2]),u.hor.value.copy(A[3]),u.night.value=le;let se=(ye-6)/12*Math.PI,de=ye>5&&ye<19;u.sun.value.set(-Math.cos(se)*.6,Math.sin(se)*.8+.06,-.75).normalize(),u.sunC.value.copy(A[4]);let ue=Math.min(1,Math.max(0,(ye+6)%24/12));u.moon.value.set((t?0:.2)+.2*ue,.27+.05*Math.sin(ue*Math.PI),-1).normalize(),f.color.copy(A[4]),f.intensity=A[5];let pe=de?new W(-Math.cos(se)*.95-.12,Math.max(.3,Math.sin(se)*.56),.6):new W(.5,.8,.5);f.position.copy(pe.multiplyScalar(70)).add(f.target.position),b.color.copy(A[6]),b.groundColor.copy(A[7]),b.intensity=A[8],a.fog.color.copy(A[3]).lerp(A[2],.5),i.toneMappingExposure=.98+.14*le,rt.strength=.2+.2*le,rt.threshold=.88-.06*le,Be.uniforms.n.value=le,Ye.u.n.value=le,Ee.forEach(m=>{m.material.color.copy(A[3]).lerp(A[6],.4),m.material.opacity=.1+.14*(1-Math.min(1,Math.abs(ye-6.4)/2.2))-.04*le}),Qe.forEach(m=>m.visible=le<.6),Math.abs(ye-We)>.08&&(We=ye,i.shadowMap.needsUpdate=!0)}let fe=new W;function _e(){let A=dt/nt<.95?1:0;return E[je][A]}function Ve(A){ze+=A;let se=1-Math.exp(-A*2.6);l.value=u.t.value=ze;for(let m in ce)ce[m]+=((re[m]??0)-ce[m])*se;for(let[m,M,_]of T)m.emissiveIntensity=M*(.05+ce[_]*(.28+.62*le));for(let[m,M]of be)m.material.opacity=ce[M]*.34*le;for(let[m,M]of Xe)m.material.opacity=ce[M]*.13*le;if(S.forEach((m,M)=>m.intensity=le*10*ce[["gym","cafe","farm"][M]]),Ae.forEach(([m,M,_])=>{m.material.color.set("#ffd9a0").multiplyScalar(.55+1.2*le),M.material.opacity=le*(.42+.05*Math.sin(ze*3+_))}),Pe.forEach(m=>m.material.opacity=m.userData.o*ce.cafe*(.12+.88*le)),ee.forEach((m,M)=>{let _=m.userData;if(_.up+=((M<re.cows?1:0)-_.up)*se,m.visible=_.up>.02,!m.visible)return;m.scale.setScalar(_.base*_.up);let L=Math.sin(ze*.17+_.p*2),O=ar(-.1,.35,L);_.head.rotation.z=-1.42*O+Math.sin(ze*(O>.5?2.4:.6)+_.p)*.05,_.head.rotation.y=(1-O)*Math.sin(ze*.3+_.p)*.35,_.tail.rotation.x=Math.sin(ze*2.1+_.p)*(.2+.3*Math.max(0,Math.sin(ze*.5+_.p)));let V=ze*.03+_.p,q=_.home[0]+Math.sin(V)*.7,D=_.home[1]+Math.cos(V*1.3)*.45;m.position.set(q,Ar(q,D),D),m.rotation.y=_.home[2]+Math.sin(V*.8)*.35}),Y.forEach(m=>{let M=m.userData,_=ze*.25+M.p,L=M.x+Math.sin(_)*.6,O=M.z+Math.sin(_*1.7)*.35;m.position.set(L,Ar(L,O),O),m.rotation.y=-_,m.children[1].position.y=.38-.2*Math.max(0,Math.sin(ze*3+M.p*3))*(Math.sin(_*3)>0?1:0)}),ne.forEach(m=>{let M=m.userData,_=(ze*.055+M.p)%1;m.position.set(M.b[0]+_*_*2.6+Math.sin(ze*.6+M.p*9)*.15*_,M.b[1]+_*4,M.b[2]-_*.4);let L=.5+_*2.4;m.scale.set(L,L,1),m.material.opacity=Math.sin(Math.min(1,_*5)*1.57)*(1-_)*.62*ce[M.g],m.material.color.copy(b.color).lerp(Ie,.35)}),Qe.forEach((m,M)=>{let _=ze*.045+M*.028,L=_*.35%1*170-85,O=Math.sin(ze*7+M*2)*.16;m.position.set(L+M%3*2.4,21+Math.sin(_*5+M)*1.6+M*.5,-42-M*1.8),m.rotation.y=-1.57;let V=m.geometry.attributes.position;V.setY(1,.1+O),V.setY(5,.1+O),V.needsUpdate=!0,m.scale.setScalar(1.25)}),oe.tick(ze,le),le>.03){for(let m=0;m<et;m++){let M=we[m];me[m*3]=M[0]+Math.sin(ze*.4+M[3]*3)*.9,me[m*3+1]=M[1]+Math.sin(ze*.7+M[3])*.45,me[m*3+2]=M[2]+Math.cos(ze*.33+M[3]*2)*.7}k.attributes.position.needsUpdate=!0}De.material.opacity=le*(.5+.25*Math.sin(ze*1.4));let de=_e();it||(it=new W(...de[0]),ct=new W(...de[1]));let ue=1-Math.exp(-A*1.9);it.lerp(fe.set(...de[0]),ue),ct.lerp(fe.set(...de[1]),ue),bt+=(Z-bt)*ue,ot+=(Oe-ot)*se*.7,Re+=(Ze-Re)*se*.7;let pe=it.distanceTo(ct);n.position.set(it.x+ot*pe*.045+Math.sin(ze*.12)*pe*.007,Math.max(it.y-Re*pe*.02+bt*2.2,Ar(it.x,it.z)+1.1),it.z),n.lookAt(ct.x,ct.y+bt*.6,ct.z),Se.render(A)}let Ie=new tt("#fff"),gt=new kg,Lt=.1;function Ft(){n.aspect=dt/nt,n.fov=dt/nt<.7?je==="home"?58:50:dt/nt<1.2?46:40,n.setViewOffset(dt,nt,0,nt*Lt,dt,nt),n.updateProjectionMatrix()}return{resize(A,se,de){dt=A,nt=se,Ft(),i.setPixelRatio(de),i.setSize(A,se,!1),Se.setPixelRatio(de),Se.setSize(A,se),Ye.css(A,se)},soft:(A,se)=>Ye.set(A,se),frame:Ve,setHour(A){ye=A,Ce()},setState(A){Object.assign(re,A),i.shadowMap.needsUpdate=!0},setSign:Te,thin(){R.count=Math.round(R.count*.6)},pointer(A,se){Oe=A,Ze=se},scroll(A){Z=A},go(A,se){let de=E[A]&&A!==je;E[A]&&(je=A),se!=null&&(Lt=se),(de||se!=null)&&Ft()},pick(A,se){return gt.setFromCamera({x:A*2-1,y:1-se*2},n),gt.intersectObjects(N)[0]?.object.userData.id||null},where(A){let se=N.find(ue=>ue.userData.id===A),de=se.position.clone();return de.y+=se.userData.top/2,de.project(n),[(de.x+1)/2,(1-de.y)/2]},settle(){Object.assign(ce,{home:re.home,gym:re.gym,cafe:re.cafe,farm:re.farm}),ee.forEach((se,de)=>se.userData.up=de<re.cows?1:0);let A=_e();it=new W(...A[0]),ct=new W(...A[1]),bt=Z,i.shadowMap.needsUpdate=!0,ze+=20},info:()=>i.info.render}}var Nn,Fr,Ln,rv,ch,ke,ar,tn,Wt,Jt,Kt,Ru,Pu,Nu,uh,iv,Lu,In,kr,Zs,$s,Iu,dh,Js,Un,av,Uu,nv,Dn,sv,ov,lv,jy=mr(()=>{ni(),Iy(),Uy(),Oy(),Gg(),ky(),zy(),Hy(),Vy(),Nn=(e,t)=>{let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296},Fr=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,n=t-i,s=a*a*(3-2*a),o=n*n*(3-2*n);return(Nn(r,i)*(1-s)+Nn(r+1,i)*s)*(1-o)+(Nn(r,i+1)*(1-s)+Nn(r+1,i+1)*s)*o},Ln=(e,t,r=4)=>{let i=0,a=.5;for(let n=0;n<r;n++)i+=a*Fr(e,t),e=e*2.03+17,t=t*2.03+9,a*=.5;return i},rv=(e,t,r=6)=>{let i=0,a=.55,n=1;for(let s=0;s<r;s++){let o=1-Math.abs(Fr(e,t)*2-1);o*=o*n,n=Math.min(1,o*1.8),i+=a*o,e=e*2.07+31,t=t*2.07+11,a*=.48}return i},ch=11,ke=()=>(ch=ch*16807%2147483647,ch/2147483647),ar=(e,t,r)=>(r=Math.min(1,Math.max(0,(r-e)/(t-e))),r*r*(3-2*r)),tn=(e,t,r,i,a,n=a)=>Math.exp(-((e-r)**2/(a*a)+(t-i)**2/(n*n))),Wt={x:4.5,z:-9,r:7.2},Jt={x:-14.5,z:2,r:7},Kt={x:9.6,z:8.6,r:5.8},Ru=(e,t)=>9.2*tn(e,t,6,-15,19,15)+5*tn(e,t,-30,-20,18)+7*tn(e,t,37,-14,17)+1.6*tn(e,t,-15,2,14)+1.5*tn(e,t,13,8,11)-1.5*tn(e,t,-2,12,9)+(Ln(e*.07,t*.07,3)-.45)*2.2+ar(-42,-140,t)*(6+50*rv(e*.0125+3,t*.0125+8.4))+ar(-22,-50,t)*Ln(e*.04,t*.04)*9,Pu=[Wt,Jt,Kt,...Pn.map(e=>({x:e[0],z:e[1],r:e[2]}))];for(let e of Pu)e.y=Ru(e.x,e.z);Nu=new eh([[1.5,34],[1.2,24],[3.6,17.6],[6.2,15],[3,12],[-1.8,8.8],[-6.5,7.2],[-9.6,6.6],[-5.2,4.2],[-.5,.5],[2.4,-2.6],[4.5,-4.6]].map(e=>new W(e[0],0,e[1]))),uh=Nu.getSpacedPoints(150),iv=Kg.flatMap(e=>new eh(e.map(t=>new W(t[0],0,t[1]))).getSpacedPoints(60)),Lu=[...uh,...iv],In=(e,t)=>{let r=99;for(let i of Lu){let a=(i.x-e)**2+(i.z-t)**2;a<r&&(r=a)}return Math.sqrt(r)},kr=(e,t,r,i,a)=>Math.abs(e-r.x)<i&&Math.abs(t-r.z)<a,Zs=["#46532b","#646b38","#7f7a49","#333f21"].map(e=>new tt(e)),$s=[[0,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95],[4.6,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95],[5.9,"#2c3f78","#b98094","#ffc08a","#ffb488",2.1,"#9a94c4","#3c3a28",1.15],[7.4,"#3577bf","#9cc6e4","#ffe9c6","#ffdfae",3.3,"#b2d2ee","#56603a",1.35],[12,"#1c62b4","#6db0e4","#d9eef6","#fff3dc",3.9,"#bcdcf6","#66703f",1.5],[16.2,"#2a6ab4","#90c0e2","#ffe9bf","#ffd99a",3.6,"#b2d0ec","#625c38",1.35],[17.9,"#3f4180","#cf8a86","#ffc582","#ffbd84",2.9,"#b9a6cc","#54483a",1.35],[19,"#151238","#54347a","#dc7a66","#b79aff",1.15,"#6f5fae","#1f1a24",1],[20.2,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95],[24,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95]].map(e=>e.map(t=>typeof t=="string"?new tt(t):t)),Iu=e=>e<12?1-ar(5,6.8,e):ar(17.6,19.3,e),dh=(e,t)=>"#"+new tt(e).multiplyScalar(t).getHexString(),Js=(e,t,r,i,a)=>{for(let n=0;n<i;n++)e.fillStyle=ke()>.5?`rgba(255,255,255,${ke()*a})`:`rgba(0,0,0,${ke()*a})`,e.fillRect(ke()*t,ke()*r,1+ke()*2,1+ke()*2)},Un=(e,t)=>si(256,256,(r,i,a)=>{for(let n=0;n<8;n++){let s=.86+ke()*.24;r.fillStyle=dh(e,s),t?r.fillRect(n*32,0,32,a):r.fillRect(0,n*32,i,32),r.strokeStyle="rgba(0,0,0,.09)";for(let o=0;o<7;o++){r.beginPath();let l=n*32+3+ke()*26;t?(r.moveTo(l,0),r.bezierCurveTo(l+4,80,l-4,170,l,a)):(r.moveTo(0,l),r.bezierCurveTo(80,l+4,170,l-4,i,l)),r.stroke()}r.fillStyle="rgba(0,0,0,.42)",t?r.fillRect(n*32,0,2,a):r.fillRect(0,n*32,i,2)}Js(r,i,a,600,.08)},1),av=e=>si(256,256,(t,r,i)=>{t.fillStyle=dh(e,.55),t.fillRect(0,0,r,i);for(let a=0;a<8;a++){let n=-ke()*30;for(;n<r;){let s=26+ke()*34;t.fillStyle=dh(e,.75+ke()*.45),t.beginPath(),t.roundRect(n+2,a*32+2,s-3,28,8),t.fill(),n+=s}}Js(t,r,i,2200,.14)},1),Uu=e=>si(256,256,(t,r,i)=>{t.fillStyle=e,t.fillRect(0,0,r,i);for(let a=0;a<8;a++){let n=t.createLinearGradient(a*32,0,a*32+32,0);n.addColorStop(0,"rgba(0,0,0,.45)"),n.addColorStop(.09,"rgba(255,255,255,.2)"),n.addColorStop(.16,"rgba(255,255,255,.02)"),n.addColorStop(1,"rgba(0,0,0,.1)"),t.fillStyle=n,t.fillRect(a*32,0,32,i)}Js(t,r,i,500,.03)},1),nv=e=>si(256,256,(t,r,i)=>{t.fillStyle=e,t.fillRect(0,0,r,i),Js(t,r,i,3500,.045);for(let a=0;a<14;a++){let n=ke()*r,s=ke()*i,o=t.createRadialGradient(n,s,0,n,s,60);o.addColorStop(0,"rgba(110,80,40,.05)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(0,0,r,i)}},1),Dn=(e,t=256,r=128,i=1)=>si(t,r,a=>{let n=l=>Nn(l,e),s=a.createLinearGradient(0,0,0,r);s.addColorStop(0,"#ffe3a6"),s.addColorStop(.6,"#ffc06a"),s.addColorStop(1,"#a9622c"),a.fillStyle=s,a.fillRect(0,0,t,r);let o=t*(.3+n(1)*.4);if(s=a.createRadialGradient(o,r*.28,2,o,r*.28,r*.6),s.addColorStop(0,"#fffbe6"),s.addColorStop(1,"rgba(255,225,160,0)"),a.fillStyle=s,a.fillRect(0,0,t,r),a.fillStyle="#7a4a24",a.fillRect(o-1,0,2,r*.2),a.beginPath(),a.moveTo(o-14,r*.3),a.lineTo(o+14,r*.3),a.lineTo(o+7,r*.18),a.lineTo(o-7,r*.18),a.fill(),a.fillStyle="rgba(84,44,20,.75)",a.fillRect(t*n(3)*.6,r*.72,t*.3,r*.3),i)for(let l of[0,1]){let h=l?t*.78:0;s=a.createLinearGradient(h,0,h+t*.22,0);for(let c=0;c<=6;c++)s.addColorStop(c/6,c%2?"#fff1cf":"#e8c48b");a.fillStyle=s,a.fillRect(h,0,t*.22,r)}}),sv=()=>si(512,192,(e,t,r)=>{let i=e.createLinearGradient(0,0,0,r);i.addColorStop(0,"#fff0c4"),i.addColorStop(1,"#e59a48"),e.fillStyle=i,e.fillRect(0,0,t,r);for(let a=0;a<3;a++){let n=56+a*56;e.fillStyle="#7a4a26",e.fillRect(0,n,t,7);for(let s=12;s<t-20;){let o=ke();if(o<.35){e.fillStyle="#b9692a",e.beginPath(),e.ellipse(s+22,n-11,22,12,0,0,7),e.fill(),e.strokeStyle="#f3cf92",e.lineWidth=2.5;for(let l=-1;l<2;l++)e.beginPath(),e.moveTo(s+18+l*11,n-18),e.lineTo(s+25+l*11,n-6),e.stroke();s+=50}else if(o<.6){for(let l=0;l<3;l++)e.fillStyle=["#d98a3d","#c97a30","#e09a4c"][l],e.beginPath(),e.arc(s+9+l*10,n-9-l%2*7,9,0,7),e.fill();s+=42}else if(o<.8)e.fillStyle="#fff6ee",e.fillRect(s,n-24,30,24),e.fillStyle="#e88fa0",e.fillRect(s,n-28,30,8),e.fillStyle="#c62f3f",e.beginPath(),e.arc(s+15,n-31,4,0,7),e.fill(),s+=42;else{e.fillStyle="#c98038";for(let l=0;l<4;l++)e.beginPath(),e.roundRect(s+l*8,n-40+l*3,6,40-l*3,3),e.fill();s+=42}}}}),ov=()=>si(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.36)"),t.addColorStop(.6,"rgba(255,255,255,.07)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}),lv=()=>si(128,128,e=>{for(let t=0;t<26;t++){let r=ke()*7,i=ke()*26,a=64+Math.cos(r)*i,n=64+Math.sin(r)*i,s=e.createRadialGradient(a,n,0,a,n,32);s.addColorStop(0,"rgba(255,255,255,.14)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,128,128)}})}),Du={};fd(Du,{all:()=>gh,call:()=>qr,check:()=>qy,connect:()=>Gu,door:()=>yv,get:()=>zt,join:()=>xv,login:()=>vv,logout:()=>eo,look:()=>vh,merge:()=>ga,onChange:()=>Hu,onEnd:()=>fv,password:()=>Wu,patch:()=>_t,state:()=>mv,viewing:()=>Ei,web:()=>Xy,who:()=>Vu,you:()=>qt});var hv=e=>e&&typeof e=="object"&&!Array.isArray(e),ga=(e,t)=>{let r=hv(e)?{...e}:{};for(let i in t)r[i]=hv(t[i])?ga(r[i],t[i]):t[i];return r},Xy=!0,cv=(e,t={})=>{try{return JSON.parse(localStorage.getItem(e))||t}catch{return t}},Vi=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},Ou=new URLSearchParams(location.search).get("f")||location.pathname.split("/").pop().replace(/.*\..*/,""),Gi="";try{Gi=sessionStorage.getItem("bh.view")||""}catch{}var ht=cv("bh.web",null),wi={},Cr={},Wi={},rn=0,ph="local",mh=0,Fu=0,ku=!1,Ks=600,zu=0,uv=()=>{},dv=[],pv=()=>{ht?.you.role!=="master"&&(Gi="");let e=ht&&!Gi?cv("bh.w."+ht.you.id):{};wi=e.L||{},Cr=e.P||{},rn=e.rev||0},fh=()=>ht&&!Gi&&Vi("bh.w."+ht.you.id,{L:wi,P:ga(Wi,Cr),rev:rn}),Qs=()=>dv.forEach(e=>e()),Bu=e=>{e!==ph&&(ph=e,Qs())};pv();var zt=e=>wi[e]||{},gh=()=>wi,Hu=e=>dv.push(e),mv=()=>ph,Vu=()=>ht?.you.id||"",qt=()=>ht?Gi&&ht.you.see?{...ht.you,role:"viewer",fam:ht.you.see,money:1,view:1}:ht.you:null,Ei=()=>Gi,vh=e=>{try{e?sessionStorage.setItem("bh.view",e):sessionStorage.removeItem("bh.view")}catch{}location.hash="",location.reload()},fv=e=>uv=e;async function qr(e,t={}){let r=new AbortController,i=setTimeout(()=>r.abort(),4e4);try{return await(await fetch(window.HILL_API,{method:"POST",body:JSON.stringify({a:e,t:ht?.t,...t}),redirect:"follow",signal:r.signal})).json()}catch{return{err:"offline"}}finally{clearTimeout(i)}}function _t(e,t){ht?.you.role==="member"&&(wi[e]=ga(wi[e],t),Cr[e]=ga(Cr[e],t),fh(),Qs(),zu=Date.now(),Bu("saving"),clearTimeout(mh),mh=setTimeout(ji,500))}function gv(){try{ht&&localStorage.removeItem("bh.w."+ht.you.id),localStorage.removeItem("bh.web"),localStorage.removeItem("bh.pics")}catch{}ht=null,wi={},Cr={},Wi={},rn=0,clearTimeout(mh),clearTimeout(Fu)}async function ji(){if(ku||!ht)return;ku=!0,clearTimeout(Fu);let e=ht;Wi=Cr,Cr={};let t=await qr("sync",{since:rn,f:ht.you.fam?.id||"",...Gi?{view:Gi}:{},...Object.keys(Wi).length?{p:Wi}:{}});if(ku=!1,ht===e){if(t.ok&&(t.you.fam?.id||"")!==(ht.you.fam?.id||"")){ht.you=t.you,Vi("bh.web",ht);try{localStorage.removeItem("bh.w."+ht.you.id)}catch{}location.reload();return}if(t.ok){let r=Object.keys(t.docs);for(let i of r)wi[i]=Cr[i]?ga(t.docs[i],Cr[i]):t.docs[i];if(r.length&&(zu=Date.now()),JSON.stringify(t.you)!==JSON.stringify(ht.you)){let i=ht.you.money;if(ht.you=t.you,Vi("bh.web",ht),!t.you.money)for(let a in wi)/^(money-|wealth|review-)/.test(a)&&delete wi[a];if(r.push(1),!i&&t.you.money)return rn=0,Wi={},fh(),ji()}rn=t.rev,Wi={},Ks=600,fh(),r.length&&Qs(),Bu(Object.keys(Cr).length?"saving":"synced")}else{if(["bad","readonly","full"].includes(t.err)||(Cr=ga(Wi,Cr)),Wi={},fh(),["signin","off","must"].includes(t.err)){let r=t.err;r!=="must"&&gv(),uv(r);return}Ks=Math.min(Ks*2,6e4),Bu(t.err==="full"?"full":"retry")}Object.keys(Cr).length?mh=setTimeout(ji,Ks):document.hidden||(Fu=setTimeout(ji,ph==="retry"?Ks:Date.now()-zu<9e4?6e3:15e3))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&ht&&ji()}),addEventListener("online",()=>ht&&ji());async function Gu(){return ht?ht.you.must?{mode:"must"}:(Gi||ht.you.role!=="master"&&ht.you.fam)&&(rn?ji():await ji(),!ht)?{mode:"out"}:{mode:"in"}:{mode:"out"}}async function vv(e,t){let r=await qr("login",{n:e,p:t,c:Ou,t:void 0});return r.t&&(ht={t:r.t,you:r.you},pv(),Vi("bh.web",ht)),r}async function xv(e,t,r){return qr("join",{n:e,p:t,f:r,c:Ou,t:void 0})}var yv=()=>qr("door",{c:Ou,t:void 0}),qy=null;async function Wu(e,t){let r=await qr("password",{old:e,p:t});return r.ok&&(ht.you=r.you,Vi("bh.web",ht)),r}async function eo(){Object.keys(Cr).length&&await ji(),qr("logout"),gv()}var xt=e=>document.getElementById(e),g=(e,t={},...r)=>{let i=document.createElement(e);for(let a in t)t[a]!=null&&(a.includes("-")?i.setAttribute(a,t[a]):i[a]=t[a]);return i.append(...r.flat(1/0).filter(a=>a!=null&&a!==!1&&a!=="")),i},Ti=e=>String(e).padStart(2,"0"),Ke=(e=new Date)=>e.getFullYear()+"-"+Ti(e.getMonth()+1)+"-"+Ti(e.getDate()),On=e=>new Date(+e.slice(0,4),e.slice(5,7)-1,+(e.slice(8)||1),12),Yr=(e,t)=>{let r=On(e);return r.setDate(r.getDate()+t),Ke(r)},Xi=(e,t)=>Ke(new Date(+e.slice(0,4),e.slice(5,7)-1+t,1,12)).slice(0,7),nr=(e,t=Ke())=>Math.round((On(e)-On(t))/864e5),pr=(e,t)=>On(e).toLocaleDateString("en-IN",t),oi=(e,t={month:"long",year:"numeric"})=>pr(e+"-01",t),sr=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),jt=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),zr=e=>Math.round(e*100)/100,ft=(e,t=r=>r)=>e.reduce((r,i)=>r+(+t(i)||0),0),Je=e=>(e<0?"\u2212\u20B9":"\u20B9")+Math.abs(zr(e)).toLocaleString("en-IN"),vr=e=>{let t=Math.abs(e),r=e<0?"\u2212\u20B9":"\u20B9";return t>=1e7?r+(t/1e7).toFixed(t>=1e8?1:2)+" crore":t>=1e5?r+(t/1e5).toFixed(t>=1e6?1:2)+" lakh":Je(Math.round(e))},Rr=e=>Object.entries(e||{}).filter(([,t])=>t&&typeof t=="object"&&!t.del).map(([t,r])=>({...r,id:t})),ju=e=>{let t=Math.floor(e)%24,r=Math.floor((e-Math.floor(e))*60+.01);return(t%12||12)+(r?":"+Ti(r):"")+(t<12?" am":" pm")},xh=e=>+e.slice(0,2)+ +e.slice(3)/60,Fn=(e,t)=>{let r=Math.sin(e*127.1+t*311.7)*43758.5;return r-Math.floor(r)},Pr=()=>innerWidth<820,li=matchMedia("(prefers-reduced-motion:reduce)").matches,Tt={isaac:"Isaac",jenny:"Jenifa",both:"Both",ours:"Ours"},kn=()=>[["isaac",Tt.isaac],["jenny",Tt.jenny]],xr=(e,t)=>Av(g("i",{className:"face "+e+(t?" s":""),title:Tt[e]||e,textContent:e==="both"||e==="ours"?"":(Tt[e]||e)[0].toUpperCase()}),Tv(...qt()?.fam?.pics?.[e]||[])),Ut=e=>g("p",{className:"soft none",textContent:e}),st=(e,t,r="")=>g("button",{type:"button",className:"btn "+r,textContent:e,onclick:t}),ut=(e,t,...r)=>{let i=typeof e=="string"?g("div",{className:"head"},g("h2",{textContent:e})):e;return g("section",{className:"pane "+t},i,...r)},wt=(e,...t)=>g("div",{className:"head"},g("h2",{textContent:e}),g("div",{className:"acts"},...t)),va=(e,t)=>g("div",{className:"bar"+(t?" "+t:"")},g("i",{style:`width:${jt(e)*100}%`})),xa=(e,t,r,i)=>g("div",{className:"seg",role:"group","aria-label":i},...e.map(([a,n])=>g("button",{type:"button","aria-pressed":a===t,onclick:()=>r(a)},n)));function Zr(e,t){let r=xt("sheet");r.replaceChildren(g("div",{className:"grab"}),g("div",{className:"head"},g("h2",{textContent:e}),g("button",{type:"button",className:"x",textContent:"\u2715","aria-label":"Close",onclick:i})),t(i)),r.open||r.showModal();function i(){r.close()}return i}function Dt(e,t,r,i){Zr(e,a=>{let n=g("form",{className:"fields"}),s={};for(let[o,l,h,c,u]of t){let p=h==="select"?g("select",{},...u.map(([f,b])=>g("option",{value:f,textContent:b}))):h==="area"?g("textarea",{rows:3,maxLength:600}):g("input",{type:h,...h==="number"?{step:"any",min:u?.min??"0",inputMode:"decimal"}:{},...h==="text"?{maxLength:80}:{},required:!u?.optional,placeholder:u?.ph||""});p.value=c??(h==="select"?u[0]?.[0]:""),s[o]=p,n.append(g("label",{className:u?.half?"half":""},l,p))}return n.append(g("div",{className:"end"},...(i||[]).map(([o,l])=>st(o,()=>{a(),l()},"quiet")),g("button",{className:"btn",textContent:"Save"}))),n.onsubmit=o=>{o.preventDefault();let l={};for(let h in s)l[h]=s[h].type==="number"?s[h].value===""?0:+s[h].value:s[h].value.trim();a(),r(l)},n})}var _v=0;function Ct(e,t){let r=xt("toast");r.replaceChildren(e,...t?[g("button",{textContent:"Undo",onclick:()=>{t(),r.classList.remove("on")}})]:[]),r.showPopover&&(r.popover="manual",r.matches(":popover-open")&&r.hidePopover(),r.showPopover()),r.classList.add("on"),clearTimeout(_v),_v=setTimeout(()=>r.classList.remove("on"),t?6e3:2600)}function yh(e){let t=Math.min(devicePixelRatio||1,2),r=e.getBoundingClientRect(),i=Math.max(10,e.offsetWidth),a=Math.max(10,e.offsetHeight);(e.width!==Math.round(i*t)||e.height!==Math.round(a*t))&&(e.width=Math.round(i*t),e.height=Math.round(a*t));let n=e.getContext("2d");return n.setTransform(t,0,0,t,0,0),n.clearRect(0,0,i,a),[n,i,a,t]}var _h={isaac:["Morning walk","Workout","Read 10 pages","Follow-up calls","Sleep by 11"],jenny:["Morning walk","Workout","Read 10 pages","Sleep by 11"]};function Yy(e){let t=_h[e()]||_h.isaac,r=()=>ga({habits:Object.fromEntries((qt()?.name!=="Isaac"?_h.jenny:_h[e()]||t).map((P,N)=>["h"+N,{n:P,o:N}]))},zt("me/meta")),i=(P=Ke())=>zt("me/day-"+P),a=P=>_t("me/day-"+Ke(),P),n=()=>Rr(r().habits).sort((P,N)=>P.o-N.o),s=()=>{let P=n(),N=i();return P.length?P.filter(G=>N.done?.[G.id]).length/P.length:0},o=P=>{let N=0,G=i().done?.[P]?0:1;for(;i(Yr(Ke(),-G)).done?.[P];)N++,G++;return N},l=!1,h={},c=(P,N)=>{clearTimeout(h[P]),h[P]=setTimeout(N,400)},u=g("canvas",{id:"bottle",role:"img","aria-label":"Water bottle, tap to drink a glass",onclick:()=>f(1)}),p={to:0,v:0,slosh:0,b:Array.from({length:16},(P,N)=>[Fn(N,1),Fn(N,2),Fn(N,3)])},f=P=>{a({water:jt((i().water||0)+P,0,16)}),p.slosh=1};function b(P){if(!u.isConnected)return;let[N,G,J]=yh(u),ee=G/2,X=J-14,ae=52,Y=Math.min(56,G*.22);p.v+=(p.to-p.v)*.06,p.slosh*=.965;let xe=()=>{N.beginPath(),N.moveTo(ee-19,ae-22),N.lineTo(ee-19,ae),N.bezierCurveTo(ee-19,ae+24,ee-Y,ae+22,ee-Y,ae+56),N.lineTo(ee-Y,X-20),N.quadraticCurveTo(ee-Y,X,ee-Y+20,X),N.lineTo(ee+Y-20,X),N.quadraticCurveTo(ee+Y,X,ee+Y,X-20),N.lineTo(ee+Y,ae+56),N.bezierCurveTo(ee+Y,ae+22,ee+19,ae+24,ee+19,ae),N.lineTo(ee+19,ae-22),N.closePath()},ge=N.createRadialGradient(ee,X+3,4,ee,X+3,Y*1.9);ge.addColorStop(0,"#04203a70"),ge.addColorStop(.5,"#8fb6ca24"),ge.addColorStop(1,"#0000"),N.save(),N.translate(0,(X+3)*.86),N.scale(1,.14),N.fillStyle=ge,N.beginPath(),N.arc(ee,X+3,Y*1.9,0,7),N.fill(),N.restore(),N.save(),xe(),N.clip(),ge=N.createLinearGradient(ee-Y,0,ee+Y,0),[[0,"#ffffff66"],[.16,"#cfe9ff22"],[.5,"#ffffff10"],[.84,"#9fc8e622"],[1,"#ffffff55"]].forEach(oe=>ge.addColorStop(...oe)),N.fillStyle=ge,N.fillRect(0,0,G,J);let Te=X-(X-ae-14)*p.v,Pe=P/1e3,ne=(p.v>.01?1.6:0)+p.slosh*9;if(p.v>.005){for(let oe=0;oe<2;oe++){N.beginPath(),N.moveTo(ee-Y,X);for(let Ae=ee-Y;Ae<=ee+Y;Ae+=3)N.lineTo(Ae,Te-(oe?0:4)+Math.sin(Ae*.05+Pe*(oe?2.4:-1.9)+oe)*ne);N.lineTo(ee+Y,X),ge=N.createLinearGradient(0,Te,0,X),ge.addColorStop(0,oe?"#c3dce8e0":"#eaf5fa80"),ge.addColorStop(.4,"#6f9db5d0"),ge.addColorStop(1,"#2f566be0"),N.fillStyle=ge,N.fill()}for(let oe of p.b){let Ae=(Pe*(.05+oe[1]*.09)+oe[2])%1,Ne=X-Ae*(X-Te);N.fillStyle=`rgba(255,255,255,${.5*(1-Ae)})`,N.beginPath(),N.arc(ee+(oe[0]-.5)*Y*1.7+Math.sin(Pe*2+oe[2]*9)*2,Ne,1+oe[1]*2.1,0,7),N.fill()}}N.fillStyle="#ffffff70",N.beginPath(),N.roundRect(ee-Y+9,ae+58,7,X-ae-96,4),N.fill(),N.fillStyle="#ffffff30",N.beginPath(),N.roundRect(ee+Y-12,ae+62,4,X-ae-90,2),N.fill(),N.restore(),xe(),N.strokeStyle="#ffffff8c",N.lineWidth=2,N.stroke(),N.strokeStyle="#4f7694aa",N.lineWidth=.9,N.stroke();for(let oe=1;oe<8;oe++){let Ae=X-(X-ae-14)*oe/8;N.fillStyle="#ffffffb0",N.fillRect(ee+Y-20,Ae,oe%4?7:12,1.4)}ge=N.createLinearGradient(ee-24,0,ee+24,0),[[0,"#1c2024"],[.3,"#5a626a"],[.55,"#31373d"],[1,"#14171a"]].forEach(oe=>ge.addColorStop(...oe)),N.fillStyle=ge,N.beginPath(),N.roundRect(ee-23,ae-46,46,27,6),N.fill()}let S=g("canvas",{id:"moonC",width:360,height:360,role:"img","aria-label":"Moon that fills with hours slept"}),v=360,d=null,R=null;function w(P){if(R===P)return;if(R=P,!d){d=new Float32Array(v*v);let ae=(Te,Pe)=>{let ne=Math.sin(Te*127.1+Pe*311.7)*43758.5;return ne-Math.floor(ne)},Y=(Te,Pe)=>{let ne=Math.floor(Te),oe=Math.floor(Pe),Ae=Te-ne,Ne=Pe-oe,be=Ae*Ae*(3-2*Ae),Xe=Ne*Ne*(3-2*Ne);return(ae(ne,oe)*(1-be)+ae(ne+1,oe)*be)*(1-Xe)+(ae(ne,oe+1)*(1-be)+ae(ne+1,oe+1)*be)*Xe},xe=(Te,Pe)=>Y(Te,Pe)*.5+Y(Te*2.1,Pe*2.1)*.25+Y(Te*4.3,Pe*4.3)*.14+Y(Te*9,Pe*9)*.08+Y(Te*19,Pe*19)*.05,ge=Array.from({length:90},(Te,Pe)=>[Fn(Pe,21)*2-1,Fn(Pe,22)*2-1,.02+Math.pow(Fn(Pe,23),3)*.09]);for(let Te=0;Te<v;Te++)for(let Pe=0;Pe<v;Pe++){let ne=(Pe/v*2-1)*1.06,oe=(Te/v*2-1)*1.06;if(ne*ne+oe*oe>1)continue;let Ae=.98-.62*jt((xe(ne*1.7+5,oe*1.7+9)-.46)*4.6)+(xe(ne*7,oe*7)-.5)*.4;for(let[Ne,be,Xe]of ge){let Qe=Math.hypot(ne-Ne,oe-be)/Xe;Qe<1.25&&(Ae+=Qe<.8?-.07*(1-Qe*Qe*.6):Math.sin((Qe-.8)/.45*3.14)*.1)}d[Te*v+Pe]=Ae}}let N=S.getContext("2d"),G=N.createImageData(v,v),J=(1-jt(P/8))*Math.PI,ee=Math.sin(J),X=Math.cos(J);for(let ae=0;ae<v;ae++)for(let Y=0;Y<v;Y++){let xe=(Y/v*2-1)*1.06,ge=(ae/v*2-1)*1.06,Te=xe*xe+ge*ge;if(Te>1)continue;let Pe=Math.sqrt(1-Te),ne=Math.pow(jt((xe*ee+Pe*X)*1.5+.04),.7)*(.72+.28*Pe),oe=(ae*v+Y)*4,Ae=d[ae*v+Y]*(ne*.95+.055);G.data[oe]=jt(Ae)*255,G.data[oe+1]=jt(Ae*.965+.008)*255,G.data[oe+2]=jt(Ae*.88+.035)*255,G.data[oe+3]=jt((1-Math.sqrt(Te))*90)*255}N.putImageData(G,0,0),S.style.filter=`drop-shadow(0 0 ${8+jt(P/8)*26}px rgba(225,225,255,${.15+jt(P/8)*.55}))`}let I=g("input",{type:"range",min:0,max:12,step:.5,"aria-label":"Hours slept",oninput:P=>{w(+P.target.value),ie.textContent=P.target.value+" h",c("sl",()=>a({sleep:+I.value}))}}),ie=g("div",{className:"num m",style:"text-align:center"}),z=(P,N)=>g("div",{className:"week",style:N?`--wc:${N}`:""},[6,5,4,3,2,1,0].map(G=>{let J=Yr(Ke(),-G),[ee,X]=P(i(J));return g("div",{title:X},g("u",{style:`--h:${jt(ee)*100}%`}),On(J).toLocaleDateString("en-IN",{weekday:"narrow"}))})),B=[["Breakfast","radial-gradient(#ffe9a6,#e2a32c)","Idli, chutney, coffee"],["Lunch","radial-gradient(#f2a03a,#b34a12)","Rice, dal, sabzi"],["Snack","radial-gradient(#9ccf6a,#3e7a2c)","Fruit, nuts"],["Dinner","radial-gradient(#d9583a,#7d1d14)","Roti, paneer"]],C=["Walk","Strength","Run","Yoga","Cycling","Sport"],T=P=>ft(Rr(P.move),N=>N.m);function x(){let P=i(),N=n(),G=P.sleep||0,J=P.water||0;p.to=jt(J/8),I.value=G,ie.textContent=G?G+" h":"Drag to fill the moon",w(G);let ee=Rr(P.move);return[g("section",{className:"pane w8"},wt("Habits light the cottage",st(l?"Done":"Edit",()=>{l=!l,_t("me/meta",{})},"quiet sm"),st("Add",()=>Dt("New habit",[["n","Habit","text"]],X=>_t("me/meta",{habits:{[sr()]:{n:X.n,o:Date.now()}}})),"sm")),g("div",{className:"homes"},N.map(X=>{let ae=!!P.done?.[X.id],Y=o(X.id);return g("div",{className:"hw"},g("button",{className:"home","aria-pressed":ae,onclick:()=>a({done:{[X.id]:!ae}})},g("strong",{textContent:X.n}),g("small",{textContent:Y?Y+(Y>1?" days":" day"):"Not yet"}),g("i",{},[4,3,2,1,0].map(xe=>g("b",{className:i(Yr(Ke(),-xe)).done?.[X.id]?"y":""})))),l&&g("button",{className:"x",textContent:"\u2715","aria-label":"Remove "+X.n,onclick:()=>{_t("me/meta",{habits:{[X.id]:{del:1}}}),Ct("Habit removed",()=>_t("me/meta",{habits:{[X.id]:{del:0,n:X.n,o:X.o}}}))}}))}))),g("section",{className:"pane"},wt("Water",g("span",{className:"soft",textContent:J+" of 8 glasses"})),u,g("div",{className:"form"},st("Take one back",()=>f(-1),"quiet"),st("Drink a glass",()=>f(1)))),g("section",{className:"pane"},wt("Gym",g("span",{className:"soft",textContent:T(P)+" min today"})),g("div",{className:"pills"},C.map(X=>st(X,()=>Dt(X,[["m","Minutes","number","",{min:"1"}],["x","What you did","text","",{optional:1,ph:"Squats, 3 sets of 10"}]],ae=>a({move:{[sr()]:{k:X,m:ae.m,x:ae.x}}})),"quiet sm"))),ee.map(X=>g("div",{className:"row"},g("span",{className:"t"},X.k,g("small",{textContent:X.x})),g("b",{textContent:X.m+" min"}),g("button",{className:"x",textContent:"\u2715","aria-label":"Remove "+X.k,onclick:()=>a({move:{[X.id]:{del:1}}})}))),z(X=>[T(X)/45,T(X)+" min"],"linear-gradient(#ffd257,#e2703a)"),g("div",{className:"stack",style:"margin-top:14px"},g("label",{},"Steps today, goal 8,000",g("input",{type:"number",min:0,inputMode:"numeric",value:P.steps||"",onchange:X=>a({steps:X.target.value})}))),va((+P.steps||0)/8e3)),g("section",{className:"pane night"},wt("Sleep",g("span",{className:"soft",textContent:G?G>=8?"Fully rested":G>=7?"Well rested":8-G+" h short of 8":""})),S,ie,I,z(X=>[(X.sleep||0)/8,(X.sleep||0)+" h"])),g("section",{className:"pane"},wt("Journal"),g("textarea",{rows:9,"aria-label":"Journal",placeholder:"How did today feel?",value:P.note||"",onchange:X=>a({note:X.target.value}),oninput:X=>{let ae=X.target.value,Y="me/day-"+Ke();c("n",()=>_t(Y,{note:ae}))}})),g("section",{className:"pane w12"},wt("Food"),g("div",{className:"duo"},g("div",{className:"thali"},B.map(([X,ae],Y)=>g("button",{className:"bowl","aria-pressed":!!P.meals?.[X],style:`--food:${ae};left:${Y%2?53:10}%;top:${Y>1?53:10}%`,onclick:()=>a({meals:{[X]:!P.meals?.[X]}})},g("span",{textContent:X})))),g("div",{className:"stack"},B.map(([X,,ae])=>g("label",{},X,g("input",{placeholder:ae,maxLength:120,value:typeof P.meals?.[X]=="string"?P.meals[X]:"",onchange:Y=>a({meals:{[X]:Y.target.value.trim()||!1}})}))))))]}return{page:x,share:s,habits:n,day:i,drawBottle:b,moved:()=>T(i())>0,still(){p.v=p.to,b(0)}}}var Zy=[[/swiggy|zomato|restaurant|cafe|hotel|eatclub|domino|starbucks/i,"Food & Dining"],[/bigbasket|blinkit|zepto|instamart|dmart|grocer|supermarket/i,"Groceries"],[/uber|ola\b|olacabs|rapido|metro|petrol|fuel|fastag|hpcl|bpcl|iocl/i,"Transport"],[/irctc|indigo|air india|makemytrip|oyo/i,"Travel"],[/\brent\b/i,"Rent"],[/society|maintenance/i,"Home"],[/bescom|electric|airtel|jio|recharge|broadband|\bgas\b|water bill|vodafone/i,"Bills & Utilities"],[/amazon|flipkart|myntra|ajio|nykaa|meesho/i,"Shopping"],[/pharma|apollo|hospital|clinic|medical|1mg/i,"Health"],[/netflix|spotify|bookmyshow|hotstar|prime video/i,"Entertainment"],[/zerodha|groww|upstox|mutual|\bsip\b/i,"Investments"],[/\bemi\b|loan|bajaj fin/i,"EMI"]];function $y(e){let t=[],r=[""],i=!1;for(let a=0;a<e.length;a++){let n=e[a];i?n==='"'?e[a+1]==='"'?(r[r.length-1]+='"',a++):i=!1:r[r.length-1]+=n:n==='"'?i=!0:n===","?r.push(""):n===`
`?(t.push(r),r=[""]):n!=="\r"&&(r[r.length-1]+=n)}return t.push(r),t.map(a=>a.map(n=>n.trim()))}var Jy="jan feb mar apr may jun jul aug sep oct nov dec".split(" ");function Ky(e){let t;if(t=e.match(/^(\d{4})-(\d\d?)-(\d\d?)/))return t[1]+"-"+Ti(t[2])+"-"+Ti(t[3]);if(t=e.match(/^(\d\d?)[\/\-. ](\d\d?|[a-z]{3,})[\/\-., ]+(\d{4}|\d\d)\b/i)){let r=isNaN(t[2])?Jy.indexOf(t[2].slice(0,3).toLowerCase())+1:+t[2];return r<1||r>12||+t[1]<1||+t[1]>31?null:(t[3].length===2?"20":"")+t[3]+"-"+Ti(r)+"-"+Ti(t[1])}return null}var Xu=e=>{let t=parseFloat(String(e||"").replace(/[₹,\s]|inr|rs\.?/gi,""));return isFinite(t)?t:0};function Mv(e){let t=-1,r;for(let s=0;s<Math.min(e.length,60);s++){let o=e[s].map(h=>h.toLowerCase()),l=h=>o.findIndex(c=>h.test(c));if(r={d:l(/date/),n:l(/narration|description|particular|remark|details/),o:l(/withdraw|debit(?!.*credit)|\bdr\b(?!.*cr)|paid out/),i:l(/deposit|^credit|credit am|\bcr\b(?!.*dr)|paid in/),a:l(/amount/),t:l(/^type|dr ?\/ ?cr|cr ?\/ ?dr|debit ?\/ ?credit|transaction type/)},r.d>=0&&r.n>=0&&(r.o>=0&&r.i>=0||r.a>=0)){t=s;break}}if(t<0)return null;let i=r.o>=0&&r.i>=0&&r.o!==r.i,a=[],n={};for(let s of e.slice(t+1)){let o=Ky(s[r.d]||"");if(!o)continue;let l,h;if(i){let b=Xu(s[r.o]),S=Xu(s[r.i]);l=b||S,h=b?"out":"in"}else{l=Xu(s[r.a]);let b=r.t>=0?s[r.t]:s[r.a];if(h=/cr|credit/i.test(b)?"in":/dr|debit/i.test(b)||l<0||r.t>=0?"out":null,!h)return{unclear:!0}}if(l=Math.abs(l),!l)continue;let c=(s[r.n]||"").replace(/\d{9,}/g,"").replace(/\s+/g," ").slice(0,80),u=[o,h,l,s[r.n]].join("|");n[u]=(n[u]||0)+1,u+="|"+n[u];let p=5381,f=52711;for(let b=0;b<u.length;b++)p=Math.imul(p,33)^u.charCodeAt(b),f=Math.imul(f,31)+u.charCodeAt(b)|0;a.push({id:"b"+(p>>>0).toString(36)+(f>>>0).toString(36),d:o,t:h,a:l,n:c,c:h==="in"?/salary|payroll/i.test(c)?"Salary":"Other":(Zy.find(b=>b[0].test(c))||[0,"Other"])[1]})}return{list:a}}var Qy=()=>window.XLSX?Promise.resolve(window.XLSX):new Promise((e,t)=>document.head.append(g("script",{src:"https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",onload:()=>e(window.XLSX),onerror:t})));function e_(e,t){let r=d=>{let R=t.Sheets[d];return R?e.utils.sheet_to_json(R,{defval:null}).filter(w=>!w["Deleted At"]):[]};if(!t.Sheets.Transactions||!t.Sheets["Wallets and credit"])return null;let i=d=>zr(+d||0),a=d=>d instanceof Date?d.toISOString().slice(0,10):String(d||"").slice(0,10),n=d=>"d"+d,s=d=>d==="jenifa"?"jenny":"isaac",o={},l={wallets:{},loans:{},people:{},bills:{},assets:{},budgets:{}},h={},c=new Set;r("Transactions").forEach(d=>{let R=i(d["Amount (INR)"]),w=a(d["Occurred On"]),I=d["Wallet Id"],ie=d["Counterpart Wallet Id"];if(!R||!/^\d{4}-\d\d-\d\d$/.test(w))return;let z;if(d.Type==="transfer"){let B=d["Transfer Group Id"];if(B){if(c.has(B))return;c.add(B)}let C=d["Transfer Direction"]!=="in",T=C?I:ie,x=C?ie:I;z={d:w,t:"tr",a:R,c:"Transfer",n:d.Note||""},T&&(z.w=n(T),h[T]=(h[T]||0)-R),x&&(z.w2=n(x),h[x]=(h[x]||0)+R)}else{let B=d.Type==="income";z={d:w,t:B?"in":"out",a:R,c:d["Category name"]||"Other",f:"ours",n:[d["Subcategory name"],d.Note].filter(Boolean).join(", ").slice(0,120)},I&&(z.w=n(I),h[I]=(h[I]||0)+(B?R:-R))}z.by=s(d["Created By"]),(o[w.slice(0,7)]??={})[n(d.Id)]=z}),r("Wallets and credit").forEach((d,R)=>l.wallets[n(d.Id)]={n:d.Name,k:d.Kind,own:"ours",open:i(i(d["Balance (INR)"])-(h[d.Id]||0)),lim:i(d["Credit Limit (INR)"]),o:R}),r("Loans").forEach(d=>l.loans[n(d.Id)]={n:d.Name,k:d["Loan Kind"]||"loan",p:i(d["Principal (INR)"]),o:i(d["Outstanding (INR)"]),emi:i(d["Emi (INR)"]),r:+d["Interest Rate"]||0,end:a(d["End On"]),due:Math.min(28,+a(d["Start On"]).slice(8)||5)}),r("Lent and borrowed").forEach(d=>l.people[n(d.Id)]={dir:d.Direction,n:d["Person name"]||"Someone",a:i(d["Amount (INR)"]),s:i(d["Settled (INR)"]),due:a(d["Due On"]),d:a(d["Occurred On"])}),r("Recurring commitments").forEach(d=>l.bills[n(d.Id)]={n:d.Name,a:i(d["Amount (INR)"]),d:a(d["Next Due On"]),f:d.Cadence,c:d["Category name"]||"Bills & Utilities",w:d["Wallet Id"]?n(d["Wallet Id"]):"",by:s(d["Created By"]),off:d["Is Active"]===!1}),r("Assets").forEach(d=>{let R=i(d["Invested (INR)"]),w=+d.Quantity||0;l.assets[n(d.Id)]={n:d.Name,k:d.Kind,i:R,v:d["Manual Value (INR)"]!=null?i(d["Manual Value (INR)"]):d["Last Price (INR)"]!=null?i(w*d["Last Price (INR)"]):R}});let u=r("Budgets"),p=u.map(d=>a(d.Month)).sort().at(-1),f={},b={};u.filter(d=>a(d.Month)===p).forEach(d=>{let R=d["Category name"],w=d["Subcategory Id"]?b:f;R&&(w[R]=(w[R]||0)+i(d["Limit (INR)"]))});for(let d of new Set([...Object.keys(f),...Object.keys(b)]))l.budgets[d]=b[d]||f[d];let S=ft(Object.values(o),d=>Object.keys(d).length),v=d=>Object.keys(l[d]).length;return{months:o,w:l,text:`Finance Diary found: ${S} entries, ${v("wallets")} wallets, ${v("loans")} loans, ${v("people")} lent or borrowed, ${v("bills")} bills, ${v("assets")} investments.`}}async function t_(e,t,r){let i;try{if(/\.xlsx?$/i.test(e.name)){let n=await Qy(),s=n.read(await e.arrayBuffer()),o=e_(n,s);if(o)return{text:o.text,label:"Bring it all in",done:"Your Finance Diary is in",month:Object.keys(o.months).sort().at(-1),go(){for(let l of Object.keys(o.months).sort())t.patch("money-"+l,{e:o.months[l]});t.patch("wealth",o.w)}};for(let l of s.SheetNames)if(i=Mv(n.utils.sheet_to_json(s.Sheets[l],{header:1,raw:!1,defval:"",dateNF:"yyyy-mm-dd"}).map(h=>h.map(c=>String(c).trim()))),i)break}else i=Mv($y(await e.text()))}catch{return{text:"This file could not be opened. If it has a password, save a copy without one and try again."}}if(!i)return{text:"No date, description and amount columns found. Use the CSV or Excel statement, not a PDF."};if(i.unclear)return{text:"This file doesn\u2019t say which rows are spending and which are income, so nothing was added."};let a=i.list.filter(n=>!t.get("money-"+n.d.slice(0,7)).e?.[n.id]);return a.length?{text:`${a.length} new entries: ${Je(ft(a.filter(n=>n.t==="out"),n=>n.a))} spent, ${Je(ft(a.filter(n=>n.t==="in"),n=>n.a))} received.`,label:`Add ${a.length} entries`,done:`Added ${a.length} entries`,month:a.map(n=>n.d).sort().at(-1).slice(0,7),go(){let n={};a.forEach(({id:s,...o})=>(n[o.d.slice(0,7)]??={})[s]={...o,by:r,f:"ours"});for(let s in n)t.patch("money-"+s,{e:n[s]})}}:{text:"Everything in this file is already here."}}var zn=[["Groceries","\u{1F6D2}"],["Food & Dining","\u{1F37D}\uFE0F"],["Transport","\u{1F6FA}"],["Rent","\u{1F511}"],["Home","\u{1F6CB}\uFE0F"],["Bills & Utilities","\u{1F4A1}"],["Shopping","\u{1F6CD}\uFE0F"],["Health","\u{1FA7A}"],["Personal","\u{1F9F4}"],["Entertainment","\u{1F3AC}"],["Travel","\u{1F9F3}"],["Education","\u{1F4DA}"],["Gifts & Donations","\u{1F381}"],["EMI","\u{1F3E6}"],["Investments","\u{1F4C8}"],["Other","\u{1F4E6}"]],to=[["Salary","\u{1F4BC}"],["Incentive","\u{1F3C6}"],["Business","\u{1F3EA}"],["Freelance","\u{1F4BB}"],["Interest","\u{1FA99}"],["Investments","\u{1F4C8}"],["Gifts","\u{1F381}"],["Refund","\u21A9\uFE0F"],["Other","\u{1F4E6}"]],bv={Groceries:"M3 5h2l2 10h10l2-7H6M9 19h.01M16 19h.01","Food & Dining":"M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-2 2-3 5-3 8h3zM17 11v10",Transport:"M5 16V8l2-3h10l2 3v8zM5 11h14M8 16v3M16 16v3",Rent:"M14 10a4 4 0 10-4 4l1 1h2v2h2v2h3v-3z",Home:"M4 11l8-7 8 7M6 10v10h12V10","Bills & Utilities":"M13 3L6 13h5l-1 8 7-10h-5z",Shopping:"M6 8h12l1 12H5zM9 8a3 3 0 016 0",Health:"M12 20s-7-4.500-7-10a4 4 0 017-2.500A4 4 0 0119 10c0 5.500-7 10-7 10z",Personal:"M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c1-4 4-5 7-5s6 1 7 5",Entertainment:"M4 6h16v12H4zM10 9.500v5l4-2.500z",Travel:"M3 13l18-7-5 14-4-6zM12 14l9-8",Education:"M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5","Gifts & Donations":"M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-5 0-5-5-2-5 2 0 2 5 2 5s0-5 2-5c3 0 3 5-2 5",EMI:"M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 20h16",Investments:"M4 18l5-6 4 3 7-9M15 6h5v5",Other:"M5 12h.01M12 12h.01M19 12h.01",Salary:"M4 8h16v11H4zM9 8V5h6v3M4 13h16",Incentive:"M7 4h10v5a5 5 0 01-10 0zM12 14v4M8 20h8M7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4",Business:"M4 10l1-5h14l1 5M5 10v10h14V10M9 20v-6h6v6",Freelance:"M5 6h14v9H5zM3 19h18",Interest:"M12 20a8 8 0 100-16 8 8 0 000 16zM9 8h6M9 11h6M10 8c5 0 5 5 0 5l4 4",Gifts:"M4 9h16v4H4zM6 13v7h12v-7M12 9v11",Refund:"M9 7L4 12l5 5M4 12h10a5 5 0 010 7",Transfer:"M4 8h14l-3-3M20 16H6l3 3"},Bn=e=>{let t=g("span",{className:"ic"});return t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${bv[e]||bv.Other}"/></svg>`,t},R_=Object.fromEntries([...to,...zn]),r_=new Set(["Groceries","Transport","Rent","Home","Bills & Utilities","Health","Education","EMI"]),i_=new Set(["Investments"]),a_={weekly:0,monthly:1,quarterly:3,yearly:12},n_=[["monthly","Every month"],["weekly","Every week"],["quarterly","Every 3 months"],["yearly","Every year"]],Sv={weekly:52/12,monthly:1,quarterly:1/3,yearly:1/12},wv=(e,t)=>{if(t==="weekly")return Yr(e,7);let r=Xi(e.slice(0,7),a_[t]),i=new Date(+r.slice(0,4),+r.slice(5),0).getDate();return r+"-"+Ti(Math.min(+e.slice(8),i))};function s_({who:e,you:t,go:r,draw:i,sign:a,dream:n,DREAM:s}){let o=()=>zt("wealth"),l=m=>Rr(o()[m]),h=(m,M,_)=>_t("wealth",{[m]:{[M]:_}}),c=(m,M)=>{h(m,M.id,{del:1}),Ct("Deleted",()=>h(m,M.id,{del:0}))},u=m=>Rr(zt("money-"+m).e).map(M=>({...M,by:M.by==="jenifa"?"jenny":M.by||"isaac",f:M.f||"ours"})),p=()=>Object.keys(gh()).filter(m=>/^money-\d/.test(m)&&Rr(zt(m).e).length).map(m=>m.slice(6)).sort(),f=(m,M)=>_t("money-"+m.slice(0,7),{e:{[sr()]:{d:m,by:e(),f:"ours",...M}}}),b=m=>u(m).reduce((M,_)=>(_.t in M&&(M[_.t]+=_.a),M),{in:0,out:0}),S=(m,M=()=>1)=>u(m).filter(_=>_.t==="out"&&M(_)).reduce((_,L)=>(_[L.c]=(_[L.c]||0)+L.a,_),{}),v="overview",d=Ke().slice(0,7),R=null,w={q:"",w:"all",t:"all"},I=!1,ie=5e3,z="avalanche",B=!!Ei?.(),C=0,T="",x="",P="",N=null,G="",J=0,ee=0,X=()=>{let m=zt("me/meta").pin;return m?.h&&!((zt("members")[e()]?.reset||0)>m.t)?m:null},ae=async(m,M)=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(M+"|"+m)))].map(_=>_.toString(16).padStart(2,"0")).join(""),Y=null,xe=()=>{B=!!Ei?.(),T=""};async function ge(m){if(Date.now()<ee||(m==="del"?T=T.slice(0,-1):T.length<4&&(T+=m),Pe(),T.length<4))return;let M=T;if(T="",x==="new")return P=M,x="again",setTimeout(oe,160);if(x==="again"){if(M!==P)return x="new",ne("Those didn\u2019t match. Start again.");let L=sr();return _t("me/meta",{pin:{h:await ae(M,L),s:L,t:Date.now()}}),Ct("PIN set"),Te()}let _=X();if(!_||await ae(M,_.s)===_.h)return J=0,Te();J++,J>=5?(ee=Date.now()+3e4,ne("Too many tries. Wait 30 seconds."),setTimeout(oe,3e4)):ne("That\u2019s not it. Try again.")}let Te=()=>{if(B=!0,x="",we(),Y){let m=Y;Y=null,xt("sheet").close(),m()}i()},Pe=()=>document.querySelectorAll(".pips").forEach(m=>[...m.children].forEach((M,_)=>M.classList.toggle("on",_<T.length))),ne=m=>{oe(),document.querySelectorAll(".lock").forEach(M=>{M.querySelector("p").textContent=m,M.classList.add("no"),setTimeout(()=>M.classList.remove("no"),450)})},oe=()=>document.querySelectorAll(".lock").forEach(m=>m.replaceChildren(...Ae())),Ae=()=>(x||(x=X()?"ask":"new"),[g("h2",{textContent:x==="ask"?"Enter your PIN":x==="again"?"Enter it once more":"Choose a 4-digit PIN"}),g("p",{className:"soft",textContent:x==="ask"?"Money stays closed until you do.":"It keeps Money closed if someone else picks up your phone. "+Tt[t()]+" has a separate one."}),g("div",{className:"pips"},[0,1,2,3].map(()=>g("i"))),g("div",{className:"pad"},["1","2","3","4","5","6","7","8","9","","0","del"].map(m=>m===""?g("span"):g("button",{type:"button",textContent:m==="del"?"\u232B":m,"aria-label":m==="del"?"Delete":m,onclick:()=>ge(m)}))),x==="ask"&&g("p",{className:"soft",style:"margin-top:14px;font-size:.84rem",textContent:`Forgot it? ${Tt[t()]} can reset it from Settings.`})].filter(Boolean));addEventListener("keydown",m=>{!document.querySelector(".lock")||/INPUT|TEXTAREA/.test(document.activeElement?.tagName)||(/^\d$/.test(m.key)?ge(m.key):m.key==="Backspace"&&ge("del"))}),document.addEventListener("visibilitychange",()=>{document.hidden?C=Date.now():B&&Date.now()-C>3e5&&(xe(),i())});let Ne=m=>{if(B)return m();Y=m,x="",T="",Zr("Money is locked",()=>g("div",{className:"lock",style:"width:auto;padding:0"},...Ae()))},be=()=>{let m={};for(let M of p())for(let _ of u(M))_.t==="tr"?(_.w&&(m[_.w]=(m[_.w]||0)-_.a),_.w2&&(m[_.w2]=(m[_.w2]||0)+_.a)):_.w&&(m[_.w]=(m[_.w]||0)+(_.t==="in"?_.a:-_.a));return l("wallets").map(M=>({...M,own:M.own||"ours",bal:zr((M.open||0)+(m[M.id]||0))})).sort((M,_)=>(M.o||0)-(_.o||0))},Xe=m=>Math.max(0,m.a-(m.s||0)),Qe=()=>l("bills").filter(m=>!m.off).sort((m,M)=>m.d.localeCompare(M.d)),et=()=>l("goals").map(m=>m.id.startsWith("dream-")?{...n(m.id.slice(6)),...m,n:n(m.id.slice(6)).n,dr:1}:m).filter(m=>m.n&&m.a>0);function me(){let m=be(),M=ft(m.filter(q=>q.k!=="credit"),q=>q.bal),_=ft(m.filter(q=>q.k==="credit"),q=>Math.max(0,-q.bal)),L=l("people"),O=[["Wallets",M,"#e9c88b"],["Investments",ft(l("assets"),q=>q.v),"#8fc7a8"],["Lent out",ft(L.filter(q=>q.dir==="lent"),Xe),"#8fb6ca"]],V=[["Loans",ft(l("loans"),q=>q.o),"#e09a86"],["Cards",_,"#cf9dac"],["Borrowed",ft(L.filter(q=>q.dir==="borrowed"),Xe),"#a9a3c9"]];return{own:O,owe:V,cash:M,card:_,net:zr(ft(O,q=>q[1])-ft(V,q=>q[1]))}}let we=()=>{let m=Ke().slice(0,7),M=me().net;(l("wallets").length||l("assets").length||l("loans").length)&&o().hist?.[m]!==M&&_t("wealth",{hist:{[m]:M}})};function k(m,M=Ke()){let _=[];for(let L of Qe())for(let O=L.d,V=0;O<=m&&V<60;O=wv(O,L.f),V++)_.push({d:O<M?M:O,a:L.inc?L.a:-L.a,n:L.n,b:L});for(let L of l("loans").filter(O=>O.o>0&&O.emi>0&&O.due)){let O=L.o;for(let V=M.slice(0,7),q=0;q<14&&O>0;V=Xi(V,1),q++){let D=V+"-"+Ti(Math.min(L.due,28));if(D>m)break;if(D<M||L.paid===V)continue;let te=Math.min(L.emi,O);O-=te,_.push({d:D,a:-te,n:L.n+" EMI",l:L})}}return _.sort((L,O)=>L.d.localeCompare(O.d))}let De=()=>ft(et(),m=>m.pm||0);function Ee(){let m=Ke().slice(0,7),M=m+"-"+Ti(new Date(+m.slice(0,4),+m.slice(5),0).getDate()),_=b(m),L=k(M),O=ft(L.filter($=>$.a>0),$=>$.a),V=-ft(L.filter($=>$.a<0),$=>$.a),q=De(),D=ft(et(),$=>$.last===m&&$.pm||0),te=nr(M)+1,Q=_.in+O-_.out-V-(q-D);return{free:Q,day:Q/te,n:te,inc:O,due:V,g:q-D,t:_}}let qe=(m=3)=>{let M=p().filter(_=>_<Ke().slice(0,7)).slice(-m);return M.length?{n:M.length,out:ft(M,_=>b(_).out)/M.length,in:ft(M,_=>b(_).in)/M.length,cat:M.reduce((_,L)=>{let O=S(L);for(let V in O)_[V]=(_[V]||0)+O[V]/M.length;return _},{})}:null};function Se(m=Ke().slice(0,7)){let M=[],_=b(m),L=S(m),O=qe(),V=o().budgets||{},q=Object.keys(V).filter($=>V[$]&&(L[$]||0)>V[$]);q.length&&M.push(["w",`Over budget on ${q.slice(0,3).join(", ")}.`]);let D=Object.keys(V).filter($=>V[$]&&(L[$]||0)>V[$]*.85&&L[$]<V[$]);if(D.length&&M.push(["",`${D.slice(0,2).join(" and ")} nearly used up.`]),O){for(let[$,y]of Object.entries(L).sort((U,j)=>j[1]-U[1]))if(O.cat[$]>500&&y>O.cat[$]*1.25){M.push(["w",`${$} is ${Je(y-O.cat[$])} above your usual ${Je(Math.round(O.cat[$]))}.`]);break}}if(_.in>0){let $=(_.in-_.out)/_.in;M.push([$>=.2?"g":"",$>=0?`You\u2019ve kept ${Math.round($*100)}% of what came in.`:`Spending is ${Je(_.out-_.in)} above what came in.`])}let te=Qe().filter($=>nr($.d)<0);te.length&&M.push(["w",`${te.map($=>$.n).slice(0,3).join(", ")} past due.`]);let Q=be().filter($=>$.k==="credit"&&$.lim&&-$.bal>$.lim*.3);return Q.length&&M.push(["w",`${Q[0].n} is using ${Math.round(-Q[0].bal/Q[0].lim*100)}% of its limit.`]),M}let rt=(m="No wallet")=>[["",m],...be().map(M=>[M.id,M.n])],Be=()=>[["ours","Ours"],...kn()];function Ye(m){let M=m.t==="tr"?[["a","Amount (\u20B9)","number",m.a,{min:"0.01"}],["d","Date","date",m.d],["w","From","select",m.w||"",rt("Outside")],["w2","To","select",m.w2||"",rt("Outside")],["n","Note","text",m.n,{optional:1}]]:[["a","Amount (\u20B9)","number",m.a,{min:"0.01",half:1}],["d","Date","date",m.d,{half:1}],["t","Type","select",m.t,[["out","Spent"],["in","Received"]]],["c","Category","select",m.c,[...new Set([m.c,...zn.map(_=>_[0]),...to.map(_=>_[0])])].map(_=>[_,_])],["by",m.t==="in"?"Whose income":"Who paid","select",m.by,Be().slice(1)],["f","For","select",m.f,Be()],["w","Wallet","select",m.w||"",rt()],["n","Note","text",m.n,{optional:1}]];Dt("Edit entry",M,_=>{let L=m.d.slice(0,7),O=_.d.slice(0,7);L!==O&&_t("money-"+L,{e:{[m.id]:{del:1}}}),_t("money-"+O,{e:{[m.id]:{...m,..._,id:null,del:0}}})},[["Delete",()=>{_t("money-"+m.d.slice(0,7),{e:{[m.id]:{del:1}}}),Ct("Entry deleted",()=>_t("money-"+m.d.slice(0,7),{e:{[m.id]:{del:0}}}))}]])}function F(m){let M="out",_="",L="Groceries",O="ours",V=zt("me/meta").wal||"",q=Ke(),D=g("div",{className:"qa"}),te=()=>{let U=H=>{try{let he=H.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/[+\-*/.]+$/,"");if(!/^[\d.+\-*/]+$/.test(he))return 0;let ve=0,Ue=()=>{let Le=/^\d*\.?\d*/.exec(he.slice(ve));return ve+=Le[0].length,+Le[0]||0},Fe=()=>{let Le=Ue();for(;he[ve]==="*"||he[ve]==="/";){let Ge=he[ve++],lt=Ue();Le=Ge==="*"?Le*lt:Le/lt}return Le},$e=Fe();for(;he[ve]==="+"||he[ve]==="-";){let Le=he[ve++],Ge=Fe();$e=Le==="+"?$e+Ge:$e-Ge}return isFinite($e)?zr($e):0}catch{return 0}},j=U(_),K=M==="in"?to:zn;D.replaceChildren(xa([["out","Spent"],["in","Received"]],M,H=>{M=H,L=(H==="in"?to:zn)[0][0],te()},"Spent or received"),g("div",{className:"amt"},"\u20B9"+(_||"0"),/[+×÷−]/.test(_)&&g("small",{className:"soft",style:"display:block;font-size:1rem",textContent:"= "+Je(j)})),g("div",{className:"cats"},K.map(([H,he])=>g("button",{type:"button","aria-pressed":H===L,onclick:()=>{L=H;let ve=D.querySelector(".cats").scrollTop;te(),D.querySelector(".cats").scrollTop=ve}},Bn(H),H))),xa(Be(),O,H=>{O=H,te()},"Who it is for"),g("div",{className:"form"},Q,$,y),g("div",{className:"pad",style:"grid-template-columns:repeat(4,1fr)"},["7","8","9","\xF7","4","5","6","\xD7","1","2","3","\u2212",".","0","\u232B","+"].map(H=>g("button",{type:"button",textContent:H,"aria-label":H==="\u232B"?"Delete":H,onclick:()=>{_=H==="\u232B"?_.slice(0,-1):_.length<16?_+H:_,te()}}))),g("button",{className:"btn",type:"button",textContent:j>0?`Save ${Je(j)}`:"Enter an amount",onclick:()=>{if(!(j>0))return;let H={t:M,a:j,c:L,f:O,n:Q.value.trim(),w:$.value};f(y.value||Ke(),H),$.value!==zt("me/meta").wal&&_t("me/meta",{wal:$.value}),m?.(),Ct(`${Je(j)} saved to ${L}`),m||(_="",Q.value="",te())}}))},Q=g("input",{placeholder:"Note","aria-label":"Note",maxLength:80}),$=g("select",{"aria-label":"Wallet"},rt().map(([U,j])=>g("option",{value:U,textContent:j}))),y=g("input",{type:"date",value:q,"aria-label":"Date"});return $.value=V,$.selectedIndex<0&&($.value=""),te(),D}let E=m=>Dt(m?m.n:"Add a wallet",[["n","Name","text",m?.n,{ph:"HDFC salary"}],["k","Type","select",m?.k||"bank",[["bank","Bank account"],["cash","Cash"],["digital","UPI or digital wallet"],["credit","Credit card"]]],["own","Belongs to","select",m?.own||"ours",Be()],["b",m?.k==="credit"?"Amount owed now (\u20B9)":"Balance now, or amount owed on a card (\u20B9)","number",m?m.k==="credit"?-m.bal:m.bal:"",{min:"-999999999"}],["lim","Card limit (\u20B9)","number",m?.lim||"",{optional:1,half:1}],["dd","Card bill due on (day)","number",m?.dd||"",{optional:1,half:1}]],M=>{let _=M.k==="credit"?-M.b:M.b;h("wallets",m?.id||sr(),{n:M.n,k:M.k,own:M.own,lim:M.lim,dd:M.dd,o:m?.o||Date.now(),open:m?zr((m.open||0)+_-m.bal):_})},m&&[["Delete",()=>c("wallets",m)]]),re=()=>{let m=be().map(M=>[M.id,M.n]);if(m.length<2)return Ct("Add two wallets first");Dt("Move money",[["a","Amount (\u20B9)","number","",{min:"0.01"}],["w","From","select",m[0][0],m],["w2","To","select",m[1][0],m],["d","Date","date",Ke()]],M=>M.w!==M.w2&&f(M.d,{t:"tr",a:M.a,w:M.w,w2:M.w2,c:"Transfer",n:""}))},ce=(m,M)=>Dt(m?m.n:M?"Add regular income":"Add a bill or subscription",[["n","Name","text",m?.n,{ph:M?Tt[e()]+"\u2019s salary":"Broadband"}],["a","Amount (\u20B9)","number",m?.a,{min:"0.01",half:1}],["d",M?"Next expected":"Next due","date",m?.d||Ke(),{half:1}],["f","Repeats","select",m?.f||"monthly",n_],["by",M?"Whose":"Who pays","select",m?.by||e(),Be().slice(1)],["c","Category","select",m?.c||(M?"Salary":"Bills & Utilities"),[...new Set([...m?.c?[m.c]:[],...(M?to:zn).map(_=>_[0])])].map(_=>[_,_])],["w","Wallet","select",m?.w||"",rt()],...M?[]:[["sub","Kind","select",m?.sub?"1":"",[["","Bill"],["1","Subscription"]]]]],_=>h("bills",m?.id||sr(),{..._,inc:M?1:0,off:!1}),m&&[["Delete",()=>c("bills",m)]]),ye=m=>Dt(m.inc?m.n+" came in":"Pay "+m.n,[["a","Amount (\u20B9)","number",m.a,{min:"0.01"}],["w","Wallet","select",m.w||"",rt()],["d","Date","date",Ke()]],M=>{f(M.d,{t:m.inc?"in":"out",a:M.a,c:m.c||"Bills & Utilities",n:m.n,w:M.w,by:m.by||e()}),h("bills",m.id,{d:wv(m.d,m.f)})}),le=m=>Dt(m?m.n:"Add a loan",[["n","Name","text",m?.n],["k","Type","select",m?.k||"loan",[["loan","Loan with interest"],["no_cost","No-cost EMI"],["gold","Gold loan"]]],["p","Amount borrowed (\u20B9)","number",m?.p,{min:"1",half:1}],["o","Still owed (\u20B9)","number",m?.o,{half:1}],["emi","EMI each month (\u20B9)","number",m?.emi||0,{half:1}],["r","Interest % a year","number",m?.r||0,{half:1}],["due","EMI day (1 to 28)","number",m?.due||5,{half:1}],["end","Ends on","date",m?.end,{optional:1,half:1}]],M=>h("loans",m?.id||sr(),{...M,due:jt(Math.round(M.due),1,28)}),m&&[["Delete",()=>c("loans",m)]]),ze=m=>Dt("Pay "+m.n,[["a","Amount (\u20B9)","number",Math.min(m.emi||m.o,m.o),{min:"0.01"}],["w","From","select","",rt()],["d","Paid on","date",Ke()]],M=>{let _=m.k==="loan"?zr(m.o*(m.r||0)/1200):0,L=M.a>=m.o+_?m.o:Math.max(0,M.a-_);f(M.d,{t:"out",a:M.a,c:"EMI",n:m.n,w:M.w}),h("loans",m.id,{o:zr(m.o-L),paid:M.d.slice(0,7)}),_&&Ct(`${Je(zr(L))} came off the loan, ${Je(_)} was interest`)}),Oe=()=>Dt("Lent or borrowed",[["dir","What happened","select","lent",[["lent","We lent money"],["borrowed","We borrowed money"]]],["n","Person","text"],["a","Amount (\u20B9)","number","",{min:"0.01",half:1}],["due","Due back","date","",{optional:1,half:1}],["w","Wallet","select","",rt()]],m=>{h("people",sr(),{dir:m.dir,n:m.n,a:m.a,s:0,due:m.due,d:Ke()}),m.w&&f(Ke(),{t:"tr",a:m.a,[m.dir==="lent"?"w":"w2"]:m.w,c:m.dir==="lent"?"Lent":"Borrowed",n:m.n})}),Ze=m=>Dt((m.dir==="lent"?"Money back from ":"Pay back ")+m.n,[["a","Amount (\u20B9)","number",Xe(m),{min:"0.01"}],["w","Wallet","select","",rt()],["d","Date","date",Ke()]],M=>{let _=Math.min(M.a,Xe(m));h("people",m.id,{s:(m.s||0)+_}),M.w&&f(M.d,{t:"tr",a:_,[m.dir==="lent"?"w2":"w"]:M.w,c:"Repayment",n:m.n})},[["Delete",()=>c("people",m)]]),ot=[["mutual_fund","Mutual fund"],["stock","Stock"],["bank","Fixed or recurring deposit"],["pf","PF, PPF or NPS"],["precious_metal","Gold or silver"],["real_estate","Property"],["crypto","Crypto"]],Re=m=>Dt(m?m.n:"Add an investment",[["n","Name","text",m?.n],["k","Type","select",m?.k||"mutual_fund",ot],["own","Belongs to","select",m?.own||"ours",Be()],["i","Money put in (\u20B9)","number",m?.i,{half:1}],["v","Worth now (\u20B9)","number",m?.v,{half:1}],["sip","Added each month (\u20B9)","number",m?.sip||"",{optional:1}]],M=>h("assets",m?.id||sr(),M),m&&[["Delete",()=>c("assets",m)]]),We=m=>Dt(m?m.n:"Add a goal",[...m?.dr?[]:[["n","What for","text",m?.n,{ph:"Emergency fund, Goa trip, new bike"}]],["a","Target (\u20B9)","number",m?.a,{min:"1",half:1}],["s2","Saved so far (\u20B9)","number",m?.s2||0,{half:1}],...m?.dr?[["y","Ready by (year)","number",m.y||"",{optional:1,half:1}]]:[["by","Needed by","date",m?.by,{optional:1,half:1}]],["pm","Set aside each month (\u20B9)","number",m?.pm||"",{optional:1,half:1}]],M=>h("goals",m?.dr?"dream-"+m.k:m?.id||sr(),M),m&&!m.dr&&[["Delete",()=>c("goals",m)]]),dt=m=>Dt(m.n,[["m","Do what","select","1",[["1","Put money in"],["-1","Take money out"]]],["a","Amount (\u20B9)","number",m.pm||"",{min:"0.01"}]],M=>{h("goals",m.dr?"dream-"+m.k:m.id,{s2:Math.max(0,zr((m.s2||0)+M.a*+M.m)),...+M.m>0?{last:Ke().slice(0,7)}:{}}),Ct(+M.m>0?"Clink. Saved in the jar":"Taken out")},[["Edit goal",()=>We(m)]]),nt=m=>m.dr?"dream-"+m.k:m.id;function je(){let m=xt("city");if(!m)return;let[M,_,L]=yh(m),[O,V]=d.split("-").map(Number),q=new Date(O,V,0).getDate(),D=Array(q+1).fill(0);u(d).filter(j=>j.t==="out").forEach(j=>D[+j.d.slice(8)]+=j.a);let te=Math.max(...D,1),Q=L-26,$=d===Ke().slice(0,7)?+Ke().slice(8):q;m.bw=_/q;let y=Math.min(18,m.bw*.56);M.font="500 11px -apple-system,Figtree,sans-serif",M.textAlign="center";for(let j=1;j<=q;j++){let K=(j-.5)*m.bw,H=D[j]?Math.max(6,Math.sqrt(D[j]/te)*(Q-14)):0,he=R===j;if(M.fillStyle="#ffffff"+(he?"2e":j>$?"0a":"14"),M.beginPath(),M.roundRect(K-y/2,8,y,Q-8,y/2),M.fill(),H){let ve=M.createLinearGradient(0,Q-H,0,Q);ve.addColorStop(0,"#f6e6c6"),ve.addColorStop(1,he||!R?"#c19a58":"#7d6840"),M.globalAlpha=he||!R?1:.5,M.fillStyle=ve,M.beginPath(),M.roundRect(K-y/2,Q-Math.max(H,y),y,Math.max(H,y),y/2),M.fill(),M.globalAlpha=1}(j===1||j%5===0&&j<q-1||j===q)&&(M.fillStyle="#b9c0c6",M.fillText(j,K,L-7))}let U=xt("cityMsg");U&&(U.textContent=R&&R<=q?`${R} ${oi(d,{month:"long"})}: ${D[R]?Je(D[R])+" spent":"nothing spent"}`:te>1?"Tap a day to see it.":"Each day fills in as you log spending.")}function it(m,M,_=vr,L=!0){let O=xt(m);if(!O)return;let[V,q,D]=yh(O),te=getComputedStyle(O),Q=te.getPropertyValue("--soft"),$=te.getPropertyValue("--line"),y=M.flatMap(Le=>Le.pts.map(Ge=>Ge[1])),U=Math.min(...y,...L?[0]:[]),j=Math.max(...y,1);j===U&&(j=U+1);let K=6,H=q-6,he=22,ve=D-24,Ue=M[0].pts.length,Fe=Le=>Ue<2?(K+H)/2:K+(H-K)*Le/(Ue-1),$e=Le=>ve-(ve-he)*(Le-U)/(j-U);V.font="12px Figtree,sans-serif",V.strokeStyle=$,V.lineWidth=1;for(let Le of[U,j])V.beginPath(),V.moveTo(K,$e(Le)),V.lineTo(H,$e(Le)),V.stroke();U<0&&j>0&&(V.beginPath(),V.moveTo(K,$e(0)),V.lineTo(H,$e(0)),V.stroke());for(let Le of M){let Ge=()=>{V.beginPath(),Le.pts.forEach((St,Rt)=>Rt?V.lineTo(Fe(Rt),$e(St[1])):V.moveTo(Fe(Rt),$e(St[1])))};if(Le.fill){Ge(),V.lineTo(Fe(Ue-1),ve),V.lineTo(Fe(0),ve);let St=V.createLinearGradient(0,he,0,ve);St.addColorStop(0,Le.c+"66"),St.addColorStop(1,Le.c+"05"),V.fillStyle=St,V.fill()}Ge(),V.strokeStyle=Le.c,V.lineWidth=2.5,V.lineJoin="round",V.setLineDash(Le.dash||[]),V.stroke(),V.setLineDash([]);let lt=Le.pts.at(-1);V.fillStyle=Le.c,V.beginPath(),V.arc(Fe(Ue-1),$e(lt[1]),4,0,7),V.fill()}V.fillStyle=Q,V.textAlign="left",V.fillText(_(j),K,he-8),U<0&&V.fillText(_(U),K,ve-6),V.fillText(M[0].pts[0][0],K,D-6),V.textAlign="right",V.fillText(M[0].pts.at(-1)[0],H,D-6)}function ct(m,M){let _=xt(m);if(!_)return;let[L,O,V]=yh(_),q=getComputedStyle(_),D=Math.max(1,...M.flatMap($=>[$[1],$[2]])),te=O/M.length,Q=V-24;L.font="12px Figtree,sans-serif",L.textAlign="center",M.forEach(($,y)=>{let U=y*te+te*.5,j=Math.min(16,te*.3);[[$[1],"#8fc7a8",-j-1],[$[2],"#d9a86a",1]].forEach(([K,H,he])=>{let ve=Math.max(K?3:0,(Q-10)*K/D);L.fillStyle=H,L.beginPath(),L.roundRect(U+he,Q-ve,j,ve,[4,4,0,0]),L.fill()}),L.fillStyle=q.getPropertyValue("--soft"),L.fillText($[0],U,V-7)})}let bt=()=>[st("\u2039",()=>{d=Xi(d,-1),R=null,i()},"quiet sm"),st("\u203A",()=>{d<Ke().slice(0,7)&&(d=Xi(d,1),R=null,i())},"quiet sm")],Z=(m,M,_="m")=>g("div",{},g("div",{className:"num "+_,textContent:m}),g("span",{className:"soft",textContent:M})),Ce=m=>m.map(([M,_])=>g("div",{className:"tip "+M,textContent:_})),fe=()=>{let m=u(d).filter(L=>L.t==="out"),M={isaac:0,jenny:0},_={isaac:0,jenny:0};return m.forEach(L=>{M[L.by]=(M[L.by]||0)+L.a,L.f==="ours"?(_.isaac+=L.a/2,_.jenny+=L.a/2):_[L.f]=(_[L.f]||0)+L.a}),{p:M,d:zr(M.isaac-_.isaac)}},_e={overview(){let m=Ee(),M=me(),_=b(d),L=k(Yr(Ke(),30)).slice(0,5),O=fe(),V=o().budgets||{},q=S(Ke().slice(0,7)),D=Object.keys(V).filter(Q=>V[Q]).sort((Q,$)=>(q[$]||0)/V[$]-(q[Q]||0)/V[Q]).slice(0,4),te=Object.entries(o().hist||{}).sort().slice(-12);return[ut("Safe to spend today","w5",g("div",{className:"num"+(m.day<0?" bad":""),style:"font-size:3.4rem",textContent:Je(Math.max(0,Math.floor(m.day)))}),g("p",{className:"soft",style:"margin:8px 0 12px",textContent:m.day<0?`This month is short by ${Je(Math.round(-m.free))} once everything due is paid.`:`${Je(Math.round(m.free))} is free for the ${m.n} ${m.n>1?"days":"day"} left this month.`}),g("div",{className:"keyrow soft"},[["Came in",m.t.in],["Expected",m.inc],["Spent",-m.t.out],["Still due",-m.due],["For goals",-m.g]].filter(Q=>Q[1]).map(Q=>g("span",{style:`--c:${Q[1]>0?"#8fc7a8":"#d9a86a"}`,textContent:`${Q[0]} ${Je(Math.round(Q[1]))}`}))),Ce(Se().slice(0,3))),ut(wt(oi(d),...bt()),"w7",g("div",{className:"trio"},Z(Je(_.in-_.out),"Left","m"),Z(Je(_.in),"Received"),Z(Je(_.out),"Spent")),g("canvas",{id:"city",className:"city",role:"img","aria-label":"Spending by day as bars",onclick:Q=>{let $=Q.currentTarget.getBoundingClientRect(),y=Math.ceil((Q.clientX-$.left)/Q.currentTarget.bw);R=R===y?null:y,je()}}),g("p",{className:"soft",id:"cityMsg",style:"margin-top:8px"})),!Pr()&&ut("Quick add","",F()),ut(wt("Coming up",st("All bills",()=>de("bills"),"quiet sm")),"",L.length?L.map(Q=>g("div",{className:"row"},g("span",{className:"t"},Q.n,g("small",{textContent:nr(Q.d)<=0?"Today or overdue":pr(Q.d,{weekday:"short",day:"numeric",month:"short"})})),g("b",{className:Q.a>0?"in":"",textContent:(Q.a>0?"+":"")+Je(Math.abs(Q.a))}))):Ut("Add bills and salaries to see the month ahead.")),g("div",{className:"pane"},g("div",{className:"head"},g("h2",{textContent:"Net worth"})),g("div",{className:"num",textContent:Je(M.net)}),te.length>1?g("canvas",{id:"nw",className:"line",style:"height:120px"}):g("p",{className:"soft",textContent:"A line appears here from your second month."}),Ie(M)),ut(wt("Budgets to watch",st("All",()=>de("budgets"),"quiet sm")),"w6",D.length?D.map(Q=>Ve(Q,q[Q]||0,V[Q])):Ut("Set a few budgets and the tightest ones show here.")),ut("Who paid for us","w6",g("div",{className:"lr"},g("span",{},xr("isaac","s")," "+Je(O.p.isaac)),g("span",{},Je(O.p.jenny)+" ",xr("jenny","s"))),g("div",{className:"beam",style:"margin-top:10px"},g("i",{style:`width:${O.p.isaac+O.p.jenny?O.p.isaac/(O.p.isaac+O.p.jenny)*100:50}%;background:#63b3bf`}),g("i",{style:"flex:1;background:#ee8da6"})),g("p",{className:"soft",textContent:Math.abs(O.d)<1?"You\u2019re even this month.":`To share ${oi(d,{month:"long"})}\u2019s costs equally, ${O.d>0?Tt.jenny:Tt.isaac} would give ${O.d>0?Tt.isaac:Tt.jenny} ${Je(Math.abs(O.d))}.`}))]},entries(){let m=u(d).sort((te,Q)=>Q.d.localeCompare(te.d)||(Q.id>te.id?1:-1)),M=Object.fromEntries(be().map(te=>[te.id,te.n])),_=g("input",{type:"search",id:"find",value:w.q,placeholder:"Search notes, categories, wallets","aria-label":"Search entries",oninput:te=>{w.q=te.target.value,V()}}),L=g("div",{className:"led"}),O=te=>te.t==="tr"?[M[te.w]||"Outside",M[te.w2]||"Outside"].join(" to "):M[te.w]||"";function V(){let te=w.q.trim().toLowerCase(),Q=m.filter(y=>(w.w==="all"||y.by===w.w)&&(w.t==="all"||y.t===w.t)&&(!te||[y.n,y.c,y.a,M[y.w]].join(" ").toLowerCase().includes(te))),$=y=>g("b",{className:y.t==="in"?"in":"",textContent:(y.t==="in"?"+":"")+Je(y.a)});if(!Q.length)return L.replaceChildren(Ut(m.length?"Nothing matches.":"No entries this month yet."));if(Pr()){let y="";L.style.maxHeight="none",L.replaceChildren(...Q.slice(0,400).flatMap(U=>{let j=[];return U.d!==y&&(y=U.d,j.push(g("div",{className:"dayh"},g("span",{textContent:pr(U.d,{weekday:"long",day:"numeric",month:"short"})}),g("span",{textContent:(K=>K?Je(K):"")(ft(Q.filter(K=>K.d===U.d&&K.t==="out"),K=>K.a))})))),j.push(g("button",{className:"row",onclick:()=>Ye(U)},Bn(U.t==="tr"?"Transfer":U.c),g("span",{className:"t"},U.n||U.c,g("small",{textContent:[U.n&&U.c,O(U)].filter(Boolean).join(", ")})),xr(U.by,"s"),$(U))),j}))}else L.replaceChildren(g("table",{},g("thead",{},g("tr",{},["Date","What","Category","Wallet","Paid by","For","Amount"].map(y=>g("th",{textContent:y})))),g("tbody",{},Q.slice(0,600).map(y=>g("tr",{tabIndex:0,onclick:()=>Ye(y),onkeydown:U=>U.key==="Enter"&&Ye(y)},g("td",{textContent:pr(y.d,{day:"numeric",month:"short"})}),g("td",{textContent:y.n||y.c}),g("td",{},g("span",{className:"wi"},Bn(y.t==="tr"?"Transfer":y.c),y.c)),g("td",{textContent:O(y)}),g("td",{},xr(y.by,"s")),g("td",{},y.t==="tr"?"":Tt[y.f]),g("td",{},$(y)))))))}V();let q=g("p",{className:"soft",role:"status",style:"margin-top:10px",textContent:G}),D=st(N?.label||"",()=>{N.go(Du);let te=N.month;Ct(N.done),G="",N=null,te&&(d=te),we(),i()});return D.hidden=!N,[ut(wt("Entries in "+oi(d),...bt(),!Pr()&&st("Save as CSV",A,"quiet sm")),Pr()?"":"w12",g("div",{className:"form",style:"margin-bottom:10px"},_,xa([["all","Both"],...kn()],w.w,te=>{w.w=te,i()},"Who paid"),xa([["all","All"],["out","Spent"],["in","In"],["tr","Moves"]],w.t,te=>{w.t=te,i()},"Type")),L),ut("Bring in a statement","w6",g("p",{className:"soft",style:"margin-bottom:12px",textContent:"Add a bank statement as CSV or Excel, or a Finance Diary export. It is read on this page. Rows already added are skipped, and categories are filled in for you."}),g("label",{className:"drop"},g("input",{type:"file",accept:".csv,.xlsx,.xls",onchange:async te=>{let Q=te.target.files[0];if(te.target.value="",!Q)return;G="Reading the file",N=null,i();let $=await t_(Q,Du,e());G=$.text,N=$.go?$:null,i()}}),"Choose a file"),q,D),ut("A year in and out","w6",g("canvas",{id:"yr",className:"line",style:"height:190px"}),g("p",{className:"soft keyrow"},g("span",{style:"--c:#63c08d",textContent:"Received"}),g("span",{style:"--c:#d9a86a",textContent:"Spent"})))]},budgets(){let m=S(d),M=o().budgets||{},_=[...new Set([...Object.keys(M).filter(Q=>M[Q]),...Object.keys(m)])].sort((Q,$)=>(m[$]||0)-(m[Q]||0)),L=qe(),O=b(d),V={n:0,w:0,s:0};for(let Q in m)V[i_.has(Q)?"s":r_.has(Q)?"n":"w"]+=m[Q];let q=O.in||L?.in||0,D=ft(Object.values(M)),te=ft(Object.keys(M).filter(Q=>M[Q]),Q=>m[Q]||0);return[ut(wt("Budgets for "+oi(d),...bt(),st(I?"Done":"Change",()=>{I=!I,i()},I?"sm":"quiet sm")),"w8",D>0&&g("div",{style:"margin-bottom:16px"},g("div",{className:"lr"},g("span",{textContent:"All budgets"}),g("b",{textContent:`${Je(te)} of ${Je(D)}`})),va(te/D,te>D?"over":"")),I&&L&&st("Fill from my last 3 months",()=>{let Q={};for(let $ in L.cat)M[$]||(Q[$]=Math.ceil(L.cat[$]/500)*500);_t("wealth",{budgets:Q}),Ct("Filled in. Adjust any you like")},"quiet sm"),(I?[...new Set([...zn.map(Q=>Q[0]),..._])]:_).map(Q=>I?g("div",{className:"row"},Bn(Q),g("span",{className:"t"},Q,g("small",{textContent:L?.cat[Q]?"Usually "+Je(Math.round(L.cat[Q])):""})),g("input",{type:"number",min:0,inputMode:"numeric",style:"width:130px;text-align:right",value:M[Q]||"",placeholder:"No limit","aria-label":"Monthly budget for "+Q,onchange:$=>_t("wealth",{budgets:{[Q]:+$.target.value||0}})})):Ve(Q,m[Q]||0,M[Q])),!_.length&&!I&&Ut("Tap Change to set your first budgets.")),ut("Needs, wants, savings","",g("p",{className:"soft",style:"margin-bottom:10px",textContent:"A common rule of thumb is half on needs, 30% on wants and 20% saved."}),q>0?[["Needs",V.n,.5,"#8fb6ca"],["Wants",V.w,.3,"#cf9dac"],["Saved",Math.max(0,q-V.n-V.w),.2,"#8fc7a8"]].map(([Q,$,y])=>g("div",{style:"margin-top:14px"},g("div",{className:"lr"},g("span",{textContent:Q}),g("b",{textContent:Math.round($/q*100)+"%"})),va($/q,Q==="Saved"?"ok":$/q>y?"over":""),g("small",{className:"soft",textContent:`${Je(Math.round($))}, guide is ${Je(Math.round(q*y))}`}))):Ut("Log your income to see the split."))]},accounts(){let m=be(),M=me();return[ut(wt("Wallets and cards",st("Move money",re,"quiet sm"),st("Add",()=>E(),"sm")),"w8",m.length?g("div",{className:"cards"},m.map(_=>g("button",{className:"bank "+(_.k==="credit"?"credit":_.own),onclick:()=>E(_)},xr(_.own,"s"),g("span",{textContent:_.n}),g("u"),g("b",{textContent:Je(_.k==="credit"?Math.max(0,-_.bal):_.bal)}),g("small",{textContent:_.k==="credit"?(_.lim?`Owed of ${Je(_.lim)}`:"Owed")+(_.dd?`, due on ${_.dd}`:""):{bank:"Bank account",cash:"Cash",digital:"UPI wallet"}[_.k]||""})))):Ut("Add your bank accounts, cash and cards. Mark each as yours, your partner\u2019s or shared."),m.filter(_=>_.k==="credit"&&_.lim).map(_=>{let L=Math.max(0,-_.bal)/_.lim;return g("div",{style:"margin-top:10px"},g("div",{className:"lr"},g("span",{textContent:_.n+" limit used"}),g("b",{textContent:Math.round(L*100)+"%"})),va(L,L>.3?"over":"ok"))})),g("section",{className:"pane"},wt("Everything together"),g("div",{className:"num",textContent:Je(M.net)}),Ie(M)),ut(wt("Lent and borrowed",st("Add",Oe,"quiet sm")),"w12",(_=>_.length?_.map(L=>g("div",{className:"row"},g("i",{className:"face "+(L.dir==="lent"?"":"jenny"),textContent:L.n[0].toUpperCase()}),g("span",{className:"t"},L.n,g("small",{className:L.due&&nr(L.due)<0?"bad":"",textContent:(L.dir==="lent"?"Owes you":"You owe")+(L.due?`, due ${pr(L.due,{day:"numeric",month:"short"})}`:"")})),g("b",{className:L.dir==="lent"?"in":"",textContent:Je(Xe(L))}),st("Settle",()=>Ze(L),"quiet sm"))):Ut("Nobody owes you, and you owe nobody."))(l("people").filter(_=>Xe(_)>0).sort((_,L)=>(_.due||"9").localeCompare(L.due||"9"))))]},bills(){let m=Qe(),M=m.filter(D=>!D.inc),_=m.filter(D=>D.inc),L=D=>ft(D,te=>te.a*(Sv[te.f]||1)),O=ft(l("loans").filter(D=>D.o>0),D=>D.emi||0),V=M.filter(D=>D.sub),q=D=>g("div",{className:"leaf"},g("button",{className:"date"+(D.inc?" inc":""),"aria-label":"Edit "+D.n,onclick:()=>ce(D,D.inc)},g("i",{textContent:pr(D.d,{month:"short"})}),g("b",{textContent:+D.d.slice(8)})),g("span",{className:"t"},D.n,g("small",{className:nr(D.d)<0&&!D.inc?"bad":"",textContent:`${Je(D.a)}, ${nr(D.d)<0?`${-nr(D.d)} days ${D.inc?"ago":"late"}`:nr(D.d)===0?"today":`in ${nr(D.d)} days`}`})),xr(D.by||"ours","s"),st(D.inc?"Received":"Pay",()=>ye(D),"quiet sm"));return[ut("The next 60 days","w12",g("p",{className:"soft",textContent:"Cash in your wallets if every salary, bill and EMI below lands on time and you spend at your usual pace on everything else."}),g("canvas",{id:"cf",className:"line",style:"height:200px"}),g("p",{className:"soft",id:"cfMsg"})),ut(wt("Bills",st("Add",()=>ce(),"sm")),"",M.filter(D=>!D.sub).length?M.filter(D=>!D.sub).map(q):Ut("Rent, broadband, the maid: add them once.")),ut(wt("Subscriptions",st("Add",()=>ce(),"quiet sm")),"",V.length?[...V.map(q),g("div",{className:"tip",textContent:`${Je(Math.round(L(V)*12))} a year on subscriptions.`})]:Ut("Mark a bill as a subscription to see what they cost in a year.")),ut(wt("Regular income",st("Add",()=>ce(null,1),"quiet sm")),"",_.length?_.map(q):Ut("Add both salaries so the month ahead is right."),g("div",{className:"trio",style:"margin-top:16px"},Z(Je(Math.round(L(_))),"In each month"),Z(Je(Math.round(L(M)+O)),"Fixed costs with EMIs")))]},goals(){let m=et(),M=Object.keys(s).filter(O=>!(n(O).a>0)),_=qe(),L=O=>{let V=O.dr?O.y?O.y+"-12-31":"":O.by;if(!V)return 0;let q=Math.max(1,Math.round(nr(V)/30.4));return Math.max(0,(O.a-(O.s2||0))/q)};return[ut(wt("Savings jars",st("Add a goal",()=>We(),"sm")),"w12",g("div",{className:"jars"},m.map(O=>{let V=jt((O.s2||0)/O.a),q=L(O);return g("button",{className:"jar",onclick:()=>dt(O)},g("div",{className:"l"}),g("div",{className:"g"},g("i",{style:`--h:${V*100}%`})),g("b",{textContent:O.n}),g("div",{textContent:`${vr(O.s2||0)} of ${vr(O.a)}`}),g("small",{className:"soft",textContent:V>=1?"Full":q?`${Je(Math.ceil(q))} a month to get there`:O.pm?`${Je(O.pm)} a month`:"Add a date to pace it"}))})),!m.length&&Ut("Money in a jar stays in your wallets. The jar just says what it is for."),M.length?g("p",{className:"soft",style:"margin-top:16px"},"Still to price: ",M.map((O,V)=>[V?", ":"",g("button",{style:"border:0;background:none;color:var(--hi);text-decoration:underline;padding:0",textContent:n(O).n,onclick:()=>We({...n(O),dr:1,a:""})})])):""),ut("Emergency fund","w6",_?g("p",{textContent:`Your spending averages ${Je(Math.round(_.out))} a month. A cushion of three to six months would be ${vr(_.out*3)} to ${vr(_.out*6)}.`}):Ut("After a full month of entries, this shows how big your cushion should be.")),ut("Each month for goals","w6",g("div",{className:"num m",textContent:Je(De())}),g("p",{className:"soft",textContent:"Set aside across your jars. Safe to spend already keeps this out."}))]},wealth(){let m=l("assets").sort((D,te)=>te.v-D.v),M=ft(m,D=>D.v),_=ft(m,D=>D.i),L=l("loans").sort((D,te)=>(te.o>0)-(D.o>0)),O=["#e9c88b","#8fc7a8","#8fb6ca","#cf9dac","#a9a3c9","#e09a86","#9aa7a0"],V=ot.map(([D,te],Q)=>[te,ft(m.filter($=>$.k===D),$=>$.v),O[Q]]).filter(D=>D[1]>0),q=Lt();return[ut(wt("Investments",st("Add",()=>Re(),"sm")),"w7",m.length?[g("div",{className:"trio"},Z(vr(M),"Worth now"),Z((M>=_?"+":"")+vr(M-_),_?`${((M-_)/_*100).toFixed(1)}% on what you put in`:"Gain"),Z(Je(ft(m,D=>D.sip||0)),"Added each month")),g("div",{className:"beam",style:"margin-top:16px"},V.map(D=>g("i",{style:`width:${D[1]/M*100}%;background:${D[2]}`}))),g("p",{className:"soft keyrow"},V.map(D=>g("span",{style:`--c:${D[2]}`,textContent:`${D[0]} ${Math.round(D[1]/M*100)}%`}))),m.map(D=>g("button",{className:"row",onclick:()=>Re(D)},xr(D.own||"ours","s"),g("span",{className:"t"},D.n,g("small",{textContent:ot.find(te=>te[0]===D.k)?.[1]||""})),g("span",{style:"text-align:right"},g("b",{textContent:Je(D.v)}),g("small",{className:D.v>=D.i?"in":"bad",textContent:(D.v>=D.i?"+":"")+Je(D.v-D.i)}))))]:Ut("Funds, shares, PF, gold, property. Update what each is worth now and then.")),ut(wt("Loans",st("Add",()=>le(),"quiet sm")),"w5",L.length?L.map(D=>{let te=D.p?jt(1-D.o/D.p):0;return g("div",{className:"build"},g("button",{className:"tower","aria-label":"Edit "+D.n,onclick:()=>le(D)},Array.from({length:30},(Q,$)=>g("i",{className:Math.floor((29-$)/3)<Math.round(te*10)?"lit":""}))),g("div",{},g("b",{textContent:D.n}),g("div",{className:"num m",textContent:Je(D.o)}),g("p",{className:"soft",textContent:D.o>0?`${Math.round(te*100)}% repaid${D.r?`, ${D.r}% interest`:""}`:"Fully repaid"}),D.o>0&&st("Pay EMI",()=>ze(D),"quiet sm")))}):Ut("Add a loan to see what is left, how much you have repaid and when it ends.")),q&&ut("Clear loans sooner","w12",g("div",{className:"duo"},g("div",{className:"stack"},g("label",{},"Extra you could pay each month (\u20B9)",g("input",{type:"number",min:0,step:500,value:ie,onchange:D=>{ie=+D.target.value||0,i()}})),xa([["avalanche","Highest interest first"],["snowball","Smallest loan first"]],z,D=>{z=D,i()},"Order")),g("div",{},q.stuck?g("p",{textContent:"One of these EMIs doesn\u2019t cover its interest, so the loan never ends at this pace. Check its numbers, or pay more."}):[g("div",{className:"num m",textContent:q.saveM>0?`${q.saveM} months sooner`:"No change yet"}),g("p",{className:"soft",textContent:`Loan-free by ${oi(Xi(Ke().slice(0,7),q.m))}, ${Je(Math.round(q.saveI))} less interest than paying EMIs alone.`}),g("p",{className:"soft",textContent:q.order.length>1?"Order: "+q.order.join(", ")+".":""})])))]},future(){let m={now:35,at:55,to:85,exp:Math.round((qe()?.out>5e3?qe().out:6e4)/1e3)*1e3,inf:6,ret:11,post:7,sip:ft(l("assets"),O=>O.sip||0)||2e4,...o().plan||{}},M=ft(l("assets").filter(O=>O.k!=="real_estate"),O=>O.v),_=Ft(m,M),L=(O,V,q)=>g("label",{},V,g("input",{type:"number",step:"any",min:0,value:m[O],onchange:D=>_t("wealth",{plan:{...m,[O]:+D.target.value||0}})}));return[ut("When can we open the bakery?","w5",g("div",{className:"fields"},[["now","Your age now"],["at","Retire at"],["to","Plan until age"],["exp","Monthly costs today (\u20B9)"],["sip","You invest each month (\u20B9)"],["inf","Inflation % a year"],["ret","Return before % a year"],["post","Return after % a year"]].map(([O,V])=>{let q=L(O,V);return q.className="half",q})),g("p",{className:"soft",style:"margin-top:14px",textContent:`${o().plan?"":"These ages and amounts are examples, so put in your own first. "}Starts from ${vr(M)} in investments, leaving out property. The returns are guesses you can change, not promises, so treat this as a rough guide rather than financial advice.`})),ut(_.ok?"You\u2019re on track":"What it takes","w7",_.y?[g("div",{className:"trio"},Z(vr(_.need),`Needed by ${m.at}`),Z(vr(_.will),"On your current path"),Z(Je(Math.max(0,Math.ceil(_.sip/100)*100)),"To invest each month")),g("canvas",{id:"fut",className:"line",style:"height:230px"}),g("p",{className:"soft keyrow"},g("span",{style:"--c:#63c08d",textContent:"Your current path"}),g("span",{style:"--c:#d9a86a",textContent:"The path that gets there"})),g("div",{className:"tip "+(_.ok?"g":""),textContent:_.ok?`That covers ${Je(m.exp)} a month in today\u2019s money until ${m.to}${_.hill?", plus the hill":""}.`:`Investing ${Je(Math.ceil((_.sip-m.sip)/100)*100)} more a month closes the gap. Working two more years instead would need ${Je(Math.max(0,Math.ceil(Ft({...m,at:m.at+2},M).sip/100)*100))} a month in total.`})]:Ut("Set a retirement age later than your age now.")),ut("What\u2019s inside that number","w12",g("div",{className:"trio"},Z(vr(_.live),"To live on"),Z(vr(_.hill),"To finish the hill"),Z(Je(Math.round(_.expF)),`Monthly costs when you\u2019re ${m.at}`)),g("p",{className:"soft",style:"margin-top:12px",textContent:_.hill?"The hill counts what is still unsaved for the cottage, the farm and "+a()+", grown with inflation.":"Price the cottage, farm and bakery on the Dreams page to include them."}))]},review(){let m=d,M=Xi(m,-1),_=b(m),L=b(M),O=S(m),V=S(M),q=zt("review-"+m),D=[...new Set([...Object.keys(O),...Object.keys(V)])].map($=>[$,(O[$]||0)-(V[$]||0)]).sort(($,y)=>Math.abs(y[1])-Math.abs($[1])).slice(0,5),te=u(m).filter($=>$.t==="out").sort(($,y)=>y.a-$.a).slice(0,4),Q=[["q1","What went well with money this month?"],["q2","Anything either of you regrets or worries about?"],["q3","What is coming up that costs money?"],["q4","One thing to do before the next money date"]];return[ut(wt("Money date, "+oi(m),...bt()),"w7",g("p",{className:"soft",textContent:"Twenty minutes together once a month. Coffee, this page, no blame."}),g("div",{className:"stack",style:"margin-top:14px;gap:12px"},Q.map(([$,y])=>g("label",{},y,g("textarea",{rows:2,maxLength:1500,value:q[$]||"",onchange:U=>_t("review-"+m,{[$]:U.target.value})})))),g("div",{className:"form",style:"margin-top:14px"},["isaac","jenny"].map($=>g("button",{className:"btn "+(q[$]?"":"quiet"),"aria-pressed":!!q[$],textContent:q[$]?`${Tt[$]} was here`:`${Tt[$]} joined`,onclick:()=>_t("review-"+m,{[$]:!q[$]})})))),ut("The month in short","w5",g("div",{className:"trio"},Z(Je(_.out),"Spent"),Z(_.in?Math.round((_.in-_.out)/_.in*100)+"%":"None","Kept")),g("p",{className:"soft",textContent:L.out?`${Je(Math.abs(_.out-L.out))} ${_.out>L.out?"more":"less"} than ${oi(M,{month:"long"})}.`:""}),Ce(Se(m).slice(0,4))),ut("What changed","w6",L.out&&D.length?D.map(([$,y])=>g("div",{className:"row"},Bn($),g("span",{className:"t",textContent:$}),g("b",{className:y>0?"bad":"in",textContent:(y>0?"+":"\u2212")+Je(Math.abs(y))}))):Ut("This compares with last month once you have two.")),ut("Biggest spends","w6",te.length?te.map($=>g("button",{className:"row",onclick:()=>Ye($)},xr($.by,"s"),g("span",{className:"t"},$.n||$.c,g("small",{textContent:pr($.d,{day:"numeric",month:"short"})})),g("b",{textContent:Je($.a)}))):Ut("Nothing logged yet."))]}},Ve=(m,M,_)=>g("div",{style:"margin-top:13px"},g("div",{className:"lr"},g("span",{className:"wi"},Bn(m),m),g("b",{textContent:_?`${Je(M)} of ${Je(_)}`:Je(M)})),_?va(M/_,M>_?"over":M/_<.7?"ok":""):va(0),_&&g("small",{className:M>_?"bad":"soft",textContent:M>_?`${Je(zr(M-_))} over`:`${Je(zr(_-M))} left`})),Ie=m=>{let M=Math.max(1,...[m.own,m.owe].map(_=>ft(_,L=>Math.max(0,L[1]))));return g("div",{style:"display:grid;gap:12px;margin-top:14px"},[["We own",m.own],["We owe",m.owe]].map(([_,L])=>g("div",{},g("div",{className:"lr"},g("span",{textContent:_}),g("b",{textContent:Je(ft(L,O=>O[1]))})),g("div",{className:"beam"},L.filter(O=>O[1]>0).map(O=>g("i",{style:`width:${O[1]/M*100}%;background:${O[2]}`}))),g("p",{className:"soft keyrow"},L.filter(O=>O[1]).map(O=>g("span",{style:`--c:${O[2]}`,textContent:`${O[0]} ${Je(O[1])}`}))))))};function gt(m,M,_){m=m.map(D=>({n:D.n,o:D.o,r:D.k==="loan"?(D.r||0)/1200:0,e:D.emi}));let L=ft(m,D=>D.e)+M,O=[],V=0,q=0;for(;m.some(D=>D.o>.5);){if(++V>600)return{stuck:1};let D=L;for(let te of m)if(te.o>.5){let Q=te.o*te.r;q+=Q,te.o+=Q;let $=Math.min(te.e,te.o);te.o-=$,D-=$}if(M>0)for(let te of m.filter(Q=>Q.o>.5).sort(_)){let Q=Math.min(D,te.o);if(te.o-=Q,D-=Q,D<=0)break}for(let te of m)te.o<=.5&&!O.includes(te.n)&&O.push(te.n)}return{m:V,i:q,order:O}}function Lt(){let m=l("loans").filter(O=>O.o>0&&O.emi>0);if(!m.length)return null;let M=z==="avalanche"?(O,V)=>V.r-O.r:(O,V)=>O.o-V.o,_=gt(m,0,M),L=gt(m,ie,M);return _.stuck||L.stuck?{stuck:1}:{...L,saveM:_.m-L.m,saveI:_.i-L.i}}function Ft(m,M){let _=Math.max(0,Math.round(m.at-m.now)),L=Math.max(1,(m.to-m.at)*12),O=m.inf/100,V=Math.pow(1+m.ret/100,1/12)-1,q=(1+m.post/100)/(1+O)-1,D=Math.pow(1+q,1/12)-1,te=m.exp*Math.pow(1+O,_),Q=Math.abs(D)<1e-9?te*L:te*(1-Math.pow(1+D,-L))/D*(1+D),$=ft(["house","farm","cafe"].map(n).filter(ve=>ve.a>0),ve=>Math.max(0,ve.a-(ve.s2||0)))*Math.pow(1+O,_),y=Q+$,U=_*12,j=M*Math.pow(1+V,U),K=V?(Math.pow(1+V,U)-1)/V:U,H=U?Math.max(0,(y-j)/K):0,he=ve=>Array.from({length:_+1},(Ue,Fe)=>{let $e=Fe*12;return[Fe?`Age ${m.now+Fe}`:"Now",M*Math.pow(1+V,$e)+ve*(V?(Math.pow(1+V,$e)-1)/V:$e)]});return{y:_,need:y,live:Q,hill:$,expF:te,will:j+m.sip*K,sip:H,ok:_>0&&j+m.sip*K>=y,a:he(m.sip),b:he(H)}}async function A(){let m=L=>(L=String(L??""),/^[=+\-@]/.test(L)&&(L="'"+L),/[",\n]/.test(L)?'"'+L.replace(/"/g,'""')+'"':L),M=Object.fromEntries(be().map(L=>[L.id,L.n])),_=[["Date","Type","Amount","Category","Note","Paid by","For","Wallet","To wallet"],...u(d).sort((L,O)=>L.d.localeCompare(O.d)).map(L=>[L.d,{in:"Received",out:"Spent",tr:"Moved"}[L.t],L.a,L.c,L.n,Tt[L.by],Tt[L.f],M[L.w]||"",M[L.w2]||""])].map(L=>L.map((O,V)=>V===2?O:m(O)).join(",")).join(`
`);try{let L=await window.claude?.use("downloads");if(!L)throw 0;await L.save({filename:`money-${d}.csv`,data:"\uFEFF"+_})}catch{try{await navigator.clipboard.writeText(_),Ct("Copied as text. Paste it into a sheet")}catch{Ct("Saving files isn\u2019t available here")}}}let se=[["overview","Overview"],["entries","Entries"],["budgets","Budgets"],["accounts","Accounts"],["bills","Bills"],["goals","Goals"],["wealth","Wealth"],["future","Retirement"],["review","Money date"]],de=m=>{v=m,B&&i()};function ue(){return B?[g("div",{className:"tabs",role:"group","aria-label":"Money sections"},se.map(([m,M])=>g("button",{"aria-pressed":m===v,onclick:()=>{v=m,i();let _=document.querySelector(".tabs").getBoundingClientRect().top+scrollY-12;scrollY>_&&scrollTo(0,_)}},M))),..._e[v]()]:[g("section",{className:"pane lock"},...Ae())]}function pe(){Pe(),je();let m=Object.entries(o().hist||{}).sort().slice(-12);if(xt("nw")&&it("nw",[{pts:m.map(([M,_])=>[oi(M,{month:"short",year:"2-digit"}),_]),c:"#8fc7a8",fill:1}],vr,!1),xt("yr")&&ct("yr",Array.from({length:Pr()?6:12},(M,_)=>{let L=Xi(Ke().slice(0,7),_-(Pr()?5:11)),O=b(L);return[oi(L,{month:"short"}),O.in,O.out]})),xt("cf")){let M=k(Yr(Ke(),60)),_=me().cash,L=qe(),O=ft(Qe().filter(Q=>!Q.inc),Q=>Q.a*(Sv[Q.f]||1))+ft(l("loans").filter(Q=>Q.o>0),Q=>Q.emi||0),V=L?Math.max(0,(L.out-O)/30.4):0,q=_,D=[1e15,""],te=Array.from({length:61},(Q,$)=>{let y=Yr(Ke(),$);return q+=ft(M.filter(U=>U.d===y),U=>U.a)-($?V:0),q<D[0]&&(D=[q,y]),[pr(y,{day:"numeric",month:"short"}),q]});it("cf",[{pts:te,c:D[0]<0?"#e09a86":"#8fb6ca",fill:1}]),xt("cfMsg").textContent=D[0]<0?`You could run short around ${pr(D[1],{day:"numeric",month:"long"})}, by about ${Je(Math.round(-D[0]))}.`:`The lowest point is about ${Je(Math.round(D[0]))}, around ${pr(D[1],{day:"numeric",month:"long"})}.`}if(xt("fut")){let M={now:35,at:55,to:85,exp:Math.round((qe()?.out>5e3?qe().out:6e4)/1e3)*1e3,inf:6,ret:11,post:7,sip:ft(l("assets"),L=>L.sip||0)||2e4,...o().plan||{}},_=Ft(M,ft(l("assets").filter(L=>L.k!=="real_estate"),L=>L.v));it("fut",[{pts:_.b,c:"#d9a86a",dash:[6,5]},{pts:_.a,c:"#8fc7a8",fill:1}])}}return{page:ue,gate:Ne,quick:F,tab:de,setPin(){B||!X()?m():Ne(m);function m(){x="new",T="",Y=()=>{},Zr("Money PIN",()=>g("div",{className:"lock",style:"width:auto;padding:0"},...Ae()))}},hasPin:()=>!!X(),open:()=>B,leave(){xe(),x="",Y=null},after:pe,tick(){}}}var o_={heart:"M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z",link:"M9.500 14.500l5-5M10.500 7l1.700-1.700a4.600 4.600 0 016.500 6.500L17 13.500M13.500 17l-1.700 1.700a4.600 4.600 0 01-6.500-6.500L7 10.500",eye:"M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.200a2.800 2.800 0 100 5.600 2.800 2.800 0 000-5.600z",sheet:"M5 3.500h14v17H5zM5 9h14M5 14.500h14M11 9v11.500",more:"M5.500 12h.01M12 12h.01M18.500 12h.01",key:"M8 11.500a4 4 0 100 8 4 4 0 000-8zM11 12.700L19.500 4.200M16 7.700l2.800 2.800M13.500 10.200l1.800 1.800",shield:"M12 3l7.500 2.800v5.700c0 4.600-3.100 8-7.500 9.500-4.400-1.500-7.500-4.900-7.500-9.500V5.800zM8.800 12l2.300 2.300 4.200-4.500",clock:"M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500V12l3 2",pause:"M9 6v12M15 6v12",plus:"M12 5v14M5 12h14",home:"M3.500 11.500L12 4.500l8.500 7M6 9.500V19.500h12V9.500M10 19.500v-5h4v5",people:"M9 11.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 19.500c.4-3.600 2.900-5.500 6.500-5.500s6.100 1.900 6.500 5.500M15.500 4.900a3.500 3.500 0 010 6.300M18 14.600c2 .8 3.200 2.500 3.500 4.900",log:"M3 12h4l2.500-6.500 5 13L17 12h4",pencil:"M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z",lock:"M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3",door:"M14 4H5.500v16H14M10 12h10.500M17 8.500l3.500 3.500-3.500 3.500",camera:"M4 8h3.500L9 5.500h6L16.500 8H20v11H4zM12 10a3.300 3.300 0 100 6.600 3.300 3.300 0 000-6.600z",copy:"M9 9h11v11H9zM15 9V4H4v11h5",again:"M19.500 12a7.500 7.500 0 11-2.300-5.400M19.500 4v4.500H15",gate:"M4 20.500V9.500a8 8 0 0116 0v11M4 13h16M9 4v16.500M15 4v16.500"},$r=e=>{let t=document.createElement("span");return t.className="gi",t.setAttribute("aria-hidden","true"),t.innerHTML=`<svg viewBox="0 0 24 24"><path d="${o_[e]}"/></svg>`,t},qi=(e,t,r,i="")=>g("button",{type:"button",className:"icb "+i,title:t,"aria-label":t,onclick:r},$r(e)),Ev=(e,t,r)=>g("a",{className:"icb",title:t,"aria-label":t,href:r,target:"_blank",rel:"noopener"},$r(e)),ya={},qu={};try{ya=JSON.parse(localStorage.getItem("bh.pics"))||{}}catch{}async function Yu(e){let t=e.filter(([i,a])=>a&&ya[i]?.[0]!==a&&qu[i]!==a);if(!t.length)return;t.forEach(([i,a])=>qu[i]=a);let r=await qr("pics",{ids:t.map(i=>i[0])});if(!r.ok){t.forEach(([i])=>delete qu[i]);return}Object.assign(ya,r.pics),Vi("bh.pics",ya),Qs()}var Tv=(e,t)=>e&&t&&ya[e]?.[0]===t?ya[e][1]:"",Av=(e,t)=>(t&&(e.classList.add("pic"),e.replaceChildren(g("img",{src:t,alt:""}))),e),ro=(e,t="")=>{let r=g("i",{className:"face "+(e.home||"both")+" "+t,textContent:e.role==="master"?"":(e.name||"?")[0].toUpperCase()});return e.role==="master"&&(r.innerHTML="<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width:58%;height:58%\"><path fill=\"currentColor\" d=\"M12 2.500a7.500 7.500 0 0 0-7.500 7.500v11l2.500-2 2.500 2 2.500-2 2.500 2 2.500-2 2.500 2V10A7.500 7.500 0 0 0 12 2.500z\"/><circle cx=\"9.300\" cy=\"10.500\" r=\"1.400\" fill=\"#141a30\"/><circle cx=\"14.700\" cy=\"10.500\" r=\"1.400\" fill=\"#141a30\"/></svg>"),Av(r,Tv(e.id,e.pv))};async function l_(e){let t=URL.createObjectURL(e),r=new Image;try{r.src=t,await r.decode();let i=Math.min(r.naturalWidth,r.naturalHeight),a=g("canvas",{width:256,height:256}),n=a.getContext("2d");n.fillStyle="#20262c",n.fillRect(0,0,256,256),n.imageSmoothingQuality="high",n.drawImage(r,(r.naturalWidth-i)/2,(r.naturalHeight-i)/2,i,i,0,0,256,256);for(let s=.86;s>.2;s-=.12){let o=a.toDataURL("image/jpeg",s);if(o.length<44e3)return o}}catch{}finally{URL.revokeObjectURL(t)}return""}function Cv(e,t,r){let i=g("input",{type:"file",accept:"image/*",hidden:!0,onchange:async()=>{let h=i.files[0];if(!h)return;a.classList.add("busy");let c=await l_(h);c?await s({pic:c},"Photo saved"):Ct("That file could not be opened as a photo"),a.classList.remove("busy")}}),a=g("button",{type:"button",className:"bigface","aria-label":e.pv?"Change photo":"Add a photo",onclick:()=>i.click()},ro(e),g("span",{className:"cam"},$r("camera"))),n=g("input",{value:e.name,maxLength:40,required:!0,"aria-label":"Name",autocomplete:"off",spellcheck:!1}),s=async(h,c)=>{let u=await t(h);u?Ct(u):(Ct(c),r())},o=g("button",{className:"btn sm",textContent:"Save",hidden:!0}),l=g("form",{className:"namer"},n,o);return n.oninput=()=>o.hidden=n.value.trim()===e.name||n.value.trim().length<2,l.onsubmit=async h=>{h.preventDefault(),n.value.trim()!==e.name&&(o.disabled=!0,await s({name:n.value.trim()},"Name changed. Sign in with it from now on"),o.disabled=!1)},g("div",{className:"profile"},a,i,l,e.pv?$u("Remove photo",()=>s({pic:""},"Photo removed")):null)}async function h_(e){let t=await qr("profile",e);if(!t.ok)return Yi(t);ht.you=t.you,Vi("bh.web",ht),e.pic&&t.you.pv&&(ya[t.you.id]=[t.you.pv,e.pic],Vi("bh.pics",ya)),Qs()}var Rv={pic:"That photo could not be saved. Try another one.",soon:"Almost there. The gate opens as soon as your place on the hill is ready.",nokey:"That key does not fit, or it is too old. Check it, or ask for a new one.",wrong:"That name and password don\u2019t match.",wait:e=>`Too many tries. Wait ${e||5} minutes, then try again.`,off:"This account is paused for now.",offline:"Can\u2019t reach the hill right now. Check your internet and try again.",busy:"Someone else is saving. Try again in a moment.",short:"Use at least 4 digits or letters. Not 0000, and not your own name.",same:"Pick a different password from the one you have now.",server:"Something went wrong on our side. Try again.",taken:"That name is already used.",homes:"That family already has two people with full access. Add them as look only.",otherfam:"This link belongs to one family, and that account isn\u2019t in it.",needlink:"That family needs an English name for its link. Use Add a family to choose it.",ownlink:e=>"Sign in at your family\u2019s own link: "+(e=>{let t=location.pathname.replace(/[^/]*$/,"");return location.origin+t+(e?(t==="/"?"":"?f=")+e:"")})(e).replace("https://",""),gonelink:"This link has been replaced. Ask for the new one.",closed:"Sign-ups have just closed.",famtaken:"There is already a family with that name.",nofam:"Pick a family first.",self:"You can\u2019t do that to your own account.",bad:"Check the name and try again.",signin:"You were signed out. Sign in again.",full:"There is no more room for people."},Yi=e=>{let t=Rv[e.err];return typeof t=="function"?t(e.msg):t||Rv.server},hi=(e,t)=>{let r=g("input",{required:!0,...t}),i=g("div",{className:"pw"},r);if(t.type==="password"){let a=g("button",{type:"button",textContent:"Show","aria-label":"Show password",onclick:()=>{let n=r.type==="password";r.type=n?"text":"password",a.textContent=n?"Hide":"Show"}});i.append(a)}return[r,g("label",{},e,i)]},Zu=(e,t,r,i,a,...n)=>{let s=g("p",{className:"err",role:"alert"}),o=g("button",{className:"btn big",textContent:i}),l=g("form",{className:"login"},g("img",{src:"mark.png",alt:"Zavro Haven",className:"logo"}),e?g("h1",{textContent:e}):null,t?g("p",{textContent:t}):null,r.map(h=>h[1]),s,o,...n);return l.onsubmit=async h=>{if(h.preventDefault(),o.disabled)return;s.textContent="",o.disabled=!0,o.textContent="One moment";let c=await a();o.disabled=!1,o.textContent=i,c&&(s.textContent=c,l.classList.remove("no"),l.offsetWidth,l.classList.add("no"))},l},$u=(e,t)=>g("button",{type:"button",className:"plain",textContent:e,onclick:t});function io(e,t,r){let i=hi("Name",{autocomplete:"username",autocapitalize:"words",spellcheck:!1,name:"username",maxLength:40}),a=hi("Password",{type:"password",autocomplete:"current-password",name:"password"}),n=g("div",{className:"foot"},$u("Forgot your password?",()=>i[0].value.trim()?kf_(e,i[0].value.trim()):(xt("gateIn").querySelector(".err").textContent="Type your name first.",i[0].focus())));xt("gateIn").replaceChildren(Zu("","",[i,a],"Open the gate",async()=>{let s=await vv(i[0].value,a[0].value);if(!s.t)return Yi(s);s.you.must?Pv(e,a[0].value):e()},n)),t&&(xt("gateIn").querySelector(".err").textContent=Yi({err:t})),r&&(i[0].value=r),innerWidth>820&&(r?a:i)[0].focus(),yv().then(s=>{n.isConnected&&(s.gone&&(xt("gateIn").querySelector(".err").textContent=Yi({err:"gonelink"})),s.open&&n.isConnected&&n.append($u("New here? Create an account",()=>c_(e,s.fam))))})}function kf_(e,t){let r=/^ghost(\.zavro)?$/i.test(t),i=hi("Key",{autocomplete:"off",autocapitalize:"none",spellcheck:!1,maxLength:60}),a=hi("New password",{type:"password",autocomplete:"new-password",minLength:4}),n=g("div",{className:"kg",innerHTML:"<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><svg viewBox=\"0 0 48 24\"><path fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 12h23M36 12v6M43 12v5\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\"/></svg>"}),s=qr("forgot",{n:t,t:void 0});n.setAttribute("aria-hidden","true"),xt("gateIn").replaceChildren(Zu("A key for you",r?"It is in your Google Sheet ___Zavro Haven Ghost, on the tab Keys. It works for 30 minutes.":"Ask the person who gave you this login to read it from their sheet. It works for 30 minutes.",[[null,n],i,a],"Turn the key",async()=>{let l=await s;if(l.err)return s=qr("forgot",{n:t,t:void 0}),Yi(l);let o=await qr("unlock",{n:t,k:i[0].value,p:a[0].value,t:void 0});if(!o.ok)return Yi(o);let h=await vv(t,a[0].value);if(!h.t)return Yi(h);e()},$u("Back to sign in",()=>io(e,void 0,t)))),innerWidth>820&&i[0].focus()}function c_(e,t){let r=hi("Name",{autocomplete:"username",autocapitalize:"words",spellcheck:!1,name:"username",maxLength:40}),i=hi("Family name",{maxLength:40,required:!1}),a=hi("Password",{type:"password",autocomplete:"new-password",minLength:4}),n=hi("Confirm password",{type:"password",autocomplete:"new-password"});xt("gateIn").replaceChildren(Zu("Create your account","",t?[r,a,n]:[r,i,a,n],"Create my account",async()=>{if(a[0].value!==n[0].value)return n[0].focus(),"The two passwords don\u2019t match.";let s=await xv(r[0].value,a[0].value,i[0].value);if(!s.ok)return Yi(s);u_(e,s.name)},$u("I already have an account",()=>io(e))))}function u_(e,t){let r=setInterval(()=>{an=Math.min(6.7,(an??5.2)+.03),Zn(),an>=6.7&&clearInterval(r)},60);an=li?6.7:5.2,Zn(),xt("gateIn").replaceChildren(g("div",{className:"login fresh"},g("img",{src:"mark.png",alt:"",className:"logo"}),g("h1",{textContent:`Hello, ${t}`}),g("p",{className:"lead",textContent:"A new morning on the hill, and it has your name on it."}),g("p",{textContent:"Your account is ready."}),g("button",{className:"btn big",textContent:"Check now",onclick:()=>{clearInterval(r),an=null,Zn(),io(e,"",t)}})))}function Pv(e,t){let r=hi("One-time password",{type:"password",autocomplete:"current-password"}),i=hi("New password",{type:"password",autocomplete:"new-password",minLength:4,placeholder:"4 digits or more"}),a=hi("New password again",{type:"password",autocomplete:"new-password"});xt("gateIn").replaceChildren(Zu(`Welcome, ${qt()?.name||""}`,"This is your new beginning. Open your wings.",t?[i,a]:[r,i,a],"Save and go in",async()=>{if(i[0].value!==a[0].value)return"The two new passwords don\u2019t match.";let n=await Wu(t||r[0].value,i[0].value);if(!n.ok)return Yi(n);e()})),xt("gateIn").querySelector(".logo").replaceWith(g("div",{className:"bf","aria-hidden":"true",innerHTML:'<svg viewBox="-110 -76 220 146"><defs><radialGradient id="bfw" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="112"><stop offset="0" stop-color="#fff3d6" stop-opacity=".95"/><stop offset=".45" stop-color="#e9c88b" stop-opacity=".8"/><stop offset="1" stop-color="#c98f5a" stop-opacity=".5"/></radialGradient></defs><g><g class="h"><path class="f" d="M3 0C24 2 52 0 68 8 78 18 72 38 58 48 48 56 38 64 28 58 16 46 8 26 3 12Z"/><path class="v" d="M3 3C28 8 48 12 71 19M3 5C26 18 46 28 63 43M3 8C18 26 30 42 41 58"/></g><g class="w"><path class="f" d="M3-10C18-46 58-72 96-66 104-64 102-52 96-42 90-28 84-14 70-4 48 4 20 4 3 0Z"/><path class="v" d="M3-8C30-34 60-52 98-59M3-6C34-24 62-36 95-42M3-4C34-14 58-20 86-23M3-2C30-6 50-8 74-7"/></g></g><g transform="scale(-1 1)"><g class="h"><path class="f" d="M3 0C24 2 52 0 68 8 78 18 72 38 58 48 48 56 38 64 28 58 16 46 8 26 3 12Z"/><path class="v" d="M3 3C28 8 48 12 71 19M3 5C26 18 46 28 63 43M3 8C18 26 30 42 41 58"/></g><g class="w"><path class="f" d="M3-10C18-46 58-72 96-66 104-64 102-52 96-42 90-28 84-14 70-4 48 4 20 4 3 0Z"/><path class="v" d="M3-8C30-34 60-52 98-59M3-6C34-24 62-36 95-42M3-4C34-14 58-20 86-23M3-2C30-6 50-8 74-7"/></g></g><path class="b" d="M0-17C3-17 3.4-9 3-2 3 10 2 24 0 30-2 24-3 10-3-2-3.4-9-3-17 0-17Z"/><path class="a" d="M1-16C4-30 10-40 19-45M-1-16C-4-30-10-40-19-45"/></svg>'})),innerWidth>820&&i[0].focus()}var Nv=()=>Zr("Change password",e=>{let t=hi("Current password",{type:"password",autocomplete:"current-password"}),r=hi("New password",{type:"password",autocomplete:"new-password",minLength:4}),i=g("p",{className:"err",role:"alert"}),a=g("form",{className:"stack login"},t[1],r[1],i,g("button",{className:"btn",textContent:"Change password"}));return a.onsubmit=async n=>{n.preventDefault();let s=await Wu(t[0].value,r[0].value);if(!s.ok){i.textContent=Yi(s);return}e(),Ct("Password changed")},a}),Ju=e=>{if(!e)return"Not signed in yet";let t=(Date.now()-e)/6e4,r=(i,a)=>`Signed in ${i} ${a}${i===1?"":"s"} ago`;return t<2?"Signed in just now":t<60?r(t|0,"minute"):t<1440?r(t/60|0,"hour"):r(t/1440|0,"day")},Ku={master:"Ghost",member:"Home and money",viewer:"Look only",waiting:"Waiting for a family"},Lv={master:"shield",member:"key",viewer:"eye",waiting:"clock"},Iv=g("div",{className:"hist"}),d_=e=>e.length?e.map(t=>g("div",{className:"row"},g("time",{textContent:new Date(t[0]).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}),g("span",{className:"t"},g("b",{textContent:t[1]})," "+(t[4]||" ")[0].toLowerCase()+(t[4]||"").slice(1),g("small",{textContent:[t[2],t[3],t[5]].filter(Boolean).join(", ")})))):[Ut("Nothing found.")];function p_(e){let t=null,r=!1,i="",a=()=>t.hist.filter(x=>!i||x.join(" ").toLowerCase().includes(i)),n=async(x,P={})=>{r=!0,e();let N=await qr("admin",{do:x,...P});if(r=!1,N.ok)t=N;else{if(N.err==="signin")return sessionStorage.setItem("bh.why","signin"),await eo(),location.reload();Ct(Yi(N))}return e(),N.show&&Ct(x==="add"?N.show.name+" added":"Password reset for "+N.show.name),N.ok},s=x=>t.fams.find(P=>P.id===x)?.name||"",o=()=>[...t.fams.map(x=>[x.id,x.name]),["new","A new family"]],l=[["member","Home and money"],["viewer","Look only"]],h=(x,P,N,G)=>{Dt(x,[...P,["fam","Family","select",N.fam||t.fams[0]?.id,o()],["famname","Name of the new family","text",N.note||"",{optional:1,ph:"Ravi and Mary"}],["role","What they can do","select",N.role||"member",l]],G);let J=[...document.querySelectorAll("#sheet select")],ee=[...document.querySelectorAll("#sheet label")].find(Y=>Y.textContent.startsWith("Name of the new")),X=()=>{let Y=J[1].value==="master";J[0].closest("label").hidden=Y,ee.hidden=Y||J[0].value!=="new"},ae=g("div",{className:"picks",role:"group","aria-label":"What they can do"},l.map(([Y,xe])=>g("button",{type:"button","aria-pressed":J[1].value===Y,onclick:ge=>{J[1].value=Y,ae.querySelectorAll("button").forEach(Te=>Te.setAttribute("aria-pressed",Te===ge.currentTarget)),X()}},$r(Lv[Y]),xe)));J[1].hidden=!0,J[1].after(ae),J.forEach(Y=>Y.addEventListener("change",X)),X()},c=(x={})=>h("Add a person",[["name","Their name","text",""]],x,P=>n("add",P)),u=x=>{let P=t.fams.find(N=>N.id===x.want)||t.fams.find(N=>x.note&&N.name.toLowerCase()===x.note.toLowerCase());h("Place "+x.name,[],{fam:x.fam||P?.id||(x.note?"new":""),note:P?"":x.note,role:x.role==="waiting"?"member":x.role},N=>n("assign",{id:x.id,...N}))},p=x=>Zr(`Remove ${x.name}?`,P=>g("div",{className:"stack",style:"gap:14px"},g("p",{className:"soft",textContent:"Their account is deleted and can\u2019t be brought back. What the family shared stays with the family. Their own pages stay in the sheet."}),g("div",{className:"form"},st("Keep account",P,"quiet"),st("Remove "+x.name,()=>{P(),n("remove",{id:x.id})})))),f=x=>Zr(x.name,P=>g("div",{className:"stack"},Cv(x,async N=>{let G=await qr("admin",{do:"pic"in N?"pic":"name",id:x.id,...N});if(!G.ok)return Yi(G);t=G,"pic"in N&&Yu(t.users.map(J=>[J.id,J.pv])),e()},()=>{let N=t.users.find(G=>G.id===x.id);N?f(N):P()}),g("p",{className:"soft mid"},Ju(x.seen)),[["Family and access",[s(x.fam),Ku[x.role]].filter(Boolean).join(", "),()=>u(x)],["Reset password","Back to the first password, and signs them out",()=>n("reset",{id:x.id})],x.role==="member"&&[x.money?"Close Money for them":"Open Money for them",x.money?"They won\u2019t see any amounts":"They will see the family\u2019s money",()=>n("money",{id:x.id,v:x.money?0:1})],["Sign out everywhere","On every phone and computer",()=>n("out",{id:x.id})],[x.off?"Open account":"Pause account",x.off?"They can sign in again":"They can\u2019t sign in until you open it",()=>n("off",{id:x.id,v:x.off?0:1})],["Remove account","Deletes it for good",()=>p(x)]].filter(Boolean).map(([N,G,J])=>g("button",{className:"row",onclick:()=>{P(),J()}},g("span",{className:"t"},g("b",{textContent:N}),g("small",{textContent:G})))))),b=x=>g("button",{type:"button",className:"seat"+(x.off?" off":""),title:`${Ku[x.role]}. ${x.off?"Paused":Ju(x.seen)}`,"aria-label":`${x.name}, ${Ku[x.role]}${x.off?", paused":""}`,onclick:()=>x.you?Yn():f(x)},g("span",{className:"pf"},ro(x),g("span",{className:"bd "+x.role},$r(x.off?"pause":Lv[x.role])),!x.off&&x.seen&&Date.now()-x.seen<9e5?g("span",{className:"dot"}):null),g("b",{textContent:x.name}),x.role==="member"&&!x.money?g("small",{},"Money closed"):x.must?g("small",{},"Not in yet"):null),S=(x,P)=>g("button",{type:"button",className:"seat empty","aria-label":P,title:P,onclick:x},g("span",{className:"pf"},g("i",{className:"face"},$r("plus"))),g("b",{textContent:"Add"})),v=(x,P,N,G,J)=>g("button",{type:"button",className:"tile"+(J?" hot":""),onclick:()=>xt(G)?.scrollIntoView({behavior:li?"auto":"smooth",block:"start"})},$r(x),g("b",{className:"num",textContent:P.toLocaleString("en-IN")}),g("span",{textContent:N})),d=12,R=(e=>{let t=location.pathname.replace(/[^/]*$/,"");return location.origin+t+(e?(t==="/"?"":"?f=")+e:"")}),w=async(x,P)=>{try{await navigator.clipboard.writeText(x),Ct(P)}catch{Zr("Link",()=>g("p",{className:"once",style:"font-size:1rem",textContent:x}))}},I=async x=>{let P=R(x.code);if(navigator.share&&matchMedia("(pointer:coarse)").matches)try{await navigator.share({title:"Our home",text:"Our home, "+x.name,url:P});return}catch(N){if(N.name==="AbortError")return}w(P,"Link for "+x.name+" copied")},FF=(T,N,K,G)=>{Dt(T,[["name","Family name","text",N],["link","Name for the link, in English","text",K,{optional:1,ph:"anbu"}]],G);let[A,B]=document.querySelectorAll("#sheet input"),X=()=>{let V=A.value.trim(),U=!!V&&(!/[a-z0-9]/i.test(V.normalize("NFKD"))||/^(ghost|ghost[ .]zavro|admin|administrator|office|support|zavro|zavro haven)$/i.test(V));B.closest("label").hidden=!U,B.required=U,B.disabled=!U};B.pattern=".*[A-Za-z0-9].*",B.title="Use English letters or numbers",A.addEventListener("input",X),X()},ie=x=>Zr(x.name,P=>g("div",{className:"stack"},g("div",{className:"row gr"},$r("link"),g("span",{className:"t"},"Private link",g("small",{textContent:"Only this family can sign in with it"})),st(matchMedia("(pointer:coarse)").matches&&navigator.share?"Share":"Copy",()=>I(x),"quiet sm")),g("p",{className:"once",style:"font-size:.95rem",textContent:R(x.code)}),[["Rename family","Also changes their link and their sheet\u2019s name",()=>FF("Rename family",x.name,x.link,N=>n("famname",{id:x.id,...N}))]].map(([N,G,J])=>g("button",{className:"row",onclick:()=>{P(),J()}},g("span",{className:"t"},g("b",{textContent:N}),g("small",{textContent:G})))))),z=()=>{let x=t.door;if(!x.open)return"Closed";if(!x.until)return"Open until you close it";let P=Math.max(1,Math.round((x.until-Date.now())/6e4));return`Open for ${P>90?Math.round(P/60)+" hours":P+" minutes"} more`},B=()=>{let x=g("button",{type:"button",className:"switch",role:"switch","aria-checked":!!t.door.open,"aria-label":"Let new people sign up",disabled:r,onclick:()=>n("door",{h:t.door.open?-1:24})},g("i"));return ut("The gate","w6",g("div",{className:"row gr"},$r("key"),g("span",{className:"t"},"Common link",g("small",{textContent:"Tells each person their family\u2019s link"})),qi("copy","Copy the common link",()=>w(R(),"Common link copied"))),g("div",{className:"row gr"},$r("lock"),g("span",{className:"t"},"Ghost link",g("small",{textContent:"Only Ghost can sign in here"})),Ev("sheet","Open the master sheet",t.sheet),qi("copy","Copy the Ghost link",()=>w(R("ghost"),"Ghost link copied"))),g("div",{className:"row gr"},$r("gate"),g("span",{className:"t"},"New sign-ups",g("small",{textContent:z()})),x),!!t.door.open&&xa([[1,"1 hour"],[24,"1 day"],[168,"1 week"],[0,"Always"]],t.door.until?null:0,P=>n("door",{h:P}),"Keep sign-ups open for"))},C=x=>{let P=x.find(N=>N.you)||x[0];return ut("You","w6",g("div",{className:"boss"},g("button",{type:"button",className:"bigface","aria-label":"Change your photo or name",onclick:()=>Yn()},ro(P),g("span",{className:"cam"},$r("camera"))),g("div",{className:"t"},g("b",{textContent:P.name}),g("small",{className:"soft",textContent:Ju(P.seen)})),g("div",{className:"ics"},qi("pencil","Change your name or photo",()=>Yn()),qi("lock","Change your password",Nv),qi("door","Sign out",async()=>{await eo(),location.reload()}))),x.length>1?g("div",{className:"seats"},x.filter(N=>N!==P).map(b)):null)},T=x=>{let P=t.users.filter(G=>G.fam===x.id).sort((G,J)=>!!J.home-!!G.home),N=P.filter(G=>G.role==="member").length;return g("section",{className:"pane fam"},g("div",{className:"head"},g("h2",{textContent:x.name}),qi("more","Family details and private link",()=>ie(x),"bare")),g("div",{className:"seats"},P.map(b),S(()=>c({fam:x.id,role:N<2?"member":"viewer"}),"Add a person to "+x.name)),g("div",{className:"ics wide"},qi("eye","Look inside "+x.name,()=>vh(x.id)),Ev("sheet","Open the Google Sheet of "+x.name,x.sheet)))};return{load:()=>n("view"),page(){if(!t)return[ut("People","w7",Ut(r?"Opening the control room":"The control room could not be opened."),!r&&st("Try again",()=>n("view")))];let x=t.users.filter(G=>G.role==="waiting"),P=t.users.filter(G=>G.role==="master"),N=()=>{let G=a();Iv.replaceChildren(...d_(G.slice(0,d)),...G.length>d?[st("Show more",()=>(d+=24,N()),"quiet sm")]:[])};return hd={fams:t.fams.length,wait:x.length},Mt?.city?.(hd),N(),Yu(t.users.map(G=>[G.id,G.pv])),[g("div",{className:"tiles"},v("home",t.fams.length,t.fams.length===1?"Family":"Families","fams"),v("people",t.users.length-x.length,"People","fams"),v("clock",x.length,"Waiting",x.length?"waiting":"gatebox",x.length),v("log",t.lines,"Changes","log")),x.length?g("section",{className:"pane w12",id:"waiting"},g("div",{className:"head"},g("h2",{textContent:"Waiting at the gate"})),g("div",{className:"guests"},x.map(G=>g("div",{className:"guest"},ro(G),g("div",{className:"t"},g("b",{textContent:G.name}),G.note?g("small",{className:"soft",textContent:G.note}):null),st("Place",()=>u(G),"sm"),qi("more","More for "+G.name,()=>f(G),"bare"))))):null,g("div",{className:"fams",id:"fams"},t.fams.map(T),g("button",{type:"button",className:"pane fam newfam",onclick:()=>FF("Add a family","","",async G=>{let M=await n("fam",G);return M&&Ct(G.name+" added"),M})},$r("plus"),"Add a family")),B(),C(P),(G=>(G.id="log",G))(ut(wt("Log",qi("again","Refresh the log",()=>n("view"),"bare")),"w12",g("input",{type:"search",placeholder:"Search the log","aria-label":"Search the log",value:i,oninput:G=>{i=G.target.value.toLowerCase(),d=12,N()}}),Iv))]}}}var Zi=null,Hn="wait",cr="home",an=null,Mt=null,Jr=Ke().slice(0,7),Ai=Ke(),Mh="all",m_={},Vn=()=>qt()?.role==="master"&&!Ei(),bh=()=>qt()?.role==="viewer",Qu=e=>Vn()?e==="room":e!=="room"&&(bh()?e!=="me"&&(e!=="money"||!!qt()?.view):e!=="money"||!!qt()?.money),Nr=()=>Zi||"isaac",Lr=()=>Nr()==="isaac"?"jenny":"isaac",Ci=Yy(Nr),_a=()=>zt("home"),Qt=e=>_t("home",e),Gn=()=>{let e=new Date;return e.getHours()+e.getMinutes()/60},Uv=()=>an??Gn(),Dv=e=>e>=5.2&&e<7.3?"dawn":e>=7.3&&e<17?"day":e>=17&&e<19.3?"dusk":"night",Ov=()=>[["both","Both"],...kn()],Sh=()=>Object.keys(gh()).filter(e=>/^plan-/.test(e)).flatMap(e=>Rr(zt(e).t).map(t=>({...t,doc:e})));function Wn(e,t=Sh()){return t.filter(r=>r.rep?r.d<=e&&(r.rep==="daily"||r.rep==="weekly"&&nr(e,r.d)%7===0||r.rep==="monthly"&&(r.d.slice(8)===e.slice(8)||+r.d.slice(8)>+e.slice(8)&&Yr(e,1).slice(8)==="01")||r.rep==="yearly"&&r.d.slice(5)===e.slice(5)):r.d===e).map(r=>({...r,on:e,ok:r.rep?!!r.done?.[e]:!!r.ok})).sort((r,i)=>(r.at||"99").localeCompare(i.at||"99"))}var Fv=e=>{_t(e.doc,{t:{[e.id]:e.rep?{done:{[e.on]:!e.ok}}:{ok:!e.ok}}}),e.ok||Ct(e.sp?"Celebrated":"Done")},jn=(e,t=Ke())=>Dt(e?"Edit plan":"Add a plan",[["x","What","text",e?.x,{ph:"Site visit, dinner out, dentist"}],["d","Date","date",e?.d||t,{half:1}],["at","Time","time",e?.at,{optional:1,half:1}],["who","For","select",e?.who||"both",Ov()],["rep","Repeats","select",e?.rep||"",[["","Just once"],["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["yearly","Every year"]]],["sp","Kind","select",e?.sp?"1":"",[["","Plan"],["1","Special day to count down to"]]]],r=>{let i=r.rep?"plan-rep":"plan-"+r.d.slice(0,7),a=e?.id||sr();e&&e.doc!==i&&_t(e.doc,{t:{[a]:{del:1}}}),_t(i,{t:{[a]:{...r,ok:!!e?.ok&&!r.rep}}}),cr==="plan"&&(Ai=r.d,Jr=r.d.slice(0,7)),yr()},e&&[["Delete",()=>{_t(e.doc,{t:{[e.id]:{del:1}}}),Ct("Plan deleted",()=>_t(e.doc,{t:{[e.id]:{del:0}}}))}]]),kv=e=>g("div",{className:"row"+(e.ok?" done":"")},g("button",{className:"tick",textContent:"\u2713","aria-pressed":e.ok,"aria-label":"Done: "+e.x,onclick:()=>Fv(e)}),g("button",{className:"row",style:"border:0;padding:0",onclick:()=>jn(e)},g("span",{className:"t"},e.x,g("small",{textContent:(e.at?ju(xh(e.at)):"Any time")+(e.rep?", "+e.rep:"")}))),xr(e.who||"both","s")),zv=()=>Sh().filter(e=>e.sp).map(e=>{let t=e.d;return e.rep==="yearly"&&(t=Ke().slice(0,4)+e.d.slice(4),t<Ke()&&(t=+Ke().slice(0,4)+1+e.d.slice(4))),{...e,next:t}}).filter(e=>e.next>=Ke()).sort((e,t)=>e.next.localeCompare(t.next));function f_(e){let t=[],r=g("div",{className:"strip"});return r.append(g("div",{className:"track"},g("i",{style:`width:${jt((Gn()-5)/19)*100}%`}))),r.append(...[[6,"6 am"],[9,"9 am"],[12,"Noon"],[15,"3 pm"],[18,"6 pm"],[21,"9 pm"]].map(([i,a])=>g("span",{className:"hr",style:`left:${(i-5)/19*100}%`,textContent:a})),...e.filter(i=>i.at).map(i=>{let a=jt((xh(i.at)-5)/19)*100,n=t.findIndex(s=>a>s);return n<0&&(n=t.length),t[n]=a+21,g("button",{className:"flag "+(i.who||"both")+(i.ok?" done":"")+(a>80?" endcap":""),style:`left:${a}%;top:${6+n%3*54}px`,onclick:()=>Fv(i),"aria-pressed":i.ok},i.x,g("small",{textContent:ju(xh(i.at))}))}),g("div",{className:"now",style:`left:${jt((Gn()-5)/19)*100}%`})),g("div",{className:"sky",tabIndex:0,"aria-label":"Timeline of today"},r)}var Bv=()=>Rr(_a().notes).sort((e,t)=>(t.t||0)-(e.t||0)),ed=e=>Dt(e?"Edit note":"Leave a note",[["x","Note","area",e?.x]],t=>Qt({notes:{[e?.id||sr()]:{x:t.x,by:e?.by||Nr(),t:e?.t||Date.now()}}}),e&&[["Take it down",()=>Qt({notes:{[e.id]:{del:1}}})]]),g_=e=>{let t=zt("pulse")[e]||{};return t.d===Ke()?t:{h:0,n:t.n||0}};function Hv(e){let t=e===Nr()?{h:Ci.habits().filter(a=>Ci.day().done?.[a.id]).length,n:Ci.habits().length}:g_(e),r=Wn(Ke()).find(a=>!a.ok&&[e,"both"].includes(a.who||"both")),i=g("div",{className:"ring",style:`--p:${t.n?t.h/t.n*100:0};--c:${e==="isaac"?"#63b3bf":"#ee8da6"}`},xr(e));return g("div",{className:"person"},i,g("b",{textContent:Tt[e]}),g("div",{className:"soft",textContent:t.n?`${t.h} of ${t.n} habits`:"Not here yet"}),g("div",{className:"soft",textContent:r?`Next: ${r.x}${r.at?", "+ju(xh(r.at)):""}`:"Nothing left today"}))}function v_(){let e=Gn(),t=Wn(Ke()),r=t.filter(a=>!a.ok),i=r.filter(a=>a.who!==Lr()).length;return[Ei()?qt().fam.name:(e<4?"Still up":e<12?"Good morning":e<17?"Good afternoon":"Good evening")+", "+Tt[Nr()],new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})+". "+(t.length?r.length?Ei()?`${r.length} ${r.length>1?"things":"thing"} left today.`:i?i+(i>1?" things":" thing")+" left for you today.":"You are done for today.":"Everything is done. The bakery lights are on.":"Nothing planned yet.")]}var Xn=(e,t,r,...i)=>g("header",{className:"hero"+(r?" low":""),id:"hero"},g("h1",{textContent:e}),t?g("p",{textContent:t}):null,...i.filter(Boolean)),qn={house:{n:"The cottage",s:"A small, beautiful house with our own gym",cam:"me"},farm:{n:"The farm",s:"Cows, hens and a timber barn",cam:"house"},cafe:{n:"",s:"Our bakery and caf\xE9 on the hill",cam:"plan"},free:{n:"Freedom fund",s:"Enough to live on, for good",cam:"money"}},$i=()=>_a().sign||"Haven Bakehouse",td=e=>({...qn[e],n:e==="cafe"?$i():qn[e].n,...zt("wealth").goals?.["dream-"+e]||{},k:e}),rd=()=>{let e=Object.keys(qn).map(td).filter(t=>t.a>0);return e.length?ft(e,t=>Math.min(t.s2||0,t.a))/ft(e,t=>t.a):0},id={home(){let e=Wn(Ke()),t=_a(),r=t.meals?.[Ke()]?.d,i=Rr(t.shop).filter(l=>!l.ok),a=jv(),n=zv()[0],[s,o]=v_();return[Xn(s,o,0),ut(wt("Today on the hill",st("Add plan",()=>jn(),"sm")),"w12",f_(e)),ut(wt("To do",g("span",{className:"soft",textContent:e.length?`${e.filter(l=>l.ok).length} of ${e.length} done`:""})),"",e.length?e.map(kv):Ut("Add the first thing you two want done today.")),ut("The two of us","",g("div",{className:"duo2"},Hv("isaac"),Hv("jenny"))),ut(wt("Around the house",st("Open",()=>Kr("house"),"quiet sm")),"",g("button",{className:"row",onclick:()=>Vv(Ke(),"d")},g("span",{className:"t"},"Dinner tonight",g("small",{textContent:r?r.x+(r.by?`, ${Tt[r.by]} cooks`:""):"Not decided yet"}))),g("button",{className:"row",onclick:()=>Kr("house")},g("span",{className:"t"},"Shopping",g("small",{textContent:i.length?i.slice(0,4).map(l=>l.x).join(", ")+(i.length>4?` and ${i.length-4} more`:""):"List is clear"})),g("b",{textContent:i.length||""})),g("button",{className:"row",onclick:()=>Kr("house")},g("span",{className:"t"},"Chores",g("small",{textContent:a.length?a.slice(0,3).map(l=>l.x).join(", "):"All caught up"})),g("b",{textContent:a.length||""}))),ut(wt("Fridge notes",st("Add",()=>ed(),"quiet sm")),"w7",Bv().length?g("div",{className:"notes"},Bv().slice(0,8).map(l=>g("button",{className:"note "+l.by,onclick:()=>ed(l)},l.x,g("small",{textContent:Tt[l.by]||""})))):Ut("Leave something sweet, or a reminder. It shows on both phones.")),ut(wt("Our retirement hill",st("Open",()=>Kr("dreams"),"quiet sm")),"w5",g("div",{className:"num",textContent:Math.round(rd()*100)+"%"}),va(rd()),g("p",{className:"soft",style:"margin-top:8px",textContent:"Saved towards the cottage, the farm and "+$i()+". More cows arrive as this grows."}),n&&g("div",{className:"count"},g("div",{className:"num",textContent:nr(n.next)}),g("span",{},n.x,g("small",{className:"soft",style:"display:block",textContent:(nr(n.next)===1?"day":"days")+" to go"}))))]},plan(){let e=Sh().filter(h=>Mh==="all"||(h.who||"both")===Mh||h.who==="both"),t=+Jr.slice(0,4),r=+Jr.slice(5)-1,i=(new Date(t,r,1).getDay()+6)%7,a=new Date(t,r+1,0).getDate(),n=Math.ceil((i+a)/7)*7,s=Wn(Ai,e),o=Pr(),l=zv();return[Xn("Our plans","Tap a day to see it. Both of you can add and change anything here.",1),ut(wt(oi(Jr),st("\u2039",()=>{Jr=Xi(Jr,-1),Ai=Jr+"-01",yr()},"quiet sm"),st("Today",()=>{Jr=Ke().slice(0,7),Ai=Ke(),yr()},"quiet sm"),st("\u203A",()=>{Jr=Xi(Jr,1),Ai=Jr+"-01",yr()},"quiet sm")),"w8",g("div",{style:"max-width:420px;margin-bottom:12px"},xa([["all","Everyone"],...kn()],Mh,h=>{Mh=h,yr()},"Whose plans")),g("div",{className:"cal"},["M","T","W","T","F","S","S"].map(h=>g("span",{textContent:h})),Array.from({length:n},(h,c)=>{let u=Ke(new Date(t,r,c-i+1,12)),p=Wn(u,e);return g("button",{className:"day"+(u.slice(0,7)!==Jr?" out":"")+(u===Ke()?" today":""),"aria-pressed":u===Ai,"aria-label":pr(u,{day:"numeric",month:"long"})+(p.length?`, ${p.length} plans`:""),onclick:()=>{Ai=u,yr()},ondblclick:()=>jn(null,u)},g("b",{textContent:+u.slice(8)}),o?g("div",{className:"dots"},p.slice(0,3).map(f=>g("i",{className:f.who||"both"}))):[p.slice(0,3).map(f=>g("span",{className:"chip "+(f.who||"both"),textContent:f.x})),p.length>3&&g("span",{className:"soft",style:"font-size:.74rem",textContent:`${p.length-3} more`})])}))),ut(wt(Ai===Ke()?"Today":pr(Ai,{weekday:"long",day:"numeric",month:"long"}),st("Add plan",()=>jn(null,Ai),"sm")),"",s.length?s.map(kv):Ut("Nothing on this day."),g("h2",{style:"font-size:1.2rem;margin:20px 0 4px",textContent:"Counting down"}),l.length?l.slice(0,5).map(h=>g("button",{className:"row count",onclick:()=>jn(h)},g("span",{className:"num",textContent:nr(h.next)}),g("span",{className:"t"},h.x,g("small",{textContent:pr(h.next,{day:"numeric",month:"long",year:"numeric"})})))):Ut("Add birthdays, your anniversary or a trip as a special day."))]},house(){let e=_a(),t=Yr(Ke(),-((On(Ke()).getDay()+6)%7)),r=Rr(e.shop).sort((s,o)=>!!s.ok-!!o.ok||(s.t||0)-(o.t||0)),i=Rr(e.chores).map(s=>({...s,next:s.last?Yr(s.last,s.ev):Ke()})).sort((s,o)=>s.next.localeCompare(o.next)),a=Rr(e.docs).sort((s,o)=>(s.d||"9").localeCompare(o.d||"9")),n=g("input",{id:"shopIn",placeholder:"Milk, atta, coffee","aria-label":"Add to shopping list",maxLength:60});return[Xn("The farmhouse","Meals, shopping and the everyday things that keep home running.",1),ut("This week\u2019s table","w12",g("div",{className:"menu"},Array.from({length:7},(s,o)=>{let l=Yr(t,o),h=e.meals?.[l]||{};return g("div",{className:"mday"+(l===Ke()?" today":"")},g("b",{textContent:pr(l,{weekday:"short",day:"numeric"})}),[["l","Lunch"],["d","Dinner"]].map(([c,u])=>{let p=h[c]?.x?h[c]:null;return g("button",{className:p?"f":"",onclick:()=>Vv(l,c)},g("small",{textContent:p&&p.by?`${u}, ${Tt[p.by]}`:u}),p?p.x:"")}))}))),ut(wt("Shopping",r.some(s=>s.ok)&&st("Clear ticked",()=>{let s=r.filter(o=>o.ok);Qt({shop:Object.fromEntries(s.map(o=>[o.id,{del:1}]))}),Ct("Cleared",()=>Qt({shop:Object.fromEntries(s.map(o=>[o.id,{del:0}]))}))},"quiet sm")),"",g("form",{className:"form",onsubmit:s=>{s.preventDefault();let o=n.value.split(",").map(h=>h.trim()).filter(Boolean);if(!o.length)return;n.value="";let l={};o.forEach((h,c)=>l[sr()+c]={x:h,by:Nr(),t:Date.now()+c}),Qt({shop:l}),setTimeout(()=>xt("shopIn")?.focus())}},n,g("button",{className:"btn",textContent:"Add"})),r.length?r.map(s=>g("div",{className:"row"+(s.ok?" done":"")},g("button",{className:"tick",textContent:"\u2713","aria-pressed":!!s.ok,"aria-label":"Got "+s.x,onclick:()=>Qt({shop:{[s.id]:{ok:!s.ok}}})}),g("span",{className:"t",textContent:s.x}),xr(s.by,"s"))):Ut("Separate items with commas to add several at once.")),ut(wt("Chores",st("Add",()=>Gv(),"quiet sm")),"",i.length?i.map(s=>{let o=nr(s.next);return g("div",{className:"row"},g("button",{className:"row",style:"border:0;padding:0",onclick:()=>Gv(s)},xr(s.who,"s"),g("span",{className:"t"},s.x,g("small",{className:o<0?"bad":"",textContent:o<0?`${-o} days late`:o===0?"Due today":`In ${o} days`}))),st("Done",()=>{let l=s.last||"";Qt({chores:{[s.id]:{last:Ke(),...s.turn?{who:s.who==="isaac"?"jenny":"isaac"}:{}}}}),Ct("Nice work",()=>Qt({chores:{[s.id]:{last:l,who:s.who}}}))},"quiet sm"))}):Ut("Add things like laundry or paying the maid, and take turns.")),ut(wt("Papers and renewals",st("Add",()=>Wv(),"quiet sm")),"",a.length?a.map(s=>g("button",{className:"row",onclick:()=>Wv(s)},g("span",{className:"t"},s.x,g("small",{textContent:[s.w,s.d&&`renews ${pr(s.d,{day:"numeric",month:"short",year:"numeric"})}`].filter(Boolean).join(", ")})),s.d&&g("b",{className:nr(s.d)<30?"bad":"",textContent:nr(s.d)<0?"Expired":nr(s.d)+" d"}))):Ut("Insurance, passports, the car\u2019s PUC. Note where each one is kept and when it renews, never its number or password."))]},me(){return[Xn(Tt[Nr()]+"\u2019s corner","Your habits, health and journal.",1),...Ci.page()]},dreams(){let e=Rr(_a().wish).sort((t,r)=>!!t.ok-!!r.ok);return[Xn("The hill we\u2019re building","Tap a dream to walk up to it.",1),...Object.keys(qn).map(t=>{let r=td(t),i=r.a?jt((r.s2||0)/r.a):0;return g("button",{className:"dream "+t,onclick:()=>{Mt?.go(qn[t].cam,.05),scrollTo({top:0,behavior:li?"auto":"smooth"}),setTimeout(()=>y_(r),li?0:1500)}},x_(t),g("h2",{textContent:r.n}),g("span",{textContent:r.s}),va(i),g("small",{style:"margin-top:7px",textContent:r.a?`${Math.round(i*100)}% saved${r.y?`, by ${r.y}`:""}${Br.open()?`. ${vr(r.s2||0)} of ${vr(r.a)}`:""}`:"Set a cost and a year"}))}),ut(wt("Before we get there",st("Add",()=>Dt("Add a wish",[["x","Something to do together","text","",{ph:"See the northern lights"}],["who","Whose idea","select",Nr(),Ov()]],t=>Qt({wish:{[sr()]:t}})),"quiet sm")),"w7",e.length?e.map(t=>g("div",{className:"row"+(t.ok?" done":"")},g("button",{className:"tick",textContent:"\u2713","aria-pressed":!!t.ok,"aria-label":"Done: "+t.x,onclick:()=>Qt({wish:{[t.id]:{ok:!t.ok}}})}),g("span",{className:"t",textContent:t.x}),xr(t.who,"s"),g("button",{className:"x",textContent:"\u2715","aria-label":"Remove "+t.x,onclick:()=>Qt({wish:{[t.id]:{del:1}}})}))):Ut("Trips, classes, small adventures. Tick them off together.")),ut("Can we afford it?","w5",g("p",{className:"soft",style:"margin-bottom:14px",textContent:"The money section works out what the hill costs with inflation, what you need to retire, and how much to put away each month."}),st("Open the retirement plan",()=>{Br.tab("future"),Kr("money")}))]},money(){return[Xn("Money","",1),...Br.page()]},room(){return[g("header",{className:"hero low",id:"hero"},g("h1",{className:"sr",textContent:"Control room"})),...qv.page()]}},x_=e=>{let t=document.createElement("div");return t.innerHTML=`<svg viewBox="0 0 24 24"><path d="${{house:"M3 12l7-6 7 6M5 10.500V19h10v-8.500M15 12h6v7h-6M8 19v-5h4v5",farm:"M4 20V10l3-4 5-2 5 2 3 4v10zM9 20v-7h6v7M9 13l6 7M15 13l-6 7",cafe:"M5 9h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 11h2a2.500 2.500 0 010 5h-2M8 3v3M12 3v3",free:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"}[e]}"/></svg>`,t.firstChild},y_=e=>Br.gate(()=>Dt(e.n,[...e.k==="cafe"?[["sign","Name on the sign","text",$i()]]:[],["a","What it costs at today\u2019s prices (\u20B9)","number",e.a||""],["s2","Saved so far (\u20B9)","number",e.s2||0,{half:1}],["y","Ready by (year)","number",e.y||"",{optional:1,half:1}]],t=>{t.sign&&(Qt({sign:t.sign}),Mt?.setSign(t.sign)),_t("wealth",{goals:{["dream-"+e.k]:{a:t.a,s2:t.s2,y:t.y||0}}})})),Vv=(e,t)=>{let r=_a().meals?.[e]?.[t]||{};Dt((t==="l"?"Lunch, ":"Dinner, ")+pr(e,{weekday:"long"}),[["x","What\u2019s cooking","text",r.x,{optional:1,ph:"Fish curry and rice"}],["by","Who cooks","select",r.by||"",[["","Nobody yet"],...kn(),["out","Eating out"]]]],i=>Qt({meals:{[e]:{[t]:i}}}),r.x&&[["Shop for it",()=>Dt("Ingredients for "+r.x,[["x","Separate with commas","text"]],i=>{let a={};i.x.split(",").map(n=>n.trim()).filter(Boolean).forEach((n,s)=>a[sr()+s]={x:n,by:Nr(),t:Date.now()+s}),Qt({shop:a})})]])};Tt.out="Eating out";var Gv=e=>Dt(e?"Edit chore":"Add a chore",[["x","Chore","text",e?.x],["ev","Every how many days","number",e?.ev||7,{min:"1",half:1}],["who","Whose turn","select",e?.who||Nr(),[...kn()]],["turn","Take turns","select",e?.turn??"1",[["1","Yes, swap each time"],["","No"]]]],t=>Qt({chores:{[e?.id||sr()]:t}}),e&&[["Delete",()=>Qt({chores:{[e.id]:{del:1}}})]]),Wv=e=>Dt(e?e.x:"Add a paper",[["x","What it is","text",e?.x,{ph:"Car insurance"}],["w","Where it is kept","text",e?.w,{optional:1,ph:"Blue folder, bedroom shelf"}],["d","Renews or expires","date",e?.d,{optional:1}]],t=>Qt({docs:{[e?.id||sr()]:t}}),e&&[["Delete",()=>Qt({docs:{[e.id]:{del:1}}})]]),jv=()=>Rr(_a().chores).filter(e=>!e.last||Yr(e.last,e.ev)<=Ke()),__={home:'<path d="M3 18c3-6 6-8 9-8s6 2 9 8M9 10V6l3-2.5L15 6v4M3 18h18"/>',plan:'<path d="M5 6h14v14H5zM5 10h14M9 3v4M15 3v4"/>',house:'<path d="M4 20V10l3-4 5-2 5 2 3 4v10zM9 20v-7h6v7M9 13l6 7M15 13l-6 7"/>',me:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',money:'<path d="M7 5h10M7 9h10M8 5c6 0 6 8 0 8h-1l7 7"/>',dreams:'<path d="M12 3l2.6 5.6 6.100.7-4.500 4.200 1.200 6-5.400-3-5.400 3 1.200-6L3.300 9.300l6.100-.7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',more:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>'},M_={home:"Hill",plan:"Plans",house:"Home",me:"Me",money:"Money",dreams:"Dreams",more:"More"};function b_(){let e=Pr(),t=e?["home","plan","plus","money","more"]:["plus","home","plan","house","me","money","dreams"];if(Vn()){xt("rail").replaceChildren();return}t.splice(0,99,...t.filter(r=>r==="plus"?!bh():r==="more"||Qu(r))),xt("rail").replaceChildren(...t.map(r=>{let i=r===cr||r==="more"&&["house","me","dreams"].includes(cr),a=g("button",{className:r==="plus"?"plus":"","aria-current":i?"page":null,"aria-label":r==="plus"?"Add something":null,onclick:()=>r==="plus"?w_():r==="more"?S_():Kr(r)});return a.innerHTML=`<svg viewBox="0 0 24 24">${__[r]}</svg>`,a.append(r==="plus"?"Add":M_[r]),a}))}var S_=()=>Zr("More",e=>g("div",{className:"stack"},[["me","Me","Habits, water, sleep, gym and journal"],["house","Home","Meals, shopping, chores and papers"],["dreams","Dreams","The cottage, farm and bakery"],["set","Settings","Glass, PIN and your account"]].filter(t=>t[0]==="set"||Qu(t[0])).map(([t,r,i])=>g("button",{className:"row",onclick:()=>{e(),t==="set"?Yn():Kr(t)}},g("span",{className:"t"},g("b",{textContent:r}),g("small",{textContent:i})))))),w_=()=>Zr("Add something",e=>{let t=g("div"),r="money",i=()=>{t.replaceChildren(g("div",{style:"margin-bottom:14px"},xa([["money","Money"],["plan","Plan"],["shop","Shopping"],["note","Note"]],r,a=>{r=a,a==="plan"?(e(),jn()):a==="note"?(e(),ed()):i()},"What to add")),r==="money"?Br.quick(e):(()=>{let a=g("input",{placeholder:"Milk, atta, coffee","aria-label":"Shopping items"});return g("form",{className:"form",onsubmit:n=>{n.preventDefault();let s={};a.value.split(",").map(o=>o.trim()).filter(Boolean).forEach((o,l)=>s[sr()+l]={x:o,by:Nr(),t:Date.now()+l}),Qt({shop:s}),e(),Ct("Added to shopping")}},a,g("button",{className:"btn",textContent:"Add"}))})())};return i(),t});function Yn(){let e=zt("members")[Lr()],t={synced:"Everything is saved and matches on every device.",saving:"Saving to your account.",retry:"Saved on this device. Your account can\u2019t be reached right now, so it keeps trying.",local:"Saved in this browser only for now.",full:"The home\u2019s storage is full. Delete old entries to keep saving."}[mv()],r=g("textarea",{rows:2,"aria-label":"Backup text",placeholder:"Paste a backup to restore it"});Zr("Settings",i=>g("div",{className:"stack",style:"gap:14px"},Cv(ht.you,h_,()=>Yn()),g("p",{className:"soft mid",textContent:(ht.you.role==="master"?[]:[ht.you.fam?.name,t]).filter(Boolean).join(". ")}),g("label",{},"Glass",g("input",{type:"range",min:0,max:1,step:.05,value:Jn,oninput:a=>{Jn=+a.target.value;try{localStorage.setItem("bh.frost",Jn)}catch{}li&&nn()}}),g("span",{style:"display:flex;justify-content:space-between"},g("span",{textContent:"Clear"}),g("span",{textContent:"Frosted"}))),g("div",{className:"form"},st("Change password",()=>{i(),Nv()},"quiet"),st("Sign out",async()=>{await eo(),location.reload()},"quiet")),!bh()&&!Vn()&&[g("div",{className:"row"},xr(Lr()),g("span",{className:"t"},Tt[Lr()],g("small",{textContent:e?.id?Tt[Lr()]+" has joined this home.":qt().fam?.who?.[Lr()]?Tt[Lr()]+" hasn\u2019t signed in yet.":"This place in your family is still free."})),e?.id&&st("Reset PIN",()=>{_t("members",{[Lr()]:{reset:Date.now()}}),Ct(Tt[Lr()]+" can set a new PIN now")},"quiet sm")),qt().fam?.code&&(()=>{let u=(e=>{let t=location.pathname.replace(/[^/]*$/,"");return location.origin+t+(e?(t==="/"?"":"?f=")+e:"")})(qt().fam.code);return g("div",{className:"stack"},g("div",{className:"row gr"},$r("link"),g("span",{className:"t"},"Your family\u2019s private link",g("small",{textContent:"Only "+qt().fam.name+" can sign in with it"})),st("Copy",async()=>{try{await navigator.clipboard.writeText(u),Ct("Private link copied")}catch{Ct("Select it and copy")}},"quiet sm")),g("p",{className:"once",style:"font-size:.95rem",textContent:u}))})(),qt().fam?.who?.[Lr()]&&g("div",{className:"row gr"},$r("heart"),g("span",{className:"t"},"Pet name for "+qt().fam.who[Lr()],g("small",{textContent:zt("me/meta").pet||"Not set"})),st(zt("me/meta").pet?"Change":"Add",()=>{i(),Dt("Pet name for "+qt().fam.who[Lr()],[["n","What you call them","text",zt("me/meta").pet,{optional:1}]],a=>{_t("me/meta",{pet:(a.n||"").trim().slice(0,40)}),nd(),yr()})},"quiet sm")),g("div",{className:"row"},g("span",{className:"t"},"Money PIN",g("small",{textContent:Br.hasPin()?"Asked each time you open Money, and after 5 minutes away.":"Not set"})),st(Br.hasPin()?"Change":"Set PIN",()=>{i(),Br.setPin()},"quiet sm")),g("div",{className:"row"},g("span",{className:"t"},"Bakery sign",g("small",{textContent:$i()})),st("Rename",()=>{i(),Dt("Name the bakery",[["n","Name on the sign","text",$i()]],a=>{Qt({sign:a.n}),Mt?.setSign(a.n)})},"quiet sm")),g("p",{className:"soft",textContent:"A backup holds your plans, money and your own pages as text. Keep it somewhere safe."}),r,g("div",{className:"form"},st("Copy backup",()=>Br.gate(async()=>{let a=JSON.stringify(gh());try{await navigator.clipboard.writeText(a),Ct("Backup copied")}catch{r.value=a,r.select?.(),Ct("Select the text and copy it")}}),"quiet"),st("Restore",()=>{try{let a=JSON.parse(r.value),n=Object.keys(a).filter(s=>/^(home|wealth|plan-(rep|\d{4}-\d\d)|money-\d{4}-\d\d|review-\d{4}-\d\d|me\/(meta|day-\d{4}-\d\d-\d\d))$/.test(s)&&a[s]&&typeof a[s]=="object");if(!n.length)throw 0;n.forEach(s=>_t(s,a[s])),i(),Ct("Restored")}catch{Ct("That is not a backup from here")}},"quiet"))]))}var ao=()=>cr==="home"?Pr()?.1:.07:Pr()?.24:.17;function Kr(e,t){let r=Vn()?"room":id[e]&&Qu(e)?e:"home";["money","dreams"].includes(r)||Br.leave(),cr=r;let i=r==="room"?"dreams":r;window.__ready&&Zv().catch(()=>{}),Mt?.go(i,ao());try{location.hash.slice(1)!==r&&history.replaceState(null,"","#"+r)}catch{}yr(),t||scrollTo(0,0)}var no=!1;function yr(){if(!Zi)return;let e=document.activeElement;if(e&&xt("page").contains(e)&&/INPUT|TEXTAREA|SELECT/.test(e.tagName)&&e.type!=="range"&&e.type!=="submit"){no=!0;return}if(e?.type==="range"&&wh){no=!0;return}no=!1;let t=xt("page"),r=[...t.querySelectorAll("button")],i=r.indexOf(e),a=t.querySelector(".sky")?.scrollLeft,n=[...t.querySelectorAll(".tabs,.menu,.cards")].map(o=>o.scrollLeft);document.body.dataset.view=Pr()?"phone":"desk",t.replaceChildren(...id[cr]().flat().filter(Boolean)),b_(),E_(),Br.after();let s=t.querySelector(".sky");s&&(s.scrollLeft=a??(s.scrollWidth-s.clientWidth)*jt((Gn()-6.5)/16)),[...t.querySelectorAll(".tabs,.menu,.cards")].forEach((o,l)=>{n[l]&&(o.scrollLeft=n[l]);let h=o.classList.contains("tabs")&&o.querySelector("[aria-pressed=true]");h?o.scrollLeft=h.offsetLeft-(o.clientWidth-h.offsetWidth)/2:n[l]||o.classList.contains("menu")&&a==null&&(o.scrollLeft=o.querySelector(".today")?.offsetLeft-20||0)}),i>=0&&document.activeElement===document.body&&t.querySelectorAll("button")[i]?.focus({preventScroll:!0}),ad(),li&&nn()}var wh=!1;addEventListener("pointerdown",e=>wh=e.target.type==="range"),addEventListener("pointerup",()=>{wh&&(wh=!1,no&&setTimeout(yr,20))}),xt("page").addEventListener("focusout",()=>setTimeout(()=>no&&yr(),60));function E_(){let e=xt("me");e||(e=g("button",{id:"me","aria-label":"Settings",onclick:Yn}),document.body.append(e)),e.replaceChildren(ro(ht?.you||{})),Yu([[ht?.you.id,ht?.you.pv],...Object.values(qt()?.fam?.pics||{})])}function Zn(){let e=Uv();document.documentElement.dataset.phase=Dv(e),Mt?.setHour(e),li&&nn()}var Xv=0,so="";function ad(){let e=Wn(Ke()),t=jv().length,r={home:.35+.65*Ci.share(),gym:Ci.moved()?1:.3,cafe:e.length?.35+.65*e.filter(a=>a.ok).length/e.length:.55,farm:t?.45:1,cows:3+Math.floor(rd()*5)},i=JSON.stringify(r);if(i!==so&&(so=i,Mt?.setState(r)),Hn!=="wait"&&!bh()&&!Vn()){let a=Ci.habits(),n={d:Ke(),h:a.filter(o=>Ci.day().done?.[o.id]).length,n:a.length},s=zt("pulse")[Nr()];(!s||s.d!==n.d||s.h!==n.h||s.n!==n.n)&&_t("pulse",{[Nr()]:n})}}var qv=p_(()=>yr()),Br=s_({who:Nr,you:Lr,go:Kr,draw:yr,hub:_a,sign:$i,dream:td,DREAM:qn,plans:Sh,setTab:()=>{}}),oo=(e,...t)=>{xt("gmsg").textContent=e,xt("pickers").replaceChildren(...t)},lo=(e,t)=>g("button",{onclick:()=>Eh(e,1)},xr(e),t);function Eh(e,t){Zi=e,t&&(Hn==="account"?_t("members",{[e]:{id:Vu(),since:Ke()}}):_t("me/meta",{as:e})),document.body.dataset.view=Pr()?"phone":"desk",xt("gate").classList.add("gone"),Mt?.setSign($i()),Kr(location.hash.slice(1)||"home")}var nd=()=>{let e=qt()?.fam?.who||{};Tt.isaac=e.isaac||"Partner",Tt.jenny=e.jenny||"Partner";let t=Zi&&!Ei()&&zt("me/meta").pet;t&&(Tt[Lr()]=t)};async function T_(){let e=async()=>{let i=qt();if(Hn="account",i.role==="master"&&!Ei()){Zi="isaac",document.body.dataset.view=Pr()?"phone":"desk",xt("gate").classList.add("gone"),Kr("room"),qv.load();return}if(!i.fam&&!Ei()){let n=await qr("sync",{since:0});if(!n.ok||!n.you.fam)return await eo(),io(e,n.err||"soon",i.name);ht.you=n.you,Vi("bh.web",ht),i=qt()}let a=i.home||"isaac";if(await Gu(),Ei()){if(!qt()?.view)return vh("");document.body.append(g("button",{id:"viewing",onclick:()=>vh("")},"Looking at "+qt().fam.name,g("b",{textContent:"Back to control room"})))}if(!qt())return io(e,"signin");Zi=a,nd(),i.role==="member"&&zt("members")[a]?.id!==i.id&&_t("members",{[a]:{id:i.id,since:Ke()}}),Eh(a)};fv(i=>{try{sessionStorage.setItem("bh.why",i)}catch{}location.reload()});let t;try{t=sessionStorage.getItem("bh.why"),sessionStorage.removeItem("bh.why")}catch{}Hu(nd);let r=qt();if(!r)return io(e,t);if(r.must)return Pv(e);e()}async function A_(){return T_()}var $n=xt("world"),Yv=innerWidth<820,Th=Math.min(devicePixelRatio||1,Yv?1.5:1.6),Ah=0,Ch=0,Rh=()=>{Ah=innerWidth,Ch=$n.clientHeight||innerHeight,Mt?.resize(Ah,Ch,Th)};function nn(){Mt&&(Mt.settle(),od(),Mt.frame(.016),Ci.still())}window.__still=nn;var Jn=.45;try{Jn=+(localStorage.getItem("bh.frost")??.45)}catch{}var sd=0;function od(){if(!Mt)return;let e=xt("hero")||xt("clock");sd=xt("gate").classList.contains("gone")&&e?e.getBoundingClientRect().bottom:9999,Mt.soft(sd,Jn)}var ld="",hd={};async function Zv(){let e=Vn()?"office":"hill";if(e===ld)return;ld=e,document.documentElement.dataset.place=e;let t=e==="office"&&(await import("./office.js").catch(()=>null))?.createScene;if(ld===e){if(t||(t=(await Promise.resolve().then(()=>(jy(),ev))).createScene),Mt){let r=$n,i=Mt.end;Mt=null,$n=r.cloneNode(),r.replaceWith($n),i?i():r.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}Mt=t($n,{small:Yv,sign:$i()}),Mt.city?.(hd),window.__ready&&(Rh(),Mt.go(cr==="room"?"dreams":cr,ao()),so="",Zn(),Mt.settle(),ad(),li&&nn())}}(async()=>{try{await Zv(),Rh(),Mt.go(cr,cr==="home"?0:ao()),Zn(),document.documentElement.classList.add("gl"),so="",Zi?(Mt.go(cr==="room"?"dreams":cr,ao()),ad()):Mt.setState({home:.8,gym:.6,cafe:1,farm:.8,cows:5})}catch(s){console.warn("3D view unavailable",s),Mt=null}if(window.__ready=1,li){nn();return}let e=performance.now(),t=0,r=0,i=0,a="",n=40;(function s(o){requestAnimationFrame(s);let l=o-e,h=Math.min(.05,l/1e3)||.016;if(e=o,Mt&&!document.hidden){if(od(),sd>-60)a="",n=40,Mt.frame(h),l<200&&scrollY===Xv&&i<3?(t+=l,++r===90&&(t/r>24&&Th>.9&&(i++,Th=Math.max(.9,Th*.82),Rh(),Mt.thin()),t=r=0)):t=r=0;else{let c=[cr,document.documentElement.dataset.phase,Math.round(Uv()*4),Jn,so,Ah,Ch].join();c!==a&&(a=c,n=40),n-- >0&&Mt.frame(h)}Xv=scrollY}Ci.drawBottle(o),Br.tick(o)})(e)})(),addEventListener("resize",()=>{innerWidth===Ah&&Math.abs(($n.clientHeight||innerHeight)-Ch)<170||(Rh(),Mt?.go(cr==="room"?"dreams":cr,ao()),document.body.dataset.view==="phone"!==Pr()?yr():Br.after(),li&&nn())}),addEventListener("scroll",()=>{li&&Mt&&requestAnimationFrame(()=>{od(),Mt.frame(0)})},{passive:!0}),addEventListener("hashchange",()=>{let e=location.hash.slice(1);Zi&&e!==cr&&id[e]&&Kr(e)}),addEventListener("pointermove",e=>{let t=e.clientX/innerWidth*2-1,r=e.clientY/innerHeight*2-1;Mt?.pointer(t,r);let i=e.target.closest?.(".pane,.glass,#rail,.dream");if(i){let a=i.getBoundingClientRect();i.style.setProperty("--mx",e.clientX-a.left+"px"),i.style.setProperty("--my",e.clientY-a.top+"px")}},{passive:!0});var cd={house:["The cottage and gym","me","Me"],farm:["The farm","house","Home"],cafe:["","plan","Plans"]},$v=0,Jv=e=>e.target.closest?.("#hero")&&!e.target.closest("#clock")&&cr==="home"?Mt?.pick(e.clientX/innerWidth,e.clientY/innerHeight):null;addEventListener("pointermove",e=>{if(e.pointerType==="touch"||e.timeStamp-$v<70)return;$v=e.timeStamp;let t=Jv(e),r=xt("tip"),i=xt("hero");if(i&&(i.style.cursor=t?"pointer":""),r.classList.toggle("on",!!t),t){let a=Mt.where(t);r.replaceChildren(g("b",{textContent:t==="cafe"?$i():cd[t][0]}),"Open "+cd[t][2]),r.style.left=jt(a[0]*innerWidth,110,innerWidth-110)+"px",r.style.top=Math.max(60,a[1]*innerHeight)+"px"}}),document.addEventListener("click",e=>{let t=Zi&&Jv(e);t&&(xt("tip").classList.remove("on"),Kr(cd[t][1]))});var ud=0;Hu(()=>{ud||(ud=1,queueMicrotask(()=>{ud=0,yr()}))});var Kv=Ke();setInterval(()=>{an===null&&Zn(),Kv!==Ke()&&(Kv=Ke(),yr())},3e4),document.documentElement.dataset.phase=Dv(Gn());var C_=window.claude?.hot;C_?.snapshot(()=>({y:scrollY})),A_();/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
