import{n as e}from"./rolldown-runtime-C_36Fl_j.js";var t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.prototype.hasOwnProperty,a=(t=>typeof e<`u`?e:typeof Proxy<`u`?new Proxy(t,{get:(t,n)=>(typeof e<`u`?e:t)[n]}):t)(function(t){if(typeof e<`u`)return e.apply(this,arguments);throw Error(`Dynamic require of "`+t+`" is not supported`)}),o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,n)=>{for(var r in n)t(e,r,{get:n[r],enumerable:!0})},c=(e,a,o,s)=>{if(a&&typeof a==`object`||typeof a==`function`)for(let c of r(a))!i.call(e,c)&&c!==o&&t(e,c,{get:()=>a[c],enumerable:!(s=n(a,c))||s.enumerable});return e},l=e=>c(t({},`__esModule`,{value:!0}),e),u,d,f,p,m,h=o(()=>{u=new Map,d=[],f=(e,t,n)=>{if(t&&typeof t.init==`function`&&typeof t.createInferenceSessionHandler==`function`){let r=u.get(e);if(r===void 0)u.set(e,{backend:t,priority:n});else{if(r.priority>n)return;if(r.priority===n&&r.backend!==t)throw Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let t=d.indexOf(e);t!==-1&&d.splice(t,1);for(let t=0;t<d.length;t++)if(u.get(d[t]).priority<=n){d.splice(t,0,e);return}d.push(e)}}else throw TypeError(`not a valid backend`)},p=async e=>{let t=u.get(e);if(!t)return`backend not found.`;if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(e){return n||(t.error=`${e}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},m=async e=>{let t=e.executionProviders||[],n=t.map(e=>typeof e==`string`?e:e.name),r=n.length===0?d:n,i,a=[],o=new Set;for(let e of r){let t=await p(e);typeof t==`string`?a.push({name:e,err:t}):(i||=t,i===t&&o.add(e))}if(!i)throw Error(`no available backend found. ERR: ${a.map(e=>`[${e.name}] ${e.err}`).join(`, `)}`);for(let{name:e,err:t}of a)n.includes(e)&&console.warn(`removing requested execution provider "${e}" from session options because it is not available: ${t}`);let s=t.filter(e=>o.has(typeof e==`string`?e:e.name));return[i,new Proxy(e,{get:(e,t)=>t===`executionProviders`?s:Reflect.get(e,t)})]}}),g=o(()=>{h()}),_,v=o(()=>{_=`1.30.0`}),y,b,x=o(()=>{v(),y=`warning`,b={wasm:{},webgl:{},webgpu:{},versions:{common:_},set logLevel(e){if(e!==void 0){if(typeof e!=`string`||[`verbose`,`info`,`warning`,`error`,`fatal`].indexOf(e)===-1)throw Error(`Unsupported logging level: ${e}`);y=e}},get logLevel(){return y}},Object.defineProperty(b,"logLevel",{enumerable:!0})}),S,C=o(()=>{x(),S=b}),w,T,E=o(()=>{w=(e,t)=>{let n=typeof document<`u`?document.createElement(`canvas`):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let r=n.getContext(`2d`);if(r!=null){let i,a;t?.tensorLayout!==void 0&&t.tensorLayout===`NHWC`?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let o=t?.format===void 0?`RGB`:t.format,s=t?.norm,c,l;s===void 0||s.mean===void 0?c=[255,255,255,255]:typeof s.mean==`number`?c=[s.mean,s.mean,s.mean,s.mean]:(c=[s.mean[0],s.mean[1],s.mean[2],0],s.mean[3]!==void 0&&(c[3]=s.mean[3])),s===void 0||s.bias===void 0?l=[0,0,0,0]:typeof s.bias==`number`?l=[s.bias,s.bias,s.bias,s.bias]:(l=[s.bias[0],s.bias[1],s.bias[2],0],s.bias[3]!==void 0&&(l[3]=s.bias[3]));let u=a*i,d=0,f=u,p=u*2,m=-1;o===`RGBA`?(d=0,f=u,p=u*2,m=u*3):o===`RGB`?(d=0,f=u,p=u*2):o===`RBG`&&(d=0,p=u,f=u*2);for(let t=0;t<a;t++)for(let n=0;n<i;n++){let i=(e.data[d++]-l[0])*c[0],a=(e.data[f++]-l[1])*c[1],o=(e.data[p++]-l[2])*c[2],s=m===-1?255:(e.data[m++]-l[3])*c[3];r.fillStyle=`rgba(`+i+`,`+a+`,`+o+`,`+s+`)`,r.fillRect(n,t,1,1)}if(`toDataURL`in n)return n.toDataURL();throw Error(`toDataURL is not supported`)}throw Error(`Can not access image data`)},T=(e,t)=>{let n=typeof document<`u`?document.createElement(`canvas`).getContext(`2d`):new OffscreenCanvas(1,1).getContext(`2d`),r;if(n!=null){let i,a,o;t?.tensorLayout!==void 0&&t.tensorLayout===`NHWC`?(i=e.dims[2],a=e.dims[1],o=e.dims[3]):(i=e.dims[3],a=e.dims[2],o=e.dims[1]);let s=t!==void 0&&t.format!==void 0?t.format:`RGB`,c=t?.norm,l,u;c===void 0||c.mean===void 0?l=[255,255,255,255]:typeof c.mean==`number`?l=[c.mean,c.mean,c.mean,c.mean]:(l=[c.mean[0],c.mean[1],c.mean[2],255],c.mean[3]!==void 0&&(l[3]=c.mean[3])),c===void 0||c.bias===void 0?u=[0,0,0,0]:typeof c.bias==`number`?u=[c.bias,c.bias,c.bias,c.bias]:(u=[c.bias[0],c.bias[1],c.bias[2],0],c.bias[3]!==void 0&&(u[3]=c.bias[3]));let d=a*i;if(t!==void 0&&(t.format!==void 0&&o===4&&t.format!==`RGBA`||o===3&&t.format!==`RGB`&&t.format!==`BGR`))throw Error(`Tensor format doesn't match input tensor dims`);let f=0,p=1,m=2,h=3,g=0,_=d,v=d*2,y=-1;s===`RGBA`?(g=0,_=d,v=d*2,y=d*3):s===`RGB`?(g=0,_=d,v=d*2):s===`RBG`&&(g=0,v=d,_=d*2),r=n.createImageData(i,a);for(let t=0;t<a*i;f+=4,p+=4,m+=4,h+=4,t++)r.data[f]=(e.data[g++]-u[0])*l[0],r.data[p]=(e.data[_++]-u[1])*l[1],r.data[m]=(e.data[v++]-u[2])*l[2],r.data[h]=y===-1?255:(e.data[y++]-u[3])*l[3]}else throw Error(`Can not access image data`);return r}}),D,O,k,A,ee,j,M=o(()=>{oe(),D=(e,t)=>{if(e===void 0)throw Error(`Image buffer must be defined`);if(t.height===void 0||t.width===void 0)throw Error(`Image height and width must be defined`);if(t.tensorLayout===`NHWC`)throw Error(`NHWC Tensor layout is not supported yet`);let{height:n,width:r}=t,i=t.norm??{mean:255,bias:0},a,o;a=typeof i.mean==`number`?[i.mean,i.mean,i.mean,i.mean]:[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],o=typeof i.bias==`number`?[i.bias,i.bias,i.bias,i.bias]:[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let s=t.format===void 0?`RGBA`:t.format,c=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:`RGB`,l=n*r,u=c===`RGBA`?new Float32Array(l*4):new Float32Array(l*3),d=4,f=0,p=1,m=2,h=3,g=0,_=l,v=l*2,y=-1;s===`RGB`&&(d=3,f=0,p=1,m=2,h=-1),c===`RGBA`?y=l*3:c===`RBG`?(g=0,v=l,_=l*2):c===`BGR`&&(v=0,_=l,g=l*2);for(let t=0;t<l;t++,f+=d,m+=d,p+=d,h+=d)u[g++]=(e[f]+o[0])/a[0],u[_++]=(e[p]+o[1])/a[1],u[v++]=(e[m]+o[2])/a[2],y!==-1&&h!==-1&&(u[y++]=(e[h]+o[3])/a[3]);return c===`RGBA`?new ae(`float32`,u,[1,4,n,r]):new ae(`float32`,u,[1,3,n,r])},O=async(e,t)=>{let n=typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement,r=typeof ImageData<`u`&&e instanceof ImageData,i=typeof ImageBitmap<`u`&&e instanceof ImageBitmap,a=typeof e==`string`,o,s=t??{},c=()=>{if(typeof document<`u`)return document.createElement(`canvas`);if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(1,1);throw Error(`Canvas is not supported`)},l=e=>typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||e instanceof OffscreenCanvas?e.getContext(`2d`):null;if(n){let n=c();n.width=e.width,n.height=e.height;let r=l(n);if(r!=null){let n=e.height,i=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(n=t.resizedHeight,i=t.resizedWidth),t!==void 0){if(s=t,t.tensorFormat!==void 0)throw Error(`Image input config format must be RGBA for HTMLImageElement`);s.tensorFormat=`RGBA`,s.height=n,s.width=i}else s.tensorFormat=`RGBA`,s.height=n,s.width=i;r.drawImage(e,0,0),o=r.getImageData(0,0,i,n).data}else throw Error(`Can not access image data`)}else if(r){let n,r;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(n=t.resizedHeight,r=t.resizedWidth):(n=e.height,r=e.width),t!==void 0&&(s=t),s.format=`RGBA`,s.height=n,s.width=r,t!==void 0){let t=c();t.width=r,t.height=n;let i=l(t);if(i!=null)i.putImageData(e,0,0),o=i.getImageData(0,0,r,n).data;else throw Error(`Can not access image data`)}else o=e.data}else if(i){if(t===void 0)throw Error(`Please provide image config with format for Imagebitmap`);let n=c();n.width=e.width,n.height=e.height;let r=l(n);if(r!=null){let t=e.height,n=e.width;return r.drawImage(e,0,0,n,t),o=r.getImageData(0,0,n,t).data,s.height=t,s.width=n,D(o,s)}throw Error(`Can not access image data`)}else{if(a)return new Promise((t,n)=>{let r=c(),i=l(r);if(!e||!i)return n();let a=new Image;a.crossOrigin=`Anonymous`,a.src=e,a.onload=()=>{r.width=a.width,r.height=a.height,i.drawImage(a,0,0,r.width,r.height);let e=i.getImageData(0,0,r.width,r.height);s.height=r.height,s.width=r.width,t(D(e.data,s))}});throw Error(`Input data provided is not supported - aborted tensor creation`)}if(o!==void 0)return D(o,s);throw Error(`Input data provided is not supported - aborted tensor creation`)},k=(e,t)=>{let{width:n,height:r,download:i,dispose:a}=t;return new ae({location:`texture`,type:`float32`,texture:e,dims:[1,r,n,4],download:i,dispose:a})},A=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new ae({location:`gpu-buffer`,type:n??`float32`,gpuBuffer:e,dims:r,download:i,dispose:a})},ee=(e,t)=>{let{dataType:n,dims:r,download:i,dispose:a}=t;return new ae({location:`ml-tensor`,type:n??`float32`,mlTensor:e,dims:r,download:i,dispose:a})},j=(e,t,n)=>new ae({location:`cpu-pinned`,type:e,data:t,dims:n??[t.length]})}),N,P,F,te,ne=o(()=>{N=new Map([[`float32`,Float32Array],[`uint8`,Uint8Array],[`int8`,Int8Array],[`uint16`,Uint16Array],[`int16`,Int16Array],[`int32`,Int32Array],[`bool`,Uint8Array],[`float64`,Float64Array],[`uint32`,Uint32Array],[`int4`,Uint8Array],[`uint4`,Uint8Array]]),P=new Map([[Float32Array,`float32`],[Uint8Array,`uint8`],[Int8Array,`int8`],[Uint16Array,`uint16`],[Int16Array,`int16`],[Int32Array,`int32`],[Float64Array,`float64`],[Uint32Array,`uint32`]]),F=!1,te=()=>{if(!F){F=!0;let e=typeof BigInt64Array<`u`&&BigInt64Array.from,t=typeof BigUint64Array<`u`&&BigUint64Array.from,n=globalThis.Float16Array,r=typeof n<`u`&&n.from;e&&(N.set(`int64`,BigInt64Array),P.set(BigInt64Array,`int64`)),t&&(N.set(`uint64`,BigUint64Array),P.set(BigUint64Array,`uint64`)),r?(N.set(`float16`,n),P.set(n,`float16`)):N.set(`float16`,Uint16Array)}}}),I,re,ie=o(()=>{oe(),I=e=>{let t=1;for(let n=0;n<e.length;n++){let r=e[n];if(typeof r!=`number`||!Number.isSafeInteger(r))throw TypeError(`dims[${n}] must be an integer, got: ${r}`);if(r<0)throw RangeError(`dims[${n}] must be a non-negative integer, got: ${r}`);t*=r}return t},re=(e,t)=>{switch(e.location){case`cpu`:return new ae(e.type,e.data,t);case`cpu-pinned`:return new ae({location:`cpu-pinned`,data:e.data,type:e.type,dims:t});case`texture`:return new ae({location:`texture`,texture:e.texture,type:e.type,dims:t});case`gpu-buffer`:return new ae({location:`gpu-buffer`,gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case`ml-tensor`:return new ae({location:`ml-tensor`,mlTensor:e.mlTensor,type:e.type,dims:t});default:throw Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),ae,oe=o(()=>{E(),M(),ne(),ie(),ae=class{constructor(e,t,n){te();let r,i;if(typeof e==`object`&&`location`in e)switch(this.dataLocation=e.location,r=e.type,i=e.dims,e.location){case`cpu-pinned`:{let t=N.get(r);if(!t)throw TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(e.data instanceof t))throw TypeError(`buffer should be of type ${t.name}`);this.cpuData=e.data;break}case`texture`:if(r!==`float32`)throw TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break;case`gpu-buffer`:if(r!==`float32`&&r!==`float16`&&r!==`int32`&&r!==`int64`&&r!==`uint32`&&r!==`uint8`&&r!==`bool`&&r!==`uint4`&&r!==`int4`)throw TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break;case`ml-tensor`:if(r!==`float32`&&r!==`float16`&&r!==`int32`&&r!==`int64`&&r!==`uint32`&&r!==`uint64`&&r!==`int8`&&r!==`uint8`&&r!==`bool`&&r!==`uint4`&&r!==`int4`)throw TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break;default:throw Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e==`string`){if(r=e,o=n,e===`string`){if(!Array.isArray(t))throw TypeError(`A string tensor's data must be a string array.`);a=t}else{let n=N.get(e);if(n===void 0)throw TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e===`float16`&&n===Uint16Array||e===`uint4`||e===`int4`)throw TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${n.name} as data.`);a=e===`uint64`||e===`int64`?n.from(t,BigInt):n.from(t)}else if(t instanceof n)a=t;else if(t instanceof Uint8ClampedArray){if(e===`uint8`)a=Uint8Array.from(t);else throw TypeError(`A Uint8ClampedArray tensor's data must be type of uint8`)}else if(e===`float16`&&t instanceof Uint16Array&&n!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw TypeError(`A ${r} tensor's data must be type of ${n}`)}}else if(o=t,Array.isArray(e)){if(e.length===0)throw TypeError(`Tensor type cannot be inferred from an empty array.`);let t=typeof e[0];if(t===`string`)r=`string`,a=e;else if(t===`boolean`)r=`bool`,a=Uint8Array.from(e);else throw TypeError(`Invalid element type of data array: ${t}.`)}else if(e instanceof Uint8ClampedArray)r=`uint8`,a=Uint8Array.from(e);else{let t=P.get(e.constructor);if(t===void 0)throw TypeError(`Unsupported type for tensor data: ${e.constructor}.`);r=t,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw TypeError(`A tensor's dims must be a number array`);i=o,this.cpuData=a,this.dataLocation=`cpu`}let a=I(i);if(this.cpuData&&a!==this.cpuData.length&&(r!==`uint4`&&r!==`int4`||Math.ceil(a/2)!==this.cpuData.length))throw Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=i,this.size=a}static async fromImage(e,t){return O(e,t)}static fromTexture(e,t){return k(e,t)}static fromGpuBuffer(e,t){return A(e,t)}static fromMLTensor(e,t){return ee(e,t)}static fromPinnedBuffer(e,t,n){return j(e,t,n)}toDataURL(e){return w(this,e)}toImageData(e){return T(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw Error(`The data is not stored as a WebGL texture.`);return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw Error(`The data is not stored as a WebGPU buffer.`);return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw Error(`The data is not stored as a WebNN MLTensor.`);return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case`cpu`:case`cpu-pinned`:return this.data;case`texture`:case`gpu-buffer`:case`ml-tensor`:if(!this.downloader)throw Error(`The current tensor is not created with a specified data downloader.`);if(this.isDownloading)throw Error(`The current tensor is being downloaded.`);try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation=`cpu`,this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}default:throw Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw Error(`The current tensor is being downloaded.`);this.disposer&&=(this.disposer(),void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation=`none`}ensureValid(){if(this.dataLocation===`none`)throw Error(`The tensor is disposed.`)}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw Error(`Cannot reshape a tensor that owns GPU resource.`);return re(this,e)}}}),se,ce=o(()=>{oe(),se=ae}),le,ue,L,R,de,z,fe=o(()=>{x(),le=(e,t)=>{(typeof b.trace>`u`?!b.wasm.trace:!b.trace)||console.timeStamp(`${e}::ORT::${t}`)},ue=(e,t)=>{let n=Error().stack?.split(/\r\n|\r|\n/g)||[],r=!1;for(let i=0;i<n.length;i++){if(r&&!n[i].includes(`TRACE_FUNC`)){let r=`FUNC_${e}::${n[i].trim().split(` `)[1]}`;t&&(r+=`::${t}`),le(`CPU`,r);return}n[i].includes(`TRACE_FUNC`)&&(r=!0)}},L=e=>{(typeof b.trace>`u`?!b.wasm.trace:!b.trace)||ue(`BEGIN`,e)},R=e=>{(typeof b.trace>`u`?!b.wasm.trace:!b.trace)||ue(`END`,e)},de=e=>{(typeof b.trace>`u`?!b.wasm.trace:!b.trace)||console.time(`ORT::${e}`)},z=e=>{(typeof b.trace>`u`?!b.wasm.trace:!b.trace)||console.timeEnd(`ORT::${e}`)}}),pe,me=o(()=>{h(),ce(),fe(),pe=class e{constructor(e){this.handler=e}async run(e,t,n){L(),de(`InferenceSession.run`);let r={},i={};if(typeof e!=`object`||!e||e instanceof se||Array.isArray(e))throw TypeError(`'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.`);let a=!0;if(typeof t==`object`){if(t===null)throw TypeError(`Unexpected argument[1]: cannot be null.`);if(t instanceof se)throw TypeError(`'fetches' cannot be a Tensor`);if(Array.isArray(t)){if(t.length===0)throw TypeError(`'fetches' cannot be an empty array.`);a=!1;for(let e of t){if(typeof e!=`string`)throw TypeError(`'fetches' must be a string array or an object.`);if(this.outputNames.indexOf(e)===-1)throw RangeError(`'fetches' contains invalid output name: ${e}.`);r[e]=null}if(typeof n==`object`&&n)i=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else{let e=!1,o=Object.getOwnPropertyNames(t);for(let n of this.outputNames)if(o.indexOf(n)!==-1){let i=t[n];(i===null||i instanceof se)&&(e=!0,a=!1,r[n]=i)}if(e){if(typeof n==`object`&&n)i=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else i=t}}else if(typeof t<`u`)throw TypeError(`Unexpected argument[1]: must be 'fetches' or 'options'.`);for(let t of this.inputNames)if(typeof e[t]>`u`)throw Error(`input '${t}' is missing in 'feeds'.`);if(a)for(let e of this.outputNames)r[e]=null;let o=await this.handler.run(e,r,i),s={};for(let e in o)if(Object.hasOwnProperty.call(o,e)){let t=o[e];s[e]=t instanceof se?t:new se(t.type,t.data,t.dims)}return z(`InferenceSession.run`),R(),s}async release(){return this.handler.dispose()}static async create(t,n,r,i){L(),de(`InferenceSession.create`);let a,o={};if(typeof t==`string`){if(a=t,typeof n==`object`&&n)o=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else if(t instanceof Uint8Array){if(a=t,typeof n==`object`&&n)o=n;else if(typeof n<`u`)throw TypeError(`'options' must be an object.`)}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&t instanceof SharedArrayBuffer){let e=t,s=0,c=t.byteLength;if(typeof n==`object`&&n)o=n;else if(typeof n==`number`){if(s=n,!Number.isSafeInteger(s))throw RangeError(`'byteOffset' must be an integer.`);if(s<0||s>=e.byteLength)throw RangeError(`'byteOffset' is out of range [0, ${e.byteLength}).`);if(c=t.byteLength-s,typeof r==`number`){if(c=r,!Number.isSafeInteger(c))throw RangeError(`'byteLength' must be an integer.`);if(c<=0||s+c>e.byteLength)throw RangeError(`'byteLength' is out of range (0, ${e.byteLength-s}].`);if(typeof i==`object`&&i)o=i;else if(typeof i<`u`)throw TypeError(`'options' must be an object.`)}else if(typeof r<`u`)throw TypeError(`'byteLength' must be a number.`)}else if(typeof n<`u`)throw TypeError(`'options' must be an object.`);a=new Uint8Array(e,s,c)}else throw TypeError(`Unexpected argument[0]: must be 'path' or 'buffer'.`);let[s,c]=await m(o),l=await s.createInferenceSessionHandler(a,c);return z(`InferenceSession.create`),R(),new e(l)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),he,ge=o(()=>{me(),he=pe}),_e=o(()=>{}),ve=o(()=>{}),ye=o(()=>{}),be=o(()=>{});s({},{InferenceSession:()=>he,TRACE:()=>le,TRACE_EVENT_BEGIN:()=>de,TRACE_EVENT_END:()=>z,TRACE_FUNC_BEGIN:()=>L,TRACE_FUNC_END:()=>R,Tensor:()=>se,env:()=>S,registerBackend:()=>f});var xe=o(()=>{g(),C(),ge(),ce(),_e(),ve(),fe(),ye(),be()}),Se=o(()=>{}),Ce={};s(Ce,{default:()=>Ee});var we,Te,Ee,De=o(()=>{hn(),rt(),qe(),we=`ort-wasm-proxy-worker`,Te=globalThis.self?.name===we,Te&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case`init-wasm`:tt(n.wasm).then(()=>{nn(n).then(()=>{postMessage({type:t})},e=>{postMessage({type:t,err:e})})},e=>{postMessage({type:t,err:e})});break;case`init-ep`:{let{epName:e,env:r}=n;rn(r,e).then(()=>{postMessage({type:t})},e=>{postMessage({type:t,err:e})});break}case`copy-from`:{let{buffer:e}=n,r=cn(e);postMessage({type:t,out:r});break}case`create`:{let{model:e,options:r}=n;ln(e,r).then(e=>{postMessage({type:t,out:e})},e=>{postMessage({type:t,err:e})});break}case`release`:un(n),postMessage({type:t});break;case`run`:{let{sessionId:e,inputIndices:r,inputs:i,outputIndices:a,options:o}=n;fn(e,r,i,a,Array(a.length).fill(null),o).then(e=>{e.some(e=>e[3]!==`cpu`)?postMessage({type:t,err:`Proxy does not support non-cpu tensor location.`}):postMessage({type:t,out:e},mn([...i,...e]))},e=>{postMessage({type:t,err:e})});break}case`end-profiling`:pn(n),postMessage({type:t})}}catch(e){postMessage({type:t,err:e})}}),Ee=Te?null:e=>new Worker(e??Ie,{type:`module`,name:we})}),Oe={};s(Oe,{default:()=>Ae});async function ke(e={}){var t=e,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,i=r&&self.name?.startsWith(`em-pthread`);t.mountExternalData=(e,n)=>{e.startsWith(`./`)&&(e=e.substring(2)),(t.ed||=new Map).set(e,n)},t.unmountExternalData=()=>{delete t.ed,delete t.Te,delete t.Se,delete t.Ue},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=()=>{let e=e=>(...t)=>{let n=Qt;return t=e(...t),Qt==n?t:new Promise((e,t)=>{on={resolve:e,reject:t}})};(()=>{for(let n of[`_OrtAppendExecutionProvider`,`_OrtCreateSession`,`_OrtRun`,`_OrtRunWithBinding`,`_OrtBindInput`])t[n]=e(t[n])})(),typeof jsepRunAsync<`u`&&(t._OrtRun=jsepRunAsync(t._OrtRun),t._OrtRunWithBinding=jsepRunAsync(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a?.()};var o,s,c=(e,t)=>{throw t},l=import.meta.url,u=``;if(n||r){try{u=new URL(`.`,l).href}catch{}r&&(s=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),o=async e=>{if(S(e))return new Promise((t,n)=>{var r=new XMLHttpRequest;r.open(`GET`,e,!0),r.responseType=`arraybuffer`,r.onload=()=>{r.status==200||r.status==0&&r.response?t(r.response):n(r.status)},r.onerror=n,r.send(null)});var t=await fetch(e,{credentials:`same-origin`});if(t.ok)return t.arrayBuffer();throw Error(t.status+` : `+t.url)}}var d,f,p,m,h,g,_=console.log.bind(console),v=console.error.bind(console),y=_,b=v,x=!1,S=e=>e.startsWith(`file://`);function C(){xe.buffer!=T.buffer&&te()}if(i){let e=function(n){try{var r=n.data,i=r.$c;if(i===`load`){let n=[];self.onmessage=e=>n.push(e),g=()=>{postMessage({$c:`loaded`});for(let t of n)e(t);self.onmessage=e};for(let e of r.ue)t[e]&&!t[e].proxy||(t[e]=(...t)=>{postMessage({$c:`callHandler`,te:e,args:t})},e==`print`&&(y=t[e]),e==`printErr`&&(b=t[e]));xe=r.Me,te(),f=r.Ne,ie(),Go()}else if(i===`run`){(function(e){var t=(C(),A)[e+52>>>2>>>0];e=(C(),A)[e+56>>>2>>>0],oa(t,t-e),Q(t)})(r.Xc),Zi(r.Xc,0,0,1,0,0),ve(),Vt(r.Xc),w||=(Di(),!0);try{Se(r.ze,r.kd)}catch(e){if(e!=`unwind`)throw e}}else r.target!==`setimmediate`&&(i===`checkMailbox`?w&&Ht():i&&(b(`worker: received unknown command ${i}`),b(r)))}catch(e){throw Qi(),e}};var w=!1;self.onunhandledrejection=e=>{throw e.reason||e},self.onmessage=e}var T,E,D,O,k,A,ee,j,M,N,P,F=!1;function te(){var e=xe.buffer;t.HEAP8=T=new Int8Array(e),D=new Int16Array(e),t.HEAPU8=E=new Uint8Array(e),O=new Uint16Array(e),t.HEAP32=k=new Int32Array(e),t.HEAPU32=A=new Uint32Array(e),ee=new Float32Array(e),j=new Float64Array(e),M=new BigInt64Array(e),N=new BigUint64Array(e)}function ne(){F=!0,i?g():to.hc()}function I(e){throw b(e=`Aborted(`+e+`)`),x=!0,e=new WebAssembly.RuntimeError(e+`. Build with -sASSERTIONS for more info.`),h?.(e),e}function re(){return{a:{qa:io,f:Ee,K:Oe,k:Ne,p:Pe,l:Fe,fa:Ie,b:Le,da:Re,gc:Be,q:Ve,ea:Ke,Ua:qe,cc:Je,ec:Ye,Va:Xe,Sa:Ze,La:Qe,Ra:$e,oa:et,dc:tt,ac:nt,Ta:rt,bc:it,_a:at,Ba:ft,Xb:pt,Vb:xt,Aa:Ct,O:wt,J:Tt,Wb:Ot,ka:It,Yb:Lt,Oa:Rt,_b:Ut,Ea:Gt,Tb:Kt,Ca:qt,Na:Vt,Xa:Jt,U:ln,n:gn,c:gt,qb:_n,w:vn,N:yn,A:bn,j:xn,o:Sn,rb:Cn,H:wn,T:Tn,g:En,u:Dn,m:On,i:kn,Ia:An,Ja:Pn,Ka:Fn,Ga:In,Ha:Ln,Ub:Bn,ab:Vn,Za:Wn,Z:qn,pb:Jn,Da:Yn,Ya:Hn,X:Xn,Wa:Zn,$b:V,G:zn,db:H,_:U,pa:$n,Zb:er,cb:Qn,bb:tr,lb:Dr,z:Or,sa:kr,ra:Ar,nb:jr,Y:Mr,v:Nr,kb:Pr,jb:Fr,ib:Ir,mb:Lr,gb:Rr,fb:zr,eb:Br,Pa:Wr,Qa:Gr,fc:fe,W:Kr,Fa:qr,ma:Jr,Ma:Yr,la:Zr,Fb:Uo,va:Lo,Gb:Ho,wa:Io,E:Co,e:co,r:oo,x:ao,C:yo,Ib:No,ca:Mo,D:fo,xa:Po,aa:Ro,ha:jo,Jb:Ao,Kb:ko,za:To,Lb:Do,ya:Oo,Mb:Eo,ua:Vo,ba:Fo,d:so,B:uo,s:lo,Eb:Wo,t:mo,y:xo,F:po,I:ho,L:So,Nb:wo,R:zo,ia:vo,$:Bo,Pb:_o,Rb:go,Ob:bo,h:Qr,a:xe,$a:de,Hb:$r,V:ei,M:ti,na:ni,Db:ri,ja:ii,S:ai,Ab:oi,Bb:si,vb:ci,wb:li,P:ui,xb:di,yb:fi,ta:pi,Sb:mi,ob:hi,Q:gi,hb:_i,Cb:vi,sb:yi,tb:xi,ub:Si,ga:Ci,zb:wi,Qb:Ti}}}async function ie(){function e(e,n){var r=to=e.exports;e={};for(let[t,n]of Object.entries(r))typeof n==`function`?(r=Xt(n),e[t]=r):e[t]=n;return to=e,to=(function(){var e=to,t=e=>t=>e(t)>>>0,n=e=>()=>e()>>>0;return(e=Object.assign({},e)).ic=t(e.ic),e.Nc=n(e.Nc),e.Pc=t(e.Pc),e.Bd=(e=>(t,n)=>e(t,n)>>>0)(e.Bd),e.Gd=t(e.Gd),e.Hd=n(e.Hd),e.Ld=t(e.Ld),e})(),he.push(to.sd),Ei=(e=to).ic,Di=e.jc,t._OrtInit=e.kc,t._OrtGetLastError=e.lc,t._OrtCreateSessionOptions=e.mc,t._OrtAppendExecutionProvider=e.nc,t._OrtAddFreeDimensionOverride=e.oc,t._OrtAddSessionConfigEntry=e.pc,t._OrtReleaseSessionOptions=e.qc,t._OrtCreateSession=e.rc,t._OrtReleaseSession=e.sc,t._OrtGetInputOutputCount=e.tc,t._OrtGetInputOutputMetadata=e.uc,t._OrtFree=e.vc,t._OrtCreateTensor=e.wc,t._OrtGetTensorData=e.xc,t._OrtReleaseTensor=e.yc,t._OrtCreateRunOptions=e.zc,t._OrtAddRunConfigEntry=e.Ac,t._OrtReleaseRunOptions=e.Bc,t._OrtCreateBinding=e.Cc,t._OrtBindInput=e.Dc,t._OrtBindOutput=e.Ec,t._OrtClearBoundOutputs=e.Fc,t._OrtReleaseBinding=e.Gc,t._OrtRunWithBinding=e.Hc,t._OrtRun=e.Ic,t._OrtEndProfiling=e.Jc,Oi=t._OrtCreateWebGpuInstance=e.Kc,t._wgpuCreateInstance=e.Lc,ki=t._OrtGetWebGpuDevice=e.Mc,Ai=e.Nc,ji=t._free=e.Oc,Mi=t._malloc=e.Pc,Ni=t._wgpuBufferRelease=e.Qc,Pi=e.Rc,Fi=e.Sc,Ii=e.Tc,Li=e.Uc,Ri=e.Vc,zi=e.Yc,Bi=e.Zc,Vi=e.hd,Hi=e.id,Ui=e.jd,Wi=e.ld,Gi=e.md,Ki=e.nd,qi=e.od,Ji=e.pd,Yi=e.qd,Xi=e.rd,Zi=e.ud,Qi=e.vd,$i=e.wd,ea=e.xd,ta=e.yd,na=e.zd,ra=e.Ad,ia=e.Bd,Z=e.Cd,aa=e.Dd,oa=e.Ed,Q=e.Fd,sa=e.Gd,$=e.Hd,ca=e.Id,la=e.Jd,ua=e.Kd,da=e.Ld,fa=e.Md,pa=e.Nd,ma=e.Od,ha=e.Pd,ga=e.Qd,_a=e.Rd,va=e.Sd,ya=e.Td,ba=e.Ud,xa=e.Vd,Sa=e.Wd,Ca=e.Xd,wa=e.Yd,Ta=e.Zd,Ea=e._d,Da=e.$d,Oa=e.ae,ka=e.be,Aa=e.ce,ja=e.de,Ma=e.fe,Na=e.ge,Pa=e.he,Fa=e.ie,Ia=e.je,La=e.ke,Ra=e.le,za=e.me,Ba=e.Ae,Va=e.Be,Ha=e.Ce,Ua=e.De,Wa=e.Ee,Ga=e.Fe,Ka=e.Ge,qa=e.He,Ja=e.Ie,Ya=e.Je,Xa=e.Ke,Za=e.nf,Qa=e.of,$a=e.pf,eo=e.qf,f=n,to}var n,r=re();return t.instantiateWasm?new Promise(n=>{t.instantiateWasm(r,(t,r)=>{n(e(t,r))})}):i?e(new WebAssembly.Instance(f,re()),f):(P??=t.locateFile?t.locateFile?t.locateFile(`ort-wasm-simd-threaded.asyncify.wasm`,u):u+`ort-wasm-simd-threaded.asyncify.wasm`:new URL(`/SOBle/assets/ort-wasm-simd-threaded.asyncify-D5D0fo7z.wasm`,``+import.meta.url).href,n=await(async function(e){var t=P;if(!d&&!S(t))try{var n=fetch(t,{credentials:`same-origin`});return await WebAssembly.instantiateStreaming(n,e)}catch(e){b(`wasm streaming compile failed: ${e}`),b(`falling back to ArrayBuffer instantiation`)}return(async function(e,t){try{var n=await(async function(e){if(!d)try{var t=await o(e);return new Uint8Array(t)}catch{}if(e==P&&d)e=new Uint8Array(d);else{if(!s)throw`both async and sync fetching of the wasm failed`;e=s(e)}return e})(e);return await WebAssembly.instantiate(n,t)}catch(e){b(`failed to asynchronously prepare wasm: ${e}`),I(e)}})(t,e)})(r),e(n.instance,n.module))}class ae{name=`ExitStatus`;constructor(e){this.message=`Program terminated with exit(${e})`,this.status=e}}var oe=e=>{e.terminate(),e.onmessage=()=>{}},se=[],ce=0,le=null,ue=e=>{pe.length==0&&(be(),ye(pe[0]));var t=pe.pop();if(!t)return 6;me.push(t),ge[e.Xc]=t,t.Xc=e.Xc;var n={$c:`run`,ze:e.ye,kd:e.kd,Xc:e.Xc};return t.postMessage(n,e.oe),0},L=0,R=(e,t,...n)=>{var r,i=16*n.length,a=$(),o=sa(i),s=o>>>3;for(r of n)typeof r==`bigint`?((C(),M)[s++>>>0]=1n,(C(),M)[s++>>>0]=r):((C(),M)[s++>>>0]=0n,(C(),j)[s++>>>0]=r);return e=$i(e,0,i,o,t),Q(a),e};function de(e){if(i)return R(0,1,e);if(p=e,!(0<L)){for(var t of me)oe(t);for(t of pe)oe(t);pe=[],me=[],ge={},x=!0}c(0,new ae(e))}function z(e){if(i)return R(1,0,e);fe(e)}var fe=e=>{if(p=e,i)throw z(e),`unwind`;de(e)},pe=[],me=[],he=[],ge={},_e=e=>{var t=e.Xc;delete ge[t],pe.push(e),me.splice(me.indexOf(e),1),e.Xc=0,ea(t)};function ve(){he.forEach(e=>e())}var ye=e=>new Promise(n=>{e.onmessage=r=>{var i=r.data;if(r=i.$c,i.gd&&i.gd!=Ai()){var a=ge[i.gd];a?a.postMessage(i,i.oe):b(`Internal error! Worker sent a message "${r}" to target pthread ${i.gd}, but that thread no longer exists!`)}else r===`checkMailbox`?Ht():r===`spawnThread`?ue(i):r===`cleanupThread`?zt(()=>{_e(ge[i.Le])}):r===`loaded`?(e.loaded=!0,n(e)):i.target===`setimmediate`?e.postMessage(i):r===`uncaughtException`?e.onerror(i.error):r===`callHandler`?t[i.te](...i.args):r&&b(`worker sent an unknown command ${r}`)},e.onerror=e=>{throw b(`worker sent an error! ${e.filename}:${e.lineno}: ${e.message}`),e};var r,i=[];for(r of[])t.propertyIsEnumerable(r)&&i.push(r);e.postMessage({$c:`load`,ue:i,Me:xe,Ne:f})});function be(){var e=new Worker((()=>{let e=URL;return import.meta.url>`file:`&&import.meta.url<`file;`?new e(`ort.webgpu.bundle.min.mjs`,import.meta.url):new URL(import.meta.url)})(),{type:`module`,workerData:`em-pthread`,name:`em-pthread`});pe.push(e)}var xe,Se=(e,t)=>{L=0,e=pa(e,t),0<L?p=e:ta(e)},Ce=[],we=0,Te=e=>-0x20000000000000>e||0x20000000000000<e?NaN:Number(e);function Ee(e){var t=new je(e>>>=0);return(C(),T)[t.ad+12>>>0]==0&&(ke(t,!0),we--),Ae(t,!1),Ce.push(t),da(e)}var De=0,Oe=()=>{Z(0,0);var e=Ce.pop();ca(e.td),De=0};function ke(e,t){t=+!!t,(C(),T)[e.ad+12>>>0]=t}function Ae(e,t){t=+!!t,(C(),T)[e.ad+13>>>0]=t}class je{constructor(e){this.td=e,this.ad=e-24}}var Me=e=>{var t=De;if(!t)return aa(0),0;var n=new je(t);(C(),A)[n.ad+16>>>2>>>0]=t;var r=(C(),A)[n.ad+4>>>2>>>0];if(!r)return aa(0),t;for(var i of e){if(i===0||i===r)break;if(ua(i,r,n.ad+16))return aa(i),t}return aa(r),t};function Ne(){return Me([])}function Pe(e){return Me([e>>>0])}function Fe(e,t,n,r){return Me([e>>>0,t>>>0,n>>>0,r>>>0])}var Ie=()=>{var e=Ce.pop();e||I(`no exception to throw`);var t=e.td;throw(C(),T)[e.ad+13>>>0]==0&&(Ce.push(e),Ae(e,!0),ke(e,!1),we++),la(t),De=t};function Le(e,t,n){var r=new je(e>>>=0);throw t>>>=0,n>>>=0,(C(),A)[r.ad+16>>>2>>>0]=0,(C(),A)[r.ad+4>>>2>>>0]=t,(C(),A)[r.ad+8>>>2>>>0]=n,la(e),we++,De=e}var Re=()=>we;function ze(e,t,n,r){return i?R(2,1,e,t,n,r):Be(e,t,n,r)}function Be(e,t,n,r){if(e>>>=0,t>>>=0,n>>>=0,r>>>=0,!globalThis.SharedArrayBuffer)return 6;var a=[];return i&&a.length===0?ze(e,t,n,r):(e={ye:n,Xc:e,kd:r,oe:a},i?(e.$c=`spawnThread`,postMessage(e,a),0):ue(e))}function Ve(e){throw De||=e>>>0,De}var He=globalThis.TextDecoder&&new TextDecoder,Ue=(e,t,n,r)=>{if(n=t+n,r)return n;for(;e[t]&&!(t>=n);)++t;return t},We=(e,t=0,n,r)=>{if(16<(n=Ue(e,t>>>=0,n,r))-t&&e.buffer&&He)return He.decode(e.buffer instanceof ArrayBuffer?e.subarray(t,n):e.slice(t,n));for(r=``;t<n;){var i=e[t++];if(128&i){var a=63&e[t++];if((224&i)==192)r+=String.fromCharCode((31&i)<<6|a);else{var o=63&e[t++];65536>(i=(240&i)==224?(15&i)<<12|a<<6|o:(7&i)<<18|a<<12|o<<6|63&e[t++])?r+=String.fromCharCode(i):(i-=65536,r+=String.fromCharCode(55296|i>>10,56320|1023&i))}}else r+=String.fromCharCode(i)}return r},Ge=(e,t,n)=>(e>>>=0)?We((C(),E),e,t,n):``;function Ke(e,t,n){return i?R(3,1,e,t,n):0}function qe(e,t){if(i)return R(4,1,e,t)}function Je(e,t){if(i)return R(5,1,e,t)}function Ye(e,t,n){if(i)return R(6,1,e,t,n)}function Xe(e,t,n){return i?R(7,1,e,t,n):0}function Ze(e,t){if(i)return R(8,1,e,t)}function Qe(e,t,n){if(i)return R(9,1,e,t,n)}function $e(e,t,n,r){if(i)return R(10,1,e,t,n,r)}function et(e,t,n,r){if(i)return R(11,1,e,t,n,r)}function tt(e,t,n,r){if(i)return R(12,1,e,t,n,r)}function nt(e){if(i)return R(13,1,e)}function rt(e,t){if(i)return R(14,1,e,t)}function it(e,t,n){if(i)return R(15,1,e,t,n)}var at=()=>I(``),B=e=>{e>>>=0;for(var t=``;;){var n=(C(),E)[e++>>>0];if(!n)return t;t+=String.fromCharCode(n)}},ot={},st={},ct={},lt=class extends Error{constructor(e){super(e),this.name=`BindingError`}};function ut(e,t,n={}){return(function(e,t,n={}){var r=t.name;if(!e)throw new lt(`type "${r}" must have a positive integer typeid pointer`);if(st.hasOwnProperty(e)){if(n.ve)return;throw new lt(`Cannot register type '${r}' twice`)}st[e]=t,delete ct[e],ot.hasOwnProperty(e)&&(t=ot[e],delete ot[e],t.forEach(e=>e()))})(e,t,n)}var dt=(e,t,n)=>{switch(t){case 1:return n?e=>(C(),T)[e>>>0]:e=>(C(),E)[e>>>0];case 2:return n?e=>(C(),D)[e>>>1>>>0]:e=>(C(),O)[e>>>1>>>0];case 4:return n?e=>(C(),k)[e>>>2>>>0]:e=>(C(),A)[e>>>2>>>0];case 8:return n?e=>(C(),M)[e>>>3>>>0]:e=>(C(),N)[e>>>3>>>0];default:throw TypeError(`invalid integer width (${t}): ${e}`)}};function ft(e,t,n,r,i){e>>>=0,n>>>=0,t=B(t>>>0);let a=e=>e;if(r=r===0n){let e=8*n;a=t=>BigInt.asUintN(e,t),i=a(i)}ut(e,{name:t,Wc:a,cd:(e,t)=>(typeof t==`number`&&(t=BigInt(t)),t),bd:dt(t,n,!r),dd:null})}function pt(e,t,n,r){ut(e>>>=0,{name:t=B(t>>>0),Wc:function(e){return!!e},cd:function(e,t){return t?n:r},bd:function(e){return this.Wc((C(),E)[e>>>0])},dd:null})}var mt=[],ht=[0,1,,1,null,1,!0,1,!1,1];function gt(e){9<(e>>>=0)&&--ht[e+1]===0&&(ht[e]=void 0,mt.push(e))}var _t=e=>{if(!e)throw new lt(`Cannot use deleted val. handle = ${e}`);return ht[e]},vt=e=>{switch(e){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let t=mt.pop()||ht.length;return ht[t]=e,ht[t+1]=1,t}};function yt(e){return this.Wc((C(),A)[e>>>2>>>0])}var bt={name:`emscripten::val`,Wc:e=>{var t=_t(e);return gt(e),t},cd:(e,t)=>vt(t),bd:yt,dd:null};function xt(e){return ut(e>>>0,bt)}var St=(e,t)=>{switch(t){case 4:return function(e){return this.Wc((C(),ee)[e>>>2>>>0])};case 8:return function(e){return this.Wc((C(),j)[e>>>3>>>0])};default:throw TypeError(`invalid float width (${t}): ${e}`)}};function Ct(e,t,n){n>>>=0,ut(e>>>=0,{name:t=B(t>>>0),Wc:e=>e,cd:(e,t)=>t,bd:St(t,n),dd:null})}function wt(e,t,n,r,i){e>>>=0,n>>>=0,t=B(t>>>0);let a=e=>e;if(r===0){var o=32-8*n;a=e=>e<<o>>>o,i=a(i)}ut(e,{name:t,Wc:a,cd:(e,t)=>t,bd:dt(t,n,r!==0),dd:null})}function Tt(e,t,n){function r(e){var t=(C(),A)[e>>>2>>>0];return e=(C(),A)[e+4>>>2>>>0],new i((C(),T).buffer,e,t)}var i=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][t];ut(e>>>=0,{name:n=B(n>>>0),Wc:r,bd:r},{ve:!0})}var Et=(e,t,n)=>{var r=(C(),E);if(t>>>=0,0<n){var i=t;n=t+n-1;for(var a=0;a<e.length;++a){var o=e.codePointAt(a);if(127>=o){if(t>=n)break;r[t++>>>0]=o}else if(2047>=o){if(t+1>=n)break;r[t++>>>0]=192|o>>6,r[t++>>>0]=128|63&o}else if(65535>=o){if(t+2>=n)break;r[t++>>>0]=224|o>>12,r[t++>>>0]=128|o>>6&63,r[t++>>>0]=128|63&o}else{if(t+3>=n)break;r[t++>>>0]=240|o>>18,r[t++>>>0]=128|o>>12&63,r[t++>>>0]=128|o>>6&63,r[t++>>>0]=128|63&o,a++}}r[t>>>0]=0,e=t-i}else e=0;return e},Dt=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.charCodeAt(n);127>=r?t++:2047>=r?t+=2:55296<=r&&57343>=r?(t+=4,++n):t+=3}return t};function Ot(e,t){ut(e>>>=0,{name:t=B(t>>>0),Wc(e){var t=(C(),A)[e>>>2>>>0];return t=Ge(e+4,t,!0),ji(e),t},cd(e,t){t instanceof ArrayBuffer&&(t=new Uint8Array(t));var n=typeof t==`string`;if(!(n||ArrayBuffer.isView(t)&&t.BYTES_PER_ELEMENT==1))throw new lt(`Cannot pass non-string to std::string`);var r=n?Dt(t):t.length,i=Mi(4+r+1),a=i+4;return(C(),A)[i>>>2>>>0]=r,n?Et(t,a,r+1):(C(),E).set(t,a>>>0),e!==null&&e.push(ji,i),i},bd:yt,dd(e){ji(e)}})}var kt=globalThis.TextDecoder?new TextDecoder(`utf-16le`):void 0,At=(e,t,n)=>{if(e>>>=1,16<(t=Ue((C(),O),e,t/2,n))-e&&kt)return kt.decode((C(),O).slice(e,t));for(n=``;e<t;++e){var r=(C(),O)[e>>>0];n+=String.fromCharCode(r)}return n},jt=(e,t,n)=>{if(n??=0x7fffffff,2>n)return 0;var r=t;n=(n-=2)<2*e.length?n/2:e.length;for(var i=0;i<n;++i){var a=e.charCodeAt(i);(C(),D)[t>>>1>>>0]=a,t+=2}return(C(),D)[t>>>1>>>0]=0,t-r},Mt=e=>2*e.length,Nt=(e,t,n)=>{var r=``;e>>>=2;for(var i=0;!(i>=t/4);i++){var a=(C(),A)[e+i>>>0];if(!a&&!n)break;r+=String.fromCodePoint(a)}return r},Pt=(e,t,n)=>{if(t>>>=0,n??=0x7fffffff,4>n)return 0;var r=t;n=r+n-4;for(var i=0;i<e.length;++i){var a=e.codePointAt(i);if(65535<a&&i++,(C(),k)[t>>>2>>>0]=a,(t+=4)+4>n)break}return(C(),k)[t>>>2>>>0]=0,t-r},Ft=e=>{for(var t=0,n=0;n<e.length;++n)65535<e.codePointAt(n)&&n++,t+=4;return t};function It(e,t,n){if(e>>>=0,t>>>=0,n=B(n>>>=0),t===2)var r=At,i=jt,a=Mt;else r=Nt,i=Pt,a=Ft;ut(e,{name:n,Wc:e=>{var n=(C(),A)[e>>>2>>>0];return n=r(e+4,n*t,!0),ji(e),n},cd:(e,r)=>{if(typeof r!=`string`)throw new lt(`Cannot pass non-string to C++ string type ${n}`);var o=a(r),s=Mi(4+o+t);return(C(),A)[s>>>2>>>0]=o/t,i(r,s+4,o+t),e!==null&&e.push(ji,s),s},bd:yt,dd(e){ji(e)}})}function Lt(e,t){ut(e>>>=0,{we:!0,name:t=B(t>>>0),Wc:()=>{},cd:()=>{}})}function Rt(e){Zi(e>>>0,!r,1,!n,131072,!1),ve()}var zt=e=>{if(!x)try{if(e(),!(0<L))try{i?Ai()&&ta(p):fe(p)}catch(e){e instanceof ae||e==`unwind`||c(0,e)}}catch(e){e instanceof ae||e==`unwind`||c(0,e)}},Bt=!Atomics.waitAsync||globalThis.navigator?.userAgent&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Vt(e){e>>>=0,Bt||(Atomics.waitAsync((C(),k),e>>>2,e).value.then(Ht),e+=128,Atomics.store((C(),k),e>>>2,1))}var Ht=()=>zt(()=>{var e=Ai();e&&(Vt(e),ra())});function Ut(e,t){(e>>>=0)==t>>>0?setTimeout(Ht):i?postMessage({gd:e,$c:`checkMailbox`}):(e=ge[e])&&e.postMessage({$c:`checkMailbox`})}var Wt=[];function Gt(e,t,n,r,i){for(t>>>=0,i>>>=0,Wt.length=0,n=i>>>3,r=i+r>>>3;n<r;){var a=(C(),M)[n++>>>0]?(C(),M)[n++>>>0]:(C(),j)[n++>>>0];Wt.push(a)}return(t?ro[t]:no[e])(...Wt)}var Kt=()=>{L=0};function qt(e){e>>>=0,i?postMessage({$c:`cleanupThread`,Le:e}):_e(ge[e])}function Jt(e){}var Yt=e=>{try{e()}catch(e){I(e)}};function Xt(e){var t=(...t)=>{en.push(e);try{return e(...t)}finally{x||(en.pop(),Qt&&Zt===1&&en.length===0&&(Zt=0,L+=1,Yt(Qa),typeof Fibers<`u`&&Fibers.We()))}};return rn.set(e,t),t}var Zt=0,Qt=null,$t=0,en=[],tn=new Map,nn=new Map,rn=new Map,an=0,on=null,sn=[],cn=e=>(function(e){if(!x){if(Zt===0){var t=!1,n=!1;e((e=0)=>{if(!x&&($t=e,t=!0,n)){Zt=2,Yt(()=>$a(Qt)),typeof MainLoop<`u`&&MainLoop.se&&MainLoop.resume(),e=!1;try{var r=(function(){var e=(C(),k)[Qt+8>>>2>>>0];return e=nn.get(e),e=rn.get(e),--L,e()})()}catch(t){r=t,e=!0}var i=!1;if(!Qt){var a=on;a&&(on=null,(e?a.reject:a.resolve)(r),i=!0)}if(e&&!i)throw r}}),n=!0,t||(Zt=1,Qt=(function(){var e=Mi(65548),t=e+12;if((C(),A)[e>>>2>>>0]=t,(C(),A)[e+4>>>2>>>0]=t+65536,t=en[0],!tn.has(t)){var n=an++;tn.set(t,n),nn.set(n,t)}return t=tn.get(t),(C(),k)[e+8>>>2>>>0]=t,e})(),typeof MainLoop<`u`&&MainLoop.se&&MainLoop.pause(),Yt(()=>Za(Qt)))}else Zt===2?(Zt=0,Yt(eo),ji(Qt),Qt=null,sn.forEach(zt)):I(`invalid state: ${Zt}`);return $t}})(t=>{e().then(t)});function ln(e){return e>>>=0,cn(async()=>vt(await _t(e)))}var un=[],dn=e=>{var t=un.length;return un.push(e),t},fn=(e,t)=>{for(var n=Array(e),r=0;r<e;++r){var i=r,a=(C(),A)[t+4*r>>>2>>>0],o=st[a];if(o===void 0)throw e=`parameter ${r}`,a=Ei(a),t=B(a),ji(a),new lt(`${e} has unknown type ${t}`);n[i]=o}return n},pn=(e,t,n)=>{var r=[];return e=e(r,n),r.length&&((C(),A)[t>>>2>>>0]=vt(r)),e},mn={},hn=e=>{var t=mn[e];return t===void 0?B(e):t};function gn(e,t,n){var[r,...i]=fn(e,t>>>0);t=r.cd.bind(r);var a=i.map(e=>e.bd.bind(e));e--;var o={toValue:_t};switch(e=a.map((e,t)=>{var n=`argFromPtr${t}`;return o[n]=e,`${n}(args${t?`+`+8*t:``})`}),n){case 0:var s=`toValue(handle)`;break;case 2:s=`new (toValue(handle))`;break;case 3:s=``;break;case 1:o.getStringOrSymbol=hn,s=`toValue(handle)[getStringOrSymbol(methodName)]`}return s+=`(${e})`,r.we||(o.toReturnWire=t,o.emval_returnValue=pn,s=`return emval_returnValue(toReturnWire, destructorsRef, ${s})`),s=`return function (handle, methodName, destructorsRef, args) {
  ${s}
  }`,n=Function(Object.keys(o),s)(...Object.values(o)),s=`methodCaller<(${i.map(e=>e.name)}) => ${r.name}>`,dn(Object.defineProperty(n,"name",{value:s}))}function _n(e,t){return t>>>=0,(e=_t(e>>>0))==_t(t)}function vn(e){return(e>>>=0)?(e=hn(e),vt(globalThis[e])):vt(globalThis)}function yn(e){return e=hn(e>>>0),vt(t[e])}function bn(e,t){return t>>>=0,e=_t(e>>>0),t=_t(t),vt(e[t])}function xn(e){9<(e>>>=0)&&(ht[e+1]+=1)}function Sn(e,t,n,r,i){return un[e>>>0](t>>>0,n>>>0,r>>>0,i>>>0)}function Cn(e,t,n,r,i){return Sn(e>>>0,t>>>0,n>>>0,r>>>0,i>>>0)}function wn(){return vt([])}function Tn(e){e=_t(e>>>0);for(var t=Array(e.length),n=0;n<e.length;n++)t[n]=e[n];return vt(t)}function En(e){return vt(hn(e>>>0))}function Dn(){return vt({})}function On(e){for(var t=_t(e>>>=0);t.length;){var n=t.pop();t.pop()(n)}gt(e)}function kn(e,t,n){t>>>=0,n>>>=0,e=_t(e>>>0),t=_t(t),n=_t(n),e[t]=n}function An(e,t){e=Te(e),t>>>=0,e=new Date(1e3*e),(C(),k)[t>>>2>>>0]=e.getUTCSeconds(),(C(),k)[t+4>>>2>>>0]=e.getUTCMinutes(),(C(),k)[t+8>>>2>>>0]=e.getUTCHours(),(C(),k)[t+12>>>2>>>0]=e.getUTCDate(),(C(),k)[t+16>>>2>>>0]=e.getUTCMonth(),(C(),k)[t+20>>>2>>>0]=e.getUTCFullYear()-1900,(C(),k)[t+24>>>2>>>0]=e.getUTCDay(),e=(e.getTime()-Date.UTC(e.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(C(),k)[t+28>>>2>>>0]=e}var jn=e=>e%4==0&&(e%100!=0||e%400==0),Mn=[0,31,60,91,121,152,182,213,244,274,305,335],Nn=[0,31,59,90,120,151,181,212,243,273,304,334];function Pn(e,t){e=Te(e),t>>>=0,e=new Date(1e3*e),(C(),k)[t>>>2>>>0]=e.getSeconds(),(C(),k)[t+4>>>2>>>0]=e.getMinutes(),(C(),k)[t+8>>>2>>>0]=e.getHours(),(C(),k)[t+12>>>2>>>0]=e.getDate(),(C(),k)[t+16>>>2>>>0]=e.getMonth(),(C(),k)[t+20>>>2>>>0]=e.getFullYear()-1900,(C(),k)[t+24>>>2>>>0]=e.getDay();var n=(jn(e.getFullYear())?Mn:Nn)[e.getMonth()]+e.getDate()-1|0;(C(),k)[t+28>>>2>>>0]=n,(C(),k)[t+36>>>2>>>0]=-60*e.getTimezoneOffset(),n=new Date(e.getFullYear(),6,1).getTimezoneOffset();var r=new Date(e.getFullYear(),0,1).getTimezoneOffset();e=0|(n!=r&&e.getTimezoneOffset()==Math.min(r,n)),(C(),k)[t+32>>>2>>>0]=e}function Fn(e){e>>>=0;var t=new Date((C(),k)[e+20>>>2>>>0]+1900,(C(),k)[e+16>>>2>>>0],(C(),k)[e+12>>>2>>>0],(C(),k)[e+8>>>2>>>0],(C(),k)[e+4>>>2>>>0],(C(),k)[e>>>2>>>0],0),n=(C(),k)[e+32>>>2>>>0],r=t.getTimezoneOffset(),i=new Date(t.getFullYear(),6,1).getTimezoneOffset(),a=new Date(t.getFullYear(),0,1).getTimezoneOffset(),o=Math.min(a,i);return 0>n?(C(),k)[e+32>>>2>>>0]=+(i!=a&&o==r):0<n!=(o==r)&&(i=Math.max(a,i),t.setTime(t.getTime()+6e4*((0<n?o:i)-r))),(C(),k)[e+24>>>2>>>0]=t.getDay(),n=(jn(t.getFullYear())?Mn:Nn)[t.getMonth()]+t.getDate()-1|0,(C(),k)[e+28>>>2>>>0]=n,(C(),k)[e>>>2>>>0]=t.getSeconds(),(C(),k)[e+4>>>2>>>0]=t.getMinutes(),(C(),k)[e+8>>>2>>>0]=t.getHours(),(C(),k)[e+12>>>2>>>0]=t.getDate(),(C(),k)[e+16>>>2>>>0]=t.getMonth(),(C(),k)[e+20>>>2>>>0]=t.getYear(),e=t.getTime(),BigInt(isNaN(e)?-1:e/1e3)}function In(e,t,n,r,a,o,s){return i?R(16,1,e,t,n,r,a,o,s):-52}function Ln(e,t,n,r,a,o){if(i)return R(17,1,e,t,n,r,a,o)}var Rn={},zn=()=>performance.timeOrigin+performance.now();function Bn(e,t){return i?R(18,1,e,t):(Rn[e]&&(clearTimeout(Rn[e].id),delete Rn[e]),t&&(Rn[e]={id:setTimeout(()=>{delete Rn[e],zt(()=>na(e,performance.timeOrigin+performance.now()))},t),Ve:t}),0)}function Vn(e,t,n,r){e>>>=0,t>>>=0,n>>>=0,r>>>=0;var i=new Date().getFullYear(),a=new Date(i,0,1).getTimezoneOffset();i=new Date(i,6,1).getTimezoneOffset();var o=Math.max(a,i);(C(),A)[e>>>2>>>0]=60*o,(C(),k)[t>>>2>>>0]=+(a!=i),e=(t=e=>{var t=Math.abs(e);return`UTC${0<=e?`-`:`+`}${String(Math.floor(t/60)).padStart(2,`0`)}${String(t%60).padStart(2,`0`)}`})(a),t=t(i),i<a?(Et(e,n,17),Et(t,r,17)):(Et(e,r,17),Et(t,n,17))}var Hn=()=>Date.now(),Un=1;function Wn(e,t,n){if(n>>>=0,!(0<=e&&3>=e))return 28;if(e===0)e=Date.now();else{if(!Un)return 52;e=performance.timeOrigin+performance.now()}return e=Math.round(1e6*e),(C(),M)[n>>>3>>>0]=BigInt(e),0}var Gn=[],Kn=(e,t)=>{Gn.length=0;for(var n;n=(C(),E)[e++>>>0];){var r=n!=105;t+=(r&=n!=112)&&t%8?4:0,Gn.push(n==112?(C(),A)[t>>>2>>>0]:n==106?(C(),M)[t>>>3>>>0]:n==105?(C(),k)[t>>>2>>>0]:(C(),j)[t>>>3>>>0]),t+=r?8:4}return Gn};function qn(e,t,n){return e>>>=0,t=Kn(t>>>0,n>>>0),ro[e](...t)}function Jn(e,t,n){return e>>>=0,t=Kn(t>>>0,n>>>0),ro[e](...t)}var Yn=()=>{};function Xn(e,t){return b(Ge(e>>>0,t>>>0))}var Zn=()=>{throw L+=1,`unwind`};function V(){return 0xffff0000}var H=()=>1,U=()=>navigator.hardwareConcurrency,W={},G=e=>{var t=Dt(e)+1,n=Mi(t);return n&&Et(e,n,t),n},K=e=>{var t;return(t=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e))?+t[1]:(t=/:(\d+):\d+(?:\)|$)/.exec(e))?0x80000000|t[1]:0},q=e=>{for(var t of e)(e=K(t))&&(W[e]=t)};function Qn(){var e=Error().stack.toString().split(`
`);return e[0]==`Error`&&e.shift(),q(e),W.ee=K(e[3]),W.xe=e,W.ee}function $n(e){if(!(e=W[e>>>0]))return 0;var t;if(t=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e))e=t[1];else if(t=/^\s+at (.*) \(.*\)$/.exec(e))e=t[1];else{if(!(t=/^(.+?)@/.exec(e)))return 0;e=t[1]}return ji($n.ne??0),$n.ne=G(e),$n.ne}function er(e){e>>>=0;var t=(C(),E).length;if(e<=t||0xffff0000<e)return!1;for(var n=1;4>=n;n*=2){var r=t*(1+.2/n);r=Math.min(r,e+0x6000000);e:{r=(Math.min(0xffff0000,65536*Math.ceil(Math.max(e,r)/65536))-xe.buffer.byteLength+65535)/65536|0;try{xe.grow(r),te();var i=1;break e}catch{}i=void 0}if(i)return!0}return!1}function tr(e,t,n){if(e>>>=0,t>>>=0,W.ee==e)var r=W.xe;else(r=Error().stack.toString().split(`
`))[0]==`Error`&&r.shift(),q(r);for(var i=3;r[i]&&K(r[i])!=e;)++i;for(e=0;e<n&&r[e+i];++e)(C(),k)[t+4*e>>>2>>>0]=K(r[e+i]);return e}var J=e=>{var t=Dt(e)+1,n=sa(t);return Et(e,n,t),n},Y=e=>(C(),A)[e>>>2>>>0]+4294967296*(C(),k)[e+4>>>2>>>0],nr=[],rr=(e,t)=>{nr[e>>>0]=t},ir=[],ar=[],or=(e,t)=>{ar[e]=new Promise(n=>t.finally(()=>n(e)))},X=e=>{if(e)return nr[e>>>0]},sr=(e,t)=>{for(e=(C(),A)[e>>>2>>>0];e;e=(C(),A)[e>>>2>>>0])t[(C(),k)[e+4>>>2>>>0]](e)},cr=(e,t,n)=>{(C(),A)[e>>>2>>>0]=t,(C(),A)[e+4>>>2>>>0]=n},lr=e=>{var t=(C(),A)[e>>>2>>>0];return e=(C(),A)[e+4>>>2>>>0],Ge(t,e)},ur=e=>{var t=(C(),A)[e>>>2>>>0];return e=(C(),A)[e+4>>>2>>>0],t?Ge(t,e):e===0?``:void 0},dr=e=>{var t=ur(e+4),n=(n=(C(),A)[e+12>>>2>>>0])?X(n):`auto`;if(e+=16){var r=X((C(),A)[e+4>>>2>>>0]),i=(C(),A)[e+16>>>2>>>0],a=(C(),A)[e+20>>>2>>>0];if(i){for(var o={},s=0;s<i;++s){var c=a+24*s;o[lr(c+4)]=(C(),j)[c+16>>>3>>>0]}i=o}else i=void 0;e={module:r,constants:i,entryPoint:ur(e+8)}}else e=void 0;return{label:t,layout:n,compute:e}},fr=(e,t)=>{function n(t,n,r,i=0){t=e[t]??i,(C(),A)[n+r>>>2>>>0]=t}function r(t,n,r,i=0){n+=r,t=e[t]??i,(C(),A)[n>>>2>>>0]=t,i=(C(),A)[n>>>2>>>0],(C(),A)[n+4>>>2>>>0]=(t-i)/4294967296}var i=(C(),A)[t>>>2>>>0];n(`maxTextureDimension1D`,t,4),n(`maxTextureDimension2D`,t,8),n(`maxTextureDimension3D`,t,12),n(`maxTextureArrayLayers`,t,16),n(`maxBindGroups`,t,20),n(`maxBindGroupsPlusVertexBuffers`,t,24),n(`maxBindingsPerBindGroup`,t,28),n(`maxDynamicUniformBuffersPerPipelineLayout`,t,32),n(`maxDynamicStorageBuffersPerPipelineLayout`,t,36),n(`maxSampledTexturesPerShaderStage`,t,40),n(`maxSamplersPerShaderStage`,t,44),n(`maxStorageBuffersPerShaderStage`,t,48),n(`maxStorageTexturesPerShaderStage`,t,52),n(`maxUniformBuffersPerShaderStage`,t,56),n(`minUniformBufferOffsetAlignment`,t,80),n(`minStorageBufferOffsetAlignment`,t,84),r(`maxUniformBufferBindingSize`,t,64),r(`maxStorageBufferBindingSize`,t,72),n(`maxVertexBuffers`,t,88),r(`maxBufferSize`,t,96),n(`maxVertexAttributes`,t,104),n(`maxVertexBufferArrayStride`,t,108),n(`maxInterStageShaderVariables`,t,112),n(`maxColorAttachments`,t,116),n(`maxColorAttachmentBytesPerSample`,t,120),n(`maxComputeWorkgroupStorageSize`,t,124),n(`maxComputeInvocationsPerWorkgroup`,t,128),n(`maxComputeWorkgroupSizeX`,t,132),n(`maxComputeWorkgroupSizeY`,t,136),n(`maxComputeWorkgroupSizeZ`,t,140),n(`maxComputeWorkgroupsPerDimension`,t,144),n(`maxImmediateSize`,t,148),i!==0&&(C(),n(`maxStorageBuffersInVertexStage`,i,8,e.maxStorageBuffersPerShaderStage),n(`maxStorageBuffersInFragmentStage`,i,16,e.maxStorageBuffersPerShaderStage),n(`maxStorageTexturesInVertexStage`,i,12,e.maxStorageTexturesPerShaderStage),n(`maxStorageTexturesInFragmentStage`,i,20,e.maxStorageTexturesPerShaderStage))},pr=(e,t)=>{(C(),A)[t+52>>>2>>>0]=e.subgroupMinSize,(C(),A)[t+56>>>2>>>0]=e.subgroupMaxSize;var n=G(e.vendor+e.architecture+e.device+e.description),r=Dt(e.vendor);cr(t+4,n,r),n+=r,r=Dt(e.architecture),cr(t+12,n,r),n+=r,r=Dt(e.device),cr(t+20,n,r),n+=r,r=Dt(e.description),cr(t+28,n,r),n+=r,(C(),k)[t+36>>>2>>>0]=2,n=e.isFallbackAdapter?3:4,(C(),k)[t+40>>>2>>>0]=n,(C(),A)[t+44>>>2>>>0]=0,(C(),A)[t+48>>>2>>>0]=0,sr(t,{327739:t=>{let n=0,r=0;if(e.subgroupMatrixConfigs){n=e.subgroupMatrixConfigs.length,r=Mi(20*n);for(let[t,n]of e.subgroupMatrixConfigs.entries()){let e=r+20*t,i=Sr.indexOf(n.componentType),a=Sr.indexOf(n.resultComponentType);(C(),k)[e>>>2>>>0]=i,(C(),k)[e+4>>>2>>>0]=a,(C(),A)[e+8>>>2>>>0]=n.M,(C(),A)[e+12>>>2>>>0]=n.N,(C(),A)[e+16>>>2>>>0]=n.K}}(C(),A)[t+12>>>2>>>0]=r,(C(),A)[t+8>>>2>>>0]=n}})},mr=[,,`uniform`,`storage`,`read-only-storage`],hr=[,`validation`,`out-of-memory`,`internal`],gr=[,`compatibility`,`core`],_r={1:`core-features-and-limits`,2:`depth-clip-control`,3:`depth32float-stencil8`,4:`texture-compression-bc`,5:`texture-compression-bc-sliced-3d`,6:`texture-compression-etc2`,7:`texture-compression-astc`,8:`texture-compression-astc-sliced-3d`,9:`timestamp-query`,10:`indirect-first-instance`,11:`shader-f16`,12:`rg11b10ufloat-renderable`,13:`bgra8unorm-storage`,14:`float32-filterable`,15:`float32-blendable`,16:`clip-distances`,17:`dual-source-blending`,18:`subgroups`,19:`texture-formats-tier1`,20:`texture-formats-tier2`,21:`primitive-index`,22:`texture-component-swizzle`,23:`subgroup-size-control`,327692:`chromium-experimental-unorm16-texture-formats`,327729:`chromium-experimental-multi-draw-indirect`,327732:`chromium-experimental-subgroup-matrix`},vr=[,`low-power`,`high-performance`],yr=[,`occlusion`,`timestamp`],br=[,,`filtering`,`non-filtering`,`comparison`],xr=[,,`write-only`,`read-only`,`read-write`],Sr=[,`f32`,`f16`,`u32`,`i32`,`u8`,`i8`],Cr=[,`r8unorm`,`r8snorm`,`r8uint`,`r8sint`,`r16unorm`,`r16snorm`,`r16uint`,`r16sint`,`r16float`,`rg8unorm`,`rg8snorm`,`rg8uint`,`rg8sint`,`r32float`,`r32uint`,`r32sint`,`rg16unorm`,`rg16snorm`,`rg16uint`,`rg16sint`,`rg16float`,`rgba8unorm`,`rgba8unorm-srgb`,`rgba8snorm`,`rgba8uint`,`rgba8sint`,`bgra8unorm`,`bgra8unorm-srgb`,`rgb10a2uint`,`rgb10a2unorm`,`rg11b10ufloat`,`rgb9e5ufloat`,`rg32float`,`rg32uint`,`rg32sint`,`rgba16unorm`,`rgba16snorm`,`rgba16uint`,`rgba16sint`,`rgba16float`,`rgba32float`,`rgba32uint`,`rgba32sint`,`stencil8`,`depth16unorm`,`depth24plus`,`depth24plus-stencil8`,`depth32float`,`depth32float-stencil8`,`bc1-rgba-unorm`,`bc1-rgba-unorm-srgb`,`bc2-rgba-unorm`,`bc2-rgba-unorm-srgb`,`bc3-rgba-unorm`,`bc3-rgba-unorm-srgb`,`bc4-r-unorm`,`bc4-r-snorm`,`bc5-rg-unorm`,`bc5-rg-snorm`,`bc6h-rgb-ufloat`,`bc6h-rgb-float`,`bc7-rgba-unorm`,`bc7-rgba-unorm-srgb`,`etc2-rgb8unorm`,`etc2-rgb8unorm-srgb`,`etc2-rgb8a1unorm`,`etc2-rgb8a1unorm-srgb`,`etc2-rgba8unorm`,`etc2-rgba8unorm-srgb`,`eac-r11unorm`,`eac-r11snorm`,`eac-rg11unorm`,`eac-rg11snorm`,`astc-4x4-unorm`,`astc-4x4-unorm-srgb`,`astc-5x4-unorm`,`astc-5x4-unorm-srgb`,`astc-5x5-unorm`,`astc-5x5-unorm-srgb`,`astc-6x5-unorm`,`astc-6x5-unorm-srgb`,`astc-6x6-unorm`,`astc-6x6-unorm-srgb`,`astc-8x5-unorm`,`astc-8x5-unorm-srgb`,`astc-8x6-unorm`,`astc-8x6-unorm-srgb`,`astc-8x8-unorm`,`astc-8x8-unorm-srgb`,`astc-10x5-unorm`,`astc-10x5-unorm-srgb`,`astc-10x6-unorm`,`astc-10x6-unorm-srgb`,`astc-10x8-unorm`,`astc-10x8-unorm-srgb`,`astc-10x10-unorm`,`astc-10x10-unorm-srgb`,`astc-12x10-unorm`,`astc-12x10-unorm-srgb`,`astc-12x12-unorm`,`astc-12x12-unorm-srgb`],wr=[,,`float`,`unfilterable-float`,`depth`,`sint`,`uint`],Tr=[,`1d`,`2d`,`2d-array`,`cube`,`cube-array`,`3d`],Er={undefined:1,unknown:1,destroyed:2};function Dr(e,t,n,r,i,a){t=Te(t),n=Te(n),r>>>=0,i>>>=0,a>>>=0;var o=X(e>>>0);if(e={},a){var s=(C(),A)[a+12>>>2>>>0];if(s){var c=(C(),A)[a+16>>>2>>>0];e.requiredFeatures=Array.from((C(),A).subarray(c>>>2>>>0,c+4*s>>>2>>>0),e=>_r[e])}if(s=(C(),A)[a+20>>>2>>>0]){let t=function(e,t,n,r=!1){t+=n,(t=(C(),A)[t>>>2>>>0])==0xffffffff||r&&t==0||(l[e]=t)},n=function(e,t,n){t+=n,n=(C(),A)[t>>>2>>>0];var r=(C(),A)[t+4>>>2>>>0];n==0xffffffff&&r==0xffffffff||(l[e]=Y(t))};c=(C(),A)[s>>>2>>>0];var l={};t(`maxTextureDimension1D`,s,4),t(`maxTextureDimension2D`,s,8),t(`maxTextureDimension3D`,s,12),t(`maxTextureArrayLayers`,s,16),t(`maxBindGroups`,s,20),t(`maxBindGroupsPlusVertexBuffers`,s,24),t(`maxBindingsPerBindGroup`,s,28),t(`maxDynamicUniformBuffersPerPipelineLayout`,s,32),t(`maxDynamicStorageBuffersPerPipelineLayout`,s,36),t(`maxSampledTexturesPerShaderStage`,s,40),t(`maxSamplersPerShaderStage`,s,44),t(`maxStorageBuffersPerShaderStage`,s,48),t(`maxStorageTexturesPerShaderStage`,s,52),t(`maxUniformBuffersPerShaderStage`,s,56),t(`minUniformBufferOffsetAlignment`,s,80),t(`minStorageBufferOffsetAlignment`,s,84),n(`maxUniformBufferBindingSize`,s,64),n(`maxStorageBufferBindingSize`,s,72),t(`maxVertexBuffers`,s,88),n(`maxBufferSize`,s,96),t(`maxVertexAttributes`,s,104),t(`maxVertexBufferArrayStride`,s,108),t(`maxInterStageShaderVariables`,s,112),t(`maxColorAttachments`,s,116),t(`maxColorAttachmentBytesPerSample`,s,120),t(`maxComputeWorkgroupStorageSize`,s,124),t(`maxComputeInvocationsPerWorkgroup`,s,128),t(`maxComputeWorkgroupSizeX`,s,132),t(`maxComputeWorkgroupSizeY`,s,136),t(`maxComputeWorkgroupSizeZ`,s,140),t(`maxComputeWorkgroupsPerDimension`,s,144),t(`maxImmediateSize`,s,148,!0),c!==0&&(C(),`maxStorageBuffersInVertexStage`in GPUSupportedLimits.prototype&&(t(`maxStorageBuffersInVertexStage`,c,8),t(`maxStorageTexturesInVertexStage`,c,12),t(`maxStorageBuffersInFragmentStage`,c,16),t(`maxStorageTexturesInFragmentStage`,c,20))),e.requiredLimits=l}(s=(C(),A)[a+24>>>2>>>0])&&(s={label:ur(s+4)},e.defaultQueue=s),e.label=ur(a+4)}L+=1,or(t,o.requestDevice(e).then(e=>{--L,zt(()=>{nr[i>>>0]=e.queue,nr[r>>>0]=e,L+=1,or(n,e.lost.then(t=>{zt(()=>{e.onuncapturederror=()=>{};var r=$(),i=J(t.message);Gi(n,Er[t.reason],i),Q(r)}),--L})),e.onuncapturederror=e=>{var t=5;e.error instanceof GPUValidationError?t=2:e.error instanceof GPUOutOfMemoryError?t=3:e.error instanceof GPUInternalError&&(t=4);var n=$();e=J(e.error.message),Xi(r,t,e),Q(n)},`adapterInfo`in e||(e.adapterInfo=o.info),Yi(t,1,r,0)})},e=>{--L,zt(()=>{var i=$(),a=J(e.message);Yi(t,3,r,a),n&&Gi(n,4,a),Q(i)})}))}function Or(e){var t=X(e>>>=0),n=ir[e];if(n){for(var r=0;r<n.length;++r)n[r]();delete ir[e]}t.destroy()}function kr(e,t,n){n>>>=0;var r=X(e>>>=0);n==0xffffffff&&(n=void 0);try{var i=r.getMappedRange(t>>>0,n)}catch{return 0}var a=ia(16,i.byteLength);return(C(),E).set(new Uint8Array(i),a>>>0),ir[e].push(()=>ji(a)),a}function Ar(e,t,n){n>>>=0;var r=X(e>>>=0);n==0xffffffff&&(n=void 0);try{var i=r.getMappedRange(t>>>0,n)}catch{return 0}var a=ia(16,i.byteLength);return(C(),E).fill(0,a,i.byteLength),ir[e].push(()=>{new Uint8Array(i).set((C(),E).subarray(a>>>0,a+i.byteLength>>>0)),ji(a)}),a}function jr(e,t,n,r,i){e>>>=0,t=Te(t),n=Te(n),i>>>=0;var a=X(e);ir[e]=[],i==0xffffffff&&(i=void 0),L+=1,or(t,a.mapAsync(n,r>>>0,i).then(()=>{--L,zt(()=>{Ki(t,1,0)})},n=>{--L,zt(()=>{$();var r=J(n.message);Ki(t,n.name===`AbortError`?4:n.name===`OperationError`?3:0,r),delete ir[e]})}))}function Mr(e){var t=X(e>>>=0),n=ir[e];if(n){for(var r=0;r<n.length;++r)n[r]();delete ir[e],t.unmap()}}function Nr(e){delete nr[e>>>0]}function Pr(e,t,n){e>>>=0,t>>>=0,n>>>=0;var r=!!(C(),A)[t+32>>>2>>>0];t={label:ur(t+4),usage:(C(),A)[t+16>>>2>>>0],size:Y(t+24),mappedAtCreation:r},e=X(e);try{var i=e.createBuffer(t)}catch{return!1}return nr[n>>>0]=i,r&&(ir[n]=[]),!0}function Fr(e,t,n,r){e>>>=0,t=Te(t),r>>>=0,n=dr(n>>>0),e=X(e),L+=1,or(t,e.createComputePipelineAsync(n).then(e=>{--L,zt(()=>{nr[r>>>0]=e,Wi(t,1,r,0)})},e=>{--L,zt(()=>{var n=$(),i=J(e.message);Wi(t,e.reason===`validation`?3:e.reason===`internal`?4:0,r,i),Q(n)})}))}function Ir(e,t,n){e>>>=0,t>>>=0,n>>>=0;var r=(C(),A)[t>>>2>>>0],i=(C(),k)[r+4>>>2>>>0];t={label:ur(t+4),code:``},i===2&&(t.code=lr(r+8)),e=X(e).createShaderModule(t),nr[n>>>0]=e}var Lr=e=>{(e=X(e)).onuncapturederror=null,e.destroy()};function Rr(e,t){t=Te(t),e=X(e>>>0),L+=1,or(t,e.popErrorScope().then(e=>{--L,zt(()=>{var n=5;e?e instanceof GPUValidationError?n=2:e instanceof GPUOutOfMemoryError?n=3:e instanceof GPUInternalError&&(n=4):n=1;var r=$(),i=e?J(e.message):0;qi(t,1,n,i),Q(r)})},e=>{--L,zt(()=>{var n=$(),r=J(e.message);qi(t,1,5,r),Q(n)})}))}function zr(e,t,n,r){if(t=Te(t),r>>>=0,n>>>=0){var i={featureLevel:gr[(C(),k)[n+4>>>2>>>0]],powerPreference:vr[(C(),k)[n+8>>>2>>>0]],forceFallbackAdapter:!!(C(),A)[n+12>>>2>>>0]};(e=(C(),A)[n>>>2>>>0])!==0&&(C(),i.Ye=!!(C(),A)[e+8>>>2>>>0])}`gpu`in navigator?(L+=1,or(t,navigator.gpu.requestAdapter(i).then(e=>{--L,zt(()=>{if(e)nr[r>>>0]=e,Ji(t,1,r,0);else{var n=$(),i=J(`WebGPU not available on this browser (requestAdapter returned null)`);Ji(t,3,r,i),Q(n)}})},e=>{--L,zt(()=>{var n=$(),i=J(e.message);Ji(t,4,r,i),Q(n)})}))):(i=$(),e=J(`WebGPU not available on this browser (navigator.gpu is not available)`),Ji(t,3,r,e),Q(i))}function Br(e,t,n){return e>>>=0,t>>>=0,n>>>=0,cn(async()=>{var r=[];if(n){var i=(C(),k)[n>>>2>>>0];r.length=t+1,r[t]=new Promise(e=>setTimeout(e,i,0))}else r.length=t;for(var a=0;a<t;++a){var o=Y(e+8*a);if(!(o in ar))return o;r[a]=ar[o]}return r=await Promise.race(r),delete ar[r],r})}var Vr,Hr={},Ur=()=>{if(!Vr){var e,t={USER:`web_user`,LOGNAME:`web_user`,PATH:`/`,PWD:`/`,HOME:`/home/web_user`,LANG:(globalThis.navigator?.language??`C`).replace(`-`,`_`)+`.UTF-8`,_:`./this.program`};for(e in Hr)Hr[e]===void 0?delete t[e]:t[e]=Hr[e];var n=[];for(e in t)n.push(`${e}=${t[e]}`);Vr=n}return Vr};function Wr(e,t){if(i)return R(19,1,e,t);e>>>=0,t>>>=0;var n,r=0,a=0;for(n of Ur()){var o=t+r;(C(),A)[e+a>>>2>>>0]=o,r+=Et(n,o,1/0)+1,a+=4}return 0}function Gr(e,t){if(i)return R(20,1,e,t);e>>>=0,t>>>=0;var n=Ur();for(var r of((C(),A)[e>>>2>>>0]=n.length,e=0,n))e+=Dt(r)+1;return(C(),A)[t>>>2>>>0]=e,0}function Kr(e){return i?R(21,1,e):52}function qr(e,t,n,r,a){return i?R(22,1,e,t,n,r,a):52}function Jr(e,t,n,r){return i?R(23,1,e,t,n,r):52}function Yr(e,t,n,r){return i?R(24,1,e,t,n,r):70}var Xr=[null,[],[]];function Zr(e,t,n,r){if(i)return R(25,1,e,t,n,r);t>>>=0,n>>>=0,r>>>=0;for(var a=0,o=0;o<n;o++){var s=(C(),A)[t>>>2>>>0],c=(C(),A)[t+4>>>2>>>0];t+=8;for(var l=0;l<c;l++){var u=e,d=(C(),E)[s+l>>>0],f=Xr[u];d===0||d===10?((u===1?y:b)(We(f)),f.length=0):f.push(d)}a+=c}return(C(),A)[r>>>2>>>0]=a,0}function Qr(e){return e>>>0}function $r(e,t){return fr(X(e>>>0).limits,t>>>0),1}function ei(e,t){return X(e>>>0).features.has(_r[t])}function ti(e){return BigInt(X(e>>>0).size)}function ni(e){return BigInt(X(e>>>0).usage)}function ri(e,t){if(e>>>=0,t>>>=0){var n=ur(t+4);n={label:n,timestampWrites:t=(t=(C(),A)[t+12>>>2>>>0])===0?void 0:{querySet:X((C(),A)[t+4>>>2>>>0]),beginningOfPassWriteIndex:(C(),A)[t+8>>>2>>>0],endOfPassWriteIndex:(C(),A)[t+12>>>2>>>0]}}}return t=X(e),e=Ri(0),n=t.beginComputePass(n),nr[e>>>0]=n,e}function ii(e,t,n,r){n=Te(n),(r=Te(r))==-1&&(r=void 0),(e=X(e>>>0)).clearBuffer(X(t>>>0),n,r)}function ai(e,t,n,r,i,a){n=Te(n),i=Te(i),a=Te(a),X(e>>>0).copyBufferToBuffer(X(t>>>0),n,X(r>>>0),i,a)}function oi(e){var t=X(e>>>0);return e=Ii(0),t=t.finish(),nr[e>>>0]=t,e}function si(e,t,n,r,i,a){a=Te(a),X(e>>>0).resolveQuerySet(X(t>>>0),n,r,X(i>>>0),a)}function ci(e,t,n,r){X(e>>>0).dispatchWorkgroups(t,n,r)}function li(e,t,n){n=Te(n),X(e>>>0).dispatchWorkgroupsIndirect(X(t>>>0),n)}function ui(e){X(e>>>0).end()}function di(e,t,n,r,i){r>>>=0,i>>>=0,e=X(e>>>0),n=X(n>>>0),r==0?e.setBindGroup(t,n):e.setBindGroup(t,n,(C(),A),i>>>2,r)}function fi(e,t){X(e>>>0).setPipeline(X(t>>>0))}function pi(e,t,n){X(e>>>0).Xe(X(t>>>0),n)}function mi(e,t){function n(e){var t=(C(),A)[e+8>>>2>>>0],n=(C(),A)[e+32>>>2>>>0],r=(C(),A)[e+36>>>2>>>0],i=0;return sr(e,{14:e=>{i=(C(),A)[e+8>>>2>>>0]}}),t?((n=Y(e+24))==-1&&(n=void 0),t={buffer:X(t),offset:Y(e+16),size:n}):t=X(n||r||i),{binding:(C(),A)[e+4>>>2>>>0],resource:t}}e>>>=0,t={label:ur((t>>>=0)+4),layout:X((C(),A)[t+12>>>2>>>0]),entries:(function(e,t){for(var r=[],i=0;i<e;++i)r.push(n(t+40*i));return r})((C(),A)[t+16>>>2>>>0],(C(),A)[t+20>>>2>>>0])},e=X(e);var r=Pi(0);return rr(r,e.createBindGroup(t)),r}function hi(e,t){function n(e){var t=(C(),A)[e+4>>>2>>>0];if(t)return{type:mr[t],hasDynamicOffset:!!(C(),A)[e+8>>>2>>>0],minBindingSize:Y(e+16)}}function r(e){if(e=(C(),A)[e+4>>>2>>>0])return{type:br[e]}}function i(e){var t=(C(),A)[e+4>>>2>>>0];if(t)return{sampleType:wr[t],viewDimension:Tr[(C(),k)[e+8>>>2>>>0]],multisampled:!!(C(),A)[e+12>>>2>>>0]}}function a(e){var t=(C(),A)[e+4>>>2>>>0];if(t)return{access:xr[t],format:Cr[(C(),k)[e+8>>>2>>>0]],viewDimension:Tr[(C(),k)[e+12>>>2>>>0]]}}function o(e){var t={binding:(C(),A)[e+4>>>2>>>0],visibility:(C(),A)[e+8>>>2>>>0],buffer:n(e+24),sampler:r(e+48),texture:i(e+56),storageTexture:a(e+72)};return sr(e,{13:()=>{t.externalTexture={}}}),t}e>>>=0,t={label:ur((t>>>=0)+4),entries:(function(e,t){for(var n=[],r=0;r<e;++r)n.push(o(t+88*r));return n})((C(),A)[t+12>>>2>>>0],(C(),A)[t+16>>>2>>>0])},e=X(e);var s=Fi(0);return rr(s,e.createBindGroupLayout(t)),s}function gi(e,t){var n;return e>>>=0,(t>>>=0)&&(n={label:ur(t+4)}),t=X(e),e=Li(0),n=t.createCommandEncoder(n),nr[e>>>0]=n,e}function _i(e,t){e>>>=0,t>>>=0;for(var n=(C(),A)[t+12>>>2>>>0],r=(C(),A)[t+16>>>2>>>0],i=[],a=0;a<n;++a)i.push(X((C(),A)[r+4*a>>>2>>>0]));return t={label:ur(t+4),bindGroupLayouts:i,immediateSize:(C(),A)[t+20>>>2>>>0]},n=X(e),e=zi(0),t=n.createPipelineLayout(t),nr[e>>>0]=t,e}function vi(e,t){e>>>=0,t>>>=0,t={type:yr[(C(),k)[t+12>>>2>>>0]],count:(C(),A)[t+16>>>2>>>0]};var n=X(e);return e=Bi(0),t=n.createQuerySet(t),nr[e>>>0]=t,e}function yi(e,t){return pr(X(e>>>0).adapterInfo,t>>>0),1}var bi={"core-features-and-limits":1,"depth-clip-control":2,"depth32float-stencil8":3,"texture-compression-bc":4,"texture-compression-bc-sliced-3d":5,"texture-compression-etc2":6,"texture-compression-astc":7,"texture-compression-astc-sliced-3d":8,"timestamp-query":9,"indirect-first-instance":10,"shader-f16":11,"rg11b10ufloat-renderable":12,"bgra8unorm-storage":13,"float32-filterable":14,"float32-blendable":15,"clip-distances":16,"dual-source-blending":17,subgroups:18,"texture-formats-tier1":19,"texture-formats-tier2":20,"primitive-index":21,"texture-component-swizzle":22,"subgroup-size-control":23,"chromium-experimental-unorm16-texture-formats":327692,"chromium-experimental-multi-draw-indirect":327729,"chromium-experimental-subgroup-matrix":327732};function xi(e,t){t>>>=0;var n=X(e>>>0);e=Mi(4*n.features.size);var r=0,i=0;for(let t of n.features)0<=(n=bi[t])&&((C(),k)[e+r>>>2>>>0]=n,r+=4,i++);(C(),A)[t+4>>>2>>>0]=e,(C(),A)[t>>>2>>>0]=i}function Si(e,t){return fr(X(e>>>0).limits,t>>>0),1}function Ci(e,t){X(e>>>0).pushErrorScope(hr[t])}function wi(e,t,n){t>>>=0,n>>>=0,e=X(e>>>0),t=Array.from((C(),k).subarray(n>>>2>>>0,n+4*t>>>2>>>0),e=>X(e)),e.submit(t)}function Ti(e,t,n,r,i){n=Te(n),r>>>=0,i>>>=0,e=X(e>>>0),t=X(t>>>0),r=(C(),E).subarray(r>>>0,r+i>>>0),e.writeBuffer(t,n,r,0,i)}i||(function(){for(var e=t.numThreads-1;e--;)be();se.push(async()=>{var e=(async function(){if(!i)return Promise.all(pe.map(ye))})();ce++,await e,--ce==0&&le&&(e=le,le=null,e())})})(),i||(xe=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),te()),t.wasmBinary&&(d=t.wasmBinary),t.stackSave=()=>$(),t.stackRestore=e=>Q(e),t.stackAlloc=e=>sa(e),t.setValue=function(e,t,n=`i8`){switch(n.endsWith(`*`)&&(n=`*`),n){case`i1`:case`i8`:(C(),T)[e>>>0]=t;break;case`i16`:(C(),D)[e>>>1>>>0]=t;break;case`i32`:(C(),k)[e>>>2>>>0]=t;break;case`i64`:(C(),M)[e>>>3>>>0]=BigInt(t);break;case`float`:(C(),ee)[e>>>2>>>0]=t;break;case`double`:(C(),j)[e>>>3>>>0]=t;break;case`*`:(C(),A)[e>>>2>>>0]=t;break;default:I(`invalid type for setValue: ${n}`)}},t.getValue=function(e,t=`i8`){switch(t.endsWith(`*`)&&(t=`*`),t){case`i1`:case`i8`:return(C(),T)[e>>>0];case`i16`:return(C(),D)[e>>>1>>>0];case`i32`:return(C(),k)[e>>>2>>>0];case`i64`:return(C(),M)[e>>>3>>>0];case`float`:return(C(),ee)[e>>>2>>>0];case`double`:return(C(),j)[e>>>3>>>0];case`*`:return(C(),A)[e>>>2>>>0];default:I(`invalid type for getValue: ${t}`)}},t.UTF8ToString=Ge,t.stringToUTF8=Et,t.lengthBytesUTF8=Dt;var Ei,Di,Oi,ki,Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,Z,aa,oa,Q,sa,$,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no=[de,z,ze,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,In,Ln,Bn,Wr,Gr,Kr,qr,Jr,Yr,Zr],ro={1274364:(e,n,r,i,a)=>{if(t===void 0||!t.ed)return 1;if((e=Ge(Number(e>>>0))).startsWith(`./`)&&(e=e.substring(2)),!(e=t.ed.get(e)))return 2;if(n=Number(n>>>0),r=Number(r>>>0),i=Number(i>>>0),n+r>e.byteLength)return 3;try{let o=e.subarray(n,n+r);switch(a){case 0:(C(),E).set(o,i>>>0);break;case 1:t.pe?t.pe(i,o):t.Re(i,o);break;default:return 4}return 0}catch{return 4}},1275188:(e,n,r)=>{t.re(e,(C(),E).subarray(n>>>0,n+r>>>0))},1275252:()=>t.Pe(),1275294:e=>{t.qe(e)},1275331:()=>typeof wasmOffsetConverter<`u`};function io(){return typeof wasmOffsetConverter<`u`}function ao(e,t,n,r){var i=$();try{return xa(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function oo(e,t,n){var r=$();try{return va(e,t,n)}catch(e){if(Q(r),e!==e+0)throw e;Z(1,0)}}function so(e){var t=$();try{ma(e)}catch(e){if(Q(t),e!==e+0)throw e;Z(1,0)}}function co(e,t){var n=$();try{return pa(e,t)}catch(e){if(Q(n),e!==e+0)throw e;Z(1,0)}}function lo(e,t,n){var r=$();try{fa(e,t,n)}catch(e){if(Q(r),e!==e+0)throw e;Z(1,0)}}function uo(e,t){var n=$();try{Sa(e,t)}catch(e){if(Q(n),e!==e+0)throw e;Z(1,0)}}function fo(e,t,n,r,i,a,o){var s=$();try{return _a(e,t,n,r,i,a,o)}catch(e){if(Q(s),e!==e+0)throw e;Z(1,0)}}function po(e,t,n,r,i,a){var o=$();try{ha(e,t,n,r,i,a)}catch(e){if(Q(o),e!==e+0)throw e;Z(1,0)}}function mo(e,t,n,r){var i=$();try{ba(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function ho(e,t,n,r,i,a,o){var s=$();try{wa(e,t,n,r,i,a,o)}catch(e){if(Q(s),e!==e+0)throw e;Z(1,0)}}function go(e,t,n,r,i,a,o){var s=$();try{Ta(e,t,n,r,i,a,o)}catch(e){if(Q(s),e!==e+0)throw e;Z(1,0)}}function _o(e,t,n,r,i,a,o,s){var c=$();try{Fa(e,t,n,r,i,a,o,s)}catch(e){if(Q(c),e!==e+0)throw e;Z(1,0)}}function vo(e,t,n,r,i,a,o,s,c,l,u,d){var f=$();try{Ea(e,t,n,r,i,a,o,s,c,l,u,d)}catch(e){if(Q(f),e!==e+0)throw e;Z(1,0)}}function yo(e,t,n,r,i){var a=$();try{return Ca(e,t,n,r,i)}catch(e){if(Q(a),e!==e+0)throw e;Z(1,0)}}function bo(e,t,n,r,i,a){var o=$();try{Ia(e,t,n,r,i,a)}catch(e){if(Q(o),e!==e+0)throw e;Z(1,0)}}function xo(e,t,n,r,i){var a=$();try{ga(e,t,n,r,i)}catch(e){if(Q(a),e!==e+0)throw e;Z(1,0)}}function So(e,t,n,r,i,a,o,s){var c=$();try{ya(e,t,n,r,i,a,o,s)}catch(e){if(Q(c),e!==e+0)throw e;Z(1,0)}}function Co(e){var t=$();try{return La(e)}catch(e){if(Q(t),e!==e+0)throw e;Z(1,0)}}function wo(e,t,n,r,i,a,o,s,c){var l=$();try{Oa(e,t,n,r,i,a,o,s,c)}catch(e){if(Q(l),e!==e+0)throw e;Z(1,0)}}function To(e,t,n){var r=$();try{return Ra(e,t,n)}catch(e){if(Q(r),e!==e+0)throw e;Z(1,0)}}function Eo(e,t){var n=$();try{return Xa(e,t)}catch(e){if(Q(n),e!==e+0)throw e;return Z(1,0),0n}}function Do(e,t,n,r){var i=$();try{return za(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function Oo(e){var t=$();try{return Da(e)}catch(e){if(Q(t),e!==e+0)throw e;return Z(1,0),0n}}function ko(e,t,n,r){var i=$();try{return Ba(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function Ao(e,t,n,r,i){var a=$();try{return Va(e,t,n,r,i)}catch(e){if(Q(a),e!==e+0)throw e;Z(1,0)}}function jo(e,t,n,r,i,a){var o=$();try{return Ha(e,t,n,r,i,a)}catch(e){if(Q(o),e!==e+0)throw e;Z(1,0)}}function Mo(e,t,n,r,i,a){var o=$();try{return Na(e,t,n,r,i,a)}catch(e){if(Q(o),e!==e+0)throw e;Z(1,0)}}function No(e,t,n,r,i,a){var o=$();try{return Ua(e,t,n,r,i,a)}catch(e){if(Q(o),e!==e+0)throw e;Z(1,0)}}function Po(e,t,n,r,i,a,o,s){var c=$();try{return Pa(e,t,n,r,i,a,o,s)}catch(e){if(Q(c),e!==e+0)throw e;Z(1,0)}}function Fo(e,t,n,r,i){var a=$();try{return Wa(e,t,n,r,i)}catch(e){if(Q(a),e!==e+0)throw e;return Z(1,0),0n}}function Io(e,t,n,r){var i=$();try{return Ga(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function Lo(e,t,n,r){var i=$();try{return Ka(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function Ro(e,t,n,r,i,a,o,s,c,l,u,d){var f=$();try{return qa(e,t,n,r,i,a,o,s,c,l,u,d)}catch(e){if(Q(f),e!==e+0)throw e;Z(1,0)}}function zo(e,t,n,r,i,a,o,s,c,l,u){var d=$();try{Ja(e,t,n,r,i,a,o,s,c,l,u)}catch(e){if(Q(d),e!==e+0)throw e;Z(1,0)}}function Bo(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){var g=$();try{Ya(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}catch(e){if(Q(g),e!==e+0)throw e;Z(1,0)}}function Vo(e,t,n){var r=$();try{return Aa(e,t,n)}catch(e){if(Q(r),e!==e+0)throw e;return Z(1,0),0n}}function Ho(e,t,n){var r=$();try{return ka(e,t,n)}catch(e){if(Q(r),e!==e+0)throw e;Z(1,0)}}function Uo(e,t,n){var r=$();try{return ja(e,t,n)}catch(e){if(Q(r),e!==e+0)throw e;Z(1,0)}}function Wo(e,t,n,r){var i=$();try{Ma(e,t,n,r)}catch(e){if(Q(i),e!==e+0)throw e;Z(1,0)}}function Go(){if(0<ce)le=Go;else if(i)m?.(t),ne();else{for(var e=se;0<e.length;)e.shift()(t);0<ce?le=Go:(t.calledRun=!0,x||(ne(),m?.(t)))}}return i||(to=await ie(),Go()),t.PTR_SIZE=4,t.webgpuInit=e=>{let n=new WeakMap,r,i,a=1;t.webgpuRegisterDevice=e=>{if(i!==void 0)throw Error(`another WebGPU EP inference session is being created.`);if(e){var t=n.get(e);if(!t){let r=((e,t=0)=>{var n=Ui(t);return t=Hi(t,n),nr[n>>>0]=e.queue,nr[t>>>0]=e,t})(e,t=Oi());t=[a++,t,r],n.set(e,t)}return r=e,i=t[0],t}r=void 0,i=0};let o=new Map;t.webgpuOnCreateSession=t=>{if(i!==void 0){var n=i;if(i=void 0,t){let i=ki(n);o.set(t,i),n===0&&e(r??X(i))}r=void 0}},t.webgpuOnReleaseSession=e=>{o.delete(e)};let s=Symbol(`gpuBufferMetadata`);t.webgpuRegisterBuffer=(e,t,n)=>{if(n)return e[s]=[n,NaN],n;if(n=e[s])return n[1]++,n[0];if((t=o.get(t))===void 0)throw Error(`Invalid session handle passed to webgpuRegisterBuffer`);return t=((e,t=0)=>(e.mapState===`unmapped`||I(),t=Vi(t),nr[t>>>0]=e,t))(e,t),e[s]=[t,1],t},t.webgpuUnregisterBuffer=e=>{let t=e[s];if(!t)throw Error(`Buffer is not registered`);t[1]--,t[1]===0&&(Ni(t[0]),delete e[s])},t.webgpuGetBuffer=e=>X(e),t.webgpuCreateDownloader=(e,t,n)=>{if((n=o.get(n))===void 0)throw Error(`Invalid session handle passed to webgpuRegisterBuffer`);let r=X(n),i=16*Math.ceil(Number(t)/16);return async()=>{let n=r.createBuffer({size:i,usage:9});try{let a=r.createCommandEncoder();return a.copyBufferToBuffer(e,0,n,0,i),r.queue.submit([a.finish()]),await n.mapAsync(GPUMapMode.READ),n.getMappedRange().slice(0,t)}finally{n.destroy()}}},t.pe=(e,t)=>{var n=t.buffer;let a=t.byteOffset,o=t.byteLength;if(t=16*Math.ceil(Number(o)/16),e=X(e),!r){var s=ki(i);r=X(s)}let c=(s=r.createBuffer({mappedAtCreation:!0,size:t,usage:6})).getMappedRange();new Uint8Array(c).set(new Uint8Array(n,a,o)),s.unmap(),(n=r.createCommandEncoder()).copyBufferToBuffer(s,0,e,0,t),r.queue.submit([n.finish()]),s.destroy()}},t.webnnInit=e=>{let n=e[0];[t.Pe,t.qe,t.webnnEnsureTensor,t.re,t.webnnDownloadTensor,t.Oe,t.webnnEnableTraceEvent]=e.slice(1),t.webnnReleaseTensorId=t.qe,t.webnnUploadTensor=t.re,t.webnnRegisterMLContext=t.Oe,t.webnnOnRunStart=e=>n.onRunStart(e),t.webnnOnRunEnd=n.onRunEnd.bind(n),t.webnnOnReleaseSession=e=>{n.onReleaseSession(e)},t.webnnCreateMLTensorDownloader=(e,t)=>n.createMLTensorDownloader(e,t),t.webnnRegisterMLTensor=(e,t,r,i)=>n.registerMLTensor(e,t,r,i),t.webnnCreateMLContext=e=>n.createMLContext(e),t.webnnRegisterGraphInput=n.registerGraphInput.bind(n),t.webnnIsGraphInput=n.isGraphInput.bind(n),t.webnnRegisterGraphOutput=n.registerGraphOutput.bind(n),t.webnnIsGraphOutput=n.isGraphOutput.bind(n),t.webnnCreateTemporaryTensor=n.createTemporaryTensor.bind(n),t.webnnIsGraphInputOutputTypeSupported=n.isGraphInputOutputTypeSupported.bind(n)},F?t:new Promise((e,t)=>{m=e,h=t})}var Ae,je,Me=o(()=>{Ae=ke,je=globalThis.self?.name?.startsWith(`em-pthread`),je&&ke()}),Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe=o(()=>{Se(),Ne=typeof location>`u`?void 0:location.origin,Pe=import.meta.url>`file:`&&import.meta.url<`file;`,Fe=()=>Pe?new URL(new URL(`ort.webgpu.bundle.min.mjs`,import.meta.url).href,Ne).href:import.meta.url,Ie=Fe(),Le=()=>{if(Ie&&!Ie.startsWith(`blob:`))return Ie.substring(0,Ie.lastIndexOf(`/`)+1)},Re=(e,t)=>{try{let n=t??Ie;return(n?new URL(e,n):new URL(e)).origin===Ne}catch{return!1}},ze=(e,t)=>{let n=t??Ie;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},Be=(e,t)=>`${t??`./`}${e}`,Ve=async e=>{let t=await(await fetch(e,{credentials:`same-origin`})).blob();return URL.createObjectURL(t)},He=async e=>(await import(e)).default,Ue=(De(),l(Ce)).default,We=async()=>{if(!Ie)throw Error(`Failed to load proxy worker: cannot determine the script source URL.`);if(Re(Ie))return[void 0,Ue()];let e=await Ve(Ie);return[e,Ue(e)]},Ge=(Me(),l(Oe)).default,Ke=async(e,t,n,r)=>{let i=Ge&&!(e||t);if(i){if(Ie)i=Re(Ie)||r&&!n;else if(r&&!n)i=!0;else throw Error(`cannot determine the script source URL.`)}if(i)return[void 0,Ge];{let r=`ort-wasm-simd-threaded.asyncify.mjs`,i=e??ze(r,t),a=n&&i&&!Re(i,t),o=a?await Ve(i):i??Be(r,t);return[a?o:void 0,await He(o)]}}}),Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt=o(()=>{qe(),Ye=!1,Xe=!1,Ze=!1,Qe=()=>{if(typeof SharedArrayBuffer>`u`)return!1;try{return typeof MessageChannel<`u`&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},$e=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},et=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},tt=async e=>{if(Ye)return Promise.resolve();if(Xe)throw Error(`multiple calls to 'initializeWebAssembly()' detected.`);if(Ze)throw Error(`previous call to 'initializeWebAssembly()' failed.`);Xe=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd===`relaxed`){if(!et())throw Error(`Relaxed WebAssembly SIMD is not supported in the current environment.`)}else if(!$e())throw Error(`WebAssembly SIMD is not supported in the current environment.`)}let r=Qe();n>1&&!r&&(typeof self<`u`&&!self.crossOriginIsolated&&console.warn(`env.wasm.numThreads is set to `+n+`, but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info.`),console.warn(`WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading.`),e.numThreads=n=1);let i=e.wasmPaths,a=typeof i==`string`?i:void 0,o=i?.mjs,s=o?.href??o,c=i?.wasm,l=c?.href??c,u=e.wasmBinary,[d,f]=await Ke(s,a,n>1,!!u||!!l),p=!1,m=[];if(t>0&&m.push(new Promise(e=>{setTimeout(()=>{p=!0,e()},t)})),m.push(new Promise((e,t)=>{let r={numThreads:n};if(u)r.wasmBinary=u,r.locateFile=e=>e;else if(l||a)r.locateFile=e=>l??a+e;else if(s&&s.indexOf(`blob:`)!==0)r.locateFile=e=>new URL(e,s).href;else if(d){let e=Le();e&&(r.locateFile=t=>e+t)}f(r).then(t=>{Xe=!1,Ye=!0,Je=t,e(),d&&URL.revokeObjectURL(d)},e=>{Xe=!1,Ze=!0,t(e)})})),await Promise.race(m),p)throw Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},nt=()=>{if(Ye&&Je)return Je;throw Error(`WebAssembly is not initialized yet.`)}}),it,at,B,ot=o(()=>{rt(),it=(e,t)=>{let n=nt(),r=n.lengthBytesUTF8(e)+1,i=n._malloc(r);return n.stringToUTF8(e,i,r),t.push(i),i},at=(e,t,n,r)=>{if(typeof e==`object`&&e){if(n.has(e))throw Error(`Circular reference in options`);n.add(e)}Object.entries(e).forEach(([e,i])=>{let a=t?t+e:e;if(typeof i==`object`)at(i,a+`.`,n,r);else if(typeof i==`string`||typeof i==`number`)r(a,i.toString());else if(typeof i==`boolean`)r(a,i?`1`:`0`);else throw Error(`Can't handle extra config type: ${typeof i}`)})},B=e=>{let t=nt(),n=t.stackSave();try{let n=t.PTR_SIZE,r=t.stackAlloc(2*n);t._OrtGetLastError(r,r+n);let i=Number(t.getValue(r,n===4?`i32`:`i64`)),a=t.getValue(r+n,`*`),o=a?t.UTF8ToString(a):``;throw Error(`${e} ERROR_CODE: ${i}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(n)}}}),st,ct=o(()=>{rt(),ot(),st=e=>{let t=nt(),n=0,r=[],i=e||{};try{if(e?.logSeverityLevel===void 0)i.logSeverityLevel=2;else if(typeof e.logSeverityLevel!=`number`||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)i.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!=`number`||!Number.isInteger(e.logVerbosityLevel))throw Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(i.terminate=!1);let a=0;return e?.tag!==void 0&&(a=it(e.tag,r)),n=t._OrtCreateRunOptions(i.logSeverityLevel,i.logVerbosityLevel,!!i.terminate,a),n===0&&B(`Can't create run options.`),e?.extra!==void 0&&at(e.extra,``,new WeakSet,(e,i)=>{let a=it(e,r),o=it(i,r);t._OrtAddRunConfigEntry(n,a,o)!==0&&B(`Can't set a run config entry: ${e} - ${i}.`)}),[n,r]}catch(e){throw n!==0&&t._OrtReleaseRunOptions(n),r.forEach(e=>t._free(e)),e}}}),lt,ut,dt,ft,pt,mt,ht,gt=o(()=>{rt(),ot(),lt=e=>{switch(e){case`disabled`:return 0;case`basic`:return 1;case`extended`:return 2;case`layout`:return 3;case`all`:return 99;default:throw Error(`unsupported graph optimization level: ${e}`)}},ut=e=>{switch(e){case`sequential`:return 0;case`parallel`:return 1;default:throw Error(`unsupported execution mode: ${e}`)}},dt=e=>{e.extra||={},e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||=`1`,e.executionProviders&&e.executionProviders.some(e=>(typeof e==`string`?e:e.name)===`webgpu`)&&(e.enableMemPattern=!1)},ft=(e,t,n,r)=>{let i=it(t,r),a=it(n,r);nt()._OrtAddSessionConfigEntry(e,i,a)!==0&&B(`Can't set a session config entry: ${t} - ${n}.`)},pt=(e,t,n,r)=>{let i=it(t,r),a=it(n,r);e.push([i,a])},mt=async(e,t,n)=>{let r=t.executionProviders;for(let i of r){let r=typeof i==`string`?i:i.name,a=[];switch(r){case`webnn`:if(r=`WEBNN`,ft(e,`session.disable_quant_qdq`,`1`,n),ft(e,`session.disable_qdq_constant_folding`,`1`,n),typeof i!=`string`){let t=i?.deviceType;t&&ft(e,`deviceType`,t,n)}break;case`webgpu`:{r=`WebGPU`;let e;if(typeof i!=`string`){let r=i;if(r.device){if(typeof GPUDevice<`u`&&r.device instanceof GPUDevice)e=r.device;else throw Error(`Invalid GPU device set in WebGPU EP options.`)}let{enableGraphCapture:o}=t;if(typeof o==`boolean`&&o&&pt(a,`enableGraphCapture`,`1`,n),typeof r.preferredLayout==`string`&&pt(a,`preferredLayout`,r.preferredLayout,n),r.forceCpuNodeNames){let e=Array.isArray(r.forceCpuNodeNames)?r.forceCpuNodeNames:[r.forceCpuNodeNames];pt(a,`forceCpuNodeNames`,e.join(`
`),n)}r.validationMode&&pt(a,`validationMode`,r.validationMode,n);for(let e of[`storageBufferCacheMode`,`uniformBufferCacheMode`,`queryResolveBufferCacheMode`,`defaultBufferCacheMode`]){let t=r[e];if(t){if(t!==`disabled`&&t!==`lazyRelease`&&t!==`simple`&&t!==`bucket`)throw Error(`${e} must be one of 'disabled', 'lazyRelease', 'simple' or 'bucket': ${t}`);pt(a,e,t,n)}}}let o=nt().webgpuRegisterDevice(e);if(o){let[e,t,r]=o;pt(a,`deviceId`,e.toString(),n),pt(a,`webgpuInstance`,t.toString(),n),pt(a,`webgpuDevice`,r.toString(),n)}}break;case`wasm`:case`cpu`:continue;default:throw Error(`not supported execution provider: ${r}`)}let o=it(r,n),s=a.length,c=0,l=0;if(s>0){c=nt()._malloc(s*nt().PTR_SIZE),n.push(c),l=nt()._malloc(s*nt().PTR_SIZE),n.push(l);for(let e=0;e<s;e++)nt().setValue(c+e*nt().PTR_SIZE,a[e][0],`*`),nt().setValue(l+e*nt().PTR_SIZE,a[e][1],`*`)}await nt()._OrtAppendExecutionProvider(e,o,c,l,s)!==0&&B(`Can't append execution provider: ${r}.`)}},ht=async e=>{let t=nt(),n=0,r=[],i=e||{};dt(i);try{let e=lt(i.graphOptimizationLevel??`all`),a=ut(i.executionMode??`sequential`),o=typeof i.logId==`string`?it(i.logId,r):0,s=i.logSeverityLevel??2;if(!Number.isInteger(s)||s<0||s>4)throw Error(`log severity level is not valid: ${s}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw Error(`log verbosity level is not valid: ${c}`);let l=typeof i.optimizedModelFilePath==`string`?it(i.optimizedModelFilePath,r):0;if(n=t._OrtCreateSessionOptions(e,!!i.enableCpuMemArena,!!i.enableMemPattern,a,!!i.enableProfiling,0,o,s,c,l),n===0&&B(`Can't create session options.`),i.executionProviders&&await mt(n,i,r),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!=`boolean`)throw Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);ft(n,`enableGraphCapture`,i.enableGraphCapture.toString(),r)}if(i.freeDimensionOverrides)for(let[e,a]of Object.entries(i.freeDimensionOverrides)){if(typeof e!=`string`)throw Error(`free dimension override name must be a string: ${e}`);if(typeof a!=`number`||!Number.isInteger(a)||a<0)throw Error(`free dimension override value must be a non-negative integer: ${a}`);let i=it(e,r);t._OrtAddFreeDimensionOverride(n,i,a)!==0&&B(`Can't set a free dimension override: ${e} - ${a}.`)}return i.extra!==void 0&&at(i.extra,``,new WeakSet,(e,t)=>{ft(n,e,t,r)}),[n,r]}catch(e){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&B(`Can't release session options.`),r.forEach(e=>t._free(e)),e}}}),_t,vt,yt,bt,xt,St,Ct,wt,Tt=o(()=>{_t=e=>{switch(e){case`int8`:return 3;case`uint8`:return 2;case`bool`:return 9;case`int16`:return 5;case`uint16`:return 4;case`int32`:return 6;case`uint32`:return 12;case`float16`:return 10;case`float32`:return 1;case`float64`:return 11;case`string`:return 8;case`int64`:return 7;case`uint64`:return 13;case`int4`:return 22;case`uint4`:return 21;default:throw Error(`unsupported data type: ${e}`)}},vt=e=>{switch(e){case 3:return`int8`;case 2:return`uint8`;case 9:return`bool`;case 5:return`int16`;case 4:return`uint16`;case 6:return`int32`;case 12:return`uint32`;case 10:return`float16`;case 1:return`float32`;case 11:return`float64`;case 8:return`string`;case 7:return`int64`;case 13:return`uint64`;case 22:return`int4`;case 21:return`uint4`;default:throw Error(`unsupported data type: ${e}`)}},yt=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],r=typeof t==`number`?t:t.reduce((e,t)=>e*t,1);return n>0?Math.ceil(r*n):void 0},bt=e=>{switch(e){case`float16`:return typeof Float16Array<`u`?Float16Array:Uint16Array;case`float32`:return Float32Array;case`uint8`:return Uint8Array;case`int8`:return Int8Array;case`uint16`:return Uint16Array;case`int16`:return Int16Array;case`int32`:return Int32Array;case`bool`:return Uint8Array;case`float64`:return Float64Array;case`uint32`:return Uint32Array;case`int64`:return BigInt64Array;case`uint64`:return BigUint64Array;default:throw Error(`unsupported type: ${e}`)}},xt=e=>{switch(e){case`verbose`:return 0;case`info`:return 1;case`warning`:return 2;case`error`:return 3;case`fatal`:return 4;default:throw Error(`unsupported logging level: ${e}`)}},St=e=>e===`float32`||e===`float16`||e===`int32`||e===`int64`||e===`uint32`||e===`uint8`||e===`bool`||e===`uint4`||e===`int4`,Ct=e=>e===`float32`||e===`float16`||e===`int32`||e===`int64`||e===`uint32`||e===`uint64`||e===`int8`||e===`uint8`||e===`bool`||e===`uint4`||e===`int4`,wt=e=>{switch(e){case`none`:return 0;case`cpu`:return 1;case`cpu-pinned`:return 2;case`texture`:return 3;case`gpu-buffer`:return 4;case`ml-tensor`:return 5;default:throw Error(`unsupported data location: ${e}`)}}}),Et,Dt=o(()=>{Se(),Et=async e=>{if(typeof e==`string`){let t=await fetch(e);if(!t.ok)throw Error(`failed to load external data file: ${e}`);let n=t.headers.get(`Content-Length`),r=n?parseInt(n,10):0;if(r<0x40000000)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw Error(`failed to load external data file: ${e}, no response body.`);let n=t.body.getReader(),i;try{i=new ArrayBuffer(r)}catch(e){if(e instanceof RangeError){let e=Math.ceil(r/65536);i=new WebAssembly.Memory({initial:e,maximum:e}).buffer}else throw e}let a=0;for(;;){let{done:e,value:t}=await n.read();if(e)break;let r=t.byteLength;new Uint8Array(i,a,r).set(t),a+=r}return new Uint8Array(i,0,r)}}return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Ot,kt=o(()=>{Tt(),Ot=(e,t)=>new(bt(t))(e)}),At,jt,Mt,Nt,Pt,Ft,It,Lt=o(()=>{Tt(),At=[`V`,`I`,`W`,`E`,`F`],jt=(e,t)=>{console.log(`[${At[e]},${new Date().toISOString()}]${t}`)},Pt=(e,t)=>{Mt=e,Nt=t},Ft=(e,t)=>{let n=xt(e);n>=xt(Mt)&&jt(n,typeof t==`function`?t():t)},It=(...e)=>{Nt&&Ft(...e)}}),Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt,Kt,qt,Jt,Yt=o(()=>{Tt(),Lt(),Rt=new Map([[`float32`,32],[`float16`,16],[`int32`,32],[`uint32`,32],[`int64`,64],[`uint64`,64],[`int8`,8],[`uint8`,8],[`int4`,4],[`uint4`,4]]),zt=(e,t)=>{if(t===`int32`)return e;let n=Rt.get(t);if(!n)throw Error(`WebNN backend does not support data type: ${t}`);let r=n/8;if(e.byteLength%r!==0)throw Error(`Invalid Uint8Array length - must be a multiple of ${r}.`);let i=e.byteLength/r,a=new(bt(t))(e.buffer,e.byteOffset,i);switch(t){case`int64`:case`uint64`:{let e=new Int32Array(i);for(let t=0;t<i;t++){let n=a[t];if(n>2147483647n||n<-2147483648n)throw Error(`Can not convert int64 data to int32 - value out of range.`);e[t]=Number(n)}return new Uint8Array(e.buffer)}case`int8`:case`uint8`:case`uint32`:{if(t===`uint32`&&a.some(e=>e>0x7fffffff))throw Error(`Can not convert uint32 data to int32 - value out of range.`);let e=Int32Array.from(a,Number);return new Uint8Array(e.buffer)}default:throw Error(`Unsupported data conversion from ${t} to 'int32'`)}},Bt=(e,t)=>{if(t===`int32`)return e;if(e.byteLength%4!=0)throw Error(`Invalid Uint8Array length - must be a multiple of 4 (int32).`);let n=e.byteLength/4,r=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case`int64`:{let e=BigInt64Array.from(r,BigInt);return new Uint8Array(e.buffer)}case`uint64`:{if(r.some(e=>e<0))throw Error(`Can not convert int32 data to uin64 - negative value found.`);let e=BigUint64Array.from(r,BigInt);return new Uint8Array(e.buffer)}case`int8`:{if(r.some(e=>e<-128||e>127))throw Error(`Can not convert int32 data to int8 - value out of range.`);let e=Int8Array.from(r,Number);return new Uint8Array(e.buffer)}case`uint8`:if(r.some(e=>e<0||e>255))throw Error(`Can not convert int32 data to uint8 - value out of range.`);return Uint8Array.from(r,Number);case`uint32`:{if(r.some(e=>e<0))throw Error(`Can not convert int32 data to uint32 - negative value found.`);let e=Uint32Array.from(r,Number);return new Uint8Array(e.buffer)}default:throw Error(`Unsupported data conversion from 'int32' to ${t}`)}},Vt=1,Ht=()=>Vt++,Ut=new Map([[`int8`,`int32`],[`uint8`,`int32`],[`uint32`,`int32`],[`int64`,`int32`]]),Wt=(e,t)=>{let n=Rt.get(e);if(!n)throw Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((e,t)=>e*t)*n/8):0},Gt=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:r,dataType:i,shape:a,fallbackDataType:o}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=r,this.dataType=i,this.tensorShape=a,this.fallbackDataType=o}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Wt(this.dataType,this.tensorShape)}destroy(){It(`verbose`,()=>`[WebNN] TensorWrapper.destroy`),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=Bt(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}return new Uint8Array(n).buffer}return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((e,t)=>e===n[t])}setIsDataConverted(e){this.isDataConverted=e}},Kt=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,r){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),o;if(!a?.input.dataTypes.includes(t)){if(o=Ut.get(t),!o||!a?.input.dataTypes.includes(o))throw Error(`WebNN backend does not support data type: ${t}`);It(`verbose`,()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${o}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,n))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==Wt(t,n))throw Error(`Unable to copy data to tensor with different size.`);this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let s=typeof MLTensorUsage>`u`?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,s,!0,!0,o),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType){if(this.wrapper.fallbackType===`int32`)t=zt(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`)}if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}It(`verbose`,()=>`Data size does not match tensor size. Releasing tensor.`),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Bt(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}return t.buffer}if(!this.wrapper)throw Error(`Tensor has not been created.`);return e?this.wrapper.read(e):this.wrapper.read()}},qt=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw Error(`MLContext not found for session.`);return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Ht();return this.tensorTrackersById.set(e,new Kt(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,r,i){It(`verbose`,()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${r}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw Error(`Tensor not found.`);return a.ensureTensor(e,n,r,i)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw Error(`Tensor not found.`);n.upload(t)}async download(e,t){It(`verbose`,()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw Error(`Tensor not found.`);return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,r){let i=this.getMLContext(e),a=Ht(),o=new Gt({sessionId:e,context:i,tensor:t,dataType:n,shape:r});return this.tensorTrackersById.set(a,new Kt(this,o)),this.externalTensors.add(o),a}async getCachedTensor(e,t,n,r,i,a,o){let s=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(s,t,n)){It(`verbose`,()=>`[WebNN] Reusing tensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:``} shape: ${n}`);let i=this.freeTensors.splice(r,1)[0];return i.sessionId=e,i}It(`verbose`,()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${o?`fallbackDataType: ${o},`:``} shape: ${n}}`);let c=await s.createTensor({dataType:o??t,shape:n,dimensions:n,usage:r,writable:i,readable:a});return new Gt({sessionId:e,context:s,tensor:c,dataType:t,shape:n,fallbackDataType:o})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Jt=(...e)=>new qt(...e)}),Xt={};s(Xt,{WebNNBackend:()=>$t});var Zt,Qt,$t,en=o(()=>{Tt(),rt(),kt(),Yt(),Lt(),Zt=new Map([[1,`float32`],[10,`float16`],[6,`int32`],[12,`uint32`],[7,`int64`],[13,`uint64`],[22,`int4`],[21,`uint4`],[3,`int8`],[2,`uint8`],[9,`uint8`]]),Qt=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),r=Object.keys(t).sort();return n.length===r.length&&n.every((n,i)=>n===r[i]&&e[n]===t[n])},$t=class{constructor(e){this.tensorManager=Jt(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Pt(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw Error(`No active session`);return this.activeSessionId}onRunStart(e){It(`verbose`,()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){It(`verbose`,()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let e of t)It(`verbose`,()=>`[WebNN] releasing temporary tensor {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let t=this.mlContextCache.findIndex(t=>t.gpuDevice===e);if(t!==-1)return this.mlContextCache[t].mlContext;{let t=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:t}),t}}if(e===void 0){let e=this.mlContextCache.findIndex(e=>e.options===void 0&&e.gpuDevice===void 0);if(e!==-1)return this.mlContextCache[e].mlContext;{let e=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:e}),e}}let t=this.mlContextCache.findIndex(t=>Qt(t.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let t=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:t}),t}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let e=this.mlContextCache.findIndex(e=>e.mlContext===t);e!==-1&&this.mlContextCache.splice(e,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){It(`verbose`,()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,r,i){let a=Zt.get(n);if(!a)throw Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,r,i)}async createTemporaryTensor(e,t,n){It(`verbose`,()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let r=Zt.get(t);if(!r)throw Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,r,n,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!nt().shouldTransferToMLTensor)throw Error(`Trying to upload to a MLTensor while shouldTransferToMLTensor is false`);It(`verbose`,()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return Ot(n,t)}}registerMLTensor(e,t,n,r){let i=Zt.get(n);if(!i)throw Error(`Unsupported ONNX data type: ${n}`);let a=this.tensorManager.registerTensor(e,t,i,r);return It(`verbose`,()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${r}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let r=Zt.get(_t(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof r>`u`?!1:n?!!i?.input.dataTypes.includes(r):!!i?.output.dataTypes.includes(r)}flush(){}}}),tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn=o(()=>{xe(),ct(),gt(),Tt(),rt(),ot(),Dt(),tn=(e,t)=>{nt()._OrtInit(e,t)!==0&&B(`Can't initialize onnxruntime.`)},nn=async e=>{tn(e.wasm.numThreads,xt(e.logLevel))},rn=async(e,t)=>{nt().asyncInit?.();let n=e.webgpu.adapter;if(t===`webgpu`){if(typeof navigator>`u`||!navigator.gpu)throw Error(`WebGPU is not supported in current environment`);if(n){if(typeof n.limits!=`object`||typeof n.features!=`object`||typeof n.requestDevice!=`function`)throw Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let t=e.webgpu.powerPreference;if(t!==void 0&&t!==`low-power`&&t!==`high-performance`)throw Error(`Invalid powerPreference setting: "${t}"`);let r=e.webgpu.forceFallbackAdapter;if(r!==void 0&&typeof r!=`boolean`)throw Error(`Invalid forceFallbackAdapter setting: "${r}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:t,forceFallbackAdapter:r}),!n)throw Error(`Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.`)}}if(t===`webnn`&&(typeof navigator>`u`||!navigator.ml))throw Error(`WebNN is not supported in current environment`);if(t===`webgpu`&&nt().webgpuInit(t=>{e.webgpu.device=t}),t===`webnn`){let t=new(en(),l(Xt)).WebNNBackend(e);nt().webnnInit([t,()=>t.reserveTensorId(),e=>t.releaseTensorId(e),async(e,n,r,i,a)=>t.ensureTensor(e,n,r,i,a),(e,n)=>{t.uploadTensor(e,n)},async(e,n)=>t.downloadTensor(e,n),(e,n)=>t.registerMLContext(e,n),!!e.trace])}},an=new Map,on=e=>{let t=nt(),n=t.stackSave();try{let n=t.PTR_SIZE,r=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,r,r+n)!==0&&B(`Can't get session input/output count.`);let i=n===4?`i32`:`i64`;return[Number(t.getValue(r,i)),Number(t.getValue(r+n,i))]}finally{t.stackRestore(n)}},sn=(e,t)=>{let n=nt(),r=n.stackSave(),i=0;try{let r=n.PTR_SIZE,a=n.stackAlloc(2*r);n._OrtGetInputOutputMetadata(e,t,a,a+r)!==0&&B(`Can't get session input/output metadata.`);let o=Number(n.getValue(a,`*`));i=Number(n.getValue(a+r,`*`));let s=n.HEAP32[i/4];if(s===0)return[o,0];let c=n.HEAPU32[i/4+1],l=[];for(let e=0;e<c;e++){let t=Number(n.getValue(i+8+e*r,`*`));l.push(t===0?Number(n.getValue(i+8+(e+c)*r,`*`)):n.UTF8ToString(t))}return[o,s,l]}finally{n.stackRestore(r),i!==0&&n._OrtFree(i)}},cn=e=>{let t=nt(),n=t._malloc(e.byteLength);if(n===0)throw Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},ln=async(e,t)=>{let n,r,i=nt();Array.isArray(e)?[n,r]=e:e.buffer===i.HEAPU8.buffer?[n,r]=[e.byteOffset,e.byteLength]:[n,r]=cn(e);let a=0,o=0,s=0,c=[],l=[],u=[];try{if([o,c]=await ht(t),t?.externalData&&i.mountExternalData){let e=[];for(let n of t.externalData){let t=typeof n==`string`?n:n.path,r=typeof n==`string`?n:n.data;e.push(Et(r).then(e=>{i.mountExternalData(t,e)}))}await Promise.all(e)}for(let e of t?.executionProviders??[])if((typeof e==`string`?e:e.name)===`webnn`){if(i.shouldTransferToMLTensor=!1,typeof e!=`string`){let t=e,n=t?.context,r=t?.gpuDevice,a=t?.deviceType,o=t?.powerPreference;i.currentContext=n||(r?await i.webnnCreateMLContext(r):await i.webnnCreateMLContext({deviceType:a,powerPreference:o}))}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(n,r,o),i.webgpuOnCreateSession?.(a),a===0&&B(`Can't create a session.`),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[e,d]=on(a),f=!!t?.enableGraphCapture,p=[],m=[],h=[],g=[],_=[];for(let t=0;t<e;t++){let[e,n,r]=sn(a,t);e===0&&B(`Can't get an input name.`),l.push(e);let o=i.UTF8ToString(e);p.push(o),h.push(n===0?{name:o,isTensor:!1}:{name:o,isTensor:!0,type:vt(n),shape:r})}for(let n=0;n<d;n++){let[r,o,s]=sn(a,n+e);r===0&&B(`Can't get an output name.`),u.push(r);let c=i.UTF8ToString(r);m.push(c),g.push(o===0?{name:c,isTensor:!1}:{name:c,isTensor:!0,type:vt(o),shape:s});{if(f&&t?.preferredOutputLocation===void 0){_.push(`gpu-buffer`);continue}let e=typeof t?.preferredOutputLocation==`string`?t.preferredOutputLocation:t?.preferredOutputLocation?.[c]??`cpu`,n=i.webnnIsGraphOutput;if(e===`cpu`&&n&&n(a,c)){_.push(`ml-tensor-cpu-output`);continue}if(e!==`cpu`&&e!==`cpu-pinned`&&e!==`gpu-buffer`&&e!==`ml-tensor`)throw Error(`Not supported preferred output location: ${e}.`);if(f&&e!==`gpu-buffer`)throw Error(`Not supported preferred output location: ${e}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);_.push(e)}}let v=null;return _.some(e=>e===`gpu-buffer`||e===`ml-tensor`||e===`ml-tensor-cpu-output`)&&(s=i._OrtCreateBinding(a),s===0&&B(`Can't create IO binding.`),v={handle:s,outputPreferredLocations:_,outputPreferredLocationsEncoded:_.map(e=>e===`ml-tensor-cpu-output`?`ml-tensor`:e).map(e=>wt(e))}),an.set(a,[a,l,u,v,f,!1]),[a,p,m,h,g]}catch(e){throw l.forEach(e=>i._OrtFree(e)),u.forEach(e=>i._OrtFree(e)),s!==0&&i._OrtReleaseBinding(s)!==0&&B(`Can't release IO binding.`),a!==0&&i._OrtReleaseSession(a)!==0&&B(`Can't release session.`),e}finally{i._free(n),o!==0&&i._OrtReleaseSessionOptions(o)!==0&&B(`Can't release session options.`),c.forEach(e=>i._free(e)),i.unmountExternalData?.()}},un=e=>{let t=nt(),n=an.get(e);if(!n)throw Error(`cannot release session. invalid session id: ${e}`);let[r,i,a,o,s]=n;o&&(s&&t._OrtClearBoundOutputs(o.handle)!==0&&B(`Can't clear bound outputs.`),t._OrtReleaseBinding(o.handle)!==0&&B(`Can't release IO binding.`)),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(e=>t._OrtFree(e)),a.forEach(e=>t._OrtFree(e)),t._OrtReleaseSession(r)!==0&&B(`Can't release session.`),an.delete(e)},dn=async(e,t,n,r,i,a,o=!1)=>{if(!e){t.push(0);return}let s=nt(),c=s.PTR_SIZE,l=e[0],u=e[1],d=e[3],f=d,p,m;if(l===`string`&&(d===`gpu-buffer`||d===`ml-tensor`))throw Error(`String tensor is not supported on GPU.`);if(o&&d!==`gpu-buffer`)throw Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(d===`gpu-buffer`){let t=e[2].gpuBuffer;m=yt(_t(l),u);{let e=s.webgpuRegisterBuffer;if(!e)throw Error(`Tensor location "gpu-buffer" is not supported without using WebGPU.`);p=e(t,r)}}else if(d===`ml-tensor`){let t=e[2].mlTensor;m=yt(_t(l),u);let n=s.webnnRegisterMLTensor;if(!n)throw Error(`Tensor location "ml-tensor" is not supported without using WebNN.`);p=n(r,t,_t(l),u)}else{let t=e[2];if(Array.isArray(t)){m=c*t.length,p=s._malloc(m),n.push(p);for(let e=0;e<t.length;e++){if(typeof t[e]!=`string`)throw TypeError(`tensor data at index ${e} is not a string`);s.setValue(p+e*c,it(t[e],n),`*`)}}else{let e=s.webnnIsGraphInput,a=s.webnnIsGraphOutput;if(l!==`string`&&e&&a){let o=s.UTF8ToString(i);if(e(r,o)||a(r,o)){let e=_t(l);m=yt(e,u),f=`ml-tensor`;let n=s.webnnCreateTemporaryTensor,i=s.webnnUploadTensor;if(!n||!i)throw Error(`Tensor location "ml-tensor" is not supported without using WebNN.`);let a=await n(r,e,u);i(a,new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),p=a}else m=t.byteLength,p=s._malloc(m),n.push(p),s.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,m),p)}else m=t.byteLength,p=s._malloc(m),n.push(p),s.HEAPU8.set(new Uint8Array(t.buffer,t.byteOffset,m),p)}}let h=s.stackSave(),g=s.stackAlloc(4*u.length);try{u.forEach((e,t)=>s.setValue(g+t*c,e,c===4?`i32`:`i64`));let e=s._OrtCreateTensor(_t(l),p,m,g,u.length,wt(f));e===0&&B(`Can't create tensor for input/output. session=${r}, index=${a}.`),t.push(e)}finally{s.stackRestore(h)}},fn=async(e,t,n,r,i,a)=>{let o=nt(),s=o.PTR_SIZE,c=an.get(e);if(!c)throw Error(`cannot run inference. invalid session id: ${e}`);let l=c[0],u=c[1],d=c[2],f=c[3],p=c[4],m=c[5],h=t.length,g=r.length,_=0,v=[],y=[],b=[],x=[],S=[],C=o.stackSave(),w=o.stackAlloc(h*s),T=o.stackAlloc(h*s),E=o.stackAlloc(g*s),D=o.stackAlloc(g*s);try{[_,v]=st(a),de(`wasm prepareInputOutputTensor`);for(let r=0;r<h;r++)await dn(n[r],y,x,e,u[t[r]],t[r],p);for(let t=0;t<g;t++)await dn(i[t],b,x,e,d[r[t]],h+r[t],p);z(`wasm prepareInputOutputTensor`);for(let e=0;e<h;e++)o.setValue(w+e*s,y[e],`*`),o.setValue(T+e*s,u[t[e]],`*`);for(let e=0;e<g;e++)o.setValue(E+e*s,b[e],`*`),o.setValue(D+e*s,d[r[e]],`*`);if(f&&!m){let{handle:n,outputPreferredLocations:a,outputPreferredLocationsEncoded:s}=f;if(u.length!==h)throw Error(`input count from feeds (${h}) is expected to be always equal to model's input count (${u.length}).`);de(`wasm bindInputsOutputs`);for(let r=0;r<h;r++){let i=t[r];await o._OrtBindInput(n,u[i],y[r])!==0&&B(`Can't bind input[${r}] for session=${e}.`)}for(let t=0;t<g;t++){let c=r[t];i[t]?.[3]?(S.push(b[t]),o._OrtBindOutput(n,d[c],b[t],0)!==0&&B(`Can't bind pre-allocated output[${t}] for session=${e}.`)):o._OrtBindOutput(n,d[c],0,s[c])!==0&&B(`Can't bind output[${t}] to ${a[t]} for session=${e}.`)}z(`wasm bindInputsOutputs`),an.set(e,[l,u,d,f,p,!0])}o.jsepOnRunStart?.(l),o.webnnOnRunStart?.(l);let c;c=f?await o._OrtRunWithBinding(l,f.handle,g,E,_):await o._OrtRun(l,T,w,h,D,g,E,_),c!==0&&B(`failed to call OrtRun().`);let C=[],O=[];de(`wasm ProcessOutputTensor`);for(let t=0;t<g;t++){let n=Number(o.getValue(E+t*s,`*`));if(n===b[t]||S.includes(b[t])){C.push(i[t]),n!==b[t]&&o._OrtReleaseTensor(n)!==0&&B(`Can't release tensor.`);continue}let a=o.stackSave(),c=o.stackAlloc(4*s),l=!1,u,d=0;try{o._OrtGetTensorData(n,c,c+s,c+2*s,c+3*s)!==0&&B(`Can't access output tensor data on index ${t}.`);let i=s===4?`i32`:`i64`,a=Number(o.getValue(c,i));d=o.getValue(c+s,`*`);let p=o.getValue(c+s*2,`*`),m=Number(o.getValue(c+s*3,i)),h=[];for(let e=0;e<m;e++)h.push(Number(o.getValue(p+e*s,i)));o._OrtFree(p)!==0&&B(`Can't free memory for tensor dims.`);let g=h.reduce((e,t)=>e*t,1);u=vt(a);let _=f?.outputPreferredLocations[r[t]];if(u===`string`){if(_===`gpu-buffer`||_===`ml-tensor`)throw Error(`String tensor is not supported on GPU.`);let e=[];for(let t=0;t<g;t++){let n=o.getValue(d+t*s,`*`),r=o.getValue(d+(t+1)*s,`*`),i=t===g-1?void 0:r-n;e.push(o.UTF8ToString(n,i))}C.push([u,h,e,`cpu`])}else if(_===`gpu-buffer`&&g>0){let t=o.webgpuGetBuffer;if(!t)throw Error(`preferredLocation "gpu-buffer" is not supported without using WebGPU.`);let r=t(d),i=yt(a,g);if(i===void 0||!St(u))throw Error(`Unsupported data type: ${u}`);l=!0;{o.webgpuRegisterBuffer(r,e,d);let t=o.webgpuCreateDownloader(r,i,e);C.push([u,h,{gpuBuffer:r,download:async()=>{let e=await t();return new(bt(u))(e)},dispose:()=>{o._OrtReleaseTensor(n)!==0&&B(`Can't release tensor.`)}},`gpu-buffer`])}}else if(_===`ml-tensor`&&g>0){let t=o.webnnEnsureTensor,r=o.webnnIsGraphInputOutputTypeSupported;if(!t||!r)throw Error(`preferredLocation "ml-tensor" is not supported without using WebNN.`);if(yt(a,g)===void 0||!Ct(u))throw Error(`Unsupported data type: ${u}`);if(!r(e,u,!1))throw Error(`preferredLocation "ml-tensor" for ${u} output is not supported by current WebNN Context.`);let i=await t(e,d,a,h,!1);l=!0,C.push([u,h,{mlTensor:i,download:o.webnnCreateMLTensorDownloader(d,u),dispose:()=>{o.webnnReleaseTensorId(d),o._OrtReleaseTensor(n)}},`ml-tensor`])}else if(_===`ml-tensor-cpu-output`&&g>0){let e=o.webnnCreateMLTensorDownloader(d,u)(),t=C.length;l=!0,O.push((async()=>{let r=[t,await e];return o.webnnReleaseTensorId(d),o._OrtReleaseTensor(n),r})()),C.push([u,h,[],`cpu`])}else{let e=new(bt(u))(g);new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(o.HEAPU8.subarray(d,d+e.byteLength)),C.push([u,h,e,`cpu`])}}finally{o.stackRestore(a),u===`string`&&d&&o._free(d),l||o._OrtReleaseTensor(n)}}f&&!p&&(o._OrtClearBoundOutputs(f.handle)!==0&&B(`Can't clear bound outputs.`),an.set(e,[l,u,d,f,p,!1]));for(let[e,t]of await Promise.all(O))C[e][2]=t;return z(`wasm ProcessOutputTensor`),C}finally{o.webnnOnRunEnd?.(l),o.stackRestore(C),n.forEach(e=>{e&&e[3]===`gpu-buffer`&&o.webgpuUnregisterBuffer(e[2].gpuBuffer)}),i.forEach(e=>{e&&e[3]===`gpu-buffer`&&o.webgpuUnregisterBuffer(e[2].gpuBuffer)}),y.forEach(e=>o._OrtReleaseTensor(e)),b.forEach(e=>o._OrtReleaseTensor(e)),x.forEach(e=>o._free(e)),_!==0&&o._OrtReleaseRunOptions(_),v.forEach(e=>o._free(e))}},pn=e=>{let t=nt(),n=an.get(e);if(!n)throw Error(`invalid session id`);let r=n[0],i=t._OrtEndProfiling(r);i===0&&B(`Can't get an profile file name.`),t._OrtFree(i)},mn=e=>{let t=[];for(let n of e){let e=n[2];!Array.isArray(e)&&`buffer`in e&&t.push(e.buffer)}return t}}),gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn,Mn,Nn,Pn=o(()=>{xe(),hn(),rt(),qe(),gn=()=>!!S.wasm.proxy&&typeof document<`u`,vn=!1,yn=!1,bn=!1,Cn=new Map,wn=(e,t)=>{let n=Cn.get(e);n?n.push(t):Cn.set(e,[t])},Tn=()=>{if(vn||!yn||bn||!_n)throw Error(`worker not ready`)},En=e=>{switch(e.data.type){case`init-wasm`:vn=!1,e.data.err?(bn=!0,Sn[1](e.data.err)):(yn=!0,Sn[0]()),xn&&=(URL.revokeObjectURL(xn),void 0);break;case`init-ep`:case`copy-from`:case`create`:case`release`:case`run`:case`end-profiling`:{let t=Cn.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},Dn=async()=>{if(!yn){if(vn)throw Error(`multiple calls to 'initWasm()' detected.`);if(bn)throw Error(`previous call to 'initWasm()' failed.`);if(vn=!0,gn())return new Promise((e,t)=>{_n?.terminate(),We().then(([n,r])=>{try{_n=r,_n.onerror=e=>t(e),_n.onmessage=En,Sn=[e,t];let i={type:`init-wasm`,in:S};!i.in.wasm.wasmPaths&&(n||Pe)&&(i.in.wasm.wasmPaths={wasm:new URL(`/SOBle/assets/ort-wasm-simd-threaded.asyncify-D5D0fo7z.wasm`,``+import.meta.url).href}),_n.postMessage(i),xn=n}catch(e){t(e)}},t)});try{await tt(S.wasm),await nn(S),yn=!0}catch(e){throw bn=!0,e}finally{vn=!1}}},On=async e=>{if(gn())return Tn(),new Promise((t,n)=>{wn(`init-ep`,[t,n]);let r={type:`init-ep`,in:{epName:e,env:S}};_n.postMessage(r)});await rn(S,e)},kn=async e=>gn()?(Tn(),new Promise((t,n)=>{wn(`copy-from`,[t,n]);let r={type:`copy-from`,in:{buffer:e}};_n.postMessage(r,[e.buffer])})):cn(e),An=async(e,t)=>{if(gn()){if(t?.preferredOutputLocation)throw Error(`session option "preferredOutputLocation" is not supported for proxy.`);return Tn(),new Promise((n,r)=>{wn(`create`,[n,r]);let i={type:`create`,in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),_n.postMessage(i,a)})}return ln(e,t)},jn=async e=>{if(gn())return Tn(),new Promise((t,n)=>{wn(`release`,[t,n]);let r={type:`release`,in:e};_n.postMessage(r)});un(e)},Mn=async(e,t,n,r,i,a)=>{if(gn()){if(n.some(e=>e[3]!==`cpu`))throw Error(`input tensor on GPU is not supported for proxy.`);if(i.some(e=>e))throw Error(`pre-allocated output tensor is not supported for proxy.`);return Tn(),new Promise((i,o)=>{wn(`run`,[i,o]);let s=n,c={type:`run`,in:{sessionId:e,inputIndices:t,inputs:s,outputIndices:r,options:a}};_n.postMessage(c,mn(s))})}return fn(e,t,n,r,i,a)},Nn=async e=>{if(gn())return Tn(),new Promise((t,n)=>{wn(`end-profiling`,[t,n]);let r={type:`end-profiling`,in:e};_n.postMessage(r)});pn(e)}}),Fn,In,Ln,Rn=o(()=>{xe(),Pn(),Tt(),Se(),Dt(),Fn=(e,t)=>{switch(e.location){case`cpu`:return[e.type,e.dims,e.data,`cpu`];case`gpu-buffer`:return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},`gpu-buffer`];case`ml-tensor`:return[e.type,e.dims,{mlTensor:e.mlTensor},`ml-tensor`];default:throw Error(`invalid data location: ${e.location} for ${t()}`)}},In=e=>{switch(e[3]){case`cpu`:return new se(e[0],e[2],e[1]);case`gpu-buffer`:{let t=e[0];if(!St(t))throw Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:r,dispose:i}=e[2];return se.fromGpuBuffer(n,{dataType:t,dims:e[1],download:r,dispose:i})}case`ml-tensor`:{let t=e[0];if(!Ct(t))throw Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:r,dispose:i}=e[2];return se.fromMLTensor(n,{dataType:t,dims:e[1],download:r,dispose:i})}default:throw Error(`invalid data location: ${e[3]}`)}},Ln=class{async fetchModelAndCopyToWasmMemory(e){return kn(await Et(e))}async loadModel(e,t){L();let n;n=typeof e==`string`?await this.fetchModelAndCopyToWasmMemory(e):e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await An(n,t),R()}async dispose(){return jn(this.sessionId)}async run(e,t,n){L();let r=[],i=[];Object.entries(e).forEach(e=>{let t=e[0],n=e[1],a=this.inputNames.indexOf(t);if(a===-1)throw Error(`invalid input '${t}'`);r.push(n),i.push(a)});let a=[],o=[];Object.entries(t).forEach(e=>{let t=e[0],n=e[1],r=this.outputNames.indexOf(t);if(r===-1)throw Error(`invalid output '${t}'`);a.push(n),o.push(r)});let s=r.map((e,t)=>Fn(e,()=>`input "${this.inputNames[i[t]]}"`)),c=a.map((e,t)=>e?Fn(e,()=>`output "${this.outputNames[o[t]]}"`):null),l=await Mn(this.sessionId,i,s,o,c,n),u={};for(let e=0;e<l.length;e++)u[this.outputNames[o[e]]]=a[e]??In(l[e]);return R(),u}startProfiling(){}endProfiling(){Nn(this.sessionId)}}}),zn={};s(zn,{OnnxruntimeWebAssemblyBackend:()=>Vn,initializeFlags:()=>Bn,wasmBackend:()=>Hn});var Bn,Vn,Hn,Un=o(()=>{xe(),Pn(),Rn(),Bn=()=>{(typeof S.wasm.initTimeout!=`number`||S.wasm.initTimeout<0)&&(S.wasm.initTimeout=0);let e=S.wasm.simd;if(typeof e!=`boolean`&&e!==void 0&&e!==`fixed`&&e!==`relaxed`&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),S.wasm.simd=!1),typeof S.wasm.proxy!=`boolean`&&(S.wasm.proxy=!1),typeof S.wasm.trace!=`boolean`&&(S.wasm.trace=!1),typeof S.wasm.numThreads!=`number`||!Number.isInteger(S.wasm.numThreads)||S.wasm.numThreads<=0){if(typeof self<`u`&&!self.crossOriginIsolated)S.wasm.numThreads=1;else{let e=typeof navigator>`u`?a(`node:os`).cpus().length:navigator.hardwareConcurrency;S.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}}},Vn=class{async init(e){Bn(),await Dn(),await On(e)}async createInferenceSessionHandler(e,t){let n=new Ln;return await n.loadModel(e,t),n}},Hn=new Vn});xe(),xe(),xe();var Wn=`1.30.0`;{let e=(Un(),l(zn)).wasmBackend;f(`webgpu`,e,5),f(`webnn`,e,5),f(`cpu`,e,10),f(`wasm`,e,10)}Object.defineProperty(S.versions,"web",{value:Wn,enumerable:!0});var Gn={maxStorageBuffersPerShaderStage:8,maxComputeWorkgroupStorageSize:32768,maxComputeInvocationsPerWorkgroup:256},Kn=[`maxBufferSize`,`maxStorageBufferBindingSize`];async function qn(){let e=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!e)throw Error(`This browser offers no WebGPU device`);for(let[t,n]of Object.entries(Gn)){let r=e.limits[t];if(r<n)throw Error(`This GPU's ${t} is ${r}; the reconstruction needs ${n}`)}let t=e.features.has(`shader-f16`),n=await e.requestDevice({requiredFeatures:t?[`shader-f16`]:[],requiredLimits:{...Gn,...Object.fromEntries(Kn.map(t=>[t,e.limits[t]]))}});n.addEventListener(`uncapturederror`,({error:e})=>console.error(e.message));let r=()=>Promise.resolve(),i=new WeakMap,a=new Map,o=[];function s(e){let t=Math.max(256,2**Math.ceil(Math.log2(e))),r=o.findIndex(e=>e.size>=t&&e.size<=4*t);return r>=0?o.splice(r,1)[0]:n.createBuffer({label:`readback`,size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})}return{device:n,half:t,buffer(e,t){let r=typeof t==`number`?t:t.byteLength,i=n.createBuffer({label:e,size:Math.ceil(r/4)*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});return typeof t!=`number`&&n.queue.writeBuffer(i,0,t),i},kernel(e,t,r){let o=JSON.stringify([t,r]),s=a.get(o);if(s)return s;let c={name:e};return a.set(o,c),i.set(c,n.createComputePipeline({label:e,layout:`auto`,compute:{module:n.createShaderModule({label:e,code:t}),entryPoint:`main`,constants:r}})),c},async submit(e,t=[]){let a=n.createCommandEncoder();e((e,t,[r,o,s])=>{let c=i.get(e),l=a.beginComputePass({label:e.name});l.setPipeline(c),l.setBindGroup(0,n.createBindGroup({label:e.name,layout:c.getBindGroupLayout(0),entries:t.map((e,t)=>({binding:t,resource:e instanceof GPUTexture?e.createView():{buffer:e}}))})),l.dispatchWorkgroups(r,o,s),l.end()},a);let c=t.map(e=>`bytes`in e?e:{buffer:e,bytes:e.size}),l=c.map(({buffer:e,bytes:t})=>{let n=s(t);return a.copyBufferToBuffer(e,0,n,0,t),n});return n.queue.submit([a.finish()]),l.length&&await r(),Promise.all(l.map(async(e,t)=>{await e.mapAsync(GPUMapMode.READ,0,c[t].bytes);let n=e.getMappedRange(0,c[t].bytes).slice(0);return e.unmap(),o.push(e),n}))},pace(e){({sent:r}=e.pace(n.queue))},lost:n.lost.then(({message:e,reason:t})=>e||t),close(){n.destroy()}}}var Jn=16,Yn=4;function Xn(){let e=[],t=0;return{add(n,r){if(e.push({things:n,keyframe:r}),t++,e.length<=Jn)return null;let i=e.reduce((e,t)=>t.things<e.things?t:e);return e=e.filter(e=>e!==i),i.keyframe},get looksFirst(){return!e.length||t<Yn},next(){return t=0,e.shift()?.keyframe??null},clear(){let n=e.map(({keyframe:e})=>e);return e=[],t=0,n}}}var Zn=[1,0,0,0,1,0,0,0,1],V=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],H=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],U=(e,t)=>V(e,H(t,-1)),W=e=>[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]],G=(e,t)=>[0,3,6].map(n=>e[n]*t[0]+e[n+1]*t[1]+e[n+2]*t[2]);function K(e,t){return Array.from({length:9},(n,r)=>{let i=r-r%3,a=r%3;return e[i]*t[a]+e[i+1]*t[a+3]+e[i+2]*t[a+6]})}var q=(e,t)=>({rotation:K(e.rotation,t.rotation),translation:V(G(e.rotation,t.translation),e.translation)});function Qn({rotation:e,translation:t}){let n=W(e);return{rotation:n,translation:H(G(n,t),-1)}}var $n=.005,er=.1;function tr(e,t){if(e===t)return!0;let{rotation:n,translation:r}=q(Qn(e),t);return Math.hypot(...r)<=$n&&Math.hypot(...n.map((e,t)=>e-Zn[t]))<=Math.SQRT2*er*Math.PI/180}var J=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Y=e=>Math.sqrt(J(e,e)),nr=([e,t,n])=>[0,-n,t,n,0,-e,-t,e,0];function rr(e){let t=J(e,e),n=Math.sqrt(t),r=nr(e),i=K(r,r),a=n<1e-4?1-t/6:Math.sin(n)/n,o=n<1e-4?.5-t/24:(1-Math.cos(n))/t;return Zn.map((e,t)=>e+a*r[t]+o*i[t])}function ir(e,t){let n=G(nr(e),t),r=Y(n);return r?rr(H(n,Math.atan2(r,J(e,t))/r)):[...Zn]}function ar(e){let t=[(e[7]-e[5])/2,(e[2]-e[6])/2,(e[3]-e[1])/2],n=Y(t);return H(t,n<1e-12?1:Math.atan2(n,(e[0]+e[4]+e[8]-1)/2)/n)}var or=([e,t,n,r])=>[1-2*(n*n+r*r),2*(t*n-e*r),2*(t*r+e*n),2*(t*n+e*r),1-2*(t*t+r*r),2*(n*r-e*t),2*(t*r-e*n),2*(n*r+e*t),1-2*(t*t+n*n)];function X(e){let t=[1+e[0]-e[4]-e[8],1-e[0]+e[4]-e[8],1-e[0]-e[4]+e[8],1+e[0]+e[4]+e[8]],n=t.indexOf(Math.max(...t)),r=2*Math.sqrt(t[n]),i=e[1]+e[3],a=e[2]+e[6],o=e[5]+e[7],s=e[7]-e[5],c=e[2]-e[6],l=e[3]-e[1];return[[t[0],i,a,s],[i,t[1],o,c],[a,o,t[2],l],[s,c,l,t[3]]][n].map(e=>e/r)}function sr([e,t,n,r,i,a,o,s,c]){let l=[i*c-a*s,n*s-t*c,t*a-n*i,a*o-r*c,e*c-n*o,n*r-e*a,r*s-i*o,t*o-e*s,e*i-t*r],u=e*l[0]+t*l[3]+n*l[6];return l.map(e=>e/u)}function cr(e){let t=e,n=[...Zn];for(let e=0;e<12;e++)for(let[e,r]of[[0,1],[0,2],[1,2]]){let i=Math.atan2(2*t[3*e+r],t[4*r]-t[4*e])/2,a=[...Zn];a[4*e]=a[4*r]=Math.cos(i),a[3*e+r]=Math.sin(i),a[3*r+e]=-Math.sin(i),t=K(W(a),K(t,a)),n=K(n,a)}return[0,1,2].map(e=>({value:t[4*e],vector:[n[e],n[3+e],n[6+e]]})).sort((e,t)=>e.value-t.value)}function lr(e){let t=Math.hypot(e[7]-e[5],e[2]-e[6],e[3]-e[1]);return Math.atan2(t,e[0]+e[4]+e[8]-1)*180/Math.PI}function ur(e){let t=Array.from(e);for(let e=0;e<6;e++){let[e,n,r,i,a,o,s,c,l]=t,u=[a*l-o*c,o*s-i*l,i*c-a*s,r*c-n*l,e*l-r*s,n*s-e*c,n*o-r*a,r*i-e*o,e*a-n*i],d=e*u[0]+n*u[1]+r*u[2];t=t.map((e,t)=>(e+u[t]/d)/2)}return t}var dr=({rotation:e,translation:t},n)=>({piece:n,position:[...t],quaternion:X(e)}),fr=e=>[e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0],pr=64;function mr(e){return Float32Array.from(e,e=>{let t=e>>10&31,n=e&1023,r=t?2**(t-15)*(1+n/1024):2**-24*n;return e&32768?-r:r})}function hr(e,t,n){let r=new Float32Array(16*n.length);return n.forEach((n,i)=>{let[a,o,s]=[0,1,2].map(n=>{let r=3*t[3*i+n];return[e[r],e[r+1],e[r+2]]}),c=G(nr(U(o,a)),U(s,a)),l=Math.max(Y(c),1e-12);[a,o,s].forEach((e,t)=>r.set([...e,c[t]/l],16*i+4*t)),r.set([0,8,16].map(e=>(n>>>e&255)/255),16*i+12)}),r}async function gr(e,t){let n=async e=>{let n=await fetch(`${t}${e}`);if(!n.ok)throw Error(`The mesh catalog has no ${e}: ${n.status}`);return n},[r,i]=await Promise.all([n(`catalog.json`).then(e=>e.json()),n(`names.bin`).then(e=>e.arrayBuffer())]),{meshes:a,prompts:o}=r,s=new Map;async function c(t){let r=await(await n(`${t}.bin`)).arrayBuffer(),[i,o,s,c,l,u]=new Uint32Array(r,0,6),d=24,f=e=>{let t=new Float32Array(r,d,e);return d+=4*e,t},p=e=>{let t=new Uint32Array(r,d,e);return d+=4*e,t},m=(t,n,r=!1)=>{let i=e.device.createBuffer({label:t,size:n.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|(r?GPUBufferUsage.INDEX:GPUBufferUsage.VERTEX)});return e.device.queue.writeBuffer(i,0,n),i},h={positions:m(`positions`,f(3*i)),normals:m(`normals`,f(3*i)),colours:m(`colours`,p(i)),faces:m(`faces`,p(3*o),!0),count:3*o},g=f(3*s),_=p(3*c),v=p(c),y={positions:m(`simple positions`,g),faces:m(`simple faces`,_,!0),count:3*c},b={buffer:e.buffer(`faces`,hr(g,_,v)),count:c},x={positions:f(3*l),normals:f(3*l)},S=f(3*u),C=null;if(a[t].round){let[e,t]=p(2);C={rows:e,columns:t,distances:f(e*t)}}return{number:t,info:a[t],full:h,simple:y,faces:b,points:x,hull:S,profile:C}}return{meshes:a,prompts:o,names:mr(new Uint16Array(i)),load(e){let t=s.get(e),n=t??c(e);if(s.delete(e),s.set(e,n),t||n.catch(()=>s.delete(e)),s.size>pr){let[e,t]=s.entries().next().value;s.delete(e),t.then(({full:e,simple:t,faces:n})=>{for(let r of[e.positions,e.normals,e.colours,e.faces,t.positions,t.faces,n.buffer])r.destroy()},()=>{})}return n}}}var _r=class{worker=new Worker(new URL(`/SOBle/assets/depth-codec.worker-Bh0bT3iP-CgYWAEeg.js`,``+import.meta.url),{type:`module`});waiting=new Map;jobs=0;width;height;constructor({width:e,height:t}){this.width=e,this.height=t,this.worker.onmessage=({data:{id:e,result:t,error:n}})=>{let{resolve:r,reject:i}=this.waiting.get(e);this.waiting.delete(e),n?i(Error(n)):r(t)}}encode(e){return this.run(`encode`,e)}decode(e){return this.run(`decode`,e)}close(){this.worker.terminate()}run(e,t){let n=this.jobs++;return new Promise((r,i)=>{this.waiting.set(n,{resolve:r,reject:i}),this.worker.postMessage({id:n,job:e,image:t,width:this.width,height:this.height},[t.buffer])})}},vr=16384,yr=4096,br=9.80665,xr=2048,Sr=16,Cr=24;function wr(e){let t=e.getFloat64(8,!0);return Array.from({length:e.getUint16(2,!0)},(n,r)=>{let i=Sr+Cr*r,a=t=>e.getInt16(i+4+2*t,!0),[o,s,c,l]=[0,1,2,3].map(e=>a(e)/vr),u=Math.hypot(o,s,c,l),d=e=>a(4+e)*(br/yr),f=e=>a(7+e)/xr;return{time:t+e.getUint32(i,!0),orientation:[o/u,s/u,c/u,l/u],accel:[d(0),d(1),d(2)],gyro:[f(0),f(1),f(2)]}})}function Tr(e){if(typeof e==`string`){let t=JSON.parse(e);if(t.version!==5)throw Error(`The sender speaks link version ${t.version}, not 5`);return{type:`hello`,hello:t}}let t=new DataView(e),n=t.getUint8(0);if(n===1)return{type:`imu`,samples:wr(t)};if(n===2)return{type:`frame`,frame:{number:t.getUint32(4,!0),colorTime:t.getFloat64(8,!0),depthTime:t.getFloat64(16,!0),rtp:t.getUint32(24,!0)}};throw Error(`Unknown data message ${n}`)}var Er=8,Dr=class{pending=new Map;add(e){let t=new DataView(e),n=t.getUint32(0,!0),r=t.getUint16(4,!0),i=t.getUint16(6,!0),a=new Uint8Array(e,Er),o=this.pending.get(n)??Array(i).fill(void 0);if(o[r]=a,o.includes(void 0))return this.pending.set(n,o),null;this.pending.delete(n);let s=o,c=new Uint8Array(s.reduce((e,t)=>e+t.length,0)),l=0;for(let e of s)c.set(e,l),l+=e.length;return{number:n,coded:c}}dropThrough(e){for(let t of this.pending.keys())t<=e&&this.pending.delete(t)}},Or=15,kr=60,Ar=2e3;function jr(e,t){let n=new Map,r=[],i=new Map,a=new Dr,o={delivered:0,skipped:0,colorWithoutData:0},s=[],c=-1/0,l,u=null,d=null,f=null,p=!1,m=null,h=null,g=Promise.withResolvers();g.promise.catch(()=>{});function _(e){u=new _r(e.depth),g.resolve(e)}function v(){let e=null;for(let t=r.length-1;t>=0;t--){let{rtp:s,...l}=r[t],u=n.get(s),f=i.get(l.number);if(u&&f){if(c<l.colorTime)e??=r[t];else{e=null,o.skipped+=t,r.splice(0,t+1),n.delete(s);for(let[e,t]of n)(e-s|0)<0&&(r.some(t=>t.rtp===e)||o.colorWithoutData++,t.close(),n.delete(e));for(let e of i.keys())e<=l.number&&i.delete(e);a.dropThrough(l.number),d&&(d.color.close(),o.skipped++),d={...l,color:u,depth:f},h=null;break}}}e&&(h??=performance.now(),performance.now()-h>Ar&&T(Error(c===-1/0?`Frames have waited for ${Ar/1e3} s, but no IMU sample has come`:`Frames have waited for ${Ar/1e3} s: the newest IMU sample is ${((e.colorTime-c)/1e3).toFixed(0)} ms older than frame ${e.number}. Both must be on one clock`)));for(let[e,t]of n){if(n.size<=Or)break;t.close(),n.delete(e),o.colorWithoutData++}for(let e of i.keys())i.size>Or&&i.delete(e);r.length>kr&&a.dropThrough(r.splice(0,r.length-kr).at(-1).number),y()}function y(){if(f){if(d){let e=s.findIndex(e=>e.time>d.colorTime),t=s.splice(0,e<0?s.length:e);l=t.at(-1)??l,f.resolve({...d,imu:t,orientation:Mr(d.colorTime,l,s[0])}),o.delivered++,f=d=null}else p&&(m?f.reject(m):f.resolve(null),f=null)}}function b(e){for(let t of e){if(t.time<c)throw Error(`An IMU sample of ${t.time} µs came after one of ${c} µs`);s.push(t),c=t.time}v()}function x(e){r.push(e),v()}let{video:S,depth:C}=e;if(C.binaryType=`arraybuffer`,`data`in e){let{data:t}=e;t.binaryType=`arraybuffer`,t.addEventListener(`message`,e=>{if(!p)try{let t=Tr(e.data);t.type===`hello`?_(t.hello):t.type===`frame`?x(t.frame):b(t.samples)}catch(e){T(e)}}),t.addEventListener(`close`,E)}else _(e.calibration),C.addEventListener(`close`,E);C.addEventListener(`message`,async e=>{let t=p?null:a.add(e.data);t&&(await g.promise.catch(()=>{}),p||(i.set(t.number,await u.decode(t.coded)),v()))});let w=new MediaStreamTrackProcessor({track:S,maxBufferSize:4}).readable.getReader();(async()=>{for(;;){let{value:e,done:r}=await w.read();if(r||p){e?.close();break}let i=e.metadata().rtpTimestamp;if(i===void 0)throw Error(`This browser does not report RTP timestamps on video frames`);t?.(e),n.set(i,e),v()}E()})().catch(T);function T(e){m??=e,g.reject(m),E()}function E(){if(!p){p=!0,w.cancel().catch(()=>{}),u?.close();for(let e of n.values())e.close();n.clear(),y()}}return{calibration:g.promise,next(){return new Promise((e,t)=>{f={resolve:e,reject:t},y()})},imu(e){p||b(e)},frame(e){p||x(e)},stats:o,close:E}}function Mr(e,t,n){if(!t||!n)return(t??n).orientation;let r=(e-t.time)/(n.time-t.time),i=t.orientation,a=n.orientation,o=i[0]*a[0]+i[1]*a[1]+i[2]*a[2]+i[3]*a[3]<0?-1:1,s=i.map((e,t)=>e*(1-r)+o*a[t]*r),c=Math.hypot(...s);return s.map(e=>e/c)}var Nr=12;function Pr({replay:e,speed:t=1/0,skip:n=!1},r){let i=Ir(e),a=i.line().then(e=>JSON.parse(e)),o=[],s=[],c=null,l=!1,u=!1,d=!1,f=()=>{},p=[],m=null,h=a.then(({codec:e,description:t})=>{let n=new VideoDecoder({output(e){s.push(e),f()},error(e){c=e,f()}});return n.configure({codec:e,description:Uint8Array.from(atob(t),e=>e.charCodeAt(0)),optimizeForLatency:!0}),n});async function g(){let e=await h,t=await i.bytes(Nr);if(!t){l=!0;return}let[n,r,a]=new Uint32Array(t.buffer),[s,c,u]=[await i.bytes(n),await i.bytes(r),await i.bytes(a)];if(!s||!c||!u)throw Error(`The replay ends in the middle of a frame`);let d=JSON.parse(new TextDecoder().decode(s));o.push({info:d,depth:Fr(u)});let f=0;for(let[t,n,r]of d.units)e.decode(new EncodedVideoChunk({type:n?`key`:`delta`,timestamp:t,data:c.subarray(f,f+r)})),f+=r}let _=e=>new Promise(t=>{f=t,e.addEventListener(`dequeue`,()=>t(),{once:!0})});return{calibration:a.then(e=>e.calibration),async next(){let e=await h;if(n&&m!==null)for(;;){for(;o.length<2&&!l;)await g();if(o.length<2||m+o[1].info.colorTime/1e3/t>performance.now())break;for(;!s.length&&!c&&!d&&!l;)await(e.decodeQueueSize>0?_(e):g());if(!s.length)break;s.shift().close(),p.push(...o.shift().info.imu)}for(;!s.length;){if(c)throw c;if(d||u)return null;l?(await e.flush(),u=!0):(await g(),!l&&!s.length&&e.decodeQueueSize>0&&await _(e))}let i=s.shift(),{info:a,depth:f}=o.shift();if(t<1/0){let e=performance.now(),n=a.colorTime/1e3/t;m??=e-n,m+n>e&&await new Promise(t=>setTimeout(t,m+n-e))}r(i);let v=[...p.splice(0),...a.imu].map(([e,t,n,r,i,a,o,s,c,l,u])=>({time:e,orientation:[t,n,r,i],accel:[a,o,s],gyro:[c,l,u]})),{number:y,colorTime:b,orientation:x}=a;if(Math.abs(i.timestamp-b)>1)throw Error(`Frame ${y} of the replay has another frame's picture`);return{number:y,colorTime:b,orientation:x,imu:v,color:i,depth:await f}},close(){d=!0,i.close();for(let e of s.splice(0))e.close();h.then(e=>{e.state!==`closed`&&e.close()},()=>{}),f()}}}async function Fr(e){let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`deflate`));return new Uint16Array(await new Response(t).arrayBuffer())}function Ir(e){let t=fetch(e).then(t=>{if(!t.ok)throw Error(`${e}: ${t.status}`);return t.body.getReader()}),n=new Uint8Array;async function r(e){let r=[n],i=n.length;for(;i<e;){let{value:e,done:n}=await(await t).read();if(n)return null;r.push(e),i+=e.length}let a=r.length===1?n:new Uint8Array(i);if(r.length>1){let e=0;for(let t of r)a.set(t,e),e+=t.length}return n=a.subarray(e),a.slice(0,e)}return{bytes:r,async line(){let e=``;for(let t=await r(1);t&&t[0]!==10;t=await r(1))e+=String.fromCharCode(t[0]);return e},close(){t.then(e=>e.cancel(),()=>{})}}}var Lr=e=>`fn depth_mm(i: u32) -> u32 { return (${e}[i >> 1u] >> ((i & 1u) << 4u)) & 0xffffu; }`,Rr=({depth:e,color:t,depthToColor:{rotation:n,translation:r}})=>{let i=e=>`vec3f(${n.slice(3*e,3*e+3).join(`, `)})`;return`fn color_pixel(p: u32, mm: u32) -> i32 {
  let ray = vec3f((f32(p % ${e.width}) - ${e.cx}) / ${e.fx}, (f32(p / ${e.width}) - ${e.cy}) / ${e.fy}, 1) * f32(mm) * 0.001;
  let q = vec3f(dot(${i(0)}, ray), dot(${i(1)}, ray), dot(${i(2)}, ray)) + vec3f(${r.join(`, `)});
  if (q.z <= 0) { return -1; }
  let at = round(vec2f(${t.fx}, ${t.fy}) * q.xy / q.z + vec2f(${t.cx}, ${t.cy}));
  if (any(at < vec2f(0)) || any(at >= vec2f(${t.width}, ${t.height}))) { return -1; }
  return i32(at.y) * ${t.width} + i32(at.x);
}`};function zr(e,t,n){let r=`replay`in t?null:jr(t,n),i=r??Pr(t,n),a=null,o=null;return{calibration:i.calibration,camera:{imu(e){r?.imu(e.map(Br))},frame(e){r?.frame(e)}},async next(){let t=await i.next();if(a?.close(),a=t?.color??null,!t)return null;let{number:n,colorTime:r,orientation:s,imu:c,color:l,depth:u}=t,d=[l.displayWidth,l.displayHeight];return o??={color:e.device.createTexture({label:`colour`,size:d,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC|GPUTextureUsage.RENDER_ATTACHMENT}),depth:e.buffer(`depth`,u.byteLength)},e.device.queue.copyExternalImageToTexture({source:l},{texture:o.color},d),e.device.queue.writeBuffer(o.depth,0,u),{number:n,time:r,orientation:s,imu:c,picture:l,...o}},close(){a?.close(),a=null,i.close()}}}function Br({time:e,orientation:{w:t,x:n,y:r,z:i},gyro:a,accel:o}){let s=Math.hypot(t,n,r,i);if(![e,s,...a,...o].every(Number.isFinite))throw Error(`An IMU reading has a value that is not a number`);if(Math.abs(s-1)>.1)throw Error(`An IMU orientation must be a unit quaternion, and this one's length is ${s}`);return{time:e,orientation:[t/s,n/s,r/s,i/s],accel:[...o],gyro:[...a]}}var Vr=50,Hr=4,Ur=`
override width: u32;
override height: u32;
fn count() -> u32 { return width * height; }
/** -0.5..0.5 across and down the image. */
fn place(i: u32) -> vec2f {
  let size = vec2f(vec2u(width, height));
  return (vec2f(vec2u(i % width, i / width)) - size * 0.5) / size;
}
`,Wr=`${Ur}
override factor: f32;
@group(0) @binding(0) var<storage, read> raw: array<u32>;
@group(0) @binding(1) var<storage, read_write> disparity: array<f32>;
${Lr(`raw`)}
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= count()) { return; }
  let z = depth_mm(i);
  disparity[i] = select(0, factor / f32(max(z, 1)), z > 0);
}`,Gr=`${Ur}
@group(0) @binding(0) var<storage, read> disparity: array<f32>;
@group(0) @binding(1) var<storage, read> pattern: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>; // nine images
@group(0) @binding(3) var<storage, read_write> estimate: array<vec2f>;
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  let n = count();
  if (i >= n) { return; }
  let p = place(i);
  let d = disparity[i];
  let v = select(0f, 1f, d > 0);
  sums[i] = v;
  sums[n + i] = v * p.x;
  sums[2 * n + i] = v * p.y;
  sums[3 * n + i] = v * p.x * p.x;
  sums[4 * n + i] = v * p.x * p.y;
  sums[5 * n + i] = v * p.y * p.y;
  sums[6 * n + i] = v * d;
  sums[7 * n + i] = v * d * p.x;
  sums[8 * n + i] = v * d * p.y;
  let seen = select(0f, 1f, pattern[i].y > 5);
  estimate[i] = vec2f(pattern[i].x / max(pattern[i].y, 1) * seen, seen);
}`,Kr=`${Ur}
override down: bool;
const RADIUS = 12i;
const RUN = ${Hr}u;
@group(0) @binding(0) var<storage, read> source: array<f32>;
@group(0) @binding(1) var<storage, read_write> result: array<f32>;
@compute @workgroup_size(256) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) local: u32) {
  let t = group.x * 256 + local;
  let along = select(width, height, down);
  let lines = select(height, width, down);
  let runs = (along + RUN - 1) / RUN;
  if (t >= 9 * lines * runs) { return; }
  // Neighbouring threads read neighbouring memory in both directions.
  let rest = t % (lines * runs);
  let line = select(rest / runs, rest % width, down);
  let start = i32(select(rest % runs, rest / width, down) * RUN);
  let step = select(1u, width, down);
  let base = t / (lines * runs) * count() + line * select(width, 1u, down);
  let last = i32(along) - 1;
  var total = 0f;
  for (var q = max(start - RADIUS, 0); q <= min(start + RADIUS, last); q++) { total += source[base + u32(q) * step]; }
  for (var x = start; x <= min(start + i32(RUN) - 1, last); x++) {
    result[base + u32(x) * step] = total;
    if (x + RADIUS + 1 <= last) { total += source[base + u32(x + RADIUS + 1) * step]; }
    if (x - RADIUS >= 0) { total -= source[base + u32(x - RADIUS) * step]; }
  }
}`,qr=`${Ur}
override down: bool;
const RADIUS = 6i;
const WEIGHTS = array<f32, 13>(${Qr(6,2).join(`, `)});
@group(0) @binding(0) var<storage, read> source: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> result: array<vec2f>;
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= count()) { return; }
  let at = vec2i(vec2u(id.x % width, id.x / width));
  let step = select(vec2i(1, 0), vec2i(0, 1), down);
  var weights = WEIGHTS;
  var total = vec2f(0);
  for (var j = -RADIUS; j <= RADIUS; j++) {
    let q = at + j * step;
    if (all(q >= vec2i(0)) && all(q < vec2i(vec2u(width, height)))) { total += weights[j + RADIUS] * source[u32(q.y) * width + u32(q.x)]; }
  }
  result[id.x] = total;
}`,Jr=`${Ur}
@group(0) @binding(0) var<storage, read> disparity: array<f32>;
@group(0) @binding(1) var<storage, read> sums: array<f32>;
@group(0) @binding(2) var<storage, read> blurred: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> pattern: array<vec2f>;
@group(0) @binding(4) var<storage, read_write> result: array<f32>;
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  let n = count();
  if (i >= n) { return; }
  let seen = pattern[i].y;
  let estimate = blurred[i].x / max(blurred[i].y, 1e-6) * (seen / (seen + 40)); // near 0 while few frames are in
  let d = disparity[i];
  let s0 = sums[i]; let sx = sums[n + i]; let sy = sums[2 * n + i];
  let sxx = sums[3 * n + i]; let sxy = sums[4 * n + i]; let syy = sums[5 * n + i];
  let t0 = sums[6 * n + i]; let tx = sums[7 * n + i]; let ty = sums[8 * n + i];
  let c00 = sxx * syy - sxy * sxy;
  let c01 = sx * syy - sxy * sy;
  let c02 = sx * sxy - sxx * sy;
  let whole = s0 * c00 - sx * c01 + sy * c02;
  let ok = s0 > 0.8 * 625 && abs(whole) > 1e-9;
  let det = select(1, whole, ok);
  let a0 = (t0 * c00 - sx * (tx * syy - sxy * ty) + sy * (tx * sxy - sxx * ty)) / det;
  let a1 = (s0 * (tx * syy - sxy * ty) - t0 * c01 + sy * (sx * ty - tx * sy)) / det;
  let a2 = (s0 * (sxx * ty - tx * sxy) - sx * (sx * ty - tx * sy) + t0 * c02) / det;
  let p = place(i);
  let residual = d - (a0 + a1 * p.x + a2 * p.y);
  if (ok && d > 0 && abs(residual) < 0.3) { pattern[i] += vec2f(residual, 1); }
  result[i] = select(d, d - estimate, d > 0);
}`,Yr=`${Ur}
@group(0) @binding(0) var<storage, read> disparity: array<f32>;
@group(0) @binding(1) var<storage, read_write> kept: array<f32>;
@group(0) @binding(2) var<storage, read_write> reference: array<f32>;
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= count()) { return; }
  let at = vec2i(vec2u(i % width, i / width));
  let d = disparity[i];
  var sorted: array<f32, 9>;
  var found = 0;
  var alike = 0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let q = at + vec2i(dx, dy);
      if (any(q < vec2i(0)) || any(q >= vec2i(vec2u(width, height)))) { continue; }
      let v = disparity[u32(q.y) * width + u32(q.x)];
      if (v <= 0) { continue; }
      var k = found;
      while (k > 0 && sorted[max(k, 1) - 1] > v) { sorted[k] = sorted[k - 1]; k--; }
      sorted[k] = v;
      found++;
      if (abs(v - d) < 0.6) { alike++; }
    }
  }
  let median = select(0, sorted[(max(found, 1) - 1) / 2], found > 0);
  let ok = d > 0 && found > 0 && abs(d - median) < 0.5 && alike >= 4;
  kept[i] = select(0, d, ok);
  reference[i] = select(median, d, ok);
}`,Xr=`${Ur}
override factor: f32;
@group(0) @binding(0) var<storage, read> kept: array<f32>;
@group(0) @binding(1) var<storage, read> reference: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<u32>;
const RADIUS = 2i;
const GATE = 0.6;
const SUPPORT = 11.25; // of the 25 pixels
const FILL_SUPPORT = 15f;

fn cleaned_mm(i: u32) -> u32 {
  let at = vec2i(vec2u(i % width, i / width));
  let here = reference[i];
  var s = 0f; var sx = 0f; var sy = 0f; var sxx = 0f; var syy = 0f; var sxy = 0f; var sd = 0f; var sxd = 0f; var syd = 0f;
  var sides = vec4u(0); // left, right, up, down
  var alone = true; // no neighbour lies on another surface
  for (var dy = -RADIUS; dy <= RADIUS; dy++) {
    for (var dx = -RADIUS; dx <= RADIUS; dx++) {
      let q = at + vec2i(dx, dy);
      if (any(q < vec2i(0)) || any(q >= vec2i(vec2u(width, height)))) { continue; }
      let v = kept[u32(q.y) * width + u32(q.x)];
      if (v <= 0) { continue; }
      let reach = 1 + 0.35 * f32(max(abs(dx), abs(dy)));
      if (abs(v - here) < GATE * reach) {
        let x = f32(dx);
        let y = f32(dy);
        s += 1; sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y;
        sd += v; sxd += v * x; syd += v * y;
        sides += select(vec4u(0), vec4u(1), vec4i(-dx, dx, -dy, dy) > vec4i(0));
      } else { alone = false; }
    }
  }
  let det = s * (sxx * syy - sxy * sxy) - sx * (sx * syy - sxy * sy) + sy * (sx * sxy - sxx * sy);
  let num = sd * (sxx * syy - sxy * sxy) - sx * (sxd * syy - sxy * syd) + sy * (sxd * sxy - sxx * syd);
  let enough = s >= SUPPORT && abs(det) > 1e-6;
  let plane = select(0, num / select(1, det, enough), enough);
  var value = 0f;
  if (kept[i] > 0) {
    if (enough && abs(plane - here) < GATE) { value = plane; }
    else if (s >= 3) { value = sd / s; }
    else { value = kept[i]; }
  } else if (enough && s >= FILL_SUPPORT && all(sides >= vec4u(2)) && alone && here > 0) { value = plane; }
  if (value <= 0) { return 0; }
  return u32(clamp(round(factor / max(value, 1e-6)), 0, 65535));
}

@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (2 * id.x >= count()) { return; }
  result[id.x] = cleaned_mm(2 * id.x) | (cleaned_mm(2 * id.x + 1) << 16);
}`;function Zr(e,{width:t,height:n,fx:r}){let i=t*n,a=r*Vr,o={width:t,height:n},s=(t,n=1)=>e.buffer(t,4*n*i),c=s(`disparity`),l=s(`disparity without pattern`),u=s(`kept`),d=s(`reference`),f=s(`pattern`,2),p=s(`pattern estimate`,2),m=s(`blurred pattern`,2),h=s(`plane sums`,9),g=s(`plane row sums`,9),_=e.kernel(`disparity`,Wr,{...o,factor:a}),v=e.kernel(`pattern inputs`,Gr,o),[y,b]=[0,1].map(t=>e.kernel(`box sums`,Kr,{...o,down:t})),[x,S]=[0,1].map(t=>e.kernel(`pattern blur`,qr,{...o,down:t})),C=e.kernel(`pattern`,Jr,o),w=e.kernel(`flying pixels`,Yr,o),T=e.kernel(`plane fit`,Xr,{...o,factor:a}),E=[Math.ceil(i/256)],D=(e,t)=>[Math.ceil(9*e*Math.ceil(t/Hr)/256)];return{clean(r,a){e.submit(e=>{e(_,[r,c],E),e(v,[c,f,h,p],E),e(y,[h,g],D(n,t)),e(b,[g,h],D(t,n)),e(x,[p,m],E),e(S,[m,p],E),e(C,[c,h,p,f,l],E),e(w,[l,u,d],E),e(T,[u,d,a],[Math.ceil(i/512)])})}}}function Qr(e,t){let n=Array.from({length:2*e+1},(n,r)=>Math.exp(-((r-e)**2)/(2*t**2))),r=n.reduce((e,t)=>e+t);return n.map(e=>e/r)}var $r=()=>crypto.randomUUID();function ei(e){let t=new Map,n=new Set,r=new Set,i=e=>e.into?i(e.into):e;function a(t,n){let r=e(()=>i(a).data),a={data:n,exists:!0,into:null,absorbed:[],listeners:new Set,handle:Object.defineProperties({},{...Object.getOwnPropertyDescriptors(r),...Object.getOwnPropertyDescriptors({id:t,get exists(){return i(a).exists},onChange(e){return a.listeners.add(e),()=>{a.listeners.delete(e)}},toJSON:()=>({...structuredClone(i(a).data),id:t})})})};return a}function o(e){for(let t of[...e.listeners])t();e.absorbed.forEach(o)}function s(e,s=new Map){let c={added:[],updated:[],removed:[]},l=new Set;for(let[r,i]of e){let e=t.get(r);e?(e.data=i,e.exists=!0,e.into?.absorbed.splice(e.into.absorbed.indexOf(e),1),e.into=null):t.set(r,e=a(r,i)),c[n.has(e)?`updated`:`added`].push(e.handle),n.add(e),l.add(e)}for(let[e,r]of s){let a=t.get(e);a&&n.delete(a)&&(a.exists=!1,a.into=typeof r==`string`?null:t.get(r.into)??null,c.removed.push({id:e,reason:a.into?`merged`:r===`gone`?`gone`:`withdrawn`}),a.into&&a.into.absorbed.push(a),l.add(i(a)))}if(l.size){for(let e of[...r])e(c);l.forEach(o)}}return{all:{get(e){let n=t.get(e),r=n&&i(n);return r?.exists?r.handle:void 0},values:()=>[...n].map(({handle:e})=>e),get size(){return n.size}},subscribe(e){return r.add(e),n.size&&e({added:[...n].map(({handle:e})=>e),updated:[],removed:[]}),()=>{r.delete(e)}},change:s,clear(){s(new Map,new Map([...n].map(({handle:e})=>[e.id,`withdrawn`]))),t.clear()}}}var ti=Promise.resolve();function ni(e){let t=ti.then(e);return ti=t.catch(()=>{}),t}async function ri(e,t,n={}){let r=await ni(()=>he.create(t,{executionProviders:[{name:`webgpu`,device:e.device}],enableGraphCapture:!0,preferredOutputLocation:`gpu-buffer`,logSeverityLevel:3})),i=r.inputMetadata.map(r=>{if(!r.isTensor||r.type!==`float32`||r.shape.some(e=>typeof e!=`number`))throw Error(`${t}: ${r.name} is not a float32 tensor of a fixed shape`);let i=r.shape;return{name:r.name,dims:i,buffer:n[r.name]??e.buffer(r.name,4*i.reduce((e,t)=>e*t))}}),a=()=>ni(()=>r.run(Object.fromEntries(i.map(({name:e,dims:t,buffer:n})=>[e,se.fromGpuBuffer(n,{dataType:`float32`,dims:t})])))),o=await a();return{inputs:Object.fromEntries(i.map(({name:e,buffer:t})=>[e,t])),outputs:Object.fromEntries(Object.entries(o).map(([e,{gpuBuffer:t}])=>[e,t])),async run(){await a()}}}var ii=4,ai=256,oi=768,si=127,ci=`
struct Square { left: i32, top: i32, side: i32, width: i32, nth: i32 }
@group(0) @binding(0) var picture: texture_2d<f32>;
@group(0) @binding(1) var<storage, read> mask: array<u32>;
@group(0) @binding(2) var<storage, read> square: Square;
@group(0) @binding(3) var<storage, read_write> crop: array<f32>;
fn color(x: i32, y: i32) -> vec3f {
  let p = vec2i(x + square.left, y + square.top);
  if (any(p < vec2i(0)) || any(p >= vec2i(textureDimensions(picture)))) { return vec3f(${si}); }
  let i = p.y * square.width + p.x;
  if (((mask[i >> 5] >> (u32(i) & 31)) & 1) == 0) { return vec3f(${si}); }
  return round(255 * textureLoad(picture, p, 0).rgb);
}
fn cubic(t: f32) -> vec4f {
  let a = -0.75;
  let u = 1 - t;
  let far = vec2f(t + 1, u + 1);
  let near = vec2f(t, u);
  let outer = ((a * far - 5 * a) * far + 8 * a) * far - 4 * a;
  let inner = ((a + 2) * near - (a + 3)) * near * near + 1;
  return vec4f(outer.x, inner.x, inner.y, outer.y);
}
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  let scale = f32(square.side) / ${ai};
  var sum = vec3f(0);
  if (square.side > ${ai}) {
    let low = vec2f(id.xy) * scale;
    let high = low + scale;
    for (var y = i32(low.y + 1e-3); y < min(square.side, i32(ceil(high.y - 1e-3))); y++) {
      for (var x = i32(low.x + 1e-3); x < min(square.side, i32(ceil(high.x - 1e-3))); x++) {
        let at = vec2f(f32(x), f32(y));
        let part = min(high, at + 1) - max(low, at);
        sum += part.x * part.y * color(x, y);
      }
    }
    sum /= scale * scale;
  } else {
    let at = (vec2f(id.xy) + 0.5) * scale - 0.5;
    let first = vec2i(floor(at));
    let across = cubic(at.x - f32(first.x));
    let down = cubic(at.y - f32(first.y));
    for (var j = 0; j < 4; j++) {
      var line = vec3f(0);
      for (var i = 0; i < 4; i++) { line += across[i] * color(clamp(first.x + i - 1, 0, square.side - 1), clamp(first.y + j - 1, 0, square.side - 1)); }
      sum += down[j] * line;
    }
  }
  let value = clamp(round(sum), vec3f(0), vec3f(255)) / 127.5 - 1;
  for (var c = 0u; c < 3; c++) { crop[(u32(square.nth) * 3 + c) * ${ai*ai} + id.y * ${ai} + id.x] = value[c]; }
}`;async function li(e,t){let n=await ri(e,`${t}looks.onnx`),r=e.kernel(`masked crop`,ci);return{async describe(t,i){let{width:a}=t,o=[],s=[];for(let[c,l]of i.entries()){let u=a,d=1/0,f=0,p=0;l.forEach((e,t)=>{if(!e)return;let n=32*(t%(a/32)),r=Math.floor(t/(a/32));u=Math.min(u,n+31-Math.clz32(e&-e)),f=Math.max(f,n+32-Math.clz32(e)),d=Math.min(d,r),p=Math.max(p,r+1)});let m=Math.max(f-u,p-d)*1.16,h=(e,t)=>Math.floor(e+(t-e)/2-m/2),g=e.buffer(`mask`,l),_=e.buffer(`square`,new Int32Array([h(u,f),h(d,p),Math.ceil(m),a,c%ii]));e.submit(e=>e(r,[t,g,_,n.inputs.crop],[ai/16,ai/16])),s.push(g,_),(c+1)%ii&&c+1<i.length||(await n.run(),o.push(e.submit(()=>{},[{buffer:n.outputs.vector,bytes:4*oi*(c%ii+1)}])))}let c=await Promise.all(o);for(let e of s)e.destroy();return c.flatMap(([e])=>Array.from({length:e.byteLength/(4*oi)},(t,n)=>new Float32Array(e,4*oi*n,oi)))}}}function ui(e,t,n){let r=Array.from({length:t},(e,t)=>n(t)),i=Math.max(...r.map(([,e])=>e.length));return{taps:i,first:r.map(([e])=>e),weights:r.flatMap(([,e])=>[...e,...Array(i-e.length).fill(0)])}}var di=(e,t)=>ui(e,t,n=>{let r=e/t,i=n*r,a=Math.min(i+r,e),o=Math.floor(i+.001),s=Array.from({length:Math.ceil(a-.001)-o},(e,t)=>Math.min(a,o+t+1)-Math.max(i,o+t)),c=s.reduce((e,t)=>e+t);return[o,s.map(e=>e/c)]});function fi(e,t){let n=e/t,r=Math.max(n,1),i=ui(e,t,t=>{let i=(t+.5)*n,a=Math.max(0,Math.trunc(i-r+.5)),o=Math.min(e,Math.trunc(i+r+.5)),s=Array.from({length:o-a},(e,t)=>Math.max(0,1-Math.abs((a+t-i+.5)/r))),c=s.reduce((e,t)=>e+t);return[a,s.map(e=>e/c)]}),a=Math.max(...i.weights),o=0;for(;o<22&&Math.trunc(.5+a*2**(o+1))<2**15;)o++;return{...i,weights:i.weights.map(e=>Math.trunc(e*2**o+.5)/2**o)}}var pi=(e,t,[n,r],i)=>`
@group(0) @binding(0) var picture: texture_2d<f32>;
/** For each column, then each row: the first input pixel, then the weights. */
@group(0) @binding(1) var<storage, read> sides: array<f32>;
@group(0) @binding(2) var<storage, read_write> image: array<f32>;
const SIZE = vec2u(${n}, ${r});
const MEAN = vec3f(0.485, 0.456, 0.406);
const SPREAD = vec3f(0.229, 0.224, 0.225);
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= SIZE)) { return; }
  let column = id.x * ${e.taps+1};
  let row = ${n*(e.taps+1)} + id.y * ${t.taps+1};
  var sum = vec3f(0);
  for (var j = 0u; j < ${t.taps}; j++) {
    let down = sides[row + 1 + j];
    if (down == 0) { continue; }
    var line = vec3f(0);
    for (var i = 0u; i < ${e.taps}; i++) {
      let across = sides[column + 1 + i];
      if (across == 0) { continue; }
      line += across * round(255 * textureLoad(picture, vec2u(u32(sides[column]) + i, u32(sides[row]) + j), 0).rgb);
    }
    sum += down * ${i?`floor(line + 0.5)`:`line`};
  }
  let color = (clamp(${i?`floor(sum + 0.5)`:`round(sum)`}, vec3f(0), vec3f(255)) / 255 - MEAN) / SPREAD;
  let at = id.y * SIZE.x + id.x;
  for (var c = 0u; c < 3; c++) { image[c * SIZE.x * SIZE.y + at] = color[c]; }
}`;function mi(e,t,n,r,i){let[a,o]=[0,1].map(e=>i===`area`?di(n[e],r[e]):fi(n[e],r[e])),s=({first:e,weights:t,taps:n})=>e.flatMap((e,r)=>[e,...t.slice(n*r,n*(r+1))]);return{kernel:e.kernel(t,pi(a,o,[...r],i!==`area`)),sides:e.buffer(t,new Float32Array([...s(a),...s(o)])),groups:[Math.ceil(r[0]/16),Math.ceil(r[1]/16)]}}var hi=.25,gi=1500,_i=.8,vi=32,yi=12,bi=8,xi=4,Si=3,Ci=.03,wi=14,Ti=256;function Ei(e,t){let n=e.filter(({prompt:e,score:t})=>e===`window`&&t>hi).map(({mask:e})=>e).sort((e,n)=>t(n,n)-t(e,e)),r=[];for(let e of n){let n=t(e,e);n>=gi&&r.every(r=>t(e,r)<_i*n)&&r.push(e)}return r}var Di=`struct Line { at: i32, first: i32, last: i32 }`,Oi=e=>`${Di}
struct Found { left: ${e}, top: ${e}, right: ${e}, bottom: ${e}, lines: array<Line, 64>, inside: array<u32, ${yi**2}> }`,ki=340,Ai=(e,t)=>`${Oi(`atomic<i32>`)}
@group(0) @binding(0) var<storage, read> bits: array<u32>;
@group(0) @binding(1) var<storage, read> wanted: array<u32>;
@group(0) @binding(2) var<storage, read_write> found: array<Found>;
@compute @workgroup_size(${Ti}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${t}) { return; }
  var word = bits[wanted[id.y] * ${t} + id.x];
  while (word != 0) { // a run of a row at a time
    let start = firstTrailingBit(word);
    let pixel = id.x * 32 + start;
    let ends = countTrailingZeros(~(word >> start));
    let run = min(ends, ${e} - pixel % ${e});
    let x = i32(pixel % ${e});
    let y = i32(pixel / ${e});
    atomicMin(&found[id.y].left, x);
    atomicMax(&found[id.y].right, x + i32(run) - 1);
    atomicMin(&found[id.y].top, y);
    atomicMax(&found[id.y].bottom, y);
    if (start + run >= 32) { break; }
    word &= 0xffffffffu << (start + run);
  }
}`,ji=(e,t)=>`${Oi(`i32`)}
@group(0) @binding(0) var<storage, read> bits: array<u32>;
@group(0) @binding(1) var<storage, read> wanted: array<u32>;
@group(0) @binding(2) var<storage, read_write> found: array<Found>;
fn covers(mask: u32, x: i32, y: i32) -> bool {
  let pixel = u32(y * ${e} + x);
  return ((bits[wanted[mask] * ${t} + pixel / 32] >> (pixel % 32)) & 1) == 1;
}
fn between(low: i32, high: i32, k: i32, parts: i32) -> f32 { return f32(low) + f32((high - low) * k) / f32(parts); }
@compute @workgroup_size(${Ti}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let low = vec2i(found[id.y].left, found[id.y].top);
  let high = vec2i(found[id.y].right, found[id.y].bottom);
  var k = i32(id.x);
  if (k < 64) {
    let down = k / ${vi}; // 0 for a row, 1 for a column
    let at = i32(round(between(low[1 - down], high[1 - down], k % ${vi} + 1, 33)));
    var line = Line(at, 0, -1);
    for (var s = low[down]; s <= high[down]; s++) {
      if (!covers(id.y, select(s, at, down == 1), select(at, s, down == 1))) { continue; }
      if (line.last < 0) { line.first = s; }
      line.last = s;
    }
    found[id.y].lines[k] = line;
    return;
  }
  k -= 64;
  if (k >= ${yi**2}) { return; }
  let x = i32(between(low.x, high.x, k % ${yi} + 1, 13));
  let y = i32(between(low.y, high.y, k / ${yi} + 1, 13));
  found[id.y].inside[k] = select(0u, u32(y * ${e} + x) + 1, covers(id.y, x, y));
}`;async function Mi(e,t,n,{width:r,height:i},a){if(!a.length)return[];let o=new Int32Array(ki*a.length);a.forEach((e,t)=>{o.set([r,i,-1,-1],ki*t)});let s=e.buffer(`window masks`,new Uint32Array(a)),c=e.buffer(`window edges`,o),[l]=await e.submit(i=>{i(e.kernel(`window: box`,Ai(r,n)),[t,s,c],[Math.ceil(n/Ti),a.length]),i(e.kernel(`window: trace`,ji(r,n)),[t,s,c],[Math.ceil(208/Ti),a.length])},[c]);for(let e of[s,c])e.destroy();return a.map((e,t)=>{let n=new Int32Array(l,4*ki*t,ki),[i,a,o,s]=n,c=Array.from({length:64},(e,t)=>{let[r,i,a]=n.subarray(4+3*t,7+3*t);return{at:r,first:i,last:a}}),u=e=>e.filter(({at:t,last:n},r)=>n>=0&&(!r||e[r-1].at!==t));return{box:[i,a,o,s],across:u(c.slice(0,vi)),down:u(c.slice(vi)),inside:[...n.subarray(196)].filter(e=>e>0).map(e=>[(e-1)%r,Math.floor((e-1)/r)])}})}var Ni=`struct Cameras { color_from_depth: mat3x3f, offset: vec3f, depth_lens: vec4f, color_lens: vec4f, depth_size: vec2i, color_size: vec2i, cells: vec2i }`,Pi=0xffffffff,Fi=1e5,Ii=`
@group(0) @binding(0) var<storage, read_write> all: array<u32>;
@compute @workgroup_size(${Ti}) fn main(@builtin(global_invocation_id) id: vec3u) { if (id.x < arrayLength(&all)) { all[id.x] = ${Pi}; } }`,Li=`${Ni}
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> depth: array<u32>;
@group(0) @binding(2) var<storage, read_write> nearest: array<atomic<u32>>;
${Lr(`depth`)}
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  let p = vec2i(id.xy) * ${xi} + ${xi/2};
  if (any(p >= cameras.depth_size)) { return; }
  let z = f32(depth_mm(u32(p.y * cameras.depth_size.x + p.x))) * 0.001;
  if (z <= 0) { return; }
  let point = cameras.color_from_depth * vec3f((vec2f(p) - cameras.depth_lens.zw) / cameras.depth_lens.xy * z, z) + cameras.offset;
  if (point.z <= 0.1) { return; }
  let at = vec2i(floor((point.xy / point.z * cameras.color_lens.xy + cameras.color_lens.zw) / ${bi}));
  if (any(at < vec2i(0)) || any(at >= cameras.cells)) { return; }
  atomicMin(&nearest[at.y * cameras.cells.x + at.x], u32(point.z * ${Fi} + 0.5));
}`,Ri=`
@group(0) @binding(0) var<storage, read> cells: array<u32>;
@group(0) @binding(1) var<storage, read> nearest: array<u32>;
@group(0) @binding(2) var<storage, read_write> depths: array<u32>;
@compute @workgroup_size(${Ti}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&depths)) { return; }
  let cell = cells[id.x];
  depths[id.x] = ${Pi};
  if (cell != ${Pi}) { depths[id.x] = nearest[cell]; }
}`;function zi(e){let t=e.kernel(`window: clear`,Ii),n=e.kernel(`window: nearest depth`,Li),r=e.kernel(`window: look up`,Ri);return({color:i,depth:a,depthToColor:{rotation:o,translation:s}})=>{let c=Math.ceil(i.width/bi),l=Math.ceil(i.height/bi),u=new Float32Array(32);u.set([...fr(o),...s,0,a.fx,a.fy,a.cx,a.cy,i.fx,i.fy,i.cx,i.cy]),new Int32Array(u.buffer).set([a.width,a.height,i.width,i.height,c,l],24);let d=e.buffer(`window cameras`,u),f=e.buffer(`nearest depth`,4*c*l),p=(e,t)=>[(e+.5-i.cx)/i.fx,(t+.5-i.cy)/i.fy,1],m=(e,t)=>e>=0&&t>=0&&e<i.width&&t<i.height?Math.floor(Math.floor(t)/bi)*c+Math.floor(Math.floor(e)/bi):Pi;return o=>{let s=o.map(({box:[e,t,n,r],across:a,down:o,inside:s})=>{let c=(a,o,s)=>{let c=(o?1:-1)*Math.max(wi,Ci*(s?r-t:n-e)),l=s?i.height:i.width;return a.map(e=>{let t=o?e.last:e.first,n=t=>s?[e.at,t]:[t,e.at];return{edge:n(t),beside:n(t+c),ends:t>=Si&&t<l-Si}})};return{sides:[c(a,!1,!1),c(a,!0,!1),c(o,!0,!0),c(o,!1,!0)],inside:s}}),u=new Uint32Array(s.flatMap(({sides:e,inside:t})=>[...e.flat().map(({beside:e})=>m(...e)),...t.map(e=>m(...e))])),h=e.buffer(`window cells`,u),g=e.buffer(`window depths`,4*u.length);return{depths:g,look(e,i){e(t,[f],[Math.ceil(c*l/Ti)]),e(n,[d,i,f],[Math.ceil(a.width/xi/16),Math.ceil(a.height/xi/16)]),e(r,[h,f,g],[Math.ceil(u.length/Ti)])},read(e){for(let e of[h,g])e.destroy();let t=new Uint32Array(e),n=0,r=([e,r])=>{let i=t[n++],[a,o]=p(e,r);return i===Pi?null:[a*i/Fi,o*i/Fi,i/Fi]};return s.map(({sides:e,inside:t})=>{let n=e.map(e=>e.map(({edge:e,beside:t,ends:n})=>({ray:p(...e),beside:r(t),ends:n}))),i=t.map(r).filter(e=>e!==null);return{sides:n,inside:i,holes:t.length?1-i.length/t.length:1}})}}}}}var Bi={floor:1,wall:2,ceiling:4,stairs:8,door:16,window:32,cabinet:64,railing:128},Vi=[`floor`,`wall`,`ceiling`,`railing`],Hi={...Bi,curtain:Bi.window,refrigerator:Bi.cabinet},Ui=.3,Wi=.25,Gi=[`countertop`,`table`],Ki=.5,qi=.3,Ji=.5,Yi=(e,t)=>e===`stairs`&&t<=Ui?0:Hi[e]??0,Xi=(e,t)=>!Vi.includes(e)&&t>qi;function Zi(e,t,n,r,i){let a=i.flatMap((r,i)=>r.flatMap(({prompt:r,score:a})=>r===e?a>t?[{mask:i,score:a,is:1}]:[]:Gi.includes(r)?[{mask:i,score:a/n,is:0}]:[])).sort((e,t)=>t.score-e.score||e.is-t.is),o=i.map(()=>0);return a.forEach(({mask:e,is:t},n)=>{o[e]=Math.max(o[e],r-1-2*n+t)}),o}var Qi=e=>Zi(`floor`,Wi,Ki,255,e),$i=e=>Zi(`railing`,0,1,127,e),ea=[832,468],ta=[1024,1024],na=256,ra=8190,ia=900,Z=16,aa=256,oa=`
@group(0) @binding(0) var<storage, read> scores: array<f32>;
@group(0) @binding(1) var<storage, read> places: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> chosen: array<vec4f>;
@compute @workgroup_size(${aa}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${ra}) { return; }
  let mine = scores[id.x];
  var rank = 0u;
  for (var i = 0u; i < ${ra}; i++) { rank += u32(scores[i] > mine || (scores[i] == mine && i < id.x)); }
  if (rank < ${ia}) { chosen[rank] = places[id.x]; }
}`,Q=(e,t,n)=>`
struct Pair { box: u32, prompt: u32, logit: f32 }
struct Pairs { count: atomic<u32>, all: array<Pair> }
@group(0) @binding(0) var<storage, read> logits: array<f32>;
@group(0) @binding(1) var<storage, read_write> pairs: Pairs;
const PROMPTS = array<vec2u, ${e.length}>(${e.map(([e,t])=>`vec2u(${e}, ${t})`).join(`, `)});
@compute @workgroup_size(${e.length}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) prompt: u32) {
  var prompts = PROMPTS;
  let span = prompts[prompt];
  var best = logits[group.x * ${t} + span.x];
  for (var t = span.x + 1; t < span.y; t++) { best = max(best, logits[group.x * ${t} + t]); }
  if (best > ${Math.log(n/(1-n))}) { pairs.all[atomicAdd(&pairs.count, 1)] = Pair(group.x, prompt, best); }
}`,sa=(e,t,n,r,i)=>`
const W = ${e}u;
const H = ${t}u;
const PIXELS = W * H;
/** Of a pixel in a mask, another one of the same piece, or itself; else -1. Numbers run through the whole chunk. */
@group(0) @binding(0) var<storage, read_write> labels: array<atomic<i32>>;
${r}
fn root(from_: i32) -> i32 {
  var a = from_;
  loop {
    let next = atomicLoad(&labels[a]);
    if (next == a) { return a; }
    a = next;
  }
}
fn unite(one: u32, other: u32) {
  var a = i32(one);
  var b = i32(other);
  loop {
    a = root(a);
    b = root(b);
    if (a == b) { return; }
    let low = min(a, b); // the later root goes under the earlier one
    a = max(a, b);
    b = low;
    let old = atomicMin(&labels[a], b);
    if (old == a) { return; }
    a = old; // another thread was first: join that one too
  }
}
const THRESHOLD = f32(${n.mask_threshold});
const SHARE = f32(${n.largest_piece});
@compute @workgroup_size(${aa}) fn main(@builtin(global_invocation_id) id: vec3u) { ${i} }`,$=`struct Totals { all: atomic<u32>, largest: atomic<u32> }`,ca=`if (id.x >= PIXELS) { return; }
  let i = id.y * PIXELS + id.x;`,la=(e,t,n)=>{let r=(r,i)=>sa(e,t,n,r,i);return{start:r(`@group(0) @binding(1) var<storage, read> logits: array<f32>;
@group(0) @binding(2) var<storage, read_write> areas: array<u32>;
fn logit(mask: u32, x: u32, y: u32) -> f32 { return logits[(mask * ${na} + y) * ${na} + x]; }
fn inside(mask: u32, x: u32, y: u32) -> bool {
  let at = clamp((vec2f(vec2u(x, y)) + 0.5) * ${na} / vec2f(vec2u(W, H)) - 0.5, vec2f(0), vec2f(255));
  let low = vec2u(at);
  let high = min(low + 1, vec2u(255));
  let part = at - vec2f(low);
  return mix(mix(logit(mask, low.x, low.y), logit(mask, high.x, low.y), part.x),
    mix(logit(mask, low.x, high.y), logit(mask, high.x, high.y), part.x), part.y) > THRESHOLD;
}`,`${ca}
  let x = id.x % W;
  let y = id.x / W;
  areas[i] = 0;
  var label = -1;
  if (inside(id.y, x, y)) { label = i32(i) - select(0, 1, x > 0 && inside(id.y, x - 1, y)); }
  atomicStore(&labels[i], label);`),flatten:r(``,`${ca}
  if (atomicLoad(&labels[i]) >= 0) { atomicStore(&labels[i], root(i32(i))); }`),join:r(`fn is_in(i: u32) -> bool { return atomicLoad(&labels[i]) >= 0; }`,`${ca}
  let x = id.x % W;
  if (id.x < W || !is_in(i)) { return; }
  if (is_in(i - W)) {
    if (x == 0 || !(is_in(i - 1) && is_in(i - W - 1))) { unite(i, i - W); } // else the pixel to the left does it
    return;
  }
  if (x > 0 && is_in(i - W - 1)) { unite(i, i - W - 1); }
  if (x < W - 1 && is_in(i - W + 1)) { unite(i, i - W + 1); }`),count:r(`${$}
@group(0) @binding(1) var<storage, read_write> areas: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> totals: array<Totals>;`,`${ca}
  let label = atomicLoad(&labels[i]);
  if (label >= 0) {
    atomicAdd(&areas[label], 1);
    atomicAdd(&totals[id.y].all, 1);
  }`),room:r(`struct Totals { all: u32, largest: u32 }
@group(0) @binding(1) var<storage, read> totals: array<Totals>;
@group(0) @binding(2) var<storage, read> added: array<u32>;
@group(0) @binding(3) var<storage, read_write> room: array<u32>;
@group(0) @binding(4) var<storage, read_write> claims: array<u32>; // the highest floor claim at each pixel, laid out as the room picture
@group(0) @binding(5) var<storage, read_write> marks: array<u32>; // the highest railing claim, and whether it is cut out << 7`,`if (id.x >= arrayLength(&room)) { return; }
  var word = 0u;
  var claimed = unpack4xU8(claims[id.x]);
  var marked = unpack4xU8(marks[id.x]);
  for (var mask = 0u; mask < ${Z}; mask++) {
    if (added[mask] == 0) { continue; }
    let value = added[mask] & 255;
    let claim = (added[mask] >> 8) & 255;
    let railing = (added[mask] >> 16) & 127;
    let cut = (added[mask] >> 16) & select(0u, 128u, f32(totals[mask].all) < ${Ji*e*t});
    for (var k = 0u; k < 4; k++) {
      let pixel = id.x * 4 + k;
      if (pixel < PIXELS && atomicLoad(&labels[mask * PIXELS + pixel]) >= 0) {
        word |= value << (8 * k);
        claimed[k] = max(claimed[k], claim);
        marked[k] = max(marked[k] & 127, railing) | (marked[k] & 128) | cut;
      }
    }
  }
  room[id.x] |= word;
  claims[id.x] = pack4xU8(claimed);
  marks[id.x] = pack4xU8(marked);`),cut:`
@group(0) @binding(0) var<storage, read_write> room: array<u32>;
@group(0) @binding(1) var<storage, read> claims: array<u32>;
@group(0) @binding(2) var<storage, read> marks: array<u32>;
@compute @workgroup_size(${aa}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&room)) { return; }
  let things = ((marks[id.x] >> 7) & 0x01010101) * ${Bi.floor|Bi.wall|Bi.ceiling};
  let raised = (~claims[id.x] & 0x01010101) * ${Bi.floor};
  let edges = (~marks[id.x] & 0x01010101) * ${Bi.railing};
  room[id.x] &= ~things & ~raised & ~edges;
}`,largest:`${$}
@group(0) @binding(0) var<storage, read> areas: array<u32>;
@group(0) @binding(1) var<storage, read_write> totals: array<Totals>;
@compute @workgroup_size(${aa}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e*t}) { return; }
  let area = areas[id.y * ${e*t} + id.x];
  if (area > 0) { atomicMax(&totals[id.y].largest, area); }
}`,pack:r(`struct Totals { all: u32, largest: u32 }
@group(0) @binding(1) var<storage, read> areas: array<u32>;
@group(0) @binding(2) var<storage, read> totals: array<Totals>;
@group(0) @binding(3) var<storage, read_write> bits: array<u32>;
@group(0) @binding(4) var<storage, read> first: u32;
const WORDS = (PIXELS + 31) / 32;`,`if (id.x >= WORDS) { return; }
  let total = totals[id.y];
  let alone = f32(total.largest) >= SHARE * f32(total.all);
  var word = 0u;
  for (var b = 0u; b < 32; b++) {
    let pixel = id.x * 32 + b;
    if (pixel >= PIXELS) { break; }
    let label = atomicLoad(&labels[id.y * PIXELS + pixel]);
    if (label >= 0 && (!alone || areas[label] == total.largest)) { word |= 1u << b; }
  }
  bits[(first + id.y) * WORDS + id.x] = word;`)}},ua=e=>`
@group(0) @binding(0) var<storage, read> bits: array<u32>;
@group(0) @binding(1) var<storage, read_write> shared_: array<atomic<u32>>;
@compute @workgroup_size(${aa}) fn main(
  @builtin(workgroup_id) pair: vec3u, @builtin(num_workgroups) n: vec3u, @builtin(local_invocation_index) thread: u32) {
  if (pair.x < pair.y) { return; }
  var count = 0u;
  for (var k = thread; k < ${e}; k += ${aa}) { count += countOneBits(bits[pair.x * ${e} + k] & bits[pair.y * ${e} + k]); }
  atomicAdd(&shared_[pair.y * n.x + pair.x], count);
}`,da=(e,t,n,r)=>`
@group(0) @binding(0) var<storage, read> bits: array<u32>;
@group(0) @binding(1) var<storage, read> wanted: array<vec2u>;
@group(0) @binding(2) var<storage, read_write> labels: array<u32>;
const ACROSS = ${Math.ceil((e-(r>>1))/r)}u;
@compute @workgroup_size(${aa}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&labels)) { return; }
  var word = 0u;
  for (var k = 0u; k < 4; k++) {
    let i = 4 * id.x + k;
    let pixel = vec2u(i % ACROSS, i / ACROSS) * ${r} + ${r>>1};
    if (pixel.y >= ${t}) { break; }
    let at = pixel.y * ${e} + pixel.x;
    for (var j = 0u; j < arrayLength(&wanted); j++) {
      if (((bits[wanted[j].x * ${n} + (at >> 5)] >> (at & 31)) & 1) != 0) { word |= wanted[j].y << (8 * k); }
    }
  }
  labels[id.x] = word;
}`;function fa(e,t){let n=Math.min(e[2],t[2])-Math.max(e[0],t[0]),r=Math.min(e[3],t[3])-Math.max(e[1],t[1]);if(n<=0||r<=0)return 0;let i=e=>(e[2]-e[0])*(e[3]-e[1]);return n*r/(i(e)+i(t)-n*r)}async function pa(e){let t=await qn(),{device:n}=t,r=await(await fetch(`${e}masks.json`)).json(),{prompts:i}=r,a=i.filter(e=>!Vi.includes(e)),o=await ri(t,`${e}boxes-encode.onnx`),{scores:s,places:c,...l}=o.outputs,u=await ri(t,`${e}boxes-decode.onnx`,l),d=await ri(t,`${e}masks-encode.onnx`),f=await ri(t,`${e}masks-decode.onnx`,d.outputs),p=t.kernel(`choose places`,oa),m=t.kernel(`boxes and prompts`,Q(r.tokens,r.tokens.at(-1)[1]+2,r.box_threshold)),h=t.buffer(`boxes and prompts`,4+12*ia*i.length);function g(e,n){let i=Math.ceil(e*n/32),a=e*n,o=la(e,n,r);return{width:e,height:n,words:i,pixels:a,forBoxes:mi(t,`picture for boxes`,[e,n],ea,`area`),forMasks:mi(t,`picture for masks`,[e,n],ta,`torchvision`),labels:t.buffer(`labels`,64*a),areas:t.buffer(`areas`,64*a),totals:t.buffer(`totals`,128),first:t.buffer(`first mask`,4),added:t.buffer(`what masks add`,64),room:t.buffer(`room picture`,4*Math.ceil(a/4)),claims:t.buffer(`floor claims`,4*Math.ceil(a/4)),marks:t.buffer(`railing claims`,4*Math.ceil(a/4)),start:t.kernel(`mask: start`,o.start),flatten:t.kernel(`mask: flatten`,o.flatten),join:t.kernel(`mask: join`,o.join),count:t.kernel(`mask: count`,o.count),largest:t.kernel(`mask: largest`,o.largest),pack:t.kernel(`mask: pack`,o.pack),addRoom:t.kernel(`mask: room`,o.room),cut:t.kernel(`room: cut`,o.cut),compare:t.kernel(`mask: shared`,ua(i)),space:0,bits:t.buffer(`mask bits`,4),shared:t.buffer(`shared pixels`,4)}}let _=null;function v({forBoxes:e,forMasks:t,labels:n,areas:r,totals:i,first:a,added:o,room:s,claims:c,marks:l,bits:u,shared:d}){for(let f of[e.sides,t.sides,n,r,i,a,o,s,c,l,u,d])f.destroy()}function y(...e){let t=n.createCommandEncoder();for(let n of e)t.clearBuffer(n);n.queue.submit([t.finish()])}async function b({forBoxes:e,width:n,height:a},l){t.submit(t=>t(e.kernel,[l,e.sides,o.inputs.image],e.groups)),await o.run(),t.submit(e=>e(p,[s,c,u.inputs.chosen],[Math.ceil(ra/aa)])),await u.run(),y(h);let[d,f]=await t.submit(e=>e(m,[u.outputs.logits,h],[ia]),[h,u.outputs.boxes]),g=new Uint32Array(d),_=new Float32Array(d),v=new Float32Array(f),b=Array.from({length:g[0]},(e,t)=>{let r=1+3*t,[i,o,s,c]=v.subarray(4*g[r],4*g[r]+4),l=[(i-s/2)*n,(o-c/2)*a,(i+s/2)*n,(o+c/2)*a];return{id:g[r],prompt:g[r+1],score:1/(1+Math.exp(-_[r+2])),box:l}}).sort((e,t)=>t.score-e.score||e.id-t.id),x=i.map(()=>[]);return b.filter(e=>{let t=x[e.prompt],n=t.every(t=>fa(e.box,t.box)<=r.nms_iou);return n&&t.push(e),n})}async function x(e,i,a,o,s){let{width:c,height:l,pixels:u,words:p,forMasks:m,labels:h,areas:g,totals:_,first:v,added:b,room:x,claims:S,marks:C}=e,w=a.length;if(w>e.space){for(let t of[e.bits,e.shared])t.destroy();e.space=Math.max(64,2*w),e.bits=t.buffer(`mask bits`,4*p*e.space),e.shared=t.buffer(`shared pixels`,4*e.space*e.space)}t.submit(e=>e(m.kernel,[i,m.sides,d.inputs.image],m.groups)),await d.run();let T=[ta[0]/c,ta[1]/l],E=new Float32Array(64),D=new Float32Array(32);for(let i=0;i<w;i+=Z){let s=Math.min(Z,w-i);for(let e=0;e<Z;e++){let[t,n,o,s]=a[Math.min(i+e,w-1)],[c,l]=[r.shrink*(o-t),r.shrink*(s-n)];E.set([(t+c)*T[0],(n+l)*T[1],(o-c)*T[0],(s-l)*T[1]],4*e),D.set([(t+o)/2*T[0],(n+s)/2*T[1]],2*e)}n.queue.writeBuffer(f.inputs.boxes,0,E),n.queue.writeBuffer(f.inputs.centres,0,D),await f.run(),n.queue.writeBuffer(v,0,new Uint32Array([i])),n.queue.writeBuffer(b,0,new Uint32Array(Z).map((e,t)=>o[i+t]??0)),y(_),t.submit(t=>{let n=[Math.ceil(u/aa),s];t(e.start,[h,f.outputs.masks,g],n),t(e.flatten,[h],n),t(e.join,[h],n),t(e.flatten,[h],n),t(e.count,[h,g,_],n),t(e.addRoom,[h,_,b,x,S,C],[Math.ceil(u/4/aa)]),t(e.largest,[g,_],n),t(e.pack,[h,g,_,e.bits,v],[Math.ceil(p/aa),s])})}if(t.submit(t=>t(e.cut,[x,S,C],[Math.ceil(u/4/aa)])),!s)return new Uint32Array;y(e.shared);let[O]=await t.submit(t=>t(e.compare,[e.bits,e.shared],[s,s]),[e.shared]);return new Uint32Array(O)}function S({width:e,height:t}){return(_?.width!==e||_.height!==t)&&(_&&v(_),_=g(e,t)),_}let C={gpu:t,prompts:a,copy(e){let t=`displayWidth`in e?[e.displayWidth,e.displayHeight]:[e.width,e.height],r=n.createTexture({label:`picture`,size:t,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});return n.queue.copyExternalImageToTexture({source:e},{texture:r},t),r},async look(e){let t=await b(S(e),e);return{things:new Set(t.filter(({prompt:e})=>e<a.length).map(({id:e})=>e)).size,all:t}},async find(e){return C.mask(e,await C.look(e))},async mask(e,{all:n,things:r}){let{width:o,height:s}=e,c=S(e);y(c.room,c.claims,c.marks);let l=n.filter(({prompt:e})=>e<a.length),u=[...new Set([...l,...n].map(({id:e})=>e))],d=u.map(e=>n.filter(t=>t.id===e).map(({prompt:e,score:t})=>({prompt:i[e],score:t}))),f=Qi(d),p=$i(d),m=d.map((e,t)=>e.reduce((e,{prompt:t,score:n})=>e|Yi(t,n)|(Xi(t,n)?1<<23:0),f[t]<<8|p[t]<<16)),h=u.length?await x(c,e,u.map(e=>n.find(t=>t.id===e).box),m,r):new Uint32Array,g=(e,t)=>h[Math.min(e,t)*r+Math.max(e,t)],_=l.map(({id:e,prompt:t,score:n,box:r})=>({prompt:i[t],score:n,box:r,mask:u.indexOf(e)})).filter(({mask:e})=>g(e,e)>0);return{detections:_,bits:c.bits,words:c.words,room:c.room,shared:g,async labels(e,n){let[r,i]=[o,s].map(e=>Math.ceil((e-(n>>1))/n)),a=4*Math.ceil(r*i/4),l=e.flatMap((e,t)=>_.filter(({prompt:t})=>e.includes(t)).map(({mask:e})=>[e,1<<t]));if(!l.length)return new Uint32Array(a/4);let u=t.buffer(`wanted masks`,new Uint32Array(l.flat())),d=t.buffer(`labels`,a),[f]=await t.submit(e=>e(t.kernel(`labels`,da(o,s,c.words,n)),[c.bits,u,d],[Math.ceil(a/4/aa)]),[d]);for(let e of[u,d])e.destroy();return new Uint32Array(f)},windows:()=>Mi(t,c.bits,c.words,{width:o,height:s},Ei(_,g))}},close(){t.close()}},w=C.copy(new ImageData(1280,720));return await C.find(w),w.destroy(),C}var ma=3,ha=10,ga=4096,_a=1<<28,va=64,ya=`
/** low, piece; high, unused */
struct Box { low: vec3i, piece: i32, high: vec3i, level: i32 }
fn bucket(cell: vec3i, level: i32, piece: i32, buckets: u32) -> u32 {
  let c = vec3u(cell);
  var h = (c.x * 73856093u) ^ (c.y * 19349663u) ^ (c.z * 83492791u);
  h = (h ^ (u32(level) * 2654435761u) ^ (u32(piece) * 2246822519u)) * 2654435761u;
  return (h ^ (h >> 15)) & (buckets - 1);
}`,ba=`${ya}
@group(0) @binding(0) var<storage, read> boxes: array<Box>;
@group(0) @binding(1) var<storage, read_write> head: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> following: array<u32>;
@compute @workgroup_size(${va}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&boxes)) { return; }
  let box = boxes[id.x];
  if (box.level < 0) { return; }
  let at = bucket(box.low >> vec3u(u32(${ma} + box.level)), box.level, box.piece, arrayLength(&head));
  following[id.x] = atomicExchange(&head[at], id.x + 1);
}`,xa=`${ya}
@group(0) @binding(0) var<storage, read> queries: array<Box>;
@group(0) @binding(1) var<storage, read> boxes: array<Box>;
@group(0) @binding(2) var<storage, read> head: array<u32>;
@group(0) @binding(3) var<storage, read> following: array<u32>;
@group(0) @binding(4) var<storage, read_write> count: atomic<u32>;
@group(0) @binding(5) var<storage, read_write> pairs: array<vec2u>;
@compute @workgroup_size(${va}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let query = queries[group.y];
  if (query.level < 0) { return; }
  let level = i32(group.x);
  let shift = vec3u(${ma} + group.x);
  let first = (query.low - ((1i << shift.x) - 1)) >> shift;
  let n = (query.high >> shift) - first + 1;
  for (var c = i32(thread); c < n.x * n.y * n.z; c += ${va}) {
    let cell = first + vec3i(c % n.x, c / n.x % n.y, c / (n.x * n.y));
    for (var k = head[bucket(cell, level, query.piece, arrayLength(&head))]; k != 0; k = following[k - 1]) {
      let box = boxes[k - 1];
      // Other cells share the bucket: only this cell's own boxes count, or a pair would be found twice.
      if (box.level != level || box.piece != query.piece || any((box.low >> shift) != cell) || any(box.low > query.high) || any(query.low > box.high)) { continue; }
      let at = atomicAdd(&count, 1);
      if (at < arrayLength(&pairs)) { pairs[at] = vec2u(group.y, k - 1); }
    }
  }
}`;function Sa(e){let t=new Int32Array(8*e.length);return e.forEach(({low:e,high:n,piece:r},i)=>{let a=Math.max(...n.map((t,n)=>t-e[n]+1)),o=e.every((e,t)=>e<=n[t]);if(o&&(a>ga||[...e,...n].some(e=>Math.abs(e)>=_a)))throw Error(`A box lies too far out or is too long for the grid`);t.set(o?[...e,r,...n,Math.max(0,Math.ceil(Math.log2(a))-ma)]:[0,0,0,r,0,0,0,-1],8*i)}),t}function Ca(e){let t=e.kernel(`put boxes in a grid`,ba),n=e.kernel(`boxes that meet`,xa),r=e.buffer(`pairs that meet`,4),i=e.buffer(`pairs`,8192);return{async pairs(a,o){if(!a.length||!o.length)return[];let s=e.buffer(`asked boxes`,Sa(a)),c=e.buffer(`boxes`,Sa(o)),l=e.buffer(`grid`,4*Math.max(512,2**Math.ceil(Math.log2(2*o.length)))),u=e.buffer(`grid lists`,4*o.length),d=0,f;for(e.submit(e=>e(t,[c,l,u],[Math.ceil(o.length/va)]));;){let[t,o]=await e.submit((e,t)=>{t.clearBuffer(r),e(n,[s,c,l,u,r,i],[ha,a.length])},[r,i]);if([d]=new Uint32Array(t),f=o,8*d<=i.size)break;i.destroy(),i=e.buffer(`pairs`,8*2**Math.ceil(Math.log2(d)))}for(let e of[s,c,l,u])e.destroy();let p=new Uint32Array(f);return Array.from({length:d},(e,t)=>[p[2*t],p[2*t+1]]).sort(([e,t],[n,r])=>e-n||t-r)}}}var wa=({depth:{width:e,fx:t,fy:n,cx:r,cy:i}})=>`
fn point_of(sample: u32) -> vec3f {
  let p = sample >> 13;
  let z = f32(sample & 8191) * 0.001;
  return vec3f((f32(p % ${e}) - ${r}) / ${t} * z, (f32(p / ${e}) - ${i}) / ${n} * z, z);
}`,Ta=new Set([`countertop`,`window`]),Ea=new Set([`cabinet`]);function Da(e){let t=[...e],n=t.filter(([e])=>!Ea.has(e));return Math.max(...(n.length?n:t).map(([,e])=>e))}var Oa=.7,ka=100,Aa=8001,ja=256,Ma=64,Na=128,Pa=(e,t,n)=>`
const W = ${e.color.width}u;
const H = ${e.color.height}u;
const DEPTH_W = ${e.depth.width}u;
const PIXELS = ${e.depth.width*e.depth.height}u;
const CHUNK = ${t}u; // words of flags for one mask: a bit for each depth pixel
const WORDS = ${n}u;`,Fa=(e,t,n)=>`${Pa(e,t,n)}
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read> masks: array<u32>;
@group(0) @binding(2) var<storage, read_write> flags: array<u32>;
@group(0) @binding(3) var<storage, read_write> counts: array<atomic<u32>>;
${Lr(`depth`)}
${Rr(e)}
fn covered(m: u32, x: u32, y: u32) -> bool { let p = y * W + x; return ((masks[m * WORDS + (p >> 5)] >> (p & 31)) & 1) != 0; }
fn inside(m: u32, p: u32, mm: u32) -> bool {
  let at = color_pixel(p, mm);
  if (at < 0) { return false; }
  let pixel = vec2u(u32(at) % W, u32(at) / W);
  if (!covered(m, pixel.x, pixel.y)) { return false; }
  for (var y = max(pixel.y, 2) - 2; y < min(H, pixel.y + 3); y++) {
    for (var x = max(pixel.x, 2) - 2; x < min(W, pixel.x + 3); x++) { if (!covered(m, x, y)) { return false; } }
  }
  return true;
}
@compute @workgroup_size(${ja}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= CHUNK) { return; }
  var found = 0u;
  for (var b = 0u; b < 32; b++) {
    let p = id.x * 32 + b;
    if (p >= PIXELS) { break; }
    let mm = depth_mm(p);
    if (mm < 100 || mm >= 8000 || !inside(id.y, p, mm)) { continue; }
    found |= 1u << b;
    atomicAdd(&counts[id.y * ${Aa} + mm], 1);
  }
  flags[id.y * CHUNK + id.x] = found;
}`,Ia=`
@group(0) @binding(0) var<storage, read> counts: array<u32>;
@group(0) @binding(1) var<storage, read_write> ranges: array<vec2f>;
@compute @workgroup_size(1) fn main(@builtin(workgroup_id) id: vec3u) {
  let first = id.x * ${Aa};
  var total = 0u;
  for (var v = 0u; v < ${Aa}; v++) { total += counts[first + v]; }
  if (total == 0) { ranges[id.x] = vec2f(0); return; }
  let low = (total - 1) / 2;
  let high = total / 2;
  var up_to = 0u;
  var middle = 0i;
  for (var v = 0u; v < ${Aa}; v++) {
    let next = up_to + counts[first + v];
    if (up_to <= low && low < next) { middle += i32(v); }
    if (up_to <= high && high < next) { middle += i32(v); }
    up_to = next;
  }
  // Outwards from the median, in half millimetres.
  var within = 0u;
  var distance = 0i;
  for (var d = 0i; d <= ${2*Aa} && within <= high; d++) {
    if (((middle + d) & 1) != 0) { continue; }
    let above = (middle + d) / 2;
    let below = (middle - d) / 2;
    let before = within;
    if (above < ${Aa}) { within += counts[first + u32(above)]; }
    if (d > 0 && middle >= d) { within += counts[first + u32(below)]; }
    if (before <= low && low < within) { distance += d; }
    if (before <= high && high < within) { distance += d; }
  }
  ranges[id.x] = vec2f(f32(middle), max(120, 3.5 * f32(distance) / 2));
}`,La=(e,t,n)=>`${Pa(e,t,n)}
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read> ranges: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> flags: array<u32>;
@group(0) @binding(3) var<storage, read_write> blocks: array<atomic<u32>>;
${Lr(`depth`)}
@compute @workgroup_size(${ja}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= CHUNK) { return; }
  let at = id.y * CHUNK + id.x;
  var found = flags[at];
  for (var b = 0u; b < 32; b++) {
    if (((found >> b) & 1) != 0 && abs(2 * f32(depth_mm(id.x * 32 + b)) - ranges[id.y].x) > ranges[id.y].y) { found &= ~(1u << b); }
  }
  flags[at] = found;
  atomicAdd(&blocks[id.y * ${Math.ceil(t/Ma)} + id.x / ${Ma}], countOneBits(found));
}`,Ra=(e,t,n)=>`${Pa(e,t,n)}
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read> flags: array<u32>;
@group(0) @binding(2) var<storage, read> blocks: array<u32>;
@group(0) @binding(3) var<storage, read> starts: array<u32>;
@group(0) @binding(4) var<storage, read_write> samples: array<u32>;
${Lr(`depth`)}
@compute @workgroup_size(${ja}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= CHUNK || starts[id.y] == 0xffffffff) { return; }
  let first = id.y * CHUNK;
  let found = flags[first + id.x];
  if (found == 0) { return; }
  var at = starts[id.y];
  let block = id.x / ${Ma};
  for (var k = 0u; k < block; k++) { at += blocks[id.y * ${Math.ceil(t/Ma)} + k]; }
  for (var k = block * ${Ma}; k < id.x; k++) { at += countOneBits(flags[first + k]); }
  for (var b = 0u; b < 32; b++) {
    if (((found >> b) & 1) == 0) { continue; }
    let p = id.x * 32 + b;
    samples[at] = (p << 13) | depth_mm(p);
    at++;
  }
}`,za=`
@group(0) @binding(0) var<storage, read> samples: array<u32>;
@group(0) @binding(1) var<storage, read> picks: array<vec2u>; // of each thing: its first sample, and one of how many
@group(0) @binding(2) var<storage, read_write> few: array<u32>;
@compute @workgroup_size(${Na}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let at = picks[id.y].x + id.x * picks[id.y].y;
  if (at < arrayLength(&samples)) { few[id.y * ${Na} + id.x] = samples[at]; }
}`,Ba=(e,t,n,r)=>`${Pa(e,t,n)}
@group(0) @binding(0) var<storage, read> masks: array<u32>;
@group(0) @binding(1) var<storage, read> wanted: array<u32>;
@group(0) @binding(2) var<storage, read_write> small: array<u32>;
@compute @workgroup_size(${ja}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${r}) { return; }
  var word = 0u;
  for (var b = 0u; b < 32; b++) {
    let cell = id.x * 32 + b;
    if (cell >= W / 8 * (H / 8)) { break; }
    var count = 0u;
    for (var row = 0u; row < 8; row++) {
      let p = (cell / (W / 8) * 8 + row) * W + cell % (W / 8) * 8;
      count += countOneBits((masks[wanted[id.y] * WORDS + (p >> 5)] >> (p & 31)) & 0xff);
    }
    if (count > 32) { word |= 1u << b; }
  }
  small[id.y * ${r} + id.x] = word;
}`;function Va(e,t){let n=[];for(let{prompt:r,score:i,mask:a}of[...e].sort((e,t)=>Number(Ea.has(e.prompt))-Number(Ea.has(t.prompt))||t.score-e.score)){if(Ta.has(r))continue;let e=e=>t(a,e)/Math.max(1,t(a,a)+t(e,e)-t(a,e)),o=n.find(t=>e(t.mask)>=Oa);o?o.prompts.has(r)||o.prompts.set(r,i):n.push({mask:a,prompts:new Map([[r,i]])})}return n}function Ha(e,t){let{device:n}=e,{color:{width:r,height:i}}=t,a=Math.ceil(r*i/32),o=Math.ceil(t.depth.width*t.depth.height/32),s=Math.ceil(r/8*(i/8)/32),c=Math.ceil(o/Ma),l=e.kernel(`samples in masks`,Fa(t,o,a)),u=e.kernel(`median depths`,Ia),d=e.kernel(`clean samples`,La(t,o,a)),f=e.kernel(`write samples`,Ra(t,o,a)),p=e.kernel(`small masks`,Ba(t,o,a,s)),m=e.kernel(`few samples`,za);if(t.depth.width*t.depth.height>2**19)throw Error(`The depth has more pixels than a sample can name`);let h=null,g=0,_=e=>{let t=t=>!!(e[t>>5]>>>(t&31)&1);for(let e=0;e<r;e++)if(t(e)||t((i-1)*r+e))return!0;for(let e=0;e<i;e++)if(t(e*r)||t(e*r+r-1))return!0;return!1};function v(t){if(h&&t<=g)return h;for(let e of Object.values(h??{}))e.destroy();return g=Math.max(16,2*t),h=Object.fromEntries(Object.entries({masks:a,flags:o,counts:Aa,ranges:2,blocks:c,starts:1,wanted:1,picks:2,few:Na}).map(([t,n])=>[t,e.buffer(t,4*n*g)]))}return{smallWords:s,async see(r,i,h,g){let y=Va(i,g),b=y.length,{masks:x,flags:S,counts:C,ranges:w,blocks:T,starts:E,wanted:D,picks:O,few:k}=v(Math.max(1,b)),A=[Math.ceil(o/ja),b];if(!b)return{things:[],samples:e.buffer(`samples`,4),small:e.buffer(`small masks`,4),masks:x,places:[]};y.forEach(({mask:e},t)=>n.queue.writeBuffer(x,4*a*t,h,a*e,a));let ee=n.createCommandEncoder();for(let e of[C,T])ee.clearBuffer(e);n.queue.submit([ee.finish()]);let[j]=await e.submit(e=>{e(l,[r,x,S,C],A),e(u,[C,w],[b]),e(d,[r,w,S,T],A)},[{buffer:T,bytes:4*c*b}]),M=new Uint32Array(j),N=new Uint32Array(b).fill(0xffffffff),P=[],F=[],te=0;y.forEach(({mask:e,prompts:t},n)=>{let r=M.subarray(c*n,c*(n+1)).reduce((e,t)=>e+t,0),i=h.slice(a*e,a*(e+1));r<ka||(N[n]=te,F.push(n),P.push({prompts:t,mask:i,clipped:_(i),first:te,count:r,points:[]}),te+=r)});let ne=e.buffer(`samples`,4*Math.max(1,te)),I=e.buffer(`small masks`,4*s*Math.max(1,F.length));if(!F.length)return{things:P,samples:ne,small:I,masks:x,places:F};n.queue.writeBuffer(E,0,N),n.queue.writeBuffer(D,0,new Uint32Array(F));let re=P.map(({count:e})=>Math.ceil(e/Na));n.queue.writeBuffer(O,0,new Uint32Array(P.flatMap(({first:e},t)=>[e,re[t]])));let[ie]=await e.submit(e=>{e(f,[r,S,T,E,ne],A),e(p,[x,D,I],[Math.ceil(s/ja),F.length]),e(m,[ne,O,k],[1,F.length])},[{buffer:k,bytes:512*F.length}]),ae=new Uint32Array(ie),{width:oe,fx:se,fy:ce,cx:le,cy:ue}=t.depth;return P.forEach((e,t)=>{e.points=[...ae.subarray(Na*t,Na*t+Math.ceil(e.count/re[t]))].map(e=>{let t=e>>>13,n=(e&8191)/1e3;return[(t%oe-le)/se*n,(Math.floor(t/oe)-ue)/ce*n,n]})}),{things:P,samples:ne,small:I,masks:x,places:F}}}}var Ua=.03,Wa=.03,Ga=.5,Ka=.6,qa=.01,Ja=.8,Ya=.7,Xa=65536,Za=Xa/2,Qa=1e3,$a=256,eo=e=>`${wa(e)}
struct Part { matrix: mat3x3f, offset: vec3f, first: u32, count: u32 }
struct Total { cells: atomic<u32> }
@group(0) @binding(0) var<storage, read> part: Part;
@group(0) @binding(1) var<storage, read> samples: array<u32>;
@group(0) @binding(2) var<storage, read_write> table: array<atomic<u32>, ${Xa}>;
@group(0) @binding(3) var<storage, read_write> total: Total;
@group(0) @binding(4) var<storage, read_write> points: array<vec4f, ${Za}>;
@compute @workgroup_size(${$a}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= part.count) { return; }
  let p = part.matrix * point_of(samples[part.first + id.x]) + part.offset;
  let cell = vec3i(floor(p / ${Ua}));
  let key = ((u32(cell.x & 2047) << 20) | (u32(cell.y & 1023) << 10) | u32(cell.z & 1023)) + 1;
  let h = key * 2654435761u;
  var slot = (h ^ (h >> 15)) & 65535;
  for (var tries = 0; tries < 64; tries++) {
    let held = atomicLoad(&table[slot]);
    if (held == key) { return; }
    if (held != 0) { slot = (slot + 1) & 65535; continue; }
    if (atomicCompareExchangeWeak(&table[slot], 0, key).exchanged) {
      let at = atomicAdd(&total.cells, 1);
      if (at < ${Za}) { points[at] = vec4f(p, 0); }
      return;
    } // else look again
  }
}`,to=`
@group(0) @binding(0) var<storage, read> mesh: array<array<vec4f, 2>>;
@group(0) @binding(1) var<storage, read_write> points: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> total: array<atomic<u32>, 3>;
@compute @workgroup_size(${$a}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= min(atomicLoad(&total[0]), arrayLength(&points))) { return; }
  let p = points[id.x].xyz;
  var least = 1e9;
  var nearest = 0u;
  for (var k = 0u; k < arrayLength(&mesh); k++) {
    let d = p - mesh[k][0].xyz;
    if (dot(d, d) < least) { least = dot(d, d); nearest = k; }
  }
  let near = least < ${Wa*Wa};
  points[id.x].w = f32(near);
  if (!near) { return; }
  atomicAdd(&total[1], 1);
  // To the plane of the nearest sample: on a table those are 2 cm apart.
  if (abs(dot(p - mesh[nearest][0].xyz, mesh[nearest][1].xyz)) < ${qa}) { atomicAdd(&total[2], 1); }
}`,no=`
@group(0) @binding(0) var<storage, read> one: array<vec4f>;
@group(0) @binding(1) var<storage, read> other: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> shared_: atomic<u32>;
@compute @workgroup_size(${$a}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&one) || one[id.x].w == 0) { return; }
  let cell = floor(one[id.x].xyz / ${Ua});
  for (var k = 0u; k < arrayLength(&other); k++) {
    if (other[k].w != 0 && all(floor(other[k].xyz / ${Ua}) == cell)) { atomicAdd(&shared_, 1); return; }
  }
}`,ro=e=>`${wa(e)}
struct Part { matrix: mat3x3f, offset: vec3f, first: u32, count: u32, from_: u32, step: f32, picks: u32 }
@group(0) @binding(0) var<storage, read> part: Part;
@group(0) @binding(1) var<storage, read> samples: array<u32>;
@group(0) @binding(2) var<storage, read_write> points: array<vec4f, ${Qa}>;
@compute @workgroup_size(${$a}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let at = u32(f32(id.x) * part.step);
  if (id.x >= part.picks || at < part.from_ || at >= part.from_ + part.count) { return; }
  points[id.x] = vec4f(part.matrix * point_of(samples[part.first + at - part.from_]) + part.offset, 0);
}`;function io(e,t){let n=e.kernel(`surface voxels`,eo(t)),r=e.kernel(`points on a mesh`,to),i=e.kernel(`shared surface`,no),a=e.kernel(`some samples`,ro(t)),o=e.buffer(`surface table`,4*Xa),s=e.buffer(`surface points`,16*Za),c=e=>Math.ceil(e/$a);async function l({seen:t,picks:n},i){let a=e.buffer(`points on it`,new Uint32Array([n,0,0])),[o]=await e.submit(e=>e(r,[i,t,a],[c(n)]),[a]);a.destroy();let[,s,l]=new Uint32Array(o);return{near:s/n,on:l/n}}async function u(t,n){if(Y(U(t.middle,n.middle))>(t.diameter+n.diameter)/2+2*Wa)return!1;let r=e.buffer(`shared`,4),[a]=await e.submit(e=>e(i,[t.surface,n.surface,r],[c(t.surface.size/16)]),[r]);r.destroy();let o=Math.min(t.diameter,n.diameter)>=Ka*Math.max(t.diameter,n.diameter),s=new Uint32Array(a)[0]>Ga*Math.max(1,t.size);if(s&&(t.diameter>=Ka*n.diameter||t.own<Ja))return!0;if(!s&&!(o&&Y(U(t.middle,n.middle))<=n.diameter/2))return!1;let u=await l(t,n.mesh);return s?u.on>=Ya*t.own:u.near>Ga}return{async make({info:t,points:{positions:i,normals:u}},d,f){let p=f.reduce((e,{count:t})=>e+t,0),m=Math.min(Qa,p),h=new Float32Array(i.length/3*8);for(let e=0;3*e<i.length;e++)h.set(V(G(d.rotation,[...i.subarray(3*e,3*e+3)]),d.translation),8*e),h.set(G(d.rotation,[...u.subarray(3*e,3*e+3)]),8*e+4);let g=0,_=f.map(({camera:{rotation:t,translation:n},first:r,count:i})=>{let a=new Float32Array(20),o=new Uint32Array(a.buffer);return a.set([...fr(t),...n]),o.set([r,i,g],15),a[18]=p/m,o[19]=m,g+=i,e.buffer(`part`,a)}),v=e.buffer(`posed mesh`,h),y=e.buffer(`points seen`,16*Qa),b=e.buffer(`surface total`,12),[x]=await e.submit((e,t)=>{t.clearBuffer(o),f.forEach((t,r)=>{e(n,[_[r],t.samples,o,b,s],[c(t.count)]),e(a,[_[r],t.samples,y],[c(Qa)])}),e(r,[v,s,b],[c(Za)])},[b]),[S,C]=new Uint32Array(x),w=Math.max(1,Math.min(S,Za)),T=e.buffer(`surface`,16*w);e.submit((e,t)=>t.copyBufferToBuffer(s,0,T,0,16*w));for(let e of[..._,b])e.destroy();return{size:C,surface:T,seen:y,picks:m,mesh:v,own:(await l({seen:y,picks:m},v)).on,diameter:Y(t.size),middle:d.translation,covered:new WeakMap,close(){for(let e of[T,y,v])e.destroy()}}},covered(e,t){let[n,r]=[e,t],i=n.covered.get(r)??u(n,r);return n.covered.set(r,i),i}}}var ao=256,oo=(e,{width:t,height:n})=>`
fn nearest_at(x: u32, y: u32) -> f32 {
  var first = 0xffffffffu;
  for (var v = max(y, 1) - 1; v < min(${n}, y + 2); v++) {
    for (var u = max(x, 1) - 1; u < min(${t}, x + 2); u++) { first = min(first, ${e}[v * ${t} + u]); }
  }
  return select(f32(first) * 0.0001, 1e5, first > 65535);
}`,so=({color:e},{width:t,height:n})=>`
@group(0) @binding(0) var<storage, read> mask: array<u32>;
@group(0) @binding(1) var<storage, read_write> small: array<u32>;
fn covered(x: u32, y: u32) -> f32 { let p = y * ${e.width} + x; return f32((mask[p >> 5] >> (p & 31)) & 1); }
@compute @workgroup_size(${ao}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${t*n}) { return; }
  let size = vec2f(${e.width/t}, ${e.height/n});
  let low = vec2f(f32(id.x % ${t}), f32(id.x / ${t})) * size;
  let high = low + size;
  var sum = 0.0;
  for (var y = u32(low.y + 1e-3); y < min(${e.height}, u32(ceil(high.y - 1e-3))); y++) {
    for (var x = u32(low.x + 1e-3); x < min(${e.width}, u32(ceil(high.x - 1e-3))); x++) {
      let at = vec2f(f32(x), f32(y));
      let part = min(high, at + 1) - max(low, at);
      sum += part.x * part.y * covered(x, y);
    }
  }
  small[id.x] = u32(sum > 0.5 * size.x * size.y);
}`,co=({depth:e,depthToColor:{rotation:t,translation:n}},{fx:r,fy:i,cx:a,cy:o,width:s,height:c})=>{let l=e=>`vec3f(${t.slice(3*e,3*e+3).join(`, `)})`;return`
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read_write> near: array<atomic<u32>>;
${Lr(`depth`)}
@compute @workgroup_size(${ao}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e.width*e.height}) { return; }
  let z = f32(depth_mm(id.x)) * 0.001;
  if (z == 0) { return; }
  let p = vec3f((f32(id.x % ${e.width}) - ${e.cx}) / ${e.fx}, (f32(id.x / ${e.width}) - ${e.cy}) / ${e.fy}, 1) * z;
  let q = vec3f(dot(${l(0)}, p), dot(${l(1)}, p), dot(${l(2)}, p)) + vec3f(${n.join(`, `)});
  if (q.z <= 0) { return; }
  let at = round(q.xy / q.z * vec2f(${r}, ${i}) + vec2f(${a}, ${o}));
  if (any(at < vec2f(0)) || any(at >= vec2f(${s}, ${c}))) { return; }
  atomicMin(&near[u32(at.y) * ${s} + u32(at.x)], u32(q.z * 10000 + 0.5));
}`};function lo(e,t){let{color:n,depth:{width:r,height:i}}=t,a=r/n.width,o=i/n.height,s=r*i,c={fx:n.fx*a,fy:n.fy*o,cx:n.cx*a,cy:n.cy*o,width:r,height:i},l=e.kernel(`small colour mask`,so(t,c)),u=e.kernel(`nearest depth`,co(t,c)),d=e.buffer(`small colour mask`,4*s),f=e.buffer(`nearest depth`,4*s),p=e.buffer(`nothing near`,new Uint32Array(s).fill(0xffffffff));return{shot:c,small:d,near:f,encode(e,t,n,r){t.copyBufferToBuffer(p,0,f,0,f.size),e(l,[r,d],[Math.ceil(s/ao)]),e(u,[n,f],[Math.ceil(s/ao)])}}}var uo=.02,fo=4096,po=(e,t,n)=>`
fn drawn_z(tile: u32, x: u32, y: u32) -> f32 {
  let across = textureDimensions(${e}).x / ${t};
  let d = textureLoad(${e}, vec2u(tile % across * ${t} + x, tile / across * ${n} + y), 0);
  return select(0, ${uo} / d, d > 0);
}`,mo=`
struct Pose { x: vec4f, y: vec4f, z: vec4f }
@group(0) @binding(0) var<uniform> camera: array<vec4f, 2>; // fx, fy, cx, cy, width, height
@group(0) @binding(1) var<storage, read> poses: array<Pose>;
@vertex fn main(@location(0) at: vec3f, @builtin(instance_index) k: u32) -> @builtin(position) vec4f {
  let q = vec4f(at, 1);
  let p = vec3f(dot(poses[k].x, q), dot(poses[k].y, q), dot(poses[k].z, q));
  let size = camera[1].xy;
  let clip = p.xy * (2 * camera[0].xy / size) + p.z * (2 * camera[0].zw / size - 1);
  return vec4f(clip.x, -clip.y, ${uo}, p.z);
}`;function ho(e){let{device:t}=e,n=t.createShaderModule({label:`mesh depth`,code:mo}),r=t.createRenderPipeline({label:`mesh depth`,layout:`auto`,vertex:{module:n,buffers:[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:`float32x3`}]}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}),i=t.limits.maxTextureDimension2D,a=new Map,o=null,s=e=>queueMicrotask(()=>e.destroy());function c(e,n,r){let a=Math.max(o?.width??Math.min(i,fo),n),c=Math.max(o?.height??0,r*Math.ceil(e/Math.floor(a/n)));if(c>i||a>i)throw Error(`${e} drawings of ${n} x ${r} do not fit on a texture`);return o?.width===a&&o.height===c?o:(o&&s(o),o=t.createTexture({label:`mesh depth`,size:[a,c],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}))}return{draw(e,n,i,o,l,{fx:u,fy:d,cx:f,cy:p,width:m,height:h}){let g=c(l,m,h),_=[u,d,f,p,m,h].join(),v=a.get(_);if(!v){if(a.size>64){for(let e of a.values())s(e);a.clear()}v=t.createBuffer({label:`camera`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t.queue.writeBuffer(v,0,new Float32Array([u,d,f,p,m,h,0,0])),a.set(_,v)}let y=e.beginRenderPass({label:`mesh depth`,colorAttachments:[],depthStencilAttachment:{view:g.createView(),depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`}});y.setPipeline(r),y.setBindGroup(0,t.createBindGroup({layout:r.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:v}},{binding:1,resource:{buffer:i}}]}));let b=Math.floor(g.width/m),x=null;for(let e=0;e<l;e++){y.setViewport(e%b*m,Math.floor(e/b)*h,m,h,0,1);let t=`length`in n?n[e]:n;t!==x&&(y.setVertexBuffer(0,t.positions),y.setIndexBuffer(t.faces,`uint32`),x=t),y.drawIndexed(t.count,1,0,0,o+e)}return y.end(),g}}}var go=2048,_o=`
struct Rows { x: vec4f, y: vec4f, z: vec4f }
fn turned(m: Rows, v: vec3f) -> vec3f { return vec3f(dot(m.x.xyz, v), dot(m.y.xyz, v), dot(m.z.xyz, v)); }
fn turned_back(m: Rows, v: vec3f) -> vec3f { return m.x.xyz * v.x + m.y.xyz * v.y + m.z.xyz * v.z; }
fn moved(m: Rows, v: vec3f) -> vec3f { return turned(m, v) + vec3f(m.x.w, m.y.w, m.z.w); }`,vo=`
const SEEN = 1u << 13;
const MASKED = 1u << 14;
fn packed_normal(n: vec3f) -> u32 {
  let p = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  return pack2x16snorm(select(p, (1 - abs(p.yx)) * select(vec2f(-1), vec2f(1), p >= vec2f(0)), n.z < 0));
}
fn normal_from(word: u32) -> vec3f {
  let p = unpack2x16snorm(word);
  let z = 1 - abs(p.x) - abs(p.y);
  let t = max(-z, 0);
  return normalize(vec3f(p + select(vec2f(t), vec2f(-t), p >= vec2f(0)), z));
}`,yo=e=>{let{depth:t}=e;return`${vo}
@group(0) @binding(0) var<storage, read> which: u32;
@group(0) @binding(1) var<storage, read> depth: array<u32>;
@group(0) @binding(2) var<storage, read> mask: array<u32>;
@group(0) @binding(3) var<storage, read_write> pixels: array<vec2u>;
@group(0) @binding(4) var<storage, read_write> boxes: array<array<atomic<u32>, 4>>;
${Lr(`depth`)}
${Rr(e)}
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${t.width*t.height}) { return; }
  let at = vec2u(id.x % ${t.width}, id.x / ${t.width});
  let mm = depth_mm(id.x);
  var word = min(mm, 8191);
  if (mm >= 100 && mm < 8000) {
    let pixel = color_pixel(id.x, mm);
    if (pixel >= 0) {
      word |= SEEN;
      let i = u32(pixel);
      if (((mask[i >> 5] >> (i & 31)) & 1) != 0) {
        word |= MASKED;
        atomicMax(&boxes[which][0], ${t.width} - at.x);
        atomicMax(&boxes[which][1], ${t.height} - at.y);
        atomicMax(&boxes[which][2], at.x + 1);
        atomicMax(&boxes[which][3], at.y + 1);
      }
    }
  }
  pixels[which * ${t.width*t.height} + id.x].x = word;
}`},bo=({depth:{width:e,height:t,fx:n,fy:r,cx:i,cy:a}})=>`${vo}
@group(0) @binding(0) var<storage, read> which: u32;
@group(0) @binding(1) var<storage, read_write> pixels: array<vec2u>;
fn word(x: u32, y: u32) -> u32 { return pixels[which * ${e*t} + y * ${e} + x].x; }
fn point(x: u32, y: u32) -> vec3f { return vec3f((f32(x) + 0.5 - ${i}) / ${n}, (f32(y) + 0.5 - ${a}) / ${r}, 1) * f32(word(x, y) & 8191) * 0.001; }
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e*t}) { return; }
  let x = id.x % ${e};
  let y = id.x / ${e};
  var normal = 0u;
  if ((word(x, y) & MASKED) != 0 && x >= 2 && y >= 2 && x < ${e-2} && y < ${t-2}) {
    var near = 1e9;
    var far = 0.0;
    for (var v = y - 2; v <= y + 2; v++) {
      for (var u = x - 2; u <= x + 2; u++) {
        let w = word(u, v);
        let z = select(0, f32(w & 8191) * 0.001, (w & MASKED) != 0);
        near = min(near, z);
        far = max(far, z);
      }
    }
    let p = point(x, y);
    let n = cross(point(x, y + 2) - point(x, y - 2), point(x + 2, y) - point(x - 2, y));
    if (far - near < 0.015 + 0.02 * p.z && dot(n, p) < 0) { normal = packed_normal(normalize(n)); }
  }
  pixels[which * ${e*t} + id.x].y = normal;
}`,xo=`${_o}
struct Pose { at: Rows, tilts: vec4u }
struct Counts { views: u32, poses: u32 }
@group(0) @binding(0) var<storage, read> counts: Counts;
@group(0) @binding(1) var<storage, read> cameras: array<Rows>;
@group(0) @binding(2) var<storage, read> poses: array<Pose>;
@group(0) @binding(3) var<storage, read_write> placed: array<Rows>;
fn joined(row: vec4f, m: Rows) -> vec4f { return row.x * m.x + row.y * m.y + row.z * m.z + vec4f(0, 0, 0, row.w); }
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= counts.views * counts.poses) { return; }
  let c = cameras[id.x / counts.poses];
  let m = poses[id.x % counts.poses].at;
  placed[id.x] = Rows(joined(c.x, m), joined(c.y, m), joined(c.z, m));
}`,So=({depth:{width:e,height:t}})=>`${vo}
const GAINS = vec2f(1, 0.35); // tolerances
/** At each gain: sums of what agrees, and of what is too much. Then the pixels of the target, of the mesh in sight, and of both. */
struct Part { support: vec2f, excess: vec2f, target_: f32, visible: f32, covered: f32, pad: f32 }
@group(0) @binding(0) var<storage, read> view: u32;
@group(0) @binding(1) var<storage, read> pixels: array<vec2u>;
@group(0) @binding(2) var drawn: texture_depth_2d;
@group(0) @binding(3) var<storage, read_write> parts: array<Part>;
${po(`drawn`,`${e}u`,`${t}u`)}
var<workgroup> sums: array<Part, 256>;
fn joined(a: Part, b: Part) -> Part { return Part(a.support + b.support, a.excess + b.excess, a.target_ + b.target_, a.visible + b.visible, a.covered + b.covered, 0); }
@compute @workgroup_size(256) fn main(@builtin(workgroup_id) group: vec3u, @builtin(num_workgroups) groups: vec3u, @builtin(local_invocation_index) thread: u32) {
  var sum: Part;
  for (var k = 0u; k < ${go/256}; k++) {
    let i = group.x * ${go} + thread * ${go/256} + k;
    if (i >= ${e*t}) { break; }
    let word = pixels[view * ${e*t} + i].x;
    let measured = select(0, f32(word & 8191) * 0.001, (word & SEEN) != 0);
    if (measured == 0) { continue; }
    let z = drawn_z(group.y, i % ${e}, i / ${e});
    let wanted = (word & MASKED) != 0;
    sum.target_ += f32(wanted);
    if (z == 0) { continue; }
    let base = 0.01 + 0.01 * measured;
    if (z <= measured + base) {
      sum.visible += 1;
      sum.covered += f32(wanted);
    }
    for (var g = 0; g < 2; g++) {
      let tolerance = GAINS[g] * base;
      if (!wanted && z > measured + tolerance) { continue; }
      let off = min(abs(z - measured) / tolerance, 200);
      let match_ = 1 / (1 + off * off);
      if (wanted) { sum.support[g] += match_; } else { sum.excess[g] += 1 - 0.8 * match_; }
    }
  }
  sums[thread] = sum;
  workgroupBarrier();
  for (var half_ = 128u; half_ > 0; half_ /= 2) {
    if (thread < half_) { sums[thread] = joined(sums[thread], sums[thread + half_]); }
    workgroupBarrier();
  }
  if (thread == 0) { parts[group.y * groups.x + group.x] = sums[0]; }
}`,Co=`
struct Range { first: u32, parts: u32 }
@group(0) @binding(0) var<storage, read> range: Range;
@group(0) @binding(1) var<storage, read> parts: array<array<vec4f, 2>>;
@group(0) @binding(2) var<storage, read_write> totals: array<array<vec4f, 2>>;
@compute @workgroup_size(1) fn main(@builtin(workgroup_id) id: vec3u) {
  var sum = array<vec4f, 2>(vec4f(0), vec4f(0));
  for (var k = 0u; k < range.parts; k++) {
    let part = parts[id.x * range.parts + k];
    sum[0] += part[0];
    sum[1] += part[1];
  }
  totals[range.first + id.x] = sum;
}`,wo={large:160,medium:48,small:24},To=Object.entries(wo),Eo=1.3,Do=2048,Oo=256,ko=`
alias Pixel = array<u32, 3>;
fn depth_of(p: Pixel) -> f32 { return f32(p[0] & 8191) * 0.001; }
fn in_mask(p: Pixel) -> bool { return (p[0] & (1u << 13)) != 0; }
fn in_picture(p: Pixel) -> bool { return (p[0] & (1u << 14)) != 0; }
fn in_colour_mask(p: Pixel) -> bool { return (p[0] & (1u << 15)) != 0; }
fn near_of(p: Pixel) -> f32 { return f32(p[0] >> 16) * 0.0001; }
fn colour_of(p: Pixel) -> vec3f { return vec3f(vec3u(p[1], p[1] >> 10, p[1] >> 20) & vec3u(1023)) / 1023; }
fn away_of(p: Pixel) -> vec2f { return unpack2x16unorm(p[2]) * 16; }`,Ao=({width:e,height:t})=>`
@group(0) @binding(0) var<storage, read> small: array<u32>;
@group(0) @binding(1) var<storage, read_write> box: array<atomic<u32>, 4>;
@compute @workgroup_size(${Oo}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e*t} || small[id.x] == 0) { return; }
  let x = id.x % ${e};
  let y = id.x / ${e};
  atomicMax(&box[0], ${e} - x);
  atomicMax(&box[1], ${t} - y);
  atomicMax(&box[2], x + 1);
  atomicMax(&box[3], y + 1);
}`,jo=({depth:e,color:t},{width:n,height:r})=>`
@group(0) @binding(0) var<storage, read> box: array<vec4u>;
@group(0) @binding(1) var<storage, read> colour_box: vec4u;
@group(0) @binding(2) var<storage, read_write> frames: array<vec4f, ${2*To.length}>;
fn frame(box: vec4u, size: vec2f, scale: vec2f, n: f32) -> vec4f {
  if (box.z == 0) { return vec4f(0, 0, 1, 1); }
  let low = size - vec2f(box.xy);
  let high = vec2f(box.zw);
  let step = max(max(high.x - low.x, high.y - low.y) * ${Eo} / n, 0.25);
  return vec4f((low + high - n * step) / 2 * scale, step * scale);
}
@compute @workgroup_size(1) fn main() {
  let size = vec2f(${n}, ${r});
  let scale = vec2f(${t.width/n}, ${t.height/r});
  ${To.map(([,t],n)=>`frames[${2*n}] = frame(box[0], vec2f(${e.width}, ${e.height}), vec2f(1), ${t});
  frames[${2*n+1}] = frame(colour_box, size, scale, ${t});`).join(`
  `)}
}`,Mo=({depth:e,color:t},n,r,i)=>`
@group(0) @binding(0) var<storage, read> frames: array<vec4f, ${2*To.length}>;
@group(0) @binding(1) var<storage, read> measured: array<vec2u>; // what READ makes
@group(0) @binding(2) var<storage, read> small: array<u32>;
@group(0) @binding(3) var<storage, read> near: array<u32>;
@group(0) @binding(4) var picture: texture_2d<f32>;
@group(0) @binding(5) var<storage, read_write> pixels: array<array<u32, 3>>;
@group(0) @binding(6) var<storage, read_write> image: array<vec4f>;
@group(0) @binding(7) var<storage, read_write> counts: array<atomic<u32>, 2>;
${oo(`near`,n)}
@compute @workgroup_size(${Oo}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${r*r}) { return; }
  let at = vec2f(vec2u(id.x % ${r}, id.x / ${r})) + 0.5;
  let a = frames[${2*i}];
  let b = frames[${2*i+1}];
  var word = 0u;
  let p = floor(a.xy + at * a.zw);
  if (all(p >= vec2f(0)) && all(p < vec2f(${e.width}, ${e.height}))) {
    let seen = measured[u32(p.y) * ${e.width} + u32(p.x)].x;
    if ((seen & (1u << 13)) != 0) { word = seen & 8191; }
    if ((seen & (1u << 14)) != 0) {
      word |= 1u << 13;
      atomicAdd(&counts[0], 1);
      if ((word & 8191) != 0) { atomicAdd(&counts[1], 1); }
    }
  }
  let size = vec2f(${t.width}, ${t.height});
  let q = floor((b.xy + at * b.zw) * vec2f(${n.width}, ${n.height}) / size);
  if (all(q >= vec2f(0)) && all(q < vec2f(${n.width}, ${n.height}))) {
    let k = vec2u(q);
    if (small[k.y * ${n.width} + k.x] != 0) { word |= 1u << 15; } else {
      let z = nearest_at(k.x, k.y);
      if (z < 1e4) { word |= u32(z * 10000 + 0.5) << 16; }
    }
  }
  let middle = b.xy + at * b.zw - 0.5;
  if (all(middle > vec2f(-0.5)) && all(middle < size - 0.5)) { word |= 1u << 14; }
  let reach = max(b.zw, vec2f(1));
  let from_ = vec2i(max(ceil(middle - reach), vec2f(0)));
  let to = vec2i(min(floor(middle + reach), size - 1));
  var sum = vec4f(0);
  for (var y = from_.y; y <= to.y; y++) {
    let across = 1 - abs(f32(y) - middle.y) / reach.y;
    for (var x = from_.x; x <= to.x; x++) {
      sum += across * (1 - abs(f32(x) - middle.x) / reach.x) * vec4f(textureLoad(picture, vec2i(x, y), 0).rgb, 1);
    }
  }
  let colour = sum.rgb / max(sum.w, 1e-6);
  image[id.x] = vec4f(colour, 0);
  let whole = vec3u(round(colour * 1023));
  pixels[id.x] = array<u32, 3>(word, whole.x | (whole.y << 10) | (whole.z << 20), 0);
}`,No=e=>`${ko}
@group(0) @binding(0) var<storage, read> image: array<vec4f>;
@group(0) @binding(1) var<storage, read> pixels: array<Pixel>;
@group(0) @binding(2) var<storage, read_write> slopes: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> counts: array<atomic<u32>, ${Do}>;
const BLUR = array<f32, 5>(0.05448868, 0.24420134, 0.40261996, 0.24420134, 0.05448868);
fn blurred(x: i32, y: i32) -> vec3f {
  var blur = BLUR;
  var sum = vec3f(0);
  for (var q = 0; q < 5; q++) {
    let row = clamp(y + q - 2, 0, ${e-1}) * ${e};
    for (var p = 0; p < 5; p++) { sum += blur[q] * blur[p] * image[row + clamp(x + p - 2, 0, ${e-1})].rgb; }
  }
  return sum;
}
@compute @workgroup_size(${Oo}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e*e}) { return; }
  let x = i32(id.x) % ${e};
  let y = i32(id.x) / ${e};
  var gx = vec3f(0);
  var gy = vec3f(0);
  for (var b = -1; b <= 1; b++) {
    for (var a = -1; a <= 1; a++) {
      if (a == 0 && b == 0) { continue; }
      let s = blurred(clamp(x + a, 0, ${e-1}), clamp(y + b, 0, ${e-1}));
      gx += s * f32(a * (2 - abs(b)));
      gy += s * f32(b * (2 - abs(a)));
    }
  }
  gx = abs(gx) * 255;
  gy = abs(gy) * 255;
  var best = 0;
  for (var c = 1; c < 3; c++) { if (gx[c] + gy[c] > gx[best] + gy[best]) { best = c; } }
  var usable = x >= 2 && y >= 2 && x < ${e-2} && y < ${e-2};
  for (var q = -2; q <= 2 && usable; q++) {
    for (var p = -2; p <= 2; p++) { usable = usable && in_picture(pixels[(y + q) * ${e} + x + p]); }
  }
  if (usable) {
    usable = false;
    for (var q = max(0, y - 6); q < min(${e}, y + 7) && !usable; q++) {
      for (var p = max(0, x - 6); p < min(${e}, x + 7); p++) { usable = usable || in_colour_mask(pixels[q * ${e} + p]); }
    }
  }
  slopes[id.x] = vec4f(gx[best], gy[best], f32(usable), 0);
  if (usable) { atomicAdd(&counts[min(u32(gx[best] + gy[best]), 2047)], 1); }
}`,Po=`
@group(0) @binding(0) var<storage, read> counts: array<u32, ${Do}>;
@group(0) @binding(1) var<storage, read_write> high: f32;
@compute @workgroup_size(1) fn main() {
  var total = 0u;
  for (var k = 0; k < ${Do}; k++) { total += counts[k]; }
  var below = 0u;
  var level = 0u;
  for (var k = 0; k < ${Do}; k++) {
    below += counts[k];
    if (below * 10 >= 9 * total) { break; }
    level++;
  }
  high = max(24, f32(level));
}`,Fo=e=>`
@group(0) @binding(0) var<storage, read> slopes: array<vec4f>;
@group(0) @binding(1) var<storage, read> high: f32;
@group(0) @binding(2) var<storage, read_write> rows: array<vec2f>;
@compute @workgroup_size(${Oo}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e*e}) { return; }
  let x = i32(id.x) % ${e};
  let y = i32(id.x) / ${e};
  var best = vec2f(1e6);
  for (var a = max(0, x - 16); a <= min(${e-1}, x + 16); a++) {
    let at = y * ${e} + a;
    let g = slopes[at];
    if (g.z == 0 || g.x + g.y <= 0.5 * high) { continue; } // usable ones are 2 or more from the crop's border
    let far = f32((a - x) * (a - x));
    if (g.x >= 0.4 * g.y && g.x > slopes[at - 1].x && g.x >= slopes[at + 1].x) { best.x = min(best.x, far); }
    if (g.y >= 0.4 * g.x && g.y > slopes[at - ${e}].y && g.y >= slopes[at + ${e}].y) { best.y = min(best.y, far); }
  }
  rows[id.x] = best;
}`,Io=e=>`
@group(0) @binding(0) var<storage, read> rows: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> pixels: array<array<u32, 3>>;
@compute @workgroup_size(${Oo}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${e*e}) { return; }
  let y = i32(id.x) / ${e};
  var best = vec2f(1e6);
  for (var k = max(-16, -y); k <= min(16, ${e-1} - y); k++) { best = min(best, rows[i32(id.x) + k * ${e}] + f32(k * k)); }
  pixels[id.x][2] = pack2x16unorm(min(sqrt(best), vec2f(16)) / 16);
}`;function Lo(e,t){let{depth:n,color:r}=t,i=lo(e,t),{shot:a}=i,o=n.width*n.height,s=e.kernel(`edge threshold`,Po),c=e.kernel(`views`,yo(t)),l=e.kernel(`mask box`,Ao(a)),u=e.kernel(`crop frames`,jo(t,a)),d=To.map(([,n],r)=>({n,cut:e.kernel(`cut a crop`,Mo(t,a,n,r)),gradient:e.kernel(`crop gradients`,No(n)),along:e.kernel(`edges along rows`,Fo(n)),across:e.kernel(`nearest edges`,Io(n)),image:e.buffer(`crop colours`,16*n*n),slopes:e.buffer(`crop gradients`,16*n*n),rows:e.buffer(`edges along rows`,8*n*n)})),f=e.buffer(`first view`,4),p=e.buffer(`measured`,8*o),m=e.buffer(`mask`,4*Math.ceil(r.width*r.height/32)),h=[e.buffer(`mask box`,16),e.buffer(`colour mask box`,16)],g=e.buffer(`gradient sizes`,4*Do),_=e.buffer(`edge threshold`,4);async function v(t,a,v){let y=e.buffer(`crop frames`,32*To.length),b=d.map(()=>e.buffer(`crop counts`,8)),x=d.map(({n:t})=>e.buffer(`crop`,12*t*t));e.device.queue.writeBuffer(m,0,v);let[S,...C]=await e.submit((e,n)=>{for(let e of h)n.clearBuffer(e);e(c,[f,t,m,p,h[0]],[Math.ceil(o/Oo)]),i.encode(e,n,t,m),e(l,[i.small,h[1]],[Math.ceil(o/Oo)]),e(u,[h[0],h[1],y],[1]),d.forEach(({n:t,cut:r,gradient:o,along:c,across:l,image:u,slopes:d,rows:f},m)=>{let h=[Math.ceil(t*t/Oo)];n.clearBuffer(g),e(r,[y,p,i.small,i.near,a,x[m],u,b[m]],h),e(o,[u,x[m],d,g],h),e(s,[g,_],[1]),e(c,[d,_,f],h),e(l,[f,x[m]],h)})},[y,...b]),w=new Float32Array(S),T=({fx:e,fy:t,cx:n,cy:r},i)=>{let[a,o,s,c]=w.subarray(4*i);return[e/s,t/c,(n-a)/s,(r-o)/c]},[E,D,O]=x.map((e,t)=>{let[i,a]=new Uint32Array(C[t]);return{pixels:e,depth:T(n,2*t),colour:T(r,2*t+1),masked:i,target:a}});for(let e of[y,...b])e.destroy();return{large:E,medium:D,small:O,close(){for(let e of x)e.destroy()}}}return{make:(e,t,n)=>Promise.all(n.map(n=>v(e,t,n)))}}var Ro=.02,zo=4096,Bo=`
struct Face { a: vec4f, b: vec4f, c: vec4f, colour: vec4f } // corners, with the normal in their w`,Vo=(e,t)=>`
fn face_at(tile: u32, x: u32, y: u32) -> u32 {
  let across = textureDimensions(${e}).x / ${t};
  return textureLoad(${e}, vec2u(tile % across, tile / across) * ${t} + vec2u(x, y), 0).r;
}`,Ho=`${Bo}
struct Pose { x: vec4f, y: vec4f, z: vec4f }
struct Shot { poses: u32, size: f32 }
struct Corner { @builtin(position) at: vec4f, @location(0) @interpolate(flat, either) face: u32 }
@group(0) @binding(0) var<uniform> shot: Shot;
@group(0) @binding(1) var<storage, read> faces: array<Face>;
@group(0) @binding(2) var<storage, read> placed: array<Pose>;
@group(0) @binding(3) var<storage, read> lenses: array<vec4f>;
@vertex fn corner(@builtin(vertex_index) i: u32, @builtin(instance_index) tile: u32) -> Corner {
  let face = faces[i / 3];
  var q = face.a;
  if (i % 3 == 1) { q = face.b; } else if (i % 3 == 2) { q = face.c; }
  q.w = 1;
  let pose = placed[tile];
  let p = vec3f(dot(pose.x, q), dot(pose.y, q), dot(pose.z, q));
  let lens = lenses[tile / shot.poses];
  let clip = p.xy * (2 * lens.xy / shot.size) + p.z * (2 * lens.zw / shot.size - 1);
  return Corner(vec4f(clip.x, -clip.y, ${Ro}, p.z), i / 3 + 1);
}
@fragment fn number(corner: Corner) -> @location(0) u32 { return corner.face; }`;function Uo(e){let{device:t}=e,n=t.createShaderModule({label:`mesh faces`,code:Ho}),r=new Map,i=t.createRenderPipeline({label:`mesh faces`,layout:`auto`,vertex:{module:n},fragment:{module:n,targets:[{format:`r32uint`}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}),a=null;function o(e,n){let r=Math.min(t.limits.maxTextureDimension2D,zo),i=n*Math.ceil(e/Math.floor(r/n));if(a&&a.faces.height>=i)return a;let o=a;o&&queueMicrotask(()=>{o.faces.destroy(),o.depth.destroy()});let s=(e,n)=>t.createTexture({label:`mesh faces`,size:[r,i],format:e,usage:n|GPUTextureUsage.RENDER_ATTACHMENT});return a={faces:s(`r32uint`,GPUTextureUsage.TEXTURE_BINDING),depth:s(`depth32float`,0)}}return{draw(e,n,a,s,c,l,u){let d=c*l,f=o(d,u),p=`${l} ${u}`,m=r.get(p);if(!m){m=t.createBuffer({label:`shot`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let e=new Uint32Array([l,0,0,0]);new Float32Array(e.buffer)[1]=u,t.queue.writeBuffer(m,0,e),r.set(p,m)}let h=e.beginRenderPass({label:`mesh faces`,colorAttachments:[{view:f.faces.createView(),clearValue:[0,0,0,0],loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:f.depth.createView(),depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`discard`}});h.setPipeline(i),h.setBindGroup(0,t.createBindGroup({layout:i.getBindGroupLayout(0),entries:[m,n.buffer,a,s].map((e,t)=>({binding:t,resource:{buffer:e}}))}));let g=Math.floor(f.faces.width/u);for(let e=0;e<d;e++)h.setViewport(e%g*u,Math.floor(e/g)*u,u,u,0,1),h.draw(3*n.count,1,0,e);return h.end(),f.faces}}}var Wo=.1,Go=.2,Ko=.82,qo=.12,Jo=.5,Yo=.15,Xo=.35,Zo=e=>`${_o}${Bo}${ko}
const N = ${e}u;
/** Reach of the depth term, m, and of the edge term, pixels; the weight of a depth pixel; the pixels wanted in each view. */
struct Step { views: u32, poses: u32, reach: f32, pixels: f32, weight: f32, targets: vec4f }
@group(0) @binding(0) var<storage, read> step_: Step;
@group(0) @binding(1) var<storage, read> faces: array<Face>;
@group(0) @binding(2) var<storage, read> lenses: array<vec4f>; // every view's depth camera, then every view's colour camera
@group(0) @binding(3) var<storage, read> placed: array<Rows>; // camera from mesh, of camera c and pose g at c * poses + g
@group(0) @binding(4) var<storage, read> crops: array<Pixel>;
@group(0) @binding(5) var drawn: texture_2d<u32>;
${Vo(`drawn`,e)}
fn ray_of(x: u32, y: u32, lens: vec4f) -> vec3f { return vec3f((vec2f(f32(x), f32(y)) + 0.5 - lens.zw) / lens.xy, 1); }
fn normal_of(face: Face) -> vec3f { return vec3f(face.a.w, face.b.w, face.c.w); }
/** Where a pixel's ray meets the face, kept between its corners' depths, and -1 if its normal points away from the camera, else 1. */
fn seen(face: Face, ray: vec3f, at: Rows) -> vec2f {
  let m = turned(at, normal_of(face));
  let slope = dot(m, ray);
  let a = moved(at, face.a.xyz);
  let b = dot(at.z, vec4f(face.b.xyz, 1));
  let c = dot(at.z, vec4f(face.c.xyz, 1));
  let z = dot(m, a) / select(1e-6, slope, abs(slope) >= 1e-6);
  return vec2f(min(max(z, min(a.z, min(b, c))), max(a.z, max(b, c))), select(1.0, -1.0, slope > 0));
}
fn hidden(pixel: Pixel, z: f32) -> bool { let front = near_of(pixel); return front > 0 && front < z - 0.01 - 0.01 * z; }`,Qo=(e,t)=>`
  workgroupBarrier();
  for (var half_ = 64u; half_ > 0; half_ /= 2) {
    if (thread < half_) { for (var k = 0; k < ${t}; k++) { ${e}[thread][k] += ${e}[thread + half_][k]; } }
    workgroupBarrier();
  }`,$o=e=>`${Zo(e)}
@group(0) @binding(6) var<storage, read> cameras: array<Rows>;
@group(0) @binding(7) var<storage, read_write> bands: array<array<f32, 28>>;
var<workgroup> sums: array<array<f32, 28>, 128>;
/** Whether the edge between a pixel and its neighbour is this pixel's: an outline or a depth step with this one nearer, a crease, or a border between colours. first: it takes the edge between two at one depth. */
fn edge(number: u32, face: Face, own: vec2f, other_: u32, x: u32, y: u32, first: bool, at: Rows, lens: vec4f) -> bool {
  if (other_ == 0) { return true; }
  let other = faces[other_ - 1];
  let there = seen(other, ray_of(x, y, lens), at);
  if (!(own.x < there.x || (first && own.x == there.x))) { return false; }
  if (there.x - own.x > 0.02 * own.x + 0.005) { return true; }
  if (other_ == number) { return false; }
  if (dot(normal_of(face), normal_of(other)) * own.y * there.y < ${Ko}) { return true; }
  let c = face.colour.rgb - other.colour.rgb;
  return dot(c, c) > ${qo*qo};
}
@compute @workgroup_size(128) fn main(@builtin(workgroup_id) id: vec3u, @builtin(local_invocation_index) thread: u32) {
  let group = id.x;
  let views = step_.views;
  let band = group % 8;
  let tile = group / 8;
  let camera_ = tile / step_.poses;
  let view = camera_ % views;
  let at = placed[tile];
  let lens = lenses[camera_];
  let centre = vec3f(at.x.w, at.y.w, at.z.w);
  let limit = min(16, 3 * step_.pixels);
  var s: array<f32, 28>;
  for (var i = thread; i < N * N / 8; i += 128) {
    let x = i % N;
    let y = band * (N / 8) + i / N;
    let number = face_at(tile, x, y);
    if (number == 0) { continue; }
    let p = view * N * N + y * N + x;
    let pixel = crops[p];
    let away = away_of(pixel);
    if (camera_ < views) {
      if (!in_mask(pixel) || depth_of(pixel) == 0) { continue; }
    } else if (!in_picture(pixel) || all(away >= vec2f(limit))) { continue; }
    let face = faces[number - 1];
    let ray = ray_of(x, y, lens);
    let own = seen(face, ray, at);
    let z = own.x;
    if (!(z > 0)) { continue; }
    let arm = ray * z - centre;
    var ways = array<vec3f, 2>();
    var errors = vec2f(0);
    var weights = vec2f(0);
    if (camera_ < views) {
      let gap = depth_of(pixel) - z;
      if (!(abs(gap) < 4 * step_.reach)) { continue; }
      ways[0] = turned(at, own.y * normal_of(face));
      errors.x = gap * dot(ways[0], ray);
      let w = 1 / (1 + (errors.x / step_.reach) * (errors.x / step_.reach));
      weights.x = w * w;
    } else {
      if (hidden(pixel, z)) { continue; }
      for (var way = 0u; way < 2; way++) {
        if (!(away[way] < limit)) { continue; }
        let by = vec2u(1 - way, way);
        let here = vec2u(x, y);
        var mark = false;
        if (here[way] > 0) { mark = edge(number, face, own, face_at(tile, x - by.x, y - by.y), x - by.x, y - by.y, false, at, lens); }
        if (!mark && here[way] < N - 1) { mark = edge(number, face, own, face_at(tile, x + by.x, y + by.y), x + by.x, y + by.y, true, at, lens); }
        if (!mark) { continue; }
        var slope = vec2f(0);
        if (x > 0 && x < N - 1) { slope.x = 0.5 * (away_of(crops[p + 1])[way] - away_of(crops[p - 1])[way]); }
        if (y > 0 && y < N - 1) { slope.y = 0.5 * (away_of(crops[p + N])[way] - away_of(crops[p - N])[way]); }
        let m = slope * lens.xy / max(z, 0.02);
        ways[way] = vec3f(m, -dot(m, ray.xy));
        errors[way] = -away[way];
        let w = 1 / (1 + (away[way] / step_.pixels) * (away[way] / step_.pixels));
        weights[way] = w * w;
        s[27] += 1;
      }
    }
    // Unknowns: the move along the world's axes, and the turns about them.
    for (var way = 0; way < 2; way++) {
      if (weights[way] == 0) { continue; }
      let shift = turned_back(cameras[camera_], ways[way]);
      let turn = turned_back(cameras[camera_], cross(arm, ways[way]));
      let j = array<f32, 6>(shift.x, shift.y, shift.z, turn.x, turn.y, turn.z);
      var k = 0;
      for (var a = 0; a < 6; a++) {
        for (var b = a; b < 6; b++) { s[k] += weights[way] * j[a] * j[b]; k++; }
        s[21 + a] += weights[way] * j[a] * errors[way];
      }
    }
  }
  sums[thread] = s;${Qo(`sums`,28)}
  if (thread == 0) { bands[group] = sums[0]; }
}`,es=`${_o}
struct Pose { at: Rows, tilts: vec4u } // tilts: also turned about x and z
struct Step { views: u32, poses: u32, reach: f32, pixels: f32, weight: f32, targets: vec4f }
@group(0) @binding(0) var<storage, read> step_: Step;
@group(0) @binding(1) var<storage, read> bands: array<array<f32, 28>>;
@group(0) @binding(2) var<storage, read_write> poses: array<Pose>;
/** x = h⁻¹ · x for a symmetric h given by its lower triangle. */
fn solve(h_: ptr<function, array<array<f32, 6>, 6>>, x: ptr<function, array<f32, 6>>) -> bool {
  for (var a = 0; a < 6; a++) {
    for (var b = 0; b < a; b++) { (*h_)[a][a] -= (*h_)[a][b] * (*h_)[a][b]; }
    if (!((*h_)[a][a] > 0)) { return false; }
    (*h_)[a][a] = sqrt((*h_)[a][a]);
    for (var r = a + 1; r < 6; r++) {
      for (var b = 0; b < a; b++) { (*h_)[r][a] -= (*h_)[r][b] * (*h_)[a][b]; }
      (*h_)[r][a] /= (*h_)[a][a];
    }
  }
  for (var a = 0; a < 6; a++) {
    for (var b = 0; b < a; b++) { (*x)[a] -= (*h_)[a][b] * (*x)[b]; }
    (*x)[a] /= (*h_)[a][a];
  }
  for (var a = 5; a >= 0; a--) {
    for (var b = a + 1; b < 6; b++) { (*x)[a] -= (*h_)[b][a] * (*x)[b]; }
    (*x)[a] /= (*h_)[a][a];
  }
  return true;
}
/** exp(w) · v, exact in f32 for the turns that a step may take. */
fn turn(w: vec3f, v: vec3f) -> vec3f {
  let t = dot(w, w);
  let s = 1 - t * (1.0 / 6 - t * (1.0 / 120 - t / 5040));
  let c = 0.5 - t * (1.0 / 24 - t / 720);
  let u = cross(w, v);
  return v + s * u + c * cross(w, u);
}
@compute @workgroup_size(1) fn main(@builtin(workgroup_id) id: vec3u) {
  let g = id.x;
  let pose = poses[g].at;
  let free = poses[g].tilts.x != 0;
  // Of the depth cameras, and of the colour cameras.
  var s: array<array<f32, 28>, 2>;
  for (var c = 0u; c < 2 * step_.views; c++) {
    for (var band = 0u; band < 8; band++) {
      let from_ = (c * step_.poses + g) * 8 + band;
      for (var k = 0; k < 28; k++) { s[c / step_.views][k] += bands[from_][k]; }
    }
  }
  let edges = 1 / max(s[1][27], 20);
  var h_: array<array<f32, 6>, 6>;
  var x: array<f32, 6>;
  var k = 0;
  for (var a = 0; a < 6; a++) {
    let fixed = !free && (a == 3 || a == 5);
    for (var b = a; b < 6; b++) {
      h_[b][a] = select(s[0][k] * step_.weight + s[1][k] * edges, 0, fixed || (!free && (b == 3 || b == 5)));
      k++;
    }
    h_[a][a] = select(h_[a][a] * 1.001 + 1e-6, 1, fixed);
    x[a] = select(s[0][21 + a] * step_.weight + s[1][21 + a] * edges, 0, fixed);
  }
  if (!solve(&h_, &x)) { return; }
  let shift = vec3f(x[0], x[1], x[2]);
  let by = vec3f(x[3], x[4], x[5]);
  let far = length(shift);
  let much = length(by);
  if (!(far < 1e9 && much < 1e9)) { return; }
  let t = shift * (${Wo} / max(far, ${Wo}));
  let w = by * (${Go} / max(much, ${Go}));
  let r = transpose(mat3x3f(pose.x.xyz, pose.y.xyz, pose.z.xyz)); // columns
  let q = transpose(mat3x3f(turn(w, r[0]), turn(w, r[1]), turn(w, r[2]))); // rows
  poses[g].at = Rows(vec4f(q[0], pose.x.w + t.x), vec4f(q[1], pose.y.w + t.y), vec4f(q[2], pose.z.w + t.z));
}`,ts=`
fn overlap(z: f32, pixel: Pixel, gain: f32) -> vec2f {
  let d = depth_of(pixel);
  let tolerance = gain * (0.01 + 0.01 * d);
  if (!in_mask(pixel) && z > d + tolerance) { return vec2f(0); }
  let off = (z - d) / tolerance;
  let match_ = 1 / (1 + off * off);
  return select(vec2f(0, 1 - 0.8 * match_), vec2f(match_, 0), in_mask(pixel));
}`,ns=e=>`${Zo(e)}${ts}
@group(0) @binding(6) var<storage, read_write> scores: array<f32>;
var<workgroup> sums: array<vec2f, 128>;
@compute @workgroup_size(128) fn main(@builtin(workgroup_id) id: vec3u, @builtin(local_invocation_index) thread: u32) {
  let pose = id.x;
  let view = id.y;
  let first = view * N * N;
  var tile = view * step_.poses + pose;
  var at = placed[tile];
  var lens = lenses[view];
  var sum = vec2f(0);
  for (var i = thread; i < N * N; i += 128) {
    let number = face_at(tile, i % N, i / N);
    let pixel = crops[first + i];
    if (number == 0 || depth_of(pixel) == 0) { continue; }
    let z = seen(faces[number - 1], ray_of(i % N, i / N, lens), at).x;
    if (z > 0) { sum += overlap(z, pixel, 1); }
  }
  sums[thread] = sum;${Qo(`sums`,2)}
  let fit = sums[0].x / max(step_.targets[view] + sums[0].y, 1);
  workgroupBarrier();
  tile = (step_.views + view) * step_.poses + pose;
  at = placed[tile];
  lens = lenses[step_.views + view];
  var gain = 0.0;
  for (var turn = 0; turn < 2; turn++) { // first the gain, then the match under it
    sum = vec2f(0);
    for (var i = thread; i < N * N; i += 128) {
      let number = face_at(tile, i % N, i / N);
      let pixel = crops[first + i];
      let own = in_colour_mask(pixel);
      let ray = ray_of(i % N, i / N, lens);
      var visible = false;
      if (number != 0 && in_picture(pixel)) {
        let z = seen(faces[number - 1], ray, at).x;
        visible = z > 0 && !hidden(pixel, z);
      }
      if (turn == 1 && (visible || own)) { sum.y += 1; }
      if (!(visible && own)) { continue; }
      let face = faces[number - 1];
      let lit = (0.4 + 0.6 * abs(dot(turned(at, normal_of(face)), ray)) / length(ray)) * face.colour.rgb;
      if (turn == 0) { sum += vec2f(dot(lit, colour_of(pixel)), dot(lit, lit)); } else {
        let e = gain * lit - colour_of(pixel);
        sum.x += 1 / (1 + dot(e, e) / ${Yo*Yo});
      }
    }
    sums[thread] = sum;${Qo(`sums`,2)}
    if (turn == 0) { gain = sums[0].x / max(sums[0].y, 1e-6); }
    workgroupBarrier();
  }
  if (thread == 0) { scores[view * step_.poses + pose] = fit + ${Jo} * sums[0].x / max(sums[0].y, 1); }
}`,rs=e=>`${Zo(e)}${ts}
@group(0) @binding(6) var<storage, read_write> scores: array<f32>;
var<workgroup> sums: array<vec4f, 128>;
@compute @workgroup_size(128) fn main(@builtin(workgroup_id) id: vec3u, @builtin(local_invocation_index) thread: u32) {
  let tile = id.y * step_.poses + id.x;
  var sum = vec4f(0);
  for (var i = thread; i < N * N; i += 128) {
    let number = face_at(tile, i % N, i / N);
    let pixel = crops[id.y * N * N + i];
    if (number == 0 || depth_of(pixel) == 0) { continue; }
    let z = seen(faces[number - 1], ray_of(i % N, i / N, lenses[id.y]), placed[tile]).x;
    if (z > 0) { sum += vec4f(overlap(z, pixel, 1), overlap(z, pixel, ${Xo})); }
  }
  sums[thread] = sum;${Qo(`sums`,4)}
  if (thread == 0) {
    let target_ = step_.targets[id.y];
    scores[tile] = (sums[0].x / max(target_ + sums[0].y, 1) + sums[0].z / max(target_ + sums[0].w, 1)) / 2;
  }
}`,is=[[.05,8,4],[.02,4,5],[.01,2,6]],as=[[.05,4,3]],os=.005,ss=2,cs=256,ls=[.02,.02,.01,.01,.005,.005],us=.008,ds=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]],fs=({rotation:e,translation:t})=>[e[0],e[1],e[2],t[0],e[3],e[4],e[5],t[1],e[6],e[7],e[8],t[2]],ps=(e,t)=>({rotation:[0,1,2,4,5,6,8,9,10].map(n=>e[t+n]),translation:[3,7,11].map(n=>e[t+n])});function ms(e,{depthToColor:t}){let n={rotation:t.rotation,translation:t.translation},r={rotation:[...Zn],translation:[0,0,0]},i=Uo(e),a=e.kernel(`place meshes`,xo),o=e.kernel(`edge ICP solve`,es),s=t=>({n:t,crops:e.buffer(`crops of the views`,12*t*t*4),sum:e.kernel(`edge ICP sums`,$o(t)),score:e.kernel(`score crops`,ns(t)),rank:e.kernel(`rank crops`,rs(t))}),c={large:s(wo.large),medium:s(wo.medium),small:s(wo.small)},l=Object.keys(c);return{look(t){e.submit((e,n)=>t.forEach(({crops:e},t)=>l.forEach(r=>{let{pixels:i}=e[r];n.copyBufferToBuffer(i,0,c[r].crops,t*i.size,i.size)})));async function s(i,a,o,s,l){let u=c[a],d=t.slice(0,o).map(e=>e.crops[a]),f=i.length,p=d.length*(s?2:1),m=[],h=e=>(m.push(e),e),g=(s?[r,n]:[r]).flatMap(e=>t.slice(0,o).map(({camera:t})=>q(e,Qn(t)))),_=new Float32Array(16*f);i.forEach(({pose:e,tilts:t},n)=>{_.set(fs(e),16*n),new Uint32Array(_.buffer)[16*n+12]=Number(t)});let v=d.reduce((e,t)=>e+t.masked,0);try{return await l({size:u,views:d,cameras:p,own:h,poses:h(e.buffer(`poses`,_)),placed:h(e.buffer(`placed`,48*p*f)),sight:h(e.buffer(`cameras`,new Float32Array(g.flatMap(fs)))),lenses:h(e.buffer(`lenses`,new Float32Array([...d.map(({depth:e})=>e),...s?d.map(e=>e.colour):[]].flat()))),counts:h(e.buffer(`counts`,new Uint32Array([p,f]))),step(t,n){let r=new Float32Array(12);return r.set([t,n,1/(Math.max(1,v)*os**2)],2),r.set(d.map(({target:e})=>e),8),new Uint32Array(r.buffer).set([d.length,f]),h(e.buffer(`edge ICP step`,r))}})}finally{for(let e of m)e.destroy()}}async function u(e,t,n){let r=Math.max(1,Math.floor(cs/t)),i=[];for(let t=0;t<e.length;t+=r)i.push(n(e.slice(t,t+r)));return(await Promise.all(i)).flat()}let d=(t,n,r,o,c)=>u(n,o*(c?2:1),n=>s(n.map(e=>({pose:e,tilts:!1})),r,o,c,async({size:r,views:o,cameras:s,poses:l,placed:u,lenses:d,sight:f,counts:p,step:m,own:h})=>{let g=n.length,_=h(e.buffer(`scores`,4*o.length*g)),v=m(0,0),[y]=await e.submit((e,n)=>{e(a,[p,f,l,u],[Math.ceil(s*g/64)]);let m=i.draw(n,t.faces,u,d,s,g,r.n);e(c?r.score:r.rank,[v,t.faces.buffer,d,u,r.crops,m,_],[g,o.length])},[_]),b=new Float32Array(y);return n.map((e,t)=>o.reduce((e,n,r)=>e+b[r*g+t],0)/o.length)}));return{refine:(n,r,c=`large`)=>u(r,2*(c===`large`?t.length:ss),t=>s(t,c,c===`large`?4:ss,!0,async({size:r,cameras:s,poses:l,placed:u,lenses:d,sight:f,counts:p,step:m,own:h})=>{let g=t.length,_=h(e.buffer(`edge ICP sums`,896*s*g)),v=(c===`large`?is:as).map(([e,t,n])=>({about:m(e,t),times:n})),[y]=await e.submit((e,t)=>{for(let{about:c,times:m}of v)for(let h=0;h<m;h++){e(a,[p,f,l,u],[Math.ceil(s*g/64)]);let m=i.draw(t,n.faces,u,d,s,g,r.n);e(r.sum,[c,n.faces.buffer,d,u,r.crops,m,f,_],[8*s*g]),e(o,[c,_,l],[g])}},[l]),b=new Float32Array(y);return t.map((e,t)=>ps(b,16*t))})),score:(e,n,r=`large`)=>d(e,n,r,Math.min(ss,t.length),!0),async slide(e,n){let r=n.map(e=>({pose:e,rank:0})),i=null;for(let a of ls){let o=r.flatMap(({pose:e})=>ds.map(t=>({rotation:e.rotation,translation:V(e.translation,G(e.rotation,H(t,a)))}))),s=await d(e,o,`large`,t.length,!1);i??=n.map((e,t)=>s[ds.length*t]),r=r.map((e,t)=>{let n=s.slice(ds.length*t,ds.length*(t+1)),r=n.indexOf(Math.max(...n));return{pose:o[ds.length*t+r],rank:n[r]}})}return r.map((e,t)=>e.rank-i[t]>=us?e:{pose:n[t],rank:i[t]})}}}}}var hs=2,gs=3,_s=32,vs=16,ys=256,bs=0xffffffff,xs=1e3,Ss=e=>{let{width:t,height:n}=e.depth,[r,i]=[t/hs,n/hs],a=Math.ceil(e.color.width*e.color.height/32);return`
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read> masks: array<u32>;
@group(0) @binding(2) var<storage, read> asked: array<vec2u>;
@group(0) @binding(3) var drawn: texture_depth_2d;
@group(0) @binding(4) var<storage, read_write> parts: array<vec4f>;
${Lr(`depth`)}
${Rr(e)}
${po(`drawn`,`${r}u`,`${i}u`)}
var<workgroup> sums: array<vec4f, ${ys}>;
@compute @workgroup_size(${ys}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let one = asked[group.y];
  var sum = vec4f(0);
  for (var i = ${i}u * group.x / ${vs} * ${r} + thread; i < ${i}u * (group.x + 1) / ${vs} * ${r}; i += ${ys}) {
    let x = i % ${r};
    let y = i / ${r};
    let p = y * ${hs*t} + x * ${hs};
    let mm = depth_mm(p);
    if (mm < 100 || mm >= 8000) { continue; }
    let pixel = color_pixel(p, mm);
    if (pixel < 0) { continue; }
    let z = drawn_z(one.x, x, y);
    let measured = f32(mm) * 0.001;
    let base = 0.01 + 0.01 * measured;
    let visible = z > 0 && z <= measured + base;
    if (one.y == ${bs}) {
      if (z > 0) { sum += vec4f(f32(visible), f32(abs(z - measured) <= base), f32(measured > z + ${gs} * base), 1); }
      continue;
    }
    let own = ((masks[one.y * ${a} + (u32(pixel) >> 5)] >> (u32(pixel) & 31)) & 1) != 0;
    sum.w += f32(own);
    if (z == 0) { continue; }
    let off = min(abs(z - measured) / base, 1000);
    let match_ = 1 / (1 + off * off);
    if (own) { sum += vec4f(match_, 0, f32(visible), 0); } else if (visible) { sum.y += 1 - 0.8 * match_; }
  }
  sums[thread] = sum;
  workgroupBarrier();
  for (var half_ = ${ys/2}u; half_ > 0; half_ /= 2) {
    if (thread < half_) { sums[thread] += sums[thread + half_]; }
    workgroupBarrier();
  }
  if (thread == 0) { parts[group.y * ${vs} + group.x] = sums[0]; }
}`},Cs=`
struct Rows { x: vec4f, y: vec4f, z: vec4f }
@group(0) @binding(0) var<storage, read> moves: array<Rows>;
@group(0) @binding(1) var<storage, read> points: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> means: array<f32>;
var<workgroup> sums: array<f32, ${ys}>;
@compute @workgroup_size(${ys}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let to = moves[group.x];
  let n = arrayLength(&points);
  let some = min(n, ${xs}u);
  var sum = 0.0;
  for (var k = thread; k < some; k += ${ys}) {
    let from_ = vec4f(points[k * (n / some)].xyz, 1);
    let p = vec3f(dot(to.x, from_), dot(to.y, from_), dot(to.z, from_));
    var least = 1e9;
    for (var j = 0u; j < n; j++) { let d = p - points[j].xyz; least = min(least, dot(d, d)); }
    sum += sqrt(least);
  }
  sums[thread] = sum;
  workgroupBarrier();
  for (var half_ = ${ys/2}u; half_ > 0; half_ /= 2) {
    if (thread < half_) { sums[thread] += sums[thread + half_]; }
    workgroupBarrier();
  }
  if (thread == 0) { means[group.x] = sums[0] / f32(some); }
}`;function ws(e,t,n){let{fx:r,fy:i,cx:a,cy:o,width:s,height:c}=t.depth,l={fx:r/hs,fy:i/hs,cx:a/hs,cy:o/hs,width:s/hs,height:c/hs};if(s%hs||c%hs)throw Error(`The sides of the depth must be even`);let u=ho(e),d=e.kernel(`compare known things`,Ss(t)),f=e.kernel(`surfaces apart`,Cs),p=e=>new Float32Array(e.flatMap(e=>fs(e)));return{async compare(t,r,i,a){let o=[],s=[];for(let c=0;c<i.length;c+=_s){let f=i.slice(c,c+_s),m=a.flatMap(([e,t],n)=>e>=c&&e<c+_s?[{k:n,thing:e-c,mask:t}]:[]),h=(await Promise.all(f.map(({mesh:e})=>n.load(e)))).map(({simple:e})=>e),g=f.length+m.length,_=e.buffer(`known poses`,p(f.map(({pose:e})=>e))),v=e.buffer(`comparison`,256*g),y=e.buffer(`compared`,new Uint32Array([...f.flatMap((e,t)=>[t,bs]),...m.flatMap(({thing:e,mask:t})=>[e,t])])),[b]=await e.submit((e,n)=>{let i=u.draw(n,h,_,0,f.length,l);e(d,[t,r,y,i,v],[vs,g])},[v]);for(let e of[_,v,y])e.destroy();let x=new Float32Array(b),S=e=>{let t=[0,0,0,0];for(let n=0;n<64;n++)t[n%4]+=x[64*e+n];return t};f.forEach((e,t)=>{let[n,r,i,a]=S(t);o.push({front:n,on:r,through:i,drawn:a})}),m.forEach(({k:e},t)=>{let[n,r,i,a]=S(f.length+t);s[e]={support:n,excess:r,both:i,mask:a}})}return{sights:o,ties:s}},async apart(t,r,i){let{positions:a}=(await n.load(t)).points,o=new Float32Array(a.length/3*4);for(let e=0;3*e<a.length;e++)o.set(a.subarray(3*e,3*e+3),4*e);let s=[e.buffer(`moves`,p([q(Qn(i),r),q(Qn(r),i)])),e.buffer(`surface points`,o),e.buffer(`distances`,8)],[c]=await e.submit(e=>e(f,s,[2]),[s[2]]);for(let e of s)e.destroy();return Math.max(...new Float32Array(c))}}}var Ts=.03,Es=.12,Ds=.8,Os=.3,ks=20,As=2,js=2e6,Ms=256,Ns=`
/** A set of voxels, open addressing. start: its first slot; mask: slots - 1. */
struct Set { matrix: mat3x3f, offset: vec3f, start: u32, mask: u32, first: u32, count: u32 }
/** Never 0. Voxels 30 m apart may share a key, so only sets whose boxes meet may be compared. */
fn key_of(c: vec3i) -> u32 { return ((u32(c.x & 2047) << 20) | (u32(c.y & 1023) << 10) | u32(c.z & 1023)) + 1; }
fn hash(key: u32) -> u32 { let h = key * 2654435761u; return h ^ (h >> 15); }`,Ps=e=>`${Ns}
${wa(e)}
struct Box { low: array<atomic<i32>, 3>, high: array<atomic<i32>, 3>, count: atomic<u32> }
@group(0) @binding(0) var<storage, read> sets: array<Set>;
@group(0) @binding(1) var<storage, read> jobs: array<vec2u>;
@group(0) @binding(2) var<storage, read> samples: array<u32>;
@group(0) @binding(3) var<storage, read_write> table: array<atomic<u32>>;
@group(0) @binding(4) var<storage, read_write> boxes: array<Box>;
@group(0) @binding(5) var<storage, read_write> cells: array<u32>;
@compute @workgroup_size(${Ms}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let job = jobs[group.x];
  let s = sets[job.x];
  let i = job.y + thread;
  if (i >= s.count) { return; }
  let cell = vec3i(floor((s.matrix * point_of(samples[s.first + i]) + s.offset) / ${Ts}));
  for (var a = 0u; a < 3; a++) {
    if (cell[a] < atomicLoad(&boxes[job.x].low[a])) { atomicMin(&boxes[job.x].low[a], cell[a]); }
    if (cell[a] > atomicLoad(&boxes[job.x].high[a])) { atomicMax(&boxes[job.x].high[a], cell[a]); }
  }
  let key = key_of(cell);
  var slot = hash(key) & s.mask;
  loop {
    let held = atomicLoad(&table[s.start + slot]);
    if (held == key) { return; }
    if (held != 0) { slot = (slot + 1) & s.mask; continue; }
    let r = atomicCompareExchangeWeak(&table[s.start + slot], 0, key);
    if (r.exchanged) { cells[s.start + atomicAdd(&boxes[job.x].count, 1)] = key; return; } // else look again
  }
}`,Fs=`${Ns}
struct Sizes { left: u32, right: u32, cells: u32 }
@group(0) @binding(0) var<storage, read> sizes: Sizes;
@group(0) @binding(1) var<storage, read> sets: array<Set>;
@group(0) @binding(2) var<storage, read> table: array<u32>;
@group(0) @binding(3) var<storage, read> owners: array<u32>;
@group(0) @binding(4) var<storage, read> cells: array<u32>;
@group(0) @binding(5) var<storage, read> meet: array<u32>;
@group(0) @binding(6) var<storage, read_write> counts: array<atomic<u32>>;
@compute @workgroup_size(${Ms}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= sizes.cells) { return; }
  var low = 0u;
  var high = sizes.right;
  while (high - low > 1) { let k = (low + high) / 2; if (owners[k] <= id.x) { low = k; } else { high = k; } }
  let key = cells[id.x];
  for (var l = 0u; l < sizes.left; l++) {
    if (meet[l * sizes.right + low] == 0) { continue; }
    let s = sets[l];
    var slot = hash(key) & s.mask;
    loop {
      let held = table[s.start + slot];
      if (held == key) { atomicAdd(&counts[l * sizes.right + low], 1); break; }
      if (held == 0) { break; }
      slot = (slot + 1) & s.mask;
    }
  }
}`,Is=e=>`
@group(0) @binding(0) var<storage, read> left: array<u32>;
@group(0) @binding(1) var<storage, read> right: array<u32>;
@group(0) @binding(2) var<storage, read_write> counts: array<vec3u>;
@compute @workgroup_size(${Ms}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let across = arrayLength(&right) / ${e};
  let down = arrayLength(&left) / ${e};
  if (id.x >= across * down) { return; }
  var count = vec3u(0);
  for (var k = 0u; k < ${e}; k++) {
    let a = left[id.x / across * ${e} + k];
    let b = right[id.x % across * ${e} + k];
    count += vec3u(countOneBits(a & b), countOneBits(a), countOneBits(b));
  }
  counts[id.x] = count;
}`;function Ls(e){if(!e.length||!e[0].length)return[];if(e.length>e[0].length)return Ls(e[0].map((t,n)=>e.map(e=>e[n]))).map(([e,t])=>[t,e]);let t=e.length,n=e[0].length,r=Array(t+1).fill(0),i=Array(n+1).fill(0),a=Array(n+1).fill(0);for(let o=1;o<=t;o++){let t=Array(n+1).fill(1/0),s=Array(n+1).fill(!1),c=Array(n+1).fill(0),l=0;a[0]=o;do{s[l]=!0;let o=1/0,u=0;for(let d=1;d<=n;d++){if(s[d])continue;let n=-e[a[l]-1][d-1]-r[a[l]]-i[d];n<t[d]&&(t[d]=n,c[d]=l),t[d]<o&&(o=t[d],u=d)}for(let e=0;e<=n;e++)s[e]?(r[a[e]]+=o,i[e]-=o):t[e]-=o;l=u}while(a[l]);for(;l;l=c[l])a[l]=a[c[l]]}return a.flatMap((e,t)=>t&&e?[[e-1,t-1]]:[])}var Rs=(e,t)=>e.low.every((n,r)=>n<=t.high[r]&&t.low[r]<=e.high[r]);function zs(e,t){return[...e].flatMap(n=>{let[,...r]=new Set(n.views.map(({keyframe:e})=>e.piece));return r.map(r=>{let i={id:t(),views:n.views.filter(({keyframe:e})=>e.piece===r)};return n.views=n.views.filter(({keyframe:e})=>e.piece!==r),e.push(i),{from:n,into:i,piece:r}})})}function Bs(e,t,n,r,i,a){let{device:o}=e,s=e.kernel(`voxels of samples`,Ps(t)),c=e.kernel(`shared voxels`,Fs),l=e.kernel(`shared small pixels`,Is(n)),{depthToColor:u}=t,d={rotation:u.rotation,translation:u.translation},f=[],p=[],m=[],h=new Map;function g(t,n,r=!1){let i=Math.max(4,typeof n==`number`?n:n.byteLength),a=h.get(t);(!a||a.size<i||r&&a.size!==i)&&(a?.destroy(),h.set(t,e.buffer(t,r?i:2*i)));let s=h.get(t);return typeof n!=`number`&&o.queue.writeBuffer(s,0,n),s}function _(e,t,n,r=!1){let i=[],a=0;for(let{size:e}of t)i.push(a),a+=e;let s=g(e,n*a,r),c=o.createCommandEncoder();return t.forEach(({from:e,at:t,size:r},a)=>{r&&c.copyBufferToBuffer(e,n*t,s,n*i[a],n*r)}),o.queue.submit([c.finish()]),{buffer:s,starts:i,total:a}}async function v(t){if(!t.length)return;let{buffer:n,starts:r}=_(`samples`,t.map(({view:e})=>({from:e.samples,at:e.first,size:e.count})),4),i=new Float32Array(20*t.length),a=new Uint32Array(i.buffer),c=[],l=[],u=0;t.forEach((e,t)=>{let{view:{keyframe:{pose:n,piece:o},count:s}}=e,f=q(n,d),p=2**Math.max(4,Math.ceil(Math.log2(2*s)));Object.assign(e,{pose:n,piece:o,centre:f.translation}),i.set([...fr(f.rotation),...f.translation],20*t),a.set([u,p-1,r[t],s],20*t+15);for(let e=0;e<s;e+=Ms)c.push(t,e);l.push(u),u+=p});let p=new Uint32Array(new Int32Array(t.flatMap(()=>[1<<30,1<<30,1<<30,-0x40000000,-0x40000000,-0x40000000,0])).buffer),[m,h,v,y,b]=[g(`table`,4*u),g(`cells`,4*u),g(`sets`,a),g(`jobs`,new Uint32Array(c)),g(`boxes`,p)],x=o.createCommandEncoder();x.clearBuffer(m,0,4*u),o.queue.submit([x.finish()]);let[S]=await e.submit(e=>e(s,[v,y,n,m,b,h],[c.length/2]),[{buffer:b,bytes:p.byteLength}]),C=new Int32Array(S),w=e.buffer(`voxels`,4*t.reduce((e,t,n)=>e+C[7*n+6],0)),T=o.createCommandEncoder(),E=new Set(t.map(e=>e.cells)),D=0;t.forEach((e,t)=>{let[n,r,i,a,o,s,c]=C.subarray(7*t,7*t+7);Object.assign(e,{low:[n,r,i],high:[a,o,s],cells:w,at:D,size:c}),T.copyBufferToBuffer(h,4*l[t],w,4*D,4*c),D+=c}),o.queue.submit([T.finish()]);for(let e of E)e&&!f.some(t=>t.cells===e)&&e.destroy()}async function y(t,n,r){let i=t.flatMap(e=>n.map(t=>Number(Rs(e,t)&&r(e,t))));if(!i.includes(1))return t.map(()=>n.map(()=>0));let{buffer:a,starts:o,total:s}=_(`known cells`,n.map(e=>({from:e.cells,at:e.at,size:e.size})),4),l=4*i.length,u=g(`shared`,new Uint32Array(i.length)),[d]=await e.submit(e=>e(c,[g(`sizes`,new Uint32Array([t.length,n.length,s])),h.get(`sets`),h.get(`table`),g(`owners`,new Uint32Array(o)),a,g(`meet`,new Uint32Array(i)),u],[Math.ceil(s/Ms)]),[{buffer:u,bytes:l}]),f=new Uint32Array(d);return t.map((e,t)=>n.map((r,i)=>{let a=f[t*n.length+i];return a/Math.max(1,e.size+r.size-a)}))}async function b(t,r){if(!t.length||!r.length)return;let i=(e,t)=>_(e,t.map(e=>({from:e.small,at:e.nth*n,size:n})),4,!0).buffer,a=16*t.length*r.length,o=g(`pixel counts`,a),[s]=await e.submit(e=>e(l,[i(`new masks`,t),i(`recent masks`,r),o],[Math.ceil(t.length*r.length/Ms)]),[{buffer:o,bytes:a}]),c=new Uint32Array(s),u=t.flatMap((e,t)=>r.flatMap((n,i)=>{let[a,o,s]=c.subarray(4*(t*r.length+i));return a/Math.max(1,o+s-a)>=Ds&&Y(U(e.centre,n.centre))>Os?[[t,i]]:[]}));if(!u.length)return;let d=await y(t,r,()=>!0);for(let[e,n]of u)d[e][n]<Es&&(t[e].rides=r[n].rides=!0);for(let e of r)e.rides&&e.thing&&(e.thing.views.splice(e.thing.views.indexOf(e.view),1),e.thing=null)}async function x(e,t){let n=new Map;for(let{thing:e,low:t,high:r,piece:i}of f){if(!e)continue;let a=n.get(e);if(!a)n.set(e,{low:t.map(e=>e-As),high:r.map(e=>e+As),piece:i});else for(let e of[0,1,2])a.low[e]=Math.min(a.low[e],t[e]-As),a.high[e]=Math.max(a.high[e],r[e]+As)}let[r,a]=[[...n.keys()],[...n.values()]];return r.forEach(({id:n},r)=>{let i=t?.box(n),o=a[r];if(i&&e.length&&o.piece===e[0].piece)for(let e of[0,1,2])o.low[e]=Math.min(o.low[e],Math.floor(i.low[e]/Ts)),o.high[e]=Math.max(o.high[e],Math.floor(i.high[e]/Ts))}),(await i.pairs(e.map(({low:e,high:t,piece:n})=>({low:e,high:t,piece:n})),a)).map(([e,t])=>[e,r[t]])}return{get things(){return p.filter(({views:e})=>e.length)},async add(e,{things:t,samples:n,small:i},o){let s=t.length?r.add(n):null,c=t.map(({mask:t,...n},r)=>({view:{...n,keyframe:e,nth:r,get samples(){return s.buffer}},thing:null,rides:!1,pose:e.pose,piece:e.piece,centre:[0,0,0],low:[0,0,0],high:[0,0,0],cells:null,at:0,size:0,small:i,nth:r}));if(!c.length)for(let e of[n,i])e.destroy();await v(c);let l=m.flat();m.push(c);let[u]=m.length>ks?m.splice(0,1):[];await b(c,l),u?.length&&u[0].small.destroy();let d=c.filter(({rides:e})=>!e),h=await x(d,o),g=new Set,_=(e,t)=>{e.thing=t,t.views.push(e.view),g.add(t.id)},S=await o?.recognise(d.map(({view:e})=>e),h.map(([e,{id:t}])=>[e,t]))??new Map,C=new Set(S.values()),w=h.filter(([e,{id:t}])=>!S.has(e)&&!C.has(t)&&!o?.gone(t));for(let[e,t]of h)S.get(e)===t.id&&_(d[e],t);if(w.length){let e=[...new Set(w.map(([e])=>d[e]))],t=[...new Set(w.map(([,e])=>e))],n=f.filter(({thing:e})=>e&&t.includes(e)),r=await y(c,n,(t,n)=>t.piece===n.piece&&e.includes(t)),i=e.map(e=>{let i=r[c.indexOf(e)];return t.map(e=>n.reduce((t,n,r)=>n.thing===e?Math.max(t,i[r]):t,0))});for(let[n,r]of Ls(i))i[n][r]<Es||(_(e[n],t[r]),o?.met(t[r].id,e[n].view,i[n][r]))}f.push(...c);for(let e of d)e.thing||(e.thing={id:a(),views:[e.view]},p.push(e.thing));return g},async move(){let e=[],t=0;for(let n of f){let{view:{keyframe:i,count:a},pose:o,piece:s}=n;i.piece===s&&tr(i.pose,o)?n.centre=q(i.pose,d).translation:(t&&t+a>js&&(await v(e),await r.tidy(),e=[],t=0),e.push(n),t+=a)}await v(e);for(let{from:e,into:t,piece:n}of zs(p,a))for(let r of f)r.thing===e&&r.view.keyframe.piece===n&&(r.thing=t)}}}var Vs=4096,Hs=1e-4,Us=256,Ws=e=>`
struct Part { matrix: mat3x3f, offset: vec3f, first: u32, count: u32, frame: u32, centre: vec3f, radius: f32 }
@group(0) @binding(0) var<storage, read> part: Part;
@group(0) @binding(1) var<storage, read> samples: array<u32>;
${wa(e)}
fn placed(i: u32) -> vec3f { return part.matrix * point_of(samples[part.first + i]) + part.offset; }
fn counts_in(p: vec3f) -> bool { return part.radius == 0 || distance(p, part.centre) < part.radius; }`,Gs=e=>`${Ws(e)}
@group(0) @binding(2) var<storage, read_write> ranges: array<array<atomic<i32>, 6>>;
var<workgroup> low: array<atomic<i32>, 3>;
var<workgroup> high: array<atomic<i32>, 3>;
@compute @workgroup_size(${Us}) fn main(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) thread: u32) {
  if (thread < 3) { atomicStore(&low[thread], 0x7fffffff); atomicStore(&high[thread], -0x7fffffff); }
  workgroupBarrier();
  if (id.x < part.count) {
    let at = placed(id.x);
    if (counts_in(at)) {
      let p = vec3i(floor(at / ${Hs}));
      for (var a = 0; a < 3; a++) { atomicMin(&low[a], p[a]); atomicMax(&high[a], p[a]); }
    }
  }
  workgroupBarrier();
  if (thread < 3) {
    atomicMin(&ranges[part.frame][thread], atomicLoad(&low[thread]));
    atomicMax(&ranges[part.frame][thread + 3], atomicLoad(&high[thread]) + 1);
  }
}`,Ks=e=>`${Ws(e)}
@group(0) @binding(2) var<storage, read> ranges: array<array<i32, 6>>;
@group(0) @binding(3) var<storage, read_write> counts: array<atomic<u32>>;
@compute @workgroup_size(${Us}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= part.count) { return; }
  let p = placed(id.x);
  if (!counts_in(p)) { return; }
  for (var a = 0u; a < 3; a++) {
    let low = f32(ranges[part.frame][a]) * ${Hs};
    let high = f32(ranges[part.frame][a + 3]) * ${Hs};
    let bin = u32(clamp((p[a] - low) / (high - low) * ${Vs}, 0, 4095));
    atomicAdd(&counts[(part.frame * 3 + a) * ${Vs} + bin], 1);
  }
}`;function qs(e,t){let n=e.kernel(`cloud ranges`,Gs(t)),r=e.kernel(`cloud histograms`,Ks(t)),i={async measure(t,i,a){let o=i.flatMap((n,r)=>t.map(({samples:t,first:i,count:o,camera:s})=>{let c=W(n),{rotation:l,translation:u}=q({rotation:c,translation:[0,0,0]},s),d=new Float32Array(24);return d.set([...fr(l),...u]),new Uint32Array(d.buffer).set([i,o,r],15),a&&d.set([...G(c,a.centre),a.radius],20),{samples:t,part:e.buffer(`cloud part`,d),groups:Math.ceil(o/Us)}})),s=e.buffer(`cloud ranges`,new Int32Array(i.flatMap(()=>[0x7fffffff,0x7fffffff,0x7fffffff,-0x7fffffff,-0x7fffffff,-0x7fffffff]))),c=e.buffer(`cloud histograms`,12*Vs*i.length),[l,u]=await e.submit(e=>{for(let{part:t,samples:r,groups:i}of o)e(n,[t,r,s],[i]);for(let{part:t,samples:n,groups:i}of o)e(r,[t,n,s,c],[i])},[s,c]);for(let e of[s,c,...o.map(({part:e})=>e)])e.destroy();let d=new Int32Array(l),f=new Uint32Array(u);return i.map((e,t)=>{let n=f.subarray(3*t*Vs,(3*t+1)*Vs).reduce((e,t)=>e+t,0),r=e=>({low:d[6*t+e]*Hs,bin:(d[6*t+e+3]-d[6*t+e])*Hs/Vs,bins:f.subarray((3*t+e)*Vs,(3*t+e+1)*Vs)});return{count:n,at(e,t){let{low:i,bin:a,bins:o}=r(e),s=t*(n-1)+.5,c=0,l=0;for(;l<4095&&c+o[l]<s;)c+=o[l++];return i+(l+(o[l]?Math.min(1,(s-c)/o[l]):0))*a},mean(e){let{low:t,bin:i,bins:a}=r(e);return t+(a.reduce((e,t,n)=>e+t*n,0)/n+.5)*i},variance(e){let{bin:t,bins:i}=r(e),a=0,o=0;return i.forEach((e,t)=>{a+=e*t,o+=e*t*t}),(o/n-(a/n)**2)*t*t}}})},async axes(e,t){let n=Math.SQRT1_2,[r,...a]=await i.measure(e,[[...Zn],[n,-n,0,n,n,0,0,0,1],[n,0,-n,0,1,0,n,0,n],[1,0,0,0,n,-n,0,n,n]],t),o=[0,1,2].map(e=>r.variance(e)),[s,c,l]=[[0,1,0],[0,2,0],[1,2,1]].map(([e,t,n],r)=>a[r].variance(n)-(o[e]+o[t])/2),[,u,d]=cr([o[0],s,c,s,o[1],l,c,l,o[2]]).map(({vector:e})=>e);return W([...d,...u,...G(nr(d),u)])}};return i}var Js=256,Ys=e=>{let{width:t,height:n}=e;return`
@group(0) @binding(0) var<storage, read> small: array<u32>;
@group(0) @binding(1) var<storage, read> near: array<u32>;
@group(0) @binding(2) var drawn: texture_depth_2d;
@group(0) @binding(3) var<storage, read_write> counts: array<array<atomic<u32>, 2>>;
${po(`drawn`,`${t}u`,`${n}u`)}${oo(`near`,e)}
var<workgroup> both: atomic<u32>;
var<workgroup> either: atomic<u32>;
@compute @workgroup_size(${Js}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  var sum = vec2u(0);
  for (var k = 0u; k < ${go/Js}; k++) {
    let i = group.x * ${go} + thread * ${go/Js} + k;
    if (i >= ${t*n}) { break; }
    let x = i % ${t};
    let y = i / ${t};
    let z = drawn_z(group.y, x, y);
    let visible = z > 0 && nearest_at(x, y) >= z - (0.02 + 0.02 * z);
    let wanted = small[i] != 0;
    sum += vec2u(u32(visible && wanted), u32(visible || wanted));
  }
  atomicAdd(&both, sum.x);
  atomicAdd(&either, sum.y);
  workgroupBarrier();
  if (thread == 0) {
    atomicAdd(&counts[group.y][0], atomicLoad(&both));
    atomicAdd(&counts[group.y][1], atomicLoad(&either));
  }
}`},Xs=`${_o}
struct Camera { at: Rows, count: u32 }
@group(0) @binding(0) var<storage, read> camera: Camera;
@group(0) @binding(1) var<storage, read> poses: array<Rows>;
@group(0) @binding(2) var<storage, read_write> placed: array<Rows>;
fn joined(row: vec4f, m: Rows) -> vec4f { return row.x * m.x + row.y * m.y + row.z * m.z + vec4f(0, 0, 0, row.w); }
@compute @workgroup_size(16) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < camera.count) { let m = poses[id.x]; placed[id.x] = Rows(joined(camera.at.x, m), joined(camera.at.y, m), joined(camera.at.z, m)); }
}`;function Zs(e,t,n,r){let{depthToColor:i}=t,a=lo(e,t),{shot:o,small:s,near:c}=a,{width:l,height:u}=o,d=e.kernel(`compare outlines`,Ys(o)),f=e.kernel(`place outlines`,Xs),p={rotation:i.rotation,translation:i.translation};return{async scores(t,i,m){let h=m.length,g=e.buffer(`outline poses`,new Float32Array(m.flatMap(r))),_=t.map(()=>e.buffer(`outline counts`,8*h)),v=t.map(({camera:t})=>{let n=new Float32Array(16);return n.set(r(q(p,Qn(t)))),new Uint32Array(n.buffer)[12]=h,e.buffer(`outline camera`,n)}),y=e.buffer(`placed outlines`,48*h),b=await e.submit((e,r)=>t.forEach(({depth:t,mask:p},m)=>{a.encode(e,r,t,p),e(f,[v[m],g,y],[Math.ceil(h/16)]);let b=n.draw(r,i.simple,y,0,h,o);e(d,[s,c,b,_[m]],[Math.ceil(l*u/go),h])}),_);for(let e of[g,y,..._,...v])e.destroy();let x=b.map(e=>new Uint32Array(e));return m.map((e,n)=>x.reduce((e,t)=>e+t[2*n]/Math.max(1,t[2*n+1]),0)/t.length)}}}var Qs=50,$s=1500,ec=4,tc=.002,nc=.03,rc=.02,ic=.01,ac=4,oc=12,sc=.02,cc=.004,lc=5,uc=3,dc=.8,fc=Math.cos(10*Math.PI/180),pc=128,mc=256,hc=[1,0,0,0,-1,0,0,0,-1],gc=`struct Point { at: vec3f, weight: f32, normal: vec3f, pad: f32 }`,_c=({depth:{width:e,fx:t,fy:n,cx:r,cy:i}})=>`
fn normal_from(word: u32) -> vec3f {
  let p = unpack2x16snorm(word);
  let z = 1 - abs(p.x) - abs(p.y);
  let t = max(-z, 0);
  return normalize(vec3f(p + select(vec2f(t), vec2f(-t), p >= vec2f(0)), z));
}
/** Metres along the camera's axes, and m² of surface. */
fn point(i: u32, word: vec2u) -> vec4f {
  let z = f32(word.x & 8191) * 0.001;
  let p = z * vec3f((f32(i % ${e}) + 0.5 - ${r}) / ${t}, (f32(i / ${e}) + 0.5 - ${i}) / ${n}, 1);
  return vec4f(p, z * z / ${t*n} / max(-dot(normal_from(word.y), p) / max(length(p), 1e-6), ${1/lc}));
}`,vc=e=>`${_c(e)}
struct Sum { count: f32, area: f32, a: vec3f, b: vec3f } // xx, yy, zz; xy, xz, yz
const SIZE = ${e.depth.width*e.depth.height}u;
@group(0) @binding(0) var<storage, read> pixels: array<vec2u>;
@group(0) @binding(1) var<storage, read> cameras: array<mat3x3f>;
@group(0) @binding(2) var<storage, read_write> sums: array<Sum>;
var<workgroup> parts: array<Sum, ${mc}>;
@compute @workgroup_size(${mc}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(num_workgroups) groups: vec3u, @builtin(local_invocation_index) thread: u32) {
  var sum: Sum;
  for (var k = 0u; k < ${go/mc}; k++) {
    let i = group.x * ${go} + thread * ${go/mc} + k;
    if (i >= SIZE) { break; }
    let word = pixels[group.y * SIZE + i];
    if (word.y == 0) { continue; }
    let n = cameras[group.y] * normal_from(word.y);
    let area = point(i, word).w;
    sum.count += 1;
    sum.area += area;
    sum.a += area * n * n;
    sum.b += area * vec3f(n.x * n.y, n.x * n.z, n.y * n.z);
  }
  parts[thread] = sum;
  workgroupBarrier();
  for (var half_ = ${mc/2}u; half_ > 0; half_ /= 2) {
    if (thread < half_) {
      let a = parts[thread];
      let b = parts[thread + half_];
      parts[thread] = Sum(a.count + b.count, a.area + b.area, a.a + b.a, a.b + b.b);
    }
    workgroupBarrier();
  }
  if (thread == 0) { sums[group.y * groups.x + group.x] = parts[0]; }
}`,yc=e=>`${_c(e)}${gc}
struct Camera { matrix: mat3x3f, offset: vec3f }
const SIZE = ${e.depth.width*e.depth.height}u;
@group(0) @binding(0) var<storage, read> pixels: array<vec2u>;
@group(0) @binding(1) var<storage, read> cameras: array<Camera>;
@group(0) @binding(2) var<storage, read> picks: array<vec4u>;
@group(0) @binding(3) var<storage, read_write> points: array<Point>;
@compute @workgroup_size(${mc}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${$s}) { return; }
  let pick = picks[id.x];
  if (pick.w == 0) { return; }
  var left = pick.z;
  for (var i = pick.y * ${go}; i < min(SIZE, (pick.y + 1) * ${go}); i++) {
    let word = pixels[pick.x * SIZE + i];
    if (word.y == 0) { continue; }
    if (left > 0) { left--; continue; }
    let camera = cameras[pick.x];
    let p = point(i, word);
    points[id.x] = Point(camera.matrix * p.xyz + camera.offset, p.w, camera.matrix * normal_from(word.y), 0);
    return;
  }
}`,bc=e=>`${wa(e)}${gc}
struct Camera { matrix: mat3x3f, offset: vec3f }
@group(0) @binding(0) var<storage, read> samples: array<u32>;
@group(0) @binding(1) var<storage, read> cameras: array<Camera>;
@group(0) @binding(2) var<storage, read> picks: array<vec4u>;
@group(0) @binding(3) var<storage, read> which: u32;
@group(0) @binding(4) var<storage, read_write> points: array<Point>;
@compute @workgroup_size(${mc}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${$s}) { return; }
  let pick = picks[id.x];
  if (pick.w == 0 || pick.x != which) { return; }
  let camera = cameras[pick.x];
  points[id.x] = Point(camera.matrix * point_of(samples[pick.y]) + camera.offset, 1, vec3f(0), 0);
}`,xc=`${gc}
struct Shape { rows: i32, columns: i32, count: u32, wide: f32 }
/** \`matrix\`: the points' turn. at: the axis, x and z, and the base, y. free: its tilt may change. */
struct Try { matrix: mat3x3f, at: vec3f, free: u32 }
@group(0) @binding(0) var<storage, read> shape: Shape;
@group(0) @binding(1) var<storage, read> field: array<f32>;
@group(0) @binding(2) var<storage, read> points: array<Point>;
fn cell(i: i32, j: i32) -> f32 { return field[clamp(i, 0, shape.rows - 1) * shape.columns + clamp(j, 0, shape.columns - 1)]; }
fn place(p: vec3f, at: vec3f) -> vec2i { return vec2i(round(vec2f((p.y - at.y + ${nc}) / ${tc}, max(length(p.xz - at.xz), 1e-6) / ${tc}))); }
fn distance_at(c: vec2i) -> f32 {
  if (c.x < 0 || c.x >= shape.rows || c.y >= shape.columns) { return ${rc}; }
  return cell(c.x, c.y);
}`.replace(/\\`/g,"`"),Sc=`${xc}
@group(0) @binding(3) var<storage, read> tries: array<Try>;
@group(0) @binding(4) var<storage, read_write> costs: array<f32>;
var<workgroup> parts: array<f32, ${pc}>;
@compute @workgroup_size(${pc}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let one = tries[group.x];
  var sum = 0.0;
  for (var i = thread; i < shape.count; i += ${pc}) { sum += min(distance_at(place(one.matrix * points[i].at, one.at)), ${rc}); }
  parts[thread] = sum;
  workgroupBarrier();
  for (var half_ = ${pc/2}u; half_ > 0; half_ /= 2) {
    if (thread < half_) { parts[thread] += parts[thread + half_]; }
    workgroupBarrier();
  }
  if (thread == 0) { costs[group.x] = parts[0] / f32(shape.count); }
}`,Cc=`${xc}
struct Slid { turn: mat3x3f, at: vec3f, cost: f32 }
@group(0) @binding(3) var<storage, read> tries: array<Try>;
@group(0) @binding(4) var<storage, read_write> slid: array<Slid>;
const SUMS = 21; // 15 of the 5 x 5 matrix, its upper triangle row by row, 5 of the right side, and the cost
var<workgroup> sums: array<array<f32, SUMS>, ${pc}>;
var<workgroup> middle: vec3f;
var<workgroup> arm: f32;
var<workgroup> at: vec3f;
var<workgroup> turn: mat3x3f;
fn add_up(thread: u32) {
  workgroupBarrier();
  for (var half_ = ${pc/2}u; half_ > 0; half_ /= 2) {
    if (thread < half_) { for (var k = 0; k < SUMS; k++) { sums[thread][k] += sums[thread + half_][k]; } }
    workgroupBarrier();
  }
}
fn turned(w: vec3f, v: vec3f) -> vec3f {
  let t = dot(w, w);
  let u = cross(w, v);
  return v + (1 - t * (1.0 / 6 - t * (1.0 / 120 - t / 5040))) * u + (0.5 - t * (1.0 / 24 - t * (1.0 / 720 - t / 40320))) * cross(w, u);
}
fn update(scale: f32, free: bool) {
  var h: array<array<f32, 5>, 5>;
  var x: array<f32, 5>;
  var k = 0;
  for (var a = 0; a < 5; a++) {
    for (var b = a; b < 5; b++) { h[b][a] = sums[0][k]; k++; }
    h[a][a] += 0.001 * f32(shape.count);
    x[a] = -sums[0][15 + a];
  }
  for (var a = 0; a < 5; a++) {
    for (var b = 0; b < a; b++) { h[a][a] -= h[a][b] * h[a][b]; }
    h[a][a] = sqrt(max(h[a][a], 1e-12));
    for (var r = a + 1; r < 5; r++) {
      for (var b = 0; b < a; b++) { h[r][a] -= h[r][b] * h[a][b]; }
      h[r][a] /= h[a][a];
    }
  }
  for (var a = 0; a < 5; a++) {
    for (var b = 0; b < a; b++) { x[a] -= h[a][b] * x[b]; }
    x[a] /= h[a][a];
  }
  for (var a = 4; a >= 0; a--) {
    for (var b = a + 1; b < 5; b++) { x[a] -= h[b][a] * x[b]; }
    x[a] /= h[a][a];
  }
  for (var a = 0; a < 5; a++) { x[a] = clamp(x[a], -${sc}, ${sc}); }
  at += vec3f(x[0], x[1], x[2]);
  if (free) {
    let w = vec3f(clamp(x[3] / arm, -0.2, 0.2), 0, clamp(x[4] / arm, -0.2, 0.2));
    turn = mat3x3f(turned(w, turn[0]), turned(w, turn[1]), turned(w, turn[2]));
  }
}
@compute @workgroup_size(${pc}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let one = tries[group.x];
  var s: array<f32, SUMS>;
  for (var i = thread; i < shape.count; i += ${pc}) { let p = one.matrix * points[i].at; s[0] += p.x; s[1] += p.y; s[2] += p.z; }
  sums[thread] = s;
  add_up(thread);
  if (thread == 0) {
    middle = vec3f(sums[0][0], sums[0][1], sums[0][2]) / f32(shape.count);
    at = one.at;
    turn = mat3x3f(1, 0, 0, 0, 1, 0, 0, 0, 1);
  }
  workgroupBarrier();
  s = array<f32, SUMS>();
  for (var i = thread; i < shape.count; i += ${pc}) { let p = one.matrix * points[i].at - middle; s[0] += dot(p, p); }
  sums[thread] = s;
  add_up(thread);
  if (thread == 0) { arm = max(sqrt(sums[0][0] / f32(shape.count)), 0.005); }
  workgroupBarrier();
  let free = one.free != 0;
  for (var step_ = 0; step_ <= ${oc}; step_++) {
    let scale = ${sc} * pow(${cc/sc}, f32(step_) / 11);
    s = array<f32, SUMS>();
    for (var i = thread; i < shape.count; i += ${pc}) {
      let arm_ = turn * (one.matrix * points[i].at - middle);
      let p = arm_ + middle;
      let c = place(p, at);
      let away = distance_at(c);
      s[20] += min(away, ${rc});
      let j = clamp(c, vec2i(0), vec2i(shape.rows, shape.columns) - 1);
      let sh = (cell(j.x + 1, j.y) - cell(j.x - 1, j.y)) / ${2*tc};
      let sr = (cell(j.x, j.y + 1) - cell(j.x, j.y - 1)) / ${2*tc};
      let u = (p.xz - at.xz) / max(length(p.xz - at.xz), 1e-6);
      let q = arm_ / arm;
      let on = select(0.0, 1.0, free);
      let slope = array<f32, 5>(-sr * u.x, -sh, -sr * u.y, on * (sr * u.y * q.y - sh * q.z), on * (sh * q.x - sr * u.x * q.y));
      let ratio = away / scale;
      let w = 1 / ((1 + ratio * ratio) * (1 + ratio * ratio));
      var k = 0;
      for (var a = 0; a < 5; a++) {
        for (var b = a; b < 5; b++) { s[k] += slope[a] * w * slope[b]; k++; }
        s[15 + a] += slope[a] * w * away;
      }
    }
    sums[thread] = s;
    add_up(thread);
    // The last round only measures.
    if (thread == 0 && step_ < ${oc}) { update(scale, free); }
    workgroupBarrier();
  }
  // As a turn about the origin.
  if (thread == 0) { slid[group.x] = Slid(turn, at - (middle - turn * middle), sums[0][20] / f32(shape.count)); }
}`;function wc([e,t,n]){let r=[0,e,0,-e,0,-n,0,n,0],i=K(r,r);return Zn.map((e,n)=>e+r[n]+i[n]/(1+t))}var Tc=(e,t)=>{let n=t*(e.length-1),r=Math.floor(n);return e[r]+(n-r)*((e[r+1]??e[r])-e[r])};function Ec(e,t){let{device:n}=e,r=t.depth.width*t.depth.height,i=Math.ceil(r/go),a=e.kernel(`normal products`,vc(t)),o=e.kernel(`round body points`,yc(t)),s=e.kernel(`round body samples`,bc(t)),c=e.kernel(`profile costs`,Sc),l=e.kernel(`slide profiles`,Cc),u=e.buffer(`view turns`,192),d=e.buffer(`view cameras`,256),f=e.buffer(`normal products`,48*i*ec),p=e.buffer(`picks`,16*$s),m=e.buffer(`points`,32*$s),h=Array.from({length:ec},(t,n)=>e.buffer(`view number`,new Uint32Array([n])));function g(e,t){let r=Math.min($s,e),i=new Uint32Array(4*$s);for(let n=0;n<r;n++)i.set([...t(Math.floor(r>1?n*(e-1)/(r-1):0)),1],4*n);return n.queue.writeBuffer(p,0,i),r}return{async starts(t,r,_){let{profile:v,info:y}=_,b=y.round;n.queue.writeBuffer(u,0,new Float32Array(r.flatMap(({camera:e})=>fr(e.rotation)))),n.queue.writeBuffer(d,0,new Float32Array(r.flatMap(({camera:e})=>[...fr(e.rotation),...e.translation,0])));let[x]=await e.submit(e=>e(a,[t,u,f],[i,r.length]),[{buffer:f,bytes:48*i*r.length}]),S=new Float32Array(x),C=[],w=[0,0,0,0,0,0],T=0;for(let e=0;e<S.length;e+=12)C.push(T),T+=S[e],[4,5,6,8,9,10].forEach((t,n)=>{w[n]+=S[e+t]});let E=T>=Qs,D,O;if(E){let n=0;D=g(T,e=>{for(;n+1<C.length&&C[n+1]<=e;)n++;return[Math.floor(n/i),n%i,e-C[n]]}),[O]=await e.submit(e=>e(o,[t,d,p,m],[Math.ceil($s/mc)]),[m])}else{let t=r.reduce((e,t)=>e+t.count,0);if(t<Qs)return null;D=g(t,e=>{let t=0;for(;e>=r[t].count;)e-=r[t++].count;return[t,r[t].first+e,0]}),[O]=await e.submit(e=>r.forEach(({samples:t},n)=>e(s,[t,d,p,h[n],m],[Math.ceil($s/mc)])),[m])}let k=new Float32Array(O),[A,ee,j,M,N,P]=w,F=[[0,1,0],...E?cr([A,M,N,M,ee,P,N,P,j]).map(({vector:e})=>e[1]>=0?e:H(e,-1)):[]],te=F.length,ne=[...F.map(wc),...F.map(e=>K(wc(e),hc))],I=b.high-b.low,re=e=>e%te!==0,ie=[];ne.forEach((e,t)=>{let n=W(e),r=[0,1,2].map(()=>new Float32Array(D)),i=[0,0],a=0,o=0,s=0,c=0,l=0,u=0;for(let e=0;e<D;e++){let t=G(n,[k[8*e],k[8*e+1],k[8*e+2]]),d=G(n,[k[8*e+4],k[8*e+5],k[8*e+6]]),f=k[8*e+3],p=d[2]*t[0]-d[0]*t[2];t.forEach((t,n)=>{r[n][e]=t}),a+=f*d[2]*d[2],o-=f*d[2]*d[0],s+=f*d[0]*d[0],c+=f*d[2]*p,l-=f*d[0]*p,u+=f,i[0]+=t[0]/D,i[1]+=t[2]/D}let d=1e-4*u,[f,p,m,h]=[a+d,s+d,c+d*i[0],l+d*i[1]],g=f*p-o*o,[_,v,y]=r.map(e=>e.sort()),b=Math.floor((D-1)/2),x=[[(p*m-o*h)/g,(f*h-o*m)/g],[(_[0]+_[D-1])/2,(y[0]+y[D-1])/2],[_[b],y[b]]],S=Array.from({length:Math.ceil((I+2*nc)/ic)},(e,t)=>Tc(v,.02)+nc-t*ic);for(let[e,n]of x)for(let r of[...S,Tc(v,.98)-I])ie.push({d:t,at:[e,r,n]})});let ae=new Int32Array([v.rows,v.columns,D,0]),oe=[e.buffer(`profile shape`,ae),e.buffer(`profile`,v.distances)],[se,ce]=oe,le=t=>{let n=new Float32Array(16*t.length),r=new Uint32Array(n.buffer);t.forEach(({d:e,at:t},i)=>{n.set([...fr(W(ne[e])),...t],16*i),r[16*i+15]=Number(re(e))});let i=e.buffer(`tries`,n);return oe.push(i),i},ue=e.buffer(`costs`,4*ie.length),L=e.buffer(`slid`,256*ne.length);oe.push(ue,L);let R=le(ie),[de]=await e.submit(e=>e(c,[se,ce,m,R,ue],[ie.length]),[ue]),z=new Float32Array(de),fe=ne.flatMap((e,t)=>ie.map((e,t)=>t).filter(e=>ie[e].d===t).sort((e,t)=>z[e]-z[t]).slice(0,ac).map(e=>ie[e])),pe=le(fe),[me]=await e.submit(e=>e(l,[se,ce,m,pe,L],[fe.length]),[L]),he=new Float32Array(me);for(let e of oe)e.destroy();let ge=ne.map((e,t)=>{let n=16*fe.map((e,t)=>t).filter(e=>fe[e].d===t).reduce((e,t)=>he[16*t+15]<he[16*e+15]?t:e),r=K(e,[0,1,2,4,5,6,8,9,10].map(e=>he[n+e])),i=U([he[n+12],he[n+13],he[n+14]],[b.axis[0],b.low,b.axis[1]]);return{cost:he[n+15],up:[r[1],r[4],r[7]],tilts:re(t),pose:{rotation:r,translation:G(r,i)}}}),_e=e=>dc*(e===te?ge[0].cost:Math.min(ge[0].cost,ge[te].cost)),ve=[0];for(let e of ge.map((e,t)=>t).sort((e,t)=>ge[e].cost-ge[t].cost))e&&ve.length<uc&&ge[e].cost<_e(e)&&ve.every(t=>J(ge[t].up,ge[e].up)<fc)&&ve.push(e);return ve.map(e=>({pose:ge[e].pose,tilts:ge[e].tilts}))}}}var Dc=36;function Oc(e,t){let{width:n,height:r}=t.depth,i=ho(e),a=ms(e,t),o=Math.ceil(n*r/go),s=e.kernel(`views`,yo(t)),c=e.kernel(`view normals`,bo(t)),l=e.kernel(`place meshes`,xo),u=e.kernel(`score poses`,So(t)),d=e.kernel(`total scores`,Co),f=Ec(e,t),p=Zs(e,t,i,fs),m=e.buffer(`view pixels`,32*n*r),h=e.buffer(`mask boxes`,64),g=e.buffer(`score parts`,32*o*Dc),_=e=>Array.from({length:4},(t,n)=>e(n)),v=_(()=>e.buffer(`view mask`,4*Math.ceil(t.color.width*t.color.height/32))),y=_(t=>e.buffer(`view number`,new Uint32Array([t])));return{look(_){let b=Math.ceil(n*r/256),x=new Float32Array(_.flatMap(({camera:e})=>fs(Qn(e))));_.forEach(({mask:t},n)=>e.device.queue.writeBuffer(v[n],0,t)),e.submit(e=>_.forEach(({depth:t},n)=>{e(s,[y[n],t,v[n],m,h],[b]),e(c,[y[n],m],[b])}));async function S(n,r){if(!r.length)return[];if(r.length>Dc)return[...await S(n,r.slice(0,Dc)),...await S(n,r.slice(Dc))];let a=r.length,s=new Float32Array(16*a);r.forEach((e,t)=>s.set(fs(e),16*t));let c=e.buffer(`poses`,s),f=e.buffer(`cameras`,x),p=e.buffer(`counts`,new Uint32Array([_.length,a])),h=e.buffer(`placed`,48*_.length*a),v=e.buffer(`scores`,32*_.length*a),b=_.map((t,n)=>e.buffer(`range`,new Uint32Array([n*a,o]))),[C]=await e.submit((e,r)=>{e(l,[p,f,c,h],[Math.ceil(_.length*a/64)]),_.forEach((s,c)=>{let l=i.draw(r,n.simple,h,c*a,a,t.depth);e(u,[y[c],m,l,g],[o,a]),e(d,[b[c],g,v],[a])})},[v]);for(let e of[c,f,p,h,v,...b])e.destroy();let w=new Float32Array(C);return r.map((e,t)=>{let n={fit:0,rank:0,cover:0};return _.forEach((e,r)=>{let[i,o,s,c,l,u,d]=w.subarray(8*(r*a+t)),f=i/Math.max(1,l+s);n.fit+=f/_.length,n.rank+=(f+o/Math.max(1,l+c))/2/_.length,n.cover+=d/Math.max(1,u)/_.length}),{pose:e,...n}})}return{...a.look(_),judge:S,round:e=>f.starts(m,_,e),outline:(e,t)=>p.scores(_.map(({depth:e,camera:t},n)=>({depth:e,mask:v[n],camera:t})),e,t)}}}}var kc=50,Ac=.01,jc=.8,Mc=1.3,Nc=[1,0,0,0,-1,0,0,0,-1],Pc=e=>{let t=Math.cos(e),n=Math.sin(e);return[t,0,n,0,1,0,-n,0,t]},Fc=({rotation:e})=>Math.atan2(e[2]-e[6],e[0]+e[8]),Ic=e=>({rotation:Pc(Fc(e)),translation:e.translation}),Lc=({rotation:[e,t,n,r,i,a,o,s,c],translation:l})=>({rotation:[-e,-t,-n,r,i,a,-o,-s,-c],translation:l}),Rc=e=>e.reduce((e,{count:t})=>e+t,0)>=kc,zc=(e,t,n,r)=>{let i=e.at(t,Ac),a=e.at(t,.99);return{from:i,to:a,whole:a-i>jc*(r-n)}};async function Bc(e,t,{low:n,high:r},i){if(!Rc(t))return[];let a=i.map(Pc);return(await e.measure(t,a)).flatMap((e,t)=>{let i=t=>{let{from:i,to:a,whole:o}=zc(e,t,n[t],r[t]);return o?[(i+a-n[t]-r[t])/2]:[i-n[t],a-r[t]]};return i(0).flatMap(n=>i(2).map(i=>({rotation:a[t],translation:G(a[t],[n,e.at(1,.99)-r[1],i])})))})}var Vc=[0,1,0],Hc=60,Uc=[[Vc],[[0,-1,0],[1,0,0],[-1,0,0],[0,0,-1],[0,0,1]],[1,-1].flatMap(e=>[1,-1].flatMap(t=>[1,-1].map(n=>[t,e,n])))];function Wc(e){let t=Array.from({length:e},(t,n)=>Pc(2*Math.PI*n/e));return Uc.map(n=>{let r=[];return n.flatMap(n=>{if(r.some(e=>t.some(t=>Y(U(G(t,n),e))<.001)))return[];r.push(n);let i=n[0]===0&&n[2]===0,a=n[1]<0&&i?Nc:ir(n,Vc),o=i?360/e:360;return(i&&e===4?[0,45]:Array.from({length:Math.ceil(o/Hc)},(e,t)=>t*Hc)).map(e=>({side:a,angle:e*Math.PI/180}))})})}async function Gc(e,t,n,r,i){if(!Rc(t))return[];let a=[...new Set(i.map(({angle:e})=>e))],o=await e.measure(t,a.map(Pc));return i.map(({side:e,angle:t})=>{let i=Pc(t),s=o[a.indexOf(t)],c=G(W(i),r),l=[0,1,2].map(t=>{let{low:r,high:i}=Qc({rotation:e,translation:[0,0,0]},n,t),{from:a,to:o,whole:l}=zc(s,t,r,i);return t===1?o-i:l?(a+o-r-i)/2:c[t]>(a+o)/2?o-i:a-r});return{rotation:K(i,e),translation:G(i,l)}})}async function Kc(e,t,{info:n,hull:r}){if(!Rc(t))return[];let[i,a]=await e.measure(t,[[...Zn],Pc(-Math.PI/4)]),o=i.variance(0),s=i.variance(2),c=a.variance(0)-(o+s)/2,l=Math.hypot((o-s)/2,c),u=(o+s)/2,d={angle:Math.atan2(2*c,o-s)/2,ratio:Math.sqrt((u+l)/Math.max(u-l,1e-12))},f=n.flat,p=Math.min(d.ratio,f.ratio)<Mc?[0,1,2,3]:[0,2],m=[0,1,2].map(e=>i.at(e,.5));return[!1,!0].flatMap(e=>p.map(t=>{let n=Pc((e?-f.angle:f.angle)-d.angle+t*Math.PI/2),i=e?K(n,Nc):n;return{rotation:i,translation:[m[0],m[1]-Qc({rotation:i,translation:[0,0,0]},r).high,m[2]]}}))}var qc=8,Jc=.6,Yc=.02,Xc=.02;async function Zc(e,t,{info:n,hull:r}){if(!Rc(t))return[];let[i]=await e.measure(t,[[...Zn]]),a={centre:[0,1,2].map(e=>i.at(e,.5)),radius:Jc*n.diameter+Yc},[o]=await e.measure(t,[[...Zn]],a),s=o.count>=kc?a:void 0,c=await e.axes(t,s),[l]=await e.measure(t,[c],s),u=[(l.at(0,Xc)+l.at(0,.98))/2,l.mean(1),l.mean(2)];return[1,-1].flatMap(e=>Array.from({length:qc},(t,i)=>{let a=2*Math.PI*i/qc,o=Math.cos(a),s=Math.sin(a),l=K([e,0,0,0,o,-s*e,0,s,o*e],W(n.flat.axes)),{low:d,high:f}=Qc({rotation:l,translation:[0,0,0]},r,0);return{rotation:K(c,l),translation:G(c,[u[0]-(d+f)/2,u[1],u[2]])}}))}function Qc({rotation:e,translation:t},n,r=1){let i=1/0,a=-1/0;for(let o=0;o<n.length;o+=3){let s=e[3*r]*n[o]+e[3*r+1]*n[o+1]+e[3*r+2]*n[o+2]+t[r];i=Math.min(i,s),a=Math.max(a,s)}return{low:i,high:a}}function $c(e,{round:t},n){let r=Pc(n*Math.PI/180),i=[t.axis[0],0,t.axis[1]];return q(e,{rotation:r,translation:U(i,G(r,i))})}var el=12,tl=.02;async function nl(e,t,n){let r=async(e,r)=>{let i=r.map(n=>$c(e,t,n)),a=await n(i),o=a.map(({outline:e,rank:t})=>e+t),s=o.indexOf(Math.max(...o));return{pose:i[s],sum:o[s],outlines:a.map(({outline:e})=>e)}},i=360/el,a=await r(e,Array.from({length:el},(e,t)=>t*i)),o=await r(a.pose,[-10,-5,5,10].map(e=>e*i/15));return{pose:o.sum>a.sum?o.pose:a.pose,known:Math.max(...a.outlines)-Math.min(...a.outlines)>=tl}}var rl=.7,il=.85,al=.92,ol=.04,sl=.02,cl=3,ll=12,ul=2,dl=.9,fl=Math.cos(5*Math.PI/180),pl=Math.cos(45*Math.PI/180),ml=e=>e===`radial`||e===`radial_plus_handle`,hl=e=>e.rotation[4],gl=Math.cos(15*Math.PI/180),_l=.7,vl=.6,yl=3,bl=e=>Math.abs(hl(e))<gl;function xl({kind:e},t,n=!1){let r=e===`planar`&&bl(t)||ml(e)&&Math.abs(hl(t))<pl||e===`free_6dof`&&hl(t)<pl;return n?al:r?il:rl}var Sl=(e,{pose:t,fit:n,cover:r,thin:i},a=!1)=>i&&(i.outline<_l||i.length<vl)?!1:n>=xl(e,t,a)&&r>=.8,Cl=(e,t)=>e.reduce((e,n)=>t(n)>t(e)?n:e);function wl(e,t){let n=({prompts:e,count:t})=>Da(e)*Math.sqrt(t),r=[];for(let i of[...e].sort((e,t)=>Number(e.clipped)-Number(t.clipped)||n(t)-n(e)))r.length<t&&r.every(({camera:e})=>Y(U(e.translation,i.camera.translation))>.1)&&r.push(i);return r}function Tl(e,t,n){let r=Oc(e,t),i=qs(e,t),a=(e,t=!1)=>e.map(e=>({pose:e,tilts:t})),o=async(e,t,n)=>{if(!e.length)return[];let r=await n(e);return e.map((e,t)=>t).sort((e,t)=>r[t]-r[e]).slice(0,t).map(t=>e[t])};async function s(e,t,n,r,i=!1){let{info:o}=e,s=await n.judge(e,(await n.refine(e,r)).filter(n=>Qc(n,e.hull).low>t.floor-ol));if(!s.length)return null;let c={mesh:t.mesh,...Cl(s,({rank:e,pose:t})=>e+(i&&hl(t)>.999?sl:0))};if(o.kind===`radial_plus_handle`){let r=await nl(c.pose,o,async t=>{let r=await n.outline(e,t),i=await n.judge(e,t);return t.map((e,t)=>({outline:r[t],rank:i[t].rank}))}),[i]=await n.judge(e,[r.pose]);if(i.fit>=.7&&i.cover>=.8)return{mesh:t.mesh,...i,known:r.known}}if(o.kind===`box_upright`&&Sl(o,c)){let t=o.turns===1?await n.refine(e,a([Lc(c.pose)])):[];return{...c,pose:Cl(await n.slide(e,[c.pose,...t]),({rank:e})=>e).pose}}return c}async function c(e,{views:t},n,r){if(!r)return null;let{low:a,high:o}=e.info,s=o.map((e,t)=>e-a[t]),c=s.indexOf(Math.max(...s)),[[l],[u]]=await Promise.all([n.outline(e,[r.pose]),i.measure(t,[r.pose.rotation])]);return{...r,thin:{outline:l,length:(u.at(c,.98)-u.at(c,.02))/s[c]}}}async function l(e,t,n){let r=await c(e,t,n,await s(e,t,n,a(await Kc(i,t.views,e))));if(r&&Sl(e.info,r)&&r.fit>=.85)return r;let l=await Zc(i,t.cloud,e),u=await n.refine(e,a(l,!0),`medium`),d=await c(e,t,n,await s(e,t,n,a(await o(u,yl,t=>n.score(e,t,`medium`)),!0)));if(!r||!d)return r??d;let[f,p]=[r,d].map(t=>Number(Sl(e.info,t)));return p>f||p===f&&d.rank>r.rank?d:r}async function u(e,t,n){let r=null;for(let c of Wc(e.info.turns)){let l=await Gc(i,t.cloud,e.hull,t.views[0].camera.translation,c);if(!l.length)return null;let u=await n.refine(e,a(l,!0),`small`),d=await o(u,ul,t=>n.score(e,t,`small`)),f=await s(e,t,n,a(d,!0));if(f&&(!r||f.rank>r.rank)&&(r=f),r&&r.fit>=dl&&r.cover>=.8)break}return r}async function d(e,t,n){let{info:r}=e;if(r.kind===`free_6dof`)return u(e,t,n);if(ml(r.kind))return s(e,t,n,await n.round(e)??[],!0);if(r.kind===`planar`)return l(e,t,n);let c=Array.from({length:ll/r.turns},(e,t)=>t*2*Math.PI/ll);return s(e,t,n,a(await o(await Bc(i,t.cloud,r,c),cl,t=>n.score(e,t))))}return{async solve(e){let t=await n.load(e.mesh),i=r.look(e.views),{info:o}=t,{seed:l}=e;if(!l)return d(t,e,i);let u=hl(l)>fl?Ic(l):l,f=o.kind===`box_upright`||o.kind===`free_6dof`,p=o.kind===`free_6dof`||ml(o.kind)&&Math.abs(hl(u))<.999||o.kind===`planar`&&bl(u),m=await s(t,e,i,a(f?[u,Lc(u)]:[u],p)),h=o.kind===`planar`?await c(t,e,i,m):m,g=!!h&&Sl(o,h);if(g&&!e.final)return h;let _=await d(t,e,i);return g&&!(_&&Sl(o,_)&&_.rank>h.rank)?h:_}}}var El=100,Dl=.5,Ol=.7,kl=.5,Al=.8,jl=6,Ml=4,Nl=1.5,Pl=.5,Fl=.015,Il=3,Ll=.1,Rl={rotation:[0,1,0,0,0,1,1,0,0],translation:[0,0,0]},zl=({clipped:e,prompts:t,count:n})=>({whole:!e,score:Da(t)*Math.sqrt(n)}),Bl=(e,t)=>e.whole===t.whole?e.score>t.score:e.whole;function Vl({low:e,high:t},{rotation:n,translation:r}){let i=V(G(n,H(V(e,t),.5)),r),a=G(n.map(Math.abs),H(U(t,e),.5));return{low:U(i,a),high:V(i,a)}}function Hl({low:e,high:t},n,{fx:r,fy:i,cx:a,cy:o,width:s,height:c}){let l=Array.from({length:8},(r,i)=>V(G(n.rotation,[0,1,2].map(n=>(i>>n&1?t:e)[n])),n.translation));return![([,,e])=>e<.1,([,,e])=>e>jl,([e,,t])=>r*e+a*t<0,([e,,t])=>r*e+(a-s)*t>0,([,e,t])=>i*e+o*t<0,([,e,t])=>i*e+(o-c)*t>0].some(e=>l.every(e))}function Ul(e,t,n){let r=new Map,i=new Map,a=new Set,{depthToColor:o}=n,s={rotation:o.rotation,translation:o.translation},c=({pose:e})=>q(e,s),l=({anchor:e,pose:t})=>q(c(e),t);function u(e,t){let{judges:n,best:r}=e;n<Ml||Bl(zl(t),{...r,score:Nl*r.score})||(t.confirms=e.token,e.aside++,!e.fit&&e.aside>=.5*e.views&&Object.assign(e,{token:{},views:e.views+e.aside,aside:0}))}return{async learn(t,n,i,a){let o=r.get(t),s={fit:a,token:{},again:0,views:n,aside:0,judges:i.length,best:i.map(zl).reduce((e,t)=>Bl(t,e)?t:e)};a&&o?.fit?.mesh===a.mesh&&(o.fit.anchor===a.anchor&&o.fit.pose===a.pose||await e.apart(a.mesh,l(o.fit),l(a))<Fl)&&Object.assign(s,{token:o.token,again:o.again}),r.set(t,s)},telling(e,t){let n=r.get(e)?.token,i=n?t.filter(({confirms:e})=>e!==n):t;return i.length?i:t},confirmed(e){let t=r.get(e);return t?.fit&&t.again?t.fit.mesh:null},gone:e=>a.has(e),look(o,s,d,f){let p=Qn(c(o)),m=new Set,h=new Set,g=e=>{let n=r.get(e)?.fit;return n?.anchor.piece===o.piece?Vl(t[n.mesh],l(n)):null};return{box:g,gone:e=>a.has(e),async recognise(a,o){let c=[...r].flatMap(([e,t])=>{let r=g(e);return t.fit&&r&&Hl(r,p,n.depth)?[{id:e,entry:t,fit:t.fit,world:l(t.fit)}]:[]}),_=new Map,v=new Map(c.map(({id:e},t)=>[e,t])),y=o.flatMap(([e,t])=>v.has(t)?[[v.get(t),e]]:[]);if(!c.length)return _;let{sights:b,ties:x}=await e.compare(s,d,c.map(({fit:e,world:t})=>({mesh:e.mesh,pose:q(p,t)})),y.map(([e,t])=>[e,f[a[t].nth]])),S=c.map(()=>a.map(()=>0));y.forEach(([e,n],r)=>{let{support:i,excess:a,both:o,mask:s}=x[r],{fit:{mesh:l,tipped:u},world:d}=c[e],f=i/Math.max(1,s+a),p=o/Math.max(1,b[e].front);f>=xl(t[l],q(Rl,d),u)&&p>=.8&&o>=El&&(S[e][n]=f*p)});for(let[e,t]of Ls(S)){if(!S[e][t])continue;let{id:n,entry:r}=c[e];_.set(t,n),r.again++,u(r,a[t])}return c.forEach(({id:e,entry:t},n)=>{let{front:r,on:a,through:o,drawn:s}=b[n];r<Math.max(El,Dl*s)||(o>=Ol*r?(t.again||t.judges>=Ml)&&m.add(e):a>=kl*r&&(i.delete(e),a>=Al*r&&h.add(e)))}),_},met(e,t,n){let i=r.get(e);i&&(h.has(e)||n>=Pl)&&u(i,t)},end(e){let t=!1;for(let n of e)i.delete(n),t=a.delete(n)||t;let n=o.pose.translation;for(let r of m){if(e.has(r)||a.has(r))continue;let o=[...i.get(r)??[],n];i.set(r,o),o.length<Il&&Y(U(o[0],n))<Ll||(i.delete(r),a.add(r),t=!0)}return t}}}}}var Wl=.6,Gl=.8,Kl=[75,90];function ql({long:e,short:t,height:n},[r,i,a],o){let s=Math.max(r,a),c=Math.min(r,a),l=1.25,u=Wl*(o?Gl:1),d=e>=s*u&&e<=s*l&&t<=c*l,f=e>=c*u&&e<=c*l&&t<=s*l;return(d||f)&&n<=i*l&&n>=i*u}var Jl=(e,{size:t},n)=>ql(e,t,n),Yl=(e,{size:[t,n,r]},i)=>Kl.some(a=>{let o=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return[[t,r],[r,t]].some(([t,r])=>ql(e,[t*o+n*s,n*o+t*s,r],i))}),Xl=.015;function Zl(e,{size:t}){let n=[...t].sort((e,t)=>t-e);return[0,1].every(t=>e[t]>=Wl*n[t]&&e[t]<=1.25*n[t])&&e[2]<=1.25*n[2]+Xl}var Ql=40,$l=2e3,eu=2048,tu=30,nu=.02,ru=7,iu=.1,au=.05,ou=256,su=128,cu=({depth:e,color:t,depthToColor:{rotation:n,translation:r}})=>{let i=e=>`vec3f(${n.slice(3*e,3*e+3).join(`, `)})`;return`
const W = ${t.width}i;
const H = ${t.height}i;
const NONE = 0xffffffffu;
/** In the colour camera. */
fn in_color(i: u32, mm: u32) -> vec3f {
  let ray = vec3f((f32(i % ${e.width}) - ${e.cx}) / ${e.fx}, (f32(i / ${e.width}) - ${e.cy}) / ${e.fy}, 1) * f32(mm) * 0.001;
  return vec3f(dot(${i(0)}, ray), dot(${i(1)}, ray), dot(${i(2)}, ray)) + vec3f(${r.join(`, `)});
}
fn z_of(mark_: u32) -> f32 { return in_color(mark_ & 0x7ffff, mark_ >> 19).z; }
/** The colour pixel that sees it, -1 if none. */
fn pixel_of(q: vec3f) -> i32 {
  let at = round(vec2f(${t.fx}, ${t.fy}) * q.xy / q.z + vec2f(${t.cx}, ${t.cy}));
  if (!(q.z > 0 && all(at >= vec2f(0)) && all(at < vec2f(f32(W), f32(H))))) { return -1; }
  return i32(at.y) * W + i32(at.x);
}`},lu=e=>`${cu(e)}
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read_write> marks: array<atomic<u32>>;
${Lr(`depth`)}
fn mark(i: u32) {
  let mm = depth_mm(i);
  let at = vec2u(i % ${e.depth.width}, i / ${e.depth.width});
  if (mm < 100 || mm >= 8000 || any(at == vec2u(0)) || at.x == ${e.depth.width-1} || at.y == ${e.depth.height-1}) { return; }
  for (var k = 0; k < 4; k++) {
    let other = depth_mm(u32(i32(i) + array(-1, 1, -${e.depth.width}, ${e.depth.width})[k]));
    if (other == 0 || abs(f32(other) - f32(mm)) >= 25 + 0.025 * f32(mm)) { return; }
  }
  let p = pixel_of(in_color(i, mm));
  if (p >= 0) { atomicMin(&marks[p], (mm << 19) | i); }
}`,uu=e=>`${lu(e)}
@compute @workgroup_size(${ou}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < ${e.depth.width*e.depth.height}) { mark(id.x); }
}`,du=e=>`${lu(e)}
@group(0) @binding(2) var<storage, read> range: vec2u;
@group(0) @binding(3) var<storage, read> samples: array<u32>;
@compute @workgroup_size(${ou}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < range.y) { mark(samples[range.x + id.x] >> 13); }
}`,fu=e=>`${cu(e)}
@group(0) @binding(0) var<storage, read> marks: array<u32>;
@group(0) @binding(1) var<storage, read_write> rows: array<i32>;
@compute @workgroup_size(${su}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let x = i32(id.x);
  if (x >= W) { return; }
  var last = -1;
  for (var y = 0; y < H; y++) {
    if (marks[y * W + x] != NONE) { last = y; }
    rows[y * W + x] = last;
  }
  last = -1;
  for (var y = H - 1; y >= 0; y--) {
    let above = rows[y * W + x];
    if (above == y) { last = y; }
    if (last >= 0 && (above < 0 || last - y < y - above)) { rows[y * W + x] = last; }
  }
}`,pu=e=>`${cu(e)}
@group(0) @binding(0) var<storage, read> marks: array<u32>;
@group(0) @binding(1) var<storage, read> rows: array<i32>;
@group(0) @binding(2) var<storage, read_write> stack: array<i32>;
@group(0) @binding(3) var<storage, read_write> nearest: array<u32>;
fn away(x: i32, y: i32, column: i32) -> i32 { let down = rows[y * W + column] - y; return (column - x) * (column - x) + down * down; }
@compute @workgroup_size(${su}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let y = i32(id.x);
  if (y >= H) { return; }
  let first = y * W;
  var top = -1;
  for (var i = 0; i < W; i++) {
    if (rows[first + i] < 0) { continue; }
    let up = rows[first + i] - y;
    while (top >= 1) {
      let one = stack[first + top];
      let two = stack[first + top - 1];
      let a = one - two;
      let b = i - one;
      let v = rows[first + one] - y;
      let u = rows[first + two] - y;
      if (a * (v * v - up * up) + b * (v * v - u * u) - a * b * (a + b) <= 0) { break; }
      top--;
    }
    top++;
    stack[first + top] = i;
  }
  var k = 0;
  for (var i = 0; i < W; i++) {
    if (top < 0) { nearest[first + i] = NONE; continue; }
    var near = away(i, y, stack[first + k]);
    while (k < top) {
      let next = away(i, y, stack[first + k + 1]);
      if (near <= next) { break; }
      near = next;
      k++;
    }
    let column = stack[first + k];
    nearest[first + i] = marks[rows[first + column] * W + column];
  }
}`,mu=`struct Place { matrix: mat3x3f, offset: vec3f, view: u32 }`,hu=e=>`${cu(e)}${mu}
@group(0) @binding(0) var<storage, read> place: Place;
@group(0) @binding(1) var<storage, read> picks: array<u32, ${$l}>;
@group(0) @binding(2) var<storage, read> nearest: array<u32>;
@group(0) @binding(3) var<storage, read_write> points: array<vec4f>;
@compute @workgroup_size(${ou}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${$l}) { return; }
  let p = picks[id.x];
  if (nearest[p] == NONE) { return; }
  let z = z_of(nearest[p]);
  let ray = vec3f((f32(i32(p) % W) - ${e.color.cx}) / ${e.color.fx}, (f32(i32(p) / W) - ${e.color.cy}) / ${e.color.fy}, 1);
  points[id.x] = vec4f(place.matrix * (ray * z), 0);
}`,gu=e=>`${wa(e)}${mu}
@group(0) @binding(0) var<storage, read> place: Place;
@group(0) @binding(1) var<storage, read> picks: array<vec2u, ${$l}>;
@group(0) @binding(2) var<storage, read> samples: array<u32>;
@group(0) @binding(3) var<storage, read_write> points: array<vec4f>;
@compute @workgroup_size(${ou}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${$l} || picks[id.x].x != place.view) { return; }
  points[id.x] = vec4f(place.matrix * point_of(samples[picks[id.x].y]) + place.offset, 0);
}`,_u=`
@group(0) @binding(0) var<storage, read> count: u32;
@group(0) @binding(1) var<storage, read> points: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> spans: array<f32>;
var<workgroup> values: array<f32, ${eu}>;
fn quantile(share: f32) -> f32 {
  let at = share * f32(count - 1);
  let k = u32(at);
  return mix(values[k], values[min(k + 1, count - 1)], at - f32(k));
}
@compute @workgroup_size(${ou}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let angle = f32(group.x / 2) * ${Math.PI/2/tu};
  var way = select(vec3f(-sin(angle), 0, cos(angle)), vec3f(cos(angle), 0, sin(angle)), group.x % 2 == 0);
  if (group.x == 60) { way = vec3f(0, 1, 0); }
  for (var i = thread; i < ${eu}; i += ${ou}) { values[i] = select(1e30, dot(way, points[min(i, 1999)].xyz), i < count); }
  workgroupBarrier();
  for (var size = 2u; size <= ${eu}; size *= 2) {
    for (var half_ = size / 2; half_ > 0; half_ /= 2) {
      for (var n = thread; n < ${eu/2}; n += ${ou}) {
        let a = n / half_ * half_ * 2 + n % half_;
        // The first round of each size folds the two sorted halves together.
        let b = select(a + half_, a / size * size + size - 1 - a % size, half_ * 2 == size);
        if (values[a] > values[b]) { let kept = values[a]; values[a] = values[b]; values[b] = kept; }
      }
      workgroupBarrier();
    }
  }
  if (thread == 0) { spans[group.x] = quantile(0.98) - quantile(${nu}); }
}`,vu=e=>`${cu(e)}
@group(0) @binding(0) var<storage, read> box: vec4i; // left, top, and one past right and bottom
@group(0) @binding(1) var<storage, read> mask: array<u32>;
@group(0) @binding(2) var<storage, read> marks: array<u32>;
@group(0) @binding(3) var<storage, read> nearest: array<u32>;
@group(0) @binding(4) var<storage, read_write> result: array<atomic<u32>>;
fn covered(p: i32) -> bool { return ((mask[p >> 5] >> (u32(p) & 31)) & 1) != 0; }
fn z_at(p: i32) -> f32 { return select(0, z_of(nearest[p]), nearest[p] != NONE); }
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  let at = box.xy + vec2i(id.xy);
  if (any(at >= box.zw)) { return; }
  let p = at.y * W + at.x;
  if (covered(p)) {
    if (marks[p] != NONE) { atomicAdd(&result[0], 1); }
    return;
  }
  var inside = 0.0;
  for (var y = max(0, at.y - ${ru}); y <= min(H - 1, at.y + ${ru}); y++) {
    for (var x = max(0, at.x - ${ru}); x <= min(W - 1, at.x + ${ru}); x++) { if (covered(y * W + x)) { inside = max(inside, z_at(y * W + x)); } }
  }
  let z = z_at(p);
  if (inside == 0 || z == 0) { return; }
  atomicAdd(&result[1], 1);
  if (z + ${iu} < inside) { atomicAdd(&result[2], 1); }
}`,yu=e=>Array.from({length:Math.min($l,e)},(t,n)=>Math.floor(e>1?n*(e-1)/(Math.min($l,e)-1):0));function bu(e,t){let{color:n,depth:r,depthToColor:i}=t,{width:a,height:o}=n,s=a*o,c=e.kernel(`registered depth`,uu(t)),l=e.kernel(`registered samples`,du(t)),u=e.kernel(`nearest in column`,fu(t)),d=e.kernel(`nearest of all`,pu(t)),f=e.kernel(`surface points`,hu(t)),p=e.kernel(`cloud points`,gu(t)),m=e.kernel(`spans`,_u),h=e.kernel(`hidden borders`,vu(t)),g=(t,n)=>e.buffer(t,4*n),_=g(`marks of the frame`,s),v=g(`marks of the thing`,s),y=e.buffer(`no marks`,new Uint32Array(s).fill(0xffffffff)),b=g(`nearest rows`,s),x=g(`stack`,s),S=g(`nearest of the frame`,s),C=g(`nearest of the thing`,s),w=qs(e,t),T={rotation:i.rotation,translation:i.translation},E=e=>Math.ceil(e/ou);function D(e){let t=new Float32Array(e),[n,r]=Array.from({length:tu},(e,n)=>[t[2*n],t[2*n+1]]).reduce((e,t)=>t[0]*t[1]<e[0]*e[1]?t:e);return{long:Math.max(n,r),short:Math.min(n,r),height:t[60]}}let O=({rotation:e,translation:t},n)=>{let r=new Float32Array(16);return r.set([...fr(e),...t]),new Uint32Array(r.buffer)[15]=n,r};return{async see(t,n){let i=[],s=(t,n)=>{let r=e.buffer(t,n);return i.push(r),r},p=n.map(({samples:e,first:t,count:n,mask:r,camera:i})=>{let c=[],l=[a,o,0,0];r.forEach((e,t)=>{for(let n=e;n;n&=n-1){let e=32*t+31-Math.clz32(n&-n),r=e%a,i=Math.floor(e/a);c.push(e),l[0]=Math.min(l[0],r),l[1]=Math.min(l[1],i),l[2]=Math.max(l[2],r+1),l[3]=Math.max(l[3],i+1)}});let u=[Math.max(0,l[0]-ru),Math.max(0,l[1]-ru),Math.min(a,l[2]+ru),Math.min(o,l[3]+ru)],d=new Uint32Array($l);return d.set(yu(c.length).map(e=>c[e])),{samples:e,count:n,wide:u,mask:s(`mask`,r),range:s(`sample range`,new Uint32Array([t,n])),picks:s(`picks`,d),chosen:s(`points`,new Uint32Array([Math.min($l,c.length)])),box:s(`mask box`,new Int32Array(u)),place:s(`place`,O(q({rotation:i.rotation,translation:[0,0,0]},{rotation:Qn(T).rotation,translation:[0,0,0]}),0)),points:s(`surface points`,16*$l),spans:s(`spans`,244),result:s(`hidden`,12)}}),g=[Math.ceil(a/su),Math.ceil(o/su)],w=await e.submit((e,n)=>{let i=(t,n)=>{e(u,[t,b],[g[0]]),e(d,[t,b,x,n],[g[1]])};n.copyBufferToBuffer(y,_),e(c,[t,_],[E(r.width*r.height)]),i(_,S);for(let r of p)n.copyBufferToBuffer(y,v),e(l,[t,v,r.range,r.samples],[E(r.count)]),i(v,C),e(f,[r.place,r.picks,C,r.points],[E($l)]),e(m,[r.chosen,r.points,r.spans],[61]),e(h,[r.box,r.mask,_,S,r.result],[Math.ceil((r.wide[2]-r.wide[0])/16),Math.ceil((r.wide[3]-r.wide[1])/16)])},p.flatMap(({spans:e,result:t})=>[e,t]));for(let e of i)e.destroy();return p.map((e,t)=>{let[n,r,i]=new Uint32Array(w[2*t+1]);return{extent:D(w[2*t]),occluded:r>0&&i/r>=au,sampled:n}})},async whole(t){let n=t.map((e,n)=>t.slice(0,n).reduce((e,{count:t})=>e+t,0)),r=t.reduce((e,{count:t})=>e+t,0),i=new Uint32Array(2*$l).fill(0xffffffff),a=0;yu(r).forEach((e,r)=>{for(;a+1<t.length&&e>=n[a+1];)a++;i.set([a,t[a].first+e-n[a]],2*r)});let o=e.buffer(`picks`,i),s=e.buffer(`points`,new Uint32Array([Math.min($l,r)])),c=e.buffer(`cloud points`,16*$l),l=e.buffer(`spans`,244),u=t[0].camera.translation,d=t.map(({camera:{rotation:t,translation:n}},r)=>e.buffer(`place`,O({rotation:t,translation:n.map((e,t)=>e-u[t])},r))),[f]=await e.submit(e=>{t.forEach(({samples:t},n)=>e(p,[d[n],o,t,c],[E($l)])),e(m,[s,c,l],[61])},[l]);for(let e of[o,s,c,l,...d])e.destroy();return D(f)},async own(e){if(e.reduce((e,{count:t})=>e+t,0)<Ql)return null;let[t]=await w.measure(e,[await w.axes(e)]);return[0,1,2].map(e=>t.at(e,.98)-t.at(e,nu)).sort((e,t)=>t-e)}}}var xu=.67,Su=.11,Cu=.065,wu=.3;function Tu(e){let t=new Map;for(let{prompts:n}of e)for(let[e,r]of n)t.set(e,(t.get(e)??0)+r);return[...t].sort(([,e],[,t])=>t-e)}function Eu(e,t,n,r,i,a=null){let{meshes:o,names:s,prompts:c}=e,l=s.length/o.length,u=[...n.filter(({clipped:e})=>!e).map(({seen:e})=>({extent:e.extent,hidden:e.occluded})),...r?[{extent:r,hidden:!0}]:[]],d=new Set,f=new Set;o.forEach((e,t)=>{let n=e.kind===`free_6dof`||e.kind===`radial`||e.kind===`radial_plus_handle`;u.some(({extent:t,hidden:n})=>Jl(t,e,n))||e.kind===`planar`&&i&&Zl(i,e)?d.add(t):n&&u.some(({extent:t,hidden:n})=>Yl(t,e,n))&&f.add(t)});let p=d.size?d:f.size?f:new Set(a===null?[]:[a]);if(!p.size||!n.length)return{candidates:[],best:null};let m=new Float32Array(l);for(let{vector:e,area:t,clipped:r,seen:{sampled:i}}of n){let n=Math.sqrt(t)*Math.max(1,i)/t*(r?.5:1);e.forEach((e,t)=>{m[t]+=n*e})}let h=Math.hypot(...m),g=e=>m.reduce((t,n,r)=>t+n*s[e*l+r],0)/h,_=new Map([...d,...f,...a===null?[]:[a]].map(e=>[e,g(e)])),v=[...p].reduce((e,t)=>_.get(t)>_.get(e)?t:e);if(o[v].scenery)return{candidates:[],best:v};let[y,b]=Tu(t),x=b&&b[1]>=wu*y[1]?[y,b]:[y],S=new Set(x.flatMap(([e])=>c[e]??[])),C=[d,f].flatMap(e=>[...e].filter(e=>S.has(e)&&_.get(e)>=xu*_.get(v)).map(t=>({mesh:t,likeness:_.get(t),tipped:e===f})).sort((e,t)=>t.likeness-e.likeness));!C.length&&d.has(v)&&_.get(v)>=Su&&C.push({mesh:v,likeness:_.get(v),tipped:!1});let w=C.some(e=>e.likeness>=Cu)?C:[];return a!==null&&!w.some(({mesh:e})=>e===a)&&(w.push({mesh:a,likeness:_.get(a),tipped:f.has(a)}),w.sort((e,t)=>Number(e.tipped)-Number(t.tipped)||t.likeness-e.likeness)),{candidates:w,best:v}}var Du=256*2**20,Ou=8;function ku(e,t=Du){let n=new WeakMap,r=new Set,i=0;function a(e){r.delete(e)&&(i-=e.bytes,e.gpu.destroy(),e.gpu=null)}function o(t){if(!t.gpu){if(!t.host)throw Error(`${t.label} was dropped`);t.gpu=e.buffer(t.label,new Uint8Array(t.host)),i+=t.bytes}return r.delete(t),r.add(t),t.uses++,t.gpu}return{add(e){let t={gpu:e,host:null,bytes:e.size,label:e.label,uses:0},a={get buffer(){return o(t)}};return n.set(a,t),r.add(t),i+=t.bytes,a},drop(e){let t=n.get(e);a(t),t.host=null},async tidy(){for(;i>t;){let n=[],o=i-t;for(let e of r){if(o<=0||n.length===Ou)break;n.push(e),o-=e.bytes}let s=n.map(e=>e.uses),c=n.filter(({host:e})=>!e);c.length&&(await e.submit(()=>{},c.map(e=>e.gpu))).forEach((e,t)=>{c[t].host=e}),n.forEach((e,t)=>{e.uses===s[t]&&a(e)})}}}}var Au=()=>ei(e=>({get label(){return e().label},get score(){return e().score},getPose:()=>e().pose,getSize:()=>e().size,getShape:()=>e().shape,getBounds:t=>e().bounds[t]})),ju=3,Mu=2,Nu=3,Pu=.85,Fu=.4,Iu=1.5,Lu=Math.cos(15*Math.PI/180),Ru=.04,zu=.01,Bu=.5,Vu={rotation:[0,1,0,0,0,1,1,0,0],translation:[0,0,0]},Hu={x:[0,1,0,0,0,1,1,0,0],y:[...Zn],z:[0,0,1,1,0,0,0,1,0]},Uu=(e,t,n=[...Zn])=>q(e,{rotation:n,translation:t});function Wu(e,t,n,r,i,a){let o=ku(e),s=Ha(e,t),c=Bs(e,t,s.smallWords,o,Ca(e),$r),l=Ul(ws(e,t,n),n.meshes,t),u=bu(e,t),d=Lo(e,t),f=Tl(e,t,n),p=io(e,t),{depthToColor:m}=t,h={rotation:m.rotation,translation:m.translation},g=new Map,_=new Map,v=new Map,y=new Map,b=new Map,x=new Set,S=[],C=!1,w=!0,T=!0,E=!1,D=!1,O=null,k=Promise.resolve();function A(e){let t=k.then(e);return k=t.catch(()=>{}),t}let ee=({views:e})=>!S.includes(e.at(-1).keyframe.number),j=({id:e,views:t})=>l.telling(e,t),M=({pose:e})=>q(e,h),N=e=>q(Vu,M(e)),P=e=>({...e,view:e,camera:N(e.keyframe)}),F=e=>e.map(P),te=e=>wl(e.map(e=>({view:e,prompts:e.prompts,clipped:e.clipped,count:e.count,camera:N(e.keyframe)})),4).map(({view:e})=>e);function ne({large:e,medium:t,small:n}){let r=[],i=({pixels:e,...t})=>{let n=o.add(e);return r.push(n),{...t,get pixels(){return n.buffer}}};return{large:i(e),medium:i(t),small:i(n),close(){r.forEach(o.drop)}}}function I(e){if(g.get(e)?.crops.close(),!g.delete(e))return;let t=_.get(e.keyframe);--t.views||(o.drop(t.depth),_.delete(e.keyframe))}async function re(e,{depth:t,color:n},{detections:i,bits:a,words:f,shared:p,picture:m}){C&&await ie(),S=[...S,e.number].slice(-3);let h=await s.see(t,i,a.subarray(0,f*Math.max(0,...i.map(({mask:e})=>e+1))),p),{things:v}=h,y=l.look(e,t,h.masks,h.places);y.end(await c.add(e,h,y))&&(T=!1);let b=[],x=[];for(let t of c.things){let{views:n}=t,r=n.filter(t=>t.keyframe===e);if(!r.length)continue;let i=n.filter(e=>g.has(e)),a=[...i,...r],o=j(t),s=[...te(a),...te(a.filter(e=>o.includes(e)))];b.push(...r.filter(e=>s.includes(e))),x.push(...i.filter(e=>!s.includes(e)))}if(b.length){let i=b.map(({nth:e})=>v[e].mask),[a,s,c]=await Promise.all([d.make(t,n,i),u.see(t,b.map((e,t)=>({...P(e),mask:i[t]}))),r.describe(m,i)]);_.set(e,{depth:o.add(t),views:b.length}),b.forEach((e,t)=>g.set(e,{mask:i[t].slice(),crops:ne(a[t]),glance:{seen:s[t],vector:c[t],clipped:e.clipped,area:i[t].reduce((e,t)=>e+Gu(t),0)}}))}else t.destroy();n.destroy(),x.forEach(I),await o.tidy()}async function ie(){C=!1,T=!1,await c.move()}let ae=e=>i.floorAt(e.map(({keyframe:e})=>e));function oe(e,t){if(!t.length)return{floor:0,up:[0,0,1],cameras:[]};let[n]=t,r=Qn(N(n.keyframe));return{floor:ae(e)-n.keyframe.pose.translation[2],up:G(W(n.keyframe.pose.rotation),[0,0,1]),cameras:t.map(({keyframe:e})=>q(r,N(e)))}}let se=(e,t)=>!(Math.abs(e.floor-t.floor)>Ru)&&lr(ir(e.up,t.up))<=Bu&&e.cameras.every(({rotation:e,translation:n},r)=>Y(U(n,t.cameras[r].translation))<=zu&&lr(K(e,W(t.cameras[r].rotation)))<=Bu);function ce(e){let t=v.get(e.id),n=e.views.at(-1).keyframe.number,r=j(e);return e.views.length<Mu||l.gone(e.id)?null:t?le(t,r)?n:r.length>Iu*t.fitted&&ee(e)?1e9+n:null:-1}function le(e,t){return e.views.length!==t.length||e.views.at(-1)!==t.at(-1)||!se(e.setting,oe(t,e.best))}async function ue(e){let t=[...j(e)],r=te(t.filter(e=>g.has(e))),i=F(t),a=v.get(e.id),o={thing:e,views:t,best:r,setting:oe(t,r),fitted:t.length,fits:new Map,won:null,claim:a?.claim??null,part:null};a&&le(a,t)&&a.best.length===r.length&&r.every((e,t)=>e===a.best[t])&&se(a.setting,o.setting)&&Object.assign(o,{fits:a.fits,setting:a.setting,fitted:a.fitted});let s=ee(e);if(v.set(e.id,o),!r.length)return;let c=r.slice(0,ju).map(e=>g.get(e).glance),[d,p]=await Promise.all([t.some(({clipped:e})=>e)?u.whole(i):null,u.own(i)]),{candidates:m}=Eu(n,t,c,d,p,l.confirmed(e.id)),h=r[0].keyframe,y=N(h),b=ae(t),x=r.map(e=>({...P(e),mask:g.get(e).mask,crops:g.get(e).crops,depth:_.get(e.keyframe).depth.buffer})),S=[],C=({candidate:e,fit:t})=>t.fit*e.likeness;async function w(e){let{mesh:t,tipped:r}=e;if(!o.fits.has(t)){let e=a?.won?.fit.mesh===t&&a.won.anchor.piece===h.piece?q(N(a.won.anchor),a.won.pose):void 0;e&&!s&&(o.fitted=0),o.fits.set(t,await f.solve({mesh:t,views:x,cloud:i,floor:b,seed:e,final:s}))}let c=o.fits.get(t),l=!!c&&Sl(n.meshes[t],c,r)&&(!r||Math.abs(hl(c.pose))<=Lu);return l&&S.push({candidate:e,fit:c}),{fit:c,passed:l}}for(let e of m.filter(({tipped:e})=>!e).slice(0,Nu)){if(S.some(t=>e.likeness<=C(t)))continue;let{fit:t,passed:n}=await w(e);if(n?t.fit>=Pu:!S.length&&t&&t.fit<Fu)break}let T=m.find(({tipped:e})=>e);if(!S.length&&T&&await w(T),!S.length)return l.learn(e.id,e.views.length,r,null);let E=S.reduce((e,t)=>C(t)>C(e)?t:e);o.won=a?.won?.fit===E.fit?{...a.won,views:t}:{...E,anchor:h,pose:q(Qn(y),E.fit.pose),views:t},await l.learn(e.id,e.views.length,r,{mesh:E.fit.mesh,anchor:o.won.anchor,pose:o.won.pose,tipped:E.candidate.tipped})}function L({thing:e,won:t}){if(!t)return null;let r=j(e).flatMap(({keyframe:e,points:t})=>{let n=M(e);return t.map(e=>V(G(n.rotation,e),n.translation))}),{low:a,high:o}=n.meshes[t.fit.mesh];return i.partOf(t.anchor.piece,r,{pose:q(M(t.anchor),t.pose),size:o.map((e,t)=>e-a[t])})}async function R(){T=!0;let e=new Set(c.things.filter(({views:e})=>e.length>=Mu).map(({id:e})=>e)),t=[];for(let[r,i]of v){if(e.has(r)||(i.won=null),i.claim&&i.claim.of!==i.won?.fit&&(i.claim.claim.close(),i.claim=null),e.has(r)||v.delete(r),i.part=L(i),!i.won||i.part||l.gone(r))continue;let{fit:a,anchor:s,pose:c,views:u}=i.won,d=N(s);i.claim&&tr(i.claim.at,s.pose)||(i.claim?.claim.close(),i.claim={of:a,at:s.pose,claim:await p.make(await n.load(a.mesh),q(d,c),F(u))},await o.tidy()),t.push(i)}let r=({won:e,claim:t})=>e.fit.fit*t.claim.size,i=[];for(let e of t.sort((e,t)=>r(t)-r(e))){let t=null;for(let n of i){let[r]=n;if(r.won.anchor.piece===e.won.anchor.piece&&await p.covered(e.claim.claim,r.claim.claim)){t=n;break}}t?t.push(e):i.push([e])}let a=[...[...x].filter(e=>y.has(e)),...x],s=new Map,u=new Map;for(let e of i){if(n.meshes[e[0].won.fit.mesh].scenery)continue;let t=e.map(({thing:e})=>e.id),r=a.find(e=>t.includes(e))??t[0];x.add(r),s.set(r,e[0].won);for(let e of t)u.set(e,r)}b=s,z(u)}function de({fit:e,anchor:t,pose:r,views:i}){let a=n.meshes[e.mesh],{cylinder:o,sphere:s}=a,c=q(M(t),r),l=e=>dr(e,t.piece);return{label:Tu(i)[0]?.[0]??``,score:e.fit,shape:{name:a.name,glb:a.glb},pose:l(Uu(c,a.centre.map(e=>-e))),size:a.size,bounds:{box:{pose:l(c),size:a.size},cylinder:{pose:l(Uu(c,o.centre,Hu[o.axis])),radius:o.radius,height:o.height},sphere:{pose:l(c),radius:s.radius}}}}function z(e=new Map){let t=new Map,n=new Map;for(let[e,r]of b){let i=de(r),a=JSON.stringify(i);y.get(e)!==a&&t.set(e,i),n.set(e,a)}let r=new Map([...y.keys()].filter(e=>!n.has(e)).map(t=>[t,e.has(t)?{into:e.get(t)}:l.gone(t)?`gone`:`withdrawn`]));y=n,D||a.change(t,r)}async function fe(){C&&await ie();let e=c.things.flatMap(e=>{let t=ce(e);return t===null?[]:[{thing:e,order:t}]});if(e.length){let{thing:t}=e.reduce((e,t)=>t.order<e.order?t:e),n=v.get(t.id)?.won?.fit;await ue(t),T&&=v.get(t.id).won?.fit===n}return w||(T&&=[...v.values()].every(e=>e.part===L(e))),w=!0,T||await R(),await o.tidy(),e.length>0||C}async function pe(){if(!E){E=!0;try{for(;!D&&await A(fe););}catch(e){O=e}finally{E=!1}}}return{async see(e,t,n){if(O)throw O;await A(()=>re(e,t,n)),pe()},move(){C=!0,z(),pe()},look(){w=!1,pe()},async finish(){for(;E;)await k;if(O)throw O},close(){D=!0}}}function Gu(e){let t=0;for(let n=e;n;n&=n-1)t++;return t}var Ku=.0254,qu=2,Ju=.1,Yu=4,Xu=1<<18,Zu=256,Qu=40,$u=`
/** A surfel in its cell. key 0: empty. Its fields are packed; use the functions below. */
struct Cell { key: u32, offset_xy: u32, offset_z_normal_x: u32, normal_yz: u32, color_rg: u32, color_b_seen: u32, weight: f32, color_weight: f32, last: u32, tag: u32 }
const VOXEL = ${Ku}f;
const ORIGIN = vec3i(1024, 1024, 512); // x and y have 11 bits, z (up) 10: 26 m each way, and 13 m up and down
fn cell_corner(c: Cell) -> vec3f { return vec3f(vec3i(vec3u(c.key >> 21, (c.key >> 10) & 0x7ff, c.key & 0x3ff)) - ORIGIN); }
/** Metres, in the piece's world. */
fn cell_point(c: Cell) -> vec3f { return (cell_corner(c) + vec3f(unpack2x16unorm(c.offset_xy), unpack2x16unorm(c.offset_z_normal_x).x)) * VOXEL; }
/** Shorter than 1 where the frames did not agree. */
fn cell_normal(c: Cell) -> vec3f { return vec3f(unpack2x16snorm(c.offset_z_normal_x).y, unpack2x16snorm(c.normal_yz)); }
/** 0 to 1; grey if the colour camera never saw it. */
fn cell_color(c: Cell) -> vec3f { return select(vec3f(0.5), vec3f(unpack2x16unorm(c.color_rg), unpack2x16unorm(c.color_b_seen).x), c.color_weight > 0); }
/** In how many frames. A surfel is confirmed from the second on. */
fn cell_seen(c: Cell) -> u32 { return c.color_b_seen >> 16; }
`,ed=`${$u}
fn set_offset(c: ptr<function, Cell>, offset: vec3f) {
  (*c).offset_xy = pack2x16unorm(offset.xy);
  (*c).offset_z_normal_x = ((*c).offset_z_normal_x & 0xffff0000) | (pack2x16unorm(vec2f(offset.z, 0)) & 0xffff);
}
fn set_normal(c: ptr<function, Cell>, normal: vec3f) {
  (*c).offset_z_normal_x = ((*c).offset_z_normal_x & 0xffff) | (pack2x16snorm(vec2f(0, normal.x)) & 0xffff0000);
  (*c).normal_yz = pack2x16snorm(normal.yz);
}
/** 0 outside the map. */
fn key_of(cell: vec3i) -> u32 {
  let at = cell + ORIGIN;
  if (any(at < vec3i(0)) || any(at >= 2 * ORIGIN)) { return 0; }
  return (u32(at.x) << 21) | (u32(at.y) << 10) | u32(at.z);
}`,td=e=>`
struct Entry { key: atomic<u32>, slot: atomic<u32> }
@group(0) @binding(${e}) var<storage, read_write> table: array<Entry>;
fn hash(key: u32) -> u32 {
  var h = key;
  h = (h ^ (h >> 16)) * 0x85ebca6b;
  h = (h ^ (h >> 13)) * 0xc2b2ae35;
  return h ^ (h >> 16);
}
/** Its entry, and whether this call made it. */
fn insert(key: u32) -> vec2u {
  let mask = arrayLength(&table) - 1;
  var h = hash(key) & mask;
  loop {
    let held = atomicLoad(&table[h].key);
    if (held == key) { return vec2u(h, 0); }
    if (held != 0) { h = (h + 1) & mask; continue; }
    let r = atomicCompareExchangeWeak(&table[h].key, 0, key);
    if (r.exchanged) { return vec2u(h, 1); } // else look at the same entry again: it may have failed for no reason
  }
}
/** Of a key that is in the table. */
fn entry_of(key: u32) -> u32 {
  let mask = arrayLength(&table) - 1;
  var h = hash(key) & mask;
  loop {
    let held = atomicLoad(&table[h].key);
    if (held == key || held == 0) { return h; } // never 0, but a mistake must not hang the GPU
    h = (h + 1) & mask;
  }
}`,nd=`struct Counts { used: atomic<u32>, confirmed: atomic<u32>, touched: atomic<u32>, outside: atomic<u32> }`,rd=`
/** A depth pixel as a piece of surface. cell: its cell's key, from pass 2 on its slot. 0: not used. */
struct Sample { point: vec3f, weight: f32, normal: vec3f, colored: f32, color: vec3f, cell: u32 }`,id=`${ed}${rd}${nd}
struct Cameras { color_from_depth: mat3x3f, offset: vec3f, depth_lens: vec4f, color_lens: vec4f, depth_size: vec2i, color_size: vec2i }
struct View { rotation: mat3x3f, translation: vec3f, frame: u32, since: u32 }
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> view: View;
@group(0) @binding(2) var<storage, read> depth: array<u32>;
@group(0) @binding(3) var picture: texture_2d<f32>;
@group(0) @binding(4) var<storage, read_write> samples: array<Sample>;
@group(0) @binding(5) var<storage, read_write> cells: array<Cell>;
@group(0) @binding(6) var<storage, read_write> counts: Counts;
${td(7)}
${Lr(`depth`)}
fn metres(p: vec2i) -> f32 { return f32(depth_mm(u32(p.y * cameras.depth_size.x + p.x))) * 0.001; }
/** In the colour camera's frame. */
fn camera_point(p: vec2i, z: f32) -> vec3f {
  return cameras.color_from_depth * vec3f((vec2f(p) - cameras.depth_lens.zw) / cameras.depth_lens.xy * z, z) + cameras.offset;
}
fn bilinear(at: vec2f) -> vec3f {
  let low = floor(at);
  let part = at - low;
  let p = vec2i(low);
  let q = min(p + 1, cameras.color_size - 1);
  return mix(mix(textureLoad(picture, p, 0).rgb, textureLoad(picture, vec2i(q.x, p.y), 0).rgb, part.x),
             mix(textureLoad(picture, vec2i(p.x, q.y), 0).rgb, textureLoad(picture, q, 0).rgb, part.x), part.y);
}
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let width = u32((cameras.depth_size.x + 1) / ${qu});
  let p = vec2i(vec2u(id.x % width, id.x / width) * ${qu});
  if (p.y >= cameras.depth_size.y) { return; }
  samples[id.x].cell = 0;
  if (any(p == vec2i(0)) || any(p == cameras.depth_size - 1)) { return; }
  let z = metres(p);
  var steps = array<vec2i, 4>(vec2i(1, 0), vec2i(-1, 0), vec2i(0, 1), vec2i(0, -1));
  var around: array<vec3f, 4>;
  var good = z >= ${Ju} && z < 8;
  for (var k = 0; k < 4; k++) {
    let other = metres(p + steps[k]);
    good = good && other > 0 && abs(other - z) < 0.025 + 0.025 * z;
    around[k] = camera_point(p + steps[k], other);
  }
  if (!good) { return; }
  let here = camera_point(p, z);
  let across = cross(around[2] - around[3], around[0] - around[1]);
  let normal = across / max(length(across), 1e-12);
  let facing = -dot(normal, here) / z;
  if (!(facing > 0.25)) { return; }

  let pixel = here.xy / here.z * cameras.color_lens.xy + cameras.color_lens.zw;
  let colored = here.z > 0 && all(pixel >= vec2f(0)) && all(pixel <= vec2f(cameras.color_size - 1)); // depth sees wider than colour
  let point = view.rotation * here + view.translation;
  let key = key_of(vec3i(floor(point * ${1/Ku}f)));
  if (key == 0) { atomicAdd(&counts.outside, 1); return; }
  var color = vec3f(0);
  if (colored) { color = bilinear(pixel); }
  samples[id.x] = Sample(point, 2 * min(facing, 1), view.rotation * normal, f32(colored), color, key);
  let entry = insert(key);
  if (entry.y == 1) {
    let slot = atomicAdd(&counts.used, 1);
    cells[slot].key = key;
    atomicStore(&table[entry.x].slot, slot + 1);
  }
}`,ad=`${rd}${nd}
@group(0) @binding(0) var<storage, read_write> samples: array<Sample>;
@group(0) @binding(1) var<storage, read_write> marks: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> touched: array<u32>;
@group(0) @binding(3) var<storage, read_write> counts: Counts;
${td(4)}
const TAKEN = 0x80000000u;
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&samples) || samples[id.x].cell == 0) { return; }
  let slot = atomicLoad(&table[entry_of(samples[id.x].cell)].slot);
  samples[id.x].cell = slot;
  if (atomicOr(&marks[slot - 1], TAKEN) == 0) {
    let number = atomicAdd(&counts.touched, 1);
    touched[number] = slot - 1;
    atomicOr(&marks[slot - 1], number + 1);
  }
}`,od=12,sd=`${rd}
override scale: f32;
@group(0) @binding(0) var<storage, read> samples: array<Sample>;
@group(0) @binding(1) var<storage, read_write> marks: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> sums: array<atomic<i32>>;
fn add(at: u32, value: f32) { atomicAdd(&sums[at], i32(floor(value * scale + 0.5))); }
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&samples)) { return; }
  let s = samples[id.x];
  if (s.cell == 0) { return; }
  let at = ((atomicLoad(&marks[s.cell - 1]) & 0x7fffffff) - 1) * ${od};
  let w = min(s.weight, ${Yu});
  let offset = fract(s.point * ${1/Ku}f);
  for (var k = 0u; k < 3; k++) {
    add(at + k, offset[k] * w);
    add(at + 3 + k, s.normal[k] * w);
    add(at + 7 + k, s.color[k] * w * s.colored);
  }
  add(at + 6, w);
  add(at + 10, w * s.colored);
  atomicAdd(&sums[at + 11], 1);
}`,cd=`${ed}${nd}
override scale: f32;
struct View { rotation: mat3x3f, translation: vec3f, frame: u32, since: u32 }
@group(0) @binding(0) var<storage, read> view: View;
@group(0) @binding(1) var<storage, read> touched: array<u32>;
@group(0) @binding(2) var<storage, read_write> marks: array<u32>;
@group(0) @binding(3) var<storage, read_write> sums: array<i32>;
@group(0) @binding(4) var<storage, read_write> cells: array<Cell>;
@group(0) @binding(5) var<storage, read_write> counts: Counts;
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= atomicLoad(&counts.touched)) { return; }
  let slot = touched[id.x];
  marks[slot] = 0;
  var s: array<f32, ${od}>;
  for (var k = 0u; k < ${od}; k++) { s[k] = f32(sums[id.x * ${od} + k]); sums[id.x * ${od} + k] = 0; }
  if (s[6] <= 0) { return; }
  let offset = vec3f(s[0], s[1], s[2]) / s[6];
  let normal = vec3f(s[3], s[4], s[5]) / s[6];
  var cell = cells[slot];
  let seen = cell_seen(cell);
  let before = cell_normal(cell);
  if (seen > 0 && dot(before, normal) <= 0.75) { return; } // another surface in the same cell
  let weight = s[6] / scale / s[11];
  let color_weight = s[10] / scale / s[11];
  cell.weight += weight;
  cell.color_weight += color_weight;
  let part = weight / cell.weight;
  let was = vec3f(unpack2x16unorm(cell.offset_xy), unpack2x16unorm(cell.offset_z_normal_x).x);
  set_offset(&cell, mix(was, offset, part));
  set_normal(&cell, mix(before, normal, part));
  var color = vec3f(unpack2x16unorm(cell.color_rg), unpack2x16unorm(cell.color_b_seen).x);
  if (s[10] > 0) { color = mix(color, vec3f(s[7], s[8], s[9]) / s[10], color_weight / cell.color_weight); }
  cell.color_rg = pack2x16unorm(color.rg);
  cell.color_b_seen = (pack2x16unorm(vec2f(color.b, 0)) & 0xffff) | (min(seen + 1, 0xffff) << 16);
  cell.last = view.frame;
  if (seen == 0 || cell.tag >= view.since) { cell.tag = view.frame; } // another run's keeps its own
  cells[slot] = cell;
  if (seen == 1) { atomicAdd(&counts.confirmed, 1); }
}`,ld=`${nd}
@group(0) @binding(0) var<storage, read_write> counts: Counts;
@compute @workgroup_size(1) fn main() { atomicStore(&counts.touched, 0); }`,ud=`${ed}
/** turn: quaternion x, y, z, w. chain: the unbroken run of tracking it belongs to. */
struct Step { turn: vec4f, shift: vec3f, number: u32, chain: u32, piece: u32 }
struct Steps { count: u32, piece: u32, all: array<Step> }
@group(0) @binding(0) var<storage, read> steps: Steps;
@group(0) @binding(1) var<storage, read_write> cells: array<Cell>;
/** The last keyframe at or before the frame, else the first one. */
fn step_of(frame: u32) -> u32 {
  var low = 0u;
  var high = steps.count;
  while (high - low > 1) {
    let middle = (low + high) / 2;
    if (steps.all[middle].number <= frame) { low = middle; } else { high = middle; }
  }
  return low;
}
fn turned(q: vec4f, v: vec3f) -> vec3f { return v + 2 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&cells)) { return; }
  var cell = cells[id.x];
  if (cell.key == 0) { return; }
  let own = steps.all[step_of(cell.tag)].piece;
  if (own != steps.piece) { cells[id.x] = Cell(); return; }
  if (steps.all[step_of(cell.last)].piece != own) { cell.last = cell.tag; }
  let low = step_of(cell.last);
  let before = steps.all[low];
  var turn = before.turn;
  var shift = before.shift;
  if (low + 1 < steps.count && steps.all[low + 1].chain == before.chain && cell.last > before.number) {
    let after = steps.all[low + 1];
    let part = f32(cell.last - before.number) / f32(after.number - before.number);
    turn = normalize(mix(turn, select(after.turn, -after.turn, dot(turn, after.turn) < 0), part));
    shift = mix(shift, after.shift, part);
  }
  let scaled = (turned(turn, cell_point(cell)) + shift) * ${1/Ku}f;
  set_normal(&cell, turned(turn, cell_normal(cell)));
  set_offset(&cell, fract(scaled));
  cell.key = key_of(vec3i(floor(scaled)));
  cells[id.x] = cell;
}`,dd=(e,t)=>`${ed}
@group(0) @binding(0) var<storage, read_write> cells: array<Cell>;
${td(1)}
${e}
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&cells)) { return; }
  let cell = cells[i];
  let kept = cell.key != 0 && cell_seen(cell) > 0;
  ${t}
}`,fd=`@group(0) @binding(2) var<storage, read_write> heaviest: array<atomic<u32>>;`,pd=dd(fd,`if (kept) { atomicMax(&heaviest[insert(cell.key).x], bitcast<u32>(cell.weight)); }`),md=dd(fd,`if (!kept) { return; }
  let entry = entry_of(cell.key);
  if (atomicLoad(&heaviest[entry]) == bitcast<u32>(cell.weight)) { atomicMax(&table[entry].slot, i + 1); }`),hd=dd(`${nd}
@group(0) @binding(2) var<storage, read_write> counts: Counts;`,`if (!kept) { cells[i] = Cell(); return; }
  if (atomicLoad(&table[entry_of(cell.key)].slot) != i + 1) { cells[i] = Cell(); return; }
  if (cell_seen(cell) > 1) { atomicAdd(&counts.confirmed, 1); }`),gd=`${ed}${nd}
@group(0) @binding(0) var<storage, read> cells: array<Cell>;
@group(0) @binding(1) var<storage, read_write> packed: array<Cell>;
@group(0) @binding(2) var<storage, read_write> counts: Counts;
@compute @workgroup_size(${Zu}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&cells) && cells[id.x].key != 0) { packed[atomicAdd(&counts.used, 1)] = cells[id.x]; }
}`,_d=4096,vd=(e,t)=>`${ed}
struct Facing { up: vec3f, parts: u32, e: vec3f, f: vec3f }
@group(0) @binding(0) var<storage, read> facing: Facing;
${e}
@group(0) @binding(2) var<storage, read_write> sums: array<mat3x3f>;
var<workgroup> scratch: array<mat3x3f, ${Zu}>;
fn term(i: u32) -> mat3x3f { ${t} }
@compute @workgroup_size(${Zu}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  var sum = mat3x3f();
  for (var i = thread; i < ${_d}; i += ${Zu}) { sum += term(group.x * ${_d} + i); }
  scratch[thread] = sum;
  workgroupBarrier();
  for (var half = ${Zu/2}u; half > 0; half /= 2) {
    if (thread < half) { scratch[thread] += scratch[thread + half]; }
    workgroupBarrier();
  }
  if (thread == 0) { sums[group.x] = scratch[0]; }
}`,yd=vd(`@group(0) @binding(1) var<storage, read> cells: array<Cell>;`,`
  if (i >= arrayLength(&cells)) { return mat3x3f(); }
  let cell = cells[i];
  if (cell.key == 0 || cell_seen(cell) < 2) { return mat3x3f(); }
  let n = cell_normal(cell);
  let up = abs(dot(n, facing.up));
  if (up >= 0.95) { return mat3x3f(n * n, n.xxy * n.yzz, vec3f(0)); }
  if (up >= 0.15) { return mat3x3f(); }
  let angle = 4 * atan2(dot(n, facing.f), dot(n, facing.e));
  let v = vec2f(cos(angle), sin(angle));
  return mat3x3f(vec3f(0), vec3f(0), v.xxy * v.xyy);`),bd=vd(`@group(0) @binding(1) var<storage, read> parts: array<mat3x3f>;`,`if (i >= facing.parts) { return mat3x3f(); } return parts[i];`);function xd(e,{color:t,depth:n,depthToColor:r}){let{device:i}=e,a=new Map,o=Math.ceil(n.width/qu)*Math.ceil(n.height/qu),s=[Math.ceil(o/Zu)],c=Math.min(o,(Math.ceil(Ku*n.fx/qu/Ju)+1)**2),l=2**Math.floor(Math.log2((2**31-1)/(c*Yu))),u=new ArrayBuffer(112);new Float32Array(u).set([...fr(r.rotation),...r.translation,0,n.fx,n.fy,n.cx,n.cy,t.fx,t.fy,t.cx,t.cy]),new Int32Array(u).set([n.width,n.height,t.width,t.height],24);let d=e.buffer(`map cameras`,new Uint8Array(u)),f=e.buffer(`map view`,80),p=e.buffer(`map samples`,48*o),m=e.buffer(`touched cells`,4*o),h=e.buffer(`cell sums`,48*o),g=(t,n,r)=>e.kernel(`map: ${t}`,n,r),_=g(`observe`,id),v=g(`mark`,ad),y=g(`add`,sd,{scale:l}),b=g(`fuse`,cd,{scale:l}),x=g(`end frame`,ld),S=g(`move`,ud),C=g(`claim`,pd),w=g(`choose`,md),T=g(`settle`,hd),E=g(`pack up`,gd),D=g(`sum cells`,yd),O=g(`sum parts`,bd),k=e.buffer(`facing`,48),A=e.buffer(`sums of cells`,48*_d),ee=e.buffer(`sum of cells`,48),j=t=>({cells:e.buffer(`cells`,Qu*t),marks:e.buffer(`cell marks`,4*t),table:e.buffer(`cell table`,16*t),counts:e.buffer(`cell counts`,16),capacity:t,most:0,frame:0});async function M(t){t.most=new Uint32Array((await e.submit(()=>{},[t.counts]))[0])[0]}let N=e.buffer(`heaviest`,8*Xu),P=e.buffer(`map moves`,12304);function F(t,n){return n.size>=t?n:(n.destroy(),e.buffer(n.label,Math.max(t,2*n.size)))}function te(t){N=F(8*t.capacity,N);let n=i.createCommandEncoder(),r=[Math.ceil(t.capacity/Zu)];n.clearBuffer(t.table),n.clearBuffer(N),n.clearBuffer(t.counts,4,4),i.queue.submit([n.finish()]),e.submit(e=>{e(C,[t.cells,t.table,N],r),e(w,[t.cells,t.table,N],r),e(T,[t.cells,t.table,t.counts],r)})}function ne(t,n){let{capacity:r}=t;for(;r<n;)r*=2;let a=e.buffer(`cells`,Qu*r),o=i.createCommandEncoder(),s=e.buffer(`cell marks`,4*r);o.copyBufferToBuffer(t.cells,0,a,0,t.cells.size),o.clearBuffer(a,t.cells.size),o.clearBuffer(s),i.queue.submit([o.finish()]);for(let e of[t.cells,t.marks,t.table])e.destroy();Object.assign(t,{cells:a,marks:s,table:e.buffer(`cell table`,16*r),capacity:r}),te(t)}async function I(e,t){e.most+t>e.capacity&&await M(e),e.most+t>e.capacity&&ne(e,e.most+t)}let re=({cells:e,marks:t,table:n,counts:r})=>[e,t,n,r].forEach(e=>e.destroy());function ie(e){let t={...j(e.capacity),most:e.most,frame:e.frame},n=i.createCommandEncoder();return n.copyBufferToBuffer(e.cells,t.cells),n.copyBufferToBuffer(e.counts,t.counts),n.clearBuffer(t.marks),i.queue.submit([n.finish()]),t}async function ae(t){let n=e.buffer(`cells`,t.cells.size),r=t.cells;e.submit((e,i)=>{i.clearBuffer(n),i.clearBuffer(t.counts,0,4),e(E,[r,n,t.counts],[Math.ceil(t.capacity/Zu)])}),t.cells=n,r.destroy(),await M(t)}async function oe(e,t){await Promise.all([M(t),M(e)]),e.most+t.most>e.capacity&&ne(e,e.most+t.most);let n=i.createCommandEncoder();n.copyBufferToBuffer(t.cells,0,e.cells,Qu*e.most,Qu*t.most),i.queue.submit([n.finish()]),e.most+=t.most,e.frame=Math.max(e.frame,t.frame),i.queue.writeBuffer(e.counts,0,new Uint32Array([e.most]))}return{async fuse({number:t,color:n,depth:r},{rotation:c,translation:l},u,g){let S=a.get(u);S||a.set(u,S=j(Xu)),await I(S,o);let C=new ArrayBuffer(f.size);new Float32Array(C).set([...fr(c),...l]),new Uint32Array(C).set([t,g],15),i.queue.writeBuffer(f,0,C);let{cells:w,marks:T,table:E,counts:D}=S;e.submit(e=>{e(_,[d,f,r,n,p,w,D,E],s),e(v,[p,T,m,D,E],s),e(y,[p,T,h],s),e(b,[f,m,T,h,w,D],s),e(x,[D],[1])}),S.most+=o,S.frame=t},async move(t){let n=new Map;for(let r of new Set(t.map(e=>e.from))){let o=a.get(r),s=t.filter(e=>e.from===r),[c,...l]=new Set(s.map(({keyframe:e})=>e.piece));if(!o)continue;let u=new ArrayBuffer(16+48*s.length);s.forEach(({keyframe:e,by:t},n)=>{new Float32Array(u,16+48*n,7).set([...X(t.rotation),...t.translation]),new Uint32Array(u,16+48*n+28,3).set([e.number,e.chain,e.piece])}),P=F(u.byteLength,P);let d=[...l.map(e=>({piece:e,side:ie(o)})),{piece:c,side:o}];for(let{piece:t,side:r}of d)new Uint32Array(u).set([s.length,t]),i.queue.writeBuffer(P,0,u),e.submit(e=>e(S,[P,r.cells],[Math.ceil(r.capacity/Zu)])),l.length&&await ae(r),n.set(t,[...n.get(t)??[],r])}for(let[e,...t]of n.values()){for(let n of t)await oe(e,n);te(e)}for(let{from:e}of t)a.delete(e);for(let[e,[t,...r]]of n)a.set(e,t),r.forEach(re)},async facing(t,[n,r,o]){let s=a.get(t);if(!s)return{level:[0,0,0,0,0,0,0,0,0],headings:[0,0,0]};let c=new Float32Array([...n,0,...r,0,...o,0]),l=Math.ceil(s.capacity/_d);new Uint32Array(c.buffer)[3]=l,i.queue.writeBuffer(k,0,c);let[u]=await e.submit(e=>{e(D,[k,s.cells,A],[l]),e(O,[k,A,ee],[1])},[ee]),[d,f,p,,m,h,g,,_,v,y]=new Float32Array(u);return{level:[d,m,h,m,f,g,h,g,p],headings:[_,v,y]}},surfels(e){let t=a.get(e);return t?{cells:t.cells,counts:t.counts,stride:Qu,frame:t.frame}:null}}}var Sd=256,Cd=128,wd=`struct View { clip_from_world: mat4x4f, first: u32, frame: u32, size: vec2u }`,Td=(e,t)=>`${$u}${wd}
@group(0) @binding(0) var<storage, read> view: View;
@group(0) @binding(1) var<storage, read> cells: array<Cell>;
/** Bits of the nearest depth, inverted, so that 0 is empty. As a positive f32's bits sort as it does, none are lost. */
@group(0) @binding(2) var<storage, read_write> nearest: array<atomic<u32>>;
${e}
fn emit(at: u32, z: f32, i: u32) { ${t} }
fn side(a: vec2f, b: vec2f, p: vec2f) -> f32 { return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x); }

@compute @workgroup_size(${Sd}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= arrayLength(&cells)) { return; }
  let cell = cells[i];
  // One not confirmed yet shows only in the frame that found it.
  if (cell.key == 0 || (cell_seen(cell) < 2 && cell.last != view.frame)) { return; }
  let size = vec2f(view.size);
  let point = cell_point(cell);
  let normal = normalize(cell_normal(cell));
  let across = normalize(cross(normal, select(vec3f(0, 0, 1), vec3f(1, 0, 0), abs(normal.z) > 0.7))) * VOXEL * 0.75; // overlapping, so
  let along = normalize(cross(normal, across)) * VOXEL * 0.75; // that surfaces have no gaps
  var corners = array<vec3f, 4>(point - across - along, point + across - along, point + across + along, point - across + along);
  var low = size;
  var high = vec2f(0);
  for (var k = 0; k < 4; k++) {
    let clip = view.clip_from_world * vec4f(corners[k], 1);
    if (clip.w <= 0 || clip.z < 0 || clip.z > clip.w) { return; }
    let ndc = clip.xyz / clip.w;
    corners[k] = vec3f((ndc.xy * vec2f(0.5, -0.5) + 0.5) * size, ndc.z); // pixels, y down
    low = min(low, corners[k].xy);
    high = max(high, corners[k].xy);
  }
  if (any(high < vec2f(0)) || any(low >= size)) { return; }
  let a = corners[1] - corners[0];
  let b = corners[3] - corners[0];
  let area = a.x * b.y - a.y * b.x;
  if (area >= 0) { return; } // seen from behind: walls do not hide the room from outside
  let middle = (corners[0] + corners[2]) / 2;
  if (area > -2) { // too small to be sure of covering a pixel's centre
    if (all(middle.xy >= vec2f(0)) && all(middle.xy < size)) { emit(u32(middle.y) * view.size.x + u32(middle.x), middle.z, i); }
    return;
  }
  let first = vec2u(clamp(max(floor(low), middle.xy - ${Cd/2}), vec2f(0), size));
  let end = vec2u(clamp(min(ceil(high), middle.xy + ${Cd/2}), vec2f(0), size));
  for (var y = first.y; y < end.y; y++) {
    for (var x = first.x; x < end.x; x++) {
      let p = vec2f(vec2u(x, y)) + 0.5;
      if (side(corners[0].xy, corners[1].xy, p) > 0 || side(corners[1].xy, corners[2].xy, p) > 0
        || side(corners[2].xy, corners[3].xy, p) > 0 || side(corners[3].xy, corners[0].xy, p) > 0) { continue; }
      // On a plane, depth after projection changes evenly across the picture.
      let d = p - corners[0].xy;
      let z = corners[0].z + ((d.x * b.y - d.y * b.x) * a.z + (a.x * d.y - a.y * d.x) * b.z) / area;
      emit(y * view.size.x + x, clamp(z, 0, 1), i);
    }
  }
}`,Ed=Td(``,`atomicMax(&nearest[at], ~bitcast<u32>(z));`),Dd=Td(`@group(0) @binding(3) var<storage, read_write> winner: array<atomic<u32>>;`,`if (~bitcast<u32>(z) + 16 >= atomicLoad(&nearest[at])) { atomicMax(&winner[at], view.first + i + 1); }`),Od=`${$u}${wd}
@group(0) @binding(0) var<storage, read> view: View;
@group(0) @binding(1) var<storage, read> cells: array<Cell>;
@group(0) @binding(2) var<storage, read_write> nearest: array<u32>;
@group(0) @binding(3) var<storage, read_write> winner: array<u32>;
@group(0) @binding(4) var color: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(5) var depth: texture_storage_2d<r32float, write>;
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= view.size)) { return; }
  let at = id.y * view.size.x + id.x;
  let number = winner[at];
  let mine = number > view.first && number <= view.first + arrayLength(&cells);
  if (!mine && (number > 0 || view.first > 0)) { return; }
  let i = select(0, number - view.first, mine);
  textureStore(color, id.xy, select(vec4f(0), vec4f(cell_color(cells[max(i, 1) - 1]), 1), i > 0));
  textureStore(depth, id.xy, vec4f(select(1, bitcast<f32>(~nearest[at]), i > 0)));
  nearest[at] = 0;
  winner[at] = 0;
}`;function kd(e){let{device:t}=e,n=[],r=e.kernel(`raster: depth`,Ed),i=e.kernel(`raster: winner`,Dd),a=e.kernel(`raster: resolve`,Od),o=null;function s(){if(o){for(let e of[o.nearest,o.winner,o.drawing.color,o.drawing.depth])e.destroy();o=null}}function c(n,r){s();let i=(e,i)=>t.createTexture({label:e,format:i,size:[n,r],usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),[a,c]=[`nearest depth`,`nearest surfel`].map(t=>e.buffer(t,4*n*r)),l=t.createCommandEncoder();return l.clearBuffer(a),l.clearBuffer(c),t.queue.submit([l.finish()]),o={drawing:{color:i(`map colour`,`rgba8unorm`),depth:i(`map depth`,`r32float`)},nearest:a,winner:c,width:n,height:r}}return{draw(s,l,u,d){let{drawing:f,nearest:p,winner:m}=o?.width===u&&o.height===d?o:c(u,d),h=0,g=s.map(({surfels:{cells:r,stride:i,frame:a},pose:{rotation:o,translation:s}},c)=>{let f=n[c]??=e.buffer(`raster view`,80),p=new ArrayBuffer(f.size),m=r.size/i,g=fr(o).concat(s,1),_=(e,t)=>[0,1,2,3].reduce((n,r)=>n+l[4*r+e]*g[4*t+r],0);return new Float32Array(p).set(Array.from({length:16},(e,t)=>_(t%4,t>>2))),new Uint32Array(p).set([h,a,u,d],16),t.queue.writeBuffer(f,0,p),h+=m,{view:f,cells:r,all:[Math.ceil(m/Sd)]}});return e.submit(e=>{for(let{view:t,cells:n,all:i}of g)e(r,[t,n,p],i);for(let{view:t,cells:n,all:r}of g)e(i,[t,n,p,m],r);for(let{view:t,cells:n}of g)e(a,[t,n,p,m,f.color,f.depth],[Math.ceil(u/16),Math.ceil(d/16)])}),f},close(){s();for(let e of n)e.destroy()}}}var Ad=.02,jd=.03,Md=.8,Nd=.1,Pd=.2,Fd=.5;function Id(e,t,n){let r=t.length*(1-n)+1e-6;for(let n of t)if(!e.every(({axis:e,low:t,high:r})=>{let i=J(e,n);return i>t&&i<r})&&--r<0)return!1;return!0}function Ld(e,t,n,r){if(!e.length)return null;let i=W(t.pose.rotation),a=e=>{let n=G(i,e).map(Math.abs);return J(t.pose.translation,e)-t.size[n.indexOf(Math.max(...n))]/2},o=(t,n,r)=>a(t)<=n-Ad&&Id([{axis:t,low:n-jd,high:n+jd},...r],e,Md),s=({pose:{rotation:e,translation:t},size:n},r)=>[0,1,2].map(i=>{let a=[e[i],e[i+3],e[i+6]],o=J(a,t),s=n[i]/2+r[i];return{axis:a,low:o-s,high:o+s}});return n.some(({clutter:e,normal:t,tangent:n,offset:r,low:i,high:a})=>!e&&o(t,r,[{axis:n,low:i-Nd,high:a+Nd}]))?r.some(t=>t.kind===`door`&&Id(s(t,[Nd,Pd,Nd]),e,Fd))?null:`wall`:r.some(e=>{if(e.kind!==`cabinet`)return!1;let t=s(e,[0,0,0]),n=s(e,[Nd,Nd,Nd]);return[0,1].some(e=>{let{axis:r,low:i,high:a}=t[e],s=[n[1-e],n[2]];return o(r,a,s)||o(r.map(e=>-e),-i,s)})})?`cabinet`:null}var Rd=.05,zd=.3,Bd=.3,Vd=.15,Hd=Math.cos(12*Math.PI/180),Ud=.15,Wd=.3,Gd=.05,Kd=2,qd=2,Jd=8,Yd=Math.PI/4,Xd=.15,Zd=5*Math.PI/180,Qd=.3,$d=.5,ef=1,tf=.6,nf=.2,rf=.1,af=.5,of=1e-4,sf=.0508,cf=e=>Math.max(1/e,Rd),lf=e=>H(e,1/Y(e)),uf=(e,t)=>G(nr(e),t),df=(e,t)=>lf(U(e,H(t,J(e,t)))),ff=(e,t,n)=>V(H(e,1-n),H(t,n)),pf=e=>H(e.reduce(V),1/e.length),mf=(e,t)=>((e+t/2)%t+t)%t-t/2,hf=({rotation:e,translation:t},n)=>V(G(e,n),t),gf={rotation:[...Zn],translation:[0,0,0]},_f=([e,t,n],r)=>{let i=Math.cos(r),a=Math.sin(r);return[i*i*e-2*i*a*t+a*a*n,i*a*(e-n)+(i*i-a*a)*t,a*a*e+2*i*a*t+i*i*n]},vf=(e,t=[0,0,0])=>({weight:e,sum:H(t,e)});function yf(e,t,n){let r=e.get(t);e.set(t,r?{weight:r.weight+n.weight,sum:V(r.sum,n.sum)}:n)}var bf=(e,t)=>new Map([...e].map(([e,n])=>[e,{weight:t*n.weight,sum:H(n.sum,t)}]));function xf(e,t,n,r){let i=new Map([...bf(e,1-n)].filter(([,e])=>e.weight>of));return yf(i,t,vf(n,r)),i}function Sf(e,t,n){let r=bf(e,1-n);for(let[e,i]of bf(t,n))yf(r,e,i);return r}var Cf=(e,t)=>new Map([...e].map(([e,n])=>{let{rotation:r,translation:i}=t(e)??gf;return[e,{weight:n.weight,sum:V(G(r,n.sum),H(i,n.weight))}]})),wf=e=>[...e.values()].reduce((e,t)=>e+t.weight,0),Tf=e=>wf(e)>0?H([...e.values()].map(e=>e.sum).reduce(V),1/wf(e)):[0,0,0],Ef=e=>[...e].reduce((e,t)=>t[1].weight>e[1].weight?t:e)[0];function Df(e,t){let n=wf(e),r=Array(9).fill(0);if(n<=0)return gf;let i=[0,0,0];for(let[a,{weight:o}]of e){let e=t.get(a)??gf;e.rotation.forEach((e,t)=>{r[t]+=e*o/n}),i=V(i,H(e.translation,o/n))}return{rotation:ur(r),translation:i}}function Of({kind:e,corners:t}){let[n,r,i]=[4,2,1].map(e=>U(t[e],t[0])),[a,o]=e===`floor`?[r,i]:[i,r],s=lf(n),c=df(o,s),l=uf(c,s),u=pf(t),[d,f,p]=[Y(n)/2,Y(a)/2,Math.min(Y(o),sf)/2];return{center:u,normal:c,along:2*d,area:Math.max(2*d,.001)*Math.max(2*f,.001),corners:Array.from({length:8},(e,t)=>[[s,d,4],[l,f,2],[c,p,1]].reduce((e,[n,r,i])=>V(e,H(n,t&i?r:-r)),u))}}var kf=class e{#e;#t=null;#n=0;#r=0;#i=[];#a;#o;#s=[];#c=[];#l=0;#u=-1;#d=[0,0,0];#f=[0,0,0];#p=new Map;#m;#h=new Map;#g=new Map;#_;#v;constructor(e,t,n){this.#_=n,this.#v=n(),this.#e=[0,0,1],this.#a=e,this.#o=t,this.#m=new Map([[t,vf(1)]])}copy(){let t=new e(this.#a,this.#o,this.#_);return t.#e=this.#e,t.#t=this.#t,t.#n=this.#n,t.#r=this.#r,t.#i=this.#i,t.#s=this.#s.map(e=>({...e})),t.#c=this.#c.map(e=>({...e})),t.#l=this.#l,t.#u=this.#u,t.#d=this.#d,t.#f=this.#f,t.#p=this.#p,t.#m=this.#m,t.#h=new Map(this.#h),t.#v=this.#v,t}get axes(){let e=df([1,0,0],this.#e);return[this.#e,e,uf(this.#e,e)]}get ground(){let[e,t,n]=this.axes,r=this.#I();return this.#t===null?null:{up:e,height:this.#t,along:r===null?t:V(H(t,-Math.sin(r)),H(n,Math.cos(r)))}}get levels(){return this.#c}get confirmedWalls(){return this.#s.filter(({hits:e})=>e>=qd)}get groundSeen(){return this.#h.size}get#y(){return this.#t??J(this.#e,this.#a)}integrate(e,t,n,r){this.#l++,this.#u=n,this.#d=r??this.#d,this.#S(e.filter(({kind:e})=>e===`floor`).map(Of),t);let i=e.filter(({kind:e})=>e===`wall`).map(Of);for(let e of i){let n=4*this.#F(this.#k(e,t)),r=Math.cos(n),i=Math.sin(n);this.#f=this.#f.map((t,n)=>t+e.along*[r*r,r*i,i*i][n])}let a=this.#I();this.#z(a);let o=i.map(e=>this.#A(e,t,a)).filter(({height:e})=>Math.abs(e)<Vd).sort((e,t)=>e.height-t.height);if(o.length&&this.#t!==null){let e=o.slice(o.length-1>>1,(o.length>>1)+1);this.#b(this.#t+e.reduce((e,{height:t})=>e+t,0)/e.length,pf(e.map(({point:e})=>e)))}for(let e of this.#s)e.normal=df(e.normal,this.#e);this.#z(a),this.#M(!1),this.#s=this.#s.filter(({hits:e,born:t})=>e>=qd||this.#l-t<=Jd)}correct(e){if(!e.size)return;let t=this.#N(gf),n=t=>e.get(t),r=Tf(this.#p),i=this.#e;if(this.#p=Cf(this.#p,n),this.#e=lf(G(Df(this.#m,e).rotation,i)),this.#t!==null&&(this.#t+=J(this.#e,Tf(this.#p))-J(i,r)),this.#i.length){let t=Df(this.#h,e);this.#i=this.#i.map(e=>hf(t,e)),this.#h=Cf(this.#h,n)}this.#a=hf(n(this.#o)??gf,this.#a);let a=new Map;for(let{shares:e}of t)for(let[t,n]of e)yf(a,t,n);let o=4*this.#F(df(G(Df(a,e).rotation,this.axes[1]),this.#e));this.#f=_f(this.#f,o),this.#d=_f(this.#d,o);let s=this.#I();this.#s=t.map(t=>{let r=Df(t.shares,e),i=Cf(t.shares,n),a=this.#P({...t,normal:G(r.rotation,t.normal),middle:hf(r,t.middle),peak:hf(r,t.peak),shares:i},s);return{...a,offset:J(t.normal,t.middle)+J(a.normal,Tf(i))-J(t.normal,Tf(t.shares))}}),this.#M(!1)}async absorb(e,t,n,r){let[i,a]=[this.#C(),hf(t,e.#C())],o=e.#N(t),s=this.#N(gf),c=[...this.#c.map(e=>({...e,point:H(this.#e,e.height)})),...e.#c.map(n=>({...n,footprint:n.footprint.map(e=>hf(t,e)),point:hf(t,H(e.#e,n.height))}))],l=e.#i.map(e=>hf(t,e)),u=G(t.rotation,e.axes[1]),d=()=>t,f=G(t.rotation,e.#e);J(f,this.#e)<0&&(f=H(f,-1));let p=this.#r+e.#r+2,m=lf(V(H(this.#e,this.#r+1),H(f,e.#r+1)));if(this.#m=Sf(this.#m,Cf(e.#m,d),(e.#r+1)/p),this.#r+=e.#r,this.#e=m,n){let e=J(n,m)<0?H(lf(n),-1):lf(n);Math.acos(Math.min(1,J(e,m)))<=Zd&&(this.#e=e)}let[h,g]=[J(this.#e,i),J(this.#e,a)],_=this.#n,v=g-h,y=c.map(({point:e,...t})=>({...t,height:J(this.#e,e)})),b=()=>{this.#t=g,this.#n=e.#n,this.#i=l,this.#p=Cf(e.#p,d),this.#h=Cf(e.#h,d)};if(_&&(this.#t=h),e.#n&&!_)b();else if(e.#n&&Math.abs(v)<=Xd){let t=e.#n/(_+e.#n);this.#t=h+t*v,this.#n+=e.#n,this.#i=[...this.#i,...l],this.#p=Sf(this.#p,Cf(e.#p,d),t);for(let[t,n]of Cf(e.#h,d))yf(this.#h,t,n)}else e.#n&&v>0?y.push({height:g,hits:e.#n,footprint:l,keyframe:Ef(e.#h)}):e.#n&&(y.push({height:h,hits:_,footprint:this.#i,keyframe:Ef(this.#h)}),b());this.#c=this.#w(y);let x=_f(e.#f,4*this.#F(df(u,this.#e)));this.#f=this.#f.map((e,t)=>e+x[t]),this.#d=await r(this.axes);let S=this.#I();this.#s=s.map(e=>this.#P(e,S));for(let e of o){let t={...this.#P(e,S),born:this.#l},{middle:n,ends:r}=this.#T(t),i=this.#D(t.normal,n,r)??this.#O(t.normal,n,r);i?this.#j(i,t):this.#s.push(t)}this.#M(!0);for(let[t,n]of e.#g)this.#g.set(t,n);this.#g.set(e.#v,this.#v)}takeGround(e,t,n,r){let i=this.#N(gf),a=this.#y;this.#c=this.#c.filter(t=>t.height>e+Xd&&Math.abs(t.height-a)>Xd),this.#t=e,this.#n=t.size,this.#i=n,this.#p=new Map([...t].map(([e,n])=>[e,vf(1/t.size,n)])),this.#h=new Map([...t].map(([e,t])=>[e,vf(1,t)])),this.#v=r;let o=this.#I();this.#s=i.map(e=>this.#P(e,o)),this.#M(!1)}shape(){let{ground:e}=this;if(!e)return null;let{up:t,height:n,along:r}=e,i=H(t,n),a=this.#I(),o=this.#s.filter(({hits:e})=>e>=qd).map(e=>a===null?e:this.#R(e,a)),s=this.#B(o),c=uf(t,r),[[l,u],[d,f]]=[r,c].map(e=>{let t=this.#i.map(t=>J(t,e));return[Math.min(...t),Math.max(...t)]});return{ground:{id:this.#v,normal:t,offset:n,outline:[[l,d],[u,d],[u,f],[l,f]].map(([e,t])=>V(i,V(H(r,e),H(c,t))))},walls:o.map((e,n)=>{let{id:r,normal:i,offset:a,hits:o}=e,{ends:[c,l]}=this.#T(e),u=H(t,Math.max(e.top,.1));return{id:r,normal:i,offset:a,hits:o,place:s[n],outline:[c,l,V(l,u),V(c,u)]}})}}takeMerged(){let e=this.#g;return this.#g=new Map,e}#b(e,t){let n=cf(++this.#n);if(this.#t===null)for(let t of this.#s)t.top+=this.#y-e;this.#t=this.#t===null?e:this.#t+n*(e-this.#t),this.#p=xf(this.#p,this.#u,n,t)}#x(e){let t=cf(++this.#r),n=Tf(this.#p),r=this.#t===null?null:V(n,H(this.#e,this.#t-J(this.#e,n)));this.#e=lf(ff(this.#e,e,t)),r&&(this.#t=J(this.#e,r)),this.#m=xf(this.#m,this.#u,t)}#S(e,t){let n=e.map(e=>({...e,normal:J(e.normal,this.#e)<0?H(e.normal,-1):e.normal,height:J(this.#e,e.center)})).filter(({height:e})=>e<J(this.#e,t)&&!(this.#t!==null&&Math.abs(e-this.#t)>.3));if(!n.length)return;let r=n.reduce((e,t)=>t.area>e.area?t:e).height,i=n.filter(({height:e})=>Math.abs(e-r)<=Bd),a=i.reduce((e,t)=>e+t.area,0),o=e=>i.map(t=>H(e(t),t.area/a)).reduce(V);this.#b(i.reduce((e,{height:t,area:n})=>e+t*n/a,0),o(({center:e})=>e)),this.#x(lf(o(({normal:e})=>e)));let s=i.flatMap(e=>e.corners);this.#i=[...this.#i,...s],yf(this.#h,this.#u,vf(s.length,pf(s)))}#C(){let e=this.#i.length?pf(this.#i):this.#a;return U(e,H(this.#e,J(this.#e,e)-this.#y))}#w(e){let t=[];for(let n of e.sort((e,t)=>t.hits-e.hits)){if(Math.abs(n.height-this.#y)<=Xd){this.#i=[...this.#i,...n.footprint];continue}if(n.height<this.#y)continue;let e=t.find(({height:e})=>Math.abs(e-n.height)<=Xd);e?(e.height+=n.hits/Math.max(e.hits+n.hits,1)*(n.height-e.height),e.hits+=n.hits,e.footprint=[...e.footprint,...n.footprint]):t.push(n)}return t.sort((e,t)=>e.height-t.height)}#T(e){let t=uf(this.#e,e.normal),n=V(H(e.normal,e.offset),H(this.#e,this.#y));return{middle:V(n,H(t,(e.low+e.high)/2)),ends:[e.low,e.high].map(e=>V(n,H(t,e)))}}#E(e,t,n){let r,i=1/0;for(let a of this.#s){let o=Math.abs(J(a.normal,e)-a.offset),s=uf(this.#e,a.normal),c=t.map(e=>J(e,s));o<i&&n(a,o,Math.min(...c),Math.max(...c))&&(r=a,i=o)}return r}#D(e,t,n){let r=(r,i,a)=>this.#E(t,n,(t,n,o,s)=>J(t.normal,e)>=r&&n<i&&o<=t.high+a&&s>=t.low-a);return r(Hd,Ud,Wd)??r(1-1e-6,Gd,Kd)}#O(e,t,n){return this.#E(t,n,(t,n,r,i)=>{let a=Math.min(t.high-t.low,i-r),o=Math.min(t.high,i)-Math.max(t.low,r);return J(t.normal,e)>=Hd&&n<Qd&&a>0&&o>=$d*a})}#k({normal:e,center:t},n){let r=df(e,this.#e);return J(r,U(n,t))<0?H(r,-1):r}#A(e,t,n){let{corners:r,center:i}=e,a=this.#k(e,t),o=n===null?a:this.#L(a,n),s=r.map(e=>J(e,this.#e)-this.#y),c=Math.max(...s),l=this.#D(o,i,r),u=e=>{let t=r.map(t=>J(t,e));return[Math.min(...t),Math.max(...t)]};if(l){let e=cf(++l.hits);l.shares=xf(l.shares,this.#u,e,i),n===null&&(l.normal=df(ff(l.normal,o,e),this.#e)),l.offset+=e*(J(l.normal,i)-l.offset);let[t,r]=u(uf(this.#e,l.normal));l.low=Math.min(l.low,t),l.high=Math.max(l.high,r),l.top=Math.max(l.top,c)}else{let[e,t]=u(uf(this.#e,o));this.#s.push({id:this.#_(),normal:o,offset:J(o,i),low:e,high:t,top:c,hits:1,born:this.#l,shares:new Map([[this.#u,vf(1,i)]])})}this.#x(lf(U(this.#e,H(e.normal,J(this.#e,e.normal)))));let d=s.indexOf(Math.min(...s));return{height:s[d],point:r[d]}}#j(e,t){let{middle:n,ends:r}=this.#T(t),i=t.hits/(e.hits+t.hits);e.shares=Sf(e.shares,t.shares,i),J(e.normal,t.normal)<1-1e-9&&(e.normal=df(ff(e.normal,t.normal,i),this.#e)),e.offset+=i*(J(e.normal,n)-e.offset);let a=uf(this.#e,e.normal),o=r.map(e=>J(e,a));e.low=Math.min(e.low,...o),e.high=Math.max(e.high,...o),e.top=Math.max(e.top,t.top),e.hits+=t.hits,this.#g.set(t.id,e.id)}#M(e){for(let t=!0;t;){t=!1,this.#s.sort((e,t)=>t.hits-e.hits);for(let n of[...this.#s]){let{middle:r,ends:i}=this.#T(n),a=this.#s;this.#s=a.filter(e=>e!==n);let o=this.#D(n.normal,r,i)??(e?this.#O(n.normal,r,i):void 0);if(o){this.#j(o,n),t=!0;break}this.#s=a}}}#N(e){return this.#s.map(t=>{let{id:n,hits:r,born:i}=t,{middle:a}=this.#T(t);return{id:n,hits:r,born:i,half:(t.high-t.low)/2,normal:G(e.rotation,t.normal),middle:hf(e,a),peak:hf(e,V(a,H(this.#e,t.top))),shares:Cf(t.shares,()=>e)}})}#P({id:e,hits:t,born:n,shares:r,half:i,middle:a,peak:o,normal:s},c){let l=df(s,this.#e),u=c===null?l:this.#L(l,c),d=J(uf(this.#e,u),a);return{id:e,hits:t,born:n,shares:r,normal:u,offset:J(u,U(a,H(this.#e,J(this.#e,a)-this.#y))),low:d-i,high:d+i,top:J(this.#e,o)-this.#y}}#F(e){let[,t,n]=this.axes;return Math.atan2(J(e,n),J(e,t))}#I(){let[e,t,n]=this.#d[0]+this.#d[2]>0?this.#d:this.#f;return e+n>0?mf(Math.atan2(2*t,e-n)/2/4,Yd):null}#L(e,t){let[,n,r]=this.axes,i=this.#F(e),a=i-mf(i-t,Yd);return V(H(n,Math.cos(a)),H(r,Math.sin(a)))}#R(e,t){let n=this.#L(e.normal,t),{middle:r}=this.#T(e),i=J(r,uf(this.#e,n)),a=(e.high-e.low)/2;return{...e,normal:n,offset:J(n,r),low:i-a,high:i+a}}#z(e){e!==null&&(this.#s=this.#s.map(t=>this.#R(t,e)))}#B(e){let t=({low:e,high:t})=>t-e,n=(e,t)=>J(t,uf(this.#e,e.normal)),r=(e,t)=>{let r=J(t.normal,e.normal),{ends:[i,a]}=this.#T(e);return r<=.1?0:[.1,.3,.5,.7,.9].filter(o=>{let s=ff(i,a,o),c=(J(t.normal,s)-t.offset)/r,l=n(t,U(s,H(e.normal,c)));return c>.02&&c<=ef&&l>=t.low-.1&&l<=t.high+.1}).length/5},i=e.map(i=>{let{middle:a}=this.#T(i),o=e.filter(e=>e!==i&&t(e)>t(i));return o.some(e=>J(e.normal,a)<e.offset-nf&&e.low<=n(e,a)&&n(e,a)<=e.high)?`outside`:o.some(e=>r(i,e)>=tf)?`clutter`:`boundary`}),a=e.filter((e,t)=>i[t]===`boundary`);return i.map((n,r)=>{let i=e[r];return n===`boundary`&&a.some(e=>e!==i&&J(e.normal,i.normal)>=.99&&e.offset<i.offset-rf&&Math.min(i.high,e.high)-Math.max(i.low,e.low)>af*t(i))?`clutter`:n})}};function Af(e){let[t]=e.values(),n=Qn(t);return{whole:t,rest:new Map([...e].map(([e,t])=>[e,q(t,n)]))}}function jf(e,t){let n=t;for(let t=0;t<60;t++){if(n=G(e,n),!(Y(n)>0))return null;n=lf(n)}return n}var Mf=`struct Answer { kind: u32, region: u32, depth: f32 }`,Nf=1,Pf=3,Ff=4,If=5,Lf={2:`level`,[Pf]:`ramp`,[Ff]:`stairs`,[If]:`slope`},Rf=256,zf=.1,Bf=.035,Vf=.8,Hf=.08,Uf=.4,Wf=8,Gf=2**18,Kf=.35,qf=Math.cos(55*Math.PI/180),Jf=11*Math.PI/180,Yf=60*Math.PI/180,Xf=.018,Zf=.005,Qf=2,$f=.5,ep=.03,tp=.27,np=3,rp=.15,ip=.3,ap=12,op=.08,sp=1e5,cp=100,lp=.1,up=8,dp=10,fp=1e30,pp=`@compute @workgroup_size(${Rf}) fn main(@builtin(global_invocation_id) id: vec3u)`,mp=`
struct Ask {
  color_from_depth: mat3x3f, offset: vec3f, depth_lens: vec4f, color_lens: vec4f, color_size: vec2i, tiles: vec2i,
  up: vec3f, height: f32, known: array<vec4f, ${up/4}>, depth_width: i32,
}
@group(0) @binding(0) var<storage, read> ask: Ask;
fn count() -> u32 { return u32(ask.tiles.x * ask.tiles.y); }
fn place(i: u32) -> vec2i { return vec2i(i32(i) % ask.tiles.x, i32(i) / ask.tiles.x); }
fn index(t: vec2i) -> i32 { return t.y * ask.tiles.x + t.x; }
fn ray(p: vec2f) -> vec3f { return vec3f((p - ask.depth_lens.zw) / ask.depth_lens.xy, 1); }
/** Through the middle of a tile. */
fn middle(t: vec2i) -> vec3f { return ray(vec2f(t * 4) + 1.5); }
/** In the table, of sum c up to row y and column x. */
fn cell(c: i32, y: i32, x: i32) -> i32 { return (c * (ask.tiles.y + 1) + y) * (ask.tiles.x + 1) + x; }`,hp=`struct Tile { off: f32, seen: f32, depth: f32, height: f32 }`,gp=`struct Plane { normal: vec3f, distance: f32, stray: f32, half_x: i32, half_y: i32 }`,_p=`struct Fit { slope: f32, squarely: f32, cosine: f32, state: u32, tread: u32 }`,vp=e=>`struct Votes { ${[`tiles`,`inner`,`treads`,`telling`,`area`].map(t=>`${t}: ${e}`).join(`, `)} }`,yp=`
fn root(start: i32) -> i32 {
  var a = start;
  loop { let next = atomicLoad(&number[a]); if (next == a) { return a; } a = next; }
}`,bp=`
@group(0) @binding(0) var<storage, read_write> all: array<u32>;
${pp} { if (id.x < arrayLength(&all)) { all[id.x] = 0; } }`,xp=e=>`${mp}
${hp}
@group(0) @binding(1) var<storage, read> depth: array<u32>;
@group(0) @binding(2) var<storage, read> picture: array<u32>;
@group(0) @binding(3) var<storage, read_write> table: array<i32>;
@group(0) @binding(4) var<storage, read_write> tiles: array<Tile>;
${Lr(`depth`)}
fn shown(point: vec3f) -> bool {
  if (point.z <= 0) { return false; }
  let at = point.xy / point.z * ask.color_lens.xy + ask.color_lens.zw;
  if (any(at < vec2f(-0.5)) || any(at >= vec2f(ask.color_size) - 0.5)) { return false; }
  let p = min(vec2i(at + 0.5), ask.color_size - 1);
  let pixel = u32(p.y * ask.color_size.x + p.x);
  return ((picture[pixel >> 2] >> (8 * (pixel & 3))) & ${e}) != 0;
}
${pp} {
  if (id.x >= count()) { return; }
  let t = place(id.x);
  var s: array<f32, ${dp}>;
  var seen = 0f;
  for (var k = 0; k < 16; k++) {
    let p = t * 4 + vec2i(k % 4, k / 4);
    let z = f32(depth_mm(u32(p.y * ask.depth_width + p.x))) * 0.001;
    if (!(z > ${Uf} && z < ${Wf})) { continue; }
    let r = ray(vec2f(p));
    if (!shown(ask.color_from_depth * (r * z) + ask.offset)) { continue; }
    seen += 1;
    if (abs(z * dot(r, ask.up) + ask.height) <= max(${Bf} * z, ${zf})) { continue; }
    let w = ${Uf} / z;
    let parts = array<f32, ${dp}>(1, r.x, r.y, w, r.x * r.x, r.x * r.y, r.y * r.y, r.x * w, r.y * w, w * w);
    for (var c = 0; c < ${dp}; c++) { s[c] += parts[c]; }
  }
  for (var c = 0; c < ${dp}; c++) { table[cell(c, t.y + 1, t.x + 1)] = i32(floor(s[c] * ${Gf/16} + 0.5)); }
  let off = s[0] / 16;
  let z = ${Uf} / max(s[3] / 16 / max(off, 1e-6), ${Uf/Wf});
  tiles[id.x] = Tile(off, seen / 16, z, z * dot(middle(t), ask.up) + ask.height);
}`,Sp=`${mp}
@group(0) @binding(1) var<storage, read_write> table: array<i32>;
${pp} {
  let i = i32(id.x);
  if (i >= ${dp} * ask.tiles.y) { return; }
  let first = cell(i / ask.tiles.y, i % ask.tiles.y + 1, 0);
  var sum = 0i;
  for (var x = 1; x <= ask.tiles.x; x++) { sum += table[first + x]; table[first + x] = sum; }
}`,Cp=`${mp}
@group(0) @binding(1) var<storage, read_write> table: array<i32>;
${pp} {
  let i = i32(id.x);
  let width = ask.tiles.x + 1;
  if (i >= ${dp} * width) { return; }
  let first = cell(i / width, 0, i % width);
  var sum = 0i;
  for (var y = 1; y <= ask.tiles.y; y++) { sum += table[first + y * width]; table[first + y * width] = sum; }
}`,wp=`${mp}
${hp}
${gp}
@group(0) @binding(1) var<storage, read> tiles: array<Tile>;
@group(0) @binding(2) var<storage, read> table: array<i32>;
@group(0) @binding(3) var<storage, read_write> planes: array<Plane>;
${pp} {
  if (id.x >= 2 * count()) { return; }
  let i = id.x % count();
  let t = place(i);
  let r = middle(t);
  let facing = max(abs(dot(r, ask.up)) / length(r), 0.35);
  let reach = 0.5 * select(${Vf}, ${Hf}, id.x >= count()) * (ask.depth_lens.x / tiles[i].depth) / 4;
  let size = vec2i(clamp(floor(vec2f(reach, reach * facing) + 0.5), vec2f(1), vec2f(40)));
  planes[id.x] = Plane(vec3f(0), 0, ${fp}, size.x, size.y);
  let low = max(t - size, vec2i(0));
  let high = min(t + size + 1, ask.tiles);
  var s: array<f32, ${dp}>;
  for (var c = 0; c < ${dp}; c++) {
    s[c] = f32(table[cell(c, high.y, high.x)] - table[cell(c, low.y, high.x)] - table[cell(c, high.y, low.x)] + table[cell(c, low.y, low.x)]) / ${Gf};
  }
  if (s[0] < ${Kf} * f32((high.x - low.x) * (high.y - low.y))) { return; }
  let n = max(s[0], 1e-6);
  let u = s[1] / n;
  let v = s[2] / n;
  let w = s[3] / n;
  let uu = s[4] / n - u * u;
  let uv = s[5] / n - u * v;
  let vv = s[6] / n - v * v;
  let uw = s[7] / n - u * w;
  let vw = s[8] / n - v * w;
  let ww = s[9] / n - w * w;
  let det = uu * vv - uv * uv;
  if (!(uu > 0 && vv > 0 && det > 1e-3 * uu * vv)) { return; }
  let a = (vv * uw - uv * vw) / max(det, 1e-20);
  let b = (uu * vw - uv * uw) / max(det, 1e-20);
  let normal = vec3f(a, b, w - a * u - b * v);
  let scale = max(length(normal), 1e-9);
  planes[id.x] = Plane(normal / scale, ${Uf} / scale, sqrt(max(ww - a * uw - b * vw, 0)) / max(w, 1e-3) * (${Uf} / scale), size.x, size.y);
}`,Tp=`${mp}
${hp}
${gp}
${_p}
@group(0) @binding(1) var<storage, read> tiles: array<Tile>;
@group(0) @binding(2) var<storage, read> planes: array<Plane>;
@group(0) @binding(3) var<storage, read_write> fits: array<Fit>;
@group(0) @binding(4) var<storage, read_write> number: array<i32>;
${pp} {
  let i = id.x;
  if (i >= count()) { return; }
  number[i] = i32(i);
  let t = place(i);
  let r = middle(t);
  let z = tiles[i].depth;
  let reach = vec2i(planes[i].half_x, planes[i].half_y);
  var stray = f32(${fp});
  var normal = vec3f(0);
  for (var k = 0; k < 9; k++) {
    let other = planes[index(clamp(t + (vec2i(k % 3, k / 3) - 1) * reach, vec2i(0), ask.tiles - 1))];
    if (other.stray < stray && abs(z * dot(other.normal, r) - other.distance) < max(${Qf} * other.stray, 0.02 + 0.004 * z)) {
      stray = other.stray;
      normal = other.normal;
    }
  }
  let cosine = min(abs(dot(normal, ask.up)), 1);
  let slope = acos(cosine);
  var state = 0u;
  if (tiles[i].off >= 0.5 && stray < ${fp/10} && slope < ${Yf}) { state = select(2u, 1u, slope > ${Jf} || stray > max(${Zf} * z, ${Xf})); }
  let small = planes[i + count()];
  let tread = small.stray < ${fp/10} && acos(min(abs(dot(small.normal, ask.up)), 1)) < ${$f} * slope;
  fits[i] = Fit(slope, abs(dot(normal, r)) / length(r), cosine, state, u32(tread));
}`,Ep=`${mp}
${hp}
${_p}
@group(0) @binding(1) var<storage, read> tiles: array<Tile>;
@group(0) @binding(2) var<storage, read> fits: array<Fit>;
@group(0) @binding(3) var<storage, read_write> number: array<atomic<i32>>;
${yp}
fn unite(one: i32, other: i32) {
  var a = one;
  var b = other;
  loop {
    a = root(a);
    b = root(b);
    if (a == b) { return; }
    let low = min(a, b);
    a = max(a, b);
    b = low;
    let old = atomicMin(&number[a], b);
    if (old == a) { return; }
    a = old; // another thread was first: join that one too
  }
}
fn meet(i: i32, j: i32) {
  if (fits[j].state == fits[i].state && (fits[i].state == 1 || abs(tiles[i].height - tiles[j].height) < ${op})) { unite(i, j); }
}
${pp} {
  if (id.x >= count() || fits[id.x].state == 0) { return; }
  let t = place(id.x);
  if (t.x + 1 < ask.tiles.x) { meet(index(t), index(t + vec2i(1, 0))); }
  if (t.y + 1 < ask.tiles.y) { meet(index(t), index(t + vec2i(0, 1))); }
}`,Dp=`${mp}
${hp}
${_p}
${vp(`atomic<u32>`)}
@group(0) @binding(1) var<storage, read> tiles: array<Tile>;
@group(0) @binding(2) var<storage, read> fits: array<Fit>;
@group(0) @binding(3) var<storage, read_write> number: array<atomic<i32>>;
@group(0) @binding(4) var<storage, read_write> votes: array<Votes>;
${yp}
${pp} {
  let i = id.x;
  if (i >= count() || fits[i].state == 0) { return; }
  let r = root(i32(i));
  let fit = fits[i];
  let z = tiles[i].depth;
  atomicAdd(&votes[r].tiles, 1);
  let side = 4 * z / ask.depth_lens.x;
  atomicAdd(&votes[r].area, u32(side * side / max(fit.squarely, 0.1) * ${sp}));
  if (fit.state != 1) { return; }
  if (${tp} * fit.squarely / max(fit.cosine, 0.5) * ask.depth_lens.x / z / 4 > ${np}) { atomicAdd(&votes[r].telling, 1); }
  // Next to a level tile, a small window may lie on the floor at a ramp's end instead of on a tread.
  let t = place(i);
  for (var k = 0; k < 25; k++) {
    let p = t + vec2i(k % 5, k / 5) - 2;
    if (all(p >= vec2i(0)) && all(p < ask.tiles) && fits[index(p)].state == 2) { return; }
  }
  atomicAdd(&votes[r].inner, 1);
  if (fit.tread == 1) { atomicAdd(&votes[r].treads, 1); }
}`,Op=`${mp}
${hp}
${_p}
${Mf}
${vp(`u32`)}
@group(0) @binding(1) var<storage, read> tiles: array<Tile>;
@group(0) @binding(2) var<storage, read> fits: array<Fit>;
@group(0) @binding(3) var<storage, read_write> number: array<atomic<i32>>;
@group(0) @binding(4) var<storage, read> votes: array<Votes>;
@group(0) @binding(5) var<storage, read_write> answers: array<Answer>;
@group(0) @binding(6) var<storage, read_write> ground: atomic<u32>;
${yp}
${pp} {
  let i = id.x;
  if (i >= count()) { return; }
  let r = root(i32(i));
  let region = votes[r];
  var kind = select(0u, ${Nf}u, tiles[i].seen >= 0.5 && tiles[i].off < 0.5);
  if (fits[i].state != 0 && region.tiles >= ${ap} && region.area > ${Math.trunc(rp*sp)}) {
    if (fits[i].state == 2) { kind = 2; }
    else if (f32(region.treads) > ${ep} * f32(region.inner)) { kind = ${Ff}; }
    else { kind = select(${If}u, ${Pf}u, 2 * region.telling > region.tiles && region.area > ${Math.trunc(ip*sp)}); }
  }
  if (kind == ${Nf}) { atomicAdd(&ground, 1); }
  answers[i] = Answer(kind, u32(r), tiles[i].depth);
}`,kp=`${mp}
${hp}
${Mf}
@group(0) @binding(1) var<storage, read> tiles: array<Tile>;
@group(0) @binding(2) var<storage, read> ground: u32;
@group(0) @binding(3) var<storage, read_write> answers: array<Answer>;
${pp} {
  if (id.x >= count() || answers[id.x].kind != 2 || ground >= ${cp} || abs(tiles[id.x].height) > ${zd}) { return; }
  for (var k = 0; k < ${up}; k++) { if (abs(tiles[id.x].height - ask.known[k / 4][k % 4]) < ${lp}) { return; } }
  answers[id.x].kind = ${Nf};
}`,Ap=e=>H(e,1/Y(e)),jp=(e,t)=>G(nr(e),t);function Mp(e){let t=e.map((e,t)=>t).sort((t,n)=>e[t][0]-e[n][0]||e[t][1]-e[n][1]),n=(t,n,r)=>(e[n][0]-e[t][0])*(e[r][1]-e[t][1])-(e[n][1]-e[t][1])*(e[r][0]-e[t][0]),r=e=>{let t=[];for(let r of e){for(;t.length>1&&n(t[t.length-2],t[t.length-1],r)<=0;)t.pop();t.push(r)}return t.slice(0,-1)};return e.length<3?t:[...r(t),...r(t.toReversed())]}function Np(e,t,n){let r=Array(9).fill(0),i=[0,0,0];e.forEach((e,a)=>{for(let o=0;o<3;o++){i[o]+=n[a]*e[o]*t[a];for(let t=0;t<3;t++)r[3*o+t]+=n[a]*e[o]*e[t]}});let a=cr(r),o=Math.max(...a.map(({value:e})=>e));return a.filter(({value:e})=>e>1e-12*o).reduce((e,{value:t,vector:n})=>V(e,H(n,J(n,i)/t)),[0,0,0])}function Pp(e,t){let n=(t,n)=>e.kernel(`levels: ${t}`,n),r=n(`clear`,bp),i=n(`tiles`,xp(t===`floors`?Bi.floor|Bi.stairs:Bi.ceiling)),a=n(`rows`,Sp),o=n(`columns`,Cp),s=n(`planes`,wp),c=n(`slopes`,Tp),l=n(`join`,Ep),u=n(`vote`,Dp),d=n(`classes`,Op),f=n(`settle`,kp);return({color:n,depth:p,depthToColor:m})=>{let h=Math.floor(p.width/4),g=Math.floor(p.height/4),_=h*g,v=e.buffer(`level question`,176),y=e.buffer(`level sums`,40*(h+1)*(g+1)),b=e.buffer(`level tiles`,16*_),x=e.buffer(`level planes`,64*_),S=e.buffer(`level fits`,20*_),C=e.buffer(`level regions`,4*_),w=e.buffer(`level votes`,20*_),T=e.buffer(`floor tiles`,4),E=e.buffer(`level answers`,12*_),D={rotation:m.rotation,translation:m.translation},O=e=>[Math.ceil(e/Rf)],k=Array.from({length:_},(e,t)=>G(D.rotation,[(t%h*4+1.5-p.cx)/p.fx,(Math.floor(t/h)*4+1.5-p.cy)/p.fy,1]));return{answers:E,look(m,k,A,ee,{up:j,height:M,known:N}){let P=q(ee,D),F=new Float32Array(44),te=new Int32Array(F.buffer);F.set([...fr(D.rotation),...D.translation,0,p.fx,p.fy,p.cx,p.cy,n.fx,n.fy,n.cx,n.cy]),te.set([n.width,n.height,h,g],24),te[40]=p.width,F.set([...G(W(P.rotation),j),J(j,P.translation)-M],28);let ne=[...N].sort((e,t)=>Math.abs(e)-Math.abs(t)).slice(0,up);F.set(Array.from({length:up},(e,t)=>ne[t]??fp),32),e.device.queue.writeBuffer(v,0,F);for(let e of[y,w,T])m(r,[e],O(e.size/4));m(i,[v,k,A,y,b],O(_)),m(a,[v,y],O(dp*g)),m(o,[v,y],O(dp*(h+1))),m(s,[v,b,y,x],O(2*_)),m(c,[v,b,x,S,C],O(_)),m(l,[v,b,S,C],O(_)),m(u,[v,b,S,C,w],O(_)),m(d,[v,b,S,C,w,E,T],O(_)),t===`floors`&&m(f,[v,b,T,E],O(_))},read(e,n,r){let i=new Uint32Array(e),a=new Float32Array(e),o=G(W(n.rotation),r),s=new Map;if(t===`ceilings`){let e=0,t=0;for(let n=0;n<_;n++)e+=+(i[3*n]===2),t+=+(i[3*n]>2);if(e<=t)return[]}for(let e=0;e<_;e++){if(i[3*e]<2||t===`ceilings`&&i[3*e]>2)continue;let n=i[3*e+1],r=s.get(n);r?r.push(e):s.set(n,[e])}let c=Ap(jp(o,[0,0,1])),l=jp(o,c);return[...s.values()].flatMap(e=>{let n=e.map(e=>a[3*e+2]),r=e.map((e,t)=>V(H(k[e],n[t]),D.translation)),s=Lf[i[3*e[0]]],u=n.map(e=>(4*e/p.fx)**2),d=u.reduce((e,t)=>e+t),f=H(r.map((e,t)=>H(e,u[t])).reduce(V),1/d),m=o;if(t===`ceilings`&&J(f,o)<=0)return[];if(s!==`level`){let e=r.map(e=>U(e,f)),t=e.map(e=>[J(e,c),J(e,l),1]),n=e.map(e=>J(e,o)),i=[0,0,0],a=u;for(let e=0;e<2;e++){i=Np(t,n,a);let e=t.map((e,t)=>Math.abs(J(e,i)-n[t])),r=2.5*Math.sqrt(e.reduce((e,t,n)=>e+a[n]*t*t,0)/a.reduce((e,t)=>e+t))+1e-6;a=u.map((t,n)=>e[n]<=r?t:0)}if(m=Ap(U(o,V(H(c,i[0]),H(l,i[1])))),f=V(f,H(o,i[2])),J(m,o)<qf)return[]}return[{kind:s,weight:e.length,centre:f,normal:m,outline:Mp(r.map(e=>[J(e,c),J(e,l)])).map(e=>r[e]),steps:null}]})}}}}var Fp=48,Ip=e=>H(e,1/Y(e)),Lp=(e,t)=>G(nr(e),t),Rp=e=>H(e.reduce(V),1/e.length),zp=({pose:{rotation:e,translation:t}})=>n=>V(G(e,n),t),Bp=({sightings:e})=>new Set(e.map(({keyframe:e})=>e)).size,Vp=({sightings:e})=>Math.max(...e.map(({keyframe:e})=>e.number));function Hp({sightings:e}){for(e.sort((e,t)=>e.keyframe.number-t.keyframe.number);e.length>Fp;){let t=1,n=t=>e[t+1].keyframe.number-e[t-1].keyframe.number;for(let r=2;r<e.length-1;r++)n(r)<n(t)&&(t=r);e.splice(t,1)}}function Up(e,t){e.also=new Map([...e.also,[t.id,t.first],...t.also])}function Wp(e,t,n){let r=new Map;for(let t of e.sightings)r.set(t.keyframe.piece,[...r.get(t.keyframe.piece)??[],t]);let i=[[e.id,e.first],...e.also];return[...r].map(([e,a])=>{let[o,...s]=i.filter(([,n])=>r.size===1||t.get(n)?.piece===e),[c,l]=o??[n(),Math.min(...a.map(({keyframe:e})=>e.number))];return{id:c,first:l,also:new Map(s),piece:e,sightings:a}})}function Gp(e,t,n){let r=[],i=[],a=new Map,o=e=>r.filter(t=>t.piece===e);function s(t,i){let a=[];for(let r of o(t).sort((e,t)=>e.first-t.first)){e.place(r,i);for(let t;t=a.find(t=>e.takes(t,r,i));r=t)a.splice(a.indexOf(t),1),t.sightings.push(...r.sightings),Bp(r)>=3&&(Up(t,r),n(r.id,t.id)),Hp(t),e.place(t,i);a.push(r)}r=[...r.filter(e=>e.piece!==t),...a]}return{integrate(n,o,c){let{number:l,piece:u}=n;a.set(l,n),i=[...i,l].slice(-8),r.push(...o.map(r=>e.make({id:t(),first:l,also:new Map,piece:u,sightings:[{...r,keyframe:n}]}))),s(u,c),r=r.filter(e=>Bp(e)>=3||i.includes(Vp(e)))},regroup(){r=r.flatMap(n=>Wp(n,a,t).map(e.make))},place:s,settle(t,n,r){for(let i of o(t))e.settle(i,n,r)},known:e=>o(e).filter(({known:e})=>e)}}function Kp(e,t,n,r,i){let a=Math.min(1,e.length-1),o=[0,0],s=[0,0];[t,n].forEach((t,n)=>{let r=e.map(e=>e.map(e=>J(e,t))),i=r.map(e=>Math.min(...e)).sort((e,t)=>e-t)[a],c=r.map(e=>Math.max(...e)).sort((e,t)=>t-e)[a];o[n]=Math.min(i,(i+c)/2),s[n]=Math.max(c,(i+c)/2)});let c=(e,a)=>V(V(H(t,e),H(n,a)),H(r,i));return{u:t,v:n,normal:r,offset:i,low:o,high:s,outline:[c(o[0],s[1]),c(o[0],o[1]),c(s[0],o[1]),c(s[0],s[1])]}}function qp({u:e,v:t,low:n,high:r},i){return Math.max(...[e,t].map((e,t)=>{let a=i.map(t=>J(t,e));return Math.max(Math.min(...a)-r[t],n[t]-Math.max(...a))}))}var Jp=1.95,Yp=.15,Xp=1,Zp=5,Qp=.3;function $p({normal:e,offset:t,low:n,high:r},i,a,o){let s=J(e,i)-t,c=J(e,a)-t;if(s*c>=0)return!1;let l=J(V(i,H(U(a,i),s/(s-c))),Lp(o,e));return n<l&&l<r}var em=(e,t)=>Gp({make:e=>({...e,shape:null,height:0,heightAbove:0,known:!1}),place(e,{ground:t}){let{up:n,along:r}=t,i=e.sightings.reduce((e,{weight:t})=>e+t,0);e.height=e.sightings.reduce((e,{keyframe:t,centre:r,weight:a})=>e+a/i*J(V(G(t.pose.rotation,r),t.pose.translation),n),0),e.shape=Kp(e.sightings.map(({keyframe:e,outline:t})=>t.map(zp(e))),r,Lp(n,r),n,e.height)},takes(e,t,{ground:n,confirmedWalls:r}){let i=Math.min(Bp(e),Bp(t))>=3?Zp:Xp;if(Math.abs(t.height-e.height)>=Yp||qp(e.shape,t.shape.outline)>=i)return!1;let a=Rp(e.shape.outline),o=Rp(t.shape.outline);return!r.some(e=>$p(e,a,o,n.up))},settle(e,t,n){let{low:r,high:i,outline:a}=e.shape,o=Rp(a),s=n.filter(({height:t,shape:n})=>t<e.height-Jp&&(!n||qp(n,[o])<0)).map(({height:e})=>e);e.heightAbove=e.height-Math.max(...s),e.known=Bp(e)>=3&&s.length>0&&(i[0]-r[0])*(i[1]-r[1])>Qp}},e,t),tm=`struct Spot { point: vec3f, flags: u32 }`,nm=2,rm=4,im=1,am=2,om=3,sm=3,cm=.85,lm=.25,um=.12,dm=.2,fm=.25,pm=8,mm=360,hm=.01,gm=1024,_m=.06,vm=.1,ym=50,bm=4,xm=.1,Sm=45,Cm=25,wm=8,Tm=[.12,.24],Em=[.2,.38],Dm=.65,Om=9,km=2**30,Am=256,jm=e=>Math.cos(e*Math.PI/180),Mm=`@compute @workgroup_size(${Am}) fn main(@builtin(global_invocation_id) id: vec3u)`,Nm=({color:e,depth:t,depthToColor:{rotation:n,translation:r}})=>{let i=e=>`vec3f(${n.slice(3*e,3*e+3).join(`, `)})`,a=wm*e.fx/t.fx;return`
${tm}
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read> picture: array<u32>;
@group(0) @binding(2) var<storage, read> level: mat3x3f;
@group(0) @binding(3) var<storage, read_write> spots: array<Spot>;
${Lr(`depth`)}
${Mm} {
  if (id.x >= ${t.width*t.height}) { return; }
  let z = f32(depth_mm(id.x)) * 0.001;
  let ray = vec3f((f32(id.x % ${t.width}) - ${t.cx}) / ${t.fx}, (f32(id.x / ${t.width}) - ${t.cy}) / ${t.fy}, 1) * z;
  let p = vec3f(dot(${i(0)}, ray), dot(${i(1)}, ray), dot(${i(2)}, ray)) + vec3f(${r.join(`, `)});
  var flags = 0u;
  if (z > ${fm} && z < ${pm}) {
    flags = 1;
    let at = p.xy / p.z * vec2f(${e.fx}, ${e.fy}) + vec2f(${e.cx+.5}, ${e.cy+.5});
    let size = vec2f(${e.width}, ${e.height});
    if (p.z > 0 && all(at >= vec2f(0)) && all(at < size)) {
      let pixel = u32(at.y) * ${e.width} + u32(at.x);
      let shows = picture[pixel >> 2] >> (8 * (pixel & 3));
      if ((shows & ${Bi.railing}) != 0) { flags |= 8; }
      if ((shows & ${Bi.floor|Bi.stairs}) != 0) {
        flags |= ${nm};
        if (any(at < vec2f(${a})) || any(at >= size - ${a})) { flags |= ${rm}; }
      }
    }
  }
  spots[id.x] = Spot(level * p, flags);
}`},Pm=(e,t)=>`
${tm}
struct Face { way: vec2f, kind: u32 }
@group(0) @binding(0) var<storage, read> spots: array<Spot>;
@group(0) @binding(1) var<storage, read_write> faces: array<Face>;
@group(0) @binding(2) var<storage, read_write> ways: array<atomic<u32>>;
const SIZE = vec2i(${e}, ${t});
fn index(p: vec2i) -> i32 { return p.y * SIZE.x + p.x; }
${Mm} {
  if (id.x >= ${e*t}) { return; }
  let i = i32(id.x);
  faces[i] = Face(vec2f(0), 0);
  let at = vec2i(i % SIZE.x, i / SIZE.x);
  if ((spots[i].flags & ${nm}) == 0 || any(at < vec2i(${sm})) || any(at >= SIZE - ${sm})) { return; }
  let low = max(at - ${om}, vec2i(0));
  let high = min(at + ${om}, SIZE - 1);
  for (var y = low.y; y <= high.y; y++) {
    for (var x = low.x; x <= high.x; x++) {
      if ((spots[index(vec2i(x, y))].flags & 3) == 1) { return; } // the labels' edge; a hole in the depth is none
    }
  }
  let p = spots[i].point;
  var across = vec3f(0);
  var down = vec3f(0);
  for (var y = -${sm}; y <= ${sm}; y++) {
    for (var x = -${sm}; x <= ${sm}; x++) {
      let other = spots[index(at + vec2i(x, y))];
      if (other.flags == 0) { return; }
      let d = other.point - p;
      across += f32(x) * d;
      down += f32(y) * d;
    }
  }
  var normal = cross(across, down);
  normal /= max(length(normal), 1e-12);
  var facing = -dot(normal, p) / length(p);
  if (facing < 0) { normal = -normal; facing = -facing; }
  if (facing <= ${um}) { return; }
  if (normal.z > ${cm}) {
    if (p.z < 0) { faces[i].kind = ${im}; }
  } else if (abs(normal.z) < ${lm}) {
    faces[i] = Face(normal.xy, ${am});
    atomicAdd(&ways[(i32(floor(atan2(-normal.y, -normal.x) * ${mm/(2*Math.PI)})) + ${mm}) % ${mm}], 1);
  }
}`,Fm=`
@group(0) @binding(0) var<storage, read_write> found: array<i32>;
${Mm} {
  if (id.x >= ${Om*gm}) { return; }
  let row = id.x / ${gm};
  found[id.x] = select(0, ${km}, row == 2 || row == 6) - select(0, ${km}, row == 3 || row == 7);
}`,Im=({depth:e})=>`
${tm}
struct Face { way: vec2f, kind: u32 }
struct Frame { normal: vec3f, centre: vec3f, heading: vec2f }
@group(0) @binding(0) var<storage, read> spots: array<Spot>;
@group(0) @binding(1) var<storage, read> faces: array<Face>;
@group(0) @binding(2) var<storage, read> depth: array<u32>;
@group(0) @binding(3) var<storage, read> frame: Frame;
@group(0) @binding(4) var<storage, read_write> found: array<atomic<i32>>;
${Lr(`depth`)}
fn mm(v: f32) -> i32 { return i32(floor(v * 1000 + 0.5)); }
${Mm} {
  if (id.x >= ${e.width*e.height}) { return; }
  let face = faces[id.x];
  if (face.kind == 0) { return; }
  let p = spots[id.x].point;
  let off = p - frame.centre;
  if (abs(dot(off, frame.normal)) >= ${dm}) { return; }
  let s = dot(off.xy, frame.heading);
  let u = off.y * frame.heading.x - off.x * frame.heading.y;
  let tread = face.kind == ${im};
  if (!tread && -dot(face.way, frame.heading) <= ${jm(Cm)}) { return; }
  let bin = i32(floor(select(s, p.z, tread) * ${1/hm} + ${gm/2}));
  if (bin < 0 || bin >= ${gm}) { return; }
  let wider = select(0, f32(depth_mm(id.x)) * 0.001 * ${6/e.fx}, tread);
  let ends = select(p.z, u, tread);
  let row = select(4 * ${gm}, 0, tread) + bin;
  atomicAdd(&found[row], 1);
  atomicAdd(&found[row + ${gm}], mm(select(u, s, tread)));
  atomicMin(&found[row + ${2*gm}], mm(ends - wider));
  atomicMax(&found[row + ${3*gm}], mm(ends + wider));
  if (tread && (spots[id.x].flags & ${rm}) != 0) { atomicAdd(&found[${8*gm} + bin], 1); }
}`,Lm=e=>H(e,1/Y(e)),Rm=(e,t=0,n=e.length)=>{let r=0;for(let i=t;i<n;i++)r+=e[i];return r};function zm(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}function Bm(e,t){let n=Rm(e)/e.length,r=Rm(t)/t.length,i=e.reduce((e,i,a)=>e+(i-n)*(t[a]-r),0)/e.reduce((e,t)=>e+(t-n)**2,0);return[i,r-i*n]}var Vm=e=>e.slice(1).map((t,n)=>t-e[n]);function Hm(e){let t=Lm(G(nr(e),[0,0,1]));return[...t,...G(nr(e),t),...e]}function Um(e,t){let n=Math.hypot(t[0],t[1]),r=[-t[0]/n,-t[1]/n],i=Array.from(e,(e,t)=>{let n=(t+.5)*2*Math.PI/mm;return[Math.cos(n),Math.sin(n)]}),a=(e,t)=>i[e][0]*t[0]+i[e][1]*t[1],o=Array.from(e,(e,t)=>a(t,r)>jm(Sm)?e:0);if(Rm(o)<200)return r;let s=-1,c=r;o.forEach((e,t)=>{let n=0;for(let e=-3;e<=3;e++)n+=o[(t+e+mm)%mm];n>s&&(s=n,c=i[t])});for(let e=0;e<2;e++){let e=[0,0];o.forEach((t,n)=>{a(n,c)>jm(8)&&(e[0]+=t*i[n][0],e[1]+=t*i[n][1])});let t=Math.hypot(...e);c=[e[0]/t,e[1]/t]}return c}function Wm(e,t){let n=[];return e.forEach((e,r)=>{if(!e)return;let i=n.at(-1);i&&r-i[1]<=t/hm?i[1]=r+1:n.push([r,r+1])}),n.filter(([t,n])=>Rm(e,t,n)>=ym)}function Gm(e,[t,n]){let r=Rm(e,t,n)/2,i=t,a=0;for(;a+e[i]<r;)a+=e[i++];return(i+(r-a)/e[i]-gm/2)*hm}function Km(e,t,n){if(!t.length)return null;let r=new Float64Array(gm),i=t.map(([t,n])=>Rm(e,t,n)),a=zm(i);t.forEach(([t,n],o)=>{for(let s=t;s<n;s++)r[s]=e[s]*Math.min(1,a/i[o])});let o=Rm(r)/gm;r.forEach((e,t)=>{r[t]=e-o});let s=e=>{let t=0;for(let n=e;n<gm;n++)t+=r[n]*r[n-e];return t},[c,l]=n.map(e=>Math.round(e/hm)),u=Array.from({length:l-c+3},(e,t)=>s(c-1+t)),d=1;for(let e=2;e<=l-c+1;e++)u[e]>u[d]&&(d=e);let[f,p,m]=u.slice(d-1,d+2);return p<xm*s(0)||p<Math.max(f,m)?null:(c-1+d+.5*(f-m)/(f-2*p+m))*hm}function qm(e,t){let n=[0];for(let r of Vm(e))n.push(n.at(-1)+Math.round(r/t));return n.at(-1)>0?Bm(n,e)[0]:t}function Jm(e,t,n,r){let[i,a,o,s,c,,l,u,d]=Array.from({length:Om},(t,n)=>e.subarray(n*gm,(n+1)*gm)),f=(e,[t,n])=>Math.min(...e.subarray(t,n)),p=(e,[t,n])=>Math.max(...e.subarray(t,n)),m=Wm(i,_m),h=Wm(c,vm);if(m.length<2)return null;let g=m.map(e=>Gm(i,e)),_=m.length>=bm?Km(i,m,Tm):zm(Vm(g));if(_===null)return null;let v=qm(g,_),y=h.map(e=>Gm(c,e)),b=m.map(([e,t])=>Rm(a,e,t)/Rm(i,e,t)/1e3),x=m.length>=bm?Km(c,h,Em):h.length>=2?zm(Vm(y)):null,S=Vm(g),C=x===null?zm(Vm(b).map((e,t)=>e/Math.max(Math.round(S[t]/v),1))):y.length>=2?qm(y,x):x,w=m.map(e=>(p(s,e)-f(o,e))/1e3),T=w.filter((e,t)=>!Rm(d,...m[t])),E=T.length<2,D=zm(E?w:T);if(!(v>=Tm[0]&&v<=Tm[1]&&C>=Em[0]&&C<=Em[1])||D<Dm&&!E)return null;let O=new Map(g.map((e,t)=>[Math.round((e-g[0])/v),b[t]]));h.forEach((e,t)=>{let n=Math.ceil(((f(l,e)+p(u,e))/2e3-g[0])/v);O.has(n)||O.set(n,y[t]+C/2)});let k=zm(m.map(e=>(p(s,e)+f(o,e))/2e3)),A=W(n),[ee,j]=t;return{rise:v,depth:C,width:D,partial:E,points:[...O].sort(([e],[t])=>e-t).map(([e,t])=>G(A,[r[0]+t*ee-k*j,r[1]+t*j+k*ee,g[0]+e*v]))}}function Ym(e){let t=e.kernel(`stairs: empty`,Fm);return n=>{let{width:r,height:i}=n.depth,a=r*i,o=[Math.ceil(a/Am)],s=e.kernel(`stairs: points`,Nm(n)),c=e.kernel(`stairs: split`,Pm(r,i)),l=e.kernel(`stairs: collect`,Im(n)),u=e.buffer(`level points`,16*a),d=e.buffer(`treads and risers`,16*a),f=e.buffer(`ways of risers`,4*mm),p=e.buffer(`level axes`,48),m=e.buffer(`stairs frame`,48),h=e.buffer(`steps`,36*gm);return{spots:u,ways:f,split(t,n,r,i){e.device.queue.writeBuffer(p,0,new Float32Array(fr(Hm(i)))),e.device.queue.writeBuffer(f,0,new Uint32Array(mm)),t(s,[n,r,p,u],o),t(c,[u,d,f],o)},async measure(n,r,i,a,s){let c=Hm(i),f=G(c,a),p=G(c,s),g=Um(new Uint32Array(r),f);e.device.queue.writeBuffer(m,0,new Float32Array([...f,0,...p,0,...g,0,0]));let[_]=await e.submit(e=>{e(t,[h],[Math.ceil(Om*gm/Am)]),e(l,[u,d,n,m,h],o)},[h]);return Jm(new Int32Array(_),g,c,p)}}}}var Xm=2,Zm=[.6,1.3],Qm=e=>Math.cos(e*Math.PI/180),$m=Qm(12),eh=.15,th=.12,nh=.8,rh=Qm(15),ih=.3,ah=.15,oh=({sightings:e})=>e[0].slope>0,sh=(e,t)=>U(e,H(t,J(e,t)));function ch(e,t){let n=e.sightings.map(({keyframe:e,ends:t})=>t.map(zp(e))),r=n.map(([e,n])=>sh(U(n,e),t)),i=r.map(Y),a=r[i.indexOf(Math.max(...i))],o=Ip(r.map((e,t)=>H(e,J(e,a)<0?-i[t]:i[t])).reduce(V)),s=Lp(o,t),c=n.map(Rp);e.slope=zm(e.sightings.map(({slope:e})=>e));let l=zm(c.map(e=>J(e,s))),u=zm(c.map(n=>J(n,t)-e.slope*J(n,o))),d=n.map(e=>e.map(e=>J(e,o)).sort((e,t)=>e-t)),f=Math.min(1,d.length-1),p=d.map(([e])=>e).sort((e,t)=>e-t)[f],m=d.map(([,e])=>e).sort((e,t)=>t-e)[f],h=(p+m)/2,g=n=>V(V(H(o,n),H(s,l)),H(t,u+e.slope*n));e.ends=[g(Math.min(p,h)),g(Math.max(m,h))]}function lh(e,t,n,r){if(n!==oh(e))return!1;let i=U(e.ends[1],e.ends[0]),a=Ip(sh(i,r));if(Math.abs(J(Ip(sh(U(t[1],t[0]),r)),a))<$m)return!1;let o=U(Rp(t),e.ends[0]),s=t.map(t=>J(U(t,e.ends[0]),a));return Math.abs(J(o,Lp(a,r)))<eh&&Math.abs(J(o,r)-e.slope*J(o,a))<th&&Math.min(...s)<J(i,a)+nh&&Math.max(...s)>-.8}function uh(e,t,n,r){let i=Rp(e.ends),a=e=>e>Zm[0]&&e<Zm[1];if(!oh(e)){let e=n.map(e=>J(i,t)-e).filter(a);return e.length?{height:Math.min(...e),stairs:null}:null}let o=Ip(sh(U(e.ends[1],e.ends[0]),t));for(let{id:n,origin:s,heading:c,slope:l,width:u}of r){let r=U(i,s),d=J(r,Lp(c,t)),f=J(r,t)-l*J(r,c);if(J(c,o)>rh&&Math.abs(l-e.slope)<ah&&a(f)&&Math.abs(d)<u/2+ih)return{height:f,stairs:{id:n,side:d>0?`right`:`left`}}}return null}function dh(e,t){let n=[],r=[],i=new Map,a=e=>n.filter(t=>t.piece===e),o=e=>({...e,ends:e.sightings[0].ends,slope:0,stands:null,known:!1});function s(e,r){let i=[];for(let n of a(e).sort((e,t)=>e.first-t.first)){ch(n,r);let e=i.find(e=>lh(e,n.ends,oh(n),r));e?(Bp(n)>=3&&(Up(e,n),t(n.id,e.id)),e.sightings.push(...n.sightings),Hp(e),ch(e,r)):i.push(n)}n=[...n.filter(t=>t.piece!==e),...i]}return{integrate(t,c,l){let{number:u,piece:d}=t;i.set(u,t),r=[...r,u].slice(-8),s(d,l);for(let r of c){let i=r.ends.map(zp(t)),s={...r,keyframe:t},c=a(d).find(e=>lh(e,i,r.slope>0,l));c?c.sightings.push(s):n.push(c=o({id:e(),first:u,also:new Map,piece:d,sightings:[s]})),Hp(c),ch(c,l)}n=n.filter(e=>Bp(e)>=3||r.includes(Vp(e)))},regroup(){n=n.flatMap(t=>Wp(t,i,e).map(o))},place:s,settle(e,t,n,r){for(let i of a(e))i.stands=uh(i,t,n,r),i.known=!!i.stands&&Bp(i)>=3&&new Set(i.sightings.filter(({gaps:e})=>e).map(({keyframe:e})=>e)).size>=Xm},known:e=>a(e).filter(({known:e})=>e).map(e=>({id:e.id,kind:oh(e)?`banister`:`railing`,ends:e.ends,slope:e.slope,...e.stands}))}}var fh=[`left`,`right`,`bottom`,`top`],ph=.12,mh=.35,hh=6,gh=.1,_h=2,vh=.6,yh=.3,bh=.15,xh=.3,Sh=[.3,5],Ch=.5,wh=.4,Th=e=>e.filter(Number.isFinite);function Eh({sides:e,inside:t,holes:n,keyframe:{pose:{rotation:r,translation:i}}},a,o){let s=e=>V(G(r,e),i),c=e.map(e=>e.map(({ray:e,beside:t,ends:n})=>({ray:G(r,e),beside:t&&s(t),ends:n}))),l=c.flat().flatMap(({beside:e,ends:t})=>t&&e?[e]:[]);if(l.length<hh)return null;let u=null;for(let e of a){let{normal:t,offset:n,low:r,high:a}=e,s=J(t,i)-n;if(s<=.2)continue;let d=l.map(e=>J(e,t)-n).filter(e=>Math.abs(e)<ph),f=d.length/l.length;if(f<mh||d.length<hh||u&&f<=u.share)continue;let p=zm(d),m=Lp(o,t),h=c.map(e=>e.map(({ray:e})=>{let n=(p-s)/J(e,t),r=V(i,H(e,n>0&&n<1/0?n:NaN));return{s:J(r,m),h:J(r,o)}})),g=Th([...h[0],...h[1]].map(({s:e})=>e)),_=g.length?zm(g):NaN;r-Ch<_&&_<a+Ch&&(u={share:f,wall:e,face:p,crossings:h})}if(!u)return null;let{wall:d,face:f,crossings:p}=u,m=e=>J(e,d.normal)-d.offset-f,h=p.map((e,t)=>e.map(({s:e,h:n})=>t<2?e:n)),g=h.map((e,t)=>{let n=e.filter((e,n)=>{let{ends:r,beside:i}=c[t][n];return r&&!!i&&Math.abs(m(i))<ph});if(!n.length||!n.every(Number.isFinite))return NaN;let r=zm(n),i=n.filter(e=>Math.abs(e-r)<gh);return i.length>=Math.max(hh,e.length/2)?zm(i):NaN}),_=h.map(e=>Th(e).length?zm(Th(e)):NaN);if(!_.every(Number.isFinite))return null;let v=t.map(e=>m(s(e))),y=e=>v.length?v.filter(e).length/v.length*(1-n):0,b=y(e=>e<-.25),x=y(e=>Math.abs(e)<ph);return{wall:d,sides:g,reach:_,face:f,clear:b+n>vh&&x<yh&&b>bh}}function Dh({wall:e,offset:t,up:n,sides:[r,i,a,o]}){let s=Lp(n,e.normal);return[[r,a],[i,a],[i,o],[r,o]].map(([r,i])=>V(V(H(s,r),H(e.normal,t)),H(n,i)))}function Oh(e,t){let n=Gp({make:e=>({...e,wall:null,up:[0,0,1],offset:0,sides:[0,0,0,0],seen:[],placed:0,clear:0,sill:0,known:!1}),place(e,{ground:t,confirmedWalls:n}){Object.assign(e,{up:t.up,wall:null,placed:0,clear:0});let r=e.sightings.map(e=>Eh(e,n,t.up)).filter(e=>e!==null),i=new Map;for(let e of r)i.set(e.wall,[...i.get(e.wall)??[],e]);if(!i.size)return;let[a,o]=[...i].reduce((e,t)=>t[1].length>e[1].length?t:e),s=fh.map((e,t)=>Th(o.map(({sides:e})=>e[t])));Object.assign(e,{wall:a,placed:o.length,clear:o.filter(({clear:e})=>e).length,offset:a.offset+zm(o.map(({face:e})=>e)),seen:s.map(e=>e.length>0),sides:s.map((e,t)=>e.length?zm(e):Math[t%2?`max`:`min`](...o.map(({reach:e})=>e[t])))})},takes({wall:e,sides:t},{wall:n,sides:r}){if(!e||e.id!==n?.id)return!1;let i=[0,2].map(e=>Math.min(t[e+1],r[e+1])-Math.max(t[e],r[e])),a=([e,t,n,r])=>Math.max(t-e,0)*Math.max(r-n,0);return Math.min(...i)>0&&i[0]*i[1]>wh*Math.min(a(t),a(r))},settle(e,t,n){if(e.known=!1,!e.wall||e.placed<3||e.clear<_h)return;let[r,i,a,o]=e.sides,s=V(Rp(Dh(e)),H(e.wall.normal,.3)),c=n.filter(({height:e,shape:t})=>e<o&&(!t||qp(t,[s])<0)).map(({height:e})=>e);e.sill=a-(c.length?Math.max(...c):n[0].height),e.known=e.seen[2]&&[i-r,o-a].every(e=>e>Sh[0]&&e<Sh[1])&&e.sill>xh}},e,t);return{...n,known:e=>n.known(e).map(e=>({id:e.id,wall:e.wall.id,normal:e.wall.normal,offset:e.offset,outline:Dh(e),low:e.sides[2],high:e.sides[3],sill:e.sill,sidesSeen:fh.filter((t,n)=>e.seen[n])}))}}var kh=.12,Ah=1,jh=Math.cos(25*Math.PI/180),Mh=.3,Nh=.5,Ph=Math.cos(25*Math.PI/180),Fh=.6,Ih=.35,Lh=1.5,Rh=1,zh=e=>e.trusted||Bp(e)>=3;function Bh({level:e,sightings:t}){if(e)return`level`;let n=e=>t.reduce((t,n)=>t+(n.kind===e?n.weight:0),0),r=n(`ramp`),i=n(`stairs`);return!r&&!i?`slope`:i>r?`stairs`:`ramp`}function Vh(e,{up:t,along:n}){let r=e.sightings.map(({keyframe:e,centre:t,normal:n,outline:r,weight:i})=>{let a=zp(e);return{weight:i,centre:a(t),normal:G(e.pose.rotation,n),outline:r.map(a)}}),i=r.reduce((e,{weight:t})=>e+t,0),a=t,o=n;if(!e.level){a=Ip(r.map(e=>H(e.normal,e.weight)).reduce(V));let e=Ip(U(a,H(t,J(a,t)))),i=Lp(t,n),s=[n,H(n,-1),i,H(i,-1)].reduce((t,n)=>J(n,e)>J(t,e)?n:t);J(s,e)>Ph&&(a=Ip(V(H(t,J(a,t)),H(s,Math.sqrt(Math.max(0,1-J(a,t)**2)))))),o=Ip(U(t,H(a,J(t,a))))}e.shape=Kp(r.map(({outline:e})=>e),o,Lp(a,o),a,r.reduce((e,t)=>e+t.weight/i*J(t.centre,a),0)),e.height=J(t,Rp(e.shape.outline))}function Hh({level:e,shape:t,height:n},r,i){return!t||e!==r.level?!1:e?Math.abs(J(i,r.centre)-n)<kh&&qp(t,r.outline)<Ah:J(r.normal,t.normal)>jh&&Math.abs(J(t.normal,r.centre)-t.offset)<Mh&&qp(t,r.outline)<Nh}function Uh(e,{shape:t},n){let r=Rp(e.shape.outline),{normal:i,offset:a}=t,o=(a-J(i,r))/J(i,n);return Math.abs(o)<Lh&&qp(t,[V(r,H(n,o))])<0}var Wh=({shape:e},t)=>Ip(U(H(t,J(e.normal,t)),e.normal));function Gh(e,t){if(e.stairs){let{origin:t,heading:n,rise:r,depth:i,width:a}=e.stairs;return{id:e.id,origin:[...t],heading:[...n],slope:r/i,width:a}}let{normal:n,outline:r,low:i,high:a}=e.shape,o=J(n,t);return{id:e.id,origin:Rp(r),heading:Wh(e,t),slope:Math.sqrt(Math.max(0,1-o**2))/o,width:a[1]-i[1]}}function Kh(e,t,n){let r=e.sightings.flatMap(({steps:e,keyframe:t})=>e?[{steps:e,points:e.points.map(zp(t))}]:[]);if(e.level||!r.length)return null;let i=r.map(({steps:e})=>e),a=zm(i.map(e=>e.rise)),o=zm(i.map(e=>e.depth)),s=i.filter(({partial:e})=>!e).map(({width:e})=>e),c=s.length?zm(s):Math.max(...i.map(e=>e.width)),l=Wh(e,t),u=Lp(l,t),d=J(r.reduce((e,t)=>t.points.length>e.points.length?t:e).points[0],t),f=e=>e-a*Math.floor(e/a),p=zm(r.map(({points:e})=>zm(e.map(e=>f(J(e,t)-d+a/2)))-a/2)),m=r.flatMap(({points:e})=>e.map(e=>({point:e,number:Math.round((J(e,t)-d-p)/a)}))),h=m.map(({point:e,number:n})=>U(e,H(V(H(l,o),H(t,a)),n))),g=[0,1,2].map(e=>zm(h.map(t=>t[e]))),_=n.filter(({height:e,shape:n})=>{let r=V(g,H(V(t,H(l,o/a)),e-J(g,t)));return!n||qp(n,[r])<Rh}).map(({height:e})=>e),v=[...new Set(m.map(({number:e})=>e))].sort((e,t)=>e-t).filter(e=>_.every(t=>Math.abs(d+p+e*a-t)>a/2));if(!v.length)return null;let y=d+p+v[0]*a,b=d+p+v.at(-1)*a,x=_.filter(e=>e<y),S=_.filter(e=>e>b),C=m.filter(({number:e})=>v.includes(e)),w=zm(C.map(({point:e,number:t})=>J(e,l)-(t-v[0])*o))-o/2;return{rise:a,depth:o,width:c,widthIsPartial:!s.length,stepsSeen:v.length,heading:l,across:u,steps:x.length&&S.length?Math.round((Math.min(...S)-Math.max(...x))/a)-1:null,origin:V(V(H(l,w),H(u,zm(C.map(({point:e})=>J(e,u))))),H(t,y))}}function qh(e,t){if(e.level)return Math.abs(e.height-t.height)<=.3&&qp(e.shape,t.shape.outline)<Fh;let{outline:n}=e.shape;return[n.slice(0,2),n.slice(2)].some(e=>Math.abs(J(t.shape.normal,Rp(e))-t.height)<Ih&&qp(t.shape,e)<Fh)}function Jh(e){let t=[],n=[],r=new Map,i=new Map,a=(e,t)=>{r.set(e,t)},o=dh(e,a),s=em(e,a),c=Oh(e,a),l=e=>t.filter(t=>t.piece===e),u=(e,{level:t,trusted:n})=>({...e,level:t,trusted:n,shape:null,height:0,known:!1,stairs:null});function d(e,n){let i=l(e).sort((e,t)=>e.first-t.first);for(let e of i)Vh(e,n);for(let e=!0;e;){e=!1;for(let a of i){let o=i.slice(i.indexOf(a)+1).find(({level:e,shape:t})=>Hh(a,{level:e,centre:Rp(t.outline),normal:t.normal,outline:t.outline},n.up));if(o){zh(o)&&(Up(a,o),r.set(o.id,a.id)),a.sightings.push(...o.sightings),a.trusted||=o.trusted,Hp(a),Vh(a,n),i.splice(i.indexOf(o),1),t=t.filter(e=>e!==o),e=!0;break}}}}function f(e,t){let{height:n}=t.ground,r=l(e).filter(e=>e.level&&zh(e)&&e.height<n-.3&&Bp(e)>t.groundSeen);if(!r.length)return;let i=r.reduce((e,t)=>Bp(t)>Bp(e)?t:e),a=new Map(i.sightings.map(({keyframe:{number:e,pose:{rotation:t,translation:n}},centre:r})=>[e,V(G(t,r),n)]));t.takeGround(i.height,a,i.shape.outline,i.id)}function p(e,t){let{height:n,up:r}=t.ground,i=l(e);for(let e of i)e.known=zh(e)&&(!e.level||(e.trusted||e.height-n<=.3)&&Math.abs(e.height-n)>=.1);let a=i.filter(e=>e.known&&!e.level).sort((e,t)=>Bp(t)-Bp(e));a.forEach((e,t)=>{e.known=!a.slice(0,t).some(t=>t.known&&Uh(e,t,r))});let u=i.filter(e=>e.level&&!e.known&&zh(e)&&e.height-n>.3);for(let e=u;(e=u.filter(e=>i.some(t=>t.known&&qh(t,e)))).length;){for(let t of e)t.known=!0;u=u.filter(e=>!e.known)}let d=[{height:n,shape:null},...i.filter(e=>e.level&&e.known)];for(let e of i)e.stairs=Kh(e,r,d);o.settle(e,r,d.map(e=>e.height),i.filter(e=>e.known&&!e.level).map(e=>Gh(e,r)));for(let n of[s,c])n.settle(e,t,d)}function m(n,r,a){for(let{footprint:o,hits:s,keyframe:c}of r.levels){let d=i.get(c);if(!o.length||d?.piece!==n)continue;let f=Rp(o),p=l(n).find(e=>Hh(e,{level:!0,centre:f,normal:a.up,outline:o},a.up));if(p){p.trusted=!0;continue}let{rotation:m,translation:h}=d.pose,g=W(m),_=e=>G(g,U(e,h)),[,v,y]=r.axes,b=u({id:e(),first:c,also:new Map,piece:n,sightings:[{kind:`level`,steps:null,weight:s*1e3,centre:_(f),normal:G(g,a.up),keyframe:d,outline:Mp(o.map(e=>[J(e,v),J(e,y)])).map(e=>_(o[e]))}]},{level:!0,trusted:!0});t.push(b),Vh(b,a)}}return{integrate(r,a,m){let{number:h,piece:g,pose:{rotation:_}}=r,{ground:v}=m;if(i.set(h,r),n=[...n,h].slice(-8),v){d(g,v);for(let n of a.levels){let i=zp(r),a={level:n.kind===`level`,centre:i(n.centre),normal:G(_,n.normal),outline:n.outline.map(i)},o=l(g).find(e=>Hh(e,a,v.up));o||t.push(o=u({id:e(),first:h,also:new Map,piece:g,sightings:[]},{level:a.level,trusted:!1})),o.sightings.push({...n,keyframe:r}),Hp(o),Vh(o,v)}t=t.filter(e=>zh(e)||n.includes(Vp(e))),f(g,m),o.integrate(r,a.rails,v.up),s.integrate(r,a.ceilings,m),c.integrate(r,a.panes,m),p(g,m)}},refresh(n){t=t.flatMap(t=>Wp(t,i,e).map(e=>u(e,t)));for(let e of[o,s,c])e.regroup();for(let[e,t]of n){let{ground:n}=t;if(n){d(e,n),f(e,t),o.place(e,n.up);for(let n of[s,c])n.place(e,t);m(e,t,t.ground),p(e,t)}}},known:e=>l(e).filter(({known:e})=>e).map(e=>({id:e.id,kind:Bh(e),shape:e.shape,stairs:e.stairs})),rails:o.known,ceilings:s.known,windows:c.known,heights:(e,t)=>l(e).filter(({known:e,level:t})=>e&&t).map(({height:e})=>e-t),takeMerged(){let e=r;return r=new Map,e}}}var Yh={rotation:[...Zn],translation:[0,0,0]};function Xh(e,t){let n=new Map,r=new Map,i=new Map,a=({pose:e,number:n})=>new kf(e.translation,n,t);function o(e){let[t,...a]=i.get(e);a.length||r.set(t,n.get(e).copy())}async function s(t,n,r,i){let{level:a}=await e.facing(n,t.axes);await t.absorb(r,i,jf(a,t.axes[0]),async t=>(await e.facing(n,t)).headings)}return{all:n,begin(e){let{piece:t,chain:s}=e,c=i.get(t);c?c.has(s)||(o(t),r.set(s,a(e)),c.add(s)):(n.set(t,a(e)),i.set(t,new Set([s])))},integrate({piece:e,chain:t,pose:{translation:i},number:a},o,s){n.get(e).integrate(o,i,a,s),r.get(t)?.integrate(o,i,a)},async move(e){let t=new Set([...i.values()].flatMap(e=>[...e])),a=e.filter(({keyframe:e})=>t.has(e.chain)),c=e=>new Map(a.filter(e).map(({keyframe:e,by:t})=>[e.number,t])),l=new Set(a.map(({from:e})=>e)),u=new Map;for(let{keyframe:{piece:e,chain:t}}of a)u.set(e,(u.get(e)??new Set).add(t));u.size!==l.size&&l.forEach(o);for(let e of t)r.get(e)?.correct(c(({keyframe:t})=>t.chain===e));let d=new Map([...l].map(e=>[e,n.get(e)]));for(let e of l)n.delete(e),i.delete(e);for(let[e,t]of u){let[o,...u]=[...l].filter(t=>a.some(n=>n.from===t&&n.keyframe.piece===e)).sort((t,n)=>Number(n===e)-Number(t===e)),f=d.get(o);if(a.some(t=>t.from===o&&t.keyframe.piece!==e)){let[n,...i]=[...t].map(e=>r.get(e));f=n.copy();for(let t of i)await s(f,e,t,Yh)}else{let t=c(e=>e.from===o);for(let n of u){let{whole:r,rest:i}=Af(c(e=>e.from===n));await s(f,e,d.get(n),r);for(let[e,n]of i)t.set(e,n)}f.correct(t)}if(n.set(e,f),i.set(e,t),t.size===1)for(let e of t)r.delete(e)}}}}var Zh=()=>ei(e=>({get kind(){return e().kind},get recess(){return e().recess},get place(){return e().place},get stairs(){return e().stairs},get railing(){return e().railing},get ceiling(){return e().ceiling},get window(){return e().window},getPose:()=>e().pose,getSize:()=>e().size,getPlane:()=>e().plane,getOutline:()=>e().outline}));function Qh(e,t,n,r,i){let a=e===r,[o,s,c]=n,l=a?H(U(s,o),1/Y(U(s,o))):G(nr(e),r),u=a?G(nr(r),l):e,[d,f]=[Y(U(s,o)),Y(U(c,s))];return{pose:dr({rotation:W([...l,...u,...r]),translation:H(n.reduce(V),.25)},i),size:a?[d,f,0]:[d,0,f],plane:{normal:e,offset:t},outline:n}}var $h={place:null,recess:null,stairs:null,railing:null,ceiling:null,window:null};function eg({kind:e,pose:t,size:n,recess:r},i){let a=W(t.rotation),[o,s,c]=[0,1,2].map(e=>a.slice(3*e,3*e+3)),[l,u,d,f]=e===`countertop`?[o,s,c,[n[0],n[1],n[2]]]:[o,c,s,[n[0],n[2],n[1]]],p=V(t.translation,H(d,f[2]/2)),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>V(p,V(H(l,e*f[0]/2),H(u,t*f[1]/2))));return{kind:e,pose:dr(t,i),size:n,plane:{normal:d,offset:J(d,p)},outline:m,...$h,recess:r}}function tg({kind:e,ends:[t,n],height:r,stairs:i},a,o){let s=H(a,-r),c=U(n,t),l=Y(c),u=H(c,1/l),d=G(nr(a),u),f=H(d,1/Y(d)),p=G(nr(u),f),m=[V(t,s),V(n,s),n,t];return{kind:e,pose:dr({rotation:W([...u,...f,...p]),translation:H(m.reduce(V),.25)},o),size:[l,0,r*J(a,p)],plane:{normal:f,offset:J(f,t)},outline:m,...$h,railing:{top:[t,n],length:l,height:r,stairs:i}}}var ng=.3,rg=e=>Y(U(e[4],e[0]))*Y(U(e[2],e[0]));function ig(e,t,n,r){let i=Xh(n,$r),a=Jh($r),o=new Map,s=[],c=new Map,l=0,u=Promise.resolve(),d=[],f={door:`door`,doorway:`door`,"base-cabinet":`cabinet`,"upper-cabinet":`cabinet`};function p(){l++;let e=new Map,n=new Map,s=new Map,c=new Map;for(let[r,o]of i.all){let i=o.shape();for(let[e,t]of o.takeMerged())n.set(e,t);if(!i)continue;let{ground:s,walls:c}=i;e.set(s.id,{kind:`floor`,...Qh(s.normal,s.offset,s.outline,s.normal,r),...$h});for(let{id:t,normal:n,offset:i,outline:a,place:o}of c)e.set(t,{kind:`wall`,...Qh(n,i,a,s.normal,r),...$h,place:o});for(let{id:t,kind:n,stairs:i,shape:{u:o,v:s,normal:c,offset:l,low:u,high:d,outline:f}}of a.known(r)){let a=dr({rotation:W([...o,...s,...c]),translation:H(f.reduce(V),.25)},r);e.set(t,{kind:n,pose:a,size:[d[0]-u[0],d[1]-u[1],0],plane:{normal:c,offset:l},outline:f,...$h,stairs:i})}for(let t of a.rails(r))e.set(t.id,tg(t,s.normal,r));for(let{id:t,height:n,heightAbove:i,shape:{u:o,v:c,normal:l,low:u,high:d,outline:f}}of a.ceilings(r)){let a=dr({rotation:W([...o,...c,...l]),translation:H(f.reduce(V),.25)},r);e.set(t,{kind:`ceiling`,pose:a,size:[d[0]-u[0],d[1]-u[1],0],plane:{normal:H(l,-1),offset:-n},outline:f,...$h,ceiling:{height:n-s.offset,heightAbove:i}})}for(let{id:t,wall:n,normal:i,offset:o,outline:c,low:l,high:u,sill:d,sidesSeen:f}of a.windows(r)){let a={wallId:n,height:[l-s.offset,u-s.offset],width:Y(U(c[1],c[0])),openingHeight:u-l,sillHeight:d,sidesSeen:f};e.set(t,{kind:`window`,...Qh(i,o,c,s.normal,r),...$h,window:a})}for(let n of t.known(r))e.set(n.id,eg(n,r))}for(let[e,r]of[...t.takeMerged(),...a.takeMerged()])n.set(e,r);for(let[t,n]of e){let e=JSON.stringify(n);o.get(t)!==e&&s.set(t,n),o.set(t,e)}for(let t of o.keys()){if(e.has(t))continue;let r=n.get(t);for(;r&&!e.has(r);)r=n.get(r);c.set(t,r?{into:r}:`withdrawn`),o.delete(t)}r.change(s,c)}async function m(){let e=d.shift();if(!e)return;let{keyframe:r}=e,{piece:o,pose:l}=r,f=i.all.get(o),[{headings:m}]=await Promise.all([n.facing(o,f.axes),u]),h=l===e.pose?null:q(l,Qn(e.pose)),g=h?e.found.surfaces.map(e=>({...e,corners:e.corners.map(e=>V(G(h.rotation,e),h.translation))})):e.found.surfaces,[_]=g.filter(({kind:e})=>e===`floor`).map(({corners:e})=>({height:e.reduce(V)[2]/8,area:rg(e)})).sort((e,t)=>t.area-e.area);_&&c.set(r,_.height-l.translation[2]),i.integrate(r,g,m),a.integrate(r,e.found,f),p();let v=n.surfels(o),y=f.shape();v&&y&&(u=t.measure(o,y,v,s.filter(e=>e.piece===o)).then(e=>{e&&p()}),u.catch(()=>{}))}return{settle:m,floorAt(e){let t=i.all.get(e[0].piece)?.shape()?.ground;if(!t)return-1/0;let{normal:[n,r,a],offset:o}=t,s=e=>[...e].reduce((e,t)=>{let[i,s,l]=t.pose.translation,u=l+(c.get(t)??1/0);return u>(o-n*i-r*s)/a+ng?e:Math.min(e,u)},1/0),l=s(e),u=l<1/0?l:s([...c.keys()].filter(({piece:t})=>t===e[0].piece));return u<1/0?u:-1/0},partOf:(e,n,r)=>Ld(n,r,t.faces(e),t.known(e).flatMap(({kind:e,pose:t,size:n})=>f[e]?[{kind:f[e],pose:t,size:n}]:[])),get changes(){return l},async finish(){for(;d.length;)await m();await u},begin(e){i.begin(e),s.push(e),p()},async see(n,r,o,s,c){t.remember(n.number,r),t.label(n.number,s);let{pose:l,piece:u}=n,f=i.all.get(u)?.ground;d.push({keyframe:n,pose:l,found:await e.find(o,r,l,f?{...f,known:a.heights(u,f.height)}:null,c)})},async move(e){if(e.length){t.cancel(),await i.move(e),a.refresh(i.all);for(let r of new Set(e.map(e=>e.from))){let i=e.filter(e=>e.from===r),[a,...o]=new Set(i.map(({keyframe:e})=>e.piece));o.length?(await u,await t.split(r,new Map([a,...o].flatMap(e=>{let t=n.surfels(e);return t?[[e,t]]:[]})))):r!==a&&t.join(r,a,i[0].by)}p()}}}}var ag=[[`door`],[`appliance`,`refrigerator`,`oven`]],og=512,sg=8,cg=.15,lg=8,ug=5,dg=.1,fg=.3,pg=.2,mg=256,hg=8192,gg=28,_g=20,vg=`
struct Query { s: vec4f, w: vec4f, h: vec4f, low: vec3f, first: u32, high: vec3f, columns: u32, way: vec3f, cosine: f32, every: u32 }
struct Ask { items: u32, count: u32, rows: u32, total: u32, cell: f32, queries: array<Query> }
@group(0) @binding(0) var<storage, read> ask: Ask;
fn place(q: u32, p: vec3f) -> vec3f {
  let s = ask.queries[q].s;
  let w = ask.queries[q].w;
  let h = ask.queries[q].h;
  return vec3f(dot(s.xyz, p) - s.w, dot(w.xyz, p) - w.w, dot(h.xyz, p) - h.w);
}
fn within(q: u32, p: vec3f) -> bool { return all(p > ask.queries[q].low) && all(p < ask.queries[q].high); }
fn part(value: f32, low: f32, high: f32, parts: u32) -> u32 { return min(u32((value - low) / (high - low) * f32(parts)), parts - 1); }`,yg=`
/** normal: its x and y, folded over the edges of the octahedron where z < 0. */
struct Surfel { point: vec3f, normal: u32 }
fn fold(v: vec2f) -> vec2f { return (1 - abs(v.yx)) * select(vec2f(-1), vec2f(1), v >= vec2f(0)); }
fn unpack_normal(packed: u32) -> vec3f {
  let v = unpack2x16snorm(packed);
  let z = 1 - abs(v.x) - abs(v.y);
  return normalize(vec3f(select(fold(v), v, z >= 0), z));
}
fn pack_normal(n: vec3f) -> u32 {
  let v = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
  return pack2x16snorm(select(fold(v), v, n.z >= 0));
}`,bg=`${$u}${yg}
@group(0) @binding(0) var<storage, read> cells: array<Cell>;
@group(0) @binding(1) var<storage, read_write> count: atomic<u32>;
@group(0) @binding(2) var<storage, read_write> surfels: array<Surfel>;
@compute @workgroup_size(${mg}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&cells)) { return; }
  let cell = cells[id.x];
  let normal = cell_normal(cell);
  if (cell.key == 0 || cell_seen(cell) < 2 || dot(normal, normal) < 1e-12) { return; }
  surfels[atomicAdd(&count, 1)] = Surfel(cell_point(cell), pack_normal(normal));
}`,xg=(e,t,n)=>`${vg}${yg}
@group(0) @binding(1) var<storage, read> surfels: array<Surfel>;
${e}
@compute @workgroup_size(${mg}) fn main(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) thread: u32, @builtin(workgroup_id) group: vec3u) {
  ${t}
  if (id.x < ask.items) {
    let surfel = surfels[id.x];
    let normal = unpack_normal(surfel.normal);
    for (var q = 0u; q < ask.count; q++) {
      if (dot(normal, ask.queries[q].way) <= ask.queries[q].cosine) { continue; }
      let p = place(q, surfel.point);
      if (!within(q, p)) { continue; }
      ${n}
    }
  }`,Sg=`${xg(`
struct Sums { point: vec3f, count: f32, across: vec3f, up: vec3f } // of xx xy xz, and yy yz zz
@group(0) @binding(2) var<storage, read_write> totals: array<Sums>;
var<workgroup> sums: array<Sums, ${mg}>;`,`sums[thread] = Sums();`,`let v = surfel.point;
      sums[thread] = Sums(v, 1, v.x * v, vec3f(v.y * v.yz, v.z * v.z));`)}
  workgroupBarrier();
  for (var half = ${mg/2}u; half > 0; half /= 2) {
    if (thread < half) {
      let a = sums[thread];
      let b = sums[thread + half];
      sums[thread] = Sums(a.point + b.point, a.count + b.count, a.across + b.across, a.up + b.up);
    }
    workgroupBarrier();
  }
  if (thread == 0) { totals[group.x] = sums[0]; }
}`,Cg=e=>`@group(0) @binding(${e}) var<storage, read_write> counts: array<atomic<u32>>;`,wg=`${xg(Cg(2),``,`let query = &ask.queries[q];
      let a = part(p.x, (*query).low.x, (*query).high.x, (*query).columns);
      atomicAdd(&counts[(*query).first + a * ask.rows + part(p.y, (*query).low.y, (*query).high.y, ask.rows)], 1);`)}
}`,Tg=e=>`
struct Row { word: u32, s: f32, w: f32, h: f32 }
@group(0) @binding(${e}) var<storage, read_write> found: atomic<u32>;
@group(0) @binding(${e+1}) var<storage, read_write> rows: array<Row>;
fn append(word: u32, p: vec3f) {
  let at = atomicAdd(&found, 1);
  if (at < arrayLength(&rows)) { rows[at] = Row(word, p.x, p.y, p.z); }
}`,Eg=16,Dg=20,Og=`${xg(Tg(2),``,`append(q, p);`)}
}`,kg=(e,t,n)=>`${vg}
struct Keyframe { rotation: mat3x3f, centre: vec3f, slot: u32, labelled: u32 }
@group(0) @binding(1) var<storage, read> keyframes: array<Keyframe>;
@group(0) @binding(2) var<storage, read> evidence: array<u32>; // mm, and the labels from bit 16
@group(0) @binding(3) var<storage, read> rays: array<vec4f>; // for 1 m of depth, along the colour camera's axes; the last: its offset
${t}
/** Where it ended (or passed through the wall) in the query's coordinates, and 1 or 2 for that. How far out it ended stays in y. */
fn at_wall(q: u32, centre: vec3f, end: vec3f, ahead: f32) -> vec4f {
  let a = place(q, centre);
  let b = place(q, end);
  if (a.y <= ${pg}) { return vec4f(0); }
  if (abs(b.y) < ${dg} && ahead < ${ug}) { return vec4f(b, 1); }
  if (b.y >= -${fg}) { return vec4f(0); }
  let through = mix(a, b, a.y / (a.y - b.y));
  return vec4f(through.x, b.y, through.z, 2);
}
@compute @workgroup_size(${mg}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ask.items) { return; }
  let f = id.x / ${e};
  let sample = id.x % ${e};
  let keyframe = keyframes[f];
  let packed = evidence[keyframe.slot * ${e} + sample];
  let point = f32(packed & 0xffff) * 0.001 * rays[sample].xyz + rays[${e}].xyz;
  let ahead = point.z;
  if ((packed & 0xffff) == 0 || ahead <= ${cg} || ahead >= ${lg}) { return; }
  let labels = packed >> 16;
  let end = keyframe.rotation * point + keyframe.centre;
  for (var q = 0u; q < ask.count; q++) { ${n} }
}`,Ag=e=>kg(e,Cg(4),`
    let hit = at_wall(q, keyframe.centre, end, ahead);
    let at = hit.xz - ask.queries[q].low.xz;
    if (hit.w == 0 || any(at < vec2f(0))) { continue; }
    let cell = vec2u(at / ask.cell);
    if (cell.x >= ask.queries[q].columns || cell.y >= ask.rows) { continue; }
    let i = ask.queries[q].first + cell.x * ask.rows + cell.y;
    if (hit.w == 2) { atomicAdd(&counts[3 * ask.total + i], 1); continue; }
    atomicAdd(&counts[i], 1);
    if (keyframe.labelled == 0) { continue; }
    atomicAdd(&counts[ask.total + i], 1);
    if ((labels & 1) != 0) { atomicAdd(&counts[2 * ask.total + i], 1); }`),jg=e=>kg(e,Tg(4),`
    let every = ask.queries[q].every != 0;
    if (!every && keyframe.labelled == 0) { continue; }
    let hit = at_wall(q, keyframe.centre, end, ahead);
    if (hit.w == 0 || (hit.w == 2 && !every) || hit.x <= ask.queries[q].low.x || hit.x >= ask.queries[q].high.x) { continue; }
    if (hit.z < ask.queries[q].low.z || hit.z >= ask.queries[q].high.z) { continue; }
    var flags = 1u;
    if (hit.w == 1) { flags = select(0u, select(2u, 6u, (labels & 1) != 0), keyframe.labelled != 0); }
    append(q | (flags << ${Eg}) | (f << ${Dg}), hit.xyz);`),Mg=e=>kg(e,Cg(4),`
    if (keyframe.labelled == 0 || ahead >= ${ug}) { return; }
    let p = place(q, end);
    if (!within(q, p)) { continue; }
    let column = ask.queries[q].first + part(p.x, ask.queries[q].low.x, ask.queries[q].high.x, ask.queries[q].columns);
    atomicAdd(&counts[column * ask.rows + f], select(1u, 0x10001u, (labels & 2) != 0));`),Ng=`${vg}
@group(0) @binding(1) var<storage, read> counts: array<u32>;
@group(0) @binding(2) var<storage, read_write> votes: array<vec2u>;
@compute @workgroup_size(${mg}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ask.total) { return; }
  var vote = vec2u(0);
  for (var f = 0u; f < ask.rows; f++) {
    let count = counts[id.x * ask.rows + f];
    let seen = count & 0xffff;
    if (seen >= 3) { vote += vec2u(1, u32(2 * (count >> 16) > seen)); }
  }
  votes[id.x] = vote;
}`,Pg=(e,t,n)=>`
@group(0) @binding(0) var<storage, read> slot: array<u32>;
@group(0) @binding(1) var<storage, read> depth: array<u32>;
@group(0) @binding(2) var<storage, read_write> evidence: array<u32>;
${Lr(`depth`)}
@compute @workgroup_size(${mg}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${n}) { return; }
  let pixel = vec2u(id.x % ${t}, id.x / ${t}) * ${sg} + ${sg/2};
  evidence[slot[0] * ${n} + id.x] = depth_mm(pixel.y * ${e} + pixel.x);
}`,Fg=(e,t)=>{let[n,r]=[e.width,e.height].map(e=>Math.ceil((e-4)/8));return`
@group(0) @binding(0) var<storage, read> slot: array<u32>;
@group(0) @binding(1) var<storage, read> rays: array<vec4f>;
@group(0) @binding(2) var<storage, read> labels: array<u32>;
@group(0) @binding(3) var<storage, read_write> evidence: array<u32>;
@compute @workgroup_size(${mg}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= ${t}) { return; }
  let i = slot[0] * ${t} + id.x;
  let mm = evidence[i] & 0xffff;
  let p = f32(mm) * 0.001 * rays[id.x].xyz + rays[${t}].xyz;
  if (mm == 0 || p.z <= 0) { return; }
  let at = floor((vec2f(${e.fx}, ${e.fy}) * p.xy / p.z + vec2f(${e.cx}, ${e.cy})) / 8);
  if (any(at < vec2f(0)) || any(at >= vec2f(${n}, ${r}))) { return; }
  let sample = u32(at.y) * ${n} + u32(at.x);
  evidence[i] = mm | (((labels[sample >> 2] >> (8 * (sample & 3))) & 0xff) << 16);
}`};function Ig(e,{depth:t,color:n,depthToColor:{rotation:r,translation:i}}){let{device:a}=e,[o,s]=[t.width,t.height].map(e=>Math.ceil((e-sg/2)/sg)),c=o*s,l=e.buffer(`evidence`,4*og*c),u=new Map,d=new Set,f=e.buffer(`rays`,new Float32Array([...Array.from({length:c},(e,n)=>{let[i,a]=[n%o,Math.floor(n/o)].map(e=>e*sg+sg/2);return[...G(r,[(i-t.cx)/t.fx,(a-t.cy)/t.fy,1]),0]}).flat(),...i,0])),p=e.kernel(`remember depth`,Pg(t.width,o,c)),m=e.kernel(`label depth`,Fg(n,c)),h=e.kernel(`copy surfels`,bg),g=e.kernel(`scatter`,Sg),_=e.kernel(`wall tables`,wg),v=e.kernel(`surfels in boxes`,Og),y=e.kernel(`wall grids`,Ag(c)),b=e.kernel(`rays at walls`,jg(c)),x=e.kernel(`labels seen`,Mg(c)),S=e.kernel(`votes`,Ng),C=e.buffer(`slot`,4),w=e.buffer(`count`,4),T=e.buffer(`keyframes`,80*og),E=e.buffer(`label image`,n.width*n.height/64),D=new Map,O=0,k=0;function A(t,n){let r=D.get(t);if(r&&r.size>=n)return r;r?.destroy();let i=e.buffer(t,Math.max(n,2*(r?.size??32768)));return D.set(t,i),i}function ee(e,t){let n=a.createCommandEncoder();n.clearBuffer(e,0,t),a.queue.submit([n.finish()])}function j(e,t,{rows:n=0,total:r=0,cell:i=0}={}){let o=new Float32Array(8+gg*t.length),s=new Uint32Array(o.buffer);s.set([e,t.length,n,r]),o[4]=i,t.forEach(({axes:e,offsets:t,ranges:n,way:r=[0,0,0],cosine:i=0,every:a=!1,first:c=0,columns:l=0},u)=>{let d=8+gg*u;e.forEach((e,n)=>o.set([...e,t[n]],d+4*n)),o.set(n.map(([e])=>e),d+12),o.set(n.map(([,e])=>e),d+16),o.set([...r,i],d+20),s[d+15]=c,s[d+19]=l,s[d+24]=Number(a)});let c=A(`questions`,o.byteLength);return a.queue.writeBuffer(c,0,o),c}let M=e=>[Math.max(1,Math.ceil(e/mg))],N=e=>e.reduce((e,t)=>[...e,e.at(-1)+t],[0]);async function P(t,n,r,i){for(;;){let a=A(`rows`,16<<18),o=a.size/16;ee(w,4);let[s,c]=await e.submit(e=>e(t,[...r,w,a],M(n)),[w,{buffer:a,bytes:16*hg}]),[l]=new Uint32Array(s);if(l>o){A(`rows`,16*l);continue}let[u]=l>hg?await e.submit(()=>{},[{buffer:a,bytes:16*l}]):[c],d=new Uint32Array(u,0,4*l),f=new Float32Array(u,0,4*l),p=Array(i).fill(0);for(let e=0;e<l;e++)p[d[4*e]&65535]++;let m=p.map(e=>({s:new Float32Array(e),w:new Float32Array(e),h:new Float32Array(e),flags:new Uint32Array(e),keyframe:new Uint32Array(e)}));p.fill(0);for(let e=0;e<l;e++){let t=d[4*e],n=t&65535,r=m[n],i=p[n]++;r.s[i]=f[4*e+1],r.w[i]=f[4*e+2],r.h[i]=f[4*e+3],r.flags[i]=t>>Eg&15,r.keyframe[i]=t>>>Dg}return m}}return{remember(t,n){let[r]=u,i=u.size<og?u.size:r[1];u.size>=og&&(u.delete(r[0]),d.delete(r[0])),u.set(t,i),a.queue.writeBuffer(C,0,new Uint32Array([i])),e.submit(e=>e(p,[C,n,l],M(c)))},label(t,n){let r=u.get(t);r!==void 0&&(d.add(t),a.queue.writeBuffer(C,0,new Uint32Array([r])),a.queue.writeBuffer(E,0,n),e.submit(e=>e(m,[C,f,E,l],M(c))))},async begin({cells:t,stride:n},r){let i=new Map(r.map(({number:e,pose:t})=>[e,t])),o=[...u].slice(u.size===og?2:0).filter(([e])=>i.has(e)),s=new Float32Array(_g*o.length),c=new Uint32Array(s.buffer);o.forEach(([e,t],n)=>{let{rotation:r,translation:a}=i.get(e);s.set([...fr(r),...a],_g*n),c.set([t,Number(d.has(e))],_g*n+15)}),a.queue.writeBuffer(T,0,s),k=o.length;let l=t.size/n,f=A(`surfels`,16*l);ee(w,4);let[p]=await e.submit(e=>e(h,[t,w,f],M(l)),[w]);return[O]=new Uint32Array(p),k},async scatter(t,n,r){let[i]=M(O),a=A(`sums`,48*i),o=Array(10).fill(0),[s]=await e.submit(e=>e(g,[j(O,[{...t,way:n,cosine:r}]),D.get(`surfels`),a],[i]),[{buffer:a,bytes:48*i}]),c=new Float32Array(s);for(let e=0;e<i;e++)[3,0,1,2,4,5,6,8,9,10].forEach((t,n)=>{o[n]+=c[12*e+t]});let[l,u,d,f,...p]=o,[m,h,_]=[u,d,f].map(e=>e/Math.max(l,1));return{count:l,middle:[m,h,_],scatter:[m*m,m*h,m*_,h*h,h*_,_*_].map((e,t)=>p[t]-l*e)}},async tables(t,n,r){let i=N(n.map(e=>e*r)),a=4*i.at(-1),o=A(`counts`,a),s=j(O,t.map((e,t)=>({...e,way:e.axes[1],cosine:.9,first:i[t],columns:n[t]})),{rows:r});ee(o,a);let[c]=await e.submit(e=>e(_,[s,D.get(`surfels`),o],M(O)),[{buffer:o,bytes:a}]);return t.map((e,t)=>new Uint32Array(c).subarray(i[t],i[t+1]))},points:e=>P(v,O,[j(O,e),D.get(`surfels`)],e.length),async grids(t,n,r,i){let a=N(n.map(e=>e*r)),o=a.at(-1),s=16*o,u=A(`counts`,s),d=k*c,p=j(d,t.map((e,t)=>({...e,first:a[t],columns:n[t]})),{rows:r,total:o,cell:i});ee(u,s);let[m]=await e.submit(e=>e(y,[p,T,l,f,u],M(d)),[{buffer:u,bytes:s}]),h=new Uint32Array(m);return t.map((e,t)=>{let[n,r,i,s]=[0,1,2,3].map(e=>h.subarray(e*o+a[t],e*o+a[t+1]));return[n,r,i,s]})},rays:e=>P(b,k*c,[j(k*c,e),T,l,f],e.length),async votes(t,n){let r=N(n),i=r.at(-1);if(!i||!k)return n.map(e=>new Uint32Array(2*e));let a=4*i*k,o=A(`counts`,a),s=A(`votes`,8*i),u=k*c,d=j(u,t.map((e,t)=>({...e,first:r[t],columns:n[t]})),{rows:k,total:i});ee(o,a);let[p]=await e.submit(e=>{e(x,[d,T,l,f,o],M(u)),e(S,[d,o,s],M(i))},[{buffer:s,bytes:8*i}]);return n.map((e,t)=>new Uint32Array(p).subarray(2*r[t],2*r[t+1]))}}}var Lg=.05,Rg=.3,zg=2e3,Bg=.12,Vg=.5,Hg=1.5,Ug=.05,Wg=.0254**2,Gg=[.8,1],Kg=[.45,.8],qg=.02,Jg=.4,Yg=.15,Xg=10,Zg=.95,Qg=.45,$g=.4,e_=.5,t_=.2,n_=[.55,.7],r_=[.28,.38],i_=[1.3,2.2],a_=.3,o_=.15,s_=.15,c_=[.6,.95],l_=[1.95,2.15],u_=.08,d_=.8,f_=.35,p_=2.6,m_=Math.trunc(p_/Ug),h_=2,g_=4,__=[-1e6,1e6],v_=e=>{let t=0;for(let n of e)t+=n;return t},y_=e=>{let t=1/0;for(let n of e)t=Math.min(t,n);return t},b_=e=>{let t=-1/0;for(let n of e)t=Math.max(t,n);return t};function x_(e,t){let n=Float64Array.from(e).sort(),r=(n.length-1)*t/100,i=Math.floor(r);return n[i]+(r-i)*(n[Math.min(i+1,n.length-1)]-n[i])}var S_=e=>x_(e,50),C_=(e,t,n)=>Array.from({length:Math.ceil((t-e)/n)},(t,r)=>e+r*n);function w_(e,t){let n=Array(t.length-1).fill(0),r=t.length-1,i=(t[r]-t[0])/r;for(let a of e){if(a<t[0]||a>t[r])continue;let e=Math.min(Math.floor((a-t[0])/i),r-1);a<t[e]?e--:e<r-1&&a>=t[e+1]&&e++,n[e]++}return n}function T_(e,t){let n=0,r=-1;for(let i=0;i<e.length;i++){let a=0;for(let n=Math.max(0,i-(t>>1));n<=Math.min(e.length-1,i+(t>>1));n++)a+=e[n];a>r&&(r=a,n=i)}return n}function E_(e,t,n=0){let r=[];for(let i=0;i<e;i++){if(!t(i))continue;let e=r.at(-1);e&&i-e[1]<=n?e[1]=i+1:r.push([i,i+1])}return r}function D_(e,t){let n=[];for(let r=0;r<e.length;r++)t(r)&&n.push(e[r]);return n}function O_(e,t,n,r=.12,i=.01){let a=C_(n-r,n+r+i/2,i),o=[0,1].map(()=>Array(a.length+1).fill(0));for(let s=0;s<e.length;s++){let c=e[s];if(!(c>n-r&&c<n+r))continue;let l=t(s);if(l===null)continue;let u=Math.min(Math.floor((c-a[0])/i)+1,a.length);u>0&&a[u-1]>c?u--:u<a.length&&a[u]<=c&&u++,o[l][u]++}let[s,c]=o.map(v_);if(!s||!c)return n;let[l,u]=[0,0],d=a.map((e,t)=>(l+=o[0][t],u+=o[1][t],l/s+1-u/c)),f=Math.max(...d),p=a.filter((e,t)=>d[t]>=f-1e-9);return v_(p)/p.length}var k_=(e,t)=>G(nr(e),t),A_=(e,[t,n],r=0)=>e>=t-r&&e<=n+r,j_=class{normal;offset;low;high;up;height;top;tangent;clutter;constructor(e,t,n,r,i,a,o=1/0,s=!1){[this.normal,this.offset,this.low,this.high,this.up,this.height,this.top,this.clutter]=[e,t,n,r,i,a,o,s],this.tangent=k_(i,e)}query(e,t,n){return{axes:[this.tangent,this.normal,this.up],offsets:[0,this.offset,this.height],ranges:[e,t,n],way:this.normal,cosine:.9}}box(e,t,n){let{normal:r,up:i}=this,a=H(this.tangent,-1),o=([e,t])=>(e+t)/2,s=[H(this.tangent,o(e)),H(r,this.offset+o(t)),H(i,this.height+o(n))].reduce(V);return{pose:{rotation:W([...a,...r,...i]),translation:s},size:[e,t,n].map(([e,t])=>t-e)}}};function M_(e,t){let n=W(e.pose.rotation),r=[0,1,2].map(e=>G(n,W(t.pose.rotation).slice(3*e,3*e+3))),i=G(n,U(t.pose.translation,e.pose.translation)),a=1,o=1,s=1;for(let n=0;n<3;n++){let c=Math.max(e.size[n]/2,.1),l=Math.max(r.reduce((e,r,i)=>e+Math.abs(r[n])*t.size[i]/2,0),.1);a*=Math.max(Math.min(c,i[n]+l)-Math.max(-c,i[n]-l),0),o*=2*c,s*=2*l}return a/Math.min(o,s)}var N_=({face:e,s:t,w:n,h:r})=>e.box(t,n,r);function P_(e){let t=[];for(let n of[...e].sort((e,t)=>t.support-e.support))t.every(e=>M_(N_(n),N_(e))<.5)&&t.push(n);return t}function F_(e,t,n){let r=(e,r)=>{let i=Uint8Array.from(e);for(let a=0;a<n;a++)for(let o=0;o<t;o++){if(r===1&&!e[a*t+o])continue;let s=r===1;for(let c=-2;c<=2;c++)for(let l=-2;l<=2;l++){let u=o+l>=0&&o+l<t&&a+c>=0&&a+c<n,d=(a+c)*t+o+l;r===1?u&&(i[d]=1):u&&e[d]||(s=!0)}r===0&&(i[a*t+o]=+!s)}return i},i=r(r(e,1),0).map((t,n)=>t|e[n]),a=new Int32Array(t*n),o=0;for(let e=0;e<i.length;e++)if(i[e]&&!a[e]){a[e]=++o;for(let r=[e];r.length;){let e=r.pop(),s=e%t,c=(e-s)/t;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=(c+e)*t+s+l;s+l<0||s+l>=t||c+e<0||c+e>=n||!i[u]||a[u]||(a[u]=o,r.push(u))}}}return{labels:a,count:o}}function I_(e,t){let n=Array.from(e,(e,t)=>t).sort((n,r)=>e[n]-e[r]||t[n]-t[r]),r=[],i=(n,r,i)=>(e[r]-e[n])*(t[i]-t[n])-(t[r]-t[n])*(e[i]-e[n]);for(let e of[n,[...n].reverse()]){let t=r.length;for(let n of e){for(;r.length>=t+2&&i(r.at(-2),r.at(-1),n)<=0;)r.pop();r.push(n)}r.pop()}let a={area:1/0,middle:[0,0],sides:[0,0],angle:0};return r.forEach((n,i)=>{let o=r[(i+1)%r.length],s=Math.atan2(t[o]-t[n],e[o]-e[n]),c=Math.cos(s),l=Math.sin(s),u=r.map(n=>c*e[n]+l*t[n]),d=r.map(n=>c*t[n]-l*e[n]),f=[b_(u)-y_(u),b_(d)-y_(d)];if(f[0]*f[1]>=a.area)return;let[p,m]=[(b_(u)+y_(u))/2,(b_(d)+y_(d))/2];a={area:f[0]*f[1],middle:[c*p-l*m,l*p+c*m],sides:f,angle:s}}),a}function L_(e){let t=[];for(let n of[...e].sort((e,t)=>e.s[0]-t.s[0])){let e=n.hosted&&t.find(e=>e.face===n.face&&Math.abs(e.height-n.height)<qg&&n.s[0]-e.s[1]<Zg);if(!e){t.push(n);continue}let r=n.support/(n.support+e.support),i=e.height+r*(n.height-e.height);Object.assign(e,{s:[e.s[0],Math.max(e.s[1],n.s[1])],w:[0,e.w[1]+r*(n.w[1]-e.w[1])],height:i,h:[i-.04,i],support:n.support+e.support})}return t}function R_({s:e,w:t,h:n},r){if(t.length<60)return null;let i=r[0]+.01*(T_(w_(t,C_(r[0],r[1]+.01,.01)),5)+.5),a=e=>Math.abs(t[e]-i)<.035;return{w:S_(D_(t,a)),s:D_(e,a),h:D_(n,a)}}function z_(e,t,n,r){let i=r.length,a=(e[1]-e[0])/i,o=w_(t,Array.from({length:i+1},(t,n)=>n===i?e[1]:e[0]+n*a));for(let[e,t]of E_(i,e=>!r[e]))t-e<=2&&e>0&&t<i&&r.fill(!0,e,t);for(let[e,t]of E_(i,e=>r[e]))t-e<4&&r.fill(!1,e,t);return E_(i,e=>o[e]>=n&&!r[e],Math.trunc(o_/Ug)).flatMap(([e,t])=>E_(t-e,t=>!r[e+t]).map(([t,n])=>[e+t,e+n])).filter(([e,t])=>(t-e)*a>=a_).map(([t,n])=>[e[0]+t*a,e[0]+n*a])}function B_(e,t,n,r){let[i,a]=[Math.trunc(n[0]/Ug),Math.trunc(n[1]/Ug)];return Array.from({length:e.length/m_},(n,o)=>{let s=0,c=0;for(let n=i;n<a;n++){let i=e[o*m_+n];i>=r&&(s++,c+=t[o*m_+n]/i)}return s/(a-i)>=.4?c/s:NaN})}function V_(e,t,n,r,i){return Array.from({length:m_},(a,o)=>{let s=0,c=0;for(let a=n+1;a<r-1;a++){let n=e[a*m_+o];n>=i&&(s++,c+=t[a*m_+o]/n)}return{known:s/(r-n-2)>=.3,share:c/Math.max(1,s)}})}var H_=e=>e.findIndex(({known:e,share:t},n)=>e&&t<.5&&n*Ug>1.5);function U_(e,t,n,r,i){let a=r.map((e,t)=>e+i[t]),o=B_(a,i,[.1,1.9],3),s=[];for(let[r,c]of E_(o.length,e=>o[e]>.8,1)){if(!A_((c-r)*Ug,c_,.15))continue;let l=[o.slice(Math.max(0,r-4),r),o.slice(c,c+4)].map(e=>e.some(e=>e<.4));if(![r,c].every((r,i)=>{let a=V(H(e.tangent,n+r*Ug),H(e.normal,e.offset));return l[i]||t.some(t=>Math.abs(J(t.normal,e.normal))<.1&&Math.abs(J(t.normal,a)-t.offset)<.15)}))continue;let u=V_(a,i,r,c,3),d=H_(u),f=u.slice(2,6).filter(({known:e})=>e);d>=0&&f.length&&v_(f.map(({share:e})=>e))/f.length>=.5&&s.push([r,c,d*Ug])}return s}function W_(e,t){if(v_(t)<30)return[];let n=B_(e,t,[.2,1.85],2),r=[];for(let[i,a]of E_(n.length,e=>n[e]>.5,1)){if((a-i)*Ug<c_[0]-.15)continue;let n=V_(e,t,i,a,2),o=H_(n);o>=0&&Math.max(...n.slice(2,6).map(e=>e.share))>=.5&&r.push([i,a,o*Ug])}return r}function G_({s:e,h:t,flags:n},r,i,a,o,s){let c=e=>(n[e]&r)>0,l=(e,t)=>c(e)?t:1-t,u=(e,n)=>t[e]>s[0]&&t[e]<s[1]?l(e,n):null,d=O_(e,e=>u(e,1),i),f=O_(e,e=>u(e,0),a),p=t=>e[t]>d+.1&&e[t]<f-.1;return{left:d,right:f,middle:p,yes:c,top:O_(t,e=>p(e)?l(e,0):null,o)}}function K_(e,t,n,r){let{left:i,right:a,middle:o,yes:s,top:c}=G_(e,1,t,n,r,[.15,1.9]);if(!A_(a-i,c_)||!A_(c,l_))return null;let[l,u]=[0,0];for(let t=0;t<e.w.length;t++)o(t)&&s(t)&&(l++,-e.w[t]<d_&&u++);return u>.7*l?null:{kind:`doorway`,s:[i,a],h:[0,c]}}function q_(e,t,n,r){let{left:i,right:a,yes:o,top:s}=G_(e,4,t,n,r,[.2,1.85]),{s:c,h:l,keyframe:u}=e;if(!A_(a-i,c_,u_)||!A_(s,l_,u_))return null;let d=new Map;for(let e=0;e<c.length;e++){if(c[e]<=i||c[e]>=a||l[e]>=s)continue;let t=d.get(u[e]);t||d.set(u[e],t=[0,0]),t[0]++,o(e)&&t[1]++}return[...d.values()].filter(([e,t])=>e>=30&&t>.5*e).length<2?null:{kind:`door`,s:[i,a],h:[0,s]}}var J_=e=>e===`doorway`?`door`:e;function Y_(e,t,n){let r=Ig(e,t),i=new Map,a=Symbol(`cancelled`),o=new Map,s=new Map,c=0;async function l(e,t,n){for(let i of[.1,.04]){let a={axes:[[0,0,0],[0,0,0],e],offsets:[0,0,t],ranges:[__,__,[-i,i]]},{count:o,middle:s,scatter:[c,l,u,d,f,p]}=await n(r.scatter(a,e,.95));if(o<zg)break;let[m,h]=cr([c,l,u,l,d,f,u,f,p]);if(h.value/o<.25)break;e=J(m.vector,e)<0?H(m.vector,-1):m.vector,t=J(e,s)}return{up:e,height:t}}async function u(e,t){if(!e.length)return[];let n=e.map(({low:e,high:t})=>Math.max(1,Math.round((t-e)/Vg))),i=Math.round(2*Bg/.01),a=await t(r.tables(e.map(e=>e.query([e.low,e.high],[-.12,Bg],[.1,1e6])),n,i)),o=e=>{let t=T_(e,3),n=0,r=0;for(let a=0;a<i;a++){let i=(Math.abs(a-t)<=1?e[a]:0)+1e-9;n+=i,r+=i*(a+.5)}return .01*r/n-Bg};return e.flatMap((e,t)=>{let r=a[t],s=n[t],c=(e.high-e.low)/s,l=e=>r.subarray(e*i,(e+1)*i);if(v_(r)<100)return[e];let u=(e,t)=>o(Array.from({length:i},(n,a)=>{let o=0;for(let n=e;n<t;n++)o+=r[n*i+a];return o})),d=u(0,s),f=Array.from({length:s},(e,t)=>v_(l(t))>=40?o(l(t))-d:0),p=[1,-1].flatMap(e=>E_(s,t=>e*f[t]>.025)).filter(([e,t])=>(t-e)*c>=Hg),m=E_(s,e=>!p.some(([t,n])=>e>=t&&e<n));return[...p.map(([e,t])=>[e,t,u(e,t)]),...m.map(([e,t])=>[e,t,d])].map(([t,n,r])=>new j_(e.normal,e.offset+r,e.low+t*c,e.low+n*c,e.up,e.height,e.top,e.clutter))})}async function d({up:e,height:t,along:n,across:i,faces:a,ask:o}){let[s]=await o(r.points([{axes:[n,i,e],offsets:[0,0,t],ranges:[__,__,Gg],way:e,cosine:.95}])),c=s.s.length,l=y_(s.s),u=y_(s.w);if(c<100)return[];let d=Array.from(s.s,e=>Math.floor((e-l)/Ug)+3),f=Array.from(s.w,e=>Math.floor((e-u)/Ug)+3),p=b_(f)+4,m=new Uint8Array((b_(d)+4)*p);d.forEach((e,t)=>{m[e*p+f[t]]=1});let{labels:h,count:g}=F_(m,p,m.length/p),_=Array.from({length:g},()=>[]);d.forEach((e,t)=>_[h[e*p+f[t]]-1].push(t));let v=(r,a)=>{let[[o,c,l],[u,d,f]]=[r.tangent,r.normal].map(t=>[n,i,e].map(e=>J(e,t))),p=new Float64Array(a.length),m=new Float64Array(a.length);return a.forEach((e,n)=>{let i=s.h[e]+t;p[n]=s.s[e]*o+s.w[e]*c+i*l,m[n]=s.s[e]*u+s.w[e]*d+i*f-r.offset}),{s:p,w:m}},y=[];for(let r of _){if(r.length*Wg<.1)continue;let o=Gg[0]+.01*(T_(w_(r.map(e=>s.h[e]),C_(Gg[0],Gg[1]+.011,.01)),3)+.5),c=r.filter(e=>Math.abs(s.h[e]-o)<qg),l=S_(c.map(e=>s.h[e])),u=[l-.04,l],d=new Uint8Array(c.length);for(let e of a){let{s:t,w:n}=v(e,c),r=[],i=1/0;for(let a=0;a<c.length;a++)n[a]>-.1&&t[a]>e.low-.3&&t[a]<e.high+.3&&(r.push(a),i=Math.min(i,t[a]));if(!r.length)continue;let a=[];for(let e of r)(a[Math.floor((t[e]-i)/Ug)]??=[]).push(e);let o=Array.from(a,e=>{if(!e)return null;let t=Float64Array.from(e,e=>n[e]).sort(),r=1;for(;r<t.length&&t[r]-t[r-1]<=.3;)r++;return{back:t[0],front:t[r-1],filled:r}}),s=e=>o[e]!==null&&A_(o[e].front,[.25,Kg[1]]);for(let[r,i]of E_(o.length,s,4)){let c=o.slice(r,i).filter((e,t)=>s(r+t)).map(e=>e),f=S_(c.map(e=>e.front));if((i-r)*Ug<Jg||f<Kg[0]||c.filter(({back:e})=>e<Yg).length/c.length<.3)continue;let p=a.slice(r,i).flatMap(e=>e??[]).filter(e=>n[e]<=Kg[1]),m=p.map(e=>t[e]);y.push({kind:`countertop`,face:e,s:[y_(m),b_(m)],w:[0,f],h:u,height:l,hosted:!0,support:v_(c.map(({filled:e})=>e)),recess:null});for(let e of p)d[e]=1}}let f=c.filter((e,t)=>!d[t]);if(f.length*Wg<.5*$g)continue;let p=m(f);p&&y.push(p);function m(r){let a=r.map(e=>s.s[e]),o=r.map(e=>s.w[e]),{middle:[c,d],sides:[f,p],angle:m}=I_(a,o),h=Math.PI/2;if(Math.abs(((m+h/2)%h+h)%h-h/2)<Xg*Math.PI/180&&([c,d,f,p,m]=[(y_(a)+b_(a))/2,(y_(o)+b_(o))/2,b_(a)-y_(a),b_(o)-y_(o),0]),Math.min(f,p)<Qg||f*p<$g||r.length*Wg<e_*f*p)return null;f<p&&([f,p,m]=[p,f,m+h]);let g=V(H(n,Math.cos(m)),H(i,Math.sin(m))),_=k_(e,g),y=V(H(n,c),H(i,d)),b=new j_(_,J(_,y)-p/2,J(g,y)-f/2,J(g,y)+f/2,e,t),x=J(b.tangent,y),[S,C]=[x-f/2,x+f/2],w=v(b,Array.from(s.s,(e,t)=>t).filter(e=>Math.abs(s.h[e]-l)<qg)),T=Array.from(w.s,(e,t)=>[e,w.w[t]]).filter(([,e])=>e>-.03&&e<p+.03);for(let e of[T.filter(([e])=>e<S-.01&&e>S-3),T.filter(([e])=>e>C+.01&&e<C+3)]){let t=e.map(([,e])=>e),n=Float64Array.from(e,([e])=>e).sort();n.length<40||b_(t)-y_(t)<t_||Math.max(0,S-n.at(-1),n[0]-C)<Zg&&n.every((e,t)=>!t||e-n[t-1]<.3)&&([S,C]=[Math.min(S,n[0]),Math.max(C,n.at(-1))])}return{kind:`countertop`,face:b,s:[S,C],w:[0,p],h:u,height:l,hosted:!1,support:r.length,recess:null}}}return L_(P_(y))}async function f(e,{up:t,height:n,faces:i,ask:a}){let o=e.flatMap(e=>{let{face:r,s:i,w:[,a]}=e,o=[s_,e.height-.06];if(e.hosted)return[{counter:e,face:r,s:i,h:o,w:[.45,.8],allowed:n_}];let s=new j_(H(r.normal,-1),-(r.offset+a),-i[1],-i[0],t,n),c={counter:e,h:o,w:[a-.25,a+.05],allowed:[0,1/0]};return[{...c,face:r,s:i},{...c,face:s,s:[-i[1],-i[0]]}]});for(let e of i)o.push({counter:null,face:e,s:[e.low-.3,e.high+.3],h:i_,w:[r_[0]-.03,r_[1]+.03],allowed:r_});if(!o.length)return[];let s=await a(r.points(o.map(({face:e,s:t,w:n,h:r})=>e.query(t,n,r)))),c=o.flatMap((e,t)=>{let n=R_(s[t],e.w);return n&&A_(n.w,e.allowed)?[{...e,w:n.w,along:n.s}]:[]});if(!c.length)return[];let l=c.map(({s:e})=>Math.max(1,Math.round((e[1]-e[0])/Ug))),u=await a(r.votes(c.map(({face:e,s:t,w:n,h:r})=>e.query(t,[n-.07,n+.2],r)),l)),d=new Map,f=[];c.forEach(({counter:e,face:t,s:n,w:r,h:i,along:a},o)=>{let s=Array.from({length:l[o]},(e,t)=>u[o][2*t+1]>=2&&u[o][2*t+1]>.5*u[o][2*t]);for(let o of z_(n,a,(e?.4*(i[1]-i[0]):.19)*Ug/Wg,s)){if(!e){f.push({face:t,w:r,s:o});continue}let n={kind:`base-cabinet`,face:t,s:o,w:[e.hosted?0:e.w[1]-r,r],h:[0,e.height-.04],support:a.filter(e=>e>o[0]&&e<o[1]).length,recess:null};d.set(e,[...d.get(e)??[],n])}});let m=e.flatMap(e=>P_(d.get(e)??[]));if(!f.length)return m;let h=await a(r.points(f.map(({face:e,s:t,w:n})=>e.query(t,[n-.035,n+.035],[.2,2.7]))));return[...m,...P_(f.flatMap((e,t)=>p(e,h[t])??[]))]}function p({face:e,w:t,s:n},r){let i=R_(r,[t-.035,t+.035]);if(!i)return null;let a=w_(i.h,C_(.2,2.71,Ug)),o=Math.trunc(1.55/Ug),s=.3*S_(a.slice(26,36)),c=E_(a.length,e=>a[e]>s,1).find(([e,t])=>e<=o&&o<t);if(!c)return null;let[l,u]=c.map(e=>.2+Ug*e);if(l<1.2)return null;let d=i.h.filter(e=>e>=l&&e<=u);return{kind:`upper-cabinet`,face:e,s:n,w:[0,t],h:[x_(d,1),x_(d,99)],support:d.length,recess:null}}async function m(e,t){let n=e.filter(({top:e})=>e>=l_[0]);if(!n.length)return[];let i=n.map(({low:e})=>e-1.05),a=n.map(({low:e,high:t})=>Math.ceil((t-e+2.1)/Ug)),o=await t(r.grids(n.map((e,t)=>e.query([i[t],__[1]],__,[0,p_])),a,m_,Ug)),s=[!0,!1].flatMap(t=>n.flatMap((n,r)=>{let[s,c,l,u]=o[r],d=t?u:l;return(t?U_(n,e,i[r],s,u):W_(c,l)).map(([e,o,s])=>{let c=[i[r]+e*Ug,i[r]+o*Ug],l=i[r]+a[r]*Ug;return{open:t,face:n,s:c,top:s,support:v_(d.subarray(e*m_,o*m_)),query:{...n.query([Math.max(c[0]-.3,i[r]),Math.min(c[1]+.3,l)],__,[0,p_]),every:t}}})}));if(!s.length)return[];let c=await t(r.rays(s.map(({query:e})=>e))),l=s.flatMap(({open:e,face:t,s:[n,r],top:i,support:a},o)=>{let s=(e?K_:q_)(c[o],n,r,i);return s?[{...s,face:t,w:[-.05,.02],support:a,recess:null}]:[]}),u=l.filter(({kind:e})=>e===`door`);if(u.length){let e=await t(r.points(u.map(({face:e,s:t,h:n})=>e.query([t[0]-.5,t[1]+.5],[-.15,.15],[.2,n[1]-.1]))));u.forEach((t,n)=>{let{s:r,w:i}=e[n],[a,o]=t.s,s=D_(i,e=>r[e]>a+.12&&r[e]<o-.12),c=D_(i,e=>r[e]<a-.1||r[e]>o+.1);s.length>=50&&c.length>=50&&(t.recess=S_(c)-S_(s))})}let d=[],f=e=>N_(e).pose.translation;for(let e of l.sort((e,t)=>t.support-e.support))d.every(t=>Y(U(f(e),f(t)))>f_)&&d.push(e);return d}function h(e,t){let r=i.get(e)??[];for(let e of r)e.missed++;let a=[...t].sort((e,t)=>t.support-e.support).map(e=>({kind:e.kind,recess:e.recess,...N_(e)}));for(let e of a){let[t]=r.filter(t=>t.missed&&J_(t.kind)===J_(e.kind)).map(t=>({old:t,shared:M_(t,e)})).filter(({shared:e})=>e>.3).sort((e,t)=>t.shared-e.shared);t?Object.assign(t.old,e,{hits:t.old.hits+1,missed:0}):r.push({...e,id:n(),also:[],hits:1,missed:0})}let o=r.filter(({hits:e,missed:t})=>t<(e>=h_?g_:1));for(let e of r){if(o.includes(e))continue;let t=o.filter(t=>J_(t.kind)===J_(e.kind)&&Math.min(t.hits,e.hits)>=h_).map(t=>({one:t,shared:M_(e,t)})).filter(({shared:e})=>e>.3);if(!t.length)continue;let{one:n}=t.reduce((e,t)=>t.shared>e.shared?t:e);n.also.push(e.id,...e.also),s.set(e.id,n.id)}return i.set(e,o),a}return{remember:r.remember,label:r.label,async measure(e,{ground:t,walls:n},i,s){let p=++c,g=r.begin(i,s),_=async e=>{let t=await e;if(p!==c)throw a;return t};try{let r=await _(g),{up:i,height:a}=await l(t.normal,t.offset,_),s=e=>{let t=U(e,H(i,J(e,i)));return H(t,1/Y(t))},c=s(U(t.outline[1],t.outline[0])),p=await u(n.map(({normal:e,outline:[t,n,r],place:o})=>{let c=s(e),l=k_(i,c),u=[J(t,l),J(n,l)];return new j_(c,J(c,H(V(t,n),.5)),Math.min(...u),Math.max(...u),i,a,Y(U(r,n)),o===`clutter`)}),_),v={up:i,height:a,along:c,across:k_(i,c),faces:p,ask:_},y=await d(v),b=await f(y,v),x=r?await m(p,_):[];return o.set(e,p),h(e,[...y,...b,...x])}catch(e){if(e===a)return null;throw e}},cancel(){c++},join(e,t,n){let r=(i.get(e)??[]).map(e=>({...e,pose:q(n,e.pose)}));i.delete(e),o.delete(e),r.length&&i.set(t,[...i.get(t)??[],...r])},async split(e,t){let a=i.get(e)??[],s=new Map,c=a.map(({pose:e,size:[t,n,r]})=>{let[i,a,o]=[0,1,2].map(t=>[e.rotation[t],e.rotation[t+3],e.rotation[t+6]]),s=e=>[-e/2-Lg,e/2+Lg];return{axes:[i,a,o],ranges:[s(t),s(n),s(r)],offsets:G(W(e.rotation),e.translation),way:[0,0,0],cosine:-1}});if(i.delete(e),o.delete(e),a.length){for(let[e,n]of t)await r.begin(n,[]),s.set(e,(await r.points(c)).map(({s:e})=>e.length));a.forEach((e,t)=>{let r=Math.max(...[...s.values()].map(e=>e[t]));[...s].filter(([,e])=>r&&e[t]>=Rg*r).forEach(([t],r)=>i.set(t,[...i.get(t)??[],r?{...e,id:e.also.shift()??n(),also:[]}:e]))})}},faces:e=>o.get(e)??[],known:e=>(i.get(e)??[]).filter(({hits:e})=>e>=h_),takeMerged(){let e=s;return s=new Map,e}}}var X_=.25,Z_=6,Q_=3,$_=120,e1=256,t1=.03,n1=2,r1=50,i1=.15,a1=.07,o1=.2,s1=.05,c1=160,l1=.02,u1=256,d1=3,f1=.035,p1=e=>Math.tan(e*Math.PI/180),m1=p1(6),h1=[p1(20),p1(50)],g1=.4,_1=.5,v1=[.06,.3],y1=[-.5,-.1],b1=.4,x1=.7,S1=.15,C1=4,w1=256,T1=`@compute @workgroup_size(${w1}) fn main(@builtin(global_invocation_id) id: vec3u)`,E1=17,D1=15,O1=`
${tm}
fn votes_of(line: u32) -> u32 { return line >> ${D1}; }
fn bin_of(line: u32) -> u32 { return ${2**D1-1}u - (line & ${2**D1-1}); }
fn offset_of(line: u32) -> f32 { return (f32(bin_of(line) % ${e1}) + ${.5-e1/2}) * ${t1}; }`,k1=(e,t)=>`${O1}
override done: i32;
@group(0) @binding(0) var<storage, read> spots: array<Spot>;
@group(0) @binding(1) var<storage, read> ways: array<vec2f>;
@group(0) @binding(2) var<storage, read> lines: array<u32>;
@group(0) @binding(3) var<storage, read_write> votes: array<atomic<u32>>;
${T1} {
  let row = ${Math.ceil(e/n1)}u;
  if (id.x >= row * ${Math.ceil(t/n1)}) { return; }
  let spot = spots[(id.x / row * ${e} + id.x % row) * ${n1}];
  if ((spot.flags & 9) != 9) { return; }
  let far = length(spot.point);
  if (!(far > ${X_} && far < ${Z_})) { return; }
  for (var n = 0; n < done; n++) {
    if (lines[n] == 0 || abs(dot(spot.point.xy, ways[bin_of(lines[n]) / ${e1}]) - offset_of(lines[n])) < ${2*a1}) { return; }
  }
  for (var a = 0; a < ${$_}; a++) {
    let at = i32(floor(dot(spot.point.xy, ways[a]) * ${1/t1} + ${e1/2}));
    if (at >= 0 && at < ${e1}) { atomicAdd(&votes[a * ${e1} + at], 1); }
  }
}`,A1=`
override done: i32;
@group(0) @binding(0) var<storage, read_write> votes: array<u32>;
@group(0) @binding(1) var<storage, read_write> lines: array<atomic<u32>>;
${T1} {
  if (id.x >= ${$_*e1}) { return; }
  let mine = min(votes[id.x], ${2**E1-1});
  if (mine > 0) { atomicMax(&lines[done], (mine << ${D1}) | (${2**D1-1} - id.x)); }
  votes[id.x] = 0;
}`,j1=e=>`${O1}
@group(0) @binding(0) var<storage, read> spots: array<Spot>;
@group(0) @binding(1) var<storage, read> ways: array<vec2f>;
@group(0) @binding(2) var<storage, read> lines: array<u32>;
@group(0) @binding(3) var<storage, read_write> pictures: array<atomic<u32>>;
${T1} {
  if (id.x >= ${e}) { return; }
  let spot = spots[id.x];
  let far = length(spot.point);
  if ((spot.flags & 1) == 0 || !(far > ${X_})) { return; }
  for (var n = 0; n < ${Q_}; n++) {
    let offset = offset_of(lines[n]);
    if (votes_of(lines[n]) < ${r1} || abs(offset) < ${i1}) { continue; }
    let way = ways[bin_of(lines[n]) / ${e1}];
    let across = dot(spot.point.xy, way);
    var at = vec2f(spot.point.y * way.x - spot.point.x * way.y, spot.point.z);
    var kind = 0;
    if (abs(across - offset) < ${a1}) {
      if (!(far < ${Z_})) { continue; }
    } else if ((across - offset) * sign(offset) > ${o1}) {
      kind = 1;
      at *= offset / across;
    } else { continue; }
    let bin = vec2i(floor(at * vec2f(${1/s1}, ${1/l1}) + vec2f(${c1/2}, ${u1/2})));
    if (any(bin < vec2i(0)) || any(bin >= vec2i(${c1}, ${u1}))) { continue; }
    let place = bin.x * ${u1} + bin.y;
    atomicAdd(&pictures[(3 * n + kind) * ${c1*u1} + place], 1);
    if (kind == 0 && (spot.flags & 8) != 0) { atomicAdd(&pictures[(3 * n + 2) * ${c1*u1} + place], 1); }
  }
}`,M1=e=>`struct Profile { bits: array<array<array<u32, ${u1/32}>, ${c1}>, 2>, tops: array<vec2i, ${c1}>, count: i32, best: ${e} }`,N1=2882,P1=`
${M1(`u32`)}
@group(0) @binding(0) var<storage, read> pictures: array<u32>;
@group(0) @binding(1) var<storage, read_write> profiles: array<Profile>;
var<workgroup> tops: array<i32, ${c1}>;
@compute @workgroup_size(${w1}) fn main(@builtin(workgroup_id) line: vec3u, @builtin(local_invocation_index) thread: u32) {
  if (thread < ${c1}) {
    let first = 3 * line.x * ${c1*u1} + thread * ${u1};
    var top = -1;
    var labelled = 0u;
    for (var word = 0u; word < ${u1/32}; word++) {
      var solid = 0u;
      var open_ = 0u;
      for (var b = 0u; b < 32; b++) {
        let at = first + word * 32 + b;
        let here = pictures[at];
        if (here > 0) { solid |= 1u << b; }
        if (here >= ${d1}) { top = i32(word * 32 + b); }
        if (pictures[at + ${c1*u1}] > 0) { open_ |= 1u << b; }
        labelled += pictures[at + ${320*u1}];
      }
      profiles[line.x].bits[0][thread][word] = solid;
      profiles[line.x].bits[1][thread][word] = open_;
    }
    tops[thread] = select(-1, top, labelled >= ${d1});
  }
  workgroupBarrier();
  if (thread != 0) { return; }
  var count = 0;
  for (var s = 0; s < ${c1}; s++) {
    if (tops[s] < 0) { continue; }
    profiles[line.x].tops[count] = vec2i(s, tops[s]);
    count++;
  }
  profiles[line.x].count = count;
  profiles[line.x].best = 0;
}`,F1=`
${M1(`atomic<u32>`)}
@group(0) @binding(0) var<storage, read_write> profiles: array<Profile>;
@compute @workgroup_size(${w1}) fn main(@builtin(workgroup_id) line: vec3u, @builtin(local_invocation_index) thread: u32) {
  let i = i32(thread);
  let count = profiles[line.x].count;
  if (i + ${C1} >= count) { return; }
  let a = profiles[line.x].tops[i];
  var best = 0u;
  for (var j = i + ${C1}; j < count; j++) {
    let d = profiles[line.x].tops[j] - a;
    let slope = abs(f32(d.y) / f32(d.x)) * ${l1/s1};
    if (!(slope < ${m1} || (slope > ${h1[0]} && slope < ${h1[1]}))) { continue; }
    var near = 0u;
    for (var k = 0; k < count; k++) {
      let e = profiles[line.x].tops[k] - a;
      if (abs(e.y * d.x - d.y * e.x) * ${Math.round(l1*1e3)} < ${Math.round(f1*1e3)} * d.x) { near++; }
    }
    best = max(best, (near << 16) | u32(65535 - (i * ${c1} + j)));
  }
  atomicMax(&profiles[line.x].best, best);
}`;function I1({bits:e,tops:t,best:n},r,i){if(t.length<g1/s1||!n)return null;let a=65535-(n&65535),o=t[Math.floor(a/c1)],s=t[a%c1],[c,l]=[s[0]-o[0],s[1]-o[1]],u=([e])=>(e+.5-c1/2)*s1,d=([,e])=>(e+1-u1/2)*l1,f=t.filter(([e,t])=>Math.abs((t-o[1])*c-l*(e-o[0]))*Math.round(l1*1e3)<Math.round(f1*1e3)*c),[p,m]=Bm(f.map(u),f.map(d)),h=[[]];for(let e of t){if(Math.abs(d(e)-m-p*u(e))>=f1)continue;let t=h.at(-1);t.length&&u(e)-u(t.at(-1))>_1?h.push([e]):t.push(e)}let g=h.reduce((e,t)=>t.length>e.length?t:e);if(g.length<2||u(g.at(-1))-u(g[0])<g1)return null;let _=([t,n])=>{let r=0,i=0,a=0,o=(t,n,r)=>e[(t*c1+n)*u1/32+(r>>5)]>>>(r&31)&1;for(let e of g){let s=Math.floor((m+p*u(e)+t)/l1+u1/2),c=0;for(let r=Math.max(s,0);r<Math.min(s+Math.round((n-t)/l1),u1);r++){let t=o(0,e[0],r),n=o(1,e[0],r);c|=t|n,a+=t|n,i+=n&~t}r+=c}return{shows:r/g.length,open:i/Math.max(1,a)}},v=_(v1);if(v.shows<b1||v.open<x1)return null;let[y,b]=[Math.cos(r),Math.sin(r)],x=e=>[i*y-e*b,i*b+e*y,m+p*e],S=[x(u(g[0])-s1/2),x(u(g.at(-1))+s1/2)];return{ends:p<0?[S[1],S[0]]:S,slope:Math.abs(p)<m1?0:Math.abs(p),gaps:_(y1).open>=S1}}function L1(e){let t=Array.from({length:Q_},(t,n)=>e.kernel(`railings: best`,A1,{done:n})),n=e.kernel(`railings: tops`,P1),r=e.kernel(`railings: pairs`,F1);return({depth:{width:i,height:a}})=>{let o=t.map((t,n)=>e.kernel(`railings: vote`,k1(i,a),{done:n})),s=e.kernel(`railings: collect`,j1(i*a)),c=e.buffer(`railing ways`,new Float32Array(Array.from({length:$_},(e,t)=>[Math.cos(t*Math.PI/$_),Math.sin(t*Math.PI/$_)]).flat())),l=e.buffer(`railing votes`,480*e1),u=e.buffer(`railing lines`,12),d=e.buffer(`railing planes`,5760*u1),f=e.buffer(`railing profiles`,12*N1),p=Math.ceil(i/n1)*Math.ceil(a/n1),m=e=>[Math.ceil(e/w1)],h;return{lines:u,look(n,r){h=r,e.device.queue.writeBuffer(u,0,new Uint32Array(Q_));for(let e=0;e<Q_;e++)n(o[e],[h,c,u,l],m(p)),n(t[e],[l,u],m($_*e1))},async read(t,o){let l=[...new Uint32Array(t)].map(e=>{let t=2**D1-1-(e&2**D1-1);return{votes:e>>>D1,angle:Math.floor(t/e1)*Math.PI/$_,offset:(t%e1-e1/2+.5)*t1}});if(l[0].votes<r1)return[];let[p]=await e.submit((e,t)=>{t.clearBuffer(d),e(s,[h,c,u,d],m(i*a)),e(n,[d,f],[Q_]),e(r,[f],[Q_])},[f]),g=W(Hm(o));return l.flatMap(({votes:e,angle:t,offset:n},r)=>{if(e<r1||Math.abs(n)<i1)return[];let i=320*u1/32,a=new Uint32Array(p,4*r*N1,N1),o=a.subarray(i,i+2*a[2880]),s=I1({bits:a.subarray(0,i),tops:Array.from({length:a[2880]},(e,t)=>[o[2*t],o[2*t+1]]),best:a[2881]},t,n);return s?[{...s,ends:s.ends.map(e=>G(g,e))}]:[]})}}}}var R1=[`floor`,`vertical`,`wall`,`door`,`window`,`banister`,`cabinet`],z1=256,B1=16,V1=5,H1=4096,U1=256,W1=.08,G1=1024,K1=64,q1=80,J1=.02,Y1=.045,X1=32,Z1=256,Q1=360,$1=1e3,e0=.02,t0=10,n0=4096,r0=1024,i0=.02,a0=32,o0=512,s0=`
struct Cameras { color_from_depth: mat3x3f, offset: vec3f, depth_lens: vec4f, color_lens: vec4f, depth_size: vec2i, color_size: vec2i }
struct View { rotation: mat3x3f, translation: vec3f }`,c0=`struct Sample { point: vec3f, pixel: i32 }`,l0=1,u0=2,d0=4,f0=`struct Item { point: vec3f, group: i32, theta: f32, distance: f32, kind: u32 }`,p0=`struct Counters { items: atomic<u32>, candidates: atomic<u32>, planes: atomic<u32>, low_x: atomic<u32>, low_y: atomic<u32>, high_x: atomic<u32>, high_y: atomic<u32>, patches: atomic<u32> }`,m0=`struct Bucket { count: atomic<u32>, next: atomic<u32>, start: u32 }`,h0=`struct Bucket { count: u32, next: u32, start: u32 }`,g0=`struct Box { corners: array<vec4f, 8> }
struct Found { count: atomic<u32>, all: array<Box> }`,_0=`@compute @workgroup_size(${z1}) fn main(@builtin(global_invocation_id) id: vec3u)`,v0=`
override value: u32;
@group(0) @binding(0) var<storage, read_write> all: array<u32>;
${_0} { if (id.x < arrayLength(&all)) { all[id.x] = value; } }`,y0=`${s0}
${c0}
struct Nearest { key: atomic<u32>, owner: atomic<u32> }
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> depth: array<u32>;
@group(0) @binding(2) var<storage, read_write> samples: array<Sample>;
@group(0) @binding(3) var<storage, read_write> nearest: array<Nearest>;
${Lr(`depth`)}
fn metres(p: vec2i) -> f32 { return f32(depth_mm(u32(p.y * cameras.depth_size.x + p.x))) * 0.001; }
${_0} {
  if (id.x >= arrayLength(&samples)) { return; }
  let width = u32(cameras.depth_size.x);
  let p = vec2i(vec2u(id.x % width, id.x / width));
  samples[id.x].pixel = -1;
  if (any(p < vec2i(1)) || any(p >= cameras.depth_size - 1)) { return; }
  let z = metres(p);
  if (!(z >= 0.1 && z < 8)) { return; }
  var steps = array<vec2i, 4>(vec2i(0, -1), vec2i(0, 1), vec2i(-1, 0), vec2i(1, 0));
  for (var k = 0; k < 4; k++) {
    let other = metres(p + steps[k]);
    if (!(other > 0 && abs(other - z) < 0.025 + 0.025 * z)) { return; }
  }
  let point = cameras.color_from_depth * vec3f((vec2f(p) - cameras.depth_lens.zw) / cameras.depth_lens.xy * z, z) + cameras.offset;
  if (point.z <= 0) { return; }
  let pixel = vec2i(floor(point.xy / point.z * cameras.color_lens.xy + cameras.color_lens.zw + 0.5));
  if (any(pixel < vec2i(0)) || any(pixel >= cameras.color_size)) { return; }
  let at = pixel.y * cameras.color_size.x + pixel.x;
  samples[id.x] = Sample(point, at);
  atomicMin(&nearest[at].key, u32(point.z * 1e5));
}`,b0=`${c0}
struct Nearest { key: u32, owner: atomic<u32> }
@group(0) @binding(0) var<storage, read> samples: array<Sample>;
@group(0) @binding(1) var<storage, read_write> nearest: array<Nearest>;
${_0} {
  if (id.x >= arrayLength(&samples)) { return; }
  let s = samples[id.x];
  if (s.pixel >= 0 && u32(s.point.z * 1e5) == nearest[s.pixel].key) { atomicMin(&nearest[s.pixel].owner, id.x); }
}`,x0=`${s0}
${c0}
${Mf}
@group(0) @binding(0) var<storage, read> samples: array<Sample>;
@group(0) @binding(1) var<storage, read> nearest: array<vec2u>;
@group(0) @binding(2) var<storage, read> picture: array<u32>;
@group(0) @binding(3) var<storage, read_write> flags: array<u32>;
@group(0) @binding(4) var<storage, read> cameras: Cameras;
@group(0) @binding(5) var<storage, read> levels: array<Answer>;
/** Whether a depth pixel lies on another level, a ramp or stairs. */
fn raised(i: u32) -> bool {
  let size = vec2u(cameras.depth_size);
  let tile = vec2u(i % size.x, i / size.x) / 4;
  return all(tile < size / 4) && levels[tile.y * (size.x / 4) + tile.x].kind >= 2;
}
${_0} {
  if (id.x >= arrayLength(&samples)) { return; }
  flags[id.x] = 0;
  let pixel = samples[id.x].pixel;
  if (pixel < 0 || nearest[pixel].y != id.x) { return; }
  let shows = picture[pixel >> 2] >> (8 * u32(pixel & 3));
  var kind = ${R1.indexOf(`vertical`)}u;
  ${[`wall`,`cabinet`,`window`,`door`].map(e=>`if ((shows & ${Bi[e]}) != 0) { kind = ${R1.indexOf(e)}; }`).join(`
  `)}
  flags[id.x] = ${l0}u | (kind << 8) | select(0u, ${u0}, (shows & ${Bi.floor}) != 0 && !raised(id.x));
}`,S0=`${s0}
${c0}
override flag: u32;
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> samples: array<Sample>;
@group(0) @binding(2) var<storage, read> flags: array<u32>;
@group(0) @binding(3) var<storage, read_write> normals: array<vec3f>;
${_0} {
  if (id.x >= arrayLength(&samples)) { return; }
  normals[id.x] = vec3f(0);
  let width = cameras.depth_size.x;
  let i = i32(id.x);
  let p = vec2i(i % width, i / width);
  if (any(p < vec2i(2)) || any(p >= cameras.depth_size - 2) || (flags[i] & flag) == 0) { return; }
  let z = samples[i].point.z;
  var steps = array<i32, 4>(-2, 2, -2 * width, 2 * width);
  var around: array<vec3f, 4>;
  for (var k = 0; k < 4; k++) {
    let j = i + steps[k];
    around[k] = samples[j].point;
    if ((flags[j] & flag) == 0 || !(abs(around[k].z - z) < 0.04 + 0.03 * z)) { return; }
  }
  let across = cross(around[3] - around[2], around[1] - around[0]);
  let size = length(across);
  if (size > 1e-9) { normals[i] = across / size; }
}`,C0=`${s0}
${c0}
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> samples: array<Sample>;
@group(0) @binding(2) var<storage, read> normals: array<vec3f>;
@group(0) @binding(3) var<storage, read_write> smooth_normals: array<vec3f>;
${_0} {
  if (id.x >= arrayLength(&samples)) { return; }
  smooth_normals[id.x] = vec3f(0);
  let width = cameras.depth_size.x;
  let i = i32(id.x);
  let mine = normals[i];
  if (all(mine == vec3f(0))) { return; } // so it is not at the edge either
  let z = samples[i].point.z;
  var steps = array<i32, 8>(2, -2, 2 * width, -2 * width, width + 1, -width - 1, 1 - width, width - 1);
  var sum = mine;
  for (var k = 0; k < 8; k++) {
    let j = i + steps[k];
    if (dot(normals[j], mine) > 0.8 && abs(samples[j].point.z - z) < 0.018 + 0.014 * z) { sum += normals[j]; }
  }
  smooth_normals[i] = sum / length(sum);
}`,w0=e=>`
struct Stats { median: f32, deviation: f32, bins: array<${e}, ${H1}> }
/** On a logarithmic scale, 0.5% wide. */
fn bin_of(v: f32) -> u32 {
  if (v <= 0) { return 0; }
  return u32(clamp((log2(v) + 24) * 128, 0, 4095));
}`,T0=`${s0}
${c0}
${w0(`atomic<u32>`)}
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> samples: array<Sample>;
@group(0) @binding(2) var<storage, read> nearest: array<vec2u>;
@group(0) @binding(3) var<storage, read> flags: array<u32>;
@group(0) @binding(4) var<storage, read_write> neighbours: array<array<i32, ${B1}>>;
@group(0) @binding(5) var<storage, read_write> spreads: array<f32>;
@group(0) @binding(6) var<storage, read_write> stats: Stats;
${_0} {
  let i = id.x;
  if (i >= arrayLength(&samples)) { return; }
  spreads[i] = -1;
  if ((flags[i] & ${u0}) == 0) { return; }
  let here = samples[i];
  let at = vec2i(here.pixel % cameras.color_size.x, here.pixel / cameras.color_size.x);
  var far: array<f32, ${B1}>;
  var who: array<i32, ${B1}>;
  for (var k = 0; k < ${B1}; k++) { far[k] = 1e30; who[k] = -1; }
  for (var dy = -${V1}; dy <= ${V1}; dy++) {
    for (var dx = -${V1}; dx <= ${V1}; dx++) {
      let p = at + vec2i(dx, dy);
      if ((dx == 0 && dy == 0) || any(p < vec2i(0)) || any(p >= cameras.color_size)) { continue; }
      let j = nearest[p.y * cameras.color_size.x + p.x].y;
      if (j == 0xffffffff || (flags[j] & ${u0}) == 0) { continue; }
      let d = distance(samples[j].point, here.point);
      if (d >= far[15]) { continue; }
      var k = 15;
      while (k > 0 && far[max(k, 1) - 1] > d) { far[k] = far[k - 1]; who[k] = who[k - 1]; k--; }
      far[k] = d;
      who[k] = i32(j);
    }
  }
  var count = 0;
  var sum = 0f;
  for (var k = 0; k < ${B1}; k++) { if (who[k] >= 0) { count++; sum += far[k]; } }
  neighbours[i] = who;
  if (count < ${B1/2}) { return; }
  spreads[i] = sum / f32(count) / max(length(here.point), 0.1);
  atomicAdd(&stats.bins[bin_of(spreads[i])], 1);
}`,E0=`${w0(`atomic<u32>`)}
@group(0) @binding(0) var<storage, read> spreads: array<f32>;
@group(0) @binding(1) var<storage, read_write> stats: Stats;
${_0} {
  if (id.x < arrayLength(&spreads) && spreads[id.x] >= 0) { atomicAdd(&stats.bins[bin_of(abs(spreads[id.x] - stats.median))], 1); }
}`,D0=e=>`${w0(`u32`)}
@group(0) @binding(0) var<storage, read_write> stats: Stats;
@compute @workgroup_size(1) fn main() {
  var all = 0u;
  for (var b = 0; b < ${H1}; b++) { all += stats.bins[b]; }
  var below = 0u;
  stats.${e} = 0;
  for (var b = 0; b < ${H1}; b++) {
    if (below <= all / 2 && below + stats.bins[b] > all / 2) { stats.${e} = exp2((f32(b) + 0.5) / 128 - 24); }
    below += stats.bins[b];
    stats.bins[b] = 0;
  }
}`,O0=`${w0(`u32`)}
@group(0) @binding(0) var<storage, read> spreads: array<f32>;
@group(0) @binding(1) var<storage, read> stats: Stats;
@group(0) @binding(2) var<storage, read_write> flags: array<u32>;
${_0} {
  if (id.x >= arrayLength(&spreads)) { return; }
  let limit = stats.median + 3 * max(1.4826 * stats.deviation, 1e-6);
  if (spreads[id.x] >= 0 && spreads[id.x] <= limit) { flags[id.x] |= ${d0}; }
}`,k0=`
fn ordered(v: f32) -> u32 { let bits = bitcast<u32>(v); return select(bits | 0x80000000, ~bits, bits >= 0x80000000); }
fn number(v: u32) -> f32 { return bitcast<f32>(select(~v, v & 0x7fffffff, v >= 0x80000000)); }`,A0=`${s0}
${c0}
${f0}
${p0}
${k0}
@group(0) @binding(0) var<storage, read> view: View;
@group(0) @binding(1) var<storage, read> samples: array<Sample>;
@group(0) @binding(2) var<storage, read> normals: array<vec3f>;
@group(0) @binding(3) var<storage, read> neighbours: array<array<i32, ${B1}>>;
@group(0) @binding(4) var<storage, read> flags: array<u32>;
@group(0) @binding(5) var<storage, read_write> counters: Counters;
@group(0) @binding(6) var<storage, read_write> items: array<Item>;
${_0} {
  let i = id.x;
  if (i >= arrayLength(&samples) || (flags[i] & ${d0}) == 0) { return; }
  let mine = normals[i];
  let here = samples[i].point;
  var sum = mine;
  for (var k = 0; k < ${B1}; k++) {
    let j = neighbours[i][k];
    if (j < 0 || (flags[j] & ${d0}) == 0) { continue; }
    let alike = dot(normals[j], mine);
    if (abs(alike) > 0.8 && abs(dot(samples[j].point - here, mine)) < 0.015 + 0.01 * here.z) { sum += sign(alike) * normals[j]; }
  }
  if (!((view.rotation * sum).z >= 0.95 * length(sum)) || all(sum == vec3f(0))) { return; }
  let point = view.rotation * here + view.translation;
  items[atomicAdd(&counters.items, 1)] = Item(point, -1, 0, 0, 0);
  atomicMax(&counters.low_x, ordered(-point.x));
  atomicMax(&counters.low_y, ordered(-point.y));
  atomicMax(&counters.high_x, ordered(point.x));
  atomicMax(&counters.high_y, ordered(point.y));
}`,j0=`
fn grid_size() -> vec2i {
  if (atomicLoad(&counters.items) < ${q1}) { return vec2i(0); }
  let minus_low = vec2f(number(atomicLoad(&counters.low_x)), number(atomicLoad(&counters.low_y)));
  let high = vec2f(number(atomicLoad(&counters.high_x)), number(atomicLoad(&counters.high_y)));
  return min(vec2i((high + minus_low) / ${W1}) + 1, vec2i(${U1}));
}
/** Measured from the far corner, as the reference does. */
fn grid_cell(point: vec3f) -> vec2i {
  let high = vec2f(number(atomicLoad(&counters.high_x)), number(atomicLoad(&counters.high_y)));
  return clamp(vec2i(floor((high - point.xy) / ${W1})), vec2i(0), grid_size() - 1);
}`,M0=`${f0}
${p0}
${k0}
@group(0) @binding(0) var<storage, read_write> counters: Counters;
@group(0) @binding(1) var<storage, read_write> items: array<Item>;
@group(0) @binding(2) var<storage, read_write> occupied: array<atomic<u32>>;
${j0}
${_0} {
  if (id.x >= atomicLoad(&counters.items) || grid_size().x == 0) { return; }
  let cell = grid_cell(items[id.x].point);
  items[id.x].group = cell.x * ${U1} + cell.y;
  atomicStore(&occupied[cell.x * ${U1} + cell.y], 1);
}`,N0=`${p0}
${k0}
@group(0) @binding(0) var<storage, read_write> counters: Counters;
@group(0) @binding(1) var<storage, read_write> occupied: array<u32>;
@group(0) @binding(2) var<storage, read_write> labels: array<atomic<i32>>;
var<workgroup> changed: atomic<u32>;
var<workgroup> again: u32;
${j0}
fn on(p: vec2i, size: vec2i) -> bool { return all(p >= vec2i(0)) && all(p < size) && occupied[p.x * ${U1} + p.y] != 0; }
@compute @workgroup_size(${z1}) fn main(@builtin(local_invocation_index) thread: u32) {
  let size = grid_size();
  for (var c = i32(thread); c < ${U1*U1}; c += ${z1}) {
    let p = vec2i(c / ${U1}, c % ${U1});
    let any_on = all(p < size) && (on(p, size) || on(p + vec2i(1, 0), size) || on(p - vec2i(1, 0), size) || on(p + vec2i(0, 1), size) || on(p - vec2i(0, 1), size));
    atomicStore(&labels[c], select(-1, c, any_on));
  }
  storageBarrier();
  loop {
    if (thread == 0) { atomicStore(&changed, 0); }
    workgroupBarrier();
    for (var c = i32(thread); c < ${U1*U1}; c += ${z1}) {
      let own = atomicLoad(&labels[c]);
      if (own < 0) { continue; }
      let p = vec2i(c / ${U1}, c % ${U1});
      var least = own;
      for (var d = 0; d < 9; d++) {
        let q = p + vec2i(d / 3, d % 3) - 1;
        if (any(q < vec2i(0)) || any(q >= size)) { continue; }
        let other = atomicLoad(&labels[q.x * ${U1} + q.y]);
        if (other >= 0) { least = min(least, other); }
      }
      if (least < own) {
        atomicMin(&labels[own], least);
        atomicMin(&labels[c], least);
        atomicStore(&changed, 1);
      }
    }
    storageBarrier();
    workgroupBarrier();
    for (var c = i32(thread); c < ${U1*U1}; c += ${z1}) {
      var root = atomicLoad(&labels[c]);
      if (root < 0) { continue; }
      loop { let next = atomicLoad(&labels[root]); if (next >= root) { break; } root = next; }
      atomicStore(&labels[c], root);
    }
    storageBarrier();
    if (thread == 0) { again = atomicLoad(&changed); }
    if (workgroupUniformLoad(&again) == 0) { break; }
  }
  for (var c = i32(thread); c < ${U1*U1}; c += ${z1}) {
    if (atomicLoad(&labels[c]) == c) { occupied[c] = atomicAdd(&counters.patches, 1); } // the number of the patch that starts here
  }
  storageBarrier();
  workgroupBarrier();
  for (var c = i32(thread); c < ${U1*U1}; c += ${z1}) {
    let root = atomicLoad(&labels[c]);
    if (root >= 0) { atomicStore(&labels[c], select(-1, i32(occupied[root]), occupied[root] < ${G1})); }
  }
}`,P0=`${f0}
${p0}
${m0}
@group(0) @binding(0) var<storage, read_write> counters: Counters;
@group(0) @binding(1) var<storage, read> labels: array<i32>;
@group(0) @binding(2) var<storage, read_write> items: array<Item>;
@group(0) @binding(3) var<storage, read_write> buckets: array<Bucket>;
${_0} {
  if (id.x >= atomicLoad(&counters.items) || items[id.x].group < 0) { return; }
  let patch_of = labels[items[id.x].group];
  items[id.x].group = patch_of;
  if (patch_of >= 0) { atomicAdd(&buckets[patch_of].count, 1); }
}`,F0=`${m0}
@group(0) @binding(0) var<storage, read_write> buckets: array<Bucket>;
@compute @workgroup_size(1) fn main() {
  var all = 0u;
  for (var g = 0u; g < arrayLength(&buckets); g++) {
    buckets[g].start = all;
    atomicStore(&buckets[g].next, all);
    all += atomicLoad(&buckets[g].count);
  }
}`,I0=`${f0}
${p0}
${m0}
@group(0) @binding(0) var<storage, read_write> counters: Counters;
@group(0) @binding(1) var<storage, read> items: array<Item>;
@group(0) @binding(2) var<storage, read_write> buckets: array<Bucket>;
@group(0) @binding(3) var<storage, read_write> order: array<u32>;
${_0} {
  if (id.x >= atomicLoad(&counters.items) || items[id.x].group < 0) { return; }
  order[atomicAdd(&buckets[items[id.x].group].next, 1)] = id.x;
}`,L0=`
var<workgroup> scratch: array<vec4f, ${z1}>;
fn sum(v: vec4f, thread: u32) -> vec4f {
  scratch[thread] = v;
  workgroupBarrier();
  for (var half = ${z1/2}u; half > 0; half /= 2) {
    if (thread < half) { scratch[thread] += scratch[thread + half]; }
    workgroupBarrier();
  }
  return workgroupUniformLoad(&scratch[0]);
}
fn least(v: vec4f, thread: u32) -> vec4f {
  scratch[thread] = v;
  workgroupBarrier();
  for (var half = ${z1/2}u; half > 0; half /= 2) {
    if (thread < half) { scratch[thread] = min(scratch[thread], scratch[thread + half]); }
    workgroupBarrier();
  }
  return workgroupUniformLoad(&scratch[0]);
}`,R0=`${f0}
${h0}
${g0}
@group(0) @binding(0) var<storage, read> items: array<Item>;
@group(0) @binding(1) var<storage, read> order: array<u32>;
@group(0) @binding(2) var<storage, read> buckets: array<Bucket>;
@group(0) @binding(3) var<storage, read_write> found: Found;
${L0}
struct Axes { center: vec3f, u: vec3f, v: vec3f, n: vec3f }
var<workgroup> axes: Axes;
var<workgroup> bins: array<atomic<u32>, ${r0}>;
var<workgroup> padded: array<f32, 258>;
var<workgroup> levels: array<f32, ${X1}>;
var<workgroup> peaks: array<i32, ${X1}>;
var<workgroup> level_count: i32;
var<workgroup> middle: u32;
var<private> thread: u32;
var<private> first: u32;
var<private> end: u32;
var<private> up: vec3f;
var<private> all_levels: i32;

/** Columns are the eigenvectors of a symmetric matrix, from the smallest eigenvalue to the largest. */
fn eigenvectors(symmetric: mat3x3f) -> mat3x3f {
  var a = symmetric;
  var v = mat3x3f(1, 0, 0, 0, 1, 0, 0, 0, 1);
  for (var round = 0; round < 12; round++) {
    for (var k = 0; k < 3; k++) {
      let p = k / 2; // 0 1, 0 2, 1 2
      let r = (k + 3) / 2;
      if (abs(a[p][r]) <= 1e-9 * (abs(a[p][p]) + abs(a[r][r]))) { continue; }
      let theta = (a[r][r] - a[p][p]) / (2 * a[p][r]);
      let t = select(-1f, 1f, theta >= 0) / (abs(theta) + sqrt(theta * theta + 1));
      let c = 1 / sqrt(t * t + 1);
      let s = t * c;
      var turn = mat3x3f(1, 0, 0, 0, 1, 0, 0, 0, 1);
      turn[p][p] = c;
      turn[r][r] = c;
      turn[p][r] = -s;
      turn[r][p] = s;
      a = transpose(turn) * a * turn;
      v = v * turn;
    }
  }
  for (var i = 0; i < 2; i++) {
    for (var j = 0; j < 2 - i; j++) {
      if (a[j][j] > a[j + 1][j + 1]) {
        let value = a[j][j];
        a[j][j] = a[j + 1][j + 1];
        a[j + 1][j + 1] = value;
        let vector = v[j];
        v[j] = v[j + 1];
        v[j + 1] = vector;
      }
    }
  }
  return v;
}
/** Whether a height is nearest to this level of all, and close to \`height_of\`. Level -1 has everything. */
fn member(height: f32, level: i32, height_of: f32) -> bool {
  if (level < 0) { return true; }
  var best = 0;
  for (var k = 1; k < all_levels; k++) { if (abs(height - levels[k]) < abs(height - levels[best])) { best = k; } }
  return best == level && abs(height - height_of) <= ${Y1};
}
fn count_members(level: i32, height_of: f32) -> f32 {
  var count = 0f;
  for (var m = first + thread; m < end; m += ${z1}) { count += f32(member(dot(items[order[m]].point, up), level, height_of)); }
  return sum(vec4f(count), thread).x;
}
fn fit(level: i32, height_of: f32) -> Axes {
  var total = vec4f(0);
  for (var m = first + thread; m < end; m += ${z1}) {
    let p = items[order[m]].point;
    if (member(dot(p, up), level, height_of)) { total += vec4f(p, 1); }
  }
  total = sum(total, thread);
  let center = total.xyz / total.w;
  var squares = vec3f(0);
  var products = vec3f(0);
  for (var m = first + thread; m < end; m += ${z1}) {
    let p = items[order[m]].point;
    if (member(dot(p, up), level, height_of)) {
      let d = p - center;
      squares += d * d;
      products += d.xxy * d.yzz;
    }
  }
  let s = sum(vec4f(squares, 0), thread);
  let x = sum(vec4f(products, 0), thread);
  if (thread == 0) {
    let v = eigenvectors(mat3x3f(s.x, x.x, x.y, x.x, s.y, x.z, x.y, x.z, s.z));
    let n = select(v[0], -v[0], v[0].z < 0);
    axes = Axes(center, v[2], cross(n, v[2]), n);
  }
  return workgroupUniformLoad(&axes);
}
@compute @workgroup_size(${z1}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) index: u32) {
  let bucket = buckets[group.x];
  if (bucket.count < ${q1}) { return; }
  thread = index;
  first = bucket.start;
  end = first + bucket.count;
  up = vec3f(0, 0, 1);
  let patch_axes = fit(-1, 0);
  up = select(vec3f(0, 0, 1), patch_axes.n, patch_axes.n.z >= 0.93);

  // Its heights, and the peaks among them: scipy's find_peaks.
  var range = vec4f(1e30);
  for (var m = first + thread; m < end; m += ${z1}) {
    let h = dot(items[order[m]].point, up);
    range = min(range, vec4f(h, -h, 0, 0));
  }
  range = least(range, thread);
  let low = floor(range.x / ${J1}) * ${J1};
  let count = min(i32((-range.y - low) / ${J1}) + 1, ${Z1});
  for (var m = first + thread; m < end; m += ${z1}) {
    let b = i32((dot(items[order[m]].point, up) - low) / ${J1});
    if (b < count) { atomicAdd(&bins[b], 1); }
  }
  workgroupBarrier();
  if (thread == 0) {
    for (var b = 0; b < count; b++) {
      let before = select(0u, atomicLoad(&bins[max(b, 1) - 1]), b > 0);
      let after = select(0u, atomicLoad(&bins[b + 1]), b + 1 < count);
      padded[b + 1] = 0.25 * f32(before) + 0.5 * f32(atomicLoad(&bins[b])) + 0.25 * f32(after);
    }
    var keep: array<i32, ${X1}>; // 1: open, 2: kept, 0: dropped
    var peak_count = 0;
    for (var i = 1; i < count + 1; i++) {
      if (padded[i - 1] >= padded[i]) { continue; }
      var ahead = i + 1;
      while (ahead < count + 1 && padded[ahead] == padded[i]) { ahead++; }
      if (padded[ahead] >= padded[i]) { continue; }
      let center = (i + ahead - 1) / 2;
      if (padded[center] >= ${q1*J1/(2*Y1)} && peak_count < ${X1}) {
        peaks[peak_count] = center;
        keep[peak_count] = 1;
        peak_count++;
      }
      i = ahead;
    }
    for (var round = 0; round < peak_count; round++) {
      var best = -1;
      for (var k = 0; k < peak_count; k++) { if (keep[k] == 1 && (best < 0 || padded[peaks[k]] >= padded[peaks[max(best, 0)]])) { best = k; } }
      if (best < 0) { break; }
      keep[best] = 2;
      for (var k = 0; k < peak_count; k++) { if (keep[k] == 1 && abs(peaks[k] - peaks[best]) < ${Math.round(2*Y1/J1)}) { keep[k] = 0; } }
    }
    var kept = 0;
    for (var k = 0; k < peak_count; k++) {
      if (keep[k] == 2) { levels[kept] = low + (f32(peaks[k]) - 0.5) * ${J1}; kept++; }
    }
    level_count = kept;
  }
  let level_total = workgroupUniformLoad(&level_count);
  all_levels = level_total;
  for (var level = 0; level < level_total; level++) {
    var height = levels[level];
    let members = count_members(level, height);
    if (members < ${q1}) { continue; }
    for (var b = thread; b < ${r0}; b += ${z1}) { atomicStore(&bins[b], 0); }
    workgroupBarrier();
    for (var m = first + thread; m < end; m += ${z1}) {
      let h = dot(items[order[m]].point, up);
      if (member(h, level, height)) { atomicAdd(&bins[u32(clamp((h - height + ${Y1}) * ${r0/(2*Y1)}, 0, 1023))], 1); }
    }
    workgroupBarrier();
    if (thread == 0) {
      var below = 0u;
      for (var b = 0u; b < ${r0}; b++) {
        below += atomicLoad(&bins[b]);
        if (below > (u32(members) - 1) / 2) { middle = b; break; }
      }
    }
    height += (f32(workgroupUniformLoad(&middle)) + 0.5) * ${2*Y1/r0} - ${Y1};
    if (count_members(level, height) < ${q1}) { continue; }
    let box = fit(level, height);
    if (box.n.z < 0.93) { continue; }
    var near = vec3f(1e30);
    var far = vec3f(1e30); // negated
    for (var m = first + thread; m < end; m += ${z1}) {
      let p = items[order[m]].point;
      if (member(dot(p, up), level, height)) {
        let q = vec3f(dot(p - box.center, box.u), dot(p - box.center, box.v), dot(p - box.center, box.n));
        near = min(near, q);
        far = min(far, -q);
      }
    }
    near = least(vec4f(near, 0), thread).xyz;
    far = -least(vec4f(far, 0), thread).xyz;
    if (thread == 0 && all(far.xy - near.xy >= vec2f(0.12))) {
      let slot = atomicAdd(&found.count, 1);
      for (var k = 0u; k < 8 && slot < ${o0}; k++) {
        let e = select(near, far, vec3<bool>((k & 4) != 0, (k & 2) != 0, (k & 1) != 0));
        found.all[slot].corners[k] = vec4f(box.center + e.x * box.u + e.y * box.v + e.z * box.n, 0);
      }
    }
  }
}`,z0=`${s0}
${c0}
${f0}
${p0}
@group(0) @binding(0) var<storage, read> view: View;
@group(0) @binding(1) var<storage, read> samples: array<Sample>;
@group(0) @binding(2) var<storage, read> normals: array<vec3f>;
@group(0) @binding(3) var<storage, read> flags: array<u32>;
@group(0) @binding(4) var<storage, read_write> counters: Counters;
@group(0) @binding(5) var<storage, read_write> items: array<Item>;
@group(0) @binding(6) var<storage, read_write> votes: array<atomic<u32>>;
${_0} {
  if (id.x >= arrayLength(&samples) || all(normals[id.x] == vec3f(0))) { return; }
  let normal = view.rotation * normals[id.x];
  if (abs(normal.z) >= 0.15) { return; }
  let level = normalize(normal.xy);
  let turned = view.rotation * samples[id.x].point;
  let theta = atan2(level.y, level.x);
  let far = dot(turned.xy, level);
  let t = u32((theta + ${Math.PI}) * ${Q1/(2*Math.PI)}) % ${Q1};
  let d = i32((far + ${t0}) / ${e0});
  if (d < 0 || d >= ${$1}) { return; }
  atomicAdd(&votes[t * ${$1} + u32(d)], 1);
  items[atomicAdd(&counters.items, 1)] = Item(turned + view.translation, -1, theta, far, flags[id.x] >> 8);
}`,B0=`
@group(0) @binding(0) var<storage, read> votes: array<u32>;
@group(0) @binding(1) var<storage, read_write> blurred: array<u32>;
${_0} {
  if (id.x >= ${Q1*$1}) { return; }
  let at = vec2i(vec2u(id.x / ${$1}, id.x % ${$1}));
  var all = 0u;
  for (var dt = -1; dt <= 1; dt++) {
    for (var dd = -1; dd <= 1; dd++) {
      let d = at.y + dd;
      if (d >= 0 && d < ${$1}) { all += votes[(at.x + dt + ${Q1}) % ${Q1} * ${$1} + d]; }
    }
  }
  blurred[id.x] = all;
}`,V0=`${p0}
@group(0) @binding(0) var<storage, read> blurred: array<u32>;
@group(0) @binding(1) var<storage, read_write> counters: Counters;
@group(0) @binding(2) var<storage, read_write> candidates: array<i32>;
${_0} {
  if (id.x >= ${Q1*$1} || blurred[id.x] < 150) { return; }
  let mine = blurred[id.x];
  let at = vec2i(vec2u(id.x / ${$1}, id.x % ${$1}));
  for (var dt = -2; dt <= 2; dt++) {
    for (var dd = -2; dd <= 2; dd++) {
      let d = at.y + dd;
      if (d < 0 || d >= ${$1}) { continue; }
      let j = u32((at.x + dt + ${Q1}) % ${Q1} * ${$1} + d);
      if (blurred[j] > mine || (blurred[j] == mine && j < id.x)) { return; }
    }
  }
  let slot = atomicAdd(&counters.candidates, 1);
  if (slot < ${n0}) { candidates[slot] = i32(id.x); }
}`,H0=`${p0}
@group(0) @binding(0) var<storage, read> blurred: array<u32>;
@group(0) @binding(1) var<storage, read_write> counters: Counters;
@group(0) @binding(2) var<storage, read_write> candidates: array<i32>;
@group(0) @binding(3) var<storage, read_write> planes: array<vec2f>;
var<workgroup> best: array<vec2i, ${z1}>; // votes, which
fn better(a: vec2i, b: vec2i) -> bool { return a.x > b.x || (a.x == b.x && a.y < b.y); }
@compute @workgroup_size(${z1}) fn main(@builtin(local_invocation_index) thread: u32) {
  let count = min(atomicLoad(&counters.candidates), ${n0});
  for (var chosen = 0; chosen < ${K1}; chosen++) {
    var mine = vec2i(-1);
    for (var k = thread; k < count; k += ${z1}) {
      let c = candidates[k];
      if (c >= 0 && better(vec2i(i32(blurred[c]), c), mine)) { mine = vec2i(i32(blurred[c]), c); }
    }
    best[thread] = mine;
    workgroupBarrier();
    for (var half = ${z1/2}u; half > 0; half /= 2) {
      if (thread < half && better(best[thread + half], best[thread])) { best[thread] = best[thread + half]; }
      workgroupBarrier();
    }
    let peak = workgroupUniformLoad(&best[0]).y;
    if (peak < 0) { break; }
    if (thread == 0) {
      planes[chosen] = vec2f((f32(peak / ${$1}) + 0.5) * ${2*Math.PI/Q1} - ${Math.PI}, (f32(peak % ${$1}) + 0.5) * ${e0} - ${t0});
      atomicStore(&counters.planes, u32(chosen) + 1);
    }
    for (var k = thread; k < count; k += ${z1}) {
      let c = candidates[k];
      if (c < 0) { continue; }
      let turn = abs(c / ${$1} - peak / ${$1});
      if (min(turn, ${Q1} - turn) <= 6 && abs(c % ${$1} - peak % ${$1}) <= 5) { candidates[k] = -1; }
    }
  }
}`,U0=`${f0}
${p0}
${m0}
@group(0) @binding(0) var<storage, read_write> counters: Counters;
@group(0) @binding(1) var<storage, read> planes: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> items: array<Item>;
@group(0) @binding(3) var<storage, read_write> buckets: array<Bucket>;
${_0} {
  if (id.x >= atomicLoad(&counters.items)) { return; }
  var best = -1;
  var least = 1f;
  for (var p = 0; p < i32(atomicLoad(&counters.planes)); p++) {
    let turn = abs(items[id.x].theta - planes[p].x);
    let off = vec2f(min(turn, ${2*Math.PI} - turn) / ${8*Math.PI/180}, (items[id.x].distance - planes[p].y) / 0.05);
    if (dot(off, off) <= least) { best = p; least = dot(off, off); }
  }
  items[id.x].group = best;
  if (best >= 0) { atomicAdd(&buckets[best].count, 1); }
}`,W0=`${f0}
${h0}
${g0}
@group(0) @binding(0) var<storage, read> items: array<Item>;
@group(0) @binding(1) var<storage, read> order: array<u32>;
@group(0) @binding(2) var<storage, read> buckets: array<Bucket>;
@group(0) @binding(3) var<storage, read> planes: array<vec2f>;
@group(0) @binding(4) var<storage, read_write> found: Found;
${L0}
const KINDS = ${R1.length};
struct Segment { first: i32, last: i32, kind: i32 }
struct Extent { count: atomic<u32>, low_z: atomic<i32>, high_z: atomic<i32>, low_r: atomic<i32>, high_r: atomic<i32> } // mm
var<workgroup> seen: array<array<atomic<u32>, KINDS - 1>, ${r0}>;
var<workgroup> segments: array<Segment, ${a0}>;
var<workgroup> extents: array<Extent, ${a0}>;
var<workgroup> segment_count: i32;
fn width_of(s: Segment) -> i32 { return s.last - s.first; }
@compute @workgroup_size(${z1}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let bucket = buckets[group.x];
  if (bucket.count < 200) { return; }
  let first = bucket.start;
  let end = first + bucket.count;
  var middle = vec4f(0);
  for (var m = first + thread; m < end; m += ${z1}) { middle += vec4f(items[order[m]].point, 0); }
  let center = sum(middle, thread).xy / f32(bucket.count);
  var spread = vec4f(0);
  for (var m = first + thread; m < end; m += ${z1}) {
    let d = items[order[m]].point.xy - center;
    spread += vec4f(d.x * d.x, d.x * d.y, d.y * d.y, 0);
  }
  spread = sum(spread, thread);
  let angle = 0.5 * atan2(2 * spread.y, spread.x - spread.z);
  let along = vec2f(cos(angle), sin(angle));
  let voted = planes[group.x].x;
  var normal = vec2f(-along.y, along.x);
  if (dot(normal, vec2f(cos(voted), sin(voted))) < 0) { normal = -normal; }
  let offset = dot(center, normal);

  var range = vec4f(1e30);
  for (var m = first + thread; m < end; m += ${z1}) {
    let s = dot(items[order[m]].point.xy, along);
    range = min(range, vec4f(s, -s, 0, 0));
  }
  range = least(range, thread);
  let low = range.x;
  let count = min(i32((-range.y - low) / ${i0}) + 1, ${r0});
  for (var m = first + thread; m < end; m += ${z1}) {
    let item = items[order[m]];
    atomicAdd(&seen[min(i32((dot(item.point.xy, along) - low) / ${i0}), count - 1)][item.kind - 1], 1);
  }
  workgroupBarrier();
  if (thread == 0) {
    var used = 0;
    var current = -1;
    var gap = 0;
    for (var k = 0; k < count; k++) {
      var here = 0u;
      for (var l = 1; l < KINDS; l++) { here += atomicLoad(&seen[k][l - 1]); }
      if (here < 3) {
        gap++;
        if (gap > 5) { current = -1; }
        continue;
      }
      gap = 0;
      var kind = 1; // counts only if nothing else was seen
      var most = 0u;
      for (var l = 2; l < KINDS; l++) {
        var votes = 0u;
        for (var j = max(k - 2, 0); j < min(k + 3, count); j++) { votes += atomicLoad(&seen[j][l - 1]); }
        if (votes > most) { kind = l; most = votes; }
      }
      if (current >= 0 && segments[max(current, 0)].kind != kind) { current = -1; }
      if (current < 0) {
        if (used == ${a0}) { break; }
        current = used;
        used++;
        segments[current] = Segment(k, k, kind);
      }
      segments[current].last = k;
    }
    // One narrower than 30 cm is a flicker of the kind: it goes to the wider of the neighbours it touches.
    var g = 0;
    while (g < used && used > 1) {
      let left = g > 0 && segments[g].first - segments[max(g, 1) - 1].last <= 6;
      let right = g + 1 < used && segments[min(g + 1, 31)].first - segments[g].last <= 6;
      if (width_of(segments[g]) + 1 >= 15 || !(left || right)) { g++; continue; }
      let to_left = left && (!right || width_of(segments[max(g, 1) - 1]) >= width_of(segments[min(g + 1, 31)]));
      let keep = select(g + 1, g - 1, to_left);
      segments[keep].first = min(segments[keep].first, segments[g].first);
      segments[keep].last = max(segments[keep].last, segments[g].last);
      for (var j = g; j < used - 1; j++) { segments[j] = segments[j + 1]; }
      used--;
      g = 0;
    }
    for (var s = 0; s < used; s++) {
      atomicStore(&extents[s].low_z, 1 << 30);
      atomicStore(&extents[s].low_r, 1 << 30);
      atomicStore(&extents[s].high_z, -(1 << 30));
      atomicStore(&extents[s].high_r, -(1 << 30));
    }
    segment_count = used;
  }
  let used = workgroupUniformLoad(&segment_count);
  for (var m = first + thread; m < end; m += ${z1}) {
    let p = items[order[m]].point;
    let k = min(i32((dot(p.xy, along) - low) / ${i0}), count - 1);
    for (var s = 0; s < used; s++) {
      if (k < segments[s].first || k > segments[s].last) { continue; }
      let z = i32(p.z * 1000);
      let r = i32((dot(p.xy, normal) - offset) * 1000);
      atomicAdd(&extents[s].count, 1);
      atomicMin(&extents[s].low_z, z);
      atomicMax(&extents[s].high_z, z);
      atomicMin(&extents[s].low_r, r);
      atomicMax(&extents[s].high_r, r);
      break;
    }
  }
  workgroupBarrier();
  if (thread != 0) { return; }
  for (var s = 0; s < used; s++) {
    let from_ = low + f32(segments[s].first) * ${i0};
    let to = low + f32(segments[s].last + 1) * ${i0};
    let z = vec2f(f32(atomicLoad(&extents[s].low_z)), f32(atomicLoad(&extents[s].high_z))) / 1000;
    var r = vec2f(f32(atomicLoad(&extents[s].low_r)), f32(atomicLoad(&extents[s].high_r))) / 1000;
    if (atomicLoad(&extents[s].count) < 150 || to - from_ < 0.2 || z.y - z.x < 0.12) { continue; }
    if (r.y - r.x < 0.02) { r = (r.x + r.y) / 2 + vec2f(-0.01, 0.01); }
    let slot = atomicAdd(&found.count, 1);
    if (slot >= ${o0}) { return; }
    for (var k = 0u; k < 8; k++) {
      let e = select(vec3f(from_, r.x, z.x), vec3f(to, r.y, z.y), vec3<bool>((k & 4) != 0, (k & 2) != 0, (k & 1) != 0));
      found.all[slot].corners[k] = vec4f(e.x * along + (offset + e.y) * normal, e.z, f32(segments[s].kind));
    }
  }
}`;function G0(e){let t=(t,n,r)=>e.kernel(t,n,r),n=t(`zero`,v0,{value:0}),r=t(`fill`,v0,{value:0xffffffff}),i=t(`register depth`,y0),a=t(`claim pixels`,b0),o=t(`look`,x0),[s,c]=[u0,l0].map(e=>t(`normals`,S0,{flag:e})),l=t(`smooth normals`,C0),u=t(`neighbours`,T0),d=t(`deviations`,E0),f=t(`keep`,O0),p=t(`median`,D0(`median`)),m=t(`deviation`,D0(`deviation`)),h=t(`level floor`,A0),g=t(`occupy`,M0),_=t(`label patches`,N0),v=t(`join patches`,P0),y=t(`start groups`,F0),b=t(`list groups`,I0),x=t(`floor boxes`,R0),S=t(`vote`,z0),C=t(`blur votes`,B0),w=t(`peaks`,V0),T=t(`select planes`,H0),E=Pp(e,`floors`),D=Pp(e,`ceilings`),O=zi(e),k=Ym(e),A=L1(e),ee=t(`join planes`,U0),j=t(`upright boxes`,W0);return t=>{let{color:M,depth:N,depthToColor:{rotation:P,translation:F}}=t,te=N.width*N.height,ne=new Float32Array(28);ne.set([...fr(P),...F,0,N.fx,N.fy,N.cx,N.cy,M.fx,M.fy,M.cx,M.cy]),new Int32Array(ne.buffer).set([N.width,N.height,M.width,M.height],24);let I=(t,n)=>e.buffer(t,n),re=I(`cameras`,ne),ie=I(`view`,64),ae=I(`samples`,16*te),oe=I(`nearest`,8*M.width*M.height),se=I(`flags`,4*te),ce=I(`room picture`,4*Math.ceil(M.width*M.height/4)),le=I(`normals`,16*te),ue=I(`smooth normals`,16*te),L=I(`neighbours`,64*te),R=I(`spreads`,4*te),de=I(`stats`,16392),z=I(`counters`,32),fe=I(`items`,32*te),pe=I(`order`,4*te),me=I(`occupied`,4*U1*U1),he=I(`labels`,4*U1*U1),ge=I(`patches`,12*G1),_e=I(`plane groups`,768),ve=I(`votes`,4*Q1*$1),ye=I(`blurred votes`,4*Q1*$1),be=I(`candidates`,4*n0),xe=E(t),Se=D(t),Ce=O(t),we=k(t),Te=A(t),Ee=I(`planes`,512),De=I(`boxes`,65552);return{async find(t,E,D,O,k){e.device.queue.writeBuffer(ie,0,new Float32Array([...fr(D.rotation),...D.translation,0])),e.device.queue.writeBuffer(ce,0,t);let A=e=>[Math.ceil(e.size/4/z1)],M=[Math.ceil(te/z1)],N=O&&G(W(D.rotation),O.up),P=O&&k.length?Ce(k):null,[F,ne,I,Oe,ke,Ae]=await e.submit(e=>{let t=t=>e(n,[t],A(t)),k=t=>{e(y,[t],[1]),e(b,[z,fe,t,pe],M)},F=t=>{e(t,[re,ae,se,le],M),e(l,[re,ae,le,ue],M)};[z,de,me,ge,_e,ve,De].forEach(t),e(r,[oe],A(oe)),e(i,[re,E,ae,oe],M),e(a,[ae,oe],M),O?(xe.look(e,E,ce,D,O),we.split(e,E,ce,N),Te.look(e,we.spots),Se.look(e,E,ce,D,O),P?.look(e,E)):t(xe.answers),e(o,[ae,oe,ce,se,re,xe.answers],M),F(s),e(u,[re,ae,oe,se,L,R,de],M),e(p,[de],[1]),e(d,[R,de],M),e(m,[de],[1]),e(f,[R,de,se],M),e(h,[ie,ae,ue,L,se,z,fe],M),e(g,[z,fe,me],M),e(_,[z,me,he],[1]),e(v,[z,he,fe,ge],M),k(ge),e(x,[fe,pe,ge,De],[G1]),t(z),F(c),e(S,[ie,ae,ue,se,z,fe,ve],M),e(C,[ve,ye],A(ve)),e(w,[ye,z,be],A(ve)),e(T,[ye,z,be,Ee],[1]),e(ee,[z,Ee,fe,_e],M),k(_e),e(j,[fe,pe,_e,Ee,De],[K1])},O?[De,xe.answers,we.ways,Te.lines,Se.answers,...P?[P.depths]:[]]:[De]),je=O?xe.read(ne,D,O.up):[],Me=je.filter(({kind:e})=>e===`stairs`||e===`slope`),Ne=Me.length?Me.reduce((e,t)=>t.weight>e.weight?t:e):null,[Pe,Fe]=await Promise.all([Ne&&we.measure(E,I,N,Ne.normal,Ne.centre),N?Te.read(Oe,N):[]]);Ne&&(Ne.steps=Pe);let Ie=Math.min(new Uint32Array(F,0,1)[0],o0),Le=new Float32Array(F,16);return{surfaces:Array.from({length:Ie},(e,t)=>({kind:R1[Le[32*t+3]],corners:Array.from({length:8},(e,n)=>Array.from(Le.subarray(32*t+4*n,32*t+4*n+3)))})),levels:je,rails:Fe,ceilings:O?Se.read(ke,D,O.up):[],panes:P?.read(Ae)??[]}}}}}var K0=.85,q0=({share:e,points:t})=>t>=100&&e>=.85,J0=8,Y0=64;function X0(e,{depth:t,depthToColor:n}){let r=e=>Math.ceil((e-J0/2)/J0),i=r(t.width),a=r(t.height),o=i*a,s={rotation:n.rotation,translation:n.translation},c=e.kernel(`small depth`,`${Lr(`depth`)}
@group(0) @binding(0) var<storage, read> depth: array<u32>;
@group(0) @binding(1) var<storage, read_write> small: array<u32>;
fn at(i: u32) -> u32 {
  if (i >= ${o}) { return 0; }
  return depth_mm((i / ${i} * ${J0} + ${J0/2}) * ${t.width} + i % ${i} * ${J0} + ${J0/2});
}
@compute @workgroup_size(${Y0}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&small)) { small[id.x] = at(2 * id.x) | (at(2 * id.x + 1) << 16); }
}`),l=e.kernel(`depth agreement`,`
struct Way { matrix: mat3x3f, offset: vec3f }
@group(0) @binding(0) var<storage, read> ways: array<Way>; // of each pose: from the first view to the second, and back
@group(0) @binding(1) var<storage, read> first: array<u32>;
@group(0) @binding(2) var<storage, read> second: array<u32>;
@group(0) @binding(3) var<storage, read_write> counts: array<atomic<u32>>; // for each way: points on the other's surfaces, points it sees past
const LENS = vec2f(${t.fx}, ${t.fy});
const MIDDLE = vec2f(${t.cx}, ${t.cy});
fn metres(of_second: bool, i: u32) -> f32 { return f32((select(first[i / 2], second[i / 2], of_second) >> (16 * (i % 2))) & 0xffff) / 1000; }
@compute @workgroup_size(${Y0}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= ${o}) { return; }
  let way = ways[id.y];
  let back = id.y % 2 == 1;
  let z = metres(back, i);
  if (z <= 0.1) { return; }
  let pixel = vec2f(vec2u(i % ${i}, i / ${i}) * ${J0} + ${J0/2});
  let p = way.matrix * (vec3f((pixel - MIDDLE) / LENS, 1) * z) + way.offset;
  if (p.z <= 0.1) { return; }
  let there = round((p.xy / p.z * LENS + MIDDLE - ${J0/2}) / ${J0});
  if (any(there < vec2f(0)) || any(there >= vec2f(${i}, ${a}))) { return; }
  let j = u32(there.y) * ${i} + u32(there.x);
  let measured = metres(!back, j);
  if (measured <= 0.1) { return; }
  let gap = measured - p.z;
  let tolerance = 0.05 + 0.05 * p.z;
  if (abs(gap) <= tolerance) { atomicAdd(&counts[2 * id.y], 1); }
  else if (gap > tolerance) { atomicAdd(&counts[2 * id.y + 1], 1); } // what lies behind a surface is hidden and says nothing
}`),u=e.buffer(`ways`,1024),d=e.buffer(`agreement`,128);return{view:()=>e.buffer(`small depth`,2*o),keep(t,n){e.submit(e=>e(c,[t,n],[Math.ceil(o/2/Y0)]))},async compare(t,n,r){e.device.queue.writeBuffer(u,0,new Float32Array(r.flatMap(e=>{let t=q(Qn(s),q(e,s));return[t,Qn(t)].flatMap(({rotation:e,translation:t})=>[...fr(e),...t,0])})));let[i]=await e.submit((e,i)=>{i.clearBuffer(d),e(l,[u,t,n,d],[Math.ceil(o/Y0),2*r.length])},[d]),a=new Uint32Array(i);return r.map((e,t)=>{let n=[0,2].map(e=>({on:a[4*t+e],points:a[4*t+e]+a[4*t+e+1]}));return{share:Math.min(...n.map(({on:e,points:t})=>e/Math.max(t,1))),points:Math.min(...n.map(({points:e})=>e))}})}}}var Z0=Math.PI/180,Q0=(10*Z0)**2,$0=(.003*Z0)**2,ev=(.02*Z0)**2,tv=(.06*Z0)**2+ev,nv=16.3,rv=8,iv=5,av=20,ov=10,sv=e=>[e[0],e[4],e[8]],cv=(e,t,n=1)=>e.map((e,r)=>e+n*t[r]),lv=e=>[e,0,0,0,e,0,0,0,e],uv=e=>{let t=e.toSorted((e,t)=>e-t),n=t.length;return(t[n-1>>1]+t[n>>1])/2};function dv(){let e=[0,0,0],t=[0,0,0],n=lv(Q0),r=null,i=[],a=[],o=[],s=0,c=0,l=!1,u=!1;function d(e){let t=e.flatMap(({by:e,seen:t})=>[0,1,2].map(n=>({a:e.slice(3*n,3*n+3),y:t[n]}))),n=t,r=[0,0,0],i=lv(0);for(let e=0;e<3;e++){let e=[0,0,0];i=lv(1e-12);for(let{a:t,y:r}of n)i=i.map((e,n)=>e+t[Math.floor(n/3)]*t[n%3]),e=V(e,H(t,r));r=G(sr(i),e);let a=({a:e,y:t})=>Math.abs(J(e,r)-t),o=Math.max(4.4478*uv(n.map(a)),3*Math.sqrt(tv));n=t.filter(e=>a(e)<=o)}i=lv(1e-12);for(let{a:e}of n)i=i.map((t,n)=>t+e[Math.floor(n/3)]*e[n%3]/tv);return{value:r,covariance:sr(i),share:n.length/t.length}}function f({since:t,rotation:r}){let l=i.at(-1),u=i.findIndex(e=>e.time===t);if(u<0||u===i.length-1)return;let f=lv(0),p=ar(K(r,W(K(l.orientation,W(i[u].orientation)))));for(let e=u+1;e<i.length;e++){let t=cv(i[e].orientation,i[e-1].orientation),n=K(l.orientation,W(t)).map(t=>t*i[e].seconds/2);f=cv(f,n),p=V(p,G(n,i[e].applied))}if(s<rv){a.push({by:f,seen:p}),++s===rv&&({value:e,covariance:n}=d(a));return}let m=U(p,G(f,e)),h=K(n,W(f)),g=sr(cv(K(f,h),lv(tv)));if(J(m,G(g,m))>nv){if(o.push({by:f,seen:p,time:l.time}),o.length<30||l.time-o[0].time<15e5)return;let t=d(o);if(o=[],t.share<.75)return;({value:e,covariance:n}=t),c=0;return}o=[];let _=K(h,g),v=sv(n);e=V(e,G(_,m)),n=K(cv(lv(1),K(_,f),-1),n),n=cv(n,W(n)).map(e=>e/2);let y=ev/((l.time-i[u].time)*1e-6)**2;for(let e of[0,1,2])n[4*e]=Math.max(n[4*e],Math.min(v[e],y));s++}return{interrupt(){u=!0},correct(e,a){let s=e,c=0;if(r){let o=i.at(-1);c=u?0:(a-o.time)*1e-6;let l=rr(H(t,c/2));s=K(l,K(K(e,W(r)),K(l,o.orientation))),n=cv(n,lv($0*c))}return r=e,u&&([i,o,u]=[[],[],!1]),i.push({time:a,orientation:s,seconds:c,applied:t}),i.length>121&&(i=i.slice(1)),s},learn(r){if(r.forEach(f),s<rv)return;let i=sv(n).map(Math.sqrt),a=e.map((e,t)=>Math.abs(e)>iv*i[t]);c=a.some(Boolean)?c+1:0,c?(c>=ov||e.some((e,t)=>Math.abs(e)>av*i[t]))&&(t=e.map((e,t)=>a[t]?e:0)):t=[0,0,0],l=a.some((n,r)=>n&&Math.abs(e[r]-t[r])>iv*i[r])},get settled(){return s>=rv&&!l}}}var fv=2500,pv=1280,mv=720,hv=704,gv=32768,_v=256,vv=`
const WIDTH = ${pv}u;
const HEIGHT = ${hv}u;
const CELLS = vec2i(${pv/8}, ${hv/8});
`,yv=`${vv}
@group(0) @binding(0) var picture: texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> image: array<f32>;
fn grey(x: u32, y: i32) -> f32 {
  let c = vec3u(round(textureLoad(picture, vec2i(i32(x), clamp(y, 0, 719)), 0).rgb * 255));
  return f32((c.b * 7470 + c.g * 38470 + c.r * 19596 + 32768) >> 16);
}
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  let y = (f32(id.y) + 0.5) * (${mv}f / ${hv}f) - 0.5;
  image[id.y * WIDTH + id.x] = mix(grey(id.x, i32(floor(y))), grey(id.x, i32(floor(y)) + 1), fract(y)) / 255;
}`,bv=`${vv}
@group(0) @binding(0) var<storage, read> cells: array<f32>; // 64 maps, one per pixel of a cell
@group(0) @binding(1) var<storage, read> reliability: array<f32>;
@group(0) @binding(2) var<storage, read_write> found: atomic<u32>;
@group(0) @binding(3) var<storage, read_write> maxima: array<vec2u>; // score as bits, pixel
fn chance(p: vec2i) -> f32 {
  let cell = p >> vec2u(3);
  let within = p & vec2i(7);
  return cells[u32(((within.y * 8 + within.x) * CELLS.y + cell.y) * CELLS.x + cell.x)];
}
fn reliable(p: vec2i) -> f32 {
  if (any(p < vec2i(0)) || any(p >= CELLS)) { return 0; }
  return reliability[u32(p.y * CELLS.x + p.x)];
}
@compute @workgroup_size(16, 16) fn main(@builtin(global_invocation_id) id: vec3u) {
  let p = vec2i(id.xy);
  let here = chance(p);
  if (here <= 0.05 || all(p == vec2i(0))) { return; }
  let size = vec2i(i32(WIDTH), i32(HEIGHT));
  for (var dy = -2; dy <= 2; dy++) {
    for (var dx = -2; dx <= 2; dx++) {
      let q = p + vec2i(dx, dy);
      if (all(q >= vec2i(0)) && all(q < size) && chance(q) > here) { return; }
    }
  }
  let at = vec2f(p) / vec2f(size - 1) * vec2f(CELLS) - 0.5;
  let corner = vec2i(floor(at));
  let part = fract(at);
  let score = here * mix(mix(reliable(corner), reliable(corner + vec2i(1, 0)), part.x),
                         mix(reliable(corner + vec2i(0, 1)), reliable(corner + vec2i(1, 1)), part.x), part.y);
  if (score <= 0) { return; }
  let slot = atomicAdd(&found, 1);
  if (slot < ${gv}) { maxima[slot] = vec2u(bitcast<u32>(score), id.y * WIDTH + id.x); }
}`,xv=`
@group(0) @binding(0) var<storage, read> found: u32;
@group(0) @binding(1) var<storage, read_write> maxima: array<vec2u>;
@group(0) @binding(2) var<storage, read_write> count: u32;
@compute @workgroup_size(${_v}) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x == 0) { count = min(found, ${fv}); }
  if (id.x >= found) { maxima[id.x] = vec2u(0, 0xffffffff); }
}`,Sv=`
override block: u32; // pairs are compared within blocks of this many
override reach: u32; // the first distance compared
@group(0) @binding(0) var<storage, read_write> list: array<vec2u>;
fn before(a: vec2u, b: vec2u) -> bool { return a.x > b.x || (a.x == b.x && a.y < b.y); }
`,Cv=`${Sv}
@compute @workgroup_size(${_v}) fn main(@builtin(global_invocation_id) id: vec3u) {
  let low = id.x / reach * 2 * reach + id.x % reach;
  let start = low / block * block;
  let high = select(low + reach, start + block - 1 - (low - start), reach * 2 == block);
  let a = list[low];
  let b = list[high];
  if (before(b, a)) { list[low] = b; list[high] = a; }
}`,wv=`${Sv}
override whole: bool;
const N = ${2*_v}u;
var<workgroup> near: array<vec2u, N>;
fn exchange(t: u32, size: u32, distance: u32) {
  let low = t / distance * 2 * distance + t % distance;
  let start = low / size * size;
  let high = select(low + distance, start + size - 1 - (low - start), distance * 2 == size);
  let a = near[low];
  let b = near[high];
  if (before(b, a)) { near[low] = b; near[high] = a; }
}
@compute @workgroup_size(${_v}) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) t: u32) {
  let base = group.x * N;
  near[t] = list[base + t];
  near[t + ${_v}] = list[base + t + ${_v}];
  workgroupBarrier();
  if (whole) {
    for (var size = 2u; size <= N; size *= 2) {
      for (var distance = size / 2; distance > 0; distance /= 2) { exchange(t, size, distance); workgroupBarrier(); }
    }
  } else {
    for (var distance = reach; distance > 0; distance /= 2) { exchange(t, block, distance); workgroupBarrier(); }
  }
  list[base + t] = near[t];
  list[base + t + ${_v}] = near[t + ${_v}];
}`,Tv=`${vv}
@group(0) @binding(0) var<storage, read> count: u32;
@group(0) @binding(1) var<storage, read> maxima: array<vec2u>;
@group(0) @binding(2) var<storage, read> dense: array<f32>;
@group(0) @binding(3) var<storage, read_write> points: array<vec2f>;
@group(0) @binding(4) var<storage, read_write> descriptors: array<u32>;
/** Weights of the pixels at -1, 0, 1 and 2, as torch's. */
fn cubic(t: f32) -> vec4f {
  const A = -0.75;
  let u = 1 - t;
  let near = vec2f(((A + 2) * t - (A + 3)) * t * t + 1, ((A + 2) * u - (A + 3)) * u * u + 1);
  let far = vec2f(((A * (t + 1) - 5 * A) * (t + 1) + 8 * A) * (t + 1) - 4 * A, ((A * (u + 1) - 5 * A) * (u + 1) + 8 * A) * (u + 1) - 4 * A);
  return vec4f(far.x, near.x, near.y, far.y);
}
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= count) { return; }
  let pixel = vec2f(vec2u(maxima[i].y % WIDTH, maxima[i].y / WIDTH));
  points[i] = pixel * vec2f(1, ${mv}f / ${hv}f);
  let at = pixel / vec2f(vec2u(WIDTH, HEIGHT) - 1) * vec2f(CELLS) - 0.5;
  let corner = vec2i(floor(at));
  let across = cubic(fract(at.x));
  let down = cubic(fract(at.y));
  var values: array<f32, 64>;
  var length = 0f;
  for (var k = 0; k < 64; k++) {
    var total = 0f;
    for (var y = 0; y < 4; y++) {
      for (var x = 0; x < 4; x++) {
        let q = corner + vec2i(x, y) - 1;
        if (all(q >= vec2i(0)) && all(q < CELLS)) { total += across[x] * down[y] * dense[u32((k * CELLS.y + q.y) * CELLS.x + q.x)]; }
      }
    }
    values[k] = total;
    length += total * total;
  }
  length = max(sqrt(length), 1e-12);
  for (var k = 0u; k < 32; k++) { descriptors[i * 32 + k] = pack2x16float(vec2f(values[2 * k], values[2 * k + 1]) / length); }
}`;async function Ev(e,t){let n=await ri(e,t),r=e.buffer(`maxima found`,4),i=e.buffer(`maxima`,8*gv),a=e.kernel(`prepare picture`,yv),o=e.kernel(`detect keypoints`,bv),s=e.kernel(`close keypoints`,xv),c=e.kernel(`describe keypoints`,Tv),l=2*_v,u=[{kernel:e.kernel(`sort blocks`,wv,{block:l,reach:_v,whole:1}),groups:gv/l}];for(let t=2*l;t<=gv;t*=2){for(let n=t/2;n>_v;n/=2)u.push({kernel:e.kernel(`sort far`,Cv,{block:t,reach:n}),groups:gv/2/_v});u.push({kernel:e.kernel(`sort near`,wv,{block:t,reach:_v,whole:0}),groups:gv/l})}return{features:()=>({count:e.buffer(`feature count`,4),points:e.buffer(`feature points`,8*fv),descriptors:e.buffer(`descriptors`,128*fv)}),async extract(t,{count:l,points:d,descriptors:f}){e.submit(e=>e(a,[t,n.inputs.image],[pv/16,hv/16])),await n.run();let{cells:p,reliability:m,descriptors:h}=n.outputs;e.device.queue.writeBuffer(r,0,new Uint32Array(1)),e.submit(e=>{e(o,[p,m,r,i],[pv/16,hv/16]),e(s,[r,i,l],[gv/_v]);for(let{kernel:t,groups:n}of u)e(t,[i],[n]);e(c,[l,i,h,d,f],[Math.ceil(fv/64)])})}}}var Dv=1e6,Ov=.1*Dv,kv=20,Av=5*Dv;function jv(){let e=null,t=null,n=!1,r=null,i=!1;function a(e,t,n){(!r||e-r.time>Av)&&(r={time:e,attitude:n,orientation:t});let a=K(W(r.orientation),t),o=K(W(r.attitude),n);if(!(lr(a)<kv)&&(i=!0,!(lr(K(W(o),a))<kv/2)))throw Error(`The IMU's orientation turned by ${lr(a).toFixed(0)}° but its gyro measured ${lr(o).toFixed(0)}°, or about another axis. The gyro must be in rad/s and in the accelerometer's axes, and it cannot be left out`)}return{attitude({time:o,orientation:s,imu:c}){let l=or(s),u=[...Zn];n=!1;for(let{time:e,orientation:i,gyro:a}of c){let o=or(i),s=!!t&&e-t.time>Ov;t&&(u=K(u,s?K(W(t.orientation),o):rr(H(a,(e-t.time)/Dv)))),s&&([r,n]=[null,!0]),t={time:e,orientation:o}}return e=e?K(e,u):l,i||a(o,l,e),e},get bridged(){return n}}}var Mv=1e6,Nv=9.80665,Pv=[0,0,1],Fv=7,Iv=.7,Lv=.1,Rv=1,zv=1,Bv=.1,Vv=.3,Hv=.05,Uv=(e,t)=>e.map(e=>e*t),Wv=(e,t)=>e.map((e,n)=>e+t[n]);function Gv(e,t){let n=e.map((e,n)=>[...e,t[n]]),r=n.length;for(let e=0;e<r;e++){let t=n.slice(e).reduce((t,r,i)=>Math.abs(r[e])>Math.abs(n[t][e])?e+i:t,e);[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<r;t++){if(t===e)continue;let i=n[t][e]/n[e][e];for(let a=e;a<=r;a++)n[t][a]-=i*n[e][a]}}return n.map((e,t)=>e[r]/e[t])}function Kv(e,t){let n=e.map(({time:e})=>{let n=(e-t)/Iv;return[1,n,n*n,n**3]}),r=[0,1,2,3].map(e=>[0,1,2,3].map(t=>n.reduce((n,r)=>n+r[e]*r[t],0)));return[0,1,2].map(t=>Gv(r,[0,1,2,3].map(r=>n.reduce((n,i,a)=>n+i[r]*e[a].pose.translation[t],0)))[1]/Iv)}function qv(e){let t=new WeakMap,n=new Map,r=[0,0,0],i=Pv,a=[],o=null,s=null,c=0;function l(e,t){if(a.length<Fv)return;let{time:n,pose:{rotation:r},force:i}=a[3],s=o;if(a[6].time-a[0].time>Iv){o=null;return}if(o={time:n,rotation:r,velocity:Kv(a,n)},!s||!i)return;let c=n-s.time,l=Uv(K(t,K(s.rotation,rr(H(ar(K(W(s.rotation),r)),.5)))),c);e.seconds+=c,e.force=V(e.force,U(G(l,i),G(t,U(o.velocity,s.velocity)))),e.turned=Wv(e.turned,l)}return{see({time:n,orientation:r,imu:i},u,d){let f=n/Mv,p=s;if(s=f,!u){a=[];return}c=d.piece;let m=t.get(d)??{seconds:0,force:[0,0,0],turned:Array(9).fill(0),sensedSeconds:0,sensed:[0,0,0]};t.set(d,m);let h=W(d.pose.rotation);if(p!==null){let t=Math.min(f-p,Lv),n=G(e,G(W(or(r)),Pv));m.sensedSeconds+=t,m.sensed=V(m.sensed,H(G(K(h,u.rotation),n),t))}a.length||(o=null);let g=i.length?G(e,H(i.map(({accel:e})=>[...e]).reduce(V),1/i.length)):null;a=[...a,{time:f,pose:u,force:g}].slice(-7),l(m,h)},begin(e){n.set(e,{up:i,offset:r,turned:[...Zn]})},split(e,t){n.set(t,{up:Pv,offset:r,turned:n.get(e).turned})},reframe(){a=[]},level(e,s){let l=n.get(e),u=s.flatMap(({pose:e},n)=>{let r=t.get(s[n]);return r?[{rotation:e.rotation,...r}]:[]}),d=e=>u.reduce((t,n)=>t+e(n),0),f=d(e=>e.seconds),p=d(e=>e.sensedSeconds),m=Math.min(1,zv/Math.max(p,1e-9)),h=Nv**2*(f+m*p+Rv),g=(Bv/Vv)**2,_=Array(9).fill(0),v=Uv([...Zn],g),y=H(l.up,Nv**2*Rv),b=H(l.offset,g);for(let{rotation:e,seconds:t,force:n,turned:r,sensed:i}of u){if(y=V(y,G(e,V(H(n,Nv),H(i,Nv**2*m)))),!t)continue;let a=W(r);_=Wv(_,Uv(K(e,r),Nv)),v=Wv(v,Uv(K(a,r),1/t)),b=V(b,H(G(a,n),1/t))}let{up:x}=l;for(let e=0;e<4;e++){let e=G(nr(x),Math.abs(x[0])<.7?[1,0,0]:[0,1,0]),t=H(e,1/Y(e)),n=[t,G(nr(x),t)],i=U(y,H(x,h)),a=G(W(_),x),o=n.map(e=>G(W(_),e)),s=Gv([...n.map((e,t)=>[t?0:h,t?h:0,...o[t]]),...[0,1,2].map(e=>[o[0][e],o[1][e],...v.slice(3*e,3*e+3)])],[...n.map(e=>J(e,i)),...U(b,a)]);x=V(x,V(H(n[0],s[0]),H(n[1],s[1]))),x=H(x,1/Y(x)),r=s.slice(2)}let S=ir(x,Pv);if(i=G(W(l.turned),x),lr(S)<Hv)return null;let{translation:C}=s.at(-1).pose,w={rotation:S,translation:U(C,G(S,C))};return n.set(e,{up:G(S,l.up),offset:l.offset,turned:K(S,l.turned)}),c===e&&(a=a.map(e=>({...e,pose:q(w,e.pose)})),o&&={...o,rotation:K(S,o.rotation),velocity:G(S,o.velocity)}),w}}}var Jv=3,Yv=3,Xv=.25,Zv=5,Qv=(e,t,n,r,i)=>({chain:e,other:t,piece:n,into:r,move:i,merged:!1,agree:[],against:[],links:[]}),$v=({piece:e,move:t},n)=>n===e?t:Qn(t);function ey({agree:e,against:t},n,r,i=0){let a=r?e:t;a.every(e=>e!==n&&Math.abs(n-e)>=i)&&a.push(n)}var ty=({agree:e,against:t})=>e.length-t.length,ny=e=>!e.merged&&e.agree.length>=Jv&&ty(e)>0,ry=e=>e.against.length>=Yv&&ty(e)<0,iy=(e,t)=>Y(U(e.translation,t.translation))<Xv&&lr(K(W(e.rotation),t.rotation))<Zv;function ay(){let e=[],t=(t,n=t)=>e.filter(e=>!e.merged&&[t,n].every(t=>t===e.piece||t===e.into));function n(t,n){let r=new Set([t]);for(let t of r)for(let i of e)i.merged&&i!==n&&(t===i.chain||t===i.other)&&r.add(t===i.chain?i.other:i.chain);return r}return{get joins(){return e},add(t){e.push(t)},drop(t){e=e.filter(e=>e!==t)},trials:t,side:n,path:(t,r)=>n(t).has(r)?e.filter(e=>e.merged&&!n(t,e).has(r)):[],linked(e){let n=new Map([[e,{rotation:[...Zn],translation:[0,0,0]}]]);for(let[e,r]of n)for(let i of t(e).sort((e,t)=>ty(t)-ty(e))){let t=i.piece===e?i.into:i.piece;n.has(t)||n.set(t,q(r,$v(i,t)))}return n},merge(n){let{piece:r,into:i,move:a}=n;n.merged=!0;for(let e of t(r))e.piece===r?Object.assign(e,{piece:i,move:q(e.move,Qn(a))}):Object.assign(e,{into:i,move:q(a,e.move)});e=e.filter(e=>e.merged||e.piece!==e.into)},undo(t,n){e=e.filter(e=>e!==t);for(let t of e)t.merged||Object.assign(t,{piece:n(t.chain),into:n(t.other)})},turn(e,n){for(let r of t(e))r.move=r.piece===e?q(r.move,Qn(n)):q(n,r.move)}}}var oy=64,sy=oy*64,cy=2*sy,ly=`
@group(0) @binding(0) var<storage, read> count: u32;
@group(0) @binding(1) var<storage, read> descriptors: array<u32>;
@group(0) @binding(2) var<storage, read> words: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> nearest: array<u32>;
@compute @workgroup_size(128) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= count) { return; }
  var best = -1e9f;
  for (var w = 0u; w < ${oy}; w++) {
    var score = 0f; // x · word - |word|² / 2 is largest for the nearest
    for (var k = 0u; k < 32; k++) {
      let word = words[w * 32 + k];
      score += dot(unpack2x16float(descriptors[id.x * 32 + k]) - 0.5 * word, word);
    }
    if (score > best) { best = score; nearest[id.x] = w; }
  }
}`,uy=`
@group(0) @binding(0) var<storage, read> count: u32;
@group(0) @binding(1) var<storage, read> descriptors: array<u32>;
@group(0) @binding(2) var<storage, read> words: array<vec2f>;
@group(0) @binding(3) var<storage, read> nearest: array<u32>;
@group(0) @binding(4) var<storage, read> slot: u32;
@group(0) @binding(5) var<storage, read_write> places: array<u32>;
const PAIRS = 32u;
var<workgroup> squares: array<f32, PAIRS>;
@compute @workgroup_size(PAIRS) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) k: u32) {
  let at = group.x * PAIRS + k;
  var sum = vec2f(0);
  for (var i = 0u; i < count; i++) {
    if (nearest[i] == group.x) { sum += unpack2x16float(descriptors[i * PAIRS + k]) - words[at]; }
  }
  squares[k] = dot(sum, sum);
  workgroupBarrier();
  for (var half = PAIRS / 2; half > 0; half /= 2) {
    if (k < half) { squares[k] += squares[k + half]; }
    workgroupBarrier();
  }
  places[slot * ${sy/2} + at] = pack2x16float(sum / max(sqrt(squares[0]), 1e-12));
}`,dy=`
@group(0) @binding(0) var<storage, read> slot: u32;
@group(0) @binding(1) var<storage, read> places: array<u32>;
@group(0) @binding(2) var<storage, read_write> likeness: array<f32>;
const N = 64u;
var<workgroup> sums: array<vec3f, N>;
@compute @workgroup_size(N) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) t: u32) {
  var sum = vec3f(0);
  for (var i = t; i < ${sy/2}; i += N) {
    let a = unpack2x16float(places[slot * ${sy/2} + i]);
    let b = unpack2x16float(places[group.x * ${sy/2} + i]);
    sum += vec3f(dot(a, b), dot(a, a), dot(b, b));
  }
  sums[t] = sum;
  workgroupBarrier();
  for (var half = N / 2; half > 0; half /= 2) {
    if (t < half) { sums[t] += sums[t + half]; }
    workgroupBarrier();
  }
  if (t == 0) { likeness[group.x] = sums[0].x / max(sqrt(sums[0].y * sums[0].z), 1e-12); }
}`;async function fy(e){let t=await fetch(e),n=new Float32Array(await t.arrayBuffer());if(!t.ok||n.length!==sy)throw Error(`${e} is not a list of ${oy} descriptors`);return n}function py(e,t){let n=e.buffer(`words`,t),r=e.buffer(`nearest words`,4*fv),i=e.buffer(`place`,4),[a,o,s]=[e.kernel(`nearest words`,ly),e.kernel(`describe place`,uy),e.kernel(`compare places`,dy)],c=0,l=64,u=e.buffer(`places`,l*cy),d=e.buffer(`likeness`,4*l);function f(){let t=e.buffer(`places`,2*l*cy),n=e.device.createCommandEncoder();n.copyBufferToBuffer(u,0,t,0,l*cy),e.device.queue.submit([n.finish()]),u.destroy(),d.destroy(),l*=2,[u,d]=[t,e.buffer(`likeness`,4*l)]}let p=t=>e.device.queue.writeBuffer(i,0,new Uint32Array([t]));async function m(t,l){p(t);let[f]=await e.submit(e=>{l&&(e(a,[l.count,l.descriptors,n,r],[Math.ceil(fv/128)]),e(o,[l.count,l.descriptors,n,r,i,u],[oy])),e(s,[i,u,d],[Math.max(c,1)])},[d]);return new Float32Array(f,0,c)}return{look(e){return c===l&&f(),m(c,e)},remember:()=>c++,compare:e=>m(e)}}var my=2.5,hy=64,gy=8,_y=.75,vy=`
const TILE = ${hy}u;
const PAIRS = 32u;
@group(0) @binding(0) var<storage, read> row_count: u32;
@group(0) @binding(1) var<storage, read> rows: array<u32>;
@group(0) @binding(2) var<storage, read> col_count: u32;
@group(0) @binding(3) var<storage, read> cols: array<u32>;
@group(0) @binding(4) var<storage, read_write> best: array<vec2f>;
var<workgroup> tile: array<array<vec2f, PAIRS>, TILE>;
/** Rounded as FP16: Python compares scores so, and its near ties go to the better-ranked feature. */
fn to_half(x: f32) -> f32 {
  let bits = bitcast<u32>(x);
  return bitcast<f32>((bits + 0xfff + ((bits >> 13) & 1)) & 0xffffe000);
}
@compute @workgroup_size(TILE) fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) t: u32) {
  let row = group.x * TILE + t;
  let used = row < row_count;
  var mine: array<vec2f, PAIRS>;
  if (used) { for (var k = 0u; k < PAIRS; k++) { mine[k] = unpack2x16float(rows[row * PAIRS + k]); } }
  let span = (col_count + ${gy} * TILE - 1) / (${gy} * TILE) * TILE;
  let end = min(col_count, (group.y + 1) * span);
  var score = -2f;
  var index = 0u;
  for (var base = group.y * span; base < end; base += TILE) {
    if (base + t < end) { for (var k = 0u; k < PAIRS; k++) { tile[t][k] = unpack2x16float(cols[(base + t) * PAIRS + k]); } }
    workgroupBarrier();
    if (used) {
      for (var c = 0u; c < min(TILE, end - base); c++) {
        var cosine = 0f;
        for (var k = 0u; k < PAIRS; k++) { cosine += dot(mine[k], tile[c][k]); }
        cosine = to_half(cosine);
        if (cosine > score) { score = cosine; index = base + c; }
      }
    }
    workgroupBarrier();
  }
  if (used) { best[row * ${gy} + group.y] = vec2f(score, f32(index)); }
}`,yy=`
@group(0) @binding(0) var<storage, read> count: u32;
@group(0) @binding(1) var<storage, read> forward: array<vec2f>;
@group(0) @binding(2) var<storage, read> backward: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> matched: array<u32>;
fn best(range: ptr<function, array<vec2f, ${gy}>>) -> vec2f {
  var top = (*range)[0];
  for (var s = 1; s < ${gy}; s++) { if ((*range)[s].x > top.x) { top = (*range)[s]; } }
  return top;
}
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {
  let i = id.x;
  if (i >= ${fv}) { return; }
  matched[i] = 0xffffffff;
  if (i >= count) { return; }
  var range: array<vec2f, ${gy}>;
  for (var s = 0u; s < ${gy}; s++) { range[s] = forward[i * ${gy} + s]; }
  let there = best(&range);
  if (there.x < ${_y}) { return; }
  let j = u32(there.y);
  for (var s = 0u; s < ${gy}; s++) { range[s] = backward[j * ${gy} + s]; }
  if (u32(best(&range).y) == i) { matched[i] = j; }
}`,by=`
struct Cameras { depth_from_color: mat3x3f, color_from_depth: mat3x3f, translation: vec3f, color_lens: vec4f, depth_lens: vec4f, depth_size: vec2i }
@group(0) @binding(0) var<storage, read> cameras: Cameras;
@group(0) @binding(1) var<storage, read> count: u32;
@group(0) @binding(2) var<storage, read> pixels: array<vec2f>;
@group(0) @binding(3) var<storage, read> depth: array<u32>;
@group(0) @binding(4) var<storage, read_write> points: array<vec4f>;
${Lr(`depth`)}
fn metres(p: vec2i) -> f32 { return f32(depth_mm(u32(p.y * cameras.depth_size.x + p.x))) * 0.001; }
@compute @workgroup_size(128) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= count) { return; }
  let ray = vec3f((pixels[id.x] - cameras.color_lens.zw) / cameras.color_lens.xy, 1);
  let turned = cameras.depth_from_color * ray;
  let shift = cameras.depth_from_color * cameras.translation;
  let last = cameras.depth_size - 1;
  var inverse = 0f;
  var pixel = vec2i(1);
  var inside = false;
  var z = 0f;
  var color_z = 0f;
  for (var round_ = 0; round_ < 3; round_++) {
    let d = turned - shift * inverse;
    let at = d.xy / d.z * cameras.depth_lens.xy + cameras.depth_lens.zw;
    pixel = vec2i(round(clamp(at, vec2f(-1), vec2f(cameras.depth_size) + 1)));
    inside = d.z > 0 && all(pixel > vec2i(0)) && all(pixel < last);
    pixel = clamp(pixel, vec2i(1), last - 1);
    z = metres(pixel);
    color_z = (cameras.color_from_depth * vec3f((vec2f(pixel) - cameras.depth_lens.zw) / cameras.depth_lens.xy, 1)).z * z + cameras.translation.z;
    if (z > 0) { inverse = 1 / max(color_z, 1e-3); }
  }
  let around = vec4f(metres(pixel + vec2i(0, 1)), metres(pixel - vec2i(0, 1)), metres(pixel + vec2i(1, 0)), metres(pixel - vec2i(1, 0)));
  let good = inside && z >= 0.1 && z < 8 && all(abs(around - z) < vec4f(0.025 + 0.025 * z));
  points[id.x] = select(vec4f(0), vec4f(ray * color_z, 1), good);
}`,xy=`
const N = 256u; // threads
/** A match with a known point in the reference. here.w = 1 where this picture has depth there too. */
struct Match { known: vec3f, u: f32, here: vec4f, v: f32 }
struct Head { matches: u32, with_depth: u32 }
struct Given { rotation: mat3x3f, lens: vec4f, metric: f32, refine: u32 }
`,Sy=`${xy}
@group(0) @binding(0) var<storage, read> given: Given;
@group(0) @binding(1) var<storage, read> matched: array<u32>;
@group(0) @binding(2) var<storage, read> known: array<vec4f>;
@group(0) @binding(3) var<storage, read> pixels: array<vec2f>;
@group(0) @binding(4) var<storage, read> here: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> head: Head;
@group(0) @binding(6) var<storage, read_write> matches: array<Match>;
@group(0) @binding(7) var<storage, read_write> offsets: array<vec4f>;
var<workgroup> sums: array<vec2u, N>;
@compute @workgroup_size(N) fn main(@builtin(local_invocation_index) t: u32) {
  var done = vec2u(0);
  for (var base = 0u; base < ${fv}; base += N) {
    let i = base + t;
    var j = 0xffffffffu;
    if (i < ${fv}) { j = matched[i]; }
    let ok = j != 0xffffffff && known[min(i, ${fv-1})].w > 0;
    let both = ok && here[j].w > 0;
    let mine = vec2u(u32(ok), u32(both));
    sums[t] = mine;
    workgroupBarrier();
    for (var step = 1u; step < N; step *= 2) { // running sums over the threads
      var before = vec2u(0);
      if (t >= step) { before = sums[t - step]; }
      workgroupBarrier();
      sums[t] += before;
      workgroupBarrier();
    }
    let place = done + sums[t] - mine;
    if (ok) { matches[place.x] = Match(known[i].xyz, pixels[j].x, here[j], pixels[j].y); }
    if (both) { offsets[place.y] = vec4f(here[j].xyz - given.rotation * known[i].xyz, 0); }
    done += workgroupUniformLoad(&sums[N - 1]);
  }
  if (t == 0) { head = Head(done.x, done.y); }
}`,[Cy,wy,Ty,Ey,Dy]=[0,1,2,3,4],Oy=[`status`,`matches`,`inliers`,`coverage`,`median`,`gap`,`withDepth`,`refined`,`used`,`refinedMedian`],ky=12,Ay=`${xy}
struct Work { error: f32, inlier: u32, chosen: u32, round_: u32 }
struct Result {
  status: f32, matches: f32, inliers: f32, coverage: f32, median: f32, gap: f32, with_depth: f32, refined: f32, used: f32, refined_median: f32,
  unused: vec2f, pose: array<vec4f, 4>, refined_pose: array<vec4f, 4>,
}
@group(0) @binding(0) var<storage, read> given: Given;
@group(0) @binding(1) var<storage, read> head: Head;
@group(0) @binding(2) var<storage, read> matches: array<Match>;
@group(0) @binding(3) var<storage, read> offsets: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> work: array<Work>;
@group(0) @binding(5) var<storage, read_write> result: Result;

const FAR = 3e38;
const SEEDS = 32u;
const SEEN = SEEDS; // tallies after the seeds' votes
const LISTED = SEEDS + 1;
const CHANGED = SEEDS + 2;
const PIXEL_LIMIT = 3f;
struct Place { rotation: mat3x3f, translation: vec3f }
var<workgroup> values: array<f32, 27 * N>; // a list to take the median of, or each thread's part of the normal equations
var<workgroup> pairs: array<vec2f, N>;
var<workgroup> hist: array<atomic<u32>, N>;
var<workgroup> tally: array<atomic<u32>, SEEDS + 3>;
var<workgroup> number: u32;
var<workgroup> chosen_bucket: vec3u;
var<workgroup> middle: f32;
var<workgroup> place: Place;
var<workgroup> settled: u32;

fn clear(t: u32, which: u32) { if (t == 0) { atomicStore(&tally[which], 0); } workgroupBarrier(); }
fn total(t: u32, which: u32) -> u32 {
  workgroupBarrier();
  if (t == 0) { number = atomicLoad(&tally[which]); }
  return workgroupUniformLoad(&number);
}
fn list(value: f32) { values[atomicAdd(&tally[LISTED], 1)] = value; }

/** The k-th smallest of values[0..count]. Narrows the range by histograms until each thread has at most one value left to rank. */
fn kth(t: u32, count: u32, k: u32) -> f32 {
  for (var q = t; q < count; q += N) { work[q].round_ = 0; }
  var below = 0u;
  var left = count;
  var r = 0u;
  while (r < 8 && left > N) {
    var range = vec2f(FAR, -FAR);
    for (var q = t; q < count; q += N) { if (work[q].round_ == r) { range = vec2f(min(range.x, values[q]), max(range.y, values[q])); } }
    pairs[t] = range;
    atomicStore(&hist[t], 0);
    workgroupBarrier();
    for (var half = N / 2; half > 0; half /= 2) {
      if (t < half) { pairs[t] = vec2f(min(pairs[t].x, pairs[t + half].x), max(pairs[t].y, pairs[t + half].y)); }
      workgroupBarrier();
    }
    let whole = workgroupUniformLoad(&pairs[0]);
    if (whole.y <= whole.x) { break; }
    let scale = f32(N) / (whole.y - whole.x);
    for (var q = t; q < count; q += N) { if (work[q].round_ == r) { atomicAdd(&hist[min(u32((values[q] - whole.x) * scale), N - 1)], 1); } }
    workgroupBarrier();
    if (t == 0) {
      var under = below;
      var b = 0u;
      while (b < N - 1 && under + atomicLoad(&hist[b]) <= k) { under += atomicLoad(&hist[b]); b++; }
      chosen_bucket = vec3u(under, atomicLoad(&hist[b]), b);
    }
    let kept = workgroupUniformLoad(&chosen_bucket);
    for (var q = t; q < count; q += N) {
      if (work[q].round_ == r && min(u32((values[q] - whole.x) * scale), N - 1) == kept.z) { work[q].round_ = r + 1; }
    }
    below = kept.x;
    left = kept.y;
    r++;
  }
  clear(t, CHANGED);
  for (var q = t; q < count; q += N) {
    if (work[q].round_ == r) {
      let slot = atomicAdd(&tally[CHANGED], 1);
      if (slot < N) { pairs[slot].x = values[q]; }
    }
  }
  let last = min(total(t, CHANGED), N);
  if (t == 0) { middle = pairs[0].x; } // more than N are left only if they are equal
  workgroupBarrier();
  if (t < last) {
    let mine = pairs[t].x;
    var rank = below;
    for (var p = 0u; p < last; p++) { if (pairs[p].x < mine || (pairs[p].x == mine && p < t)) { rank++; } }
    if (rank == k) { middle = mine; }
  }
  return workgroupUniformLoad(&middle);
}
/** Of the values listed since clear(LISTED). */
fn median(t: u32) -> f32 {
  let count = total(t, LISTED);
  if (count == 0) { return 0; }
  let high = kth(t, count, count / 2);
  if (count % 2 == 1) { return high; }
  return 0.5 * (high + kth(t, count, count / 2 - 1));
}

fn position(at: Place, i: u32) -> vec3f { return at.rotation * matches[i].known + at.translation; }
fn pixel_error(p: vec3f, i: u32) -> f32 {
  let seen = (given.lens.xy * p.xy + given.lens.zw * p.z) / max(p.z, 0.01);
  return length(seen - vec2f(matches[i].u, matches[i].v));
}

/** Area of the inliers' outline, from their furthest points in N directions, as a share of the picture. */
fn coverage(t: u32, n: u32) -> f32 {
  let turn = ${2*Math.PI} / f32(N) * f32(t);
  let direction = vec2f(cos(turn), sin(turn));
  var best = -FAR;
  var corner = vec2f(0);
  for (var i = 0u; i < n; i++) {
    if (work[i].inlier == 0) { continue; }
    let p = vec2f(matches[i].u, matches[i].v);
    let d = dot(p, direction);
    if (d > best) { best = d; corner = p; }
  }
  pairs[t] = corner;
  workgroupBarrier();
  let after = pairs[(t + 1) % N];
  workgroupBarrier();
  pairs[t].x = corner.x * after.y - after.x * corner.y;
  workgroupBarrier();
  for (var half = N / 2; half > 0; half /= 2) {
    if (t < half) { pairs[t].x += pairs[t + half].x; }
    workgroupBarrier();
  }
  return abs(workgroupUniformLoad(&pairs[0]).x) * 0.5 / 921600;
}

fn seed(s: u32) -> u32 { return s * (head.with_depth - 1) / (SEEDS - 1); }
/** Offsets vote for evenly spaced seeds, best features to worst. The winner and its votes. */
fn vote(t: u32, near: f32) -> vec2u {
  if (t < SEEDS) { atomicStore(&tally[t], 0); }
  workgroupBarrier();
  for (var q = t; q < head.with_depth; q += N) {
    for (var s = 0u; s < SEEDS; s++) { if (distance(offsets[q].xyz, offsets[seed(s)].xyz) < near) { atomicAdd(&tally[s], 1); } }
  }
  workgroupBarrier();
  if (t == 0) {
    var best = 0u;
    for (var s = 1u; s < SEEDS; s++) { if (atomicLoad(&tally[s]) > atomicLoad(&tally[best])) { best = s; } }
    chosen_bucket = vec3u(seed(best), atomicLoad(&tally[best]), 0);
  }
  return workgroupUniformLoad(&chosen_bucket).xy;
}
/** The median offset of those near the winner. */
fn consensus(t: u32, winner: u32, near: f32) -> vec3f {
  var middle_offset = vec3f(0);
  for (var axis = 0; axis < 3; axis++) {
    clear(t, LISTED);
    for (var q = t; q < head.with_depth; q += N) {
      if (distance(offsets[q].xyz, offsets[winner].xyz) < near) { list(offsets[q][axis]); }
    }
    middle_offset[axis] = median(t);
  }
  return middle_offset;
}

/** Adds one residual e and its derivatives by a turn about the camera and by a move, to this thread's normal equations. */
fn add_row(t: u32, turn: vec3f, shift: vec3f, e: f32) {
  let j = array<f32, 6>(turn.x, turn.y, turn.z, shift.x, shift.y, shift.z);
  var q = 0u;
  for (var a = 0; a < 6; a++) {
    for (var b = a; b < 6; b++) { values[q * N + t] += j[a] * j[b]; q++; }
  }
  for (var a = 0; a < 6; a++) { values[(21 + u32(a)) * N + t] += j[a] * e; }
}
fn start_step(t: u32) { for (var q = 0u; q < 27; q++) { values[q * N + t] = 0; } }
fn exp_turn(w: vec3f) -> mat3x3f {
  let theta = length(w);
  if (theta < 1e-12) { return mat3x3f(1, 0, 0, 0, 1, 0, 0, 0, 1); }
  let k = w / theta;
  let c = cos(theta);
  let s = k * sin(theta);
  let v = k * (1 - c);
  return mat3x3f(v.x * k.x + c, v.x * k.y + s.z, v.x * k.z - s.y, v.y * k.x - s.z, v.y * k.y + c, v.y * k.z + s.x, v.z * k.x + s.y, v.z * k.y - s.x, v.z * k.z + c);
}
/** Adds up the threads' equations and moves \`place\` by their solution. True once it hardly moves. */
fn take_step(t: u32) -> bool {
  workgroupBarrier();
  for (var half = N / 2; half > 0; half /= 2) {
    if (t < half) { for (var q = 0u; q < 27; q++) { values[q * N + t] += values[q * N + t + half]; } }
    workgroupBarrier();
  }
  if (t == 0) {
    var a: array<array<f32, 7>, 6>;
    var q = 0u;
    for (var r = 0; r < 6; r++) {
      for (var c = r; c < 6; c++) { a[r][c] = values[q * N]; a[c][r] = values[q * N]; q++; }
      a[r][r] += 1e-6;
    }
    for (var r = 0; r < 6; r++) { a[r][6] = -values[(21 + u32(r)) * N]; }
    for (var col = 0; col < 6; col++) { // elimination with pivots
      var pivot = col;
      for (var r = col + 1; r < 6; r++) { if (abs(a[r][col]) > abs(a[pivot][col])) { pivot = r; } }
      let top = a[pivot];
      a[pivot] = a[col];
      a[col] = top;
      for (var r = col + 1; r < 6; r++) {
        let f = a[r][col] / top[col];
        for (var c = col; c < 7; c++) { a[r][c] -= f * top[c]; }
      }
    }
    var step: array<f32, 6>;
    for (var r = 5; r >= 0; r--) {
      var v = a[r][6];
      for (var c = r + 1; c < 6; c++) { v -= a[r][c] * step[c]; }
      step[r] = v / a[r][r];
    }
    let turn = vec3f(step[0], step[1], step[2]);
    let shift = vec3f(step[3], step[4], step[5]);
    place = Place(exp_turn(turn) * place.rotation, place.translation + shift);
    settled = u32(length(vec2f(length(turn), length(shift))) < 1e-6);
  }
  return workgroupUniformLoad(&settled) == 1;
}
fn ray(i: u32) -> vec3f { return vec3f((vec2f(matches[i].u, matches[i].v) - given.lens.zw) / given.lens.xy, 1); }
fn write_pose(at: Place) -> array<vec4f, 4> {
  return array<vec4f, 4>(vec4f(at.rotation[0], 0), vec4f(at.rotation[1], 0), vec4f(at.rotation[2], 0), vec4f(at.translation, 0));
}
`,jy=`${Ay}
const NEAR = 0.025; // m
fn refine_match(t: u32, i: u32, at: Place, bearing: f32) {
  let r = at.rotation * matches[i].known;
  let p = r + at.translation;
  let distance_ = length(p);
  let b = p / distance_;
  let a = normalize(ray(i));
  let e = cross(b, a) / bearing;
  var crosses = array<vec3f, 3>(vec3f(0, -a.z, a.y), vec3f(a.z, 0, -a.x), vec3f(-a.y, a.x, 0));
  for (var k = 0; k < 3; k++) {
    let x = -(crosses[k] - b * dot(b, crosses[k])) / distance_ / bearing;
    add_row(t, cross(r, x), x, e[k]);
  }
  if (matches[i].here.w == 0) { return; }
  let sigma = given.metric * (1 + p.z * p.z);
  let off = (p - matches[i].here.xyz) / sigma;
  if (length(off) >= 3) { return; }
  for (var k = 0; k < 3; k++) {
    var axis = vec3f(0);
    axis[k] = 1 / sigma;
    add_row(t, cross(r, axis), axis, off[k]);
  }
}

@compute @workgroup_size(N) fn main(@builtin(local_invocation_index) t: u32) {
  let n = head.matches;
  if (t == 0) { result = Result(); result.matches = f32(n); }
  if (head.with_depth < 30) { return; }
  let won = vote(t, NEAR);
  if (t == 0) { result.status = ${wy}; }
  if (won.y < 30) { return; }
  let at = Place(given.rotation, consensus(t, won.x, NEAR));

  clear(t, SEEN);
  for (var i = t; i < n; i += N) {
    let p = position(at, i);
    let error = pixel_error(p, i);
    let inlier = u32(error <= PIXEL_LIMIT && p.z > 0);
    work[i].error = error;
    work[i].inlier = inlier;
    work[i].chosen = inlier;
    atomicAdd(&tally[SEEN], inlier);
  }
  let inliers = total(t, SEEN);
  if (t == 0) { result.inliers = f32(inliers); result.status = ${Ty}; result.pose = write_pose(at); }
  if (f32(inliers) < max(35, 0.2 * f32(n))) { return; }
  storageBarrier();
  let covered = coverage(t, n);
  if (t == 0) { result.coverage = covered; result.status = ${Ey}; }
  if (covered < 0.015) { return; }

  clear(t, LISTED);
  for (var i = t; i < n; i += N) { if (work[i].inlier == 1) { list(work[i].error); } }
  let error = median(t);
  if (t == 0) { result.median = error; result.status = ${Dy}; }
  if (given.refine == 0) { return; }

  let bearing = 1.5 / given.lens.x;
  if (t == 0) { place = at; }
  workgroupBarrier();
  for (var pass_ = 0; pass_ < 3; pass_++) {
    for (var k = 0; k < 5; k++) {
      start_step(t);
      let now = place;
      for (var i = t; i < n; i += N) { if (work[i].chosen == 1) { refine_match(t, i, now, bearing); } }
      if (take_step(t)) { break; }
    }
    clear(t, SEEN);
    clear(t, CHANGED);
    let now = place;
    for (var i = t; i < n; i += N) {
      let p = position(now, i);
      let pixels = pixel_error(p, i);
      let inlier = u32(pixels <= PIXEL_LIMIT && p.z > 0);
      work[i].error = pixels;
      work[i].inlier = inlier;
      atomicAdd(&tally[SEEN], inlier);
      atomicAdd(&tally[CHANGED], u32(inlier != work[i].chosen));
    }
    if (total(t, SEEN) < 30) { return; } // \`refined\` stays 0
    if (total(t, CHANGED) == 0) { break; }
    for (var i = t; i < n; i += N) { work[i].chosen = work[i].inlier; }
  }
  clear(t, LISTED);
  for (var i = t; i < n; i += N) { if (work[i].chosen == 1) { list(work[i].error); } }
  let used = total(t, LISTED);
  let refined_error = median(t);
  if (t == 0) { result.refined = 1; result.used = f32(used); result.refined_median = refined_error; result.refined_pose = write_pose(place); }
}`,My=`${Ay}
const NEAR = 0.05; // m: a turn of a degree shifts points 3 m away this much
const ENOUGH = 15u;
const METRIC = 0.01; // m at 1 m, growing with the square of the distance
fn correct_match(t: u32, i: u32, at: Place, bearing: f32) {
  let r = at.rotation * matches[i].known;
  let p = r + at.translation;
  let z = max(p.z, 0.05);
  let d = 1 / (z * bearing);
  let off = (p.xy / z - ray(i).xy) / bearing;
  let across = vec3f(d, 0, -p.x / z * d);
  let down = vec3f(0, d, -p.y / z * d);
  add_row(t, cross(r, across), across, off.x);
  add_row(t, cross(r, down), down, off.y);
  if (matches[i].here.w == 0) { return; }
  let sigma = METRIC * (1 + p.z * p.z);
  let gap = p - matches[i].here.xyz;
  let far = length(gap) / sigma;
  if (far >= 30) { return; }
  let w = sqrt(min(1, 3 / max(far, 1e-6))) / sigma; // beyond 3 sigma depth only leads; the pixels decide
  for (var k = 0; k < 3; k++) {
    var axis = vec3f(0);
    axis[k] = w;
    add_row(t, cross(r, axis), axis, gap[k] * w);
  }
}

@compute @workgroup_size(N) fn main(@builtin(local_invocation_index) t: u32) {
  let n = head.matches;
  if (t == 0) { result = Result(); result.matches = f32(n); }
  if (head.with_depth == 0) { return; }
  let won = vote(t, NEAR);
  if (won.y < ENOUGH) { return; }
  let start = Place(given.rotation, consensus(t, won.x, NEAR));
  if (t == 0) { place = start; }
  workgroupBarrier();
  let bearing = 1.5 / given.lens.x;
  for (var r = 0u; r < 5; r++) {
    let gate = max(f32(24u >> r), PIXEL_LIMIT);
    clear(t, SEEN);
    let now = place;
    for (var i = t; i < n; i += N) {
      let p = position(now, i);
      work[i].inlier = u32(pixel_error(p, i) <= gate && p.z > 0);
      atomicAdd(&tally[SEEN], work[i].inlier);
    }
    if (total(t, SEEN) < ENOUGH) { return; }
    for (var k = 0; k < 5; k++) {
      start_step(t);
      let from_ = place;
      for (var i = t; i < n; i += N) { if (work[i].inlier == 1) { correct_match(t, i, from_, bearing); } }
      take_step(t);
    }
  }

  let end = place;
  clear(t, LISTED);
  for (var i = t; i < n; i += N) {
    let p = position(end, i);
    let error = pixel_error(p, i);
    work[i].inlier = u32(error <= PIXEL_LIMIT && p.z > 0);
    if (work[i].inlier == 1) { list(error); }
  }
  let inliers = total(t, LISTED);
  if (inliers < ENOUGH) { return; }
  let error = median(t);
  clear(t, LISTED);
  for (var i = t; i < n; i += N) {
    if (work[i].inlier == 1 && matches[i].here.w > 0) { list(distance(position(end, i), matches[i].here.xyz)); }
  }
  let with_depth = total(t, LISTED);
  let gap = median(t);
  storageBarrier();
  let covered = coverage(t, n);
  if (t == 0) {
    result.status = ${Dy}; result.inliers = f32(inliers); result.coverage = covered; result.median = error;
    result.with_depth = f32(with_depth); result.gap = gap; result.pose = write_pose(end);
  }
}`;function Ny(e,{color:t,depth:n,depthToColor:r}){let i=[t.fx,t.fy,t.cx,t.cy],a=r.rotation,o=new ArrayBuffer(160);new Float32Array(o).set([...fr(W(a)),...fr(a),...r.translation,0,...i,n.fx,n.fy,n.cx,n.cy]),new Int32Array(o).set([n.width,n.height],36);let s=e.buffer(`cameras`,new Uint8Array(o)),c=e.buffer(`given`,80),l=e.buffer(`match counts`,8),u=e.buffer(`matched`,4*fv),[d,f]=[1,2].map(()=>e.buffer(`best matches`,64*fv)),p=e.buffer(`matches`,48*fv),m=e.buffer(`offsets`,16*fv),h=e.buffer(`pose work`,16*fv),g=e.buffer(`pose`,192),[_,v,y,b,x,S]=Object.entries({match:vy,mutual:yy,"place features":by,gather:Sy,"pose, gyro rotation":jy,"pose, corrected rotation":My}).map(([t,n])=>e.kernel(t,n)),C=[c,l,p,m,h,g];function w(e){let t=new Float32Array(e),n=e=>({rotation:ur([0,4,8,1,5,9,2,6,10].map(n=>t[e+n])),translation:Array.from(t.subarray(e+12,e+15))});return{...Object.fromEntries(Oy.map((e,n)=>[e,t[n]])),pose:()=>n(ky),better:()=>n(28)}}return{place(t,n,r){e.submit(e=>e(y,[s,t.count,t.points,n,r],[Math.ceil(fv/128)]))},async find(t,n,r,{tolerance:a=my,measure:o=!1,preferSeen:s=1/0}={}){let h=new ArrayBuffer(c.size);new Float32Array(h).set([...fr(r),...i,.002]),new Uint32Array(h)[17]=Number(o),e.device.queue.writeBuffer(c,0,h);let y=t.features,T=n.features,E=[Math.ceil(fv/hy),gy],D=w((await e.submit(e=>{e(_,[y.count,y.descriptors,T.count,T.descriptors,d],E),e(_,[T.count,T.descriptors,y.count,y.descriptors,f],E),e(v,[y.count,d,f,u],[Math.ceil(fv/256)]),e(b,[c,u,t.points,T.points,n.points,l,p,m],[1]),e(x,C,[1])},[g]))[0]),O=(e,t=0)=>({pose:null,reason:e,matches:D.matches,inliers:t,seen:null});if(D.status===Cy)return O(`too few matches with depth`);if(D.status===Dy){let{translation:e}=D.pose(),t={pose:{rotation:r,translation:e},reason:null,matches:D.matches,inliers:D.inliers,seen:null};if(!D.refined)return t;let n=D.better(),i=lr(K(n.rotation,W(r)));return D.used<.9*D.inliers||i>=5?t:(t.seen=n.rotation,i>s&&D.used>=D.inliers&&D.refinedMedian<=D.median?{...t,pose:n,inliers:D.used}:t)}let k=w((await e.submit(e=>e(S,C,[1]),[g]))[0]);if(k.status!==Dy)return O(`no consistent matches`);let A=k.pose(),ee=lr(K(A.rotation,W(r))),j=k.inliers/k.matches,M=k.inliers>=60&&k.coverage>=.035&&k.median<=1.55&&ee<=1.75||k.inliers>=120&&k.coverage>=.1&&k.median<=2&&ee<=1;return k.inliers<Math.max(35,.2*k.matches)?O(`too few inliers`,k.inliers):k.coverage<.015?O(`inliers cover too little of the picture`,k.inliers):k.median<=2?ee<=a?j<.4&&!(j>=.25&&M)?O(`too few of the matches agree`,k.inliers):k.withDepth>=30&&k.gap>.09?O(`depth disagrees`,k.inliers):{pose:A,reason:null,matches:k.matches,inliers:k.inliers,seen:o?A.rotation:null}:O(`rotation disagrees with the gyro`,k.inliers):O(`reprojection error too high`,k.inliers)}}}var Py=10,Fy=3,Iy=10,Ly=3e-6;function Ry(e,t){let{poses:n,errors:r}=zy(e,t),i=t.filter((e,t)=>!(e.recognised&&r[t]>Iy));return i.length<t.length?zy(e,i).poses:n}function zy(e,t){let n=e,r=By(e.length,t),i=Vy(r,t),a=r.map(()=>-1),o=6*i.length;i.forEach((e,t)=>{a[e]=6*t});let s=Int32Array.from({length:o},(e,t)=>t-t%6);for(let{from:e,to:n}of t){let[t,r]=[a[e],a[n]].sort((e,t)=>e-t);if(t>=0)for(let e=0;e<6;e++)s[r+e]=Math.min(s[r+e],t)}let c=Array.from(s,(e,t)=>new Float64Array(t-e+1)),l=new Float64Array(o);for(let e=0,r=!1;;e++){let i=t.map(e=>Hy(e,n)),u=i.map(({residual:e})=>Math.hypot(...e));if(e===Py||r||!o)return{poses:n,errors:u};for(let e of c)e.fill(0);l.fill(0),i.forEach(({residual:e,byFrom:n,byTo:r},i)=>{let o=t[i].recognised?Math.min(1,Fy/Math.max(u[i],1e-12)):1,d=[[a[t[i].from],n],[a[t[i].to],r]];for(let[t,n]of d)if(!(t<0)){for(let r=0;r<6;r++)for(let i=0;i<6;i++)l[t+r]-=o*n[6*i+r]*e[i];for(let[e,r]of d)if(!(e<0||e>t))for(let i=0;i<6;i++){let a=c[t+i],l=e-s[t+i];for(let s=0;s<6&&e+s<=t+i;s++)for(let e=0;e<6;e++)a[l+s]+=o*n[6*e+i]*r[6*e+s]}}}),Wy(c,s,l),r=l.every(e=>Math.abs(e)<Ly),n=n.map((e,t)=>{if(a[t]<0)return e;let n=Array.from(l.subarray(a[t],a[t]+6));return{rotation:K(rr(n.slice(0,3)),e.rotation),translation:V(e.translation,n.slice(3))}})}}function By(e,t){let n=Array.from({length:e},(e,t)=>t),r=e=>n[e]===e?e:n[e]=r(n[e]);for(let{from:e,to:i}of t){let[t,a]=[r(e),r(i)].sort((e,t)=>e-t);n[a]=t}return n.map((e,t)=>r(t)===t)}function Vy(e,t){let n=e.map(()=>new Set);for(let{from:r,to:i}of t)!e[r]&&!e[i]&&r!==i&&(n[r].add(i),n[i].add(r));let r=e=>{let t=new Set([e]);for(let e of t)for(let r of[...n[e]].sort((e,t)=>n[e].size-n[t].size))t.add(r);return[...t]},i=[],a=new Set;return e.forEach((e,t)=>{if(e||a.has(t))return;let n=r(r(t).at(-1)).at(-1);for(let e of r(n))a.add(e),i.push(e)}),i.reverse()}function Hy({from:e,to:t,pose:n,sigma:[r,i]},a){let o=K(W(n.rotation),W(a[e].rotation)),s=ar(K(o,a[t].rotation)),c=U(a[t].translation,a[e].translation),l=U(G(o,c),G(W(n.rotation),n.translation)),u=K(Uy(s),o),d=K(o,nr(c)),f=new Float64Array(36),p=new Float64Array(36);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=3*e+t;p[6*e+t]=u[n]/i,f[6*e+t]=-u[n]/i,p[6*e+21+t]=o[n]/r,f[6*e+21+t]=-o[n]/r,f[6*e+18+t]=d[n]/r}return{residual:[...H(s,1/i),...H(l,1/r)],byFrom:f,byTo:p}}function Uy(e){let t=e[0]**2+e[1]**2+e[2]**2,n=Math.sqrt(t)/2,r=nr(e),i=K(r,r),a=t<1e-4?1/12+t/720:(1-n/Math.tan(n))/t;return Zn.map((e,t)=>e-r[t]/2+a*i[t])}function Wy(e,t,n){for(let r=0;r<e.length;r++){let i=e[r],a=t[r];for(let n=a;n<r;n++){let r=e[n],o=Math.max(a,t[n]),s=i[n-a];for(let e=o,c=o-a,l=o-t[n];e<n;e++,c++,l++)s-=i[c]*r[l];i[n-a]=s/r[n-t[n]]}let o=i[r-a],s=n[r];for(let e=a;e<r;e++)o-=i[e-a]**2,s-=i[e-a]*n[e];if(!(o>0&&o<1/0))throw Error(`The pose graph has no unique solution`);i[r-a]=Math.sqrt(o),n[r]=s/i[r-a]}for(let r=e.length-1;r>=0;r--){let i=e[r],a=t[r];n[r]/=i[r-a];for(let e=a;e<r;e++)n[e]-=i[e-a]*n[r]}}var Gy=1e6,Ky=3,qy=.48*Gy,Jy=.1,Yy=10,Xy=.25*Gy,Zy=.15*Gy,Qy=2.98*Gy,$y=3,e2=.2,t2=.55,n2=60,r2=100,i2=.5,a2=3,o2=2,s2=2,c2=300,l2=.9,u2=.5,d2=20,f2=4,p2=[.01,.3*Math.PI/180],m2=[.02,.5*Math.PI/180],h2=.5,g2=30,_2=.25,v2=360;async function y2(e,t,n=X0){let[r,i]=await Promise.all([Ev(e,`${t}xfeat.onnx`),fy(`${t}words.bin`)]);return await C2(e,r,i),t=>b2(e,r,i,t,n)}function b2(e,t,n,r,i=X0){let a=py(e,n),o=Ny(e,r),s=jv(),c=dv(),l=i(e,r),u=r.imuToColor.rotation,d=qv(u);d.begin(0);let f=[],p=[],m=ay(),h=new Map,g=[],_=null,v=null,y=0,b=0,x=0,S=0,C=0,w=0,T=0,E=-1/0,D=[],O=new Set,k=()=>new Set(f.map(e=>e.piece)),A=e=>f.find(t=>t.chain===e).piece,ee=(e,t)=>e.toSorted((e,n)=>t[n.place]-t[e.place]).slice(0,$y);async function j(e,t,n,r=my,i=!0){let a=e.span!==w,s=await o.find(e,t,K(n,W(e.orientation)),{tolerance:a?g2:r,measure:!0,preferSeen:a?0:c.settled?v2:_2});return i&&s.seen&&D.push({since:e.time,rotation:s.seen}),{...s,pose:s.pose&&Qn(s.pose)}}function M(e,t){return!v||e-v.time>=qy&&(Y(U(t.translation,v.pose.translation))>=Jy||lr(K(W(t.rotation),v.pose.rotation))>=Yy)}let N=async(e,t,n)=>q0((await l.compare(e.surface,t.surface,[n]))[0]),P=(e,t,n)=>({from:e,to:t,pose:n,sigma:m2,recognised:!0});async function F(e,t,n){let r=n>=t2,i=D.length,{pose:a,inliers:o}=await j(e,t,t.orientation,S2(t,e)),s=a&&o>=(r?n2:r2)&&await N(t,e,a);return r&&s||(D=D.slice(0,i)),s?a:null}function te(e,t){b=++x,y=t??b,S=e,v=null,d.reframe(),t===void 0&&d.begin(y)}async function ne(e,t,n){for(let r of ee(f.filter(e=>e.piece!==y&&(n||!m.trials(y,e.piece).length)),t)){if(t[r.place]<e2)return!1;let n=await F(r,e,t[r.place]);if(!n)continue;let[i]=m.trials(y,r.piece);if(i){if(I(i,e,r,n),ty(i)>0)return!1;m.drop(i)}let a=Qv(b,r.chain,y,r.piece,q(q(r.pose,n),Qn(e.pose)));return h.set(a,{waiting:f.filter(e=>e.piece===y),asked:0}),I(a,e,r,n),m.add(a),T++,!0}return!1}function I(e,t,n,r){let i=iy(q($v(e,t.piece),t.pose),q(n.pose,r));ey(e,t.time,i,qy),i&&!e.links.some(({from:e,to:r})=>e===n&&r===t)&&e.links.push(P(n,t,r))}function re({pose:e},t,n){let r=({rotation:e})=>[e[2],e[5],e[8]],i=q(n,e),a=r(i),o=e=>V(e.translation,H(r(e),s2)),s=o(i);return t.filter(e=>J(r(e.pose),a)>=.5).map(e=>({k:e,apart:Y(U(o(e.pose),s))})).filter(({apart:e})=>e<o2).sort((e,t)=>e.apart-t.apart).slice(0,a2).map(({k:e})=>e)}async function ie(e,t,n){let r=Qn(q(n,e.pose));return(await Promise.all(t.map(async t=>({view:t,...(await l.compare(t.surface,e.surface,[q(r,t.pose)]))[0]})))).filter(({points:e})=>e>=c2).reduce((e,t)=>e&&e.share>=t.share?e:t,void 0)}async function ae(e,t,n){let r=q(n,e.pose),i=Array.from({length:8},(e,t)=>({...r,translation:V(r.translation,[u2*Math.cos(t*Math.PI/4),u2*Math.sin(t*Math.PI/4),0])}));return(await l.compare(t.surface,e.surface,i.map(e=>q(Qn(e),t.pose)))).every(({share:e})=>e<K0)}async function oe(e,t){if(!e.merged&&t.piece!==e.piece&&t.piece!==e.into)return!1;let n=e.merged?m.side(t.chain,e):null,r=t.piece===e.piece?e.into:e.piece,i=f.filter(e=>n?e.piece===t.piece&&!n.has(e.chain):e.piece===r),a=n?x2:$v(e,t.piece),o=re(t,i,a);if(!o.length)return!1;let s=await ie(t,o,a);if(s&&s.share<.85)return ey(e,t.time,!1,qy),!0;s&&s.share>=l2&&await ae(t,s.view,a)&&ey(e,t.time,!0,qy);for(let n of o.slice(0,2)){let{pose:r,inliers:i}=await j(n,t,t.orientation,S2(t,n),!1);!r||i<n2||!await N(t,n,r)||(e.merged?Y(U(q(n.pose,r).translation,t.pose.translation))<i2&&(g.push(P(n,t,r)),O.add(t.piece),ey(e,t.time,!0,qy)):I(e,t,n,r))}return!0}async function se(){for(let[e,t]of h){for(;m.joins.includes(e)&&t.asked<d2&&t.waiting.length;)if(await oe(e,t.waiting.pop())){t.asked++;return}h.delete(e)}}async function ce(e){for(let t of m.joins.filter(e=>e.merged).sort((e,t)=>ty(e)-ty(t)).slice(0,f2)){if(A(t.chain)!==e.piece)continue;let n=m.side(e.chain,t),r=await ie(e,re(e,f.filter(t=>t.piece===e.piece&&!n.has(t.chain)),x2),x2);r&&r.share<.85&&le(e,r.view)}}function le(e,t){let n=m.path(e.chain,t.chain);n.length&&ey(n.reduce((e,t)=>ty(t)<ty(e)?t:e),e.time,!1)}function ue(){for(let e of[...m.joins])!e.merged&&ry(e)&&m.drop(e);let e=m.joins.find(e=>ny(e)||e.merged&&ry(e));if(!e)return{changed:[],apart:!1};if(!e.merged){let{piece:t,into:n,move:r}=e;for(let e of f)e.piece===t&&Object.assign(e,{piece:n,pose:q(r,e.pose)});return m.merge(e),g.push(...e.links.splice(0)),y=A(b),{changed:[n],apart:!1}}let t=A(e.chain),n=e=>Math.min(...e),r=[m.side(e.chain,e),m.side(e.other,e)].reduce((e,t)=>n(t)>n(e)?t:e),i=++x;for(let e of f)r.has(e.chain)&&(e.piece=i);return d.split(t,i),m.undo(e,A),g=g.filter(({from:e,to:t})=>e.piece===t.piece),y=A(b),{changed:[t,i],apart:!0}}async function L(e,t){let n=!1,r=f.filter(t=>t.piece===y&&t!==v&&e.time-t.time>=Qy);for(let i of ee(r,t)){if(t[i.place]<e2)break;let r=await F(i,e,t[i.place]);if(r){if(Y(U(q(i.pose,r).translation,e.pose.translation))>=i2)le(e,i);else{g.push(P(i,e,r)),O.add(y);for(let t of m.path(b,i.chain))ey(t,e.time,!0);n=!0}}}n&&T++}function R(e){let t=f.filter(t=>t.piece===e),n=d.level(e,t);if(!n)return!1;for(let e of t)e.pose=q(n,e.pose);return m.turn(e,n),!0}function de(e,t){let n=f.filter(t=>t.piece===e),r=new Map(n.map((e,t)=>[e,t])),i=g.flatMap(({from:e,to:t,...n})=>r.has(e)&&r.has(t)?[{...n,from:r.get(e),to:r.get(t)}]:[]);(t||i.some(e=>e.recognised))&&Ry(n.map(e=>e.pose),i).forEach((e,t)=>{n[t].pose=e})}return{keyframes:f,get recognised(){return T},linked:m.linked,async track({number:n,time:r,color:i,depth:h,orientation:x,imu:T}){let A=s.attitude({time:r,orientation:x,imu:T});s.bridged&&(w++,c.interrupt());let N=c.correct(K(u,W(A)),r);D=[];let F=p.pop()??{features:t.features(),points:e.buffer(`feature points`,4e4),surface:l.view()};await t.extract(i,F.features),o.place(F.features,h,F.points);let I=null,re=async()=>(I||l.keep(h,F.surface),I??=await a.look(F.features)),ie=null,ae=null;if(_){let e=new Set([v,_]),t=null;for(let n of e)ie||=await le(t=n);if(!ie)for(let e of ee(f.filter(e=>e.piece===y),await re()))ie||=await le(t=e);if(C=ie?0:C+1,!ie&&C<Ky)return d.see({time:r,orientation:x,imu:T},null,v),c.learn(D),p.push(F),{pose:null,piece:y,since:S,keyframe:null,moves:[]};ie?t.chain===b?t!==v&&r-v.time>=Xy&&await j(v,F,N):(te(n,y),ae=t):(te(n),C=0)}async function le(e){let t=(await j(e,F,N)).pose;return t&&q(e.pose,t)}let z={...F,number:n,time:r,orientation:N,span:w,piece:y,chain:b,place:-1,pose:ie??{rotation:W(N),translation:[0,0,0]}},fe=new Map([...f,z].map(e=>[e,{piece:e.piece,pose:e.pose}]));if(ae){let{time:e}=z,t={...Qv(b,ae.chain,y,y,x2),merged:!0,agree:[e]};m.add(t),g.push(P(ae,z,q(Qn(ae.pose),z.pose))),O.add(y)}let pe=M(r,z.pose);await se();let me=[...k()].filter(e=>e!==y),he=me.some(e=>!m.trials(y,e).length);me.length&&(pe||he&&r-E>=Zy)&&(E=r,pe=await ne(z,await re(),pe)||pe),pe||=m.joins.some(e=>ny(e)||ry(e)),pe&&await L(z,await re()),_&&_.place<0&&p.push({features:_.features,points:_.points,surface:_.surface}),_=z,pe&&(v?.chain===b&&g.push({from:v,to:z,pose:q(Qn(v.pose),z.pose),sigma:p2,recognised:!1}),z.place=a.remember(),f.push(z),v=z);let ge=new Set;if(pe){for(let e of m.trials(y))await oe(e,z);await ce(z);let{changed:e,apart:t}=ue();for(let t of[...e,...O])ge.add(t);O.clear();for(let e of ge)de(e,t);ge.size&&d.reframe()}if(d.see({time:r,orientation:x,imu:T},z.pose,v),pe)for(let e of new Set([...ge,y]))R(e)&&ge.add(e);let _e=f.filter(e=>ge.has(e.piece)).map(e=>{let{piece:t,pose:n}=fe.get(e);return{keyframe:e,from:t,by:q(e.pose,Qn(n))}});return c.learn(D),{pose:z.pose,piece:y,since:S,keyframe:pe?z:null,moves:_e}}}}var x2={rotation:[...Zn],translation:[0,0,0]},S2=(e,t)=>Math.min(my+h2*Math.abs(e.time-t.time)/Gy,g2);async function C2(e,t,n){let r={fx:600,fy:600,cx:400,cy:300},[i,a]=[848,480],o={rotation:[...Zn],translation:[0,0,0]},s=b2(e,t,n,{color:{width:1280,height:720,...r},depth:{width:i,height:a,...r},depthToColor:o,imuToColor:o}),c=e.device.createTexture({label:`blank`,size:[1280,720],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING}),l=e.buffer(`blank depth`,2*i*a);for(let e of[0,1])await s.track({number:e,time:e*Gy,color:c,depth:l,orientation:[1,0,0,0],imu:[]});c.destroy(),l.destroy()}var w2=16;function T2(){let e=0,t=[],n=[];function r(t){let r=t.submit.bind(t),i=t.writeBuffer.bind(t),a=[],o=0,s=()=>{o--,c()};function c(){for(;a.length&&!e&&o<w2;)a.shift()()&&(o++,t.onSubmittedWorkDone().then(s,s))}return t.submit=e=>{let t=[...e];a.push(()=>(r(t),!0)),c()},t.writeBuffer=(e,t,n,r=0,o)=>{if(!a.length){i(e,t,n,r,o);return}let s=ArrayBuffer.isView(n)?n:new Uint8Array(n),c=`BYTES_PER_ELEMENT`in s?s.BYTES_PER_ELEMENT:1,l=s.byteOffset+r*c,u=o===void 0?s.byteOffset+s.byteLength:l+o*c,d=s.buffer.slice(l,u);a.push(()=>{i(e,t,d)})},n.push(c),{sent:()=>a.length?new Promise(e=>{a.push(()=>{e()})}):Promise.resolve()}}return{async first(r){e++;try{return await r()}finally{if(!--e){for(let e of t.splice(0))e();for(let e of n)e()}}},behind:n=>({...n,async submit(r,i){let a=await n.submit(r,i);return e&&a.length&&await new Promise(e=>{t.push(e)}),a}}),pace:r}}var E2=1e6;async function D2({models:e}){let t=T2(),n=await qn(),r=await y2(n,e),i=G0(n),a=await pa(e),o=await li(a.gpu,e),s=await gr(n,`${e}catalog/`);a.gpu.pace(t);let c=new Set,l=new Set,u=new Set,d=new Set,f=ei(e=>({get frame(){return e().frame},get time(){return e().time},getPose:()=>e().camera})),p=Zh(),m=Au(),h=null,g={live:!1,things:null,dropped:0,unseen:0,pieces:0,recognised:0,error:null},_=null,v=!1,y=null,b=new Map,x=new Map;function S(e){g={...g,...e};for(let e of c)e(g)}function C(e){for(let t of l)t.width!==e.displayWidth&&(t.width=e.displayWidth),t.height!==e.displayHeight&&(t.height=e.displayHeight),t.getContext(`2d`).drawImage(e,0,0)}function w(e){let{width:a,height:c}=e.depth,l=Zr(n,e.depth),u=xd(n,e),d=ig(i(e),Y_(n,e,$r),u,p),f=Wu(t.behind(n),e,s,o,d,m);return{of:JSON.stringify(e),filter:l,depth:n.buffer(`cleaned depth`,2*a*c),tracker:r(e),known:new Map,map:u,room:d,objects:f,seen:0}}let T=[],E=0,D=Xn(),O=null,k=Promise.resolve();function A(...e){for(let{images:t,picture:n}of e)for(let e of[n,t.depth,t.color])e.destroy();E-=e.length}function ee(){A(...T,...D.clear()),T=[]}function j(e){E++,E>19?(A(e),S({unseen:g.unseen+1})):(T.push(e),O??=M().catch(e=>ie(String(e))).finally(()=>{O=null}))}async function M(){for(;;){if(T.length&&D.looksFirst){let e=T.shift(),t=await a.look(e.picture);if(e.room!==y?.room){A(e);continue}let n=D.add(t.things,{...e,glance:t});if(!n)continue;A(n),S({dropped:g.dropped+1});continue}let e=D.next();if(!e){if(await k,T.length)continue;return}let{from:t,frame:n,room:r,objects:i,keyframe:o,images:s,picture:c,glance:l}=e,{detections:u,labels:d,windows:f,bits:p,words:m,shared:h,room:v}=await a.mask(c,l),b=Math.max(0,...u.map(({mask:e})=>e+1)),[x,C,[w,O]]=await Promise.all([d(ag,8),f(),a.gpu.submit(()=>{},[{buffer:p,bytes:4*m*Math.max(1,b)},v])]);await r.see(o,s.depth,new Uint32Array(O),x,C),t===_&&S({things:{frame:n,detections:u}}),await k,k=i.see(o,s,{detections:u,bits:new Uint32Array(w),words:m,shared:h,picture:c}).then(()=>{c.destroy(),E--}),k.catch(()=>{})}}let N={from:null,number:-1,time:-1/0,ahead:{number:0,time:0}};function P(e,t){let{number:n,time:r}=e,{ahead:i}=t===N.from?N:{ahead:{number:n>N.number?0:N.number+1-n,time:r>N.time?0:N.time+E2-r}};return N={from:t,number:n+i.number,time:r+i.time,ahead:i},i.number||i.time?{...e,number:N.number,time:N.time,imu:e.imu.map(e=>({...e,time:e.time+i.time}))}:e}async function F(e,t,r){y?.of!==JSON.stringify(t)&&(y?.objects.close(),ee(),y=w(t),b=x=new Map,f.clear(),p.clear(),m.clear());let{filter:i,depth:o,tracker:s,map:c,room:l,objects:u,known:v}=y,{number:C,time:T}=e,E=P(e,r);i.clean(E.depth,o),await l.settle();let D={...E,depth:o},O=await s.track(D);await c.move(O.moves),await l.move(O.moves),O.pose&&(await c.fuse(D,O.pose,O.piece,O.since),b=s.linked(O.piece),x=new Map([...b].map(([e,t])=>[e,dr(t,O.piece)]))),O.moves.length&&u.move(),y.seen!==l.changes&&(y.seen=l.changes,u.look()),O.keyframe&&l.begin(O.keyframe),O.keyframe&&v.set(O.keyframe,{id:$r(),frame:C,time:T});let k=new Set([...O.moves.map(({keyframe:e})=>e),...O.keyframe?[O.keyframe]:[]]);if(f.change(new Map([...k].map(e=>{let{id:t,frame:n,time:r}=v.get(e);return[t,{frame:n,time:r,camera:dr(e.pose,e.piece)}]}))),r!==_)return;if(O.keyframe){let{width:e,height:t,format:i}=E.color,s=[e,t],c={depth:n.buffer(`depth of a keyframe`,o.size),color:n.device.createTexture({label:`picture of a keyframe`,size:s,format:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})};n.submit((e,t)=>{t.copyBufferToBuffer(o,c.depth),t.copyTextureToTexture({texture:E.color},{texture:c.color},s)}),j({from:r,frame:C,room:l,objects:u,keyframe:O.keyframe,images:c,picture:a.copy(E.picture)})}h={frame:C,time:T,camera:O.pose&&dr(O.pose,O.piece)};for(let e of[...d])e(h);let A={live:!0,pieces:new Set(s.keyframes.map(e=>e.piece)).size,recognised:s.recognised};Object.entries(A).some(([e,t])=>g[e]!==t)&&S(A)}let te=Promise.resolve();function ne(e){let t=te.then(e);return te=t.catch(()=>{}),t}async function I(e){let n=()=>e===_||!_&&!v,r=null;try{try{let n=await e.calibration;for(let r=await e.next();r&&e===_;r=await e.next()){let i=r;await ne(async()=>{e===_&&await t.first(()=>F(i,n,e))})}}catch(t){if(e===_)throw t}for(;O&&n();)await Promise.race([O,new Promise(e=>{setTimeout(e,20)})]),await ne(async()=>{n()&&await y?.room.settle()});if(await ne(async()=>{n()&&await y?.room.finish()}),!n())return;y?.objects.look(),await y?.objects.finish()}catch(e){r=String(e),console.error(e)}n()&&(_||r)&&(re(),S({live:!1,error:r}))}function re(){_?.close(),_=null}function ie(e){v||(re(),S({live:!1,error:e}))}for(let e of[n,a.gpu])e.lost.then(e=>ie(`The GPU stopped: ${e}`));return{get pose(){return h},onPose(e){return d.add(e),()=>{d.delete(e)}},get linked(){return x},keyframes:f.all,onKeyframes:f.subscribe,room:p.all,onRoom:p.subscribe,objects:m.all,onObjects:m.subscribe,get state(){return g},subscribe(e){return c.add(e),()=>{c.delete(e)}},connect(e){re();let t=_=zr(n,e,C);return S({live:!0,error:null}),I(t),t.camera},showPicture(e){return l.add(e),{close:()=>{l.delete(e)}}},device:n.device,drawMap(){let e=kd(n),t={get visible(){return!!e},set visible(r){r!==!!e&&u.has(t)&&(e?.close(),e=r?kd(n):null)},draw(t,n,r){if(!e)return null;let i=[...b].flatMap(([e,t])=>{let n=y?.map.surfels(e);return n?[{surfels:n,pose:t}]:[]});return i.length?e.draw(i,t,n,r):null},close(){u.delete(t),e?.close(),e=null}};return u.add(t),t},disconnect(){_&&(re(),S({live:!1}))},close(){v=!0,re(),ee(),y?.objects.close();for(let e of u)e.close();l.clear(),c.clear(),d.clear(),a.close(),n.close()}}}export{D2 as openScene};