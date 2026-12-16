const pi=Math.PI, tau=pi*2, cos=Math.cos,sin=Math.sin;
const gridYaw=.52, cc=cos(gridYaw),ss=sin(gridYaw);
function local(x,z,a=gridYaw){return [x*cos(a)-z*sin(a),x*sin(a)+z*cos(a)]}
function mesh(){
 let out=new Float32Array(1000000),index=0,seed=9247;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const smallBanner=matchMedia('(max-width:680px)').matches;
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
 for(let ix=-10;ix<10;ix++)for(let iz=-10;iz<10;iz++){
   const x=ix*4+2,z=iz*4+2,center=Math.hypot(x,z);
   if(center>(sites.length===1?15:smallBanner?24:30))continue;
   const [ax,az]=local(x,z);anchor(ax,az);
   const lots=smallBanner&&center>13?2:rand()>.74?3:4,step=3.42/lots;
   const block=.35+rand()*.9;
   for(let i=0;i<lots;i++)for(let j=0;j<lots;j++){
     const u=(i+.5)*step-1.71,v=(j+.5)*step-1.71;
     const [x1,z1]=local(u,v),xx=ax+x1,zz=az+z1;
     const r=Math.hypot(xx,zz);
     if(r<3.6||rand()<.12||sites.some(o=>Math.abs((xx-o.x)*cc+(zz-o.z)*ss)<3.56&&Math.abs((zz-o.z)*cc-(xx-o.x)*ss)<3.02))continue;
     const edge=clamp((r-9)/7,0,1),tall=.14+edge*.7;
     const h=.035+(rand()**2)*block*tall+(rand()<.055?rand()*edge*2.7:0);
     const w=(.46+rand()*.49)*step,d=(.48+rand()*.45)*step;
     const p=rand();
     prism(u,v,w,d,0,h,2,-1,p);
     if(h>.52)prism(u+.025,v,w*.7,d*.76,h,.06+rand()*.14,2,-1,p);
     if(h>1.23)prism(u,v,.028,.028,h+.07,.32,3,-1,rand()*.8);
   }
 }
 for(let d=0;d<sites.length;d++){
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
     const style=(k+(team.design??d*2))%6;
     const tower=(x,z,w,d,y,h,f,p=1,b=0,n=0,a=0,roof=0)=>prism(ux+x,vz+z,w,d,y,h,f,t,p,b,n,a,roof);
     tower(0,0,1.435,1.43,.354,.09,1,1.36,.13);
     tower(0,0,1.382,1.38,.444,.035,4,.78,.12);
     tower(0,0,1.31,1.31,.479,.055,1,1.15,.12);
     // Floor heights above y=.53 are dynamic. Sculptural heights only.
     const wing=(x,z,w,d,start,end,b=.055,n=0,style=5)=>{
       tower(x,z,w,d,.53+start,end-start-.028,style,.98,b,n,0,1);
       tower(x,z,w+.017,d+.017,.53+end-.035,.035,4,1.4,b,n);
       tower(x,z,w-.05,d-.05,.53+end,.014,7,.78,b,n);
       if(end-start>.6){
         tower(x+.026,z,w*.51,d*.46,.54+end,.041,1,1,b*.38,n);
         tower(x+.026,z,w*.42,d*.36,.58+end,.012,4,.54,b*.38,n);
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
       wing(0,0,1.18,1.18,0,.94,0,12,5);
       tower(0,0,1.22,1.22,.57,.083,4,.55,0,12);
       tower(0,0,1.19,1.19,1.32,.019,4,.82,0,12);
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
 if(sites.length===1)return out.subarray(0,index);
 // Central exchange
 anchor(0,0,0);
 const disk=(r,y,h,f,p)=>prism(0,0,r*2,r*2,y,h,f,-1,p,0,96);
 disk(3.19,.0,.145,1,1);
 disk(3.03,.145,.034,4,.72);
 disk(2.995,.179,.16,1,1);
 disk(2.67,.34,.045,4,.94);
 disk(2.61,.385,.09,1,1.03);
 disk(1.995,.475,.12,1,.78);
 disk(1.57,.595,.052,4,1.24);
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
 ring(.89,.03,.887,4,1.44);ring(.6,.091,.89,8,1.16);
 for(let i=0;i<4;i++){
   ring(2.56,.045,.5,9,1.12,1.08,pi*.5*i,30);
   ring(1.96,.053,.695,9,.84,1.15,pi*.5*i,24);
   ring(1.15,.025,1.09,9,1.08,1.05,pi*.5*i,24);
 }
 // Floating faceted core in three layers
 for(let i=0;i<3;i++){
   const r=1.31-i*.11,y=1.32+i*.29;
   prism(0,0,r*1.48,r*1.48,y,.143,10,-1,.58+.13*i,.06,0,pi*.25,11);
   prism(0,0,r*1.5,r*1.5,y+.14,.028,10,-1,1.63,.06,0,pi*.25,11);
 }
 return out.subarray(0,index);
}

function initGL(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,depth:true,antialias:false,powerPreference:'default'});
 if(!gl)throw Error('WebGL 2 unavailable');
 const header=`#version 300 es
 precision highp float;
 uniform vec2 size;
 uniform float t;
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
     if(abs(picked-id)<.1){amount=1.105+.105*cos(3.4*t);tint+=vec3(.055);}
   }else if(id<=-2.){
     vec4 b=blocks[int(-id)+34];
     tint=b.rgb;
     amount=b.a;
   }
   gl_Position=cam(wp);
 }
 `,`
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
   float farFade=smoothstep(10.,34.,length(wp.xz));
   vec3 haze=vec3(.025,.060,.124);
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
   }else if(kind==1.){
     col=vec3(.046,.114,.20)*(.53+.7*l)*k;
     if(l>1.)col+=vec3(.012,.026,.046)*dash((wp.x+wp.z)*5.,.12);
   }else if(kind==2.){
     vec2 coord=v*vec2(7.6,9.5);
     float h=hash(floor(coord)+k*47.);
     float win=(1.-dash(coord.x,.103))*(1.-dash(coord.y,.125));
     col=vec3(.045,.102,.187)*(.5+.66*l)*(.7+.43*k);
     if(l<1.){
       vec3 glow=mix(vec3(.13,.47,.82),vec3(.52,.72,.99),k);
       if(k>.946)glow=vec3(.98,.64,.32);
       col+=glow*(.08+pow(h,5.)*.72)*win*(.6+.54*l);
     }else{
       col+=vec3(.021,.036,.07)*hash(floor(wp.xz*7.));
       col+=vec3(.052,.097,.15)*step(.84,k);
     }
   }else if(kind==3.){
     col=vec3(.89,.39,.26)*(.72+.24*sin(t*3.+k*21.));
   }else if(kind==4.){
     col=tint*amount*k*(.61+.35*l)+vec3(.03,.04,.092);
     if(k>1.05)col+=vec3(.17)*k;
     // Slowly travelling highlights on the luminous base and roof edges.
     if(id!=-1.){
       float route=wp.x*.54+wp.z*.42+wp.y*.15-t*.92;
       col+=tint*(.27+.33*k)*pow(.5+.5*cos(route),8.);
     }
   }else if(kind==5.||kind==6.){
     float stripe=kind==5.?1.:0.;
     vec2 coord=v*vec2(8.+stripe*2.,7.8);
     float h=hash(floor(coord)+id*29.);
     float hh=hash(vec2(floor(coord.x),id*.35));
     float shimmer=.52+.48*sin(wp.x*3.5+wp.z*2.2+wp.y*.9);
     float windows=(1.-dash(coord.x,.066))*(1.-dash(coord.y,.095));
     vec3 dark=vec3(.035,.079,.14);
     col=dark+tint*(.104+.25*shimmer+.14*hh)*l;
     col+=tint*(.12+.92*pow(h,2.8))*windows*(.52+.67*l);
     col+=vec3(.47,.66,.71)*windows*step(.89,h)*.59;
     col+=tint*(stripe*dash(coord.y,.019)*.39+(1.-stripe)*dash(coord.x,.056)*.46);
     col+=tint*.56*(1.-smoothstep(.005,.044,v.x));
     float band=.5+.5*cos(wp.y*1.58-t*1.32+wp.x*.34+wp.z*.41);
     col+=tint*windows*.29*pow(band,9.);
     col*=amount*(.64+.36*smoothstep(.35,1.6,wp.y));
   }else if(kind==7.){
     col=tint*.43+vec3(.094,.14,.16);
   }else if(kind==8.){
     col=tint*k*(.19+.89*dash(v.x*19.1,.12));
   }else if(kind==9.){
     col=tint*k+vec3(.24);
   }else if(kind==10.){
     col=vec3(.08,.66,.95)*k*l;
   }else{
     col=vec3(.035,.39,.68)*k*.81+vec3(.02,.09,.10)*sin(5.*v.x+5.*v.y);
   }
   col=mix(col,haze,farFade*.965);
   frag=vec4(col,1.);
 }
 `);
 const lines=compile(proj+`
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 rgb;
 layout(location=2) in vec3 params;
 out vec3 color;
 out vec3 v;
 void main(){
   v=params;color=rgb;
   gl_Position=cam(position);
   gl_PointSize=clamp(2.*stretch.x*size.x/75.,1.,4.);
 }
 `,`
 in vec3 color;
 in vec3 v;
 out vec4 frag;
 void main(){
   if(v.z<0.){
     float glow=.5+.47*sin(t*1.4+v.x);
     frag=vec4(color*glow,1.);
   }else{
     float s=fract(v.x-t*.17+v.y);
     float edge=smoothstep(0.,.042,v.x)*smoothstep(0.,.042,1.-v.x);
     float streak=pow(s,19.)+.66*pow(fract(s+.42),39.);
     frag=vec4((color*(v.z+.63*streak)+vec3(.61)*pow(s,56.))*edge,1.);
   }
 }
 `);
 const post=`out vec2 uv;
 void main(){
   uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(uv*2.-1.,0.,1.);
 }`;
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
   vec3 bloom=texture(small,uv).rgb*.46+texture(wide,uv).rgb*.74;
   c+=bloom*(1.-c*.58);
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
 let payload=mesh();
 const buildings=vao([3,2,4],payload);payload=null;
 const paths=vao([3,3,3]);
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
 function resize(w,h){
   if(w===width&&h===height)return;
   width=canvas.width=w;height=canvas.height=h;
   targets.forEach(x=>x.dispose());aa?.dispose();aa=null;
   const ms=w*h<1700000&&innerWidth>760?samples:0;
   if(ms)aa=target(w,h,true,ms);
   targets=[target(w,h,!ms,0),...[2,2,6,6].map(d=>target(Math.max(1,w/d|0),Math.max(1,h/d|0),false,0))];
 }
 const tex=(unit,target)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,target.tex)};
 function draw(cam,time,arr,active,arcs,particles){
   const {yaw,pitch,x,z,cy,sx,sy,w,h}=cam;
   const bind=sh=>{
     sh.use();gl.uniform2f(sh.size,width,height);gl.uniform1f(sh.t,time);
     gl.uniform4f(sh.orbit,cos(yaw),sin(yaw),sin(pitch),cos(pitch));
     gl.uniform4f(sh.focus,x,z,cy,cam.cx*2-1);gl.uniform2f(sh.stretch,sx*2/w,sy*2/h);
   };
   const base=targets[0];
   gl.bindFramebuffer(gl.FRAMEBUFFER,(aa||base).frame);
   gl.viewport(0,0,width,height);
   gl.clearColor(.014,.038,.084,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
   bind(main);gl.uniform4fv(main.blocks,arr);gl.uniform1f(main.picked,active);
   gl.bindVertexArray(buildings.ar);gl.drawArrays(gl.TRIANGLES,0,buildings.count);
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
   bind(lines);gl.bindVertexArray(paths.ar);gl.bindBuffer(gl.ARRAY_BUFFER,paths.buf);
   if(uploaded!==arcs.version){gl.bufferData(gl.ARRAY_BUFFER,arcs,gl.DYNAMIC_DRAW);uploaded=arcs.version;}
   gl.drawArrays(gl.TRIANGLES,0,arcs.length/9-particles);
   gl.drawArrays(gl.POINTS,arcs.length/9-particles,particles);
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
 return {draw,resize};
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
     const scale=Math.max(a.thick,.96/Math.max(1,Math.min(cam.sx,cam.sy)))*.5/(Math.hypot(nx,ny)||1);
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

