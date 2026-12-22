  // Aufnahme, Lautstärke, Wiedergaberate
  var EFFEKTE = {
    tap:["click",.36], ok:["click",.48,1.3], no:["click",.46,.63],
    buy:["coin",.6], wrench:["wrench",.51], count:["bell",.5,1.35], go:["whistle",.68],
    shift:["shift",.61], blow:["turbo",.54], pop:["pop",.88], bump:["bump",.48],
    quietsch:["tyre",.6], fuge:["shift",.24,.75], hupe:["horn",.68], land:["bump",.6,.68],
    klack:["click",.65,.54], crash:["crash",.94], style:["bell",.22,1.64], near:["pass",.62],
    lost:["bell",.3,.55], win:["crowd",.68], lose:["whistle",.39,.7],
    level:["coin",.44,1.22], blown:["crash",.74,.72]
  };
  function spieleClip(c,out,b,start,gain,rate,dauer) {
    const s=c.createBufferSource(), g=c.createGain();
    const end=start+Math.min(dauer,b.duration/rate);
    s.buffer=b; s.playbackRate.value=rate;
    g.gain.setValueAtTime(0,start);
    g.gain.linearRampToValueAtTime(gain,start+.003);
    g.gain.setValueAtTime(gain,Math.max(start+.003,end-.042));
    g.gain.linearRampToValueAtTime(0,end);
    s.connect(g); g.connect(out); s.start(start); s.stop(end);
  }
  // 32 Takte pro Durchlauf. Akkordgrundtöne in Halbtönen relativ zu E.
  var dl = [
    {name:"C1 Overdrive · Rock",bpm:156,sw:0,rock:true,
      roots:[0,0,3,5,0,7,5,3], riff:"0.00..3.0.0.5.3.",kick:"x..x..x.x.xx..x."},
    {name:"Shibuya 02 · Hip-Hop",bpm:88,sw:.13,
      roots:[0,0,5,5,3,3,-2,-2],riff:"0.....7...0..3..",kick:"x.....x..x...x.."},
    {name:"Bay Runner · Hip-Hop",bpm:102,sw:.065,
      roots:[3,7,0,0,3,5,0,-2],riff:"0..0...7.0....5.",kick:"x..x...x..x...x."},
    {name:"Redline · Rock",bpm:178,sw:0,rock:true,
      roots:[0,3,7,5,0,3,10,7],riff:"0.0.00.0..3.5.7.",kick:"x.x...xx..xx..x."}
    ,{name:"Tunnelblick · Rock",bpm:132,sw:.024,rock:true,
      roots:[0,-2,0,5,0,-2,3,7],riff:"00.0..5.3..0..3.",kick:"x..x.x..x....xx."},
    {name:"Daiba Dusk · Hip-Hop",bpm:78,sw:.17,
      roots:[-3,0,2,2,-3,0,5,2],riff:"0....7..0..3...5",kick:"x....x..x..x...."},
    {name:"Stahlbeton · Rock",bpm:148,sw:0,rock:true,
      roots:[-2,-2,0,1,-2,5,1,0],riff:"0.00.0.10.00.5..",kick:"x.xx.x..x.xx.x.."},
    {name:"Ebisu Tape · Hip-Hop",bpm:94,sw:.19,
      roots:[5,3,0,0,5,7,3,0],riff:"0..3..0....7..0.",kick:"x..x...x.x....x."},
    {name:"Kanda Static · Rock",bpm:164,sw:0,rock:true,
      roots:[7,5,3,0,7,5,0,3],riff:"0...3.5..0.03.5.",kick:"x...x.x..x..x.x."},
    {name:"Yamanote · Hip-Hop",bpm:84,sw:.08,
      roots:[0,3,2,-2,0,7,5,3],riff:"0...0..5..7...3.",kick:"x......x..x..x.x"},
    {name:"Last Exit · Rock",bpm:118,sw:.045,rock:true,
      roots:[0,5,3,-2,0,3,5,7],riff:"0..0.3.5..0.33..",kick:"x..x...xx..x...."},
    {name:"Chuo Afterglow · Hip-Hop",bpm:98,sw:.1,
      roots:[3,3,5,7,0,0,3,5],riff:"0...7.3..5...0..",kick:"x...x..x..x....x"},
    {name:"Neon Rain · Hip-Hop",bpm:72,sw:.055,
      roots:[0,-2,-3,-2,0,3,2,-2],riff:"0......7...0..3.",kick:"x.....xx...x..x."}
  ];
  const themen=[
    [12,15,19,17,15,12],[7,10,7,3],[12,7,5,3],[19,19,17,15,14,12],
    [12,10,12,15,17,15],[3,7,10,14],[12,13,12,19,18,13],[10,7,3,5],
    [7,12,14,15,14,7],[7,5,3,10],[15,14,12,10,7,12],[12,10,14,7],[3,2,7,0]
  ];
  dl.forEach((s,j)=>s.melody=themen[j]);
  function partitur(c,bus,song,step,time,unit) {
    const beat=step%16, bar=Math.floor(step/16)%32, section=Math.floor(bar/8);
    const root=song.roots[bar%8], rock=song.rock, fill=bar%8===7&&beat>=12;
    const play=(key,vol,semi=0,len=8,delay=0)=>spieleClip(c,bus,aufnahme(c,key),
      time+delay,vol,2**(semi/12),len*unit);
    if(beat===0 && bar%8===0) play("cymbal",.34,rock?0:-4,12);
    if(song.kick[beat]==="x" || (fill&&beat===14)) play("kick",1.14,rock?2:-2,4);
    if(beat===4 || beat===12 || (fill&&beat%2===1)) play("snare",.68,rock?1:-3,4);
    if(!rock && song.sw<.1 && bar%2 && beat===14) {
      for(let j=1;j<3;j++) play("hat",.18,-j,.53,j*unit/3);
    }
    if(beat%2===0 || (!rock&&bar%4===3&&beat>11))
      play("hat",beat%4===0?.34:.19,beat%4===0?-1:1,2);
    const note=song.riff[beat];
    if(rock){
      const hook=section===1||section===3;
      if(section===2 && bar%2===0 && beat<8) {
        if(beat===0) play("bass",.8,root,8);
        return;
      }
      if(hook ? beat%4===0 : note!=="."){
        const pitch=root+(hook?0:Number(note));
        play("chord",.49,pitch,hook?3.9:1.55);
        play("bass",.78,pitch,hook?4:1.8);
      }
      if(hook && [0,3,6,8,12,14].includes(beat))
        play("guitar",.32,root+song.melody[[0,3,6,8,12,14].indexOf(beat)],2.8);
    } else {
      if(note!==".") play("bass",.95,root+Number(note),beat===0?5.8:2.9);
      if(section===2 && beat%4===0) play("keys",.32,root+4+song.melody[beat/4],3.7);
      if(beat===0 || beat===(song.sw>.12?11:10)){
        const major=[3,5].includes(root);
        [0,major?4:3,7,major?11:10].forEach((n,j)=>play("keys",.25,root-8+n,beat?4:8,j*.009));
      }
      if(section!==2 && [3,7,9,14].includes(beat)){
        const melody=song.melody;
        play("keys",.31,4+root+melody[[3,7,9,14].indexOf(beat)],3.3);
      }
    }
  }
