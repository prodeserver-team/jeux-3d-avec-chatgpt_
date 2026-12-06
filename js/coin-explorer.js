import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

    const mount = document.getElementById('game');
    const scoreEl = document.getElementById('score');
    const heartsEl = document.getElementById('hearts');
    const overlay = document.getElementById('overlay');
    const titleEl = document.getElementById('logo');
    const subtitleEl = document.getElementById('subtitle');
    const startButton = document.getElementById('startButton');
    const pauseButton = document.getElementById('pauseButton');
    const soundButton = document.getElementById('soundButton');

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x86d9ff);
    scene.fog = new THREE.Fog(0x86d9ff, 36, 90);

    const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 150);
    const renderer = new THREE.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
    renderer.setSize(innerWidth, innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xdff6ff, 0x557044, 2.0));
    const sun = new THREE.DirectionalLight(0xfff3d4, 2.5);
    sun.position.set(-14, 24, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -32;
    sun.shadow.camera.right = 32;
    sun.shadow.camera.top = 32;
    sun.shadow.camera.bottom = -32;
    scene.add(sun);

    const mat = (color, roughness=0.8, metalness=0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const grassMat = mat(0x65bd62);
    const earthMat = mat(0x9a6b45);
    const waterMat = new THREE.MeshStandardMaterial({ color:0x39bde5, roughness:0.35, metalness:0.08 });
    const goldMat = new THREE.MeshStandardMaterial({ color:0xffcb35, metalness:0.72, roughness:0.22, emissive:0x5b3300, emissiveIntensity:0.24 });
    const leafMat = mat(0x2f985c);
    const trunkMat = mat(0x80502e);
    const stoneMat = mat(0x8c9ca3);
    const hazardMat = new THREE.MeshStandardMaterial({ color:0xf04b50, roughness:0.45, emissive:0x4a080b, emissiveIntensity:0.25 });

    const water = new THREE.Mesh(new THREE.PlaneGeometry(180,180), waterMat);
    water.rotation.x = -Math.PI/2;
    water.position.y = -2.35;
    water.receiveShadow = true;
    scene.add(water);

    const island = new THREE.Mesh(new THREE.CylinderGeometry(23, 24, 2.2, 9), earthMat);
    island.position.y = -1.05;
    island.receiveShadow = true;
    island.castShadow = true;
    scene.add(island);

    const ground = new THREE.Mesh(new THREE.CircleGeometry(22.7, 9), grassMat);
    ground.rotation.x = -Math.PI/2;
    ground.position.y = 0.08;
    ground.receiveShadow = true;
    scene.add(ground);

    // Quelques bandes et rochers rendent l'île plus vivante.
    for (let i=0; i<26; i++) {
      const angle = i / 26 * Math.PI * 2;
      const radius = 22.2 + Math.sin(i*7.1)*0.45;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + (i%3)*0.12, 0), stoneMat);
      rock.position.set(Math.cos(angle)*radius, -0.5, Math.sin(angle)*radius);
      rock.rotation.set(i*.3, i*.7, i*.2);
      rock.castShadow = true;
      scene.add(rock);
    }

    // Décor : arbres, petits buissons et fleurs.
    function makeTree(x,z,scale=1) {
      const group = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.25*scale,1.35*scale,7), trunkMat);
      trunk.position.y=.68*scale;
      trunk.castShadow=true;
      group.add(trunk);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(.95*scale,2.1*scale,7), leafMat);
      crown.position.y=2.0*scale;
      crown.castShadow=true;
      group.add(crown);
      const crown2 = new THREE.Mesh(new THREE.ConeGeometry(.68*scale,1.45*scale,7), mat(0x3eaa64));
      crown2.position.y=2.75*scale;
      crown2.castShadow=true;
      group.add(crown2);
      group.position.set(x,0,z);
      scene.add(group);
    }
    [[-16,-12,1.15],[-17,7,.9],[15,-14,1.1],[17,8,1.0],[-10,16,.8],[10,16,.9],[-19,-2,.75],[19,-3,.75]].forEach(p=>makeTree(...p));

    for (let i=0;i<34;i++) {
      const a=i*2.399;
      const r=6+(i%6)*2.25;
      const x=Math.cos(a)*r, z=Math.sin(a)*r;
      if (Math.abs(x)>17 || Math.abs(z)>17) continue;
      const flower = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.36,5), mat(0x31884b));
      stem.position.y=.18;
      flower.add(stem);
      const bloom = new THREE.Mesh(new THREE.SphereGeometry(.13,7,6), mat([0xffe26b,0xff8fc8,0xffffff][i%3]));
      bloom.position.y=.4;
      flower.add(bloom);
      flower.position.set(x,0,z);
      scene.add(flower);
    }

    // Personnage : petit explorateur robot.
    const player = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(.85,1.05,.58), mat(0x347bd6,.55,.12));
    body.position.y=1.0;
    body.castShadow=true;
    player.add(body);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(.42,.28,.05), mat(0x8ee7ff,.35,.15));
    chest.position.set(0,1.13,.31);
    player.add(chest);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.48,16,12), mat(0xffd2a4,.72));
    head.position.y=1.85;
    head.castShadow=true;
    player.add(head);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(.55,.22,.07), mat(0x172b47,.25,.3));
    visor.position.set(0,1.88,.43);
    player.add(visor);
    for (const x of [-.14,.14]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(.055,8,8), mat(0x78eaff,.2,.3));
      eye.position.set(x,1.89,.48);
      player.add(eye);
    }
    for (const x of [-.52,.52]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.12,.55,4,8), mat(0xffd2a4));
      arm.position.set(x,1.05,0);
      arm.rotation.z=x<0?-.18:.18;
      arm.castShadow=true;
      player.add(arm);
    }
    for (const x of [-.24,.24]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(.28,.28,.42), mat(0x263953));
      foot.position.set(x,.22,.08);
      foot.castShadow=true;
      player.add(foot);
    }
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(.52,.62,.22), mat(0xf39b3e));
    backpack.position.set(0,1.05,-.38);
    player.add(backpack);
    player.position.set(0,0,13);
    scene.add(player);

    // Pièces à ramasser.
    const coinPositions = [
      [-12,8],[-8,2],[-4,-5],[2,-9],[8,-7],[12,-1],
      [8,6],[2,11],[-5,12],[-12,1],[0,0],[14,11]
    ];
    const coins = [];
    coinPositions.forEach(([x,z],i)=>{
      const group = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.48,.14,10,22), goldMat);
      ring.rotation.y=Math.PI/2;
      ring.castShadow=true;
      group.add(ring);
      const center = new THREE.Mesh(new THREE.CircleGeometry(.33,20), goldMat);
      center.position.x=.015;
      center.rotation.y=Math.PI/2;
      group.add(center);
      group.position.set(x,1.25,z);
      group.userData.phase=i*.8;
      scene.add(group);
      coins.push(group);
    });

    // Obstacles mobiles.
    const hazards = [];
    const hazardSpecs = [
      {x:-9,z:-3,axis:'x',range:3.2,speed:1.25,phase:0},
      {x:4,z:3,axis:'z',range:3.3,speed:1.15,phase:1.6},
      {x:12,z:7,axis:'x',range:2.6,speed:1.45,phase:2.5},
      {x:-3,z:15,axis:'x',range:2.5,speed:1.1,phase:3.7},
      {x:1,z:-15,axis:'z',range:2.3,speed:1.3,phase:4.1}
    ];
    hazardSpecs.forEach((s,i)=>{
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.45,1.05,1.45), hazardMat);
      mesh.position.set(s.x,.62,s.z);
      mesh.castShadow=true;
      mesh.receiveShadow=true;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.5,.12,1.5), mat(0xffd3d3,.45));
      stripe.position.y=.28;
      mesh.add(stripe);
      scene.add(mesh);
      hazards.push({mesh,...s});
    });

    // Nuages décoratifs.
    const cloudMat = new THREE.MeshStandardMaterial({color:0xffffff,roughness:1});
    for (let i=0;i<8;i++) {
      const cloud = new THREE.Group();
      for (let j=0;j<4;j++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1.2+(j%2)*.25,10,8),cloudMat);
        puff.position.set((j-1.5)*.8,Math.sin(j)*.18,Math.cos(j*2)*.25);
        cloud.add(puff);
      }
      cloud.position.set((i%2?1:-1)*(29+(i%3)*5),13+(i%3)*3,-25+i*8);
      scene.add(cloud);
    }

    const keys = new Set();
    let running=false, paused=false, score=0, lives=3, verticalSpeed=0, invulnerable=0;
    let soundOn=true, audioContext=null, elapsed=0, lastTime=0;
    const clock = new THREE.Clock();

    function playTone(freq=650,duration=.11) {
      if (!soundOn) return;
      try {
        audioContext ??= new (window.AudioContext||window.webkitAudioContext)();
        if (audioContext.state==='suspended') audioContext.resume();
        const osc=audioContext.createOscillator();
        const gain=audioContext.createGain();
        osc.type='sine'; osc.frequency.value=freq;
        gain.gain.setValueAtTime(.08,audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);
        osc.connect(gain); gain.connect(audioContext.destination);
        osc.start(); osc.stop(audioContext.currentTime+duration);
      } catch {}
    }

    function updateHud() {
      scoreEl.textContent=score+' / '+coins.length;
      heartsEl.textContent=Array.from({length:3},(_,i)=>i<lives?'♥':'♡').join(' ');
    }

    function showOverlay(title, message, buttonText='REJOUER') {
      titleEl.textContent=title;
      subtitleEl.textContent=message;
      startButton.textContent=buttonText;
      overlay.classList.remove('hidden');
    }

    function resetGame() {
      score=0; lives=3; verticalSpeed=0; invulnerable=0; elapsed=0;
      player.position.set(0,0,13);
      player.rotation.set(0,0,0);
      coins.forEach(c=>c.visible=true);
      updateHud();
      paused=false;
      pauseButton.textContent='Ⅱ';
    }

    function startGame() {
      resetGame();
      overlay.classList.add('hidden');
      running=true;
      paused=false;
      clock.getDelta();
      playTone(520,.08);
    }

    function pauseGame() {
      if (!running) return;
      paused=!paused;
      pauseButton.textContent=paused?'▶':'Ⅱ';
      if (paused) showOverlay('PAUSE', 'La partie est en pause. Reprends quand tu es prêt.', 'REPRENDRE');
      else overlay.classList.add('hidden');
    }

    function loseLife(fromX,fromZ) {
      if (invulnerable>0 || !running) return;
      lives--;
      invulnerable=1.6;
      const dx=player.position.x-fromX, dz=player.position.z-fromZ;
      const len=Math.hypot(dx,dz)||1;
      player.position.x+=dx/len*1.25;
      player.position.z+=dz/len*1.25;
      updateHud();
      playTone(180,.2);
      if (lives<=0) {
        running=false;
        showOverlay('OUPS !', 'Tu as perdu tes 3 cœurs. Tu as ramassé '+score+' pièce(s) sur '+coins.length+'. Retente ta chance !');
      }
    }

    function winGame() {
      running=false;
      playTone(880,.25);
      showOverlay('BRAVO !', 'Tu as trouvé les 12 pièces et terminé ton exploration ! Bien joué !');
    }

    function onKeyDown(e) {
      const key=e.key.toLowerCase();
      if (['arrowup','arrowdown','arrowleft','arrowright',' ','z','q','s','d','w','a','p','escape'].includes(key)) e.preventDefault();
      keys.add(key);
      if ((key==='p'||key==='escape') && !e.repeat && running) pauseGame();
      if (key===' ' && !e.repeat && running && !paused && player.position.y<=.01) verticalSpeed=8.6;
    }
    function onKeyUp(e) { keys.delete(e.key.toLowerCase()); }
    addEventListener('keydown',onKeyDown);
    addEventListener('keyup',onKeyUp);
    addEventListener('blur',()=>keys.clear());

    document.querySelectorAll('.touchKey').forEach(button=>{
      const key=button.dataset.key.toLowerCase();
      const down=e=>{e.preventDefault();keys.add(key);};
      const up=e=>{e.preventDefault();keys.delete(key);};
      button.addEventListener('pointerdown',down);
      button.addEventListener('pointerup',up);
      button.addEventListener('pointercancel',up);
      button.addEventListener('lostpointercapture',up);
    });
    const jumpButton=document.getElementById('jumpButton');
    jumpButton.addEventListener('pointerdown',e=>{
      e.preventDefault();
      if (running&&!paused&&player.position.y<=.01) verticalSpeed=8.6;
    });

    startButton.addEventListener('click',()=>{
      if (paused && running) {
        paused=false;
        pauseButton.textContent='Ⅱ';
        overlay.classList.add('hidden');
      } else startGame();
    });
    pauseButton.addEventListener('click',pauseGame);
    soundButton.addEventListener('click',()=>{
      soundOn=!soundOn;
      soundButton.textContent=soundOn?'🔊':'🔇';
      if(soundOn) playTone(520,.07);
    });
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden && running && !paused) pauseGame();
    });

    const moveSpeed=8.2;
    function update(dt) {
      elapsed+=dt;
      if (invulnerable>0) {
        invulnerable-=dt;
        player.visible=Math.floor(elapsed*12)%2===0;
      } else player.visible=true;

      let mx=0,mz=0;
      if(keys.has('arrowleft')||keys.has('a')||keys.has('q')) mx-=1;
      if(keys.has('arrowright')||keys.has('d')) mx+=1;
      if(keys.has('arrowup')||keys.has('w')||keys.has('z')) mz-=1;
      if(keys.has('arrowdown')||keys.has('s')) mz+=1;
      const length=Math.hypot(mx,mz);
      if(length>0) {
        mx/=length; mz/=length;
        player.position.x+=mx*moveSpeed*dt;
        player.position.z+=mz*moveSpeed*dt;
        player.rotation.y=Math.atan2(mx,mz);
      }
      player.position.x=THREE.MathUtils.clamp(player.position.x,-19.5,19.5);
      player.position.z=THREE.MathUtils.clamp(player.position.z,-19.5,19.5);

      verticalSpeed-=22*dt;
      player.position.y+=verticalSpeed*dt;
      if(player.position.y<0) {player.position.y=0;verticalSpeed=0;}

      // Animation des pièces.
      coins.forEach(coin=>{
        if(!coin.visible) return;
        coin.rotation.y+=dt*2.3;
        coin.position.y=1.25+Math.sin(elapsed*2.3+coin.userData.phase)*.15;
        if(Math.hypot(player.position.x-coin.position.x, player.position.z-coin.position.z)<1.25) {
          coin.visible=false;
          score++;
          updateHud();
          playTone(720+score*24,.09);
          if(score===coins.length) winGame();
        }
      });

      // Les blocs rouges se déplacent et font perdre un cœur au contact.
      hazards.forEach(h=>{
        const offset=Math.sin(elapsed*h.speed+h.phase)*h.range;
        h.mesh.position.x=h.x+(h.axis==='x'?offset:0);
        h.mesh.position.z=h.z+(h.axis==='z'?offset:0);
        h.mesh.rotation.y=Math.sin(elapsed*1.8+h.phase)*.18;
        const dx=player.position.x-h.mesh.position.x;
        const dz=player.position.z-h.mesh.position.z;
        if(Math.abs(dx)<1.18 && Math.abs(dz)<1.18 && player.position.y<1.4) {
          loseLife(h.mesh.position.x,h.mesh.position.z);
        }
      });

      // Caméra souple derrière le personnage.
      const cameraTarget=new THREE.Vector3(player.position.x,player.position.y+2.0,player.position.z);
      const cameraPosition=new THREE.Vector3(player.position.x+0,player.position.y+7.5,player.position.z+10.5);
      camera.position.lerp(cameraPosition,1-Math.pow(.001,dt));
      camera.lookAt(cameraTarget);
    }

    function animate() {
      requestAnimationFrame(animate);
      const dt=Math.min(clock.getDelta(),.035);
      if(running&&!paused) update(dt);
      else {
        // Petite animation d'attente sur l'écran d'accueil.
        if(!running) {
          player.rotation.y=Math.sin(performance.now()*.0005)*.16;
          camera.position.lerp(new THREE.Vector3(0,8,23),.025);
          camera.lookAt(0,1,0);
        }
      }
      renderer.render(scene,camera);
    }
    animate();

    addEventListener('resize',()=>{
      camera.aspect=innerWidth/innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth,innerHeight);
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.8));
    });
