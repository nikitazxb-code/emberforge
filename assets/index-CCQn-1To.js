const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./youtube-adapter-ZOa5KImy.js","./base-adapter-DxI60_-z.js","./cached-storage-yWLFjDUe.js","./sdk-types-B90RkLTj.js","./crazygames-adapter-CFU7pOj6.js","./poki-adapter-CsPraKJh.js","./playgama-adapter-COsfFaNL.js","./local-adapter-hQ1Z7puG.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{parent;handlers=new Map;constructor(e=null){this.parent=e}on(e,t){let n=this.handlers.get(e);return n||(n=new Set,this.handlers.set(e,n)),n.add(t),()=>this.off(e,t)}off(e,t){this.handlers.get(e)?.delete(t)}emit(e,t){let n=this.handlers.get(e);if(n)for(let e of n)e(t);this.parent?.emit(e,t)}clear(){this.handlers.clear()}},t=.1,n=class{delta=0;elapsed=0;realElapsed=0;scale=1;pauseReasons=new Set;get paused(){return this.pauseReasons.size>0}pause(e){this.pauseReasons.add(e)}resume(e){this.pauseReasons.delete(e)}tick(e){let n=Number.isFinite(e)&&e>0?e:0;this.realElapsed+=n,this.delta=this.paused?0:Math.min(n,t)*this.scale,this.elapsed+=this.delta}},r=class{update;render;time=new n;rafId=null;lastMs=0;constructor(e,t){this.update=e,this.render=t}get running(){return this.rafId!==null}start(){this.rafId===null&&(this.lastMs=performance.now(),this.rafId=requestAnimationFrame(this.frame))}stop(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null}frame=e=>{this.rafId=requestAnimationFrame(this.frame),this.time.tick((e-this.lastMs)/1e3),this.lastMs=e,this.update(this.time),this.render(this.time)}},i=class{state;constructor(e){this.state=e>>>0}getState(){return this.state}setState(e){this.state=e>>>0}next(){this.state=this.state+0x6d2b79f5>>>0;let e=this.state;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}int(e,t){return e+Math.floor(this.next()*(t-e+1))}range(e,t){return e+this.next()*(t-e)}chance(e){return this.next()<e}pick(e){if(e.length===0)throw Error(`Rng.pick: empty array`);return e[this.int(0,e.length-1)]}d20(){return this.int(1,20)}},a=class{musicOn;sfxOn;ctx=null;master=null;music=null;sfx=null;suspendedBy=new Set;constructor(e,t){this.musicOn=e,this.sfxOn=t}unlock(){if(!this.ctx){let e=globalThis.AudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.music=this.ctx.createGain(),this.sfx=this.ctx.createGain(),this.music.connect(this.master),this.sfx.connect(this.master),this.master.connect(this.ctx.destination),this.applyGains()}this.suspendedBy.size===0&&this.ctx.resume()}get sfxBus(){return this.sfx}get musicBus(){return this.music}setMusic(e){this.musicOn=e,this.applyGains()}setSfx(e){this.sfxOn=e,this.applyGains()}suspend(e){this.suspendedBy.add(e),this.ctx?.suspend()}resume(e){this.suspendedBy.delete(e),this.suspendedBy.size===0&&this.ctx?.resume()}applyGains(){this.music&&(this.music.gain.value=+!!this.musicOn),this.sfx&&(this.sfx.gain.value=+!!this.sfxOn)}},o={sampleRate:44100,encoderDelay:1105,clips:{hammer:{samples:22050,loop:!1},hammerMiss:{samples:13230,loop:!1},hiss:{samples:57330,loop:!1},coin:{samples:17640,loop:!1},bell:{samples:44100,loop:!1},click:{samples:4410,loop:!1},dice:{samples:52920,loop:!1},fanfareUp:{samples:44100,loop:!1},fanfareDown:{samples:44100,loop:!1},whoosh:{samples:26460,loop:!1},bellows:{samples:88200,loop:!0},fire:{samples:352800,loop:!0},music:{samples:8574754,loop:!0,imported:!0},hammer2:{samples:21097,loop:!1,imported:!0}}},s={hammer:.55,hammer2:.32,hammerMiss:.4,hiss:.35,coin:.28,bell:.22,click:.16,dice:.2,fanfareUp:.22,fanfareDown:.22,whoosh:.22,bellows:.3,fire:.1,music:.23},c={gradePitch:{perfect:1.06,good:1,miss:1},hammerVariants:[`hammer`,`hammer2`],pitchJitter:.04,bellows:{attack:.08,release:.2},fireDuckGain:.4,musicFadeSec:1.5},l=class{audio;bank;bellowsVoice=null;fireVoice=null;musicVoice=null;jitter=()=>1+(Math.random()*2-1)*c.pitchJitter;constructor(e,t){this.audio=e,this.bank=t}hammer(e){e===`miss`?this.play(`hammerMiss`,this.jitter()):this.play(this.pick(c.hammerVariants),c.gradePitch[e]*this.jitter())}pick(e){return e[Math.floor(Math.random()*e.length)]??e[0]??`hammer`}hiss(){this.play(`hiss`,this.jitter())}coin(){this.play(`coin`,this.jitter())}bell(){this.play(`bell`)}dice(){this.play(`dice`)}fanfare(e){this.play(e?`fanfareUp`:`fanfareDown`)}whoosh(){this.play(`whoosh`,this.jitter())}click(){this.play(`click`)}bellows(e){this.bellowsVoice??=this.loop(`bellows`,this.audio.sfxBus),this.ramp(this.bellowsVoice,e?s.bellows:0,e?c.bellows.attack:c.bellows.release)}ambience(e,t=!1){this.fireVoice??=this.loop(`fire`,this.audio.sfxBus),this.musicVoice??=this.loop(`music`,this.audio.musicBus);let n=e?s.fire*(t?c.fireDuckGain:1):0;this.ramp(this.fireVoice,n,c.musicFadeSec/3),this.ramp(this.musicVoice,e?s.music:0,c.musicFadeSec/3)}play(e,t=1){let n=this.audio.sfxBus,r=this.bank.get(e);if(!n||!r)return;let i=n.context,a=i.createBufferSource();a.buffer=r,a.playbackRate.value=t;let o=i.createGain();o.gain.value=s[e],a.connect(o).connect(n),a.start(0,this.bank.offsetSec)}loop(e,t){let n=this.bank.get(e);if(!t||!n)return null;let r=t.context,i=r.createBufferSource();i.buffer=n,i.loop=!0;let[a,o]=this.bank.loopPoints(e);i.loopStart=a,i.loopEnd=o;let s=r.createGain();return s.gain.value=0,i.connect(s).connect(t),i.start(0,a),{src:i,gain:s}}ramp(e,t,n){if(!e)return;let r=e.gain.context.currentTime;e.gain.gain.cancelScheduledValues(r),e.gain.gain.setTargetAtTime(t,r,n)}},u=new URL(`bell-Bw9fn9Rb.mp3`,import.meta.url).href,d=new URL(`bellows-i9fPFocp.mp3`,import.meta.url).href,f=new URL(`click-D9X2QaIa.mp3`,import.meta.url).href,p=new URL(`coin-vw9SeYNr.mp3`,import.meta.url).href,m=new URL(`dice-CMOzlfyQ.mp3`,import.meta.url).href,h=new URL(`fanfareDown-DIhtoUkz.mp3`,import.meta.url).href,g=new URL(`fanfareUp-lkeaIlHE.mp3`,import.meta.url).href,_=new URL(`fire-BcWoVMYW.mp3`,import.meta.url).href,v=new URL(`hammer-BiAY8qAn.mp3`,import.meta.url).href,y=new URL(`hammer2--wyKwytt.mp3`,import.meta.url).href,b=new URL(`hammerMiss-BPAQqLro.mp3`,import.meta.url).href,x=new URL(`hiss-CM8za59T.mp3`,import.meta.url).href,S=new URL(`music-CABQzUn9.mp3`,import.meta.url).href,C=new URL(`whoosh-7yPwTcRI.mp3`,import.meta.url).href,w=Object.assign({"../../assets/audio/bell.mp3":u,"../../assets/audio/bellows.mp3":d,"../../assets/audio/click.mp3":f,"../../assets/audio/coin.mp3":p,"../../assets/audio/dice.mp3":m,"../../assets/audio/fanfareDown.mp3":h,"../../assets/audio/fanfareUp.mp3":g,"../../assets/audio/fire.mp3":_,"../../assets/audio/hammer.mp3":v,"../../assets/audio/hammer2.mp3":y,"../../assets/audio/hammerMiss.mp3":b,"../../assets/audio/hiss.mp3":x,"../../assets/audio/music.mp3":S,"../../assets/audio/whoosh.mp3":C});function T(e){return w[`../../assets/audio/${e}.mp3`]}var E=class{buffers=new Map;loading=null;delaySamples=o.encoderDelay;get(e){return this.buffers.get(e)??null}get offsetSec(){return this.delaySamples/o.sampleRate}loopPoints(e){let t=this.offsetSec;return[t,t+o.clips[e].samples/o.sampleRate]}load(e){return this.loading??=(async()=>{let t=Object.keys(o.clips).sort((e,t)=>o.clips[e].samples-o.clips[t].samples);for(let n of t){let t=T(n);if(t)try{let r=await(await fetch(t)).arrayBuffer(),i=await e.decodeAudioData(r);n===`click`&&this.calibrate(i,n),this.buffers.set(n,i)}catch(e){console.warn(`audio clip failed`,n,e)}}})(),this.loading}calibrate(e,t){let n=o.clips[t].samples*e.sampleRate/o.sampleRate;e.length-n<o.encoderDelay/2&&(this.delaySamples=0)}},D={durationSec:6,heatRate:.55,coolRate:.32,zoneCenter:.68,zoneDriftAmp:.1,zoneDriftSpeed:1.3,nearMargin:.06,nearCredit:.5},O={leadInSec:1.2,baseIntervalSec:.95,minIntervalSec:.6,intervalStepPerOrder:.012,approachSec:1,perfectWindowSec:.07,goodWindowSec:.16,tailSec:.4,points:{perfect:100,good:70,miss:0},minPos:.15,maxPos:.85},k={coolDurationSec:3.2,targetMin:.35,targetMax:.55,tolerance:.2,timeoutScore:10},A={windowMult:1.3,zoneMult:1.25},j=e=>e<0?0:e>1?1:e,ee=class{opts;cfg;station=`forge`;pressStarts=!0;onFeedback=null;temp=0;elapsed=0;done=!1;score=0;holding=!1;credit=0;counted=0;wasInZone=!1;graceSec;constructor(e,t=D){this.opts=e,this.cfg=t,this.graceSec=(t.zoneCenter-e.zoneWidth/2-t.zoneDriftAmp)/t.heatRate}get zoneCenter(){let e=this.cfg;return e.zoneCenter+Math.sin(this.elapsed*e.zoneDriftSpeed+this.opts.phase)*e.zoneDriftAmp}get zoneLo(){return this.zoneCenter-this.opts.zoneWidth/2}get zoneHi(){return this.zoneCenter+this.opts.zoneWidth/2}get progress(){return j(this.elapsed/this.cfg.durationSec)}get isHolding(){return this.holding}update(e){if(this.done)return;let t=this.cfg;this.elapsed+=e,this.temp=j(this.temp+(this.holding?t.heatRate:-t.coolRate)*e);let n=this.temp>=this.zoneLo&&this.temp<=this.zoneHi;n!==this.wasInZone&&(this.wasInZone=n,this.onFeedback?.({type:`heat-zone`,inZone:n})),this.elapsed>this.graceSec&&(this.counted+=e,n?this.credit+=e:this.temp>=this.zoneLo-t.nearMargin&&this.temp<=this.zoneHi+t.nearMargin&&(this.credit+=e*t.nearCredit)),this.elapsed>=t.durationSec&&(this.done=!0,this.score=this.counted>0?Math.round(100*this.credit/this.counted):0)}press(){this.holding=!0}release(){this.holding=!1}},M=class{sfx;shop;bellowsOn=!1;offs;constructor(e,t,n,r){this.sfx=e,this.shop=t,this.offs=[n.on(`customer:arrived`,()=>e.bell()),n.on(`minigame:feedback`,t=>{t.type===`strike`?e.hammer(t.grade):t.type===`dip`&&e.hiss()}),n.on(`station:finished`,()=>e.whoosh()),r.on(`rank:up`,()=>e.fanfare(!0)),r.on(`gold:changed`,({delta:t})=>{t>0&&e.coin()})]}dispose(){for(let e of this.offs)e();this.bellowsOn&&this.sfx.bellows(!1),this.bellowsOn=!1}update(){let e=this.shop.minigame,t=this.shop.craftStage===`playing`&&e instanceof ee&&!e.done&&e.isHolding;t!==this.bellowsOn&&(this.bellowsOn=t,this.sfx.bellows(t))}},te={width:12,depth:9,wallThickness:.3,groundSize:60},ne=[{id:`forge`,x:-3.5,z:-2.8,rotY:0},{id:`anvil`,x:-.8,z:-1.2,rotY:.3},{id:`quench`,x:1.8,z:-2.6,rotY:0},{id:`grind`,x:3.8,z:-1,rotY:-.4},{id:`assemble`,x:4.5,z:.9,rotY:-Math.PI/2}],N={fov:40,near:.1,far:100,distance:16,pitch:.82,yaw:.35,yawLimit:.6,dragSensitivity:.005,damping:8,target:{x:0,y:.8,z:-.4},minAspect:1.3,narrowDistancePow:.5,shortLandscape:{maxHeightPx:480,viewShift:.14}},re={hemiIntensity:1.1,sunIntensity:1.6,sunPosition:{x:6,y:10,z:6},forgeLightIntensity:18,forgeLightDistance:9,forgeFlickerSpeed:9,forgeFlickerAmount:.18},ie={riseSpeedMin:.6,riseSpeedMax:1.6,lifeMin:1.2,lifeMax:2.6,spread:.45,size:.07,drift:.35},ae={x:-3.3,z:1.9,width:2.4,depth:.7,height:1},oe={z0:-.3,z1:1.1,height:2.3},se={points:[{x:-7.6,z:-1.8},{x:-7.6,z:.4},{x:-5.6,z:.4},{x:-3.3,z:1.05}],streetIndex:1,spot:{x:-3.3,z:1.05},faceY:0,bobHeight:.06,bobSpeed:12,passOffset:.55,passOffsetRamp:.25},ce={width:2.2,tileK:.8,frontZ:6.6,sideX:-7.6,route:[{x:26,z:6.6},{x:-7.6,z:6.6},{x:-7.6,z:-26}],laneOffset:.45,speedMin:1,speedMax:1.5,bobHeight:.05,bobSpeed:10,y:-.012},le={home:{x:-1.3,z:2.6},approach:{forge:{x:-.2,z:1.5},anvil:{x:-.3,z:1.15},quench:{x:-.4,z:1.15},grind:{x:-.5,z:1.15},assemble:{x:-1.45,z:0},enchant:{x:0,z:1.2}},strikeSwingSec:.18},ue={inner:.42,outer:.56,segments:28,color:0xffc46b,opacity:.85,y:.03,pulseSpeed:5,pulseAmount:.12},de={postsX:[-2.3,.45,5],postsZ:[-2.4,-.42,1.22],shelf:{x:3.4,y:1.4},rackX:1.5,shieldsZ:[-1.4,2.9],torchesX:[-1.3,4.5],torchZ:2.05,torchY:2,sacks:[[-1.95,-3.95,1],[-1.4,-4,.85]],woodpile:{x:3.3,z:-3.95}},fe={distanceMult:.62,targetOffset:{y:.6,z:1.7},targetLerp:5,shakeDecay:7,shakeStrength:{perfect:.12,good:.07,miss:.02}},pe={forge:{x:0,y:1.2,z:.2},anvil:{x:.05,y:1.14,z:0},quench:{x:0,y:1.3,z:0},quenchDipDepth:.6,display:{y:1.55,spinSpeed:1.5},carried:{side:.4,y:1}},me={maxParticles:160,perStrike:{perfect:40,good:24,miss:6},speedMin:1.5,speedMax:4.5,gravity:9,life:.6,size:.08},he={near:30,far:55},ge={stationOffset:{forge:{x:1.55,z:.75},anvil:{x:1,z:.65},quench:{x:1,z:.65}},counter:{x:-1.75,z:1.45},rest:[{x:.9,z:3},{x:1.9,z:3.4},{x:2.9,z:3.5},{x:3.9,z:3.1}],restLook:{x:0,z:0},swingSpeed:9,swingAmount:.4,breatheSpeed:2.2,breatheAmount:.025,sparkEverySec:.55,sparksPerHit:10,clickSlopPx:6},_e={radius:.22,color:0xffd34a,emissive:9067008,y:2.05,bobAmount:.08,bobSpeed:2.5,spinSpeed:1.8},ve={w:1.3,d:.95,z:.2,rimH:.14,rimT:.12,moundH:.28,coalCount:30,bedColor:0xa8300a},ye={name:`forge-flames`,radiusK:.32,baseY:1.12,tongues:[[0,.05,.55],[-.28,-.1,.38],[.3,.12,.42],[-.12,.25,.32],[.15,-.2,.36],[-.42,.18,.24],[.45,-.12,.26]],speed:11,phaseStep:1.37,stretch:.28,sway:.12},be={y:.84,color:4169668,emissive:932428,ripple:0xa8e4f4,ripples:[[-.15,.1,0],[.22,-.18,.33],[.05,.25,.66]],rippleMin:.03,rippleMax:.3,ripplePeriod:2.6,shimmerSpeed:1.7,shimmerAmount:.35,swellAmount:.004,names:{water:`quench-water`,ripples:`quench-ripples`}},xe={seed:39509,radius:14,roomMargin:.5,streetMargin:.35,buildingClear:2.6,propClear:.7,tuftScale:[1.1,1.9],bushScale:[.8,1.35],colorJitter:.18,attempts:8},Se={low:{pixelRatioMax:1,shadows:!1,shadowMapSize:512,antialias:!1,emberCount:40,burstScale:.5,softShadows:!1,modalFrameSkip:3,passersby:0,passerbyLegs:!1,greenery:.4,textureSize:256},medium:{pixelRatioMax:1.5,shadows:!0,shadowMapSize:1024,antialias:!0,emberCount:120,burstScale:1,softShadows:!1,modalFrameSkip:2,passersby:4,passerbyLegs:!0,greenery:.7,textureSize:512},high:{pixelRatioMax:2,shadows:!0,shadowMapSize:1024,antialias:!0,emberCount:240,burstScale:1,softShadows:!0,modalFrameSkip:2,passersby:6,passerbyLegs:!0,greenery:1,textureSize:512}},Ce={durationSec:3,warmupSec:.5,highMinFps:55,mediumMinFps:40},we={windowSec:4,badWindows:2,minFps:{high:45,medium:28}},P=[`low`,`medium`,`high`],Te=`medium`,Ee={en:{"game.title":`Emberforge`,"game.subtitle":`Smith of the Underdeep`,"menu.play":`Light the forge`,"hud.gold":`Gold`,"hud.patience":`Patience`,"settings.music":`Music`,"settings.sfx":`Sound`,"settings.shake":`Camera shake`,"station.forge":`Forge`,"station.anvil":`Anvil`,"station.quench":`Quench`,"station.grind":`Grindstone`,"station.assemble":`Workbench`,"loading.text":`Pumping the bellows…`,"race.human":`Human`,"race.dwarf":`Dwarf`,"race.orc":`Orc`,"weapon.dagger":`Dagger`,"weapon.sword":`Sword`,"weapon.axe":`Axe`,"weapon.dagger.acc":`a dagger`,"weapon.sword.acc":`a sword`,"weapon.axe.acc":`an axe`,"order.line.human.1":`Good day! I need {weapon}, a sturdy one.`,"order.line.human.2":`They say you're the best smith around. I need {weapon}.`,"order.line.human.3":`My old one broke on a dragon… fine, on a door. I need a new one: {weapon}.`,"order.line.dwarf.1":`I need {weapon}. A good one. No shoddy work — I'll check.`,"order.line.dwarf.2":`My grandfather forged better. Let's see what you've got. Make me {weapon}!`,"order.line.dwarf.3":`Metal should sing! Make me {weapon}.`,"order.line.orc.1":`Gimme {weapon}! FAST! Will pay extra!`,"order.line.orc.2":`Orc no like waiting. Orc want {weapon}.`,"order.line.orc.3":`Grunt. Need {weapon}. Big one. Now maybe?`,"order.reward":`≈ {gold}`,"order.accept":`I'm on it!`,"order.decline":`Not today`,"craft.ready.forge":`Hold to pump the bellows. Keep the heat in the bright zone.`,"craft.ready.anvil":`Strike when the ring meets the dot.`,"craft.ready.quench":`Dip the blade when its color matches the mark.`,"craft.tap.start":`Tap to start`,"craft.hint.hold":`Hold!`,"craft.hint.tap":`Strike!`,"craft.hint.dip":`Dip!`,"grade.perfect":`Perfect!`,"grade.good":`Good`,"grade.miss":`Miss`,"score.label":`Score: {score}`,"quality.common":`Common`,"quality.good":`Good`,"quality.fine":`Fine`,"quality.masterwork":`Masterwork`,"quality.legendary":`Legendary`,"result.title":`{weapon}: {quality}`,"result.price":`Price`,"result.tip":`Tip`,"result.total":`Total`,"result.collect":`Hand it over`,"result.late":`The customer waited too long — paid less`,"customer.left":`{name} left without waiting`,"toast.saved":`Saved`,"weapon.mace":`Mace`,"weapon.spear":`Spear`,"weapon.mace.acc":`a mace`,"weapon.spear.acc":`a spear`,"material.copper":`Copper`,"material.bronze":`Bronze`,"material.iron":`Iron`,"material.steel":`Steel`,"material.mithril":`Mithril`,"rank.novice":`Novice`,"rank.apprentice":`Apprentice`,"rank.smith":`Smith`,"rank.master":`Master`,"rank.grandmaster":`Grandmaster`,"hud.reputation":`Reputation`,"hud.workshop":`Workshop`,"upgrade.forge":`Forge bellows`,"upgrade.anvil":`Heavy hammer`,"upgrade.quench":`Oil barrel`,"upgrade.counter":`Carved counter`,"upgrade.forge.desc":`Wider heat zone, +{q} quality`,"upgrade.anvil.desc":`Wider strike window, +{q} quality`,"upgrade.quench.desc":`Wider quench window, +{q} quality`,"upgrade.counter.desc":`Customers are more patient and tip more`,"workshop.title":`Workshop`,"workshop.tab.upgrades":`Upgrades`,"workshop.tab.recipes":`Recipes`,"workshop.tab.stock":`Stock`,"workshop.close":`Close`,"workshop.level":`Lv. {level}/{max}`,"workshop.buy":`Buy`,"workshop.max":`Maxed`,"workshop.need.rep":`Needs {rep} reputation`,"workshop.owned":`Learned`,"workshop.learn":`Learn`,"workshop.stock.count":`In stock: {count}`,"workshop.stock.buy":`Buy ×{n}`,"workshop.recipe.desc":`Price {price}, strikes: {beats}`,"workshop.material.desc":`Price ×{mult}, +{q} quality`,"order.material":`made of {material}`,"order.supply.stock":`Ingot from stock ({count} left)`,"order.supply.buy":`No ingot — buy one for {cost}`,"order.supply.scrap":`We'll use copper scraps`,"order.supply.none":`Not enough gold for an ingot`,"result.bonus":`Material & workshop bonus: +{bonus}`,"result.rep":`Reputation +{rep}`,"banner.rank":`New title!`,"toast.unlocked":`Unlocked: {name}`,"hud.crew":`Crew`,"crew.title":`Crew`,"crew.tab.team":`Team`,"crew.tab.tavern":`Tavern`,"crew.summary":`Crew {n}/{slots} · wages {wage} per day · payday in {time}`,"crew.unpaid":`Wages are late — the crew is grumbling. Mood is dropping!`,"crew.automated":`Every post is staffed: the shop runs itself, even while you're away.`,"crew.empty":`Nobody yet. Visit the tavern — someone is always looking for work.`,"crew.fire":`Dismiss`,"crew.fire.confirm":`Really dismiss?`,"crew.tavern.refresh":`New faces in {time}`,"crew.tavern.ad":`Call more`,"crew.tavern.empty":`Everyone went home. Wait for new visitors.`,"crew.need.slots":`No room: raise your rank`,"crew.hire":`Hire`,"crew.mood":`Mood`,"crew.level":`Lv. {level} · XP {xp}/{need}`,"crew.level.max":`Lv. {level} (max)`,"crew.wage":`{wage}/day`,"post.forge":`Forge`,"post.anvil":`Anvil`,"post.quench":`Quench`,"post.counter":`Counter`,"post.rest":`Rest`,"race.elf":`Elf`,"race.goblin":`Goblin`,"race.halfling":`Halfling`,"race.gnome":`Gnome`,"role.universal":`All-rounder`,"role.universal.desc":`no weak spots, learns faster`,"role.apprentice":`Apprentice`,"role.apprentice.desc":`a steady hand at forging`,"role.hammerer":`Hammerer`,"role.hammerer.desc":`fast, loves axes and maces`,"role.polisher":`Polisher`,"role.polisher.desc":`fine finishing and quenching`,"role.helper":`Helper`,"role.helper.desc":`cheap and nimble, but botches things`,"role.trader":`Trader`,"role.trader.desc":`bigger tips at the counter`,"role.mechanic":`Mechanic`,"role.mechanic.desc":`very fast, sometimes invents things`,"skill.forge":`Forging`,"skill.finish":`Finish`,"skill.haste":`Speed`,"skill.luck":`Luck`,"trait.grumbler":`Grumbler`,"trait.grumbler.desc":`lower mood`,"trait.perfectionist":`Perfectionist`,"trait.perfectionist.desc":`better quality, but slower`,"trait.cheerful":`Cheerful`,"trait.cheerful.desc":`higher mood`,"trait.drunkard":`Ale lover`,"trait.drunkard.desc":`unpredictable work, but cheaper`,"trait.quick":`Nimble`,"trait.quick.desc":`works faster`,"rarity.common":`Common`,"rarity.rare":`Rare`,"rarity.epic":`Legendary`,"synergy.dwarf_gnome":`The dwarf and the gnome argue about gears — and both love it (+mood).`,"synergy.orc_elf":`The orc and the elf disagree about hairstyles (−mood).`,"synergy.halfling_goblin":`The halfling keeps the goblin fed with pies (+mood).`,"craft.auto":`{name} ({role}) is at work…`,"craft.takeover":`Tap to take the station yourself`,"toast.hired":`{name} joined the crew!`,"toast.levelup":`{name} improves: level {level}!`,"toast.quit":`{name} quit the shop and slammed the door.`,"toast.invention":`{name} invented something! Quality up.`,"toast.flaw":`{name} botched it… Quality down.`,"toast.payday":`Wages paid: −{total}`,"toast.unpaid":`Can't pay wages ({total})! The crew is unhappy.`,"offline.title":`Welcome back!`,"offline.text":`While you were away ({time}), the crew kept working.`,"offline.income":`Takings`,"offline.wages":`Wages`,"offline.total":`Total`,"offline.collect":`Collect`,"offline.double":`×2 for an ad`,"offline.hours":`{h} h {m} min`,"offline.minutes":`{m} min`,"order.line.elf.1":`I require a {weapon}. An elegant one. Crude work offends the forest.`,"order.line.elf.2":`They say you have a master's hands. Make a {weapon} — I'll know at a glance.`,"order.line.elf.3":`Make a {weapon}. Do not rush: beauty dislikes haste. But I won't wait for eternity either.`,"hud.map":`Map`,"shop.village":`Village Forge`,"shop.mountain":`Mountain Hold`,"shop.forest":`Forest Pavilion`,"shop.orcCamp":`Orc Camp`,"shop.village.desc":`Your first forge. A bit of everyone drops by.`,"shop.mountain.desc":`Dwarves pay well and nitpick the metal. Ore is 30% cheaper here.`,"shop.forest.desc":`Elves love elegance: blades and spears, with a bonus for quality.`,"shop.orcCamp.desc":`A steady stream of impatient orcs. Heavy weapons rule.`,"map.title":`World Map`,"map.close":`Close`,"map.travel":`Travel`,"map.open":`Open shop`,"map.customers":`Customers`,"map.specialty":`Specialty`,"map.specialty.none":`none`,"map.ingots":`Ingots −{pct}%`,"map.flow":`Customers ×{mult} as often`,"map.hint":`Staff all 4 posts and the shop trades without you.`,"toast.shopOpened":`New shop opened: {name}!`,"toast.shopArrived":`{name}`,"offline.shops":`Shops working: {n}`,"craft.goto":`Walk over to: {station}`,"craft.tap.goto":`Tap — the smith walks there`,"hint.move.keys":`WASD / arrows or click the floor to walk`,"hint.move.touch":`Tap the floor to walk`,"hud.gems":`Gems`,"d20.gm":`Game Master`,"d20.roll":`Roll the d20`,"d20.dc":`DC {dc}`,"d20.noRoll":`No roll`,"d20.stat.might":`Might`,"d20.stat.craft":`Craft`,"d20.stat.charm":`Charm`,"d20.stat.luck":`Luck`,"d20.mod.rank":`rank`,"d20.mod.crew":`crew`,"d20.mod.skill":`best skill`,"d20.mod.clerk":`clerk`,"d20.outcome.crit":`Critical success!`,"d20.outcome.success":`Success`,"d20.outcome.fail":`Failure`,"d20.outcome.fumble":`Critical failure!`,"d20.reroll":`Reroll · {gems} 💎`,"d20.rerollAd":`▶ Reroll`,"d20.accept":`Accept fate`,"d20.gain.gold":`{sign}{n} gold`,"d20.gain.rep":`{sign}{n} reputation`,"d20.gain.gems":`+{n} 💎`,"d20.gain.ingots":`+{n} {material} ingots`,"d20.gain.mood":`Crew mood {sign}{n}`,"d20.gain.none":`Nothing changes. The story moves on.`,"d20.robbery.title":`Thieves in the night`,"d20.robbery.text":`A creak at the back door. Two hooded figures are tiptoeing toward your strongbox, very badly.`,"d20.robbery.chase":`Grab the poker and chase them`,"d20.robbery.chase.crit":`You chase them three streets. In panic they drop a stolen purse — someone else's. Finders keepers.`,"d20.robbery.chase.success":`They flee, shrieking. The strongbox is untouched and the neighbours applaud.`,"d20.robbery.chase.fail":`You trip over an anvil. When you get up, part of the gold is gone.`,"d20.robbery.chase.fumble":`You chase the wrong shadow into a pig pen. The crew will be laughing for a week. The gold is gone.`,"d20.robbery.bargain":`Talk to them`,"d20.robbery.bargain.crit":`By the end of the talk they're ordering daggers. And paying upfront.`,"d20.robbery.bargain.success":`You haggle them down to a few coins for 'the hard night'. Fair enough.`,"d20.robbery.bargain.fail":`They nod politely, take a good share and leave. Rude.`,"d20.robbery.bargain.fumble":`Your speech moves them so much they take more. For the orphans, they say.`,"d20.robbery.ignore":`Pretend to sleep`,"d20.robbery.ignore.success":`You snore convincingly. In the morning part of the gold is missing, but your pride is intact.`,"d20.envoy.title":`The king's envoy`,"d20.envoy.text":`A herald in shiny boots announces that the crown is looking for smiths. He sniffs your forge suspiciously.`,"d20.envoy.show":`Show your best blade`,"d20.envoy.show.crit":`The herald gasps and drops his scroll. 'The crown must hear of this!' He leaves you a pouch of gems.`,"d20.envoy.show.success":`He nods approvingly and pays for a sample. Word will reach the capital.`,"d20.envoy.show.fail":`'Hmm. Rustic.' He writes something in a little book.`,"d20.envoy.show.fumble":`The blade slips and pins his hat to the wall. Nobody laughs. Out loud.`,"d20.envoy.flatter":`Praise his boots`,"d20.envoy.flatter.crit":`He blushes, tells you the cobbler's name and leaves a gem 'for good taste'.`,"d20.envoy.flatter.success":`He likes you. He'll mention you at court.`,"d20.envoy.flatter.fail":`He accepts the compliment and leaves. That's it.`,"d20.envoy.flatter.fumble":`You call them sandals. He is offended on behalf of the whole kingdom.`,"d20.fair.title":`Harvest fair`,"d20.fair.text":`The town square smells of pies and roasted nuts. A spot for a stall is still free.`,"d20.fair.stall":`Set up a stall`,"d20.fair.stall.crit":`A crowd gathers; a bard writes a jingle about your nails. You sell out by noon.`,"d20.fair.stall.success":`Steady trade all day. Pleasant and profitable.`,"d20.fair.stall.fail":`It rains. You pay the stall fee and sell one horseshoe.`,"d20.fair.stall.fumble":`A goat eats your sign. Then your stock list. You pay for the stall and the goat.`,"d20.fair.contest":`Enter the smithing contest`,"d20.fair.contest.crit":`Your blade sings when struck. The judges award you first prize and a handful of gems.`,"d20.fair.contest.success":`Second place and a fat purse! The crowd remembers your name.`,"d20.fair.contest.fail":`A respectable middle. Nobody remembers the middle.`,"d20.fair.contest.fumble":`Your hammer flies off its handle and lands in the pie tent.`,"d20.fair.skip":`Stay at the forge`,"d20.fair.skip.success":`The fair goes on without you. The forge is warm and quiet.`,"d20.merchant.title":`A suspicious merchant`,"d20.merchant.text":`A goblin with a cart winks: 'Fresh ingots! Barely stolen! Cheap!'`,"d20.merchant.haggle":`Haggle`,"d20.merchant.haggle.crit":`He's so impressed with your haggling he throws in extra ingots and a free wink.`,"d20.merchant.haggle.success":`Good metal for a song. Don't ask where it came from.`,"d20.merchant.haggle.fail":`The ingots are painted rocks. He's already gone.`,"d20.merchant.haggle.fumble":`Painted rocks, a painted cart and a painted goblin. You paid for all three.`,"d20.merchant.pass":`No, thank you`,"d20.merchant.pass.success":`He shrugs and rolls on to the next forge.`,"d20.bard.title":`A wandering bard`,"d20.bard.text":`A bard with a lute offers to compose a song about your forge. 'Free! For now.'`,"d20.bard.listen":`Let him sing`,"d20.bard.listen.crit":`The ballad is a hit. Taverns sing it all week, and an admirer leaves you a gem.`,"d20.bard.listen.success":`A catchy tune. The crew hums it all day and works happier.`,"d20.bard.listen.fail":`The song is about a different smith. Still, a nice melody.`,"d20.bard.listen.fumble":`The song rhymes 'forge' with 'porridge'. People giggle when you pass.`,"d20.bard.decline":`Politely decline`,"d20.bard.decline.success":`He bows and leaves to bother the baker.`,"d20.dragon.title":`An order from a dragon`,"d20.dragon.text":`The ground shakes. A dragon lands outside, polite but enormous. It wants a toothpick. Of steel. Your size.`,"d20.dragon.accept":`Take the job`,"d20.dragon.accept.crit":`The dragon is delighted, pays in gold and gems and promises not to eat anyone you know.`,"d20.dragon.accept.success":`A fine toothpick! The dragon pays generously and flies off humming.`,"d20.dragon.accept.fail":`'Too blunt.' The dragon leaves unimpressed. People talk.`,"d20.dragon.accept.fumble":`The dragon sneezes. Your eyebrows and part of the strongbox are gone.`,"d20.dragon.decline":`Refuse very politely`,"d20.dragon.decline.success":`The dragon sighs and flies off to find a smaller smith.`,"d20.continue":`Continue`,"order.special":`Special order`,"order.needTier":`Needs: {tier} or better`,"order.questReward":`Reward: +{gold} gold, +{rep} rep, +{gems} 💎`,"result.questDone":`Quest complete!`,"result.questFail":`Not good enough. They'll be back.`,"toast.quest":`Quest complete: {name}`,"quest.paladin.name":`Sir Brannoc`,"quest.paladin.intro":`I swore an oath to guard the old bridge. A troll lives under it, and he's very polite, so I need a sword fine enough to impress him into moving out.`,"quest.paladin.done":`A blade worthy of an oath! The troll will be impressed. Possibly into a new career.`,"quest.paladin.fail":`Hm. The troll has better cutlery. I'll come back when you've practiced.`,"quest.witch.name":`Old Mag Thornby`,"quest.witch.intro":`A dagger, dearie. Bronze — iron upsets my mushrooms. Sharp enough to cut moonlight, if you please.`,"quest.witch.done":`Ooh, it hums! The mushrooms approve. Take these pretty stones, they keep giving me looks.`,"quest.witch.fail":`Dull as a Tuesday. I'll come back after the full moon.`,"quest.minstrel.name":`Lirael the Minstrel`,"quest.minstrel.intro":`My new play needs a spear that gleams on stage. Iron, please — the audience can tell.`,"quest.minstrel.done":`Magnificent! I'll write you into the third act. The heroic smith, of course.`,"quest.minstrel.fail":`It doesn't gleam, it… glows sadly. I'll return when inspiration strikes you.`,"quest.stranger.name":`The Hooded Stranger`,"quest.stranger.intro":`No names. No questions. An iron dagger, fine work. I pay well and I pay in advance of forgetting I was here.`,"quest.stranger.done":`…Good. You never saw me. But you did see this purse.`,"quest.stranger.fail":`Not quiet enough. I was never here. I'll be never here again later.`,"quest.king.name":`A 'simple traveller'`,"quest.king.intro":`I am merely a traveller. With a crown-shaped hat. I need a steel sword of masterwork quality. For… travelling.`,"quest.king.done":`Splendid! The kingd— the traveller is grateful. Here's a small token. Quite a large small token.`,"quest.king.fail":`A traveller expects better. I shall travel back another day.`,"hud.journal":`Journal`,"journal.title":`Smith's Journal`,"journal.tab.achievements":`Achievements`,"journal.tab.quests":`Quests`,"journal.tab.reforge":`Reforge`,"journal.achCount":`Unlocked {n} of {total}`,"journal.questWaiting":`Waiting for you somewhere: {material} {weapon}, {tier} or better.`,"journal.questLocked":`Someone will come once you are {rank}.`,"toast.achievement":`🏆 {name} · +{gems} 💎`,"ach.firstOrder.name":`First Sparks`,"ach.firstOrder.desc":`Hand over your first order.`,"ach.orders25.name":`Regulars`,"ach.orders25.desc":`Complete 25 orders.`,"ach.orders100.name":`Town Smith`,"ach.orders100.desc":`Complete 100 orders.`,"ach.orders500.name":`Living Legend`,"ach.orders500.desc":`Complete 500 orders.`,"ach.fine.name":`Fine Work`,"ach.fine.desc":`Forge a Fine weapon.`,"ach.masterwork.name":`Masterwork`,"ach.masterwork.desc":`Forge a Masterwork weapon.`,"ach.legendary.name":`Songs Will Be Sung`,"ach.legendary.desc":`Forge a Legendary weapon.`,"ach.gold1k.name":`Jingling Purse`,"ach.gold1k.desc":`Earn 1,000 gold from orders.`,"ach.gold10k.name":`Golden Anvil`,"ach.gold10k.desc":`Earn 10,000 gold from orders.`,"ach.rankMaster.name":`Master Smith`,"ach.rankMaster.desc":`Reach the rank of Master.`,"ach.allShops.name":`Network of Forges`,"ach.allShops.desc":`Open all four shops.`,"ach.automated.name":`Runs Itself`,"ach.automated.desc":`Fully staff a shop.`,"ach.natural20.name":`Natural 20`,"ach.natural20.desc":`Roll a 20 on the die.`,"ach.natural1.name":`It Happens`,"ach.natural1.desc":`Roll a 1 on the die.`,"ach.firstQuest.name":`Hero's Supplier`,"ach.firstQuest.desc":`Complete a special client's quest.`,"ach.allQuests.name":`Every Tale Told`,"ach.allQuests.desc":`Complete all special client quests.`,"ach.reforge.name":`Born Again in Fire`,"ach.reforge.desc":`Reforge your forge for the first time.`,"reforge.title":`Reforge`,"reforge.text":`Melt everything down and start over: gold, reputation, recipes, shops and crews are reset. Embers of mastery stay forever and make every order pricier.`,"reforge.keep":`You keep: gems, achievements, completed quests and embers.`,"reforge.locked":`Available at the rank of {rank}.`,"reforge.current":`Embers: {embers} · orders +{bonus}%`,"reforge.gain":`Reforge now: +{gain} embers → orders +{bonus}%, start with {gold} gold`,"reforge.noGain":`Earn more gold this run to gain embers.`,"reforge.button":`Reforge`,"reforge.confirm":`Really melt it all? This cannot be undone.`,"reforge.yes":`Yes, into the fire!`,"reforge.no":`Not yet`,"toast.reforge":`Reforged! Embers: {embers}`,"pause.title":`Paused`,"pause.resume":`Continue`,"pause.on":`on`,"pause.off":`off`,"pause.scale":`Interface size`,"pause.scale.0":`S`,"pause.scale.1":`M`,"pause.scale.2":`L`,"pause.language":`Language`,"lang.en":`English`,"lang.ru":`Русский`,"pause.tutorial":`Replay tutorial`,"pause.hint":`Esc or P — pause`,"hud.pause":`Pause`,"tut.skip":`Skip`,"tut.counter":`Lesson {n}/{total}`,"tut.accept":`A customer is at the counter. Read the order and accept it.`,"tut.walk":`Walk to the glowing station (WASD or click the floor) and press its panel.`,"tut.walk.touch":`Tap the panel at the bottom — the smith will walk to the station.`,"tut.play":`Follow the hint on the panel: hold, strike or release at the right moment.`,"tut.finish":`Go through every station and hand the weapon to the customer.`,"tut.workshop":`Well forged! Open the Workshop to spend gold on upgrades.`,"tut.done":`Tutorial finished. The forge is yours!`,"weapon.warhammer":`War hammer`,"weapon.warhammer.acc":`war hammer`,"weapon.runeblade":`Runeblade`,"weapon.runeblade.acc":`runeblade`,"workshop.need.prestige":`Special recipe: needs {n} Reforge(s)`,"hud.rep.tip":`Reputation: {rep}. {left} more to reach {rank}.`,"hud.rep.tipMax":`Reputation: {rep}. Highest rank!`,"map.badge.here":`You are here`,"map.badge.auto":`Runs itself`,"map.badge.idle":`Needs a crew`,"map.badge.available":`Ready to open`,"map.badge.locked":`Locked`,"map.tile.crew":`Crew`,"map.tile.orders":`Orders`,"map.tile.earned":`Earned`,"map.tile.income":`Income / min`,"map.req.rep":`Reputation`,"map.req.gold":`Gold`,"tour.title":`Location tour:`},ru:{"game.title":`Emberforge`,"game.subtitle":`Кузнец Подземья`,"menu.play":`Разжечь горн`,"hud.gold":`Золото`,"hud.patience":`Терпение`,"settings.music":`Музыка`,"settings.sfx":`Звук`,"settings.shake":`Тряска камеры`,"station.forge":`Горн`,"station.anvil":`Наковальня`,"station.quench":`Закалка`,"station.grind":`Точило`,"station.assemble":`Верстак`,"loading.text":`Раздуваем меха…`,"race.human":`Человек`,"race.dwarf":`Дварф`,"race.orc":`Орк`,"weapon.dagger":`Кинжал`,"weapon.sword":`Меч`,"weapon.axe":`Топор`,"weapon.dagger.acc":`кинжал`,"weapon.sword.acc":`меч`,"weapon.axe.acc":`топор`,"order.line.human.1":`Доброго дня! Мне бы {weapon}, да покрепче.`,"order.line.human.2":`Говорят, ты лучший кузнец в округе. Нужен {weapon}.`,"order.line.human.3":`Мой старый сломался о дракона… ладно, о дверь. Новый {weapon}, пожалуйста.`,"order.line.dwarf.1":`Нужен {weapon}. Хороший. И чтоб без халтуры — я проверю.`,"order.line.dwarf.2":`Мой дед ковал лучше. Посмотрим, что ты умеешь. Делай {weapon}!`,"order.line.dwarf.3":`Металл должен петь! Сделай мне {weapon}.`,"order.line.orc.1":`Давай {weapon}! БЫСТРО! Заплачу сверху!`,"order.line.orc.2":`Орк ждать не любит. Орк хочет {weapon}.`,"order.line.orc.3":`Хрум. Нужен {weapon}. Большой. Можно сейчас?`,"order.reward":`≈ {gold}`,"order.accept":`Берусь!`,"order.decline":`Не сегодня`,"craft.ready.forge":`Удерживай, чтобы раздуть меха. Держи жар в светлой зоне.`,"craft.ready.anvil":`Бей, когда кольцо сойдётся с точкой.`,"craft.ready.quench":`Окуни клинок, когда цвет совпадёт с меткой.`,"craft.tap.start":`Нажми, чтобы начать`,"craft.hint.hold":`Держи!`,"craft.hint.tap":`Бей!`,"craft.hint.dip":`Окунай!`,"grade.perfect":`Идеально!`,"grade.good":`Хорошо`,"grade.miss":`Мимо`,"score.label":`Оценка: {score}`,"quality.common":`Обычное`,"quality.good":`Хорошее`,"quality.fine":`Отличное`,"quality.masterwork":`Мастерское`,"quality.legendary":`Легендарное`,"result.title":`{weapon}: {quality}`,"result.price":`Оплата`,"result.tip":`Чаевые`,"result.total":`Итого`,"result.collect":`Отдать заказ`,"result.late":`Клиент заждался — заплатил меньше`,"customer.left":`{name} ушёл, не дождавшись`,"toast.saved":`Сохранено`,"weapon.mace":`Булава`,"weapon.spear":`Копьё`,"weapon.mace.acc":`булаву`,"weapon.spear.acc":`копьё`,"material.copper":`Медь`,"material.bronze":`Бронза`,"material.iron":`Железо`,"material.steel":`Сталь`,"material.mithril":`Мифрил`,"rank.novice":`Новичок`,"rank.apprentice":`Подмастерье`,"rank.smith":`Кузнец`,"rank.master":`Мастер`,"rank.grandmaster":`Великий мастер`,"hud.reputation":`Репутация`,"hud.workshop":`Мастерская`,"upgrade.forge":`Меха горна`,"upgrade.anvil":`Тяжёлый молот`,"upgrade.quench":`Масляная бочка`,"upgrade.counter":`Резной прилавок`,"upgrade.forge.desc":`Шире зона жара, +{q} к качеству`,"upgrade.anvil.desc":`Шире окно удара, +{q} к качеству`,"upgrade.quench.desc":`Шире окно закалки, +{q} к качеству`,"upgrade.counter.desc":`Клиенты терпеливее и щедрее на чаевые`,"workshop.title":`Мастерская`,"workshop.tab.upgrades":`Улучшения`,"workshop.tab.recipes":`Рецепты`,"workshop.tab.stock":`Склад`,"workshop.close":`Закрыть`,"workshop.level":`Ур. {level}/{max}`,"workshop.buy":`Купить`,"workshop.max":`Максимум`,"workshop.need.rep":`Нужно {rep} репутации`,"workshop.owned":`Изучен`,"workshop.learn":`Изучить`,"workshop.stock.count":`На складе: {count}`,"workshop.stock.buy":`Купить ×{n}`,"workshop.recipe.desc":`Цена {price}, ударов: {beats}`,"workshop.material.desc":`Цена ×{mult}, +{q} к качеству`,"order.material":`из: {material}`,"order.supply.stock":`Слиток со склада (осталось {count})`,"order.supply.buy":`Слитка нет — купим за {cost}`,"order.supply.scrap":`Пустим в дело медные обрезки`,"order.supply.none":`Не хватает золота на слиток`,"result.bonus":`Бонус материала и мастерской: +{bonus}`,"result.rep":`Репутация +{rep}`,"banner.rank":`Новое звание!`,"toast.unlocked":`Открыто: {name}`,"hud.crew":`Работники`,"crew.title":`Работники`,"crew.tab.team":`Команда`,"crew.tab.tavern":`Таверна`,"crew.summary":`В команде {n}/{slots} · жалованье {wage} в день · выплата через {time}`,"crew.unpaid":`Жалованье задержано — команда ворчит. Настроение падает!`,"crew.automated":`Все посты заняты: лавка работает сама, даже пока вас нет.`,"crew.empty":`Пока никого. Загляните в таверну — там всегда кто-то ищет работу.`,"crew.fire":`Уволить`,"crew.fire.confirm":`Точно уволить?`,"crew.tavern.refresh":`Новые лица через {time}`,"crew.tavern.ad":`Позвать ещё`,"crew.tavern.empty":`Все разошлись по домам. Ждите новых посетителей.`,"crew.need.slots":`Нет мест: растите ранг`,"crew.hire":`Нанять`,"crew.mood":`Настроение`,"crew.level":`Ур. {level} · опыт {xp}/{need}`,"crew.level.max":`Ур. {level} (макс.)`,"crew.wage":`{wage}/день`,"post.forge":`Горн`,"post.anvil":`Наковальня`,"post.quench":`Закалка`,"post.counter":`Прилавок`,"post.rest":`Отдых`,"race.elf":`Эльф`,"race.goblin":`Гоблин`,"race.halfling":`Полурослик`,"race.gnome":`Гном`,"role.universal":`Универсал`,"role.universal.desc":`без слабых мест, растёт быстрее`,"role.apprentice":`Подмастерье`,"role.apprentice.desc":`крепкая рука в ковке`,"role.hammerer":`Молотобоец`,"role.hammerer.desc":`быстр, любит топоры и булавы`,"role.polisher":`Полировщик`,"role.polisher.desc":`тонкая отделка и закалка`,"role.helper":`Помощник`,"role.helper.desc":`дёшев и шустр, но бывает брак`,"role.trader":`Торговец`,"role.trader.desc":`за прилавком — больше чаевых`,"role.mechanic":`Механик`,"role.mechanic.desc":`очень быстр, иногда что-то изобретает`,"skill.forge":`Ковка`,"skill.finish":`Отделка`,"skill.haste":`Скорость`,"skill.luck":`Удача`,"trait.grumbler":`Ворчун`,"trait.grumbler.desc":`настроение ниже`,"trait.perfectionist":`Перфекционист`,"trait.perfectionist.desc":`лучше качество, но медленнее`,"trait.cheerful":`Весельчак`,"trait.cheerful.desc":`настроение выше`,"trait.drunkard":`Любитель эля`,"trait.drunkard.desc":`работает непредсказуемо, зато дешевле`,"trait.quick":`Шустрый`,"trait.quick.desc":`работает быстрее`,"rarity.common":`Обычный`,"rarity.rare":`Редкий`,"rarity.epic":`Легендарный`,"synergy.dwarf_gnome":`Дварф и гном спорят о шестерёнках — и обоим это нравится (+настроение).`,"synergy.orc_elf":`Орк и эльф не сошлись во взглядах на причёски (−настроение).`,"synergy.halfling_goblin":`Полурослик подкармливает гоблина пирожками (+настроение).`,"craft.auto":`{name} ({role}) за работой…`,"craft.takeover":`Нажмите, чтобы встать к станции самому`,"toast.hired":`{name} в команде!`,"toast.levelup":`{name} растёт: уровень {level}!`,"toast.quit":`{name} ушёл из лавки, хлопнув дверью.`,"toast.invention":`{name} что-то изобрёл! Качество выше.`,"toast.flaw":`{name} напортачил… Качество ниже.`,"toast.payday":`Жалованье выплачено: −{total}`,"toast.unpaid":`Нечем платить жалованье ({total})! Команда недовольна.`,"offline.title":`С возвращением!`,"offline.text":`Пока вас не было ({time}), команда трудилась.`,"offline.income":`Выручка`,"offline.wages":`Жалованье`,"offline.total":`Итого`,"offline.collect":`Забрать`,"offline.double":`×2 за рекламу`,"offline.hours":`{h} ч {m} мин`,"offline.minutes":`{m} мин`,"order.line.elf.1":`Мне нужен {weapon}. Изящный. Грубая работа оскорбляет лес.`,"order.line.elf.2":`Говорят, у тебя руки мастера. Сделай {weapon} — я пойму с первого взгляда.`,"order.line.elf.3":`Сделай {weapon}. Не спеши: красота не терпит суеты. Но и вечность ждать не буду.`,"hud.map":`Карта`,"shop.village":`Деревенская кузница`,"shop.mountain":`Горная крепость`,"shop.forest":`Лесной павильон`,"shop.orcCamp":`Орочий лагерь`,"shop.village.desc":`Твоя первая кузница. Заходят все понемногу.`,"shop.mountain.desc":`Дварфы платят щедро и придираются к металлу. Руда здесь дешевле на 30%.`,"shop.forest.desc":`Эльфы ценят изящество: клинки и копья, за качество — доплата.`,"shop.orcCamp.desc":`Большой поток нетерпеливых орков. Тяжёлое оружие в почёте.`,"map.title":`Карта мира`,"map.close":`Закрыть`,"map.travel":`Отправиться`,"map.open":`Открыть лавку`,"map.customers":`Клиенты`,"map.specialty":`Специализация`,"map.specialty.none":`нет`,"map.ingots":`Слитки −{pct}%`,"map.flow":`Клиенты чаще ×{mult}`,"map.hint":`Займите все 4 поста — и лавка будет торговать без вас.`,"toast.shopOpened":`Открыта лавка: {name}!`,"toast.shopArrived":`{name}`,"offline.shops":`Работало лавок: {n}`,"craft.goto":`Подойди к станции: {station}`,"craft.tap.goto":`Нажми — кузнец подойдёт сам`,"hint.move.keys":`WASD / стрелки или клик по полу — ходить`,"hint.move.touch":`Коснись пола, чтобы идти`,"hud.gems":`Самоцветы`,"d20.gm":`Мастер Игры`,"d20.roll":`Бросить d20`,"d20.dc":`Сложность {dc}`,"d20.noRoll":`Без броска`,"d20.stat.might":`Сила`,"d20.stat.craft":`Мастерство`,"d20.stat.charm":`Обаяние`,"d20.stat.luck":`Удача`,"d20.mod.rank":`ранг`,"d20.mod.crew":`команда`,"d20.mod.skill":`лучший навык`,"d20.mod.clerk":`кассир`,"d20.outcome.crit":`Критический успех!`,"d20.outcome.success":`Успех`,"d20.outcome.fail":`Провал`,"d20.outcome.fumble":`Критический провал!`,"d20.reroll":`Переброс · {gems} 💎`,"d20.rerollAd":`▶ Переброс`,"d20.accept":`Принять судьбу`,"d20.gain.gold":`{sign}{n} золота`,"d20.gain.rep":`{sign}{n} репутации`,"d20.gain.gems":`+{n} 💎`,"d20.gain.ingots":`+{n} слитков: {material}`,"d20.gain.mood":`Настроение команды {sign}{n}`,"d20.gain.none":`Ничего не меняется. История идёт дальше.`,"d20.robbery.title":`Воры в ночи`,"d20.robbery.text":`Скрипнула задняя дверь. Две фигуры в капюшонах крадутся к сундуку. Очень неумело.`,"d20.robbery.chase":`Схватить кочергу и погнаться`,"d20.robbery.chase.crit":`Вы гоните их три квартала. В панике они роняют чужой кошель. Что упало — то пропало.`,"d20.robbery.chase.success":`Визжа, они удирают. Сундук цел, соседи аплодируют.`,"d20.robbery.chase.fail":`Вы спотыкаетесь о наковальню. Пока поднимались — часть золота исчезла.`,"d20.robbery.chase.fumble":`Вы гонитесь не за той тенью и влетаете в свинарник. Команда будет смеяться неделю. Золота нет.`,"d20.robbery.bargain":`Поговорить с ними`,"d20.robbery.bargain.crit":`К концу беседы они заказывают кинжалы. И платят вперёд.`,"d20.robbery.bargain.success":`Вы сторговались на пару монет «за тяжёлую ночь». Справедливо.`,"d20.robbery.bargain.fail":`Они вежливо кивают, берут приличную долю и уходят. Хамы.`,"d20.robbery.bargain.fumble":`Ваша речь так их тронула, что они взяли больше. «Для сирот», говорят.`,"d20.robbery.ignore":`Притвориться спящим`,"d20.robbery.ignore.success":`Вы убедительно храпите. Утром части золота нет, зато гордость цела.`,"d20.envoy.title":`Посланник короля`,"d20.envoy.text":`Глашатай в блестящих сапогах объявляет, что корона ищет кузнецов, и подозрительно принюхивается к горну.`,"d20.envoy.show":`Показать лучший клинок`,"d20.envoy.show.crit":`Глашатай ахает и роняет свиток: «Корона должна это увидеть!» Оставляет мешочек самоцветов.`,"d20.envoy.show.success":`Он одобрительно кивает и покупает образец. Слух дойдёт до столицы.`,"d20.envoy.show.fail":`«Хм. По-деревенски». Он что-то записывает в книжечку.`,"d20.envoy.show.fumble":`Клинок выскальзывает и пришпиливает его шляпу к стене. Никто не смеётся. Вслух.`,"d20.envoy.flatter":`Похвалить его сапоги`,"d20.envoy.flatter.crit":`Он краснеет, называет имя сапожника и оставляет самоцвет «за хороший вкус».`,"d20.envoy.flatter.success":`Вы ему понравились. Он упомянет вас при дворе.`,"d20.envoy.flatter.fail":`Он принимает комплимент и уходит. Всё.`,"d20.envoy.flatter.fumble":`Вы называете их сандалиями. Он обижен за всё королевство.`,"d20.fair.title":`Осенняя ярмарка`,"d20.fair.text":`На площади пахнет пирогами и жареными орехами. Одно место под прилавок ещё свободно.`,"d20.fair.stall":`Поставить прилавок`,"d20.fair.stall.crit":`Собирается толпа, бард сочиняет куплет про ваши гвозди. К полудню всё распродано.`,"d20.fair.stall.success":`Ровная торговля весь день. Приятно и прибыльно.`,"d20.fair.stall.fail":`Идёт дождь. Вы платите за место и продаёте одну подкову.`,"d20.fair.stall.fumble":`Коза съедает вывеску. Потом список товаров. Вы платите за место и за козу.`,"d20.fair.contest":`Участвовать в кузнечном состязании`,"d20.fair.contest.crit":`Ваш клинок поёт от удара. Первый приз и горсть самоцветов!`,"d20.fair.contest.success":`Второе место и толстый кошель! Толпа запомнила ваше имя.`,"d20.fair.contest.fail":`Почётная середина. Середину никто не помнит.`,"d20.fair.contest.fumble":`Молот слетает с рукояти и приземляется в шатёр с пирогами.`,"d20.fair.skip":`Остаться в кузнице`,"d20.fair.skip.success":`Ярмарка шумит без вас. В кузнице тепло и тихо.`,"d20.merchant.title":`Подозрительный торговец`,"d20.merchant.text":`Гоблин с тележкой подмигивает: «Свежие слитки! Почти не краденые! Дёшево!»`,"d20.merchant.haggle":`Поторговаться`,"d20.merchant.haggle.crit":`Он так впечатлён вашим торгом, что докидывает слитков и бесплатное подмигивание.`,"d20.merchant.haggle.success":`Хороший металл за бесценок. Не спрашивайте, откуда.`,"d20.merchant.haggle.fail":`Слитки оказываются крашеными камнями. Гоблина уже и след простыл.`,"d20.merchant.haggle.fumble":`Крашеные камни, крашеная тележка и крашеный гоблин. Вы заплатили за всё.`,"d20.merchant.pass":`Нет, спасибо`,"d20.merchant.pass.success":`Он пожимает плечами и катит к следующей кузнице.`,"d20.bard.title":`Странствующий бард`,"d20.bard.text":`Бард с лютней предлагает сложить песню о вашей кузнице. «Бесплатно! Пока что».`,"d20.bard.listen":`Пусть поёт`,"d20.bard.listen.crit":`Баллада — хит. Её поют во всех тавернах, а поклонница оставляет вам самоцвет.`,"d20.bard.listen.success":`Прилипчивый мотив. Команда напевает его весь день и работает веселее.`,"d20.bard.listen.fail":`Песня оказалась про другого кузнеца. Но мелодия славная.`,"d20.bard.listen.fumble":`В песне «кузня» рифмуется с «рухлядью». Вам вслед хихикают.`,"d20.bard.decline":`Вежливо отказаться`,"d20.bard.decline.success":`Он кланяется и уходит донимать пекаря.`,"d20.dragon.title":`Заказ от дракона`,"d20.dragon.text":`Земля дрожит. У входа садится дракон, вежливый, но огромный. Ему нужна зубочистка. Стальная. Размером с вас.`,"d20.dragon.accept":`Взяться за работу`,"d20.dragon.accept.crit":`Дракон в восторге: платит золотом и самоцветами и обещает не есть ваших знакомых.`,"d20.dragon.accept.success":`Отличная зубочистка! Дракон щедро платит и улетает, напевая.`,"d20.dragon.accept.fail":`«Тупая». Дракон улетает разочарованным. Люди судачат.`,"d20.dragon.accept.fumble":`Дракон чихает. Нет больше ваших бровей и части сундука.`,"d20.dragon.decline":`Очень вежливо отказаться`,"d20.dragon.decline.success":`Дракон вздыхает и улетает искать кузнеца поменьше.`,"d20.continue":`Продолжить`,"order.special":`Особый заказ`,"order.needTier":`Нужно: {tier} или лучше`,"order.questReward":`Награда: +{gold} зол., +{rep} реп., +{gems} 💎`,"result.questDone":`Квест выполнен!`,"result.questFail":`Не дотянули. Клиент ещё вернётся.`,"toast.quest":`Квест выполнен: {name}`,"quest.paladin.name":`Сэр Браннок`,"quest.paladin.intro":`Я поклялся охранять старый мост. Под ним живёт тролль, очень вежливый. Нужен меч настолько хороший, чтобы тролль из уважения съехал.`,"quest.paladin.done":`Клинок, достойный клятвы! Тролль будет впечатлён. Возможно, сменит профессию.`,"quest.paladin.fail":`Хм. У тролля столовые приборы лучше. Вернусь, когда набьёте руку.`,"quest.witch.name":`Бабка Маг Терновая`,"quest.witch.intro":`Кинжальчик, милок. Бронзовый — железо пугает мои грибочки. И чтоб лунный свет резал.`,"quest.witch.done":`Ой, звенит! Грибочки одобряют. Возьми камушки, а то они на меня косятся.`,"quest.witch.fail":`Тупой, как вторник. Зайду после полнолуния.`,"quest.minstrel.name":`Менестрель Лираэль`,"quest.minstrel.intro":`Для новой пьесы нужно копьё, что сверкает на сцене. Железное, пожалуйста: зритель чувствует.`,"quest.minstrel.done":`Великолепно! Впишу вас в третий акт. Героическим кузнецом, конечно.`,"quest.minstrel.fail":`Оно не сверкает, оно… грустно поблёскивает. Вернусь, когда вас посетит вдохновение.`,"quest.stranger.name":`Незнакомец в капюшоне`,"quest.stranger.intro":`Без имён. Без вопросов. Железный кинжал, тонкая работа. Плачу щедро — и заранее забываю, что был здесь.`,"quest.stranger.done":`…Хорошо. Вы меня не видели. А вот кошель — видели.`,"quest.stranger.fail":`Недостаточно тихо. Меня здесь не было. И потом снова не будет.`,"quest.king.name":`«Простой путник»`,"quest.king.intro":`Я всего лишь путник. В шляпе в форме короны. Нужен стальной меч мастерской работы. Для… путешествий.`,"quest.king.done":`Превосходно! Короле… путник благодарен. Вот скромный подарок. Довольно нескромный скромный подарок.`,"quest.king.fail":`Путник ждал большего. Путник ещё вернётся.`,"hud.journal":`Журнал`,"journal.title":`Журнал кузнеца`,"journal.tab.achievements":`Достижения`,"journal.tab.quests":`Квесты`,"journal.tab.reforge":`Переплавка`,"journal.achCount":`Открыто {n} из {total}`,"journal.questWaiting":`Где-то ждёт вас: {weapon} ({material}), {tier} или лучше.`,"journal.questLocked":`Кто-то придёт, когда вы станете: {rank}.`,"toast.achievement":`🏆 {name} · +{gems} 💎`,"ach.firstOrder.name":`Первые искры`,"ach.firstOrder.desc":`Выдать первый заказ.`,"ach.orders25.name":`Завсегдатаи`,"ach.orders25.desc":`Выполнить 25 заказов.`,"ach.orders100.name":`Городской кузнец`,"ach.orders100.desc":`Выполнить 100 заказов.`,"ach.orders500.name":`Живая легенда`,"ach.orders500.desc":`Выполнить 500 заказов.`,"ach.fine.name":`Тонкая работа`,"ach.fine.desc":`Выковать оружие качества «Отличное».`,"ach.masterwork.name":`Мастерская работа`,"ach.masterwork.desc":`Выковать оружие качества «Мастерское».`,"ach.legendary.name":`О нём сложат песни`,"ach.legendary.desc":`Выковать легендарное оружие.`,"ach.gold1k.name":`Звенящий кошель`,"ach.gold1k.desc":`Заработать на заказах 1000 золота.`,"ach.gold10k.name":`Золотая наковальня`,"ach.gold10k.desc":`Заработать на заказах 10 000 золота.`,"ach.rankMaster.name":`Мастер-кузнец`,"ach.rankMaster.desc":`Получить звание «Мастер».`,"ach.allShops.name":`Сеть кузниц`,"ach.allShops.desc":`Открыть все четыре лавки.`,"ach.automated.name":`Работает сама`,"ach.automated.desc":`Полностью укомплектовать лавку.`,"ach.natural20.name":`Натуральная двадцатка`,"ach.natural20.desc":`Выбросить 20 на кубике.`,"ach.natural1.name":`Бывает`,"ach.natural1.desc":`Выбросить 1 на кубике.`,"ach.firstQuest.name":`Поставщик героев`,"ach.firstQuest.desc":`Выполнить квест особого клиента.`,"ach.allQuests.name":`Все истории рассказаны`,"ach.allQuests.desc":`Выполнить все квесты особых клиентов.`,"ach.reforge.name":`Рождённый в огне`,"ach.reforge.desc":`Впервые переплавить кузницу.`,"reforge.title":`Переплавка`,"reforge.text":`Переплавить всё и начать заново: золото, репутация, рецепты, лавки и команды сбрасываются. Угли мастерства остаются навсегда и делают каждый заказ дороже.`,"reforge.keep":`Остаются: самоцветы, достижения, выполненные квесты и угли.`,"reforge.locked":`Доступно со звания «{rank}».`,"reforge.current":`Углей: {embers} · заказы +{bonus}%`,"reforge.gain":`Переплавка сейчас: +{gain} углей → заказы +{bonus}%, старт с {gold} золота`,"reforge.noGain":`Заработайте ещё золота в этом забеге, чтобы получить угли.`,"reforge.button":`Переплавить`,"reforge.confirm":`Точно переплавить всё? Отменить нельзя.`,"reforge.yes":`Да, в огонь!`,"reforge.no":`Пока нет`,"toast.reforge":`Переплавлено! Углей: {embers}`,"pause.title":`Пауза`,"pause.resume":`Продолжить`,"pause.on":`вкл`,"pause.off":`выкл`,"pause.scale":`Размер интерфейса`,"pause.scale.0":`S`,"pause.scale.1":`M`,"pause.scale.2":`L`,"pause.language":`Язык`,"lang.en":`English`,"lang.ru":`Русский`,"pause.tutorial":`Пройти обучение заново`,"pause.hint":`Esc или P — пауза`,"hud.pause":`Пауза`,"tut.skip":`Пропустить`,"tut.counter":`Урок {n}/{total}`,"tut.accept":`У прилавка клиент. Прочитай заказ и прими его.`,"tut.walk":`Подойди к светящейся станции (WASD или клик по полу) и нажми на её панель.`,"tut.walk.touch":`Нажми на панель внизу — кузнец сам дойдёт до станции.`,"tut.play":`Следуй подсказке на панели: держи, бей или отпускай вовремя.`,"tut.finish":`Пройди все станции и отдай оружие клиенту.`,"tut.workshop":`Славная работа! Открой Мастерскую — там золото превращается в улучшения.`,"tut.done":`Обучение пройдено. Горн твой!`,"weapon.warhammer":`Боевой молот`,"weapon.warhammer.acc":`боевой молот`,"weapon.runeblade":`Рунный клинок`,"weapon.runeblade.acc":`рунный клинок`,"workshop.need.prestige":`Особый рецепт: нужно переплавок — {n}`,"hud.rep.tip":`Репутация: {rep}. До ранга «{rank}» осталось {left}.`,"hud.rep.tipMax":`Репутация: {rep}. Высший ранг!`,"map.badge.here":`Вы здесь`,"map.badge.auto":`Работает сама`,"map.badge.idle":`Ждёт работников`,"map.badge.available":`Можно открыть`,"map.badge.locked":`Закрыта`,"map.tile.crew":`Работники`,"map.tile.orders":`Заказов`,"map.tile.earned":`Заработано`,"map.tile.income":`Доход в мин.`,"map.req.rep":`Репутация`,"map.req.gold":`Золото`,"tour.title":`Обход локаций:`}},De=`en`;function F(e){let t=(e??``).toLowerCase().slice(0,2);return t in Ee?t:`en`}function Oe(e){De=e,typeof document<`u`&&(document.documentElement.lang=e)}function I(){return De}function L(e,t){let n=Ee[De][e]??Ee.en[e]??e;if(t)for(let[e,r]of Object.entries(t))n=n.replaceAll(`{${e}}`,String(r));return n}var ke=Object.keys(Ee);function R(e,t){return L(e,t)}var Ae=1e3,je=1001,Me=1002,Ne=1003,Pe=1004,Fe=1005,Ie=1006,Le=1007,Re=1008,ze=1009,Be=1010,Ve=1011,He=1012,Ue=1013,We=1014,Ge=1015,Ke=1016,qe=1017,Je=1018,Ye=1020,Xe=35902,Ze=35899,Qe=1021,$e=1022,et=1023,tt=1026,nt=1027,rt=1028,it=1029,at=1030,ot=1031,st=1033,ct=33776,lt=33777,ut=33778,dt=33779,ft=35840,pt=35841,mt=35842,ht=35843,gt=36196,_t=37492,vt=37496,yt=37488,bt=37489,xt=37490,St=37491,Ct=37808,wt=37809,Tt=37810,Et=37811,Dt=37812,Ot=37813,kt=37814,At=37815,jt=37816,Mt=37817,Nt=37818,Pt=37819,Ft=37820,It=37821,Lt=36492,Rt=36494,zt=36495,Bt=36283,Vt=36284,Ht=36285,Ut=36286,Wt=2300,Gt=2301,Kt=2302,qt=2303,Jt=2400,Yt=2401,Xt=2402,Zt=3200,Qt=`srgb`,$t=`srgb-linear`,en=`linear`,tn=`srgb`,nn=7680,rn=35044,an=2e3;function on(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function cn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ln(){let e=cn(`canvas`);return e.style.display=`block`,e}var un={};function dn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=fn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=fn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pn(...e){let t=e.join(` `);t in un||(un[t]=!0,z(...e))}function mn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var hn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_n=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vn=Math.PI/180,yn=180/Math.PI;function bn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_n[e&255]+_n[e>>8&255]+_n[e>>16&255]+_n[e>>24&255]+`-`+_n[t&255]+_n[t>>8&255]+`-`+_n[t>>16&15|64]+_n[t>>24&255]+`-`+_n[n&63|128]+_n[n>>8&255]+`-`+_n[n>>16&255]+_n[n>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function xn(e,t,n){return Math.max(t,Math.min(n,e))}function Sn(e,t){return(e%t+t)%t}function Cn(e,t,n){return(1-n)*e+n*t}function wn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function En(e,t){if(t.constructor===Float32Array)return e;let n=Tn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dn(e,t){if(t.constructor===Float32Array)return e;let n=Tn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var On=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return An.copy(this).projectOnVector(e),this.sub(An)}reflect(e){return this.sub(An.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},An=new V,jn=new kn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return pn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Mn.makeScale(e,t)),this}rotate(e){return pn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Mn.makeRotation(-e)),this}translate(e,t){return pn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mn=new H,Nn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fn(){let e={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ln(e.r),e.g=Ln(e.g),e.b=Ln(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Rn(e.r),e.g=Rn(e.g),e.b=Rn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?en:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[$t]:{primaries:t,whitePoint:r,transfer:en,toXYZ:Nn,fromXYZ:Pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:Nn,fromXYZ:Pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),e}var In=Fn();function Ln(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Rn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var zn,Bn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zn===void 0&&(zn=cn(`canvas`)),zn.width=e.width,zn.height=e.height;let t=zn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=zn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=cn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ln(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ln(t[e]/255)*255):t[e]=Ln(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Vn=0,Hn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vn++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Un(r[t].image)):e.push(Un(r[t]))}else e=Un(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Un(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Bn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Wn=0,Gn=new V,Kn=class e extends gn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=je,i=je,a=Ie,o=Re,s=et,c=ze,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wn++}),this.uuid=bn(),this.name=``,this.source=new Hn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new On(0,0),this.repeat=new On(1,1),this.center=new On(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gn).x}get height(){return this.source.getSize(Gn).y}get depth(){return this.source.getSize(Gn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ae:e.x-=Math.floor(e.x);break;case je:e.x=e.x<0?0:1;break;case Me:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ae:e.y-=Math.floor(e.y);break;case je:e.y=e.y<0?0:1;break;case Me:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null,Kn.DEFAULT_MAPPING=300,Kn.DEFAULT_ANISOTROPY=1;var qn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this.w=xn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this.w=xn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jn=class extends gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qn(0,0,e,t),this.scissorTest=!1,this.viewport=new qn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Kn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Hn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Yn=class extends Jn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xn=class extends Kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Zn=class extends Kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Qn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/$n.setFromMatrixColumn(e,0).length(),i=1/$n.setFromMatrixColumn(e,1).length(),a=1/$n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tr,e,nr)}lookAt(e,t,n){let r=this.elements;return ar.subVectors(e,t),ar.lengthSq()===0&&(ar.z=1),ar.normalize(),rr.crossVectors(n,ar),rr.lengthSq()===0&&(Math.abs(n.z)===1?ar.x+=1e-4:ar.z+=1e-4,ar.normalize(),rr.crossVectors(n,ar)),rr.normalize(),ir.crossVectors(ar,rr),r[0]=rr.x,r[4]=ir.x,r[8]=ar.x,r[1]=rr.y,r[5]=ir.y,r[9]=ar.y,r[2]=rr.z,r[6]=ir.z,r[10]=ar.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=$n.set(r[0],r[1],r[2]).length(),o=$n.set(r[4],r[5],r[6]).length(),s=$n.set(r[8],r[9],r[10]).length();i<0&&(a=-a),er.copy(this);let c=1/a,l=1/o,u=1/s;return er.elements[0]*=c,er.elements[1]*=c,er.elements[2]*=c,er.elements[4]*=l,er.elements[5]*=l,er.elements[6]*=l,er.elements[8]*=u,er.elements[9]*=u,er.elements[10]*=u,t.setFromRotationMatrix(er),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$n=new V,er=new Qn,tr=new V(0,0,0),nr=new V(1,1,1),rr=new V,ir=new V,ar=new V,or=new Qn,sr=new kn,cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return or.makeRotationFromQuaternion(e),this.setFromRotationMatrix(or,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sr.setFromEuler(this),this.setFromQuaternion(sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cr.DEFAULT_ORDER=`XYZ`;var lr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ur=0,dr=new V,fr=new kn,pr=new Qn,mr=new V,hr=new V,gr=new V,_r=new kn,vr=new V(1,0,0),yr=new V(0,1,0),br=new V(0,0,1),xr={type:`added`},Sr={type:`removed`},Cr={type:`childadded`,child:null},wr={type:`childremoved`,child:null},Tr=class e extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=bn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new cr,r=new kn,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qn},normalMatrix:{value:new H}}),this.matrix=new Qn,this.matrixWorld=new Qn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(vr,e)}rotateY(e){return this.rotateOnAxis(yr,e)}rotateZ(e){return this.rotateOnAxis(br,e)}translateOnAxis(e,t){return dr.copy(e).applyQuaternion(this.quaternion),this.position.add(dr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vr,e)}translateY(e){return this.translateOnAxis(yr,e)}translateZ(e){return this.translateOnAxis(br,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(hr,mr,this.up):pr.lookAt(mr,hr,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),fr.setFromRotationMatrix(pr),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xr),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xr),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,gr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,_r,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tr.DEFAULT_UP=new V(0,1,0),Tr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Er=class extends Tr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Dr={type:`move`},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Er;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ar={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Mr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,In.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=In.workingColorSpace){return this.r=e,this.g=t,this.b=n,In.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=In.workingColorSpace){if(e=Sn(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Mr(i,r,e+1/3),this.g=Mr(i,r,e),this.b=Mr(i,r,e-1/3)}return In.colorSpaceToWorking(this,r),this}setStyle(e,t=Qt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=kr[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return In.workingToColorSpace(Nr.copy(this),e),Math.round(xn(Nr.r*255,0,255))*65536+Math.round(xn(Nr.g*255,0,255))*256+Math.round(xn(Nr.b*255,0,255))}getHexString(e=Qt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=In.workingColorSpace){In.workingToColorSpace(Nr.copy(this),t);let n=Nr.r,r=Nr.g,i=Nr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=In.workingColorSpace){return In.workingToColorSpace(Nr.copy(this),t),e.r=Nr.r,e.g=Nr.g,e.b=Nr.b,e}getStyle(e=Qt){In.workingToColorSpace(Nr.copy(this),e);let t=Nr.r,n=Nr.g,r=Nr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ar),this.setHSL(Ar.h+e,Ar.s+t,Ar.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ar),e.getHSL(jr);let n=Cn(Ar.h,jr.h,t),r=Cn(Ar.s,jr.s,t),i=Cn(Ar.l,jr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nr=new U;U.NAMES=kr;var Pr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends Tr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cr,this.environmentIntensity=1,this.environmentRotation=new cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ir=new V,Lr=new V,Rr=new V,zr=new V,Br=new V,Vr=new V,Hr=new V,Ur=new V,Wr=new V,Gr=new V,Kr=new qn,qr=new qn,Jr=new qn,Yr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ir.subVectors(e,t),r.cross(Ir);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ir.subVectors(r,t),Lr.subVectors(n,t),Rr.subVectors(e,t);let a=Ir.dot(Ir),o=Ir.dot(Lr),s=Ir.dot(Rr),c=Lr.dot(Lr),l=Lr.dot(Rr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zr)!==null&&zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zr.x),s.addScaledVector(a,zr.y),s.addScaledVector(o,zr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kr.setScalar(0),qr.setScalar(0),Jr.setScalar(0),Kr.fromBufferAttribute(e,t),qr.fromBufferAttribute(e,n),Jr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kr,i.x),a.addScaledVector(qr,i.y),a.addScaledVector(Jr,i.z),a}static isFrontFacing(e,t,n,r){return Ir.subVectors(n,t),Lr.subVectors(e,t),Ir.cross(Lr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ir.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),Ir.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Br.subVectors(r,n),Vr.subVectors(i,n),Ur.subVectors(e,n);let s=Br.dot(Ur),c=Vr.dot(Ur);if(s<=0&&c<=0)return t.copy(n);Wr.subVectors(e,r);let l=Br.dot(Wr),u=Vr.dot(Wr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Br,a);Gr.subVectors(e,i);let f=Br.dot(Gr),p=Vr.dot(Gr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Br,a).addScaledVector(Vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qr):Qr.fromBufferAttribute(r,t),Qr.applyMatrix4(e.matrixWorld),this.expandByPoint(Qr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qr),Qr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oi),si.subVectors(this.max,oi),ei.subVectors(e.a,oi),ti.subVectors(e.b,oi),ni.subVectors(e.c,oi),ri.subVectors(ti,ei),ii.subVectors(ni,ti),ai.subVectors(ei,ni);let t=[0,-ri.z,ri.y,0,-ii.z,ii.y,0,-ai.z,ai.y,ri.z,0,-ri.x,ii.z,0,-ii.x,ai.z,0,-ai.x,-ri.y,ri.x,0,-ii.y,ii.x,0,-ai.y,ai.x,0];return!ui(t,ei,ti,ni,si)||(t=[1,0,0,0,1,0,0,0,1],!ui(t,ei,ti,ni,si))?!1:(ci.crossVectors(ri,ii),t=[ci.x,ci.y,ci.z],ui(t,ei,ti,ni,si))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zr=[new V,new V,new V,new V,new V,new V,new V,new V],Qr=new V,$r=new Xr,ei=new V,ti=new V,ni=new V,ri=new V,ii=new V,ai=new V,oi=new V,si=new V,ci=new V,li=new V;function ui(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){li.fromArray(e,a);let o=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),s=t.dot(li),c=n.dot(li),l=r.dot(li);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var di=new V,fi=new On,pi=0,mi=class extends gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=Ge,this.version=0,this._normalizationScale=e===void 0?void 0:Tn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix3(e),this.setXY(t,fi.x,fi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?En(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dn(e,this.array):Math.round(e*t)}},hi=class extends mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gi=class extends mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_i=class extends mi{constructor(e,t,n){super(new Float32Array(e),t,n)}},vi=new Xr,yi=new V,bi=new V,xi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yi.subVectors(e,this.center);let t=yi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yi.copy(e.center).add(bi)),this.expandByPoint(yi.copy(e.center).sub(bi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=0,Ci=new Qn,wi=new Tr,Ti=new V,Ei=new Xr,Di=new Xr,Oi=new V,ki=class e extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Si++}),this.uuid=bn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(on(e)?gi:hi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,n){return Ci.makeTranslation(e,t,n),this.applyMatrix4(Ci),this}scale(e,t,n){return Ci.makeScale(e,t,n),this.applyMatrix4(Ci),this}lookAt(e){return wi.lookAt(e),wi.updateMatrix(),this.applyMatrix4(wi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _i(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ei.setFromBufferAttribute(n),this.morphTargetsRelative?(Oi.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Oi),Oi.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Oi)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Di.setFromBufferAttribute(n),this.morphTargetsRelative?(Oi.addVectors(Ei.min,Di.min),Ei.expandByPoint(Oi),Oi.addVectors(Ei.max,Di.max),Ei.expandByPoint(Oi)):(Ei.expandByPoint(Di.min),Ei.expandByPoint(Di.max))}Ei.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Oi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Oi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Oi.fromBufferAttribute(a,t),o&&(Ti.fromBufferAttribute(e,t),Oi.add(Ti)),r=Math.max(r,n.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new On,p=new On,m=new On,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mi(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ai=new V,ji=new V,Mi=new H,Ni=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ai.subVectors(n,t).cross(ji.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ai),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mi.getNormalMatrix(e),r=this.coplanarPoint(Ai).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pi=0,Fi=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pi++}),this.uuid=bn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ni().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new On().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new On().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ii=new V,Li=new V,Ri=new V,zi=new V,Bi=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Li.copy(e).add(t).multiplyScalar(.5),Ri.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Li);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ri),o=zi.dot(this.direction),s=-zi.dot(Ri),c=zi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Li).addScaledVector(Ri,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),r=Ii.dot(Ii)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=new Qn,Ui=new Bi,Wi=new xi,Gi=new V,Ki=new V,qi=new V,Ji=new V,Yi=new V,Xi=new V,Zi=new V,Qi=new V,W=class extends Tr{constructor(e=new ki,t=new Vi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Yi.fromBufferAttribute(s,e),a?Xi.addScaledVector(Yi,r):Xi.addScaledVector(Yi.sub(t),r))}t.add(Xi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(i),Ui.copy(e.ray).recast(e.near),Wi.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Wi,Gi)===null||Ui.origin.distanceToSquared(Gi)>(e.far-e.near)**2)||(Hi.copy(i).invert(),Ui.copy(e.ray).applyMatrix4(Hi),(n.boundingBox===null||Ui.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ea(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ea(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ea(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ea(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function $i(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Qi.copy(s),Qi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Qi);return l<n.near||l>n.far?null:{distance:l,point:Qi.clone(),object:e}}function ea(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ki),e.getVertexPosition(c,qi),e.getVertexPosition(l,Ji);let u=$i(e,t,n,r,Ki,qi,Ji,Zi);if(u){let e=new V;Yr.getBarycoord(Zi,Ki,qi,Ji,e),i&&(u.uv=Yr.getInterpolatedAttribute(i,s,c,l,e,new On)),a&&(u.uv1=Yr.getInterpolatedAttribute(a,s,c,l,e,new On)),o&&(u.normal=Yr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Yr.getNormal(Ki,qi,Ji,t.normal),u.face=t,u.barycoord=e}return u}var ta=class extends Kn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ne,l=Ne,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},na=class extends mi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new Qn,ia=new Qn,aa=[],oa=new Xr,sa=new Qn,ca=new W,la=new xi,ua=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sa)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),oa.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(oa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),la.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ra),ia.multiplyMatrices(n,ra),ca.matrixWorld=ia,ca.raycast(e,aa);for(let e=0,n=aa.length;e<n;e++){let n=aa[e];n.instanceId=i,n.object=this,t.push(n)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(r*this.count),r,this.count,rt,Ge));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},da=new xi,fa=new On(.5,.5),pa=new V,ma=class{constructor(e=new Ni,t=new Ni,n=new Ni,r=new Ni,i=new Ni,a=new Ni){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),da.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(da)}intersectsSprite(e){return da.center.set(0,0,0),da.radius=.7071067811865476+fa.distanceTo(e.center),da.applyMatrix4(e.matrixWorld),this.intersectsSphere(da)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pa.x=r.normal.x>0?e.max.x:e.min.x,pa.y=r.normal.y>0?e.max.y:e.min.y,pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ha=new Qn,ga=class e{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ha.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ma),n[e].setFromProjectionMatrix(ha,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ma),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_a=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},va=new Qn,ya=new Bi,ba=new xi,xa=new V,Sa=class extends Tr{constructor(e=new ki,t=new _a){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),ba.radius+=i,e.ray.intersectsSphere(ba)===!1)return;va.copy(r).invert(),ya.copy(e.ray).applyMatrix4(va);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xa.fromBufferAttribute(l,n),Ca(xa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xa.fromBufferAttribute(l,a),Ca(xa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ca(e,t,n,r,i,a,o){let s=ya.distanceSqToPoint(e);if(s<n){let n=new V;ya.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wa=class extends Kn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ta=class extends Kn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ea=class extends Kn{constructor(e,t,n=We,r,i,a,o=Ne,s=Ne,c,l=tt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Da=class extends Ea{constructor(e,t=We,n=301,r,i,a=Ne,o=Ne,s,c=tt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},G=class e extends ki{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _i(c,3)),this.setAttribute(`normal`,new _i(l,3)),this.setAttribute(`uv`,new _i(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},K=class e extends ki{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new _i(u,3)),this.setAttribute(`normal`,new _i(d,3)),this.setAttribute(`uv`,new _i(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new On,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class e extends K{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Aa=class e extends ki{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new _i(i,3)),this.setAttribute(`normal`,new _i(i.slice(),3)),this.setAttribute(`uv`,new _i(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new On,s=new On,c=new On;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ja=class e extends Aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ma=class e extends Aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Na=class e extends Aa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Pa=class e extends ki{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _i(p,3)),this.setAttribute(`normal`,new _i(m,3)),this.setAttribute(`uv`,new _i(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Fa=class e extends ki{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new On;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new _i(s,3)),this.setAttribute(`normal`,new _i(c,3)),this.setAttribute(`uv`,new _i(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ia=class e extends ki{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _i(p,3)),this.setAttribute(`normal`,new _i(m,3)),this.setAttribute(`uv`,new _i(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},La=class e extends ki{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new _i(c,3)),this.setAttribute(`normal`,new _i(l,3)),this.setAttribute(`uv`,new _i(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ra(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ba(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ba(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function za(e){let t={};for(let n=0;n<e.length;n++){let r=Ra(e[n]);for(let e in r)t[e]=r[e]}return t}function Ba(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Va(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ha(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:In.workingColorSpace}var Ua={clone:Ra,merge:za},Wa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ga=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ka=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wa,this.fragmentShader=Ga,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=Va(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new On().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new qn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Qn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends Ka{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ja=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new On(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ya=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Zt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Za(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Qa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var $a=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},eo=class extends $a{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jt,endingEnd:Jt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yt:i=e,o=2*t-n;break;case Xt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Yt:a=e,s=2*n-t;break;case Xt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},to=class extends $a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},no=class extends $a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ro=class extends $a{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=oo(n,t,g,y,r);i[p]=io(x,o,_,b,m)}return i}};function io(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ao(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function oo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=io(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ao(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var so=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Qa(e.settings)&&(n.settings={inTangents:Za(e.settings.inTangents,Array),outTangents:Za(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wt:t=this.InterpolantFactoryMethodDiscrete;break;case Gt:t=this.InterpolantFactoryMethodLinear;break;case Kt:t=this.InterpolantFactoryMethodSmooth;break;case qt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wt;case this.InterpolantFactoryMethodLinear:return Gt;case this.InterpolantFactoryMethodSmooth:return Kt;case this.InterpolantFactoryMethodBezier:return qt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qa(this.settings)&&(co(this.settings.inTangents,e),co(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qa(this.settings)&&(lo(this.settings.inTangents,e),lo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&sn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Kt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Qa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function co(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}so.prototype.ValueTypeName=``,so.prototype.TimeBufferType=Float32Array,so.prototype.ValueBufferType=Float32Array,so.prototype.DefaultInterpolation=Gt;var uo=class extends so{constructor(e,t,n){super(e,t,n)}};uo.prototype.ValueTypeName=`bool`,uo.prototype.ValueBufferType=Array,uo.prototype.DefaultInterpolation=Wt,uo.prototype.InterpolantFactoryMethodLinear=void 0,uo.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends so{constructor(e,t,n,r){super(e,t,n,r)}};fo.prototype.ValueTypeName=`color`;var po=class extends so{constructor(e,t,n,r){super(e,t,n,r)}};po.prototype.ValueTypeName=`number`;var mo=class extends $a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ho=class extends so{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}};ho.prototype.ValueTypeName=`quaternion`,ho.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends so{constructor(e,t,n){super(e,t,n)}};go.prototype.ValueTypeName=`string`,go.prototype.ValueBufferType=Array,go.prototype.DefaultInterpolation=Wt,go.prototype.InterpolantFactoryMethodLinear=void 0,go.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends so{constructor(e,t,n,r){super(e,t,n,r)}};_o.prototype.ValueTypeName=`vector`;var vo=class extends Tr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yo=class extends vo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bo=new Qn,xo=new V,So=new V,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new On(512,512),this.mapType=ze,this.map=null,this.mapPass=null,this.matrix=new Qn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new On(1,1),this._viewportCount=1,this._viewports=[new qn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xo.setFromMatrixPosition(e.matrixWorld),t.position.copy(xo),So.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(So),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new V,To=new kn,Eo=new V,Do=class extends Tr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Qn,this.projectionMatrix=new Qn,this.projectionMatrixInverse=new Qn,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,To,Eo),Eo.x===1&&Eo.y===1&&Eo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,Eo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wo,To,Eo),Eo.x===1&&Eo.y===1&&Eo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,To,Eo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Oo=new V,ko=new On,Ao=new On,jo=class extends Do{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yn*2*Math.atan(Math.tan(vn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z)}getViewSize(e,t){return this.getViewBounds(e,ko,Ao),t.subVectors(Ao,ko)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mo=class extends Co{constructor(){super(new jo(90,1,.5,500)),this.isPointLightShadow=!0}},No=class extends vo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Mo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Po=class extends Do{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fo=class extends Co{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tr.DEFAULT_UP),this.updateMatrix(),this.target=new Tr,this.shadow=new Fo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Lo=-90,Ro=1,zo=class extends Tr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new jo(Lo,Ro,e,t);r.layers=this.layers,this.add(r);let i=new jo(Lo,Ro,e,t);i.layers=this.layers,this.add(i);let a=new jo(Lo,Ro,e,t);a.layers=this.layers,this.add(a);let o=new jo(Lo,Ro,e,t);o.layers=this.layers,this.add(o);let s=new jo(Lo,Ro,e,t);s.layers=this.layers,this.add(s);let c=new jo(Lo,Ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bo=class extends jo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Vo=`\\[\\]\\.:\\/`,Ho=RegExp(`[\\[\\]\\.:\\/]`,`g`),Uo=`[^\\[\\]\\.:\\/]`,Wo=`[^`+Vo.replace(`\\.`,``)+`]`,Go=`((?:WC+[\\/:])*)`.replace(`WC`,Uo),Ko=`(WCOD+)?`.replace(`WCOD`,Wo),qo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Uo),Jo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Uo),Yo=RegExp(`^`+Go+Ko+qo+Jo+`$`),Xo=[`material`,`materials`,`bones`,`map`],Zo=class{constructor(e,t,n){let r=n||Qo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ho,``)}static parseTrackName(e){let t=Yo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Xo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qo.Composite=Zo,Qo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Qo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Qo.prototype.GetterByBindingType=[Qo.prototype._getValue_direct,Qo.prototype._getValue_array,Qo.prototype._getValue_arrayElement,Qo.prototype._getValue_toArray],Qo.prototype.SetterByBindingTypeAndVersioning=[[Qo.prototype._setValue_direct,Qo.prototype._setValue_direct_setNeedsUpdate,Qo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qo.prototype._setValue_array,Qo.prototype._setValue_array_setNeedsUpdate,Qo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qo.prototype._setValue_arrayElement,Qo.prototype._setValue_arrayElement_setNeedsUpdate,Qo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qo.prototype._setValue_fromArray,Qo.prototype._setValue_fromArray_setNeedsUpdate,Qo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $o=new Qn,es=class{constructor(e,t,n=0,r=1/0){this.ray=new Bi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return $o.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($o),this}intersectObject(e,t=!0,n=[]){return ns(e,this,n,t),n.sort(ts),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ns(e[r],this,n,t);return n.sort(ts),n}};function ts(e,t){return e.distance-t.distance}function ns(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ns(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function rs(e,t,n,r){let i=is(r);switch(n){case Qe:return e*t;case rt:case it:return e*t/i.components*i.byteLength;case at:case ot:return e*t*2/i.components*i.byteLength;case $e:return e*t*3/i.components*i.byteLength;case et:case st:return e*t*4/i.components*i.byteLength;case ct:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ut:case dt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pt:case ht:return Math.max(e,16)*Math.max(t,8)/4;case ft:case mt:return Math.max(e,8)*Math.max(t,8)/2;case gt:case _t:case yt:case bt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vt:case xt:case St:case Ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Tt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Dt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ot:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case kt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case At:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Mt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Nt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Pt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ft:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case It:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lt:case Rt:case zt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Bt:case Vt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ht:case Ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function is(e){switch(e){case ze:case Be:return{byteLength:1,components:1};case He:case Ve:case Ke:return{byteLength:2,components:1};case qe:case Je:return{byteLength:2,components:4};case We:case Ue:case Ge:return{byteLength:4,components:1};case Xe:case Ze:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function as(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function os(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new On(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new On(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},ss={basic:{uniforms:za([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:za([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:za([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:za([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:za([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new U(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:za([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:za([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:za([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:za([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:za([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:za([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:za([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:za([J.lights,J.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ss.physical={uniforms:za([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new On(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new On},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new On},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var cs={r:0,b:0,g:0},ls=new Qn,us=new H;us.set(-1,0,0,0,1,0,0,0,1);function ds(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new G(1,1,1),new Ka({name:`BackgroundCubeMaterial`,uniforms:Ra(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ls.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(us),l.material.toneMapped=In.getTransfer(i.colorSpace)!==tn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new Pa(2,2),new Ka({name:`BackgroundMaterial`,uniforms:Ra(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=In.getTransfer(i.colorSpace)!==tn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(cs,Ha(e)),n.buffers.color.setClear(cs.r,cs.g,cs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function fs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ps(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ms(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function hs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ni,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gs=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new G(5,5,5),i=new Ka({name:`CubemapFromEquirect`,uniforms:Ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ie),new zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_s=256,vs=3,ys=20,bs=256,xs=16,Ss=3,Cs=new V,ws=new U,Ts=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new W(new G(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ws));let h=new zo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ms(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=js(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_s,wn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_s:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Es(e,!1,!1),n=Math.log2(e)-vs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Es(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ms()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=js()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Os(),this._integrationMaterial=ks());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ss)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=As());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Es(e,t,n){return new gs(e,{minFilter:Re,generateMipmaps:t,type:Ke,colorSpace:$t,depthBuffer:n})}function Ds(e,t,n){return new Ka({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Os(){return Ds(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bs}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ks(){return Ds(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function As(){return Ds(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ys}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function js(){return Ds(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ms(){return Ds(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ns(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new gs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ts(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ts(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ps(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Fs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gi:hi)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Is(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ls(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Rs(e,t,n){let r=new WeakMap,i=new qn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Xn(h,p,m,u);g.type=Ge,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new On(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function zs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Bs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Vs(e,t,n,r,i,a){let o=new Yn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ki;u.setAttribute(`position`,new _i([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _i([0,2,0,0,2,0],2));let d=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new Po(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Yn(t,n,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),c=new Yn(t,n,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ea(t,n),a===!0&&(l.format=nt,l.type=Ye)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},In.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Bs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Hs=new Kn,Us=new Ea(1,1),Ws=new Da(1),Gs=new Xn,Ks=new Zn,qs=new wa,Js=[],Ys=[],Xs=new Float32Array(16),Zs=new Float32Array(9),Qs=new Float32Array(4);function $s(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Js[i];if(a===void 0&&(a=new Float32Array(i),Js[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ec(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nc(e,t){let n=Ys[t];n===void 0&&(n=new Int32Array(t),Ys[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ec(n,t))return;e.uniform2fv(this.addr,t),tc(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ec(n,t))return;e.uniform3fv(this.addr,t),tc(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ec(n,t))return;e.uniform4fv(this.addr,t),tc(n,t)}}function sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ec(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tc(n,t)}else{if(ec(n,r))return;Qs.set(r),e.uniformMatrix2fv(this.addr,!1,Qs),tc(n,r)}}function cc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ec(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tc(n,t)}else{if(ec(n,r))return;Zs.set(r),e.uniformMatrix3fv(this.addr,!1,Zs),tc(n,r)}}function lc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ec(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tc(n,t)}else{if(ec(n,r))return;Xs.set(r),e.uniformMatrix4fv(this.addr,!1,Xs),tc(n,r)}}function uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ec(n,t))return;e.uniform2iv(this.addr,t),tc(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ec(n,t))return;e.uniform3iv(this.addr,t),tc(n,t)}}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ec(n,t))return;e.uniform4iv(this.addr,t),tc(n,t)}}function mc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ec(n,t))return;e.uniform2uiv(this.addr,t),tc(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ec(n,t))return;e.uniform3uiv(this.addr,t),tc(n,t)}}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ec(n,t))return;e.uniform4uiv(this.addr,t),tc(n,t)}}function vc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?vc(Us):Hs,n.setTexture2D(t||a,i)}function bc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ks,i)}function xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?vc(Ws):qs,n.setTextureCube(t||a,i)}function Sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Gs,i)}function Cc(e){switch(e){case 5126:return rc;case 35664:return ic;case 35665:return ac;case 35666:return oc;case 35674:return sc;case 35675:return cc;case 35676:return lc;case 5124:case 35670:return uc;case 35667:case 35671:return dc;case 35668:case 35672:return fc;case 35669:case 35673:return pc;case 5125:return mc;case 36294:return hc;case 36295:return gc;case 36296:return _c;case 35678:case 36198:case 36298:case 36306:case 35682:return yc;case 35679:case 36299:case 36307:return bc;case 35680:case 36300:case 36308:case 36293:return xc;case 36289:case 36303:case 36311:case 36292:return Sc}}function wc(e,t){e.uniform1fv(this.addr,t)}function Tc(e,t){let n=$s(t,this.size,2);e.uniform2fv(this.addr,n)}function Ec(e,t){let n=$s(t,this.size,3);e.uniform3fv(this.addr,n)}function Dc(e,t){let n=$s(t,this.size,4);e.uniform4fv(this.addr,n)}function Oc(e,t){let n=$s(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function kc(e,t){let n=$s(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ac(e,t){let n=$s(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jc(e,t){e.uniform1iv(this.addr,t)}function Mc(e,t){e.uniform2iv(this.addr,t)}function Nc(e,t){e.uniform3iv(this.addr,t)}function Pc(e,t){e.uniform4iv(this.addr,t)}function Fc(e,t){e.uniform1uiv(this.addr,t)}function Ic(e,t){e.uniform2uiv(this.addr,t)}function Lc(e,t){e.uniform3uiv(this.addr,t)}function Rc(e,t){e.uniform4uiv(this.addr,t)}function zc(e,t,n){let r=this.cache,i=t.length,a=nc(n,i);ec(r,a)||(e.uniform1iv(this.addr,a),tc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?vc(Us):Hs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Bc(e,t,n){let r=this.cache,i=t.length,a=nc(n,i);ec(r,a)||(e.uniform1iv(this.addr,a),tc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ks,a[e])}function Vc(e,t,n){let r=this.cache,i=t.length,a=nc(n,i);ec(r,a)||(e.uniform1iv(this.addr,a),tc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?vc(Ws):qs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Hc(e,t,n){let r=this.cache,i=t.length,a=nc(n,i);ec(r,a)||(e.uniform1iv(this.addr,a),tc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Gs,a[e])}function Uc(e){switch(e){case 5126:return wc;case 35664:return Tc;case 35665:return Ec;case 35666:return Dc;case 35674:return Oc;case 35675:return kc;case 35676:return Ac;case 5124:case 35670:return jc;case 35667:case 35671:return Mc;case 35668:case 35672:return Nc;case 35669:case 35673:return Pc;case 5125:return Fc;case 36294:return Ic;case 36295:return Lc;case 36296:return Rc;case 35678:case 36198:case 36298:case 36306:case 35682:return zc;case 35679:case 36299:case 36307:return Bc;case 35680:case 36300:case 36308:case 36293:return Vc;case 36289:case 36303:case 36311:case 36292:return Hc}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cc(t.type)}},Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uc(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Jc(e,t){e.seq.push(t),e.map[t.id]=t}function Yc(e,t,n){let r=e.name,i=r.length;for(qc.lastIndex=0;;){let a=qc.exec(r),o=qc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Jc(n,l===void 0?new Wc(s,e,t):new Gc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Kc(s),Jc(n,e)),n=e}}}var Xc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Yc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Zc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Qc=37297,$c=0;function el(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tl=new H;function nl(e){In._getMatrix(tl,In.workingColorSpace,e);let t=`mat3( ${tl.elements.map(e=>e.toFixed(4))} )`;switch(In.getTransfer(e)){case en:return[t,`LinearTransferOETF`];case tn:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+el(e.getShaderSource(t),r)}return i}function il(e,t){let n=nl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var al={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ol(e,t){let n=al[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var sl=new V;function cl(){return In.getLuminanceCoefficients(sl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sl.x.toFixed(4)}, ${sl.y.toFixed(4)}, ${sl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ll(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fl).join(`
`)}function ul(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function dl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function fl(e){return e!==``}function pl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ml(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hl=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(e){return e.replace(hl,_l)}function _l(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gl(n)}var vl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(e){return e.replace(vl,bl)}function bl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xl(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Cl(e){return Sl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var wl={302:`ENVMAP_MODE_REFRACTION`};function Tl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:wl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var El={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Dl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:El[e.combine]||`ENVMAP_BLENDING_NONE`}function Ol(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Cl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Tl(n),d=Dl(n),f=ll(n),p=ul(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fl).join(`
`),g.length>0&&(g+=`
`)):(h=[xl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fl).join(`
`),g=[xl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:ol(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,il(`linearToOutputTexel`,n.outputColorSpace),cl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fl).join(`
`)),o=gl(o),o=pl(o,n),o=ml(o,n),s=gl(s),s=pl(s,n),s=ml(s,n),o=yl(o),s=yl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Zc(i,i.VERTEX_SHADER,v),x=Zc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rl(i,b,`vertex`),n=rl(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Xc(i,m),w=dl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Qc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$c++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var kl=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jl(e),t.set(e,n)),n}},jl=class{constructor(e){this.id=kl++,this.code=e,this.usedTimes=0}};function Ml(e){return e===1030||e===37490||e===36285}function Nl(e,t,n,r,i,a){let o=new lr,s=new Al,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ss[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,L=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,R=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:In.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Fe.length-1:null,envMapSize:re?Fe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Ml(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:L,thicknessMap:ke,gradientMap:R,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&In.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&In.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ss[t];n=Ua.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ol(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Pl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Fl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Il(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ll(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Fl),r.length>1&&r.sort(t||Il),i.length>1&&i.sort(t||Il)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Rl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ll,e.set(t,[i])):n>=r.length?(i=new Ll,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function zl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Bl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new On,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Vl=0;function Hl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ul(e){let t=new zl,n=Bl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new Qn,o=new Qn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Hl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Vl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Wl(e){let t=new Ul(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Gl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Wl(e),t.set(n,[a])):r>=i.length?(a=new Wl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ql=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jl=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Yl=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Xl=new Qn,Zl=new V,Ql=new V;function $l(e,t,n){let r=new ma,i=new On,a=new On,o=new qn,s=new Ya,c=new Xa,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ka({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new On},radius:{value:4}},vertexShader:Kl,fragmentShader:ql}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ki;m.setAttribute(`position`,new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new W(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Yn(i.x,i.y,{format:at,type:Ke,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ea(i.x,i.y,Ge),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=tt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ne,d.map.depthTexture.magFilter=Ne}else l.isPointLight?(d.map=new gs(i.x),d.map.depthTexture=new Da(i.x,We)):(d.map=new Yn(i.x,i.y),d.map.depthTexture=new Ea(i.x,i.y,We)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=tt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ie,d.map.depthTexture.magFilter=Ie):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ne,d.map.depthTexture.magFilter=Ne);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Zl.setFromMatrixPosition(l.matrixWorld),e.position.copy(Zl),Ql.copy(e.position),Ql.add(Jl[t]),e.up.copy(Yl[t]),e.lookAt(Ql),e.updateMatrixWorld(),n.makeTranslation(-Zl.x,-Zl.y,-Zl.z),Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Yn(i.x,i.y,{format:at,type:Ke}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function eu(e,t){function n(){let t=!1,n=new qn,r=null,i=new qn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new qn().fromArray(ie),se=new qn().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),N!==t&&(e.activeTexture(t),N=t)}function P(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ee-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function R(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Ae,texImage3D:je,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:ke,texStorage3D:R,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Pe,viewport:Fe,reset:Re}}function tu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new On,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):cn(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?en:In.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Ae]:e.REPEAT,[je]:e.CLAMP_TO_EDGE,[Me]:e.MIRRORED_REPEAT},ae={[Ne]:e.NEAREST,[Pe]:e.NEAREST_MIPMAP_NEAREST,[Fe]:e.NEAREST_MIPMAP_LINEAR,[Ie]:e.LINEAR,[Le]:e.LINEAR_MIPMAP_NEAREST,[Re]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=In.getPrimaries(In.workingColorSpace),r=o.colorSpace===``?null:In.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===nt,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=rs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=rs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=In.getPrimaries(In.workingColorSpace),r=o.colorSpace===``?null:In.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===nt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(In.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function nu(e,t){function n(n,r=``){let i,a=In.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ru=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iu=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ka({vertexShader:ru,fragmentShader:iu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new Pa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends gn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new au,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new On,C=null,w=null,T=new jo;T.viewport=new qn;let E=new jo;E.viewport=new qn;let D=[T,E],O=new Bo,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Or,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Or,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Or,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?nt:tt,a=_.stencil?Ye:We);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Yn(d.textureWidth,d.textureHeight,{format:et,type:ze,depthTexture:new Ea(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Yn(f.framebufferWidth,f.framebufferHeight,{format:et,type:ze,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new jo,o.layers.enable(n),o.viewport=new qn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Oa,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new as;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},su=new Qn,cu=new H;cu.set(-1,0,0,0,1,0,0,0,1);function lu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ha(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(su.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function uu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var du=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fu=null;function pu(){return fu===null&&(fu=new ta(du,16,16,at,Ke),fu.name=`DFG_LUT`,fu.minFilter=Ie,fu.magFilter=Ie,fu.wrapS=je,fu.wrapT=je,fu.generateMipmaps=!1,fu.needsUpdate=!0),fu}var mu=class{constructor(e={}){let{canvas:t=ln(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ze}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([st,ot,it]),g=new Set([ze,We,He,Ye,qe,Je]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Qt;let j=0,ee=0,M=null,te=-1,ne=null,N=new qn,re=new qn,ie=null,ae=new U(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new qn(0,0,se,ce),pe=new qn(0,0,se,ce),me=!1,he=new ma,ge=new ga,_e=!1,ve=!1,ye=new Qn,be=new V,xe=new qn,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,L,ke,R,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Be,Ve,Ue,Ge,Xe,Ze,Qe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),B(`WebGLRenderer: `+e.message),e}function $e(){Ee=new Ps(P),Ee.init(),Xe=new nu(P,Ee),De=new ms(P,Ee,e,Xe),F=new eu(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new Ls(P),I=new Pl,L=new tu(P,Ee,F,I,De,Xe,Oe),ke=new Ns(T),R=new os(P),Ze=new fs(P,R),Ae=new Fs(P,R,Oe,Ze),je=new zs(P,Ae,R,Ze,Oe),Ve=new Rs(P,De,L),Ie=new hs(I),Me=new Nl(T,ke,Ee,De,Ze,Ie),Ne=new lu(T,I),Pe=new Rl,Fe=new Gl(Ee),Be=new ds(T,ke,F,je,p,s),Le=new $l(T,je,De),Qe=new uu(P,Oe,De,F),Ue=new ps(P,Ee,Oe),Ge=new Is(P,Ee,Oe),Oe.programs=Me.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Pe,T.shadowMap=Le,T.state=F,T.info=Oe}m!==1009&&(w=new Vs(m,t.width,t.height,o,r,i));let et=new ou(T,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){et.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(N.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Be.dispose(),Pe.dispose(),Fe.dispose(),L.dispose(),I.dispose(),ke.dispose(),je.dispose(),Ae.dispose(),Ze.dispose(),Qe.dispose(),Me.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,pt),et.removeEventListener(`sessionend`,mt),ht.stop()};function tt(e){e.preventDefault(),dn(`WebGLRenderer: Context Lost.`),E=!0}function nt(){dn(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=Le.enabled,n=Le.autoUpdate,r=Le.needsUpdate,i=Le.type;$e(),Oe.autoReset=e,Le.enabled=t,Le.autoUpdate=n,Le.needsUpdate=r,Le.type=i}function rt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ct(t)}function ct(e){lt(e),I.remove(e)}function lt(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Me.releaseProgram(e)}),e.isShaderMaterial&&Me.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ae.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Ue;if(c!==null&&(h=R.get(c),g=Ge,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?R.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Ie.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Fe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Ie.init(this.clippingPlanes,ve),_e===!0&&Ie.setGlobalState(this.clippingPlanes,t),D!==null&&Le.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dt=null;function ft(e){dt&&dt(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new as;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){dt=e,et.setAnimationLoop(e),e===null?ht.stop():ht.start()},et.addEventListener(`sessionstart`,pt),et.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Fe.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,an,t.reversedDepth),ve=this.localClippingEnabled,_e=Ie.init(this.clippingPlanes,ve),b=Pe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,T.sortObjects)}gt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ce&&Be.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Ie.beginShadows();let i=x.state.shadowsArray;if(Le.render(i,e,t),_e===!0&&Ie.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vt(n,r,e,i[t]);Ce&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(b,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Ce&&Be.render(e),_t(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ze.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&Ie.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=je.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=je.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Ie.setGlobalState(T.clippingPlanes,n),r&&F.viewport(N.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Yn(1,1,{generateMipmaps:!0,type:e?Ke:ze,minFilter:Re,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:In.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Be.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Ie.setGlobalState(T.clippingPlanes,r),yt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Me.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Me.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Me.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Me.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ie.uniform),Tt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Xc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:In.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;Ie.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ie.numPlanes||v.numIntersection!==Ie.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ct(r,t,i,s,h):St(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ve.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=pu()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Dt(j,k),a&&r.fog===!0&&Ne.refreshFogUniforms(j,a),Ne.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Xc.upload(P,wt(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Xc.upload(P,wt(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,w),Qe.bind(n,w)}}return w}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(N),F.scissor(re),F.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(N),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function kt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await mn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=In._getDrawingBufferColorSpace(e),t.unpackColorSpace=In._getUnpackColorSpace()}},hu=class{element;camera;shakeEnabled=!0;yaw=N.yaw;targetYaw=N.yaw;base=new V(N.target.x,N.target.y,N.target.z);home=this.base.clone();focused=!1;target=this.home.clone();desiredTarget=this.home.clone();distance=N.distance;desiredDistance=N.distance;aspectMult=1;shakeAmp=0;shakeT=0;dragging=!1;lastX=0;cleanup=[];constructor(e,t){this.element=t,this.camera=new jo(N.fov,e,N.near,N.far),this.bindInput(),this.apply()}get viewYaw(){return this.yaw}follow(e,t,n){this.home.set(this.base.x+(e-this.base.x)*n,this.base.y,this.base.z+(t-this.base.z)*n),this.focused||this.desiredTarget.copy(this.home)}focus(e,t,n){this.focused=!0,this.desiredTarget.set(e,t,n),this.desiredDistance=N.distance*fe.distanceMult}clearFocus(){this.focused=!1,this.desiredTarget.copy(this.home),this.desiredDistance=N.distance}shake(e){this.shakeEnabled&&(this.shakeAmp=Math.max(this.shakeAmp,e))}update(e){let t=1-Math.exp(-N.damping*e),n=1-Math.exp(-fe.targetLerp*e);this.yaw+=(this.targetYaw-this.yaw)*t,this.target.lerp(this.desiredTarget,n),this.distance+=(this.desiredDistance*this.aspectMult-this.distance)*n,this.shakeT+=e,this.shakeAmp*=Math.exp(-fe.shakeDecay*e),this.apply()}setViewShift(e){let t=this.camera.aspect;e>0?this.camera.setViewOffset(t,1,0,e,t,1):this.camera.clearViewOffset()}setAspect(e){this.camera.aspect=e;let t=N.minAspect;this.aspectMult=e<t?(t/e)**+N.narrowDistancePow:1,this.camera.updateProjectionMatrix()}apply(){let e=this.distance,t=N.pitch,n=Math.sin(this.shakeT*71)*this.shakeAmp,r=Math.sin(this.shakeT*53+1.3)*this.shakeAmp;this.camera.position.set(this.target.x+Math.sin(this.yaw)*Math.cos(t)*e+n,this.target.y+Math.sin(t)*e+r,this.target.z+Math.cos(this.yaw)*Math.cos(t)*e),this.camera.lookAt(this.target)}bindInput(){let e=this.element,t=e=>{this.dragging=!0,this.lastX=e.clientX},n=e=>{if(!this.dragging)return;let t=e.clientX-this.lastX;this.lastX=e.clientX;let n=N.yawLimit;this.targetYaw=Math.max(-n,Math.min(n,this.targetYaw-t*N.dragSensitivity))},r=()=>{this.dragging=!1};e.addEventListener(`pointerdown`,t),window.addEventListener(`pointermove`,n),window.addEventListener(`pointerup`,r),this.cleanup.push(()=>e.removeEventListener(`pointerdown`,t),()=>window.removeEventListener(`pointermove`,n),()=>window.removeEventListener(`pointerup`,r))}dispose(){for(let e of this.cleanup)e()}},Y={floor:5916214,wallStone:7234137,wood:9067062,woodDark:6044451,iron:4869719,ironLight:8225679,rune:6281471,water:4161434,ember:0xff7a1a,emberHot:0xffc46b,stone:0x9a9088,skin:0xe0a77a,apron:7028522,sky:1774624,ambientSky:0xffd9b0,ambientGround:3811872,sun:0xffe2c0,stoneDark:7300704,brick:9325108,soot:2827554,coal:1841174,leather:8014380,leatherDark:5123612,bark:4861984,woodLight:0xb07a4a,gold:0xd9a63a,rope:0xb89a6a,cloth:0xd8cbb0,clay:0xa8653e,flame:0xffb347,glass:0x9fd8e0},gu=[{t:0,color:2759188},{t:.25,color:9051148},{t:.5,color:0xd8430f},{t:.75,color:0xffa424},{t:1,color:0xfff3c4}],_u=[`pillar`,`tree`,`rock`,`banner`,`tent`,`crystal`,`barrel`,`house`,`stoneHouse`,`hut`,`lamp`,`cart`,`well`],vu=new Set([`house`,`stoneHouse`,`hut`,`lamp`,`cart`,`well`]),yu={stone:9078160,bark:5913122,leaves:4160058,rock:7301734,pole:4861984,hide:0x9a7650,crystal:7332072,barrel:8014378,plaster:0xd8c8a4,timber:5913122,roof:9058852,slate:4869724,stoneWall:8026756,thatch:0xa88a4a,window:0xffc870,lampGlow:0xffd88a},bu=0,xu=Math.PI/2,Su=-Math.PI/2,Cu=[{kind:`lamp`,x:-8.9,z:2.2},{kind:`lamp`,x:-8.9,z:-4.5},{kind:`lamp`,x:-3.5,z:7.9},{kind:`lamp`,x:3.5,z:7.9},{kind:`lamp`,x:10.5,z:7.9}],wu={village:{sky:1774624,floor:5916214,ground:3425823,wall:7234137,wallHeight:3.2,floorPattern:`planks`,wallPattern:`stones`,groundPattern:`grass`,wallDecor:!0,ambientSky:0xffd9b0,ambientGround:3811872,hemiIntensity:1.1,sun:0xffe2c0,sunIntensity:1.6,accent:0xa8442a,street:{color:6971992,pattern:`cobble`},greenery:{tufts:170,bushes:28,tuft:7313972,bush:4618800},props:[{kind:`barrel`,x:5.3,z:-3.8},{kind:`barrel`,x:4.4,z:-3.9,s:.85},{kind:`barrel`,x:-5.3,z:-.4,s:.9},{kind:`house`,x:-9.5,z:-8.4,rot:bu},{kind:`house`,x:-3.2,z:-8.8,rot:bu,s:1.1},{kind:`house`,x:3.4,z:-8.4,rot:bu,s:.95},{kind:`house`,x:9.6,z:-8.6,rot:bu,s:1.05},{kind:`house`,x:-11.6,z:-2,rot:xu},{kind:`house`,x:-11.8,z:4.4,rot:xu,s:1.1},{kind:`house`,x:-12,z:11,rot:xu,s:.95},{kind:`house`,x:10.8,z:-1.6,rot:Su,s:.95},{kind:`house`,x:11.2,z:3.4,rot:Su},{kind:`well`,x:7.6,z:4.6},{kind:`cart`,x:-9.4,z:7.9,rot:.3},{kind:`barrel`,x:8.6,z:-5.6,s:.9},{kind:`barrel`,x:-9.6,z:-5.6,s:.8},...Cu]},mountain:{sky:1053724,floor:4868690,ground:2763828,wall:5923440,wallHeight:4.4,floorPattern:`flagstone`,wallPattern:`stones`,groundPattern:`flagstone`,wallDecor:!0,ambientSky:0xc8d8ff,ambientGround:2763316,hemiIntensity:1,sun:0xdfe8ff,sunIntensity:1.4,accent:3824296,street:{color:4080208,pattern:`flagstone`},props:[{kind:`stoneHouse`,x:-9.5,z:-8.6,rot:bu},{kind:`stoneHouse`,x:-2.6,z:-9,rot:bu,s:1.15},{kind:`stoneHouse`,x:4.6,z:-8.6,rot:bu},{kind:`stoneHouse`,x:-11.8,z:-1,rot:xu,s:1.1},{kind:`stoneHouse`,x:-12,z:6,rot:xu},{kind:`stoneHouse`,x:12.2,z:-4.6,rot:Su,s:1.05},{kind:`cart`,x:7.4,z:4.6,rot:-.4},...Cu,{kind:`pillar`,x:-5.3,z:-3.9},{kind:`pillar`,x:5.3,z:-3.9},{kind:`pillar`,x:-.2,z:-4},{kind:`pillar`,x:-5.3,z:2.6},{kind:`crystal`,x:-5.2,z:-1.6,s:1.2},{kind:`crystal`,x:5.4,z:-2.6},{kind:`crystal`,x:3,z:-4,s:.8},{kind:`rock`,x:8.2,z:-1.5,s:1.4},{kind:`rock`,x:8.6,z:2,s:1.1}]},forest:{sky:1714724,floor:4151854,ground:2504222,wall:8018486,wallHeight:.9,floorPattern:`grass`,wallPattern:`logs`,groundPattern:`grass`,wallDecor:!1,ambientSky:0xe0ffd0,ambientGround:2371612,hemiIntensity:1.25,sun:0xfff4d0,sunIntensity:1.5,accent:3836506,street:{color:5916208,pattern:`dirt`},greenery:{tufts:190,bushes:32,tuft:5212724,bush:3107376},props:[{kind:`hut`,x:-11.4,z:-6,rot:xu},{kind:`hut`,x:-11.8,z:7,rot:xu,s:.9},{kind:`hut`,x:6.8,z:-9.4,rot:bu,s:1.1},{kind:`hut`,x:-6,z:-10.4,rot:bu},{kind:`hut`,x:12,z:5.4,rot:Su,s:.95},{kind:`well`,x:-10.8,z:1.4},{kind:`lamp`,x:-8.9,z:2.2},{kind:`lamp`,x:3.5,z:7.9},{kind:`tree`,x:-5,z:-6.6,s:1.3},{kind:`tree`,x:-2,z:-7.2,s:1.1},{kind:`tree`,x:1.2,z:-6.8,s:1.4},{kind:`tree`,x:4.4,z:-7,s:1.2},{kind:`tree`,x:-10.2,z:-3.4,s:1.3},{kind:`tree`,x:-10.4,z:3.6,s:1.1},{kind:`tree`,x:8.4,z:-2.5,s:1.3},{kind:`tree`,x:8.8,z:1.5,s:1},{kind:`banner`,x:5.3,z:-3.9},{kind:`rock`,x:-5.2,z:-3.8,s:.6}]},orcCamp:{sky:2757648,floor:6965808,ground:3811352,wall:4861984,wallHeight:2.4,floorPattern:`dirt`,wallPattern:`logs`,groundPattern:`dirt`,wallDecor:!0,ambientSky:0xffc8a0,ambientGround:3807760,hemiIntensity:1.15,sun:0xffd0a0,sunIntensity:1.7,accent:0xb02a1a,street:{color:6176294,pattern:`dirt`},greenery:{tufts:100,bushes:12,tuft:9079354,bush:5135914},props:[{kind:`tent`,x:-11.4,z:-5,rot:1.4},{kind:`tent`,x:-11.6,z:5.6,s:.9,rot:1.8},{kind:`hut`,x:-10,z:-9.6,rot:bu},{kind:`hut`,x:2.8,z:-9.4,rot:bu,s:1.15},{kind:`tent`,x:-3.6,z:-9.6,rot:-.3},{kind:`cart`,x:-9.4,z:7.9,rot:.3},{kind:`lamp`,x:-8.9,z:2.2},{kind:`lamp`,x:3.5,z:7.9},{kind:`banner`,x:-5.3,z:-3.9},{kind:`banner`,x:5.3,z:-3.9},{kind:`banner`,x:-.2,z:-4},{kind:`tent`,x:8.6,z:-1.6,rot:.4},{kind:`tent`,x:8.8,z:2.4,s:.8,rot:1.1},{kind:`rock`,x:-5.2,z:-1.4,s:.7},{kind:`barrel`,x:4.4,z:-3.9}]}},Tu={size:512,anisotropy:4,seed:24301,plankRows:6,stoneRows:6,flagCells:4,cobbleCells:7,logRows:5,tileRows:7,slateRows:8,floorTile:3,wallTile:3,groundTile:7,brighten:1.25,bumpScale:1.6,propTile:{planks:1.5,stones:2.2,flagstone:2,cobble:2,grass:3,dirt:3,logs:1.6,plaster:2.2,wood:1.2,roofTiles:1.6,slate:1.6,thatch:1.4}},Eu=(e,t=1)=>{let n=Math.round(Math.max(0,Math.min(1,e))*255);return t>=1?`rgb(${n},${n},${n})`:`rgba(${n},${n},${n},${t})`};function Du(e,t,n,r,i){for(let a of[-e,0,e])if(!(t+a+r<0||t+a-r>e))for(let o of[-e,0,e])n+o+r<0||n+o-r>e||i(t+a,n+o)}function Ou(e,t,n,r,i,a,o){for(let s=0;s<r;s++){let r=n.next()*t,s=n.next()*t,c=t*(a+n.next()*(o-a)),l=n.next()>.5,u=i*(.5+n.next()*.5);Du(t,r,s,c,(t,n)=>{let r=e.createRadialGradient(t,n,0,t,n,c);r.addColorStop(0,l?`rgba(255,255,255,${u})`:`rgba(0,0,0,${u})`),r.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=r,e.fillRect(t-c,n-c,c*2,c*2)})}}function ku(e,t,n,r,i){let a=t/256;for(let o=0;o<r*a*a;o++){e.fillStyle=n.next()>.5?`rgba(255,255,255,${i})`:`rgba(0,0,0,${i})`;let r=(1+n.next()*2)*a;e.fillRect(n.next()*t,n.next()*t,r,r)}}var Au=(e,t,n)=>{let r=t/256,i=Tu.plankRows,a=t/i;for(let o=0;o<i;o++){let i=-n.next()*t*.5;for(;i<t;){let s=t*(.45+n.next()*.5),c=.74+n.next()*.18,l=e.createLinearGradient(0,o*a,0,o*a+a);l.addColorStop(0,Eu(c+.05)),l.addColorStop(1,Eu(c-.07)),e.fillStyle=l,e.fillRect(i,o*a,s,a),e.lineWidth=r;for(let t=0;t<7;t++){e.strokeStyle=`rgba(0,0,0,${.05+n.next()*.07})`;let t=o*a+a*(.12+n.next()*.76);e.beginPath(),e.moveTo(i,t),e.bezierCurveTo(i+s*.3,t+(n.next()-.5)*5*r,i+s*.6,t+(n.next()-.5)*5*r,i+s,t),e.stroke()}n.next()>.5&&(e.fillStyle=`rgba(0,0,0,0.22)`,e.beginPath(),e.ellipse(i+s*n.next(),o*a+a*.5,4*r,2.5*r,0,0,Math.PI*2),e.fill()),e.fillStyle=`rgba(0,0,0,0.5)`,e.fillRect(i,o*a,2*r,a),e.fillStyle=`rgba(0,0,0,0.35)`;for(let t of[.25,.75])e.fillRect(i+6*r,o*a+a*t,2*r,2*r);i+=s}e.fillStyle=`rgba(0,0,0,0.55)`,e.fillRect(0,o*a,t,2*r),e.fillStyle=`rgba(255,255,255,0.1)`,e.fillRect(0,o*a+2*r,t,r)}Ou(e,t,n,10,.08,.1,.25),ku(e,t,n,500,.05)},ju=(e,t,n)=>{let r=t/256;e.fillStyle=Eu(.4),e.fillRect(0,0,t,t),ku(e,t,n,400,.1);let i=Tu.stoneRows,a=t/i;for(let o=0;o<i;o++){let i=o%2==0?0:-a*.7;for(;i<t;){let t=a*(1.1+n.next()*.9),s=.7+n.next()*.2;e.fillStyle=`rgba(0,0,0,0.35)`,Iu(e,i+3*r,o*a+4*r,t-5*r,a-5*r,5*r);let c=e.createLinearGradient(0,o*a,0,o*a+a);c.addColorStop(0,Eu(s+.08)),c.addColorStop(1,Eu(s-.08)),e.fillStyle=c,Iu(e,i+2*r,o*a+2*r,t-4*r,a-4*r,5*r),e.fillStyle=`rgba(255,255,255,0.14)`,e.fillRect(i+5*r,o*a+3*r,t-10*r,2*r),i+=t}}Ou(e,t,n,12,.1,.08,.2),ku(e,t,n,900,.07)};function Mu(e,t,n,r){let i=[];for(let a=0;a<e;a++){let a=[];for(let i=0;i<e;i++)a.push([(r.next()-.5)*n*t,(r.next()-.5)*n*t]);i.push(a)}let a=[];for(let n=0;n<=e;n++){let r=[];for(let a=0;a<=e;a++){let[o,s]=i[n%e]?.[a%e]??[0,0];r.push([n*t+o,a*t+s])}a.push(r)}return a}function Nu(e,t,n,r,i,a,o){let s=n.reduce((e,t)=>e+t[0],0)/n.length,c=n.reduce((e,t)=>e+t[1],0)/n.length,l=n.map(([e,t])=>{let n=e-s,i=t-c,a=Math.hypot(n,i)||1,o=Math.max(0,a-r)/a;return[s+n*o,c+i*o]}),u=(t,n)=>{e.beginPath();let r=l.length;for(let a=0;a<=r;a++){let[o,u]=l[a%r]??[s,c],[d,f]=l[(a+1)%r]??[s,c],p=o+(d-o)*(i*.5),m=u+(f-u)*(i*.5),h=d-(d-o)*(i*.5),g=f-(f-u)*(i*.5);a===0?e.moveTo(p+t,m+n):e.quadraticCurveTo(o+t,u+n,p+t,m+n),a<r&&e.lineTo(h+t,g+n)}e.closePath()};e.fillStyle=`rgba(0,0,0,0.4)`,u(1.5*o,2*o),e.fill();let d=Math.max(...l.map(([e,t])=>Math.hypot(e-s,t-c))),f=e.createLinearGradient(s-d,c-d,s+d,c+d);f.addColorStop(0,Eu(a+.12)),f.addColorStop(.6,Eu(a)),f.addColorStop(1,Eu(a-.12)),e.fillStyle=f,u(0,0),e.fill();for(let n=0;n<3;n++)e.fillStyle=t.next()>.5?`rgba(0,0,0,0.08)`:`rgba(255,255,255,0.07)`,e.beginPath(),e.arc(s+(t.next()-.5)*d,c+(t.next()-.5)*d,d*(.15+t.next()*.2),0,Math.PI*2),e.fill();e.strokeStyle=`rgba(255,255,255,0.16)`,e.lineWidth=1.2*o,u(0,0),e.stroke()}function Pu(e,t,n,r,i,a,o,s,c){let l=t/256,u=t/r,d=Mu(r,u,i,n);for(let i=0;i<r;i++)for(let f=0;f<r;f++){let r=[d[i]?.[f],d[i+1]?.[f],d[i+1]?.[f+1],d[i]?.[f+1]].filter(e=>e!==void 0),p=s+n.next()*(c-s),m=(i+.5)*u,h=(f+.5)*u;Du(t,m,h,u,(t,i)=>Nu(e,n,r.map(([e,n])=>[e+t-m,n+i-h]),a*l,o,p,l))}}var Fu={planks:Au,stones:ju,flagstone:(e,t,n)=>{e.fillStyle=Eu(.34),e.fillRect(0,0,t,t),ku(e,t,n,500,.1),Pu(e,t,n,Tu.flagCells,.45,2.2,.25,.68,.9),Ou(e,t,n,14,.1,.1,.22),ku(e,t,n,1e3,.06)},cobble:(e,t,n)=>{e.fillStyle=Eu(.3),e.fillRect(0,0,t,t),ku(e,t,n,600,.12),Pu(e,t,n,Tu.cobbleCells,.4,2.6,.75,.64,.92),Ou(e,t,n,12,.12,.1,.25),ku(e,t,n,800,.06)},grass:(e,t,n)=>{let r=t/256;e.fillStyle=Eu(.74),e.fillRect(0,0,t,t),Ou(e,t,n,26,.16,.08,.3);for(let[i,a,o,s]of[[2600,.45,.7,5],[3400,.7,1,7]])for(let c=0;c<i*r*r*.6;c++){e.strokeStyle=Eu(a+n.next()*(o-a)),e.lineWidth=(.8+n.next()*.8)*r;let i=n.next()*t,c=n.next()*t;e.beginPath(),e.moveTo(i,c),e.lineTo(i+(n.next()-.5)*4*r,c-(2+n.next()*s)*r),e.stroke()}for(let i=0;i<40*r;i++)e.fillStyle=Eu(1),e.beginPath(),e.arc(n.next()*t,n.next()*t,1.2*r,0,Math.PI*2),e.fill()},dirt:(e,t,n)=>{let r=t/256;e.fillStyle=Eu(.78),e.fillRect(0,0,t,t),Ou(e,t,n,30,.16,.05,.25),e.lineWidth=r;for(let i=0;i<14;i++){e.strokeStyle=`rgba(0,0,0,${.12+n.next()*.12})`;let i=n.next()*t,a=n.next()*t;e.beginPath(),e.moveTo(i,a);for(let t=0;t<5;t++)i+=(n.next()-.5)*18*r,a+=(n.next()-.5)*18*r,e.lineTo(i,a);e.stroke()}for(let i=0;i<220*r;i++){let i=n.next()*t,a=n.next()*t,o=(.8+n.next()*2.6)*r;e.fillStyle=`rgba(0,0,0,0.3)`,e.beginPath(),e.arc(i+o*.4,a+o*.5,o,0,Math.PI*2),e.fill(),e.fillStyle=Eu(.6+n.next()*.4),e.beginPath(),e.arc(i,a,o,0,Math.PI*2),e.fill()}ku(e,t,n,1500,.06)},logs:(e,t,n)=>{let r=t/256,i=Tu.logRows,a=t/i;for(let o=0;o<i;o++){let i=e.createLinearGradient(0,o*a,0,o*a+a),s=.72+n.next()*.15;i.addColorStop(0,Eu(s*.6)),i.addColorStop(.3,Eu(s)),i.addColorStop(.75,Eu(s*.9)),i.addColorStop(1,Eu(s*.5)),e.fillStyle=i,e.fillRect(0,o*a,t,a),e.lineWidth=r;for(let i=0;i<6;i++){e.strokeStyle=`rgba(0,0,0,${.08+n.next()*.08})`;let i=o*a+a*(.2+n.next()*.6);e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.33,i+(n.next()-.5)*4*r,t*.66,i+(n.next()-.5)*4*r,t,i),e.stroke()}}ku(e,t,n,500,.05)},plaster:(e,t,n)=>{let r=t/256;e.fillStyle=Eu(.86),e.fillRect(0,0,t,t),Ou(e,t,n,24,.12,.06,.22);for(let i=0;i<4;i++){let i=n.next()*t*.8,a=n.next()*t*.8;e.fillStyle=Eu(.55),e.fillRect(i,a,22*r,12*r),e.fillStyle=Eu(.7),e.fillRect(i+r,a+r,9*r,4*r),e.fillRect(i+11*r,a+r,10*r,4*r),e.fillRect(i+5*r,a+7*r,10*r,4*r)}e.lineWidth=.8*r;for(let i=0;i<6;i++){e.strokeStyle=`rgba(0,0,0,0.18)`;let i=n.next()*t,a=n.next()*t;e.beginPath(),e.moveTo(i,a);for(let t=0;t<4;t++)i+=(n.next()-.5)*14*r,a+=n.next()*12*r,e.lineTo(i,a);e.stroke()}ku(e,t,n,1400,.05)},wood:(e,t,n)=>{let r=t/256;e.fillStyle=Eu(.8),e.fillRect(0,0,t,t),e.lineWidth=r;for(let i=0;i<140;i++){e.strokeStyle=`rgba(0,0,0,${.05+n.next()*.12})`;let i=n.next()*t;e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i+(n.next()-.5)*6*r,t*.7,i+(n.next()-.5)*6*r,t,i),e.stroke()}Ou(e,t,n,12,.1,.06,.18),ku(e,t,n,600,.05)},roofTiles:(e,t,n)=>{let r=t/256,i=Tu.tileRows,a=t/i,o=a*.9;e.fillStyle=Eu(.35),e.fillRect(0,0,t,t);for(let s=0;s<i;s++){let i=s*a,c=s%2?o/2:0;for(let s=-o+c;s<t+o;s+=o){let t=.7+n.next()*.22,c=e.createLinearGradient(s,0,s+o,0);c.addColorStop(0,Eu(t-.14)),c.addColorStop(.45,Eu(t+.08)),c.addColorStop(1,Eu(t-.18)),e.fillStyle=c,e.beginPath(),e.moveTo(s+r,i),e.lineTo(s+o-r,i),e.lineTo(s+o-r,i+a*.7),e.quadraticCurveTo(s+o/2,i+a*1.12,s+r,i+a*.7),e.closePath(),e.fill()}e.fillStyle=`rgba(0,0,0,0.3)`,e.fillRect(0,i,t,2*r)}Ou(e,t,n,14,.12,.08,.2),ku(e,t,n,700,.05)},slate:(e,t,n)=>{let r=t/256,i=Tu.slateRows,a=t/i;e.fillStyle=Eu(.3),e.fillRect(0,0,t,t);for(let o=0;o<i;o++){let i=-n.next()*a;for(;i<t;){let t=a*(.8+n.next()*.7);e.fillStyle=Eu(.6+n.next()*.3),e.fillRect(i+r,o*a+r,t-2*r,a-1.5*r),e.fillStyle=`rgba(255,255,255,0.1)`,e.fillRect(i+r,o*a+a-3*r,t-2*r,1.5*r),i+=t}}Ou(e,t,n,12,.12,.08,.2),ku(e,t,n,900,.06)},thatch:(e,t,n)=>{let r=t/256;e.fillStyle=Eu(.6),e.fillRect(0,0,t,t);let i=t/5;for(let a=0;a<5;a++){for(let o=0;o<900*r;o++){e.strokeStyle=Eu(.55+n.next()*.45),e.lineWidth=(.8+n.next())*r;let o=n.next()*t,s=a*i+n.next()*i*.6;e.beginPath(),e.moveTo(o,s),e.lineTo(o+(n.next()-.5)*3*r,s+i*(.4+n.next()*.5)),e.stroke()}e.fillStyle=`rgba(0,0,0,0.28)`,e.fillRect(0,a*i,t,2*r)}}};function Iu(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath(),e.fill()}function Lu(e,t,n,r,i=Tu.size){let a=document.createElement(`canvas`);a.width=i,a.height=i;let o=a.getContext(`2d`);if(!o)return null;Fu[e](o,i,t);let s=new Ta(a);return s.colorSpace=Qt,s.wrapS=Ae,s.wrapT=Ae,s.repeat.set(n,r),s.anisotropy=Tu.anisotropy,s}var Ru=class{rng;size;base=new Map;constructor(e,t=Tu.size){this.rng=e,this.size=t}get(e,t=1,n=1){let r=this.base.get(e);if(r===void 0&&(r=Lu(e,this.rng,1,1,this.size),this.base.set(e,r)),!r)return null;let i=r.clone();return i.repeat.set(t,n),i}},zu=[`matte`,`metal`,`glow`],Bu=class{matte=new Ja({vertexColors:!0,flatShading:!0,roughness:.88});metal=new Ja({vertexColors:!0,flatShading:!0,roughness:.38,metalness:.75});glow=new Vi({vertexColors:!0});texSize=Tu.size;textures=null;texMats=new Map;get(e){return this[e]}textured(e){let t=this.texMats.get(e);if(t)return t;this.textures??=new Ru(new i(Tu.seed+1),this.texSize);let n=this.textures.get(e),r=new Ja({vertexColors:!0,flatShading:!0,roughness:.9,map:n,bumpMap:n,bumpScale:Tu.bumpScale});return n&&r.color.setScalar(Tu.brighten),this.texMats.set(e,r),r}dispose(){this.matte.dispose(),this.metal.dispose(),this.glow.dispose();for(let e of this.texMats.values())e.map?.dispose(),e.dispose();this.texMats.clear()}};function Vu(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}var Hu=.06,Uu=class{parts={matte:[],metal:[],glow:[]};texParts=new Map;m=new Qn;q=new kn;e=new cr;p=new V;s=new V;c=new U;seed=0;add(e,t,n={}){let r=e.index?e.toNonIndexed():e;r!==e&&e.dispose(),r.deleteAttribute(`uv`),this.p.set(...n.pos??[0,0,0]),this.q.setFromEuler(this.e.set(...n.rot??[0,0,0])),this.s.set(...n.scale??[1,1,1]),r.applyMatrix4(this.m.compose(this.p,this.q,this.s));let i=r.getAttribute(`position`).count,a=new Float32Array(i*3),o=n.jitter??Hu;for(let e=0;e<i;e+=3){let n=1+(Vu(this.seed++)-.5)*2*o;this.c.setHex(t);for(let t=0;t<3&&e+t<i;t++){let r=(e+t)*3;a[r]=this.c.r*n,a[r+1]=this.c.g*n,a[r+2]=this.c.b*n}}return r.setAttribute(`color`,new mi(a,3)),n.tex?this.pushTex(n.tex,r):this.parts[n.layer??`matte`].push(r),this}addBaked(e,t,n){return n?this.pushTex(n,e):this.parts[t].push(e),this}pushTex(e,t){let n=this.texParts.get(e);n?n.push(t):this.texParts.set(e,[t])}get texPatterns(){return[...this.texParts.keys()]}mergeTex(e){let t=this.texParts.get(e);if(!t||t.length===0)return null;let n=Gu(t);for(let e of t)e.dispose();return this.texParts.delete(e),n}get empty(){return zu.every(e=>this.parts[e].length===0)&&this.texParts.size===0}mergeLayer(e){let t=this.parts[e];if(t.length===0)return null;let n=Gu(t);for(let e of t)e.dispose();return t.length=0,n}toGroup(e,t=!0){let n=new Er;for(let r of zu){let i=this.mergeLayer(r);if(!i)continue;let a=new W(i,e.get(r));a.castShadow=t&&r!==`glow`,a.receiveShadow=r!==`glow`,n.add(a)}for(let r of this.texPatterns){let i=this.mergeTex(r);if(!i)continue;Wu(i,Tu.propTile[r]);let a=new W(i,e.textured(r));a.castShadow=t,a.receiveShadow=!0,n.add(a)}return n}};function Wu(e,t){let n=e.getAttribute(`position`),r=new Float32Array(n.count*2),i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V(0,1,0),d=new V;for(let e=0;e+2<n.count;e+=3){i.fromBufferAttribute(n,e),a.fromBufferAttribute(n,e+1),o.fromBufferAttribute(n,e+2),s.subVectors(a,i).cross(o.clone().sub(i)).normalize(),Math.abs(s.y)>.95?(c.set(1,0,0),l.set(0,0,-1)):(c.crossVectors(u,s).normalize(),l.crossVectors(s,c).normalize());for(let i=0;i<3;i++)d.fromBufferAttribute(n,e+i),r[(e+i)*2]=d.dot(c)/t,r[(e+i)*2+1]=d.dot(l)/t}e.setAttribute(`uv`,new mi(r,2))}function Gu(e){let t=0;for(let n of e)t+=n.getAttribute(`position`).count;let n=new ki;for(let r of[`position`,`normal`,`color`]){let i=new Float32Array(t*3),a=0;for(let t of e){let e=t.getAttribute(r);i.set(e.array,a),a+=e.count*3}n.setAttribute(r,new mi(i,3))}return n.computeBoundingSphere(),n.computeBoundingBox(),n}var Ku=Math.PI/2,qu=new V(0,1,0),Ju={pillar:e=>{e.add(new G(1,.3,1),yu.stone,{pos:[0,.15,0],jitter:.1}),e.add(new G(.85,.15,.85),yu.stone,{pos:[0,.37,0]}),e.add(new K(.34,.4,3.9,10),yu.stone,{pos:[0,2.4,0],jitter:.12});for(let t of[1.2,3])e.add(new La(.37,.05,4,12),Y.stoneDark,{pos:[0,t,0],rot:[Ku,0,0]});e.add(new G(.95,.25,.95),yu.stone,{pos:[0,4.45,0],jitter:.1})},tree:e=>{e.add(new K(.16,.28,1.7,7),yu.bark,{pos:[0,.85,0],jitter:.18});for(let t=0;t<3;t++){let n=t*2.1;e.add(new ka(.09,.5,4),yu.bark,{pos:[Math.cos(n)*.25,.1,Math.sin(n)*.25],rot:[Math.sin(n)*1.2,0,-Math.cos(n)*1.2]})}e.add(new ka(1.2,1.6,8),yu.leaves,{pos:[0,2,0],jitter:.16}),e.add(new ka(.95,1.4,8),4885058,{pos:[0,2.75,0],rot:[0,.4,0],jitter:.16}),e.add(new ka(.65,1.2,7),5937738,{pos:[0,3.45,0],rot:[0,.9,0],jitter:.16})},rock:e=>{e.add(new ja(.8,0),yu.rock,{pos:[0,.45,0],scale:[1,.75,.9],jitter:.2}),e.add(new ja(.35,0),yu.rock,{pos:[.75,.18,.3],jitter:.2}),e.add(new ja(.22,0),6261322,{pos:[-.3,.88,.1],scale:[1.4,.3,1.2],jitter:.2})},banner:(e,t)=>{e.add(new K(.05,.07,3.3,6),yu.pole,{pos:[0,1.65,0]}),e.add(new K(.03,.03,1,5),yu.pole,{pos:[.45,3,0],rot:[0,0,Ku]}),e.add(new Ia(.09,6,4),Y.gold,{pos:[0,3.36,0],layer:`metal`}),e.add(new G(.8,1.2,.04),t,{pos:[.45,2.38,0],jitter:.1});for(let n of[.2,.7])e.add(new ka(.2,.3,3),t,{pos:[n,1.63,0],rot:[Math.PI,0,0],scale:[1,1,.12]});e.add(new G(.3,.3,.05),Y.gold,{pos:[.45,2.5,0],rot:[0,0,Math.PI/4]})},tent:e=>{e.add(new ka(1.7,2.3,7),yu.hide,{tex:`plaster`,pos:[0,1.15,0],jitter:.15});for(let t=0;t<3;t++){let n=t*2.1;e.add(new K(.03,.03,.8,4),yu.pole,{pos:[Math.cos(n)*.08,2.5,Math.sin(n)*.08],rot:[Math.sin(n)*.4,0,-Math.cos(n)*.4]})}e.add(new G(.7,1.1,.05),3810328,{pos:[0,.55,1.3],rot:[-.55,0,0]}),e.add(new G(.5,.06,.5),3810328,{pos:[0,.03,1.8]})},crystal:e=>{e.add(new ja(.4,0),yu.rock,{pos:[0,.15,0],scale:[1.2,.5,1],jitter:.2}),e.add(new Na(.45,0),yu.crystal,{pos:[0,.65,0],scale:[.6,1.3,.6],layer:`glow`,jitter:.25}),e.add(new Na(.3,0),0x9ff0f8,{pos:[.3,.4,.1],rot:[0,0,-.5],scale:[.6,1.2,.6],layer:`glow`,jitter:.25}),e.add(new Na(.25,0),6277344,{pos:[-.25,.35,-.1],rot:[.3,0,.6],scale:[.6,1.2,.6],layer:`glow`,jitter:.25})},barrel:e=>{e.add(new K(.42,.37,.45,12),yu.barrel,{pos:[0,.225,0],jitter:.18}),e.add(new K(.37,.42,.45,12),yu.barrel,{pos:[0,.675,0],jitter:.18}),e.add(new K(.36,.36,.02,12),Y.woodLight,{pos:[0,.9,0]});for(let t of[.12,.45,.78])e.add(new La(t===.45?.425:.395,.02,4,14),Y.iron,{pos:[0,t,0],rot:[Ku,0,0],layer:`metal`})},house:e=>{let t=yu;e.add(new G(3,.3,2.6),yu.stone,{tex:`stones`,pos:[0,.15,0],jitter:.12}),e.add(new G(2.8,2,2.4),t.plaster,{tex:`plaster`,pos:[0,1.3,0],jitter:.06});for(let[n,r]of[[-1.38,1.18],[1.38,1.18],[-1.38,-1.18],[1.38,-1.18]])e.add(new G(.14,2,.14),t.timber,{tex:`wood`,pos:[n,1.3,r]});e.add(new G(2.86,.12,.08),t.timber,{tex:`wood`,pos:[0,1.35,1.22]}),e.add(new G(2.86,.14,.08),t.timber,{tex:`wood`,pos:[0,2.3,1.22]});for(let n of[-1,1])e.add(new G(.08,.12,2.46),t.timber,{tex:`wood`,pos:[n*1.42,1.35,0]}),e.add(new G(.08,1,.1),t.timber,{tex:`wood`,pos:[n*.95,1.85,1.22],rot:[0,0,n*.6]});e.add(new G(.72,1.15,.08),t.timber,{tex:`wood`,pos:[-.65,.88,1.22]}),e.add(new G(.06,.06,.04),Y.gold,{pos:[-.42,.9,1.28],layer:`metal`}),e.add(new G(.9,.08,.35),yu.stone,{tex:`stones`,pos:[-.65,.34,1.4]});for(let[n,r,i,a]of[[.62,.95,1.22,0],[.62,1.85,1.22,0],[-.62,1.85,1.22,0],[1.42,1.85,0,Ku],[-1.42,1.85,.3,Ku]])e.add(new G(.5,.45,.06),t.window,{pos:[n,r,i+(a?0:.02)],rot:[0,a,0],layer:`glow`}),e.add(new G(.62,.08,.1),t.timber,{tex:`wood`,pos:[n,r-.27,i+(a?0:.03)],rot:[0,a,0]}),e.add(new G(.04,.45,.08),t.timber,{tex:`wood`,pos:[n,r,i+(a?0:.04)],rot:[0,a,0]});e.add(new ka(2.26,1.5,4),t.roof,{tex:`roofTiles`,pos:[0,3.05,0],rot:[0,Math.PI/4,0],scale:[1,1,.9],jitter:.12}),e.add(new G(.4,1,.4),yu.stone,{tex:`stones`,pos:[.75,3.4,-.4],jitter:.15})},stoneHouse:e=>{let t=yu;e.add(new G(3,2.3,2.6),t.stoneWall,{tex:`stones`,pos:[0,1.15,0],jitter:.1}),e.add(new G(.75,1.3,.08),yu.bark,{tex:`planks`,pos:[-.55,.65,1.32]}),e.add(new K(.375,.375,.08,8,1,!1,-Ku,Math.PI),yu.bark,{pos:[-.55,1.3,1.32],rot:[Ku,0,0]}),e.add(new G(.35,.55,.06),t.window,{pos:[.75,1.45,1.33],layer:`glow`}),e.add(new G(.35,.55,.06),t.window,{pos:[1.53,1.45,.3],rot:[0,Ku,0],layer:`glow`}),e.add(new ka(2.3,2,4),t.slate,{tex:`slate`,pos:[0,3.3,0],rot:[0,Math.PI/4,0],scale:[1,1,.88],jitter:.1}),e.add(new G(.45,1.1,.45),t.stoneWall,{tex:`stones`,pos:[-.8,3.6,-.3],jitter:.15})},hut:e=>{let t=yu;e.add(new K(1.25,1.3,1.5,9),yu.bark,{tex:`logs`,pos:[0,.75,0],jitter:.2});for(let n of[.4,.9,1.35])e.add(new La(1.28,.06,4,12),t.timber,{tex:`wood`,pos:[0,n,0],rot:[Ku,0,0]});e.add(new G(.65,1.1,.1),3810328,{pos:[0,.55,1.25]}),e.add(new G(.32,.28,.08),t.window,{pos:[.8,.95,.98],rot:[0,.7,0],layer:`glow`}),e.add(new ka(1.75,1.6,9),t.thatch,{tex:`thatch`,pos:[0,2.25,0],jitter:.2}),e.add(new K(.08,.12,.4,5),t.timber,{tex:`wood`,pos:[0,3.15,0]})},lamp:e=>{let t=yu;e.add(new G(.3,.2,.3),yu.stone,{pos:[0,.1,0]}),e.add(new K(.06,.08,2.6,6),yu.pole,{pos:[0,1.4,0]}),e.add(new G(.5,.06,.06),yu.pole,{pos:[.22,2.6,0]}),e.add(new G(.22,.3,.22),Y.iron,{pos:[.42,2.38,0],layer:`metal`}),e.add(new G(.17,.22,.24),t.lampGlow,{pos:[.42,2.38,0],layer:`glow`}),e.add(new ka(.2,.14,4),Y.iron,{pos:[.42,2.6,0],rot:[0,Math.PI/4,0],layer:`metal`})},cart:e=>{let t=yu;e.add(new G(1.8,.12,1.1),t.timber,{tex:`wood`,pos:[0,.6,0],jitter:.12});for(let t of[-.55,.55])e.add(new G(1.8,.35,.06),yu.barrel,{tex:`planks`,pos:[0,.82,t],jitter:.12});e.add(new G(.06,.35,1.1),yu.barrel,{tex:`planks`,pos:[-.9,.82,0]});for(let n of[-.65,.65])e.add(new K(.45,.45,.08,10),t.timber,{tex:`wood`,pos:[.2,.45,n],rot:[Ku,0,0],jitter:.1}),e.add(new K(.1,.1,.12,6),Y.iron,{pos:[.2,.45,n],rot:[Ku,0,0],layer:`metal`});for(let n of[-.35,.35])e.add(new G(1.4,.06,.06),t.timber,{tex:`wood`,pos:[1.55,.5,n],rot:[0,0,-.25]});e.add(new Ia(.3,6,4),0xc8b890,{pos:[-.35,.85,.15],scale:[1,.8,1],jitter:.12}),e.add(new Ia(.26,6,4),0xb8a880,{pos:[.25,.82,-.2],scale:[1,.8,1],jitter:.12})},well:e=>{let t=yu;e.add(new K(.8,.85,.75,10),yu.stone,{tex:`stones`,pos:[0,.38,0],jitter:.18}),e.add(new K(.62,.62,.02,10),1981002,{pos:[0,.76,0]}),e.add(new La(.72,.09,4,10),7301734,{pos:[0,.77,0],rot:[Ku,0,0]});for(let n of[-.75,.75])e.add(new G(.12,1.5,.12),t.timber,{tex:`wood`,pos:[n,1.4,0]});e.add(new K(.06,.06,1.5,6),t.timber,{tex:`wood`,pos:[0,1.65,0],rot:[0,0,Ku]}),e.add(new ka(1.25,.7,4),t.roof,{tex:`roofTiles`,pos:[0,2.45,0],rot:[0,Math.PI/4,0],scale:[1,1,.7],jitter:.12}),e.add(new K(.13,.1,.2,7),yu.barrel,{pos:[.3,1.25,0]})}},Yu=[`matte`,`metal`,`glow`];function Xu(e,t,n){let r=new Er;r.name=`props`,r.add(Qu(e,t));let i=new Qn,a=new V,o=new kn,s=new V;for(let c of _u){if(vu.has(c))continue;let l=e.props.filter(e=>e.kind===c);if(l.length===0)continue;let u=new Uu;Ju[c](u,e.accent);for(let e of Yu){let c=u.mergeLayer(e);if(!c)continue;let d=new ua(c,t.get(e),l.length);l.forEach((e,t)=>d.setMatrixAt(t,Zu(e,i,a,o,s))),d.computeBoundingSphere(),d.castShadow=n&&e!==`glow`,d.receiveShadow=e!==`glow`,r.add(d)}for(let e of u.texPatterns){let c=u.mergeTex(e);if(!c)continue;Wu(c,Tu.propTile[e]);let d=new ua(c,t.textured(e),l.length);l.forEach((e,t)=>d.setMatrixAt(t,Zu(e,i,a,o,s))),d.computeBoundingSphere(),d.castShadow=n,d.receiveShadow=!0,r.add(d)}}return r}function Zu(e,t,n,r,i){let a=e.s??1;return r.setFromAxisAngle(qu,e.rot??0),n.set(e.x,0,e.z),i.set(a,a,a),t.compose(n,r,i)}function Qu(e,t){let n=new Uu,r=new Qn,i=new V,a=new kn,o=new V;for(let t of vu){let s=e.props.filter(e=>e.kind===t);if(s.length===0)continue;let c=new Uu;Ju[t](c,e.accent);for(let e of Yu){let t=c.mergeLayer(e);if(t){for(let c of s)n.addBaked(t.clone().applyMatrix4(Zu(c,r,i,a,o)),e);t.dispose()}}for(let e of c.texPatterns){let t=c.mergeTex(e);if(t){for(let c of s)n.addBaked(t.clone().applyMatrix4(Zu(c,r,i,a,o)),`matte`,e);t.dispose()}}}let s=n.toGroup(t,!1);return s.name=`town`,s}var $u=class{count;origin;rng;object;positions;velocity;life;geometry=new ki;material;constructor(e,t,n){this.count=e,this.origin=t,this.rng=n,this.positions=new Float32Array(e*3),this.velocity=new Float32Array(e*3),this.life=new Float32Array(e);for(let t=0;t<e;t++)this.respawn(t,this.rng.range(0,ie.lifeMax));this.geometry.setAttribute(`position`,new mi(this.positions,3)),this.material=new _a({color:Y.emberHot,size:ie.size,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),this.object=new Sa(this.geometry,this.material),this.object.frustumCulled=!1}update(e){let t=this.positions,n=this.velocity;for(let r=0;r<this.count;r++){if(this.life[r]=(this.life[r]??0)-e,(this.life[r]??0)<=0){this.respawn(r,this.rng.range(ie.lifeMin,ie.lifeMax));continue}let i=r*3;t[i]=(t[i]??0)+(n[i]??0)*e,t[i+1]=(t[i+1]??0)+(n[i+1]??0)*e,t[i+2]=(t[i+2]??0)+(n[i+2]??0)*e}this.geometry.attributes.position.needsUpdate=!0}respawn(e,t){let n=e*3,r=this.rng;this.positions[n]=this.origin.x+r.range(-ie.spread,ie.spread),this.positions[n+1]=this.origin.y,this.positions[n+2]=this.origin.z+r.range(-ie.spread,ie.spread)*.6,this.velocity[n]=r.range(-ie.drift,ie.drift),this.velocity[n+1]=r.range(ie.riseSpeedMin,ie.riseSpeedMax),this.velocity[n+2]=r.range(-ie.drift,ie.drift),this.life[e]=t}dispose(){this.geometry.dispose(),this.material.dispose()}},ed=class{cache=new Map;get(e,t={}){let n=`${e}|${t.metalness??0}|${t.roughness??.85}|${String(t.emissive??``)}|${t.emissiveIntensity??0}`,r=this.cache.get(n);return r||(r=new Ja({color:e,metalness:t.metalness??0,roughness:t.roughness??.85,flatShading:!0}),t.emissive!==void 0&&(r.emissive.set(t.emissive),r.emissiveIntensity=t.emissiveIntensity??1),this.cache.set(n,r)),r}dispose(){for(let e of this.cache.values())e.dispose();this.cache.clear()}},X=Y,td=Math.PI/2;function nd(e,t,n,r,i,a,o){let s=n/a,c=0;for(let n=0;n<a;n++){let a=i+s*(n+.5),l=n%2==0?0:.5,u=Math.max(2,Math.round(t/.5)),d=t/u;for(let n=-1;n<u;n++){let i=-t/2+(n+l)*d,u=Math.min(t/2,i+d),f=Math.max(-t/2,i);u-f<.05||e.add(new G(u-f-.03,s-.03,.05),o[c++%o.length]??X.stone,{pos:[(f+u)/2,a,r/2],jitter:.1})}for(let n of[-1,1]){let i=Math.max(2,Math.round(r/.5)),u=r/i;for(let d=0;d<i;d++){let i=-r/2+u*(d+.5)+(l?u*.25:0);e.add(new G(.05,s-.03,u-.03),o[c++%o.length]??X.stone,{pos:[t/2*n,a,Math.min(i,r/2-u/2)],jitter:.1})}}}}function rd(){let e=ye.tongues.length,t=new ka(ye.radiusK,1,6);t.translate(0,.5,0);let n=new ua(t,new Vi({color:0xffffff,transparent:!0,opacity:.8,blending:2,depthWrite:!1}),e);n.name=ye.name;let r=new U;for(let t=0;t<e;t++)n.setColorAt(t,r.setHex(t%2?X.emberHot:X.flame));return n.frustumCulled=!1,n}function id(){let e=new La(1,.035,3,24);e.rotateX(td);let t=new ua(e,new Vi({color:0xffffff,transparent:!0,blending:2,depthWrite:!1}),be.ripples.length);t.name=be.names.ripples,t.frustumCulled=!1;let n=new U(be.ripple);for(let e=0;e<t.count;e++)t.setColorAt(e,n);return t}var ad={forge:(e,t)=>{e.add(new G(1.96,.96,1.56),X.stoneDark,{pos:[0,.48,0]}),nd(e,2,.96,1.6,0,3,[X.stone,X.stoneDark,X.stone,0xa59a90]),e.add(new G(2.12,.1,1.72),X.stoneDark,{pos:[0,1,0],jitter:.04});let n=ve,r=1.05+n.rimH/2,i=n.rimT;e.add(new G(n.w+i*2,n.rimH,i),X.stoneDark,{pos:[0,r,n.z+n.d/2+i/2],jitter:.12}),e.add(new G(n.w+i*2,n.rimH,i),X.stoneDark,{pos:[0,r,n.z-n.d/2-i/2],jitter:.12});for(let t of[-1,1])e.add(new G(i,n.rimH,n.d),X.stone,{pos:[t*(n.w/2+i/2),r,n.z],jitter:.12});e.add(new G(n.w,.03,n.d),ve.bedColor,{pos:[0,1.07,n.z],layer:`glow`,jitter:.2});for(let t=0;t<n.coalCount;t++){let r=t*.618034%1-.5,i=(t*.381966+.27)%1-.5,a=Math.hypot(r*1.4,i*1.4),o=r*(n.w-.12),s=n.z+i*(n.d-.12),c=1.1+Math.max(0,.5-a)*n.moundH,l=a>.5&&t%2==0?X.coal:a<.25?X.emberHot:X.ember;e.add(new ja(.075+t%4*.02,0),l,{pos:[o,c,s],rot:[t,t*.7,0],layer:l===X.coal?`matte`:`glow`,jitter:.25})}t.add(rd()),e.add(new G(1.5,1.1,.55),X.stone,{pos:[0,1.55,-.52]}),nd(e,1.5,1.1,.55,1,3,[X.brick,0x9a5640,8273968]),e.add(new G(.95,.6,.04),X.soot,{pos:[0,1.42,-.23]}),e.add(new G(.75,.42,.03),X.emberHot,{pos:[0,1.36,-.2],layer:`glow`,jitter:.15}),e.add(new K(.475,.475,.05,10,1,!1,-td,Math.PI),X.soot,{pos:[0,1.72,-.23],rot:[td,0,0],scale:[1,1,.5]}),e.add(new K(.42,.95,.75,4),X.soot,{pos:[0,2.45,-.4],rot:[0,Math.PI/4,0],scale:[1,1,.75]}),e.add(new G(1.4,.08,1),X.stoneDark,{pos:[0,2.08,-.32]});for(let t=0;t<5;t++)e.add(new G(.62,.24,.62),t%2?X.brick:0x9a5640,{pos:[0,2.95+t*.25,-.4],jitter:.12});e.add(new G(.76,.1,.76),X.stoneDark,{pos:[0,4.2,-.4]});let a=-1.42;e.add(new G(.42,.05,.7),X.wood,{pos:[a,.62,.15],rot:[0,0,.08]}),e.add(new G(.42,.05,.7),X.wood,{pos:[a,.92,.15],rot:[0,0,-.12]}),e.add(new K(.2,.32,.26,6),X.leather,{pos:[a,.77,.2],rot:[td,0,0],scale:[1,1,.6]}),e.add(new G(.07,.05,.45),X.woodDark,{pos:[a,.95,.62]}),e.add(new K(.04,.05,.45,6),X.iron,{pos:[-1.1199999999999999,.77,.1],rot:[0,0,td],layer:`metal`});for(let t of[-.12,.42])e.add(new G(.06,.6,.06),X.woodDark,{pos:[a,.3,t]});let o=1.22;e.add(new G(.08,1.4,.08),X.woodDark,{pos:[o,.7,-.5]}),e.add(new G(.08,.06,.5),X.woodDark,{pos:[o,1.36,-.3]});for(let t of[-.2,-.05])e.add(new G(.03,.62,.025),X.iron,{pos:[1.27,1.02,t],rot:[.08,0,0],layer:`metal`}),e.add(new G(.03,.62,.025),X.iron,{pos:[1.27,1.02,t+.04],rot:[-.08,0,0],layer:`metal`});e.add(new K(.2,.17,.34,10),X.iron,{pos:[1.35,.17,.75],layer:`metal`}),e.add(new La(.2,.015,4,12),X.ironLight,{pos:[1.35,.34,.75],rot:[td,0,0],layer:`metal`});for(let[t,n]of[[1.3,.7],[1.42,.8],[1.33,.83],[1.4,.68]])e.add(new ja(.06,0),X.coal,{pos:[t,.34,n]})},anvil:e=>{e.add(new K(.42,.5,.6,10),X.bark,{pos:[0,.3,0],jitter:.15}),e.add(new K(.4,.42,.04,10),X.woodLight,{pos:[0,.61,0]}),e.add(new La(.47,.025,4,14),X.iron,{pos:[0,.14,0],rot:[td,0,0],layer:`metal`});for(let t=0;t<4;t++){let n=t/4*Math.PI*2+.4;e.add(new ka(.08,.2,4),X.bark,{pos:[Math.cos(n)*.48,.06,Math.sin(n)*.48],rot:[0,0,0]})}e.add(new G(.62,.1,.46),X.iron,{pos:[0,.68,0],layer:`metal`}),e.add(new K(.15,.24,.2,4),X.iron,{pos:[0,.83,0],rot:[0,Math.PI/4,0],scale:[1.3,1,.9],layer:`metal`}),e.add(new G(.82,.2,.36),X.iron,{pos:[.02,1.03,0],layer:`metal`}),e.add(new G(.8,.012,.32),X.ironLight,{pos:[.02,1.136,0],layer:`metal`}),e.add(new ka(.17,.5,8),X.iron,{pos:[.68,1.05,0],rot:[0,0,-td],scale:[1,1,.85],layer:`metal`}),e.add(new G(.2,.16,.28),X.iron,{pos:[-.5,1.05,0],layer:`metal`}),e.add(new G(.06,.02,.06),X.soot,{pos:[-.3,1.14,.05]}),e.add(new K(.025,.03,.55,6),X.woodLight,{pos:[-.32,.38,.45],rot:[.35,0,.25]}),e.add(new G(.2,.1,.1),X.iron,{pos:[-.38,.12,.38],rot:[.35,0,.25],layer:`metal`})},quench:(e,t,n)=>{e.add(new K(.62,.55,.45,16),X.wood,{pos:[0,.225,0],jitter:.18}),e.add(new K(.56,.62,.45,16,1,!0),X.wood,{pos:[0,.675,0],jitter:.18}),e.add(new K(.545,.6,.2,16,1,!0),X.woodDark,{pos:[0,.8,0],scale:[-1,1,1],jitter:.1});for(let t of[.1,.45,.82]){let n=t===.45?.63:.58;e.add(new La(n,.025,4,18),X.iron,{pos:[0,t,0],rot:[td,0,0],layer:`metal`})}e.add(new La(.55,.04,4,18),X.woodDark,{pos:[0,.9,0],rot:[td,0,0]}),e.add(new K(.2,.16,.3,10),X.woodDark,{pos:[.78,.15,.3],jitter:.15}),e.add(new La(.2,.012,4,12),X.iron,{pos:[.78,.29,.3],rot:[td,0,0],layer:`metal`}),e.add(new La(.19,.01,4,10,Math.PI),X.iron,{pos:[.78,.3,.3],layer:`metal`}),e.add(new K(.015,.015,.6,5),X.woodLight,{pos:[-.35,1.05,.2],rot:[.5,0,.6]}),e.add(new Ia(.07,6,4,0,Math.PI*2,Math.PI/2,Math.PI/2),X.iron,{pos:[-.12,.86,.05],layer:`metal`});let r=new W(new K(.55,.55,.03,16),n.get(be.color,{roughness:.08,metalness:.15,emissive:be.emissive,emissiveIntensity:1}));r.position.y=be.y,r.receiveShadow=!0,r.name=be.names.water,t.add(r),t.add(id())},grind:e=>{for(let t of[-.22,.22])e.add(new G(.08,1.15,.08),X.wood,{pos:[-.25,.56,t],rot:[0,0,-.18]}),e.add(new G(.08,1.15,.08),X.wood,{pos:[.25,.56,t],rot:[0,0,.18]}),e.add(new G(.7,.06,.07),X.woodDark,{pos:[0,.35,t]});e.add(new G(1.3,.08,.6),X.woodDark,{pos:[0,.04,0]}),e.add(new G(.7,.18,.36),X.wood,{pos:[0,.62,0]}),e.add(new G(.64,.04,.3),X.water,{pos:[0,.71,0],jitter:.02}),e.add(new K(.45,.45,.16,20),X.stone,{pos:[0,1.15,0],rot:[td,0,0],jitter:.12}),e.add(new K(.15,.15,.18,10),X.stoneDark,{pos:[0,1.15,0],rot:[td,0,0]}),e.add(new K(.035,.035,.7,6),X.iron,{pos:[0,1.15,0],rot:[td,0,0],layer:`metal`}),e.add(new G(.06,.3,.04),X.iron,{pos:[0,1.03,.36],layer:`metal`}),e.add(new K(.03,.03,.16,6),X.woodLight,{pos:[0,.89,.44],rot:[td,0,0]}),e.add(new G(.4,.04,.16),X.woodDark,{pos:[.3,.14,.35],rot:[.15,0,0]})},assemble:e=>{for(let t=0;t<4;t++)e.add(new G(2.2,.1,.23),t%2?X.wood:X.woodLight,{pos:[0,.9,-.36+t*.245],jitter:.08});for(let[t,n]of[[-1,-.4],[1,-.4],[-1,.4],[1,.4]])e.add(new G(.12,.85,.12),X.woodDark,{pos:[t,.42,n]});e.add(new G(1.9,.08,.06),X.woodDark,{pos:[0,.25,-.4]}),e.add(new G(1.9,.08,.06),X.woodDark,{pos:[0,.25,.4]}),e.add(new G(2,.04,.7),X.woodDark,{pos:[0,.3,0],jitter:.1}),e.add(new G(.22,.18,.2),X.iron,{pos:[.92,1.04,.32],layer:`metal`}),e.add(new G(.06,.16,.22),X.ironLight,{pos:[.92,1.1,.45],layer:`metal`}),e.add(new K(.015,.015,.3,5),X.ironLight,{pos:[.92,1.05,.58],rot:[0,0,td],layer:`metal`});for(let t=0;t<3;t++)e.add(new K(.03,.03,.26,6),X.woodLight,{pos:[-.75+t*.09,.98,-.2],rot:[td,0,0]});e.add(new K(.07,.07,.4,8),X.leather,{pos:[-.2,1.01,.18],rot:[0,0,td]}),e.add(new K(.075,.075,.06,8),X.leatherDark,{pos:[-.2,1.01,.18],rot:[0,0,td]}),e.add(new G(.3,.12,.2),X.woodDark,{pos:[.4,1.01,-.22]}),e.add(new G(.26,.02,.16),X.iron,{pos:[.4,1.07,-.22],layer:`metal`,jitter:.3}),e.add(new K(.02,.02,.3,5),X.woodLight,{pos:[.3,.97,.15],rot:[0,.6,td]}),e.add(new G(.06,.06,.12),X.iron,{pos:[.18,.97,.24],rot:[0,.6,0],layer:`metal`})}};function od(e,t,n){let r=new Er,i=new Er;if(e!==`enchant`){let a=new Uu;ad[e](a,r,n),i=a.toGroup(t);for(let e of[...r.children])i.add(e)}return i.name=`station:${e}`,i.userData.stationId=e,i}function sd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ki;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=cd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=cd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function cd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new mi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var ld=new Set([`house`,`stoneHouse`,`hut`]);function ud(){let e=[];for(let t=0;t<5;t++){let n=t/5*Math.PI*2,r=new ka(.035,.32-t%2*.08,3);r.translate(0,.15,0),r.rotateX(.35),r.rotateY(n),r.translate(Math.cos(n)*.04,0,Math.sin(n)*.04),e.push(r)}let t=sd(e);for(let t of e)t.dispose();return t??new ka(.05,.3,3)}function dd(){let e=new Ma(.42,0);e.scale(1,.75,1),e.translate(0,.26,0);let t=new Ma(.3,0);t.scale(1,.8,1),t.translate(.32,.2,.1);let n=sd([e.toNonIndexed(),t.toNonIndexed()]);return e.dispose(),t.dispose(),n??new Ma(.4,0)}function fd(e,t,n,r){let i=te.width/2+xe.roomMargin+r,a=te.depth/2+xe.roomMargin+r;if(Math.abs(t)<i&&Math.abs(n)<a)return!1;let o=ce.width/2+xe.streetMargin+r;if(Math.abs(n-ce.frontZ)<o&&t>ce.sideX-o||Math.abs(t-ce.sideX)<o&&n<ce.frontZ+o)return!1;for(let i of e.props){let e=(ld.has(i.kind)?xe.buildingClear:xe.propClear)*(i.s??1)+r;if((i.x-t)**2+(i.z-n)**2<e*e)return!1}return!0}function pd(e,t,n,r,i,a,o){let s=new ua(t,new Ja({color:0xffffff,roughness:.95,flatShading:!0}),r),c=new Qn,l=new V,u=new kn,d=new V,f=new V(0,1,0),p=new U(n),m=new U,h=0;for(let t=0;t<r;t++)for(let t=0;t<xe.attempts;t++){let t=o.range(-xe.radius,xe.radius),n=o.range(-xe.radius,xe.radius);if(!fd(e,t,n,a))continue;let r=o.range(i[0],i[1]);l.set(t,0,n),u.setFromAxisAngle(f,o.range(0,Math.PI*2)),d.set(r,r*o.range(.85,1.15),r),s.setMatrixAt(h,c.compose(l,u,d));let g=1+o.range(-xe.colorJitter,xe.colorJitter);s.setColorAt(h,m.copy(p).multiplyScalar(g)),h++;break}return s.count=h,s.userData.maxCount=h,s.castShadow=!1,s.receiveShadow=!0,s}function md(e){let t=new Er;t.name=`greenery`;let n=e.greenery;if(!n)return t;let r=new i(xe.seed);return t.add(pd(e,ud(),n.tuft,n.tufts,xe.tuftScale,0,r)),t.add(pd(e,dd(),n.bush,n.bushes,xe.bushScale,.3,r)),t}function hd(e,t){for(let n of e.children){if(!(n instanceof ua))continue;let e=Number(n.userData.maxCount??n.count);n.count=Math.round(e*t),n.visible=n.count>0}}var gd=Math.PI/2;function _d(e,t,n,r,i){let a=n.get(t,r,i),o=new Ja({color:e,roughness:.92,map:a,bumpMap:a,bumpScale:Tu.bumpScale});return a&&o.color.multiplyScalar(Tu.brighten),o}function vd(e,t=Tu.size){let n=new Er,r=new Ru(new i(Tu.seed),t),{width:a,depth:o,wallThickness:s,groundSize:c}=te,l=e.wallHeight,u=new W(new Pa(c,c),_d(e.ground,e.groundPattern,r,c/Tu.groundTile,c/Tu.groundTile));u.rotation.x=-gd,u.position.y=-.02;let d=new W(new Pa(a,o),_d(e.floor,e.floorPattern,r,a/Tu.floorTile,o/Tu.floorTile));d.rotation.x=-gd;let f=new W(new G(a,l,s),_d(e.wall,e.wallPattern,r,a/Tu.wallTile,l/Tu.wallTile));f.position.set(0,l/2,-o/2);let p=(t,n)=>_d(e.wall,e.wallPattern,r,t/Tu.wallTile,n/Tu.wallTile),m=[u,d,f],h=-o/2,g=o/2;for(let[e,t]of[[h,oe.z0],[oe.z1,g]]){let n=new W(new G(s,l,t-e),p(t-e,l));n.position.set(-a/2,l/2,(e+t)/2),m.push(n)}let _=oe.z1-oe.z0,v=l-oe.height;if(v>0){let e=new W(new G(s,v,_),p(_,v));e.position.set(-a/2,oe.height+v/2,(oe.z0+oe.z1)/2),m.push(e)}m.push(...yd(e,r));for(let e of m)e.receiveShadow=!0,n.add(e);return n}function yd(e,t){let n=te.groundSize/2,r=ce.width,i=(n,r,i,a)=>{let o=r-n,s=a-i,c=new W(new Pa(o,s),_d(e.street.color,e.street.pattern,t,o/(Tu.floorTile*ce.tileK),s/(Tu.floorTile*ce.tileK)));return c.rotation.x=-gd,c.position.set((n+r)/2,ce.y,(i+a)/2),c},a=ce.sideX-r/2;return[i(a,n,ce.frontZ-r/2,ce.frontZ+r/2),i(a,a+r,-n,ce.frontZ-r/2)]}function bd(e,t,n){let r=new Uu,{width:i,depth:a}=te,o=e.wallHeight,s=-a/2+.2,c=-i/2+.2;if(e.wallDecor){r.add(new G(i,.22,.2),Y.woodDark,{pos:[0,o-.12,s],jitter:.1}),r.add(new G(.2,.22,a),Y.woodDark,{pos:[c,o-.12,0],jitter:.1});for(let e of de.postsX)r.add(new G(.22,o,.16),Y.woodDark,{pos:[e,o/2,s],jitter:.1});for(let e of de.postsZ)r.add(new G(.16,o,.22),Y.woodDark,{pos:[c,o/2,e],jitter:.1});xd(r,de.shelf.x,Math.min(de.shelf.y,o-.6),s+.05),Sd(r,de.rackX,s+.05);for(let t of de.shieldsZ)Cd(r,c+.04,Math.min(1.8,o-.6),t,e.accent);let t=Math.min(de.torchY,o-.5);for(let e of de.torchesX)wd(r,e,t,s+.02,0);wd(r,c+.02,t,de.torchZ,gd)}let l=oe.z1-oe.z0,u=(oe.z0+oe.z1)/2,d=Math.min(oe.height,o),f=-i/2;o>=oe.height&&r.add(new G(.42,.16,l+.3),Y.woodDark,{pos:[f,d+.04,u],jitter:.1}),r.add(new G(.42,.04,l),Y.stoneDark,{pos:[f,.02,u]});for(let e=0;e<4;e++)r.add(new G((l-.12)/4-.02,d-.12,.06),e%2?Y.wood:Y.woodDark,{pos:[f-.25-(l-.12)/4*(e+.5),(d-.12)/2,oe.z1+.1],jitter:.1});for(let e of[.45,d-.55])r.add(new G(l-.15,.08,.03),Y.iron,{pos:[f-.25-(l-.12)/2,e,oe.z1+.14],layer:`metal`});for(let[e,t,n]of de.sacks)r.add(new Ia(.32,7,5),Y.cloth,{pos:[e,.26*n,t],scale:[n,.85*n,n*.9],jitter:.12}),r.add(new K(.08,.12,.12,6),Y.rope,{pos:[e,.52*n,t]});let p=de.woodpile;for(let e=0;e<3;e++)for(let t=0;t<4-e;t++)r.add(new K(.09,.09,.8,6),t%2?Y.bark:Y.wood,{pos:[p.x+(t-(3-e)/2)*.19,.09+e*.16,p.z],rot:[gd,0,0],jitter:.15});return r.toGroup(t,n)}function xd(e,t,n,r){for(let i of[0,.62]){e.add(new G(1.6,.05,.32),Y.wood,{pos:[t,n+i,r+.16]});for(let a of[-.65,.65])e.add(new G(.05,.2,.25),Y.woodDark,{pos:[t+a,n+i-.12,r+.12]})}[[-.55,0,Y.clay],[-.3,0,Y.glass],[.05,0,Y.clay],[.45,0,Y.leather],[-.5,.62,Y.glass],[-.15,.62,Y.cloth],[.3,.62,Y.clay],[.55,.62,Y.glass]].forEach(([i,a,o],s)=>{let c=n+a+.03;o===Y.glass?e.add(new K(.07,.08,.22,7),o,{pos:[t+i,c+.11,r+.16],layer:`metal`}):o===Y.clay?(e.add(new Ia(.11,7,5),o,{pos:[t+i,c+.1,r+.16],scale:[1,.9+s%2*.3,1]}),e.add(new K(.05,.06,.06,6),o,{pos:[t+i,c+.22,r+.16]})):e.add(new G(.22,.14,.2),o,{pos:[t+i,c+.07,r+.16],rot:[0,.2*s,0]})})}function Sd(e,t,n){e.add(new G(1.5,.1,.12),Y.woodDark,{pos:[t,.95,n+.06]}),e.add(new G(1.5,.1,.12),Y.woodDark,{pos:[t,2,n+.06]});for(let r of[-.75,.75])e.add(new G(.1,1.3,.1),Y.woodDark,{pos:[t+r,1.45,n+.06]});for(let r=0;r<3;r++){let i=t-.45+r*.4;e.add(new G(.08,.85,.02),Y.ironLight,{pos:[i,1.55,n+.15],layer:`metal`}),e.add(new ka(.04,.12,4),Y.ironLight,{pos:[i,2.03,n+.15],layer:`metal`}),e.add(new G(.26,.04,.05),Y.gold,{pos:[i,1.1,n+.15],layer:`metal`}),e.add(new K(.025,.025,.18,5),Y.leatherDark,{pos:[i,.98,n+.15]})}e.add(new K(.03,.03,1.1,5),Y.woodLight,{pos:[t+.62,1.45,n+.18],rot:[0,0,.1]}),e.add(new G(.08,.3,.22),Y.iron,{pos:[t+.68,1.85,n+.18],layer:`metal`})}function Cd(e,t,n,r,i){e.add(new K(.42,.42,.06,12),i,{pos:[t+.04,n,r],rot:[0,0,gd],jitter:.1}),e.add(new K(.44,.44,.04,12),Y.iron,{pos:[t+.02,n,r],rot:[0,0,gd],layer:`metal`}),e.add(new Ia(.1,7,4,0,Math.PI*2,0,gd),Y.gold,{pos:[t+.07,n,r],rot:[0,0,-gd],layer:`metal`}),e.add(new G(.02,.06,.6),Y.gold,{pos:[t+.08,n,r],layer:`metal`})}function wd(e,t,n,r,i){let a=Math.sin(i),o=Math.cos(i);e.add(new G(.12,.2,.04),Y.iron,{pos:[t,n-.25,r],rot:[0,i,0],layer:`metal`}),e.add(new K(.035,.03,.45,5),Y.woodDark,{pos:[t+a*.12,n-.05,r+o*.12],rot:[.3*o,0,-.3*a]}),e.add(new K(.06,.045,.1,6),Y.iron,{pos:[t+a*.17,n+.18,r+o*.17],layer:`metal`}),e.add(new ka(.08,.26,6),Y.flame,{pos:[t+a*.17,n+.34,r+o*.17],layer:`glow`,jitter:.2}),e.add(new ka(.045,.16,5),Y.emberHot,{pos:[t+a*.17,n+.31,r+o*.17],layer:`glow`})}function Td(e){let t=new Uu,n=ae;for(let e=0;e<3;e++)t.add(new G(n.width,.1,n.depth/3-.01),e%2?Y.woodLight:Y.wood,{pos:[0,n.height-.05,-n.depth/3+e*n.depth/3],jitter:.08});t.add(new G(n.width-.16,n.height-.1,n.depth-.16),Y.woodDark,{pos:[0,(n.height-.1)/2,0]});for(let e=0;e<6;e++){let r=-n.width/2+.08+(n.width-.16)*((e+.5)/6);t.add(new G((n.width-.16)/6-.03,n.height-.2,.04),e%2?Y.wood:8278576,{pos:[r,(n.height-.1)/2,n.depth/2-.06],jitter:.1})}t.add(new G(n.width-.1,.08,.06),Y.woodDark,{pos:[0,.06,n.depth/2-.04]}),t.add(new G(.4,.18,.28),Y.woodDark,{pos:[-.75,n.height+.09,-.08]}),t.add(new G(.42,.04,.3),Y.gold,{pos:[-.75,n.height+.2,-.08],layer:`metal`});for(let e=0;e<5;e++)t.add(new K(.045,.045,.015,8),Y.gold,{pos:[-.38+e*.03,n.height+.01+e*.016,.1],layer:`metal`});t.add(new K(.08,.1,.02,10),Y.woodDark,{pos:[.85,n.height+.01,.1]}),t.add(new Ia(.075,8,5,0,Math.PI*2,0,gd),Y.gold,{pos:[.85,n.height+.02,.1],layer:`metal`}),t.add(new Ia(.018,5,3),Y.gold,{pos:[.85,n.height+.1,.1],layer:`metal`}),t.add(new G(.34,.05,.26),Y.leatherDark,{pos:[.35,n.height+.025,-.05],rot:[0,.2,0]}),t.add(new G(.31,.02,.24),Y.cloth,{pos:[.35,n.height+.055,-.05],rot:[0,.2,0]}),t.add(new ka(.02,.3,4),0xf0ece0,{pos:[.48,n.height+.08,-.1],rot:[0,0,-1.3]}),t.add(new ja(.04,0),1710634,{pos:[.55,n.height+.03,.08]});let r=t.toGroup(e);return r.position.set(n.x,0,n.z),r.name=`counter`,r}function Ed(e){e.traverse(e=>{if(e instanceof W){e.geometry.dispose(),e instanceof ua&&e.dispose();let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){for(let t of Object.values(e))t&&typeof t==`object`&&`isTexture`in t&&t.dispose();e.dispose()}}})}var Dd=class{rng;scene=new Fr;sun;forgeLight;stations=new Map;mats=new ed;kit=new Bu;embers;flickerT=0;flames=null;ripples=null;greenery=null;water=null;rippleColor=new U(be.ripple);fadeColor=new U;waterT=0;fm=new Qn;fp=new V;fq=new kn;fs=new V;fe=new cr;constructor(e,t,n){this.rng=e,this.scene.background=new U(n.sky),this.scene.fog=new Pr(n.sky,he.near,he.far),this.scene.add(new yo(n.ambientSky,n.ambientGround,n.hemiIntensity)),this.sun=new Io(n.sun,n.sunIntensity);let r=re.sunPosition;this.sun.position.set(r.x,r.y,r.z);let i=this.sun.shadow.camera;i.left=-8,i.right=8,i.top=8,i.bottom=-8,this.scene.add(this.sun),this.kit.texSize=t.textureSize,this.scene.add(vd(n,t.textureSize),bd(n,this.kit,t.shadows),Td(this.kit)),this.scene.add(Xu(n,this.kit,t.shadows)),this.greenery=md(n),this.scene.add(this.greenery);let a=ne.find(e=>e.id===`forge`),o=a?.x??0,s=a?.z??0;for(let e of ne){let t=od(e.id,this.kit,this.mats);t.position.set(e.x,0,e.z),t.rotation.y=e.rotY,this.scene.add(t),this.stations.set(e.id,t)}let c=this.stations.get(`forge`)?.getObjectByName(ye.name);this.flames=c instanceof ua?c:null;let l=this.stations.get(`quench`),u=l?.getObjectByName(be.names.ripples);this.ripples=u instanceof ua?u:null;let d=l?.getObjectByName(be.names.water);this.water=d instanceof W?d:null,this.forgeLight=new No(Y.ember,re.forgeLightIntensity,re.forgeLightDistance),this.forgeLight.position.set(o,1.8,s+.9),this.scene.add(this.forgeLight),this.embers=new $u(t.emberCount,{x:o,y:1.1,z:s+.05},e),this.scene.add(this.embers.object),this.applyQuality(t)}applyQuality(e){this.greenery&&hd(this.greenery,e.greenery),this.sun.castShadow=e.shadows,this.sun.shadow.mapSize.set(e.shadowMapSize,e.shadowMapSize),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scene.remove(this.embers.object),this.embers.dispose();let t=ne.find(e=>e.id===`forge`);this.embers=new $u(e.emberCount,{x:t?.x??0,y:1.1,z:(t?.z??0)+.05},this.rng),this.scene.add(this.embers.object)}update(e){this.flickerT+=e*re.forgeFlickerSpeed;let t=Math.sin(this.flickerT)*.5+Math.sin(this.flickerT*2.3+1.7)*.5;this.forgeLight.intensity=re.forgeLightIntensity*(1+t*re.forgeFlickerAmount),this.embers.update(e),this.animateFlames(),this.animateWater(e)}animateWater(e){this.waterT+=e;let t=be,n=this.ripples;n&&(t.ripples.forEach(([e,r,i],a)=>{let o=(this.waterT/t.ripplePeriod+i)%1,s=t.rippleMin+(t.rippleMax-t.rippleMin)*o;this.fp.set(e,t.y+.018,r),this.fq.identity(),this.fs.set(s,1,s),n.setMatrixAt(a,this.fm.compose(this.fp,this.fq,this.fs));let c=Math.min(1,o*6)*(1-o);n.setColorAt(a,this.fadeColor.copy(this.rippleColor).multiplyScalar(c))}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0));let r=this.water;if(r){r.position.y=t.y+Math.sin(this.waterT*t.shimmerSpeed*1.3)*t.swellAmount;let e=r.material;e instanceof Ja&&(e.emissiveIntensity=1+Math.sin(this.waterT*t.shimmerSpeed)*t.shimmerAmount)}}animateFlames(){let e=this.flames;if(!e)return;let t=this.flickerT*(ye.speed/re.forgeFlickerSpeed);ye.tongues.forEach(([n,r,i],a)=>{let o=a*ye.phaseStep,s=1+(Math.sin(t+o)*.6+Math.sin(t*1.7+o*2)*.4)*ye.stretch;this.fp.set(n,ye.baseY,ve.z+r),this.fq.setFromEuler(this.fe.set(0,0,Math.sin(t*.6+o)*ye.sway)),this.fs.set(i,i*s,i),e.setMatrixAt(a,this.fm.compose(this.fp,this.fq,this.fs))}),e.instanceMatrix.needsUpdate=!0}dispose(){this.embers.dispose(),Ed(this.scene),this.mats.dispose(),this.kit.dispose(),this.sun.shadow.map?.dispose()}},Od=class{cfg;elapsed=0;frames=0;sampleTime=0;result=null;constructor(e=Ce){this.cfg=e}get done(){return this.result!==null}sample(e){if(this.result||(this.elapsed+=e,this.elapsed<this.cfg.warmupSec)||(this.frames++,this.sampleTime+=e,this.elapsed<this.cfg.durationSec))return null;let t=this.frames/Math.max(this.sampleTime,1e-6);return this.result=t>=this.cfg.highMinFps?`high`:t>=this.cfg.mediumMinFps?`medium`:`low`,this.result}},kd=class{cfg;time=0;frames=0;bad=0;constructor(e=we){this.cfg=e}reset(){this.time=0,this.frames=0,this.bad=0}sample(e,t){if(e<=0||(this.time+=e,this.frames++,this.time<this.cfg.windowSec))return null;let n=this.frames/this.time;this.time=0,this.frames=0;let r=this.cfg.minFps[t];return r===void 0||n>=r?(this.bad=0,null):++this.bad<this.cfg.badWindows?null:(this.bad=0,P[P.indexOf(t)-1]??null)}},Ad=class{gl;constructor(e,t){this.gl=new mu({canvas:e,antialias:t.antialias,powerPreference:`high-performance`}),this.gl.outputColorSpace=Qt,this.gl.toneMapping=4,this.applyQuality(t)}applyQuality(e){this.gl.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pixelRatioMax)),this.gl.shadowMap.enabled=e.shadows,this.gl.shadowMap.type=e.softShadows?2:1}resize(e,t){this.gl.setSize(e,t,!1)}get stats(){return{calls:this.gl.info.render.calls,triangles:this.gl.info.render.triangles}}dispose(){this.gl.dispose()}},jd={firstCustomerDelaySec:1,nextCustomerDelaySec:.6,walkInSec:3,walkOutSec:2,betweenStationsSec:.9,stationResultSec:.8,nameSyllablesMin:2,nameSyllablesMax:3},Md=class{opts;cfg;station=`quench`;pressStarts=!1;onFeedback=null;elapsed=0;done=!1;score=0;dipped=!1;tolerance;constructor(e,t=k){this.opts=e,this.cfg=t,this.tolerance=t.tolerance*e.toleranceMult}get temp(){return j(1-this.elapsed/this.cfg.coolDurationSec)}get target(){return this.opts.target}update(e){this.done||(this.elapsed+=e,this.temp<=0&&this.finish(this.cfg.timeoutScore))}press(){if(this.done)return;let e=Math.abs(this.temp-this.opts.target);this.finish(Math.round(100*j(1-e/this.tolerance)))}release(){}finish(e){this.done=!0,this.dipped=!0,this.score=e,this.onFeedback?.({type:`dip`,score:e})}},Nd=[`human`,`dwarf`,`orc`,`elf`],Pd={human:{id:`human`,spawnWeight:3,budgetMult:1,patienceSec:90,tipRate:.15,qualityBias:0,weaponWeights:{dagger:1,sword:2,axe:1,mace:1,spear:1.5,warhammer:1,runeblade:1.2},materialTaste:.6,look:{body:4156072,skin:0xe8b48c,width:1,height:1,feature:`none`},nameSyllables:[`Al`,`ric`,`Bren`,`na`,`Cor`,`win`,`Ed`,`mar`,`Hal`,`den`,`Lis`,`sa`],lineCount:3},dwarf:{id:`dwarf`,spawnWeight:2,budgetMult:1.35,patienceSec:110,tipRate:.1,qualityBias:.6,weaponWeights:{dagger:.5,sword:1,axe:2.5,mace:2,spear:.5,warhammer:3,runeblade:.6},materialTaste:1.6,look:{body:9059114,skin:0xd9a07a,width:1.25,height:.72,feature:`beard`},nameSyllables:[`Bor`,`grim`,`Dur`,`na`,`Gom`,`rik`,`Brun`,`hild`,`Tor`,`vald`,`Khaz`,`mo`],lineCount:3},orc:{id:`orc`,spawnWeight:2,budgetMult:1.1,patienceSec:55,tipRate:.35,qualityBias:-.2,weaponWeights:{dagger:.3,sword:1,axe:2,mace:2.5,spear:1,warhammer:2,runeblade:.4},materialTaste:0,look:{body:5982771,skin:8364890,width:1.3,height:1.12,feature:`tusks`},nameSyllables:[`Gru`,`mak`,`Ur`,`zog`,`Shag`,`ra`,`Mog`,`ka`,`Thra`,`nok`,`Bol`,`ga`],lineCount:3},elf:{id:`elf`,spawnWeight:1.5,budgetMult:1.25,patienceSec:100,tipRate:.2,qualityBias:.8,weaponWeights:{dagger:2,sword:2.5,axe:.3,mace:.2,spear:2,warhammer:.2,runeblade:3},materialTaste:1.2,look:{body:3111514,skin:0xf0d2b0,width:.9,height:1.08,feature:`ears`},nameSyllables:[`Ae`,`lin`,`Thal`,`ion`,`Syl`,`wen`,`Ela`,`dor`,`Fae`,`ril`,`Ny`,`mra`],lineCount:3}},Z={variantTint:[0,.06,-.06,.12],hair:[3810840,8014370,0xc89a4a,1972760,0xa0522d,0xd8d0c0],pantsDarken:.55,belt:3810326,buckle:0xd9a63a,boots:3022356,eye:1709072,eyeWhite:0xf2ede0,mouth:6957602,tusk:0xf2ead2,beard:0xc46a2a,hipY:.5,legLen:.48,torsoH:.56,shoulderY:1.02,armLen:.5,headR:.24,headY:1.36},Fd={body:0x9a5a3a,skin:0xe0a77a,width:1.05,height:1.05,feature:`beard`,apron:5912098,hair:3810840},Id={walkCycle:10,legSwing:.65,armSwing:.55,bob:.04,hammerRaise:2.3},Ld=.11,Rd=.34,zd=Math.PI/2;function Bd(e,t,n,r){e.add(new K(.105,.085,Z.legLen-.06,7),t.pants,{pos:[n,r-(Z.legLen-.06)/2,0]}),e.add(new G(.17,.13,.27),Z.boots,{pos:[n,r-Z.hipY+.065,.03]}),e.add(new G(.18,.04,.28),1708556,{pos:[n,r-Z.hipY+.02,.03]})}function Vd(e,t,n,r,i,a){e.add(new Ia(.09,7,5),t.body,{pos:[n,r-.02,0]}),e.add(new K(.08,.068,.3,7),t.body,{pos:[n,r-.17,0]}),e.add(new K(.062,.055,.17,7),t.skin,{pos:[n,r-.39,0]}),e.add(new La(.066,.018,4,8),t.body,{pos:[n,r-.31,0],rot:[zd,0,0]}),e.add(new Ia(.068,7,5),t.skin,{pos:[n,r-.5,.01],scale:[.9,1,1.1]}),a&&i>0&&(e.add(new K(.022,.026,.42,6),0xb07a4a,{pos:[n,r-.5,.17],rot:[zd,0,0]}),e.add(new G(.11,.11,.2),4869719,{pos:[n,r-.5,.38],rot:[0,zd,0],layer:`metal`}))}function Hd(e,t,n){let r=Z.hipY+Z.torsoH;if(e.add(new K(.33,.29,.16,9),t.body,{pos:[0,Z.hipY+.02,0]}),e.add(new K(.27,.3,Z.torsoH-.06,9),t.body,{pos:[0,Z.hipY+Z.torsoH/2+.02,0]}),e.add(new Ia(.28,9,5,0,Math.PI*2,0,zd),t.body,{pos:[0,r-.02,0],scale:[1.12,.42,.95]}),e.add(new K(.315,.315,.07,9),Z.belt,{pos:[0,Z.hipY+.1,0]}),e.add(new G(.09,.08,.03),Z.buckle,{pos:[0,Z.hipY+.1,.31]}),e.add(new La(.11,.03,4,9),t.body,{pos:[0,r+.06,0],rot:[zd,0,0]}),e.add(new K(.085,.09,.12,7),t.skin,{pos:[0,r+.09,0]}),n!==void 0){e.add(new G(.42,.66,.035),n,{pos:[0,Z.hipY+.2,.3],rot:[-.06,0,0],jitter:.12}),e.add(new G(.3,.16,.04),n,{pos:[0,r-.04,.27]}),e.add(new G(.16,.08,.02),3810326,{pos:[.08,Z.hipY+.05,.33]});for(let t of[-.14,.14])e.add(new G(.035,.3,.3),n,{pos:[t,r-.02,.1],rot:[.5,0,0]})}else{e.add(new G(.16,.12,.03),new U(t.body).multiplyScalar(.7).getHex(),{pos:[0,r-.06,.27],rot:[-.3,0,0]});for(let t=0;t<2;t++)e.add(new Ia(.018,4,3),Z.buckle,{pos:[0,Z.hipY+.28+t*.12,.3]})}}function Ud(e,t,n,r){let i=Z.headY,a=Z.headR;e.add(new Ia(a,12,9),t.skin,{pos:[0,i,0],scale:[1,1.05,.98],jitter:.03}),e.add(new ka(.045,.11,5),t.skin,{pos:[0,i-.02,a+.02],rot:[zd,0,0],jitter:.02});for(let n of[-1,1])e.add(new Ia(.036,6,4),Z.eyeWhite,{pos:[n*.085,i+.045,a-.035],scale:[1,1,.5],jitter:0}),e.add(new Ia(.022,5,4),Z.eye,{pos:[n*.085,i+.045,a-.012],scale:[1,1.2,.5],jitter:0}),e.add(new G(.085,.022,.03),t.hair,{pos:[n*.088,i+.11,a-.02],rot:[0,0,n*-.15]});e.add(new G(.08,.02,.02),Z.mouth,{pos:[0,i-.1,a-.03]});for(let r of[-1,1])n.feature===`ears`?e.add(new ka(.06,.28,4),t.skin,{pos:[r*(a+.08),i+.06,-.02],rot:[.2,0,-r*1.2]}):e.add(new Ia(.05,5,4),t.skin,{pos:[r*a,i,0],scale:[.5,1,.8]});if(Wd(e,t,n,r),n.feature===`beard`){e.add(new ka(.2,.42,8),Z.beard,{pos:[0,i-.26,.11],rot:[Math.PI+.25,0,0],jitter:.12}),e.add(new G(.22,.05,.06),Z.beard,{pos:[0,i-.065,a-.01]});for(let t of[-1,1])e.add(new Ia(.035,5,4),Z.buckle,{pos:[t*.06,i-.36,.17]})}else if(n.feature===`tusks`){e.add(new G(.26,.1,.12),t.skin,{pos:[0,i-.13,a-.07]});for(let t of[-1,1])e.add(new ka(.03,.13,5),Z.tusk,{pos:[t*.09,i-.07,a+0],rot:[-.2,0,t*-.2],jitter:0})}}function Wd(e,t,n,r){let i=Z.headY,a=Z.headR,o=r%3;e.add(new Ia(a*1.07,12,6,0,Math.PI*2,0,Math.PI*.42),t.hair,{pos:[0,i+.01,-.02],jitter:.1}),e.add(new Ia(a*1.05,10,5,Math.PI*.15,Math.PI*.7,Math.PI*.3,Math.PI*.35),t.hair,{pos:[0,i,-.01],rot:[0,Math.PI,0],jitter:.1}),n.feature===`ears`&&n.height>1?e.add(new G(.36,.42,.1),t.hair,{pos:[0,i-.16,-.19],jitter:.12}):o===1?e.add(new Ia(.09,7,5),t.hair,{pos:[0,i+a+.04,-.06]}):o===2&&e.add(new G(.06,.08,.3),t.hair,{pos:[0,i+a+.02,0]})}function Gd(e,t,n){let r=Z.variantTint[t%Z.variantTint.length]??0,i=new U(e.body).offsetHSL(r,0,0).getHex(),a=new U(i).multiplyScalar(Z.pantsDarken).getHex(),o=n??Z.hair[t%Z.hair.length]??Z.hair[0];return{body:i,pants:a,skin:e.skin,hair:o}}function Kd(e,t,n,r,i){let a=e.toGroup(t);return a.position.set(n,r,0),i.add(a),a}function qd(e,t,n,r){let i=Gd(e,t,r.hair),a=new Er,o=new Uu;Hd(o,i,r.apron),Ud(o,i,e,t);let s={legL:null,legR:null,armL:null,armR:null};if(r.rig===`static`){for(let e of[-1,1])Bd(o,i,e*Ld,Z.hipY);for(let e of[-1,1])Vd(o,i,e*Rd,Z.shoulderY,e,!1)}else{let e=[];for(let t of[-1,1]){let r=new Uu;Bd(r,i,0,0),e.push(Kd(r,n,t*Ld,Z.hipY,a))}if(s.legL=e[0]??null,s.legR=e[1]??null,r.rig===`full`){let e=[];for(let t of[-1,1]){let o=new Uu;Vd(o,i,0,0,t,r.hammer===!0),e.push(Kd(o,n,t*Rd,Z.shoulderY,a))}s.armL=e[0]??null,s.armR=e[1]??null}else for(let e of[-1,1])Vd(o,i,e*Rd,Z.shoulderY,e,!1)}return a.add(o.toGroup(n)),a.userData.rig=s,a.scale.set(e.width,e.height,e.width),a}function Jd(e){return e.userData.rig??null}function Yd(e,t,n){let r=Math.sin(t)*n;e.legL&&(e.legL.rotation.x=r*Id.legSwing),e.legR&&(e.legR.rotation.x=-r*Id.legSwing),e.armL&&(e.armL.rotation.x=-r*Id.armSwing),e.armR&&(e.armR.rotation.x=r*Id.armSwing)}function Xd(e){e.traverse(e=>{e instanceof W&&e.geometry.dispose()})}var Zd={rig:`legs`},Qd={rig:`static`},$d=class{kit=new Bu;build(e,t){return qd(Pd[e].look,t,this.kit,Zd)}buildLook(e,t){return qd(e,t,this.kit,Qd)}raceLook(e){return Pd[e].look}buildCustom(e,t,n){return qd(e,t,this.kit,n)}release(e){Xd(e)}dispose(){this.kit.dispose()}},ef=e=>(e>>16&255)/255,tf=e=>(e>>8&255)/255,nf=e=>(e&255)/255;function rf(e,t){let n=gu;for(let r=1;r<n.length;r++){let i=n[r-1],a=n[r];if(i&&a&&(e<=a.t||r===n.length-1)){let n=Math.max(0,Math.min(1,(e-i.t)/(a.t-i.t)));return t.setRGB(ef(i.color)+(ef(a.color)-ef(i.color))*n,tf(i.color)+(tf(a.color)-tf(i.color))*n,nf(i.color)+(nf(a.color)-nf(i.color))*n,`srgb`)}}return t}function af(e=`to right`){return`linear-gradient(${e}, ${gu.map(e=>`#${e.color.toString(16).padStart(6,`0`)} ${Math.round(e.t*100)}%`).join(`, `)})`}var of={...me,upMin:.3,upMax:1,color:Y.emberHot},sf=-100,cf=class{rng;style;object;pos;col;vel;life;geometry=new ki;material;tmp=new U;max;cursor=0;alive=0;scale=1;constructor(e,t=of){this.rng=e,this.style=t,this.max=t.maxParticles,this.pos=new Float32Array(this.max*3).fill(sf),this.col=new Float32Array(this.max*3).fill(1),this.vel=new Float32Array(this.max*3),this.life=new Float32Array(this.max),this.geometry.setAttribute(`position`,new mi(this.pos,3)),this.geometry.setAttribute(`color`,new mi(this.col,3)),this.material=new _a({size:t.size,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1}),this.object=new Sa(this.geometry,this.material),this.object.frustumCulled=!1}emit(e,t,n,r,i=this.style.color){let a=this.style,o=Math.round(e*this.scale);this.tmp.setHex(i);for(let e=0;e<o;e++){let e=this.cursor;this.cursor=(this.cursor+1)%this.max;let i=e*3,o=this.rng.range(0,Math.PI*2),s=this.rng.range(a.upMin,a.upMax),c=this.rng.range(a.speedMin,a.speedMax);this.pos[i]=t,this.pos[i+1]=n,this.pos[i+2]=r,this.col[i]=this.tmp.r,this.col[i+1]=this.tmp.g,this.col[i+2]=this.tmp.b,this.vel[i]=Math.cos(o)*c*(1-s*.5),this.vel[i+1]=s*c,this.vel[i+2]=Math.sin(o)*c*(1-s*.5),(this.life[e]??0)<=0&&this.alive++,this.life[e]=a.life*this.rng.range(.6,1)}this.geometry.attributes.color.needsUpdate=!0}update(e){if(this.alive<=0)return;let t=this.style.gravity;for(let n=0;n<this.max;n++){let r=this.life[n]??0;if(r<=0)continue;let i=n*3;this.life[n]=r-e,r-e<=0?(this.pos[i+1]=sf,this.alive--):(this.vel[i+1]=(this.vel[i+1]??0)-t*e,this.pos[i]=(this.pos[i]??0)+(this.vel[i]??0)*e,this.pos[i+1]=(this.pos[i+1]??0)+(this.vel[i+1]??0)*e,this.pos[i+2]=(this.pos[i+2]??0)+(this.vel[i+2]??0)*e)}this.geometry.attributes.position.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},lf={maxParticles:280,speedMin:1.4,speedMax:3.8,gravity:4.5,life:1.4,size:.14,upMin:.65,upMax:1,color:Y.gold},uf={y:1.35,perTier:{common:0,good:16,fine:30,masterwork:64,legendary:120},tierColor:{common:0xb8a48a,good:9367658,fine:6990079,masterwork:0xd07aff,legendary:0xffd27a},goldShare:.45,shake:{masterwork:.06,legendary:.12}},df={y:1.6,perVolley:50,volleys:3,volleyGapSec:.18,colors:[Y.gold,Y.emberHot,0xfff1c2],shake:.1},ff=[`copper`,`bronze`,`iron`,`steel`,`mithril`],pf={copper:{id:`copper`,ingotCost:2,priceMult:.8,qualityBonus:0,repRequired:0,color:0xc8744a,metalness:.8},bronze:{id:`bronze`,ingotCost:4,priceMult:1,qualityBonus:2,repRequired:0,color:0xc9953f,metalness:.8},iron:{id:`iron`,ingotCost:7,priceMult:1.3,qualityBonus:4,repRequired:30,color:9146264,metalness:.7},steel:{id:`steel`,ingotCost:14,priceMult:1.8,qualityBonus:6,repRequired:120,color:0xbfc6d2,metalness:.85},mithril:{id:`mithril`,ingotCost:35,priceMult:3,qualityBonus:10,repRequired:300,color:0xbfe6f2,metalness:.9}},mf=1.5,hf=Y.ironLight,gf=class{metal=new Ja({color:hf,metalness:.75,roughness:.35,flatShading:!0});grip=new Ja({color:Y.woodDark,roughness:.9,flatShading:!0});rune=new Ja({color:Y.rune,emissive:Y.rune,emissiveIntensity:1.4,flatShading:!0});cache=new Map;setMaterial(e){let t=pf[e];this.metal.color.setHex(t.color),this.metal.metalness=t.metalness}get metalMaterial(){return this.metal}get(e){let t=this.cache.get(e);return t||(t=this.build(e),this.cache.set(e,t)),t}build(e){let t=new Er,n=this.metal,r=(e,n,r,i)=>(e.position.set(n,r,i),e.castShadow=!0,t.add(e),e);if(e===`dagger`)r(new W(new G(.42,.03,.08),n),.15,0,0),r(new W(new ka(.04,.1,4),n),.41,0,0).rotateZ(-Math.PI/2),r(new W(new G(.04,.05,.2),n),-.08,0,0),r(new W(new K(.025,.025,.18,6),this.grip),-.19,0,0).rotateZ(Math.PI/2),r(new W(new Ia(.035,6,4),n),-.3,0,0);else if(e===`sword`)r(new W(new G(.85,.03,.1),n),.35,0,0),r(new W(new ka(.05,.14,4),n),.84,0,0).rotateZ(-Math.PI/2),r(new W(new G(.05,.06,.32),n),-.1,0,0),r(new W(new K(.03,.03,.26,6),this.grip),-.25,0,0).rotateZ(Math.PI/2),r(new W(new Ia(.045,6,4),n),-.4,0,0);else if(e===`mace`){r(new W(new K(.03,.035,.7,6),this.grip),-.05,0,0).rotateZ(Math.PI/2),r(new W(new Ma(.12,0),n),.36,0,0);for(let[e,t]of[[.13,0],[-.13,0],[0,.13],[0,-.13]])r(new W(new G(.14,.04,.04),n),.36,e,t);r(new W(new Ia(.04,6,4),n),-.42,0,0)}else if(e===`spear`)r(new W(new K(.025,.025,1.3,6),this.grip),-.1,0,0).rotateZ(Math.PI/2),r(new W(new ka(.06,.3,4),n),.7,0,0).rotateZ(-Math.PI/2),r(new W(new K(.035,.035,.08,6),n),.52,0,0).rotateZ(Math.PI/2);else if(e===`warhammer`)r(new W(new K(.032,.036,.9,6),this.grip),0,0,0).rotateZ(Math.PI/2),r(new W(new G(.2,.16,.34),n),.42,0,0),r(new W(new G(.22,.18,.06),n),.42,0,.19),r(new W(new ka(.06,.16,4),n),.42,0,-.24).rotateX(-Math.PI/2),r(new W(new K(.04,.04,.06,6),n),-.44,0,0).rotateZ(Math.PI/2);else if(e===`runeblade`){r(new W(new G(.95,.035,.12),n),.4,0,0),r(new W(new ka(.06,.16,4),n),.95,0,0).rotateZ(-Math.PI/2);for(let e=0;e<4;e++)r(new W(new G(.06,.04,.03),this.rune),.12+e*.18,0,0);r(new W(new G(.06,.07,.38),n),-.1,0,0),r(new W(new K(.03,.03,.28,6),this.grip),-.26,0,0).rotateZ(Math.PI/2),r(new W(new Ma(.05,0),this.rune),-.43,0,0)}else r(new W(new K(.035,.04,.95,6),this.grip),.05,0,0).rotateZ(Math.PI/2),r(new W(new G(.2,.05,.36),n),.42,0,.12),r(new W(new G(.06,.05,.12),n),.42,0,-.08);return t}dispose(){for(let e of this.cache.values())e.traverse(e=>e instanceof W?e.geometry.dispose():void 0);this.cache.clear(),this.metal.dispose(),this.grip.dispose(),this.rune.dispose()}},_f=[`human`,`dwarf`,`orc`,`elf`,`goblin`,`halfling`,`gnome`],vf=[`forge`,`finish`,`haste`,`luck`],yf=[`forge`,`anvil`,`quench`,`counter`];function bf(e){return e===`forge`||e===`anvil`||e===`quench`?e:null}var xf={forge:`forge`,anvil:`forge`,quench:`finish`},Sf=[`grumbler`,`perfectionist`,`cheerful`,`drunkard`,`quick`],Cf=[`common`,`rare`,`epic`],wf=e=>({look:Pd[e].look,nameSyllables:Pd[e].nameSyllables}),Tf={weaponBonus:{},inventionChance:0,flawChance:0},Ef={human:{id:`human`,role:`universal`,spawnWeight:3,skills:{forge:5,finish:5,haste:5,luck:5},wageMult:1,xpMult:1.5,...Tf,...wf(`human`)},dwarf:{id:`dwarf`,role:`apprentice`,spawnWeight:2,skills:{forge:7.5,finish:6,haste:4,luck:3},wageMult:1.25,xpMult:1,...Tf,...wf(`dwarf`)},orc:{id:`orc`,role:`hammerer`,spawnWeight:2,skills:{forge:6.5,finish:3,haste:7,luck:3},wageMult:1,xpMult:1,...Tf,weaponBonus:{axe:8,mace:8},...wf(`orc`)},elf:{id:`elf`,role:`polisher`,spawnWeight:1.5,skills:{forge:3.5,finish:8,haste:5,luck:6},wageMult:1.3,xpMult:1,...Tf,...wf(`elf`)},goblin:{id:`goblin`,role:`helper`,spawnWeight:2,skills:{forge:4,finish:3.5,haste:7,luck:7},wageMult:.55,xpMult:1,...Tf,flawChance:.12,look:{body:7035436,skin:9416778,width:.85,height:.66,feature:`ears`},nameSyllables:[`Snik`,`griz`,`Zib`,`bo`,`Nok`,`ket`,`Fiz`,`zle`,`Grub`,`bly`,`Kip`,`pa`]},halfling:{id:`halfling`,role:`trader`,spawnWeight:1.5,skills:{forge:3,finish:4.5,haste:6,luck:8},wageMult:.9,xpMult:1,...Tf,look:{body:9071146,skin:0xe6b994,width:.95,height:.68,feature:`none`},nameSyllables:[`Mer`,`ry`,`Pip`,`pin`,`Ro`,`sie`,`Bil`,`bo`,`Tam`,`sin`,`Lob`,`elia`]},gnome:{id:`gnome`,role:`mechanic`,spawnWeight:1.2,skills:{forge:5,finish:6,haste:8,luck:5},wageMult:1.15,xpMult:1,...Tf,inventionChance:.08,look:{body:8011658,skin:0xefc2a0,width:.9,height:.62,feature:`beard`},nameSyllables:[`Fen`,`wick`,`Tin`,`ker`,`Bim`,`ble`,`Gim`,`zo`,`Nim`,`bus`,`Pock`,`et`]}},Df={grumbler:{mood:-15,score:0,duration:1,variance:1,wageMult:1},perfectionist:{mood:0,score:5,duration:1.25,variance:.7,wageMult:1.1},cheerful:{mood:12,score:0,duration:1,variance:1,wageMult:1},drunkard:{mood:5,score:-2,duration:1,variance:2,wageMult:.8},quick:{mood:0,score:0,duration:.8,variance:1.1,wageMult:1.05}},Of={common:{weight:70,skillBonus:0,feeMult:1},rare:{weight:25,skillBonus:1.5,feeMult:1.8},epic:{weight:5,skillBonus:3,feeMult:3}},Q={skillMin:1,skillMax:10,skillSpread:1.5,traitChance:.6,variants:4,scoreBase:26,scorePerSkill:5.2,scorePerLevel:3,scoreVariance:7,inventionBonus:15,flawPenalty:22,moodScoreMin:.82,moodScoreMax:1.06,workBaseSec:5,hasteFactor:.05,counterBaseSec:2.5,tipPerLuck:.012,maxLevel:5,xpToLevel:[6,14,26,42],wagePerLevel:.15,baseWage:16,wagePerSkill:1.6,hireFeeDays:2.5,daySec:150,moodStart:70,moodBase:70,moodDriftPerSec:.25,unpaidMood:35,quitMood:20,candidates:3,tavernRefreshSec:240},kf=[{a:`dwarf`,b:`gnome`,mood:10,key:`synergy.dwarf_gnome`},{a:`orc`,b:`elf`,mood:-12,key:`synergy.orc_elf`},{a:`halfling`,b:`goblin`,mood:6,key:`synergy.halfling_goblin`}],Af=[1,2,4,4,4],jf={capSec:10800,mult:.35,minSec:60,rewardedMult:2,rateSmoothing:.3},Mf={speed:4.2,turnRate:14,radius:.36,arriveDist:.08,reach:2,bounds:{minX:-5.55,maxX:5.55,minZ:-4.05,maxZ:4.05},stationRadius:{forge:1.15,anvil:.62,quench:.66,grind:.72,assemble:1.05,enchant:.5},workerRadius:.32,customerRadius:.34,cameraFollow:.6,maxInput:1},Nf=class{crew;shop;forge;factory;sparks;figures=new Map;target=new V;look=new V;ray=new es;ndc=new On;sparkTimer=0;time=0;offs=[];constructor(e,t,n,r,i,a){this.crew=e,this.shop=t,this.forge=n,this.factory=r,this.sparks=i,this.offs.push(a.on(`crew:changed`,()=>this.sync())),this.sync()}sync(){let e=new Set(this.crew.workers.map(e=>e.id));for(let[t,n]of this.figures)e.has(t)||(this.forge.scene.remove(n.group),this.factory.release(n.group),this.figures.delete(t));for(let e of this.crew.workers){if(this.figures.has(e.id))continue;let t=this.factory.buildLook(Ef[e.race].look,e.variant);t.userData.workerId=e.id,this.spot(e,0,this.target),t.position.copy(this.target),this.forge.scene.add(t),this.figures.set(e.id,{group:t,phase:e.id*1.7,circle:{x:0,z:0,r:Mf.workerRadius}})}}update(e){this.time+=e;let t=0;for(let n of this.crew.workers){let r=this.figures.get(n.id);if(!r)continue;let i=n.post===null?t++:0;this.spot(n,i,this.target),this.place(r),this.animate(n,r,e)}}spot(e,t,n){let r=e.post;if(r===`counter`){n.set(ge.counter.x,0,ge.counter.z),this.look.set(se.spot.x,0,se.spot.z);return}let i=r?this.forge.stations.get(r):null;if(i){let e=ge.stationOffset[r===`forge`||r===`anvil`||r===`quench`?r:`anvil`];n.set(i.position.x+e.x,0,i.position.z+e.z),this.look.set(i.position.x,0,i.position.z);return}let a=ge.rest,o=a[t%a.length]??a[0];n.set(o.x,0,o.z),this.look.set(ge.restLook.x,0,ge.restLook.z)}place(e){let t=e.group;t.position.set(this.target.x,0,this.target.z),t.rotation.y=Math.atan2(this.look.x-t.position.x,this.look.z-t.position.z),e.circle.x=this.target.x,e.circle.z=this.target.z}collectObstacles(e){for(let t of this.figures.values())e.push(t.circle)}animate(e,t,n){let r=t.group;if(this.shop.craftStage===`auto`&&this.shop.autoWorker===e)r.rotation.x=-Math.max(0,Math.sin(this.time*ge.swingSpeed+t.phase))*ge.swingAmount,e.post===`anvil`&&this.anvilSparks(n);else{r.rotation.x=0;let n=1+Math.sin(this.time*ge.breatheSpeed+t.phase)*ge.breatheAmount;r.scale.y=Ef[e.race].look.height*n}}anvilSparks(e){if(this.sparkTimer-=e,this.sparkTimer>0)return;this.sparkTimer=ge.sparkEverySec;let t=this.forge.stations.get(`anvil`);t&&this.sparks.emit(ge.sparksPerHit,t.position.x,pe.anvil.y+.05,t.position.z)}pick(e,t,n){this.ndc.set(e,t),this.ray.setFromCamera(this.ndc,n);let r=[...this.figures.values()].map(e=>e.group),i=this.ray.intersectObjects(r,!0)[0]?.object??null;for(;i&&i.userData.workerId===void 0;)i=i.parent;return i?i.userData.workerId:null}dispose(){for(let e of this.offs)e();for(let e of this.figures.values())this.forge.scene.remove(e.group),this.factory.release(e.group);this.figures.clear()}};function Pf(e,t,n){let r=t.reduce((e,t)=>e+n(t),0),i=e.next()*r;for(let e of t)if(i-=n(e),i<0)return e;return t[t.length-1]}function Ff(e,t){let n=Pd[t].nameSyllables,r=e.int(jd.nameSyllablesMin,jd.nameSyllablesMax),i=``,a=``;for(let t=0;t<r;t++){let t=e.pick(n);t===a&&(t=n[(n.indexOf(t)+1)%n.length]??t),a=t,i+=t.toLowerCase()}return i.charAt(0).toUpperCase()+i.slice(1)}function If(e,t,n){if(n.weapons.length===0||n.materials.length===0)throw Error(`generateOrder: empty context`);let r=n.raceWeights,i=Pf(e,r?Nd.filter(e=>(r[e]??0)>0):Nd,e=>r?r[e]??0:Pd[e].spawnWeight),a=Pd[i],o=Pf(e,n.weapons,e=>a.weaponWeights[e]*(n.weaponDemand?.[e]??1)),s=Pf(e,n.materials,e=>(n.materials.indexOf(e)+1)**+a.materialTaste);return{id:t,customer:{race:i,name:Ff(e,i),lineIndex:e.int(1,a.lineCount),variant:e.int(0,3)},weapon:o,material:s,patienceSec:a.patienceSec*n.patienceMult,quenchTarget:e.range(k.targetMin,k.targetMax)}}var Lf=360167,Rf=ce.route,zf=Rf.slice(1).map((e,t)=>{let n=Rf[t]??e;return Math.hypot(e.x-n.x,e.z-n.z)}),Bf=zf.reduce((e,t)=>e+t,0);function Vf(e,t){let n=0,r=1/0,i=0;for(let a=0;a<zf.length;a++){let o=Rf[a],s=Rf[a+1],c=zf[a]??0;if(!o||!s||c===0)continue;let l=Math.max(0,Math.min(1,((e-o.x)*(s.x-o.x)+(t-o.z)*(s.z-o.z))/(c*c))),u=Math.hypot(o.x+(s.x-o.x)*l-e,o.z+(s.z-o.z)*l-t);u<r&&(r=u,n=i+l*c),i+=c}return n}var Hf=class{scene;factory;races;walkers=[];rng=new i(Lf);time=0;count=0;legs=!1;constructor(e,t,n){this.scene=e,this.factory=t,this.races=n}setProfile(e,t){if(e!==this.count||t!==this.legs){this.count=e,this.legs=t;for(let e of this.walkers.filter(e=>!e.leaving))this.remove(e);for(let n=0;n<e;n++){let r=this.factory.buildCustom(this.factory.raceLook(this.pickRace()),this.rng.int(0,3),{rig:t?`legs`:`static`}),i=(n+this.rng.next()*.6)/Math.max(1,e)*Bf;this.add(r,i,this.rng.chance(.5)?1:-1,!1)}}}adopt(e){this.add(e,Vf(e.position.x,e.position.z),-1,!0)}update(e){this.time+=e;for(let t=this.walkers.length-1;t>=0;t--){let n=this.walkers[t];if(n){if(n.d+=n.dir*n.speed*e,n.d<=0||n.d>=Bf){if(n.leaving){this.remove(n);continue}n.d=Math.max(0,Math.min(Bf,n.d)),n.dir=n.dir===1?-1:1}this.place(n)}}}get size(){return this.walkers.length}dispose(){for(let e of[...this.walkers])this.remove(e)}add(e,t,n,r){let i={g:e,d:t,dir:n,speed:this.rng.range(ce.speedMin,ce.speedMax),phase:this.rng.next()*Math.PI*2,leaving:r};this.walkers.push(i),e.traverse(e=>e.castShadow=!1),e.parent||this.scene.add(e),this.place(i)}remove(e){let t=this.walkers.indexOf(e);t>=0&&this.walkers.splice(t,1),this.scene.remove(e.g),this.factory.release(e.g)}place(e){let t=e.d,n=0;for(;n<zf.length-1&&t>(zf[n]??0);)t-=zf[n++]??0;let r=Rf[n],i=Rf[n+1],a=zf[n]??1;if(!r||!i)return;let o=(i.x-r.x)/a,s=(i.z-r.z)/a,c=Math.min(a,Math.max(0,t)),l=ce.laneOffset,u=o*e.dir,d=s*e.dir,f=e.g;f.position.set(r.x+o*c-d*l,0,r.z+s*c+u*l),f.rotation.y=Math.atan2(u,d);let p=this.time*Id.walkCycle*(e.speed/ce.speedMax)+e.phase,m=Jd(f);m?.legL&&Yd(m,p,1),f.position.y=Math.abs(Math.sin(p))*ce.bobHeight}pickRace(){let e=Nd.filter(e=>(this.races[e]??0)>0),t=e.reduce((e,t)=>e+(this.races[t]??0),0),n=this.rng.next()*t;for(let t of e)if(n-=this.races[t]??0,n<=0)return t;return e[0]??`human`}},Uf=[`village`,`mountain`,`forest`,`orcCamp`],Wf=`village`,Gf={village:{id:`village`,openCost:0,repRequired:0,customers:{human:3,dwarf:2,orc:2},specialty:{},specialtyDemand:1,ingotCostMult:1,customerDelayMult:1,patienceMult:1,tavern:{},map:{x:30,y:66}},mountain:{id:`mountain`,openCost:600,repRequired:120,customers:{dwarf:5,human:1.5,orc:1},specialty:{axe:.3,mace:.3},specialtyDemand:1.6,ingotCostMult:.7,customerDelayMult:1,patienceMult:1.1,tavern:{dwarf:3,gnome:2.5},map:{x:22,y:24}},forest:{id:`forest`,openCost:1800,repRequired:220,customers:{elf:5,human:2},specialty:{dagger:.3,sword:.3,spear:.3},specialtyDemand:1.6,ingotCostMult:1,customerDelayMult:1,patienceMult:1,tavern:{elf:3,halfling:2.5},map:{x:70,y:30}},orcCamp:{id:`orcCamp`,openCost:12e3,repRequired:1e3,customers:{orc:5,human:1,dwarf:.5},specialty:{axe:.2,mace:.35},specialtyDemand:1.6,ingotCostMult:1,customerDelayMult:.35,patienceMult:.9,tavern:{orc:3,goblin:3},map:{x:76,y:72}}},Kf={fadeSec:.35},qf=class{x;z;heading=0;speed=0;locked=!1;goal=null;constructor(e,t){this.x=e,this.z=t}get hasGoal(){return this.goal!==null}moveTo(e,t){this.goal={x:e,z:t}}stop(){this.goal=null}distanceTo(e,t){return Math.hypot(this.x-e,this.z-t)}face(e,t){this.heading=Math.atan2(e-this.x,t-this.z)}update(e,t,n,r){let i=this.x,a=this.z,o=0,s=0,c=Math.hypot(t,n);if(this.locked)this.goal=null;else if(c>.01){this.goal=null;let e=Math.min(Mf.maxInput,c)/c;o=t*e,s=n*e}else if(this.goal){let t=this.goal.x-this.x,n=this.goal.z-this.z,r=Math.hypot(t,n),i=Mf.speed*e;r<=Math.max(Mf.arriveDist,i)?(this.x=this.goal.x,this.z=this.goal.z,this.goal=null):(o=t/r,s=n/r)}(o!==0||s!==0)&&(this.x+=o*Mf.speed*e,this.z+=s*Mf.speed*e,this.turnTowards(Math.atan2(o,s),e)),this.resolve(r);let l=Math.hypot(this.x-i,this.z-a);this.speed=e>0?l/e:0,this.goal&&(o!==0||s!==0)&&l<Mf.speed*e*.1&&(this.goal=null)}turnTowards(e,t){let n=e-this.heading;n=Math.atan2(Math.sin(n),Math.cos(n)),this.heading+=n*(1-Math.exp(-Mf.turnRate*t))}resolve(e){let t=Mf.radius;for(let n of e.circles){let e=this.x-n.x,r=this.z-n.z,i=n.r+t,a=Math.hypot(e,r);a>=i||(a<1e-6?this.z=n.z+i:(this.x=n.x+e/a*i,this.z=n.z+r/a*i))}for(let n of e.rects){let e=Math.max(n.minX,Math.min(this.x,n.maxX)),r=Math.max(n.minZ,Math.min(this.z,n.maxZ)),i=this.x-e,a=this.z-r,o=Math.hypot(i,a);if(!(o>=t)){if(o<1e-6){let e=[this.x-n.minX,n.maxX-this.x,this.z-n.minZ,n.maxZ-this.z],r=e.indexOf(Math.min(...e));r===0?this.x=n.minX-t:r===1?this.x=n.maxX+t:this.z=r===2?n.minZ-t:n.maxZ+t}else this.x=e+i/o*t,this.z=r+a/o*t}}let n=Mf.bounds;this.x=Math.max(n.minX,Math.min(n.maxX,this.x)),this.z=Math.max(n.minZ,Math.min(n.maxZ,this.z))}},Jf=ne.map(e=>({x:e.x,z:e.z,r:Mf.stationRadius[e.id]})),Yf={minX:ae.x-ae.width/2,maxX:ae.x+ae.width/2,minZ:ae.z-ae.depth/2,maxZ:ae.z+ae.depth/2};function Xf(e){let t=ne.find(t=>t.id===e);return t?{x:t.x,z:t.z}:null}var Zf=class{shop;avatar=new qf(le.home.x,le.home.z);obstacles={circles:[],rects:[Yf]};off;constructor(e,t){this.shop=e,e.canStart=e=>this.near(e),this.off=t.on(`station:far`,({station:e})=>this.goTo(e))}near(e){let t=Xf(e);return!t||this.avatar.distanceTo(t.x,t.z)<=Mf.reach}goTo(e){let t=Xf(e);if(!t)return;let n=le.approach[e];this.avatar.moveTo(t.x+n.x,t.z+n.z)}get pendingStation(){let e=this.shop;return e.phase===`crafting`&&e.craftStage===`ready`?e.currentStation:null}get busy(){return this.shop.phase===`crafting`&&this.shop.craftStage===`playing`}update(e,t,n,r){let i=-Math.sin(n),a=-Math.cos(n),o=-a,s=i,c=o*t.x+i*t.y,l=s*t.x+a*t.y,u=this.avatar;u.locked=this.busy;let d=this.obstacles.circles;d.length=0;for(let e of Jf)d.push(e);for(let e of r)d.push(e);u.update(e,c,l,this.obstacles);let f=this.shop.currentStation;if(u.locked&&f){let e=Xf(f);e&&u.face(e.x,e.z)}}dispose(){this.off(),this.shop.canStart=()=>!0}},Qf=.8,$f=se.points.slice(1).map((e,t)=>{let n=se.points[t]??e;return Math.hypot(e.x-n.x,e.z-n.z)}),ep=$f.reduce((e,t)=>e+t,0),tp=$f.slice(0,se.streetIndex).reduce((e,t)=>e+t,0);function np(e,t,n){let r=Math.max(0,t);for(let t=0;t<$f.length;t++){let i=$f[t]??0,a=e[t],o=e[t+1];if(!a||!o)break;if(r<=i||t===$f.length-1){let e=i>0?Math.min(1,r/i):1;return n.x=a.x+(o.x-a.x)*e,n.z=a.z+(o.z-a.z)*e,n.dx=(o.x-a.x)/(i||1),n.dz=(o.z-a.z)/(i||1),n}r-=i}return n}var rp=.9,ip=.6,ap=class{shop;forge;rig;player;customers=new $d;weapons=new gf;sparks;confetti;rankVolleys=0;rankTimer=0;doneTier=null;workers;crowd;walkPos={x:0,z:0,dx:0,dz:1};customer=null;departing=[];weapon=null;smith;marker;questMark=new W(new Na(_e.radius),new Ja({color:_e.color,emissive:_e.emissive,metalness:.3,roughness:.35,flatShading:!0}));customerCircle={x:0,z:0,r:Mf.customerRadius};walkPhase=0;ray=new es;ndc=new On;floor=new Ni(new V(0,1,0),0);hit=new V;color=new U;swing=0;dipT=0;spin=0;time=0;offs=[];constructor(e,t,n,r,i,a,o,s,c){this.shop=e,this.forge=t,this.rig=n,this.player=o,this.sparks=new cf(i),t.scene.add(this.sparks.object),this.confetti=new cf(i,lf),t.scene.add(this.confetti.object),this.crowd=new Hf(t.scene,this.customers,Gf[e.id].customers),this.applyQuality(c),this.smith=this.customers.buildCustom(Fd,0,{rig:`full`,apron:Fd.apron,hair:Fd.hair,hammer:!0}),this.smith.name=`smith`,t.scene.add(this.smith),this.marker=new W(new Fa(ue.inner,ue.outer,ue.segments),new Vi({color:ue.color,transparent:!0,opacity:ue.opacity,depthWrite:!1})),this.marker.rotation.x=-Math.PI/2,this.marker.visible=!1,t.scene.add(this.marker),this.questMark.visible=!1,t.scene.add(this.questMark),this.workers=new Nf(a,e,t,this.customers,this.sparks,r),this.offs.push(r.on(`customer:arrived`,({order:e})=>{this.removeCustomer(),this.customer=this.customers.build(e.customer.race,e.customer.variant),this.forge.scene.add(this.customer),this.questMark.visible=!!e.quest}),r.on(`order:accepted`,({order:e})=>{this.removeWeapon(),this.weapons.setMaterial(e.material),this.weapon=this.weapons.get(e.weapon),this.forge.scene.add(this.weapon),this.dipT=0}),r.on(`minigame:feedback`,e=>{if(e.type!==`strike`)return;this.swing=le.strikeSwingSec;let t=this.forge.stations.get(`anvil`);if(t){let n=pe.anvil;this.sparks.emit(me.perStrike[e.grade],t.position.x+(e.pos-.5)*.6,n.y+.05,t.position.z)}this.rig.shake(fe.shakeStrength[e.grade])}),r.on(`customer:left`,({served:e})=>{this.depart(e),e&&this.doneTier&&this.celebrateOrder(this.doneTier),this.doneTier=null}),r.on(`order:completed`,({result:e})=>{this.doneTier=e.tier}),s.on(`rank:up`,()=>{this.rankVolleys=df.volleys,this.rankTimer=0}))}update(e){this.time+=e,this.updateCustomer(),this.updateDeparting(e),this.updateQuestMark(e),this.updateSmith(e),this.updateMarker(),this.updateWeapon(e),this.updateCamera(),this.workers.update(e),this.crowd.update(e),this.sparks.update(e),this.updateRankVolleys(e),this.confetti.update(e)}applyQuality(e){this.sparks.scale=e.burstScale,this.confetti.scale=e.burstScale,this.crowd.setProfile(e.passersby,e.passerbyLegs)}celebrateOrder(e){let t=uf,n=t.perTier[e];if(n<=0)return;let r=Math.round(n*t.goldShare);this.confetti.emit(r,ae.x,t.y,ae.z,lf.color),this.confetti.emit(n-r,ae.x,t.y,ae.z,t.tierColor[e]);let i=t.shake[e];i&&this.rig.shake(i)}updateRankVolleys(e){if(this.rankVolleys<=0||(this.rankTimer-=e,this.rankTimer>0))return;let t=df,n=t.colors[this.rankVolleys%t.colors.length]??lf.color,r=this.smith.position;this.confetti.emit(t.perVolley,r.x,r.y+t.y,r.z,n),this.rankVolleys===t.volleys&&this.rig.shake(t.shake),this.rankVolleys--,this.rankTimer=t.volleyGapSec}pickWorker(e,t,n){return this.workers.pick(e,t,n)}pickFloor(e,t,n){this.ndc.set(e,t),this.ray.setFromCamera(this.ndc,n);let r=this.ray.ray.intersectPlane(this.floor,this.hit);return r?{x:r.x,z:r.z}:null}collectObstacles(e){e.length=0,this.workers.collectObstacles(e),this.customer&&(this.customerCircle.x=this.customer.position.x,this.customerCircle.z=this.customer.position.z,e.push(this.customerCircle))}updateQuestMark(e){let t=this.customer,n=this.questMark;!t||!this.shop.order?.quest?n.visible=!1:(n.visible=!0,n.position.set(t.position.x,t.position.y+_e.y+Math.sin(this.time*_e.bobSpeed)*_e.bobAmount,t.position.z),n.rotation.y+=e*_e.spinSpeed,n.scale.y=1.5)}updateCustomer(){let e=this.customer,t=this.shop;if(!e)return;let n=t.phase===`arriving`,r=n?Math.min(1,t.phaseTime/jd.walkInSec)*ep:ep;this.placeOnPath(e,r,n,1,0)}depart(e){let t=this.customer;this.customer=null,this.questMark.visible=!1;let n=e?this.weapon:null;e?this.weapon=null:this.removeWeapon(),t&&this.departing.push({g:t,t:0,weapon:n})}updateDeparting(e){for(let t=this.departing.length-1;t>=0;t--){let n=this.departing[t];if(!n)continue;n.t+=e;let r=Math.min(1,n.t/jd.walkOutSec),i=ep-r*(ep-tp),a=se.passOffset*Math.min(1,r/se.passOffsetRamp);this.placeOnPath(n.g,i,!0,-1,a);let o=n.weapon===this.weapon?null:n.weapon;o&&(o.position.set(n.g.position.x+pe.carried.side,pe.carried.y,n.g.position.z),this.spin+=e*pe.display.spinSpeed,o.rotation.set(.3,this.spin,0)),r<1||(o&&this.forge.scene.remove(o),this.crowd.adopt(n.g),this.departing.splice(t,1))}}placeOnPath(e,t,n,r,i){let a=np(se.points,t,this.walkPos);e.position.set(a.x-a.dz*i*r,0,a.z+a.dx*i*r),n?(e.position.y=Math.abs(Math.sin(this.time*se.bobSpeed))*se.bobHeight,e.rotation.y=Math.atan2(a.dx*r,a.dz*r)):e.rotation.y=se.faceY;let o=Jd(e);o&&Yd(o,this.time*Id.walkCycle,+!!n)}updateSmith(e){let t=this.player.avatar,n=this.smith,r=Jd(n),i=Math.min(1,t.speed/Mf.speed);if(this.walkPhase+=e*Id.walkCycle*i,n.position.set(t.x,Math.abs(Math.sin(this.walkPhase))*Id.bob*i,t.z),n.rotation.y=t.heading,r&&Yd(r,this.walkPhase,i),this.swing=Math.max(0,this.swing-e),r?.armR&&this.swing>0){let e=this.swing/le.strikeSwingSec;r.armR.rotation.x=-Math.sin(e*Math.PI)*Id.hammerRaise}else r?.armR&&this.player.busy&&(r.armR.rotation.x=-.6)}updateMarker(){let e=this.player.pendingStation,t=e?Xf(e):null,n=t!==null&&e!==null&&!this.player.near(e);if(this.marker.visible=n,!n||!t||!e)return;let r=le.approach[e],i=1+Math.sin(this.time*ue.pulseSpeed)*ue.pulseAmount;this.marker.position.set(t.x+r.x,ue.y,t.z+r.z),this.marker.scale.set(i,i,i)}updateWeapon(e){let t=this.weapon,n=this.shop;if(!t)return;let r=0,i=n.currentStation,a=i?this.forge.stations.get(i):null;if(n.phase===`crafting`&&a&&(i===`forge`||i===`anvil`||i===`quench`)){let o=pe[i];t.position.set(a.position.x+o.x,o.y,a.position.z+o.z),t.rotation.set(0,0,0);let s=n.minigame,c=n.craftStage===`auto`;if(i===`forge`)r=s instanceof ee?s.temp:c?n.autoProgress*rp:0;else if(i===`anvil`)r=Qf;else if(c&&i===`quench`){let i=n.autoProgress>=ip;r=i?0:Qf,i&&(this.dipT=Math.min(1,this.dipT+e*4)),t.rotation.z=-Math.PI/2,t.position.y-=this.dipT*pe.quenchDipDepth}else s instanceof Md?(r=s.dipped?0:s.temp,s.dipped&&(this.dipT=Math.min(1,this.dipT+e*4)),t.rotation.z=-Math.PI/2,t.position.y-=this.dipT*pe.quenchDipDepth):r=n.craftStage===`scored`||n.craftStage===`moving`?0:1;i!==`quench`&&(this.dipT=0)}else n.phase===`result`&&(this.spin+=e*pe.display.spinSpeed,t.position.set(ae.x,pe.display.y,ae.z),t.rotation.set(.3,this.spin,0));let o=this.weapons.metalMaterial;rf(r,this.color),o.emissive.copy(this.color),o.emissiveIntensity=r*2.2}updateCamera(){let e=this.shop,t=e.phase===`crafting`&&(e.craftStage===`playing`||e.craftStage===`scored`&&e.minigame!==null)?e.currentStation:null,n=t?this.forge.stations.get(t):null;n?this.rig.focus(n.position.x,fe.targetOffset.y,n.position.z+fe.targetOffset.z):this.rig.clearFocus()}removeCustomer(){this.customer&&(this.forge.scene.remove(this.customer),this.customers.release(this.customer),this.customer=null,this.removeWeapon())}removeWeapon(){this.weapon&&this.forge.scene.remove(this.weapon),this.weapon=null}dispose(){for(let e of this.offs)e();this.removeCustomer();for(let e of this.departing)this.forge.scene.remove(e.g),e.weapon&&this.forge.scene.remove(e.weapon),this.customers.release(e.g);this.departing.length=0,this.forge.scene.remove(this.smith,this.marker,this.questMark,this.sparks.object,this.confetti.object),this.questMark.geometry.dispose(),this.questMark.material.dispose(),this.customers.release(this.smith),this.marker.geometry.dispose(),this.marker.material.dispose(),this.workers.dispose(),this.crowd.dispose(),this.customers.dispose(),this.weapons.dispose(),this.sparks.dispose(),this.confetti.dispose()}},op={gold:30,stock:{copper:4,bronze:2}},sp=[`dagger`,`sword`,`axe`,`mace`,`spear`,`warhammer`,`runeblade`],cp={dagger:{id:`dagger`,basePrice:14,hammerBeats:3,heatZoneWidth:.26,recipeCost:0,repRequired:0,prestigeRequired:0},sword:{id:`sword`,basePrice:22,hammerBeats:4,heatZoneWidth:.22,recipeCost:0,repRequired:0,prestigeRequired:0},axe:{id:`axe`,basePrice:28,hammerBeats:5,heatZoneWidth:.2,recipeCost:150,repRequired:30,prestigeRequired:0},mace:{id:`mace`,basePrice:34,hammerBeats:6,heatZoneWidth:.19,recipeCost:700,repRequired:120,prestigeRequired:0},spear:{id:`spear`,basePrice:42,hammerBeats:6,heatZoneWidth:.17,recipeCost:1800,repRequired:300,prestigeRequired:0},warhammer:{id:`warhammer`,basePrice:56,hammerBeats:7,heatZoneWidth:.16,recipeCost:1200,repRequired:120,prestigeRequired:1},runeblade:{id:`runeblade`,basePrice:72,hammerBeats:8,heatZoneWidth:.15,recipeCost:2600,repRequired:300,prestigeRequired:2}},lp=sp.filter(e=>cp[e].recipeCost===0),up=[`forge`,`anvil`,`quench`,`counter`],dp={patiencePerLevel:0,tipPerLevel:0},fp=8,pp=5,mp=[0,0,30,120,300,600,1e3,1500],hp={forge:{id:`forge`,baseCost:60,costGrowth:2.2,maxLevel:fp,qualityPerLevel:1,easePerLevel:.07,...dp,easeMaxLevel:pp,repRequired:mp},anvil:{id:`anvil`,baseCost:75,costGrowth:2.2,maxLevel:fp,qualityPerLevel:1,easePerLevel:.08,...dp,easeMaxLevel:pp,repRequired:mp},quench:{id:`quench`,baseCost:50,costGrowth:2.2,maxLevel:fp,qualityPerLevel:1,easePerLevel:.08,...dp,easeMaxLevel:pp,repRequired:mp},counter:{id:`counter`,baseCost:70,costGrowth:2.2,maxLevel:fp,qualityPerLevel:0,easePerLevel:0,easeMaxLevel:0,patiencePerLevel:.1,tipPerLevel:.05,repRequired:[0,15,60,150,300,600,1e3,1500]}};function gp(e,t){let n=hp[e];return Math.round(n.baseCost*n.costGrowth**+t)}var _p=(e,t)=>e.traits.reduce((e,n)=>e+Df[n][t],0),vp=(e,t)=>e.traits.reduce((e,n)=>e*Df[n][t],1);function yp(e){let t=e.skills,n=t.forge+t.finish+t.haste+t.luck,r=Q.baseWage+Q.wagePerSkill*(n/4),i=1+Q.wagePerLevel*(e.level-1);return Math.round(r*Ef[e.race].wageMult*vp(e,`wageMult`)*i)}function bp(e){return Math.round(yp(e)*Q.hireFeeDays*Of[e.rarity].feeMult)}function xp(e){return Q.moodBase+_p(e,`mood`)}function Sp(e){let t=Math.max(0,Math.min(100,e))/100;return Q.moodScoreMin+(Q.moodScoreMax-Q.moodScoreMin)*t}function Cp(e,t,n){let r=Ef[e.race],i=e.skills[xf[t]],a=Q.scoreBase+Q.scorePerSkill*i+Q.scorePerLevel*(e.level-1)+_p(e,`score`)+(n?r.weaponBonus[n]??0:0);return Math.max(0,Math.min(100,a*Sp(e.mood)))}function wp(e,t,n,r){let i=Ef[e.race],a=Cp(e,t,n),o=Q.scoreVariance*vp(e,`variance`);a+=r.range(-o,o);let s=null;return i.inventionChance>0&&r.chance(i.inventionChance)?(a+=Q.inventionBonus,s=`invention`):i.flawChance>0&&r.chance(i.flawChance)&&(a-=Q.flawPenalty,s=`flaw`),{score:Math.round(Math.max(0,Math.min(100,a))),event:s}}function Tp(e){return Math.max(.5,1-Q.hasteFactor*(e.skills.haste-5))*vp(e,`duration`)}function Ep(e){return Q.workBaseSec*Tp(e)}function Dp(e){return Q.counterBaseSec*Tp(e)}function Op(e){return Q.tipPerLuck*e.skills.luck*Sp(e.mood)}function kp(e){return e.level>=Q.maxLevel?null:Q.xpToLevel[e.level-1]??null}function Ap(e,t){let n=kp(e);return n===null||(e.xp+=t*Ef[e.race].xpMult,e.xp<n)?!1:(e.xp-=n,e.level++,!0)}function jp(e,t){let n=Ef[t].nameSyllables,r=e.int(jd.nameSyllablesMin,jd.nameSyllablesMax),i=``,a=``;for(let t=0;t<r;t++){let t=e.pick(n);t===a&&(t=n[(n.indexOf(t)+1)%n.length]??t),a=t,i+=t.toLowerCase()}return i.charAt(0).toUpperCase()+i.slice(1)}function Mp(e,t,n={}){let r=Pf(e,_f,e=>Ef[e].spawnWeight*(n[e]??1)),i=Pf(e,Cf,e=>Of[e].weight),a=Ef[r].skills,o=Of[i].skillBonus,s={};for(let t of vf){let n=a[t]+o+e.range(-Q.skillSpread,Q.skillSpread);s[t]=Math.round(Math.max(Q.skillMin,Math.min(Q.skillMax,n)))}return{id:t,name:jp(e,r),race:r,skills:s,level:1,xp:0,mood:Q.moodStart,traits:e.chance(Q.traitChance)?[e.pick(Sf)]:[],rarity:i,variant:e.int(0,Q.variants-1),post:null,gloom:0}}function Np(){return{workers:[],candidates:[],nextId:1,tavernSec:Q.tavernRefreshSec,daySec:0,unpaid:0,autoRate:0}}var Pp=2,Fp=class{state;wallet;rep;bus;rng;tavernMult;constructor(e,t,n,r,i,a={}){this.state=e,this.wallet=t,this.rep=n,this.bus=r,this.rng=i,this.tavernMult=a,e.candidates.length===0&&this.refreshCandidates()}get workers(){return this.state.workers}get candidates(){return this.state.candidates}get slots(){return Af[this.rep.rank]??Af[Af.length-1]??0}get dayWages(){return this.state.workers.reduce((e,t)=>e+yp(t),0)}get fullyAutomated(){return yf.every(e=>this.at(e)!==null)}at(e){return this.state.workers.find(t=>t.post===e)??null}byId(e){return this.state.workers.find(t=>t.id===e)??null}hireBlock(e){return this.state.workers.length>=this.slots?`slots`:this.wallet.gold<bp(e)?`gold`:null}hire(e){let t=this.state.candidates,n=t.findIndex(t=>t.id===e),r=t[n];if(!r||this.hireBlock(r)!==null||!this.wallet.spend(bp(r)))return!1;t.splice(n,1),this.state.workers.push(r);let i=yf.find(e=>this.at(e)===null);return i&&(r.post=i),this.bus.emit(`worker:hired`,{worker:r}),this.changed(),!0}fire(e){let t=this.byId(e);return t?(this.remove(t),this.bus.emit(`worker:fired`,{worker:t}),!0):!1}assign(e,t){let n=this.byId(e);if(!n||n.post===t)return;let r=t?this.at(t):null;r&&(r.post=n.post),n.post=t,this.changed()}refreshCandidates(){let e=this.state;e.candidates=Array.from({length:Q.candidates},()=>Mp(this.rng,e.nextId++,this.tavernMult)),e.tavernSec=Q.tavernRefreshSec,this.bus.emit(`tavern:refreshed`,{})}moodTarget(e){let t=xp(e)-this.state.unpaid*Q.unpaidMood;for(let n of kf){let r=e.race===n.a?n.b:e.race===n.b?n.a:null;r&&this.state.workers.some(t=>t!==e&&t.race===r)&&(t+=n.mood)}return Math.max(0,Math.min(100,t))}activeSynergies(){let e=e=>this.state.workers.some(t=>t.race===e);return kf.filter(t=>e(t.a)&&e(t.b))}update(e){let t=this.state;t.tavernSec-=e,t.tavernSec<=0&&this.refreshCandidates(),this.updateMood(e),t.workers.length===0?t.daySec=0:(t.daySec+=e,t.daySec>=Q.daySec&&(t.daySec-=Q.daySec,this.payday()))}worked(e){Ap(e,1)&&this.bus.emit(`worker:levelup`,{worker:e})}nudgeMood(e){for(let t of this.state.workers)t.mood=Math.max(0,Math.min(100,t.mood+e))}recordAutoRate(e){let t=this.state;t.autoRate=t.autoRate===0?e:t.autoRate+(e-t.autoRate)*jf.rateSmoothing}payday(){let e=this.dayWages,t=this.wallet.spend(e),n=this.state;n.unpaid=t?Math.max(0,n.unpaid-1):Math.min(Pp,n.unpaid+1),this.bus.emit(`crew:payday`,{total:e,paid:t})}updateMood(e){let t=Q.moodDriftPerSec*e;for(let n of[...this.state.workers]){let r=this.moodTarget(n),i=r-n.mood;n.mood=Math.abs(i)<=t?r:n.mood+Math.sign(i)*t,n.gloom=n.mood<Q.quitMood?n.gloom+e/Q.daySec:0,n.gloom>=1&&(this.remove(n),this.bus.emit(`worker:quit`,{worker:n}))}}remove(e){let t=this.state.workers;t.splice(t.indexOf(e),1),this.changed()}changed(){this.bus.emit(`crew:changed`,{})}};function Ip(){return Object.fromEntries(up.map(e=>[e,0]))}function Lp(){return{upgrades:Ip(),crew:Np(),orders:0,earned:0}}function Rp(){return{active:Wf,list:{[Wf]:Lp()}}}function zp(e){return Uf.filter(t=>e.list[t]!==void 0)}var Bp={sides:20,critSuccess:20,critFail:1,firstEventSec:300,intervalMinSec:240,intervalMaxSec:420,rerollGems:1,rankGoldScale:.5,lossCap:120,rollAnimSec:1.2,maxModifier:8},Vp={perRank:1,mightWorkersMax:2,skillDivisor:3,clerkBonus:2},Hp=[`robbery`,`envoy`,`fair`,`merchant`,`bard`,`dragon`],Up={robbery:{id:`robbery`,weight:3,minRank:0,choices:[{id:`chase`,stat:`might`,dc:12,outcomes:{crit:{gold:40,rep:2},success:{rep:1},fail:{lossPct:.1},fumble:{lossPct:.15,mood:-10}}},{id:`bargain`,stat:`charm`,dc:14,outcomes:{crit:{gold:25},success:{lossPct:.03},fail:{lossPct:.1},fumble:{lossPct:.12}}},{id:`ignore`,stat:null,dc:0,outcomes:{success:{lossPct:.08}}}]},envoy:{id:`envoy`,weight:2,minRank:1,choices:[{id:`show`,stat:`craft`,dc:13,outcomes:{crit:{gems:2,rep:5},success:{gold:30,rep:3},fail:{rep:-1},fumble:{rep:-3}}},{id:`flatter`,stat:`charm`,dc:15,outcomes:{crit:{gems:1,rep:4},success:{rep:2},fail:{},fumble:{rep:-2}}}]},fair:{id:`fair`,weight:3,minRank:0,choices:[{id:`stall`,stat:`charm`,dc:11,outcomes:{crit:{gold:60},success:{gold:30},fail:{gold:-10},fumble:{gold:-20}}},{id:`contest`,stat:`craft`,dc:14,outcomes:{crit:{gems:2,rep:3},success:{gold:20,rep:2},fail:{},fumble:{rep:-2}}},{id:`skip`,stat:null,dc:0,outcomes:{success:{}}}]},merchant:{id:`merchant`,weight:2,minRank:0,choices:[{id:`haggle`,stat:`luck`,dc:10,outcomes:{crit:{ingots:3},success:{ingots:2},fail:{gold:-15},fumble:{gold:-30}}},{id:`pass`,stat:null,dc:0,outcomes:{success:{}}}]},bard:{id:`bard`,weight:2,minRank:0,choices:[{id:`listen`,stat:`luck`,dc:8,outcomes:{crit:{rep:3,gems:1},success:{rep:1,mood:10},fail:{},fumble:{rep:-1}}},{id:`decline`,stat:null,dc:0,outcomes:{success:{}}}]},dragon:{id:`dragon`,weight:1,minRank:3,choices:[{id:`accept`,stat:`craft`,dc:16,outcomes:{crit:{gold:200,rep:10,gems:5},success:{gold:150,rep:5},fail:{rep:-2},fumble:{lossPct:.1}}},{id:`decline`,stat:null,dc:0,outcomes:{success:{}}}]}},Wp=[.85,1,1.2],Gp=[`Escape`,`KeyP`];function Kp(e,t){return{version:7,savedAt:e,rngState:t>>>0,settings:{musicOn:!0,sfxOn:!0,language:null,cameraShake:!0,uiScale:1},wallet:{gold:op.gold,gems:0},reputation:0,stock:{...op.stock},recipes:[...lp],shops:Rp(),stats:qp(),events:{nextSec:Bp.firstEventSec},quests:{done:[],sinceSpecial:0},achievements:[],prestige:{count:0,embers:0,runEarned:0},tutorial:{step:0,done:!1}}}function qp(){return{ordersCompleted:0,totalGoldEarned:0,bestScore:0,legendaries:0,fines:0,masterworks:0,eventsResolved:0,natural20s:0,natural1s:0}}function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!==void 0&&r.setAttribute(e,n);return r.append(...n),r}var Jp=class{node=$(`pre`,{class:`debug-overlay`});acc=0;frames=0;constructor(e){e.append(this.node)}update(e,t){if(this.acc+=e,this.frames++,this.acc<.5)return;let n=this.frames/this.acc;this.acc=0,this.frames=0,this.node.textContent=`fps ${n.toFixed(0)}\ncalls ${t.calls}\ntris ${t.triangles}\nq ${t.quality}`}},Yp={common:1,good:1,fine:2,masterwork:3,legendary:4},Xp={decline:1,timeout:2},Zp=[{id:`novice`,minRep:0},{id:`apprentice`,minRep:30},{id:`smith`,minRep:120},{id:`master`,minRep:300},{id:`grandmaster`,minRep:1800}],Qp=.06;function $p(e){let t=0;return Zp.forEach((n,r)=>{e>=n.minRep&&(t=r)}),t}function em(e){return(Zp[$p(e)]??Zp[0]).id}function tm(e){return Zp[$p(e)+1]?.minRep??null}var nm=class{goldValue=$(`span`,{class:`hud__value`},`0`);repValue=$(`span`,{class:`hud__rep-num`,id:`hud-rep`},`0`);repItem;gemsValue=$(`span`,{class:`hud__value`,id:`hud-gems`},`0`);rankName=$(`span`,{class:`hud__rank`});repFill=$(`div`,{class:`hud__rep-fill`});root;workshop;map;shopName=$(`div`,{class:`hud__shop`,id:`hud-shop`});lastGold=-1;lastRep=-1;constructor(e,t,n,r,i){let a=rm(`workshop-button`,`⚒`,L(`hud.workshop`),t),o=rm(`crew-button`,`👥`,L(`hud.crew`),n),s=rm(`map-button`,`🗺`,L(`hud.map`),r),c=rm(`journal-button`,`📖`,L(`hud.journal`),i);c.classList.add(`hud__journal`),this.map=s,this.workshop=a,this.root=$(`div`,{class:`hud`},$(`div`,{class:`hud__item`,"aria-label":L(`hud.gold`)},$(`span`,{class:`hud__icon hud__icon--gold`}),this.goldValue),this.repItem=$(`div`,{class:`hud__item hud__item--rep`},$(`span`,{class:`hud__icon hud__icon--rep`}),$(`div`,{class:`hud__rep`},$(`div`,{class:`hud__rep-head`},$(`span`,{class:`hud__rep-label`},L(`hud.reputation`)),this.rankName),$(`div`,{class:`hud__rep-bar`},this.repFill,this.repValue))),$(`div`,{class:`hud__item`,"aria-label":L(`hud.gems`)},$(`span`,{class:`hud__icon hud__icon--gems`}),this.gemsValue),$(`div`,{class:`hud__actions`},a,o,s,c),this.shopName),e.append(this.root)}setGold(e){e!==this.lastGold&&(this.lastGold=e,this.goldValue.textContent=String(Math.floor(e)))}setGems(e){this.gemsValue.textContent=String(e)}setReputation(e){if(e===this.lastRep)return;let t=this.lastRep>=0&&e>this.lastRep;this.lastRep=e;let n=em(e);this.rankName.textContent=R(`rank.${n}`);let r=tm(e),i=[...Zp].reverse().find(t=>e>=t.minRep)?.minRep??0;this.repFill.style.transform=`scaleX(${r===null?1:(e-i)/(r-i)})`,this.repValue.textContent=r===null?`${e} ★`:`${e} / ${r}`;let a=Zp.find(e=>e.minRep===r)?.id,o=a?L(`hud.rep.tip`,{rep:e,rank:R(`rank.${a}`),left:(r??e)-e}):L(`hud.rep.tipMax`,{rep:e});this.repItem.title=o,this.repItem.setAttribute(`aria-label`,o),t&&(this.repItem.classList.remove(`hud__item--pulse`),this.repItem.offsetWidth,this.repItem.classList.add(`hud__item--pulse`))}setWorkshopEnabled(e){this.workshop.disabled!==!e&&(this.workshop.disabled=!e)}setShopName(e){this.shopName.textContent=e}setMapEnabled(e){this.map.disabled!==!e&&(this.map.disabled=!e)}dispose(){this.root.remove()}};function rm(e,t,n,r){let i=$(`button`,{class:`btn hud__workshop`,type:`button`,id:e,"aria-label":n},$(`span`,{class:`hud__btn-icon`},t),$(`span`,{class:`hud__btn-label`},n));return i.title=n,i.addEventListener(`click`,r),i}function im(e){let t=$(`div`,{class:`settings-bar`});for(let n of e){let e=$(`button`,{class:`icon-btn`,type:`button`,"aria-label":L(n.key)},n.icon);e.title=L(n.key);let r=()=>{e.classList.toggle(`icon-btn--off`,!n.get())};e.addEventListener(`click`,()=>{n.set(!n.get()),r()}),r(),t.append(e)}return t}var am=class{cfg;station=`anvil`;pressStarts=!1;onFeedback=null;beats;elapsed=0;done=!1;score=0;next=0;perfectWin;goodWin;constructor(e,t,n=O){this.cfg=n,this.perfectWin=n.perfectWindowSec*e.windowMult,this.goodWin=n.goodWindowSec*e.windowMult,this.beats=Array.from({length:e.beats},(r,i)=>({time:n.leadInSec+i*e.intervalSec,pos:t.range(n.minPos,n.maxPos),grade:null}))}get approachSec(){return this.cfg.approachSec}get nextIndex(){return this.next}update(e){if(this.done)return;this.elapsed+=e;let t=this.beats[this.next];for(;t&&this.elapsed>t.time+this.goodWin;)this.grade(t,`miss`),t=this.beats[this.next];let n=this.beats[this.beats.length-1];!t&&(!n||this.elapsed>n.time+this.goodWin+this.cfg.tailSec)&&this.finish()}press(){let e=this.beats[this.next];if(this.done||!e)return;let t=Math.abs(this.elapsed-e.time);t<=this.perfectWin?this.grade(e,`perfect`):t<=this.goodWin?this.grade(e,`good`):this.elapsed>=e.time-this.cfg.approachSec&&this.grade(e,`miss`)}release(){}grade(e,t){e.grade=t,this.next++,this.onFeedback?.({type:`strike`,grade:t,pos:e.pos})}finish(){this.done=!0;let e=this.cfg.points,t=this.beats.reduce((t,n)=>t+e[n.grade??`miss`],0);this.score=Math.round(t/Math.max(1,this.beats.length))}},om=e=>`${(e*100).toFixed(2)}%`,sm=class{g;root;zone=$(`div`,{class:`meter__zone`});marker=$(`div`,{class:`meter__marker`});time=$(`div`,{class:`meter__time`});constructor(e){this.g=e;let t=$(`div`,{class:`meter`},this.zone,this.marker);t.style.background=af(),this.root=$(`div`,{class:`craft-view`},$(`div`,{class:`craft-view__hint`},L(`craft.hint.hold`)),t,this.time)}update(){let e=this.g;this.zone.style.left=om(e.zoneLo),this.zone.style.width=om(e.zoneHi-e.zoneLo),this.marker.style.left=om(e.temp),this.marker.classList.toggle(`meter__marker--ok`,e.temp>=e.zoneLo&&e.temp<=e.zoneHi),this.time.style.transform=`scaleX(${1-e.progress})`}},cm=class{g;root;dots;rings;constructor(e){this.g=e;let t=$(`div`,{class:`blade`});t.style.background=af(),this.dots=e.beats.map(e=>{let n=$(`div`,{class:`blade__dot`});return n.style.left=om(e.pos),t.append(n),n}),this.rings=e.beats.map((e,t)=>{let n=$(`div`,{class:`blade__ring`});return this.dots[t].append(n),n}),this.root=$(`div`,{class:`craft-view`},$(`div`,{class:`craft-view__hint`},L(`craft.hint.tap`)),t)}update(){let e=this.g;e.beats.forEach((t,n)=>{let r=this.dots[n],i=this.rings[n],a=t.time-e.elapsed,o=t.grade===null&&a<=e.approachSec;r.classList.toggle(`blade__dot--active`,o),r.dataset.grade=t.grade??``,i.style.opacity=o?`1`:`0`,i.style.transform=`translate(-50%, -50%) scale(${1+Math.max(0,a/e.approachSec)*2.5})`})}},lm=class{g;root;marker=$(`div`,{class:`meter__marker`});swatch=$(`div`,{class:`swatch`});constructor(e){this.g=e;let t=$(`div`,{class:`meter__target`});t.style.left=om(1-e.target);let n=$(`div`,{class:`meter__zone meter__zone--soft`});n.style.left=om(1-e.target-e.tolerance/2),n.style.width=om(e.tolerance);let r=$(`div`,{class:`meter`},n,t,this.marker);r.style.background=af(`to left`),this.root=$(`div`,{class:`craft-view`},$(`div`,{class:`craft-view__hint`},L(`craft.hint.dip`)),$(`div`,{class:`craft-view__row`},r,this.swatch))}update(){this.marker.style.left=om(1-this.g.temp),this.swatch.style.opacity=String(.3+this.g.temp*.7)}};function um(e){if(e instanceof ee)return new sm(e);if(e instanceof am)return new cm(e);if(e instanceof Md)return new lm(e);throw Error(`No view for ${e.station}`)}var dm=class{shop;player;root;title=$(`div`,{class:`craft__title`});body=$(`div`,{class:`craft__body`});feedback=$(`div`,{class:`craft__feedback`});view=null;autoFill=null;shownKey=``;constructor(e,t){this.shop=e,this.player=t,this.root=$(`div`,{class:`craft`,id:`craft-pad`},this.title,this.body,this.feedback),this.root.addEventListener(`pointerdown`,t=>{t.preventDefault(),this.root.setPointerCapture(t.pointerId),e.press()});let n=()=>e.release();this.root.addEventListener(`pointerup`,n),this.root.addEventListener(`pointercancel`,n)}showFeedback(e,t){this.feedback.textContent=e,this.feedback.className=`craft__feedback craft__feedback--${t}`,this.feedback.offsetWidth,this.feedback.classList.add(`craft__feedback--show`)}update(){let e=this.shop,t=e.currentStation,n=t!==null&&this.player.near(t),r=`${e.stationIndex}:${e.craftStage}:${n}`;r!==this.shownKey&&(this.shownKey=r,this.rebuild()),this.root.hidden=!t||e.craftStage===`moving`,this.view?.update(),this.autoFill&&(this.autoFill.style.transform=`scaleX(${e.autoProgress})`)}rebuild(){let e=this.shop,t=e.currentStation;if(t){if(this.title.textContent=R(`station.${t}`),this.body.replaceChildren(),this.autoFill=null,this.root.classList.toggle(`craft--auto`,e.craftStage===`auto`||e.craftStage===`scored`&&!e.minigame),e.craftStage===`auto`&&e.autoWorker){let t=e.autoWorker;this.view=null,this.autoFill=$(`div`,{class:`bar__fill`}),this.body.append($(`p`,{class:`craft__instr`},L(`craft.auto`,{name:t.name,role:R(`role.${Ef[t.race].role}`)})),$(`div`,{class:`bar craft__auto-bar`},this.autoFill),$(`div`,{class:`craft__takeover`},L(`craft.takeover`)))}else if(e.craftStage===`ready`&&!this.player.near(t))this.view=null,this.body.append($(`p`,{class:`craft__instr craft__instr--goto`},L(`craft.goto`,{station:R(`station.${t}`)})),$(`div`,{class:`craft__start`},L(`craft.tap.goto`)));else if(e.craftStage===`ready`)this.view=null,this.body.append($(`p`,{class:`craft__instr`},R(`craft.ready.${t}`)),$(`div`,{class:`craft__start`},L(`craft.tap.start`)));else if(e.craftStage===`playing`&&e.minigame)this.view=um(e.minigame),this.body.append(this.view.root);else if(e.craftStage===`scored`){let t=e.lastScore;this.view&&this.body.append(this.view.root),this.showFeedback(L(`score.label`,{score:t}),t>=80?`perfect`:t>=50?`good`:`miss`)}else this.view=null}}};function fm(e){return e.quest?R(`quest.${e.quest}.name`):e.customer.name}var pm={chance:.15,minOrdersBetween:6,patienceMult:1.6},mm=[`paladin`,`witch`,`minstrel`,`stranger`,`king`],hm={paladin:{id:`paladin`,race:`human`,variant:1,minRank:1,weapon:`sword`,material:`bronze`,minTier:`fine`,reward:{gold:120,rep:6,gems:2}},witch:{id:`witch`,race:`elf`,variant:2,minRank:1,weapon:`dagger`,material:`bronze`,minTier:`good`,reward:{gold:80,rep:4,gems:2}},minstrel:{id:`minstrel`,race:`elf`,variant:0,minRank:2,weapon:`spear`,material:`iron`,minTier:`good`,reward:{gold:60,rep:12,gems:1}},stranger:{id:`stranger`,race:`orc`,variant:3,minRank:2,weapon:`dagger`,material:`iron`,minTier:`fine`,reward:{gold:200,rep:5,gems:3}},king:{id:`king`,race:`human`,variant:3,minRank:3,weapon:`sword`,material:`steel`,minTier:`masterwork`,reward:{gold:400,rep:20,gems:5}}},gm=class{root;patience=$(`div`,{class:`bar__fill`});constructor(e,t,n,r){let i=e.customer,a=R(`weapon.${e.weapon}.acc`),o=$(`button`,{class:`btn btn--primary`,type:`button`,id:`order-accept`},L(`order.accept`)),s=$(`button`,{class:`btn`,type:`button`,id:`order-decline`},L(`order.decline`));t.supply.kind===`none`&&o.setAttribute(`disabled`,``),o.addEventListener(`click`,n),s.addEventListener(`click`,r);let c=R(`order.supply.${t.supply.kind}`,{cost:t.supply.cost,count:t.stockCount-1}),l=e.quest?hm[e.quest]:null,u=e.quest?R(`quest.${e.quest}.intro`):R(`order.line.${i.race}.${i.lineIndex}`,{weapon:a}),d=l?[$(`div`,{class:`order-card__special`},`★ ${L(`order.special`)}`),$(`div`,{class:`order-card__quest`},$(`span`,{class:`chip chip--quest`},L(`order.needTier`,{tier:R(`quality.${l.minTier}`)})),$(`span`,{class:`chip chip--quest`},L(`order.questReward`,{gold:l.reward.gold,rep:l.reward.rep,gems:l.reward.gems})))]:[];this.root=$(`div`,{class:`panel order-card${l?` order-card--special`:``}`},...d.slice(0,1),$(`div`,{class:`order-card__who`},$(`b`,{},fm(e)),` · ${R(`race.${i.race}`)}`),$(`p`,{class:`order-card__line`},`«${u}»`),...d.slice(1),$(`div`,{class:`order-card__meta`},$(`span`,{class:`chip`},R(`weapon.${e.weapon}`)),$(`span`,{class:`chip chip--material chip--${e.material}`},R(`material.${e.material}`)),$(`span`,{class:`chip chip--gold`},$(`span`,{class:`coin`}),L(`order.reward`,{gold:t.estimate}))),$(`div`,{class:`order-card__supply order-card__supply--${t.supply.kind}`},c),$(`div`,{class:`bar`,"aria-label":L(`hud.patience`)},this.patience),$(`div`,{class:`order-card__actions`},s,o))}setPatience(e){this.patience.style.transform=`scaleX(${e})`,this.patience.classList.toggle(`bar__fill--low`,e<.3)}};function _m(e,t,n,r){let i=0,a=(e,t,n=``)=>$(`div`,{class:`result__row ${n}`,style:`--i:${i++}`},$(`span`,{},e),$(`span`,{},$(`span`,{class:`coin`}),String(t))),o=$(`button`,{class:`btn btn--primary`,type:`button`,id:`result-collect`},L(`result.collect`));o.addEventListener(`click`,r);let s=$(`div`,{class:`result__tier result__tier--${t.tier}`},R(`quality.${t.tier}`));return $(`div`,{class:`panel result result--${t.tier}`},$(`h2`,{class:`result__title`},`${R(`weapon.${e.weapon}`)} · ${R(`material.${e.material}`)}`),s,$(`div`,{class:`result__score`},L(`score.label`,{score:t.score})),t.bonus>0?$(`div`,{class:`result__bonus`},L(`result.bonus`,{bonus:t.bonus})):``,$(`div`,{class:`result__rep`},L(`result.rep`,{rep:t.repGain})),a(L(`result.price`),t.payment.price),a(L(`result.tip`),t.payment.tip),a(L(`result.total`),t.payment.total,`result__row--total`),n?$(`p`,{class:`result__late`},L(`result.late`)):``,...vm(e,t),o)}function vm(e,t){if(!e.quest||t.questSuccess===void 0)return[];let n=t.questSuccess,r=hm[e.quest].reward;return[$(`div`,{class:`result__quest result__quest--${n?`done`:`fail`}`},$(`b`,{},L(n?`result.questDone`:`result.questFail`)),$(`p`,{},`«${R(`quest.${e.quest}.${n?`done`:`fail`}`)}»`),n?$(`div`,{},L(`order.questReward`,{gold:r.gold,rep:r.rep,gems:r.gems})):``)]}var ym=2200,bm=4,xm=null;function Sm(e){return xm&&xm.isConnected||(xm=$(`div`,{class:`toast-stack`}),(e.closest(`#ui-root`)??e).append(xm)),xm}function Cm(e,t,n=``){let r=$(`div`,{class:`toast ${n}`},t);if(n.includes(`toast--gold`))e.append(r);else{let t=Sm(e);for(t.append(r);t.childElementCount>bm;)t.firstElementChild?.remove()}setTimeout(()=>r.remove(),ym)}var wm=3200;function Tm(e,t,n){let r=e.closest(`#ui-root`)??e;r.querySelector(`.banner`)?.remove();let i=$(`div`,{class:`banner`,role:`status`},$(`div`,{class:`banner__title`},t),$(`div`,{class:`banner__sub`},n));r.append(i),setTimeout(()=>i.remove(),wm)}var Em=new Set([`Space`,`Enter`,`KeyF`]),Dm=class{shop;onUiClick;stockCount;layer=$(`div`,{class:`shop-ui`});craft;patience=$(`div`,{class:`bar__fill`});patienceBar=$(`div`,{class:`bar bar--top`,"aria-label":L(`hud.patience`)},this.patience);card=null;result=null;lastPhase=null;paused=!1;offs=[];constructor(e,t,n,r,i,a,o){this.shop=e,this.onUiClick=i,this.stockCount=a,this.craft=new dm(e,o),this.layer.append(this.patienceBar,this.craft.root),t.append(this.layer),this.offs.push(n.on(`minigame:feedback`,e=>{e.type===`strike`&&this.craft.showFeedback(R(`grade.${e.grade}`),e.grade)}),n.on(`customer:left`,({order:t,served:n})=>{!n&&this.lastPhase===`offer`&&e.patienceLeft<=0&&Cm(this.layer,L(`customer.left`,{name:fm(t)}))}),r.on(`rank:up`,({rank:e})=>Tm(this.layer,L(`banner.rank`),R(`rank.${Zp[e]?.id??`novice`}`))),r.on(`quest:finished`,({quest:e,success:t})=>{t&&Cm(this.layer,L(`toast.quest`,{name:R(`quest.${e}.name`)}),`toast--big`)}),r.on(`recipe:unlocked`,({weapon:e})=>Cm(this.layer,L(`toast.unlocked`,{name:R(`weapon.${e}`)}))),r.on(`gold:changed`,({delta:e})=>{e>0&&Cm(this.layer,`+${e}`,`toast--gold`)}),n.on(`worker:hired`,({worker:e})=>Cm(this.layer,L(`toast.hired`,{name:e.name}))),n.on(`worker:levelup`,({worker:e})=>Cm(this.layer,L(`toast.levelup`,{name:e.name,level:e.level}))),n.on(`worker:quit`,({worker:e})=>Cm(this.layer,L(`toast.quit`,{name:e.name}),`toast--big`)),n.on(`worker:event`,({worker:e,event:t})=>Cm(this.layer,L(t===`invention`?`toast.invention`:`toast.flaw`,{name:e.name}))),n.on(`crew:payday`,({total:e,paid:t})=>Cm(this.layer,L(t?`toast.payday`:`toast.unpaid`,{total:e}),t?``:`toast--big`))),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keyup`,this.onKeyUp);let s=globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1;Cm(this.layer,L(s?`hint.move.touch`:`hint.move.keys`),`toast--big`)}update(){let e=this.shop;e.phase!==this.lastPhase&&this.onPhase(e.phase),this.lastPhase=e.phase;let t=e.patienceFrac;this.card?.setPatience(t),this.patienceBar.hidden=e.phase!==`crafting`,this.patience.style.transform=`scaleX(${t})`,this.patience.classList.toggle(`bar__fill--low`,t<.3),this.craft.update(),this.craft.root.hidden=this.craft.root.hidden||e.phase!==`crafting`}onPhase(e){this.card?.root.remove(),this.card=null,this.result?.remove(),this.result=null;let t=this.shop;if(e===`offer`&&t.order){let e=t.supplyOption(t.order);this.card=new gm(t.order,{estimate:t.estimate(t.order),supply:e,stockCount:this.stockCount(t.order.material)},()=>this.click(()=>t.accept()),()=>this.click(()=>t.decline())),this.layer.append(this.card.root)}else e===`result`&&t.order&&t.result&&(this.result=_m(t.order,t.result,t.patienceFrac<=0,()=>this.click(()=>t.collect())),this.layer.append(this.result))}refresh(){this.onPhase(this.shop.phase)}click(e){this.onUiClick(),e()}onKeyDown=e=>{if(!Em.has(e.code)||e.repeat||this.paused)return;let t=this.shop;t.phase===`crafting`?(e.preventDefault(),t.press()):t.phase===`offer`&&e.code===`Enter`?t.accept():t.phase===`result`&&e.code===`Enter`&&t.collect()};onKeyUp=e=>{Em.has(e.code)&&this.shop.release()};dispose(){for(let e of this.offs)e();window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keyup`,this.onKeyUp),this.layer.remove()}},Om=[`upgrades`,`recipes`,`stock`],km=class{deps;root;list=$(`div`,{class:`workshop__list`});tabs=new Map;tab=`upgrades`;constructor(e){this.deps=e;let t=$(`div`,{class:`workshop__tabs`});for(let n of Om){let r=$(`button`,{class:`tab`,type:`button`,id:`tab-${n}`},R(`workshop.tab.${n}`));r.addEventListener(`click`,()=>{e.onClick(),this.tab=n,this.render()}),this.tabs.set(n,r),t.append(r)}let n=$(`button`,{class:`icon-btn workshop__close`,type:`button`,id:`workshop-close`,"aria-label":L(`workshop.close`)},`✕`);n.addEventListener(`click`,()=>e.onClose());let r=$(`div`,{class:`panel workshop`},$(`h2`,{class:`workshop__title`},L(`workshop.title`)),n,t,this.list);this.root=$(`div`,{class:`modal`},r),this.root.addEventListener(`pointerdown`,t=>{t.target===this.root&&e.onClose()}),this.render()}render(){for(let[e,t]of this.tabs)t.classList.toggle(`tab--active`,e===this.tab);this.list.replaceChildren(...this.tab===`upgrades`?this.upgrades():this.tab===`recipes`?this.recipes():this.stock())}upgrades(){let{market:e,progress:t}=this.deps;return up.map(n=>{let r=hp[n],i=t.upgrades[n];return this.row(R(`upgrade.${n}`),`${L(`workshop.level`,{level:i,max:r.maxLevel})} · ${R(`upgrade.${n}.desc`,{q:r.qualityPerLevel})}`,e.upgradeBlock(n),e.upgradeCost(n),e.upgradeRepRequired(n),L(`workshop.buy`),()=>e.buyUpgrade(n),`buy-upgrade-${n}`)})}recipes(){let{market:e}=this.deps;return sp.map(t=>{let n=cp[t];return this.row(R(`weapon.${t}`),L(`workshop.recipe.desc`,{price:n.basePrice,beats:n.hammerBeats}),e.recipeBlock(t),n.recipeCost,n.repRequired,L(`workshop.learn`),()=>e.buyRecipe(t),`buy-recipe-${t}`,n.prestigeRequired)})}stock(){let{market:e,inventory:t}=this.deps;return ff.map(n=>{let r=pf[n],i=$(`span`,{class:`swatch-sm`});i.style.background=`#${r.color.toString(16).padStart(6,`0`)}`;let a=this.row(R(`material.${n}`),`${L(`workshop.stock.count`,{count:t.count(n)})} · ${L(`workshop.material.desc`,{mult:r.priceMult,q:r.qualityBonus})}`,e.ingotBlock(n),e.packCost(n),r.repRequired,L(`workshop.stock.buy`,{n:5}),()=>e.buyPack(n),`buy-stock-${n}`);return a.querySelector(`.shop-row__name`)?.prepend(i),a})}row(e,t,n,r,i,a,o,s,c=0){let l;if(n===`max`||n===`owned`)l=$(`span`,{class:`shop-row__done`},L(n===`max`?`workshop.max`:`workshop.owned`));else if(n===`rep`||n===`prestige`)l=$(`span`,{class:`shop-row__locked`},`🔒 ${n===`rep`?L(`workshop.need.rep`,{rep:i}):L(`workshop.need.prestige`,{n:c})}`);else{let e=$(`button`,{class:`btn btn--small`,type:`button`,id:s},`${a} · `,$(`span`,{class:`coin`}),String(r));n===`gold`&&e.setAttribute(`disabled`,``),e.addEventListener(`click`,()=>{o()&&(this.deps.onClick(),this.render())}),l=e}return $(`div`,{class:`shop-row${n===`rep`||n===`prestige`?` shop-row--locked`:``}${c>0?` shop-row--special`:``}`},$(`div`,{class:`shop-row__info`},$(`div`,{class:`shop-row__name`},e),$(`div`,{class:`shop-row__desc`},t)),l)}},Am=[{min:75,face:`😄`},{min:55,face:`🙂`},{min:35,face:`😐`},{min:0,face:`☹️`}];function jm(e){return Am.find(t=>e>=t.min)?.face??`😐`}function Mm(e,t){let n=$(`div`,{class:`wbar__fill`});return n.style.transform=`scaleX(${t/Q.skillMax})`,$(`div`,{class:`wskill`},$(`span`,{class:`wskill__name`},e),$(`div`,{class:`wbar`},n),$(`span`,{class:`wskill__val`},String(t)))}function Nm(e,t){let n=Ef[e.race],r=$(`div`,{class:`wcard__head`},$(`span`,{class:`wcard__name`},e.name),$(`span`,{class:`chip chip--${e.rarity}`},R(`rarity.${e.rarity}`)),t?$(`span`,{class:`wcard__mood`,"aria-label":L(`crew.mood`)},`${jm(e.mood)} ${Math.round(e.mood)}`):``),i=$(`div`,{class:`wcard__sub`},`${R(`race.${e.race}`)} · ${R(`role.${n.role}`)} · ${R(`role.${n.role}.desc`)}`),a=$(`div`,{class:`wcard__skills`},...vf.map(t=>Mm(R(`skill.${t}`),e.skills[t]))),o=kp(e),s=$(`div`,{class:`wcard`},r,i,a,$(`div`,{class:`wcard__meta`},$(`span`,{},o===null?L(`crew.level.max`,{level:e.level}):L(`crew.level`,{level:e.level,xp:Math.floor(e.xp),need:o})),$(`span`,{},$(`span`,{class:`coin`}),L(`crew.wage`,{wage:yp(e)})),...e.traits.map(e=>$(`span`,{class:`chip chip--trait`,"aria-label":R(`trait.${e}.desc`)},R(`trait.${e}`)))));return s.dataset.workerId=String(e.id),s}function Pm(e){let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var Fm=[`team`,`tavern`],Im=class{deps;root;list=$(`div`,{class:`workshop__list`});summary=$(`div`,{class:`crew__summary`});tabs=new Map;tab;confirmFire=null;adBusy=!1;constructor(e){this.deps=e,this.tab=e.crew.workers.length===0&&e.focusId===void 0?`tavern`:`team`;let t=$(`div`,{class:`workshop__tabs`});for(let n of Fm){let r=$(`button`,{class:`tab`,type:`button`,id:`tab-${n}`},R(`crew.tab.${n}`));r.addEventListener(`click`,()=>{e.onClick(),this.tab=n,this.render()}),this.tabs.set(n,r),t.append(r)}let n=$(`button`,{class:`icon-btn workshop__close`,type:`button`,id:`crew-close`,"aria-label":L(`workshop.close`)},`✕`);n.addEventListener(`click`,()=>e.onClose());let r=$(`div`,{class:`panel workshop crew`},$(`h2`,{class:`workshop__title`},L(`crew.title`)),n,t,this.summary,this.list);if(this.root=$(`div`,{class:`modal`},r),this.root.addEventListener(`pointerdown`,t=>{t.target===this.root&&e.onClose()}),this.render(),e.focusId!==void 0){let t=this.root.querySelector(`[data-worker-id="${e.focusId}"]`);t?.classList.add(`wcard--focus`),requestAnimationFrame(()=>t?.scrollIntoView({block:`nearest`}))}}render(){for(let[e,t]of this.tabs)t.classList.toggle(`tab--active`,e===this.tab);this.summary.replaceChildren(...this.summaryLines()),this.list.replaceChildren(...this.tab===`team`?this.team():this.tavern())}summaryLines(){let{crew:e}=this.deps,t=[$(`div`,{},L(`crew.summary`,{n:e.workers.length,slots:e.slots,wage:e.dayWages,time:Pm(Q.daySec-e.state.daySec)}))];e.state.unpaid>0&&t.push($(`div`,{class:`crew__warn`},L(`crew.unpaid`)));for(let n of e.activeSynergies())t.push($(`div`,{class:n.mood>0?`crew__good`:`crew__warn`},R(n.key)));return e.fullyAutomated&&t.push($(`div`,{class:`crew__good`},L(`crew.automated`))),t}team(){let{crew:e}=this.deps;return e.workers.length===0?[$(`p`,{class:`crew__empty`},L(`crew.empty`))]:e.workers.map(e=>{let t=Nm(e,!0);return t.append(this.postButtons(e),this.fireButton(e)),t})}postButtons(e){let t=$(`div`,{class:`wcard__posts`}),n=[...yf,null];for(let r of n){let n=r&&r!==`counter`?bf(r):null,i=n?` ${Math.round(Cp(e,n))}`:``,a=r?`${R(`post.${r}`)}${i}`:L(`post.rest`),o=$(`button`,{class:`btn btn--small wpost${e.post===r?` wpost--active`:``}`,type:`button`,id:`post-${e.id}-${r??`rest`}`},a);o.addEventListener(`click`,()=>{this.deps.onClick(),this.deps.crew.assign(e.id,r),this.render()}),t.append(o)}return t}fireButton(e){let t=this.confirmFire===e.id,n=$(`button`,{class:`btn btn--small wcard__fire${t?` wcard__fire--confirm`:``}`,type:`button`,id:`fire-${e.id}`},L(t?`crew.fire.confirm`:`crew.fire`));return n.addEventListener(`click`,()=>{this.deps.onClick(),t?(this.deps.crew.fire(e.id),this.confirmFire=null):this.confirmFire=e.id,this.render()}),n}tavern(){let{crew:e}=this.deps,t=$(`div`,{class:`crew__tavern-head`},$(`span`,{},L(`crew.tavern.refresh`,{time:Pm(e.state.tavernSec)}))),n=$(`button`,{class:`btn btn--small`,type:`button`,id:`tavern-ad`},`▶ ${L(`crew.tavern.ad`)}`);this.adBusy&&n.setAttribute(`disabled`,``),n.addEventListener(`click`,()=>void this.rewardedRefresh()),t.append(n);let r=e.candidates.map(e=>{let t=Nm(e,!1);return t.append(this.hireButton(e)),t});return r.length===0&&r.push($(`p`,{class:`crew__empty`},L(`crew.tavern.empty`))),[t,...r]}hireButton(e){let{crew:t}=this.deps,n=t.hireBlock(e);if(n===`slots`)return $(`div`,{class:`shop-row__locked`},`🔒 ${L(`crew.need.slots`)}`);let r=$(`button`,{class:`btn btn--small btn--primary`,type:`button`,id:`hire-${e.id}`},`${L(`crew.hire`)} · `,$(`span`,{class:`coin`}),String(bp(e)));return n===`gold`&&r.setAttribute(`disabled`,``),r.addEventListener(`click`,()=>{t.hire(e.id)&&(this.deps.onClick(),this.tab=`team`,this.render())}),r}async rewardedRefresh(){if(this.adBusy)return;this.adBusy=!0,this.render();let e=await this.deps.onRewardedRefresh();this.adBusy=!1,e&&this.deps.crew.refreshCandidates(),this.root.isConnected&&this.render()}};function Lm(e){let t=Math.floor(e/3600),n=Math.floor(e%3600/60);return t>0?L(`offline.hours`,{h:t,m:n}):L(`offline.minutes`,{m:n})}function Rm(e){let t=(e,t,n=``)=>$(`div`,{class:`result__row ${n}`},$(`span`,{},e),$(`span`,{},$(`span`,{class:`coin`}),t)),n=$(`button`,{class:`btn btn--primary`,type:`button`,id:`offline-collect`},L(`offline.collect`));n.addEventListener(`click`,()=>e.onCollect(1));let r=$(`button`,{class:`btn`,type:`button`,id:`offline-double`},`▶ ${L(`offline.double`)}`);r.addEventListener(`click`,()=>{r.setAttribute(`disabled`,``),n.setAttribute(`disabled`,``),e.onRewarded().then(t=>e.onCollect(t?e.rewardedMult:1))});let i=e.report;return $(`div`,{class:`modal`},$(`div`,{class:`panel offline`},$(`h2`,{},L(`offline.title`)),$(`p`,{},L(`offline.text`,{time:Lm(i.seconds)})),...i.shops>1?[$(`p`,{class:`offline__shops`},L(`offline.shops`,{n:i.shops}))]:[],t(L(`offline.income`),`+${i.income}`),t(L(`offline.wages`),`−${i.wages}`),t(L(`offline.total`),String(i.total),`result__row--total`),$(`div`,{class:`offline__actions`},n,r)))}function zm(e,t){if(!Number.isFinite(t)||t<jf.minSec||e.autoRate<=0||!yf.every(t=>e.workers.some(e=>e.post===t)))return null;let n=Math.min(t,jf.capSec),r=Math.round(e.autoRate*n*jf.mult),i=e.workers.reduce((e,t)=>e+yp(t),0),a=Math.round(i*n*jf.mult/Q.daySec),o=Math.max(0,r-a);return o>0?{seconds:n,income:r,wages:a,total:o,shops:1}:null}function Bm(e,t){let n=null;for(let r of zp(e)){let i=e.list[r]?.crew,a=i?zm(i,t):null;a&&(n=n?{seconds:Math.max(n.seconds,a.seconds),income:n.income+a.income,wages:n.wages+a.wages,total:n.total+a.total,shops:n.shops+1}:a)}return n}function Vm(e,t){let n=$(`button`,{class:`btn btn--primary`,type:`button`,id:`play-button`},L(`menu.play`)),r=$(`div`,{class:`title-screen`},$(`h1`,{class:`title-screen__title`},L(`game.title`)),$(`p`,{class:`title-screen__subtitle`},L(`game.subtitle`)),n);return n.addEventListener(`click`,()=>{r.remove(),t()}),e.append(r),()=>r.remove()}var Hm=class{stock;bus;constructor(e,t){this.stock=e,this.bus=t}count(e){return this.stock[e]??0}add(e,t){t<=0||(this.stock[e]=this.count(e)+t,this.bus.emit(`inventory:changed`,{material:e,count:this.count(e)}))}take(e){return this.count(e)<=0?!1:(this.stock[e]=this.count(e)-1,this.bus.emit(`inventory:changed`,{material:e,count:this.count(e)}),!0)}},Um=class{state;bus;constructor(e,t){this.state=e,this.bus=t}get value(){return this.state.reputation}get rank(){return $p(this.state.reputation)}change(e){let t=this.rank,n=Math.max(0,this.state.reputation+e),r=n-this.state.reputation;r!==0&&(this.state.reputation=n,this.bus.emit(`reputation:changed`,{reputation:n,delta:r}),this.rank>t&&this.bus.emit(`rank:up`,{rank:this.rank}))}},Wm=class{state;bus;constructor(e,t){this.state=e,this.bus=t}get gold(){return this.state.gold}add(e){e<=0||(this.state.gold+=e,this.bus.emit(`gold:changed`,{gold:this.state.gold,delta:e}))}get gems(){return this.state.gems}addGems(e){e<=0||(this.state.gems+=e,this.bus.emit(`gems:changed`,{gems:this.state.gems,delta:e}))}spendGems(e){return e<0||e>this.state.gems?!1:(this.state.gems-=e,this.bus.emit(`gems:changed`,{gems:this.state.gems,delta:-e}),!0)}lose(e){let t=Math.min(this.state.gold,Math.max(0,Math.round(e)));return t>0&&this.spend(t),t}spend(e){return e<0||e>this.state.gold?!1:(this.state.gold-=e,this.bus.emit(`gold:changed`,{gold:this.state.gold,delta:-e}),!0)}},Gm=class{wallet;rep;inventory;progress;bus;ingotCostMult;prestigeCount;constructor(e,t,n,r,i,a=1,o=()=>0){this.wallet=e,this.rep=t,this.inventory=n,this.progress=r,this.bus=i,this.ingotCostMult=a,this.prestigeCount=o}packCost(e){return Math.round(pf[e].ingotCost*5*this.ingotCostMult)}ingotBlock(e){return this.rep.value<pf[e].repRequired?`rep`:this.wallet.gold<this.packCost(e)?`gold`:null}buyPack(e){return this.ingotBlock(e)!==null||!this.wallet.spend(this.packCost(e))?!1:(this.inventory.add(e,5),!0)}upgradeCost(e){return gp(e,this.progress.upgrades[e])}upgradeRepRequired(e){return hp[e].repRequired[this.progress.upgrades[e]]??0}upgradeBlock(e){return this.progress.upgrades[e]>=hp[e].maxLevel?`max`:this.rep.value<this.upgradeRepRequired(e)?`rep`:this.wallet.gold<this.upgradeCost(e)?`gold`:null}buyUpgrade(e){return this.upgradeBlock(e)!==null||!this.wallet.spend(this.upgradeCost(e))?!1:(this.progress.upgrades[e]++,this.bus.emit(`upgrade:bought`,{id:e,level:this.progress.upgrades[e]}),!0)}recipeBlock(e){return this.progress.recipes.includes(e)?`owned`:this.prestigeCount()<cp[e].prestigeRequired?`prestige`:this.rep.value<cp[e].repRequired?`rep`:this.wallet.gold<cp[e].recipeCost?`gold`:null}buyRecipe(e){return this.recipeBlock(e)!==null||!this.wallet.spend(cp[e].recipeCost)?!1:(this.progress.recipes.push(e),this.bus.emit(`recipe:unlocked`,{weapon:e}),!0)}},Km=[{id:`common`,minScore:0,priceMult:1},{id:`good`,minScore:45,priceMult:1.3},{id:`fine`,minScore:65,priceMult:1.7},{id:`masterwork`,minScore:82,priceMult:2.3},{id:`legendary`,minScore:95,priceMult:3.2}],qm=[{station:`forge`,weight:.3},{station:`anvil`,weight:.45},{station:`quench`,weight:.25}],Jm=.6,Ym=.6;function Xm(e){let t=Km[0].id;for(let n of Km)e>=n.minScore&&(t=n.id);return t}function Zm(e){return Km.find(t=>t.id===e)?.priceMult??1}function Qm(e){let t=Zm(Xm(e.score)),n=Math.max(Jm,1+e.qualityBias*(e.score-60)/100),r=e.patienceFrac<=0?Ym:1,i=Math.max(1,Math.round(e.basePrice*e.budgetMult*t*n*r)),a=Math.round(i*e.tipRate*Math.max(0,Math.min(1,e.patienceFrac)));return{price:i,tip:a,total:i+a}}function $m(e,t,n,r){let i=Pd[e.customer.race];return Qm({basePrice:cp[e.weapon].basePrice*pf[e.material].priceMult*(1+(r.specialty?.[e.weapon]??0))*(1+(r.priceBonus??0)),budgetMult:i.budgetMult*(1+r.rank*Qp),qualityBias:i.qualityBias,tipRate:i.tipRate+r.tipBonus,score:t,patienceFrac:n})}function eh(e,t){return $m(e,65,1,t).price}var th=class{inventory;wallet;costMult;constructor(e,t,n=1){this.inventory=e,this.wallet=t,this.costMult=n}instantCost(e){return Math.ceil(pf[e].ingotCost*this.costMult*mf)}option(e){if(this.inventory.count(e)>0)return{kind:`stock`,cost:0};let t=this.instantCost(e);return this.wallet.gold>=t?{kind:`buy`,cost:t}:e===`copper`?{kind:`scrap`,cost:0}:{kind:`none`,cost:t}}canSupply(e){return this.option(e).kind!==`none`}consume(e){let t=this.option(e);return t.kind===`stock`?this.inventory.take(e):t.kind===`buy`?this.wallet.spend(t.cost):t.kind===`scrap`}};function nh(e){return{upgrades:Object.fromEntries(up.map(e=>[e,0])),recipes:[...e]}}var rh={level(e,t){return e.upgrades[t]??0},ease(e,t){let n=hp[t];return 1+n.easePerLevel*Math.min(rh.level(e,t),n.easeMaxLevel)},stationQuality(e){return up.reduce((t,n)=>t+hp[n].qualityPerLevel*rh.level(e,n),0)},patienceMult(e){return 1+hp.counter.patiencePerLevel*rh.level(e,`counter`)},tipBonus(e){return hp.counter.tipPerLevel*rh.level(e,`counter`)},knows(e,t){return e.recipes.includes(t)}};function ih(e){return ff.filter(t=>e>=pf[t].repRequired)}function ah(e){let t=O;return Math.max(t.minIntervalSec,t.baseIntervalSec-e*t.intervalStepPerOrder)}function oh(e,t,n){let r=cp[t.weapon],i=n.assist?A.zoneMult:1,a=n.assist?A.windowMult:1;switch(e){case`forge`:return new ee({zoneWidth:r.heatZoneWidth*i*n.ease.forge,phase:n.rng.range(0,Math.PI*2)});case`anvil`:return new am({beats:r.hammerBeats,intervalSec:ah(n.ordersCompleted),windowMult:a*n.ease.anvil},n.rng);case`quench`:return new Md({target:t.quenchTarget,toleranceMult:i*n.ease.quench});default:throw Error(`No minigame for station ${e}`)}}function sh(e){let t=0,n=0;for(let{station:r,weight:i}of qm)t+=(e[r]??0)*i,n+=i;return n>0?Math.round(t/n):0}function ch(e,t){return Math.max(0,Math.min(100,Math.round(e+t)))}var lh={fine:`fines`,masterwork:`masterworks`,legendary:`legendaries`},uh=class{deps;phase=`idle`;phaseTime=0;craftStage=`ready`;stageTime=0;order=null;patienceLeft=0;stationIndex=0;minigame=null;result=null;lastScore=0;autoWorker=null;autoDuration=0;canStart=()=>!0;automated=!1;clock=0;arrivedAt=0;scores={};nextOrderId=1;idleDelay=jd.firstCustomerDelaySec;supply;constructor(e){this.deps=e,this.supply=new th(e.inventory,e.wallet,e.def.ingotCostMult);let t=e.def;this.weaponDemand=Object.fromEntries(Object.keys(t.specialty).map(e=>[e,t.specialtyDemand]))}weaponDemand;get id(){return this.deps.def.id}get currentStation(){return qm[this.stationIndex]?.station??null}get autoProgress(){return this.craftStage===`auto`&&this.autoDuration>0?Math.min(1,this.stageTime/this.autoDuration):0}get patienceFrac(){return this.order?Math.max(0,this.patienceLeft/this.order.patienceSec):0}estimate(e){return eh(e,this.pricingContext())}supplyOption(e){return this.supply.option(e.material)}update(e){switch(this.phaseTime+=e,this.clock+=e,this.phase){case`idle`:this.phaseTime>=this.idleDelay&&this.spawnCustomer();break;case`arriving`:this.phaseTime>=jd.walkInSec&&this.setPhase(`offer`);break;case`offer`:this.patienceLeft-=e,this.patienceLeft<=0?(this.deps.rep.change(-Xp.timeout),this.customerLeaves(!1)):this.clerkServes();break;case`crafting`:this.patienceLeft=Math.max(0,this.patienceLeft-e),this.updateCrafting(e);break;case`result`:this.clerkCollects()}}accept(){return this.acceptBy(!1)}acceptBy(e){return this.phase!==`offer`||!this.order||!this.supply.consume(this.order.material)?!1:(this.automated=e,this.scores={},this.stationIndex=0,this.setPhase(`crafting`),this.deps.bus.emit(`order:accepted`,{order:this.order}),this.setStage(`moving`),!0)}decline(){this.phase===`offer`&&this.order&&(this.deps.rep.change(-Xp.decline),this.deps.bus.emit(`order:declined`,{order:this.order}),this.customerLeaves(!1))}collect(){this.phase===`result`&&this.order&&this.customerLeaves(!0)}press(){if(this.phase===`crafting`){if(this.craftStage===`auto`)this.takeOver();else if(this.craftStage===`ready`){let e=this.currentStation;if(e&&!this.canStart(e)){this.deps.bus.emit(`station:far`,{station:e});return}this.setStage(`playing`),e&&this.deps.bus.emit(`station:started`,{station:e}),this.minigame?.pressStarts&&this.minigame.press()}else this.craftStage===`playing`&&this.minigame?.press()}}release(){this.craftStage===`playing`&&this.minigame?.release()}updateCrafting(e){switch(this.stageTime+=e,this.craftStage){case`moving`:this.stageTime>=jd.betweenStationsSec&&this.prepareStation();break;case`playing`:{let t=this.minigame;if(!t)break;t.update(e),t.done&&(this.scores[t.station]=t.score,this.lastScore=t.score,this.deps.bus.emit(`station:finished`,{station:t.station,score:t.score}),this.setStage(`scored`));break}case`auto`:this.updateAuto();break;case`scored`:this.stageTime>=jd.stationResultSec&&(this.minigame=null,this.autoWorker=null,this.stationIndex++,this.currentStation?this.setStage(`moving`):this.finishOrder())}}updateAuto(){let e=this.currentStation,t=e?bf(e):null,n=this.autoWorker,r=this.order;if(!e||!t||!n||!r)return;if(this.deps.crew.at(t)!==n){this.takeOver();return}if(this.stageTime<this.autoDuration)return;let i=wp(n,t,r.weapon,this.deps.rng);this.scores[e]=i.score,this.lastScore=i.score,this.deps.crew.worked(n),i.event&&this.deps.bus.emit(`worker:event`,{worker:n,event:i.event}),this.deps.bus.emit(`station:finished`,{station:e,score:i.score}),this.setStage(`scored`)}takeOver(){this.autoWorker=null,this.prepareMinigame()}prepareStation(){let e=this.currentStation;if(!e||!this.order)return;let t=bf(e),n=t?this.deps.crew.at(t):null;n?(this.minigame=null,this.autoWorker=n,this.autoDuration=Ep(n),this.setStage(`auto`),this.deps.bus.emit(`station:auto`,{station:e,worker:n})):this.prepareMinigame()}prepareMinigame(){let e=this.currentStation;if(!e||!this.order)return;this.automated=!1;let{rng:t,stats:n,assist:r,progress:i}=this.deps,a={forge:rh.ease(i,`forge`),anvil:rh.ease(i,`anvil`),quench:rh.ease(i,`quench`)};this.minigame=oh(e,this.order,{rng:t,ordersCompleted:n.ordersCompleted,assist:r,ease:a}),this.minigame.onFeedback=e=>this.deps.bus.emit(`minigame:feedback`,e),this.setStage(`ready`),this.deps.bus.emit(`station:ready`,{station:e})}finishOrder(){let e=this.order;if(!e)return;let t=sh(this.scores),n=pf[e.material].qualityBonus+rh.stationQuality(this.deps.progress),r=ch(t,n),i=Xm(r),a=$m(e,r,this.patienceFrac,this.pricingContext()),o=Yp[i];this.result={score:r,baseScore:t,bonus:n,repGain:o,tier:i,payment:a,stationScores:{...this.scores}};let{stats:s,wallet:c,bus:l,rep:u}=this.deps;u.change(o),s.ordersCompleted++,s.totalGoldEarned+=a.total,s.bestScore=Math.max(s.bestScore,r);let d=lh[i];d&&s[d]++,c.add(a.total);let f=this.deps.quests;e.quest&&f?this.result.questSuccess=f.finish(e.quest,i):f?.countOrder(),this.automated&&this.recordAutoRate(a.total),this.setPhase(`result`),l.emit(`order:completed`,{order:e,result:this.result})}spawnCustomer(){let{progress:e,rep:t,def:n}=this.deps,r=rh.patienceMult(e)*n.patienceMult,i=this.deps.quests?.maybeSpawn(this.deps.rng,this.nextOrderId,r,{rank:t.rank,recipes:e.recipes,canSupply:e=>ih(t.value).includes(e)&&this.supply.canSupply(e)})??If(this.deps.rng,this.nextOrderId,{weapons:e.recipes,materials:ih(t.value).filter(e=>this.supply.canSupply(e)),patienceMult:r,raceWeights:n.customers,weaponDemand:this.weaponDemand});this.nextOrderId++,this.order=i,this.arrivedAt=this.clock,this.patienceLeft=i.patienceSec,this.result=null,this.setPhase(`arriving`),this.deps.bus.emit(`customer:arrived`,{order:i})}customerLeaves(e){if(!this.order)return;!e&&this.order.quest&&this.phase!==`result`&&this.deps.quests?.finish(this.order.quest,null),this.minigame=null;let t=this.order;this.order=null,this.idleDelay=jd.nextCustomerDelaySec*this.deps.def.customerDelayMult,this.setPhase(`idle`),this.deps.bus.emit(`customer:left`,{order:t,served:e})}pricingContext(){let e=this.deps.crew.at(`counter`),t=e?Op(e):0;return{rank:this.deps.rep.rank,tipBonus:rh.tipBonus(this.deps.progress)+t,specialty:this.deps.def.specialty,priceBonus:this.deps.priceBonus?.()??0}}clerkServes(){let e=this.deps.crew.at(`counter`);!e||this.phaseTime<Dp(e)||this.acceptBy(!0)||this.decline()}clerkCollects(){let e=this.deps.crew.at(`counter`);e&&this.phaseTime>=Dp(e)&&this.collect()}recordAutoRate(e){let t=this.deps.crew.at(`counter`),n=jd.nextCustomerDelaySec+(t?Dp(t):0),r=this.clock-this.arrivedAt+n;r>0&&this.deps.crew.recordAutoRate(e/r)}setPhase(e){this.phase=e,this.phaseTime=0}setStage(e){this.craftStage=e,this.stageTime=0}},dh=new Set([`orc`,`dwarf`]);function fh(e,t){return e.reduce((e,n)=>Math.max(e,n.skills[t]),0)}function ph(e,t){let n=[],r=(e,t)=>{t>0&&n.push({source:e,value:t})};return e!==`luck`&&r(`rank`,t.rank*Vp.perRank),e===`might`&&r(`crew`,Math.min(Vp.mightWorkersMax,t.workers.filter(e=>dh.has(e.race)).length)),e===`craft`&&r(`skill`,Math.floor(fh(t.workers,`forge`)/Vp.skillDivisor)),e===`luck`&&r(`skill`,Math.floor(fh(t.workers,`luck`)/Vp.skillDivisor)),e===`charm`&&t.clerk&&r(`clerk`,Vp.clerkBonus),{total:Math.min(Bp.maxModifier,n.reduce((e,t)=>e+t.value,0)),parts:n}}function mh(e,t,n){return e>=Bp.critSuccess?`crit`:e<=Bp.critFail?`fumble`:t>=n?`success`:`fail`}function hh(e,t,n,r){let i=e.int(1,Bp.sides),{total:a,parts:o}=ph(t,r),s=i+a;return{stat:t,natural:i,modifier:a,parts:o,total:s,dc:n,outcome:mh(i,s,n)}}function gh(e){return 1+e*Bp.rankGoldScale}var _h=class{d;pending=null;constructor(e){this.d=e}update(e,t){if(this.pending)return;let n=this.d.state;n.nextSec-=e,n.nextSec>0||(t?this.offer():n.nextSec=0)}offer(e){let t=this.d.rep.rank,n=Hp.filter(e=>Up[e].minRank<=t),r=e??Pf(this.d.rng,n,e=>Up[e].weight);this.pending={def:Up[r],choice:null,roll:null,rerolled:!1},this.d.bus.emit(`d20:offered`,{event:r})}choose(e){let t=this.pending,n=t?.def.choices[e];return!t||t.choice||!n||(t.choice=n,n.stat===null)?null:this.roll(t,n)}get canReroll(){let e=this.pending;return!!e?.roll&&!e.rerolled&&e.roll.outcome!==`crit`}reroll(e){let t=this.pending;return!t?.choice||!this.canReroll||!e&&!this.d.wallet.spendGems(Bp.rerollGems)?null:(t.rerolled=!0,this.roll(t,t.choice))}confirm(){let e=this.pending;if(!e?.choice)return null;let t=e.roll?.outcome??`success`,n=this.apply(e.choice.outcomes[t]??{}),r=this.d.stats;return r.eventsResolved++,e.roll?.outcome===`crit`&&r.natural20s++,e.roll?.outcome===`fumble`&&r.natural1s++,this.pending=null,this.d.state.nextSec=this.d.rng.range(Bp.intervalMinSec,Bp.intervalMaxSec),this.d.bus.emit(`d20:resolved`,{event:e.def.id,roll:e.roll,applied:n}),n}roll(e,t){let n=this.d.crew(),r=t.stat??`luck`;return e.roll=hh(this.d.rng,r,t.dc,{rank:this.d.rep.rank,workers:n.workers,clerk:n.at(`counter`)!==null}),this.d.bus.emit(`d20:rolled`,{event:e.def.id,roll:e.roll}),e.roll}apply(e){let{wallet:t,rep:n,inventory:r}=this.d,i=gh(n.rank),a=0;e.gold&&e.gold>0?(a=Math.round(e.gold*i),t.add(a)):e.gold&&e.gold<0&&(a=-t.lose(-e.gold*i)),e.lossPct&&(a-=t.lose(Math.min(t.gold*e.lossPct,Bp.lossCap*i))),e.rep&&n.change(e.rep),e.gems&&t.addGems(e.gems);let o=null;return e.ingots&&(o=this.d.bestMaterial(),r.add(o,e.ingots)),e.mood&&this.d.crew().nudgeMood(e.mood),{gold:a,rep:e.rep??0,gems:e.gems??0,ingots:e.ingots??0,material:o,mood:e.mood??0}}};function vh(e,t){let n=e=>Km.findIndex(t=>t.id===e);return n(e)>=n(t)}var yh=class{state;wallet;rep;bus;inProgress=new Set;constructor(e,t,n,r){this.state=e,this.wallet=t,this.rep=n,this.bus=r}available(e){return mm.filter(t=>{let n=hm[t];return this.state.done.includes(t)||this.inProgress.has(t)?!1:e.rank>=n.minRank&&e.recipes.includes(n.weapon)&&e.canSupply(n.material)})}maybeSpawn(e,t,n,r){if(this.state.sinceSpecial<pm.minOrdersBetween)return null;let i=this.available(r);if(i.length===0||!e.chance(pm.chance))return null;let a=e.pick(i),o=hm[a];return this.inProgress.add(a),this.state.sinceSpecial=0,{id:t,customer:{race:o.race,name:``,lineIndex:1,variant:o.variant},weapon:o.weapon,material:o.material,patienceSec:Pd[o.race].patienceSec*n*pm.patienceMult,quenchTarget:e.range(k.targetMin,k.targetMax),quest:a}}countOrder(){this.state.sinceSpecial++}finish(e,t){this.inProgress.delete(e);let n=hm[e],r=t!==null&&vh(t,n.minTier);return r&&(this.state.done.push(e),this.wallet.add(n.reward.gold),this.rep.change(n.reward.rep),this.wallet.addGems(n.reward.gems)),this.bus.emit(`quest:finished`,{quest:e,success:r}),r}},bh=[`firstOrder`,`orders25`,`orders100`,`orders500`,`fine`,`masterwork`,`legendary`,`gold1k`,`gold10k`,`rankMaster`,`allShops`,`automated`,`natural20`,`natural1`,`firstQuest`,`allQuests`,`reforge`],xh=(e,t,n,r)=>({id:e,metric:t,target:n,gems:r}),Sh={firstOrder:xh(`firstOrder`,`orders`,1,1),orders25:xh(`orders25`,`orders`,25,1),orders100:xh(`orders100`,`orders`,100,2),orders500:xh(`orders500`,`orders`,500,3),fine:xh(`fine`,`tier:fine`,1,1),masterwork:xh(`masterwork`,`tier:masterwork`,1,2),legendary:xh(`legendary`,`tier:legendary`,1,3),gold1k:xh(`gold1k`,`goldEarned`,1e3,1),gold10k:xh(`gold10k`,`goldEarned`,1e4,2),rankMaster:xh(`rankMaster`,`rank`,3,2),allShops:xh(`allShops`,`shops`,4,3),automated:xh(`automated`,`automated`,1,2),natural20:xh(`natural20`,`natural20s`,1,1),natural1:xh(`natural1`,`natural1s`,1,1),firstQuest:xh(`firstQuest`,`questsDone`,1,1),allQuests:xh(`allQuests`,`questsDone`,5,3),reforge:xh(`reforge`,`prestige`,1,3)},Ch=[`order:completed`,`rank:up`,`shop:opened`,`crew:changed`,`d20:resolved`,`quest:finished`,`prestige:done`],wh=class{d;offs;constructor(e){this.d=e,this.offs=Ch.map(t=>e.bus.on(t,()=>this.check()))}dispose(){for(let e of this.offs)e()}value(e){let{save:t}=this.d,n=t.stats;switch(e){case`orders`:return n.ordersCompleted;case`goldEarned`:return n.totalGoldEarned;case`rank`:return this.d.rep.rank;case`shops`:return this.d.shopsOwned();case`automated`:return+!!this.d.anyAutomated();case`natural20s`:return n.natural20s;case`natural1s`:return n.natural1s;case`questsDone`:return t.quests.done.length;case`prestige`:return t.prestige.count;case`tier:legendary`:return n.legendaries;case`tier:masterwork`:return n.masterworks+n.legendaries;case`tier:fine`:return n.fines+n.masterworks+n.legendaries;default:return 0}}unlocked(e){return this.d.save.achievements.includes(e)}progress(e){let t=Sh[e];return this.unlocked(e)?1:Math.min(1,this.value(t.metric)/t.target)}check(){let e=[];for(let t of bh){let n=Sh[t];this.unlocked(t)||this.value(n.metric)<n.target||(this.d.save.achievements.push(t),this.d.wallet.addGems(n.gems),e.push(t),this.d.bus.emit(`achievement:unlocked`,{id:t,gems:n.gems}))}return e}},Th={minRank:4,goldPerEmberSq:2e3,priceBonusPerEmber:.03,startGoldPerEmber:10};function Eh(e){return Math.floor(Math.sqrt(Math.max(0,e)/Th.goldPerEmberSq))}var Dh=class{save;bus;rng;assist;wallet;rep;inventory;events;quests;achievements;runtimes=new Map;offs=[];constructor(e,t,n,r){this.save=e,this.bus=t,this.rng=n,this.assist=r,this.wallet=new Wm(e.wallet,t),this.rep=new Um(e,t),this.inventory=new Hm(e.stock,t),this.quests=new yh(e.quests,this.wallet,this.rep,t);for(let t of zp(e.shops))this.mount(t);this.events=new _h({state:e.events,stats:e.stats,rng:n,wallet:this.wallet,rep:this.rep,inventory:this.inventory,bus:t,crew:()=>this.active.crew,bestMaterial:()=>ih(this.rep.value).at(-1)??`copper`}),this.achievements=new wh({save:e,bus:t,wallet:this.wallet,rep:this.rep,shopsOwned:()=>this.runtimes.size,anyAutomated:()=>this.shops.some(e=>e.crew.fullyAutomated)}),this.offs.push(t.on(`order:completed`,({result:t})=>e.prestige.runEarned+=t.payment.total))}dispose(){for(let e of this.offs)e();this.achievements.dispose()}get active(){let e=this.runtimes.get(this.save.shops.active);if(!e)throw Error(`world: active shop ${this.save.shops.active} is not open`);return e}get shop(){return this.active.shop}get crew(){return this.active.crew}get market(){return this.active.market}get progress(){return this.active.progress}runtime(e){return this.runtimes.get(e)??null}get shops(){return[...this.runtimes.values()]}openBlock(e){if(this.runtimes.has(e))return`owned`;let t=Gf[e];return this.rep.value<t.repRequired?`rep`:this.wallet.gold<t.openCost?`gold`:null}open(e){return this.openBlock(e)!==null||!this.wallet.spend(Gf[e].openCost)?!1:(this.save.shops.list[e]=Lp(),this.mount(e),this.bus.emit(`shop:opened`,{shop:e}),!0)}switchTo(e){return!this.runtimes.has(e)||this.save.shops.active===e?!1:(this.active.shop.release(),this.save.shops.active=e,this.bus.emit(`shop:switched`,{shop:e}),!0)}isRunning(e){return e.id===this.save.shops.active||e.crew.fullyAutomated}status(e){let t=this.runtimes.get(e);if(!t)return{owned:!1,active:!1,running:!1,automated:!1,workers:0,netPerMin:0};let n=t.crew.fullyAutomated,r=t.crew.dayWages/Q.daySec,i=n?(t.crew.state.autoRate-r)*60:0;return{owned:!0,active:e===this.save.shops.active,running:this.isRunning(t),automated:n,workers:t.crew.workers.length,netPerMin:Math.round(i)}}tick(e){let t=this.active.shop.phase;this.events.update(e,t===`idle`||t===`arriving`);for(let t of this.runtimes.values())this.isRunning(t)&&(t.shop.update(e),t.crew.update(e))}mount(t){let n=this.save.shops.list[t];if(!n)return;let r=Gf[t],i=new e(this.bus),a={upgrades:n.upgrades,recipes:this.save.recipes},o=new Gm(this.wallet,this.rep,this.inventory,a,i,r.ingotCostMult,()=>this.save.prestige.count),s=new Fp(n.crew,this.wallet,this.rep,i,this.rng,r.tavern),c=new uh({rng:this.rng,wallet:this.wallet,rep:this.rep,inventory:this.inventory,progress:a,bus:i,stats:this.save.stats,assist:this.assist,crew:s,def:r,quests:this.quests,priceBonus:()=>this.save.prestige.embers*Th.priceBonusPerEmber});i.on(`order:completed`,({result:e})=>{n.orders++,n.earned+=e.payment.total}),this.runtimes.set(t,{id:t,def:r,state:n,bus:i,progress:a,market:o,crew:s,shop:c})}};function Oh(e,t,n,r){return new Dh(e,t,n,r)}function kh(e,t){e.tick(t)}var Ah={minIntervalSec:180},jh={village:`⌂`,mountain:`▲`,forest:`♣`,orcCamp:`⚑`},Mh=`http://www.w3.org/2000/svg`;function Nh(e){return $(`span`,{class:`map__tag`},e)}function Ph(e,t,n=!1){return $(`div`,{class:`map__tile`},$(`b`,{class:`map__tile-value`},...n?[$(`span`,{class:`coin`})]:[],t),$(`span`,{class:`map__tile-label`},e))}function Fh(e,t,n,r){let i=t>=n,a=$(`div`,{class:`map__req-fill`});return a.style.transform=`scaleX(${n<=0?1:Math.min(1,t/n)})`,$(`div`,{class:`map__req${i?` map__req--done`:``}`},$(`span`,{class:`map__req-label`},`${i?`✔`:`✖`} ${e}`),$(`span`,{class:`map__req-num`},...r?[$(`span`,{class:`coin`})]:[],`${Math.min(t,n)} / ${n}`),$(`div`,{class:`map__req-bar`},a))}var Ih=class{deps;root;board=$(`div`,{class:`map__board`});info=$(`div`,{class:`map__info`,id:`map-info`});selected;constructor(e){this.deps=e,this.selected=e.world.save.shops.active;let t=$(`button`,{class:`icon-btn workshop__close`,type:`button`,id:`map-close`,"aria-label":L(`map.close`)},`✕`);t.addEventListener(`click`,()=>e.onClose());let n=$(`div`,{class:`panel workshop map`},$(`h2`,{class:`workshop__title`},L(`map.title`)),t,this.board,this.info);this.root=$(`div`,{class:`modal`},n),this.root.addEventListener(`pointerdown`,t=>{t.target===this.root&&e.onClose()}),this.render()}render(){this.board.replaceChildren(this.roads(),...Uf.map(e=>this.node(e))),this.info.replaceChildren(...this.details(this.selected))}roads(){let e=document.createElementNS(Mh,`svg`);e.setAttribute(`class`,`map__roads`),e.setAttribute(`viewBox`,`0 0 100 100`),e.setAttribute(`preserveAspectRatio`,`none`);for(let t=1;t<Uf.length;t++){let n=Gf[Uf[t-1]].map,r=Gf[Uf[t]].map,i=document.createElementNS(Mh,`line`);i.setAttribute(`x1`,String(n.x)),i.setAttribute(`y1`,String(n.y)),i.setAttribute(`x2`,String(r.x)),i.setAttribute(`y2`,String(r.y)),e.append(i)}return e}node(e){let t=this.deps.world.status(e),n=this.deps.world.openBlock(e),r=t.active?`active`:t.owned?t.running?`running`:`owned`:n===null?`available`:`locked`,i=$(`button`,{class:`map__node map__node--${r}${e===this.selected?` map__node--selected`:``}`,type:`button`,id:`map-node-${e}`},$(`span`,{class:`map__icon`},jh[e]),$(`span`,{class:`map__name`},R(`shop.${e}`)),...r===`locked`?[$(`span`,{class:`map__lock`},`🔒 ${Gf[e].repRequired}`)]:[]),a=Gf[e].map;return i.style.left=`${a.x}%`,i.style.top=`${a.y}%`,i.addEventListener(`click`,()=>{this.deps.onClick(),this.selected=e,this.render()}),i}details(e){let{world:t}=this.deps,n=Gf[e],r=t.status(e),i=this.state(e),a=Nd.filter(e=>(n.customers[e]??0)>0).map(e=>Nh(R(`race.${e}`))),o=Object.keys(n.specialty).map(e=>Nh(R(`weapon.${e}`))),s=[];n.ingotCostMult<1&&s.push($(`span`,{class:`map__perk`},`▼ ${L(`map.ingots`,{pct:Math.round((1-n.ingotCostMult)*100)})}`)),n.customerDelayMult<1&&s.push($(`span`,{class:`map__perk`},`▲ ${L(`map.flow`,{mult:Math.round(10/n.customerDelayMult)/10})}`));let c=[$(`div`,{class:`map__head`},$(`span`,{class:`map__icon`},jh[e]),$(`span`,{class:`map__title`},R(`shop.${e}`)),$(`span`,{class:`map__badge map__badge--${i}`},L(`map.badge.${i}`))),$(`p`,{class:`map__desc`},R(`shop.${e}.desc`)),$(`dl`,{class:`map__facts`},$(`dt`,{},L(`map.customers`)),$(`dd`,{},...a),$(`dt`,{},L(`map.specialty`)),$(`dd`,{},...o.length?o:[$(`span`,{class:`map__none`},L(`map.specialty.none`))]))];s.length&&c.push($(`div`,{class:`map__perks`},...s));let l=t.runtime(e);return r.owned&&l?(c.push($(`div`,{class:`map__tiles`},Ph(L(`map.tile.crew`),`${r.workers}/${yf.length}`),Ph(L(`map.tile.orders`),String(l.state.orders)),Ph(L(`map.tile.earned`),String(Math.round(l.state.earned)),!0),Ph(L(`map.tile.income`),r.automated?`+${r.netPerMin}`:`—`,r.automated))),r.automated||c.push($(`p`,{class:`map__tip`},L(`map.hint`)))):c.push($(`div`,{class:`map__reqs`},Fh(L(`map.req.rep`),t.rep.value,n.repRequired,!1),Fh(L(`map.req.gold`),Math.floor(t.wallet.gold),n.openCost,!0))),r.active||c.push(this.action(e)),c}state(e){let t=this.deps.world.status(e);return t.active?`here`:t.owned?t.automated?`auto`:`idle`:this.deps.world.openBlock(e)===null?`available`:`locked`}action(e){let{world:t}=this.deps;if(t.status(e).owned){let t=$(`button`,{class:`btn btn--primary`,type:`button`,id:`map-travel`},L(`map.travel`));return t.addEventListener(`click`,()=>this.deps.onTravel(e)),t}let n=t.openBlock(e),r=$(`button`,{class:`btn btn--primary`,type:`button`,id:`map-open`},`${n===null?``:`🔒 `}${L(`map.open`)} · `,$(`span`,{class:`coin`}),String(Gf[e].openCost));return n!==null&&r.setAttribute(`disabled`,``),r.addEventListener(`click`,()=>{t.open(e)&&(this.deps.onClick(),this.render())}),r}},Lh=[`achievements`,`quests`,`reforge`],Rh=class{d;root;list=$(`div`,{class:`workshop__list`});tabs=new Map;tab=`achievements`;constructor(e){this.d=e;let t=$(`div`,{class:`workshop__tabs`});for(let n of Lh){let r=$(`button`,{class:`tab`,type:`button`,id:`journal-tab-${n}`},R(`journal.tab.${n}`));r.addEventListener(`click`,()=>{e.onClick(),this.tab=n,this.render()}),this.tabs.set(n,r),t.append(r)}let n=$(`button`,{class:`icon-btn workshop__close`,type:`button`,id:`journal-close`,"aria-label":L(`workshop.close`)},`✕`);n.addEventListener(`click`,()=>e.onClose());let r=$(`div`,{class:`panel workshop journal`},$(`h2`,{class:`workshop__title`},L(`journal.title`)),n,t,this.list);this.root=$(`div`,{class:`modal`,id:`journal`},r),this.root.addEventListener(`pointerdown`,t=>{t.target===this.root&&e.onClose()}),this.render()}render(){for(let[e,t]of this.tabs)t.classList.toggle(`tab--active`,e===this.tab);let e=this.tab===`achievements`?this.achievements():this.tab===`quests`?this.quests():this.d.reforge();this.list.replaceChildren(...e)}achievements(){let e=this.d.tracker;return[$(`p`,{class:`journal__summary`},L(`journal.achCount`,{n:bh.filter(t=>e.unlocked(t)).length,total:bh.length})),...bh.map(t=>{let n=Sh[t],r=e.unlocked(t),i=$(`div`,{class:`wbar__fill`});i.style.transform=`scaleX(${e.progress(t)})`;let a=Math.min(n.target,Math.floor(e.value(n.metric)));return $(`div`,{class:`shop-row journal__row${r?` journal__row--done`:``}`},$(`div`,{class:`journal__icon`},r?`🏆`:`·`),$(`div`,{class:`journal__info`},$(`b`,{},R(`ach.${t}.name`)),$(`small`,{},R(`ach.${t}.desc`)),r?``:$(`div`,{class:`journal__progress`},$(`div`,{class:`wbar`},i),$(`small`,{},`${a}/${n.target}`))),$(`span`,{class:`chip`},`+${n.gems} 💎`))})]}quests(){return mm.map(e=>{let t=hm[e],n=this.d.questsDone.includes(e),r=this.d.rank>=t.minRank,i=r||n?R(`quest.${e}.name`):`???`,a=n?`«${R(`quest.${e}.done`)}»`:r?L(`journal.questWaiting`,{weapon:R(`weapon.${t.weapon}`),material:R(`material.${t.material}`),tier:R(`quality.${t.minTier}`)}):L(`journal.questLocked`,{rank:R(`rank.${Zp[t.minRank]?.id??`novice`}`)});return $(`div`,{class:`shop-row journal__row${n?` journal__row--done`:r?``:` shop-row--locked`}`},$(`div`,{class:`journal__icon`},n?`✔`:r?`★`:`?`),$(`div`,{class:`journal__info`},$(`b`,{},i),$(`small`,{},a)))})}},zh=e=>Math.round(e*100);function Bh(e){let{preview:t}=e,n=[$(`p`,{class:`reforge__text`},L(`reforge.text`)),$(`p`,{class:`reforge__keep`},L(`reforge.keep`)),$(`div`,{class:`chip reforge__current`},L(`reforge.current`,{embers:e.embers,bonus:zh(e.embers*Th.priceBonusPerEmber)}))];if(e.rank<Th.minRank)return[...n,$(`p`,{class:`reforge__locked`},L(`reforge.locked`,{rank:R(`rank.${Zp[Th.minRank]?.id??`master`}`)}))];if(t.gain<=0)return[...n,$(`p`,{class:`reforge__locked`},L(`reforge.noGain`))];let r=$(`div`,{class:`reforge__actions`}),i=()=>{let t=$(`button`,{class:`btn btn--primary`,type:`button`,id:`reforge-yes`},L(`reforge.yes`)),n=$(`button`,{class:`btn`,type:`button`,id:`reforge-no`},L(`reforge.no`));t.addEventListener(`click`,()=>e.onReforge()),n.addEventListener(`click`,()=>{e.onClick(),a()}),r.replaceChildren($(`p`,{class:`reforge__confirm`},L(`reforge.confirm`)),$(`div`,{class:`reforge__buttons`},n,t))},a=()=>{let t=$(`button`,{class:`btn btn--primary`,type:`button`,id:`reforge-button`},`🔥 ${L(`reforge.button`)}`);t.addEventListener(`click`,()=>{e.onClick(),i()}),r.replaceChildren(t)};a();let o=$(`p`,{class:`reforge__gain`},L(`reforge.gain`,{gain:t.gain,bonus:zh(t.priceBonus),gold:t.startGold}));return[...n,o,r]}function Vh(e){return e>=Th.minRank}function Hh(e){let t=Eh(e.prestige.runEarned),n=e.prestige.embers+t;return{gain:t,total:n,priceBonus:n*Th.priceBonusPerEmber,startGold:op.gold+n*Th.startGoldPerEmber}}function Uh(e){let t=Hh(e);return e.prestige={count:e.prestige.count+1,embers:t.total,runEarned:0},e.wallet.gold=t.startGold,e.reputation=0,e.stock={...op.stock},e.recipes=[...lp],e.shops=Rp(),e.events.nextSec=Bp.firstEventSec,e.quests.sinceSpecial=0,t}var Wh={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Gh=class{down=new Set;enabled=!0;constructor(){window.addEventListener(`keydown`,this.onDown),window.addEventListener(`keyup`,this.onUp),window.addEventListener(`blur`,this.onBlur)}read(e){if(e.x=0,e.y=0,!this.enabled)return e;for(let t of this.down){let n=Wh[t];n&&(e.x+=n[0],e.y+=n[1])}let t=Math.hypot(e.x,e.y);return t>1&&(e.x/=t,e.y/=t),e}onDown=e=>{e.code in Wh&&(this.enabled&&e.preventDefault(),this.down.add(e.code))};onUp=e=>{this.down.delete(e.code)};onBlur=()=>{this.down.clear()};dispose(){window.removeEventListener(`keydown`,this.onDown),window.removeEventListener(`keyup`,this.onUp),window.removeEventListener(`blur`,this.onBlur)}},Kh=e=>e>=0?`+${e}`:`−${-e}`,qh=class{d;root;body=$(`div`,{class:`d20__body`});die=$(`div`,{class:`d20-die`},$(`span`,{},`20`));choiceId=``;lastRoll=null;constructor(e){this.d=e;let t=e.def.id;this.root=$(`div`,{class:`modal`},$(`div`,{class:`panel d20`,id:`d20-panel`},$(`div`,{class:`d20__gm`},`🎲 ${L(`d20.gm`)}`),$(`h2`,{class:`d20__title`},R(`d20.${t}.title`)),$(`p`,{class:`d20__text`},R(`d20.${t}.text`)),this.body)),this.showChoices()}showChoices(){let e=this.d.def.id,t=this.d.def.choices.map((t,n)=>{let r=t.stat===null?L(`d20.noRoll`):`${R(`d20.stat.${t.stat}`)} ${Kh(this.d.modifier(t.stat).total)} · ${L(`d20.dc`,{dc:t.dc})}`,i=$(`button`,{class:`btn d20__choice`,type:`button`},$(`span`,{},R(`d20.${e}.${t.id}`)),$(`small`,{},r));return i.addEventListener(`click`,()=>this.choose(n,t.id)),i});this.body.replaceChildren($(`div`,{class:`d20__choices`},...t))}choose(e,t){this.d.sfx.click(),this.choiceId=t;let n=this.d.onChoose(e);n?this.animate(n):this.showOutcome(null)}animate(e){this.lastRoll=e,this.body.replaceChildren($(`div`,{class:`d20__stage`},this.die)),this.die.classList.remove(`d20-die--crit`,`d20-die--fumble`),this.die.classList.add(`d20-die--rolling`),this.d.sfx.dice();let t=this.die.firstElementChild,n=setInterval(()=>t.textContent=String(1+Math.floor(Math.random()*Bp.sides)),70);setTimeout(()=>{clearInterval(n),t.textContent=String(e.natural),this.die.classList.remove(`d20-die--rolling`),e.outcome===`crit`&&this.die.classList.add(`d20-die--crit`),e.outcome===`fumble`&&this.die.classList.add(`d20-die--fumble`),this.d.sfx.fanfare(e.outcome===`crit`||e.outcome===`success`),this.showOutcome(e)},Bp.rollAnimSec*1e3)}showOutcome(e){let t=e?.outcome??`success`,n=[];if(e){let r=e.parts.map(e=>`${Kh(e.value)} ${R(`d20.mod.${e.source}`)}`).join(` `);n.push($(`div`,{class:`d20__stage`},this.die),$(`div`,{class:`d20__math`},`${e.natural}${r?` ${r}`:``} = ${e.total} · ${L(`d20.dc`,{dc:e.dc})}`),$(`div`,{class:`d20__outcome d20__outcome--${t}`},R(`d20.outcome.${t}`)))}n.push($(`p`,{class:`d20__story`},R(`d20.${this.d.def.id}.${this.choiceId}.${t}`)));let r=$(`div`,{class:`d20__actions`});if(e&&this.d.canReroll()){let e=$(`button`,{class:`btn`,type:`button`,id:`d20-reroll`},L(`d20.reroll`,{gems:Bp.rerollGems}));this.d.gems()<Bp.rerollGems&&e.setAttribute(`disabled`,``),e.addEventListener(`click`,()=>void this.reroll(!1));let t=$(`button`,{class:`btn`,type:`button`,id:`d20-reroll-ad`},L(`d20.rerollAd`));t.addEventListener(`click`,()=>void this.reroll(!0)),r.append(e,t)}let i=$(`button`,{class:`btn btn--primary`,type:`button`,id:`d20-accept`},L(`d20.accept`));i.addEventListener(`click`,()=>this.confirm()),r.append(i),n.push(r),this.body.replaceChildren(...n)}async reroll(e){for(let e of this.body.querySelectorAll(`button`))e.setAttribute(`disabled`,``);let t=await this.d.onReroll(e);t?this.animate(t):this.showOutcome(this.lastRoll)}confirm(){this.d.sfx.click();let e=this.d.onConfirm(),t=e?Jh(e):[],n=$(`button`,{class:`btn btn--primary`,type:`button`,id:`d20-close`},L(`d20.continue`));n.addEventListener(`click`,()=>this.d.onClose()),this.body.replaceChildren($(`ul`,{class:`d20__gains`},...(t.length?t:[L(`d20.gain.none`)]).map(e=>$(`li`,{},e))),$(`div`,{class:`d20__actions`},n))}};function Jh(e){let t=[],n=e=>e>=0?`+`:`−`;return e.gold&&t.push(L(`d20.gain.gold`,{sign:n(e.gold),n:Math.abs(e.gold)})),e.rep&&t.push(L(`d20.gain.rep`,{sign:n(e.rep),n:Math.abs(e.rep)})),e.gems&&t.push(L(`d20.gain.gems`,{n:e.gems})),e.ingots&&e.material&&t.push(L(`d20.gain.ingots`,{n:e.ingots,material:R(`material.${e.material}`)})),e.mood&&t.push(L(`d20.gain.mood`,{sign:n(e.mood),n:Math.abs(e.mood)})),t}var Yh=[{id:`accept`,trigger:`order:accepted`,target:`order-accept`},{id:`walk`,trigger:`station:started`,target:`craft-pad`},{id:`play`,trigger:`station:finished`,target:`craft-pad`},{id:`finish`,trigger:`order:completed`,target:null},{id:`workshop`,trigger:`workshop:opened`,target:`workshop-button`}],Xh=class{state;onChange=()=>{};constructor(e){this.state=e}get active(){return!this.state.done}get current(){return this.state.done?null:Yh[this.state.step]??null}get index(){return this.state.step}notify(e){this.current?.trigger===e&&(this.state.step++,this.state.step>=Yh.length&&(this.state.done=!0),this.onChange(this.current,this.state.step))}skip(){this.state.done||(this.state.done=!0,this.onChange(null,this.state.step))}restart(){this.state.step=0,this.state.done=!1,this.onChange(this.current,0)}},Zh=.25,Qh=`tut-target`,$h=class{touch;root;text=$(`div`,{class:`coach__text`});counter=$(`div`,{class:`coach__step`});step=null;highlighted=null;pollSec=0;constructor(e,t,n){this.touch=n;let r=$(`button`,{class:`btn btn--small coach__skip`,type:`button`,id:`tutorial-skip`},L(`tut.skip`));r.addEventListener(`click`,t),this.root=$(`div`,{class:`coach`,id:`tutorial`},this.counter,this.text,r),this.root.hidden=!0,e.append(this.root)}show(e,t){if(this.step=e,this.setHighlight(null),this.root.hidden=e===null,!e)return;this.counter.textContent=L(`tut.counter`,{n:t+1,total:Yh.length});let n=`tut.${e.id}.touch`;this.text.textContent=this.touch&&R(n)!==n?R(n):R(`tut.${e.id}`),this.root.classList.remove(`coach--in`),this.root.offsetWidth,this.root.classList.add(`coach--in`),this.pollSec=Zh}update(e){if(!this.step?.target||(this.pollSec+=e,this.pollSec<Zh))return;this.pollSec=0;let t=document.getElementById(this.step.target);this.setHighlight(t&&!t.closest(`[hidden]`)?t:null)}setHighlight(e){e!==this.highlighted&&(this.highlighted?.classList.remove(Qh),e?.classList.add(Qh),this.highlighted=e)}dispose(){this.setHighlight(null),this.root.remove()}};function eg(e){let t=$(`button`,{class:`btn btn--primary pause__resume`,type:`button`,id:`pause-resume`},L(`pause.resume`));t.addEventListener(`click`,()=>e.onClose());let n=e.toggles.map(t=>{let n=$(`button`,{class:`btn btn--small pause__toggle`,type:`button`,id:`pause-${t.key.replace(`settings.`,``)}`}),r=()=>{n.textContent=`${t.icon} ${L(t.key)}: ${L(t.get()?`pause.on`:`pause.off`)}`,n.classList.toggle(`pause__toggle--off`,!t.get())};return n.addEventListener(`click`,()=>{t.set(!t.get()),e.onClick(),r()}),r(),n}),r=tg(`pause-scale`,Wp.map((e,t)=>({label:R(`pause.scale.${t}`),value:e})),e.uiScale,t=>{e.onClick(),e.setUiScale(t)}),i=tg(`pause-lang`,ke.map(e=>({label:R(`lang.${e}`),value:e})),I,t=>e.setLocale(t)),a=$(`button`,{class:`btn btn--small`,type:`button`,id:`pause-tutorial`},L(`pause.tutorial`));a.addEventListener(`click`,()=>e.replayTutorial());let o=$(`div`,{class:`modal`,id:`pause-menu`},$(`div`,{class:`panel pause`},$(`h2`,{class:`workshop__title`},L(`pause.title`)),t,$(`div`,{class:`pause__grid`},...n),$(`div`,{class:`pause__row`},$(`span`,{},L(`pause.scale`)),r),$(`div`,{class:`pause__row`},$(`span`,{},L(`pause.language`)),i),a,$(`p`,{class:`pause__hint`},L(`pause.hint`))));return o.addEventListener(`pointerdown`,t=>{t.target===o&&e.onClose()}),o}function tg(e,t,n,r){let i=$(`div`,{class:`segmented`,id:e}),a=t.map(e=>{let t=$(`button`,{class:`segmented__btn`,type:`button`},e.label);return t.addEventListener(`click`,()=>{r(e.value),o()}),t}),o=()=>a.forEach((e,r)=>e.classList.toggle(`segmented__btn--on`,t[r]?.value===n()));return o(),i.append(...a),i}var ng=class{platform;canvas;uiRoot;bus=new e;save;rng;renderer;forge;rig;audio;world=null;shopView=null;player=null;moveKeys=null;moveInput={x:0,y:0};dynamicObstacles=[];shopUi=null;sfxDirector=null;hud=null;settingsBar=null;tutorial=null;coach=null;shopOffs=[];pauseOpen=!1;modal=null;sfx=null;bank=new E;debug=null;quality=Te;detector=new Od;governor=new kd;modalWas=!1;modalFrame=0;loop=new r(e=>this.update(e),e=>this.render(e));holds=new Set;autosaveTimer=0;inGameplay=!1;firstFrameSent=!1;pausedAt=0;sceneShop=`village`;traveling=!1;lastInterstitial=0;fade=$(`div`,{class:`fade-screen`});constructor(e,t,n){this.platform=e,this.canvas=t,this.uiRoot=n}async start(){await this.platform.init();let e=await this.platform.load();this.save=e??Kp(Date.now(),Math.random()*2**32>>>0),this.rng=new i(this.save.rngState),Oe(F(this.save.settings.language??this.platform.getLanguage())),this.applyUiScale();let t=Se[this.quality];this.renderer=new Ad(this.canvas,t),this.sceneShop=this.save.shops.active,this.forge=new Dd(this.rng,t,wu[this.sceneShop]),this.rig=new hu(1,this.canvas),this.rig.shakeEnabled=this.save.settings.cameraShake,this.audio=new a(this.save.settings.musicOn,this.save.settings.sfxOn),this.platform.isAudioAllowed()||this.audio.suspend(`muted`),this.platform.onAudioAllowedChange(e=>e?this.audio.resume(`muted`):this.audio.suspend(`muted`)),new URLSearchParams(location.search).has(`debug`)&&(this.debug=new Jp(this.uiRoot)),this.bindPlatformEvents(),window.addEventListener(`resize`,this.onResize),this.onResize(),this.loop.start(),Vm(this.uiRoot,()=>this.enterForge()),this.platform.loadingFinished()}enterForge(){this.audio.unlock();let e=globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1;this.world=Oh(this.save,this.bus,this.rng,e),this.sfx=new l(this.audio,this.bank);let t=this.audio.sfxBus?.context;t&&this.bank.load(t).then(()=>this.sfx?.ambience(!0,this.modal!==null)),this.bindWorkerPicking(),this.moveKeys=new Gh,this.buildHud(),this.bus.on(`gems:changed`,({gems:e})=>this.hud?.setGems(e));let n=()=>void this.persist();this.bus.on(`reputation:changed`,({reputation:e})=>this.hud?.setReputation(e)),this.bus.on(`gold:changed`,({gold:e})=>this.hud?.setGold(e));for(let e of[`upgrade:bought`,`recipe:unlocked`,`crew:changed`,`crew:payday`,`order:completed`,`shop:opened`,`shop:switched`,`d20:resolved`,`quest:finished`])this.bus.on(e,n);this.bus.on(`shop:opened`,()=>this.platform.celebrate()),this.bus.on(`achievement:unlocked`,({id:e,gems:t})=>{Cm(this.uiRoot,L(`toast.achievement`,{name:R(`ach.${e}.name`),gems:t}),`toast--big`),this.sfx?.fanfare(!0),this.persist()}),this.bus.on(`shop:opened`,({shop:e})=>Cm(this.uiRoot,L(`toast.shopOpened`,{name:R(`shop.${e}`)}),`toast--big`)),this.settingsBar=this.buildSettings(),this.uiRoot.append(this.settingsBar,this.fade),this.tutorial=new Xh(this.save.tutorial),this.coach=new $h(this.uiRoot,()=>this.tutorial?.skip(),rg()),this.tutorial.onChange=(e,t)=>{this.coach?.show(e,t),e||Cm(this.uiRoot,L(`tut.done`),`toast--big`),this.persist()},this.coach.show(this.tutorial.current,this.tutorial.index),window.addEventListener(`keydown`,this.onPauseKey),this.mountShop(),this.setGameplay(!0),this.checkOffline(this.save.savedAt)}prepareTour(){let e=this.world;if(!e)return;let t=Uf.reduce((e,t)=>e+Gf[t].openCost,0),n=Math.max(...Uf.map(e=>Gf[e].repRequired));e.wallet.gold<t&&e.wallet.add(t),e.rep.value<n&&e.rep.change(n-e.rep.value);for(let t of Uf)e.open(t);this.save.tutorial.done=!0}mountShop(){let e=this.world,t=this.sfx;if(!e||!t)return;let n=e.active;this.sceneShop!==n.id&&(this.forge.dispose(),this.sceneShop=n.id,this.forge=new Dd(this.rng,Se[this.quality],wu[n.id])),this.player=new Zf(n.shop,n.bus);let r=this.player;this.shopView=new ap(n.shop,this.forge,this.rig,n.bus,this.rng,n.crew,r,this.bus,Se[this.quality]),this.shopUi=new Dm(n.shop,this.uiRoot,n.bus,this.bus,()=>t.click(),t=>e.inventory.count(t),r),this.sfxDirector=new M(t,n.shop,n.bus,this.bus),this.hud?.setShopName(R(`shop.${n.id}`)),this.rig.clearFocus();let i=e=>()=>this.tutorial?.notify(e);this.shopOffs=[`order:accepted`,`station:started`,`station:finished`,`order:completed`].map(e=>n.bus.on(e,i(e)))}buildHud(){this.hud=new nm(this.uiRoot,()=>this.openWorkshop(),()=>this.openCrew(),()=>this.openMap(),()=>this.openJournal()),this.hud.setGold(this.save.wallet.gold),this.hud.setReputation(this.save.reputation),this.hud.setGems(this.save.wallet.gems),this.world&&this.hud.setShopName(R(`shop.${this.world.active.id}`))}unmountShop(){for(let e of this.shopOffs)e();this.shopOffs=[],this.shopView?.dispose(),this.shopView=null,this.player?.dispose(),this.player=null,this.shopUi?.dispose(),this.shopUi=null,this.sfxDirector?.dispose(),this.sfxDirector=null}async travel(e){let t=this.world;t&&!this.traveling&&(this.traveling=!0,this.closeModal(),this.fade.style.setProperty(`--fade`,`${Kf.fadeSec}s`),this.fade.classList.add(`fade-screen--on`),await new Promise(e=>setTimeout(e,Kf.fadeSec*1e3)),t.switchTo(e)&&(this.unmountShop(),this.mountShop(),await this.maybeInterstitial()),this.fade.classList.remove(`fade-screen--on`),this.traveling=!1)}async maybeInterstitial(){let e=Date.now();if(!(e-this.lastInterstitial<Ah.minIntervalSec*1e3)){this.lastInterstitial=e,this.setGameplay(!1),this.hold(`ad`);try{await this.platform.showInterstitial()}catch(e){console.warn(`interstitial failed`,e)}this.release(`ad`),this.setGameplay(!0)}}openEvent(){let e=this.world,t=e?.events.pending;if(!e||!t)return;let n=e.events,r=new qh({def:t.def,modifier:t=>ph(t,{rank:e.rep.rank,workers:e.crew.workers,clerk:e.crew.at(`counter`)!==null}),gems:()=>e.wallet.gems,onChoose:e=>n.choose(e),canReroll:()=>n.canReroll,onReroll:async e=>e&&!await this.showRewarded(`d20_reroll`)?null:n.reroll(e),onConfirm:()=>n.confirm(),onClose:()=>this.closeModal(),sfx:{dice:()=>this.sfx?.dice(),fanfare:e=>this.sfx?.fanfare(e),click:()=>this.sfx?.click()}});this.openModal(r.root)}openJournal(){let e=this.world;if(!e||this.modal||this.traveling)return;let t=this.save,n=new Rh({tracker:e.achievements,questsDone:t.quests.done,rank:e.rep.rank,reforge:()=>Bh({rank:e.rep.rank,embers:t.prestige.embers,preview:Hh(t),onClick:()=>this.sfx?.click(),onReforge:()=>void this.reforge()}),onClick:()=>this.sfx?.click(),onClose:()=>this.closeModal()});this.openModal(n.root)}async reforge(){let e=this.world;if(!e||this.traveling||!Vh(e.rep.rank))return;this.traveling=!0,this.closeModal(),this.sfx?.fanfare(!0),this.fade.style.setProperty(`--fade`,`${Kf.fadeSec}s`),this.fade.classList.add(`fade-screen--on`),await new Promise(e=>setTimeout(e,Kf.fadeSec*1e3)),this.unmountShop(),e.dispose();let t=Uh(this.save),n=globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1;this.world=Oh(this.save,this.bus,this.rng,n),this.mountShop(),this.hud?.setGold(this.save.wallet.gold),this.hud?.setReputation(this.save.reputation),this.bus.emit(`prestige:done`,{embers:t.total,count:this.save.prestige.count}),Cm(this.uiRoot,L(`toast.reforge`,{embers:t.total}),`toast--big`),this.platform.celebrate(),await this.persist(),this.fade.classList.remove(`fade-screen--on`),this.traveling=!1}openMap(){let e=this.world;if(!e||this.modal||this.traveling)return;let t=new Ih({world:e,onClick:()=>this.sfx?.click(),onClose:()=>this.closeModal(),onTravel:e=>void this.travel(e)});this.openModal(t.root)}checkOffline(e){let t=this.world;if(!t)return;let n=Bm(this.save.shops,(Date.now()-e)/1e3);if(!n)return;this.closeModal();let r=Rm({report:n,rewardedMult:jf.rewardedMult,onRewarded:()=>this.showRewarded(`offline_x2`),onCollect:e=>{t.wallet.add(n.total*e),this.closeModal()}});this.openModal(r)}openWorkshop(){let e=this.world;if(!e||this.modal||e.shop.phase===`crafting`)return;let t=new km({market:e.market,progress:e.progress,inventory:e.inventory,onClick:()=>this.sfx?.click(),onClose:()=>this.closeModal()});this.openModal(t.root),this.tutorial?.notify(`workshop:opened`)}openCrew(e){let t=this.world;if(!t||this.modal)return;let n=new Im({crew:t.crew,onClick:()=>this.sfx?.click(),onClose:()=>this.closeModal(),onRewardedRefresh:()=>this.showRewarded(`crew_refresh`),focusId:e});this.openModal(n.root)}bindWorkerPicking(){let e=0,t=0;this.canvas.addEventListener(`pointerdown`,n=>{e=n.clientX,t=n.clientY}),this.canvas.addEventListener(`pointerup`,n=>{if(Math.hypot(n.clientX-e,n.clientY-t)>ge.clickSlopPx||!this.shopView)return;let r=this.canvas.getBoundingClientRect(),i=(n.clientX-r.left)/r.width*2-1,a=-((n.clientY-r.top)/r.height)*2+1,o=this.shopView.pickWorker(i,a,this.rig.camera);if(o!==null){this.openCrew(o);return}let s=this.modal||this.traveling?null:this.shopView.pickFloor(i,a,this.rig.camera);s&&this.player?.avatar.moveTo(s.x,s.z)})}openModal(e){this.sfx?.click(),this.modal=e,this.uiRoot.append(e),this.shopUi&&(this.shopUi.paused=!0),this.sfx?.ambience(!0,!0),this.bus.emit(`ui:modal`,{open:!0})}async showRewarded(e){let t=this.inGameplay;this.setGameplay(!1),this.hold(`ad`);let n=!1;try{n=await this.platform.showRewarded(e)}catch(e){console.warn(`rewarded failed`,e)}return this.release(`ad`),t&&this.setGameplay(!0),n}hold(e){this.holds.has(e)||(this.holds.add(e),this.loop.stop(),this.audio.suspend(e),this.bus.emit(`game:paused`,{reason:e}))}release(e){this.holds.delete(e)&&(this.audio.resume(e),this.holds.size===0&&this.loop.start(),this.bus.emit(`game:resumed`,{reason:e}))}openPause(){if(!this.world||this.modal||this.traveling)return;let e=this.save.settings,t=eg({toggles:this.toggles(),uiScale:()=>e.uiScale,setUiScale:t=>{e.uiScale=t,this.applyUiScale()},setLocale:e=>this.switchLocale(e),replayTutorial:()=>{this.closeModal(),this.tutorial?.restart()},onClick:()=>this.sfx?.click(),onClose:()=>this.closeModal()});this.openModal(t),this.pauseOpen=!0,this.setGameplay(!1)}onPauseKey=e=>{!Gp.includes(e.code)||e.repeat||this.traveling||(this.pauseOpen?this.closeModal():this.modal||this.openPause())};applyUiScale(){document.documentElement.style.setProperty(`--ui-scale`,String(this.save.settings.uiScale))}switchLocale(e){this.save.settings.language=e,Oe(e),this.closeModal(),this.hud?.dispose(),this.buildHud(),this.settingsBar?.remove(),this.settingsBar=this.buildSettings(),this.uiRoot.append(this.settingsBar),this.unmountShop(),this.mountShop(),this.coach?.show(this.tutorial?.current??null,this.tutorial?.index??0),this.openPause()}closeModal(){this.modal&&(this.pauseOpen&&(this.pauseOpen=!1,this.setGameplay(!0)),this.sfx?.click(),this.modal.remove(),this.modal=null,this.shopUi&&(this.shopUi.paused=!1,this.shopUi.refresh()),this.sfx?.ambience(!0,!1),this.persist(),this.bus.emit(`ui:modal`,{open:!1}))}buildSettings(){let[,e]=this.toggles(),t=im(e?[e]:[]),n=$(`button`,{class:`icon-btn`,type:`button`,id:`pause-button`,"aria-label":L(`hud.pause`)},`❚❚`);return n.title=L(`hud.pause`),n.addEventListener(`click`,()=>this.openPause()),t.append(n),t}toggles(){let e=this.save.settings;return[{key:`settings.music`,icon:`♫`,get:()=>e.musicOn,set:t=>(this.audio.setMusic(t),e.musicOn=t)},{key:`settings.sfx`,icon:`🔊`,get:()=>e.sfxOn,set:t=>(this.audio.setSfx(t),e.sfxOn=t)},{key:`settings.shake`,icon:`〰`,get:()=>e.cameraShake,set:t=>(this.rig.shakeEnabled=t,e.cameraShake=t)}]}setGameplay(e){e!==this.inGameplay&&(this.inGameplay=e,e?this.platform.gameplayStart():this.platform.gameplayStop())}bindPlatformEvents(){this.platform.onPause(()=>{this.holds.has(`platform`)||(this.pausedAt=Date.now(),this.world?.shop.release(),this.hold(`platform`),this.persist())}),this.platform.onResume(()=>{this.holds.has(`platform`)&&(this.release(`platform`),this.pausedAt>0&&!this.holds.has(`ad`)&&this.checkOffline(this.pausedAt),this.pausedAt=0)})}update(e){let t=e.delta;this.adaptQuality(t),!this.modal&&!this.traveling&&this.world&&kh(this.world,t);let n=this.world;if(n?.events.pending&&!this.modal&&!this.traveling&&this.openEvent(),n){let e=n.shop.phase!==`crafting`;this.hud?.setWorkshopEnabled(e),this.hud?.setMapEnabled(e||n.crew.fullyAutomated)}this.updatePlayer(t),this.coach?.update(t),this.shopView?.update(t),this.shopUi?.update(),this.sfxDirector?.update(),this.rig.update(t),this.forge.update(t),this.autosaveTimer+=t,this.autosaveTimer>=20&&(this.autosaveTimer=0,this.persist())}updatePlayer(e){let t=this.player;if(!t||!this.shopView)return;this.moveKeys&&(this.moveKeys.enabled=!this.modal&&!this.traveling);let n=this.moveKeys?this.moveKeys.read(this.moveInput):this.moveInput;this.shopView.collectObstacles(this.dynamicObstacles),t.update(this.modal||this.traveling?0:e,n,this.rig.viewYaw,this.dynamicObstacles),this.rig.follow(t.avatar.x,t.avatar.z,Mf.cameraFollow)}adaptQuality(e){let t=this.modal!==null;t!==this.modalWas&&(this.modalWas=t,this.governor.reset());let n=this.detector.done?t?null:this.governor.sample(e,this.quality):this.detector.sample(e);n&&n!==this.quality&&this.setQuality(n)}skipFrame(){return!this.modal||!this.firstFrameSent?(this.modalFrame=0,!1):(this.modalFrame=(this.modalFrame+1)%Se[this.quality].modalFrameSkip,this.modalFrame!==0)}render(e){this.skipFrame()||(this.renderer.gl.render(this.forge.scene,this.rig.camera),this.firstFrameSent||(this.firstFrameSent=!0,this.platform.firstFrameReady(),document.getElementById(`loading`)?.classList.add(`loading--hidden`)),this.debug?.update(e.delta,{...this.renderer.stats,quality:this.quality}))}setQuality(e){this.quality=e;let t=Se[e];this.renderer.applyQuality(t),this.forge.applyQuality(t),this.shopView?.applyQuality(t),this.governor.reset(),this.onResize(),this.bus.emit(`quality:changed`,{level:e})}onResize=()=>{let e=window.innerWidth,t=window.innerHeight;this.renderer.resize(e,t),this.rig.setAspect(e/Math.max(t,1));let n=N.shortLandscape;this.rig.setViewShift(e>t&&t<=n.maxHeightPx?n.viewShift:0)};async persist(){this.save.savedAt=Date.now(),this.save.rngState=this.rng.getState();try{await this.platform.save(this.save)}catch(e){console.warn(`save failed`,e)}}};function rg(){return globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1}var ig=`modulepreload`,ag=function(e,t){return new URL(e,t).href},og={},sg={},cg=function(e){return e.pathname.endsWith(`.css`)},lg=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ug=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ag(t,n);let r=s(t),i=cg(r);return lg(og,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?sg[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ig,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete sg[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(sg[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function dg(e){switch(e){case`youtube`:return new(await(ug(async()=>{let{YouTubeAdapter:e}=await import(`./youtube-adapter-ZOa5KImy.js`);return{YouTubeAdapter:e}},__vite__mapDeps([0,1,2,3]),import.meta.url))).YouTubeAdapter;case`crazygames`:return new(await(ug(async()=>{let{CrazyGamesAdapter:e}=await import(`./crazygames-adapter-CFU7pOj6.js`);return{CrazyGamesAdapter:e}},__vite__mapDeps([4,1,3]),import.meta.url))).CrazyGamesAdapter;case`poki`:return new(await(ug(async()=>{let{PokiAdapter:e}=await import(`./poki-adapter-CsPraKJh.js`);return{PokiAdapter:e}},__vite__mapDeps([5,1,3]),import.meta.url))).PokiAdapter;case`playgama`:return new(await(ug(async()=>{let{PlaygamaAdapter:e}=await import(`./playgama-adapter-COsfFaNL.js`);return{PlaygamaAdapter:e}},__vite__mapDeps([6,1,2,3]),import.meta.url))).PlaygamaAdapter;default:return new(await(ug(async()=>{let{LocalAdapter:e}=await import(`./local-adapter-hQ1Z7puG.js`);return{LocalAdapter:e}},__vite__mapDeps([7,1]),import.meta.url))).LocalAdapter}}async function fg(){let e=document.getElementById(`game-canvas`),t=document.getElementById(`ui-root`);if(!(e instanceof HTMLCanvasElement)||!t)throw Error(`DOM roots missing`);let n=new ng(await dg(`local`),e,t);new URLSearchParams(location.search).has(`debug`)&&Object.assign(globalThis,{__game:n}),await n.start()}fg();export{ff as S,Cf as _,qp as a,Q as b,Np as c,lp as d,sp as f,yf as g,Wf as h,mm as i,hp as l,Uf as m,bh as n,Wp as o,op as p,nh as r,Bp as s,Yh as t,up as u,vf as v,_f as x,Sf as y};