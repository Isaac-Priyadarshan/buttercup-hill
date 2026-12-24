var Gp=Object.defineProperty;var bn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Zu=(i,t)=>{for(var e in t)Gp(i,e,{get:t[e],enumerable:!0})};function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function Fm(i,t){return(i%t+t)%t}function rc(i,t,e){return(1-e)*i+e*t}function Si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function De(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Hf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Om(){let i=Fo("canvas");return i.style.display="block",i}function ca(i){i in bd||(bd[i]=!0,console.warn(i))}function Bm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function km(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function cc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rs.fromArray(i,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function jm(i,t,e,n,s,r,a,o){let l;if(t.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ms,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,ho);let h=jm(i,t,e,n,lo,co,ho,kd);if(h){let d=new G;us.getBarycoord(kd,lo,co,ho,d),s&&(h.uv=us.getInterpolatedAttribute(s,o,l,c,d,new vt)),r&&(h.uv1=us.getInterpolatedAttribute(r,o,l,c,d,new vt)),a&&(h.normal=us.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new G,materialIndex:0};us.getNormal(lo,co,ho,f.normal),h.face=f,h.barycoord=d}return h}function Rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Rr(i[e]);for(let s in n)t[s]=n[s]}return t}function Qm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function Wf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sg(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<d.length;m++){let x=d[f],b=d[m];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++f,d[f]=b)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let b=d[m];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function ky(i,t,e,n,s,r,a){let o=new jt(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function x(I){let R=I.isScene===!0?I.background:null;return R&&R.isTexture&&(R=(I.backgroundBlurriness>0?e:t).get(R)),R}function b(I){let R=!1,E=x(I);E===null?u(o,l):E&&E.isColor&&(u(E,1),R=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(I,R){let E=x(R);E&&(E.isCubeTexture||E.mapping===fl)?(h===void 0&&(h=new Te(new Xn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:Rr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,O,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ns.copy(R.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(Ns)),h.material.toneMapped=we.getTransfer(E.colorSpace)!==Le,(d!==E||f!==E.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,f=E.version,m=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Te(new Ji(2,2),new ke({name:"BackgroundMaterial",uniforms:Rr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=we.getTransfer(E.colorSpace)!==Le,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,m=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function u(I,R){I.getRGB(go,Gf(i)),n.buffers.color.setClear(go.r,go.g,go.b,R,a)}return{getClearColor:function(){return o},setClearColor:function(I,R=1){o.set(I),l=R,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,u(o,l)},render:b,addToRenderList:g}}function zy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,U,H,j,et){let nt=!1,W=d(j,H,U);r!==W&&(r=W,c(r.object)),nt=m(S,j,H,et),nt&&x(S,j,H,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,E(S,U,H,j),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,U,H){let j=H.wireframe===!0,et=n[S.id];et===void 0&&(et={},n[S.id]=et);let nt=et[U.id];nt===void 0&&(nt={},et[U.id]=nt);let W=nt[j];return W===void 0&&(W=f(l()),nt[j]=W),W}function f(S){let U=[],H=[],j=[];for(let et=0;et<e;et++)U[et]=0,H[et]=0,j[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:j,object:S,attributes:{},index:null}}function m(S,U,H,j){let et=r.attributes,nt=U.attributes,W=0,rt=H.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let _t=et[Z],Mt=nt[Z];if(Mt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==j}function x(S,U,H,j){let et={},nt=U.attributes,W=0,rt=H.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let _t=nt[Z];_t===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));let Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),et[Z]=Mt,W++}r.attributes=et,r.attributesNum=W,r.index=j}function b(){let S=r.newAttributes;for(let U=0,H=S.length;U<H;U++)S[U]=0}function g(S){u(S,0)}function u(S,U){let H=r.newAttributes,j=r.enabledAttributes,et=r.attributeDivisors;H[S]=1,j[S]===0&&(i.enableVertexAttribArray(S),j[S]=1),et[S]!==U&&(i.vertexAttribDivisor(S,U),et[S]=U)}function I(){let S=r.newAttributes,U=r.enabledAttributes;for(let H=0,j=U.length;H<j;H++)U[H]!==S[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function R(S,U,H,j,et,nt,W){W===!0?i.vertexAttribIPointer(S,U,H,et,nt):i.vertexAttribPointer(S,U,H,j,et,nt)}function E(S,U,H,j){b();let et=j.attributes,nt=H.getAttributes(),W=U.defaultAttributeValues;for(let rt in nt){let Z=nt[rt];if(Z.location>=0){let St=et[rt];if(St===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),St!==void 0){let _t=St.normalized,Mt=St.itemSize,Rt=t.get(St);if(Rt===void 0)continue;let Kt=Rt.buffer,it=Rt.type,dt=Rt.bytesPerElement,Lt=it===i.INT||it===i.UNSIGNED_INT||St.gpuType===yu;if(St.isInterleavedBufferAttribute){let bt=St.data,Gt=bt.stride,$t=St.offset;if(bt.isInstancedInterleavedBuffer){for(let ne=0;ne<Z.locationSize;ne++)u(Z.location+ne,bt.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let ne=0;ne<Z.locationSize;ne++)g(Z.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let ne=0;ne<Z.locationSize;ne++)R(Z.location+ne,Mt/Z.locationSize,it,_t,Gt*dt,($t+Mt/Z.locationSize*ne)*dt,Lt)}else{if(St.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)u(Z.location+bt,St.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let bt=0;bt<Z.locationSize;bt++)g(Z.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let bt=0;bt<Z.locationSize;bt++)R(Z.location+bt,Mt/Z.locationSize,it,_t,Mt*dt,Mt/Z.locationSize*bt*dt,Lt)}}else if(W!==void 0){let _t=W[rt];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(Z.location,_t);break;case 3:i.vertexAttrib3fv(Z.location,_t);break;case 4:i.vertexAttrib4fv(Z.location,_t);break;default:i.vertexAttrib1fv(Z.location,_t)}}}}I()}function L(){T();for(let S in n){let U=n[S];for(let H in U){let j=U[H];for(let et in j)h(j[et].object),delete j[et];delete U[H]}delete n[S]}}function O(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let H in U){let j=U[H];for(let et in j)h(j[et].object),delete j[et];delete U[H]}delete n[S.id]}function D(S){for(let U in n){let H=n[U];if(H[S.id]===void 0)continue;let j=H[S.id];for(let et in j)h(j[et].object),delete j[et];delete H[S.id]}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:L,releaseStatesOfGeometry:O,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:g,disableUnusedAttributes:I}}function Hy(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)a(c[x],h[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let x=0;for(let b=0;b<d;b++)x+=h[b]*f[b];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==ui&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let T=D===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==$i&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ei&&!T)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:I,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:L,maxSamples:O}}function Gy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gi,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let x=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let I=r?0:n,R=I*4,E=u.clippingState||null;l.value=E,E=h(x,f,R,m);for(let L=0;L!==R;++L)E[L]=e[L];u.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,x){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=l.value,x!==!0||g===null){let u=m+b*4,I=f.matrixWorldInverse;o.getNormalMatrix(I),(g===null||g.length<u)&&(g=new Float32Array(u));for(let R=0,E=m;R!==b;++R,E+=4)a.copy(d[R]).applyMatrix4(I,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function Wy(i){let t=new WeakMap;function e(a,o){return o===Yc?a.mapping=Er:o===$c&&(a.mapping=Tr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yc||o===$c)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Rh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function Xy(i){let t=[],e=[],n=[],s=i,r=i-vr+1+Vd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-vr?l=Vd[a-i+vr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,x=6,b=3,g=2,u=1,I=new Float32Array(b*x*m),R=new Float32Array(g*x*m),E=new Float32Array(u*x*m);for(let O=0;O<m;O++){let D=O%3*2/3-1,T=O>2?0:-1,C=[D,T,0,D+2/3,T,0,D+2/3,T+1,0,D,T,0,D+2/3,T+1,0,D,T+1,0];I.set(C,b*x*O),R.set(f,g*x*O);let S=[O,O,O,O,O,O];E.set(S,u*x*O)}let L=new Be;L.setAttribute("position",new Ze(I,b)),L.setAttribute("uv",new Ze(R,g)),L.setAttribute("faceIndex",new Ze(E,u)),t.push(L),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xd(i,t,e){let n=new sn(i,t,e);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function qy(i,t,e){let n=new Float32Array(Fs),s=new G(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function qd(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Yd(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Eu(){return`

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
	`}function Yy(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yc||l===$c,h=l===Er||l===Tr;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Go(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Go(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function $y(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zy(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let b=f.morphAttributes[x];for(let g=0,u=b.length;g<u;g++)t.remove(b[g])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let x in m){let b=m[x];for(let g=0,u=b.length;g<u;g++)t.update(b[g],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,x=d.attributes.position,b=0;if(m!==null){let I=m.array;b=m.version;for(let R=0,E=I.length;R<E;R+=3){let L=I[R+0],O=I[R+1],D=I[R+2];f.push(L,O,O,D,D,L)}}else if(x!==void 0){let I=x.array;b=x.version;for(let R=0,E=I.length/3-1;R<E;R+=3){let L=R+0,O=R+1,D=R+2;f.push(L,O,O,D,D,L)}}else return;let g=new(Hf(f)?zo:ko)(f,1);g.version=b;let u=r.get(d);u&&t.remove(u),r.set(d,g)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Jy(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,f*a,x),e.update(m,n,x))}function h(f,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,x);let g=0;for(let u=0;u<x;u++)g+=m[u];e.update(g,n,1)}function d(f,m,x,b){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)c(f[u]/a,m[u],b[u]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,b,0,x);let u=0;for(let I=0;I<x;I++)u+=m[I]*b[I];e.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ky(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],R=0;m===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let E=o.attributes.position.count*R,L=1;E>t.maxTextureSize&&(L=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let O=new Float32Array(E*L*4*d),D=new Bo(O,E,L,d);D.type=Ei,D.needsUpdate=!0;let T=R*4;for(let S=0;S<d;S++){let U=g[S],H=u[S],j=I[S],et=E*L*4*S;for(let nt=0;nt<U.count;nt++){let W=nt*T;m===!0&&(s.fromBufferAttribute(U,nt),O[et+W+0]=s.x,O[et+W+1]=s.y,O[et+W+2]=s.z,O[et+W+3]=0),x===!0&&(s.fromBufferAttribute(H,nt),O[et+W+4]=s.x,O[et+W+5]=s.y,O[et+W+6]=s.z,O[et+W+7]=0),b===!0&&(s.fromBufferAttribute(j,nt),O[et+W+8]=s.x,O[et+W+9]=s.y,O[et+W+10]=s.z,O[et+W+11]=j.itemSize===4?s.w:1)}}f={count:d,texture:D,size:new vt(E,L)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qy(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zd[s];if(r===void 0&&(r=new Float32Array(s),Zd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ml(i,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),an(e,n)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),an(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),an(e,n)}}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($d.compareFunction=zf,r=$d):r=Xf,e.setTexture2D(t||r,s)}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yf,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$f,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function vx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return xx}}function _x(i,t){i.uniform1fv(this.addr,t)}function Mx(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function bx(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Sx(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function wx(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ex(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tx(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ax(i,t){i.uniform1iv(this.addr,t)}function Cx(i,t){i.uniform2iv(this.addr,t)}function Rx(i,t){i.uniform3iv(this.addr,t)}function Ix(i,t){i.uniform4iv(this.addr,t)}function Px(i,t){i.uniform1uiv(this.addr,t)}function Nx(i,t){i.uniform2uiv(this.addr,t)}function Lx(i,t){i.uniform3uiv(this.addr,t)}function Dx(i,t){i.uniform4uiv(this.addr,t)}function Ux(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xf,r[a])}function Fx(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yf,r[a])}function Ox(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$f,r[a])}function Bx(i,t,e){let n=this.cache,s=t.length,r=ml(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qf,r[a])}function kx(i){switch(i){case 5126:return _x;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Ex;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Nx;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function tf(i,t){i.seq.push(t),i.map[t.id]=t}function zx(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tf(e,c===void 0?new Ih(o,i,t):new Ph(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Nh(o),tf(e,d)),e=d}}}function ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Gx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Wx(i){we._getMatrix(nf,we.workingColorSpace,i);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case pl:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gx(i.getShaderSource(t),a)}else return s}function Xx(i,t){let e=Wx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qx(i,t){let e;switch(t){case du:e="Linear";break;case fu:e="Reinhard";break;case pu:e="Cineon";break;case Ra:e="ACESFilmic";break;case mu:e="AgX";break;case gu:e="Neutral";break;case wm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Yx(){we.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Zx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ha(i){return i!==""}function rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Lh(i){return i.replace(Kx,Qx)}function Qx(i,t){let e=ve[t];if(e===void 0){let n=jx.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lh(e)}function of(i){return i.replace(tv,ev)}function ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function iv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Tr:t="ENVMAP_TYPE_CUBE";break;case fl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(t="ENVMAP_MODE_REFRACTION"),t}function rv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case bm:t="ENVMAP_BLENDING_MIX";break;case Sm:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ov(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nv(e),c=iv(e),h=sv(e),d=rv(e),f=av(e),m=$x(e),x=Zx(r),b=s.createProgram(),g,u,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ha).join(`
`),u.length>0&&(u+=`
`)):(g=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),u=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?ve.tonemapping_pars_fragment:"",e.toneMapping!==fs?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=Lh(a),a=rf(a,e),a=af(a,e),o=Lh(o),o=rf(o,e),o=af(o,e),a=of(a),o=of(o),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let R=I+g+a,E=I+u+o,L=ef(s,s.VERTEX_SHADER,R),O=ef(s,s.FRAGMENT_SHADER,E);s.attachShader(b,L),s.attachShader(b,O),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function D(U){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(b).trim(),j=s.getShaderInfoLog(L).trim(),et=s.getShaderInfoLog(O).trim(),nt=!0,W=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,L,O);else{let rt=sf(s,L,"vertex"),Z=sf(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+rt+`
`+Z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(j===""||et==="")&&(W=!1);W&&(U.diagnostics={runnable:nt,programLog:H,vertexShader:{log:j,prefix:g},fragmentShader:{log:et,prefix:u}})}s.deleteShader(L),s.deleteShader(O),T=new Sr(s,b),C=Jx(s,b)}let T;this.getUniforms=function(){return T===void 0&&D(this),T};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,Hx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=O,this}function cv(i,t,e,n,s,r,a){let o=new ya,l=new Dh,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(C){return c.add(C),C===0?"uv":`uv${C}`}function g(C,S,U,H,j){let et=H.fog,nt=j.geometry,W=C.isMeshStandardMaterial?H.environment:null,rt=(C.isMeshStandardMaterial?e:t).get(C.envMap||W),Z=rt&&rt.mapping===fl?rt.image.height:null,St=x[C.type];C.precision!==null&&(m=s.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));let _t=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Mt=_t!==void 0?_t.length:0,Rt=0;nt.morphAttributes.position!==void 0&&(Rt=1),nt.morphAttributes.normal!==void 0&&(Rt=2),nt.morphAttributes.color!==void 0&&(Rt=3);let Kt,it,dt,Lt;if(St){let A=bi[St];Kt=A.vertexShader,it=A.fragmentShader}else Kt=C.vertexShader,it=C.fragmentShader,l.update(C),dt=l.getVertexShaderID(C),Lt=l.getFragmentShaderID(C);let bt=i.getRenderTarget(),Gt=i.state.buffers.depth.getReversed(),$t=j.isInstancedMesh===!0,ne=j.isBatchedMesh===!0,he=!!C.map,mt=!!C.matcap,Et=!!rt,z=!!C.aoMap,Qt=!!C.lightMap,wt=!!C.bumpMap,Ft=!!C.normalMap,At=!!C.displacementMap,ie=!!C.emissiveMap,kt=!!C.metalnessMap,N=!!C.roughnessMap,w=C.anisotropy>0,st=C.clearcoat>0,ct=C.dispersion>0,yt=C.iridescence>0,ot=C.sheen>0,Pt=C.transmission>0,Ut=w&&!!C.anisotropyMap,Xt=st&&!!C.clearcoatMap,de=st&&!!C.clearcoatNormalMap,Tt=st&&!!C.clearcoatRoughnessMap,Yt=yt&&!!C.iridescenceMap,se=yt&&!!C.iridescenceThicknessMap,ae=ot&&!!C.sheenColorMap,qt=ot&&!!C.sheenRoughnessMap,ce=!!C.specularMap,le=!!C.specularColorMap,Me=!!C.specularIntensityMap,$=Pt&&!!C.transmissionMap,Ot=Pt&&!!C.thicknessMap,ht=!!C.gradientMap,xt=!!C.alphaMap,Wt=C.alphaTest>0,Ht=!!C.alphaHash,ue=!!C.extensions,Oe=fs;C.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let Xe={shaderID:St,shaderType:C.type,shaderName:C.name,vertexShader:Kt,fragmentShader:it,defines:C.defines,customVertexShaderID:dt,customFragmentShaderID:Lt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:ne,batchingColor:ne&&j._colorsTexture!==null,instancing:$t,instancingColor:$t&&j.instanceColor!==null,instancingMorph:$t&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Ur,alphaToCoverage:!!C.alphaToCoverage,map:he,matcap:mt,envMap:Et,envMapMode:Et&&rt.mapping,envMapCubeUVHeight:Z,aoMap:z,lightMap:Qt,bumpMap:wt,normalMap:Ft,displacementMap:f&&At,emissiveMap:ie,normalMapObjectSpace:Ft&&C.normalMapType===Cm,normalMapTangentSpace:Ft&&C.normalMapType===wu,metalnessMap:kt,roughnessMap:N,anisotropy:w,anisotropyMap:Ut,clearcoat:st,clearcoatMap:Xt,clearcoatNormalMap:de,clearcoatRoughnessMap:Tt,dispersion:ct,iridescence:yt,iridescenceMap:Yt,iridescenceThicknessMap:se,sheen:ot,sheenColorMap:ae,sheenRoughnessMap:qt,specularMap:ce,specularColorMap:le,specularIntensityMap:Me,transmission:Pt,transmissionMap:$,thicknessMap:Ot,gradientMap:ht,opaque:C.transparent===!1&&C.blending===ds&&C.alphaToCoverage===!1,alphaMap:xt,alphaTest:Wt,alphaHash:Ht,combine:C.combine,mapUv:he&&b(C.map.channel),aoMapUv:z&&b(C.aoMap.channel),lightMapUv:Qt&&b(C.lightMap.channel),bumpMapUv:wt&&b(C.bumpMap.channel),normalMapUv:Ft&&b(C.normalMap.channel),displacementMapUv:At&&b(C.displacementMap.channel),emissiveMapUv:ie&&b(C.emissiveMap.channel),metalnessMapUv:kt&&b(C.metalnessMap.channel),roughnessMapUv:N&&b(C.roughnessMap.channel),anisotropyMapUv:Ut&&b(C.anisotropyMap.channel),clearcoatMapUv:Xt&&b(C.clearcoatMap.channel),clearcoatNormalMapUv:de&&b(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&b(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&b(C.iridescenceMap.channel),iridescenceThicknessMapUv:se&&b(C.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&b(C.sheenColorMap.channel),sheenRoughnessMapUv:qt&&b(C.sheenRoughnessMap.channel),specularMapUv:ce&&b(C.specularMap.channel),specularColorMapUv:le&&b(C.specularColorMap.channel),specularIntensityMapUv:Me&&b(C.specularIntensityMap.channel),transmissionMapUv:$&&b(C.transmissionMap.channel),thicknessMapUv:Ot&&b(C.thicknessMap.channel),alphaMapUv:xt&&b(C.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Ft||w),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!nt.attributes.uv&&(he||xt),fog:!!et,useFog:C.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Gt,skinning:j.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Rt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:he&&C.map.isVideoTexture===!0&&we.getTransfer(C.map.colorSpace)===Le,decodeVideoTextureEmissive:ie&&C.emissiveMap.isVideoTexture===!0&&we.getTransfer(C.emissiveMap.colorSpace)===Le,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Cn,flipSided:C.side===Mn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ue&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&C.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function u(C){let S=[];if(C.shaderID?S.push(C.shaderID):(S.push(C.customVertexShaderID),S.push(C.customFragmentShaderID)),C.defines!==void 0)for(let U in C.defines)S.push(U),S.push(C.defines[U]);return C.isRawShaderMaterial===!1&&(I(S,C),R(S,C),S.push(i.outputColorSpace)),S.push(C.customProgramCacheKey),S.join()}function I(C,S){C.push(S.precision),C.push(S.outputColorSpace),C.push(S.envMapMode),C.push(S.envMapCubeUVHeight),C.push(S.mapUv),C.push(S.alphaMapUv),C.push(S.lightMapUv),C.push(S.aoMapUv),C.push(S.bumpMapUv),C.push(S.normalMapUv),C.push(S.displacementMapUv),C.push(S.emissiveMapUv),C.push(S.metalnessMapUv),C.push(S.roughnessMapUv),C.push(S.anisotropyMapUv),C.push(S.clearcoatMapUv),C.push(S.clearcoatNormalMapUv),C.push(S.clearcoatRoughnessMapUv),C.push(S.iridescenceMapUv),C.push(S.iridescenceThicknessMapUv),C.push(S.sheenColorMapUv),C.push(S.sheenRoughnessMapUv),C.push(S.specularMapUv),C.push(S.specularColorMapUv),C.push(S.specularIntensityMapUv),C.push(S.transmissionMapUv),C.push(S.thicknessMapUv),C.push(S.combine),C.push(S.fogExp2),C.push(S.sizeAttenuation),C.push(S.morphTargetsCount),C.push(S.morphAttributeCount),C.push(S.numDirLights),C.push(S.numPointLights),C.push(S.numSpotLights),C.push(S.numSpotLightMaps),C.push(S.numHemiLights),C.push(S.numRectAreaLights),C.push(S.numDirLightShadows),C.push(S.numPointLightShadows),C.push(S.numSpotLightShadows),C.push(S.numSpotLightShadowsWithMaps),C.push(S.numLightProbes),C.push(S.shadowMapType),C.push(S.toneMapping),C.push(S.numClippingPlanes),C.push(S.numClipIntersection),C.push(S.depthPacking)}function R(C,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),C.push(o.mask)}function E(C){let S=x[C.type],U;if(S){let H=bi[S];U=xs.clone(H.uniforms)}else U=C.uniforms;return U}function L(C,S){let U;for(let H=0,j=h.length;H<j;H++){let et=h[H];if(et.cacheKey===S){U=et,++U.usedTimes;break}}return U===void 0&&(U=new ov(i,S,C,r),h.push(U)),U}function O(C){if(--C.usedTimes===0){let S=h.indexOf(C);h[S]=h[h.length-1],h.pop(),C.destroy()}}function D(C){l.remove(C)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:E,acquireProgram:L,releaseProgram:O,releaseShaderCache:D,programs:h,dispose:T}}function hv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,x,b,g){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:x,renderOrder:d.renderOrder,z:b,group:g},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=b,u.group=g),t++,u}function o(d,f,m,x,b,g){let u=a(d,f,m,x,b,g);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,f,m,x,b,g){let u=a(d,f,m,x,b,g);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||uv),n.length>1&&n.sort(f||cf),s.length>1&&s.sort(f||cf)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function dv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hf,i.set(n,[a])):s>=r.length?(a=new hf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new jt};break;case"SpotLight":e={position:new G,direction:new G,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function gv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yv(i){let t=new fv,e=pv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new Ee,a=new Ee;function o(c){let h=0,d=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,x=0,b=0,g=0,u=0,I=0,R=0,E=0,L=0,O=0,D=0;c.sort(gv);for(let C=0,S=c.length;C<S;C++){let U=c[C],H=U.color,j=U.intensity,et=U.distance,nt=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=H.r*j,d+=H.g*j,f+=H.b*j;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],j);D++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let rt=U.shadow,Z=e.get(U);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=U.shadow.matrix,I++}n.directional[m]=W,m++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(H).multiplyScalar(j),W.distance=et,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[b]=W;let rt=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,rt.updateMatrices(U),U.castShadow&&O++),n.spotLightMatrix[b]=rt.matrix,U.castShadow){let Z=e.get(U);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,n.spotShadow[b]=Z,n.spotShadowMap[b]=nt,E++}b++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(H).multiplyScalar(j),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=W,g++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let rt=U.shadow,Z=e.get(U);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=nt,n.pointShadowMatrix[x]=U.shadow.matrix,R++}n.point[x]=W,x++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(j),W.groundColor.copy(U.groundColor).multiplyScalar(j),n.hemi[u]=W,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==m||T.pointLength!==x||T.spotLength!==b||T.rectAreaLength!==g||T.hemiLength!==u||T.numDirectionalShadows!==I||T.numPointShadows!==R||T.numSpotShadows!==E||T.numSpotMaps!==L||T.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=b,n.rectArea.length=g,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+L-O,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=D,T.directionalLength=m,T.pointLength=x,T.spotLength=b,T.rectAreaLength=g,T.hemiLength=u,T.numDirectionalShadows=I,T.numPointShadows=R,T.numSpotShadows=E,T.numSpotMaps=L,T.numLightProbes=D,n.version=mv++)}function l(c,h){let d=0,f=0,m=0,x=0,b=0,g=h.matrixWorldInverse;for(let u=0,I=c.length;u<I;u++){let R=c[u];if(R.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(R.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(R.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(R.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),f++}else if(R.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function uf(i){let t=new yv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new uf(i),t.set(s,[o])):r>=a.length?(o=new uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Mv(i,t,e){let n=new xa,s=new vt,r=new vt,a=new Ue,o=new Fh({depthPacking:Am}),l=new Oh,c={},h=e.maxTextureSize,d={[ms]:Mn,[Mn]:ms,[Cn]:Cn},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:vv,fragmentShader:_v}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new Be;x.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Te(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rf;let u=this.type;this.render=function(O,D,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||O.length===0)return;let C=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ti),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let j=u!==Vi&&this.type===Vi,et=u===Vi&&this.type!==Vi;for(let nt=0,W=O.length;nt<W;nt++){let rt=O[nt],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let St=Z.getFrameExtents();if(s.multiply(St),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,Z.mapSize.y=r.y)),Z.map===null||j===!0||et===!0){let Mt=this.type!==Vi?{minFilter:Wn,magFilter:Wn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new sn(s.x,s.y,Mt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let _t=Z.getViewportCount();for(let Mt=0;Mt<_t;Mt++){let Rt=Z.getViewport(Mt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),H.viewport(a),Z.updateMatrices(rt,Mt),n=Z.getFrustum(),E(D,T,Z.camera,rt,this.type)}Z.isPointLightShadow!==!0&&this.type===Vi&&I(Z,T),Z.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(C,S,U)};function I(O,D){let T=t.update(b);f.defines.VSM_SAMPLES!==O.blurSamples&&(f.defines.VSM_SAMPLES=O.blurSamples,m.defines.VSM_SAMPLES=O.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new sn(s.x,s.y)),f.uniforms.shadow_pass.value=O.map.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(D,null,T,f,b,null),m.uniforms.shadow_pass.value=O.mapPass.texture,m.uniforms.resolution.value=O.mapSize,m.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(D,null,T,m,b,null)}function R(O,D,T,C){let S=null,U=T.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(U!==void 0)S=U;else if(S=T.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let H=S.uuid,j=D.uuid,et=c[H];et===void 0&&(et={},c[H]=et);let nt=et[j];nt===void 0&&(nt=S.clone(),et[j]=nt,D.addEventListener("dispose",L)),S=nt}if(S.visible=D.visible,S.wireframe=D.wireframe,C===Vi?S.side=D.shadowSide!==null?D.shadowSide:D.side:S.side=D.shadowSide!==null?D.shadowSide:d[D.side],S.alphaMap=D.alphaMap,S.alphaTest=D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=i.properties.get(S);H.light=T}return S}function E(O,D,T,C,S){if(O.visible===!1)return;if(O.layers.test(D.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&S===Vi)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,O.matrixWorld);let j=t.update(O),et=O.material;if(Array.isArray(et)){let nt=j.groups;for(let W=0,rt=nt.length;W<rt;W++){let Z=nt[W],St=et[Z.materialIndex];if(St&&St.visible){let _t=R(O,St,C,S);O.onBeforeShadow(i,O,D,T,j,_t,Z),i.renderBufferDirect(T,null,j,_t,O,Z),O.onAfterShadow(i,O,D,T,j,_t,Z)}}}else if(et.visible){let nt=R(O,et,C,S);O.onBeforeShadow(i,O,D,T,j,nt,null),i.renderBufferDirect(T,null,j,nt,O,null),O.onAfterShadow(i,O,D,T,j,nt,null)}}let H=O.children;for(let j=0,et=H.length;j<et;j++)E(H[j],D,T,C,S)}function L(O){O.target.removeEventListener("dispose",L);for(let T in c){let C=c[T],S=O.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}function Sv(i,t){function e(){let $=!1,Ot=new Ue,ht=null,xt=new Ue(0,0,0,0);return{setMask:function(Wt){ht!==Wt&&!$&&(i.colorMask(Wt,Wt,Wt,Wt),ht=Wt)},setLocked:function(Wt){$=Wt},setClear:function(Wt,Ht,ue,Oe,Xe){Xe===!0&&(Wt*=Oe,Ht*=Oe,ue*=Oe),Ot.set(Wt,Ht,ue,Oe),xt.equals(Ot)===!1&&(i.clearColor(Wt,Ht,ue,Oe),xt.copy(Ot))},reset:function(){$=!1,ht=null,xt.set(-1,0,0,0)}}}function n(){let $=!1,Ot=!1,ht=null,xt=null,Wt=null;return{setReversed:function(Ht){if(Ot!==Ht){let ue=t.get("EXT_clip_control");Ot?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);let Oe=Wt;Wt=null,this.setClear(Oe)}Ot=Ht},getReversed:function(){return Ot},setTest:function(Ht){Ht?bt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Ht){ht!==Ht&&!$&&(i.depthMask(Ht),ht=Ht)},setFunc:function(Ht){if(Ot&&(Ht=bv[Ht]),xt!==Ht){switch(Ht){case zc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Gc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ht}},setLocked:function(Ht){$=Ht},setClear:function(Ht){Wt!==Ht&&(Ot&&(Ht=1-Ht),i.clearDepth(Ht),Wt=Ht)},reset:function(){$=!1,ht=null,xt=null,Wt=null,Ot=!1}}}function s(){let $=!1,Ot=null,ht=null,xt=null,Wt=null,Ht=null,ue=null,Oe=null,Xe=null;return{setTest:function(A){$||(A?bt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(A){Ot!==A&&!$&&(i.stencilMask(A),Ot=A)},setFunc:function(A,at,ft){(ht!==A||xt!==at||Wt!==ft)&&(i.stencilFunc(A,at,ft),ht=A,xt=at,Wt=ft)},setOp:function(A,at,ft){(Ht!==A||ue!==at||Oe!==ft)&&(i.stencilOp(A,at,ft),Ht=A,ue=at,Oe=ft)},setLocked:function(A){$=A},setClear:function(A){Xe!==A&&(i.clearStencil(A),Xe=A)},reset:function(){$=!1,Ot=null,ht=null,xt=null,Wt=null,Ht=null,ue=null,Oe=null,Xe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,m=[],x=null,b=!1,g=null,u=null,I=null,R=null,E=null,L=null,O=null,D=new jt(0,0,0),T=0,C=!1,S=null,U=null,H=null,j=null,et=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,rt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=rt>=2);let St=null,_t={},Mt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Kt=new Ue().fromArray(Mt),it=new Ue().fromArray(Rt);function dt($,Ot,ht,xt){let Wt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture($,Ht),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ue=0;ue<ht;ue++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(Ot+ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Ht}let Lt={};Lt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(wr),wt(!1),Ft(pd),bt(i.CULL_FACE),z(Ti);function bt($){h[$]!==!0&&(i.enable($),h[$]=!0)}function Gt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function $t($,Ot){return d[$]!==Ot?(i.bindFramebuffer($,Ot),d[$]=Ot,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ot),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function ne($,Ot){let ht=m,xt=!1;if($){ht=f.get(Ot),ht===void 0&&(ht=[],f.set(Ot,ht));let Wt=$.textures;if(ht.length!==Wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,ue=Wt.length;Ht<ue;Ht++)ht[Ht]=i.COLOR_ATTACHMENT0+Ht;ht.length=Wt.length,xt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ht)}function he($){return x!==$?(i.useProgram($),x=$,!0):!1}let mt={[Us]:i.FUNC_ADD,[rm]:i.FUNC_SUBTRACT,[am]:i.FUNC_REVERSE_SUBTRACT};mt[om]=i.MIN,mt[lm]=i.MAX;let Et={[cm]:i.ZERO,[hm]:i.ONE,[um]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[ym]:i.SRC_ALPHA_SATURATE,[mm]:i.DST_COLOR,[fm]:i.DST_ALPHA,[dm]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[gm]:i.ONE_MINUS_DST_COLOR,[pm]:i.ONE_MINUS_DST_ALPHA,[xm]:i.CONSTANT_COLOR,[vm]:i.ONE_MINUS_CONSTANT_COLOR,[_m]:i.CONSTANT_ALPHA,[Mm]:i.ONE_MINUS_CONSTANT_ALPHA};function z($,Ot,ht,xt,Wt,Ht,ue,Oe,Xe,A){if($===Ti){b===!0&&(Gt(i.BLEND),b=!1);return}if(b===!1&&(bt(i.BLEND),b=!0),$!==sm){if($!==g||A!==C){if((u!==Us||E!==Us)&&(i.blendEquation(i.FUNC_ADD),u=Us,E=Us),A)switch($){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}I=null,R=null,L=null,O=null,D.set(0,0,0),T=0,g=$,C=A}return}Wt=Wt||Ot,Ht=Ht||ht,ue=ue||xt,(Ot!==u||Wt!==E)&&(i.blendEquationSeparate(mt[Ot],mt[Wt]),u=Ot,E=Wt),(ht!==I||xt!==R||Ht!==L||ue!==O)&&(i.blendFuncSeparate(Et[ht],Et[xt],Et[Ht],Et[ue]),I=ht,R=xt,L=Ht,O=ue),(Oe.equals(D)===!1||Xe!==T)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Xe),D.copy(Oe),T=Xe),g=$,C=!1}function Qt($,Ot){$.side===Cn?Gt(i.CULL_FACE):bt(i.CULL_FACE);let ht=$.side===Mn;Ot&&(ht=!ht),wt(ht),$.blending===ds&&$.transparent===!1?z(Ti):z($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let xt=$.stencilWrite;o.setTest(xt),xt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ie($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt($){S!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),S=$)}function Ft($){$!==nm?(bt(i.CULL_FACE),$!==U&&($===pd?i.cullFace(i.BACK):$===im?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),U=$}function At($){$!==H&&(W&&i.lineWidth($),H=$)}function ie($,Ot,ht){$?(bt(i.POLYGON_OFFSET_FILL),(j!==Ot||et!==ht)&&(i.polygonOffset(Ot,ht),j=Ot,et=ht)):Gt(i.POLYGON_OFFSET_FILL)}function kt($){$?bt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function N($){$===void 0&&($=i.TEXTURE0+nt-1),St!==$&&(i.activeTexture($),St=$)}function w($,Ot,ht){ht===void 0&&(St===null?ht=i.TEXTURE0+nt-1:ht=St);let xt=_t[ht];xt===void 0&&(xt={type:void 0,texture:void 0},_t[ht]=xt),(xt.type!==$||xt.texture!==Ot)&&(St!==ht&&(i.activeTexture(ht),St=ht),i.bindTexture($,Ot||Lt[$]),xt.type=$,xt.texture=Ot)}function st(){let $=_t[St];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Tt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Yt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function se(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ae($){Kt.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Kt.copy($))}function qt($){it.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),it.copy($))}function ce($,Ot){let ht=c.get(Ot);ht===void 0&&(ht=new WeakMap,c.set(Ot,ht));let xt=ht.get($);xt===void 0&&(xt=i.getUniformBlockIndex(Ot,$.name),ht.set($,xt))}function le($,Ot){let xt=c.get(Ot).get($);l.get(Ot)!==xt&&(i.uniformBlockBinding(Ot,xt,$.__bindingPointIndex),l.set(Ot,xt))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,_t={},d={},f=new WeakMap,m=[],x=null,b=!1,g=null,u=null,I=null,R=null,E=null,L=null,O=null,D=new jt(0,0,0),T=0,C=!1,S=null,U=null,H=null,j=null,et=null,Kt.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Gt,bindFramebuffer:$t,drawBuffers:ne,useProgram:he,setBlending:z,setMaterial:Qt,setFlipSided:wt,setCullFace:Ft,setLineWidth:At,setPolygonOffset:ie,setScissorTest:kt,activeTexture:N,bindTexture:w,unbindTexture:st,compressedTexImage2D:ct,compressedTexImage3D:yt,texImage2D:Yt,texImage3D:se,updateUBOMapping:ce,uniformBlockBinding:le,texStorage2D:de,texStorage3D:Tt,texSubImage2D:ot,texSubImage3D:Pt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Xt,scissor:ae,viewport:qt,reset:Me}}function df(i,t,e,n){let s=wv(n);switch(e){case Df:return i*t;case Ff:return i*t;case Of:return i*t*2;case _u:return i*t/s.components*s.byteLength;case Mu:return i*t/s.components*s.byteLength;case Bf:return i*t*2/s.components*s.byteLength;case bu:return i*t*2/s.components*s.byteLength;case Uf:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case Su:return i*t*4/s.components*s.byteLength;case Ro:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case Jc:case jc:return Math.max(i,8)*Math.max(t,8)/2;case th:case eh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case yh:case xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kf:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _h:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wv(i){switch(i){case $i:case Pf:return{byteLength:1,components:1};case ma:case Nf:case In:return{byteLength:2,components:1};case xu:case vu:return{byteLength:2,components:4};case ks:case yu:case Ei:return{byteLength:4,components:1};case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ev(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return m?new OffscreenCanvas(N,w):Fo("canvas")}function b(N,w,st){let ct=1,yt=kt(N);if((yt.width>st||yt.height>st)&&(ct=st/Math.max(yt.width,yt.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ot=Math.floor(ct*yt.width),Pt=Math.floor(ct*yt.height);d===void 0&&(d=x(ot,Pt));let Ut=w?x(ot,Pt):d;return Ut.width=ot,Ut.height=Pt,Ut.getContext("2d").drawImage(N,0,0,ot,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ot+"x"+Pt+")."),Ut}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),N;return N}function g(N){return N.generateMipmaps}function u(N){i.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(N,w,st,ct,yt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ot=w;if(w===i.RED&&(st===i.FLOAT&&(ot=i.R32F),st===i.HALF_FLOAT&&(ot=i.R16F),st===i.UNSIGNED_BYTE&&(ot=i.R8)),w===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(ot=i.R8UI),st===i.UNSIGNED_SHORT&&(ot=i.R16UI),st===i.UNSIGNED_INT&&(ot=i.R32UI),st===i.BYTE&&(ot=i.R8I),st===i.SHORT&&(ot=i.R16I),st===i.INT&&(ot=i.R32I)),w===i.RG&&(st===i.FLOAT&&(ot=i.RG32F),st===i.HALF_FLOAT&&(ot=i.RG16F),st===i.UNSIGNED_BYTE&&(ot=i.RG8)),w===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(ot=i.RG8UI),st===i.UNSIGNED_SHORT&&(ot=i.RG16UI),st===i.UNSIGNED_INT&&(ot=i.RG32UI),st===i.BYTE&&(ot=i.RG8I),st===i.SHORT&&(ot=i.RG16I),st===i.INT&&(ot=i.RG32I)),w===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),st===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),st===i.UNSIGNED_INT&&(ot=i.RGB32UI),st===i.BYTE&&(ot=i.RGB8I),st===i.SHORT&&(ot=i.RGB16I),st===i.INT&&(ot=i.RGB32I)),w===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),st===i.UNSIGNED_INT&&(ot=i.RGBA32UI),st===i.BYTE&&(ot=i.RGBA8I),st===i.SHORT&&(ot=i.RGBA16I),st===i.INT&&(ot=i.RGBA32I)),w===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),w===i.RGBA){let Pt=yt?pl:we.getTransfer(ct);st===i.FLOAT&&(ot=i.RGBA32F),st===i.HALF_FLOAT&&(ot=i.RGBA16F),st===i.UNSIGNED_BYTE&&(ot=Pt===Le?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function E(N,w){let st;return N?w===null||w===ks||w===Ar?st=i.DEPTH24_STENCIL8:w===Ei?st=i.DEPTH32F_STENCIL8:w===ma&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ks||w===Ar?st=i.DEPTH_COMPONENT24:w===Ei?st=i.DEPTH_COMPONENT32F:w===ma&&(st=i.DEPTH_COMPONENT16),st}function L(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Wn&&N.minFilter!==wi?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function O(N){let w=N.target;w.removeEventListener("dispose",O),T(w),w.isVideoTexture&&h.delete(w)}function D(N){let w=N.target;w.removeEventListener("dispose",D),S(w)}function T(N){let w=n.get(N);if(w.__webglInit===void 0)return;let st=N.source,ct=f.get(st);if(ct){let yt=ct[w.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&C(N),Object.keys(ct).length===0&&f.delete(st)}n.remove(N)}function C(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let st=N.source,ct=f.get(st);delete ct[w.__cacheKey],a.memory.textures--}function S(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(w.__webglFramebuffer[ct]))for(let yt=0;yt<w.__webglFramebuffer[ct].length;yt++)i.deleteFramebuffer(w.__webglFramebuffer[ct][yt]);else i.deleteFramebuffer(w.__webglFramebuffer[ct]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ct])}else{if(Array.isArray(w.__webglFramebuffer))for(let ct=0;ct<w.__webglFramebuffer.length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[ct]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ct=0;ct<w.__webglColorRenderbuffer.length;ct++)w.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ct]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=N.textures;for(let ct=0,yt=st.length;ct<yt;ct++){let ot=n.get(st[ct]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(st[ct])}n.remove(N)}let U=0;function H(){U=0}function j(){let N=U;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function et(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function nt(N,w){let st=n.get(N);if(N.isVideoTexture&&At(N),N.isRenderTargetTexture===!1&&N.version>0&&st.__version!==N.version){let ct=N.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(st,N,w);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+w)}function W(N,w){let st=n.get(N);if(N.version>0&&st.__version!==N.version){it(st,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+w)}function rt(N,w){let st=n.get(N);if(N.version>0&&st.__version!==N.version){it(st,N,w);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+w)}function Z(N,w){let st=n.get(N);if(N.version>0&&st.__version!==N.version){dt(st,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+w)}let St={[pa]:i.REPEAT,[Os]:i.CLAMP_TO_EDGE,[Zc]:i.MIRRORED_REPEAT},_t={[Wn]:i.NEAREST,[Em]:i.NEAREST_MIPMAP_NEAREST,[Ka]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[nc]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},Mt={[Rm]:i.NEVER,[Um]:i.ALWAYS,[Im]:i.LESS,[zf]:i.LEQUAL,[Pm]:i.EQUAL,[Dm]:i.GEQUAL,[Nm]:i.GREATER,[Lm]:i.NOTEQUAL};function Rt(N,w){if(w.type===Ei&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===wi||w.magFilter===nc||w.magFilter===Ka||w.magFilter===Bs||w.minFilter===wi||w.minFilter===nc||w.minFilter===Ka||w.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,St[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,St[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,St[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,_t[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Wn||w.minFilter!==Ka&&w.minFilter!==Bs||w.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(N,w){let st=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",O));let ct=w.source,yt=f.get(ct);yt===void 0&&(yt={},f.set(ct,yt));let ot=et(w);if(ot!==N.__cacheKey){yt[ot]===void 0&&(yt[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,st=!0),yt[ot].usedTimes++;let Pt=yt[N.__cacheKey];Pt!==void 0&&(yt[N.__cacheKey].usedTimes--,Pt.usedTimes===0&&C(w)),N.__cacheKey=ot,N.__webglTexture=yt[ot].texture}return st}function it(N,w,st){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let yt=Kt(N,w),ot=w.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+st);let Pt=n.get(ot);if(ot.version!==Pt.__version||yt===!0){e.activeTexture(i.TEXTURE0+st);let Ut=we.getPrimaries(we.workingColorSpace),Xt=w.colorSpace===hs?null:we.getPrimaries(w.colorSpace),de=w.colorSpace===hs||Ut===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Tt=b(w.image,!1,s.maxTextureSize);Tt=ie(w,Tt);let Yt=r.convert(w.format,w.colorSpace),se=r.convert(w.type),ae=R(w.internalFormat,Yt,se,w.colorSpace,w.isVideoTexture);Rt(ct,w);let qt,ce=w.mipmaps,le=w.isVideoTexture!==!0,Me=Pt.__version===void 0||yt===!0,$=ot.dataReady,Ot=L(w,Tt);if(w.isDepthTexture)ae=E(w.format===Cr,w.type),Me&&(le?e.texStorage2D(i.TEXTURE_2D,1,ae,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,ae,Tt.width,Tt.height,0,Yt,se,null));else if(w.isDataTexture)if(ce.length>0){le&&Me&&e.texStorage2D(i.TEXTURE_2D,Ot,ae,ce[0].width,ce[0].height);for(let ht=0,xt=ce.length;ht<xt;ht++)qt=ce[ht],le?$&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,qt.width,qt.height,Yt,se,qt.data):e.texImage2D(i.TEXTURE_2D,ht,ae,qt.width,qt.height,0,Yt,se,qt.data);w.generateMipmaps=!1}else le?(Me&&e.texStorage2D(i.TEXTURE_2D,Ot,ae,Tt.width,Tt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Yt,se,Tt.data)):e.texImage2D(i.TEXTURE_2D,0,ae,Tt.width,Tt.height,0,Yt,se,Tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ae,ce[0].width,ce[0].height,Tt.depth);for(let ht=0,xt=ce.length;ht<xt;ht++)if(qt=ce[ht],w.format!==ui)if(Yt!==null)if(le){if($)if(w.layerUpdates.size>0){let Wt=df(qt.width,qt.height,w.format,w.type);for(let Ht of w.layerUpdates){let ue=qt.data.subarray(Ht*Wt/qt.data.BYTES_PER_ELEMENT,(Ht+1)*Wt/qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Ht,qt.width,qt.height,1,Yt,ue)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,qt.width,qt.height,Tt.depth,Yt,qt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,ae,qt.width,qt.height,Tt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,qt.width,qt.height,Tt.depth,Yt,se,qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,ae,qt.width,qt.height,Tt.depth,0,Yt,se,qt.data)}else{le&&Me&&e.texStorage2D(i.TEXTURE_2D,Ot,ae,ce[0].width,ce[0].height);for(let ht=0,xt=ce.length;ht<xt;ht++)qt=ce[ht],w.format!==ui?Yt!==null?le?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,qt.width,qt.height,Yt,qt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,ae,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?$&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,qt.width,qt.height,Yt,se,qt.data):e.texImage2D(i.TEXTURE_2D,ht,ae,qt.width,qt.height,0,Yt,se,qt.data)}else if(w.isDataArrayTexture)if(le){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,ae,Tt.width,Tt.height,Tt.depth),$)if(w.layerUpdates.size>0){let ht=df(Tt.width,Tt.height,w.format,w.type);for(let xt of w.layerUpdates){let Wt=Tt.data.subarray(xt*ht/Tt.data.BYTES_PER_ELEMENT,(xt+1)*ht/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Tt.width,Tt.height,1,Yt,se,Wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Yt,se,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,Tt.width,Tt.height,Tt.depth,0,Yt,se,Tt.data);else if(w.isData3DTexture)le?(Me&&e.texStorage3D(i.TEXTURE_3D,Ot,ae,Tt.width,Tt.height,Tt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Yt,se,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,ae,Tt.width,Tt.height,Tt.depth,0,Yt,se,Tt.data);else if(w.isFramebufferTexture){if(Me)if(le)e.texStorage2D(i.TEXTURE_2D,Ot,ae,Tt.width,Tt.height);else{let ht=Tt.width,xt=Tt.height;for(let Wt=0;Wt<Ot;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,ae,ht,xt,0,Yt,se,null),ht>>=1,xt>>=1}}else if(ce.length>0){if(le&&Me){let ht=kt(ce[0]);e.texStorage2D(i.TEXTURE_2D,Ot,ae,ht.width,ht.height)}for(let ht=0,xt=ce.length;ht<xt;ht++)qt=ce[ht],le?$&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Yt,se,qt):e.texImage2D(i.TEXTURE_2D,ht,ae,Yt,se,qt);w.generateMipmaps=!1}else if(le){if(Me){let ht=kt(Tt);e.texStorage2D(i.TEXTURE_2D,Ot,ae,ht.width,ht.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,se,Tt)}else e.texImage2D(i.TEXTURE_2D,0,ae,Yt,se,Tt);g(w)&&u(ct),Pt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function dt(N,w,st){if(w.image.length!==6)return;let ct=Kt(N,w),yt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+st);let ot=n.get(yt);if(yt.version!==ot.__version||ct===!0){e.activeTexture(i.TEXTURE0+st);let Pt=we.getPrimaries(we.workingColorSpace),Ut=w.colorSpace===hs?null:we.getPrimaries(w.colorSpace),Xt=w.colorSpace===hs||Pt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let de=w.isCompressedTexture||w.image[0].isCompressedTexture,Tt=w.image[0]&&w.image[0].isDataTexture,Yt=[];for(let xt=0;xt<6;xt++)!de&&!Tt?Yt[xt]=b(w.image[xt],!0,s.maxCubemapSize):Yt[xt]=Tt?w.image[xt].image:w.image[xt],Yt[xt]=ie(w,Yt[xt]);let se=Yt[0],ae=r.convert(w.format,w.colorSpace),qt=r.convert(w.type),ce=R(w.internalFormat,ae,qt,w.colorSpace),le=w.isVideoTexture!==!0,Me=ot.__version===void 0||ct===!0,$=yt.dataReady,Ot=L(w,se);Rt(i.TEXTURE_CUBE_MAP,w);let ht;if(de){le&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ce,se.width,se.height);for(let xt=0;xt<6;xt++){ht=Yt[xt].mipmaps;for(let Wt=0;Wt<ht.length;Wt++){let Ht=ht[Wt];w.format!==ui?ae!==null?le?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,Ht.width,Ht.height,ae,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,ce,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,Ht.width,Ht.height,ae,qt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,ce,Ht.width,Ht.height,0,ae,qt,Ht.data)}}}else{if(ht=w.mipmaps,le&&Me){ht.length>0&&Ot++;let xt=kt(Yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ce,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){le?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Yt[xt].width,Yt[xt].height,ae,qt,Yt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ce,Yt[xt].width,Yt[xt].height,0,ae,qt,Yt[xt].data);for(let Wt=0;Wt<ht.length;Wt++){let ue=ht[Wt].image[xt].image;le?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,ue.width,ue.height,ae,qt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,ce,ue.width,ue.height,0,ae,qt,ue.data)}}else{le?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ae,qt,Yt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ce,ae,qt,Yt[xt]);for(let Wt=0;Wt<ht.length;Wt++){let Ht=ht[Wt];le?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,ae,qt,Ht.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,ce,ae,qt,Ht.image[xt])}}}g(w)&&u(i.TEXTURE_CUBE_MAP),ot.__version=yt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Lt(N,w,st,ct,yt,ot){let Pt=r.convert(st.format,st.colorSpace),Ut=r.convert(st.type),Xt=R(st.internalFormat,Pt,Ut,st.colorSpace),de=n.get(w),Tt=n.get(st);if(Tt.__renderTarget=w,!de.__hasExternalTextures){let Yt=Math.max(1,w.width>>ot),se=Math.max(1,w.height>>ot);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,ot,Xt,Yt,se,w.depth,0,Pt,Ut,null):e.texImage2D(yt,ot,Xt,Yt,se,0,Pt,Ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Ft(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,yt,Tt.__webglTexture,0,wt(w)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,yt,Tt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(N,w,st){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ct=w.depthTexture,yt=ct&&ct.isDepthTexture?ct.type:null,ot=E(w.stencilBuffer,yt),Pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=wt(w);Ft(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,ot,w.width,w.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,N)}else{let ct=w.textures;for(let yt=0;yt<ct.length;yt++){let ot=ct[yt],Pt=r.convert(ot.format,ot.colorSpace),Ut=r.convert(ot.type),Xt=R(ot.internalFormat,Pt,Ut,ot.colorSpace),de=wt(w);st&&Ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Xt,w.width,w.height):Ft(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(w.depthTexture);ct.__renderTarget=w,(!ct.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),nt(w.depthTexture,0);let yt=ct.__webglTexture,ot=wt(w);if(w.depthTexture.format===Mr)Ft(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,yt,0);else if(w.depthTexture.format===Cr)Ft(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function $t(N){let w=n.get(N),st=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let yt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",yt)};ct.addEventListener("dispose",yt),w.__depthDisposeCallback=yt}w.__boundDepthTexture=ct}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Gt(w.__webglFramebuffer,N)}else if(st){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),bt(w.__webglDepthbuffer[ct],N,!1);else{let yt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),bt(w.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(N,w,st){let ct=n.get(N);w!==void 0&&Lt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&$t(N)}function he(N){let w=N.texture,st=n.get(N),ct=n.get(w);N.addEventListener("dispose",D);let yt=N.textures,ot=N.isWebGLCubeRenderTarget===!0,Pt=yt.length>1;if(Pt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),ot){st.__webglFramebuffer=[];for(let Ut=0;Ut<6;Ut++)if(w.mipmaps&&w.mipmaps.length>0){st.__webglFramebuffer[Ut]=[];for(let Xt=0;Xt<w.mipmaps.length;Xt++)st.__webglFramebuffer[Ut][Xt]=i.createFramebuffer()}else st.__webglFramebuffer[Ut]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){st.__webglFramebuffer=[];for(let Ut=0;Ut<w.mipmaps.length;Ut++)st.__webglFramebuffer[Ut]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let Ut=0,Xt=yt.length;Ut<Xt;Ut++){let de=n.get(yt[Ut]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ft(N)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Ut=0;Ut<yt.length;Ut++){let Xt=yt[Ut];st.__webglColorRenderbuffer[Ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[Ut]);let de=r.convert(Xt.format,Xt.colorSpace),Tt=r.convert(Xt.type),Yt=R(Xt.internalFormat,de,Tt,Xt.colorSpace,N.isXRRenderTarget===!0),se=wt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Yt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,st.__webglColorRenderbuffer[Ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(st.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,w);for(let Ut=0;Ut<6;Ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let Xt=0;Xt<w.mipmaps.length;Xt++)Lt(st.__webglFramebuffer[Ut][Xt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Xt);else Lt(st.__webglFramebuffer[Ut],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0);g(w)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let Ut=0,Xt=yt.length;Ut<Xt;Ut++){let de=yt[Ut],Tt=n.get(de);e.bindTexture(i.TEXTURE_2D,Tt.__webglTexture),Rt(i.TEXTURE_2D,de),Lt(st.__webglFramebuffer,N,de,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,0),g(de)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Ut=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ut=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,ct.__webglTexture),Rt(Ut,w),w.mipmaps&&w.mipmaps.length>0)for(let Xt=0;Xt<w.mipmaps.length;Xt++)Lt(st.__webglFramebuffer[Xt],N,w,i.COLOR_ATTACHMENT0,Ut,Xt);else Lt(st.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Ut,0);g(w)&&u(Ut),e.unbindTexture()}N.depthBuffer&&$t(N)}function mt(N){let w=N.textures;for(let st=0,ct=w.length;st<ct;st++){let yt=w[st];if(g(yt)){let ot=I(N),Pt=n.get(yt).__webglTexture;e.bindTexture(ot,Pt),u(ot),e.unbindTexture()}}}let Et=[],z=[];function Qt(N){if(N.samples>0){if(Ft(N)===!1){let w=N.textures,st=N.width,ct=N.height,yt=i.COLOR_BUFFER_BIT,ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(N),Ut=w.length>1;if(Ut)for(let Xt=0;Xt<w.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Xt=0;Xt<w.length;Xt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),Ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Xt]);let de=n.get(w[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,st,ct,0,0,st,ct,yt,i.NEAREST),l===!0&&(Et.length=0,z.length=0,Et.push(i.COLOR_ATTACHMENT0+Xt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Et.push(ot),z.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ut)for(let Xt=0;Xt<w.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Xt]);let de=n.get(w[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function wt(N){return Math.min(s.maxSamples,N.samples)}function Ft(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(N){let w=a.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function ie(N,w){let st=N.colorSpace,ct=N.format,yt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||st!==Ur&&st!==hs&&(we.getTransfer(st)===Le?(ct!==ui||yt!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),w}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=H,this.setTexture2D=nt,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=ne,this.setupRenderTarget=he,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Ft}function Tv(i,t){function e(n,s=hs){let r,a=we.getTransfer(s);if(n===$i)return i.UNSIGNED_BYTE;if(n===xu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.BYTE;if(n===Nf)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===yu)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===Uf)return i.RGB;if(n===ui)return i.RGBA;if(n===Ff)return i.LUMINANCE;if(n===Of)return i.LUMINANCE_ALPHA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===Mu)return i.RED_INTEGER;if(n===Bf)return i.RG;if(n===bu)return i.RG_INTEGER;if(n===Su)return i.RGBA_INTEGER;if(n===Ro||n===Io||n===Po||n===No)if(a===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===eh)return a===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph||n===mh||n===gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ih)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ch)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ph)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gh)return a===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===yh||n===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kf||n===vh||n===_h||n===Mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Pv(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Gf(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,I,R,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),d(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),f(g,u),u.isMeshPhysicalMaterial&&m(g,u,E)):u.isMeshMatcapMaterial?(r(g,u),x(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),b(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,I,R):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Mn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Mn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let I=t.get(u),R=I.envMap,E=I.envMapRotation;R&&(g.envMap.value=R,Ls.copy(E),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Ls)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,I,R){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*I,g.scale.value=R*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,I){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Mn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,u){u.matcap&&(g.matcap.value=u.matcap)}function b(g,u){let I=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,R){let E=R.program;n.uniformBlockBinding(I,E)}function c(I,R){let E=s[I.id];E===void 0&&(x(I),E=h(I),s[I.id]=E,I.addEventListener("dispose",g));let L=R.program;n.updateUBOMapping(I,L);let O=t.render.frame;r[I.id]!==O&&(f(I),r[I.id]=O)}function h(I){let R=d();I.__bindingPointIndex=R;let E=i.createBuffer(),L=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function d(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let R=s[I.id],E=I.uniforms,L=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let O=0,D=E.length;O<D;O++){let T=Array.isArray(E[O])?E[O]:[E[O]];for(let C=0,S=T.length;C<S;C++){let U=T[C];if(m(U,O,C,L)===!0){let H=U.__offset,j=Array.isArray(U.value)?U.value:[U.value],et=0;for(let nt=0;nt<j.length;nt++){let W=j[nt],rt=b(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+et,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,et),et+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(I,R,E,L){let O=I.value,D=R+"_"+E;if(L[D]===void 0)return typeof O=="number"||typeof O=="boolean"?L[D]=O:L[D]=O.clone(),!0;{let T=L[D];if(typeof O=="number"||typeof O=="boolean"){if(T!==O)return L[D]=O,!0}else if(T.equals(O)===!1)return T.copy(O),!0}return!1}function x(I){let R=I.uniforms,E=0,L=16;for(let D=0,T=R.length;D<T;D++){let C=Array.isArray(R[D])?R[D]:[R[D]];for(let S=0,U=C.length;S<U;S++){let H=C[S],j=Array.isArray(H.value)?H.value:[H.value];for(let et=0,nt=j.length;et<nt;et++){let W=j[et],rt=b(W),Z=E%L,St=Z%rt.boundary,_t=Z+St;E+=St,_t!==0&&L-_t<rt.storage&&(E+=L-_t),H.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=rt.storage}}}let O=E%L;return O>0&&(E+=L-O),I.__size=E,I.__cache={},this}function b(I){let R={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(R.boundary=4,R.storage=4):I.isVector2?(R.boundary=8,R.storage=8):I.isVector3||I.isColor?(R.boundary=16,R.storage=12):I.isVector4?(R.boundary=16,R.storage=16):I.isMatrix3?(R.boundary=48,R.storage=48):I.isMatrix4?(R.boundary=64,R.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),R}function g(I){let R=I.target;R.removeEventListener("dispose",g);let E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function u(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}function Mo(i,t,e,n,s,r){yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(sa.x=r*yr.x-s*yr.y,sa.y=s*yr.x+r*yr.y):sa.copy(yr),i.copy(t),i.x+=sa.x,i.y+=sa.y,i.applyMatrix4(Zf)}function xf(i,t,e,n,s,r,a){let o=Vh.distanceSqToPoint(i);if(o<e){let l=new G;Vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Tu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function vf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Dv(i,t){let e=1-i;return e*e*t}function Uv(i,t){return 2*(1-i)*i*t}function Fv(i,t){return i*i*t}function da(i,t,e,n){return Dv(i,t)+Uv(i,e)+Fv(i,n)}function Ov(i,t){let e=1-i;return e*e*e*t}function Bv(i,t){let e=1-i;return 3*e*e*i*t}function kv(i,t){return 3*(1-i)*i*i*t}function zv(i,t){return i*i*i*t}function fa(i,t,e,n,s){return Ov(i,t)+Bv(i,e)+kv(i,n)+zv(i,s)}function Jf(i,t,e,n,s){let r,a;if(s===i_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=_f(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=_f(r,i[r],i[r+1],a);return a&&gl(a,a.next)&&(Ta(a),a=a.next),a}function Hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gl(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Kv(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Gv(i,n,s,r):Vv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wv(Hs(i),t,e),wa(i,t,e,n,s,r,2)):a===2&&Xv(i,t,e,n,s,r):wa(Hs(i),t,e,n,s,r,1);break}}}function Vv(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=d&&x.y<=m&&_r(s,o,r,l,a,c,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Gv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,x=h<d?h<f?h:f:d<f?d:f,b=o>l?o>c?o:c:l>c?l:c,g=h>d?h>f?h:f:d>f?d:f,u=Zh(m,x,t,e,n),I=Zh(b,g,t,e,n),R=i.prevZ,E=i.nextZ;for(;R&&R.z>=u&&E&&E.z<=I;){if(R.x>=m&&R.x<=b&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&_r(o,h,l,d,c,f,R.x,R.y)&&Ye(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=m&&E.x<=b&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&_r(o,h,l,d,c,f,E.x,E.y)&&Ye(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=u;){if(R.x>=m&&R.x<=b&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&_r(o,h,l,d,c,f,R.x,R.y)&&Ye(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=I;){if(E.x>=m&&E.x<=b&&E.y>=x&&E.y<=g&&E!==s&&E!==a&&_r(o,h,l,d,c,f,E.x,E.y)&&Ye(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Wv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!gl(s,r)&&Kf(s,n,n.next,r)&&Ea(s,r)&&Ea(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ta(n),Ta(n.next),n=i=r),n=n.next}while(n!==i);return Hs(n)}function Xv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&t_(a,o)){let l=jf(a,o);a=Hs(a,a.next),l=Hs(l,l.next),wa(a,t,e,n,s,r,0),wa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qv(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Jf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Qv(c));for(s.sort(Yv),r=0;r<s.length;r++)e=$v(s[r],e);return e}function Yv(i,t){return i.x-t.x}function $v(i,t){let e=Zv(i,t);if(!e)return t;let n=jf(e,i);return Hs(n,n.next),Hs(e,e.next)}function Zv(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&_r(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Ea(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Jv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Jv(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function Kv(i,t,e,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jv(s)}function jv(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function Zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _r(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function t_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!e_(i,t)&&(Ea(i,t)&&Ea(t,i)&&n_(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||gl(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gl(i,t){return i.x===t.x&&i.y===t.y}function Kf(i,t,e,n){let s=Ao(Ye(i,t,e)),r=Ao(Ye(i,t,n)),a=Ao(Ye(e,n,i)),o=Ao(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&To(i,e,t)||r===0&&To(i,n,t)||a===0&&To(e,i,n)||o===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ao(i){return i>0?1:i<0?-1:0}function e_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ea(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function n_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jf(i,t){let e=new Jh(i.i,i.x,i.y),n=new Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _f(i,t,e,n){let s=new Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function i_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Mf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function r_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function a_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Co(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function o_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tf(){return performance.now()}function Cf(i,t){return i.distance-t.distance}function cu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cu(r[a],t,e,!0)}}var nm,pd,im,Rf,hu,Vi,ms,Mn,Cn,Ti,ds,Yi,md,gd,sm,Us,rm,am,om,lm,cm,hm,um,dm,Bc,kc,fm,pm,mm,gm,ym,xm,vm,_m,Mm,zc,Hc,Vc,wr,Gc,Wc,Xc,qc,uu,bm,Sm,fs,du,fu,pu,Ra,wm,mu,gu,If,Er,Tr,Yc,$c,fl,pa,Os,Zc,Wn,Em,Ka,wi,nc,Bs,$i,Pf,Nf,ma,yu,ks,Ei,In,xu,vu,Ar,Lf,Df,Uf,ui,Ff,Of,Mr,Cr,_u,Mu,Bf,bu,Su,Ro,Io,Po,No,Jc,Kc,jc,Qc,th,eh,nh,ih,sh,rh,ah,oh,lh,ch,hh,uh,dh,fh,ph,mh,gh,Lo,yh,xh,kf,vh,_h,Mh,Do,bh,ic,yd,xd,vd,Tm,Am,wu,Cm,hs,Un,Ur,pl,Le,tr,_d,Rm,Im,Pm,zf,Nm,Lm,Dm,Um,Sh,Md,Wi,Uo,gs,xn,sc,wh,vt,ye,ac,bd,we,Sd,wd,Ed,Td,Ad,er,Eh,Hm,Oo,Vm,Fn,Ue,Th,sn,Bo,Ah,di,G,lc,Cd,Zi,Oi,li,ja,nr,ir,sr,ss,rs,Cs,Qr,Qa,to,Rs,Gm,ta,hc,ys,Bi,uc,eo,as,dc,no,fc,ga,Ee,rr,ci,Wm,Xm,os,io,Vn,Rd,Id,On,ya,qm,Pd,ar,ki,so,ea,Ym,$m,Nd,Ld,Dd,Ud,Zm,or,pc,Je,hi,zi,mc,Hi,lr,cr,Fd,gc,yc,xc,vc,_c,Mc,us,Vf,ls,ro,jt,vn,Jm,Ai,fi,tn,ao,Ze,ko,zo,pe,Km,Zn,Sc,hr,Gn,na,hn,Be,Od,Is,oo,Bd,lo,co,ho,wc,uo,kd,fo,Te,Xn,xs,tg,eg,ke,Ho,cs,zd,Hd,_n,ur,dr,Ch,Vo,Rh,Ec,ng,ig,Gi,Ps,mo,xa,Ji,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,yg,xg,vg,_g,Mg,bg,Sg,wg,Eg,Tg,Ag,Cg,Rg,Ig,Pg,Ng,Lg,Dg,Ug,Fg,Og,Bg,kg,zg,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,y0,x0,v0,_0,M0,b0,S0,w0,E0,T0,A0,C0,R0,I0,P0,N0,L0,D0,U0,F0,O0,B0,k0,z0,H0,V0,G0,W0,X0,q0,Y0,$0,Z0,J0,K0,j0,Q0,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,yy,xy,vy,_y,My,by,Sy,wy,Ey,Ty,Ay,Cy,Ry,Iy,Py,Ny,Ly,Dy,Uy,Fy,Oy,ve,Vt,bi,go,Ns,By,Ir,vr,Vd,Fs,Tc,Gd,Ac,Cc,Rc,Ic,Ds,fr,Wd,Go,Wo,Xf,$d,qf,Yf,$f,Zd,Jd,Kd,jd,Qd,Ih,Ph,Nh,Pc,Sr,Hx,Vx,nf,xo,Kx,jx,tv,lv,Dh,Uh,mv,Fh,Oh,vv,_v,bv,Bh,Jn,Av,ua,Cv,Rv,kh,zh,Ls,Iv,Xo,qo,Yo,$o,Tn,va,_a,pr,ia,mr,gr,yr,sa,Zf,vo,ra,_o,ff,Nc,pf,Zo,Hh,Ma,xr,mf,bo,gf,Lv,aa,oa,zs,Pr,yf,Vh,So,wo,ba,Jo,Kn,Sa,Gh,Eo,Lc,Dc,Uc,Nr,Ko,Wh,jo,Xh,Qo,qh,tl,Yh,$h,el,nl,il,Rn,Ki,ji,Hv,ps,Aa,s_,sl,jn,rl,Vs,Lr,Dr,Kh,jh,Qh,pi,Gs,tu,eu,nu,al,Ws,iu,su,l_,ru,Ca,ol,Fc,Sf,wf,ll,Ef,la,Oc,au,cl,ou,hl,ul,Au,c_,Cu,h_,u_,d_,f_,p_,m_,g_,lu,We,l1,Af,dl,Qn=bn(()=>{nm=0,pd=1,im=2,Rf=1,hu=2,Vi=3,ms=0,Mn=1,Cn=2,Ti=0,ds=1,Yi=2,md=3,gd=4,sm=5,Us=100,rm=101,am=102,om=103,lm=104,cm=200,hm=201,um=202,dm=203,Bc=204,kc=205,fm=206,pm=207,mm=208,gm=209,ym=210,xm=211,vm=212,_m=213,Mm=214,zc=0,Hc=1,Vc=2,wr=3,Gc=4,Wc=5,Xc=6,qc=7,uu=0,bm=1,Sm=2,fs=0,du=1,fu=2,pu=3,Ra=4,wm=5,mu=6,gu=7,If=300,Er=301,Tr=302,Yc=303,$c=304,fl=306,pa=1e3,Os=1001,Zc=1002,Wn=1003,Em=1004,Ka=1005,wi=1006,nc=1007,Bs=1008,$i=1009,Pf=1010,Nf=1011,ma=1012,yu=1013,ks=1014,Ei=1015,In=1016,xu=1017,vu=1018,Ar=1020,Lf=35902,Df=1021,Uf=1022,ui=1023,Ff=1024,Of=1025,Mr=1026,Cr=1027,_u=1028,Mu=1029,Bf=1030,bu=1031,Su=1033,Ro=33776,Io=33777,Po=33778,No=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,th=36196,eh=37492,nh=37496,ih=37808,sh=37809,rh=37810,ah=37811,oh=37812,lh=37813,ch=37814,hh=37815,uh=37816,dh=37817,fh=37818,ph=37819,mh=37820,gh=37821,Lo=36492,yh=36494,xh=36495,kf=36283,vh=36284,_h=36285,Mh=36286,Do=2300,bh=2301,ic=2302,yd=2400,xd=2401,vd=2402,Tm=3200,Am=3201,wu=0,Cm=1,hs="",Un="srgb",Ur="srgb-linear",pl="linear",Le="srgb",tr=7680,_d=519,Rm=512,Im=513,Pm=514,zf=515,Nm=516,Lm=517,Dm=518,Um=519,Sh=35044,Md="300 es",Wi=2e3,Uo=2001,gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sc=Math.PI/180,wh=180/Math.PI;vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],x=n[8],b=s[0],g=s[3],u=s[6],I=s[1],R=s[4],E=s[7],L=s[2],O=s[5],D=s[8];return r[0]=a*b+o*I+l*L,r[3]=a*g+o*R+l*O,r[6]=a*u+o*E+l*D,r[1]=c*b+h*I+d*L,r[4]=c*g+h*R+d*O,r[7]=c*u+h*E+d*D,r[2]=f*b+m*I+x*L,r[5]=f*g+m*R+x*O,r[8]=f*u+m*E+x*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,m=c*r-a*l,x=e*d+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=d*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=f*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ac.makeScale(t,e)),this}rotate(t){return this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ye;bd={};we={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Le&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Le&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hs?pl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Sd=[.64,.33,.3,.6,.15,.06],wd=[.2126,.7152,.0722],Ed=[.3127,.329],Td=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Ur]:{primaries:Sd,whitePoint:Ed,transfer:pl,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:wd,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:Sd,whitePoint:Ed,transfer:Le,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:wd,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}});Eh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Fo("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Vm=0,Fn=class i extends gs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Os,s=Os,r=wi,a=Bs,o=ui,l=$i,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Xi(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==If)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=If;Fn.DEFAULT_ANISOTROPY=1;Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],x=l[9],b=l[2],g=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+b)<.1&&Math.abs(x+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,E=(m+1)/2,L=(u+1)/2,O=(h+f)/4,D=(d+b)/4,T=(x+g)/4;return R>E&&R>L?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=O/n,r=D/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=O/s,r=T/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=D/r,s=T/r),this.set(n,s,r,e),this}let I=Math.sqrt((g-x)*(g-x)+(d-b)*(d-b)+(f-h)*(f-h));return Math.abs(I)<.001&&(I=1),this.x=(g-x)/I,this.y=(d-b)/I,this.z=(f-h)/I,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Th=class extends gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bo=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ah=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},di=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],b=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=x,t[e+3]=b;return}if(d!==b||l!==f||c!==m||h!==x){let g=1-o,u=l*f+c*m+h*x+d*b,I=u>=0?1:-1,R=1-u*u;if(R>Number.EPSILON){let L=Math.sqrt(R),O=Math.atan2(L,u*I);g=Math.sin(g*O)/L,o=Math.sin(o*O)/L}let E=o*I;if(l=l*g+f*E,c=c*g+m*E,h=h*g+x*E,d=d*g+b*E,g===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*m-c*f,t[e+1]=l*x+h*f+c*d-o*m,t[e+2]=c*x+h*m+o*f-l*d,t[e+3]=h*x-o*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*m*x,this._y=c*m*d-f*h*x,this._z=c*h*x+f*m*d,this._w=c*h*d-f*m*x;break;case"YXZ":this._x=f*h*d+c*m*x,this._y=c*m*d-f*h*x,this._z=c*h*x-f*m*d,this._w=c*h*d+f*m*x;break;case"ZXY":this._x=f*h*d-c*m*x,this._y=c*m*d+f*h*x,this._z=c*h*x+f*m*d,this._w=c*h*d-f*m*x;break;case"ZYX":this._x=f*h*d-c*m*x,this._y=c*m*d+f*h*x,this._z=c*h*x-f*m*d,this._w=c*h*d+f*m*x;break;case"YZX":this._x=f*h*d+c*m*x,this._y=c*m*d+f*h*x,this._z=c*h*x-f*m*d,this._w=c*h*d-f*m*x;break;case"XZY":this._x=f*h*d-c*m*x,this._y=c*m*d-f*h*x,this._z=c*h*x+f*m*d,this._w=c*h*d+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new G,Cd=new di,Zi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qr),Qa.subVectors(this.max,Qr),nr.subVectors(t.a,Qr),ir.subVectors(t.b,Qr),sr.subVectors(t.c,Qr),ss.subVectors(ir,nr),rs.subVectors(sr,ir),Cs.subVectors(nr,sr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Cs.z,Cs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Cs.z,0,-Cs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Cs.y,Cs.x,0];return!cc(e,nr,ir,sr,Qa)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,nr,ir,sr,Qa))?!1:(to.crossVectors(ss,rs),e=[to.x,to.y,to.z],cc(e,nr,ir,sr,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new G,new G,new G,new G,new G,new G,new G,new G],li=new G,ja=new Zi,nr=new G,ir=new G,sr=new G,ss=new G,rs=new G,Cs=new G,Qr=new G,Qa=new G,to=new G,Rs=new G;Gm=new Zi,ta=new G,hc=new G,ys=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(hc)),this.expandByPoint(ta.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new G,uc=new G,eo=new G,as=new G,dc=new G,no=new G,fc=new G,ga=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),as.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=as.dot(this.direction),l=-as.dot(eo),c=as.lengthSq(),h=Math.abs(1-a*a),d,f,m,x;if(h>0)if(d=a*l-o,f=a*o-l,x=r*h,d>=0)if(f>=-x)if(f<=x){let b=1/h;d*=b,f*=b,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uc).addScaledVector(eo,f),m}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){dc.subVectors(e,t),no.subVectors(n,t),fc.crossVectors(dc,no);let a=this.direction.dot(fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,t);let l=o*this.direction.dot(no.crossVectors(as,no));if(l<0)return null;let c=o*this.direction.dot(dc.cross(as));if(c<0||l+c>a)return null;let h=-o*as.dot(fc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,f,m,x,b,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,m,x,b,g)}set(t,e,n,s,r,a,o,l,c,h,d,f,m,x,b,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=x,u[11]=b,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*d,x=o*h,b=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+x*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,m=l*d,x=c*h,b=c*d;e[0]=f+b*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,m=l*d,x=c*h,b=c*d;e[0]=f-b*o,e[4]=-a*d,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,m=a*d,x=o*h,b=o*d;e[0]=l*h,e[4]=x*c-m,e[8]=f*c+b,e[1]=l*d,e[5]=b*c+f,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=b-f*d,e[8]=x*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+x,e[10]=f-b*d}else if(t.order==="XZY"){let f=a*l,m=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+b,e[5]=a*h,e[9]=m*d-x,e[2]=x*d-m,e[6]=o*h,e[10]=b*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),os.crossVectors(n,Vn),os.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),os.crossVectors(n,Vn)),os.normalize(),io.crossVectors(Vn,os),s[0]=os.x,s[4]=io.x,s[8]=Vn.x,s[1]=os.y,s[5]=io.y,s[9]=Vn.y,s[2]=os.z,s[6]=io.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],x=n[2],b=n[6],g=n[10],u=n[14],I=n[3],R=n[7],E=n[11],L=n[15],O=s[0],D=s[4],T=s[8],C=s[12],S=s[1],U=s[5],H=s[9],j=s[13],et=s[2],nt=s[6],W=s[10],rt=s[14],Z=s[3],St=s[7],_t=s[11],Mt=s[15];return r[0]=a*O+o*S+l*et+c*Z,r[4]=a*D+o*U+l*nt+c*St,r[8]=a*T+o*H+l*W+c*_t,r[12]=a*C+o*j+l*rt+c*Mt,r[1]=h*O+d*S+f*et+m*Z,r[5]=h*D+d*U+f*nt+m*St,r[9]=h*T+d*H+f*W+m*_t,r[13]=h*C+d*j+f*rt+m*Mt,r[2]=x*O+b*S+g*et+u*Z,r[6]=x*D+b*U+g*nt+u*St,r[10]=x*T+b*H+g*W+u*_t,r[14]=x*C+b*j+g*rt+u*Mt,r[3]=I*O+R*S+E*et+L*Z,r[7]=I*D+R*U+E*nt+L*St,r[11]=I*T+R*H+E*W+L*_t,r[15]=I*C+R*j+E*rt+L*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],x=t[3],b=t[7],g=t[11],u=t[15];return x*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*m-n*l*m)+b*(+e*l*m-e*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+g*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*h-n*c*h)+u*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],x=t[12],b=t[13],g=t[14],u=t[15],I=d*g*c-b*f*c+b*l*m-o*g*m-d*l*u+o*f*u,R=x*f*c-h*g*c-x*l*m+a*g*m+h*l*u-a*f*u,E=h*b*c-x*d*c+x*o*m-a*b*m-h*o*u+a*d*u,L=x*d*l-h*b*l-x*o*f+a*b*f+h*o*g-a*d*g,O=e*I+n*R+s*E+r*L;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/O;return t[0]=I*D,t[1]=(b*f*r-d*g*r-b*s*m+n*g*m+d*s*u-n*f*u)*D,t[2]=(o*g*r-b*l*r+b*s*c-n*g*c-o*s*u+n*l*u)*D,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*m-n*l*m)*D,t[4]=R*D,t[5]=(h*g*r-x*f*r+x*s*m-e*g*m-h*s*u+e*f*u)*D,t[6]=(x*l*r-a*g*r-x*s*c+e*g*c+a*s*u-e*l*u)*D,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*m+e*l*m)*D,t[8]=E*D,t[9]=(x*d*r-h*b*r-x*n*m+e*b*m+h*n*u-e*d*u)*D,t[10]=(a*b*r-x*o*r+x*n*c-e*b*c-a*n*u+e*o*u)*D,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*m-e*o*m)*D,t[12]=L*D,t[13]=(h*b*s-x*d*s+x*n*f-e*b*f-h*n*g+e*d*g)*D,t[14]=(x*o*s-a*b*s-x*n*l+e*b*l+a*n*g-e*o*g)*D,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,m=r*h,x=r*d,b=a*h,g=a*d,u=o*d,I=l*c,R=l*h,E=l*d,L=n.x,O=n.y,D=n.z;return s[0]=(1-(b+u))*L,s[1]=(m+E)*L,s[2]=(x-R)*L,s[3]=0,s[4]=(m-E)*O,s[5]=(1-(f+u))*O,s[6]=(g+I)*O,s[7]=0,s[8]=(x+R)*D,s[9]=(g-I)*D,s[10]=(1-(f+b))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),o=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);let c=1/r,h=1/a,d=1/o;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(o===Wi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Uo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*c,m=(n+s)*h,x,b;if(o===Wi)x=(a+r)*d,b=-2*d;else if(o===Uo)x=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=b,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new G,ci=new Ee,Wm=new G(0,0,0),Xm=new G(1,1,1),os=new G,io=new G,Vn=new G,Rd=new Ee,Id=new di,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qm=0,Pd=new G,ar=new di,ki=new Ee,so=new G,ea=new G,Ym=new G,$m=new di,Nd=new G(1,0,0),Ld=new G(0,1,0),Dd=new G(0,0,1),Ud={type:"added"},Zm={type:"removed"},or={type:"childadded",child:null},pc={type:"childremoved",child:null},Je=class i extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new On,n=new di,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ye}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Dd,t)}translateOnAxis(t,e){return Pd.copy(t).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ea,so,this.up):ki.lookAt(so,ea,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(ki),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new G(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;hi=new G,zi=new G,mc=new G,Hi=new G,lr=new G,cr=new G,Fd=new G,gc=new G,yc=new G,xc=new G,vc=new Ue,_c=new Ue,Mc=new Ue,us=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),zi.subVectors(n,e),mc.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(zi),l=hi.dot(mc),c=zi.dot(zi),h=zi.dot(mc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vc.setScalar(0),_c.setScalar(0),Mc.setScalar(0),vc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),zi.subVectors(t,e),hi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),gc.subVectors(t,n);let l=lr.dot(gc),c=cr.dot(gc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,s);let h=lr.dot(yc),d=cr.dot(yc);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(lr,a);xc.subVectors(t,r);let m=lr.dot(xc),x=cr.dot(xc);if(x>=0&&m<=x)return e.copy(r);let b=m*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(cr,o);let g=h*x-m*d;if(g<=0&&d-h>=0&&m-x>=0)return Fd.subVectors(r,s),o=(d-h)/(d-h+(m-x)),e.copy(s).addScaledVector(Fd,o);let u=1/(g+b+f);return a=b*u,o=f*u,e.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ro={h:0,s:0,l:0};jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Fm(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=Un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let n=Vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return we.fromWorkingColorSpace(vn.copy(this),t),Math.round(pn(vn.r*255,0,255))*65536+Math.round(pn(vn.g*255,0,255))*256+Math.round(pn(vn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Un){we.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(ro);let n=rc(ls.h,ro.h,e),s=rc(ls.s,ro.s,e),r=rc(ls.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new jt;jt.NAMES=Vf;Jm=0,Ai=class extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Xi(),this.name="",this.blending=ds,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==ms&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==kc&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_d&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fi=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tn=new G,ao=new vt,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Si(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Si(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Si(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sh&&(t.usage=this.usage),t}},ko=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}},zo=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}},pe=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Km=0,Zn=new Ee,Sc=new Je,hr=new G,Gn=new Zi,na=new Zi,hn=new G,Be=class i extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hf(t)?zo:ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ye().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];na.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Gn.min,na.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,na.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(na.min),Gn.expandByPoint(na.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),hn.add(hr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new G,l[T]=new G;let c=new G,h=new G,d=new G,f=new vt,m=new vt,x=new vt,b=new G,g=new G;function u(T,C,S){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,S),h.sub(c),d.sub(c),m.sub(f),x.sub(f);let U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(b.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(U),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(U),o[T].add(b),o[C].add(b),o[S].add(b),l[T].add(g),l[C].add(g),l[S].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let T=0,C=I.length;T<C;++T){let S=I[T],U=S.start,H=S.count;for(let j=U,et=U+H;j<et;j+=3)u(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let R=new G,E=new G,L=new G,O=new G;function D(T){L.fromBufferAttribute(s,T),O.copy(L);let C=o[T];R.copy(C),R.sub(L.multiplyScalar(L.dot(C))).normalize(),E.crossVectors(O,C);let U=E.dot(l[T])<0?-1:1;a.setXYZW(T,R.x,R.y,R.z,U)}for(let T=0,C=I.length;T<C;++T){let S=I[T],U=S.start,H=S.count;for(let j=U,et=U+H;j<et;j+=3)D(t.getX(j+0)),D(t.getX(j+1)),D(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),b=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),m=0,x=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*h;for(let u=0;u<h;u++)f[x++]=c[m++]}return new Ze(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new Ee,Is=new ga,oo=new ys,Bd=new G,lo=new G,co=new G,ho=new G,wc=new G,uo=new G,kd=new G,fo=new G,Te=class extends Je{constructor(t=new Be,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(wc.fromBufferAttribute(d,t),a?uo.addScaledVector(wc,h):uo.addScaledVector(wc.sub(e),h))}e.add(uo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(oo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(oo,Bd)===null||Is.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let g=f[x],u=a[g.materialIndex],I=Math.max(g.start,m.start),R=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let E=I,L=R;E<L;E+=3){let O=o.getX(E),D=o.getX(E+1),T=o.getX(E+2);s=po(this,u,t,n,c,h,d,O,D,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=x,u=b;g<u;g+=3){let I=o.getX(g),R=o.getX(g+1),E=o.getX(g+2);s=po(this,a,t,n,c,h,d,I,R,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=f.length;x<b;x++){let g=f[x],u=a[g.materialIndex],I=Math.max(g.start,m.start),R=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let E=I,L=R;E<L;E+=3){let O=E,D=E+1,T=E+2;s=po(this,u,t,n,c,h,d,O,D,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=x,u=b;g<u;g+=3){let I=g,R=g+1,E=g+2;s=po(this,a,t,n,c,h,d,I,R,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Xn=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function x(b,g,u,I,R,E,L,O,D,T,C){let S=E/D,U=L/T,H=E/2,j=L/2,et=O/2,nt=D+1,W=T+1,rt=0,Z=0,St=new G;for(let _t=0;_t<W;_t++){let Mt=_t*U-j;for(let Rt=0;Rt<nt;Rt++){let Kt=Rt*S-H;St[b]=Kt*I,St[g]=Mt*R,St[u]=et,c.push(St.x,St.y,St.z),St[b]=0,St[g]=0,St[u]=O>0?1:-1,h.push(St.x,St.y,St.z),d.push(Rt/D),d.push(1-_t/T),rt+=1}}for(let _t=0;_t<T;_t++)for(let Mt=0;Mt<D;Mt++){let Rt=f+Mt+nt*_t,Kt=f+Mt+nt*(_t+1),it=f+(Mt+1)+nt*(_t+1),dt=f+(Mt+1)+nt*_t;l.push(Rt,Kt,dt),l.push(Kt,it,dt),Z+=6}o.addGroup(m,Z,C),m+=Z,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};xs={clone:Rr,merge:An},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ho=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new G,zd=new vt,Hd=new vt,_n=class extends Ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wh*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Hd),e.subVectors(Hd,zd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,dr=1,Ch=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new _n(ur,dr,t,e);r.layers=this.layers,this.add(r);let a=new _n(ur,dr,t,e);a.layers=this.layers,this.add(a);let o=new _n(ur,dr,t,e);o.layers=this.layers,this.add(o);let l=new _n(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new _n(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vo=class extends Fn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rh=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ti});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===Bs&&(e.minFilter=wi),new Ch(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ec=new G,ng=new G,ig=new ye,Gi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ig.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new ys,mo=new G,xa=class{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],x=s[9],b=s[10],g=s[11],u=s[12],I=s[13],R=s[14],E=s[15];if(n[0].setComponents(l-r,f-c,g-m,E-u).normalize(),n[1].setComponents(l+r,f+c,g+m,E+u).normalize(),n[2].setComponents(l+a,f+h,g+x,E+I).normalize(),n[3].setComponents(l-a,f-h,g-x,E-I).normalize(),n[4].setComponents(l-o,f-d,g-b,E-R).normalize(),e===Wi)n[5].setComponents(l+o,f+d,g+b,E+R).normalize();else if(e===Uo)n[5].setComponents(o,d,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ji=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,m=[],x=[],b=[],g=[];for(let u=0;u<h;u++){let I=u*f-a;for(let R=0;R<c;R++){let E=R*d-r;x.push(E,-I,0),b.push(0,0,1),g.push(R/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let I=0;I<o;I++){let R=I+c*u,E=I+c*(u+1),L=I+1+c*(u+1),O=I+1+c*u;m.push(R,E,O),m.push(E,L,O)}this.setIndex(m),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(b,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,_y=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,by=`#define MATCAP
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Cy=`#define STANDARD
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
}`,Ry=`#define STANDARD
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
}`,Iy=`#define TOON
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
}`,Py=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:rg,alphahash_pars_fragment:ag,alphamap_fragment:og,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:dg,batching_pars_vertex:fg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:yg,iridescence_fragment:xg,bumpmap_pars_fragment:vg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:Sg,color_fragment:wg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:Ag,common:Cg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Ng,emissivemap_fragment:Lg,emissivemap_pars_fragment:Dg,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:kg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:y0,morphcolor_vertex:x0,morphnormal_vertex:v0,morphtarget_pars_vertex:_0,morphtarget_vertex:M0,normal_fragment_begin:b0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:E0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:P0,opaque_fragment:N0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:U0,dithering_fragment:F0,dithering_pars_fragment:O0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:G0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:$0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:K0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:ty,uv_pars_vertex:ey,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:ay,backgroundCube_frag:oy,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distanceRGBA_vert:dy,distanceRGBA_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:yy,meshbasic_vert:xy,meshbasic_frag:vy,meshlambert_vert:_y,meshlambert_frag:My,meshmatcap_vert:by,meshmatcap_frag:Sy,meshnormal_vert:wy,meshnormal_frag:Ey,meshphong_vert:Ty,meshphong_frag:Ay,meshphysical_vert:Cy,meshphysical_frag:Ry,meshtoon_vert:Iy,meshtoon_frag:Py,points_vert:Ny,points_frag:Ly,shadow_vert:Dy,shadow_frag:Uy,sprite_vert:Fy,sprite_frag:Oy},Vt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},bi={basic:{uniforms:An([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:An([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:An([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:An([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:An([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:An([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:An([Vt.points,Vt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:An([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:An([Vt.common,Vt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:An([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:An([Vt.sprite,Vt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:An([Vt.common,Vt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:An([Vt.lights,Vt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};bi.physical={uniforms:An([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};go={r:0,b:0,g:0},Ns=new On,By=new Ee;Ir=class extends Ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vr=4,Vd=[.125,.215,.35,.446,.526,.582],Fs=20,Tc=new Ir,Gd=new jt,Ac=null,Cc=0,Rc=0,Ic=!1,Ds=(1+Math.sqrt(5))/2,fr=1/Ds,Wd=[new G(-Ds,fr,0),new G(Ds,fr,0),new G(-fr,0,Ds),new G(fr,0,Ds),new G(0,Ds,-fr),new G(0,Ds,fr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Go=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Cc,Rc),this._renderer.xr.enabled=Ic,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:In,format:ui,colorSpace:Ur,depthBuffer:!1},s=Xd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xy(r)),this._blurMaterial=qy(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,s){let o=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Gd),h.toneMapping=fs,h.autoClear=!1;let m=new fi({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),x=new Te(new Xn,m),b=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,b=!0):(m.color.copy(Gd),b=!0);for(let u=0;u<6;u++){let I=u%3;I===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):I===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));let R=this._cubeSize;yo(s,I*R,u>2?R:0,R,R),h.setRenderTarget(s),b&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Er||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wd[(s-r-1)%Wd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Te(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Fs-1),b=r/x,g=isFinite(r)?1+Math.floor(h*b):Fs;g>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fs}`);let u=[],I=0;for(let D=0;D<Fs;++D){let T=D/b,C=Math.exp(-T*T/2);u.push(C),D===0?I+=C:D<g&&(I+=2*C)}for(let D=0;D<u.length;D++)u[D]=u[D]/I;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:R}=this;f.dTheta.value=x,f.mipInt.value=R-n;let E=this._sizeLods[s],L=3*E*(s>R-vr?s-R+vr:0),O=4*(this._cubeSize-E);yo(e,L,O,3*E,2*E),l.setRenderTarget(e),l.render(d,Tc)}};Wo=class extends Fn{constructor(t,e,n,s,r,a,o,l,c,h=Mr){if(h!==Mr&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mr&&(n=ks),n===void 0&&h===Cr&&(n=Ar),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xf=new Fn,$d=new Wo(1,1),qf=new Bo,Yf=new Ah,$f=new Vo,Zd=[],Jd=[],Kd=new Float32Array(16),jd=new Float32Array(9),Qd=new Float32Array(4);Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vx(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kx(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);zx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};Hx=37297,Vx=0;nf=new ye;xo=new G;Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;jx=new Map;tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;lv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};mv=0;Fh=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oh=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;bv={[zc]:Hc,[Vc]:Xc,[Gc]:qc,[wr]:Wc,[Hc]:zc,[Xc]:Vc,[qc]:Gc,[Wc]:wr};Bh=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Av={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let g=e.getJointPose(b,n),u=this._getHandJoint(c,b);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,x=.005;c.inputState.pinching&&f>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:Cv,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends gs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,x=null,b=new kh,g=e.getContextAttributes(),u=null,I=null,R=[],E=[],L=new vt,O=null,D=new _n;D.viewport=new Ue;let T=new _n;T.viewport=new Ue;let C=[D,T],S=new Bh,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let dt=R[it];return dt===void 0&&(dt=new ua,R[it]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(it){let dt=R[it];return dt===void 0&&(dt=new ua,R[it]=dt),dt.getGripSpace()},this.getHand=function(it){let dt=R[it];return dt===void 0&&(dt=new ua,R[it]=dt),dt.getHandSpace()};function j(it){let dt=E.indexOf(it.inputSource);if(dt===-1)return;let Lt=R[dt];Lt!==void 0&&(Lt.update(it.inputSource,it.frame,c||a),Lt.dispatchEvent({type:it.type,data:it.inputSource}))}function et(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",nt);for(let it=0;it<R.length;it++){let dt=E[it];dt!==null&&(E[it]=null,R[it].disconnect(dt))}U=null,H=null,b.reset(),t.setRenderTarget(u),m=null,f=null,d=null,s=null,I=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",et),s.addEventListener("inputsourceschange",nt),g.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let dt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),I=new sn(m.framebufferWidth,m.framebufferHeight,{format:ui,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let dt=null,Lt=null,bt=null;g.depth&&(bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=g.stencil?Cr:Mr,Lt=g.stencil?Ar:ks);let Gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new sn(f.textureWidth,f.textureHeight,{format:ui,type:$i,depthTexture:new Wo(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function nt(it){for(let dt=0;dt<it.removed.length;dt++){let Lt=it.removed[dt],bt=E.indexOf(Lt);bt>=0&&(E[bt]=null,R[bt].disconnect(Lt))}for(let dt=0;dt<it.added.length;dt++){let Lt=it.added[dt],bt=E.indexOf(Lt);if(bt===-1){for(let $t=0;$t<R.length;$t++)if($t>=E.length){E.push(Lt),bt=$t;break}else if(E[$t]===null){E[$t]=Lt,bt=$t;break}if(bt===-1)break}let Gt=R[bt];Gt&&Gt.connect(Lt)}}let W=new G,rt=new G;function Z(it,dt,Lt){W.setFromMatrixPosition(dt.matrixWorld),rt.setFromMatrixPosition(Lt.matrixWorld);let bt=W.distanceTo(rt),Gt=dt.projectionMatrix.elements,$t=Lt.projectionMatrix.elements,ne=Gt[14]/(Gt[10]-1),he=Gt[14]/(Gt[10]+1),mt=(Gt[9]+1)/Gt[5],Et=(Gt[9]-1)/Gt[5],z=(Gt[8]-1)/Gt[0],Qt=($t[8]+1)/$t[0],wt=ne*z,Ft=ne*Qt,At=bt/(-z+Qt),ie=At*-z;if(dt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(ie),it.translateZ(At),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Gt[10]===-1)it.projectionMatrix.copy(dt.projectionMatrix),it.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let kt=ne+At,N=he+At,w=wt-ie,st=Ft+(bt-ie),ct=mt*he/N*kt,yt=Et*he/N*kt;it.projectionMatrix.makePerspective(w,st,ct,yt,kt,N),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function St(it,dt){dt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(dt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let dt=it.near,Lt=it.far;b.texture!==null&&(b.depthNear>0&&(dt=b.depthNear),b.depthFar>0&&(Lt=b.depthFar)),S.near=T.near=D.near=dt,S.far=T.far=D.far=Lt,(U!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,H=S.far),D.layers.mask=it.layers.mask|2,T.layers.mask=it.layers.mask|4,S.layers.mask=D.layers.mask|T.layers.mask;let bt=it.parent,Gt=S.cameras;St(S,bt);for(let $t=0;$t<Gt.length;$t++)St(Gt[$t],bt);Gt.length===2?Z(S,D,T):S.projectionMatrix.copy(D.projectionMatrix),_t(it,S,bt)};function _t(it,dt,Lt){Lt===null?it.matrix.copy(dt.matrixWorld):(it.matrix.copy(Lt.matrixWorld),it.matrix.invert(),it.matrix.multiply(dt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(dt.projectionMatrix),it.projectionMatrixInverse.copy(dt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=wh*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=it)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let Mt=null;function Rt(it,dt){if(h=dt.getViewerPose(c||a),x=dt,h!==null){let Lt=h.views;m!==null&&(t.setRenderTargetFramebuffer(I,m.framebuffer),t.setRenderTarget(I));let bt=!1;Lt.length!==S.cameras.length&&(S.cameras.length=0,bt=!0);for(let $t=0;$t<Lt.length;$t++){let ne=Lt[$t],he=null;if(m!==null)he=m.getViewport(ne);else{let Et=d.getViewSubImage(f,ne);he=Et.viewport,$t===0&&(t.setRenderTargetTextures(I,Et.colorTexture,f.ignoreDepthValues?void 0:Et.depthStencilTexture),t.setRenderTarget(I))}let mt=C[$t];mt===void 0&&(mt=new _n,mt.layers.enable($t),mt.viewport=new Ue,C[$t]=mt),mt.matrix.fromArray(ne.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ne.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(he.x,he.y,he.width,he.height),$t===0&&(S.matrix.copy(mt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),bt===!0&&S.cameras.push(mt)}let Gt=s.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){let $t=d.getDepthInformation(Lt[0]);$t&&$t.isValid&&$t.texture&&b.init(t,$t,s.renderState)}}for(let Lt=0;Lt<R.length;Lt++){let bt=E[Lt],Gt=R[Lt];bt!==null&&Gt!==void 0&&Gt.update(bt,dt,c||a)}Mt&&Mt(it,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let Kt=new Wf;Kt.setAnimationLoop(Rt),this.setAnimationLoop=function(it){Mt=it},this.dispose=function(){}}},Ls=new On,Iv=new Ee;Xo=class{constructor(t={}){let{canvas:e=Om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),b=new Int32Array(4),g=null,u=null,I=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Un,this.toneMapping=fs,this.toneMappingExposure=1;let E=this,L=!1,O=0,D=0,T=null,C=-1,S=null,U=new Ue,H=new Ue,j=null,et=new jt(0),nt=0,W=e.width,rt=e.height,Z=1,St=null,_t=null,Mt=new Ue(0,0,W,rt),Rt=new Ue(0,0,W,rt),Kt=!1,it=new xa,dt=!1,Lt=!1,bt=new Ee,Gt=new Ee,$t=new G,ne=new Ue,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Et(){return T===null?Z:1}let z=n;function Qt(_,B){return e.getContext(_,B)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),z===null){let B="webgl2";if(z=Qt(B,_),z===null)throw Qt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let wt,Ft,At,ie,kt,N,w,st,ct,yt,ot,Pt,Ut,Xt,de,Tt,Yt,se,ae,qt,ce,le,Me,$;function Ot(){wt=new $y(z),wt.init(),le=new Tv(z,wt),Ft=new Vy(z,wt,t,le),At=new Sv(z,wt),Ft.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),ie=new Ky(z),kt=new hv,N=new Ev(z,wt,At,kt,Ft,le,ie),w=new Wy(E),st=new Yy(E),ct=new sg(z),Me=new zy(z,ct),yt=new Zy(z,ct,ie,Me),ot=new Qy(z,yt,ct,ie),ae=new jy(z,Ft,N),Tt=new Gy(kt),Pt=new cv(E,w,st,wt,Ft,Me,Tt),Ut=new Pv(E,kt),Xt=new dv,de=new xv(wt),se=new ky(E,w,st,At,ot,m,l),Yt=new Mv(E,ot,Ft),$=new Nv(z,ie,Ft,At),qt=new Hy(z,wt,ie),ce=new Jy(z,wt,ie),ie.programs=Pt.programs,E.capabilities=Ft,E.extensions=wt,E.properties=kt,E.renderLists=Xt,E.shadowMap=Yt,E.state=At,E.info=ie}Ot();let ht=new zh(E,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=wt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=wt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(_){_!==void 0&&(Z=_,this.setSize(W,rt,!1))},this.getSize=function(_){return _.set(W,rt)},this.setSize=function(_,B,K=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=_,rt=B,e.width=Math.floor(_*Z),e.height=Math.floor(B*Z),K===!0&&(e.style.width=_+"px",e.style.height=B+"px"),this.setViewport(0,0,_,B)},this.getDrawingBufferSize=function(_){return _.set(W*Z,rt*Z).floor()},this.setDrawingBufferSize=function(_,B,K){W=_,rt=B,Z=K,e.width=Math.floor(_*K),e.height=Math.floor(B*K),this.setViewport(0,0,_,B)},this.getCurrentViewport=function(_){return _.copy(U)},this.getViewport=function(_){return _.copy(Mt)},this.setViewport=function(_,B,K,J){_.isVector4?Mt.set(_.x,_.y,_.z,_.w):Mt.set(_,B,K,J),At.viewport(U.copy(Mt).multiplyScalar(Z).round())},this.getScissor=function(_){return _.copy(Rt)},this.setScissor=function(_,B,K,J){_.isVector4?Rt.set(_.x,_.y,_.z,_.w):Rt.set(_,B,K,J),At.scissor(H.copy(Rt).multiplyScalar(Z).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(_){At.setScissorTest(Kt=_)},this.setOpaqueSort=function(_){St=_},this.setTransparentSort=function(_){_t=_},this.getClearColor=function(_){return _.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(_=!0,B=!0,K=!0){let J=0;if(_){let X=!1;if(T!==null){let lt=T.texture.format;X=lt===Su||lt===bu||lt===Mu}if(X){let lt=T.texture.type,Ct=lt===$i||lt===ks||lt===ma||lt===Ar||lt===xu||lt===vu,Dt=se.getClearColor(),It=se.getClearAlpha(),Nt=Dt.r,ee=Dt.g,zt=Dt.b;Ct?(x[0]=Nt,x[1]=ee,x[2]=zt,x[3]=It,z.clearBufferuiv(z.COLOR,0,x)):(b[0]=Nt,b[1]=ee,b[2]=zt,b[3]=It,z.clearBufferiv(z.COLOR,0,b))}else J|=z.COLOR_BUFFER_BIT}B&&(J|=z.DEPTH_BUFFER_BIT),K&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),Xt.dispose(),de.dispose(),kt.dispose(),w.dispose(),st.dispose(),ot.dispose(),Me.dispose(),$.dispose(),Pt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ut),ht.removeEventListener("sessionend",gt),p.stop()};function xt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let _=ie.autoReset,B=Yt.enabled,K=Yt.autoUpdate,J=Yt.needsUpdate,X=Yt.type;Ot(),ie.autoReset=_,Yt.enabled=B,Yt.autoUpdate=K,Yt.needsUpdate=J,Yt.type=X}function Ht(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ue(_){let B=_.target;B.removeEventListener("dispose",ue),Oe(B)}function Oe(_){Xe(_),kt.remove(_)}function Xe(_){let B=kt.get(_).programs;B!==void 0&&(B.forEach(function(K){Pt.releaseProgram(K)}),_.isShaderMaterial&&Pt.releaseShaderCache(_))}this.renderBufferDirect=function(_,B,K,J,X,lt){B===null&&(B=he);let Ct=X.isMesh&&X.matrixWorld.determinant()<0,Dt=Q(_,B,K,J,X);At.setMaterial(J,Ct);let It=K.index,Nt=1;if(J.wireframe===!0){if(It=yt.getWireframeAttribute(K),It===void 0)return;Nt=2}let ee=K.drawRange,zt=K.attributes.position,me=ee.start*Nt,Ie=(ee.start+ee.count)*Nt;lt!==null&&(me=Math.max(me,lt.start*Nt),Ie=Math.min(Ie,(lt.start+lt.count)*Nt)),It!==null?(me=Math.max(me,0),Ie=Math.min(Ie,It.count)):zt!=null&&(me=Math.max(me,0),Ie=Math.min(Ie,zt.count));let ze=Ie-me;if(ze<0||ze===1/0)return;Me.setup(X,J,Dt,K,It);let Ln,Pe=qt;if(It!==null&&(Ln=ct.get(It),Pe=ce,Pe.setIndex(Ln)),X.isMesh)J.wireframe===!0?(At.setLineWidth(J.wireframeLinewidth*Et()),Pe.setMode(z.LINES)):Pe.setMode(z.TRIANGLES);else if(X.isLine){let re=J.linewidth;re===void 0&&(re=1),At.setLineWidth(re*Et()),X.isLineSegments?Pe.setMode(z.LINES):X.isLineLoop?Pe.setMode(z.LINE_LOOP):Pe.setMode(z.LINE_STRIP)}else X.isPoints?Pe.setMode(z.POINTS):X.isSprite&&Pe.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Pe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let re=X._multiDrawStarts,Ii=X._multiDrawCounts,Ne=X._multiDrawCount,si=It?ct.get(It).bytesPerElement:1,Ys=kt.get(J).currentProgram.getUniforms();for(let zn=0;zn<Ne;zn++)Ys.setValue(z,"_gl_DrawID",zn),Pe.render(re[zn]/si,Ii[zn])}else if(X.isInstancedMesh)Pe.renderInstances(me,ze,X.count);else if(K.isInstancedBufferGeometry){let re=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ii=Math.min(K.instanceCount,re);Pe.renderInstances(me,ze,Ii)}else Pe.render(me,ze)};function A(_,B,K){_.transparent===!0&&_.side===Cn&&_.forceSinglePass===!1?(_.side=Mn,_.needsUpdate=!0,q(_,B,K),_.side=ms,_.needsUpdate=!0,q(_,B,K),_.side=Cn):q(_,B,K)}this.compile=function(_,B,K=null){K===null&&(K=_),u=de.get(K),u.init(B),R.push(u),K.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),_!==K&&_.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();let J=new Set;return _.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let lt=X.material;if(lt)if(Array.isArray(lt))for(let Ct=0;Ct<lt.length;Ct++){let Dt=lt[Ct];A(Dt,K,X),J.add(Dt)}else A(lt,K,X),J.add(lt)}),R.pop(),u=null,J},this.compileAsync=function(_,B,K=null){let J=this.compile(_,B,K);return new Promise(X=>{function lt(){if(J.forEach(function(Ct){kt.get(Ct).currentProgram.isReady()&&J.delete(Ct)}),J.size===0){X(_);return}setTimeout(lt,10)}wt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let at=null;function ft(_){at&&at(_)}function ut(){p.stop()}function gt(){p.start()}let p=new Wf;p.setAnimationLoop(ft),typeof self<"u"&&p.setContext(self),this.setAnimationLoop=function(_){at=_,ht.setAnimationLoop(_),_===null?p.stop():p.start()},ht.addEventListener("sessionstart",ut),ht.addEventListener("sessionend",gt),this.render=function(_,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(B),B=ht.getCamera()),_.isScene===!0&&_.onBeforeRender(E,_,B,T),u=de.get(_,R.length),u.init(B),R.push(u),Gt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),it.setFromProjectionMatrix(Gt),Lt=this.localClippingEnabled,dt=Tt.init(this.clippingPlanes,Lt),g=Xt.get(_,I.length),g.init(),I.push(g),ht.enabled===!0&&ht.isPresenting===!0){let lt=E.xr.getDepthSensingMesh();lt!==null&&M(lt,B,-1/0,E.sortObjects)}M(_,B,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(St,_t),mt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,mt&&se.addToRenderList(g,_),this.info.render.frame++,dt===!0&&Tt.beginShadows();let K=u.state.shadowsArray;Yt.render(K,_,B),dt===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,X=g.transmissive;if(u.setupLights(),B.isArrayCamera){let lt=B.cameras;if(X.length>0)for(let Ct=0,Dt=lt.length;Ct<Dt;Ct++){let It=lt[Ct];P(J,X,_,It)}mt&&se.render(_);for(let Ct=0,Dt=lt.length;Ct<Dt;Ct++){let It=lt[Ct];v(g,_,It,It.viewport)}}else X.length>0&&P(J,X,_,B),mt&&se.render(_),v(g,_,B);T!==null&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),_.isScene===!0&&_.onAfterRender(E,_,B),Me.resetDefaultState(),C=-1,S=null,R.pop(),R.length>0?(u=R[R.length-1],dt===!0&&Tt.setGlobalState(E.clippingPlanes,u.state.camera)):u=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function M(_,B,K,J){if(_.visible===!1)return;if(_.layers.test(B.layers)){if(_.isGroup)K=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(B);else if(_.isLight)u.pushLight(_),_.castShadow&&u.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||it.intersectsSprite(_)){J&&ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Gt);let Ct=ot.update(_),Dt=_.material;Dt.visible&&g.push(_,Ct,Dt,K,ne.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||it.intersectsObject(_))){let Ct=ot.update(_),Dt=_.material;if(J&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ne.copy(_.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ne.copy(Ct.boundingSphere.center)),ne.applyMatrix4(_.matrixWorld).applyMatrix4(Gt)),Array.isArray(Dt)){let It=Ct.groups;for(let Nt=0,ee=It.length;Nt<ee;Nt++){let zt=It[Nt],me=Dt[zt.materialIndex];me&&me.visible&&g.push(_,Ct,me,K,ne.z,zt)}}else Dt.visible&&g.push(_,Ct,Dt,K,ne.z,null)}}let lt=_.children;for(let Ct=0,Dt=lt.length;Ct<Dt;Ct++)M(lt[Ct],B,K,J)}function v(_,B,K,J){let X=_.opaque,lt=_.transmissive,Ct=_.transparent;u.setupLightsView(K),dt===!0&&Tt.setGlobalState(E.clippingPlanes,K),J&&At.viewport(U.copy(J)),X.length>0&&k(X,B,K),lt.length>0&&k(lt,B,K),Ct.length>0&&k(Ct,B,K),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function P(_,B,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new sn(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?In:$i,minFilter:Bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let lt=u.state.transmissionRenderTarget[J.id],Ct=J.viewport||U;lt.setSize(Ct.z,Ct.w);let Dt=E.getRenderTarget();E.setRenderTarget(lt),E.getClearColor(et),nt=E.getClearAlpha(),nt<1&&E.setClearColor(16777215,.5),E.clear(),mt&&se.render(K);let It=E.toneMapping;E.toneMapping=fs;let Nt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),dt===!0&&Tt.setGlobalState(E.clippingPlanes,J),k(_,K,J),N.updateMultisampleRenderTarget(lt),N.updateRenderTargetMipmap(lt),wt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let zt=0,me=B.length;zt<me;zt++){let Ie=B[zt],ze=Ie.object,Ln=Ie.geometry,Pe=Ie.material,re=Ie.group;if(Pe.side===Cn&&ze.layers.test(J.layers)){let Ii=Pe.side;Pe.side=Mn,Pe.needsUpdate=!0,V(ze,K,J,Ln,Pe,re),Pe.side=Ii,Pe.needsUpdate=!0,ee=!0}}ee===!0&&(N.updateMultisampleRenderTarget(lt),N.updateRenderTargetMipmap(lt))}E.setRenderTarget(Dt),E.setClearColor(et,nt),Nt!==void 0&&(J.viewport=Nt),E.toneMapping=It}function k(_,B,K){let J=B.isScene===!0?B.overrideMaterial:null;for(let X=0,lt=_.length;X<lt;X++){let Ct=_[X],Dt=Ct.object,It=Ct.geometry,Nt=J===null?Ct.material:J,ee=Ct.group;Dt.layers.test(K.layers)&&V(Dt,B,K,It,Nt,ee)}}function V(_,B,K,J,X,lt){_.onBeforeRender(E,B,K,J,X,lt),_.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),X.onBeforeRender(E,B,K,J,_,lt),X.transparent===!0&&X.side===Cn&&X.forceSinglePass===!1?(X.side=Mn,X.needsUpdate=!0,E.renderBufferDirect(K,B,J,X,_,lt),X.side=ms,X.needsUpdate=!0,E.renderBufferDirect(K,B,J,X,_,lt),X.side=Cn):E.renderBufferDirect(K,B,J,X,_,lt),_.onAfterRender(E,B,K,J,X,lt)}function q(_,B,K){B.isScene!==!0&&(B=he);let J=kt.get(_),X=u.state.lights,lt=u.state.shadowsArray,Ct=X.state.version,Dt=Pt.getParameters(_,X.state,lt,B,K),It=Pt.getProgramCacheKey(Dt),Nt=J.programs;J.environment=_.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(_.isMeshStandardMaterial?st:w).get(_.envMap||J.environment),J.envMapRotation=J.environment!==null&&_.envMap===null?B.environmentRotation:_.envMapRotation,Nt===void 0&&(_.addEventListener("dispose",ue),Nt=new Map,J.programs=Nt);let ee=Nt.get(It);if(ee!==void 0){if(J.currentProgram===ee&&J.lightsStateVersion===Ct)return tt(_,Dt),ee}else Dt.uniforms=Pt.getUniforms(_),_.onBeforeCompile(Dt,E),ee=Pt.acquireProgram(Dt,It),Nt.set(It,ee),J.uniforms=Dt.uniforms;let zt=J.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(zt.clippingPlanes=Tt.uniform),tt(_,Dt),J.needsLights=pt(_),J.lightsStateVersion=Ct,J.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.lightProbe.value=X.state.probe,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.directionalShadowMap.value=X.state.directionalShadowMap,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotShadowMap.value=X.state.spotShadowMap,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMap.value=X.state.pointShadowMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=ee,J.uniformsList=null,ee}function F(_){if(_.uniformsList===null){let B=_.currentProgram.getUniforms();_.uniformsList=Sr.seqWithValue(B.seq,_.uniforms)}return _.uniformsList}function tt(_,B){let K=kt.get(_);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Q(_,B,K,J,X){B.isScene!==!0&&(B=he),N.resetTextureUnits();let lt=B.fog,Ct=J.isMeshStandardMaterial?B.environment:null,Dt=T===null?E.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ur,It=(J.isMeshStandardMaterial?st:w).get(J.envMap||Ct),Nt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ee=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!K.morphAttributes.position,me=!!K.morphAttributes.normal,Ie=!!K.morphAttributes.color,ze=fs;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ze=E.toneMapping);let Ln=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Pe=Ln!==void 0?Ln.length:0,re=kt.get(J),Ii=u.state.lights;if(dt===!0&&(Lt===!0||_!==S)){let Yn=_===S&&J.id===C;Tt.setState(J,_,Yn)}let Ne=!1;J.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Ii.state.version||re.outputColorSpace!==Dt||X.isBatchedMesh&&re.batching===!1||!X.isBatchedMesh&&re.batching===!0||X.isBatchedMesh&&re.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&re.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&re.instancing===!1||!X.isInstancedMesh&&re.instancing===!0||X.isSkinnedMesh&&re.skinning===!1||!X.isSkinnedMesh&&re.skinning===!0||X.isInstancedMesh&&re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&re.instancingMorph===!1&&X.morphTexture!==null||re.envMap!==It||J.fog===!0&&re.fog!==lt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Tt.numPlanes||re.numIntersection!==Tt.numIntersection)||re.vertexAlphas!==Nt||re.vertexTangents!==ee||re.morphTargets!==zt||re.morphNormals!==me||re.morphColors!==Ie||re.toneMapping!==ze||re.morphTargetsCount!==Pe)&&(Ne=!0):(Ne=!0,re.__version=J.version);let si=re.currentProgram;Ne===!0&&(si=q(J,B,X));let Ys=!1,zn=!1,$r=!1,He=si.getUniforms(),xi=re.uniforms;if(At.useProgram(si.program)&&(Ys=!0,zn=!0,$r=!0),J.id!==C&&(C=J.id,zn=!0),Ys||S!==_){At.buffers.depth.getReversed()?(bt.copy(_.projectionMatrix),km(bt),zm(bt),He.setValue(z,"projectionMatrix",bt)):He.setValue(z,"projectionMatrix",_.projectionMatrix),He.setValue(z,"viewMatrix",_.matrixWorldInverse);let ts=He.map.cameraPosition;ts!==void 0&&ts.setValue(z,$t.setFromMatrixPosition(_.matrixWorld)),Ft.logarithmicDepthBuffer&&He.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&He.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),S!==_&&(S=_,zn=!0,$r=!0)}if(X.isSkinnedMesh){He.setOptional(z,X,"bindMatrix"),He.setOptional(z,X,"bindMatrixInverse");let Yn=X.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),He.setValue(z,"boneTexture",Yn.boneTexture,N))}X.isBatchedMesh&&(He.setOptional(z,X,"batchingTexture"),He.setValue(z,"batchingTexture",X._matricesTexture,N),He.setOptional(z,X,"batchingIdTexture"),He.setValue(z,"batchingIdTexture",X._indirectTexture,N),He.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&He.setValue(z,"batchingColorTexture",X._colorsTexture,N));let Zr=K.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0)&&ae.update(X,K,si),(zn||re.receiveShadow!==X.receiveShadow)&&(re.receiveShadow=X.receiveShadow,He.setValue(z,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(xi.envMap.value=It,xi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(xi.envMapIntensity.value=B.environmentIntensity),zn&&(He.setValue(z,"toneMappingExposure",E.toneMappingExposure),re.needsLights&&Y(xi,$r),lt&&J.fog===!0&&Ut.refreshFogUniforms(xi,lt),Ut.refreshMaterialUniforms(xi,J,Z,rt,u.state.transmissionRenderTarget[_.id]),Sr.upload(z,F(re),xi,N)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Sr.upload(z,F(re),xi,N),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&He.setValue(z,"center",X.center),He.setValue(z,"modelViewMatrix",X.modelViewMatrix),He.setValue(z,"normalMatrix",X.normalMatrix),He.setValue(z,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Yn=J.uniformsGroups;for(let ts=0,es=Yn.length;ts<es;ts++){let $u=Yn[ts];$.update($u,si),$.bind($u,si)}}return si}function Y(_,B){_.ambientLightColor.needsUpdate=B,_.lightProbe.needsUpdate=B,_.directionalLights.needsUpdate=B,_.directionalLightShadows.needsUpdate=B,_.pointLights.needsUpdate=B,_.pointLightShadows.needsUpdate=B,_.spotLights.needsUpdate=B,_.spotLightShadows.needsUpdate=B,_.rectAreaLights.needsUpdate=B,_.hemisphereLights.needsUpdate=B}function pt(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(_,B,K){kt.get(_.texture).__webglTexture=B,kt.get(_.depthTexture).__webglTexture=K;let J=kt.get(_);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,B){let K=kt.get(_);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(_,B=0,K=0){T=_,O=B,D=K;let J=!0,X=null,lt=!1,Ct=!1;if(_){let It=kt.get(_);if(It.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(z.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)N.setupRenderTarget(_);else if(It.__hasExternalTextures)N.rebindTextures(_,kt.get(_.texture).__webglTexture,kt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let zt=_.depthTexture;if(It.__boundDepthTexture!==zt){if(zt!==null&&kt.has(zt)&&(_.width!==zt.image.width||_.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(_)}}let Nt=_.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Ct=!0);let ee=kt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ee[B])?X=ee[B][K]:X=ee[B],lt=!0):_.samples>0&&N.useMultisampledRTT(_)===!1?X=kt.get(_).__webglMultisampledFramebuffer:Array.isArray(ee)?X=ee[K]:X=ee,U.copy(_.viewport),H.copy(_.scissor),j=_.scissorTest}else U.copy(Mt).multiplyScalar(Z).floor(),H.copy(Rt).multiplyScalar(Z).floor(),j=Kt;if(At.bindFramebuffer(z.FRAMEBUFFER,X)&&J&&At.drawBuffers(_,X),At.viewport(U),At.scissor(H),At.setScissorTest(j),lt){let It=kt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,K)}else if(Ct){let It=kt.get(_.texture),Nt=B||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.__webglTexture,K||0,Nt)}C=-1},this.readRenderTargetPixels=function(_,B,K,J,X,lt,Ct){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){At.bindFramebuffer(z.FRAMEBUFFER,Dt);try{let It=_.texture,Nt=It.format,ee=It.type;if(!Ft.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=_.width-J&&K>=0&&K<=_.height-X&&z.readPixels(B,K,J,X,le.convert(Nt),le.convert(ee),lt)}finally{let It=T!==null?kt.get(T).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(_,B,K,J,X,lt,Ct){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){let It=_.texture,Nt=It.format,ee=It.type;if(!Ft.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=_.width-J&&K>=0&&K<=_.height-X){At.bindFramebuffer(z.FRAMEBUFFER,Dt);let zt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,zt),z.bufferData(z.PIXEL_PACK_BUFFER,lt.byteLength,z.STREAM_READ),z.readPixels(B,K,J,X,le.convert(Nt),le.convert(ee),0);let me=T!==null?kt.get(T).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,me);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Bm(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,zt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,lt),z.deleteBuffer(zt),z.deleteSync(Ie),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,B=null,K=0){_.isTexture!==!0&&(ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1]);let J=Math.pow(2,-K),X=Math.floor(_.image.width*J),lt=Math.floor(_.image.height*J),Ct=B!==null?B.x:0,Dt=B!==null?B.y:0;N.setTexture2D(_,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Ct,Dt,X,lt),At.unbindTexture()},this.copyTextureToTexture=function(_,B,K=null,J=null,X=0){_.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,_=arguments[1],B=arguments[2],X=arguments[3]||0,K=null);let lt,Ct,Dt,It,Nt,ee,zt,me,Ie,ze=_.isCompressedTexture?_.mipmaps[X]:_.image;K!==null?(lt=K.max.x-K.min.x,Ct=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,It=K.min.x,Nt=K.min.y,ee=K.isBox3?K.min.z:0):(lt=ze.width,Ct=ze.height,Dt=ze.depth||1,It=0,Nt=0,ee=0),J!==null?(zt=J.x,me=J.y,Ie=J.z):(zt=0,me=0,Ie=0);let Ln=le.convert(B.format),Pe=le.convert(B.type),re;B.isData3DTexture?(N.setTexture3D(B,0),re=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(N.setTexture2DArray(B,0),re=z.TEXTURE_2D_ARRAY):(N.setTexture2D(B,0),re=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Ii=z.getParameter(z.UNPACK_ROW_LENGTH),Ne=z.getParameter(z.UNPACK_IMAGE_HEIGHT),si=z.getParameter(z.UNPACK_SKIP_PIXELS),Ys=z.getParameter(z.UNPACK_SKIP_ROWS),zn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ze.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,It),z.pixelStorei(z.UNPACK_SKIP_ROWS,Nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let $r=_.isDataArrayTexture||_.isData3DTexture,He=B.isDataArrayTexture||B.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let xi=kt.get(_),Zr=kt.get(B),Yn=kt.get(xi.__renderTarget),ts=kt.get(Zr.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,Yn.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let es=0;es<Dt;es++)$r&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(_).__webglTexture,X,ee+es),_.isDepthTexture?(He&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(B).__webglTexture,X,Ie+es),z.blitFramebuffer(It,Nt,lt,Ct,zt,me,lt,Ct,z.DEPTH_BUFFER_BIT,z.NEAREST)):He?z.copyTexSubImage3D(re,X,zt,me,Ie+es,It,Nt,lt,Ct):z.copyTexSubImage2D(re,X,zt,me,Ie+es,It,Nt,lt,Ct);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else He?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(re,X,zt,me,Ie,lt,Ct,Dt,Ln,Pe,ze.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(re,X,zt,me,Ie,lt,Ct,Dt,Ln,ze.data):z.texSubImage3D(re,X,zt,me,Ie,lt,Ct,Dt,Ln,Pe,ze):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,X,zt,me,lt,Ct,Ln,Pe,ze.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,X,zt,me,ze.width,ze.height,Ln,ze.data):z.texSubImage2D(z.TEXTURE_2D,X,zt,me,lt,Ct,Ln,Pe,ze);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ii),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne),z.pixelStorei(z.UNPACK_SKIP_PIXELS,si),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ys),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zn),X===0&&B.generateMipmaps&&z.generateMipmap(re),At.unbindTexture()},this.copyTextureToTexture3D=function(_,B,K=null,J=null,X=0){return _.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,_=arguments[2],B=arguments[3],X=arguments[4]||0),ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,B,K,J,X)},this.initRenderTarget=function(_){kt.get(_).__webglFramebuffer===void 0&&N.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?N.setTextureCube(_,0):_.isData3DTexture?N.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?N.setTexture2DArray(_,0):N.setTexture2D(_,0),At.unbindTexture()},this.resetState=function(){O=0,D=0,T=null,At.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}},qo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yo=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},$o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new G,va=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),r=De(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_a=class extends Ai{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ia=new G,mr=new G,gr=new G,yr=new vt,sa=new vt,Zf=new Ee,vo=new G,ra=new G,_o=new G,ff=new vt,Nc=new vt,pf=new vt,Zo=class extends Je{constructor(t=new _a){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $o(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new va(n,3,0,!1)),pr.setAttribute("uv",new va(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Mo(vo.set(-.5,-.5,0),gr,a,mr,s,r),Mo(ra.set(.5,-.5,0),gr,a,mr,s,r),Mo(_o.set(.5,.5,0),gr,a,mr,s,r),ff.set(0,0),Nc.set(1,0),pf.set(1,1);let o=t.ray.intersectTriangle(vo,ra,_o,!1,ia);if(o===null&&(Mo(ra.set(-.5,.5,0),gr,a,mr,s,r),Nc.set(0,1),o=t.ray.intersectTriangle(vo,_o,ra,!1,ia),o===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:us.getInterpolation(ia,vo,ra,_o,ff,Nc,pf,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Hh=class extends Fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Wn,h=Wn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ma=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Ee,mf=new Ee,bo=[],gf=new Zi,Lv=new Ee,aa=new Te,oa=new ys,zs=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),gf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(gf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),oa.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),mf.multiplyMatrices(n,xr),aa.matrixWorld=mf,aa.raycast(t,bo);for(let a=0,o=bo.length;a<o;a++){let l=bo[a];l.instanceId=r,l.object=this,e.push(l)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hh(new Float32Array(s*this.count),s,this.count,_u,Ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Pr=class extends Ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yf=new Ee,Vh=new ga,So=new ys,wo=new G,ba=class extends Je{constructor(t=new Be,e=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;yf.copy(s).invert(),Vh.copy(t.ray).applyMatrix4(yf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=f,b=m;x<b;x++){let g=c.getX(x);wo.fromBufferAttribute(d,g),xf(wo,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,b=m;x<b;x++)wo.fromBufferAttribute(d,x),xf(wo,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Jo=class extends Fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],a=[],o=new G,l=new Ee;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(pn(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(pn(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sa=class extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gh=class extends Sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Eo=new G,Lc=new Tu,Dc=new Tu,Uc=new Tu,Nr=class extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),m),b=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);b<1e-4&&(b=1),x<1e-4&&(x=b),g<1e-4&&(g=b),Lc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,x,b,g),Dc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,x,b,g),Uc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,x,b,g)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Dc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Uc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Lc.calc(l),Dc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ko=class extends Kn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wh=class extends Kn{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fa(t,s.x,r.x,a.x,o.x),fa(t,s.y,r.y,a.y,o.y),fa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Kn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends Kn{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Kn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qh=class extends Kn{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(da(t,s.x,r.x,a.x),da(t,s.y,r.y,a.y),da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(vf(o,l.x,c.x,h.x,d.x),vf(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Yh=Object.freeze({__proto__:null,ArcCurve:Gh,CatmullRomCurve3:Nr,CubicBezierCurve:Ko,CubicBezierCurve3:Wh,EllipseCurve:Sa,LineCurve:jo,LineCurve3:Xh,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:qh,SplineCurve:tl}),$h=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yh[s.type]().fromJSON(s))}return this}},el=class extends $h{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qo(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ko(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new tl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Sa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nl=class i extends Be{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new G,f=new vt,m=new G,x=new G,b=new G,g=0,u=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:g=t[I+1].x-t[I].x,u=t[I+1].y-t[I].y,m.x=u*1,m.y=-g,m.z=u*0,b.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(b.x,b.y,b.z);break;default:g=t[I+1].x-t[I].x,u=t[I+1].y-t[I].y,m.x=u*1,m.y=-g,m.z=u*0,x.copy(m),m.x+=b.x,m.y+=b.y,m.z+=b.z,m.normalize(),l.push(m.x,m.y,m.z),b.copy(x)}for(let I=0;I<=e;I++){let R=n+I*h*s,E=Math.sin(R),L=Math.cos(R);for(let O=0;O<=t.length-1;O++){d.x=t[O].x*E,d.y=t[O].y,d.z=t[O].x*L,a.push(d.x,d.y,d.z),f.x=I/e,f.y=O/(t.length-1),o.push(f.x,f.y);let D=l[3*O+0]*E,T=l[3*O+1],C=l[3*O+0]*L;c.push(D,T,C)}}for(let I=0;I<e;I++)for(let R=0;R<t.length-1;R++){let E=R+I*t.length,L=E,O=E+t.length,D=E+t.length+1,T=E+1;r.push(L,O,T),r.push(D,T,O)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},il=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],x=0,b=[],g=n/2,u=0;I(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(m,2));function I(){let E=new G,L=new G,O=0,D=(e-t)/n;for(let T=0;T<=r;T++){let C=[],S=T/r,U=S*(e-t)+t;for(let H=0;H<=s;H++){let j=H/s,et=j*l+o,nt=Math.sin(et),W=Math.cos(et);L.x=U*nt,L.y=-S*n+g,L.z=U*W,d.push(L.x,L.y,L.z),E.set(nt,D,W).normalize(),f.push(E.x,E.y,E.z),m.push(j,1-S),C.push(x++)}b.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let S=b[C][T],U=b[C+1][T],H=b[C+1][T+1],j=b[C][T+1];(t>0||C!==0)&&(h.push(S,U,j),O+=3),(e>0||C!==r-1)&&(h.push(U,H,j),O+=3)}c.addGroup(u,O,0),u+=O}function R(E){let L=x,O=new vt,D=new G,T=0,C=E===!0?t:e,S=E===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,g*S,0),f.push(0,S,0),m.push(.5,.5),x++;let U=x;for(let H=0;H<=s;H++){let et=H/s*l+o,nt=Math.cos(et),W=Math.sin(et);D.x=C*W,D.y=g*S,D.z=C*nt,d.push(D.x,D.y,D.z),f.push(0,S,0),O.x=nt*.5+.5,O.y=W*.5*S+.5,m.push(O.x,O.y),x++}for(let H=0;H<s;H++){let j=L+H,et=U+H;E===!0?h.push(et,et+1,j):h.push(et+1,et,j),T+=3}c.addGroup(u,T,E===!0?1:2),u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class i extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class extends el{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new el().fromJSON(s))}return this}},Hv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,f,m;if(n&&(r=qv(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let x=e;x<s;x+=e)d=i[x],f=i[x+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return wa(r,a,e,o,l,m,0),a}};ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mf(t),bf(n,t);let a=t.length;e.forEach(Mf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bf(n,e[l]);let o=Hv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Aa=class i extends Be{constructor(t=new ji([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:m-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:s_,R,E=!1,L,O,D,T;u&&(R=u.getSpacedPoints(h),E=!0,f=!1,L=u.computeFrenetFrames(h,!1),O=new G,D=new G,T=new G),f||(g=0,m=0,x=0,b=0);let C=o.extractPoints(c),S=C.shape,U=C.holes;if(!ps.isClockWise(S)){S=S.reverse();for(let mt=0,Et=U.length;mt<Et;mt++){let z=U[mt];ps.isClockWise(z)&&(U[mt]=z.reverse())}}let j=ps.triangulateShape(S,U),et=S;for(let mt=0,Et=U.length;mt<Et;mt++){let z=U[mt];S=S.concat(z)}function nt(mt,Et,z){return Et||console.error("THREE.ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Et,z)}let W=S.length,rt=j.length;function Z(mt,Et,z){let Qt,wt,Ft,At=mt.x-Et.x,ie=mt.y-Et.y,kt=z.x-mt.x,N=z.y-mt.y,w=At*At+ie*ie,st=At*N-ie*kt;if(Math.abs(st)>Number.EPSILON){let ct=Math.sqrt(w),yt=Math.sqrt(kt*kt+N*N),ot=Et.x-ie/ct,Pt=Et.y+At/ct,Ut=z.x-N/yt,Xt=z.y+kt/yt,de=((Ut-ot)*N-(Xt-Pt)*kt)/(At*N-ie*kt);Qt=ot+At*de-mt.x,wt=Pt+ie*de-mt.y;let Tt=Qt*Qt+wt*wt;if(Tt<=2)return new vt(Qt,wt);Ft=Math.sqrt(Tt/2)}else{let ct=!1;At>Number.EPSILON?kt>Number.EPSILON&&(ct=!0):At<-Number.EPSILON?kt<-Number.EPSILON&&(ct=!0):Math.sign(ie)===Math.sign(N)&&(ct=!0),ct?(Qt=-ie,wt=At,Ft=Math.sqrt(w)):(Qt=At,wt=ie,Ft=Math.sqrt(w/2))}return new vt(Qt/Ft,wt/Ft)}let St=[];for(let mt=0,Et=et.length,z=Et-1,Qt=mt+1;mt<Et;mt++,z++,Qt++)z===Et&&(z=0),Qt===Et&&(Qt=0),St[mt]=Z(et[mt],et[z],et[Qt]);let _t=[],Mt,Rt=St.concat();for(let mt=0,Et=U.length;mt<Et;mt++){let z=U[mt];Mt=[];for(let Qt=0,wt=z.length,Ft=wt-1,At=Qt+1;Qt<wt;Qt++,Ft++,At++)Ft===wt&&(Ft=0),At===wt&&(At=0),Mt[Qt]=Z(z[Qt],z[Ft],z[At]);_t.push(Mt),Rt=Rt.concat(Mt)}for(let mt=0;mt<g;mt++){let Et=mt/g,z=m*Math.cos(Et*Math.PI/2),Qt=x*Math.sin(Et*Math.PI/2)+b;for(let wt=0,Ft=et.length;wt<Ft;wt++){let At=nt(et[wt],St[wt],Qt);bt(At.x,At.y,-z)}for(let wt=0,Ft=U.length;wt<Ft;wt++){let At=U[wt];Mt=_t[wt];for(let ie=0,kt=At.length;ie<kt;ie++){let N=nt(At[ie],Mt[ie],Qt);bt(N.x,N.y,-z)}}}let Kt=x+b;for(let mt=0;mt<W;mt++){let Et=f?nt(S[mt],Rt[mt],Kt):S[mt];E?(D.copy(L.normals[0]).multiplyScalar(Et.x),O.copy(L.binormals[0]).multiplyScalar(Et.y),T.copy(R[0]).add(D).add(O),bt(T.x,T.y,T.z)):bt(Et.x,Et.y,0)}for(let mt=1;mt<=h;mt++)for(let Et=0;Et<W;Et++){let z=f?nt(S[Et],Rt[Et],Kt):S[Et];E?(D.copy(L.normals[mt]).multiplyScalar(z.x),O.copy(L.binormals[mt]).multiplyScalar(z.y),T.copy(R[mt]).add(D).add(O),bt(T.x,T.y,T.z)):bt(z.x,z.y,d/h*mt)}for(let mt=g-1;mt>=0;mt--){let Et=mt/g,z=m*Math.cos(Et*Math.PI/2),Qt=x*Math.sin(Et*Math.PI/2)+b;for(let wt=0,Ft=et.length;wt<Ft;wt++){let At=nt(et[wt],St[wt],Qt);bt(At.x,At.y,d+z)}for(let wt=0,Ft=U.length;wt<Ft;wt++){let At=U[wt];Mt=_t[wt];for(let ie=0,kt=At.length;ie<kt;ie++){let N=nt(At[ie],Mt[ie],Qt);E?bt(N.x,N.y+R[h-1].y,R[h-1].x+z):bt(N.x,N.y,d+z)}}}it(),dt();function it(){let mt=s.length/3;if(f){let Et=0,z=W*Et;for(let Qt=0;Qt<rt;Qt++){let wt=j[Qt];Gt(wt[2]+z,wt[1]+z,wt[0]+z)}Et=h+g*2,z=W*Et;for(let Qt=0;Qt<rt;Qt++){let wt=j[Qt];Gt(wt[0]+z,wt[1]+z,wt[2]+z)}}else{for(let Et=0;Et<rt;Et++){let z=j[Et];Gt(z[2],z[1],z[0])}for(let Et=0;Et<rt;Et++){let z=j[Et];Gt(z[0]+W*h,z[1]+W*h,z[2]+W*h)}}n.addGroup(mt,s.length/3-mt,0)}function dt(){let mt=s.length/3,Et=0;Lt(et,Et),Et+=et.length;for(let z=0,Qt=U.length;z<Qt;z++){let wt=U[z];Lt(wt,Et),Et+=wt.length}n.addGroup(mt,s.length/3-mt,1)}function Lt(mt,Et){let z=mt.length;for(;--z>=0;){let Qt=z,wt=z-1;wt<0&&(wt=mt.length-1);for(let Ft=0,At=h+g*2;Ft<At;Ft++){let ie=W*Ft,kt=W*(Ft+1),N=Et+Qt+ie,w=Et+wt+ie,st=Et+wt+kt,ct=Et+Qt+kt;$t(N,w,st,ct)}}}function bt(mt,Et,z){l.push(mt),l.push(Et),l.push(z)}function Gt(mt,Et,z){ne(mt),ne(Et),ne(z);let Qt=s.length/3,wt=I.generateTopUV(n,s,Qt-3,Qt-2,Qt-1);he(wt[0]),he(wt[1]),he(wt[2])}function $t(mt,Et,z,Qt){ne(mt),ne(Et),ne(Qt),ne(Et),ne(z),ne(Qt);let wt=s.length/3,Ft=I.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);he(Ft[0]),he(Ft[1]),he(Ft[3]),he(Ft[1]),he(Ft[2]),he(Ft[3])}function ne(mt){s.push(l[mt*3+0]),s.push(l[mt*3+1]),s.push(l[mt*3+2])}function he(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return r_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yh[s.type]().fromJSON(s)),new i(n,t.options)}},s_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],m=t[s*3+1],x=t[s*3+2],b=t[r*3],g=t[r*3+1],u=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-d),new vt(f,1-x),new vt(b,1-u)]:[new vt(o,1-l),new vt(h,1-d),new vt(m,1-x),new vt(g,1-u)]}};sl=class i extends Be{constructor(t=new ji([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(a,2));function c(h){let d=s.length/3,f=h.extractPoints(e),m=f.shape,x=f.holes;ps.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,u=x.length;g<u;g++){let I=x[g];ps.isClockWise(I)===!0&&(x[g]=I.reverse())}let b=ps.triangulateShape(m,x);for(let g=0,u=x.length;g<u;g++){let I=x[g];m=m.concat(I)}for(let g=0,u=m.length;g<u;g++){let I=m[g];s.push(I.x,I.y,0),r.push(0,0,1),a.push(I.x,I.y)}for(let g=0,u=b.length;g<u;g++){let I=b[g],R=I[0]+d,E=I[1]+d,L=I[2]+d;n.push(R,E,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return a_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};jn=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new G,f=new G,m=[],x=[],b=[],g=[];for(let u=0;u<=n;u++){let I=[],R=u/n,E=0;u===0&&a===0?E=.5/e:u===n&&l===Math.PI&&(E=-.5/e);for(let L=0;L<=e;L++){let O=L/e;d.x=-t*Math.cos(s+O*r)*Math.sin(a+R*o),d.y=t*Math.cos(a+R*o),d.z=t*Math.sin(s+O*r)*Math.sin(a+R*o),x.push(d.x,d.y,d.z),f.copy(d).normalize(),b.push(f.x,f.y,f.z),g.push(O+E,1-R),I.push(c++)}h.push(I)}for(let u=0;u<n;u++)for(let I=0;I<e;I++){let R=h[u][I+1],E=h[u][I],L=h[u+1][I],O=h[u+1][I+1];(u!==0||a>0)&&m.push(R,E,O),(u!==n-1||l<Math.PI)&&m.push(E,L,O)}this.setIndex(m),this.setAttribute("position",new pe(x,3)),this.setAttribute("normal",new pe(b,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rl=class extends ke{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Vs=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lr=class extends Ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xd:r=t,o=2*e-n;break;case vd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:a=t,l=2*n-e;break;case vd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),b=x*x,g=b*x,u=-f*g+2*f*b-f*x,I=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*x+1,R=(-1-m)*g+(1.5+m)*b+.5*x,E=m*g-m*b;for(let L=0;L!==o;++L)r[L]=u*a[h+L]+I*a[c+L]+R*a[l+L]+E*a[d+L];return r}},jh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Qh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case bh:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&o_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,f=d-n,m=d+n;for(let x=0;x!==n;++x){let b=e[d+x];if(b!==e[f+x]||b!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=bh;Gs=class extends pi{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Do;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;tu=class extends pi{};tu.prototype.ValueTypeName="color";eu=class extends pi{};eu.prototype.ValueTypeName="number";nu=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(r,0,a,c-o,a,c,l);return r}},al=class extends pi{InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;Ws=class extends pi{constructor(t,e,n){super(t,e,n)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Do;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;iu=class extends pi{};iu.prototype.ValueTypeName="vector";su=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],x=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},l_=new su,ru=class{constructor(t){this.manager=t!==void 0?t:l_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ru.DEFAULT_MATERIAL_NAME="__DEFAULT";Ca=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ol=class extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fc=new Ee,Sf=new G,wf=new G,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wf),e.updateMatrixWorld(),Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ef=new Ee,la=new G,Oc=new G,au=class extends ll{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),la.setFromMatrixPosition(t.matrixWorld),n.position.copy(la),Oc.copy(n.position),Oc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oc),n.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),Ef.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ef)}},cl=class extends Ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ou=class extends ll{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hl=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new ou}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ul=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Tf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};Au="\\[\\]\\.:\\/",c_=new RegExp("["+Au+"]","g"),Cu="[^"+Au+"]",h_="[^"+Au.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",Cu),d_=/(WCOD+)?/.source.replace("WCOD",h_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),m_=new RegExp("^"+u_+d_+f_+p_+"$"),g_=["material","materials","bones","map"],lu=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(t){let e=m_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=lu;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];l1=new Float32Array(1),Af=new Ee,dl=class{constructor(t,e,n=0,s=1/0){this.ray=new ga(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(t,e=!0,n=[]){return cu(t,this,n,e),n.sort(Cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,n,e);return n.sort(Cf),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});var yl,Iu=bn(()=>{yl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Pn,y_,Pu,x_,mi,Xs=bn(()=>{Qn();Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},y_=new Ir(-1,1,1,-1,0,1),Pu=class extends Be{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}},x_=new Pu,mi=class{constructor(t){this._mesh=new Te(x_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,y_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Or,Nu=bn(()=>{Qn();Xs();Or=class extends Pn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xs.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new mi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Ia,xl,Lu=bn(()=>{Xs();Ia=class extends Pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xl=class extends Pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var vl,Qf=bn(()=>{Qn();Iu();Nu();Lu();Lu();vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new vt);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Or(yl),this.copyPass.material.blending=Ti,this.clock=new ul}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ia!==void 0&&(a instanceof Ia?n=!0:a instanceof xl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var _l,tp=bn(()=>{Qn();Xs();_l=class extends Pn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new jt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var ep,np=bn(()=>{Qn();ep={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Br,ip=bn(()=>{Qn();Xs();Iu();np();Br=class i extends Pn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new jt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new sn(r,a,{type:In});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new sn(r,a,{type:In});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=ep;this.highPassUniforms=xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new vt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=yl;this.copyUniforms=xs.clone(h.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new jt,this.oldClearAlpha=1,this.basic=new fi,this.fsQuad=new mi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Br.BlurDirectionX=new vt(1,0);Br.BlurDirectionY=new vt(0,1)});var sp,rp=bn(()=>{sp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Ml,ap=bn(()=>{Qn();Xs();rp();Ml=class extends Pn{constructor(){super();let t=sp;this.uniforms=xs.clone(t.uniforms),this.material=new rl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new mi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===du?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function Pa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Be,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let x=0;x<m.count;++x)d.push(m.getX(x)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=op(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let m=[];for(let b=0;b<a[h].length;++b)m.push(a[h][b][f]);let x=op(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function op(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,m=h.count;f<m;f++)for(let x=0;x<e;x++){let b=h.getComponent(f,x);o.setComponent(f+d,x,b)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var lp=bn(()=>{Qn()});function hp({S:i,M:t,kit:e,litMat:n,room:s,height:r,rnd:a,spr:o,plant:l,crown:c,small:h,lane:d,off:f,near:m,HOUSE:x,FARM:b,CAFE:g,su:u,smokes:I,puff:R}){let E=[1,2,3].map(et=>n(s(30+et),1.15,"home")),L=[];kr.forEach(([et,nt,W,rt,Z],St)=>{let _t={x:et,y:r(et,nt),z:nt},Mt=e(_t,rt),Rt=2.3,Kt=3,it=E[St%3],dt=St%3===1?t.red:t.cream;Mt.box(Z+.3,.4,Kt+.3,t.stone,0,-.02,0),Mt.box(Z,Rt,Kt,dt,0,.2+Rt/2,0),Mt.gable(Kt,1.9,Z,dt,0,.2+Rt,0,Math.PI/2),Mt.roof(Kt,1.9,Z,t.slate,0,.2+Rt,0,Math.PI/2,.22),Mt.win(1.5,1.7,it,-Z*.2,1.25,Kt/2+.02,0,0),Mt.box(.85,1.95,.08,t.oakV,Z*.25,1.2,Kt/2+.03),Mt.win(1.1,1.3,it,Z/2+.02,1.4,0,Math.PI/2,0),Mt.box(.5,1.7,.5,t.stone,-Z*.32,Rt+1.9,-.4),Mt.done();let Lt=o("#ffa24a",7);if(Lt.position.set(et,_t.y+1.3,nt+2),i.add(Lt),L.push(Lt),St%2===0)for(let bt=0;bt<4;bt++){let Gt=o("#fff",1,0,R,!1),$t=Math.cos(rt),ne=Math.sin(rt);Gt.userData={b:[et-Z*.32*$t-.4*ne,_t.y+Rt+2.9,nt+Z*.32*ne-.4*$t],p:bt/4,g:"home"},i.add(Gt),I.push(Gt)}});let O=(et,nt,W)=>{let rt=[],Z=[],St=[],_t=new jt;for(let Rt=0;Rt<et;Rt++){let Kt=a()*6.28,it=Math.acos(a()),dt=nt*(.8+.24*a()),Lt=Math.sin(it)*Math.cos(Kt)*dt,bt=Math.cos(it)*dt*.82+.1,Gt=Math.sin(it)*Math.sin(Kt)*dt,$t=.045+a()*.04,ne=new G(a()-.5,a()-.5,a()-.5).normalize(),he=new G(a()-.5,a()-.5,a()-.5).cross(ne).normalize(),mt=(z,Qt)=>rt.push(Lt+ne.x*z*$t+he.x*Qt*$t,bt+ne.y*z*$t+he.y*Qt*$t,Gt+ne.z*z*$t+he.z*Qt*$t);mt(-1,0),mt(0,-.6),mt(1,0),mt(-1,0),mt(1,0),mt(0,.6);let Et=Math.hypot(Lt,bt,Gt)||1;for(let z=0;z<6;z++)Z.push(Lt/Et,bt/Et*.8+.35,Gt/Et);_t.setHSL(W+(a()-.5)*.03,.24+a()*.1,.055+.085*(bt/nt)+a()*.02);for(let z=0;z<6;z++)St.push(_t.r,_t.g,_t.b)}let Mt=new Be;return Mt.setAttribute("position",new pe(rt,3)),Mt.setAttribute("normal",new pe(Z,3)),Mt.setAttribute("color",new pe(St,3)),Mt},D=(et,nt,W=1.7)=>f(et,nt)>W&&Math.hypot(et-$e.x,nt-$e.z)>$e.r+.8&&!m(et,nt,{x:x.x+1,z:x.z+1},6.4,4.6)&&!m(et,nt,{x:g.x,z:g.z+1.6},5.2,6)&&!m(et,nt,{x:b.x+1,z:b.z+4},9,9.5)&&!kr.some(rt=>Math.hypot(et-rt[0],nt-rt[1])<3.4),T=[],C=h?.5:1,S=0;for(;T.length<150*C&&S++<4e3;){let et=d[a()*d.length|0],nt=et.x+(a()-.5)*8,W=et.z+(a()-.5)*6;if(D(nt,W,2.2))for(let rt=0;rt<6;rt++){let Z=nt+(a()-.5)*2.4,St=W+(a()-.5)*1.6;D(Z,St)&&T.push([Z,St,.35+a()*.55])}}l(O(620*C,.9,.24),T,!h),l(c(4200*C+300,7,.235),[[-29.5,-9,1.5],[-20.5,-14.5,1.35],[26,-11,1.5],[17,-11,1.3],[34,-17,1.6],[-38,-10,1.5],[34,1,1.3],[-21,15.5,1.25]]);let U=99;for(let et=0;et<24;et++)U=Math.min(U,r($e.x+Math.cos(et*.262)*$e.r,$e.z+Math.sin(et*.262)*$e.r));let H=new ji;for(let et=0;et<=64;et++){let nt=et/64*6.2832,W=$e.r*(1.06+.1*Math.sin(nt*2+1)+.05*Math.sin(nt*3));H[et?"lineTo":"moveTo"](Math.cos(nt)*W*1.25,Math.sin(nt)*W)}let j=new Te(new sl(H,1),new ke({transparent:!0,uniforms:u,vertexShader:"varying vec3 w;varying vec2 q;void main(){q=position.xy;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;varying vec2 q;uniform vec3 top,mid,hor,sun,sunC;uniform float t,night;
    void main(){vec2 p=w.xz;vec3 n=normalize(vec3(sin(p.x*1.1+t*.5+sin(p.y*.9))*.014,1.,cos(p.y*1.3-t*.4+sin(p.x*.7))*.014)),v=normalize(w-cameraPosition),r=reflect(v,n);float y=max(r.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.25,y));c=mix(c,top,smoothstep(.2,.7,y));float f=.3+.7*pow(1.-max(dot(-v,n),0.),3.);c=mix(vec3(.02,.05,.05),c,f*.85);float e=smoothstep(1.12,.86,length(q*vec2(.8,1.))/${$e.r.toFixed(1)});gl_FragColor=vec4(c,e*.96);}`}));return j.rotation.x=-Math.PI/2,j.position.set($e.x,U+.12,$e.z),i.add(j),{tick(et,nt){L.forEach(W=>W.material.opacity=.13*nt)}}}var kr,cp,$e,up=bn(()=>{Qn();kr=[[-25,-11,4.2,.35,4.4],[-16.5,-17,4,.12,3.8],[-34,-4,4,.6,4],[22,-6,4,-.5,4.2],[30,-14,4.2,-.45,4.6],[38,-4,4,-.7,4],[-42,-15,4.2,.6,4.2]],cp=[[[-5.2,4.2],[-7.5,-1.5],[-11,-7],[-17,-9.5],[-24,-6.4],[-32,.8],[-42,3]],[[2.4,-2.6],[8,-3],[14,-.5],[20.5,-1.6],[28,-8.4],[36,1.5],[46,4]]],$e={x:-9.6,z:16.2,r:4}});var dp,bl,fp=bn(()=>{Qn();Xs();dp="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",bl=class extends Pn{constructor(){super();let t={type:In,depthBuffer:!1};this.t=[0,1,2,3].map(()=>new sn(4,4,t)),this.blur=new ke({uniforms:{t:{value:null},d:{value:new vt}},vertexShader:dp,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}"}),this.u={s:{value:null},t:{value:null},h:{value:800},y:{value:9999},n:{value:0},frost:{value:.5}},this.mat=new ke({uniforms:this.u,vertexShader:dp,fragmentShader:`varying vec2 u;uniform sampler2D s,t;uniform float h,y,n,frost;
      void main(){float p=(1.-u.y)*h,k=smoothstep(y-90.,y+30.,p);vec3 a=texture2D(s,u).rgb;if(k>0.){vec3 b=texture2D(t,u).rgb;float l=dot(b,vec3(.3,.59,.11));b=mix(vec3(l)*vec3(.96,1.,1.07),b,.5);b=b*mix(.95,.6,frost)+vec3(.02,.025,.034);l=dot(b,vec3(.3,.59,.11));b*=min(1.,0.24/max(l,.001));a=mix(a,b,k);}
        float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(a+(g-.5)/255.,1.);}`}),this.q=new mi(this.blur),this.f=new mi(this.mat)}setSize(t,e){this.t.forEach((n,s)=>{let r=s<2?5:14;n.setSize(Math.max(8,t/r|0),Math.max(8,e/r|0))})}css(t,e){this.u.h.value=e}set(t,e){this.u.y.value=t,this.u.frost.value=e}render(t,e,n){let s=this.t;if(this.u.y.value<this.u.h.value+90){let r=(a,o,l,c)=>{this.blur.uniforms.t.value=a,this.blur.uniforms.d.value.set(l/o.width,c/o.height),t.setRenderTarget(o),this.q.render(t)};r(n.texture,s[0],1,0),r(s[0].texture,s[1],0,1),r(s[1].texture,s[2],1,0),r(s[2].texture,s[3],0,1);for(let a=0;a<2;a++)r(s[3].texture,s[2],1.3,0),r(s[2].texture,s[3],0,1.3)}this.u.s.value=n.texture,this.u.t.value=s[3].texture,t.setRenderTarget(this.renderToScreen?null:e),this.f.render(t)}}});var Mp={};Zu(Mp,{createScene:()=>A_,nightness:()=>_p});function Bn(i,t){let e=gp(i,t);for(let s of yp){let r=Math.hypot(i-s.x,t-s.z);r<s.r*1.7&&(e+=(s.y-e)*mn(s.r*1.7,s.r*.72,r))}let n=Math.hypot(i-$e.x,t-$e.z);return n<$e.r*1.5&&(e-=.55*mn($e.r*1.25,$e.r*.6,n)),e}function pp(i,t,e){let n=Fa(i*.09+3,t*.09),s=ei(i*.6,t*.6);return e.copy(Sl[0]).lerp(Sl[1],mn(.3,.62,n)).lerp(Sl[2],mn(.58,.8,n)*.55).lerp(Sl[3],s*.32)}function M_(i){let t=0;for(;t<wl.length-2&&wl[t+1][0]<=i;)t++;let e=wl[t],n=wl[t+1],s=mn(0,1,(i-e[0])/(n[0]-e[0]));return e.map((r,a)=>r.isColor?r.clone().lerp(n[a],s):r+(n[a]-r)*s)}function gi(i,t,e,n,s=!0){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Jo(r);return s&&(a.colorSpace=Un),n&&(a.wrapS=a.wrapT=pa),a.anisotropy=8,a}function A_(i,{small:t=!1,sign:e="Buttercup Bakehouse"}={}){let n=new Xo({canvas:i,antialias:!1,powerPreference:"high-performance"});n.toneMapping=Ra,n.shadowMap.enabled=!0,n.shadowMap.type=hu,n.shadowMap.autoUpdate=!1;let s=new Yo,r=new _n(40,1,.3,900);s.fog=new qo("#000",34,190);let a=E_(),o=T_(),l={value:0},c=A=>new Vs({roughness:.85,...A}),h=(A,at,ft=0,ut=a,gt=!0)=>{let p=new Zo(new _a({map:ut,color:A,transparent:!0,opacity:ft,depthWrite:!1,fog:!gt,blending:gt?Yi:ds}));return p.scale.set(at,at,1),p},d={top:{value:new jt},mid:{value:new jt},hor:{value:new jt},sun:{value:new G},sunC:{value:new jt},moon:{value:new G},night:{value:0},t:{value:0}},f=new Te(new jn(600,48,32),new ke({side:Mn,depthWrite:!1,fog:!1,uniforms:d,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,sun,sunC,moon;uniform float night,t;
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
      gl_FragColor=vec4(c,1.);}`}));f.frustumCulled=!1,s.add(f);let m=new hl("#fff",3);m.castShadow=!0,m.shadow.mapSize.set(t?1536:3072,t?1536:3072),Object.assign(m.shadow.camera,{left:-34,right:34,top:28,bottom:-26,near:1,far:200}),m.shadow.bias=-5e-4,m.shadow.normalBias=.05,m.target.position.set(0,2,0);let x=new ol("#fff","#444",1);s.add(m,m.target,x);let b=t?[]:[[je.x+4.1,je.y+2.1,je.z+1,13],[ln.x,ln.y+2.6,ln.z+3.6,12],[on.x+1,on.y+2.4,on.z+3.4,11]].map(([A,at,ft,ut])=>{let gt=new cl("#ffb35a",0,ut,1.6);return gt.position.set(A,at,ft),s.add(gt),gt}),g=t?66:42;{let A=t?190:280,at=t?170:250,ft=new Ji(2,1,A,at),ut=ft.attributes.position,gt=new Float32Array(ut.count*3),p=new jt,M=new jt("#8b8172"),v=new jt("#77736b"),P=new jt("#eef3fb"),k=new jt("#4c5b41");for(let F=0;F<ut.count;F++){let tt=ut.getX(F),Q=.5+ut.getY(F),Y=g-(156+g)*Math.pow(Q,1.75),pt=tt*(46+Math.pow(Q,1.3)*190);ut.setXYZ(F,pt,Bn(pt,Y),Y)}ft.computeVertexNormals();let V=ft.attributes.normal;for(let F=0;F<ut.count;F++){let tt=ut.getX(F),Q=ut.getY(F),Y=ut.getZ(F);if(pp(tt,Y,p),Y>-24&&Math.abs(tt)<48){let pt=Na(tt,Y);p.lerp(M,mn(1.35,.7,pt+(ei(tt*2.4,Y*2.4)-.5)*.7)),ti(tt,Y,on,6.2,5)&&p.lerp(M,.25*ei(tt*.8,Y*.8))}else p.lerp(k,.35),p.lerp(v,mn(.86,.66,V.getY(F)+(ei(tt*.3,Y*.3)-.5)*.1)*mn(8,18,Q)),p.lerp(P,mn(26,36,Q+ei(tt*.12,Y*.12)*9)*mn(.45,.72,V.getY(F)));p.multiplyScalar(.93+.13*ei(tt*1.9,Y*1.9)),p.toArray(gt,F*3)}ft.setAttribute("color",new Ze(gt,3));let q=new Te(ft,c({vertexColors:!0,roughness:1}));q.receiveShadow=!0,s.add(q)}let u=(A,at,ft)=>(A.customProgramCacheKey=()=>"sway"+at+"_"+ft,A.onBeforeCompile=ut=>{ut.fragmentShader=ut.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;"),ut.uniforms.wt=l,ut.vertexShader=`uniform float wt;
`+ut.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 wp=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float gust=sin(wp.x*.22+wp.z*.13+wt*1.25)*.6+sin(wp.x*.71-wp.z*.4+wt*2.3)*.3+sin(wt*4.1+wp.x*3.)*.12;float bend=pow(max(position.y,0.)/${ft.toFixed(2)},1.7)*${at.toFixed(3)};transformed.x+=(gust+.3)*bend;transformed.z+=gust*.4*bend;`)},A),I=null;{let A=[],at=[],ft=[],ut=[];for(let q=0;q<(t?8:11);q++){let F=Bt()*6.28,tt=Bt()*.17,Q=.0105+Bt()*.007,Y=.13+Bt()*.17,pt=(Bt()-.5)*.22,_=Math.cos(F)*tt,B=Math.sin(F)*tt,K=Math.cos(F+1.3)*Q,J=Math.sin(F+1.3)*Q,X=A.length/3;for(let[lt,Ct]of[[0,1],[.5,.8]])for(let Dt of[-1,1])A.push(_+K*Dt*Ct+pt*lt*lt,Y*lt,B+J*Dt*Ct),at.push(...Array(3).fill(.88+.2*lt));A.push(_+pt,Y,B),at.push(1.16,1.14,1.02),ft.push(X,X+1,X+2,X+1,X+3,X+2,X+2,X+3,X+4)}for(let q=0;q<A.length;q+=3)ut.push(0,1,0);let gt=new Be;gt.setAttribute("position",new pe(A,3)),gt.setAttribute("normal",new pe(ut,3)),gt.setAttribute("color",new pe(at,3)),gt.setIndex(ft);let p=t?13e3:38e3,M=new zs(gt,u(new Lr({vertexColors:!0,side:Cn}),.07,.3),p),v=new Je,P=new jt,k=0,V=0;for(;k<p&&V++<p*4;){let q=Math.pow(Bt(),1.25),F=(t?42:29)-q*(t?65:52),tt=(Bt()*2-1)*(13+q*32);if(Na(tt,F)<.95+Bt()*.35||ti(tt,F,{x:je.x+1,z:je.z},6,3)||ti(tt,F,ln,4.6,4.8)||ti(tt,F,on,3.7,3)||Math.hypot(tt-$e.x,F-$e.z)<$e.r+.1||kr.some(Y=>Math.hypot(tt-Y[0],F-Y[1])<2))continue;let Q=.75+q*1.1+Bt()*.35;v.position.set(tt,Bn(tt,F)-.02,F),v.rotation.set(0,Bt()*6.3,0),v.scale.set(Q,Q*(ti(tt,F,on,8,8)?.6:1),Q),v.updateMatrix(),M.setMatrixAt(k,v.matrix),pp(tt,F,P).multiplyScalar(1.02+Bt()*.1),M.setColorAt(k++,P)}M.count=k,M.receiveShadow=!0,M.frustumCulled=!1,s.add(M),I=M}{let A=[],at=new Rn(.006,.008,.34,3);at.translate(0,.17,0);let ft=(q,F)=>{let tt=q.attributes.position.count,Q=new Float32Array(tt*3);for(let Y=0;Y<tt;Y++)Q.set(F,Y*3);return q.setAttribute("color",new Ze(Q,3)),q.index?q.toNonIndexed():q};A.push(ft(at,[.12,.25,.06]));for(let q=0;q<5;q++){let F=new il(.045,5);F.rotateX(-1.15),F.translate(0,.35,.045),F.rotateY(q*1.257),A.push(ft(F,[1,1,1]))}let ut=new jn(.022,5,4);ut.translate(0,.352,0),A.push(ft(ut,[.9,.55,.05]));let gt=Pa(A),p=t?260:760,M=new zs(gt,u(new Lr({vertexColors:!0,side:Cn}),.13,.4),p),v=new Je,P=new jt,k=0,V=0;for(;k<p&&V++<p*9;){let q=Math.pow(Bt(),1.3),F=27-q*42,tt=(Bt()*2-1)*(13+q*25);if(ei(tt*.22+9,F*.22)<.5||Na(tt,F)<1.25||ti(tt,F,{x:je.x+1,z:je.z},6.2,3.2)||ti(tt,F,{x:ln.x,z:ln.z+2},5.6,6)||ti(tt,F,on,7,6)||Math.hypot(tt-$e.x,F-$e.z)<$e.r+.2)continue;v.position.set(tt,Bn(tt,F),F),v.rotation.set((Bt()-.5)*.4,Bt()*6,(Bt()-.5)*.4),v.scale.setScalar(.62+Bt()*.45+q*.8),v.updateMatrix(),M.setMatrixAt(k,v.matrix);let Y=ei(tt*.15,F*.15+40);P.set(Y<.6?"#efe6cf":"#d8c9a2"),M.setColorAt(k++,P)}M.count=k,M.frustumCulled=!1,s.add(M)}let R=(A,at)=>Na(A,at)<2.6||kr.some(ft=>Math.abs(A-ft[0])<4.5&&at-ft[1]>-3&&at-ft[1]<9)||ti(A,at,{x:je.x+1,z:je.z+3},9,8)||ti(A,at,{x:ln.x,z:ln.z+2},7.4,9)||ti(A,at,{x:on.x+1,z:on.z+2},9,8),E=(A,at,ft,ut)=>{let gt=new Be,p=[],M=[],v=[],P=new jt,k=new Rn(.09,.2,2.1,7).toNonIndexed();k.translate(0,1.05,0),p.push(...k.attributes.position.array),M.push(...k.attributes.normal.array);for(let q=0;q<k.attributes.position.count;q++)v.push(.16,.1,.06);let V=Array.from({length:at},(q,F)=>F?[(Bt()-.5)*1.9,2.3+Bt()*1.5,(Bt()-.5)*1.9,.62+Bt()*.38]:[0,3,0,1.12]);for(let q=0;q<A;q++){let F=V[Bt()*at|0],tt=Bt()*6.28,Q=Math.acos(2*Bt()-1),Y=F[3]*(.72+.32*Bt()),pt=Math.sin(Q)*Math.cos(tt),_=Math.cos(Q),B=Math.sin(Q)*Math.sin(tt),K=F[0]+pt*Y,J=F[1]+_*Y*.86,X=F[2]+B*Y,lt=.055+Bt()*.05,Ct=new G(Bt()-.5,Bt()-.5,Bt()-.5).normalize(),Dt=new G(Bt()-.5,Bt()-.5,Bt()-.5).cross(Ct).normalize(),It=(ee,zt)=>p.push(K+Ct.x*ee*lt+Dt.x*zt*lt,J+Ct.y*ee*lt+Dt.y*zt*lt,X+Ct.z*ee*lt+Dt.z*zt*lt);It(-1,0),It(0,-.6),It(1,0),It(-1,0),It(1,0),It(0,.6);let Nt=Math.hypot(K,J-2.7,X)||1;for(let ee=0;ee<6;ee++)M.push(K/Nt,(J-2.7)/Nt*.8+.35,X/Nt);ut&&Bt()<ut?P.setHSL(.09+Bt()*.03,.22,.62+Bt()*.14):P.setHSL(ft-.02+(Bt()-.5)*.04,.24+Bt()*.12,.06+.1*mn(1.6,3.9,J)+Bt()*.035);for(let ee=0;ee<6;ee++)v.push(P.r,P.g,P.b)}return gt.setAttribute("position",new pe(p,3)),gt.setAttribute("normal",new pe(M,3)),gt.setAttribute("color",new pe(v,3)),gt},L=(A,at,ft=!0)=>{let ut=u(new Lr({vertexColors:!0,side:Cn}),.09,3.4),gt=new zs(A,ut,at.length),p=new Je,M=new jt;at.forEach(([v,P,k],V)=>{p.position.set(v,Bn(v,P)-.12,P),p.rotation.y=Bt()*6,p.scale.set(k,k*(.92+Bt()*.2),k),p.updateMatrix(),gt.setMatrixAt(V,p.matrix),M.setHSL(.2,.12,.82+Bt()*.18),gt.setColorAt(V,M)}),gt.castShadow=ft,gt.receiveShadow=!0,gt.frustumCulled=!1,s.add(gt)},O=t?.45:1;L(E(5200*O,6,.24),[[-3.8,-8.5,1.7],[14.5,-9.5,1.5],[-22.5,3,1.55],[19.5,5.5,1.6],[-24,-8,1.9],[24,-5,1.9],[-8.5,-9,1.35],[20.5,14,1.45]]),L(E(4600*O,5,.27,.62),[[-2.6,-4.4,.95],[15.4,8,1.05],[12.6,-6.4,.95]]);{let A=[],at=0;for(;A.length<(t?80:170)&&at++<4e3;){let ft=-16-Bt()*42,ut=(Bt()-.5)*(80+-ft*1.3);R(ut,ft)||Fa(ut*.06+4,ft*.06,3)<.46||A.push([ut,ft,1.2+Bt()*1.3])}L(E(900*O,5,.26),A,!1)}{let A=(V,q,F)=>{let tt=new Ki(V,q,8,2);tt.translate(0,F,0);let Q=tt.attributes.position;for(let Y=0;Y<Q.count;Y++){let pt=Math.atan2(Q.getZ(Y),Q.getX(Y)),_=1+.18*Math.sin(pt*5+F*3);Q.setX(Y,Q.getX(Y)*_),Q.setZ(Y,Q.getZ(Y)*_)}return tt},at=new Rn(.09,.14,.8,5);at.translate(0,.3,0);let ft=[at,A(1.05,1.6,1.25),A(.84,1.5,2.05),A(.6,1.35,2.85),A(.36,1.1,3.6)];ft.forEach((V,q)=>{let F=V.attributes.position.count,tt=new Float32Array(F*3),Q=V.attributes.position;for(let Y=0;Y<F;Y++){let pt=q?.55+.45*Math.min(1,Math.hypot(Q.getX(Y),Q.getZ(Y))/.9):1;tt.set(q?[.08*pt,.155*pt,.075*pt]:[.2,.13,.08],Y*3)}V.setAttribute("color",new Ze(tt,3))});let ut=Pa(ft);ut.computeVertexNormals();let gt=t?500:1300,p=new zs(ut,c({vertexColors:!0}),gt),M=new Je,v=new jt,P=0,k=0;for(;P<gt&&k++<3e4;){let V=Math.pow(Bt(),1.4),q=-24-V*105,F=(Bt()-.5)*(90+V*250),tt=Bn(F,q);tt>27||Fa(F*.045+14,q*.045,3)<.43||(M.position.set(F,tt-.1,q),M.scale.setScalar(.9+Bt()*1.1),M.scale.y*=1+Bt()*.5,M.rotation.y=Bt()*6,M.updateMatrix(),p.setMatrixAt(P,M.matrix),v.setHSL(.2+Bt()*.14,.12+Bt()*.25,.6+Bt()*.4),p.setColorAt(P++,v))}p.count=P,p.frustumCulled=!1,s.add(p)}let D=()=>c({color:"#cfc6b4",side:Cn,roughness:.95}),T={cream:c({map:S_("#ddd8cc")}),white:c({color:"#232527",roughness:.55,metalness:.25}),stone:c({map:b_("#77736c")}),oak:c({map:La("#6f4f35")}),oakV:c({map:La("#7a5638",1)}),red:c({map:La("#2b2826",1),roughness:.8}),slate:c({map:mp("#34383d"),roughness:.45,metalness:.45}),terra:c({map:mp("#34383d"),roughness:.45,metalness:.45}),dark:c({color:"#1c1d20",metalness:.4,roughness:.5}),steel:c({color:"#9da2a9",metalness:.8,roughness:.35}),teal:c({map:La("#262a2b",1)}),awn:D(),awn2:D(),hay:c({map:La("#a58d57")}),leaf:c({color:"#33432a"}),rubber:c({color:"#2a2c30",roughness:.9}),mirror:c({color:"#cfe0ea",metalness:1,roughness:.12}),soil:c({color:"#3f3226"}),brass:c({color:"#c8a868",metalness:.7,roughness:.35}),bagr:c({color:"#e4dccb",roughness:.7}),glass:new Vs({color:"#bfe3ee",transparent:!0,opacity:.17,roughness:.05,metalness:.6,depthWrite:!1})},C=[],S=(A,at,ft,ut="#2a2f36")=>{let gt=new Vs({color:ut,roughness:.25,metalness:.2,emissive:"#fff",emissiveMap:A,emissiveIntensity:0});return C.push([gt,at,ft]),gt};function U(A,at=0){let ft=new Map,ut=new Jn;ut.position.set(A.x,A.y,A.z),ut.rotation.y=at;let gt=(v,P,k=0,V=0,q=0,F=0,tt=0,Q=0)=>{v=v.index?v.toNonIndexed():v,v.applyMatrix4(new Ee().compose(new G(k,V,q),new di().setFromEuler(new On(F,tt,Q)),new G(1,1,1)));for(let Y of Object.keys(v.attributes))["position","normal","uv"].includes(Y)||v.deleteAttribute(Y);(ft.get(P)||ft.set(P,[]).get(P)).push(v)},p=(v,P,k,V,q=1.6)=>{let F=v.attributes.uv,tt=[[V,k],[V,k],[P,V],[P,V],[P,k],[P,k]];for(let Q=0;Q<24;Q++){let Y=tt[Q/4|0];F.setXY(Q,F.getX(Q)*Y[0]/q,F.getY(Q)*Y[1]/q)}return v};return{G:ut,put:gt,box:(v,P,k,V,q,F,tt,Q,Y,pt)=>gt(p(new Xn(v,P,k),v,P,k),V,q,F,tt,Q,Y,pt),plain:(v,P,k,V,q,F,tt,Q,Y,pt)=>gt(new Xn(v,P,k),V,q,F,tt,Q,Y,pt),cyl:(v,P,k,V,q,F,tt,Q,Y,pt,_=12)=>gt(new Rn(v,P,k,_),V,q,F,tt,Q,Y,pt),ball:(v,P,k,V,q,F=10)=>gt(new jn(v,F,F*.7|0),P,k,V,q),gable(v,P,k,V,q,F,tt,Q=0){let Y=new ji([new vt(-v/2,0),new vt(v/2,0),new vt(0,P)]),pt=new Aa(Y,{depth:k,bevelEnabled:!1});pt.translate(0,0,-k/2);let _=pt.attributes.uv;for(let B=0;B<_.count;B++)_.setXY(B,_.getX(B)/1.6,_.getY(B)/1.6);gt(pt,V,q,F,tt,0,Q,0)},roof(v,P,k,V,q,F,tt,Q=0,Y=.35){let pt=Math.atan2(P,v/2),_=Math.hypot(v/2,P)+Y;for(let K of[-1,1]){let J=p(new Xn(_,.13,k+Y*2),_,.13,k+Y*2,1.9);J.translate(_/2,0,0),J.applyMatrix4(new Ee().makeRotationZ(-pt)),K<0&&J.applyMatrix4(new Ee().makeRotationY(Math.PI)),J.translate(0,P+.05,0),gt(J,V,q,F,tt,0,Q,0)}let B=new Rn(.09,.09,k+Y*2,8);B.rotateX(Math.PI/2),B.translate(0,P+.12,0),gt(B,V,q,F,tt,0,Q,0)},win(v,P,k,V,q,F,tt=0,Q=1){let Y=Math.cos(tt),pt=Math.sin(tt),_=(B,K,J,X,lt,Ct,Dt)=>gt(new Xn(B,K,J),X,V+lt*Y+Dt*pt,q+Ct,F-lt*pt+Dt*Y,0,tt,0);gt(new Ji(v,P),k,V+.03*pt,q,F+.03*Y,0,tt,0),_(v+.2,.1,.12,T.white,0,P/2+.04,.03),_(v+.26,.11,.2,T.white,0,-P/2-.04,.06);for(let B of[-1,1])_(.09,P+.1,.12,T.white,B*(v/2+.04),0,.03);if(_(.04,P,.07,T.white,0,0,.04),_(v,.04,.07,T.white,0,P*.12,.04),Q){_(v+.1,.17,.22,T.oak,0,-P/2-.18,.16);for(let B=0;B<9;B++){let K=(B/8-.5)*v;_(.13,.13,.13,T.leaf,K,-P/2-.05,.17),gt(new jn(.052,6,5),B%3?T.brass:T.bagr,V+K*Y+.23*pt,q-P/2+.03+B%2*.05,F-K*pt+.23*Y)}}},done(){for(let[v,P]of ft){let k=Pa(P),V=new Te(k,v);V.castShadow=v!==T.glass,V.receiveShadow=!0,v===T.glass&&(V.renderOrder=3),ut.add(V)}return s.add(ut),ut}}}let H=[],j=(A,at,ft,ut,gt,p=0,M=0)=>{let v=new Te(new Xn(ft,ut,gt),new fi({visible:!1}));v.position.set(at.x+p,at.y+ut/2,at.z+M),v.userData={id:A,top:ut},s.add(v),H.push(v)};{let A=U(je,-.1),at=S(Da(3),1,"home"),ft=S(Da(8),1,"home");A.box(5.4,.5,4.2,T.stone,-.9,.05,0),A.box(5,2.5,3.8,T.cream,-.9,1.5,0),A.gable(3.8,2,5,T.cream,-.9,2.75,0,Math.PI/2),A.roof(3.8,2,5,T.slate,-.9,2.75,0,Math.PI/2),A.box(2.1,2.5,1,T.cream,-1.9,1.5,2.2),A.gable(2.1,1.35,2.6,T.cream,-1.9,2.75,1.4),A.roof(2.1,1.35,2.6,T.slate,-1.9,2.75,1.4,0,.24),A.win(1.15,1.25,at,-1.9,1.55,2.72),A.win(.6,.65,ft,-1.9,3.25,2.72,0,0),A.box(2.7,.22,1.5,T.oak,.55,.28,2.55),A.box(2.9,.1,1.7,T.slate,.55,2.72,2.6,.16);for(let p of[-.65,1.75])A.box(.13,2.3,.13,T.white,p,1.5,3.2);A.box(.95,1.95,.1,T.teal,.1,1.35,1.95),A.plain(1.15,.1,.14,T.white,.1,2.38,1.96),A.ball(.05,T.brass,.44,1.3,2.04),A.win(.85,1,ft,1.15,1.6,1.93),A.box(1.1,.16,.5,T.stone,.1,.12,3.5),A.win(1.2,1.1,at,-3.42,1.6,.2,-Math.PI/2),A.box(.5,.07,.5,T.oak,1.35,.72,2.8),A.box(.5,.6,.06,T.oak,1.35,1.05,2.56,-.2);for(let p of[1.13,1.57])A.box(.05,.4,.5,T.oak,p,.53,2.8);for(let[p,M]of[[-.75,3.55],[1.9,3.5],[-3.3,2.6]]){A.cyl(.2,.15,.32,T.terra,p,.2,M),A.ball(.27,T.leaf,p,.5,M);for(let v=0;v<7;v++)A.ball(.05,v%2?T.brass:T.bagr,p+Math.cos(v)*.2,.62+v%3*.05,M+Math.sin(v)*.2,6)}for(let p=0;p<70;p++){let M=p/70;A.ball(.09+Bt()*.07,T.leaf,-.72+Math.sin(M*9)*.18+(M>.7?(M-.7)*7:0),.4+Math.min(M,.7)*3.4,2.05+Bt()*.15,5),p%3===0&&A.ball(.055,T.bagr,-.7+Math.sin(M*9)*.2+(M>.7?(M-.7)*7:0),.45+Math.min(M,.7)*3.4,2.24,5)}A.box(.75,2.6,.75,T.stone,-2.7,4.3,-.5),A.box(.9,.16,.9,T.stone,-2.7,5.6,-.5),A.cyl(.13,.16,.35,T.terra,-2.7,5.85,-.5);let ut=4,gt=S(gi(256,128,(p,M,v)=>{let P=p.createLinearGradient(0,0,0,v);P.addColorStop(0,"#fff2cf"),P.addColorStop(1,"#e8b06a"),p.fillStyle=P,p.fillRect(0,0,M,v);for(let k=0;k<9;k++)p.fillStyle="rgba(120,70,30,.22)",p.fillRect(k*30,0,2,v)}),.8,"gym","#b98f5e");A.box(4.4,.4,4,T.stone,ut,.05,.2),A.plain(4.1,.06,3.7,T.rubber,ut,.29,.2),A.plain(4,2.5,.1,gt,ut,1.55,-1.6),A.plain(1.5,1.7,.05,T.mirror,ut-.9,1.45,-1.52),A.box(4.7,.16,4.3,T.oak,ut,2.95,.2,.05),A.box(4.7,.05,4.3,T.dark,ut,3.06,.2,.05);for(let p of[-2.1,-.7,.7,2.1])A.plain(.09,2.7,.09,T.dark,ut+p,1.6,2.15);A.plain(4.3,.09,.09,T.dark,ut,.38,2.15),A.plain(4.3,.09,.09,T.dark,ut,2.86,2.15);for(let p of[-1.65,.3])A.plain(.09,2.7,.09,T.dark,ut+2.1,1.6,p);A.plain(4.2,2.5,.02,T.glass,ut,1.6,2.13),A.plain(.02,2.5,3.7,T.glass,ut+2.1,1.6,.25),A.plain(.6,.14,1.45,T.dark,ut+1.35,.42,.7),A.plain(.46,.02,1.3,T.rubber,ut+1.35,.5,.7);for(let p of[-.28,.28])A.plain(.05,1,.05,T.steel,ut+1.35+p,.95,.12,-.12);A.plain(.62,.34,.06,T.dark,ut+1.35,1.45,.02,-.4);for(let p of[-.6,.6])A.plain(.09,2,.09,T.bagr,ut-.95+p,1.3,-.9),A.plain(.09,.07,.9,T.bagr,ut-.95+p,.34,-.6);A.plain(1.3,.08,.08,T.bagr,ut-.95,2.28,-.9),A.cyl(.025,.025,2.1,T.steel,ut-.95,1.55,-.78,0,0,Math.PI/2);for(let p of[-.92,.92])for(let M of[0,.07])A.cyl(.24-M,.24-M,.05,T.dark,ut-.95+p+Math.sign(p)*M,1.55,-.78,0,0,Math.PI/2,18);A.plain(.38,.1,1.15,T.bagr,ut-.9,.72,.45);for(let p of[0,.9])A.plain(.3,.35,.07,T.dark,ut-.9,.5,p);A.plain(1.3,.06,.35,T.dark,ut+1,.75,-1.3),A.plain(1.3,.06,.35,T.dark,ut+1,1.1,-1.3);for(let p=0;p<2;p++)for(let M=0;M<5;M++){let v=ut+.5+M*.25;A.cyl(.03,.03,.2,T.steel,v,.85+p*.35,-1.3,Math.PI/2);for(let P of[-.09,.09])A.cyl(.075,.075,.07,T.dark,v,.85+p*.35,-1.3+P,Math.PI/2,0,0,6)}A.ball(.32,T.teal,ut-1.6,.64,1.5,16),A.cyl(.17,.17,1,T.bagr,ut+.25,1.65,-.4,0,0,0,16),A.cyl(.012,.012,.7,T.steel,ut+.25,2.5,-.4),A.plain(.6,.03,1.4,T.teal,ut+.25,.34,1.1),A.done(),j("house",je,9.8,5.4,5.4,.9,0)}{let A=U(on,.22),at=S(Da(21,256,256,0),.85,"farm");A.box(5.4,.4,4.6,T.stone,0,.05,-.6),A.box(5,2.4,4.2,T.red,0,1.4,-.6);{let gt=new ji([[-2.5,0],[2.5,0],[1.75,1.25],[0,2.1],[-1.75,1.25]].map(v=>new vt(...v))),p=new Aa(gt,{depth:4.2,bevelEnabled:!1});p.translate(0,0,-2.1);let M=p.attributes.uv;for(let v=0;v<M.count;v++)M.setXY(v,M.getX(v)/1.6,M.getY(v)/1.6);A.put(p,T.red,0,2.6,-.6);for(let v of[-1,1]){let P=Math.atan2(1.25,.75),k=Math.atan2(.85,1.75);A.box(1.7,.12,4.9,T.slate,v*2.2,3.15,-.6,0,0,-v*P),A.box(2.05,.12,4.9,T.slate,v*.9,4.36,-.6,0,0,-v*k)}}A.plain(1.9,2.1,.04,at,0,1.3,1.52);for(let gt of[-1,1]){A.plain(.12,2.2,.12,T.white,gt*1,1.35,1.56),A.box(1.05,2.05,.09,T.red,gt*1.62,1.3,1.66);for(let p of[.85,-.85])A.plain(.09,1.5,.04,T.white,gt*1.62,1.3,1.73,0,0,p*gt);A.plain(1.05,.1,.05,T.white,gt*1.62,2.28,1.73),A.plain(1.05,.1,.05,T.white,gt*1.62,.32,1.73),A.plain(.14,2.5,.14,T.white,gt*2.5,1.45,1.52)}A.plain(2.2,.12,.12,T.white,0,2.42,1.56),A.plain(.95,.95,.05,at,0,3.55,1.52);for(let gt of[.785,-.785])A.plain(.07,1.25,.05,T.white,0,3.55,1.56,0,0,gt);A.plain(1.1,.09,.08,T.white,0,4.05,1.56),A.plain(1.1,.09,.08,T.white,0,3.05,1.56),A.cyl(.95,.95,4.4,T.stone,-3.6,2.3,-1.2,0,0,0,20),A.put(new jn(.98,20,10,0,6.3,0,1.57),T.steel,-3.6,4.5,-1.2);for(let[gt,p,M,v]of[[3.3,.45,1.6,.3],[4.1,.45,1.2,-.2],[3.7,1.2,1.4,.1],[3.2,.45,.3,1.2]])A.cyl(.44,.44,.75,T.hay,gt,p,M,Math.PI/2,0,v,16);for(let[gt,p]of[[-1.7,2.4],[-2.1,2.6]])A.cyl(.15,.17,.42,T.steel,gt,.35,p),A.cyl(.08,.14,.14,T.steel,gt,.63,p),A.cyl(.1,.1,.06,T.steel,gt,.72,p);A.plain(.03,.7,.03,T.dark,0,5.05,1.2),A.plain(.5,.03,.03,T.dark,0,5.2,1.2),A.plain(.03,.12,.12,T.brass,.25,5.2,1.2),A.box(1.6,.36,.5,T.oak,3.1,.25,4.6),A.plain(1.45,.04,.38,T.mirror,3.1,.4,4.6),A.done(),j("farm",on,8,5.2,6,0,0);let ft=U({x:0,y:0,z:0}),ut=[[-20.5,5],[-21,9.4],[-18,12.2],[-12.6,12.4],[-8.2,11.3],[-6.6,9.2]];for(let gt=0;gt<ut.length-1;gt++){let[p,M]=[ut[gt],ut[gt+1]],v=Math.round(Math.hypot(M[0]-p[0],M[1]-p[1])/1.5);for(let P=0;P<v;P++){let k=Y=>{let pt=p[0]+(M[0]-p[0])*Y,_=p[1]+(M[1]-p[1])*Y;return[pt,Bn(pt,_),_]},V=k(P/v),q=k((P+1)/v),F=Math.hypot(q[0]-V[0],q[1]-V[1],q[2]-V[2]),tt=-Math.atan2(q[2]-V[2],q[0]-V[0]),Q=Math.asin((q[1]-V[1])/F);ft.plain(.13,1.15,.13,T.white,V[0],V[1]+.5,V[2]);for(let Y of[.45,.85])ft.plain(F,.09,.05,T.white,(V[0]+q[0])/2,(V[1]+q[1])/2+Y,(V[2]+q[2])/2,0,tt,Q)}}ft.done()}let et=()=>{let A=[];for(let at=0;at<=34;at++){let ft=at/34*2-1;A.push(new vt(Math.max(.001,.43*Math.pow(1-Math.pow(Math.abs(ft),3.4),.5)*(1+.05*Math.cos(ft*5))),ft*.86))}return new nl(A,36)},nt=[];function W(A){let at=A%3===1,ft=A%4===3,ut=A*7.3,gt=new Jn,p=at?[.84,.76,.64]:[.94,.92,.88],M=at?[.3,.19,.12]:[.05,.045,.045],v=[.86,.55,.5],P=[.09,.07,.06],k=(_,B,K,J,X,lt=0,Ct=0,Dt=0,It=[1,1,1])=>{_=_.index?_.toNonIndexed():_,_.applyMatrix4(new Ee().compose(new G(K,J,X),new di().setFromEuler(new On(lt,Ct,Dt)),new G(...It)));let Nt=_.attributes.position,ee=new Float32Array(Nt.count*3);for(let zt=0;zt<Nt.count;zt++){let me=ei(Nt.getX(zt)*2.1+ut+20,Nt.getY(zt)*1.9+ut+Math.sign(Nt.getZ(zt))*(Math.abs(Nt.getZ(zt))>.03?7:0)*0+Nt.getZ(zt)*1.5);ee.set(B==="p"?v:B==="h"?P:B==="w"?p:B==="d"?M:B==="o"?[.86,.8,.66]:me>.5?M:p,zt*3)}return _.setAttribute("color",new Ze(ee,3)),_.deleteAttribute("uv"),_},V=_=>{let B=new Te(Pa(_),rt);return B.castShadow=!0,B},q=(_,B=22,K=16)=>new jn(_,B,K),F=(_,B)=>[k(new Rn(.1,.062,.5,8),"x",_,.62,B),k(new Rn(.06,.055,.34,8),"w",_,.28,B),k(new Rn(.068,.08,.1,8),"h",_,.07,B)];gt.add(V([k(et(),"x",0,1.08,0,0,0,Math.PI/2),k(q(.4),"x",-.5,1.16,0,0,0,0,[1,.98,.95]),k(q(.38),"x",.5,1.12,0),k(q(.36),"w",0,.9,0,0,0,0,[1.7,.75,.95]),k(q(.17),"p",-.36,.7,0,0,0,0,[1.1,.8,1]),...F(.52,.2),...F(.5,-.2),...F(-.56,.21),...F(-.54,-.21)]));let tt=new Jn;tt.position.set(.62,1.2,0),tt.add(V([k(new Rn(.15,.3,.62,18,8),"x",.2,.2,0,0,0,-.82),...[k(q(.19),"d",.1,0,0,0,0,-.35,[1.25,.95,.86]),k(q(.13),"w",.2,.04,0,0,0,-.5,[1.3,.7,.55]),k(q(.13),"p",.36,-.13,0,0,0,-.4,[1,.85,1.05]),k(q(.09),"d",.02,.06,.22,0,.4,0,[.6,.55,1.35]),k(q(.09),"d",.02,.06,-.22,0,-.4,0,[.6,.55,1.35]),k(new Ki(.032,.18,7),"o",.02,.2,.1,.45),k(new Ki(.032,.18,7),"o",.02,.2,-.1,-.45),k(q(.026,8,6),"h",.2,.06,.135),k(q(.026,8,6),"h",.2,.06,-.135),k(q(.018,6,5),"h",.475,-.12,.05),k(q(.018,6,5),"h",.475,-.12,-.05)].map(_=>_.translate(.42,.4,0))])),gt.add(tt);let Q=new Jn;Q.position.set(-.9,1.34,0),Q.add(V([k(new Rn(.022,.018,.75,6),"x",-.04,-.36,0),k(q(.06,8,6),"d",-.04,-.78,0,0,0,0,[1,1.7,1])])),gt.add(Q);let Y=new Te(new Rn(.03,.06,.09,10),T.brass);Y.position.set(.4,.1,0),tt.add(Y);let pt=[[-12.6,8.7,.4],[-16.2,9.6,2.7],[-9.6,9.3,-2.5],[-14.6,10.7,.2],[-18.4,7.3,1.2],[-11.2,10.9,3.4],[-17.4,10.9,-.6],[-19.3,9.3,2]][A];return gt.position.set(pt[0],Bn(pt[0],pt[1]),pt[1]),gt.rotation.y=pt[2],gt.scale.setScalar(ft?.68:1.04),gt.userData={head:tt,tail:Q,p:Bt()*9,up:0,base:gt.scale.x,home:pt},s.add(gt),nt.push(gt),gt}let rt=c({vertexColors:!0,roughness:.75});for(let A=0;A<8;A++)W(A);let Z=[];for(let A=0;A<4;A++){let at=new Jn,ft=c({color:["#f3ece0","#b4602c","#3a2a22","#d9b98a"][A]}),ut=new Te(new jn(.13,12,10),ft);ut.scale.set(1.25,1,.9),ut.position.y=.24;let gt=new Te(new jn(.065,10,8),ft);gt.position.set(.15,.38,0);let p=new Te(new jn(.03,6,5),T.bagr);p.position.set(.15,.45,0);let M=new Te(new Ki(.02,.06,5),T.brass);M.rotation.z=-1.57,M.position.set(.23,.38,0);let v=new Te(new Ki(.08,.22,7),ft);v.rotation.z=.9,v.position.set(-.17,.34,0),at.add(ut,gt,p,M,v),at.children.forEach(V=>V.castShadow=!0);let P=-11.6+A*.75,k=6.1+Math.sin(A*2)*.5;at.position.set(P,Bn(P,k),k),at.userData={x:P,z:k,p:A*2.1},s.add(at),Z.push(at)}let St=A=>gi(1024,160,(at,ft,ut)=>{at.fillStyle="#17191b",at.fillRect(0,0,ft,ut),at.fillStyle="#ffe9c4";try{at.letterSpacing="10px"}catch{}at.textAlign="center",at.textBaseline="middle";let gt=74;do at.font=`500 ${gt}px Figtree,"Helvetica Neue",Arial,sans-serif`,gt-=4;while(at.measureText(A).width>ft-90&&gt>30);at.fillText(A,ft/2,ut/2+4)}),_t=new Vs({roughness:.5,emissive:"#fff",emissiveIntensity:0});C.push([_t,.75,"cafe"]);let Mt=A=>{_t.map=_t.emissiveMap=St(A),_t.needsUpdate=!0};Mt(e);let Rt=[];{let A=U(ln,-.32),at=S(w_(),1.05,"cafe"),ft=S(Da(14),1,"cafe");A.box(6.2,.4,4.4,T.stone,0,.05,-.6),A.box(5.8,3.25,4,T.cream,0,1.8,-.6),A.gable(4,2,5.8,T.cream,0,3.42,-.6,Math.PI/2),A.roof(4,2,5.8,T.terra,0,3.42,-.6,Math.PI/2),A.gable(2.3,1.5,1.6,T.cream,0,3.42,.7),A.roof(2.3,1.5,1.7,T.terra,0,3.42,.75,0,.22),A.win(.8,.85,ft,0,4.15,1.52),A.box(5.9,.75,.12,T.teal,0,.58,1.44),A.plain(2.05,1.35,.04,at,-1.75,1.6,1.44),A.plain(2.05,1.35,.04,at,1.75,1.6,1.44);for(let v of[-2.8,-.7,.7,2.8])A.plain(.12,1.5,.12,T.teal,v,1.65,1.48);for(let v of[-1.75,1.75])A.plain(2.2,.1,.14,T.teal,v,2.34,1.48),A.plain(2.3,.09,.28,T.oak,v,.92,1.54),A.plain(.04,1.35,.06,T.teal,v,1.6,1.48);A.box(1.1,2,.1,T.oakV,0,1.2,1.46),A.plain(.7,1,.03,ft,0,1.55,1.52),A.ball(.045,T.brass,.42,1.15,1.55),A.plain(1.4,.12,.7,T.stone,0,.12,1.95),A.plain(4.4,.66,.09,_t,0,2.98,1.6);for(let v of[-1.75,1.75]){let P=new Xn(2.5,.04,1.15);A.put(P,(v<0,T.awn),v,2.32,1.98,.42);let k=new Ji(2.5,.2,20,1),V=k.attributes.position;for(let q=0;q<V.count;q++)V.getY(q)<0&&V.setY(q,-.09);A.put(k,T.awn,v,2.02,2.5)}A.box(.8,1.9,.8,T.stone,2.1,5.1,-.9),A.box(.95,.14,.95,T.stone,2.1,6.1,-.9),A.win(1,1.1,ft,-2.92,1.6,-.5,-Math.PI/2),A.box(6.6,.12,3.6,T.oak,.2,.1,4);for(let[v,P,k]of[[-2.1,4.4,0],[.4,4.9,1],[2.5,4.2,2]]){A.cyl(.48,.48,.05,T.white,v,.9,P,0,0,0,24),A.cyl(.04,.04,.75,T.dark,v,.52,P),A.cyl(.24,.27,.04,T.dark,v,.18,P,0,0,0,18);for(let V=0;V<2;V++){let q=k+V*Math.PI+.4,F=v+Math.cos(q)*.78,tt=P+Math.sin(q)*.78;A.cyl(.2,.2,.05,T.oak,F,.6,tt,0,0,0,14);for(let Q=0;Q<4;Q++)A.cyl(.018,.018,.46,T.dark,F+Math.cos(Q*1.57)*.14,.37,tt+Math.sin(Q*1.57)*.14);A.box(.36,.42,.04,T.oak,F+Math.cos(q)*.19,.86,tt+Math.sin(q)*.19,0,-q+Math.PI/2)}if(A.cyl(.045,.035,.08,T.bagr,v+.15,.97,P),A.cyl(.045,.035,.08,T.brass,v-.17,.97,P+.1),A.cyl(.11,.11,.02,T.white,v,.94,P-.16),A.ball(.07,T.hay,v,.98,P-.16),k!==1){A.cyl(.03,.03,1.75,T.oak,v,1.72,P);let V=new Ki(1.02,.42,8,1,!0),q=V.attributes.uv;for(let F=0;F<q.count;F++)q.setX(F,q.getX(F)*2);A.put(V,k?T.awn:T.awn2,v,2.55,P)}}A.box(.6,.95,.05,T.oak,-3.3,.62,2.7,-.18,.3),A.plain(.5,.8,.02,T.dark,-3.29,.64,2.74,-.18,.3);for(let v of[-2.95,3.35]){A.box(.5,.5,.5,T.oak,v,.35,2.05),A.ball(.36,T.leaf,v,.85,2.05,12);for(let P=0;P<9;P++)A.ball(.05,T.brass,v+Math.cos(P*2.4)*.3,.85+Math.sin(P*1.7)*.24,2.05+Math.sin(P*2.4)*.3,6)}for(let[v,P]of[[-3,5.6],[3.4,5.6],[-3,2.3],[3.4,2.3]])A.cyl(.045,.055,3,T.oak,v,1.6,P);let ut=A.done();j("cafe",ln,7.6,5.6,8,0,1);let gt=[],p=(v,P,k)=>{for(let V=0;V<=k;V++){let q=V/k;gt.push(v[0]+(P[0]-v[0])*q,v[1]+(P[1]-v[1])*q-Math.sin(q*Math.PI)*.45,v[2]+(P[2]-v[2])*q)}};p([-3,3.1,5.6],[3.4,3.1,5.6],15),p([-3,3.1,2.3],[-3,3.1,5.6],8),p([3.4,3.1,2.3],[3.4,3.1,5.6],8),p([-3,3.1,5.6],[3.4,3.1,2.3],16),p([-3,3.1,2.3],[3.4,3.1,5.6],16);let M=new Be;M.setAttribute("position",new pe(gt,3));for(let[v,P]of[[.5,.9],[.13,1]]){let k=new Pr({map:a,color:v<.2?"#fff3cf":"#ffb95a",size:v,transparent:!0,depthWrite:!1,blending:Yi}),V=new ba(M,k);V.userData.o=P,ut.add(V),Rt.push(V)}}let Kt=[],it=hp({S:s,M:T,kit:U,std:c,litMat:S,room:Da,height:Bn,rnd:Bt,spr:h,sway:u,plant:L,crown:E,small:t,lane:vp,mainPath:xp,off:Na,near:ti,HOUSE:je,FARM:on,CAFE:ln,su:d,tex:gi,smokes:Kt,puff:o,sm:mn,vn:ei}),dt=[];{let A=U({x:0,y:0,z:0});for(let at=10;at<146;at+=t?20:14){let ft=Uu[at],ut=Uu[at+1],gt=Math.atan2(ut.z-ft.z,ut.x-ft.x)+1.57,p=at%28<14?1:-1,M=ft.x+Math.cos(gt)*1.45*p,v=ft.z+Math.sin(gt)*1.45*p,P=Bn(M,v);A.cyl(.03,.045,1,T.dark,M,P+.5,v),A.plain(.17,.03,.17,T.dark,M,P+1.22,v);let k=new Te(new Xn(.11,.17,.11),new fi({color:"#ffd9a0"}));k.position.set(M,P+1.1,v);let V=h("#ffae52",2.3);V.position.copy(k.position),s.add(k,V),dt.push([k,V,at])}A.done()}let Lt=(A,at,ft,ut,gt)=>{let p=new Te(new Ji(ut,gt),new fi({map:a,color:"#ff9f45",blending:Yi,transparent:!0,opacity:0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.set(A.x+at,A.y+.36,A.z+ft),s.add(p),p},bt=[[Lt(je,.6,3.6,11,6),"home"],[Lt(ln,0,4,10,7),"cafe"],[Lt(on,.6,3.2,7,5),"farm"]],Gt=[[je,-.8,1.8,3,9,"home"],[je,4.4,1.7,3,8,"gym"],[ln,0,1.9,3,11,"cafe"],[on,.4,1.7,3,7,"farm"]].map(([A,at,ft,ut,gt,p])=>{let M=h("#ffa040",gt);return M.position.set(A.x+at,A.y+ft,A.z+ut),s.add(M),[M,p]});for(let[A,at,ft,ut,gt]of[[je,-2.65,6,-.77,"home"],[ln,2.27,6.3,-.2,"cafe"]])for(let p=0;p<(t?7:11);p++){let M=h("#fff",1,0,o,!1);M.userData={b:[A.x+at,A.y+ft,A.z+ut],p:p/(t?7:11),g:gt},s.add(M),Kt.push(M)}let $t=[];{let A=new Be;A.setAttribute("position",new pe([0,0,0,-.55,.1,.12,-.1,0,.22,0,0,0,.1,0,.22,.55,.1,.12],3));for(let at=0;at<7;at++){let ft=new Te(A.clone(),new fi({color:"#2a2f3a",side:Cn}));s.add(ft),$t.push(ft)}}let ne=t?50:110,he=new Float32Array(ne*3),mt=[];for(let A=0;A<ne;A++){let at=(Bt()-.5)*44,ft=22-Bt()*30;mt.push([at,Bn(at,ft)+.5+Bt()*1.8,ft,Bt()*6])}let Et=new Be;Et.setAttribute("position",new Ze(he,3));let z=new ba(Et,new Pr({map:a,color:"#e2ff7a",size:.34,transparent:!0,depthWrite:!1,blending:Yi}));z.frustumCulled=!1,s.add(z);let Qt=[];for(let A=0;A<8;A++){let at=h("#fff",1,.1,a,!1);at.scale.set(62+A*9,8+A*1.4,1),at.position.set(-58+A*17,6+A%3*2,-34-A*9),s.add(at),Qt.push(at)}let wt=new sn(4,4,{type:In,samples:4}),Ft=new vl(n,wt);Ft.addPass(new _l(s,r));let At=new Br(new vt(4,4),.4,.6,.9);Ft.addPass(At),Ft.addPass(new Ml);let ie=new Or({uniforms:{tDiffuse:{value:null},n:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float n;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,mix(.86,.92,n));c=mix(c,c*c*(3.-2.*c),.3);l=dot(c,vec3(.3,.59,.11));c+=mix(vec3(-.012,.004,.02),vec3(.03,.012,-.022),smoothstep(.1,.75,l))*(1.-n*.4);vec2 p=u-.5;c*=1.-dot(p,p)*.45;gl_FragColor=vec4(c,1.);}"});Ft.addPass(ie);let kt=new bl;Ft.addPass(kt);let N=(A,at,ft,ut)=>[A.x+at,A.y+ft,A.z+ut],w={home:[[[-3.4,9,39.5],[-3.7,4.3,-4]],[[-1.8,12.8,60],[-2.1,4.2,-4]]],plan:[[N(ln,-6.5,2.5,11.5),N(ln,-1.6,1.9,0)],[N(ln,-5,3.4,16),N(ln,-.2,2.2,0)]],me:[[N(je,7.4,2.3,11),N(je,1.4,1.7,0)],[N(je,6.6,3,15.5),N(je,2.6,1.9,0)]],house:[[N(on,8.4,2.3,14.5),N(on,.6,1.6,2.4)],[N(on,6.5,3.6,20),N(on,.4,1.9,2.4)]],money:[[[-23,14.5,27],[4,4,-7]],[[-20,18,38],[1,5.5,-6]]],dreams:[[[17,11.5,27],[-3,3.6,-3]],[[15,15,42],[-1.5,5,-3]]]},st={home:.4,gym:.4,cafe:.5,farm:.5,cows:3},ct={home:0,gym:0,cafe:0,farm:0},yt=12,ot=0,Pt=0,Ut=0,Xt=0,de=0,Tt=0,Yt=-9,se=1,ae=1,qt="home",ce=null,le=null,Me=0,$=0;function Ot(){let A=M_(yt);ot=_p(yt),d.top.value.copy(A[1]),d.mid.value.copy(A[2]),d.hor.value.copy(A[3]),d.night.value=ot;let at=(yt-6)/12*Math.PI,ft=yt>5&&yt<19;d.sun.value.set(-Math.cos(at)*.6,Math.sin(at)*.8+.06,-.75).normalize(),d.sunC.value.copy(A[4]);let ut=Math.min(1,Math.max(0,(yt+6)%24/12));d.moon.value.set((t?0:.2)+.2*ut,.27+.05*Math.sin(ut*Math.PI),-1).normalize(),m.color.copy(A[4]),m.intensity=A[5];let gt=ft?new G(-Math.cos(at)*.95-.12,Math.max(.3,Math.sin(at)*.56),.6):new G(.5,.8,.5);m.position.copy(gt.multiplyScalar(70)).add(m.target.position),x.color.copy(A[6]),x.groundColor.copy(A[7]),x.intensity=A[8],s.fog.color.copy(A[3]).lerp(A[2],.5),n.toneMappingExposure=.98+.14*ot,At.strength=.2+.2*ot,At.threshold=.88-.06*ot,ie.uniforms.n.value=ot,kt.u.n.value=ot,Qt.forEach(p=>{p.material.color.copy(A[3]).lerp(A[6],.4),p.material.opacity=.1+.14*(1-Math.min(1,Math.abs(yt-6.4)/2.2))-.04*ot}),$t.forEach(p=>p.visible=ot<.6),Math.abs(yt-Yt)>.08&&(Yt=yt,n.shadowMap.needsUpdate=!0)}let ht=new G;function xt(){let A=se/ae<.95?1:0;return w[qt][A]}function Wt(A){Pt+=A;let at=1-Math.exp(-A*2.6);l.value=d.t.value=Pt;for(let p in ct)ct[p]+=((st[p]??0)-ct[p])*at;for(let[p,M,v]of C)p.emissiveIntensity=M*(.05+ct[v]*(.28+.62*ot));for(let[p,M]of bt)p.material.opacity=ct[M]*.34*ot;for(let[p,M]of Gt)p.material.opacity=ct[M]*.13*ot;if(b.forEach((p,M)=>p.intensity=ot*10*ct[["gym","cafe","farm"][M]]),dt.forEach(([p,M,v])=>{p.material.color.set("#ffd9a0").multiplyScalar(.55+1.2*ot),M.material.opacity=ot*(.42+.05*Math.sin(Pt*3+v))}),Rt.forEach(p=>p.material.opacity=p.userData.o*ct.cafe*(.12+.88*ot)),nt.forEach((p,M)=>{let v=p.userData;if(v.up+=((M<st.cows?1:0)-v.up)*at,p.visible=v.up>.02,!p.visible)return;p.scale.setScalar(v.base*v.up);let P=Math.sin(Pt*.17+v.p*2),k=mn(-.1,.35,P);v.head.rotation.z=-1.42*k+Math.sin(Pt*(k>.5?2.4:.6)+v.p)*.05,v.head.rotation.y=(1-k)*Math.sin(Pt*.3+v.p)*.35,v.tail.rotation.x=Math.sin(Pt*2.1+v.p)*(.2+.3*Math.max(0,Math.sin(Pt*.5+v.p)));let V=Pt*.03+v.p,q=v.home[0]+Math.sin(V)*.7,F=v.home[1]+Math.cos(V*1.3)*.45;p.position.set(q,Bn(q,F),F),p.rotation.y=v.home[2]+Math.sin(V*.8)*.35}),Z.forEach(p=>{let M=p.userData,v=Pt*.25+M.p,P=M.x+Math.sin(v)*.6,k=M.z+Math.sin(v*1.7)*.35;p.position.set(P,Bn(P,k),k),p.rotation.y=-v,p.children[1].position.y=.38-.2*Math.max(0,Math.sin(Pt*3+M.p*3))*(Math.sin(v*3)>0?1:0)}),Kt.forEach(p=>{let M=p.userData,v=(Pt*.055+M.p)%1;p.position.set(M.b[0]+v*v*2.6+Math.sin(Pt*.6+M.p*9)*.15*v,M.b[1]+v*4,M.b[2]-v*.4);let P=.5+v*2.4;p.scale.set(P,P,1),p.material.opacity=Math.sin(Math.min(1,v*5)*1.57)*(1-v)*.62*ct[M.g],p.material.color.copy(x.color).lerp(Ht,.35)}),$t.forEach((p,M)=>{let v=Pt*.045+M*.028,P=v*.35%1*170-85,k=Math.sin(Pt*7+M*2)*.16;p.position.set(P+M%3*2.4,21+Math.sin(v*5+M)*1.6+M*.5,-42-M*1.8),p.rotation.y=-1.57;let V=p.geometry.attributes.position;V.setY(1,.1+k),V.setY(5,.1+k),V.needsUpdate=!0,p.scale.setScalar(1.25)}),it.tick(Pt,ot),ot>.03){for(let p=0;p<ne;p++){let M=mt[p];he[p*3]=M[0]+Math.sin(Pt*.4+M[3]*3)*.9,he[p*3+1]=M[1]+Math.sin(Pt*.7+M[3])*.45,he[p*3+2]=M[2]+Math.cos(Pt*.33+M[3]*2)*.7}Et.attributes.position.needsUpdate=!0}z.material.opacity=ot*(.5+.25*Math.sin(Pt*1.4));let ft=xt();ce||(ce=new G(...ft[0]),le=new G(...ft[1]));let ut=1-Math.exp(-A*1.9);ce.lerp(ht.set(...ft[0]),ut),le.lerp(ht.set(...ft[1]),ut),Me+=($-Me)*ut,de+=(Ut-de)*at*.7,Tt+=(Xt-Tt)*at*.7;let gt=ce.distanceTo(le);r.position.set(ce.x+de*gt*.045+Math.sin(Pt*.12)*gt*.007,Math.max(ce.y-Tt*gt*.02+Me*2.2,Bn(ce.x,ce.z)+1.1),ce.z),r.lookAt(le.x,le.y+Me*.6,le.z),Ft.render(A)}let Ht=new jt("#fff"),ue=new dl,Oe=.1;function Xe(){r.aspect=se/ae,r.fov=se/ae<.7?qt==="home"?58:50:se/ae<1.2?46:40,r.setViewOffset(se,ae,0,ae*Oe,se,ae),r.updateProjectionMatrix()}return{resize(A,at,ft){se=A,ae=at,Xe(),n.setPixelRatio(ft),n.setSize(A,at,!1),Ft.setPixelRatio(ft),Ft.setSize(A,at),kt.css(A,at)},soft:(A,at)=>kt.set(A,at),frame:Wt,setHour(A){yt=A,Ot()},setState(A){Object.assign(st,A),n.shadowMap.needsUpdate=!0},setSign:Mt,thin(){I.count=Math.round(I.count*.6)},pointer(A,at){Ut=A,Xt=at},scroll(A){$=A},go(A,at){let ft=w[A]&&A!==qt;w[A]&&(qt=A),at!=null&&(Oe=at),(ft||at!=null)&&Xe()},pick(A,at){return ue.setFromCamera({x:A*2-1,y:1-at*2},r),ue.intersectObjects(H)[0]?.object.userData.id||null},where(A){let at=H.find(ut=>ut.userData.id===A),ft=at.position.clone();return ft.y+=at.userData.top/2,ft.project(r),[(ft.x+1)/2,(1-ft.y)/2]},settle(){Object.assign(ct,{home:st.home,gym:st.gym,cafe:st.cafe,farm:st.farm}),nt.forEach((at,ft)=>at.userData.up=ft<st.cows?1:0);let A=xt();ce=new G(...A[0]),le=new G(...A[1]),Me=$,n.shadowMap.needsUpdate=!0,Pt+=20},info:()=>n.info.render}}var Ua,ei,Fa,v_,Du,Bt,mn,zr,je,on,ln,gp,yp,xp,Uu,__,vp,Na,ti,Sl,wl,_p,Fu,El,La,b_,mp,S_,Da,w_,E_,T_,bp=bn(()=>{Qn();Qf();tp();ip();Nu();ap();lp();up();fp();Ua=(i,t)=>{let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},ei=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ua(e,n)*(1-a)+Ua(e+1,n)*a)*(1-o)+(Ua(e,n+1)*(1-a)+Ua(e+1,n+1)*a)*o},Fa=(i,t,e=4)=>{let n=0,s=.5;for(let r=0;r<e;r++)n+=s*ei(i,t),i=i*2.03+17,t=t*2.03+9,s*=.5;return n},v_=(i,t,e=6)=>{let n=0,s=.55,r=1;for(let a=0;a<e;a++){let o=1-Math.abs(ei(i,t)*2-1);o*=o*r,r=Math.min(1,o*1.8),n+=s*o,i=i*2.07+31,t=t*2.07+11,s*=.48}return n},Du=11,Bt=()=>(Du=Du*16807%2147483647,Du/2147483647),mn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),zr=(i,t,e,n,s,r=s)=>Math.exp(-((i-e)**2/(s*s)+(t-n)**2/(r*r))),je={x:4.5,z:-9,r:7.2},on={x:-14.5,z:2,r:7},ln={x:9.6,z:8.6,r:5.8},gp=(i,t)=>9.2*zr(i,t,6,-15,19,15)+5*zr(i,t,-30,-20,18)+7*zr(i,t,37,-14,17)+1.6*zr(i,t,-15,2,14)+1.5*zr(i,t,13,8,11)-1.5*zr(i,t,-2,12,9)+(Fa(i*.07,t*.07,3)-.45)*2.2+mn(-42,-140,t)*(6+50*v_(i*.0125+3,t*.0125+8.4))+mn(-22,-50,t)*Fa(i*.04,t*.04)*9,yp=[je,on,ln,...kr.map(i=>({x:i[0],z:i[1],r:i[2]}))];for(let i of yp)i.y=gp(i.x,i.z);xp=new Nr([[1.5,34],[1.2,24],[3.6,17.6],[6.2,15],[3,12],[-1.8,8.8],[-6.5,7.2],[-9.6,6.6],[-5.2,4.2],[-.5,.5],[2.4,-2.6],[4.5,-4.6]].map(i=>new G(i[0],0,i[1]))),Uu=xp.getSpacedPoints(150),__=cp.flatMap(i=>new Nr(i.map(t=>new G(t[0],0,t[1]))).getSpacedPoints(60)),vp=[...Uu,...__],Na=(i,t)=>{let e=99;for(let n of vp){let s=(n.x-i)**2+(n.z-t)**2;s<e&&(e=s)}return Math.sqrt(e)},ti=(i,t,e,n,s)=>Math.abs(i-e.x)<n&&Math.abs(t-e.z)<s,Sl=["#46532b","#646b38","#7f7a49","#333f21"].map(i=>new jt(i));wl=[[0,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95],[4.6,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95],[5.9,"#2c3f78","#b98094","#ffc08a","#ffb488",2.1,"#9a94c4","#3c3a28",1.15],[7.4,"#3577bf","#9cc6e4","#ffe9c6","#ffdfae",3.3,"#b2d2ee","#56603a",1.35],[12,"#1c62b4","#6db0e4","#d9eef6","#fff3dc",3.9,"#bcdcf6","#66703f",1.5],[16.2,"#2a6ab4","#90c0e2","#ffe9bf","#ffd99a",3.6,"#b2d0ec","#625c38",1.35],[17.9,"#3f4180","#cf8a86","#ffc582","#ffbd84",2.9,"#b9a6cc","#54483a",1.35],[19,"#151238","#54347a","#dc7a66","#b79aff",1.15,"#6f5fae","#1f1a24",1],[20.2,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95],[24,"#040814","#0d1a3a","#2a3d6e","#9db4ff",1.05,"#40589c","#10160f",.95]].map(i=>i.map(t=>typeof t=="string"?new jt(t):t));_p=i=>i<12?1-mn(5,6.8,i):mn(17.6,19.3,i);Fu=(i,t)=>"#"+new jt(i).multiplyScalar(t).getHexString(),El=(i,t,e,n,s)=>{for(let r=0;r<n;r++)i.fillStyle=Bt()>.5?`rgba(255,255,255,${Bt()*s})`:`rgba(0,0,0,${Bt()*s})`,i.fillRect(Bt()*t,Bt()*e,1+Bt()*2,1+Bt()*2)},La=(i,t)=>gi(256,256,(e,n,s)=>{for(let r=0;r<8;r++){let a=.86+Bt()*.24;e.fillStyle=Fu(i,a),t?e.fillRect(r*32,0,32,s):e.fillRect(0,r*32,n,32),e.strokeStyle="rgba(0,0,0,.09)";for(let o=0;o<7;o++){e.beginPath();let l=r*32+3+Bt()*26;t?(e.moveTo(l,0),e.bezierCurveTo(l+4,80,l-4,170,l,s)):(e.moveTo(0,l),e.bezierCurveTo(80,l+4,170,l-4,n,l)),e.stroke()}e.fillStyle="rgba(0,0,0,.42)",t?e.fillRect(r*32,0,2,s):e.fillRect(0,r*32,n,2)}El(e,n,s,600,.08)},1),b_=i=>gi(256,256,(t,e,n)=>{t.fillStyle=Fu(i,.55),t.fillRect(0,0,e,n);for(let s=0;s<8;s++){let r=-Bt()*30;for(;r<e;){let a=26+Bt()*34;t.fillStyle=Fu(i,.75+Bt()*.45),t.beginPath(),t.roundRect(r+2,s*32+2,a-3,28,8),t.fill(),r+=a}}El(t,e,n,2200,.14)},1),mp=i=>gi(256,256,(t,e,n)=>{t.fillStyle=i,t.fillRect(0,0,e,n);for(let s=0;s<8;s++){let r=t.createLinearGradient(s*32,0,s*32+32,0);r.addColorStop(0,"rgba(0,0,0,.45)"),r.addColorStop(.09,"rgba(255,255,255,.2)"),r.addColorStop(.16,"rgba(255,255,255,.02)"),r.addColorStop(1,"rgba(0,0,0,.1)"),t.fillStyle=r,t.fillRect(s*32,0,32,n)}El(t,e,n,500,.03)},1),S_=i=>gi(256,256,(t,e,n)=>{t.fillStyle=i,t.fillRect(0,0,e,n),El(t,e,n,3500,.045);for(let s=0;s<14;s++){let r=Bt()*e,a=Bt()*n,o=t.createRadialGradient(r,a,0,r,a,60);o.addColorStop(0,"rgba(110,80,40,.05)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},1),Da=(i,t=256,e=128,n=1)=>gi(t,e,s=>{let r=l=>Ua(l,i),a=s.createLinearGradient(0,0,0,e);a.addColorStop(0,"#ffe3a6"),a.addColorStop(.6,"#ffc06a"),a.addColorStop(1,"#a9622c"),s.fillStyle=a,s.fillRect(0,0,t,e);let o=t*(.3+r(1)*.4);if(a=s.createRadialGradient(o,e*.28,2,o,e*.28,e*.6),a.addColorStop(0,"#fffbe6"),a.addColorStop(1,"rgba(255,225,160,0)"),s.fillStyle=a,s.fillRect(0,0,t,e),s.fillStyle="#7a4a24",s.fillRect(o-1,0,2,e*.2),s.beginPath(),s.moveTo(o-14,e*.3),s.lineTo(o+14,e*.3),s.lineTo(o+7,e*.18),s.lineTo(o-7,e*.18),s.fill(),s.fillStyle="rgba(84,44,20,.75)",s.fillRect(t*r(3)*.6,e*.72,t*.3,e*.3),n)for(let l of[0,1]){let c=l?t*.78:0;a=s.createLinearGradient(c,0,c+t*.22,0);for(let h=0;h<=6;h++)a.addColorStop(h/6,h%2?"#fff1cf":"#e8c48b");s.fillStyle=a,s.fillRect(c,0,t*.22,e)}}),w_=()=>gi(512,192,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#fff0c4"),n.addColorStop(1,"#e59a48"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<3;s++){let r=56+s*56;i.fillStyle="#7a4a26",i.fillRect(0,r,t,7);for(let a=12;a<t-20;){let o=Bt();if(o<.35){i.fillStyle="#b9692a",i.beginPath(),i.ellipse(a+22,r-11,22,12,0,0,7),i.fill(),i.strokeStyle="#f3cf92",i.lineWidth=2.5;for(let l=-1;l<2;l++)i.beginPath(),i.moveTo(a+18+l*11,r-18),i.lineTo(a+25+l*11,r-6),i.stroke();a+=50}else if(o<.6){for(let l=0;l<3;l++)i.fillStyle=["#d98a3d","#c97a30","#e09a4c"][l],i.beginPath(),i.arc(a+9+l*10,r-9-l%2*7,9,0,7),i.fill();a+=42}else if(o<.8)i.fillStyle="#fff6ee",i.fillRect(a,r-24,30,24),i.fillStyle="#e88fa0",i.fillRect(a,r-28,30,8),i.fillStyle="#c62f3f",i.beginPath(),i.arc(a+15,r-31,4,0,7),i.fill(),a+=42;else{i.fillStyle="#c98038";for(let l=0;l<4;l++)i.beginPath(),i.roundRect(a+l*8,r-40+l*3,6,40-l*3,3),i.fill();a+=42}}}}),E_=()=>gi(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.36)"),t.addColorStop(.6,"rgba(255,255,255,.07)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,128,128)}),T_=()=>gi(128,128,i=>{for(let t=0;t<26;t++){let e=Bt()*7,n=Bt()*26,s=64+Math.cos(e)*n,r=64+Math.sin(e)*n,a=i.createRadialGradient(s,r,0,s,r,32);a.addColorStop(0,"rgba(255,255,255,.14)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,128,128)}})});var ws={};Zu(ws,{all:()=>Zs,call:()=>Ui,check:()=>Ya,connect:()=>qa,door:()=>Zl,get:()=>qe,join:()=>$l,login:()=>Yl,logout:()=>Ss,look:()=>Js,merge:()=>Ni,onChange:()=>Wa,onEnd:()=>ql,password:()=>$a,patch:()=>be,state:()=>Xl,viewing:()=>Di,web:()=>un,who:()=>Xa,you:()=>Ve});var Ju=i=>i&&typeof i=="object"&&!Array.isArray(i),Ni=(i,t)=>{let e=Ju(i)?{...i}:{};for(let n in t)e[n]=Ju(t[n])?Ni(e[n],t[n]):t[n];return e},un=!0,Ku=(i,t={})=>{try{return JSON.parse(localStorage.getItem(i))||t}catch{return t}},$s=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Vl=new URLSearchParams(location.search).get("f")||"",Li="";try{Li=sessionStorage.getItem("bh.view")||""}catch{}var ge=Ku("bh.web",null),vi={},Dn={},Pi={},bs=0,Va="local",Ga=0,kl=0,Bl=!1,Jr=600,zl=0,ju=()=>{},Qu=[],Gl=()=>{ge?.you.role!=="master"&&(Li="");let i=ge&&!Li?Ku("bh.w."+ge.you.id):{};vi=i.L||{},Dn=i.P||{},bs=i.rev||0},Ha=()=>ge&&!Li&&$s("bh.w."+ge.you.id,{L:vi,P:Ni(Pi,Dn),rev:bs}),Wl=()=>Qu.forEach(i=>i()),Hl=i=>{i!==Va&&(Va=i,Wl())};Gl();var qe=i=>vi[i]||{},Zs=()=>vi,Wa=i=>Qu.push(i),Xl=()=>Va,Xa=()=>ge?.you.id||"",Ve=()=>ge?Li&&ge.you.see?{...ge.you,role:"viewer",fam:ge.you.see,money:1,view:1}:ge.you:null,Di=()=>Li,Js=i=>{try{i?sessionStorage.setItem("bh.view",i):sessionStorage.removeItem("bh.view")}catch{}location.hash="",location.reload()},ql=i=>ju=i;async function Ui(i,t={}){let e=new AbortController,n=setTimeout(()=>e.abort(),4e4);try{return await(await fetch(window.HILL_API,{method:"POST",body:JSON.stringify({a:i,t:ge?.t,...t}),redirect:"follow",signal:e.signal})).json()}catch{return{err:"offline"}}finally{clearTimeout(n)}}function be(i,t){ge?.you.role==="member"&&(vi[i]=Ni(vi[i],t),Dn[i]=Ni(Dn[i],t),Ha(),Wl(),zl=Date.now(),Hl("saving"),clearTimeout(Ga),Ga=setTimeout(_i,500))}function td(){try{ge&&localStorage.removeItem("bh.w."+ge.you.id),localStorage.removeItem("bh.web")}catch{}ge=null,vi={},Dn={},Pi={},bs=0,clearTimeout(Ga),clearTimeout(kl)}async function _i(){if(Bl||!ge)return;Bl=!0,clearTimeout(kl);let i=ge;Pi=Dn,Dn={};let t=await Ui("sync",{since:bs,f:ge.you.fam?.id||"",...Li?{view:Li}:{},...Object.keys(Pi).length?{p:Pi}:{}});if(Bl=!1,ge===i){if(t.ok&&(t.you.fam?.id||"")!==(ge.you.fam?.id||"")){ge.you=t.you,$s("bh.web",ge);try{localStorage.removeItem("bh.w."+ge.you.id)}catch{}location.reload();return}if(t.ok){let e=Object.keys(t.docs);for(let n of e)vi[n]=Dn[n]?Ni(t.docs[n],Dn[n]):t.docs[n];if(e.length&&(zl=Date.now()),JSON.stringify(t.you)!==JSON.stringify(ge.you)){let n=ge.you.money;if(ge.you=t.you,$s("bh.web",ge),!t.you.money)for(let s in vi)/^(money-|wealth|review-)/.test(s)&&delete vi[s];if(e.push(1),!n&&t.you.money)return bs=0,Pi={},Ha(),_i()}bs=t.rev,Pi={},Jr=600,Ha(),e.length&&Wl(),Hl(Object.keys(Dn).length?"saving":"synced")}else{if(["bad","readonly","full"].includes(t.err)||(Dn=Ni(Pi,Dn)),Pi={},Ha(),["signin","off","must"].includes(t.err)){let e=t.err;e!=="must"&&td(),ju(e);return}Jr=Math.min(Jr*2,6e4),Hl(t.err==="full"?"full":"retry")}Object.keys(Dn).length?Ga=setTimeout(_i,Jr):document.hidden||(kl=setTimeout(_i,Va==="retry"?Jr:Date.now()-zl<9e4?6e3:15e3))}}document.addEventListener("visibilitychange",()=>{!document.hidden&&ge&&_i()});addEventListener("online",()=>ge&&_i());async function qa(){return ge?ge.you.must?{mode:"must"}:(Li||ge.you.role!=="master"&&ge.you.fam)&&(bs?_i():await _i(),!ge)?{mode:"out"}:{mode:"in"}:{mode:"out"}}async function Yl(i,t){let e=await Ui("login",{n:i,p:t,c:Vl,t:void 0});return e.t&&(ge={t:e.t,you:e.you},Gl(),$s("bh.web",ge)),e}async function $l(i,t,e){let n=await Ui("join",{n:i,p:t,f:e,c:Vl,t:void 0});return n.t&&(ge={t:n.t,you:n.you},Gl(),$s("bh.web",ge)),n}var Zl=()=>Ui("door",{c:Vl,t:void 0}),Ya=()=>_i();async function $a(i,t){let e=await Ui("password",{old:i,p:t});return e.ok&&(ge.you=e.you,$s("bh.web",ge)),e}async function Ss(){Object.keys(Dn).length&&await _i(),Ui("logout"),td()}var xe=i=>document.getElementById(i),y=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)t[s]!=null&&(s.includes("-")?n.setAttribute(s,t[s]):n[s]=t[s]);return n.append(...e.flat(1/0).filter(s=>s!=null&&s!==!1&&s!=="")),n},$n=i=>String(i).padStart(2,"0"),Zt=(i=new Date)=>i.getFullYear()+"-"+$n(i.getMonth()+1)+"-"+$n(i.getDate()),ns=i=>new Date(+i.slice(0,4),i.slice(5,7)-1,+(i.slice(8)||1),12),Sn=(i,t)=>{let e=ns(i);return e.setDate(e.getDate()+t),Zt(e)},ri=(i,t)=>Zt(new Date(+i.slice(0,4),i.slice(5,7)-1+t,1,12)).slice(0,7),Qe=(i,t=Zt())=>Math.round((ns(i)-ns(t))/864e5),cn=(i,t)=>ns(i).toLocaleDateString("en-IN",t),Hn=(i,t={month:"long",year:"numeric"})=>cn(i+"-01",t),Ke=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),Ge=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),wn=i=>Math.round(i*100)/100,fe=(i,t=e=>e)=>i.reduce((e,n)=>e+(+t(n)||0),0),Jt=i=>(i<0?"\u2212\u20B9":"\u20B9")+Math.abs(wn(i)).toLocaleString("en-IN"),dn=i=>{let t=Math.abs(i),e=i<0?"\u2212\u20B9":"\u20B9";return t>=1e7?e+(t/1e7).toFixed(t>=1e8?1:2)+" crore":t>=1e5?e+(t/1e5).toFixed(t>=1e6?1:2)+" lakh":Jt(Math.round(i))},fn=i=>Object.entries(i||{}).filter(([,t])=>t&&typeof t=="object"&&!t.del).map(([t,e])=>({...e,id:t})),Es=i=>{let t=Math.floor(i)%24,e=Math.floor((i-Math.floor(i))*60+.01);return(t%12||12)+(e?":"+$n(e):"")+(t<12?" am":" pm")},Kr=i=>+i.slice(0,2)+ +i.slice(3)/60,Ts=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5;return e-Math.floor(e)},yn=()=>innerWidth<820,Fi=matchMedia("(prefers-reduced-motion:reduce)").matches,Se={isaac:"Isaac",jenny:"Jenny",both:"Both",ours:"Ours"},is=()=>[["isaac",Se.isaac],["jenny",Se.jenny]],nn=(i,t)=>y("i",{className:"face "+i+(t?" s":""),title:Se[i]||i,textContent:i==="both"||i==="ours"?"":(Se[i]||i)[0].toUpperCase()}),Ae=i=>y("p",{className:"soft none",textContent:i}),te=(i,t,e="")=>y("button",{type:"button",className:"btn "+e,textContent:i,onclick:t}),oe=(i,t,...e)=>{let n=typeof i=="string"?y("div",{className:"head"},y("h2",{textContent:i})):i;return y("section",{className:"pane "+t},n,...e)},_e=(i,...t)=>y("div",{className:"head"},y("h2",{textContent:i}),y("div",{className:"acts"},...t)),ai=(i,t)=>y("div",{className:"bar"+(t?" "+t:"")},y("i",{style:`width:${Ge(i)*100}%`})),oi=(i,t,e,n)=>y("div",{className:"seg",role:"group","aria-label":n},...i.map(([s,r])=>y("button",{type:"button","aria-pressed":s===t,onclick:()=>e(s)},r)));function En(i,t){let e=xe("sheet");e.replaceChildren(y("div",{className:"grab"}),y("div",{className:"head"},y("h2",{textContent:i}),y("button",{type:"button",className:"x",textContent:"\u2715","aria-label":"Close",onclick:n})),t(n)),e.open||e.showModal();function n(){e.close()}return n}function Ce(i,t,e,n){En(i,s=>{let r=y("form",{className:"fields"}),a={};for(let[o,l,c,h,d]of t){let f=c==="select"?y("select",{},...d.map(([m,x])=>y("option",{value:m,textContent:x}))):c==="area"?y("textarea",{rows:3,maxLength:600}):y("input",{type:c,...c==="number"?{step:"any",min:d?.min??"0",inputMode:"decimal"}:{},...c==="text"?{maxLength:80}:{},required:!d?.optional,placeholder:d?.ph||""});f.value=h??(c==="select"?d[0]?.[0]:""),a[o]=f,r.append(y("label",{className:d?.half?"half":""},l,f))}return r.append(y("div",{className:"end"},...(n||[]).map(([o,l])=>te(o,()=>{s(),l()},"quiet")),y("button",{className:"btn",textContent:"Save"}))),r.onsubmit=o=>{o.preventDefault();let l={};for(let c in a)l[c]=a[c].type==="number"?a[c].value===""?0:+a[c].value:a[c].value.trim();s(),e(l)},r})}var ed=0;function Re(i,t){let e=xe("toast");e.replaceChildren(i,...t?[y("button",{textContent:"Undo",onclick:()=>{t(),e.classList.remove("on")}})]:[]),e.classList.add("on"),clearTimeout(ed),ed=setTimeout(()=>e.classList.remove("on"),t?6e3:2600)}function Ks(i){let t=Math.min(devicePixelRatio||1,2),e=i.getBoundingClientRect(),n=Math.max(10,i.offsetWidth),s=Math.max(10,i.offsetHeight);(i.width!==Math.round(n*t)||i.height!==Math.round(s*t))&&(i.width=Math.round(n*t),i.height=Math.round(s*t));let r=i.getContext("2d");return r.setTransform(t,0,0,t,0,0),r.clearRect(0,0,n,s),[r,n,s,t]}var Za={isaac:["Morning walk","Workout","Read 10 pages","Follow-up calls","Sleep by 11"],jenny:["Morning walk","Workout","Read 10 pages","Sleep by 11"]};function nd(i){let t=Za[i()]||Za.isaac,e=()=>Ni({habits:Object.fromEntries((Ve()?.name!=="Isaac"?Za.jenny:Za[i()]||t).map((U,H)=>["h"+H,{n:U,o:H}]))},qe("me/meta")),n=(U=Zt())=>qe("me/day-"+U),s=U=>be("me/day-"+Zt(),U),r=()=>fn(e().habits).sort((U,H)=>U.o-H.o),a=()=>{let U=r(),H=n();return U.length?U.filter(j=>H.done?.[j.id]).length/U.length:0},o=U=>{let H=0,j=n().done?.[U]?0:1;for(;n(Sn(Zt(),-j)).done?.[U];)H++,j++;return H},l=!1,c={},h=(U,H)=>{clearTimeout(c[U]),c[U]=setTimeout(H,400)},d=y("canvas",{id:"bottle",role:"img","aria-label":"Water bottle, tap to drink a glass",onclick:()=>m(1)}),f={to:0,v:0,slosh:0,b:Array.from({length:16},(U,H)=>[Ts(H,1),Ts(H,2),Ts(H,3)])},m=U=>{s({water:Ge((n().water||0)+U,0,16)}),f.slosh=1};function x(U){if(!d.isConnected)return;let[H,j,et]=Ks(d),nt=j/2,W=et-14,rt=52,Z=Math.min(56,j*.22);f.v+=(f.to-f.v)*.06,f.slosh*=.965;let St=()=>{H.beginPath(),H.moveTo(nt-19,rt-22),H.lineTo(nt-19,rt),H.bezierCurveTo(nt-19,rt+24,nt-Z,rt+22,nt-Z,rt+56),H.lineTo(nt-Z,W-20),H.quadraticCurveTo(nt-Z,W,nt-Z+20,W),H.lineTo(nt+Z-20,W),H.quadraticCurveTo(nt+Z,W,nt+Z,W-20),H.lineTo(nt+Z,rt+56),H.bezierCurveTo(nt+Z,rt+22,nt+19,rt+24,nt+19,rt),H.lineTo(nt+19,rt-22),H.closePath()},_t=H.createRadialGradient(nt,W+3,4,nt,W+3,Z*1.9);_t.addColorStop(0,"#04203a70"),_t.addColorStop(.5,"#8fb6ca24"),_t.addColorStop(1,"#0000"),H.save(),H.translate(0,(W+3)*.86),H.scale(1,.14),H.fillStyle=_t,H.beginPath(),H.arc(nt,W+3,Z*1.9,0,7),H.fill(),H.restore(),H.save(),St(),H.clip(),_t=H.createLinearGradient(nt-Z,0,nt+Z,0),[[0,"#ffffff66"],[.16,"#cfe9ff22"],[.5,"#ffffff10"],[.84,"#9fc8e622"],[1,"#ffffff55"]].forEach(it=>_t.addColorStop(...it)),H.fillStyle=_t,H.fillRect(0,0,j,et);let Mt=W-(W-rt-14)*f.v,Rt=U/1e3,Kt=(f.v>.01?1.6:0)+f.slosh*9;if(f.v>.005){for(let it=0;it<2;it++){H.beginPath(),H.moveTo(nt-Z,W);for(let dt=nt-Z;dt<=nt+Z;dt+=3)H.lineTo(dt,Mt-(it?0:4)+Math.sin(dt*.05+Rt*(it?2.4:-1.9)+it)*Kt);H.lineTo(nt+Z,W),_t=H.createLinearGradient(0,Mt,0,W),_t.addColorStop(0,it?"#c3dce8e0":"#eaf5fa80"),_t.addColorStop(.4,"#6f9db5d0"),_t.addColorStop(1,"#2f566be0"),H.fillStyle=_t,H.fill()}for(let it of f.b){let dt=(Rt*(.05+it[1]*.09)+it[2])%1,Lt=W-dt*(W-Mt);H.fillStyle=`rgba(255,255,255,${.5*(1-dt)})`,H.beginPath(),H.arc(nt+(it[0]-.5)*Z*1.7+Math.sin(Rt*2+it[2]*9)*2,Lt,1+it[1]*2.1,0,7),H.fill()}}H.fillStyle="#ffffff70",H.beginPath(),H.roundRect(nt-Z+9,rt+58,7,W-rt-96,4),H.fill(),H.fillStyle="#ffffff30",H.beginPath(),H.roundRect(nt+Z-12,rt+62,4,W-rt-90,2),H.fill(),H.restore(),St(),H.strokeStyle="#ffffff8c",H.lineWidth=2,H.stroke(),H.strokeStyle="#4f7694aa",H.lineWidth=.9,H.stroke();for(let it=1;it<8;it++){let dt=W-(W-rt-14)*it/8;H.fillStyle="#ffffffb0",H.fillRect(nt+Z-20,dt,it%4?7:12,1.4)}_t=H.createLinearGradient(nt-24,0,nt+24,0),[[0,"#1c2024"],[.3,"#5a626a"],[.55,"#31373d"],[1,"#14171a"]].forEach(it=>_t.addColorStop(...it)),H.fillStyle=_t,H.beginPath(),H.roundRect(nt-23,rt-46,46,27,6),H.fill()}let b=y("canvas",{id:"moonC",width:360,height:360,role:"img","aria-label":"Moon that fills with hours slept"}),g=360,u=null,I=null;function R(U){if(I===U)return;if(I=U,!u){u=new Float32Array(g*g);let rt=(Mt,Rt)=>{let Kt=Math.sin(Mt*127.1+Rt*311.7)*43758.5;return Kt-Math.floor(Kt)},Z=(Mt,Rt)=>{let Kt=Math.floor(Mt),it=Math.floor(Rt),dt=Mt-Kt,Lt=Rt-it,bt=dt*dt*(3-2*dt),Gt=Lt*Lt*(3-2*Lt);return(rt(Kt,it)*(1-bt)+rt(Kt+1,it)*bt)*(1-Gt)+(rt(Kt,it+1)*(1-bt)+rt(Kt+1,it+1)*bt)*Gt},St=(Mt,Rt)=>Z(Mt,Rt)*.5+Z(Mt*2.1,Rt*2.1)*.25+Z(Mt*4.3,Rt*4.3)*.14+Z(Mt*9,Rt*9)*.08+Z(Mt*19,Rt*19)*.05,_t=Array.from({length:90},(Mt,Rt)=>[Ts(Rt,21)*2-1,Ts(Rt,22)*2-1,.02+Math.pow(Ts(Rt,23),3)*.09]);for(let Mt=0;Mt<g;Mt++)for(let Rt=0;Rt<g;Rt++){let Kt=(Rt/g*2-1)*1.06,it=(Mt/g*2-1)*1.06;if(Kt*Kt+it*it>1)continue;let dt=.98-.62*Ge((St(Kt*1.7+5,it*1.7+9)-.46)*4.6)+(St(Kt*7,it*7)-.5)*.4;for(let[Lt,bt,Gt]of _t){let $t=Math.hypot(Kt-Lt,it-bt)/Gt;$t<1.25&&(dt+=$t<.8?-.07*(1-$t*$t*.6):Math.sin(($t-.8)/.45*3.14)*.1)}u[Mt*g+Rt]=dt}}let H=b.getContext("2d"),j=H.createImageData(g,g),et=(1-Ge(U/8))*Math.PI,nt=Math.sin(et),W=Math.cos(et);for(let rt=0;rt<g;rt++)for(let Z=0;Z<g;Z++){let St=(Z/g*2-1)*1.06,_t=(rt/g*2-1)*1.06,Mt=St*St+_t*_t;if(Mt>1)continue;let Rt=Math.sqrt(1-Mt),Kt=Math.pow(Ge((St*nt+Rt*W)*1.5+.04),.7)*(.72+.28*Rt),it=(rt*g+Z)*4,dt=u[rt*g+Z]*(Kt*.95+.055);j.data[it]=Ge(dt)*255,j.data[it+1]=Ge(dt*.965+.008)*255,j.data[it+2]=Ge(dt*.88+.035)*255,j.data[it+3]=Ge((1-Math.sqrt(Mt))*90)*255}H.putImageData(j,0,0),b.style.filter=`drop-shadow(0 0 ${8+Ge(U/8)*26}px rgba(225,225,255,${.15+Ge(U/8)*.55}))`}let E=y("input",{type:"range",min:0,max:12,step:.5,"aria-label":"Hours slept",oninput:U=>{R(+U.target.value),L.textContent=U.target.value+" h",h("sl",()=>s({sleep:+E.value}))}}),L=y("div",{className:"num m",style:"text-align:center"}),O=(U,H)=>y("div",{className:"week",style:H?`--wc:${H}`:""},[6,5,4,3,2,1,0].map(j=>{let et=Sn(Zt(),-j),[nt,W]=U(n(et));return y("div",{title:W},y("u",{style:`--h:${Ge(nt)*100}%`}),ns(et).toLocaleDateString("en-IN",{weekday:"narrow"}))})),D=[["Breakfast","radial-gradient(#ffe9a6,#e2a32c)","Idli, chutney, coffee"],["Lunch","radial-gradient(#f2a03a,#b34a12)","Rice, dal, sabzi"],["Snack","radial-gradient(#9ccf6a,#3e7a2c)","Fruit, nuts"],["Dinner","radial-gradient(#d9583a,#7d1d14)","Roti, paneer"]],T=["Walk","Strength","Run","Yoga","Cycling","Sport"],C=U=>fe(fn(U.move),H=>H.m);function S(){let U=n(),H=r(),j=U.sleep||0,et=U.water||0;f.to=Ge(et/8),E.value=j,L.textContent=j?j+" h":"Drag to fill the moon",R(j);let nt=fn(U.move);return[y("section",{className:"pane w8"},_e("Habits light the cottage",te(l?"Done":"Edit",()=>{l=!l,be("me/meta",{})},"quiet sm"),te("Add",()=>Ce("New habit",[["n","Habit","text"]],W=>be("me/meta",{habits:{[Ke()]:{n:W.n,o:Date.now()}}})),"sm")),y("div",{className:"homes"},H.map(W=>{let rt=!!U.done?.[W.id],Z=o(W.id);return y("div",{className:"hw"},y("button",{className:"home","aria-pressed":rt,onclick:()=>s({done:{[W.id]:!rt}})},y("strong",{textContent:W.n}),y("small",{textContent:Z?Z+(Z>1?" days":" day"):"Not yet"}),y("i",{},[4,3,2,1,0].map(St=>y("b",{className:n(Sn(Zt(),-St)).done?.[W.id]?"y":""})))),l&&y("button",{className:"x",textContent:"\u2715","aria-label":"Remove "+W.n,onclick:()=>{be("me/meta",{habits:{[W.id]:{del:1}}}),Re("Habit removed",()=>be("me/meta",{habits:{[W.id]:{del:0,n:W.n,o:W.o}}}))}}))}))),y("section",{className:"pane"},_e("Water",y("span",{className:"soft",textContent:et+" of 8 glasses"})),d,y("div",{className:"form"},te("Take one back",()=>m(-1),"quiet"),te("Drink a glass",()=>m(1)))),y("section",{className:"pane"},_e("Gym",y("span",{className:"soft",textContent:C(U)+" min today"})),y("div",{className:"pills"},T.map(W=>te(W,()=>Ce(W,[["m","Minutes","number","",{min:"1"}],["x","What you did","text","",{optional:1,ph:"Squats, 3 sets of 10"}]],rt=>s({move:{[Ke()]:{k:W,m:rt.m,x:rt.x}}})),"quiet sm"))),nt.map(W=>y("div",{className:"row"},y("span",{className:"t"},W.k,y("small",{textContent:W.x})),y("b",{textContent:W.m+" min"}),y("button",{className:"x",textContent:"\u2715","aria-label":"Remove "+W.k,onclick:()=>s({move:{[W.id]:{del:1}}})}))),O(W=>[C(W)/45,C(W)+" min"],"linear-gradient(#ffd257,#e2703a)"),y("div",{className:"stack",style:"margin-top:14px"},y("label",{},"Steps today, goal 8,000",y("input",{type:"number",min:0,inputMode:"numeric",value:U.steps||"",onchange:W=>s({steps:W.target.value})}))),ai((+U.steps||0)/8e3)),y("section",{className:"pane night"},_e("Sleep",y("span",{className:"soft",textContent:j?j>=8?"Fully rested":j>=7?"Well rested":8-j+" h short of 8":""})),b,L,E,O(W=>[(W.sleep||0)/8,(W.sleep||0)+" h"])),y("section",{className:"pane"},_e("Journal",y("span",{className:"soft",textContent:"Private in the app"})),y("textarea",{rows:9,"aria-label":"Journal",placeholder:"How did today feel?",value:U.note||"",onchange:W=>s({note:W.target.value}),oninput:W=>{let rt=W.target.value,Z="me/day-"+Zt();h("n",()=>be(Z,{note:rt}))}})),y("section",{className:"pane w12"},_e("Food"),y("div",{className:"duo"},y("div",{className:"thali"},D.map(([W,rt],Z)=>y("button",{className:"bowl","aria-pressed":!!U.meals?.[W],style:`--food:${rt};left:${Z%2?53:10}%;top:${Z>1?53:10}%`,onclick:()=>s({meals:{[W]:!U.meals?.[W]}})},y("span",{textContent:W})))),y("div",{className:"stack"},D.map(([W,,rt])=>y("label",{},W,y("input",{placeholder:rt,maxLength:120,value:typeof U.meals?.[W]=="string"?U.meals[W]:"",onchange:Z=>s({meals:{[W]:Z.target.value.trim()||!1}})}))))))]}return{page:S,share:a,habits:r,day:n,drawBottle:x,moved:()=>C(n())>0,still(){f.v=f.to,x(0)}}}var Wp=[[/swiggy|zomato|restaurant|cafe|hotel|eatclub|domino|starbucks/i,"Food & Dining"],[/bigbasket|blinkit|zepto|instamart|dmart|grocer|supermarket/i,"Groceries"],[/uber|ola\b|olacabs|rapido|metro|petrol|fuel|fastag|hpcl|bpcl|iocl/i,"Transport"],[/irctc|indigo|air india|makemytrip|oyo/i,"Travel"],[/\brent\b/i,"Rent"],[/society|maintenance/i,"Home"],[/bescom|electric|airtel|jio|recharge|broadband|\bgas\b|water bill|vodafone/i,"Bills & Utilities"],[/amazon|flipkart|myntra|ajio|nykaa|meesho/i,"Shopping"],[/pharma|apollo|hospital|clinic|medical|1mg/i,"Health"],[/netflix|spotify|bookmyshow|hotstar|prime video/i,"Entertainment"],[/zerodha|groww|upstox|mutual|\bsip\b/i,"Investments"],[/\bemi\b|loan|bajaj fin/i,"EMI"]];function Xp(i){let t=[],e=[""],n=!1;for(let s=0;s<i.length;s++){let r=i[s];n?r==='"'?i[s+1]==='"'?(e[e.length-1]+='"',s++):n=!1:e[e.length-1]+=r:r==='"'?n=!0:r===","?e.push(""):r===`
`?(t.push(e),e=[""]):r!=="\r"&&(e[e.length-1]+=r)}return t.push(e),t.map(s=>s.map(r=>r.trim()))}var qp="jan feb mar apr may jun jul aug sep oct nov dec".split(" ");function Yp(i){let t;if(t=i.match(/^(\d{4})-(\d\d?)-(\d\d?)/))return t[1]+"-"+$n(t[2])+"-"+$n(t[3]);if(t=i.match(/^(\d\d?)[\/\-. ](\d\d?|[a-z]{3,})[\/\-., ]+(\d{4}|\d\d)\b/i)){let e=isNaN(t[2])?qp.indexOf(t[2].slice(0,3).toLowerCase())+1:+t[2];return e<1||e>12||+t[1]<1||+t[1]>31?null:(t[3].length===2?"20":"")+t[3]+"-"+$n(e)+"-"+$n(t[1])}return null}var Jl=i=>{let t=parseFloat(String(i||"").replace(/[₹,\s]|inr|rs\.?/gi,""));return isFinite(t)?t:0};function id(i){let t=-1,e;for(let a=0;a<Math.min(i.length,60);a++){let o=i[a].map(c=>c.toLowerCase()),l=c=>o.findIndex(h=>c.test(h));if(e={d:l(/date/),n:l(/narration|description|particular|remark|details/),o:l(/withdraw|debit(?!.*credit)|\bdr\b(?!.*cr)|paid out/),i:l(/deposit|^credit|credit am|\bcr\b(?!.*dr)|paid in/),a:l(/amount/),t:l(/^type|dr ?\/ ?cr|cr ?\/ ?dr|debit ?\/ ?credit|transaction type/)},e.d>=0&&e.n>=0&&(e.o>=0&&e.i>=0||e.a>=0)){t=a;break}}if(t<0)return null;let n=e.o>=0&&e.i>=0&&e.o!==e.i,s=[],r={};for(let a of i.slice(t+1)){let o=Yp(a[e.d]||"");if(!o)continue;let l,c;if(n){let x=Jl(a[e.o]),b=Jl(a[e.i]);l=x||b,c=x?"out":"in"}else{l=Jl(a[e.a]);let x=e.t>=0?a[e.t]:a[e.a];if(c=/cr|credit/i.test(x)?"in":/dr|debit/i.test(x)||l<0||e.t>=0?"out":null,!c)return{unclear:!0}}if(l=Math.abs(l),!l)continue;let h=(a[e.n]||"").replace(/\d{9,}/g,"").replace(/\s+/g," ").slice(0,80),d=[o,c,l,a[e.n]].join("|");r[d]=(r[d]||0)+1,d+="|"+r[d];let f=5381,m=52711;for(let x=0;x<d.length;x++)f=Math.imul(f,33)^d.charCodeAt(x),m=Math.imul(m,31)+d.charCodeAt(x)|0;s.push({id:"b"+(f>>>0).toString(36)+(m>>>0).toString(36),d:o,t:c,a:l,n:h,c:c==="in"?/salary|payroll/i.test(h)?"Salary":"Other":(Wp.find(x=>x[0].test(h))||[0,"Other"])[1]})}return{list:s}}var $p=()=>window.XLSX?Promise.resolve(window.XLSX):new Promise((i,t)=>document.head.append(y("script",{src:"https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",onload:()=>i(window.XLSX),onerror:t})));function Zp(i,t){let e=u=>{let I=t.Sheets[u];return I?i.utils.sheet_to_json(I,{defval:null}).filter(R=>!R["Deleted At"]):[]};if(!t.Sheets.Transactions||!t.Sheets["Wallets and credit"])return null;let n=u=>wn(+u||0),s=u=>u instanceof Date?u.toISOString().slice(0,10):String(u||"").slice(0,10),r=u=>"d"+u,a=u=>u==="jenifa"?"jenny":"isaac",o={},l={wallets:{},loans:{},people:{},bills:{},assets:{},budgets:{}},c={},h=new Set;e("Transactions").forEach(u=>{let I=n(u["Amount (INR)"]),R=s(u["Occurred On"]),E=u["Wallet Id"],L=u["Counterpart Wallet Id"];if(!I||!/^\d{4}-\d\d-\d\d$/.test(R))return;let O;if(u.Type==="transfer"){let D=u["Transfer Group Id"];if(D){if(h.has(D))return;h.add(D)}let T=u["Transfer Direction"]!=="in",C=T?E:L,S=T?L:E;O={d:R,t:"tr",a:I,c:"Transfer",n:u.Note||""},C&&(O.w=r(C),c[C]=(c[C]||0)-I),S&&(O.w2=r(S),c[S]=(c[S]||0)+I)}else{let D=u.Type==="income";O={d:R,t:D?"in":"out",a:I,c:u["Category name"]||"Other",f:"ours",n:[u["Subcategory name"],u.Note].filter(Boolean).join(", ").slice(0,120)},E&&(O.w=r(E),c[E]=(c[E]||0)+(D?I:-I))}O.by=a(u["Created By"]),(o[R.slice(0,7)]??={})[r(u.Id)]=O}),e("Wallets and credit").forEach((u,I)=>l.wallets[r(u.Id)]={n:u.Name,k:u.Kind,own:"ours",open:n(n(u["Balance (INR)"])-(c[u.Id]||0)),lim:n(u["Credit Limit (INR)"]),o:I}),e("Loans").forEach(u=>l.loans[r(u.Id)]={n:u.Name,k:u["Loan Kind"]||"loan",p:n(u["Principal (INR)"]),o:n(u["Outstanding (INR)"]),emi:n(u["Emi (INR)"]),r:+u["Interest Rate"]||0,end:s(u["End On"]),due:Math.min(28,+s(u["Start On"]).slice(8)||5)}),e("Lent and borrowed").forEach(u=>l.people[r(u.Id)]={dir:u.Direction,n:u["Person name"]||"Someone",a:n(u["Amount (INR)"]),s:n(u["Settled (INR)"]),due:s(u["Due On"]),d:s(u["Occurred On"])}),e("Recurring commitments").forEach(u=>l.bills[r(u.Id)]={n:u.Name,a:n(u["Amount (INR)"]),d:s(u["Next Due On"]),f:u.Cadence,c:u["Category name"]||"Bills & Utilities",w:u["Wallet Id"]?r(u["Wallet Id"]):"",by:a(u["Created By"]),off:u["Is Active"]===!1}),e("Assets").forEach(u=>{let I=n(u["Invested (INR)"]),R=+u.Quantity||0;l.assets[r(u.Id)]={n:u.Name,k:u.Kind,i:I,v:u["Manual Value (INR)"]!=null?n(u["Manual Value (INR)"]):u["Last Price (INR)"]!=null?n(R*u["Last Price (INR)"]):I}});let d=e("Budgets"),f=d.map(u=>s(u.Month)).sort().at(-1),m={},x={};d.filter(u=>s(u.Month)===f).forEach(u=>{let I=u["Category name"],R=u["Subcategory Id"]?x:m;I&&(R[I]=(R[I]||0)+n(u["Limit (INR)"]))});for(let u of new Set([...Object.keys(m),...Object.keys(x)]))l.budgets[u]=x[u]||m[u];let b=fe(Object.values(o),u=>Object.keys(u).length),g=u=>Object.keys(l[u]).length;return{months:o,w:l,text:`Finance Diary found: ${b} entries, ${g("wallets")} wallets, ${g("loans")} loans, ${g("people")} lent or borrowed, ${g("bills")} bills, ${g("assets")} investments.`}}async function sd(i,t,e){let n;try{if(/\.xlsx?$/i.test(i.name)){let r=await $p(),a=r.read(await i.arrayBuffer()),o=Zp(r,a);if(o)return{text:o.text,label:"Bring it all in",done:"Your Finance Diary is in",month:Object.keys(o.months).sort().at(-1),go(){for(let l of Object.keys(o.months).sort())t.patch("money-"+l,{e:o.months[l]});t.patch("wealth",o.w)}};for(let l of a.SheetNames)if(n=id(r.utils.sheet_to_json(a.Sheets[l],{header:1,raw:!1,defval:"",dateNF:"yyyy-mm-dd"}).map(c=>c.map(h=>String(h).trim()))),n)break}else n=id(Xp(await i.text()))}catch{return{text:"This file could not be opened. If it has a password, save a copy without one and try again."}}if(!n)return{text:"No date, description and amount columns found. Use the CSV or Excel statement, not a PDF."};if(n.unclear)return{text:"This file doesn\u2019t say which rows are spending and which are income, so nothing was added."};let s=n.list.filter(r=>!t.get("money-"+r.d.slice(0,7)).e?.[r.id]);return s.length?{text:`${s.length} new entries: ${Jt(fe(s.filter(r=>r.t==="out"),r=>r.a))} spent, ${Jt(fe(s.filter(r=>r.t==="in"),r=>r.a))} received.`,label:`Add ${s.length} entries`,done:`Added ${s.length} entries`,month:s.map(r=>r.d).sort().at(-1).slice(0,7),go(){let r={};s.forEach(({id:a,...o})=>(r[o.d.slice(0,7)]??={})[a]={...o,by:e,f:"ours"});for(let a in r)t.patch("money-"+a,{e:r[a]})}}:{text:"Everything in this file is already here."}}var Qs=[["Groceries","\u{1F6D2}"],["Food & Dining","\u{1F37D}\uFE0F"],["Transport","\u{1F6FA}"],["Rent","\u{1F511}"],["Home","\u{1F6CB}\uFE0F"],["Bills & Utilities","\u{1F4A1}"],["Shopping","\u{1F6CD}\uFE0F"],["Health","\u{1FA7A}"],["Personal","\u{1F9F4}"],["Entertainment","\u{1F3AC}"],["Travel","\u{1F9F3}"],["Education","\u{1F4DA}"],["Gifts & Donations","\u{1F381}"],["EMI","\u{1F3E6}"],["Investments","\u{1F4C8}"],["Other","\u{1F4E6}"]],jr=[["Salary","\u{1F4BC}"],["Incentive","\u{1F3C6}"],["Business","\u{1F3EA}"],["Freelance","\u{1F4BB}"],["Interest","\u{1FA99}"],["Investments","\u{1F4C8}"],["Gifts","\u{1F381}"],["Refund","\u21A9\uFE0F"],["Other","\u{1F4E6}"]],rd={Groceries:"M3 5h2l2 10h10l2-7H6M9 19h.01M16 19h.01","Food & Dining":"M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-2 2-3 5-3 8h3zM17 11v10",Transport:"M5 16V8l2-3h10l2 3v8zM5 11h14M8 16v3M16 16v3",Rent:"M14 10a4 4 0 10-4 4l1 1h2v2h2v2h3v-3z",Home:"M4 11l8-7 8 7M6 10v10h12V10","Bills & Utilities":"M13 3L6 13h5l-1 8 7-10h-5z",Shopping:"M6 8h12l1 12H5zM9 8a3 3 0 016 0",Health:"M12 20s-7-4.500-7-10a4 4 0 017-2.500A4 4 0 0119 10c0 5.500-7 10-7 10z",Personal:"M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c1-4 4-5 7-5s6 1 7 5",Entertainment:"M4 6h16v12H4zM10 9.500v5l4-2.500z",Travel:"M3 13l18-7-5 14-4-6zM12 14l9-8",Education:"M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5","Gifts & Donations":"M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-5 0-5-5-2-5 2 0 2 5 2 5s0-5 2-5c3 0 3 5-2 5",EMI:"M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 20h16",Investments:"M4 18l5-6 4 3 7-9M15 6h5v5",Other:"M5 12h.01M12 12h.01M19 12h.01",Salary:"M4 8h16v11H4zM9 8V5h6v3M4 13h16",Incentive:"M7 4h10v5a5 5 0 01-10 0zM12 14v4M8 20h8M7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4",Business:"M4 10l1-5h14l1 5M5 10v10h14V10M9 20v-6h6v6",Freelance:"M5 6h14v9H5zM3 19h18",Interest:"M12 20a8 8 0 100-16 8 8 0 000 16zM9 8h6M9 11h6M10 8c5 0 5 5 0 5l4 4",Gifts:"M4 9h16v4H4zM6 13v7h12v-7M12 9v11",Refund:"M9 7L4 12l5 5M4 12h10a5 5 0 010 7",Transfer:"M4 8h14l-3-3M20 16H6l3 3"},js=i=>{let t=y("span",{className:"ic"});return t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${rd[i]||rd.Other}"/></svg>`,t},s1=Object.fromEntries([...jr,...Qs]),Jp=new Set(["Groceries","Transport","Rent","Home","Bills & Utilities","Health","Education","EMI"]),Kp=new Set(["Investments"]),jp={weekly:0,monthly:1,quarterly:3,yearly:12},Qp=[["monthly","Every month"],["weekly","Every week"],["quarterly","Every 3 months"],["yearly","Every year"]],ad={weekly:52/12,monthly:1,quarterly:1/3,yearly:1/12},od=(i,t)=>{if(t==="weekly")return Sn(i,7);let e=ri(i.slice(0,7),jp[t]),n=new Date(+e.slice(0,4),+e.slice(5),0).getDate();return e+"-"+$n(Math.min(+i.slice(8),n))};function ld({who:i,you:t,go:e,draw:n,sign:s,dream:r,DREAM:a}){let o=()=>qe("wealth"),l=p=>fn(o()[p]),c=(p,M,v)=>be("wealth",{[p]:{[M]:v}}),h=(p,M)=>{c(p,M.id,{del:1}),Re("Deleted",()=>c(p,M.id,{del:0}))},d=p=>fn(qe("money-"+p).e).map(M=>({...M,by:M.by==="jenifa"?"jenny":M.by||"isaac",f:M.f||"ours"})),f=()=>Object.keys(Zs()).filter(p=>/^money-\d/.test(p)&&fn(qe(p).e).length).map(p=>p.slice(6)).sort(),m=(p,M)=>be("money-"+p.slice(0,7),{e:{[Ke()]:{d:p,by:i(),f:"ours",...M}}}),x=p=>d(p).reduce((M,v)=>(v.t in M&&(M[v.t]+=v.a),M),{in:0,out:0}),b=(p,M=()=>1)=>d(p).filter(v=>v.t==="out"&&M(v)).reduce((v,P)=>(v[P.c]=(v[P.c]||0)+P.a,v),{}),g="overview",u=Zt().slice(0,7),I=null,R={q:"",w:"all",t:"all"},E=!1,L=5e3,O="avalanche",D=!!Di?.(),T=0,C="",S="",U="",H=null,j="",et=0,nt=0,W=()=>{let p=qe("me/meta").pin;return p?.h&&!((qe("members")[i()]?.reset||0)>p.t)?p:null},rt=async(p,M)=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(M+"|"+p)))].map(v=>v.toString(16).padStart(2,"0")).join(""),Z=null,St=()=>{D=!!Di?.(),C=""};async function _t(p){if(Date.now()<nt||(p==="del"?C=C.slice(0,-1):C.length<4&&(C+=p),Rt(),C.length<4))return;let M=C;if(C="",S==="new")return U=M,S="again",setTimeout(it,160);if(S==="again"){if(M!==U)return S="new",Kt("Those didn\u2019t match. Start again.");let P=Ke();return be("me/meta",{pin:{h:await rt(M,P),s:P,t:Date.now()}}),Re("PIN set"),Mt()}let v=W();if(!v||await rt(M,v.s)===v.h)return et=0,Mt();et++,et>=5?(nt=Date.now()+3e4,Kt("Too many tries. Wait 30 seconds."),setTimeout(it,3e4)):Kt("That\u2019s not it. Try again.")}let Mt=()=>{if(D=!0,S="",mt(),Z){let p=Z;Z=null,xe("sheet").close(),p()}n()},Rt=()=>document.querySelectorAll(".pips").forEach(p=>[...p.children].forEach((M,v)=>M.classList.toggle("on",v<C.length))),Kt=p=>{it(),document.querySelectorAll(".lock").forEach(M=>{M.querySelector("p").textContent=p,M.classList.add("no"),setTimeout(()=>M.classList.remove("no"),450)})},it=()=>document.querySelectorAll(".lock").forEach(p=>p.replaceChildren(...dt())),dt=()=>(S||(S=W()?"ask":"new"),[y("h2",{textContent:S==="ask"?"Enter your PIN":S==="again"?"Enter it once more":"Choose a 4-digit PIN"}),y("p",{className:"soft",textContent:S==="ask"?"Money stays closed until you do.":"It keeps Money closed if someone else picks up your phone. "+Se[t()]+" has a separate one."}),y("div",{className:"pips"},[0,1,2,3].map(()=>y("i"))),y("div",{className:"pad"},["1","2","3","4","5","6","7","8","9","","0","del"].map(p=>p===""?y("span"):y("button",{type:"button",textContent:p==="del"?"\u232B":p,"aria-label":p==="del"?"Delete":p,onclick:()=>_t(p)}))),S==="ask"&&y("p",{className:"soft",style:"margin-top:14px;font-size:.84rem",textContent:`Forgot it? ${Se[t()]} can reset it from Settings.`})].filter(Boolean));addEventListener("keydown",p=>{!document.querySelector(".lock")||/INPUT|TEXTAREA/.test(document.activeElement?.tagName)||(/^\d$/.test(p.key)?_t(p.key):p.key==="Backspace"&&_t("del"))}),document.addEventListener("visibilitychange",()=>{document.hidden?T=Date.now():D&&Date.now()-T>3e5&&(St(),n())});let Lt=p=>{if(D)return p();Z=p,S="",C="",En("Money is locked",()=>y("div",{className:"lock",style:"width:auto;padding:0"},...dt()))},bt=()=>{let p={};for(let M of f())for(let v of d(M))v.t==="tr"?(v.w&&(p[v.w]=(p[v.w]||0)-v.a),v.w2&&(p[v.w2]=(p[v.w2]||0)+v.a)):v.w&&(p[v.w]=(p[v.w]||0)+(v.t==="in"?v.a:-v.a));return l("wallets").map(M=>({...M,own:M.own||"ours",bal:wn((M.open||0)+(p[M.id]||0))})).sort((M,v)=>(M.o||0)-(v.o||0))},Gt=p=>Math.max(0,p.a-(p.s||0)),$t=()=>l("bills").filter(p=>!p.off).sort((p,M)=>p.d.localeCompare(M.d)),ne=()=>l("goals").map(p=>p.id.startsWith("dream-")?{...r(p.id.slice(6)),...p,n:r(p.id.slice(6)).n,dr:1}:p).filter(p=>p.n&&p.a>0);function he(){let p=bt(),M=fe(p.filter(q=>q.k!=="credit"),q=>q.bal),v=fe(p.filter(q=>q.k==="credit"),q=>Math.max(0,-q.bal)),P=l("people"),k=[["Wallets",M,"#e9c88b"],["Investments",fe(l("assets"),q=>q.v),"#8fc7a8"],["Lent out",fe(P.filter(q=>q.dir==="lent"),Gt),"#8fb6ca"]],V=[["Loans",fe(l("loans"),q=>q.o),"#e09a86"],["Cards",v,"#cf9dac"],["Borrowed",fe(P.filter(q=>q.dir==="borrowed"),Gt),"#a9a3c9"]];return{own:k,owe:V,cash:M,card:v,net:wn(fe(k,q=>q[1])-fe(V,q=>q[1]))}}let mt=()=>{let p=Zt().slice(0,7),M=he().net;(l("wallets").length||l("assets").length||l("loans").length)&&o().hist?.[p]!==M&&be("wealth",{hist:{[p]:M}})};function Et(p,M=Zt()){let v=[];for(let P of $t())for(let k=P.d,V=0;k<=p&&V<60;k=od(k,P.f),V++)v.push({d:k<M?M:k,a:P.inc?P.a:-P.a,n:P.n,b:P});for(let P of l("loans").filter(k=>k.o>0&&k.emi>0&&k.due)){let k=P.o;for(let V=M.slice(0,7),q=0;q<14&&k>0;V=ri(V,1),q++){let F=V+"-"+$n(Math.min(P.due,28));if(F>p)break;if(F<M||P.paid===V)continue;let tt=Math.min(P.emi,k);k-=tt,v.push({d:F,a:-tt,n:P.n+" EMI",l:P})}}return v.sort((P,k)=>P.d.localeCompare(k.d))}let z=()=>fe(ne(),p=>p.pm||0);function Qt(){let p=Zt().slice(0,7),M=p+"-"+$n(new Date(+p.slice(0,4),+p.slice(5),0).getDate()),v=x(p),P=Et(M),k=fe(P.filter(Y=>Y.a>0),Y=>Y.a),V=-fe(P.filter(Y=>Y.a<0),Y=>Y.a),q=z(),F=fe(ne(),Y=>Y.last===p&&Y.pm||0),tt=Qe(M)+1,Q=v.in+k-v.out-V-(q-F);return{free:Q,day:Q/tt,n:tt,inc:k,due:V,g:q-F,t:v}}let wt=(p=3)=>{let M=f().filter(v=>v<Zt().slice(0,7)).slice(-p);return M.length?{n:M.length,out:fe(M,v=>x(v).out)/M.length,in:fe(M,v=>x(v).in)/M.length,cat:M.reduce((v,P)=>{let k=b(P);for(let V in k)v[V]=(v[V]||0)+k[V]/M.length;return v},{})}:null};function Ft(p=Zt().slice(0,7)){let M=[],v=x(p),P=b(p),k=wt(),V=o().budgets||{},q=Object.keys(V).filter(Y=>V[Y]&&(P[Y]||0)>V[Y]);q.length&&M.push(["w",`Over budget on ${q.slice(0,3).join(", ")}.`]);let F=Object.keys(V).filter(Y=>V[Y]&&(P[Y]||0)>V[Y]*.85&&P[Y]<V[Y]);if(F.length&&M.push(["",`${F.slice(0,2).join(" and ")} nearly used up.`]),k){for(let[Y,pt]of Object.entries(P).sort((_,B)=>B[1]-_[1]))if(k.cat[Y]>500&&pt>k.cat[Y]*1.25){M.push(["w",`${Y} is ${Jt(pt-k.cat[Y])} above your usual ${Jt(Math.round(k.cat[Y]))}.`]);break}}if(v.in>0){let Y=(v.in-v.out)/v.in;M.push([Y>=.2?"g":"",Y>=0?`You\u2019ve kept ${Math.round(Y*100)}% of what came in.`:`Spending is ${Jt(v.out-v.in)} above what came in.`])}let tt=$t().filter(Y=>Qe(Y.d)<0);tt.length&&M.push(["w",`${tt.map(Y=>Y.n).slice(0,3).join(", ")} past due.`]);let Q=bt().filter(Y=>Y.k==="credit"&&Y.lim&&-Y.bal>Y.lim*.3);return Q.length&&M.push(["w",`${Q[0].n} is using ${Math.round(-Q[0].bal/Q[0].lim*100)}% of its limit.`]),M}let At=(p="No wallet")=>[["",p],...bt().map(M=>[M.id,M.n])],ie=()=>[["ours","Ours"],...is()];function kt(p){let M=p.t==="tr"?[["a","Amount (\u20B9)","number",p.a,{min:"0.01"}],["d","Date","date",p.d],["w","From","select",p.w||"",At("Outside")],["w2","To","select",p.w2||"",At("Outside")],["n","Note","text",p.n,{optional:1}]]:[["a","Amount (\u20B9)","number",p.a,{min:"0.01",half:1}],["d","Date","date",p.d,{half:1}],["t","Type","select",p.t,[["out","Spent"],["in","Received"]]],["c","Category","select",p.c,[...new Set([p.c,...Qs.map(v=>v[0]),...jr.map(v=>v[0])])].map(v=>[v,v])],["by",p.t==="in"?"Whose income":"Who paid","select",p.by,ie().slice(1)],["f","For","select",p.f,ie()],["w","Wallet","select",p.w||"",At()],["n","Note","text",p.n,{optional:1}]];Ce("Edit entry",M,v=>{let P=p.d.slice(0,7),k=v.d.slice(0,7);P!==k&&be("money-"+P,{e:{[p.id]:{del:1}}}),be("money-"+k,{e:{[p.id]:{...p,...v,id:null,del:0}}})},[["Delete",()=>{be("money-"+p.d.slice(0,7),{e:{[p.id]:{del:1}}}),Re("Entry deleted",()=>be("money-"+p.d.slice(0,7),{e:{[p.id]:{del:0}}}))}]])}function N(p){let M="out",v="",P="Groceries",k="ours",V=qe("me/meta").wal||"",q=Zt(),F=y("div",{className:"qa"}),tt=()=>{let _=J=>{try{let X=J.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-").replace(/[+\-*/.]+$/,"");if(!/^[\d.+\-*/]+$/.test(X))return 0;let lt=0,Ct=()=>{let Nt=/^\d*\.?\d*/.exec(X.slice(lt));return lt+=Nt[0].length,+Nt[0]||0},Dt=()=>{let Nt=Ct();for(;X[lt]==="*"||X[lt]==="/";){let ee=X[lt++],zt=Ct();Nt=ee==="*"?Nt*zt:Nt/zt}return Nt},It=Dt();for(;X[lt]==="+"||X[lt]==="-";){let Nt=X[lt++],ee=Dt();It=Nt==="+"?It+ee:It-ee}return isFinite(It)?wn(It):0}catch{return 0}},B=_(v),K=M==="in"?jr:Qs;F.replaceChildren(oi([["out","Spent"],["in","Received"]],M,J=>{M=J,P=(J==="in"?jr:Qs)[0][0],tt()},"Spent or received"),y("div",{className:"amt"},"\u20B9"+(v||"0"),/[+×÷−]/.test(v)&&y("small",{className:"soft",style:"display:block;font-size:1rem",textContent:"= "+Jt(B)})),y("div",{className:"cats"},K.map(([J,X])=>y("button",{type:"button","aria-pressed":J===P,onclick:()=>{P=J;let lt=F.querySelector(".cats").scrollTop;tt(),F.querySelector(".cats").scrollTop=lt}},js(J),J))),oi(ie(),k,J=>{k=J,tt()},"Who it is for"),y("div",{className:"form"},Q,Y,pt),y("div",{className:"pad",style:"grid-template-columns:repeat(4,1fr)"},["7","8","9","\xF7","4","5","6","\xD7","1","2","3","\u2212",".","0","\u232B","+"].map(J=>y("button",{type:"button",textContent:J,"aria-label":J==="\u232B"?"Delete":J,onclick:()=>{v=J==="\u232B"?v.slice(0,-1):v.length<16?v+J:v,tt()}}))),y("button",{className:"btn",type:"button",textContent:B>0?`Save ${Jt(B)}`:"Enter an amount",onclick:()=>{if(!(B>0))return;let J={t:M,a:B,c:P,f:k,n:Q.value.trim(),w:Y.value};m(pt.value||Zt(),J),Y.value!==qe("me/meta").wal&&be("me/meta",{wal:Y.value}),p?.(),Re(`${Jt(B)} saved to ${P}`),p||(v="",Q.value="",tt())}}))},Q=y("input",{placeholder:"Note","aria-label":"Note",maxLength:80}),Y=y("select",{"aria-label":"Wallet"},At().map(([_,B])=>y("option",{value:_,textContent:B}))),pt=y("input",{type:"date",value:q,"aria-label":"Date"});return Y.value=V,Y.selectedIndex<0&&(Y.value=""),tt(),F}let w=p=>Ce(p?p.n:"Add a wallet",[["n","Name","text",p?.n,{ph:"HDFC salary"}],["k","Type","select",p?.k||"bank",[["bank","Bank account"],["cash","Cash"],["digital","UPI or digital wallet"],["credit","Credit card"]]],["own","Belongs to","select",p?.own||"ours",ie()],["b",p?.k==="credit"?"Amount owed now (\u20B9)":"Balance now, or amount owed on a card (\u20B9)","number",p?p.k==="credit"?-p.bal:p.bal:"",{min:"-999999999"}],["lim","Card limit (\u20B9)","number",p?.lim||"",{optional:1,half:1}],["dd","Card bill due on (day)","number",p?.dd||"",{optional:1,half:1}]],M=>{let v=M.k==="credit"?-M.b:M.b;c("wallets",p?.id||Ke(),{n:M.n,k:M.k,own:M.own,lim:M.lim,dd:M.dd,o:p?.o||Date.now(),open:p?wn((p.open||0)+v-p.bal):v})},p&&[["Delete",()=>h("wallets",p)]]),st=()=>{let p=bt().map(M=>[M.id,M.n]);if(p.length<2)return Re("Add two wallets first");Ce("Move money",[["a","Amount (\u20B9)","number","",{min:"0.01"}],["w","From","select",p[0][0],p],["w2","To","select",p[1][0],p],["d","Date","date",Zt()]],M=>M.w!==M.w2&&m(M.d,{t:"tr",a:M.a,w:M.w,w2:M.w2,c:"Transfer",n:""}))},ct=(p,M)=>Ce(p?p.n:M?"Add regular income":"Add a bill or subscription",[["n","Name","text",p?.n,{ph:M?Se[i()]+"\u2019s salary":"Broadband"}],["a","Amount (\u20B9)","number",p?.a,{min:"0.01",half:1}],["d",M?"Next expected":"Next due","date",p?.d||Zt(),{half:1}],["f","Repeats","select",p?.f||"monthly",Qp],["by",M?"Whose":"Who pays","select",p?.by||i(),ie().slice(1)],["c","Category","select",p?.c||(M?"Salary":"Bills & Utilities"),[...new Set([...p?.c?[p.c]:[],...(M?jr:Qs).map(v=>v[0])])].map(v=>[v,v])],["w","Wallet","select",p?.w||"",At()],...M?[]:[["sub","Kind","select",p?.sub?"1":"",[["","Bill"],["1","Subscription"]]]]],v=>c("bills",p?.id||Ke(),{...v,inc:M?1:0,off:!1}),p&&[["Delete",()=>h("bills",p)]]),yt=p=>Ce(p.inc?p.n+" came in":"Pay "+p.n,[["a","Amount (\u20B9)","number",p.a,{min:"0.01"}],["w","Wallet","select",p.w||"",At()],["d","Date","date",Zt()]],M=>{m(M.d,{t:p.inc?"in":"out",a:M.a,c:p.c||"Bills & Utilities",n:p.n,w:M.w,by:p.by||i()}),c("bills",p.id,{d:od(p.d,p.f)})}),ot=p=>Ce(p?p.n:"Add a loan",[["n","Name","text",p?.n],["k","Type","select",p?.k||"loan",[["loan","Loan with interest"],["no_cost","No-cost EMI"],["gold","Gold loan"]]],["p","Amount borrowed (\u20B9)","number",p?.p,{min:"1",half:1}],["o","Still owed (\u20B9)","number",p?.o,{half:1}],["emi","EMI each month (\u20B9)","number",p?.emi||0,{half:1}],["r","Interest % a year","number",p?.r||0,{half:1}],["due","EMI day (1 to 28)","number",p?.due||5,{half:1}],["end","Ends on","date",p?.end,{optional:1,half:1}]],M=>c("loans",p?.id||Ke(),{...M,due:Ge(Math.round(M.due),1,28)}),p&&[["Delete",()=>h("loans",p)]]),Pt=p=>Ce("Pay "+p.n,[["a","Amount (\u20B9)","number",Math.min(p.emi||p.o,p.o),{min:"0.01"}],["w","From","select","",At()],["d","Paid on","date",Zt()]],M=>{let v=p.k==="loan"?wn(p.o*(p.r||0)/1200):0,P=M.a>=p.o+v?p.o:Math.max(0,M.a-v);m(M.d,{t:"out",a:M.a,c:"EMI",n:p.n,w:M.w}),c("loans",p.id,{o:wn(p.o-P),paid:M.d.slice(0,7)}),v&&Re(`${Jt(wn(P))} came off the loan, ${Jt(v)} was interest`)}),Ut=()=>Ce("Lent or borrowed",[["dir","What happened","select","lent",[["lent","We lent money"],["borrowed","We borrowed money"]]],["n","Person","text"],["a","Amount (\u20B9)","number","",{min:"0.01",half:1}],["due","Due back","date","",{optional:1,half:1}],["w","Wallet","select","",At()]],p=>{c("people",Ke(),{dir:p.dir,n:p.n,a:p.a,s:0,due:p.due,d:Zt()}),p.w&&m(Zt(),{t:"tr",a:p.a,[p.dir==="lent"?"w":"w2"]:p.w,c:p.dir==="lent"?"Lent":"Borrowed",n:p.n})}),Xt=p=>Ce((p.dir==="lent"?"Money back from ":"Pay back ")+p.n,[["a","Amount (\u20B9)","number",Gt(p),{min:"0.01"}],["w","Wallet","select","",At()],["d","Date","date",Zt()]],M=>{let v=Math.min(M.a,Gt(p));c("people",p.id,{s:(p.s||0)+v}),M.w&&m(M.d,{t:"tr",a:v,[p.dir==="lent"?"w2":"w"]:M.w,c:"Repayment",n:p.n})},[["Delete",()=>h("people",p)]]),de=[["mutual_fund","Mutual fund"],["stock","Stock"],["bank","Fixed or recurring deposit"],["pf","PF, PPF or NPS"],["precious_metal","Gold or silver"],["real_estate","Property"],["crypto","Crypto"]],Tt=p=>Ce(p?p.n:"Add an investment",[["n","Name","text",p?.n],["k","Type","select",p?.k||"mutual_fund",de],["own","Belongs to","select",p?.own||"ours",ie()],["i","Money put in (\u20B9)","number",p?.i,{half:1}],["v","Worth now (\u20B9)","number",p?.v,{half:1}],["sip","Added each month (\u20B9)","number",p?.sip||"",{optional:1}]],M=>c("assets",p?.id||Ke(),M),p&&[["Delete",()=>h("assets",p)]]),Yt=p=>Ce(p?p.n:"Add a goal",[...p?.dr?[]:[["n","What for","text",p?.n,{ph:"Emergency fund, Goa trip, new bike"}]],["a","Target (\u20B9)","number",p?.a,{min:"1",half:1}],["s2","Saved so far (\u20B9)","number",p?.s2||0,{half:1}],...p?.dr?[["y","Ready by (year)","number",p.y||"",{optional:1,half:1}]]:[["by","Needed by","date",p?.by,{optional:1,half:1}]],["pm","Set aside each month (\u20B9)","number",p?.pm||"",{optional:1,half:1}]],M=>c("goals",p?.dr?"dream-"+p.k:p?.id||Ke(),M),p&&!p.dr&&[["Delete",()=>h("goals",p)]]),se=p=>Ce(p.n,[["m","Do what","select","1",[["1","Put money in"],["-1","Take money out"]]],["a","Amount (\u20B9)","number",p.pm||"",{min:"0.01"}]],M=>{c("goals",p.dr?"dream-"+p.k:p.id,{s2:Math.max(0,wn((p.s2||0)+M.a*+M.m)),...+M.m>0?{last:Zt().slice(0,7)}:{}}),Re(+M.m>0?"Clink. Saved in the jar":"Taken out")},[["Edit goal",()=>Yt(p)]]),ae=p=>p.dr?"dream-"+p.k:p.id;function qt(){let p=xe("city");if(!p)return;let[M,v,P]=Ks(p),[k,V]=u.split("-").map(Number),q=new Date(k,V,0).getDate(),F=Array(q+1).fill(0);d(u).filter(B=>B.t==="out").forEach(B=>F[+B.d.slice(8)]+=B.a);let tt=Math.max(...F,1),Q=P-26,Y=u===Zt().slice(0,7)?+Zt().slice(8):q;p.bw=v/q;let pt=Math.min(18,p.bw*.56);M.font="500 11px -apple-system,Figtree,sans-serif",M.textAlign="center";for(let B=1;B<=q;B++){let K=(B-.5)*p.bw,J=F[B]?Math.max(6,Math.sqrt(F[B]/tt)*(Q-14)):0,X=I===B;if(M.fillStyle="#ffffff"+(X?"2e":B>Y?"0a":"14"),M.beginPath(),M.roundRect(K-pt/2,8,pt,Q-8,pt/2),M.fill(),J){let lt=M.createLinearGradient(0,Q-J,0,Q);lt.addColorStop(0,"#f6e6c6"),lt.addColorStop(1,X||!I?"#c19a58":"#7d6840"),M.globalAlpha=X||!I?1:.5,M.fillStyle=lt,M.beginPath(),M.roundRect(K-pt/2,Q-Math.max(J,pt),pt,Math.max(J,pt),pt/2),M.fill(),M.globalAlpha=1}(B===1||B%5===0&&B<q-1||B===q)&&(M.fillStyle="#b9c0c6",M.fillText(B,K,P-7))}let _=xe("cityMsg");_&&(_.textContent=I&&I<=q?`${I} ${Hn(u,{month:"long"})}: ${F[I]?Jt(F[I])+" spent":"nothing spent"}`:tt>1?"Tap a day to see it.":"Each day fills in as you log spending.")}function ce(p,M,v=dn,P=!0){let k=xe(p);if(!k)return;let[V,q,F]=Ks(k),tt=getComputedStyle(k),Q=tt.getPropertyValue("--soft"),Y=tt.getPropertyValue("--line"),pt=M.flatMap(Nt=>Nt.pts.map(ee=>ee[1])),_=Math.min(...pt,...P?[0]:[]),B=Math.max(...pt,1);B===_&&(B=_+1);let K=6,J=q-6,X=22,lt=F-24,Ct=M[0].pts.length,Dt=Nt=>Ct<2?(K+J)/2:K+(J-K)*Nt/(Ct-1),It=Nt=>lt-(lt-X)*(Nt-_)/(B-_);V.font="12px Figtree,sans-serif",V.strokeStyle=Y,V.lineWidth=1;for(let Nt of[_,B])V.beginPath(),V.moveTo(K,It(Nt)),V.lineTo(J,It(Nt)),V.stroke();_<0&&B>0&&(V.beginPath(),V.moveTo(K,It(0)),V.lineTo(J,It(0)),V.stroke());for(let Nt of M){let ee=()=>{V.beginPath(),Nt.pts.forEach((me,Ie)=>Ie?V.lineTo(Dt(Ie),It(me[1])):V.moveTo(Dt(Ie),It(me[1])))};if(Nt.fill){ee(),V.lineTo(Dt(Ct-1),lt),V.lineTo(Dt(0),lt);let me=V.createLinearGradient(0,X,0,lt);me.addColorStop(0,Nt.c+"66"),me.addColorStop(1,Nt.c+"05"),V.fillStyle=me,V.fill()}ee(),V.strokeStyle=Nt.c,V.lineWidth=2.5,V.lineJoin="round",V.setLineDash(Nt.dash||[]),V.stroke(),V.setLineDash([]);let zt=Nt.pts.at(-1);V.fillStyle=Nt.c,V.beginPath(),V.arc(Dt(Ct-1),It(zt[1]),4,0,7),V.fill()}V.fillStyle=Q,V.textAlign="left",V.fillText(v(B),K,X-8),_<0&&V.fillText(v(_),K,lt-6),V.fillText(M[0].pts[0][0],K,F-6),V.textAlign="right",V.fillText(M[0].pts.at(-1)[0],J,F-6)}function le(p,M){let v=xe(p);if(!v)return;let[P,k,V]=Ks(v),q=getComputedStyle(v),F=Math.max(1,...M.flatMap(Y=>[Y[1],Y[2]])),tt=k/M.length,Q=V-24;P.font="12px Figtree,sans-serif",P.textAlign="center",M.forEach((Y,pt)=>{let _=pt*tt+tt*.5,B=Math.min(16,tt*.3);[[Y[1],"#8fc7a8",-B-1],[Y[2],"#d9a86a",1]].forEach(([K,J,X])=>{let lt=Math.max(K?3:0,(Q-10)*K/F);P.fillStyle=J,P.beginPath(),P.roundRect(_+X,Q-lt,B,lt,[4,4,0,0]),P.fill()}),P.fillStyle=q.getPropertyValue("--soft"),P.fillText(Y[0],_,V-7)})}let Me=()=>[te("\u2039",()=>{u=ri(u,-1),I=null,n()},"quiet sm"),te("\u203A",()=>{u<Zt().slice(0,7)&&(u=ri(u,1),I=null,n())},"quiet sm")],$=(p,M,v="m")=>y("div",{},y("div",{className:"num "+v,textContent:p}),y("span",{className:"soft",textContent:M})),Ot=p=>p.map(([M,v])=>y("div",{className:"tip "+M,textContent:v})),ht=()=>{let p=d(u).filter(P=>P.t==="out"),M={isaac:0,jenny:0},v={isaac:0,jenny:0};return p.forEach(P=>{M[P.by]=(M[P.by]||0)+P.a,P.f==="ours"?(v.isaac+=P.a/2,v.jenny+=P.a/2):v[P.f]=(v[P.f]||0)+P.a}),{p:M,d:wn(M.isaac-v.isaac)}},xt={overview(){let p=Qt(),M=he(),v=x(u),P=Et(Sn(Zt(),30)).slice(0,5),k=ht(),V=o().budgets||{},q=b(Zt().slice(0,7)),F=Object.keys(V).filter(Q=>V[Q]).sort((Q,Y)=>(q[Y]||0)/V[Y]-(q[Q]||0)/V[Q]).slice(0,4),tt=Object.entries(o().hist||{}).sort().slice(-12);return[oe("Safe to spend today","w5",y("div",{className:"num"+(p.day<0?" bad":""),style:"font-size:3.4rem",textContent:Jt(Math.max(0,Math.floor(p.day)))}),y("p",{className:"soft",style:"margin:8px 0 12px",textContent:p.day<0?`This month is short by ${Jt(Math.round(-p.free))} once everything due is paid.`:`${Jt(Math.round(p.free))} is free for the ${p.n} ${p.n>1?"days":"day"} left this month.`}),y("div",{className:"keyrow soft"},[["Came in",p.t.in],["Expected",p.inc],["Spent",-p.t.out],["Still due",-p.due],["For goals",-p.g]].filter(Q=>Q[1]).map(Q=>y("span",{style:`--c:${Q[1]>0?"#8fc7a8":"#d9a86a"}`,textContent:`${Q[0]} ${Jt(Math.round(Q[1]))}`}))),Ot(Ft().slice(0,3))),oe(_e(Hn(u),...Me()),"w7",y("div",{className:"trio"},$(Jt(v.in-v.out),"Left","m"),$(Jt(v.in),"Received"),$(Jt(v.out),"Spent")),y("canvas",{id:"city",className:"city",role:"img","aria-label":"Spending by day as bars",onclick:Q=>{let Y=Q.currentTarget.getBoundingClientRect(),pt=Math.ceil((Q.clientX-Y.left)/Q.currentTarget.bw);I=I===pt?null:pt,qt()}}),y("p",{className:"soft",id:"cityMsg",style:"margin-top:8px"})),!yn()&&oe("Quick add","",N()),oe(_e("Coming up",te("All bills",()=>ft("bills"),"quiet sm")),"",P.length?P.map(Q=>y("div",{className:"row"},y("span",{className:"t"},Q.n,y("small",{textContent:Qe(Q.d)<=0?"Today or overdue":cn(Q.d,{weekday:"short",day:"numeric",month:"short"})})),y("b",{className:Q.a>0?"in":"",textContent:(Q.a>0?"+":"")+Jt(Math.abs(Q.a))}))):Ae("Add bills and salaries to see the month ahead.")),y("div",{className:"pane"},y("div",{className:"head"},y("h2",{textContent:"Net worth"})),y("div",{className:"num",textContent:Jt(M.net)}),tt.length>1?y("canvas",{id:"nw",className:"line",style:"height:120px"}):y("p",{className:"soft",textContent:"A line appears here from your second month."}),Ht(M)),oe(_e("Budgets to watch",te("All",()=>ft("budgets"),"quiet sm")),"w6",F.length?F.map(Q=>Wt(Q,q[Q]||0,V[Q])):Ae("Set a few budgets and the tightest ones show here.")),oe("Who paid for us","w6",y("div",{className:"lr"},y("span",{},nn("isaac","s")," "+Jt(k.p.isaac)),y("span",{},Jt(k.p.jenny)+" ",nn("jenny","s"))),y("div",{className:"beam",style:"margin-top:10px"},y("i",{style:`width:${k.p.isaac+k.p.jenny?k.p.isaac/(k.p.isaac+k.p.jenny)*100:50}%;background:#63b3bf`}),y("i",{style:"flex:1;background:#ee8da6"})),y("p",{className:"soft",textContent:Math.abs(k.d)<1?"You\u2019re even this month.":`To share ${Hn(u,{month:"long"})}\u2019s costs equally, ${k.d>0?Se.jenny:Se.isaac} would give ${k.d>0?Se.isaac:Se.jenny} ${Jt(Math.abs(k.d))}.`}))]},entries(){let p=d(u).sort((tt,Q)=>Q.d.localeCompare(tt.d)||(Q.id>tt.id?1:-1)),M=Object.fromEntries(bt().map(tt=>[tt.id,tt.n])),v=y("input",{type:"search",id:"find",value:R.q,placeholder:"Search notes, categories, wallets","aria-label":"Search entries",oninput:tt=>{R.q=tt.target.value,V()}}),P=y("div",{className:"led"}),k=tt=>tt.t==="tr"?[M[tt.w]||"Outside",M[tt.w2]||"Outside"].join(" to "):M[tt.w]||"";function V(){let tt=R.q.trim().toLowerCase(),Q=p.filter(pt=>(R.w==="all"||pt.by===R.w)&&(R.t==="all"||pt.t===R.t)&&(!tt||[pt.n,pt.c,pt.a,M[pt.w]].join(" ").toLowerCase().includes(tt))),Y=pt=>y("b",{className:pt.t==="in"?"in":"",textContent:(pt.t==="in"?"+":"")+Jt(pt.a)});if(!Q.length)return P.replaceChildren(Ae(p.length?"Nothing matches.":"No entries this month yet."));if(yn()){let pt="";P.style.maxHeight="none",P.replaceChildren(...Q.slice(0,400).flatMap(_=>{let B=[];return _.d!==pt&&(pt=_.d,B.push(y("div",{className:"dayh"},y("span",{textContent:cn(_.d,{weekday:"long",day:"numeric",month:"short"})}),y("span",{textContent:(K=>K?Jt(K):"")(fe(Q.filter(K=>K.d===_.d&&K.t==="out"),K=>K.a))})))),B.push(y("button",{className:"row",onclick:()=>kt(_)},js(_.t==="tr"?"Transfer":_.c),y("span",{className:"t"},_.n||_.c,y("small",{textContent:[_.n&&_.c,k(_)].filter(Boolean).join(", ")})),nn(_.by,"s"),Y(_))),B}))}else P.replaceChildren(y("table",{},y("thead",{},y("tr",{},["Date","What","Category","Wallet","Paid by","For","Amount"].map(pt=>y("th",{textContent:pt})))),y("tbody",{},Q.slice(0,600).map(pt=>y("tr",{tabIndex:0,onclick:()=>kt(pt),onkeydown:_=>_.key==="Enter"&&kt(pt)},y("td",{textContent:cn(pt.d,{day:"numeric",month:"short"})}),y("td",{textContent:pt.n||pt.c}),y("td",{},y("span",{className:"wi"},js(pt.t==="tr"?"Transfer":pt.c),pt.c)),y("td",{textContent:k(pt)}),y("td",{},nn(pt.by,"s")),y("td",{},pt.t==="tr"?"":Se[pt.f]),y("td",{},Y(pt)))))))}V();let q=y("p",{className:"soft",role:"status",style:"margin-top:10px",textContent:j}),F=te(H?.label||"",()=>{H.go(ws);let tt=H.month;Re(H.done),j="",H=null,tt&&(u=tt),mt(),n()});return F.hidden=!H,[oe(_e("Entries in "+Hn(u),...Me(),!yn()&&te("Save as CSV",A,"quiet sm")),yn()?"":"w12",y("div",{className:"form",style:"margin-bottom:10px"},v,oi([["all","Both"],...is()],R.w,tt=>{R.w=tt,n()},"Who paid"),oi([["all","All"],["out","Spent"],["in","In"],["tr","Moves"]],R.t,tt=>{R.t=tt,n()},"Type")),P),oe("Bring in a statement","w6",y("p",{className:"soft",style:"margin-bottom:12px",textContent:"Add a bank statement as CSV or Excel, or a Finance Diary export. It is read on this page. Rows already added are skipped, and categories are filled in for you."}),y("label",{className:"drop"},y("input",{type:"file",accept:".csv,.xlsx,.xls",onchange:async tt=>{let Q=tt.target.files[0];if(tt.target.value="",!Q)return;j="Reading the file",H=null,n();let Y=await sd(Q,ws,i());j=Y.text,H=Y.go?Y:null,n()}}),"Choose a file"),q,F),oe("A year in and out","w6",y("canvas",{id:"yr",className:"line",style:"height:190px"}),y("p",{className:"soft keyrow"},y("span",{style:"--c:#63c08d",textContent:"Received"}),y("span",{style:"--c:#d9a86a",textContent:"Spent"})))]},budgets(){let p=b(u),M=o().budgets||{},v=[...new Set([...Object.keys(M).filter(Q=>M[Q]),...Object.keys(p)])].sort((Q,Y)=>(p[Y]||0)-(p[Q]||0)),P=wt(),k=x(u),V={n:0,w:0,s:0};for(let Q in p)V[Kp.has(Q)?"s":Jp.has(Q)?"n":"w"]+=p[Q];let q=k.in||P?.in||0,F=fe(Object.values(M)),tt=fe(Object.keys(M).filter(Q=>M[Q]),Q=>p[Q]||0);return[oe(_e("Budgets for "+Hn(u),...Me(),te(E?"Done":"Change",()=>{E=!E,n()},E?"sm":"quiet sm")),"w8",F>0&&y("div",{style:"margin-bottom:16px"},y("div",{className:"lr"},y("span",{textContent:"All budgets"}),y("b",{textContent:`${Jt(tt)} of ${Jt(F)}`})),ai(tt/F,tt>F?"over":"")),E&&P&&te("Fill from my last 3 months",()=>{let Q={};for(let Y in P.cat)M[Y]||(Q[Y]=Math.ceil(P.cat[Y]/500)*500);be("wealth",{budgets:Q}),Re("Filled in. Adjust any you like")},"quiet sm"),(E?[...new Set([...Qs.map(Q=>Q[0]),...v])]:v).map(Q=>E?y("div",{className:"row"},js(Q),y("span",{className:"t"},Q,y("small",{textContent:P?.cat[Q]?"Usually "+Jt(Math.round(P.cat[Q])):""})),y("input",{type:"number",min:0,inputMode:"numeric",style:"width:130px;text-align:right",value:M[Q]||"",placeholder:"No limit","aria-label":"Monthly budget for "+Q,onchange:Y=>be("wealth",{budgets:{[Q]:+Y.target.value||0}})})):Wt(Q,p[Q]||0,M[Q])),!v.length&&!E&&Ae("Tap Change to set your first budgets.")),oe("Needs, wants, savings","",y("p",{className:"soft",style:"margin-bottom:10px",textContent:"A common rule of thumb is half on needs, 30% on wants and 20% saved."}),q>0?[["Needs",V.n,.5,"#8fb6ca"],["Wants",V.w,.3,"#cf9dac"],["Saved",Math.max(0,q-V.n-V.w),.2,"#8fc7a8"]].map(([Q,Y,pt])=>y("div",{style:"margin-top:14px"},y("div",{className:"lr"},y("span",{textContent:Q}),y("b",{textContent:Math.round(Y/q*100)+"%"})),ai(Y/q,Q==="Saved"?"ok":Y/q>pt?"over":""),y("small",{className:"soft",textContent:`${Jt(Math.round(Y))}, guide is ${Jt(Math.round(q*pt))}`}))):Ae("Log your income to see the split."))]},accounts(){let p=bt(),M=he();return[oe(_e("Wallets and cards",te("Move money",st,"quiet sm"),te("Add",()=>w(),"sm")),"w8",p.length?y("div",{className:"cards"},p.map(v=>y("button",{className:"bank "+(v.k==="credit"?"credit":v.own),onclick:()=>w(v)},nn(v.own,"s"),y("span",{textContent:v.n}),y("u"),y("b",{textContent:Jt(v.k==="credit"?Math.max(0,-v.bal):v.bal)}),y("small",{textContent:v.k==="credit"?(v.lim?`Owed of ${Jt(v.lim)}`:"Owed")+(v.dd?`, due on ${v.dd}`:""):{bank:"Bank account",cash:"Cash",digital:"UPI wallet"}[v.k]||""})))):Ae("Add your bank accounts, cash and cards. Mark each as yours, your partner\u2019s or shared."),p.filter(v=>v.k==="credit"&&v.lim).map(v=>{let P=Math.max(0,-v.bal)/v.lim;return y("div",{style:"margin-top:10px"},y("div",{className:"lr"},y("span",{textContent:v.n+" limit used"}),y("b",{textContent:Math.round(P*100)+"%"})),ai(P,P>.3?"over":"ok"))})),y("section",{className:"pane"},_e("Everything together"),y("div",{className:"num",textContent:Jt(M.net)}),Ht(M)),oe(_e("Lent and borrowed",te("Add",Ut,"quiet sm")),"w12",(v=>v.length?v.map(P=>y("div",{className:"row"},y("i",{className:"face "+(P.dir==="lent"?"":"jenny"),textContent:P.n[0].toUpperCase()}),y("span",{className:"t"},P.n,y("small",{className:P.due&&Qe(P.due)<0?"bad":"",textContent:(P.dir==="lent"?"Owes you":"You owe")+(P.due?`, due ${cn(P.due,{day:"numeric",month:"short"})}`:"")})),y("b",{className:P.dir==="lent"?"in":"",textContent:Jt(Gt(P))}),te("Settle",()=>Xt(P),"quiet sm"))):Ae("Nobody owes you, and you owe nobody."))(l("people").filter(v=>Gt(v)>0).sort((v,P)=>(v.due||"9").localeCompare(P.due||"9"))))]},bills(){let p=$t(),M=p.filter(F=>!F.inc),v=p.filter(F=>F.inc),P=F=>fe(F,tt=>tt.a*(ad[tt.f]||1)),k=fe(l("loans").filter(F=>F.o>0),F=>F.emi||0),V=M.filter(F=>F.sub),q=F=>y("div",{className:"leaf"},y("button",{className:"date"+(F.inc?" inc":""),"aria-label":"Edit "+F.n,onclick:()=>ct(F,F.inc)},y("i",{textContent:cn(F.d,{month:"short"})}),y("b",{textContent:+F.d.slice(8)})),y("span",{className:"t"},F.n,y("small",{className:Qe(F.d)<0&&!F.inc?"bad":"",textContent:`${Jt(F.a)}, ${Qe(F.d)<0?`${-Qe(F.d)} days ${F.inc?"ago":"late"}`:Qe(F.d)===0?"today":`in ${Qe(F.d)} days`}`})),nn(F.by||"ours","s"),te(F.inc?"Received":"Pay",()=>yt(F),"quiet sm"));return[oe("The next 60 days","w12",y("p",{className:"soft",textContent:"Cash in your wallets if every salary, bill and EMI below lands on time and you spend at your usual pace on everything else."}),y("canvas",{id:"cf",className:"line",style:"height:200px"}),y("p",{className:"soft",id:"cfMsg"})),oe(_e("Bills",te("Add",()=>ct(),"sm")),"",M.filter(F=>!F.sub).length?M.filter(F=>!F.sub).map(q):Ae("Rent, broadband, the maid: add them once.")),oe(_e("Subscriptions",te("Add",()=>ct(),"quiet sm")),"",V.length?[...V.map(q),y("div",{className:"tip",textContent:`${Jt(Math.round(P(V)*12))} a year on subscriptions.`})]:Ae("Mark a bill as a subscription to see what they cost in a year.")),oe(_e("Regular income",te("Add",()=>ct(null,1),"quiet sm")),"",v.length?v.map(q):Ae("Add both salaries so the month ahead is right."),y("div",{className:"trio",style:"margin-top:16px"},$(Jt(Math.round(P(v))),"In each month"),$(Jt(Math.round(P(M)+k)),"Fixed costs with EMIs")))]},goals(){let p=ne(),M=Object.keys(a).filter(k=>!(r(k).a>0)),v=wt(),P=k=>{let V=k.dr?k.y?k.y+"-12-31":"":k.by;if(!V)return 0;let q=Math.max(1,Math.round(Qe(V)/30.4));return Math.max(0,(k.a-(k.s2||0))/q)};return[oe(_e("Savings jars",te("Add a goal",()=>Yt(),"sm")),"w12",y("div",{className:"jars"},p.map(k=>{let V=Ge((k.s2||0)/k.a),q=P(k);return y("button",{className:"jar",onclick:()=>se(k)},y("div",{className:"l"}),y("div",{className:"g"},y("i",{style:`--h:${V*100}%`})),y("b",{textContent:k.n}),y("div",{textContent:`${dn(k.s2||0)} of ${dn(k.a)}`}),y("small",{className:"soft",textContent:V>=1?"Full":q?`${Jt(Math.ceil(q))} a month to get there`:k.pm?`${Jt(k.pm)} a month`:"Add a date to pace it"}))})),!p.length&&Ae("Money in a jar stays in your wallets. The jar just says what it is for."),M.length?y("p",{className:"soft",style:"margin-top:16px"},"Still to price: ",M.map((k,V)=>[V?", ":"",y("button",{style:"border:0;background:none;color:var(--hi);text-decoration:underline;padding:0",textContent:r(k).n,onclick:()=>Yt({...r(k),dr:1,a:""})})])):""),oe("Emergency fund","w6",v?y("p",{textContent:`Your spending averages ${Jt(Math.round(v.out))} a month. A cushion of three to six months would be ${dn(v.out*3)} to ${dn(v.out*6)}.`}):Ae("After a full month of entries, this shows how big your cushion should be.")),oe("Each month for goals","w6",y("div",{className:"num m",textContent:Jt(z())}),y("p",{className:"soft",textContent:"Set aside across your jars. Safe to spend already keeps this out."}))]},wealth(){let p=l("assets").sort((F,tt)=>tt.v-F.v),M=fe(p,F=>F.v),v=fe(p,F=>F.i),P=l("loans").sort((F,tt)=>(tt.o>0)-(F.o>0)),k=["#e9c88b","#8fc7a8","#8fb6ca","#cf9dac","#a9a3c9","#e09a86","#9aa7a0"],V=de.map(([F,tt],Q)=>[tt,fe(p.filter(Y=>Y.k===F),Y=>Y.v),k[Q]]).filter(F=>F[1]>0),q=Oe();return[oe(_e("Investments",te("Add",()=>Tt(),"sm")),"w7",p.length?[y("div",{className:"trio"},$(dn(M),"Worth now"),$((M>=v?"+":"")+dn(M-v),v?`${((M-v)/v*100).toFixed(1)}% on what you put in`:"Gain"),$(Jt(fe(p,F=>F.sip||0)),"Added each month")),y("div",{className:"beam",style:"margin-top:16px"},V.map(F=>y("i",{style:`width:${F[1]/M*100}%;background:${F[2]}`}))),y("p",{className:"soft keyrow"},V.map(F=>y("span",{style:`--c:${F[2]}`,textContent:`${F[0]} ${Math.round(F[1]/M*100)}%`}))),p.map(F=>y("button",{className:"row",onclick:()=>Tt(F)},nn(F.own||"ours","s"),y("span",{className:"t"},F.n,y("small",{textContent:de.find(tt=>tt[0]===F.k)?.[1]||""})),y("span",{style:"text-align:right"},y("b",{textContent:Jt(F.v)}),y("small",{className:F.v>=F.i?"in":"bad",textContent:(F.v>=F.i?"+":"")+Jt(F.v-F.i)}))))]:Ae("Funds, shares, PF, gold, property. Update what each is worth now and then.")),oe(_e("Loans",te("Add",()=>ot(),"quiet sm")),"w5",P.length?P.map(F=>{let tt=F.p?Ge(1-F.o/F.p):0;return y("div",{className:"build"},y("button",{className:"tower","aria-label":"Edit "+F.n,onclick:()=>ot(F)},Array.from({length:30},(Q,Y)=>y("i",{className:Math.floor((29-Y)/3)<Math.round(tt*10)?"lit":""}))),y("div",{},y("b",{textContent:F.n}),y("div",{className:"num m",textContent:Jt(F.o)}),y("p",{className:"soft",textContent:F.o>0?`${Math.round(tt*100)}% repaid${F.r?`, ${F.r}% interest`:""}`:"Fully repaid"}),F.o>0&&te("Pay EMI",()=>Pt(F),"quiet sm")))}):Ae("Each loan is a building. A floor lights up with every 10% you repay.")),q&&oe("Clear loans sooner","w12",y("div",{className:"duo"},y("div",{className:"stack"},y("label",{},"Extra you could pay each month (\u20B9)",y("input",{type:"number",min:0,step:500,value:L,onchange:F=>{L=+F.target.value||0,n()}})),oi([["avalanche","Highest interest first"],["snowball","Smallest loan first"]],O,F=>{O=F,n()},"Order")),y("div",{},q.stuck?y("p",{textContent:"One of these EMIs doesn\u2019t cover its interest, so the loan never ends at this pace. Check its numbers, or pay more."}):[y("div",{className:"num m",textContent:q.saveM>0?`${q.saveM} months sooner`:"No change yet"}),y("p",{className:"soft",textContent:`Loan-free by ${Hn(ri(Zt().slice(0,7),q.m))}, ${Jt(Math.round(q.saveI))} less interest than paying EMIs alone.`}),y("p",{className:"soft",textContent:q.order.length>1?"Order: "+q.order.join(", ")+".":""})])))]},future(){let p={now:35,at:55,to:85,exp:Math.round((wt()?.out>5e3?wt().out:6e4)/1e3)*1e3,inf:6,ret:11,post:7,sip:fe(l("assets"),k=>k.sip||0)||2e4,...o().plan||{}},M=fe(l("assets").filter(k=>k.k!=="real_estate"),k=>k.v),v=Xe(p,M),P=(k,V,q)=>y("label",{},V,y("input",{type:"number",step:"any",min:0,value:p[k],onchange:F=>be("wealth",{plan:{...p,[k]:+F.target.value||0}})}));return[oe("When can we open the bakery?","w5",y("div",{className:"fields"},[["now","Your age now"],["at","Retire at"],["to","Plan until age"],["exp","Monthly costs today (\u20B9)"],["sip","You invest each month (\u20B9)"],["inf","Inflation % a year"],["ret","Return before % a year"],["post","Return after % a year"]].map(([k,V])=>{let q=P(k,V);return q.className="half",q})),y("p",{className:"soft",style:"margin-top:14px",textContent:`${o().plan?"":"These ages and amounts are examples, so put in your own first. "}Starts from ${dn(M)} in investments, leaving out property. The returns are guesses you can change, not promises, so treat this as a rough guide rather than financial advice.`})),oe(v.ok?"You\u2019re on track":"What it takes","w7",v.y?[y("div",{className:"trio"},$(dn(v.need),`Needed by ${p.at}`),$(dn(v.will),"On your current path"),$(Jt(Math.max(0,Math.ceil(v.sip/100)*100)),"To invest each month")),y("canvas",{id:"fut",className:"line",style:"height:230px"}),y("p",{className:"soft keyrow"},y("span",{style:"--c:#63c08d",textContent:"Your current path"}),y("span",{style:"--c:#d9a86a",textContent:"The path that gets there"})),y("div",{className:"tip "+(v.ok?"g":""),textContent:v.ok?`That covers ${Jt(p.exp)} a month in today\u2019s money until ${p.to}${v.hill?", plus the hill":""}.`:`Investing ${Jt(Math.ceil((v.sip-p.sip)/100)*100)} more a month closes the gap. Working two more years instead would need ${Jt(Math.max(0,Math.ceil(Xe({...p,at:p.at+2},M).sip/100)*100))} a month in total.`})]:Ae("Set a retirement age later than your age now.")),oe("What\u2019s inside that number","w12",y("div",{className:"trio"},$(dn(v.live),"To live on"),$(dn(v.hill),"To finish the hill"),$(Jt(Math.round(v.expF)),`Monthly costs when you\u2019re ${p.at}`)),y("p",{className:"soft",style:"margin-top:12px",textContent:v.hill?"The hill counts what is still unsaved for the cottage, the farm and "+s()+", grown with inflation.":"Price the cottage, farm and bakery on the Dreams page to include them."}))]},review(){let p=u,M=ri(p,-1),v=x(p),P=x(M),k=b(p),V=b(M),q=qe("review-"+p),F=[...new Set([...Object.keys(k),...Object.keys(V)])].map(Y=>[Y,(k[Y]||0)-(V[Y]||0)]).sort((Y,pt)=>Math.abs(pt[1])-Math.abs(Y[1])).slice(0,5),tt=d(p).filter(Y=>Y.t==="out").sort((Y,pt)=>pt.a-Y.a).slice(0,4),Q=[["q1","What went well with money this month?"],["q2","Anything either of you regrets or worries about?"],["q3","What is coming up that costs money?"],["q4","One thing to do before the next money date"]];return[oe(_e("Money date, "+Hn(p),...Me()),"w7",y("p",{className:"soft",textContent:"Twenty minutes together once a month. Coffee, this page, no blame."}),y("div",{className:"stack",style:"margin-top:14px;gap:12px"},Q.map(([Y,pt])=>y("label",{},pt,y("textarea",{rows:2,maxLength:1500,value:q[Y]||"",onchange:_=>be("review-"+p,{[Y]:_.target.value})})))),y("div",{className:"form",style:"margin-top:14px"},["isaac","jenny"].map(Y=>y("button",{className:"btn "+(q[Y]?"":"quiet"),"aria-pressed":!!q[Y],textContent:q[Y]?`${Se[Y]} was here`:`${Se[Y]} joined`,onclick:()=>be("review-"+p,{[Y]:!q[Y]})})))),oe("The month in short","w5",y("div",{className:"trio"},$(Jt(v.out),"Spent"),$(v.in?Math.round((v.in-v.out)/v.in*100)+"%":"None","Kept")),y("p",{className:"soft",textContent:P.out?`${Jt(Math.abs(v.out-P.out))} ${v.out>P.out?"more":"less"} than ${Hn(M,{month:"long"})}.`:""}),Ot(Ft(p).slice(0,4))),oe("What changed","w6",P.out&&F.length?F.map(([Y,pt])=>y("div",{className:"row"},js(Y),y("span",{className:"t",textContent:Y}),y("b",{className:pt>0?"bad":"in",textContent:(pt>0?"+":"\u2212")+Jt(Math.abs(pt))}))):Ae("This compares with last month once you have two.")),oe("Biggest spends","w6",tt.length?tt.map(Y=>y("button",{className:"row",onclick:()=>kt(Y)},nn(Y.by,"s"),y("span",{className:"t"},Y.n||Y.c,y("small",{textContent:cn(Y.d,{day:"numeric",month:"short"})})),y("b",{textContent:Jt(Y.a)}))):Ae("Nothing logged yet."))]}},Wt=(p,M,v)=>y("div",{style:"margin-top:13px"},y("div",{className:"lr"},y("span",{className:"wi"},js(p),p),y("b",{textContent:v?`${Jt(M)} of ${Jt(v)}`:Jt(M)})),v?ai(M/v,M>v?"over":M/v<.7?"ok":""):ai(0),v&&y("small",{className:M>v?"bad":"soft",textContent:M>v?`${Jt(wn(M-v))} over`:`${Jt(wn(v-M))} left`})),Ht=p=>{let M=Math.max(1,...[p.own,p.owe].map(v=>fe(v,P=>Math.max(0,P[1]))));return y("div",{style:"display:grid;gap:12px;margin-top:14px"},[["We own",p.own],["We owe",p.owe]].map(([v,P])=>y("div",{},y("div",{className:"lr"},y("span",{textContent:v}),y("b",{textContent:Jt(fe(P,k=>k[1]))})),y("div",{className:"beam"},P.filter(k=>k[1]>0).map(k=>y("i",{style:`width:${k[1]/M*100}%;background:${k[2]}`}))),y("p",{className:"soft keyrow"},P.filter(k=>k[1]).map(k=>y("span",{style:`--c:${k[2]}`,textContent:`${k[0]} ${Jt(k[1])}`}))))))};function ue(p,M,v){p=p.map(F=>({n:F.n,o:F.o,r:F.k==="loan"?(F.r||0)/1200:0,e:F.emi}));let P=fe(p,F=>F.e)+M,k=[],V=0,q=0;for(;p.some(F=>F.o>.5);){if(++V>600)return{stuck:1};let F=P;for(let tt of p)if(tt.o>.5){let Q=tt.o*tt.r;q+=Q,tt.o+=Q;let Y=Math.min(tt.e,tt.o);tt.o-=Y,F-=Y}if(M>0)for(let tt of p.filter(Q=>Q.o>.5).sort(v)){let Q=Math.min(F,tt.o);if(tt.o-=Q,F-=Q,F<=0)break}for(let tt of p)tt.o<=.5&&!k.includes(tt.n)&&k.push(tt.n)}return{m:V,i:q,order:k}}function Oe(){let p=l("loans").filter(k=>k.o>0&&k.emi>0);if(!p.length)return null;let M=O==="avalanche"?(k,V)=>V.r-k.r:(k,V)=>k.o-V.o,v=ue(p,0,M),P=ue(p,L,M);return v.stuck||P.stuck?{stuck:1}:{...P,saveM:v.m-P.m,saveI:v.i-P.i}}function Xe(p,M){let v=Math.max(0,Math.round(p.at-p.now)),P=Math.max(1,(p.to-p.at)*12),k=p.inf/100,V=Math.pow(1+p.ret/100,1/12)-1,q=(1+p.post/100)/(1+k)-1,F=Math.pow(1+q,1/12)-1,tt=p.exp*Math.pow(1+k,v),Q=Math.abs(F)<1e-9?tt*P:tt*(1-Math.pow(1+F,-P))/F*(1+F),Y=fe(["house","farm","cafe"].map(r).filter(lt=>lt.a>0),lt=>Math.max(0,lt.a-(lt.s2||0)))*Math.pow(1+k,v),pt=Q+Y,_=v*12,B=M*Math.pow(1+V,_),K=V?(Math.pow(1+V,_)-1)/V:_,J=_?Math.max(0,(pt-B)/K):0,X=lt=>Array.from({length:v+1},(Ct,Dt)=>{let It=Dt*12;return[Dt?`Age ${p.now+Dt}`:"Now",M*Math.pow(1+V,It)+lt*(V?(Math.pow(1+V,It)-1)/V:It)]});return{y:v,need:pt,live:Q,hill:Y,expF:tt,will:B+p.sip*K,sip:J,ok:v>0&&B+p.sip*K>=pt,a:X(p.sip),b:X(J)}}async function A(){let p=P=>(P=String(P??""),/^[=+\-@]/.test(P)&&(P="'"+P),/[",\n]/.test(P)?'"'+P.replace(/"/g,'""')+'"':P),M=Object.fromEntries(bt().map(P=>[P.id,P.n])),v=[["Date","Type","Amount","Category","Note","Paid by","For","Wallet","To wallet"],...d(u).sort((P,k)=>P.d.localeCompare(k.d)).map(P=>[P.d,{in:"Received",out:"Spent",tr:"Moved"}[P.t],P.a,P.c,P.n,Se[P.by],Se[P.f],M[P.w]||"",M[P.w2]||""])].map(P=>P.map((k,V)=>V===2?k:p(k)).join(",")).join(`
`);try{let P=await window.claude?.use("downloads");if(!P)throw 0;await P.save({filename:`money-${u}.csv`,data:"\uFEFF"+v})}catch{try{await navigator.clipboard.writeText(v),Re("Copied as text. Paste it into a sheet")}catch{Re("Saving files isn\u2019t available here")}}}let at=[["overview","Overview"],["entries","Entries"],["budgets","Budgets"],["accounts","Accounts"],["bills","Bills"],["goals","Goals"],["wealth","Wealth"],["future","Retirement"],["review","Money date"]],ft=p=>{g=p,D&&n()};function ut(){return D?[y("div",{className:"tabs",role:"group","aria-label":"Money sections"},at.map(([p,M])=>y("button",{"aria-pressed":p===g,onclick:()=>{g=p,n();let v=document.querySelector(".tabs").getBoundingClientRect().top+scrollY-12;scrollY>v&&scrollTo(0,v)}},M))),...xt[g]()]:[y("section",{className:"pane lock"},...dt())]}function gt(){Rt(),qt();let p=Object.entries(o().hist||{}).sort().slice(-12);if(xe("nw")&&ce("nw",[{pts:p.map(([M,v])=>[Hn(M,{month:"short",year:"2-digit"}),v]),c:"#8fc7a8",fill:1}],dn,!1),xe("yr")&&le("yr",Array.from({length:yn()?6:12},(M,v)=>{let P=ri(Zt().slice(0,7),v-(yn()?5:11)),k=x(P);return[Hn(P,{month:"short"}),k.in,k.out]})),xe("cf")){let M=Et(Sn(Zt(),60)),v=he().cash,P=wt(),k=fe($t().filter(Q=>!Q.inc),Q=>Q.a*(ad[Q.f]||1))+fe(l("loans").filter(Q=>Q.o>0),Q=>Q.emi||0),V=P?Math.max(0,(P.out-k)/30.4):0,q=v,F=[1e15,""],tt=Array.from({length:61},(Q,Y)=>{let pt=Sn(Zt(),Y);return q+=fe(M.filter(_=>_.d===pt),_=>_.a)-(Y?V:0),q<F[0]&&(F=[q,pt]),[cn(pt,{day:"numeric",month:"short"}),q]});ce("cf",[{pts:tt,c:F[0]<0?"#e09a86":"#8fb6ca",fill:1}]),xe("cfMsg").textContent=F[0]<0?`You could run short around ${cn(F[1],{day:"numeric",month:"long"})}, by about ${Jt(Math.round(-F[0]))}.`:`The lowest point is about ${Jt(Math.round(F[0]))}, around ${cn(F[1],{day:"numeric",month:"long"})}.`}if(xe("fut")){let M={now:35,at:55,to:85,exp:Math.round((wt()?.out>5e3?wt().out:6e4)/1e3)*1e3,inf:6,ret:11,post:7,sip:fe(l("assets"),P=>P.sip||0)||2e4,...o().plan||{}},v=Xe(M,fe(l("assets").filter(P=>P.k!=="real_estate"),P=>P.v));ce("fut",[{pts:v.b,c:"#d9a86a",dash:[6,5]},{pts:v.a,c:"#8fc7a8",fill:1}])}}return{page:ut,gate:Lt,quick:N,tab:ft,setPin(){D||!W()?p():Lt(p);function p(){S="new",C="",Z=()=>{},En("Money PIN",()=>y("div",{className:"lock",style:"width:auto;padding:0"},...dt()))}},hasPin:()=>!!W(),open:()=>D,leave(){St(),S="",Z=null},after:gt,tick(){}}}var cd={wrong:"That name and password don\u2019t match.",wait:i=>`Too many tries. Wait ${i||5} minutes, then try again.`,off:"This account is paused. The admin can open it again.",offline:"Can\u2019t reach the hill right now. Check your internet and try again.",busy:"Someone else is saving. Try again in a moment.",short:"Use at least 8 characters, and not your own name.",same:"Pick a different password from the one-time one.",server:"Something went wrong on our side. Try again.",taken:"That name is already used.",homes:"That family already has two people with full access. Add them as look only.",otherfam:"This link belongs to one family, and that account isn\u2019t in it.",gonelink:"This link has been replaced. Ask for the new one.",closed:"Sign-ups have just closed. Ask the admin to open them again.",famtaken:"There is already a family with that name.",nofam:"Pick a family first.",self:"You can\u2019t do that to your own account.",bad:"Check the name and try again.",signin:"You were signed out. Sign in again.",full:"There is no more room for people."},As=i=>{let t=cd[i.err];return typeof t=="function"?t(i.msg):t||cd.server},Mi=(i,t)=>{let e=y("input",{required:!0,...t}),n=y("div",{className:"pw"},e);if(t.type==="password"){let s=y("button",{type:"button",textContent:"Show","aria-label":"Show password",onclick:()=>{let r=e.type==="password";e.type=r?"text":"password",s.textContent=r?"Hide":"Show"}});n.append(s)}return[e,y("label",{},i,n)]},jl=(i,t,e,n,s,...r)=>{let a=y("p",{className:"err",role:"alert"}),o=y("button",{className:"btn big",textContent:n}),l=y("form",{className:"login"},y("img",{src:"mark.png",alt:"",className:"logo"}),y("h1",{textContent:i}),y("p",{textContent:t}),e.map(c=>c[1]),a,o,...r);return l.onsubmit=async c=>{if(c.preventDefault(),o.disabled)return;a.textContent="",o.disabled=!0,o.textContent="One moment";let h=await s();o.disabled=!1,o.textContent=n,h&&(a.textContent=h,l.classList.remove("no"),l.offsetWidth,l.classList.add("no"))},l},Ql=(i,t)=>y("button",{type:"button",className:"plain",textContent:i,onclick:t});function Ja(i,t){let e=Mi("Name",{autocomplete:"username",autocapitalize:"words",spellcheck:!1,name:"username",maxLength:40}),n=Mi("Password",{type:"password",autocomplete:"current-password",name:"password"}),s=y("div",{className:"foot"});xe("gateIn").replaceChildren(jl("Buttercup Hill","Sign in to come home.",[e,n],"Open the gate",async()=>{let r=await Yl(e[0].value,n[0].value);if(!r.t)return As(r);r.you.must?tc(i,n[0].value):i()},s)),t&&(xe("gateIn").querySelector(".err").textContent=As({err:t})),innerWidth>820&&e[0].focus(),Zl().then(r=>{s.isConnected&&(r.fam&&(xe("gateIn").querySelector("h1+p").textContent=`The home of ${r.fam}.`),r.gone&&(xe("gateIn").querySelector(".err").textContent=As({err:"gonelink"})),r.open&&s.isConnected&&s.replaceChildren(Ql("New here? Create an account",()=>tm(i,r.fam))))})}function tm(i,t){let e=Mi("Your name",{autocomplete:"username",autocapitalize:"words",spellcheck:!1,name:"username",maxLength:40}),n=Mi("Your family",{maxLength:40,placeholder:"Isaac and Jenny",required:!1}),s=Mi("Choose a password",{type:"password",autocomplete:"new-password",minLength:8});xe("gateIn").replaceChildren(jl("Join the hill",t?`You are joining ${t}. The admin lets you in.`:"The admin will place you with your family.",t?[e,s]:[e,n,s],"Create my account",async()=>{let r=await $l(e[0].value,s[0].value,n[0].value);if(!r.t)return As(r);i()},y("small",{className:"soft fine",textContent:"What you save is kept in Google Sheets that belong to the admin, who can open them."}),Ql("I already have an account",()=>Ja(i))))}function dd(i){let t=y("p",{textContent:"Your account is ready. The admin still has to place you with your family. This page opens by itself when that is done."});xe("gateIn").replaceChildren(y("div",{className:"login"},y("img",{src:"mark.png",alt:"",className:"logo"}),y("h1",{textContent:`Hello, ${Ve()?.name}`}),t,y("button",{className:"btn big",textContent:"Check now",onclick:()=>Ya()}),y("div",{className:"foot"},Ql("Sign out",async()=>{await Ss(),location.reload()})))),Ya()}function tc(i,t){let e=Mi("One-time password",{type:"password",autocomplete:"current-password"}),n=Mi("New password",{type:"password",autocomplete:"new-password",minLength:8}),s=Mi("New password again",{type:"password",autocomplete:"new-password"});xe("gateIn").replaceChildren(jl(`Welcome, ${Ve()?.name||""}`,"Choose your own password. Only you will know it.",t?[n,s]:[e,n,s],"Save and go in",async()=>{if(n[0].value!==s[0].value)return"The two new passwords don\u2019t match.";let r=await $a(t||e[0].value,n[0].value);if(!r.ok)return As(r);i()})),n[0].focus()}var ec=()=>En("Change password",i=>{let t=Mi("Current password",{type:"password",autocomplete:"current-password"}),e=Mi("New password",{type:"password",autocomplete:"new-password",minLength:8}),n=y("p",{className:"err",role:"alert"}),s=y("form",{className:"stack login"},t[1],e[1],n,y("button",{className:"btn",textContent:"Change password"}));return s.onsubmit=async r=>{r.preventDefault();let a=await $a(t[0].value,e[0].value);if(!a.ok){n.textContent=As(a);return}i(),Re("Password changed")},s}),em=i=>{if(!i)return"Not signed in yet";let t=(Date.now()-i)/6e4,e=(n,s)=>`Signed in ${n} ${s}${n===1?"":"s"} ago`;return t<2?"Signed in just now":t<60?e(t|0,"minute"):t<1440?e(t/60|0,"hour"):e(t/1440|0,"day")},hd={master:"Admin",member:"Full access",viewer:"Look only",waiting:"Waiting for a family"},Kl=y("div",{className:"hist"}),ud=i=>i.length?i.map(t=>y("div",{className:"row"},y("time",{textContent:new Date(t[0]).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}),y("span",{className:"t"},y("b",{textContent:t[1]})," "+(t[4]||" ")[0].toLowerCase()+(t[4]||"").slice(1),y("small",{textContent:[t[2],t[3],t[5]].filter(Boolean).join(", ")})))):[Ae("Nothing found.")];function fd(i){let t=null,e=!1,n="",s=()=>t.hist.filter(L=>!n||L.join(" ").toLowerCase().includes(n)),r=async(L,O={})=>{e=!0,i();let D=await Ui("admin",{do:L,...O});if(e=!1,D.ok)t=D;else{if(D.err==="signin")return sessionStorage.setItem("bh.why","signin"),await Ss(),location.reload();Re(As(D))}return i(),D.show&&En("One-time password for "+D.show.name,T=>y("div",{className:"stack",style:"gap:14px"},y("p",{className:"once",textContent:D.show.pw}),y("p",{className:"soft",textContent:`Give this to ${D.show.name} in person or on a call. It works once, then they choose their own. It won\u2019t be shown again.`}),y("div",{className:"form"},te("Copy",async()=>{try{await navigator.clipboard.writeText(D.show.pw),Re("Copied")}catch{Re("Select it and copy")}},"quiet"),te("Done",T)))),D.ok},a=L=>t.fams.find(O=>O.id===L)?.name||"",o=()=>[...t.fams.map(L=>[L.id,L.name]),["new","A new family"]],l=[["member","Full access: plans, home and money"],["viewer","Look only: no changes, no money"],["master","Admin: runs this control room"]],c=(L,O,D,T)=>{Ce(L,[...O,["fam","Family","select",D.fam||t.fams[0]?.id,o()],["famname","Name of the new family","text",D.note||"",{optional:1,ph:"Ravi and Mary"}],["role","What they can do","select",D.role||"member",l]],T);let C=[...document.querySelectorAll("#sheet select")],S=[...document.querySelectorAll("#sheet label")].find(H=>H.textContent.startsWith("Name of the new")),U=()=>{let H=C[1].value==="master";C[0].closest("label").hidden=H,S.hidden=H||C[0].value!=="new"};C.forEach(H=>H.addEventListener("change",U)),U()},h=()=>c("Add a person",[["name","Their name","text",""]],{},L=>r("add",L)),d=L=>{let O=t.fams.find(D=>D.id===L.want)||t.fams.find(D=>L.note&&D.name.toLowerCase()===L.note.toLowerCase());c("Place "+L.name,[],{fam:L.fam||O?.id||(L.note?"new":""),note:O?"":L.note,role:L.role==="waiting"?"member":L.role},D=>r("assign",{id:L.id,...D}))},f=L=>En(`Remove ${L.name}?`,O=>y("div",{className:"stack",style:"gap:14px"},y("p",{className:"soft",textContent:"Their account is deleted and can\u2019t be brought back. What the family shared stays with the family. Their private pages stay in the sheet but nobody can open them in the app."}),y("div",{className:"form"},te("Keep account",O,"quiet"),te("Remove "+L.name,()=>{O(),r("remove",{id:L.id})})))),m=L=>En(L.name,O=>y("div",{className:"stack"},[["Family and access",[a(L.fam),hd[L.role]].filter(Boolean).join(", "),()=>d(L)],["Rename","What they type to sign in",()=>Ce("Rename "+L.name,[["name","Name","text",L.name]],D=>r("name",{id:L.id,name:D.name}))],["Reset password","Makes a new one-time password and signs them out",()=>r("reset",{id:L.id})],L.role==="member"&&[L.money?"Close Money for them":"Open Money for them",L.money?"They won\u2019t see any amounts":"They will see the family\u2019s money",()=>r("money",{id:L.id,v:L.money?0:1})],["Sign out everywhere","On every phone and computer",()=>r("out",{id:L.id})],[L.off?"Open account":"Pause account",L.off?"They can sign in again":"They can\u2019t sign in until you open it",()=>r("off",{id:L.id,v:L.off?0:1})],["Remove account","Deletes it for good",()=>f(L)]].filter(Boolean).map(([D,T,C])=>y("button",{className:"row",onclick:()=>{O(),C()}},y("span",{className:"t"},y("b",{textContent:D}),y("small",{textContent:T})))))),x=L=>y("div",{className:"who"},y("i",{className:"face "+(L.home||"both"),textContent:L.name[0].toUpperCase()}),y("div",{className:"t"},y("b",{textContent:L.name+(L.you?" (you)":"")}),y("small",{textContent:`${hd[L.role]}. ${L.off?"Paused":L.must?"Has not chosen a password yet":em(L.seen)}${L.role==="member"&&!L.money?". Money closed":""}${L.role==="waiting"&&L.note?". Says: "+L.note:""}`})),L.role==="waiting"&&te("Place",()=>d(L),"sm"),!L.you&&te("Manage",()=>m(L),"quiet sm")),b=L=>location.origin+location.pathname.replace(/index\.html$/,"")+(L?"?f="+L:""),g=async(L,O)=>{try{await navigator.clipboard.writeText(L),Re(O)}catch{En("Link",()=>y("p",{className:"once",style:"font-size:1rem",textContent:L}))}},u=async L=>{let O=b(L.code);if(navigator.share&&matchMedia("(pointer:coarse)").matches)try{await navigator.share({title:"Buttercup Hill",text:"Our home, "+L.name,url:O});return}catch(D){if(D.name==="AbortError")return}g(O,"Link for "+L.name+" copied")},I=L=>En(L.name,O=>y("div",{className:"stack"},y("p",{className:"once",style:"font-size:.95rem",textContent:b(L.code)}),[["Rename family","Also renames their sheet",()=>Ce("Rename family",[["name","Family name","text",L.name]],D=>r("famname",{id:L.id,name:D.name}))],["Make a new link","The old link stops letting people sign in",()=>r("relink",{id:L.id})]].map(([D,T,C])=>y("button",{className:"row",onclick:()=>{O(),C()}},y("span",{className:"t"},y("b",{textContent:D}),y("small",{textContent:T})))))),R=()=>{let L=t.door;if(!L.open)return"Off. Only people with an account can come in.";if(!L.until)return"On until you turn it off. New people still wait for you to place them.";let O=Math.max(1,Math.round((L.until-Date.now())/6e4));return`On, closes by itself in ${O>90?Math.round(O/60)+" hours":O+" minutes"}. New people still wait for you to place them.`},E=()=>{let L=y("button",{type:"button",className:"switch",role:"switch","aria-checked":!!t.door.open,"aria-label":"Let new people sign up",disabled:e,onclick:()=>r("door",{h:t.door.open?-1:24})},y("i"));return oe("Links and sign-ups","",y("div",{className:"row"},y("span",{className:"t"},"Master link",y("small",{textContent:"Keep this one for yourself. Every account can sign in here. Give each family their own link instead."})),te("Copy",()=>g(b(),"Master link copied"),"quiet sm")),y("div",{className:"row"},y("span",{className:"t"},"Let new people sign up",y("small",{textContent:R()})),L),t.door.open&&y("div",{style:"margin:6px 0 4px"},oi([[1,"1 hour"],[24,"1 day"],[168,"1 week"],[0,"Until I close it"]],null,O=>r("door",{h:O}),"Keep sign-ups open for")))};return{load:()=>r("view"),page(){if(!t)return[oe("People","w7",Ae(e?"Opening the control room":"The control room could not be opened."),!e&&te("Try again",()=>r("view")))];Kl.replaceChildren(...ud(s()));let L=t.users.filter(D=>D.role==="waiting"),O=t.users.filter(D=>D.role==="master");return[y("div",{className:"col w7"},L.length?oe("Waiting to join","",L.map(x)):null,...t.fams.map(D=>{let T=t.users.filter(C=>C.fam===D.id);return oe(_e(D.name,te("More",()=>I(D),"quiet sm")),"",y("div",{className:"famacts"},te("Share their link",()=>u(D),"sm"),te("Look inside",()=>Js(D.id),"quiet sm"),y("a",{className:"btn quiet sm",href:D.sheet,target:"_blank",rel:"noopener",textContent:"Their sheet"})),T.length?T.map(x):Ae("Nobody here yet. Add a person, or place someone who signs up."))}),y("div",{className:"form"},te("Add a person",h),te("Add a family",()=>Ce("Add a family",[["name","Family name","text","",{ph:"Ravi and Mary"}]],D=>r("fam",D)),"quiet"))),y("div",{className:"col w5"},E(),oe("Admin","",O.map(x),y("button",{className:"row",onclick:ec},y("span",{className:"t"},"Your password"),y("b",{textContent:"Change"})),y("button",{className:"row",onclick:async()=>{await Ss(),location.reload()}},y("span",{className:"t",textContent:"Sign out"})),y("a",{className:"row",href:t.sheet,target:"_blank",rel:"noopener"},y("span",{className:"t"},"Master sheet",y("small",{textContent:`Accounts and ${t.lines} lines of history from every family`})),y("b",{textContent:"Open"})),y("p",{className:"soft",style:"margin-top:12px",textContent:"Habits, sleep and journal pages never show here. They are kept in the master sheet\u2019s hidden \u201CApp data\u201D tab, which its owner is able to open."}))),oe(_e("History",te(e?"Loading":"Refresh",()=>r("view"),"quiet sm")),"w12",y("input",{type:"search",placeholder:"Search the last 80 changes","aria-label":"Search history",value:n,oninput:D=>{n=D.target.value.toLowerCase(),Kl.replaceChildren(...ud(s()))}}),Kl)]}}}var _s=null,Gr="wait",Nn="home",Hr=null,Fe=null;var ni=Zt().slice(0,7),Ci=Zt(),Tl="all",C_={},za=()=>Ve()?.role==="master"&&!Di(),Fl=()=>Ve()?.role==="viewer",Gu=i=>!!0||(za()?i==="room":i!=="room"&&(Fl()?i!=="me"&&(i!=="money"||!!Ve()?.view):i!=="money"||!!Ve()?.money)),gn=()=>_s||"isaac",yi=()=>gn()==="isaac"?"jenny":"isaac",Ri=nd(gn),vs=()=>qe("home"),en=i=>be("home",i),Ms=()=>{let i=new Date;return i.getHours()+i.getMinutes()/60},Cl=()=>Hr??Ms(),Dp=i=>i>=5.2&&i<7.3?"dawn":i>=7.3&&i<17?"day":i>=17&&i<19.3?"dusk":"night",Up=()=>[["both","Both"],...is()],Ol=()=>Object.keys(Zs()).filter(i=>/^plan-/.test(i)).flatMap(i=>fn(qe(i).t).map(t=>({...t,doc:i})));function Wr(i,t=Ol()){return t.filter(e=>e.rep?e.d<=i&&(e.rep==="daily"||e.rep==="weekly"&&Qe(i,e.d)%7===0||e.rep==="monthly"&&(e.d.slice(8)===i.slice(8)||+e.d.slice(8)>+i.slice(8)&&Sn(i,1).slice(8)==="01")||e.rep==="yearly"&&e.d.slice(5)===i.slice(5)):e.d===i).map(e=>({...e,on:i,ok:e.rep?!!e.done?.[i]:!!e.ok})).sort((e,n)=>(e.at||"99").localeCompare(n.at||"99"))}var Fp=i=>{be(i.doc,{t:{[i.id]:i.rep?{done:{[i.on]:!i.ok}}:{ok:!i.ok}}}),i.ok||Re(i.sp?"Celebrated":"Done")},Vr=(i,t=Zt())=>Ce(i?"Edit plan":"Add a plan",[["x","What","text",i?.x,{ph:"Site visit, dinner out, dentist"}],["d","Date","date",i?.d||t,{half:1}],["at","Time","time",i?.at,{optional:1,half:1}],["who","For","select",i?.who||"both",Up()],["rep","Repeats","select",i?.rep||"",[["","Just once"],["daily","Every day"],["weekly","Every week"],["monthly","Every month"],["yearly","Every year"]]],["sp","Kind","select",i?.sp?"1":"",[["","Plan"],["1","Special day to count down to"]]]],e=>{let n=e.rep?"plan-rep":"plan-"+e.d.slice(0,7),s=i?.id||Ke();i&&i.doc!==n&&be(i.doc,{t:{[s]:{del:1}}}),be(n,{t:{[s]:{...e,ok:!!i?.ok&&!e.rep}}}),Nn==="plan"&&(Ci=e.d,ni=e.d.slice(0,7)),kn()},i&&[["Delete",()=>{be(i.doc,{t:{[i.id]:{del:1}}}),Re("Plan deleted",()=>be(i.doc,{t:{[i.id]:{del:0}}}))}]]),Sp=i=>y("div",{className:"row"+(i.ok?" done":"")},y("button",{className:"tick",textContent:"\u2713","aria-pressed":i.ok,"aria-label":"Done: "+i.x,onclick:()=>Fp(i)}),y("button",{className:"row",style:"border:0;padding:0",onclick:()=>Vr(i)},y("span",{className:"t"},i.x,y("small",{textContent:(i.at?Es(Kr(i.at)):"Any time")+(i.rep?", "+i.rep:"")}))),nn(i.who||"both","s")),wp=()=>Ol().filter(i=>i.sp).map(i=>{let t=i.d;return i.rep==="yearly"&&(t=Zt().slice(0,4)+i.d.slice(4),t<Zt()&&(t=+Zt().slice(0,4)+1+i.d.slice(4))),{...i,next:t}}).filter(i=>i.next>=Zt()).sort((i,t)=>i.next.localeCompare(t.next));function R_(i){let t=[],e=y("div",{className:"strip"});return e.append(y("div",{className:"track"},y("i",{style:`width:${Ge((Ms()-5)/19)*100}%`}))),e.append(...[[6,"6 am"],[9,"9 am"],[12,"Noon"],[15,"3 pm"],[18,"6 pm"],[21,"9 pm"]].map(([n,s])=>y("span",{className:"hr",style:`left:${(n-5)/19*100}%`,textContent:s})),...i.filter(n=>n.at).map(n=>{let s=Ge((Kr(n.at)-5)/19)*100,r=t.findIndex(a=>s>a);return r<0&&(r=t.length),t[r]=s+21,y("button",{className:"flag "+(n.who||"both")+(n.ok?" done":"")+(s>80?" endcap":""),style:`left:${s}%;top:${6+r%3*54}px`,onclick:()=>Fp(n),"aria-pressed":n.ok},n.x,y("small",{textContent:Es(Kr(n.at))}))}),y("div",{className:"now",style:`left:${Ge((Ms()-5)/19)*100}%`})),y("div",{className:"sky",tabIndex:0,"aria-label":"Timeline of today"},e)}var Ep=()=>fn(vs().notes).sort((i,t)=>(t.t||0)-(i.t||0)),Bu=i=>Ce(i?"Edit note":"Leave a note",[["x","Note","area",i?.x]],t=>en({notes:{[i?.id||Ke()]:{x:t.x,by:i?.by||gn(),t:i?.t||Date.now()}}}),i&&[["Take it down",()=>en({notes:{[i.id]:{del:1}}})]]),I_=i=>{let t=qe("pulse")[i]||{};return t.d===Zt()?t:{h:0,n:t.n||0}};function Tp(i){let t=i===gn()?{h:Ri.habits().filter(s=>Ri.day().done?.[s.id]).length,n:Ri.habits().length}:I_(i),e=Wr(Zt()).find(s=>!s.ok&&[i,"both"].includes(s.who||"both")),n=y("div",{className:"ring",style:`--p:${t.n?t.h/t.n*100:0};--c:${i==="isaac"?"#63b3bf":"#ee8da6"}`},nn(i));return y("div",{className:"person"},n,y("b",{textContent:Se[i]}),y("div",{className:"soft",textContent:t.n?`${t.h} of ${t.n} habits`:"Not here yet"}),y("div",{className:"soft",textContent:e?`Next: ${e.x}${e.at?", "+Es(Kr(e.at)):""}`:"Nothing left today"}))}function P_(){let i=Ms(),t=Wr(Zt()),e=t.filter(s=>!s.ok),n=e.filter(s=>s.who!==yi()).length;return[(i<4?"Still up":i<12?"Good morning":i<17?"Good afternoon":"Good evening")+", "+Se[gn()],new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})+". "+(t.length?e.length?`${n?n+(n>1?" things":" thing")+" left for you today.":"You are done for today."}`:"Everything is done. The bakery lights are on.":"Nothing planned yet.")]}var N_=()=>{let i=y("output",{textContent:Es(Cl())}),t=y("input",{type:"range",min:0,max:23.9,step:.1,value:Cl(),"aria-label":"See the hill at another time",oninput:n=>{Hr=+n.target.value,i.textContent=Es(Hr),e.setAttribute("aria-pressed",!1),Pl()}}),e=y("button",{textContent:"Live","aria-pressed":Hr===null,onclick:()=>{Hr=null,t.value=Ms(),i.textContent=Es(Ms()),e.setAttribute("aria-pressed",!0),Pl()}});return y("div",{id:"clock"},i,t,e)},qs=(i,t,e,...n)=>y("header",{className:"hero"+(e?" low":""),id:"hero"},y("h1",{textContent:i}),y("p",{textContent:t}),...n),qr={house:{n:"The cottage",s:"A small, beautiful house with our own gym",cam:"me"},farm:{n:"The farm",s:"Cows, hens and a timber barn",cam:"house"},cafe:{n:"",s:"Our bakery and caf\xE9 on the hill",cam:"plan"},free:{n:"Freedom fund",s:"Enough to live on, for good",cam:"money"}},Qi=()=>vs().sign||"Buttercup Bakehouse",Wu=i=>({...qr[i],n:i==="cafe"?Qi():qr[i].n,...qe("wealth").goals?.["dream-"+i]||{},k:i}),ku=()=>{let i=Object.keys(qr).map(Wu).filter(t=>t.a>0);return i.length?fe(i,t=>Math.min(t.s2||0,t.a))/fe(i,t=>t.a):0},Xu={home(){let i=Wr(Zt()),t=vs(),e=t.meals?.[Zt()]?.d,n=fn(t.shop).filter(l=>!l.ok),s=Op(),r=wp()[0],[a,o]=P_();return[qs(a,o,0,N_()),oe(_e("Today on the hill",te("Add plan",()=>Vr(),"sm")),"w12",R_(i)),oe(_e("To do",y("span",{className:"soft",textContent:i.length?`${i.filter(l=>l.ok).length} of ${i.length} done`:""})),"",i.length?i.map(Sp):Ae("Add the first thing you two want done today.")),oe("The two of us","",y("div",{className:"duo2"},Tp("isaac"),Tp("jenny"))),oe(_e("Around the house",te("Open",()=>ii("house"),"quiet sm")),"",y("button",{className:"row",onclick:()=>Ap(Zt(),"d")},y("span",{className:"t"},"Dinner tonight",y("small",{textContent:e?e.x+(e.by?`, ${Se[e.by]} cooks`:""):"Not decided yet"}))),y("button",{className:"row",onclick:()=>ii("house")},y("span",{className:"t"},"Shopping",y("small",{textContent:n.length?n.slice(0,4).map(l=>l.x).join(", ")+(n.length>4?` and ${n.length-4} more`:""):"List is clear"})),y("b",{textContent:n.length||""})),y("button",{className:"row",onclick:()=>ii("house")},y("span",{className:"t"},"Chores",y("small",{textContent:s.length?s.slice(0,3).map(l=>l.x).join(", "):"All caught up"})),y("b",{textContent:s.length||""}))),oe(_e("Fridge notes",te("Add",()=>Bu(),"quiet sm")),"w7",Ep().length?y("div",{className:"notes"},Ep().slice(0,8).map(l=>y("button",{className:"note "+l.by,onclick:()=>Bu(l)},l.x,y("small",{textContent:Se[l.by]||""})))):Ae("Leave something sweet, or a reminder. It shows on both phones.")),oe(_e("Our retirement hill",te("Open",()=>ii("dreams"),"quiet sm")),"w5",y("div",{className:"num",textContent:Math.round(ku()*100)+"%"}),ai(ku()),y("p",{className:"soft",style:"margin-top:8px",textContent:"Saved towards the cottage, the farm and "+Qi()+". More cows arrive as this grows."}),r&&y("div",{className:"count"},y("div",{className:"num",textContent:Qe(r.next)}),y("span",{},r.x,y("small",{className:"soft",style:"display:block",textContent:(Qe(r.next)===1?"day":"days")+" to go"}))))]},plan(){let i=Ol().filter(c=>Tl==="all"||(c.who||"both")===Tl||c.who==="both"),t=+ni.slice(0,4),e=+ni.slice(5)-1,n=(new Date(t,e,1).getDay()+6)%7,s=new Date(t,e+1,0).getDate(),r=Math.ceil((n+s)/7)*7,a=Wr(Ci,i),o=yn(),l=wp();return[qs("Our plans","Tap a day to see it. Both of you can add and change anything here.",1),oe(_e(Hn(ni),te("\u2039",()=>{ni=ri(ni,-1),Ci=ni+"-01",kn()},"quiet sm"),te("Today",()=>{ni=Zt().slice(0,7),Ci=Zt(),kn()},"quiet sm"),te("\u203A",()=>{ni=ri(ni,1),Ci=ni+"-01",kn()},"quiet sm")),"w8",y("div",{style:"max-width:420px;margin-bottom:12px"},oi([["all","Everyone"],...is()],Tl,c=>{Tl=c,kn()},"Whose plans")),y("div",{className:"cal"},["M","T","W","T","F","S","S"].map(c=>y("span",{textContent:c})),Array.from({length:r},(c,h)=>{let d=Zt(new Date(t,e,h-n+1,12)),f=Wr(d,i);return y("button",{className:"day"+(d.slice(0,7)!==ni?" out":"")+(d===Zt()?" today":""),"aria-pressed":d===Ci,"aria-label":cn(d,{day:"numeric",month:"long"})+(f.length?`, ${f.length} plans`:""),onclick:()=>{Ci=d,kn()},ondblclick:()=>Vr(null,d)},y("b",{textContent:+d.slice(8)}),o?y("div",{className:"dots"},f.slice(0,3).map(m=>y("i",{className:m.who||"both"}))):[f.slice(0,3).map(m=>y("span",{className:"chip "+(m.who||"both"),textContent:m.x})),f.length>3&&y("span",{className:"soft",style:"font-size:.74rem",textContent:`${f.length-3} more`})])}))),oe(_e(Ci===Zt()?"Today":cn(Ci,{weekday:"long",day:"numeric",month:"long"}),te("Add plan",()=>Vr(null,Ci),"sm")),"",a.length?a.map(Sp):Ae("Nothing on this day."),y("h2",{style:"font-size:1.2rem;margin:20px 0 4px",textContent:"Counting down"}),l.length?l.slice(0,5).map(c=>y("button",{className:"row count",onclick:()=>Vr(c)},y("span",{className:"num",textContent:Qe(c.next)}),y("span",{className:"t"},c.x,y("small",{textContent:cn(c.next,{day:"numeric",month:"long",year:"numeric"})})))):Ae("Add birthdays, your anniversary or a trip as a special day."))]},house(){let i=vs(),t=Sn(Zt(),-((ns(Zt()).getDay()+6)%7)),e=fn(i.shop).sort((a,o)=>!!a.ok-!!o.ok||(a.t||0)-(o.t||0)),n=fn(i.chores).map(a=>({...a,next:a.last?Sn(a.last,a.ev):Zt()})).sort((a,o)=>a.next.localeCompare(o.next)),s=fn(i.docs).sort((a,o)=>(a.d||"9").localeCompare(o.d||"9")),r=y("input",{id:"shopIn",placeholder:"Milk, atta, coffee","aria-label":"Add to shopping list",maxLength:60});return[qs("The farmhouse","Meals, shopping and the everyday things that keep home running.",1),oe("This week\u2019s table","w12",y("div",{className:"menu"},Array.from({length:7},(a,o)=>{let l=Sn(t,o),c=i.meals?.[l]||{};return y("div",{className:"mday"+(l===Zt()?" today":"")},y("b",{textContent:cn(l,{weekday:"short",day:"numeric"})}),[["l","Lunch"],["d","Dinner"]].map(([h,d])=>{let f=c[h]?.x?c[h]:null;return y("button",{className:f?"f":"",onclick:()=>Ap(l,h)},y("small",{textContent:f&&f.by?`${d}, ${Se[f.by]}`:d}),f?f.x:"")}))}))),oe(_e("Shopping",e.some(a=>a.ok)&&te("Clear ticked",()=>{let a=e.filter(o=>o.ok);en({shop:Object.fromEntries(a.map(o=>[o.id,{del:1}]))}),Re("Cleared",()=>en({shop:Object.fromEntries(a.map(o=>[o.id,{del:0}]))}))},"quiet sm")),"",y("form",{className:"form",onsubmit:a=>{a.preventDefault();let o=r.value.split(",").map(c=>c.trim()).filter(Boolean);if(!o.length)return;r.value="";let l={};o.forEach((c,h)=>l[Ke()+h]={x:c,by:gn(),t:Date.now()+h}),en({shop:l}),setTimeout(()=>xe("shopIn")?.focus())}},r,y("button",{className:"btn",textContent:"Add"})),e.length?e.map(a=>y("div",{className:"row"+(a.ok?" done":"")},y("button",{className:"tick",textContent:"\u2713","aria-pressed":!!a.ok,"aria-label":"Got "+a.x,onclick:()=>en({shop:{[a.id]:{ok:!a.ok}}})}),y("span",{className:"t",textContent:a.x}),nn(a.by,"s"))):Ae("Separate items with commas to add several at once.")),oe(_e("Chores",te("Add",()=>Cp(),"quiet sm")),"",n.length?n.map(a=>{let o=Qe(a.next);return y("div",{className:"row"},y("button",{className:"row",style:"border:0;padding:0",onclick:()=>Cp(a)},nn(a.who,"s"),y("span",{className:"t"},a.x,y("small",{className:o<0?"bad":"",textContent:o<0?`${-o} days late`:o===0?"Due today":`In ${o} days`}))),te("Done",()=>{let l=a.last||"";en({chores:{[a.id]:{last:Zt(),...a.turn?{who:a.who==="isaac"?"jenny":"isaac"}:{}}}}),Re("Nice work",()=>en({chores:{[a.id]:{last:l,who:a.who}}}))},"quiet sm"))}):Ae("Add things like laundry or paying the maid, and take turns.")),oe(_e("Papers and renewals",te("Add",()=>Rp(),"quiet sm")),"",s.length?s.map(a=>y("button",{className:"row",onclick:()=>Rp(a)},y("span",{className:"t"},a.x,y("small",{textContent:[a.w,a.d&&`renews ${cn(a.d,{day:"numeric",month:"short",year:"numeric"})}`].filter(Boolean).join(", ")})),a.d&&y("b",{className:Qe(a.d)<30?"bad":"",textContent:Qe(a.d)<0?"Expired":Qe(a.d)+" d"}))):Ae("Insurance, passports, the car\u2019s PUC. Note where each one is kept and when it renews, never its number or password."))]},me(){return[qs(Se[gn()]+"\u2019s corner","Your habits, health and journal. No other sign-in can open this page.",1),...Ri.page()]},dreams(){let i=fn(vs().wish).sort((t,e)=>!!t.ok-!!e.ok);return[qs("The hill we\u2019re building","Tap a dream to walk up to it.",1),...Object.keys(qr).map(t=>{let e=Wu(t),n=e.a?Ge((e.s2||0)/e.a):0;return y("button",{className:"dream "+t,onclick:()=>{Fe?.go(qr[t].cam,.05),scrollTo({top:0,behavior:Fi?"auto":"smooth"}),setTimeout(()=>D_(e),Fi?0:1500)}},L_(t),y("h2",{textContent:e.n}),y("span",{textContent:e.s}),ai(n),y("small",{style:"margin-top:7px",textContent:e.a?`${Math.round(n*100)}% saved${e.y?`, by ${e.y}`:""}${qn.open()?`. ${dn(e.s2||0)} of ${dn(e.a)}`:""}`:"Set a cost and a year"}))}),oe(_e("Before we get there",te("Add",()=>Ce("Add a wish",[["x","Something to do together","text","",{ph:"See the northern lights"}],["who","Whose idea","select",gn(),Up()]],t=>en({wish:{[Ke()]:t}})),"quiet sm")),"w7",i.length?i.map(t=>y("div",{className:"row"+(t.ok?" done":"")},y("button",{className:"tick",textContent:"\u2713","aria-pressed":!!t.ok,"aria-label":"Done: "+t.x,onclick:()=>en({wish:{[t.id]:{ok:!t.ok}}})}),y("span",{className:"t",textContent:t.x}),nn(t.who,"s"),y("button",{className:"x",textContent:"\u2715","aria-label":"Remove "+t.x,onclick:()=>en({wish:{[t.id]:{del:1}}})}))):Ae("Trips, classes, small adventures. Tick them off together.")),oe("Can we afford it?","w5",y("p",{className:"soft",style:"margin-bottom:14px",textContent:"The money section works out what the hill costs with inflation, what you need to retire, and how much to put away each month."}),te("Open the retirement plan",()=>{qn.tab("future"),ii("money")}))]},money(){return[qs("Money","",1),...qn.page()]},room(){return[qs("Control room","People, passwords and everything that has changed.",1),...zp.page()]}},L_=i=>{let t=document.createElement("div");return t.innerHTML=`<svg viewBox="0 0 24 24"><path d="${{house:"M3 12l7-6 7 6M5 10.500V19h10v-8.500M15 12h6v7h-6M8 19v-5h4v5",farm:"M4 20V10l3-4 5-2 5 2 3 4v10zM9 20v-7h6v7M9 13l6 7M15 13l-6 7",cafe:"M5 9h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 11h2a2.500 2.500 0 010 5h-2M8 3v3M12 3v3",free:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"}[i]}"/></svg>`,t.firstChild},D_=i=>qn.gate(()=>Ce(i.n,[...i.k==="cafe"?[["sign","Name on the sign","text",Qi()]]:[],["a","What it costs at today\u2019s prices (\u20B9)","number",i.a||""],["s2","Saved so far (\u20B9)","number",i.s2||0,{half:1}],["y","Ready by (year)","number",i.y||"",{optional:1,half:1}]],t=>{t.sign&&(en({sign:t.sign}),Fe?.setSign(t.sign)),be("wealth",{goals:{["dream-"+i.k]:{a:t.a,s2:t.s2,y:t.y||0}}})})),Ap=(i,t)=>{let e=vs().meals?.[i]?.[t]||{};Ce((t==="l"?"Lunch, ":"Dinner, ")+cn(i,{weekday:"long"}),[["x","What\u2019s cooking","text",e.x,{optional:1,ph:"Fish curry and rice"}],["by","Who cooks","select",e.by||"",[["","Nobody yet"],...is(),["out","Eating out"]]]],n=>en({meals:{[i]:{[t]:n}}}),e.x&&[["Shop for it",()=>Ce("Ingredients for "+e.x,[["x","Separate with commas","text"]],n=>{let s={};n.x.split(",").map(r=>r.trim()).filter(Boolean).forEach((r,a)=>s[Ke()+a]={x:r,by:gn(),t:Date.now()+a}),en({shop:s})})]])};Se.out="Eating out";var Cp=i=>Ce(i?"Edit chore":"Add a chore",[["x","Chore","text",i?.x],["ev","Every how many days","number",i?.ev||7,{min:"1",half:1}],["who","Whose turn","select",i?.who||gn(),[...is()]],["turn","Take turns","select",i?.turn??"1",[["1","Yes, swap each time"],["","No"]]]],t=>en({chores:{[i?.id||Ke()]:t}}),i&&[["Delete",()=>en({chores:{[i.id]:{del:1}}})]]),Rp=i=>Ce(i?i.x:"Add a paper",[["x","What it is","text",i?.x,{ph:"Car insurance"}],["w","Where it is kept","text",i?.w,{optional:1,ph:"Blue folder, bedroom shelf"}],["d","Renews or expires","date",i?.d,{optional:1}]],t=>en({docs:{[i?.id||Ke()]:t}}),i&&[["Delete",()=>en({docs:{[i.id]:{del:1}}})]]),Op=()=>fn(vs().chores).filter(i=>!i.last||Sn(i.last,i.ev)<=Zt()),U_={home:'<path d="M3 18c3-6 6-8 9-8s6 2 9 8M9 10V6l3-2.5L15 6v4M3 18h18"/>',plan:'<path d="M5 6h14v14H5zM5 10h14M9 3v4M15 3v4"/>',house:'<path d="M4 20V10l3-4 5-2 5 2 3 4v10zM9 20v-7h6v7M9 13l6 7M15 13l-6 7"/>',me:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',money:'<path d="M7 5h10M7 9h10M8 5c6 0 6 8 0 8h-1l7 7"/>',dreams:'<path d="M12 3l2.6 5.6 6.100.7-4.500 4.200 1.200 6-5.400-3-5.400 3 1.200-6L3.300 9.300l6.100-.7z"/>',plus:'<path d="M12 5v14M5 12h14"/>',more:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>'},F_={home:"Hill",plan:"Plans",house:"Home",me:"Me",money:"Money",dreams:"Dreams",more:"More"};function O_(){let i=yn(),t=i?["home","plan","plus","money","more"]:["plus","home","plan","house","me","money","dreams"];if(za()){xe("rail").replaceChildren();return}t.splice(0,99,...t.filter(e=>e==="plus"?!Fl():e==="more"||Gu(e))),xe("rail").replaceChildren(...t.map(e=>{let n=e===Nn||e==="more"&&["house","me","dreams"].includes(Nn),s=y("button",{className:e==="plus"?"plus":"","aria-current":n?"page":null,"aria-label":e==="plus"?"Add something":null,onclick:()=>e==="plus"?k_():e==="more"?B_():ii(e)});return s.innerHTML=`<svg viewBox="0 0 24 24">${U_[e]}</svg>`,s.append(e==="plus"?"Add":F_[e]),s}))}var B_=()=>En("More",i=>y("div",{className:"stack"},[["me","Me","Habits, water, sleep, gym and journal"],["house","Home","Meals, shopping, chores and papers"],["dreams","Dreams","The cottage, farm and bakery"],["set","Settings","Glass, PIN and your account"]].filter(t=>t[0]==="set"||Gu(t[0])).map(([t,e,n])=>y("button",{className:"row",onclick:()=>{i(),t==="set"?Bp():ii(t)}},y("span",{className:"t"},y("b",{textContent:e}),y("small",{textContent:n})))))),k_=()=>En("Add something",i=>{let t=y("div"),e="money",n=()=>{t.replaceChildren(y("div",{style:"margin-bottom:14px"},oi([["money","Money"],["plan","Plan"],["shop","Shopping"],["note","Note"]],e,s=>{e=s,s==="plan"?(i(),Vr()):s==="note"?(i(),Bu()):n()},"What to add")),e==="money"?qn.quick(i):(()=>{let s=y("input",{placeholder:"Milk, atta, coffee","aria-label":"Shopping items"});return y("form",{className:"form",onsubmit:r=>{r.preventDefault();let a={};s.value.split(",").map(o=>o.trim()).filter(Boolean).forEach((o,l)=>a[Ke()+l]={x:o,by:gn(),t:Date.now()+l}),en({shop:a}),i(),Re("Added to shopping")}},s,y("button",{className:"btn",textContent:"Add"}))})())};return n(),t});function Bp(){let i=qe("members")[yi()],t={synced:"Everything is saved and matches on every device.",saving:"Saving to your account.",retry:"Saved on this device. Your account can\u2019t be reached right now, so it keeps trying.",local:"Saved in this browser only for now.",full:"The home\u2019s storage is full. Delete old entries to keep saving."}[Xl()],e=y("textarea",{rows:2,"aria-label":"Backup text",placeholder:"Paste a backup to restore it"});En("Settings",n=>y("div",{className:"stack",style:"gap:14px"},y("label",{},"Glass",y("input",{type:"range",min:0,max:1,step:.05,value:Xr,oninput:s=>{Xr=+s.target.value;try{localStorage.setItem("bh.frost",Xr)}catch{}Fi&&Yr()}}),y("span",{style:"display:flex;justify-content:space-between"},y("span",{textContent:"Clear"}),y("span",{textContent:"Frosted"}))),y("div",{className:"row"},!Ve().home?y("i",{className:"face both",textContent:Ve().name[0]}):nn(gn()),y("span",{className:"t"},"Signed in as "+(Ve().name+(Ve().fam?", "+Ve().fam.name:"")),y("small",{textContent:t}))),y("div",{className:"form"},te("Change password",()=>{n(),ec()},"quiet"),te("Sign out",async()=>{await Ss(),location.reload()},"quiet")),!Fl()&&!za()&&[y("div",{className:"row"},nn(yi()),y("span",{className:"t"},Se[yi()],y("small",{textContent:i?.id?Se[yi()]+" has joined this home.":Ve().fam?.who?.[yi()]?Se[yi()]+" hasn\u2019t signed in yet.":"This place in your family is free. The admin can give it to someone."})),i?.id&&te("Reset PIN",()=>{be("members",{[yi()]:{reset:Date.now()}}),Re(Se[yi()]+" can set a new PIN now")},"quiet sm")),y("div",{className:"row"},y("span",{className:"t"},"Money PIN",y("small",{textContent:qn.hasPin()?"Asked each time you open Money, and after 5 minutes away.":"Not set"})),te(qn.hasPin()?"Change":"Set PIN",()=>{n(),qn.setPin()},"quiet sm")),y("div",{className:"row"},y("span",{className:"t"},"Bakery sign",y("small",{textContent:Qi()})),te("Rename",()=>{n(),Ce("Name the bakery",[["n","Name on the sign","text",Qi()]],s=>{en({sign:s.n}),Fe?.setSign(s.n)})},"quiet sm")),y("p",{className:"soft",textContent:"A backup holds your plans, money and your own private pages as text. Keep it somewhere safe."}),e,y("div",{className:"form"},te("Copy backup",()=>qn.gate(async()=>{let s=JSON.stringify(Zs());try{await navigator.clipboard.writeText(s),Re("Backup copied")}catch{e.value=s,e.select?.(),Re("Select the text and copy it")}}),"quiet"),te("Restore",()=>{try{let s=JSON.parse(e.value),r=Object.keys(s).filter(a=>/^(home|wealth|plan-(rep|\d{4}-\d\d)|money-\d{4}-\d\d|review-\d{4}-\d\d|me\/(meta|day-\d{4}-\d\d-\d\d))$/.test(a)&&s[a]&&typeof s[a]=="object");if(!r.length)throw 0;r.forEach(a=>be(a,s[a])),n(),Re("Restored")}catch{Re("That is not a Buttercup Hill backup")}},"quiet"))]))}var Rl=()=>Nn==="home"?yn()?.1:.07:yn()?.24:.17;function ii(i,t){let e=za()?"room":Xu[i]&&Gu(i)?i:"home";["money","dreams"].includes(e)||qn.leave(),Nn=e;let n=e==="room"?"dreams":e;Fe?.go(n,Rl());try{location.hash.slice(1)!==e&&history.replaceState(null,"","#"+e)}catch{}kn(),t||scrollTo(0,0)}var ka=!1;function kn(){if(!_s)return;let i=document.activeElement;if(i&&xe("page").contains(i)&&/INPUT|TEXTAREA|SELECT/.test(i.tagName)&&i.type!=="range"&&i.type!=="submit"){ka=!0;return}if(i?.type==="range"&&Il){ka=!0;return}ka=!1;let t=xe("page"),e=[...t.querySelectorAll("button")],n=e.indexOf(i),s=t.querySelector(".sky")?.scrollLeft,r=[...t.querySelectorAll(".tabs,.menu,.cards")].map(o=>o.scrollLeft);document.body.dataset.view=yn()?"phone":"desk",t.replaceChildren(...Xu[Nn]().flat().filter(Boolean)),O_(),z_(),qn.after();let a=t.querySelector(".sky");a&&(a.scrollLeft=s??(a.scrollWidth-a.clientWidth)*Ge((Ms()-6.5)/16)),[...t.querySelectorAll(".tabs,.menu,.cards")].forEach((o,l)=>{r[l]?o.scrollLeft=r[l]:o.classList.contains("menu")&&s==null&&(o.scrollLeft=o.querySelector(".today")?.offsetLeft-20||0)}),n>=0&&document.activeElement===document.body&&t.querySelectorAll("button")[n]?.focus({preventScroll:!0}),kp(),Fi&&Yr()}var Il=!1;addEventListener("pointerdown",i=>Il=i.target.type==="range");addEventListener("pointerup",()=>{Il&&(Il=!1,ka&&setTimeout(kn,20))});xe("page").addEventListener("focusout",()=>setTimeout(()=>ka&&kn(),60));function z_(){let i=xe("me");i||(i=y("button",{id:"me","aria-label":"Settings",onclick:Bp}),document.body.append(i)),i.replaceChildren(!Ve()?.home?y("i",{className:"face both",textContent:Ve()?.name[0]}):nn(gn()))}function Pl(){let i=Cl();document.documentElement.dataset.phase=Dp(i),Fe?.setHour(i),Fi&&Yr()}var Ip=0,Nl="";function kp(){let i=Wr(Zt()),t=Op().length,e={home:.35+.65*Ri.share(),gym:Ri.moved()?1:.3,cafe:i.length?.35+.65*i.filter(s=>s.ok).length/i.length:.55,farm:t?.45:1,cows:3+Math.floor(ku()*5)},n=JSON.stringify(e);if(n!==Nl&&(Nl=n,Fe?.setState(e)),Gr!=="wait"&&!Fl()&&!za()){let s=Ri.habits(),r={d:Zt(),h:s.filter(o=>Ri.day().done?.[o.id]).length,n:s.length},a=qe("pulse")[gn()];(!a||a.d!==r.d||a.h!==r.h||a.n!==r.n)&&be("pulse",{[gn()]:r})}}var zp=fd(()=>kn()),qn=ld({who:gn,you:yi,go:ii,draw:kn,hub:vs,sign:Qi,dream:Wu,DREAM:qr,plans:Ol,setTab:()=>{}}),Oa=(i,...t)=>{xe("gmsg").textContent=i,xe("pickers").replaceChildren(...t)},Ba=(i,t)=>y("button",{onclick:()=>Ll(i,1)},nn(i),t);function Ll(i,t){_s=i,t&&(Gr==="account"?be("members",{[i]:{id:Xa(),since:Zt()}}):be("me/meta",{as:i})),document.body.dataset.view=yn()?"phone":"desk",xe("gate").classList.add("gone"),Fe?.setSign(Qi()),ii(location.hash.slice(1)||"home")}var Pp=()=>{let i=Ve()?.fam?.who||{};Se.isaac=i.isaac||"Partner",Se.jenny=i.jenny||"Partner"};async function H_(){let i=async()=>{let n=Ve();if(Gr="account",n.role==="master"&&!Di()){_s="isaac",document.body.dataset.view=yn()?"phone":"desk",xe("gate").classList.add("gone"),ii("room"),zp.load();return}if(!n.fam&&!Di())return dd(i);let s=n.home||"isaac";if(await qa(),Di()){if(!Ve()?.view)return Js("");document.body.append(y("button",{id:"viewing",onclick:()=>Js("")},"Looking at "+Ve().fam.name,y("b",{textContent:"Back to control room"})))}if(!Ve())return Ja(i,"signin");Pp(),_s=s,n.role==="member"&&qe("members")[s]?.id!==n.id&&be("members",{[s]:{id:n.id,since:Zt()}}),Ll(s)};ql(n=>{try{sessionStorage.setItem("bh.why",n)}catch{}location.reload()});let t;try{t=sessionStorage.getItem("bh.why"),sessionStorage.removeItem("bh.why")}catch{}Wa(Pp);let e=Ve();if(!e)return Ja(i,t);if(e.must)return tc(i);i()}async function V_(){if(!0)return H_();let i=await qa();C_=i,Gr=i.mode;let t=qe("members"),e=Xa();if(Gr==="guest")return Oa("This home belongs to Isaac and Jenny. If you are one of them, ask the other to invite you as an Editor from this page\u2019s Share menu.");if(Gr==="browser"){let r=qe("me/meta").as;return r?Ll(r):Oa("Your account isn\u2019t reachable here, so this visit is saved in this browser only. Who\u2019s home?",Ba("isaac","I\u2019m Isaac"),Ba("jenny","I\u2019m Jenny"))}let n=["isaac","jenny"].find(r=>t[r]?.id===e);if(n)return Ll(n);let s=["isaac","jenny"].filter(r=>!t[r]?.id);if(i.owner&&s.length===2)return Oa("Welcome home. This is where the two of you plan the days, the money and the hill you\u2019ll retire to.",Ba("isaac","I\u2019m Isaac"),Ba("jenny","I\u2019m Jenny"));if(!s.length)return Oa("Both keys to this home are taken. Isaac or Jenny can sign in with the Claude account they used first.");Oa(`${Se[s[0]==="jenny"?"isaac":"jenny"]} has left the lights on for you.`,...s.map(r=>Ba(r,"I\u2019m "+Se[r])))}var qu=xe("world"),Hp=innerWidth<820,Al=Math.min(devicePixelRatio||1,Hp?1.5:1.6),Dl=0,Ul=0,zu=()=>{Dl=innerWidth,Ul=qu.clientHeight||innerHeight,Fe?.resize(Dl,Ul,Al)};function Yr(){Fe&&(Fe.settle(),Yu(),Fe.frame(.016),Ri.still())}window.__still=Yr;var Xr=.45;try{Xr=+(localStorage.getItem("bh.frost")??.45)}catch{}var Hu=0;function Yu(){if(!Fe)return;let i=xe("hero")||xe("clock");Hu=xe("gate").classList.contains("gone")&&i?i.getBoundingClientRect().bottom:9999,Fe.soft(Hu,Xr)}(async()=>{try{let{createScene:a}=await Promise.resolve().then(()=>(bp(),Mp));Fe=a(qu,{small:Hp,sign:Qi()}),zu(),Fe.go(Nn,Nn==="home"?0:Rl()),Pl(),document.documentElement.classList.add("gl"),Nl="",_s?(Fe.go(Nn==="room"?"dreams":Nn,Rl()),kp()):Fe.setState({home:.8,gym:.6,cafe:1,farm:.8,cows:5})}catch(a){console.warn("3D view unavailable",a),Fe=null}if(window.__ready=1,Fi){Yr();return}let i=performance.now(),t=0,e=0,n=0,s="",r=40;(function a(o){requestAnimationFrame(a);let l=o-i,c=Math.min(.05,l/1e3)||.016;if(i=o,Fe&&!document.hidden){if(Yu(),Hu>-60)s="",r=40,Fe.frame(c),l<200&&scrollY===Ip&&n<3?(t+=l,++e===90&&(t/e>24&&Al>.9&&(n++,Al=Math.max(.9,Al*.82),zu(),Fe.thin()),t=e=0)):t=e=0;else{let h=[Nn,document.documentElement.dataset.phase,Math.round(Cl()*4),Xr,Nl,Dl,Ul].join();h!==s&&(s=h,r=40),r-- >0&&Fe.frame(c)}Ip=scrollY}Ri.drawBottle(o),qn.tick(o)})(i)})();addEventListener("resize",()=>{innerWidth===Dl&&Math.abs((qu.clientHeight||innerHeight)-Ul)<170||(zu(),Fe?.go(Nn==="room"?"dreams":Nn,Rl()),document.body.dataset.view==="phone"!==yn()?kn():qn.after(),Fi&&Yr())});addEventListener("scroll",()=>{Fi&&Fe&&requestAnimationFrame(()=>{Yu(),Fe.frame(0)})},{passive:!0});addEventListener("hashchange",()=>{let i=location.hash.slice(1);_s&&i!==Nn&&Xu[i]&&ii(i)});addEventListener("pointermove",i=>{let t=i.clientX/innerWidth*2-1,e=i.clientY/innerHeight*2-1;Fe?.pointer(t,e);let n=i.target.closest?.(".pane,.glass,#rail,.dream");if(n){let s=n.getBoundingClientRect();n.style.setProperty("--mx",i.clientX-s.left+"px"),n.style.setProperty("--my",i.clientY-s.top+"px")}},{passive:!0});var Vu={house:["The cottage and gym","me","Me"],farm:["The farm","house","Home"],cafe:["","plan","Plans"]},Np=0,Vp=i=>i.target.closest?.("#hero")&&!i.target.closest("#clock")&&Nn==="home"?Fe?.pick(i.clientX/innerWidth,i.clientY/innerHeight):null;addEventListener("pointermove",i=>{if(i.pointerType==="touch"||i.timeStamp-Np<70)return;Np=i.timeStamp;let t=Vp(i),e=xe("tip"),n=xe("hero");if(n&&(n.style.cursor=t?"pointer":""),e.classList.toggle("on",!!t),t){let s=Fe.where(t);e.replaceChildren(y("b",{textContent:t==="cafe"?Qi():Vu[t][0]}),"Open "+Vu[t][2]),e.style.left=Ge(s[0]*innerWidth,110,innerWidth-110)+"px",e.style.top=Math.max(60,s[1]*innerHeight)+"px"}});document.addEventListener("click",i=>{let t=_s&&Vp(i);t&&(xe("tip").classList.remove("on"),ii(Vu[t][1]))});var Ou=0;Wa(()=>{Ou||(Ou=1,queueMicrotask(()=>{Ou=0,kn()}))});var Lp=Zt();setInterval(()=>{Hr===null&&Pl(),Lp!==Zt()&&(Lp=Zt(),kn())},3e4);document.documentElement.dataset.phase=Dp(Ms());var G_=window.claude?.hot;G_?.snapshot(()=>({y:scrollY}));V_();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
