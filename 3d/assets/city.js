const pi=Math.PI, tau=pi*2, cos=Math.cos,sin=Math.sin;
const gridYaw=.52, cc=cos(gridYaw),ss=sin(gridYaw);
function local(x,z,a=gridYaw){return [x*cos(a)-z*sin(a),x*sin(a)+z*cos(a)]}
// Build-time paths are regenerated from the PDF by scripts/emblem.cjs.
const emblemContours=[{"xy":[9270,4876,9270,3027,10823,3027,10823,4902,12639,4902,12639,6059,10823,6059,10823,7442,9270,7442,9270,6059,7472,6059,7296,6097,7121,6149,6949,6206,6779,6267,6611,6337,6448,6417,6448,7524,6455,7667,6477,7809,6511,7948,6556,8084,6615,8214,6689,8338,6773,8454,6867,8562,6970,8661,7082,8751,7200,8832,7324,8905,7496,8987,7675,9055,7857,9112,8042,9159,8230,9196,8418,9226,8608,9247,8799,9257,8990,9262,9277,9258,9563,9237,9753,9215,9942,9188,10130,9152,10408,9084,10683,9003,10864,8940,11040,8867,11213,8786,11465,8649,11705,8492,11857,8376,11998,8248,12129,8108,12218,7996,12298,7877,12371,7754,12440,7628,12541,7628,11690,9676,3350,9676,3350,9630,3474,9612,3598,9590,3720,9559,3840,9520,3957,9474,4069,9418,4177,9352,4280,9279,4374,9196,4460,9103,4537,9004,4599,8895,4637,8809,4671,8720,4697,8630,4712,8537,4723,8348,4724,8159,4720,8068,4712,7977,4706,7887,4709,7796,4725,7676,4752,7558,4791,7443,4837,7331,4887,7221,4946,7115,5011,7013,5077,6912,5150,6815,5265,6674,5383,6536,5508,6404,5639,6277,5910,6034,6052,5921,6198,5813,6346,5708,6499,5610,6655,5517,6814,5429,6977,5348,7142,5274,7310,5203,7480,5140,7653,5085,7828,5036,8005,4999,8185,4970,8365,4948,8546,4930,8727,4918,8909,4911,9090,4901],"face":[0,1,2,0,2,3,116,0,3,3,4,5,116,3,5,116,5,6,116,6,7,7,8,9,116,7,9,116,9,10,116,10,11,116,11,12,116,12,13,116,13,14,116,14,15,116,15,16,56,57,58,55,56,58,54,55,58,53,54,58,53,58,59,52,53,59,51,52,59,50,51,59,49,50,59,48,49,59,47,48,59,46,47,59,45,46,59,44,45,59,43,44,59,42,43,59,41,42,59,40,41,59,39,40,59,38,39,59,37,38,59,36,37,59,35,36,59,35,59,60,34,35,60,33,34,60,32,33,60,31,32,60,30,31,60,29,30,60,28,29,60,27,28,60,26,27,60,60,61,62,60,62,63,60,63,64,26,60,64,25,26,64,25,64,65,24,25,65,24,65,66,23,24,66,22,23,66,22,66,67,21,22,67,20,21,67,20,67,68,19,20,68,19,68,69,18,19,69,17,18,69,17,69,70,17,70,71,17,71,72,16,17,72,16,72,73,16,73,74,16,74,75,16,75,76,16,76,77,16,77,78,16,78,79,16,79,80,16,80,81,16,81,82,16,82,83,16,83,84,16,84,85,16,85,86,16,86,87,116,16,87,116,87,88,116,88,89,116,89,90,116,90,91,116,91,92,116,92,93,116,93,94,116,94,95,116,95,96,116,96,97,116,97,98,116,98,99,116,99,100,116,100,101,116,101,102,116,102,103,116,103,104,116,104,105,116,105,106,116,106,107,116,107,108,116,108,109,116,109,110,116,110,111,116,111,112,112,113,114,112,114,115,116,112,115]},{"xy":[3425,1152,7604,1152,7604,1207,7468,1221,7335,1247,7202,1278,7071,1315,6944,1363,6819,1418,6747,1456,6679,1501,6617,1554,6564,1615,6522,1686,6486,1782,6463,1881,6452,1982,6448,2084,6448,5495,6242,5632,6040,5776,5844,5928,5652,6085,5529,6196,5413,6313,5296,6431,5185,6553,5085,6684,4985,6816,4891,6952,4806,7093,4721,7235,4721,2354,4712,2228,4686,2103,4648,1982,4596,1867,4530,1758,4449,1660,4358,1572,4258,1493,4150,1426,3978,1344,3798,1281,3613,1237,3425,1208],"face":[45,0,1,45,1,2,45,2,3,45,3,4,45,4,5,45,5,6,45,6,7,45,7,8,45,8,9,45,9,10,45,10,11,45,11,12,17,18,19,16,17,19,16,19,20,16,20,21,15,16,21,15,21,22,15,22,23,15,23,24,14,15,24,14,24,25,14,25,26,14,26,27,14,27,28,14,28,29,14,29,30,14,30,31,14,31,32,13,14,32,12,13,32,12,32,33,12,33,34,12,34,35,12,35,36,12,36,37,12,37,38,12,38,39,12,39,40,12,40,41,12,41,42,12,42,43,12,43,44,45,12,44]}],districtTints=[[0.064,0.403,1],[0.03,0.82,0.98],[0.31,0.365,1],[1,0.38,0.055],[0.065,0.845,0.54],[0.73,0.385,0.995]],emblemImage="data:image/webp;base64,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";
const markWidth=3.57,markY=3.17;
// One 6.3 s cycle, with each district lighting up as its spoke leaves.
const pulseRate=.159;
// Measure just the selected district, before uploading its mesh. Match the vertex
// shader's heights, yaw, pitch and perspective at the end of the arrival zoom.
function districtBounds(vertices,start,{cam,fitHeights}){
 const c=cos(cam.yaw),s=sin(cam.yaw),cp=cos(cam.pitch),sp=sin(cam.pitch);
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 for(let i=start;i<vertices.length;i+=9){
   const x=vertices[i],z=vertices[i+2],id=vertices[i+6];
   let y=vertices[i+1];
   if(id>=0&&y>.53)y=.53+(y-.53)*fitHeights[id];
   const r=z*c-x*s,f=1/(1-(r*cp+y*sp)/75);
   const u=(x*c+z*s)*f,v=(r*sp-y*cp)*f;
   left=Math.min(left,u);right=Math.max(right,u);
   top=Math.min(top,v);bottom=Math.max(bottom,v);
 }
 return {left,right,top,bottom};
}
function* mesh(scene){
 const {emblemOnly,solo,sites,limited,cam,smallBanner}=scene;
 let budget=performance.now();
 let out=new Float32Array(emblemOnly?130000:solo?420000:1000000),index=0,seed=9247;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 let type,id,tone,lit;
 function pt(x,y,z,u,v){
   if(index+9>out.length){const buf=new Float32Array(out.length*2);buf.set(out);out=buf}
   out[index++]=x;out[index++]=y;out[index++]=z;out[index++]=u;out[index++]=v;
   out[index++]=type;out[index++]=id;out[index++]=tone;out[index++]=lit;
 }
 let ox=0,oz=0,yaw=gridYaw;
 function anchor(x,z,a=gridYaw){ox=x;oz=z;yaw=a}
 // Style: surface, shape id (or -1), light intensity.
 function prism(x,z,w,d,y,h,fn=1,k=-1,p=1,b=.0,n=0,angle=0,roof=0){
   if(w<=0||d<=0||h<=0)return;
   const a=yaw+angle, c=cos(a),s=sin(a), rx=ox+cos(yaw)*x-sin(yaw)*z,rz=oz+sin(yaw)*x+cos(yaw)*z;
   const pts=[];
   const add=(u,v)=>pts.push([rx+u*c-v*s,rz+u*s+v*c]);
   if(n)for(let j=0;j<n;j++)add(w*.5*cos(j*tau/n),d*.5*sin(j*tau/n));
   else {
     const l=w*.5,r=d*.5;
     if(b){add(-l+b,-r);add(l-b,-r);add(l,-r+b);add(l,r-b);add(l-b,r);add(-l+b,r);add(-l,r-b);add(-l,-r+b)}
     else{add(-l,-r);add(l,-r);add(l,r);add(-l,r)}
   }
   id=k;tone=p;
   for(let i=0;i<pts.length;i++){
     const [u,v]=pts[i],[e,f]=pts[(i+1)%pts.length],dx=e-u,dz=f-v,len=Math.hypot(dx,dz);
     type=fn;lit=.64+(.22*dx+.25*dz)/len;
     pt(u,y,v,0,0);pt(e,y,f,len,0);pt(e,y+h,f,len,h);
     pt(u,y,v,0,0);pt(e,y+h,f,len,h);pt(u,y+h,v,0,h);
   }
   lit=1.14;type=roof||fn;
   for(let i=1;i<pts.length-1;i++){
     for(let j of [0,i,i+1]){
       const [u,v]=pts[j];pt(u,y+h,v,u-rx,v-rz);
     }
   }
 }
 // Horizontal annuli, including partially open tracks and circular tick marks
 function ring(r,width,y,fn,p,arc=tau,start=0,n=112){
   type=fn;id=-1;tone=p;lit=1;
   for(let j=0;j<n;j++){
     const a=start+j/n*arc,b=start+(j+1)/n*arc;
     for(const [theta,rad] of [[a,r],[b,r],[a,r-width],[a,r-width],[b,r],[b,r-width]]){
       pt(cos(theta)*rad,y,sin(theta)*rad,theta,rad);
     }
   }
 }
 type=0;id=-1;tone=1;lit=1;
 for(let [x,z] of [[-70,-70],[70,-70],[70,70],[70,70],[-70,70],[-70,-70]])pt(x,-.025,z,x*cc+z*ss,z*cc-x*ss);
 // Neighbourhoods on a regular boulevard grid with narrower alleys
 for(let ix=-10;!emblemOnly&&ix<10;ix++)for(let iz=-10;iz<10;iz++){
   if(performance.now()-budget>8){yield;budget=performance.now()}
   const x=ix*4+2,z=iz*4+2,center=Math.hypot(x,z);
   if(center>(sites.length===1?13:smallBanner?21:28))continue;
   // Clip distant blocks outside the fixed framing on compact hardware.
   if(smallBanner&&sites.length>1&&center>16&&Math.abs(local(x,z)[0])>16)continue;
   const [ax,az]=local(x,z);anchor(ax,az);
   const lots=(smallBanner||limited)&&center>10?2:rand()>.74?3:4,step=3.42/lots;
   const block=.35+rand()*.9;
   for(let i=0;i<lots;i++)for(let j=0;j<lots;j++){
     const u=(i+.5)*step-1.71,v=(j+.5)*step-1.71;
     const [x1,z1]=local(u,v),xx=ax+x1,zz=az+z1;
     const r=Math.hypot(xx,zz);
     if(r<3.6||rand()<.12||sites.some(o=>Math.abs((xx-o.x)*cc+(zz-o.z)*ss)<3.56&&Math.abs((zz-o.z)*cc-(xx-o.x)*ss)<3.02))continue;
     const edge=Math.min(1,Math.max(0,(r-9)/7)),tall=.14+edge*.7;
     const h=.035+(rand()**2)*block*tall+(rand()<.055?rand()*edge*2.7:0);
     const w=(.46+rand()*.49)*step,d=(.48+rand()*.45)*step;
     const p=rand();
     prism(u,v,w,d,0,h,2,-1,p);
     if(h>.52)prism(u+.025,v,w*.7,d*.76,h,.06+rand()*.14,2,-1,p);
     if(h>1.23)prism(u,v,.028,.028,h+.07,.32,3,-1,rand()*.8);
   }
 }
 const districtStart=index;
 for(let d=0;d<sites.length;d++){
   if(performance.now()-budget>8){yield;budget=performance.now()}
   const team=sites[d]; anchor(team.x,team.z);
   // Multi-layer chamfered islands, edge lighting and street level
   prism(0,0,5.9,4.72,0,.14,1,-1,.85,.54);
   prism(0,0,5.85,4.67,.14,.045,4,-1-d-1,.56,.54);
   prism(0,0,5.76,4.58,.185,.115,1,-1,.95,.51);
   prism(0,0,5.57,4.39,.3,.028,4,-1-d-1,1.04,.48);
   prism(0,0,5.49,4.31,.329,.024,1,-1,.85,.48);
   for(const side of [-1,1]){
     for(let i=-7;i<=7;i++){
       prism(i*.274,side*2.045,.154,.047,.355,.024,4,-1-d-1,i%3===0?.86:.29);
     }
     for(let j=-4;j<=4;j++){
       prism(side*2.595,j*.32,.13,.255,.35,.11,1,-1,1.2);
       if(j%3===0)prism(side*2.595,j*.32,.09,.215,.46,.022,4,-1-d-1,1.15);
     }
     for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
       const u=i*1.54+(j-1)*.365,v=side*1.68;
       prism(u,v,.305,.22,.354,.08+rand()*.19,2,-1,.99);
     }
   }
   for(let i=-12;i<=12;i++)prism(i*.19,0,.114,.028,.354,.008,4,-1-d-1,.82);
   for(let k=0;k<6;k++){
     const t=d*6+k,ux=(k%3-1)*1.54,vz=k<3?-.83:.83;
     const style=(k+(team.design??d)*2)%6;
     const tower=(x,z,w,d,y,h,f,p=1,b=0,n=0,a=0,roof=0)=>prism(ux+x,vz+z,w,d,y,h,f,t,p,b,n,a,roof);
     tower(0,0,1.435,1.43,.354,.09,1,1.36,.13);
     tower(0,0,1.382,1.38,.444,.035,4,.78,.12);
     tower(0,0,1.31,1.31,.479,.055,1,1.15,.12);
     // Floor heights above y=.53 are dynamic. Sculptural heights only.
     const wing=(x,z,w,d,start,end,b=.055,n=0,style=5)=>{
       tower(x,z,w,d,.53+start,end-start-.028,style,.98,b,n,0,1);
       tower(x,z,w+.027,d+.027,.53+end-.035,.027,4,1.28,b,n);
       tower(x,z,w-.028,d-.028,.53+end-.008,.018,7,.88,b,n);
       if(end-start>.6){
         tower(x+.026,z,w*.51,d*.46,.54+end,.032,1,1,b*.38,n);
         tower(x+.026,z,w*.43,d*.38,.572+end,.006,4,.67,b*.38,n);
         tower(x+.026,z,w*.38,d*.34,.578+end,.009,7,.92,b*.32,n);
         if(!n){
           // Recessed full-height glass, with narrow polished corner mullions.
           for(const side of [-1,1]){
             tower(x+side*(w*.5-b-.02),z+d*.5,.023,.022,.54+start,end-start-.056,4,.77);
             tower(x+w*.5,z+side*(d*.5-b-.02),.022,.023,.54+start,end-start-.056,4,.64);
           }
         }
       }
     };
     if(style===0){
       wing(0,0,1.12,1.08,0,.69,.15);
       wing(0,0,.88,.84,.7,.97,.12,0,6);
       tower(-.24,-.21,.035,.035,1.51,.16,4,1.45);
     }else if(style===1){
       wing(-.225,-.115,.72,.92,0,.96,.07,0,6);
       wing(.355,.12,.41,.85,0,.65,.04);
       tower(-.55,.345,.038,.035,.54,.94,4,.88);
     }else if(style===2){
       wing(0,0,1.18,1.18,0,.94,0,24,5);
       tower(0,0,1.22,1.22,.57,.051,4,.55,0,24);
       tower(0,0,1.19,1.19,1.32,.012,4,.82,0,24);
     }else if(style===3){
       wing(0,0,1.18,1.11,0,.28,.055);
       wing(-.155,-.14,.8,.815,.3,.98,.055,0,6);
       for(const s of [-1,1])tower(s*.38-.155,.278,.032,.025,.865,.636,4,.96);
     }else if(style===4){
       wing(0,-.2,1.02,.73,0,.96,.12,0,6);
       wing(.045,.36,.93,.364,0,.55,.06);
       for(const s of [-1,1])tower(s*.53,-.2,.046,.39,.54,.9,7,.9);
     }else{
       wing(0,0,1.07,1.07,0,.98,.135);
       for(let j=0;j<3;j++)tower(0,0,1.085,1.085,.728+.233*j,.018,4,.87,.136);
     }
   }
 }
 if(sites.length===1){
   const vertices=out.subarray(0,index);
   if(scene.fitHeights)scene.bounds=districtBounds(vertices,districtStart,scene);
   return vertices;
 }
 // Central exchange
 anchor(0,0,0);
 const disk=(r,y,h,f,p)=>prism(0,0,r*2,r*2,y,h,f,-1,p,0,96);
 disk(3.19,.0,.145,1,1);
 disk(3.03,.145,.034,4,.72);
 disk(2.995,.179,.16,1,1);
 disk(2.67,.34,.045,4,.94);
 disk(2.61,.385,.09,1,1.03);
 disk(1.995,.475,.12,1,.78);
 disk(1.57,.595,.052,4,.75);
 disk(1.48,.647,.16,1,1.4);
 disk(1.31,.807,.035,4,.9);
 disk(1.19,.842,.034,1,.85);
 for(let i=0;i<36;i++){
   const a=i*tau/36;
   prism(cos(a)*2.78,sin(a)*2.78,.28,.31,.33,.057,1,-1,1.4,0,0,a);
   prism(cos(a)*2.78,sin(a)*2.78,.15,.058,.387,.02,4,-1,i%3===0?1.43:.55,0,0,a);
 }
 ring(3.37,.024,.08,4,.79);ring(3.49,.048,.082,8,.98);
 ring(2.46,.033,.48,4,.57);ring(2.31,.171,.48,8,.83);
 ring(2.09,.029,.48,4,1.15);ring(1.84,.165,.603,8,.69);
 ring(.89,.03,.887,4,.73);ring(.6,.091,.89,8,.51);
 for(let i=0;i<4;i++){
   ring(2.56,.045,.5,9,1.12,1.08,pi*.5*i,30);
   ring(1.96,.053,.695,9,.84,1.15,pi*.5*i,24);
   ring(1.15,.025,1.09,9,1.08,1.05,pi*.5*i,24);
 }
 // The source artwork has two separate outlines. Build a closed solid for
 // each, with a polished narrow front lip and a darker back lip.
 for(const {xy,face} of emblemContours){
   const n=xy.length/2,depth=.56
   const verts=Array.from({length:n},(_,i)=>[(xy[i*2]-7994.5)/9289.6,(5414.2-xy[i*2+1])/9289.6])
   const sides=verts.map(([x,y],i)=>{
     const [u,v]=verts[(i+1)%n],len=Math.hypot(v-y,u-x)
     return [(y-v)/len,(u-x)/len,len]
   })
   const bevel=verts.map(([x,y],i)=>{
     const [a,b,len]=sides[i],[c,d,prev]=sides.at(i-1)
     const f=Math.min(.010,.41*len,.41*prev)/Math.max(.68,1+a*c+b*d)
     return [x-(a+c)*f,y-(b+d)*f]
   })
   // Present the mark at the same oblique angle on every overview.
   const pose=(i,z,lip=false)=>{
     const [x,y]=(lip?bevel:verts)[i],u=x*markWidth,h=y*markWidth
     const a=-.35,b=emblemOnly?.31:.425
     const tx=u*cos(a)+z*sin(a),tz=z*cos(a)-u*sin(a)
     const ty=h*cos(b)+tz*sin(b),forward=tz*cos(b)-h*sin(b)
     return [tx*cos(cam.yaw)-forward*sin(cam.yaw),markY+ty,tx*sin(cam.yaw)+forward*cos(cam.yaw),
       (x*928.96+519.45)/1040,(521.42-y*928.96)/1040]
   }
   const front=[],edge=[],rear=[],back=[]
   for(let j=0;j<n;j++){
     front.push(pose(j,depth*.5,true));edge.push(pose(j,depth*.5-.044))
     rear.push(pose(j,-depth*.5+.024));back.push(pose(j,-depth*.5,true))
   }
   id=-1;tone=1;lit=1
   type=10;for(const i of face)pt(...front[i])
   type=12;for(const i of face)pt(...back[i])
   for(let j=0;j<n;j++){
     const k=(j+1)%n
     const wall=(a,b,material)=>{
       type=material;tone=sides[j][0];lit=sides[j][1]
       for(const q of [a[j],a[k],b[k],a[j],b[k],b[j]])pt(...q)
     }
     wall(front,edge,11);wall(edge,rear,12);wall(rear,back,13)
   }
 }
 return out.subarray(0,index);
}

function* initGL(canvas,scene){
 const {emblemOnly,solo}=scene;
 const gl=canvas.getContext('webgl2',{alpha:scene.retain,preserveDrawingBuffer:scene.retain,depth:false,antialias:false,powerPreference:'default'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const header=`#version 300 es
 precision highp float;
 uniform vec2 size;
 uniform float t;
 uniform float entrance;
 `;
 const proj=`
 uniform vec4 orbit,focus;
 uniform vec2 stretch;
 vec4 cam(vec3 pos){
   vec3 a=pos-vec3(focus.x,0.,focus.y);
   float x=a.x*orbit.x+a.z*orbit.y, z=a.z*orbit.x-a.x*orbit.y;
   float depth=z*orbit.w+a.y*orbit.z;
   float y=a.y*orbit.w-z*orbit.z;
   float w=1.-depth/75.;
   return vec4(x*stretch.x+focus.w*w,y*stretch.y+(1.-2.*focus.z)*w,-depth*.013,w);
 }
 `;
 function compile(vertex,fragment){
   const program=gl.createProgram(),uniforms={};
   for(const [src,typ] of [[vertex,gl.VERTEX_SHADER],[fragment,gl.FRAGMENT_SHADER]]){
     const shader=gl.createShader(typ);gl.shaderSource(shader,header+src);gl.compileShader(shader);
     if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
     gl.attachShader(program,shader);gl.deleteShader(shader);
   }
   gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   for(let i=0;i<gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);i++){
     const key=gl.getActiveUniform(program,i).name;
     uniforms[key.split('[')[0]]=gl.getUniformLocation(program,key);
   }
   return Object.assign(uniforms,{use(){gl.useProgram(program)}});
 }
 yield;
 const main=compile(proj+`
 layout(location=0) in vec3 pos;
 layout(location=1) in vec2 uv;
 layout(location=2) in vec4 info;
 uniform vec4 blocks[42];
 uniform float picked;
 out vec2 v;
 flat out vec4 style;
 flat out vec3 tint;
 out vec3 wp;
 flat out float amount;
 void main(){
   wp=pos;
   v=uv;
   style=info;
   tint=vec3(.18,.8,1.);
   amount=1.;
   float id=info.y;
   if(id>=0.){
     vec4 b=blocks[int(id)];
     if(b.a<0.){gl_Position=vec4(3.,3.,3.,1.);return;}
     tint=b.rgb;
     if(wp.y>.53)wp.y=.53+(wp.y-.53)*b.a;
     v.y*=b.a;
     if(abs(picked-floor(id/6.))<.1){amount=1.18+.043*cos(2.7*t);tint+=vec3(.086);}
   }else if(id<=-2.){
     vec4 b=blocks[int(-id)+34];
     tint=b.rgb;
     amount=b.a*(abs(picked+id+2.)<.1?1.32:1.);
   }
   if(id>=0.){
     float phase=.045+.012*floor(id/6.);
     float rise=smoothstep(phase,.76,entrance);
     wp.y=.35+(wp.y-.35)*(.82+.18*rise);
     amount*=.82+.18*rise;
     float pulse=fract(t*${pulseRate}-floor(id/6.)/6.+.5)-.5;
     amount+=.081*smoothstep(-.075,0.,pulse)*(1.-smoothstep(0.,.24,pulse));
   }
   if(info.x>=10.){
     float reveal=smoothstep(.43,.93,entrance);
     wp.y+=.102*sin(t*.96)-.26*(1.-reveal);
   }
   gl_Position=cam(wp);
 }
 `,`
 uniform sampler2D emblem;
 in vec2 v;
 flat in vec4 style;
 flat in vec3 tint;
 in vec3 wp;
 flat in float amount;
 out vec4 frag;
 float hash(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float dash(float x,float w){
   float fw=max(fwidth(x),.001);
   return 1.-smoothstep(w,w+fw*.65,abs(fract(x+.5)-.5));
 }
 void main(){
   float kind=style.x, id=style.y, k=style.z, l=style.w;
   vec3 col=vec3(0.);
   float farFade=smoothstep(10.,28.,length(wp.xz));
   vec3 haze=vec3(.024,.064,.119);
   // The same reflection crosses the enamel, bevel and side wall.
   float sheen=0.;
   if(kind>=10.)sheen=pow(.5+.5*cos(6.28318*(v.x*.82+v.y*.43)-t*.61),12.);
   if(kind==0.){
     vec2 cell=abs(fract(v*.25+.5)-.5)*4.;
     float lane=min(cell.x,cell.y),road=max(cell.x,cell.y);
     float signLane=cell.x<cell.y?sign(fract(v.x*.25+.5)-.5):sign(fract(v.y*.25+.5)-.5);
     float s=cell.x<cell.y?v.y:v.x;
     float w=max(.011,fwidth(lane)*.42);
     col=vec3(.023,.065,.135)+vec3(.018,.06,.106)*(1.-smoothstep(.12,.37,lane));
     col+=vec3(.044,.19,.30)*(1.-smoothstep(.008,w+.01,abs(lane-.221)));
     col+=vec3(.062,.21,.32)*dash(s*2.45,.19)*(1.-smoothstep(0.,w+.008,lane));
     col+=vec3(.03,.075,.11)*max(dash(v.x,.01),dash(v.y,.01));
     float route=floor((cell.x<cell.y?v.x:v.y)*.25+.5);
     float seed=hash(vec2(route,signLane));
     float a=fract(s*signLane*.173-t*(.17+.13*seed)+seed*13.);
     vec3 lamps=signLane<0.?vec3(.99,.46,.23):vec3(.43,.87,1.);
     col+=lamps*(1.-smoothstep(.01,.045+w,abs(lane-.109)))*pow(a,31.)*(.45+seed);
     col+=vec3(.018,.068,.12)*(1.-smoothstep(.04,.57,road));
     float radius=length(wp.xz);
     col*=.55+.13*smoothstep(3.,6.,radius);
     // Soft pool of light on the pavement under the exchange.
     col+=vec3(.006,.118,.20)*exp(-abs(radius-3.25)*1.12);
     col*=.83+.17*smoothstep(0.,1.,entrance*2.2-radius*.046);
     // Light reflected by the street around the nearest chamfered island.
     // Fold the 60-degree sectors once instead of six lights per pixel.
     ${emblemOnly?'':solo?'float dist=length(wp.xz);vec3 spill=vec3('+districtTints[scene.sites[0].design].join(',')+');':`
       vec2 quadrant=abs(wp.xz);
       bool axis=quadrant.x<.57735*quadrant.y;
       float dist=length(quadrant-(axis?vec2(0.,9.35):vec2(8.097,4.675)));
       vec3 spill=axis?(wp.z>0.?vec3(1.,.41,.12):vec3(.1,.38,1.)):
         wp.x>0.?(wp.z>0.?vec3(.31,.38,1.):vec3(.06,.82,.99)):
         wp.z>0.?vec3(.12,.78,.55):vec3(.68,.36,.98);
     `}
     ${emblemOnly?'':'col+=spill*(.063+.048*dash(v.y*1.75,.04))*exp(-abs(dist-2.48)*1.24);'}
     ${emblemOnly?'col*=.47;col+=vec3(.0,.14,.23)*exp(-radius*.27);':''}
   }else if(kind==1.){
     col=vec3(.039,.107,.184)*(.50+.75*l)*k;
     if(l>1.){
       col+=vec3(.014,.032,.054)*dash((wp.x+wp.z)*4.,.065);
       col+=tint*.062*exp(-abs(wp.y-.48)*5.);
     }
   }else if(kind==2.){
     vec2 coord=v*vec2(7.6,9.5);
     float h=hash(floor(coord)+k*47.);
     float win=(1.-dash(coord.x,.103))*(1.-dash(coord.y,.125));
     col=vec3(.041,.095,.167)*(.5+.66*l)*(.72+.45*k);
     if(l<1.){
       vec3 glow=mix(vec3(.13,.47,.82),vec3(.52,.72,.99),k);
       if(k>.946)glow=vec3(.98,.64,.32);
       float finite=1.-smoothstep(.42,1.05,max(fwidth(coord.x),fwidth(coord.y)));
       col+=glow*(.032+pow(h,5.)*.73)*win*(.6+.54*l)*finite;
       col+=glow*.033*(1.-finite);
     }else{
       col+=vec3(.011,.021,.036)*hash(floor(wp.xz*6.));
       col+=vec3(.041,.076,.125)*step(.87,k);
       col*=.62+.39*smoothstep(.07,.74,wp.y);
     }
   }else if(kind==3.){
     col=vec3(.89,.39,.26)*(.72+.24*sin(t*3.+k*21.));
   }else if(kind==4.){
     col=tint*amount*k*(.61+.35*l)+vec3(.03,.04,.092);
     if(k>1.05)col+=vec3(.105)*k;
     // Slowly travelling highlights on the luminous base and roof edges.
     if(id!=-1.){
       float route=wp.x*.54+wp.z*.42+wp.y*.15-t*.92;
       col+=tint*(.27+.33*k)*pow(.5+.5*cos(route),8.);
     }
   }else if(kind==5.||kind==6.){
     float stripe=kind==5.?1.:0.;
     vec2 coord=v*vec2(6.+stripe*1.5,5.95);
     // Vary lit rooms between adjacent faces, especially on cylindrical towers.
     float pane=id*29.+floor(l*64.)*13.;
     float h=hash(floor(coord)+pane);
     float hh=hash(vec2(floor(coord.x),pane));
     float shimmer=.52+.48*sin(wp.x*3.5+wp.z*2.2+wp.y*.9);
     // Avoid single-pixel window shimmer on high density, small screens.
     float footprint=max(fwidth(coord.x),fwidth(coord.y));
     float detail=1.-smoothstep(.36,1.04,footprint);
     float jamb=dash(coord.x,.04),floorLine=dash(coord.y,.081);
     float windows=mix(.51,(1.-jamb)*(1.-floorLine),detail);
     h=mix(.565,h,detail);
     hh=mix(.5,hh,detail);
     vec3 dark=vec3(.025,.055,.112);
     // Cool, reflected light on smoked glass, with a darker base.
     float sky=smoothstep(.5,4.45,wp.y);
     float reflection=pow(.5+.5*cos(wp.x*1.6+wp.z*.89+wp.y*.54-t*.17),8.);
     float bevel=1.-smoothstep(.0,max(.02,fwidth(v.x)*1.3),v.x);
     float mullions=mix(jamb,floorLine,stripe)*detail;
     col=dark+tint*(.15+.17*shimmer+.09*hh+.12*sky)*(.23+.92*l);
     col+=mix(tint,vec3(.69,.89,1.),.58)*(.078*sky+.202*reflection)*(.28+.83*l);
     col*=1.-.33*floorLine*detail;
     col+=tint*(.085+.69*pow(h,3.4))*windows*(.52+.69*l);
     vec3 room=mix(vec3(.97,.83,.61),vec3(.71,.91,1.),step(.28,hh));
     // A soft pool under each lintel. Suppress subpixel detail at distance.
     float roomLight=.68+.16*detail*(smoothstep(.26,.78,fract(coord.y))-.5);
     col+=mix(room,tint,.35)*windows*smoothstep(.79,.985,h)*roomLight;
     col+=mix(tint,vec3(.7,.87,1.),.39)*(.132*mullions+.4*bevel);
     float band=.5+.5*cos(wp.y*1.58-t*1.32+wp.x*.34+wp.z*.41);
     col+=tint*windows*.16*pow(band,9.);
     col*=amount*(.64+.36*smoothstep(.35,1.6,wp.y));
   }else if(kind==7.){
     float facet=smoothstep(-.6,.6,v.x+v.y*.42);
     col=tint*(.15+.24*facet)+vec3(.03,.06,.085);
     col+=vec3(.09,.11,.14)*pow(.5+.5*cos(v.x*5.+v.y*2.+id),6.);
     if(l>1.){
       // Sky reflected in the roof, above a darker reveal at its edge.
       float strip=abs(v.x+v.y*.42+.07*mod(id,5.)-.12);
       float gloss=1.-smoothstep(.0,.155,strip);
       col+=mix(tint,vec3(.72,.86,1.),.58)*.066*gloss;
     }else col*=.68+.24*l;
   }else if(kind==8.){
     col=tint*k*(.19+.74*dash(v.x*15.279,.105))*(.85+.15*sin(v.x*3.-t*.74));
   }else if(kind==9.){
     col=tint*k*(.48+.26*sin(t*.76+v.x*3.))+vec3(.075);
   }else if(kind==10.){
     // UV coordinates refer to the same approved symbol as the page header.
     vec3 paint=texture(emblem,v).rgb;
     float crest=smoothstep(.56,.72,paint.g);
     float polish=sheen*sheen*sheen;
     float silk=pow(.5+.5*cos((v.y-v.x*.39)*9.+.45*sin(t*.57)),4.);
     vec3 enamel=paint*vec3(.99,.97,1.04)+vec3(.012,.061,.133);
     col=enamel+vec3(.097,.128,.149)*sheen+vec3(.076,.084,.088)*polish+vec3(.03,.055,.05)*crest;
     col+=vec3(.021,.069,.136)*silk + vec3(.029,.051,.081)*(1.-v.y);
   }else if(kind==11.||kind==13.){
     float rim=clamp(.616+.21*l-.29*k+.12*cos(11.*v.x+t*.73)+.18*sheen,.2,1.);
     col=mix(vec3(.07,.51,.95),vec3(.95,1.,1.),rim)*(kind==11.?1.:.73);
   }else{
     float glint=.5+.5*cos(l*3.-k*1.6+v.y*4.+t*.45);
     float edge=clamp(.33+.29*k+.16*l+.52*pow(glint,6.),.11,1.);
     float satin=pow(.5+.5*cos(16.*v.x-7.*v.y+t*.47),17.);
     col=mix(vec3(.007,.036,.117),vec3(.107,.46,.82),edge)+vec3(.16,.24,.32)*satin;
     col+=vec3(.038,.084,.113)*sheen;
   }
   ${solo?'':'if(kind<10.&&length(wp.xz)<3.5&&wp.y>0.)col*=.74+.075*sin(t*1.08);'}
   if(kind>=10.)col*=.84+.16*smoothstep(.12,.83,entrance);
   if(kind==1.&&id==-1.&&length(wp.xz)<3.2){
     float reflection=exp(-dot(wp.xz,wp.xz)*.53);
     col+=vec3(.02,.20,.37)*reflection*(.83-.16*sin(t*1.08));
   }
   // Pearl finish for the six districts only. Keep the central enamel and skyline intact.
   if(id!=-1.){
     float lightness=dot(col,vec3(.245,.62,.135));
     vec3 pearl=lightness*vec3(.96,1.,1.06);
     col=mix(col,pearl,.193);
     col*=mix(.981,.819,smoothstep(.19,.96,max(max(col.r,col.g),col.b)));
   }
   col=mix(col,haze,farFade*(1.28-.315*farFade));
   frag=vec4(col,1.);
 }
 `);
 yield;
 const lines=solo||emblemOnly?null:compile(proj+`
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 rgb;
 layout(location=2) in vec3 params;
 out vec3 color;
 out vec3 v;
 out float side;
 void main(){
   int corner=gl_VertexID%6;
   side=(corner==0||corner==2||corner==3)?-1.:1.;
   v=params;color=rgb;
   gl_Position=cam(position);
   gl_PointSize=clamp(2.*stretch.x*size.x/75.,1.,4.);
 }
 `,`
 in vec3 color;
 in vec3 v;
 in float side;
 out vec4 frag;
 void main(){
   if(v.z<0.){
     float glow=.5+.47*sin(t*1.4+v.x);
     frag=vec4(color*glow,1.);
   }else{
     // Feather the head and tail across the wrap point, without a hard cut.
     vec2 s=fract(vec2(v.x-t*${pulseRate}+v.y)+vec2(.5,.92))-.5;
     float edge=smoothstep(0.,.042,v.x)*smoothstep(0.,.042,1.-v.x);
     float streak=smoothstep(-.132,0.,s.x)*(1.-smoothstep(0.,.03,s.x))
                 +.42*smoothstep(-.067,0.,s.y)*(1.-smoothstep(0.,.023,s.y));
     float tip=1.-smoothstep(0.,.026,abs(s.x));
     float coverage=1.-smoothstep(.25,1.,abs(side));
     frag=vec4((.53+.47*smoothstep(.22,.87,entrance))*(color*(v.z+.77*streak)+vec3(.61)*tip)*edge*coverage,1.);
   }
 }
 `);
 const post=`out vec2 uv;
 void main(){
   uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(uv*2.-1.,0.,1.);
 }`;
 yield;
 const blur=compile(post,`in vec2 uv;
 uniform sampler2D src;
 uniform vec2 stepXY;
 uniform bool cut;
 out vec4 frag;
 vec3 readC(vec2 p){
   vec3 x=texture(src,p).rgb;
   if(cut)x*=smoothstep(.26,.79,max(max(x.r,x.g),x.b));
   return x;
 }
 void main(){
   vec3 val=readC(uv)*.227027;
   val+=(readC(uv-stepXY*1.384615)+readC(uv+stepXY*1.384615))*.316216;
   val+=(readC(uv-stepXY*3.230769)+readC(uv+stepXY*3.230769))*.07027;
   frag=vec4(val,1.);
 }`);
 const final=compile(post,`in vec2 uv;
 uniform sampler2D src,small,wide;
 out vec4 frag;
 void main(){
   vec3 c=texture(src,uv).rgb;
   vec3 bloom=texture(small,uv).rgb*.285+texture(wide,uv).rgb*.59;
   c+=bloom*(1.-c*.74);
   vec2 q=(uv-.5)*vec2(1.,.95);
   c*=1.-.68*dot(q,q);
   c+=vec3(.015,.043,.077)*uv.y;
   c+=.009*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5);
   frag=vec4(c,1.);
 }`);
 function vao(pattern,data){
   const ar=gl.createVertexArray(),buf=gl.createBuffer();gl.bindVertexArray(ar);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
   if(data)gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
   let off=0;
   pattern.forEach((count,i)=>{
     gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,count,gl.FLOAT,false,36,off*4);
     off+=count;
   });
   gl.bindVertexArray(null);
   return {ar,buf,count:data?data.length/9:0};
 }
 yield;
 let payload=yield* mesh(scene);
 const buildings=vao([3,2,4],payload);payload=null;
 const paths=lines?vao([3,3,3]):null;
 const paint=gl.createTexture();
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,paint);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([8,96,195,255]));
 if(!solo){
   const apply=photo=>{
     if(gl.isContextLost())return;
     gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,paint);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
     gl.generateMipmap(gl.TEXTURE_2D);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.activeTexture(gl.TEXTURE0);
   };
   if(scene.art)apply(scene.art);
   else {
     const photo=new Image();
     photo.onload=()=>{apply(photo);update()};
     photo.src=emblemImage;
   }
 }
 gl.activeTexture(gl.TEXTURE0);
 let targets=[],width=0,height=0,aa=null,uploaded;
 const samples=Math.min(gl.getParameter(gl.MAX_SAMPLES),4);
 function target(w,h,depth,ms){
   const frame=gl.createFramebuffer();
   gl.bindFramebuffer(gl.FRAMEBUFFER,frame);
   const rb=[];
   function storage(fmt,slot){
     const r=gl.createRenderbuffer();rb.push(r);gl.bindRenderbuffer(gl.RENDERBUFFER,r);
     gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,fmt,w,h);
     gl.framebufferRenderbuffer(gl.FRAMEBUFFER,slot,gl.RENDERBUFFER,r);
   }
   let tex;
   if(ms)storage(gl.RGBA8,gl.COLOR_ATTACHMENT0);
   else{
     tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
   }
   if(depth)storage(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Frame buffer unsupported');
   return {frame,tex,w,h,dispose(){gl.deleteFramebuffer(frame);if(tex)gl.deleteTexture(tex);rb.forEach(x=>gl.deleteRenderbuffer(x))}};
 }
 function resize(w,h,eco){
   // Downsizing a slow device must not accidentally turn 4x MSAA back on.
   const ms=!eco&&w*h<1840000&&scene.highQuality?samples:0;
   if(w===width&&h===height&&!!ms===!!aa)return;
   if(canvas.width!==w)canvas.width=w;
   if(canvas.height!==h)canvas.height=h;
   width=w;height=h;
   targets.forEach(x=>x.dispose());aa?.dispose();aa=null;
   if(ms)aa=target(w,h,true,ms);
   targets=[target(w,h,!ms,0),...[2,2,6,6].map(d=>target(Math.max(1,w/d|0),Math.max(1,h/d|0),false,0))];
 }
 const tex=(unit,target)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,target.tex)};
 function draw(cam,time,arr,active,arcs,particles){
   // Never resize the onscreen buffer in a different task from its first draw.
   if(!cam.pw||!cam.ph||gl.isContextLost())return;
   resize(cam.pw,cam.ph,cam.eco);
   const {yaw,pitch,x,z,cy,sx,sy,w,h}=cam;
   const bind=sh=>{
     sh.use();gl.uniform1f(sh.entrance,cam.entrance??1);gl.uniform2f(sh.size,width,height);gl.uniform1f(sh.t,time);
     gl.uniform4f(sh.orbit,cos(yaw),sin(yaw),sin(pitch),cos(pitch));
     gl.uniform4f(sh.focus,x,z,cy,cam.cx*2-1);gl.uniform2f(sh.stretch,sx*2/w*(cam.zoom||1),sy*2/h*(cam.zoom||1));
   };
   const base=targets[0];
   gl.bindFramebuffer(gl.FRAMEBUFFER,(aa||base).frame);
   gl.viewport(0,0,width,height);
   gl.clearColor(.014,.038,.084,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
   bind(main);tex(3,{tex:paint});gl.uniform1i(main.emblem,3);gl.uniform4fv(main.blocks,arr);gl.uniform1f(main.picked,active);
   gl.bindVertexArray(buildings.ar);gl.drawArrays(gl.TRIANGLES,0,buildings.count);
   if(lines&&arcs.length){
     gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
     bind(lines);gl.bindVertexArray(paths.ar);gl.bindBuffer(gl.ARRAY_BUFFER,paths.buf);
     if(uploaded!==arcs.version){gl.bufferData(gl.ARRAY_BUFFER,arcs,gl.DYNAMIC_DRAW);uploaded=arcs.version;}
     gl.drawArrays(gl.TRIANGLES,0,arcs.length/9-particles);
     if(particles)gl.drawArrays(gl.POINTS,arcs.length/9-particles,particles);
   }
   gl.bindVertexArray(null);gl.depthMask(true);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
   if(aa){
     gl.bindFramebuffer(gl.READ_FRAMEBUFFER,aa.frame);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,base.frame);
     gl.blitFramebuffer(0,0,width,height,0,0,width,height,gl.COLOR_BUFFER_BIT,gl.NEAREST);
   }
   blur.use();gl.uniform1i(blur.src,0);
   for(let i=1;i<=4;i++){
     const a=targets[i-1],b=targets[i],r=i>2?1.63:1.1;
     gl.bindFramebuffer(gl.FRAMEBUFFER,b.frame);gl.viewport(0,0,b.w,b.h);
     tex(0,a);gl.uniform1i(blur.cut,i===1);
     gl.uniform2f(blur.stepXY,i%2?r/b.w:0,i%2?0:r/b.h);gl.drawArrays(gl.TRIANGLES,0,3);
   }
   final.use();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,width,height);
   tex(0,base);tex(1,targets[2]);tex(2,targets[4]);
   gl.uniform1i(final.src,0);gl.uniform1i(final.small,1);gl.uniform1i(final.wide,2);gl.drawArrays(gl.TRIANGLES,0,3);
 }
 return {draw,bounds:scene.bounds};
}
function project3(x,y,z){
 const dx=x-cam.x,dz=z-cam.z;
 const u=dx*cos(cam.yaw)+dz*sin(cam.yaw),r=dz*cos(cam.yaw)-dx*sin(cam.yaw);
 const d=r*cos(cam.pitch)+y*sin(cam.pitch),f=1/(1-d/75);
 return {x:cam.w*cam.cx+u*cam.sx*f,y:cam.h*cam.cy+(r*sin(cam.pitch)-y*cos(cam.pitch))*cam.sy*f,d,f};
}
let ribbonBuffer;
function lineData(){
 if(!ribbonBuffer)ribbonBuffer=new Float32Array(arcs.length*52*6*9+particles.length);
 ribbonBuffer.version=(ribbonBuffer.version||0)+1;
 let cursor=0;
 for(const a of arcs){
   let [x,y,z]=a.a,[u,v,w]=a.b;
   if(a.i!==undefined){y=.66+params[4*a.i+3];v=.66+params[4*a.j+3]}
   if(!a.points){
   const points=[];
   const dx=u-x,dz=w-z;
   const length=Math.hypot(dx,dz);
   const offset=a.i!==undefined?.065:.019;
   const n=52;
   for(let j=0;j<=n;j++){
     const q=j/n,bend=4*q*(1-q);
     const r=x+dx*q+dz*offset*bend,s=y+(v-y)*q+a.lift*bend,h=z+dz*q-dx*offset*bend;
     points.push([r,s,h]);
   }
   a.points=points;
   }
   const points=a.points,n=points.length-1;
   // Ribbon basis is perpendicular to the path in camera space.
   let dx=0,dy=0,dz=0;
   for(let j=0;j<=n;j++){
     const A=points[j],B=points[j+1]||A,C=points[j-1]||A;
     const xx=B[0]-C[0],yy=B[1]-C[1],zz=B[2]-C[2];
     const nx=cos(cam.yaw)*xx+sin(cam.yaw)*zz;
     const ny=cos(cam.pitch)*yy-sin(cam.pitch)*(cos(cam.yaw)*zz-sin(cam.yaw)*xx);
     const scale=Math.max(a.thick*1.38,1.6/Math.max(1,Math.min(cam.sx,cam.sy)))*.5/(Math.hypot(nx,ny)||1);
     const off=[(-ny*cos(cam.yaw)+nx*sin(cam.pitch)*sin(cam.yaw))*scale,nx*cos(cam.pitch)*scale,(-ny*sin(cam.yaw)-nx*sin(cam.pitch)*cos(cam.yaw))*scale];
     if(j){
       // Two triangles between consecutive samples, sharing a preallocated buffer.
       for(let k=0;k<6;k++){
         const prev=k<2||k===4,sign=k===0||k===2||k===3?-1:1;
         const src=prev?C:A;
         ribbonBuffer[cursor++]=src[0]+sign*(prev?dx:off[0]);
         ribbonBuffer[cursor++]=src[1]+sign*(prev?dy:off[1]);
         ribbonBuffer[cursor++]=src[2]+sign*(prev?dz:off[2]);
         ribbonBuffer[cursor++]=a.clr[0];ribbonBuffer[cursor++]=a.clr[1];ribbonBuffer[cursor++]=a.clr[2];
         ribbonBuffer[cursor++]=(prev?j-1:j)/n;ribbonBuffer[cursor++]=a.phase;ribbonBuffer[cursor++]=a.intensity;
       }
     }
     dx=off[0];dy=off[1];dz=off[2];
   }
 }
 ribbonBuffer.set(particles,cursor);return ribbonBuffer;
}

// The same scene and shaders run on the window or a dedicated rendering thread.
if(typeof document==='undefined'){
 let engine,ribbon,params
 self.onmessage=({data:m})=>{
   try{
     if(m.canvas){
       m.canvas.addEventListener('webglcontextlost',()=>self.postMessage('lost'))
       const iterator=initGL(m.canvas,m.scene)
       let frame
       do{frame=iterator.next()}while(!frame.done)
       engine=frame.value;params=m.params;m.scene.art?.close()
       self.postMessage({ready:true,bounds:engine.bounds})
     }else if(m.cam){
       if(m.arcs){ribbon=m.arcs;ribbon.version=m.version}
       engine.draw(m.cam,m.time,params,m.active??-1,ribbon,0)
       self.postMessage('painted')
     }
   }catch{self.postMessage('lost')}
 }
}
