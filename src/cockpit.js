  // 2D-Instrumente. Layout, Beleuchtung, Luftauslässe, Lenkradspeichen, Blende, Zifferblatt.
  const innenraum = {
    spurt:   ["pair","#739dff","double",3,"#252932",0],
    cibo:    ["wide","#ffba76","flat",4,"#343741",0],
    lionet:  ["pair","#ff8c43","cap",3,"#56616e",1],
    nion:    ["wide","#85efcf","round",4,"#474e53",1],
    motte:   ["five","#91da94","round",3,"#392e29",0],
    selene:  ["center","#ff872d","tower",3,"#77818c",1],
    levant:  ["wide","#f0f3db","flat",4,"#3d444b",0],
    zett:    ["pair","#faf8ea","triple",3,"#26262b",0],
    tyrann:  ["pair","#91c7ff","pods",3,"#757b82",0],
    vektor:  ["wide","#ff9845","double",3,"#454c56",1],
    raska:   ["center","#ff5a37","round",3,"#545a61",0],
    kite:    ["wide","#b8ebd9","flat",4,"#393637",0],
    tegra:   ["wide","#ffc050","double",3,"#1f2226",1],
    boxer:   ["center","#8bffbb","cap",3,"#707479",0],
    umbra:   ["pair","#ff942f","wrap",4,"#403c40",0],
    sol:     ["arc","#ffa12b","switch",3,"#243b5a",0],
    kreisel: ["five","#ffe4b9","wrap",3,"#272731",0],
    zephyr:  ["center","#ff9224","pods",3,"#55565a",0],
    aeon:    ["center","#b2e8c6","wrap",3,"#303335",0],
    kuro:    ["pair","#fff3df","mfd",3,"#323642",1]
  };
  // Die lokale +x-Achse des Autos zeigt bei Blick in Fahrtrichtung nach links.
  function cockpitSeite(id){return id==="spurt"||id==="kuro"||id==="kreisel"||id==="tegra" ? -1 : 1}
  function cockpitHUD(ui,id,race,cam){
    let el=ui.innen;
    const show=cam===4&&!race.done&&race.state!=="grid";
    if(!show){
      if(el)el.hidden=true;
      ui.tx.canvas.hidden=false;
      return;
    }
    if(!el||el.parentNode!==ui.hud){
      el=ui.innen=document.createElement("canvas");
      el.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
      ui.hud.prepend(el);
    }
    ui.tx.canvas.hidden=true;
    el.hidden=false;
    const scale=Math.min(devicePixelRatio||1,1920/innerWidth,1080/innerHeight);
    const w=Math.round(scale*innerWidth),h=Math.round(scale*innerHeight);
    if(el.width!==w||el.height!==h){el.width=w;el.height=h}
    zeichneCockpit(el,id,race.me);
  }
  function zeichneCockpit(canvas,id,car){
    const W=canvas.width,H=canvas.height,ctx=canvas.getContext("2d");
    const [layout,light,vent,spokes,trim,white]=innenraum[id];
    const side=cockpitSeite(id),cx=800-side*113,cy=739;
    const engine=MOTOR[id],rpm=drehzahl(engine,car.rpm),speed=Math.round(Math.abs(car.sp)*3.6);
    const ink=white?"#10141c":light, metal="#8a939d",dark="#07090e";
    let c=ctx;
    const gradient=(y,h,...colors)=>{
      const g=c.createLinearGradient(0,y,0,y+h);
      colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
    };
    function paint(fill,line,width=1){
      if(fill){c.fillStyle=fill;c.fill()}
      if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}
    }
    function rect(x,y,w,h,r,f,s,b){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,s,b)}
    function circle(x,y,r,f,s,b){c.beginPath();c.arc(x,y,r,0,Math.PI*2);paint(f,s,b)}
    function path(d,f,s,b){c.beginPath();for(const p of d)c[p.length===6?"bezierCurveTo":p.length===4?"quadraticCurveTo":p===d[0]?"moveTo":"lineTo"](...p);paint(f,s,b)}
    function label(t,x,y,size,color,font="Arial, sans-serif"){
      c.font="bold "+size+"px "+font;c.textAlign="center";c.textBaseline="middle";c.fillStyle=color;c.fillText(t,x,y)
    }
    function dial(x,y,r,max,unit,value,live=false){
      const angle=v=>2.30+4.82*v/max;
      if(!live){
        circle(x,y,r+5,dark,gradient(y-r,r*2,metal,"#212733","#a4acb5"),3);
        circle(x,y,r,white?gradient(y-r,2*r,"#818d99","#fdf4d9","#b3bec1"):gradient(y-r,2*r,"#080a0e","#1a2028","#05060a"));
        const count=unit==="km/h"?max/20:max;
        for(let i=0;i<=count*4;i++){
          let v=i*max/(count*4),a=angle(v),px=Math.cos(a),py=Math.sin(a);
          let color=unit==="×1000"&&v*1000>=engine.red?"#fa3925":ink;
          let l=i%4?.87:.78;
          path([[x+r*.94*px,y+r*.94*py],[x+r*l*px,y+r*l*py]],null,color,i%4?1:2.5);
          if(!(i%4)&&(!((r<68||max>260)&&unit==="km/h")||i%8===0))label(v,x+r*.64*px,y+r*.64*py,r*.19,color);
        }
        label(unit,x,y+r*.42,r*.145,ink)
      }else{
        const a=angle(Math.min(max,Math.max(0,value)));
        c.save();c.translate(x,y);c.rotate(a);
        path([[-r*.18,-2],[r*.83,0],[-r*.18,3]],"#ff3925");
        c.restore();circle(x,y,r*.095,"#171922","#6c6d71",1.3);
      }
    }
    function aux(x,y,r,a,b,value){
      circle(x,y,r+4,"#070b10","#747d88",2);circle(x,y,r,"#151922");
      for(let j=0;j<=8;j++){
        let angle=3.65+j*.263;
        path([[x+r*.75*Math.cos(angle),y+r*.75*Math.sin(angle)],[x+r*.9*Math.cos(angle),y+r*.9*Math.sin(angle)]],null,j===8?"#fb5946":light,1.8);
      }
      label(a,x-r*.58,y+4,r*.34,light);label(b,x+r*.58,y+4,r*.34,light);
      path([[x,y+8],[x+r*.74*Math.cos(value),y+r*.74*Math.sin(value)]],null,"#ff4a26",2.4);
      circle(x,y+8,4,"#676975");
    }
    function instruments(live){
      const max=Math.ceil(engine.red/1000)+1;
      const tach=(x,r)=>dial(cx+x,cy,r,max,"×1000",rpm/1000,live);
      const km=(x,r)=>dial(cx+x,cy,r,["kuro","aeon","zephyr"].includes(id)?320:240,"km/h",speed,live);
      if(layout==="arc"){
        for(let k=0;k<60;k++){
          let a=3.47+2.49*k/59;
          c.save();c.translate(cx+168*Math.cos(a),cy+19+90*Math.sin(a));c.rotate(Math.atan2(90*Math.cos(a),-168*Math.sin(a)));
          rect(-2,-9,4,19,1,k<rpm/166.67?(k>=54?"#ff3725":light):"#492c1b");
          c.restore();if(k%6===0)label(k/6,cx+150*Math.cos(a),cy+19+69*Math.sin(a),13,light);
        }
        label(speed,cx,cy+14,60,light,"monospace");label("km/h",cx+92,cy+17,15,light);
        return;
      }
      if(layout==="center"||layout==="five"){
        tach(0,70);km(-127,50);
        if(!live){
          if(layout==="five"){aux( cx+108,cy-13,28,"C","H",4.64);aux(cx+165,cy+5,23,"E","F",5.2);aux(cx-186,cy-28,19,"L","H",4.9)}
          else{aux(cx+122,cy-14,41,"C","H",4.69);rect(cx+91,cy+34,62,7,2,light)}
        }
      }else{
        let gap=layout==="wide"?68:93;
        tach(-gap,layout==="wide"?59:65);km(gap,layout==="wide"?59:65);
        if(!live&&layout==="wide")for(let s of [-1,1])aux(cx+s*166,cy,30,s<0?"C":"E",s<0?"H":"F",s<0?4.6:5.25);
        if(!live&&layout==="pair")for(let s of [-1,1])aux(cx+s*22,cy-48,16,s<0?"C":"E",s<0?"H":"F",4.8);
      }
    }
    function air(x,y,w,h,round){
      rect(x-w/2-5,y-h/2-5,w+10,h+10,round?h/2+5:9,"#080b10",metal,2);
      c.save();rect(x-w/2,y-h/2,w,h,round?h/2:5,dark);c.clip();
      for(let j=-h/2+5;j<h/2;j+=9)rect(x-w/2,y+j,w,5,1,gradient(y+j,5,"#55606c","#151a20"));
      rect(x-13,y-4,26,8,2,"#222933",metal);c.restore()
    }
    function consolePanel(){
      let x=cx+side*451,round=["round","pods","switch"].includes(vent),y=vent==="flat"?748:727;
      let raised=["mfd","cap","pods"].includes(vent),width=vent==="wrap"?343:300;
      if(vent==="wrap")x-=side*40;
      if(id==="aeon"){
        path([[cx-236,834],[cx-257,549,cx+70,599,cx+305,631],[cx+522,633,cx+557,690,cx+532,905],[cx-223,936]],gradient(590,266,"#5d6366","#202326","#0d0e10"),"#07080a",6);
        for(let j=0;j<4;j++)circle(cx+268,712+j*48,20,dark,metal,2);
        x+=42;
      }
      if(id==="kreisel"){
        path([[x-218,915],[x-181,596,x+109,628,cx+134,638],[cx+168,906]],"#222328","#0c0d0f",8);
        x-=49;
      }
      if(id==="selene"){
        path([[x-198,930],[x-119,578],[x+119,578],[x+198,930]],gradient(578,320,"#444851",metal,"#27292e"),dark,5);
        rect(x-75,595,150,48,17,dark);label("AUTO   A/C",x,620,16,light)
      }
      if(id==="spurt"||id==="zett"){
        rect(x-172,647,344,286,23,"#171a20","#444951",4);
      }
      if(id==="kite"||id==="cibo"){
        rect(x-189,688,378,202,9,"#27292d",dark,6);
      }
      c.save();c.translate(x,0);c.transform(1,0,-side*.12,1,side*84,0);
      rect(-width/2,raised?624:665,width,420,vent==="wrap"?72:27,gradient(640,245,"#6d737a",trim,"#151922"),"#0b1016",5);
      if(vent==="mfd"){
        rect(-138,583,276,150,17,"#0b0e14","#555e68",4);
        rect(-115,600,230,108,3,"#071d30","#363945",4);
        label("MULTI FUNCTION DISPLAY",0,615,11,"#cde9ff");
        for(let j=0;j<3;j++){
          label(["REV","GAS","SPD"][j],-87,639+j*23,11,"#f8f6df");
          for(let k=0;k<20;k++)rect(-64+8*k,631+j*23,6,13,0,"#253d54")
        }
        y=785
      }else if(vent==="pods"){
        for(let j=-1;j<=1;j++)aux(j*95,643,40,["0","L","8"][j+1],["8","H","16"][j+1],4.6+j*.4);
        y=755
      }else if(vent==="cap"){
        rect(-113,622,226,65,21,"#151a22","#4a525c",4);label("22.0°     AUTO",0,655,19,light);y=748
      }
      if(vent==="triple")for(let j of [-1,0,1])air(j*92,y,76,63,false);
      else for(let j of [-1,1])air(j*(round?70:69),y,round?84:114,round?84:64,round);
      if(id==="spurt"){
        for(let j of [-2,-1,1,2]){
          rect(j*53-22,y+47,44,26,4,dark,"#515767",2);
          label(j<0?"◉":"▤",j*53,y+60,14,ink);
        }
      }
      rect(-15,y+50,30,19,4,"#252a30");label("△",0,y+60,16,"#ff5245");
      rect(-124,y+76,248,67,6,dark,"#454b51",2);
      rect(-76,y+88,152,29,3,"#101a23");label(ze[id].brand.toUpperCase()+"   FM",0,y+103,15,light);
      for(let j of [-1,1])circle(j*99,y+108,15,"#282e33",metal,3);
      for(let j=-2;j<3;j++)rect(j*32-13,y+123,26,8,2,"#40474d");
      for(let j=-1;j<=1;j++){circle(j*83,y+187,34,dark,metal,4);rect(j*83-2,y+159,4,16,2,light)}
      c.restore()
    }
    function dashboard(){
      const leather=gradient(586,295,"#111823","#444d5b","#1d222b","#090b10");
      path([[0,590],[300,625,1040,599,1600,623],[1600,940],[0,940]],leather);
      path([[0,646],[360,696,1300,636,1600,659]],null,"#7e89964a",3);
      path([[0,794],[450,814,1110,793,1600,770]],null,"#060910",9);
      path([[0,802],[450,822,1110,801,1600,778]],null,"#626872",2);
      for(let j of [-1,1]){
        c.save();if(j>0){c.translate(1600,0);c.scale(-1,1)}
        path([[0,0],[268,0],[78,511,58,620],[0,679]],gradient(0,610,"#0e1118",trim,"#131821"));
        path([[268,0],[84,513,58,620]],null,"#070b10",16);
        path([[245,0],[69,508,35,619]],null,"#8793a04d",4);
        path([[0,654],[157,705],[218,918],[0,918]],"#13171e","#2e3742",4);
        path([[0,750],[157,800]],null,trim,19);c.restore();
      }
      path([[0,0],[1600,0],[1600,66],[800,-6,0,66]],"#0c1016");
      air(cx-side*413,726,vent==="round"?96:134,vent==="round"?96:74,vent==="round"||vent==="switch");
      if(id==="kite"||id==="tegra"||id==="levant"){
        rect(218,653,1158,128,18,gradient(653,128,"#474951",trim,dark),"#080a0c",3);
        air(cx-side*413,726,134,74,false);
      }
      if(id==="sol"){
        rect(177,625,1260,344,103,gradient(625,263,"#254575","#172c52","#0c1426"),dark,5);
        rect(cx-463,632,926,272,81,gradient(632,289,"#333743","#a0a4ad","#484854"),dark,5);
        for(let j of [-1,1]){
          const x=cx+j*367;
          air(x,702,135,68,false);
          circle(x,792,33,dark,metal,4);circle(x,792,18,"#3d4045",metal,2);
          circle(x,866,25,j===-1?"#c42316":"#252631",metal,4);
          label(j===-1?"START":"A/C",x,866,11,"#fff");
        }
        air(1309,817,286,33,false)
      }else consolePanel();
      let w=layout==="wide"?247:layout==="five"?242:224;
      const hood=({spurt:68,cibo:81,nion:110,levant:35,kite:25,zett:90,tegra:48,sol:58,aeon:94,kreisel:108,kuro:51})[id]||119;
      rect(cx-w-25,layout==="arc"?618:603,2*w+50,330,hood,gradient(603,181,"#59636d","#191d24","#080a0f"),"#101419",4);
      rect(cx-w,633,2*w,229,hood*.77,gradient(633,209,"#000003","#11151c","#030509"),"#424852",3);
      if(layout==="center"&&id!=="aeon")for(let j of [-1,0,1]){
        let r=j===0?78:60;circle(cx+j*126,cy,r,dark,"#525b64",5)
      }
      instruments(false);
      for(let j of [-1,1]){
        rect(cx+196*j-69,823,138,33,13,gradient(823,33,"#535963","#212329","#08090b"));
        label(j===-1?"AUTO   ◀ ▶":"INT   LO   HI",cx+222*j,840,11,"#bcc2c9")
      }
    }
    function wheel(){
      const r=layout==="wide"?298:287;
      c.save();c.translate(cx,921);c.rotate((car.st||0)*1.12);
      const rim=gradient(-r,2*r,"#515961","#13171c","#04060a","#323439","#06070a");
      circle(0,0,r,null,"#080a0e",54);
      circle(0,0,r,null,rim,48);
      circle(0,0,r-17,null,"#777e8755",2);
      c.setLineDash([6,5]);circle(0,0,r-21,null,id==="tegra"||id==="kuro"?"#c6322b":"#989188",1.6);c.setLineDash([]);
      for(let j of [-1,1]){
        c.save();c.scale(j,1);
        path([[49,-23],[173,-37,212,-62,246,-92],[265,-29],[178,13,110,43,69,69]],gradient(-83,142,"#373e44","#080a0e","#171a1f"),dark,4);
        if(spokes===3){
          path([[78,-21],[171,-29,198,-48,221,-59],[223,-31],[168,4,126,8,90,25]],gradient(-56,75,["sol","zephyr","selene","tyrann"].includes(id)?metal:"#464a4d","#191d20"));
          if(id==="zephyr"||id==="selene")for(let i=0;i<3;i++)rect(125+i*26,-24-i*8,21,15,4,dark,metal);
        }else path([[55,30],[239,102],[217,157],[65,108]],rim);
        c.restore()
      }
      if(spokes===3)path([[-28,44],[-52,246],[52,246],[28,44]],rim);
      if(["tegra","motte","kreisel","boxer"].includes(id)){
        circle(0,0,74,"#12151a","#42454b",5);circle(0,0,52,rim,metal,2)
      }else rect(-109,-62,218,162,spokes===4?36:68,gradient(-62,137,"#444950","#171a20","#0d0e13"),"#080b0f",5);
      label(ze[id].brand.toUpperCase(),0,-35,16,"#c0c6c8");
      c.restore()
    }
    const key=id+"-"+W+"-"+H;
    if(canvas.cockpitKey!==key){
      canvas.cockpitKey=key;
      const pane=canvas.pane=document.createElement("canvas");
      pane.width=W;pane.height=H;c=pane.getContext("2d");c.scale(W/1600,H/900);dashboard();c=ctx
    }
    c.clearRect(0,0,W,H);c.drawImage(canvas.pane,0,0);c.save();c.scale(W/1600,H/900);
    instruments(true);
    if(vent==="mfd"){
      c.save();c.translate(cx+side*451,0);c.transform(1,0,-side*.12,1,side*84,0);
      [car.rpm,car.gas,speed/320].forEach((v,j)=>{
        for(let k=0;k<Math.min(20,Math.round(v*20));k++)rect(-64+8*k,631+j*23,6,13,0,k>16?"#ff4433":"#53dafa")
      });c.restore()
    }
    rect(cx-56,814,112,30,4,"#070d12","#3b4148",2);
    label((layout==="arc"?"GEAR":speed+"")+"   "+(car.sp<-.3?"R":car.gear),cx,830,21,car.rpm>.95?"#ff4a26":light,"monospace");
    wheel();c.restore()
  }
