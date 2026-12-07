(function(){var e={meshKey:`mesh/key`,meshLock:`mesh/lock`,meshLockShackle:`mesh/lock_shackle`,meshCarrot:`mesh/carrot`,meshClamp:`mesh/clamp`,meshMetalSleeve:`mesh/metal_sleeve`,texMatcapMetal:`tex/matcap_metal`,texLinen:`tex/linen`,texGlow:`tex/glow`,texSparkle:`tex/sparkle`,uiWordGood:`ui/word_good`,uiWordGreat:`ui/word_great`,uiWordPerfect:`ui/word_perfect`,uiWordExcellent:`ui/word_excellent`,uiTimerPill:`ui/timer_pill`,uiGlowWarning:`ui/glow_warning`,uiHand:`ui/hand`,uiLogo:`ui/logo`,uiEcButton:`ui/ec_button`,uiEcTimeout:`ui/ec_timeout`,fontMain:`font/lilita_one`,fontAlt:`font/fredoka_one`,sfxPop:`sfx/pop`,sfxPopAlt1:`sfx/pop_1`,sfxPopAlt2:`sfx/pop_2`,sfxMetalHit:`sfx/metal_hit`,sfxIceHit:`sfx/ice_hit`,sfxIceBreak:`sfx/ice_break`,sfxCollect:`sfx/collect`,sfxCombo:`sfx/combo`,sfxWin:`sfx/win`,sfxFail:`sfx/fail`,sfxTap:`sfx/tap`,sfxTick:`sfx/tick`,musicBgm:`music/bgm`},t=87.6/2-13,n=.02,r=.05,i=Math.PI/180;function a(e){return e*i}function o(e){let t=e%360;return t<0?t+360:t}function s(e){let t=o(e);return t>180&&(t-=360),t}var c=.15,l=.28;function u(e,t,n,r,i,s,c){let l=e-n,u=t-r,d=Math.abs(Math.sqrt(l*l+u*u)-i);if(c<=0||o(Math.atan2(u,l)*180/Math.PI-s)>=c)return d;let f=a(s),p=a(s+c),m=Math.hypot(e-(n+i*Math.cos(f)),t-(r+i*Math.sin(f))),h=Math.hypot(e-(n+i*Math.cos(p)),t-(r+i*Math.sin(p)));return m<h?m:h}function d(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>1e-12?((e-n)*o+(t-r)*s)/c:0;l<0?l=0:l>1&&(l=1);let u=e-(n+o*l),d=t-(r+s*l);return Math.sqrt(u*u+d*d)}function f(e,t,n,r,i){let a=1/0,o=n.length;if(o===2){let a=e-(n[0]+r),o=t-(n[1]+i);return Math.sqrt(a*a+o*o)}for(let s=0;s+3<o;s+=2){let o=d(e,t,n[s]+r,n[s+1]+i,n[s+2]+r,n[s+3]+i);o<a&&(a=o)}return a}function p(e,t,n,r,i,a){let o=1/0,s=0,c=n.length;for(let a=0;a+1<c;a+=2){let o=n[a]+r-e,c=n[a+1]+i-t,l=Math.sqrt(o*o+c*c);l>s&&(s=l)}if(c===2)o=s;else for(let a=0;a+3<c;a+=2){let s=d(e,t,n[a]+r,n[a+1]+i,n[a+2]+r,n[a+3]+i);s<o&&(o=s)}a[0]=o,a[1]=s}var m=[0,0],h=[];for(let e=0;e<360;e++)h.push(!1);function g(e,t,n,r,a,o,s){let c=r*i;return f(e+n*Math.cos(c),t+n*Math.sin(c),a,o,s)}function _(e,t,n,r,i,a,s,c){if(c.length=0,p(e,t,i,a,s,m),m[0]>n+r||m[1]<n-r)return 0;let l=!1,u=!0;for(let o=0;o<360;o++){let c=g(e,t,n,o*1,i,a,s)<r;h[o]=c,c?l=!0:u=!1}if(!l)return 0;if(u)return c.push(0,360),1;let d=0;for(;h[d];)d++;let f=0,_=1;for(;_<=360;)if(h[(d+_)%360]){let l=_;for(;_<=360&&h[(d+_)%360];)_++;let u=_-1,p=(d+l-1)*1,m=(d+l)*1,g=(d+u)*1,y=(d+u+1)*1,b=v(e,t,n,r,i,a,s,p,m),x=v(e,t,n,r,i,a,s,y,g),S=o(b);c.push(S,S+(x-b)),f++}else _++;return f}function v(e,t,n,r,i,a,o,s,c){let l=s,u=c;for(let s=0;s<14;s++){let s=(l+u)*.5;g(e,t,n,s,i,a,o)<r?u=s:l=s}return(l+u)*.5}function y(e,t,n,r,i,a,s,c,l,u,d){let f=_(e,t,n,r,s,c,l,d);if(u.length=0,f===0)return 0;if(a<0)return-1;for(let e=0;e<f;e++){let t=d[2*e],n=d[2*e+1]-t;if(n>=359.95)return-1;let r=o(t-i);r>359.95&&(r-=360);let s=r+n;if(r<-.05||s>a+.05)return-1;u.push(Math.max(0,r),Math.min(a,s))}return f}function b(e,t,n,r,i,a,s,c,l,u,d){let f=_(e,t,n,r,s,c,l,d);if(u.length=0,f===0)return 0;if(a<0)return-1;let p=!1;for(let e=0;e<f;e++){let t=d[2*e],n=d[2*e+1]-t;if(n>=359.95)return-1;let r=o(t-i);r>359.95&&(r-=360);let s=r+n;r<-.05||s>a+.05?p=!0:u.push(Math.max(0,r),Math.min(a,s))}let m=u.length>>1;return m===0&&p?-1:m}var x=3,S=class e{constructor(e,t){if(this.clock=0,this.outcome=`playing`,this.warned=!1,this.moves=0,this.poppedCount=0,this.comboTier=0,this.lastPopT=-1e9,this.popTimes=[],this.ev=[],this.sx=0,this.sy=0,this.tA=[],this.tB=[],this.hitX=0,this.hitY=0,this.limPos=1/0,this.limNeg=1/0,this.w=e,t){this.angle=t.angle.slice(),this.rPopped=t.rPopped.slice(),this.rIce=t.rIce.slice(),this.rLocked=t.rLocked.slice(),this.slideV=t.slideV.slice(),this.bPopped=t.bPopped.slice(),this.bIce=t.bIce.slice(),this.clock=t.clock,this.timeLeft=t.timeLeft,this.outcome=t.outcome,this.warned=t.warned,this.moves=t.moves,this.poppedCount=t.poppedCount,this.comboTier=t.comboTier,this.lastPopT=t.lastPopT,this.popTimes=t.popTimes.slice(),this.ev=null;return}let n=e.rings.length,r=e.bars.length;this.angle=[],this.rPopped=[],this.rIce=[],this.rLocked=[];for(let t=0;t<n;t++){let n=e.rings[t];this.angle.push(0),this.rPopped.push(!1),this.rIce.push(n.ice0),this.rLocked.push(n.lockColour>=0)}this.slideV=[],this.bPopped=[],this.bIce=[];for(let t=0;t<r;t++)this.slideV.push(0),this.bPopped.push(!1),this.bIce.push(e.bars[t].ice0);this.timeLeft=e.derived.timer0}clone(){return new e(this.w,this)}emit(e){this.ev&&this.ev.push(e)}ringGapStart(e){return this.w.rings[e].gap0+this.angle[e]}gapCentre(e){return o(this.w.rings[e].gapCentre0+this.angle[e])}sleevePosAt(e,t){let n=this.w.links[e],r=this.w.rings[n.owner],i=a(n.ang0+t);this.sx=r.cx+n.dist*Math.cos(i),this.sy=r.cy+n.dist*Math.sin(i)}sleeveAngleOnHeld(e){let t=this.w.links[e];this.sleevePosAt(e,this.angle[t.owner]);let n=this.w.rings[t.held];return o(Math.atan2(this.sy-n.cy,this.sx-n.cx)*180/Math.PI)}engagedAt(e,n){let r=this.w.links[e];if(this.rPopped[r.owner]||this.rPopped[r.held])return!1;this.sleevePosAt(e,n);let i=this.w.rings[r.held],a=this.sx-i.cx,o=this.sy-i.cy,c=Math.sqrt(a*a+o*o);if(Math.abs(c-i.r)>.12)return!1;if(i.closed)return!0;let l=Math.atan2(o,a)*180/Math.PI;return Math.abs(s(l-this.gapCentre(r.held)))>t}linkEngaged(e){return this.engagedAt(e,this.angle[this.w.links[e].owner])}hasEngagedOwn(e){let t=this.w.rings[e].ownLinks;for(let e=0;e<t.length;e++)if(this.linkEngaged(t[e]))return!0;return!1}engagedCount(){let e=0;for(let t=0;t<this.w.links.length;t++)this.linkEngaged(t)&&e++;return e}barHitsRing(e,t,r){let i=this.w.bars[e],a=this.w.rings[r];return y(a.cx,a.cy,a.r,a.thick+i.thick-n,this.ringGapStart(r),a.gapSize,i.pts,i.ux*t,i.uy*t,this.tA,this.tB)===-1}barEntangled(e,t){let n=this.w.bars[e],r=this.w.rings[t],i=n.ux*this.slideV[e],a=n.uy*this.slideV[e],o=1/0,s=n.pts;s.length===2&&(o=Math.hypot(s[0]+i-r.cx,s[1]+a-r.cy));for(let e=0;e+3<s.length;e+=2){let t=d(r.cx,r.cy,s[e]+i,s[e+1]+a,s[e+2]+i,s[e+3]+a);t<o&&(o=t)}return o<r.r}canRotateReason(e){return this.rPopped[e]?`popped`:this.rIce[e]>0?`iced`:this.rLocked[e]?`locked`:this.hasEngagedOwn(e)?`ownsSleeve`:null}isRingFree(e){if(this.rPopped[e]||this.rIce[e]>0||this.rLocked[e])return!1;let t=this.w.rings[e];for(let e=0;e<t.heldLinks.length;e++)if(this.linkEngaged(t.heldLinks[e]))return!1;for(let e=0;e<t.ownLinks.length;e++)if(this.linkEngaged(t.ownLinks[e]))return!1;for(let e=0;e<t.clampBars.length;e++)if(!this.bPopped[t.clampBars[e]])return!1;for(let t=0;t<this.w.bars.length;t++)if(!this.bPopped[t]&&this.barEntangled(t,e))return!1;return!0}rotLimits(e){this.limPos=1/0,this.limNeg=1/0;let t=this.w.rings[e],r=this.ringGapStart(e);for(let e=0;e<this.w.bars.length;e++){if(this.bPopped[e])continue;let i=this.w.bars[e],a=this.slideV[e],o=b(t.cx,t.cy,t.r,t.thick+i.thick-n,r,t.gapSize,i.pts,i.ux*a,i.uy*a,this.tA,this.tB);if(o===-1)this.limPos=0,this.limNeg=0;else if(o!==0)for(let e=0;e<o;e++){let n=this.tA[2*e],r=this.tA[2*e+1];n<this.limPos&&(this.limPos=n);let i=t.gapSize-r;i<this.limNeg&&(this.limNeg=i)}}}armClearance(e,t,r){let i=1/0,o=this.armPairs(e),d=this.w.rings[e].gap0+t,p=-1,m=0,h=0,g=0,_=0;for(let v=0;v<o.length;v+=2){let y=o[v],b=o[v+1],x=this.w.arms[y];if(this.rPopped[x.owner])continue;let S=x.owner===e,C=this.w.rings[x.owner];if(y!==p){p=y;let e=a(x.ang0+(S?t:this.angle[x.owner]));m=Math.cos(e),h=Math.sin(e),g=C.cx+x.dist*m,_=C.cy+x.dist*h}let w=C.r+C.thick,T=Math.max(2,Math.ceil((x.dist-w)/.14));if(b<0){let e=-b-1;if(this.bPopped[e])continue;let t=this.w.bars[e],r=this.slideV[e];for(let e=0;e<=T;e++){let a=w+(x.dist-w)*e/T,o=f(C.cx+a*m,C.cy+a*h,t.pts,t.ux*r,t.uy*r)-(t.thick+(e===T?l:c)-n);o<i&&(i=o,this.hitX=C.cx+a*m,this.hitY=C.cy+a*h)}}else{if(this.rPopped[b])continue;let t=this.w.rings[b],r=g-t.cx,a=_-t.cy;if(Math.abs(Math.sqrt(r*r+a*a)-t.r)<=.08&&Math.abs(s((Math.atan2(h,m)-Math.atan2(-a,-r))*(180/Math.PI)))<=20)continue;let o=b===e?d:this.ringGapStart(b);for(let e=0;e<=T;e++){let r=w+(x.dist-w)*e/T,a=u(C.cx+r*m,C.cy+r*h,t.cx,t.cy,t.r,o,t.gapSize)-(t.thick+(e===T?l:c)-n);a<i&&(i=a,this.hitX=C.cx+r*m,this.hitY=C.cy+r*h)}}if(i<r)return i}return i}armPairs(e){var t;let n=this.w,r=(t=n._armPairs)==null?n._armPairs=[]:t,i=r[e];if(i)return i;i=[];for(let t=0;t<n.arms.length;t++){let r=n.arms[t],a=n.rings[r.owner],o=r.owner===e;for(let s=0;s<n.rings.length;s++){if(s===r.owner||!o&&s!==e)continue;let c=n.rings[s],u=r.dist+l+c.thick,d=Math.hypot(c.cx-a.cx,c.cy-a.cy);d-c.r>u||c.r-d>u||i.push(t,s)}if(o)for(let e=0;e<n.bars.length;e++)i.push(t,-e-1)}return r[e]=i,i}armLimit(e,t,n){let r=this.angle[e],i=this.w.rings[e].ownLinks,a=this.armPairs(e).length>0;if(!a&&i.length===0)return n;let o=a?Math.min(0,this.armClearance(e,r,-1/0))-1e-4:0,s=0,c=n=>{for(let e=0;e<i.length;e++)if(this.engagedAt(i[e],r+t*n))return!0;return a?(s=this.armClearance(e,r+t*n,o),s<o):!1},l=0,u=x;for(;;){let e=Math.min(u,n);if(c(e)){let t=l,n=e;for(let e=0;e<10;e++){let e=(t+n)*.5;c(e)?n=e:t=e}return t}if(l=e,a&&(o=Math.min(0,s)-1e-4),e>=n)return n;u+=x}}rotate(e,t){if(this.outcome!==`playing`||!(Math.abs(t)>1e-9))return 0;let n=this.w.rings[e].id,r=this.canRotateReason(e);if(r)return this.emit({type:`ringBlocked`,id:n,reason:r}),0;let i=t>0?1:-1,a=Math.abs(t);this.rotLimits(e);let o=i>0?this.limPos:this.limNeg,s=Math.min(a,Math.max(0,o)),c=`bar`,l=this.armLimit(e,i,s),u=null;if(l<s){let t=this.angle[e]+i*(l+.5),n=!1,r=this.w.rings[e].ownLinks;for(let e=0;e<r.length;e++)this.engagedAt(r[e],t)&&(n=!0);!n&&this.armPairs(e).length>0&&(this.armClearance(e,t,-1/0),u=[this.hitX,this.hitY]),s=l,c=u?`contact`:`ownsSleeve`}let d=i*s;return s>1e-9&&(this.angle[e]=this.angle[e]+d,this.emit({type:`ringRotated`,id:n,angleDeg:this.angle[e]})),s<a-1e-6&&this.emit(u?{type:`ringBlocked`,id:n,reason:c,at:u}:{type:`ringBlocked`,id:n,reason:c}),s>1e-9?d:0}slide(e,t){if(this.outcome!==`playing`||!(Math.abs(t)>1e-9))return 0;let n=this.w.bars[e];if(this.bPopped[e])return 0;if(this.bIce[e]>0)return this.emit({type:`barBlocked`,id:n.id,reason:`iced`}),0;let i=this.slideV[e],a=Math.min(n.outSlide,Math.max(0,i+t));if(Math.abs(a-i)<1e-9)return 0;let o=a>i?1:-1,s=this.w.rings.length,c=[];for(let t=0;t<s;t++)c.push(this.rPopped[t]||this.barHitsRing(e,i,t));let l=t=>{for(let n=0;n<s;n++)if(!c[n]&&this.barHitsRing(e,t,n))return!0;return!1},u=i,d=!1;for(;Math.abs(a-u)>1e-9;){let e=o>0?Math.min(a,u+r):Math.max(a,u-r);if(l(e)){let t=u,n=e;for(let e=0;e<10;e++){let e=(t+n)*.5;l(e)?n=e:t=e}u=t,d=!0;break}u=e}let f=u-i;return Math.abs(f)>1e-9&&(this.slideV[e]=u,this.emit({type:`barMoved`,id:n.id,slide:u})),d&&this.emit({type:`barBlocked`,id:n.id,reason:`bar`}),!d&&u>=n.outSlide-1e-9&&(this.popBar(e),this.checkWin()),Math.abs(f)>1e-9?f:0}registerPop(){let e=this.clock,t=this.w.derived;if(this.comboTier>0)e-this.lastPopT<=t.comboStepS+1e-9?this.comboTier=Math.min(4,this.comboTier+1):(this.comboTier=0,this.popTimes.length=0,this.popTimes.push(e));else{this.popTimes.push(e);let n=0;for(let r=0;r<this.popTimes.length;r++)e-this.popTimes[r]<=t.comboWindowS+1e-9&&(this.popTimes[n++]=this.popTimes[r]);this.popTimes.length=n,this.popTimes.length>=t.comboStart&&(this.comboTier=1)}return this.lastPopT=e,this.comboTier}thaw(e,t){for(let t=0;t<this.rIce.length;t++)t===e||this.rPopped[t]||this.rIce[t]<=0||(this.rIce[t]=this.rIce[t]-1,this.emit({type:`iceChanged`,id:this.w.rings[t].id,iceLeft:this.rIce[t]}),this.rIce[t]===0&&this.emit({type:`iceBroken`,id:this.w.rings[t].id}));for(let e=0;e<this.bIce.length;e++)e===t||this.bPopped[e]||this.bIce[e]<=0||(this.bIce[e]=this.bIce[e]-1,this.emit({type:`iceChanged`,id:this.w.bars[e].id,iceLeft:this.bIce[e]}),this.bIce[e]===0&&this.emit({type:`iceBroken`,id:this.w.bars[e].id}))}popRing(e){let t=this.w.rings[e];this.rPopped[e]=!0,this.poppedCount++,this.moves++;let n=this.registerPop();if(this.emit({type:`ringPopped`,id:t.id,combo:n}),t.carrot&&this.emit({type:`carrotCollected`,ringId:t.id}),t.keyColour>=0){for(let e=0;e<this.w.rings.length;e++)if(this.rLocked[e]&&this.w.rings[e].lockColour===t.keyColour){this.rLocked[e]=!1,this.emit({type:`keyUnlocked`,keyRing:t.id,lockRing:this.w.rings[e].id});break}}this.thaw(e,-1)}popBar(e){this.bPopped[e]=!0,this.poppedCount++,this.moves++;let t=this.registerPop();this.emit({type:`barPopped`,id:this.w.bars[e].id,combo:t}),this.thaw(-1,e)}resolve(){if(this.outcome!==`playing`)return;let e=!0;for(;e;){e=!1;for(let t=0;t<this.w.rings.length;t++)this.isRingFree(t)&&(this.popRing(t),e=!0);for(let t=0;t<this.w.bars.length;t++)!this.bPopped[t]&&this.bIce[t]===0&&this.slideV[t]>=this.w.bars[t].outSlide-1e-9&&(this.popBar(t),e=!0)}this.checkWin()}checkWin(){this.outcome===`playing`&&this.poppedCount>=this.w.total&&(this.outcome=`won`,this.emit({type:`won`}))}tick(e){if(this.outcome!==`playing`||!(e>0))return;this.clock+=e,this.timeLeft=Math.max(0,this.timeLeft-e);let t=this.w.derived.warnS;!this.warned&&t>0&&this.timeLeft<=t&&(this.warned=!0,this.emit({type:`timerWarning`,timeLeftS:this.timeLeft})),this.timeLeft<=0&&(this.outcome=`lost`,this.emit({type:`lost`,reason:`timeout`}))}};function C(e){return typeof e==`number`&&Number.isFinite(e)?e:NaN}function w(e){let t=e.slice().sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])*.5}function T(e){let t=e.bars.length,n=[],r=[];for(let i=0;i<t;i++){let t=e.bars[i],a=t.rodVisibleT?C(t.rodVisibleT[0]):NaN;if(Number.isFinite(a)){let e=a+t.thickness-t.pathLocal[0][0];n.push(e),t.shape===`straight`&&r.push(e)}else n.push(NaN)}let i=r.length>0?w(r):0,o=[];for(let r=0;r<t;r++){let t=e.bars[r],s=Number.isFinite(n[r])?n[r]:i,c=a(t.axisDeg),l=Math.cos(c),u=Math.sin(c),d=[];for(let e=0;e<t.pathLocal.length;e++){let n=t.pathLocal[e][0]+s,r=t.pathLocal[e][1];d.push([t.origin[0]+n*l-r*u,t.origin[1]+n*u+r*l])}let f=a(t.pullDirDeg),p=t.pathLocal[0][0]+s;o.push({id:t.id,points:d,dir:[Math.cos(f),Math.sin(f)],shiftX:s,outSlide:Math.max(.1,t.sleeveLength*.5-p)})}return o}var E=class{constructor(e,t){var n;this.board=e,this.tuning=t,this.rings=[],this.links=[],this.bars=[],this.arms=[],this.ringIdx=new Map,this.barIdx=new Map;let r=e.rings;for(let e=0;e<r.length;e++)this.ringIdx.set(r[e].id,e);for(let t=0;t<e.bars.length;t++)this.barIdx.set(e.bars[t].id,t);let i=[],a=[],s=[];for(let e=0;e<r.length;e++)i.push([]),a.push([]),s.push([]);for(let t=0;t<e.links.length;t++){let n=e.links[t],s=this.ringIdx.get(n.owner),c=this.ringIdx.get(n.held);if(s===void 0||c===void 0)throw Error(`link ${n.id}: unknown ring`);let l=r[s],u=n.sleeveCentre[0]-l.centre[0],d=n.sleeveCentre[1]-l.centre[1];this.links.push({id:n.id,owner:s,held:c,dist:Math.sqrt(u*u+d*d),ang0:o(Math.atan2(d,u)*180/Math.PI)}),i[s].push(t),a[c].push(t)}for(let t=0;t<this.links.length&&!e.softSticks;t++){let e=this.links[t];this.arms.push({owner:e.owner,held:e.held,dist:e.dist,ang0:e.ang0})}let c=e.softSticks||(n=e.orphanSleeves)==null?[]:n;for(let e=0;e<c.length;e++){let t=this.ringIdx.get(c[e].owner);if(t===void 0)continue;let n=c[e].pos[0]-r[t].centre[0],i=c[e].pos[1]-r[t].centre[1];this.arms.push({owner:t,held:-1,dist:Math.sqrt(n*n+i*i),ang0:o(Math.atan2(i,n)*180/Math.PI)})}this.rods=T(e);for(let t=0;t<e.bars.length;t++){var l,u;let n=e.bars[t],r=this.rods[t],i=[];for(let e=0;e<r.points.length;e++)i.push(r.points[e][0],r.points[e][1]);let a=n.clampOwner===null||(l=this.ringIdx.get(n.clampOwner))==null?-1:l;a>=0&&s[a].push(t),this.bars.push({id:n.id,pts:i,ux:r.dir[0],uy:r.dir[1],thick:n.thickness,outSlide:r.outSlide,ice0:n.iceCount,clampOwner:a,ring:(u=this.ringIdx.get(n.ring))==null?-1:u})}for(let e=0;e<r.length;e++){let n=r[e];this.rings.push({id:n.id,cx:n.centre[0],cy:n.centre[1],r:n.radius,thick:n.thickness,closed:n.closed,gap0:n.closed?0:n.gapStartDeg,gapSize:n.closed?-1:n.gapSizeDeg,gapCentre0:n.closed?0:n.gapStartDeg+n.gapSizeDeg/2,ice0:n.iceCount>0&&t.iceCountOverride>0?t.iceCountOverride:n.iceCount,carrot:n.carrot,keyColour:n.key?n.key.colour:-1,lockColour:n.lock?n.lock.colour:-1,ownLinks:i[e],heldLinks:a[e],clampBars:s[e]})}this.derived={timer0:t.timerSec>0?t.timerSec:e.timerSec,warnS:t.timerWarningSec,comboWindowS:t.comboWindowS>0?t.comboWindowS:3.5,comboStepS:t.comboStepS>0?t.comboStepS:1.6,comboStart:3}}ringIndex(e){let t=this.ringIdx.get(e);if(t===void 0)throw Error(`RingFeverModel: unknown ring '${e}'`);return t}barIndex(e){let t=this.barIdx.get(e);if(t===void 0)throw Error(`RingFeverModel: unknown bar '${e}'`);return t}hasRing(e){return this.ringIdx.has(e)}hasBar(e){return this.barIdx.has(e)}get total(){return this.rings.length+this.bars.length}},D=1400,O=220,k=1200,A=class e{constructor(e){this.w=e,this.bands=[],this.clearSlide=[],this.cache=new Map,this.carriesArm=[],this.calls=0;for(let t=0;t<e.rings.length;t++)this.carriesArm.push(!1);for(let t=0;t<e.arms.length;t++)this.carriesArm[e.arms[t].owner]=!0;let t=[];for(let r=0;r<e.bars.length;r++){let i=e.bars[r],a=[],o=[];for(let r=0;r<e.rings.length;r++){let s=e.rings[r],c=s.thick+i.thick-n,l=[];for(let e=0;e<360;e++)l.push(!1);let u=!1,d=0;for(let e=0;e<=i.outSlide+1e-9;e+=.1){let n=Math.min(e,i.outSlide),r=_(s.cx,s.cy,s.r,c,i.pts,i.ux*n,i.uy*n,t);for(let e=0;e<r;e++){let n=t[2*e],r=t[2*e+1];for(let e=Math.floor(n);e<=Math.ceil(r);e++)l[(e%360+360)%360]=!0;u=!0}this.insideDisc(i,s,n)&&(d=n+.1)}o.push(d),a.push(u?j(l):[])}this.bands.push(a),this.clearSlide.push(o)}}insideDisc(e,t,n){let r=e.ux*n,i=e.uy*n,a=1/0;for(let n=0;n+3<e.pts.length;n+=2){let o=d(t.cx,t.cy,e.pts[n]+r,e.pts[n+1]+i,e.pts[n+2]+r,e.pts[n+3]+i);o<a&&(a=o)}return a<t.r}candidates(e){let t=[],n=this.w;for(let r=0;r<n.rings.length;r++){let i=n.rings[r];if(i.closed||e.rPopped[r]||e.canRotateReason(r)!==null)continue;let a=[];for(let t=0;t<i.heldLinks.length;t++){let r=i.heldLinks[t];e.rPopped[n.links[r].owner]||a.push(e.sleeveAngleOnHeld(r))}let c=a.length;for(let t=0;t<n.bars.length;t++){if(e.bPopped[t])continue;let n=this.bands[t][r];for(let e=0;e<n.length;e++)a.push(n[e].centre)}let l=a.length;for(let e=0;e<l;e++)for(let t=e+1;t<l;t++){let n=s(a[t]-a[e]);Math.abs(n)<=100&&a.push(o(a[e]+n/2))}let u=[];if(i.ownLinks.length>0||this.carriesArm[r]){let n=s(-e.angle[r]),i=Math.abs(n)>.3?[n,45,-45,90,-90]:[45,-45,90,-90];for(let e=0;e<i.length;e++)u.push(i[e]),t.push({kind:`rotate`,idx:r,delta:i[e]})}if(c===0&&a.length===0)continue;let d=e.gapCentre(r);for(let e=0;e<a.length;e++){let n=s(a[e]-d);if(Math.abs(n)<.3)continue;let i=!1;for(let e=0;e<u.length;e++)Math.abs(u[e]-n)<1&&(i=!0);i||(u.push(n),t.push({kind:`rotate`,idx:r,delta:n}),t.push({kind:`rotate`,idx:r,delta:n>0?n-360:n+360}))}}for(let r=0;r<n.bars.length;r++){let i=n.bars[r];if(e.bPopped[r]||e.bIce[r]>0)continue;let a=e.slideV[r];a<i.outSlide-1e-6&&t.push({kind:`slide`,idx:r,delta:i.outSlide-a}),a>.05&&t.push({kind:`slide`,idx:r,delta:-a});for(let o=0;o<n.rings.length;o++){let n=this.clearSlide[r][o];!e.rPopped[o]&&n>a+.02&&n<i.outSlide&&t.push({kind:`slide`,idx:r,delta:n+.02-a})}}return t}static apply(e,t){let n=e.clone(),r=t.kind===`rotate`?n.rotate(t.idx,t.delta):n.slide(t.idx,t.delta);return Math.abs(r)>1e-4?(n.resolve(),{sim:n,move:{kind:t.kind,idx:t.idx,delta:r}}):null}static signature(e){let t=``;for(let n=0;n<e.rPopped.length;n++)t+=e.rPopped[n]?`x`:String(Math.round(o(e.angle[n])*2)),t+=`,`;t+=`|`;for(let n=0;n<e.bPopped.length;n++)t+=e.bPopped[n]?`x`:String(Math.round(e.slideV[n]*50)),t+=`,`;return t}score(e){let t=e.poppedCount*1e3-e.engagedCount()*10;for(let n=0;n<e.slideV.length;n++)e.bPopped[n]||(t+=e.slideV[n]/this.w.bars[n].outSlide);return t}search(t,n,r=6,i=3e4){let a=Date.now()+n,o=[{sim:t,parent:-1,move:null,depth:0}],s=new Set;s.add(e.signature(t));let c=t.poppedCount,l=0,u=this.score(t);for(let t=0;t<o.length;t++){let n=o[t];if(n.depth>=r)continue;if(Date.now()>a||o.length>i)break;let d=this.candidates(n.sim);for(let r=0;r<d.length;r++){let i=e.apply(n.sim,d[r]);if(!i)continue;let a=e.signature(i.sim);if(s.has(a))continue;s.add(a),o.push({sim:i.sim,parent:t,move:i.move,depth:n.depth+1});let f=o.length-1;if(i.sim.poppedCount>c)return{path:te(o,f),goal:!0};let p=this.score(i.sim);p>u+1e-9&&(u=p,l=f)}}return{path:l>0?te(o,l):[],goal:!1}}solveAll(e,t=2e4,n=1/0){let r=Date.now()+t,i=e.clone(),a=[],o=0;for(;i.outcome===`playing`&&o++<200;){let e=r-Date.now();if(e<=0)return null;let t=this.search(i,Math.min(e,n));if(!t.goal)return null;for(let e=0;e<t.path.length;e++){let n=t.path[e],r=n.kind===`rotate`?i.rotate(n.idx,n.delta):i.slide(n.idx,n.delta);if(!(Math.abs(r)>1e-4))return null;i.resolve(),a.push({kind:n.kind,idx:n.idx,delta:r})}}return i.outcome===`won`?a:null}hint(t,n){var r;if(t.outcome!==`playing`)return null;let i=this.calls++===0,a=e.signature(t),o=(r=this.cache.get(a))==null?null:r;if(!o){let n=this.search(t.clone(),i?D:O);if(n.path.length===0&&!i&&(n=this.search(t.clone(),k)),n.path.length===0)return null;let r=t.clone();for(let t=0;t<n.path.length;t++){let i=n.path[t];this.cache.set(e.signature(r),i);let a=i.kind===`rotate`?r.rotate(i.idx,i.delta):r.slide(i.idx,i.delta);if(!(Math.abs(a)>1e-4))break;r.resolve()}o=n.path[0]}let s=n>0?n:1;return o.kind===`rotate`?{kind:`rotate`,id:this.w.rings[o.idx].id,deltaDeg:o.delta/s}:{kind:`slide`,id:this.w.bars[o.idx].id,delta:o.delta/s}}};function ee(e,t=1500){let n=new E({...e,softSticks:!1},{board:e.board,timerSec:0,iceCountOverride:0,interactionSpeed:1,timerWarningSec:0,comboWindowS:0,comboStepS:0});return new A(n).solveAll(new S(n),t,O)!==null}function te(e,t){let n=[],r=t;for(;r>0;){let t=e[r];n.push(t.move),r=t.parent}let i=[];for(let e=n.length-1;e>=0;e--)i.push(n[e]);return i}function j(e){let t=[],n=-1;for(let t=0;t<360;t++)if(!e[t]){n=t;break}if(n<0)return[{lo:0,hi:360,centre:180}];let r=1;for(;r<=360;)if(e[(n+r)%360]){let i=r;for(;r<=360&&e[(n+r)%360];)r++;let a=n+i,s=n+r-1;t.push({lo:a,hi:s,centre:o((a+s)/2)})}else r++;return t}var ne=class{constructor(e,t){this.solver=null,this.world=new E(e,t),this.sim=new S(this.world),this.speed=t.interactionSpeed>0?t.interactionSpeed:1}get board(){return this.world.board}get outcome(){return this.sim.outcome}get timeLeftS(){return this.sim.timeLeft}get progress(){return this.sim.poppedCount/this.world.total}get correctMoves(){return this.sim.moves}ring(e){let t=this.world.ringIndex(e);return{id:e,angleDeg:this.sim.angle[t],popped:this.sim.rPopped[t],iceLeft:this.sim.rIce[t],locked:this.sim.rLocked[t]}}bar(e){let t=this.world.barIndex(e);return{id:e,slide:this.sim.slideV[t],popped:this.sim.bPopped[t],iceLeft:this.sim.bIce[t]}}canRotate(e){let t=this.sim.canRotateReason(this.world.ringIndex(e));return t?{ok:!1,reason:t}:{ok:!0}}rotateRing(e,t){return Number.isFinite(t)?this.sim.rotate(this.world.ringIndex(e),t*this.speed):0}releaseRing(e){this.world.ringIndex(e),this.sim.resolve()}slideBar(e,t){return Number.isFinite(t)?this.sim.slide(this.world.barIndex(e),t*this.speed):0}releaseBar(e){this.world.barIndex(e),this.sim.resolve()}tick(e){this.sim.tick(e)}drainEvents(){let e=this.sim.ev;return this.sim.ev=[],e}hint(){return this.sim.outcome===`playing`?(this.solver||(this.solver=new A(this.world)),this.solver.hint(this.sim,this.speed)):null}},re=(e,t)=>{let n=e.boards[t.board];if(!n)throw Error(`createModel: board '${t.board}' not in levels`);return new ne(n,t)};function M(e,t){throw Error(`levels.json: ${e}: ${t}`)}function ie(e,t){return(typeof e!=`object`||!e||Array.isArray(e))&&M(t,`expected an object`),e}function ae(e,t){return Array.isArray(e)||M(t,`expected an array`),e}function N(e,t){return typeof e==`number`&&Number.isFinite(e)||M(t,`expected a finite number`),e}function oe(e,t,n){return e==null?n:N(e,t)}function se(e,t){return(typeof e!=`string`||e.length===0)&&M(t,`expected a non-empty string`),e}function ce(e,t){return typeof e!=`boolean`&&M(t,`expected a boolean`),e}function le(e,t){let n=ae(e,t);return n.length!==2&&M(t,`expected [x, y]`),[N(n[0],`${t}[0]`),N(n[1],`${t}[1]`)]}var ue={DeepPurple:`Indigo`};function de(e){var t;return(t=ue[e])==null?e:t}function fe(e,t){if(e==null)return null;let n=ie(e,t);return{levelGo:se(n.levelGo,`${t}.levelGo`),colour:N(n.colour,`${t}.colour`),localPos:le(n.localPos,`${t}.localPos`),angleOnRingDeg:N(n.angleOnRingDeg,`${t}.angleOnRingDeg`),length:N(n.length,`${t}.length`)}}function pe(e,t){if(e==null)return null;let n=ie(e,t);return{levelGo:se(n.levelGo,`${t}.levelGo`),colour:N(n.colour,`${t}.colour`),localPos:le(n.localPos,`${t}.localPos`),angleOnRingDeg:N(n.angleOnRingDeg,`${t}.angleOnRingDeg`),height:N(n.height,`${t}.height`)}}function P(e,t){let n=ie(e,t),r=ce(n.closed,`${t}.closed`),i=N(n.radius,`${t}.radius`);i<=0&&M(`${t}.radius`,`must be > 0`);let a=r?oe(n.gapSizeDeg,`${t}.gapSizeDeg`,0):N(n.gapSizeDeg,`${t}.gapSizeDeg`);(a<0||a>=360)&&M(`${t}.gapSizeDeg`,`must be in [0, 360)`);let o=N(n.iceCount,`${t}.iceCount`);return(o<0||Math.floor(o)!==o)&&M(`${t}.iceCount`,`must be a non-negative integer`),{id:se(n.id,`${t}.id`),colour:N(n.colour,`${t}.colour`),colourName:de(se(n.colourName,`${t}.colourName`)),centre:le(n.centre,`${t}.centre`),radius:i,thickness:N(n.thickness,`${t}.thickness`),closed:r,gapCentreDeg:r?oe(n.gapCentreDeg,`${t}.gapCentreDeg`,0):N(n.gapCentreDeg,`${t}.gapCentreDeg`),gapSizeDeg:a,gapStartDeg:r?oe(n.gapStartDeg,`${t}.gapStartDeg`,0):N(n.gapStartDeg,`${t}.gapStartDeg`),iceCount:o,carrot:ce(n.carrot,`${t}.carrot`),key:fe(n.key,`${t}.key`),lock:pe(n.lock,`${t}.lock`)}}function me(e,t){let n=ie(e,t);return{id:se(n.id,`${t}.id`),owner:se(n.owner,`${t}.owner`),held:se(n.held,`${t}.held`),angleOnHeldDeg:N(n.angleOnHeldDeg,`${t}.angleOnHeldDeg`),sleeveAngleOnOwnerDeg:N(n.sleeveAngleOnOwnerDeg,`${t}.sleeveAngleOnOwnerDeg`),sleeveCentre:le(n.sleeveCentre,`${t}.sleeveCentre`),stemLength:N(n.stemLength,`${t}.stemLength`),iceSleeve:ce(n.iceSleeve,`${t}.iceSleeve`)}}function he(e,t){let n=ae(e,t);n.length<2&&M(t,`expected at least 2 points`);let r=[];for(let e=0;e<n.length;e++)r.push(le(n[e],`${t}[${e}]`));return r}function ge(e,t){let n=ie(e,t),r=n.shape;r!==`straight`&&r!==`L`&&M(`${t}.shape`,`expected 'straight' | 'L'`);let i=n.rodVisibleT,a=null;if(i!=null){let e=ae(i,`${t}.rodVisibleT`);e.length!==2&&M(`${t}.rodVisibleT`,`expected [tMin, tMax]`),a=[e[0]===null?NaN:N(e[0],`${t}.rodVisibleT[0]`),e[1]===null?NaN:N(e[1],`${t}.rodVisibleT[1]`)]}return{id:se(n.id,`${t}.id`),colour:N(n.colour,`${t}.colour`),colourName:de(se(n.colourName,`${t}.colourName`)),ring:se(n.ring,`${t}.ring`),origin:le(n.origin,`${t}.origin`),axisDeg:N(n.axisDeg,`${t}.axisDeg`),pullDirDeg:N(n.pullDirDeg,`${t}.pullDirDeg`),shape:r,pathLocal:he(n.pathLocal,`${t}.pathLocal`),path:he(n.path,`${t}.path`),halfLength:N(n.halfLength,`${t}.halfLength`),thickness:N(n.thickness,`${t}.thickness`),cornerRadius:N(n.cornerRadius,`${t}.cornerRadius`),sleeveLength:N(n.sleeveLength,`${t}.sleeveLength`),clampOwner:n.clampOwner===null||n.clampOwner===void 0?null:se(n.clampOwner,`${t}.clampOwner`),iceCount:N(n.iceCount,`${t}.iceCount`),rodVisibleT:a}}function F(e,t,n){let r=ie(e,t);r.board!==n&&M(`${t}.board`,`expected '${n}'`);let i=[],a=ae(r.rings,`${t}.rings`);for(let e=0;e<a.length;e++)i.push(P(a[e],`${t}.rings[${e}]`));let o=[],s=ae(r.links,`${t}.links`);for(let e=0;e<s.length;e++)o.push(me(s[e],`${t}.links[${e}]`));let c=[],l=ae(r.bars,`${t}.bars`);for(let e=0;e<l.length;e++)c.push(ge(l[e],`${t}.bars[${e}]`));let u={};for(let e=0;e<i.length;e++){let n=i[e].id;u[n]&&M(`${t}.rings`,`duplicate id '${n}'`),u[n]=!0}for(let e=0;e<o.length;e++){let n=o[e];u[n.owner]||M(`${t}.links[${e}].owner`,`unknown ring '${n.owner}'`),u[n.held]||M(`${t}.links[${e}].held`,`unknown ring '${n.held}'`),n.owner===n.held&&M(`${t}.links[${e}]`,`owner and held must differ`)}let d={};for(let e=0;e<c.length;e++){let n=c[e];(d[n.id]||u[n.id])&&M(`${t}.bars[${e}].id`,`duplicate id '${n.id}'`),d[n.id]=!0,u[n.ring]||M(`${t}.bars[${e}].ring`,`unknown ring '${n.ring}'`),n.clampOwner!==null&&!u[n.clampOwner]&&M(`${t}.bars[${e}].clampOwner`,`unknown ring '${n.clampOwner}'`)}return i.length+c.length===0&&M(t,`board has no pieces`),{board:n,levelPrefab:se(r.levelPrefab,`${t}.levelPrefab`),LevelID:N(r.LevelID,`${t}.LevelID`),cameraOrthoSize:N(r.cameraOrthoSize,`${t}.cameraOrthoSize`),...I(r.creativeView,`${t}.creativeView`),..._e(r.orphanSleeves,`${t}.orphanSleeves`,u),timerSec:N(r.timerSec,`${t}.timerSec`),rings:i,links:o,bars:c}}function _e(e,t,n){if(e==null)return{};Array.isArray(e)||M(t,`expected an array`);let r=e.map((e,r)=>{let i=ie(e,`${t}[${r}]`),a=se(i.owner,`${t}[${r}].owner`);n[a]||M(`${t}[${r}].owner`,`unknown ring '${a}'`);let o=i.pos;return Array.isArray(o)&&o.length===2||M(`${t}[${r}].pos`,`expected [x, y]`),{owner:a,pos:[N(o[0],`${t}[${r}].pos[0]`),N(o[1],`${t}[${r}].pos[1]`)],axisDeg:oe(i.axisDeg,`${t}[${r}].axisDeg`,0)}});return r.length?{orphanSleeves:r}:{}}function I(e,t){if(e==null)return{};let n=ie(e,t),r=N(n.equivalentOrthoSizeOn1080x1920,`${t}.equivalentOrthoSizeOn1080x1920`),i=n.levelPointAtFrameCentre;return Array.isArray(i)&&i.length===2||M(`${t}.levelPointAtFrameCentre`,`expected [x, y]`),r>0||M(`${t}.equivalentOrthoSizeOn1080x1920`,`expected > 0`),{creativeView:{halfHeight:r,centre:[N(i[0],`${t}.levelPointAtFrameCentre[0]`),N(i[1],`${t}.levelPointAtFrameCentre[1]`)]}}}function L(e,t){return F({...ie(e,`$`),board:t},`$`,t)}function ve(e){let t=ie(e,`$`);t.schema!==`ringfever-board/1`&&M(`$.schema`,`expected 'ringfever-board/1'`);let n=ie(t.boards,`$.boards`);return{schema:`ringfever-board/1`,boards:{P1:F(n.P1,`$.boards.P1`,`P1`),P2:F(n.P2,`$.boards.P2`,`P2`)}}}var R=class extends Error{constructor(e,t){super(`client level: ${e}: ${t}`),this.name=`ClientLevelError`}},ye={Re:[10,`Red`],DB:[4,`DeepPurple`],Or:[7,`Orange`],Bl:[2,`Blue`],Ye:[14,`Yellow`],Gr:[5,`Green`],Tq:[11,`Turquoise`],Pu:[9,`Purple`],Br:[3,`Brown`],Pk:[8,`Pink`]},be={2:`Blue`,3:`Brown`,4:`DeepPurple`,5:`Green`,7:`Orange`,8:`Pink`,9:`Purple`,10:`Red`,11:`Turquoise`,14:`Yellow`},xe=.197,Se=20;function Ce(e,t,n){let r=ze(Math.atan2(t.centre[1]-n.centre[1],t.centre[0]-n.centre[0])/Me-e);if(n.closed)return e+r;let i=e=>Math.abs(ze(e-n.gapCentreDeg))-n.gapSizeDeg/2,a=Math.min(i(e),Se);if(i(e+r)>=a)return e+r;let o=0,s=1;for(let t=0;t<24;t++){let t=(o+s)/2;i(e+r*t)>=a?o=t:s=t}return e+r*o}var we=.189,Te=.5,Ee=1.2,De=2.07,Oe=1.65,ke=we,Ae=.02,je=.25,Me=Math.PI/180;function Ne(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Pe(e,t){if(!Ne(e))throw new R(t,`expected an object`);return e}function Fe(e,t){if(!Array.isArray(e))throw new R(t,`expected an array`);return e}function z(e,t){if(typeof e!=`number`||!Number.isFinite(e))throw new R(t,`expected a finite number`);return e}function Ie(e,t){let n=Fe(e,t);if(n.length<2)throw new R(t,`expected [x, y]`);return[z(n[0],`${t}[0]`),z(n[1],`${t}[1]`)]}function Le(e,t){if(typeof e!=`string`||e.length===0)throw new R(t,`expected a non-empty string`);return e}function Re(e){let t=e%360;return t<0?t+360:t}function ze(e){let t=Re(e);return t>180?t-360:t}function Be(e,t=4){let n=10**t;return Math.round(e*n)/n}function Ve(e,t){let n=e[t];return n==null?{}:Pe(n,`$.${t}`)}function He(e,t){let n=e[t];return n==null?[]:Fe(n,`$.${t}`)}function Ue(e,t){let n=/^[A-Za-z]{2}\d+$/.test(e)?ye[e.slice(0,2)]:void 0;if(!n)throw new R(t,`ring id '${e}' has no known colour prefix (Re DB Or Bl Ye Gr Tq Pu Br Pk)`);return n}function We(e,t,n){var r;let i=Pe(e,`$`),a=[],o=Pe(i.P,`$.P`),s=Ve(i,`RAD`),c=Ve(i,`GAP`),l=Ve(i,`GS`),u=Ve(i,`THK`),d=Ve(i,`ICE`),f=He(i,`CLOSED`),p=Object.keys(o);if(p.length===0)throw new R(`$.P`,`no rings`);let m=new Set(p),h=new Set;for(let e=0;e<f.length;e++){let t=Le(f[e],`$.CLOSED[${e}]`);if(!m.has(t))throw new R(`$.CLOSED[${e}]`,`unknown ring '${t}'`);h.add(t)}for(let e of Object.keys(d))if(!m.has(e))throw new R(`$.ICE.${e}`,`unknown ring`);let g=[],_=new Map;for(let e of p){let[t,n]=Ue(e,`$.P.${e}`),r=Ie(o[e],`$.P.${e}`),i=z(s[e],`$.RAD.${e}`);if(i<=0)throw new R(`$.RAD.${e}`,`must be > 0`);let a=Be(i+0),f=l[e]===void 0?100:z(l[e],`$.GS.${e}`);if(f<0||f>300)throw new R(`$.GS.${e}`,`must be in [0, 300] (% of the 105 deg data gap)`);let p=h.has(e)||f===0,m=p?0:Re(z(c[e],`$.GAP.${e}`)),v=p?0:Be(105*f/100),y=d[e]===void 0?0:z(d[e],`$.ICE.${e}`);if(y<0||Math.floor(y)!==y)throw new R(`$.ICE.${e}`,`must be a non-negative integer`);let b={id:e,colour:t,colourName:de(n),centre:r,radius:a,thickness:u[e]===void 0?xe:z(u[e],`$.THK.${e}`),closed:p,gapCentreDeg:m,gapSizeDeg:v,gapStartDeg:p?0:Re(m-v/2),iceCount:y,carrot:!1,key:null,lock:null};g.push(b),_.set(e,b)}let v=[],y=Ve(i,`links`),b=0;for(let e of Object.keys(y)){let t=_.get(e);if(!t)throw new R(`$.links.${e}`,`unknown owner ring`);let n=Fe(y[e],`$.links.${e}`);for(let r=0;r<n.length;r++){let i=Fe(n[r],`$.links.${e}[${r}]`),a=Le(i[0],`$.links.${e}[${r}][0]`),o=_.get(a);if(!o)throw new R(`$.links.${e}[${r}][0]`,`unknown held ring '${a}'`);if(a===e)throw new R(`$.links.${e}[${r}]`,`owner and held must differ`);if(o.closed)throw new R(`$.links.${e}[${r}][0]`,`held ring '${a}' is closed (a closed ring is never held)`);let s=Ce(z(i[1],`$.links.${e}[${r}][1]`),t,o),c=o.centre[0]+o.radius*Math.cos(s*Me),l=o.centre[1]+o.radius*Math.sin(s*Me),u=c-t.centre[0],d=l-t.centre[1];b++,v.push({id:`C${b}`,owner:e,held:a,angleOnHeldDeg:Be(ze(s),2),sleeveAngleOnOwnerDeg:Be(Re(Math.atan2(d,u)/Me),2),sleeveCentre:[Be(c),Be(l)],stemLength:Be(Math.sqrt(u*u+d*d)-t.radius),iceSleeve:t.iceCount>0})}}let x=[],S=Ve(i,`FREE`);for(let e of Object.keys(S)){let t=_.get(e);if(!t)throw new R(`$.FREE.${e}`,`unknown owner ring`);let n=Fe(S[e],`$.FREE.${e}`);for(let r=0;r<n.length;r++){let i=Fe(n[r],`$.FREE.${e}[${r}]`),a=z(i[0],`$.FREE.${e}[${r}][0]`),o=i.length>1?z(i[1],`$.FREE.${e}[${r}][1]`):.805,s=t.radius+o;x.push({owner:e,pos:[Be(t.centre[0]+s*Math.cos(a*Me)),Be(t.centre[1]+s*Math.sin(a*Me))],axisDeg:Be(Re(a),2)})}}x.length>0&&a.push(`FREE: ${x.length} free clamp(s) rendered as dangling sleeves at ring radius + frac; the playable does not model their capture of a ring (game: CaptureFreeClampsInGapOf), so they hold nothing.`);let C=He(i,`LK`);for(let e=0;e<C.length;e++){let t=Fe(C[e],`$.LK[${e}]`),n=t[0],r=Le(t[1],`$.LK[${e}][1]`),i=_.get(r);if(!i)throw new R(`$.LK[${e}][1]`,`unknown ring '${r}'`);let a=z(t[2],`$.LK[${e}][2]`),o=z(t[3],`$.LK[${e}][3]`),s=z(t[4],`$.LK[${e}][4]`),c=be[s];if(!c)throw new R(`$.LK[${e}][4]`,`unknown MainColor ${s}`);let l=Be(Re(Math.atan2(o,a)/Me),2),u=Math.hypot(a,o),d=u>1e-6?(u+0)/u:1,f=Be(a*d),p=Be(o*d);if(n===`Key`){if(i.key)throw new R(`$.LK[${e}]`,`ring '${r}' already has a key`);let n=t.length>5&&typeof t[5]==`number`&&t[5]>0?t[5]:De;i.key={levelGo:`Key_${c}`,colour:s,localPos:[f,p],angleOnRingDeg:l,length:n}}else if(n===`Lock`){if(i.lock)throw new R(`$.LK[${e}]`,`ring '${r}' already has a lock`);i.lock={levelGo:`Lock_${c}`,colour:s,localPos:[f,p],angleOnRingDeg:l,height:Oe}}else throw new R(`$.LK[${e}][0]`,`expected 'Key' or 'Lock'`)}let w=g.filter(e=>e.key).length,T=g.filter(e=>e.lock).length;if(w!==T)throw new R(`$.LK`,`${w} key(s) vs ${T} lock(s): they pair 1:1`);for(let e of g)if(e.key&&!g.find(t=>t.lock&&t.lock.colour===e.key.colour))throw new R(`$.LK`,`key of ring '${e.id}' has no lock of colour ${e.key.colour}`);let E=Ve(i,`carrots`),D=0;for(let e of Object.keys(E)){let t=Ie(E[e],`$.carrots.${e}`),n=null,r=1/0;for(let e of g){let i=Math.hypot(e.centre[0]-t[0],e.centre[1]-t[1]);i<r&&(r=i,n=e)}if(!n||r>je)throw new R(`$.carrots.${e}`,`no ring centre within ${je} u`);n.carrot||D++,n.carrot=!0}typeof i.ncarrot==`number`&&i.ncarrot!==D&&a.push(`ncarrot is ${i.ncarrot} but ${D} carrot(s) sit on distinct rings`);let O=[],k=He(i,`bars`),A=new Set(p);for(let e=0;e<k.length;e++){let t=Pe(k[e],`$.bars[${e}]`),n=Le(t.id,`$.bars[${e}].id`);if(A.has(n))throw new R(`$.bars[${e}].id`,`duplicate id '${n}'`);A.add(n);let r=z(t.color,`$.bars[${e}].color`),i=be[r];if(!i)throw new R(`$.bars[${e}].color`,`unknown MainColor ${r}`);let o=Ie(t.pos,`$.bars[${e}].pos`),s=z(t.rot,`$.bars[${e}].rot`),c=Fe(t.path,`$.bars[${e}].path`);if(c.length<2)throw new R(`$.bars[${e}].path`,`expected at least 2 points`);let l=c.map((t,n)=>Ie(t,`$.bars[${e}].path[${n}]`)),u=1/0,d=-1/0;for(let e of l)e[0]<u&&(u=e[0]),e[0]>d&&(d=e[0]);let f=d>-u,p=f?l.map(e=>[Be(-e[0]),Be(-e[1])]).reverse():l.map(e=>[e[0],e[1]]);if(p.every(e=>Math.abs(e[1])<.001)){let e=p.length-1;p[e][0]-p[0][0]>4*ke&&(p[0]=[Be(p[0][0]+ke),p[0][1]],p[e]=[Be(p[e][0]-ke),p[e][1]])}let m=Be(ze(f?s+180:s),2),h=Math.cos(m*Me),v=Math.sin(m*Me),y=p.map(e=>[Be(o[0]+e[0]*h-e[1]*v),Be(o[1]+e[0]*v+e[1]*h)]),b=p.every(e=>Math.abs(e[1])<.001),x=t.ext===void 0||t.ext===null?[]:Fe(t.ext,`$.bars[${e}].ext`),S=t.extown===void 0||t.extown===null?[]:Fe(t.extown,`$.bars[${e}].extown`);(x.length>0||S.length>0)&&a.push(`bar '${n}': ext/extown (extra sleeves) are not modelled and are ignored`);let C=null;if(t.owner!==null&&t.owner!==void 0&&(C=Le(t.owner,`$.bars[${e}].owner`),!_.has(C)))throw new R(`$.bars[${e}].owner`,`unknown ring '${C}'`);let w=t.ice===void 0||t.ice===null?0:z(t.ice,`$.bars[${e}].ice`);if(w<0||Math.floor(w)!==w)throw new R(`$.bars[${e}].ice`,`must be a non-negative integer`);let T=y[0],E=null,D=1/0;for(let e of g){let t=Math.hypot(e.centre[0]-T[0],e.centre[1]-T[1]);t<D&&(D=t,E=e)}if(b&&E&&D<E.radius){let e=E.centre,t=Math.cos(m*Me),n=Math.sin(m*Me),r=o[0]-e[0],i=o[1]-e[1],a=E.radius-E.thickness-Ae-we,s=r*t+i*n,c=s*s-(r*r+i*i-a*a);if(a>0&&c>0){let e=-s-Math.sqrt(c),t=-s+Math.sqrt(c),n=p[0][0],r=Math.abs(e-n)<Math.abs(t-n)?e:t;r<p[p.length-1][0]-4*ke&&(p[0]=[Be(r),0],y[0]=[Be(o[0]+r*h),Be(o[1]+r*v)])}}O.push({id:n,colour:r,colourName:de(i),ring:E.id,origin:o,axisDeg:m,pullDirDeg:m,shape:b?`straight`:`L`,pathLocal:p,path:y,halfLength:Ee,thickness:we,cornerRadius:t.corner===void 0||t.corner===null?.45:z(t.corner,`$.bars[${e}].corner`),sleeveLength:Te,clampOwner:C,iceCount:w,rodVisibleT:null})}if(g.length+O.length===0)throw new R(`$`,`board has no pieces`);for(let e of[`BOMBS`,`BOMBOWNER`,`CONNS`]){let t=i[e];(Array.isArray(t)?t.length>0:Ne(t)&&Object.keys(t).length>0)&&a.push(`${e}: not part of the shipped game's piece set (no bomb/connector classes in the rip); ignored`)}for(let e of[`SQUARE`,`SPARKLE`,`SSHAPE`,`HEART`,`DROP`,`CAPSULE`,`CAPRATIO`,`CROSS`,`CROSSRATIO`,`STAR`,`TRI`,`GEAR`]){let t=i[e];(Array.isArray(t)?t.length>0:Ne(t)&&Object.keys(t).length>0)&&a.push(`${e}: ring outline shapes other than a circle are not supported; the ring is drawn and simulated as a circle`)}let te=i.cam===void 0||i.cam===null?15:z(i.cam,`$.cam`);if(!(te>0))throw new R(`$.cam`,`must be > 0`);let j={board:t,levelPrefab:(r=n.levelPrefab)==null?`Client:${t}`:r,LevelID:0,cameraOrthoSize:te,...x.length>0?{orphanSleeves:x}:{},timerSec:n.timerSec,rings:g,links:v,bars:O};return ee(j,1500)||(j.softSticks=!0,a.push(`sticks and clamps are not solid on this level: with solid ones (as in the game) the solver finds no way to clear it, so they pass through tubes instead of blocking.`)),{board:j,warnings:a}}var Ge=e=>typeof e==`number`&&Number.isFinite(e)?e:`anonymous`,Ke=class{constructor(){this.owner=null}get active(){return this.owner!==null}press(e,t={}){let n=Ge(e);return this.owner===null?(this.own(n,t),`owned`):this.owner===n||this.provesOwnerGone(t)?(this.own(n,t),`took-over`):`refused`}drives(e){if(this.owner===null)return!1;let t=Ge(e);return t===this.owner||t===`anonymous`||this.owner===`anonymous`}release(e){return this.drives(e)?this.cancel():!1}cancel(){return this.owner!==null&&(this.owner=null,this.ownerType=void 0,!0)}own(e,t){this.owner=e,this.ownerType=t.pointerType}provesOwnerGone(e){return e.isPrimary===!0?this.ownerType===void 0||e.pointerType===this.ownerType:!1}};function qe(e,t,n,r=new Ke){e.addEventListener(`pointerdown`,e=>{if(e.button>0)return;let t=r.press(e.pointerId,{pointerType:e.pointerType,isPrimary:e.isPrimary});t!==`refused`&&(t===`took-over`&&n.onUp(),n.onDown(e.clientX,e.clientY))}),t.addEventListener(`pointermove`,e=>{r.drives(e.pointerId)&&n.onMove(e.clientX,e.clientY)});let i=e=>{r.release(e.pointerId)&&n.onUp()};t.addEventListener(`pointerup`,i),t.addEventListener(`pointercancel`,i),t.addEventListener(`lostpointercapture`,i);let a=()=>{r.cancel()&&n.onUp()};t.addEventListener(`blur`,a),t.document.addEventListener(`visibilitychange`,()=>{t.document.visibilityState===`hidden`&&a()})}var Je=`attached`,Ye=1e3,Xe=1001,Ze=1002,Qe=1003,$e=1004,et=1005,tt=1006,nt=1007,rt=1008,it=1009,at=1010,ot=1011,st=1012,ct=1013,lt=1014,ut=1015,dt=1016,ft=1017,pt=1018,mt=1020,ht=35902,gt=35899,_t=1021,vt=1022,yt=1023,bt=1026,xt=1027,St=1028,Ct=1029,wt=1030,Tt=1031,Et=1033,Dt=33776,Ot=33777,kt=33778,At=33779,jt=35840,Mt=35841,Nt=35842,Pt=35843,Ft=36196,It=37492,Lt=37496,Rt=37808,zt=37809,Bt=37810,Vt=37811,Ht=37812,Ut=37813,Wt=37814,Gt=37815,Kt=37816,qt=37817,Jt=37818,Yt=37819,Xt=37820,Zt=37821,Qt=36492,$t=36494,en=36495,tn=36283,nn=36284,rn=36285,an=36286,on=2300,sn=2301,cn=2302,ln=2400,un=2401,dn=2402,fn=2500,pn=3200,mn=3201,hn=`srgb`,gn=`srgb-linear`,_n=`linear`,vn=`srgb`,yn=7680,bn=35044,xn=35048,Sn=2e3,Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tn=1234567,En=Math.PI/180,Dn=180/Math.PI;function On(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+`-`+wn[t&255]+wn[t>>8&255]+`-`+wn[t>>16&15|64]+wn[t>>24&255]+`-`+wn[n&63|128]+wn[n>>8&255]+`-`+wn[n>>16&255]+wn[n>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function kn(e,t){return(e%t+t)%t}function An(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function jn(e,t,n){return e===t?0:(n-e)/(t-e)}function Mn(e,t,n){return(1-n)*e+n*t}function Nn(e,t,n,r){return Mn(e,t,1-Math.exp(-n*r))}function Pn(e,t=1){return t-Math.abs(kn(e,t*2)-t)}function Fn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function In(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ln(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Rn(e,t){return e+Math.random()*(t-e)}function zn(e){return e*(.5-Math.random())}function Bn(e){e!==void 0&&(Tn=e);let t=Tn+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vn(e){return e*En}function Hn(e){return e*Dn}function Un(e){return!(e&e-1)&&e!==0}function Wn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Gn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Kn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function qn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Jn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Yn={DEG2RAD:En,RAD2DEG:Dn,generateUUID:On,clamp:B,euclideanModulo:kn,mapLinear:An,inverseLerp:jn,lerp:Mn,damp:Nn,pingpong:Pn,smoothstep:Fn,smootherstep:In,randInt:Ln,randFloat:Rn,randFloatSpread:zn,seededRandom:Bn,degToRad:Vn,radToDeg:Hn,isPowerOfTwo:Un,ceilPowerOfTwo:Wn,floorPowerOfTwo:Gn,setQuaternionFromProperEuler:Kn,normalize:Jn,denormalize:qn},V=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zn.copy(this).projectOnVector(e),this.sub(Zn)}reflect(e){return this.sub(Zn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zn=new H,Qn=new Xn,U=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($n.makeScale(e,t)),this}rotate(e){return this.premultiply($n.makeRotation(-e)),this}translate(e,t){return this.premultiply($n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$n=new U;function er(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nr(){let e=tr(`canvas`);return e.style.display=`block`,e}var rr={};function ir(e){e in rr||(rr[e]=!0,console.warn(e))}function ar(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var or=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sr=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cr(){let e={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=lr(e.r),e.g=lr(e.g),e.b=lr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ur(e.r),e.g=ur(e.g),e.b=ur(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_n:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return ir(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return ir(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:or,fromXYZ:sr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:r,transfer:vn,toXYZ:or,fromXYZ:sr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),e}var W=cr();function lr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ur(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var dr,fr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=tr(`canvas`)),dr.width=e.width,dr.height=e.height;let t=dr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=lr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(lr(t[e]/255)*255):t[e]=lr(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pr=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hr(r[t].image)):e.push(hr(r[t]))}else e=hr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var gr=0,_r=new H,vr=class e extends Cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Xe,i=Xe,a=tt,o=rt,s=yt,c=it,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=On(),this.name=``,this.source=new mr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ye:e.x-=Math.floor(e.x);break;case Xe:e.x=e.x<0?0:1;break;case Ze:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ye:e.y-=Math.floor(e.y);break;case Xe:e.y=e.y<0?0:1;break;case Ze:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vr.DEFAULT_IMAGE=null,vr.DEFAULT_MAPPING=300,vr.DEFAULT_ANISOTROPY=1;var yr=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},br=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yr(0,0,e,t),this.scissorTest=!1,this.viewport=new yr(0,0,e,t);let r=new vr({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},xr=class extends br{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sr=class extends vr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Cr=class extends vr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wr=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Er):Er.fromBufferAttribute(r,t),Er.applyMatrix4(e.matrixWorld),this.expandByPoint(Er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Er),Er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Fr.subVectors(this.max,Pr),Or.subVectors(e.a,Pr),kr.subVectors(e.b,Pr),Ar.subVectors(e.c,Pr),jr.subVectors(kr,Or),Mr.subVectors(Ar,kr),Nr.subVectors(Or,Ar);let t=[0,-jr.z,jr.y,0,-Mr.z,Mr.y,0,-Nr.z,Nr.y,jr.z,0,-jr.x,Mr.z,0,-Mr.x,Nr.z,0,-Nr.x,-jr.y,jr.x,0,-Mr.y,Mr.x,0,-Nr.y,Nr.x,0];return!Rr(t,Or,kr,Ar,Fr)||(t=[1,0,0,0,1,0,0,0,1],!Rr(t,Or,kr,Ar,Fr))?!1:(Ir.crossVectors(jr,Mr),t=[Ir.x,Ir.y,Ir.z],Rr(t,Or,kr,Ar,Fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tr=[new H,new H,new H,new H,new H,new H,new H,new H],Er=new H,Dr=new wr,Or=new H,kr=new H,Ar=new H,jr=new H,Mr=new H,Nr=new H,Pr=new H,Fr=new H,Ir=new H,Lr=new H;function Rr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Lr.fromArray(e,a);let o=i.x*Math.abs(Lr.x)+i.y*Math.abs(Lr.y)+i.z*Math.abs(Lr.z),s=t.dot(Lr),c=n.dot(Lr),l=r.dot(Lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var zr=new wr,Br=new H,Vr=new H,Hr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?zr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Br,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Vr)),this.expandByPoint(Br.copy(e.center).sub(Vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ur=new H,Wr=new H,Gr=new H,Kr=new H,qr=new H,Jr=new H,Yr=new H,Xr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){qr.subVectors(t,e),Jr.subVectors(n,e),Yr.crossVectors(qr,Jr);let a=this.direction.dot(Yr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kr.subVectors(this.origin,e);let s=o*this.direction.dot(Jr.crossVectors(Kr,Jr));if(s<0)return null;let c=o*this.direction.dot(qr.cross(Kr));if(c<0||s+c>a)return null;let l=-o*Kr.dot(Yr);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},G=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),i=1/Zr.setFromMatrixColumn(e,1).length(),a=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($r,e,ei)}lookAt(e,t,n){let r=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),ti.crossVectors(n,ri),ti.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),ti.crossVectors(n,ri)),ti.normalize(),ni.crossVectors(ri,ti),r[0]=ti.x,r[4]=ni.x,r[8]=ri.x,r[1]=ti.y,r[5]=ni.y,r[9]=ri.y,r[2]=ti.z,r[6]=ni.z,r[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],ne=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*ne,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*ne,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*ne,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*ne,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Zr.set(r[0],r[1],r[2]).length(),a=Zr.set(r[4],r[5],r[6]).length(),o=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Qr.copy(this);let s=1/i,c=1/a,l=1/o;return Qr.elements[0]*=s,Qr.elements[1]*=s,Qr.elements[2]*=s,Qr.elements[4]*=c,Qr.elements[5]*=c,Qr.elements[6]*=c,Qr.elements[8]*=l,Qr.elements[9]*=l,Qr.elements[10]*=l,t.setFromRotationMatrix(Qr),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Sn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Sn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new H,Qr=new G,$r=new H(0,0,0),ei=new H(1,1,1),ti=new H,ni=new H,ri=new H,ii=new G,ai=new Xn,oi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ii.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ii,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ai.setFromEuler(this),this.setFromQuaternion(ai,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER=`XYZ`;var si=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ci=0,li=new H,ui=new Xn,di=new G,fi=new H,pi=new H,mi=new H,hi=new Xn,gi=new H(1,0,0),_i=new H(0,1,0),vi=new H(0,0,1),yi={type:`added`},bi={type:`removed`},xi={type:`childadded`,child:null},Si={type:`childremoved`,child:null},Ci=class e extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=On(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new oi,r=new Xn,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new U}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new si,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(gi,e)}rotateY(e){return this.rotateOnAxis(_i,e)}rotateZ(e){return this.rotateOnAxis(vi,e)}translateOnAxis(e,t){return li.copy(e).applyQuaternion(this.quaternion),this.position.add(li.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gi,e)}translateY(e){return this.translateOnAxis(_i,e)}translateZ(e){return this.translateOnAxis(vi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fi.copy(e):fi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(pi,fi,this.up):di.lookAt(fi,pi,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),ui.setFromRotationMatrix(di),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yi),xi.child=e,this.dispatchEvent(xi),xi.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bi),Si.child=e,this.dispatchEvent(Si),Si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yi),xi.child=e,this.dispatchEvent(xi),xi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,e,mi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pi,hi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Ci.DEFAULT_UP=new H(0,1,0),Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new H,Ti=new H,Ei=new H,Di=new H,Oi=new H,ki=new H,Ai=new H,ji=new H,Mi=new H,Ni=new H,Pi=new yr,Fi=new yr,Ii=new yr,Li=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Di)!==null&&Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Di)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Di.x),s.addScaledVector(a,Di.y),s.addScaledVector(o,Di.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Pi.setScalar(0),Fi.setScalar(0),Ii.setScalar(0),Pi.fromBufferAttribute(e,t),Fi.fromBufferAttribute(e,n),Ii.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Pi,i.x),a.addScaledVector(Fi,i.y),a.addScaledVector(Ii,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Oi.subVectors(r,n),ki.subVectors(i,n),ji.subVectors(e,n);let s=Oi.dot(ji),c=ki.dot(ji);if(s<=0&&c<=0)return t.copy(n);Mi.subVectors(e,r);let l=Oi.dot(Mi),u=ki.dot(Mi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Oi,a);Ni.subVectors(e,i);let f=Oi.dot(Ni),p=ki.dot(Ni);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ki,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ai.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ai,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Oi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function Vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=kn(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Vi(i,r,e+1/3),this.g=Vi(i,r,e),this.b=Vi(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=hn){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Ri[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return W.workingToColorSpace(Hi.copy(this),e),Math.round(B(Hi.r*255,0,255))*65536+Math.round(B(Hi.g*255,0,255))*256+Math.round(B(Hi.b*255,0,255))}getHexString(e=hn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(Hi.copy(this),t);let n=Hi.r,r=Hi.g,i=Hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(Hi.copy(this),t),e.r=Hi.r,e.g=Hi.g,e.b=Hi.b,e}getStyle(e=hn){W.workingToColorSpace(Hi.copy(this),e);let t=Hi.r,n=Hi.g,r=Hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Bi);let n=Mn(zi.h,Bi.h,t),r=Mn(zi.s,Bi.s,t),i=Mn(zi.l,Bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hi=new K;K.NAMES=Ri;var Ui=0,Wi=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ui++}),this.uuid=On(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yn,this.stencilZFail=yn,this.stencilZPass=yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Gi=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ki=new H,qi=new V,Ji=0,Yi=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ji++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bn,this.updateRanges=[],this.gpuType=ut,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qi.fromBufferAttribute(this,t),qi.applyMatrix3(e),this.setXY(t,qi.x,qi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyMatrix3(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyMatrix4(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.applyNormalMatrix(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ki.fromBufferAttribute(this,t),Ki.transformDirection(e),this.setXYZ(t,Ki.x,Ki.y,Ki.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array),r=Jn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array),r=Jn(r,this.array),i=Jn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Xi=class extends Yi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zi=class extends Yi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends Yi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qi=0,$i=new G,ea=new Ci,ta=new H,na=new wr,ra=new wr,ia=new H,aa=class e extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qi++}),this.uuid=On(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(er(e)?Zi:Xi)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,n){return $i.makeTranslation(e,t,n),this.applyMatrix4($i),this}scale(e,t,n){return $i.makeScale(e,t,n),this.applyMatrix4($i),this}lookAt(e){return ea.lookAt(e),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];na.setFromBufferAttribute(n),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,na.min),this.boundingBox.expandByPoint(ia),ia.addVectors(this.boundingBox.max,na.max),this.boundingBox.expandByPoint(ia)):(this.boundingBox.expandByPoint(na.min),this.boundingBox.expandByPoint(na.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(na.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ra.setFromBufferAttribute(n),this.morphTargetsRelative?(ia.addVectors(na.min,ra.min),na.expandByPoint(ia),ia.addVectors(na.max,ra.max),na.expandByPoint(ia)):(na.expandByPoint(ra.min),na.expandByPoint(ra.max))}na.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ia.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ia));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ia.fromBufferAttribute(a,t),o&&(ta.fromBufferAttribute(e,t),ia.add(ta)),r=Math.max(r,n.distanceToSquared(ia))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Yi(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let c=new H,l=new H,u=new H,d=new V,f=new V,p=new V,m=new H,h=new H;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new H,y=new H,b=new H,x=new H;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Yi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ia.fromBufferAttribute(e,t),ia.normalize(),e.setXYZ(t,ia.x,ia.y,ia.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Yi(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},oa=new G,sa=new Xr,ca=new Hr,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=new H,ha=new H,ga=new H,J=class extends Ci{constructor(e=new aa,t=new Gi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ma.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(pa.fromBufferAttribute(s,e),a?ma.addScaledVector(pa,r):ma.addScaledVector(pa.sub(t),r))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),sa.copy(e.ray).recast(e.near),ca.containsPoint(sa.origin)===!1&&(sa.intersectSphere(ca,la)===null||sa.origin.distanceToSquared(la)>(e.far-e.near)**2)||(oa.copy(i).invert(),sa.copy(e.ray).applyMatrix4(oa),(n.boundingBox===null||sa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=va(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=va(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=va(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=va(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _a(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ga.copy(s),ga.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ga);return l<n.near||l>n.far?null:{distance:l,point:ga.clone(),object:e}}function va(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ua),e.getVertexPosition(c,da),e.getVertexPosition(l,fa);let u=_a(e,t,n,r,ua,da,fa,ha);if(u){let e=new H;Li.getBarycoord(ha,ua,da,fa,e),i&&(u.uv=Li.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Li.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Li.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Li.getNormal(ua,da,fa,t.normal),u.face=t,u.barycoord=e}return u}var ya=class e extends aa{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ba(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function xa(e){let t={};for(let n=0;n<e.length;n++){let r=ba(e[n]);for(let e in r)t[e]=r[e]}return t}function Sa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ca(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}var wa={clone:ba,merge:xa},Ta=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ea=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Da=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ta,this.fragmentShader=Ea,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ba(e.uniforms),this.uniformsGroups=Sa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oa=class extends Ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ka=new H,Aa=new V,ja=new V,Ma=class extends Oa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(En*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dn*2*Math.atan(Math.tan(En*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ka.x,ka.y).multiplyScalar(-e/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ka.x,ka.y).multiplyScalar(-e/ka.z)}getViewSize(e,t){return this.getViewBounds(e,Aa,ja),t.subVectors(ja,Aa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(En*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Na=-90,Pa=1,Fa=class extends Ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ma(Na,Pa,e,t);r.layers=this.layers,this.add(r);let i=new Ma(Na,Pa,e,t);i.layers=this.layers,this.add(i);let a=new Ma(Na,Pa,e,t);a.layers=this.layers,this.add(a);let o=new Ma(Na,Pa,e,t);o.layers=this.layers,this.add(o);let s=new Ma(Na,Pa,e,t);s.layers=this.layers,this.add(s);let c=new Ma(Na,Pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ia=class extends vr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},La=class extends xr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ia(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ya(5,5,5),i=new Da({name:`CubemapFromEquirect`,uniforms:ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=tt),new Fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ra=class extends Ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},za={type:`move`},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ra,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ra,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ra,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(za)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ra;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Va=class extends Ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ha=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bn,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ua=new H,Wa=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix4(e),this.setXYZ(t,Ua.x,Ua.y,Ua.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyNormalMatrix(e),this.setXYZ(t,Ua.x,Ua.y,Ua.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.transformDirection(e),this.setXYZ(t,Ua.x,Ua.y,Ua.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Jn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Jn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Jn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Jn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array),r=Jn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Jn(t,this.array),n=Jn(n,this.array),r=Jn(r,this.array),i=Jn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Yi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ga=new H,Ka=new yr,qa=new yr,Ja=new H,Ya=new G,Xa=new H,Za=new Hr,Qa=new G,$a=new Xr,eo=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Je,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(r),e.ray.intersectsSphere(Za)!==!1&&(Qa.copy(r).invert(),$a.copy(e.ray).applyMatrix4(Qa),(this.boundingBox===null||$a.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,$a)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ka.fromBufferAttribute(r.attributes.skinIndex,e),qa.fromBufferAttribute(r.attributes.skinWeight,e),Ga.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=qa.getComponent(e);if(r!==0){let i=Ka.getComponent(e);Ya.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ja.copy(Ga).applyMatrix4(Ya),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},to=class extends Ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},no=class extends vr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Qe,l=Qe,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ro=new G,io=new G,ao=class e{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:io;ro.multiplyMatrices(i,t[r]),ro.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new no(t,e,e,yt,ut);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new to),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},oo=class extends Yi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new G,co=new G,lo=[],uo=new wr,fo=new G,po=new J,mo=new Hr,ho=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),uo.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(uo)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),mo.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),e.ray.intersectsSphere(mo)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,so),co.multiplyMatrices(n,so),po.matrixWorld=co,po.raycast(e,lo);for(let e=0,n=lo.length;e<n;e++){let n=lo[e];n.instanceId=i,n.object=this,t.push(n)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(r*this.count),r,this.count,St,ut));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},go=new H,_o=new H,vo=new U,yo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=go.subVectors(n,t).cross(_o.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(go),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vo.getNormalMatrix(e),r=this.coplanarPoint(go).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bo=new Hr,xo=new V(.5,.5),So=new H,Co=class{constructor(e=new yo,t=new yo,n=new yo,r=new yo,i=new yo,a=new yo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bo)}intersectsSprite(e){return bo.center.set(0,0,0),bo.radius=.7071067811865476+xo.distanceTo(e.center),bo.applyMatrix4(e.matrixWorld),this.intersectsSphere(bo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(So.x=r.normal.x>0?e.max.x:e.min.x,So.y=r.normal.y>0?e.max.y:e.min.y,So.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wo=class extends Wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new H,Eo=new H,Do=new G,Oo=new Xr,ko=new Hr,Ao=new H,jo=new H,Mo=class extends Ci{constructor(e=new aa,t=new wo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)To.fromBufferAttribute(t,e-1),Eo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=To.distanceTo(Eo);e.setAttribute(`lineDistance`,new q(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ko.radius+=i,e.ray.intersectsSphere(ko)===!1)return;Do.copy(r).invert(),Oo.copy(e.ray).applyMatrix4(Do);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=No(this,e,Oo,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=No(this,e,Oo,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=No(this,e,Oo,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=No(this,e,Oo,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function No(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(To.fromBufferAttribute(s,i),Eo.fromBufferAttribute(s,a),n.distanceSqToSegment(To,Eo,Ao,jo)>r)return;Ao.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ao);if(!(c<t.near||c>t.far))return{distance:c,point:jo.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Po=new H,Fo=new H,Io=class extends Mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Po.fromBufferAttribute(t,e),Fo.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Po.distanceTo(Fo);e.setAttribute(`lineDistance`,new q(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Lo=class extends Mo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Ro=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zo=new G,Bo=new Xr,Vo=new Hr,Ho=new H,Uo=class extends Ci{constructor(e=new aa,t=new Ro){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Vo.radius+=i,e.ray.intersectsSphere(Vo)===!1)return;zo.copy(r).invert(),Bo.copy(e.ray).applyMatrix4(zo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ho.fromBufferAttribute(l,n),Wo(Ho,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ho.fromBufferAttribute(l,a),Wo(Ho,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Wo(e,t,n,r,i,a,o){let s=Bo.distanceSqToPoint(e);if(s<n){let n=new H;Bo.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Go=class extends vr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ko=class extends vr{constructor(e,t,n=lt,r,i,a,o=Qe,s=Qe,c,l=bt,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qo=class extends vr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jo=class e extends aa{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yo=class e extends aa{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xo=class e extends Yo{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class e extends aa{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Qo=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$o=class extends Qo{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},es=class extends $o{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ts(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ns=new H,rs=new ts,is=new ts,as=new ts,os=class extends Qo{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ns.subVectors(r[0],r[1]).add(r[0]),c=ns);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ns.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ns),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),rs.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),is.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),as.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(rs.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),is.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),as.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(rs.calc(s),is.calc(s),as.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ss(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function cs(e,t){let n=1-e;return n*n*t}function ls(e,t){return 2*(1-e)*e*t}function us(e,t){return e*e*t}function ds(e,t,n,r){return cs(e,t)+ls(e,n)+us(e,r)}function fs(e,t){let n=1-e;return n*n*n*t}function ps(e,t){let n=1-e;return 3*n*n*e*t}function ms(e,t){return 3*(1-e)*e*e*t}function hs(e,t){return e*e*e*t}function gs(e,t,n,r,i){return fs(e,t)+ps(e,n)+ms(e,r)+hs(e,i)}var _s=class extends Qo{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gs(e,r.x,i.x,a.x,o.x),gs(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vs=class extends Qo{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gs(e,r.x,i.x,a.x,o.x),gs(e,r.y,i.y,a.y,o.y),gs(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ys=class extends Qo{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Qo{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xs=class extends Qo{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ds(e,r.x,i.x,a.x),ds(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Qo{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ds(e,r.x,i.x,a.x),ds(e,r.y,i.y,a.y),ds(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=Object.freeze({__proto__:null,ArcCurve:es,CatmullRomCurve3:os,CubicBezierCurve:_s,CubicBezierCurve3:vs,EllipseCurve:$o,LineCurve:ys,LineCurve3:bs,QuadraticBezierCurve:xs,QuadraticBezierCurve3:Ss,SplineCurve:class extends Qo{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ss(o,s.x,c.x,l.x,u.x),ss(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}}}),ws=class extends Qo{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Cs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Cs[n.type]().fromJSON(n))}return this}},Ts=class e extends aa{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Es=class e extends aa{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ds=class e extends aa{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new q(s,3)),this.setAttribute(`normal`,new q(c,3)),this.setAttribute(`uv`,new q(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Os=class e extends aa{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ks=class e extends Zo{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},As=class e extends aa{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new H,u=new H,d=new H;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},js=class e extends aa{constructor(e=new Ss(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Cs[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ms=class extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ns=class extends Ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return B(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ps=class extends Wi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new K(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fs=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Is=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ls=class extends Wi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new K(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Rs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function zs(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Bs(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Vs(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Hs(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Us=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Ws=class extends Us{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ln,endingEnd:ln}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case un:i=e,o=2*t-n;break;case dn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case un:a=e,s=2*n-t;break;case dn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Gs=class extends Us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ks=class extends Us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},qs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ks(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ws(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case on:t=this.InterpolantFactoryMethodDiscrete;break;case sn:t=this.InterpolantFactoryMethodLinear;break;case cn:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return on;case this.InterpolantFactoryMethodLinear:return sn;case this.InterpolantFactoryMethodSmooth:return cn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&zs(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};qs.prototype.ValueTypeName=``,qs.prototype.TimeBufferType=Float32Array,qs.prototype.ValueBufferType=Float32Array,qs.prototype.DefaultInterpolation=sn;var Js=class extends qs{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName=`bool`,Js.prototype.ValueBufferType=Array,Js.prototype.DefaultInterpolation=on,Js.prototype.InterpolantFactoryMethodLinear=void 0,Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}};Ys.prototype.ValueTypeName=`color`;var Xs=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}};Xs.prototype.ValueTypeName=`number`;var Zs=class extends Us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qs=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zs(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName=`quaternion`,Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends qs{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName=`string`,$s.prototype.ValueBufferType=Array,$s.prototype.DefaultInterpolation=on,$s.prototype.InterpolantFactoryMethodLinear=void 0,$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends qs{constructor(e,t,n,r){super(e,t,n,r)}};ec.prototype.ValueTypeName=`vector`;var tc=class{constructor(e=``,t=-1,n=[],r=fn){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=On(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(rc(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(qs.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Bs(o);o=Vs(o,1,c),s=Vs(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Xs(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(console.warn(`THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185`),!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];Hs(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(i&&i.length!==0){if(i[0].morphTargets){let e={},t=0;for(;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new Xs(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(ec,a+`.position`,i,`pos`,r),n(Qs,a+`.quaternion`,i,`rot`,r),n(ec,a+`.scale`,i,`scl`,r)}}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function nc(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Xs;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ec;case`color`:return Ys;case`quaternion`:return Qs;case`bool`:case`boolean`:return Js;case`string`:return $s}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function rc(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=nc(e.type);if(e.times===void 0){let t=[],n=[];Hs(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var ic={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},ac=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},oc=class{constructor(e){this.manager=e===void 0?ac:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var sc={},cc=class extends Error{constructor(e,t){super(e),this.response=t}},lc=class extends oc{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ic.get(`file:${e}`);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(sc[e]!==void 0){sc[e].push({onLoad:t,onProgress:n,onError:r});return}sc[e]=[],sc[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=sc[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new cc(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ic.add(`file:${e}`,t);let n=sc[e];delete sc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=sc[e];if(n===void 0)throw this.manager.itemError(e),t;delete sc[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uc=new WeakMap,dc=class extends oc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ic.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=uc.get(a);e===void 0&&(e=[],uc.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=tr(`img`);function s(){l(),t&&t(this);let n=uc.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}uc.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ic.remove(`image:${e}`);let n=uc.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}uc.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ic.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},fc=class extends oc{constructor(e){super(e)}load(e,t,n,r){let i=new vr,a=new dc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},pc=class extends Ci{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},mc=new G,hc=new H,gc=new H,_c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=it,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new yr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(hc),gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gc),t.updateMatrixWorld(),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vc=class extends _c{constructor(){super(new Ma(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Dn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},yc=class extends pc{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bc=new G,xc=new H,Sc=new H,Cc=class extends _c{constructor(){super(new Ma(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new V(4,2),this._viewportCount=6,this._viewports=[new yr(2,1,1,1),new yr(0,1,1,1),new yr(3,1,1,1),new yr(1,1,1,1),new yr(3,0,1,1),new yr(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),xc.setFromMatrixPosition(e.matrixWorld),n.position.copy(xc),Sc.copy(n.position),Sc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sc),n.updateMatrixWorld(),r.makeTranslation(-xc.x,-xc.y,-xc.z),bc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc,n.coordinateSystem,n.reversedDepth)}},wc=class extends pc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tc=class extends Oa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends _c{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dc=class extends pc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Oc=class extends pc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},kc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ac=new WeakMap,jc=class extends oc{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ic.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{if(Ac.has(a)===!0)r&&r(Ac.get(a)),i.manager.itemError(e),i.manager.itemEnd(e);else return t&&t(n),i.manager.itemEnd(e),n});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ic.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ac.set(s,t),ic.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ic.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Mc=class extends Ma{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Nc=`\\[\\]\\.:\\/`,Pc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Fc=`[^\\[\\]\\.:\\/]`,Ic=`[^`+Nc.replace(`\\.`,``)+`]`,Lc=`((?:WC+[\\/:])*)`.replace(`WC`,Fc),Rc=`(WCOD+)?`.replace(`WCOD`,Ic),zc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Fc),Bc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Fc),Vc=RegExp(`^`+Lc+Rc+zc+Bc+`$`),Hc=[`material`,`materials`,`bones`,`map`],Uc=class{constructor(e,t,n){let r=n||Wc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Pc,``)}static parseTrackName(e){let t=Vc.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Hc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wc.Composite=Uc,Wc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Wc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Wc.prototype.GetterByBindingType=[Wc.prototype._getValue_direct,Wc.prototype._getValue_array,Wc.prototype._getValue_arrayElement,Wc.prototype._getValue_toArray],Wc.prototype.SetterByBindingTypeAndVersioning=[[Wc.prototype._setValue_direct,Wc.prototype._setValue_direct_setNeedsUpdate,Wc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wc.prototype._setValue_array,Wc.prototype._setValue_array_setNeedsUpdate,Wc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wc.prototype._setValue_arrayElement,Wc.prototype._setValue_arrayElement_setNeedsUpdate,Wc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wc.prototype._setValue_fromArray,Wc.prototype._setValue_fromArray_setNeedsUpdate,Wc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Gc(e,t,n,r){let i=Kc(r);switch(n){case _t:return e*t;case St:return e*t/i.components*i.byteLength;case Ct:return e*t/i.components*i.byteLength;case wt:return e*t*2/i.components*i.byteLength;case Tt:return e*t*2/i.components*i.byteLength;case vt:return e*t*3/i.components*i.byteLength;case yt:return e*t*4/i.components*i.byteLength;case Et:return e*t*4/i.components*i.byteLength;case Dt:case Ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case kt:case At:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mt:case Pt:return Math.max(e,16)*Math.max(t,8)/4;case jt:case Nt:return Math.max(e,8)*Math.max(t,8)/2;case Ft:case It:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Bt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ht:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ut:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Gt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Kt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Zt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qt:case $t:case en:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rn:case an:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Kc(e){switch(e){case it:case at:return{byteLength:1,components:1};case st:case ot:case dt:return{byteLength:2,components:1};case ft:case pt:return{byteLength:2,components:4};case lt:case ct:case ut:return{byteLength:4,components:1};case ht:case gt:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function qc(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Jc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},X={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Yc={basic:{uniforms:xa([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:xa([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:xa([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:xa([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:xa([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:xa([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:xa([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:xa([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:xa([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:xa([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:xa([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distanceRGBA:{uniforms:xa([X.common,X.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distanceRGBA_vert,fragmentShader:Y.distanceRGBA_frag},shadow:{uniforms:xa([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Yc.physical={uniforms:xa([Yc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Xc={r:0,b:0,g:0},Zc=new oi,Qc=new G;function $c(e,t,n,r,i,a,o){let s=new K(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new J(new ya(1,1,1),new Da({name:`BackgroundCubeMaterial`,uniforms:ba(Yc.backgroundCube.uniforms),vertexShader:Yc.backgroundCube.vertexShader,fragmentShader:Yc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Zc.copy(n.backgroundRotation),Zc.x*=-1,Zc.y*=-1,Zc.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Zc.y*=-1,Zc.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qc.makeRotationFromEuler(Zc)),u.material.toneMapped=W.getTransfer(r.colorSpace)!==vn,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new J(new Es(2,2),new Da({name:`BackgroundMaterial`,uniforms:ba(Yc.background.uniforms),vertexShader:Yc.background.vertexShader,fragmentShader:Yc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=W.getTransfer(r.colorSpace)!==vn,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Xc,Ca(e)),r.buffers.color.setClear(Xc.r,Xc.g,Xc.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function el(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tl(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function nl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function rl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yo,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function il(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new La(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var al=4,ol=[.125,.215,.35,.446,.526,.582],sl=20,cl=new Tc,ll=new K,ul=null,dl=0,fl=0,pl=!1,ml=(1+Math.sqrt(5))/2,hl=1/ml,gl=[new H(-ml,hl,0),new H(ml,hl,0),new H(-hl,0,ml),new H(hl,0,ml),new H(0,ml,-hl),new H(0,ml,hl),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],_l=new H,vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_l}=i;ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tt,minFilter:tt,generateMipmaps:!1,type:dt,format:yt,colorSpace:gn,depthBuffer:!1},r=bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yl(r)),this._blurMaterial=Sl(r,e,t)}return r}_compileMaterial(e){let t=new J(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,n,r,i){let a=new Ma(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ll),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Gi({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new J(new ya,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(ll),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;xl(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new J(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;xl(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,cl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=gl[(r-t-1)%gl.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new J(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):sl;m>sl&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sl}`);let h=[],g=0;for(let e=0;e<sl;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];xl(t,3*v*(r>_-al?r-_+al:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,cl)}};function yl(e){let t=[],n=[],r=[],i=e,a=e-al+1+ol.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-al?s=ol[o-e+al-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new aa;h.setAttribute(`position`,new Yi(f,3)),h.setAttribute(`uv`,new Yi(p,2)),h.setAttribute(`faceIndex`,new Yi(m,1)),t.push(h),i>al&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function bl(e,t,n){let r=new xr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function xl(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Sl(e,t,n){let r=new Float32Array(sl),i=new H(0,1,0);return new Da({name:`SphericalGaussianBlur`,defines:{n:sl,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cl(){return new Da({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wl(){return new Da({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function El(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new vl(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new vl(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Dl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ir(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ol(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(er(n)?Zi:Xi)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function kl(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Al(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function jl(e,t,n){let r=new WeakMap,i=new yr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new Sr(g,m,h,u);_.type=ut,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ml(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Nl=new vr,Pl=new Ko(1,1),Fl=new Sr,Il=new Cr,Ll=new Ia,Rl=[],zl=[],Bl=new Float32Array(16),Vl=new Float32Array(9),Hl=new Float32Array(4);function Ul(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rl[i];if(a===void 0&&(a=new Float32Array(i),Rl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Wl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Kl(e,t){let n=zl[t];n===void 0&&(n=new Int32Array(t),zl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ql(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wl(n,t))return;e.uniform2fv(this.addr,t),Gl(n,t)}}function Yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Wl(n,t))return;e.uniform3fv(this.addr,t),Gl(n,t)}}function Xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wl(n,t))return;e.uniform4fv(this.addr,t),Gl(n,t)}}function Zl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gl(n,t)}else{if(Wl(n,r))return;Hl.set(r),e.uniformMatrix2fv(this.addr,!1,Hl),Gl(n,r)}}function Ql(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gl(n,t)}else{if(Wl(n,r))return;Vl.set(r),e.uniformMatrix3fv(this.addr,!1,Vl),Gl(n,r)}}function $l(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Wl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gl(n,t)}else{if(Wl(n,r))return;Bl.set(r),e.uniformMatrix4fv(this.addr,!1,Bl),Gl(n,r)}}function eu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wl(n,t))return;e.uniform2iv(this.addr,t),Gl(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wl(n,t))return;e.uniform3iv(this.addr,t),Gl(n,t)}}function ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wl(n,t))return;e.uniform4iv(this.addr,t),Gl(n,t)}}function iu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Wl(n,t))return;e.uniform2uiv(this.addr,t),Gl(n,t)}}function ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Wl(n,t))return;e.uniform3uiv(this.addr,t),Gl(n,t)}}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Wl(n,t))return;e.uniform4uiv(this.addr,t),Gl(n,t)}}function cu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Pl.compareFunction=515,a=Pl):a=Nl,n.setTexture2D(t||a,i)}function lu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Il,i)}function uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ll,i)}function du(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fl,i)}function fu(e){switch(e){case 5126:return ql;case 35664:return Jl;case 35665:return Yl;case 35666:return Xl;case 35674:return Zl;case 35675:return Ql;case 35676:return $l;case 5124:case 35670:return eu;case 35667:case 35671:return tu;case 35668:case 35672:return nu;case 35669:case 35673:return ru;case 5125:return iu;case 36294:return au;case 36295:return ou;case 36296:return su;case 35678:case 36198:case 36298:case 36306:case 35682:return cu;case 35679:case 36299:case 36307:return lu;case 35680:case 36300:case 36308:case 36293:return uu;case 36289:case 36303:case 36311:case 36292:return du}}function pu(e,t){e.uniform1fv(this.addr,t)}function mu(e,t){let n=Ul(t,this.size,2);e.uniform2fv(this.addr,n)}function hu(e,t){let n=Ul(t,this.size,3);e.uniform3fv(this.addr,n)}function gu(e,t){let n=Ul(t,this.size,4);e.uniform4fv(this.addr,n)}function _u(e,t){let n=Ul(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vu(e,t){let n=Ul(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yu(e,t){let n=Ul(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bu(e,t){e.uniform1iv(this.addr,t)}function xu(e,t){e.uniform2iv(this.addr,t)}function Su(e,t){e.uniform3iv(this.addr,t)}function Cu(e,t){e.uniform4iv(this.addr,t)}function wu(e,t){e.uniform1uiv(this.addr,t)}function Tu(e,t){e.uniform2uiv(this.addr,t)}function Eu(e,t){e.uniform3uiv(this.addr,t)}function Du(e,t){e.uniform4uiv(this.addr,t)}function Ou(e,t,n){let r=this.cache,i=t.length,a=Kl(n,i);Wl(r,a)||(e.uniform1iv(this.addr,a),Gl(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Nl,a[e])}function ku(e,t,n){let r=this.cache,i=t.length,a=Kl(n,i);Wl(r,a)||(e.uniform1iv(this.addr,a),Gl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Il,a[e])}function Au(e,t,n){let r=this.cache,i=t.length,a=Kl(n,i);Wl(r,a)||(e.uniform1iv(this.addr,a),Gl(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ll,a[e])}function ju(e,t,n){let r=this.cache,i=t.length,a=Kl(n,i);Wl(r,a)||(e.uniform1iv(this.addr,a),Gl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fl,a[e])}function Mu(e){switch(e){case 5126:return pu;case 35664:return mu;case 35665:return hu;case 35666:return gu;case 35674:return _u;case 35675:return vu;case 35676:return yu;case 5124:case 35670:return bu;case 35667:case 35671:return xu;case 35668:case 35672:return Su;case 35669:case 35673:return Cu;case 5125:return wu;case 36294:return Tu;case 36295:return Eu;case 36296:return Du;case 35678:case 36198:case 36298:case 36306:case 35682:return Ou;case 35679:case 36299:case 36307:return ku;case 35680:case 36300:case 36308:case 36293:return Au;case 36289:case 36303:case 36311:case 36292:return ju}}var Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fu(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mu(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function Lu(e,t){e.seq.push(t),e.map[t.id]=t}function Ru(e,t,n){let r=e.name,i=r.length;for(Iu.lastIndex=0;;){let a=Iu.exec(r),o=Iu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Lu(n,l===void 0?new Nu(s,e,t):new Pu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Fu(s),Lu(n,e)),n=e}}}var zu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ru(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Bu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Vu=37297,Hu=0;function Uu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Wu=new U;function Gu(e){W._getMatrix(Wu,W.workingColorSpace,e);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case _n:return[t,`LinearTransferOETF`];case vn:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ku(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Uu(e.getShaderSource(t),r)}return i}function qu(e,t){let n=Gu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Ju(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yu=new H;function Xu(){return W.getLuminanceCoefficients(Yu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yu.x.toFixed(4)}, ${Yu.y.toFixed(4)}, ${Yu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ed).join(`
`)}function Qu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $u(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ed(e){return e!==``}function td(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(e){return e.replace(rd,od)}var ad=new Map;function od(e,t){let n=Y[t];if(n===void 0){let e=ad.get(t);if(e!==void 0)n=Y[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return id(n)}var sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(e){return e.replace(sd,ld)}function ld(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ud(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function dd(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function fd(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function pd(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function md(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function hd(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function gd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dd(n),l=fd(n),u=pd(n),d=md(n),f=hd(n),p=Zu(n),m=Qu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ed).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(ed).join(`
`),_.length>0&&(_+=`
`)):(g=[ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ed).join(`
`),_=[ud(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Ju(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,qu(`linearToOutputTexel`,n.outputColorSpace),Xu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ed).join(`
`)),o=id(o),o=td(o,n),o=nd(o,n),s=id(s),s=td(s,n),s=nd(s,n),o=cd(o),s=cd(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Bu(i,i.VERTEX_SHADER,y),S=Bu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Ku(i,x,`vertex`),n=Ku(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new zu(i,h),T=$u(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Vu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var _d=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yd(e),t.set(e,n)),n}},yd=class{constructor(e){this.id=_d++,this.code=e,this.usedTimes=0}};function bd(e,t,n,r,i,a,o){let s=new si,c=new vd,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Yc[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,ne=_.isBatchedMesh===!0,re=!!a.map,M=!!a.matcap,ie=!!x,ae=!!a.aoMap,N=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,P=a.dispersion>0,me=a.iridescence>0,he=a.sheen>0,ge=a.transmission>0,F=fe&&!!a.anisotropyMap,_e=pe&&!!a.clearcoatMap,I=pe&&!!a.clearcoatNormalMap,L=pe&&!!a.clearcoatRoughnessMap,ve=me&&!!a.iridescenceMap,R=me&&!!a.iridescenceThicknessMap,ye=he&&!!a.sheenColorMap,be=he&&!!a.sheenRoughnessMap,xe=!!a.specularMap,Se=!!a.specularColorMap,Ce=!!a.specularIntensityMap,we=ge&&!!a.transmissionMap,Te=ge&&!!a.thicknessMap,Ee=!!a.gradientMap,De=!!a.alphaMap,Oe=a.alphaTest>0,ke=!!a.alphaHash,Ae=!!a.extensions,je=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ne,batchingColor:ne&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:gn,alphaToCoverage:!!a.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:N,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:F,clearcoat:pe,clearcoatMap:_e,clearcoatNormalMap:I,clearcoatRoughnessMap:L,dispersion:P,iridescence:me,iridescenceMap:ve,iridescenceThicknessMap:R,sheen:he,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:ge,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:a.combine,mapUv:re&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:N&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:de&&h(a.roughnessMap.channel),anisotropyMapUv:F&&h(a.anisotropyMap.channel),clearcoatMapUv:_e&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:I&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:R&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:be&&h(a.sheenRoughnessMap.channel),specularMapUv:xe&&h(a.specularMap.channel),specularColorMapUv:Se&&h(a.specularColorMap.channel),specularIntensityMapUv:Ce&&h(a.specularIntensityMap.channel),transmissionMapUv:we&&h(a.transmissionMap.channel),thicknessMapUv:Te&&h(a.thicknessMap.channel),alphaMapUv:De&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(re||De),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:re&&a.map.isVideoTexture===!0&&W.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&W.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ae&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&a.extensions.multiDraw===!0||ne)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Yc[t];n=wa.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new gd(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function xd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Sd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Sd),r.length>1&&r.sort(t||Cd),i.length>1&&i.sort(t||Cd)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Td(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wd,e.set(t,[i])):n>=r.length?(i=new wd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ed(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new H,color:new K};break;case`SpotLight`:n={position:new H,direction:new H,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Dd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Od=0;function kd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ad(e){let t=new Ed,n=Dd(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new G,o=new G;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(kd);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Od++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function jd(e){let t=new Ad(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Md(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new jd(e),t.set(n,[a])):r>=i.length?(a=new jd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pd=`uniform sampler2D shadow_pass;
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
}`;function Fd(e,t,n){let r=new Co,i=new V,a=new V,o=new yr,s=new Fs({depthPacking:mn}),c=new Is,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Nd,fragmentShader:Pd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new aa;m.setAttribute(`position`,new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new J(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:Qe,magFilter:Qe};d.map!==null&&d.map.dispose(),d.map=new xr(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new xr(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Id={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Ld(e,t){function n(){let t=!1,n=new yr,r=null,i=new yr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Id[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new K(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,j=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=j>=1);let re=null,M={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),N=new yr().fromArray(ie),oe=new yr().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),F(!1),_e(1),le(e.CULL_FACE),he(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return m!==t&&(e.useProgram(t),m=t,!0)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(ue(e.BLEND),h=!1);else if(h===!1&&(le(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a=a||n,o=o||r,s=s||i,(n!==_||a!==b)&&(e.blendEquationSeparate(P[n],P[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),F(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),L(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function F(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function _e(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function I(t){t!==O&&(te&&e.lineWidth(t),O=t)}function L(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):ue(e.POLYGON_OFFSET_FILL)}function ve(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function R(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function ye(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function be(){let t=M[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))}function Me(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Pe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},re=null,M={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new K(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,N.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:he,setMaterial:ge,setFlipSided:F,setCullFace:_e,setLineWidth:I,setPolygonOffset:L,setScissorTest:ve,activeTexture:R,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:je,viewport:Me,reset:Fe}}function Rd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):tr(`canvas`)}function h(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?_n:W.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(){D=0}function k(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e}function A(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&ve(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function j(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[Ye]:e.REPEAT,[Xe]:e.CLAMP_TO_EDGE,[Ze]:e.MIRRORED_REPEAT},M={[Qe]:e.NEAREST,[$e]:e.NEAREST_MIPMAP_NEAREST,[et]:e.NEAREST_MIPMAP_LINEAR,[tt]:e.LINEAR,[nt]:e.LINEAR_MIPMAP_NEAREST,[rt]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,M[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,M[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=A(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=R(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);ae(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===xt,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&se(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=Gc(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=Gc(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=ye(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=ye(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=o.colorSpace===``?null:W.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=R(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);ae(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,I(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=I(n);L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=I(n);r&&L(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),ee(i.depthTexture,0);let o=a.__webglTexture,c=I(i);if(i.depthTexture.format===1026)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?fe(i.__webglFramebuffer[0],t):fe(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function P(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)}function me(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&L(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=I(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&pe(t)}function he(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}}let ge=[],F=[];function _e(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,F.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ge.push(l),F.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,F)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function I(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=ee,this.setTexture2DArray=te,this.setTexture3D=j,this.setTextureCube=ne,this.rebindTextures=P,this.setupRenderTarget=me,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=L}function zd(e,t){function n(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Bd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vd=`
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

}`,Hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Da({vertexShader:Bd,fragmentShader:Vd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Hd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=new Ma;w.viewport=new yr;let T=new Ma;T.viewport=new yr;let E=[w,T],D=new Mc,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ba,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ba,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ba,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?xt:bt,a=_.stencil?mt:lt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xr(d.textureWidth,d.textureHeight,{format:yt,type:it,depthTexture:new Ko(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xr(f.framebufferWidth,f.framebufferHeight,{format:yt,type:it,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let j=new H,ne=new H;function re(e,t,n){j.setFromMatrixPosition(t.matrixWorld),ne.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(ne),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function M(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;M(D,i);for(let e=0;e<a.length;e++)M(a[e],i);a.length===2?re(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),ie(e,D,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Dn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let ae=null;function N(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new Ma,o.layers.enable(n),o.viewport=new yr,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new qo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let oe=new qc;oe.setAnimationLoop(N),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Wd=new oi,Gd=new G;function Kd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ca(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Wd.copy(o),Wd.x*=-1,Wd.y*=-1,Wd.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Wd.y*=-1,Wd.z*=-1),e.envMapRotation.value.setFromMatrix4(Gd.makeRotationFromEuler(Wd)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function qd(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Jd=class{constructor(e={}){let{canvas:t=nr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=hn;let x=0,S=0,C=null,w=-1,T=null,E=new yr,D=new yr,O=null,k=new K(0),A=0,ee=t.width,te=t.height,j=1,ne=null,re=null,M=new yr(0,0,ee,te),ie=new yr(0,0,ee,te),ae=!1,N=new Co,oe=!1,se=!1,ce=new G,le=new H,ue=new yr,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return C===null?j:1}let P=n;function me(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Ie,!1),t.addEventListener(`webglcontextrestored`,Le,!1),t.addEventListener(`webglcontextcreationerror`,Re,!1),P===null){let t=`webgl2`;if(P=me(t,e),P===null)throw me(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let he,ge,F,_e,I,L,ve,R,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe;function Fe(){he=new Dl(P),he.init(),Me=new zd(P,he),ge=new nl(P,he,e,Me),F=new Ld(P,he),ge.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),_e=new Al(P),I=new xd,L=new Rd(P,he,F,I,ge,Me,_e),ve=new il(y),R=new El(y),ye=new Jc(P),Ne=new el(P,ye),be=new Ol(P,ye,_e,Ne),xe=new Ml(P,be,ye,_e),ke=new jl(P,ge,L),Ee=new rl(I),Se=new bd(y,ve,R,he,ge,Ne,Ee),Ce=new Kd(y,I),we=new Td,Te=new Md(he),Oe=new $c(y,ve,R,F,xe,f,s),De=new Fd(y,xe,ge),Pe=new qd(P,_e,ge,F),Ae=new tl(P,he,_e),je=new kl(P,he,_e),_e.programs=Se.programs,y.capabilities=ge,y.extensions=he,y.properties=I,y.renderLists=we,y.shadowMap=De,y.state=F,y.info=_e}Fe();let z=new Ud(y,P);this.xr=z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(e){e!==void 0&&(j=e,this.setSize(ee,te,!1))},this.getSize=function(e){return e.set(ee,te)},this.setSize=function(e,n,r=!0){z.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ee=e,te=n,t.width=Math.floor(e*j),t.height=Math.floor(n*j),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ee*j,te*j).floor()},this.setDrawingBufferSize=function(e,n,r){ee=e,te=n,j=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(M)},this.setViewport=function(e,t,n,r){e.isVector4?M.set(e.x,e.y,e.z,e.w):M.set(e,t,n,r),F.viewport(E.copy(M).multiplyScalar(j).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),F.scissor(D.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){F.setScissorTest(ae=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Oe.getClearColor(),r=Oe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,P.clearBufferuiv(P.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,P.clearBufferiv(P.COLOR,0,m))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ie,!1),t.removeEventListener(`webglcontextrestored`,Le,!1),t.removeEventListener(`webglcontextcreationerror`,Re,!1),Oe.dispose(),we.dispose(),Te.dispose(),I.dispose(),ve.dispose(),R.dispose(),xe.dispose(),Ne.dispose(),Pe.dispose(),Se.dispose(),z.dispose(),z.removeEventListener(`sessionstart`,Ge),z.removeEventListener(`sessionend`,Ke),qe.stop()};function Ie(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function Le(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=_e.autoReset,t=De.enabled,n=De.autoUpdate,r=De.needsUpdate,i=De.type;Fe(),_e.autoReset=e,De.enabled=t,De.autoUpdate=n,De.needsUpdate=r,De.type=i}function Re(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ze(e){let t=e.target;t.removeEventListener(`dispose`,ze),Be(t)}function Be(e){Ve(e),I.remove(e)}function Ve(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=de);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=nt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ne.setup(i,r,s,n,c);let h,g=Ae;if(c!==null&&(h=ye.get(c),g=je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*pe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*pe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)ir(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(he.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function He(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,$e(e,t,n),e.side=0,e.needsUpdate=!0,$e(e,t,n),e.side=2):$e(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=Te.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];He(a,n,e),r.add(a)}else He(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ue=null;function We(e){Ue&&Ue(e)}function Ge(){qe.stop()}function Ke(){qe.start()}let qe=new qc;qe.setAnimationLoop(We),typeof self<`u`&&qe.setContext(self),this.setAnimationLoop=function(e){Ue=e,z.setAnimationLoop(e),e===null?qe.stop():qe.start()},z.addEventListener(`sessionstart`,Ge),z.addEventListener(`sessionend`,Ke),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(t),t=z.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=Te.get(e,v.length),g.init(t),v.push(g),ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),N.setFromProjectionMatrix(ce,Sn,t.reversedDepth),se=this.localClippingEnabled,oe=Ee.init(this.clippingPlanes,se),h=we.get(e,_.length),h.init(),_.push(h),z.enabled===!0&&z.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&Je(e,t,-1/0,y.sortObjects)}Je(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(ne,re),fe=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,fe&&Oe.addToRenderList(h,e),this.info.render.frame++,oe===!0&&Ee.beginShadows();let n=g.state.shadowsArray;De.render(n,e,t),oe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];Xe(r,i,e,a)}fe&&Oe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Ye(h,e,r,r.viewport)}}else i.length>0&&Xe(r,i,e,t),fe&&Oe.render(e),Ye(h,e,t);C!==null&&S===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),Ne.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],oe===!0&&Ee.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function Je(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||N.intersectsSprite(e)){r&&ue.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ce);let t=xe.update(e),i=e.material;i.visible&&h.push(e,t,i,n,ue.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||N.intersectsObject(e))){let t=xe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ue.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ue.copy(e.boundingSphere.center)),ue.applyMatrix4(e.matrixWorld).applyMatrix4(ce)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,ue.z,o)}}else i.visible&&h.push(e,t,i,n,ue.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Je(i[e],t,n,r)}function Ye(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),oe===!0&&Ee.setGlobalState(y.clippingPlanes,n),r&&F.viewport(E.copy(r)),i.length>0&&Ze(i,t,n),a.length>0&&Ze(a,t,n),o.length>0&&Ze(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Xe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new xr(1,1,{generateMipmaps:!0,type:he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`)?dt:it,minFilter:rt,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:W.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(16777215,.5),y.clear(),fe&&Oe.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),oe===!0&&Ee.setGlobalState(y.clippingPlanes,r),Ze(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),he.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Qe(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function Ze(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Qe(o,t,n,s,l,c)}}function Qe(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function $e(e,t,n){t.isScene!==!0&&(t=de);let r=I.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?R:ve).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ze),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return tt(e,s),u}else s.uniforms=Se.getUniforms(e),e.onBeforeCompile(s,y),u=Se.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Ee.uniform),tt(e,s),r.needsLights=ot(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=zu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nt(e,t,n,r,i){t.isScene!==!0&&(t=de),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gn,c=(r.isMeshStandardMaterial?R:ve).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=I.get(r),b=g.state.lights;if(oe===!0&&(se===!0||e!==T)){let t=e===T&&r.id===w;Ee.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ee.numPlanes||v.numIntersection!==Ee.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=$e(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(F.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,le.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,L),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,L),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ke.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(P,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&at(A,O),a&&r.fog===!0&&Ce.refreshFogUniforms(A,a),Ce.refreshMaterialUniforms(A,r,j,te,g.state.transmissionRenderTarget[e.id]),zu.upload(P,et(v),A,L)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(zu.upload(P,et(v),A,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Pe.update(n,S),Pe.bind(n,S)}}return S}function at(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let st=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=I.get(e);if(s.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(P.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(s.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(M).multiplyScalar(j).floor(),D.copy(ie).multiplyScalar(j).floor(),O=ae;if(n!==0&&(i=st),F.bindFramebuffer(P.FRAMEBUFFER,i)&&r&&F.drawBuffers(e,i),F.viewport(E),F.scissor(D),F.setScissorTest(O),a){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ge.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ge.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,Me.convert(c),Me.convert(l),a))}finally{let e=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ge.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s),P.readPixels(t,n,r,i,Me.convert(l),Me.convert(u),0);let f=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,f);let p=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ar(P,p,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,d),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(d),P.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let ct=P.createFramebuffer(),lt=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(ir(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Me.convert(t.format),_=Me.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(P.UNPACK_ROW_LENGTH),b=P.getParameter(P.UNPACK_IMAGE_HEIGHT),x=P.getParameter(P.UNPACK_SKIP_PIXELS),S=P.getParameter(P.UNPACK_SKIP_ROWS),C=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,l),P.pixelStorei(P.UNPACK_SKIP_ROWS,u),P.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ct),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,lt);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(P.UNPACK_ROW_LENGTH,y),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(P.UNPACK_SKIP_PIXELS,x),P.pixelStorei(P.UNPACK_SKIP_ROWS,S),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,F.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}};function Yd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new aa,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Xd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Xd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function Xd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Yi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Zd(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var Qd=class extends oc{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new vf(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=kc.extractUrlBase(e);a=kc.resolveURL(t,this.path)}else a=kc.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new lc(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===yf){try{a[Z.KHR_BINARY_GLTF]=new Sf(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Jf(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Z.KHR_MATERIALS_UNLIT:a[t]=new tf;break;case Z.KHR_DRACO_MESH_COMPRESSION:a[t]=new Cf(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:a[t]=new wf;break;case Z.KHR_MESH_QUANTIZATION:a[t]=new Tf;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function $d(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Z={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ef=class{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gn);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Dc(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new wc(s),o.distance=c;break;case`spot`:o=new yc(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Bf(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},tf=class{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return Gi}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gn),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,hn))}return Promise.all(r)}},nf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(i)}},af=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},sf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,hn)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},cf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(o[0],o[1],o[2],gn),Promise.all(i)}},uf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(o[0],o[1],o[2],gn),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,hn)),Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},pf=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ns}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},hf=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},gf=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},_f=class{constructor(e){this.name=Z.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},vf=class{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==kf.TRIANGLES&&e.mode!==kf.TRIANGLE_STRIP&&e.mode!==kf.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new H,a=new Xn,s=new H(1,1,1),c=new ho(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new oo(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);Ci.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},yf=`glTF`,bf=12,xf={JSON:1313821514,BIN:5130562},Sf=class{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,bf),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yf)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-bf,i=new DataView(e,bf),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===xf.JSON){let r=new Uint8Array(e,bf+a,t);this.content=n.decode(r)}else if(r===xf.BIN){let n=bf+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Cf=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Pf[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Pf[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Af[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gn,n)})})}},wf=class{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Tf=class{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}},Ef=class extends Us{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Df=new Xn,Of=class extends Ef{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Df.fromArray(i).normalize().toArray(i),i}},kf={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Af={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jf={9728:Qe,9729:tt,9984:$e,9985:nt,9986:et,9987:rt},Mf={33071:Xe,33648:Ze,10497:Ye},Nf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pf={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Ff={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},If={CUBICSPLINE:void 0,LINEAR:sn,STEP:on},Lf={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Rf(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Ms({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function zf(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Bf(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Vf(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Hf(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Uf(e){let t,n=e.extensions&&e.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Wf(n.attributes):e.indices+`:`+Wf(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Wf(e.targets[n]);return t}function Wf(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Gf(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Kf(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var qf=new G,Jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $d,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new fc(this.options.manager):new jc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lc(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return zf(i,a,r),Bf(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(kc.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Nf[r.type],t=Af[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Yi(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Nf[r.type],o=Af[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Ha(f,u/s),t.cache.add(n,c)),p=new Wa(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Yi(f,a,d);if(r.sparse!==void 0){let t=Nf.SCALAR,n=Af[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Yi(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=jf[n.magFilter]||1006,t.minFilter=jf[n.minFilter]||1008,t.wrapS=Mf[n.wrapS]||1e3,t.wrapT=Mf[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new vr(e);t.needsUpdate=!0,n(t)}),t.load(kc.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Bf(e,a),e.userData.mimeType=a.mimeType||Kf(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Z.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ro,Wi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new wo,Wi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Ms}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Z.KHR_MATERIALS_UNLIT]){let e=r[Z.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gn),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,hn)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Lf.OPAQUE;if(l===Lf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Lf.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Gi&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Gi&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Gi){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],gn)}return i.emissiveTexture!==void 0&&a!==Gi&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,hn)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Bf(n,i),t.associations.set(n,{materials:e}),i.extensions&&zf(r,n,i),n})}createUniqueName(e){let t=Wc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Xf(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Uf(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?i(o):Xf(new aa,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Rf(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===kf.TRIANGLES||u.mode===kf.TRIANGLE_STRIP||u.mode===kf.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new eo(l,f):new J(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===kf.TRIANGLE_STRIP?d.geometry=Zd(d.geometry,1):u.mode===kf.TRIANGLE_FAN&&(d.geometry=Zd(d.geometry,2));else if(u.mode===kf.LINES)d=new Io(l,f);else if(u.mode===kf.LINE_STRIP)d=new Mo(l,f);else if(u.mode===kf.LINE_LOOP)d=new Lo(l,f);else if(u.mode===kf.POINTS)d=new Uo(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Hf(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Bf(d,i),u.extensions&&zf(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&zf(r,c[0],i),c[0];let l=new Ra;i.extensions&&zf(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Ma(Yn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Tc(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bf(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new G;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ao(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new tc(i,void 0,l);return Bf(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,qf)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new to:t.length>1?new Ra:t.length===1?t[0]:new Ci,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Bf(o,i),i.extensions&&zf(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Ra;n.name&&(i.name=r.createUniqueName(n.name)),Bf(i,n),n.extensions&&zf(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Wi||e instanceof vr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];Ff[i.path]===Ff.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(Ff[i.path]){case Ff.weights:c=Xs;break;case Ff.rotation:c=Qs;break;case Ff.translation:case Ff.scale:c=ec;break;default:switch(n.itemSize){case 1:c=Xs;break;default:c=ec}}let l=r.interpolation===void 0?sn:If[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Ff[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Gf(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Qs?Of:Ef)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yf(e,t,n){let r=t.attributes,i=new wr;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=Gf(Af[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Gf(Af[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Hr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Xf(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Pf[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return W.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${W.workingColorSpace}" not supported.`),Bf(e,t),Yf(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Vf(e,t.targets,n)})}var Zf=class{constructor(e=`./assets/`){this.base=e,this.templates=new Map,this.failed=new Set,this.listeners=[],this.textures=new Map,this.manifest=null}get(e){var t;return(t=this.templates.get(e))==null?null:t}getTexture(e){var t;return(t=this.textures.get(e))==null?null:t}onLoaded(e){this.listeners.push(e)}async load(e){await this.loadManifest(),await Promise.all(e.map(e=>this.loadOne(e)))}async loadManifest(){if(!this.manifest){this.manifest=new Map;try{let e=await fetch(`${this.base}data/manifest.json`);if(!e.ok)return;let t=await e.json();for(let e=0;e<t.length;e++)this.manifest.set(t[e].id,t[e].out)}catch{}}}urlsFor(e){var t;let n=(t=this.manifest)==null?void 0:t.get(e);if(n)return[`${this.base}${n}`];let r=e.slice(e.indexOf(`/`)+1);return e.startsWith(`tex/`)?[`webp`,`jpg`,`png`].map(e=>`${this.base}textures/${r}.${e}`):[`${this.base}meshes/${r}.glb`]}async loadOne(e){if(this.templates.has(e)||this.failed.has(e))return;let t=this.urlsFor(e),n=t[0];try{let r=e=>{var t;return!e.ok||((t=e.headers.get(`content-type`))==null?``:t).includes(`text/html`)},i=await fetch(n);for(let e=1;e<t.length&&r(i);e++)n=t[e],i=await fetch(n);if(r(i))throw Error(`HTTP ${i.status} (not found)`);if(e.startsWith(`tex/`)){let t=new vr(await createImageBitmap(await i.blob()));t.colorSpace=hn,t.needsUpdate=!0,this.textures.set(e,t);for(let t=0;t<this.listeners.length;t++)this.listeners[t](e);return}let a=await i.arrayBuffer(),o=await new Qd().parseAsync(a,n.slice(0,n.lastIndexOf(`/`)+1));this.templates.set(e,o.scene);for(let t=0;t<this.listeners.length;t++)this.listeners[t](e)}catch(t){this.failed.add(e),console.warn(`[MeshLibrary] ${e} unavailable (${n}): ${t.message}; using a procedural placeholder`)}}},Qf=1.5;function $f(e){return Math.min(Math.max(typeof e==`number`&&e>0?e:1,1),Qf)}var ep=class{constructor(){this.dirty=!0}mark(){this.dirty=!0}consumeShadowDirty(){let e=this.dirty;return this.dirty=!1,e}};function tp(e){let t=new Jd({canvas:e,antialias:!0,alpha:!1});t.setPixelRatio($f(window.devicePixelRatio)),t.outputColorSpace=hn,t.toneMapping=0;let n=new Va;n.background=new K(15721938);let r=new Ma(50,1,.1,100);r.position.set(0,2,6);let i=()=>{let n=e.clientWidth||window.innerWidth,i=e.clientHeight||window.innerHeight;t.setSize(n,i,!1),r.aspect=n/i,r.updateProjectionMatrix();for(let e of a)e(n/i)},a=[];return window.addEventListener(`resize`,i),i(),{renderer:t,scene:n,camera:r,onResize:t=>{a.push(t),t((e.clientWidth||window.innerWidth)/(e.clientHeight||window.innerHeight))},resize:i,render:e=>t.render(n,e==null?r:e)}}var np=[`audio`,`model`,`texture`,`font`,`data`,`mesh`,`ui`],rp=e=>np.includes(e);async function ip(e){let t=await fetch(e);if(!t.ok)throw Error(`sceneLoader: ${e} -> HTTP ${t.status}`);return await t.json()}async function ap(e=`./assets/`){let[t,n]=await Promise.all([ip(`${e}data/scene.json`),ip(`${e}data/manifest.json`)]),r=new Set,i=e=>{for(let t of e.components)typeof t.props.textureAsset==`string`&&r.add(t.props.textureAsset);e.children.forEach(i)};i(t);let a=new Map,o=new fc;for(let t of n)(t.kind===`texture`||t.kind===`ui`)&&t.used&&r.has(t.id)&&a.set(t.id,o.load(`${e}${t.out}`));let s=new Map,c=e=>{let t=new Ci;t.name=e.name,t.visible=e.active,t.position.set(...e.position),t.quaternion.set(...e.rotation),t.scale.set(...e.scale);for(let i of e.components)if(i.type===`MeshRenderer`&&i.enabled){var n,r;let e=String((n=i.props.textureAsset)==null?``:n),o=new Ms({map:(r=a.get(e))==null?null:r});t.add(new J(new ya(1,1,1),o))}s.set(e.path,t);for(let n of e.children)t.add(c(n));return t};return{root:c(t),byPath:s,manifest:n,nodeCount:s.size}}function op(e){let t=0,n=performance.now(),r=!0,i=a=>{if(!r)return;let o=Math.max(0,Math.min(.1,(a-n)/1e3));n=a,e(o),t=requestAnimationFrame(i)};return t=requestAnimationFrame(i),{stop(){r=!1,cancelAnimationFrame(t)}}}var sp=class{constructor(e,t=1/60,n=6){this.tweens=e,this.stepS=t,this.maxSteps=n,this.acc=0}advance(e,t=()=>void 0){if(!(e>=0))throw Error(`TickerDriver.advance: dtS must be >= 0`);this.tweens.update(e),this.acc+=e;let n=0,r=0;for(;this.acc>=this.stepS;){if(n>=this.maxSteps){r+=this.acc-this.acc%this.stepS,this.acc%=this.stepS;break}this.acc-=this.stepS,n+=1,t(this.stepS)}return{steps:n,alpha:this.acc/this.stepS,dropped:r}}get pending(){return this.acc}reset(){this.acc=0}},cp=e=>e,lp=class{constructor(){this.items=[],this.instant=!1}add(e,t,n,r){if(this.instant||e<=0)return n(1),r==null||r(),{cancel:()=>void 0,done:!0};let i={t:0,dur:e,ease:t,onUpdate:n,onDone:r,finished:!1};return this.items.push(i),{cancel:()=>{i.finished=!0;let e=this.items.indexOf(i);e>=0&&this.items.splice(e,1)},get done(){return i.finished}}}call(e,t){return this.add(Math.max(e,0),cp,()=>void 0,t)}update(e){if(this.items.length===0)return;let t=[];for(let n of this.items){n.t+=e;let r=Math.min(1,n.t/n.dur);n.onUpdate(n.ease(r)),r>=1&&t.push(n)}if(t.length!==0){this.items=this.items.filter(e=>!t.includes(e));for(let e of t){var n;e.finished=!0,(n=e.onDone)==null||n.call(e)}}}get busy(){return this.items.length>0}stopAll(){for(let e of this.items)e.finished=!0;this.items=[]}},Q=Math.PI/180;function up(e){return e.closed||e.gapStartDeg===null||e.gapSizeDeg===null?{startDeg:0,sweepDeg:360}:{startDeg:e.gapStartDeg+e.gapSizeDeg,sweepDeg:360-e.gapSizeDeg}}function dp(e){let t=e.rodVisibleT;if(e.shape===`straight`&&t!==null&&t[0]!==null&&t[1]!==null){let n=t[0]+e.thickness,r=t[1]-e.thickness;if(r>n)return[[n,0],[r,0]]}return e.pathLocal.map(e=>[e[0],e[1]])}function fp(e,t,n,r=[0,0]){let i=e.axisDeg*Q,a=Math.cos(i),o=Math.sin(i);return r[0]=e.origin[0]+t*a-n*o,r[1]=e.origin[1]+t*o+n*a,r}function pp(e){let t=1/0,n=-1/0,r=1/0,i=-1/0,a=(e,a,o)=>{e-o<t&&(t=e-o),e+o>n&&(n=e+o),a-o<r&&(r=a-o),a+o>i&&(i=a+o)};for(let t=0;t<e.rings.length;t++){let n=e.rings[t];a(n.centre[0],n.centre[1],n.radius+n.thickness)}let o=[0,0];for(let t=0;t<e.bars.length;t++){let n=e.bars[t];if(a(n.origin[0],n.origin[1],.4),n.shape!==`straight`)continue;let r=dp(n),i=r[0];for(let e=1;e<r.length;e++)r[e][0]>i[0]&&(i=r[e]);fp(n,i[0],i[1],o),a(o[0],o[1],n.thickness)}return isFinite(t)?{minX:t,maxX:n,minY:r,maxY:i}:{minX:-1,maxX:1,minY:-1,maxY:1}}var mp={topReserve:.16,bottomReserve:.095,sideMargin:.02};function hp(e,t,n=0,r=mp){let i=e.maxX-e.minX,a=e.maxY-e.minY,o=Math.max(.2,1-r.topReserve-r.bottomReserve),s=Math.max(.2,1-2*r.sideMargin),c=a/2/o,l=i/2/(t*s),u=Math.max(n>0?n:c,l),d=1-(r.topReserve+(1-r.bottomReserve));return{centreX:(e.minX+e.maxX)/2,centreY:(e.minY+e.maxY)/2-d*u,halfHeight:u}}function gp(e,t,n,r,i=[0,0]){return i[0]=e.centreX+n*e.halfHeight*t,i[1]=e.centreY+r*e.halfHeight,i}var _p=new H;function vp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;_p.copy(t),_p[r]=0,_p.normalize();let l=.5*o/(o+s),u=1-_p.angleTo(e)/c;return Math.sign(_p[n])===1?u*l:s/(o+s)+l+l*(1-u)}var yp=class e extends ya{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=vp(m,c,`z`,`y`,i,n),f[a+1]=1-vp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-vp(m,c,`z`,`y`,i,n),f[a+1]=1-vp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-vp(m,c,`x`,`z`,i,e),f[a+1]=vp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-vp(m,c,`x`,`z`,i,e),f[a+1]=1-vp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-vp(m,c,`x`,`y`,i,e),f[a+1]=1-vp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=vp(m,c,`x`,`y`,i,e),f[a+1]=1-vp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},bp={pickTolerance:.7,ringTouchMargin:.55,armPickRadius:.54,maxStepDegrees:3,maxSlideStep:.05,smoothTime:.05,tickDegrees:18,tickUnits:.4,introEnabled:1,introPieceDuration:.35,introStaggerPerScreen:.8,introStartDelay:.1,introCarrotDuration:.4,introCarrotGap:.08,contactSkin:-.02,popDelayMax:.1,comboStartCount:3,comboStartWindow:3.5,comboStepWindow:1.6},xp={bumpMaxAngle:8,bumpTriggerPush:6,bumpKick:260,bumpCooldown:.22,springStiffness:900,springDamping:22,outlineWidth:.04},Sp={bowPivot:{x:.5,y:.72},modelEuler:{x:0,y:180,z:0},bowTilt:-40,slideGravity:1400,slideDamping:1.5,slideFriction:3,bowHalfWidth:.345,maxSwing:60,pendulumLength:.75,pendulumGravity:30,pendulumDamping:2.2,pivotAccelScale:1,fallTime:.28,fallGravity:28,flyDuration:.55,flyJumpPower:1.6,insertDepth:.32,insertDuration:.14,twistDuration:.16},Cp={height:1.65,hangPivot:{x:.5,y:.36},keyholePivot:{x:.5,y:.46},modelEuler:{x:0,y:180,z:0},depthOffset:-.1,shackleTilt:-30,shackleOverlap:.06,shackleLift:.22,openDuration:.18,vanishDuration:.2,squashDuration:.12,squashScale:{x:1.2,y:.75},stretchScale:{x:.9,y:1.15},shakeStagger:.1,shakePunchScale:.1,shakePunchDuration:.3,shakeTiltX:15,shakeTiltUp:.08,shakeTiltDown:.25},wp={spinSpeed:70,bobHeight:.08,bobSpeed:1.25,collectFxScale:1.6,fxLift:.2,popScale:1.75,flyHeight:.75,collectDuration:.75},$={hitSparkScale:.45,fxLift:.35,comboTextWidth:.4,comboEdgeMargin:.04,comboPopDuration:.25,comboHoldDuration:.45,comboFadeDuration:.35,comboRise:.04,comboSortingOrder:500,rainbowSparks:1,rainbowCount:4,rainbowSpeed:[1.5,3.2],rainbowSize:[.07,.13],rainbowLifetime:[.25,.45],rainbowSaturation:.7,rainbowGravity:.6,unlockFxScale:2.2,iceBreakScale:.8,breakBurstScale:.9,breakBurstSpeedScale:.3,fragmentSpacing:.22,fragmentScale:.75,fragmentSpeed:8,fragmentLifetime:.3,fragmentGravity:14,fragmentsFall:1,fallGravity:38,fallBurstSpeed:5,fallUpKick:7,fallLift:.8,fallMaxTime:4,effectLifetime:3,breakLight:1,lightIntensity:22,lightRange:9.5,lightRiseTime:.03,lightDuration:.45,lightHeight:1.6,lightUsesPieceColor:1,lightColor:[1,.9,.6,1],lightWhiten:.35,unlockFxByColor:{2:`PowerupActivateBlue`,11:`PowerupActivateBlue`,4:`PowerupActivateBlue`,5:`PowerupActivateGreen`,6:`PowerupActivateGreen`,9:`PowerupActivatePurple`,8:`PowerupActivatePurple`,13:`PowerupActivateRed`,10:`PowerupActivateRed`,3:`PowerupActivateRed`,14:`PowerupActivateYellow`,7:`PowerupActivateYellow`},unlockFxPrefab:`PowerupActivateYellow`,comboPitches:[1,1.122,1.26,1.498]},Tp={iceShardSize:.75,shardVariants:8,contactMergeDistance:.3,maxSparksPerHit:3,ringArcStepDeg:6,barFeedbackUnit:.025},Ep={SparkExplosion:[{n:`Glow`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[2.7,2.7],rot:[0,6.2832],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9963,.9846,.964,.9334,.8919,.8386,.7723,.6923],rotV:[-3.1416,3.1416],grad:{c:[[.0088,1,1,0],[.9941,1,.5608,0]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0},{n:`SparkExplosion(root)`,dur:1,loop:!1,delay:0,life:[.3,.6],spd:[1,8],size:[.04,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,35]],rate:0,s:3,shape:[`sphere`,.25,0],mode:1,ls:.1,vs:.05,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,.9844,.9375,.8594,.75,.6094,.4375,.2344,0],grad:{c:[[0,1,1,1],[1,.9843,1,0]],a:[[0,0],[.1283,1],[.8047,1],[1,0]]},damp:.2,limit:0,grav:1.2}],BalloonPopExplosion:[{n:`BalloonPopExplosion(root)`,dur:.35,loop:!1,delay:0,life:[.1,.2],spd:[1,3],size:[.07,.1],rot:[0,0],col:[1,1,1,1],burst:[[0,12]],rate:0,s:2,shape:[`sphere`,.8,0],mode:1,ls:2,vs:.2,order:1,blend:`a`,tex:`tri`,clip:!1,sizeC:[1,1,1,1,1,1,.9389,.5879,.0275],grad:{c:[[0,1,.9647,.9529],[1,1,.9647,.9529]],a:[[0,1],[.3211,1],[1,0]]},damp:.15,limit:0,grav:0},{n:`Sparks`,dur:1,loop:!1,delay:0,life:[.15,.35],spd:[7,19],size:[.04,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,15]],rate:0,s:1,shape:[`sphere`,.4,.5],mode:1,ls:.5,vs:.02,order:0,blend:`a`,tex:`cstretch`,clip:!1,sizeC:[1,.9844,.9375,.8594,.75,.6094,.4375,.2344,0],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,0],[.1283,1],[.4151,1],[1,0]]},damp:.3,limit:0,grav:.7},{n:`Ring`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[1.2,1.2],rot:[0,6.2832],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`+`,tex:`ring`,clip:!1,sizeC:[.5206,.6803,.7999,.8852,.9419,.976,.9932,.9993,1],rotV:[-3.1416,3.1416],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0}],FrostExplosion:[{n:`Glow`,dur:1,loop:!1,delay:0,life:[.35,.35],spd:[0,0],size:[6,6],rot:[0,6.2832],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9934,.973,.9375,.8859,.8169,.7294,.6223,.4944],rotV:[-3.1416,3.1416],grad:{c:[[0,.5765,1,1],[.6436,0,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0},{n:`CentralOrb`,dur:5,loop:!1,delay:0,life:[.3,.3],spd:[0,0],size:[1.6,1.6],rot:[0,6.2832],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:4,ls:2,vs:0,order:0,blend:`a`,tex:`circle`,clip:!1,sizeC:[.5035,.8492,.9607,.9079,.7771,.5945,.3865,.1796,0],grav:0},{n:`FrostSmoke`,dur:1,loop:!1,delay:0,life:[.7,1],spd:[4,9],size:[1.3,1.9],rot:[0,6.2832],col:[1,1,1,.2157],burst:[[0,12]],rate:0,s:1,shape:[`sphere`,.2,1],mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`cloud`,clip:!1,rotV:[-2.3777,2.5307],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.2,limit:.3,grav:.3},{n:`IceDebris`,dur:1,loop:!1,delay:0,life:[.5,1.7],spd:[9,16],size:[.05,.15],rot:[0,6.2832],col:[1,1,1,1],burst:[[0,15]],rate:0,s:1,shape:[`sphere`,.01,1],mode:0,ls:1,vs:.02,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[0,.5423,.8587,.9784,.935,.7746,.5381,.2663,0],rotV:[-1.5708,1.5708],grad:{c:[[0,1,1,1],[.305,.5922,1,1],[1,.3686,1,1]],a:[[0,1],[1,1]]},damp:.1,limit:1,grav:2},{n:`FrostExplosion(root)`,dur:1,loop:!1,delay:0,life:[.15,.4],spd:[6,12],size:[.6,.6],rot:[0,0],col:[1,1,1,1],burst:[[0,18]],rate:0,s:1,shape:[`sphere`,.7,0],mode:1,ls:3,vs:0,order:0,blend:`+`,tex:`tri`,clip:!1,sizeC:[.6312,.8001,.7904,.663,.5324,.3998,.2661,.1325,0],grad:{c:[[.0015,1,1,1],[.9971,.4941,1,1]],a:[[0,1],[.9971,1]]},damp:.2,limit:0,grav:0},{n:`SnowFlakes`,dur:2,loop:!1,delay:0,life:[.3,2.2],spd:[8,22],size:[.12,.2],rot:[0,0],col:[1,1,1,1],burst:[[0,12]],rate:0,s:1,shape:[`sphere`,.01,0],mode:0,ls:1,vs:.1,order:0,blend:`a`,tex:`snow`,clip:!1,sizeC:[1,1,1,1,.9921,.9221,.7547,.458,0],rotV:[-20.5798,21.9039],grad:{c:[[0,1,1,1],[1,.5647,1,1]],a:[[0,1],[1,1]]},damp:.25,limit:1,grav:.2}],PowerOrbFrostElemental:[{n:`Smoke`,dur:1,loop:!0,delay:0,life:[1,1],spd:[1,1],size:[1.2,1.4],rot:[-6.2832,6.2832],col:[1,1,1,.1373],burst:[],rate:12,s:1,shape:[`sphere`,.15,1],mode:0,ls:4.2,vs:.45,order:1,blend:`+`,tex:`cloud`,clip:!1,sizeC:[.2483,.4059,.5499,.6779,.7878,.8772,.9439,.9856,1],rotV:[-5.9034,6.2832],grad:{c:[[.3231,1,1,1],[1,.625,.8774,1]],a:[[0,0],[.3011,1],[1,0]]},damp:.15,limit:0,grav:.25},{n:`PowerOrbFrostElemental(root)`,dur:.1,loop:!1,delay:0,life:[.1,.1],spd:[0,0],size:[.65,.65],rot:[0,6.2832],col:[1,1,1,0],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`+`,tex:`glow`,clip:!1,sizeC:[1,1,1,1,1,1,1,1,1],grav:0},{n:`Sparks`,dur:1,loop:!0,delay:0,life:[.8,1.5],spd:[.2,.7],size:[.09,.13],rot:[0,0],col:[1,1,1,1],burst:[],rate:12,s:1,shape:[`sphere`,.26,0],mode:0,ls:1,vs:0,order:0,blend:`a`,tex:`snow`,clip:!1,sizeC:[1,1,1,1,.9543,.7157,.4771,.2386,0],rotV:[-7.854,7.854],grad:{c:[[0,1,1,1],[1,0,1,1]],a:[[0,0],[.2577,1],[.8349,1],[1,0]]},damp:.15,limit:.3,grav:.15},{n:`OrbGlow`,dur:5,loop:!0,delay:0,life:[.2,.2],spd:[0,0],size:[1.5,1.5],rot:[0,6.2832],col:[0,1,1,1],burst:[],rate:5,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[.9933,.9709,.9213,.8708,.8458,.8666,.9176,.9695,.9933],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[.5006,.702],[1,1]]},grav:0}],PowerupActivateBlue:[{n:`PowerupActivateBlue(root)`,dur:1,loop:!1,delay:0,life:[.2,.6],spd:[3,9],size:[.03,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,25]],rate:0,s:1,shape:[`sphere`,.25,0],mode:1,ls:1,vs:.07,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,.9892,.957,.9031,.8276,.7305,.6117,.4711,.3088],grad:{c:[[0,1,1,1],[.9971,0,1,1]],a:[[0,0],[.1283,1],[.433,1],[.4845,0],[.542,1],[.595,0],[.8047,1],[1,0]]},damp:.25,limit:.1,grav:0},{n:`Glow`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[2.7,2.7],rot:[0,6.2832],col:[0,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9963,.9846,.964,.9334,.8919,.8386,.7723,.6923],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0}],PowerupActivateGreen:[{n:`PowerupActivateGreen(root)`,dur:1,loop:!1,delay:0,life:[.2,.6],spd:[3,9],size:[.03,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,25]],rate:0,s:1,shape:[`sphere`,.25,0],mode:1,ls:1,vs:.07,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,.9892,.957,.9031,.8276,.7305,.6117,.4711,.3088],grad:{c:[[0,1,1,1],[1,0,1,0]],a:[[0,0],[.1283,1],[.433,1],[.4845,0],[.542,1],[.595,0],[.8047,1],[1,0]]},damp:.25,limit:.1,grav:0},{n:`Glow`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[2.7,2.7],rot:[0,6.2832],col:[0,1,.0078,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9963,.9846,.964,.9334,.8919,.8386,.7723,.6923],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0}],PowerupActivatePurple:[{n:`PowerupActivatePurple(root)`,dur:1,loop:!1,delay:0,life:[.2,.6],spd:[3,9],size:[.03,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,25]],rate:0,s:1,shape:[`sphere`,.25,0],mode:1,ls:1,vs:.07,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,.9892,.957,.9031,.8276,.7305,.6117,.4711,.3088],grad:{c:[[0,1,1,1],[.9971,.8196,0,1]],a:[[0,0],[.1283,1],[.433,1],[.4845,0],[.542,1],[.595,0],[.8047,1],[1,0]]},damp:.25,limit:.1,grav:0},{n:`Glow`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[2.7,2.7],rot:[0,6.2832],col:[1,0,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9963,.9846,.964,.9334,.8919,.8386,.7723,.6923],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0}],PowerupActivateRed:[{n:`Glow`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[2.7,2.7],rot:[0,6.2832],col:[1,0,0,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9963,.9846,.964,.9334,.8919,.8386,.7723,.6923],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0},{n:`PowerupActivateRed(root)`,dur:1,loop:!1,delay:0,life:[.2,.6],spd:[3,9],size:[.03,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,25]],rate:0,s:1,shape:[`sphere`,.25,0],mode:1,ls:1,vs:.07,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,.9892,.957,.9031,.8276,.7305,.6117,.4711,.3088],grad:{c:[[0,1,1,1],[1,1,0,0]],a:[[0,0],[.1283,1],[.433,1],[.4845,0],[.542,1],[.595,0],[.8047,1],[1,0]]},damp:.25,limit:.1,grav:0}],PowerupActivateYellow:[{n:`PowerupActivateYellow(root)`,dur:1,loop:!1,delay:0,life:[.2,.6],spd:[3,9],size:[.03,.04],rot:[0,0],col:[1,1,1,1],burst:[[0,25]],rate:0,s:1,shape:[`sphere`,.25,0],mode:1,ls:1,vs:.07,order:0,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,.9892,.957,.9031,.8276,.7305,.6117,.4711,.3088],grad:{c:[[0,1,1,1],[1,1,.7922,0]],a:[[0,0],[.1283,1],[.433,1],[.4845,0],[.542,1],[.595,0],[.8047,1],[1,0]]},damp:.25,limit:.1,grav:0},{n:`Glow`,dur:1,loop:!1,delay:0,life:[.2,.2],spd:[0,0],size:[2.7,2.7],rot:[0,6.2832],col:[1,.6667,0,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:2,vs:0,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9963,.9846,.964,.9334,.8919,.8386,.7723,.6923],grad:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]},damp:.09,limit:.7,grav:0}],SparkleExplosionYellow:[{n:`Glow`,dur:2,loop:!1,delay:0,life:[.5,.5],spd:[0,0],size:[3.5,3.5],rot:[0,0],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:1,vs:.3,order:0,blend:`a`,tex:`glow`,clip:!1,sizeC:[1,.9754,.9508,.9263,.9017,.8771,.8525,.8279,.8034],grad:{c:[[0,1,1,0],[1,1,.659,0]],a:[[0,1],[1,0]]},damp:.05,limit:.5,grav:0},{n:`CentralOrb`,dur:2,loop:!1,delay:0,life:[.4,.4],spd:[0,0],size:[.85,.85],rot:[0,0],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:1,vs:.3,order:0,blend:`+`,tex:`glow`,clip:!1,sizeC:[.4949,.8749,.9307,.8239,.6505,.446,.2458,.0854,0],grad:{c:[[0,1,1,1],[1,1,1,0]],a:[[0,1],[1,1]]},damp:.05,limit:.5,grav:0},{n:`Ring`,dur:2,loop:!1,delay:0,life:[.25,.25],spd:[0,0],size:[2.2,2.2],rot:[0,0],col:[1,1,1,1],burst:[[0,1]],rate:0,s:1,shape:null,mode:0,ls:1,vs:.3,order:0,blend:`+`,tex:`ring`,clip:!1,sizeC:[.3315,.4939,.6323,.7476,.8403,.9112,.961,.9904,1],grad:{c:[[0,1,1,1],[1,1,.772,0]],a:[[0,1],[1,0]]},damp:.05,limit:.5,grav:0},{n:`SparkleExplosionYellow(root)`,dur:1,loop:!1,delay:0,life:[.7,1.2],spd:[8,11],size:[.15,.175],rot:[6.2832,6.2832],col:[1,1,1,1],burst:[[0,25]],rate:0,s:1.3,shape:[`sphere`,.25,1],mode:0,ls:2,vs:0,order:1,blend:`+`,tex:`sparkle`,clip:!1,sizeC:[.2999,.7689,.837,.5379,.7386,.3299,.357,.4071,0],grad:{c:[[0,1,1,1],[1,1,.8227,.4412]],a:[[0,1],[1,1]]},damp:.2,limit:.2,grav:.05},{n:`SparkleTrail`,dur:1,loop:!1,delay:0,life:[.5,1],spd:[0,0],size:[.09,.12],rot:[0,0],col:[1,1,1,1],burst:[[0,0]],rate:0,s:1,shape:[`sphere`,.01,0],mode:0,ls:1,vs:.01,order:0,blend:`+`,tex:`sparkle`,clip:!1,sizeC:[.3371,.8963,.619,.3885,.7456,.5376,.2915,.086,0],grad:{c:[[0,1,1,1],[.7342,1,.934,0],[1,1,.628,0]],a:[[0,1],[.8349,1]]},damp:.2,limit:.3,grav:0}]},Dp=`/wn/Cf8Q/xD/E/8T/xP7CP0R+xHmAeYB5gH5DvkO/y7/Lv8V/wT/BP8H/wn/Hv8j/y//L/8x/zH/Kf8o/xP/Ef8J/wn/EP8Q/xP/M/8y/Qb9Av4C/AL8AvEA6gDqAOoA6wDrAOwA+AD7APsB/wP+Af4A/AD9A/8j/yb/Jv8r/yX/CP8Z/BneAvoA/AL0AvQC8gDoAvkH+Qj4B/gH7gDvAO8A+QH5Ae4B7gH+EfsQ/BLgAv0K/Qr8Cf0L/QvxD/EP/wn/Cf8J/xD/EP8T/xP/E/0R/RH7EeYB5gHmAfkO+Q7/Lv8V/xX/BP8E/wn/Hv8e/yP/L/4u/zH/Mf8p/xP/Ef8J/wj/Cf8Q/xP/M/8y/Qb9Av4C/ALyAO0A6gDqAOoA6wDrAOsA7AD4APsB/wP+Af4A/AD9A/8j/yb/K/8q/yX/CP8Z3gL6APwC+RT0AvIA6ALoAvkH+Af4B+4A7gDvAPkB+QHuAe4B/hH7EPwS/BL9Cv0K/An9C/0L8Q/xD/EP/xT/Cf8J/wn/EP8Q/xP/E/sI/RH9EfsR5gHmAeYB+Q7+Kv8u/xX/FP8E/wf/Cf8e/yP/L/8v/zH/Mf8p/xP/E/8R/wj/Cf8Q/xP/MPwu7AT1APwC8gDwAOwA7ADqAOcA6ADqAOkA6gDsAPgA/gT+BPsA6gD6A/8j/yb/K/8q/wj/Gf8Z3gL6APwC9AL0AvIA6AL5B/kI+AfvAe4A7wD4AfkB7wHuAf4R+xD8EvwS4AL9CvwJ/Qv9C/EP8Q/xD/8F/xT/FP8J/wn/Cf8Q/xD/E/8T+wj9EfsR+xHmAeYB+Q75Dv4q/y7/Ff8E/wT/Cf8e/x7/I/8v/i7/Mf8x/yn/E/8R/wn+B/8I/gf8B+sE6ADyAPMA7wDrAOwA7ADnAMYAvgDXAOYA6QDqAOoA+QTsAesA5QDoAfwQ/RP+Jv8l/wj/Gd4C+gD6APkU9ALyAOgC6AL5B/gH+AfuAO8A+AH5AfkB7gHuAfsQ+xD8EuAC/Qr8Cf0L/QvxD/EP8Q//Bf8F/xX/FP8U/wn/Cf8J/xD/EP8T/xP7CP0R+xHmAeYB5gH5DvkO/y7/Ff8V/wT/B/8J/x79H/8v/y//Mf8x/yn/Ff4Q/Q72AvcB8ADrAOYA2gDaANkA2gDoAOsA7QDnAMMAuwDVAOUA6QDmANMA0wDUAN8A4QDiAPAB6QHsA/wD/wL7A94C+gD8AvQC9ALnAOgC+Qf5CPgH7gDuAO8A+QH5Ae4B7gH+EfsQ/BLgAv0K/Qr9C/0L8Q/xD/EP/wX/Bfsb/xr/Ff8U/xT/Cf8J/wn/EP8Q/xP/E/sI/RH7EeYB5gHmAfkO/ir/Lv8V/xT/BP8H/x7/Hv8j/y/+Lv4t/ij+I/EE7wHcAOMAyQDiAOMA0wDTANIA0gDSANQA6gDlAMMAuwDUAOMA5gDTANAA0ADXANkA2QDWAMkAywDiAPkA+ADsANkA8QL5FPQC8gDoAugC+Qj4B+8B7gDvAPgB+QHuAe4B/hH7EPwS4AL9Cv0K/Qv9C/EP8Q/xD/8F/wX7G/0U/xr/Gv8V/xT/FP8J/wn/Cf8Q/xD/E/8T+wj9EfsR5gHmAfkO+Q7+Kv8u/xX/BP8E/wn/Hv0f/R73CfIE8gP5A+oA6wDfANwAxgDHAM8AzgDVAMwAywDOANAA0gDPAMkAxgDMAM4A0ADQAM4AyADMAMsAwADIAMoA2ADcAOIA0QDRANIA8QD0AvMA5wDoAvkH+Af4B+4A7wD4AfkB+QHuAf4R+xD8EuAC/Qr9Cv0L/QvxD/EP8Q//Bf8F+xv9FP0U/xP/Gv8a/xX/FP8U/wn/Cf8J/xD/EP8T/xP7CP0R+xHmAeYB+Q75Dv8u/xX/FP8E/wf8COkD8ALnAOIA2wDdANoAzgDNANUAzQDIAMgAxADDAMUAwgDDAM8A0ADNAMkAxwDMAMwAzgDMAMEAwQDBALwAyADKANUAwQDOAMMAwgDMAMsAzQDVAOAA4wH2DPkI+AfvAe4A7wD5AfkB7gH+EfsQ/BLgAv0K/Qr9C/0L8Q/xD/EP/wX/Bfsb/RT9FOAD/1z/XP8T/xr/Gv8U/xT/Cf8J/wn/EP8Q/xP/E/0R/RH7EeYB5gH5DvkO/y7/Ff0D/gLyAe0A4gDgANEAyQDdANAAxADKAMMAwQDDAMoAyQC9ALwAwgDEAMYAzwDMAMkAxwDLAMsAzADCAMEAwgDBAMEAyQDGAMkAuwC8AMcAygDHAMkAxADOANIA3ADgAfEB8QHuAO8A+QH5Ae4B7gH7EPwS/BL9Cv0K/Qv9C/EP8Q/xD/8F/wX9FP0U4AP7EfsR/VD/XP9c/xP/Gv8a/xT/FP8J/wn/E/8Q/xD/E/8T/RH7EeYB5gHmAfkO/ir6CuMB9wDtANUA0gDLAMwAygDIAMsAyADJAMgAwQDGAMsAygDIAMIAwgDDAMMAwwDBAMEAwwDBAMEAxADBAMIAyADIAMgAxwDDAMEAyQDLAMcAxQDEAMoAwwDEAMkA2ADXAOkA5QDnAPgB+QHvAe4B/hH7EPwS/Qr9Cv0L/QvwD/EP8Q//Bf8F/RT9FOAD+xH7EekP9A39UP9c/1z/E/8a/xr/FP8U/wz/Cf8T/xD/EP8T+wj9EfsR5gHmAfkJ+ArsAeIA4gDhAMkAyQDMAMkAzADNAMkAxADHAMgAwADBAMoAygDHAMoAywDLAMQAxgDBAMEAwwDBAMEAwQDCAMoAygDIAMgAwwDCAMgAygDJAMkAxgDKAMcAwgDGAMwAyADQANQA0wDoAPQA7QDuAf4R+xD8EuAC/Qr9C/0L8A/xD/oC/wX/Bf0U/RTgA/sR+xHpD/s/9AP0Df1Q/VD/XP8T/xr/Gv8U/xT/DP8J/xP/EP8T/xP7CP0R+xHpA/cM6ALsAM8A0QDXAMsAzQDIAMwAyQDNAMoAyQDFAMsAxQDFAMYAyADGAMYAxgDLAMsAxwDCAMMAxADDAMIAxwDJAMkAxQDGAMkAyQDJAMgAyADJAMgAxwDMAMIAxgDEAMgAxwDCAMcA0ADRAN0A4gDrAfsQ/BLgAv0K/An9C/AP8Q/6Av8F/wX9FP0U4AP7EekP6Q/7P94G9AP0A/QN/VD9UP9c/xP/Gv8a/xT/FP8M/wn/E/8Q/xP/E/sI/hLyD88C2QDaAM8AywDJAMgAxwDGAMQAygDKAMkAyADIAMkAwwDDAMYAxwDLAMcAxwDLAMoAygDJAMQAxADFAMcAyADIAMMAxADBAMkAwgDCAMcAyADIAMYAwADFAMQAxQDFAMcAxADHAMwAzgDNAMUA5QDoAN0B4AL9CvwJ/QvwD/EP+gL/Bf8F/RT9FOAD+xHpD+kP+z/eBt4G/yL0A/QD9AP0Df1Q/1z/E/8a/xr/FP8U/wz/Cf8T/xD/E/oG/Qf7AvYA3ADFAMMAzgDGAMgAxwDCAMcAyADNAMsAzADDAMkAxwDIAMkAygDKAMkAxgDGAMkAywDKAMkAxQDFAMcAxwDIAMMAxQDFAMUAxADIAMYAyADDAL8AxwDGAMkAyADFAMgAxQDFAMcAwwDDAMcAyQDaAN4A6gH8Cf0L8A/xD/oC/wX/Bf0U/RTgA/sR6Q/7P94G3gbeBvMG/yL/Iv0e9AP0A/QN/VD/XP9c/xr/Gv8V/xT/DP8J/xP9EusC6QHeANcA0QDIAMMAxQDDAMUAwwDLAMcAxgDGAMgAywDKAMcAxwDGAMcAyADJAMcAxgDEAMQAyQDJAMcAxQDGAMcAwQDBAMEAxwDHAMcAxgDGAMcAwQDFAMUAyADLAMUAxgDHAMkAxQDGAMMAwQC/AMAAwwDLAN0A4ADuAvAP8Q/6Av8F+xv9FP0U+xH7EekP+z/eBt4G8gvzBvMG/i7/Iv8i/yL0A/QD9A39UP9c/1z/E/8a/xX/FP8M/QrvAuEA1gDUANMA1gDHAMUAxwDHAMcAxADCAMYAxwDHAMYAxgDJAMgAyADHAMQAxgDIAMcAxADDAMIAwQDCAMcAyADTAMYAwQDCAM0AzgDIAMIAyADIAMkAxADJAMYAxgDFAMcAzADJAMgAygDIAMYAwQDBAMQAvwDEAM8A3QDgAOUB+gL/Bfsb/RTgA/sR+xHpD/s/3gbeBvMG8wbzBv0Y/i7+Lv4u/yL/IvQD9AP0Df1Q/VD/XP8T/xr/Ff0S8QLgANsA0QDNAMsAzADGAMEAxADEAMUAwwDEAMUAxgDHAMcAxQDFAMgAwwDCAMUAyQDKAMgAxQDLAMoAxADNAM8A2QDWAMcAxgDOANAAyQDOAMMAzADKAM0AyADIAMkAzgDLANAAzADQANEAywDMAMYAxgDEAMEAwADIAMoAyQDTANYA5wL7G/0U4AP7EekP6Q/7P94G3gbzBvMG+Qv9GP0Y7wXvBf4u/i7/Iv8i/yL0A/QD9A39UP9c/xP9CfAC4ADcAM8AywDLAMoAygDJAMcAwgDLAMgAxQDDAMUAxQDFAMYAxgDIAMcAwQDBAMcAwgDJAMcAyADUANEA0QDcANwA2wDaANcAzwDSANcAzADTAMoAzwDVAMYAzwDWANEA0wDSANkA1ADVANcAyQDKAM0AzQDJAM8AyQDKAMsAywDHANUA2ADeAuAD+xHpD/s/3gbeBvMG8wbzBvkL/RjsHuwe/BfvBe8F/i7+Lv4u/yL/IvQD9AP0Df1Q/xP8DNsB1gDSAMwAywDJAMoAzADKAMkAyADGAMIAxQDEAMIAwgDEAMIAwgDDAMkAxQDDAMUAxADFAMgAxgDHANIA0gDUAN0A3gDbAMwAzwDmAOcA2ADXANkA3ADbAM4A4ADVAOYA5wDgANkA4wDbANcA1QDUANIA0ADUANQAzQDLAMUAwQDBAMUA0QDeANwB6Q/7P94G3gbzBvMG+Qv9GP0Y7B7sHu8j/Bf8F/AH7wXvBf4u/i7/Iv8i/R70A/UI+w/5ENwB0wDLAMsAywDHAMcAywDLAMkAyADEAMUAxQDFAMUAxQDAAMAAxQDFANAAxgDFAMkAyADKAM8AzwDQANEA1gDgAOMA9gDzANYA1wDoAN4A3wDtAOgA2wDmAOkA6gDjAOQA5wDzAOcA7gDhAN4A3gDbANQA1ADcANUA0QDJAMcAwgDDAMMAuwDLAM8A2QHeBvIL8wbzBvkL/RjsHuwe7iLvI+8j+RD8F/wX/BfvBe8F/i7+Lv8i/yL+CfoN0wLRAdkA2QDJAMsAyADIAMcAxwDJAMkAyQDEAMEAxADFAMMAxADBAMQAxgDIAMwA1wDNAMcA0gDcAM0A1gDlAOcA6ADyAPgA+gD3ANoA5gDqAeoB9QDwAPQA8ALyAPgA8ADuAO0A+QDyAPYB7QDqAOYA6wDrAO0A6gDpAOEA3gDNAMgA0ADbANoAxQDJAOAA3wDqAPMG8wb9GP0Y7B7sHu8j7yPvI/wx+RD5EPkQ/Bf8F/AH7wXvBf4u/i79Ke0E2ADaANAA3wDLAMkAxwDMAMoAygDHAMgAyADBAMAAwQDFAMcAxgDNAMkAyQDJANMA1ADcANUA2ADlAOAA7QDZAOcA6QDrAPgA+gD3AOYA6wL8EP0P+gHwAfwC/Q73AfoA+wD5APYA+wP7BP0K8gH3AfoB/QL2AfUA9ADyAOgA3ADaAOgAzgDJAMoAxQDHANAAzgDeAfkL/RjsHuwe7iLvI+8j/DH/Nf81/hj+GPkQ+RD5EPwX/BfwB+8F7wTuA/AA2ADFAMYAxADHAMkAygDIAMcAyADGAMUAxgDGAMQAwwDEAMgAywDNANEA0gDTANwA5wDgAOQA4ADgAOgA9gDdAOcA6gDtAPAA/QD4AeoC/BD/EPwD/gH+CP8F/gT9AfIA/QH+AP4C/wP+CfsF/AH3Af4C/wL+AfkA+QD2APQA6wDfAOcA3wDbANkAygDPAM8AxgDRANcD7B7uIu8j7yP8Mf81/zX8L/wv/xb+GP4Y/hj5EPkQ/Bf8F/0X+wTcANQA0wDQAMgAxgDGAMYAwwDGAMkAxwDGAMMAxgDHAM0AzQDGANEA1ADbANYA3gDfAOAA5gD4AOcA6QDvAPEB9QD2APsC/AL6Af0C/wH+Bv0I/w7+A/8E/wb/CP8D/QH+AfsA/gL+Av8J/wb/Bf8D/gT+Cf8D/gT/A/8C/gH6APMB+QL4AfIA8ADiANkA0wDKAMcA0gDMANwA4gjvI+8j/DH/Nfwv/C/8L/4V/xf/Fv8W/hj+GP4Y+RD5EP0X+gLbAMsA0ADIAMUAwgDEAMQAwwC/AL8AwwDBAMMAxwDKAMwA1ADQANIA2gDdANwA5ADvAPAA8wD+AfwD8gH8Bf4I+gH2APYA/gT/BP8D/wH/B/8N/wz/BP8B/wf9Av8A/gD+AP8C/wL+Av8F/wP/Av8C/wH9A/0D/gT+Bf8G/gH+Av4P+Qn1AfYB+QD0AeAA0wDOAM4AwwDQAOcD+Sr8Mf81/C/8L/wv/hX+FfwR/xf/F/8X/xb/Gv4Y/hj5EPgN7gHdANUAyADDAMQAxwDGAMkAwgDDAMMAxwDHAMcAyADNANIA4ADhAOEA6ADmAO0A7wD8AP0A+AD+Av8E+wD1Af4J/wP+A/sB/wX/Bf4E/AH9A/8N/wX/Bf8B/wL/Af4A/wH+AP8D/wX/CP8D/wL+Av0B/gX+B/4E/wX/Cv4C/wP/Bf8H/gT9AfwI9QH1AO0A6ADYANAAygDNAOoA3wTlD/wv/C/vBf4V/BH8EfwR/xj/Ff8X/xf/F/8W/xr9FvED0ADUAMYAyADGAMAAwgDCAMcAxwDFAMkAywDQAMsA0ADTANgA4gDoAPAA6wDuAPYA9QD6AP0B/QH/Bv8M/wL9A/8N/wf/A/8C/wP+Af0B+wD8AP8C/wH/BP8B/wL/A/8B/wP/Af8D/gb/BP8D/wL9Af4E/gH/Av8D/wb+A/8J/wj/CP4G/gH+Af4H/AH9AvgG7ADeANgAzgDOANQA1ADqAe8F/hX8EfwR/BHcA/wS/zr/GP8Y/xX/F/8X/iPvBe4A2ADOAM0AygDEAMMAxQDDAMcAxQDMAMcAzwDaANoA3QDeAOIA6gDxAPkA+QH8AP4A+wL8Af8G/wP/Bf8L/wP+Af8F/wT/BP8C/wP/Av0B/AD+Af8B/wD/AP8B/gD+AP8B/wf+Av8C/wf/BP8C/gD9AP0B/wT/Af8D/wP/Cf8J/wb/A/8E/wn/Cf8K/gP5BO8B8ADvAN8A0gDMAMoAxgD1BfkH/BH8EdwD/BL8EvgO/zz/Ov86/zr/GP8V/hT1BuEA3gDIAMcAxADEAMMAxQDCAMgAyADRANgA2QDaANwA8QDyAO0A8AD1APsA/gX+BfoB/AH9AP0F/wz/Bf8N/wL/Av8B/gT/B/8D/wL/Af8B/gD/Af8B/wH/Af4B/gD/AP8B/wL/Av8C/wH/Af8A/gD+AP4A/wH+Af4C/wn/BP4B/wL/Bv8I/wj/B/8H/wX7AfwB9AHyAekA3wDdANAA0gDWANcB3AP8EvgO+A74Dv4j/0D/PP88/zr/Ov4S+AL0ANIAyADQAMYAxQDEAMIAwADGAMgAzADQANIA3QDWAOQA8QD0APQA9QD6APsA/QP/A/4C/gD8AP4D/gT+Bf8G/wT/Av8D/wH/A/8D/wH/Af4A/gD+AP4A/wH/Af0A/wD/AP8D/wD/Av4A/wD+Af0A/gD/AP8B/wL/BP8E/wT/Af4B/wb/A/4C/wb/A/8C/wb/A/8I/gj6CfEB8ADeAM0AzADQAN4B8wj4DvgO/iP+I/8n/0H/Qf9B/zz/PPoK5wHjAMYAyADLAMUAxgDIAMAAxQDIANEAzADfAOIA4gDpAPMA7wD4Av0D/AH8Af4C/wn/Af8E/wL+Af0A/gH8Af8G/wX/Bf8C/wH+Af4B/wH/Af8B/gD/Af4A/wH+AP4A/wD/Af8B/wD+AP8A/wH/Af4A/gD+AP8B/wP/Bf8E/wL/Af8B/wH/Af8D/gL+AP8B/wj/CP8H/AP6A+kA+gLoANoA1ADpAPIA9wP+I/4j+xD7EPsQ/z3/Pf9B/0H+PPMG7AHYANIA0ADGAMUAygDGAMYAxQDPAN0A1ADeAOcA6gDtAPYA+wL8BP0C/wf/Bv4B/wP/A/8D/wT/A/4B/QH9AP8E/wT/Av8B/wL9Af4F/QD+Af8B/wH+AP8B/wH/AP8A/wD/Af8C/gH/Af8A/gD9AP4A/wD/AP8B/wP/A/8C/wH/A/4A/wD+Af8B/wL+AP4B/gH/A/4E/AT+A/cB7wDvANAAzwDhAOAA9gH6D/sQ+xD3EfcR/wj/CP89/z3+OvgN6AHUAM0AxgDEAMgAxQDKAMsA0ADIANsA3gDqAPIA9wD4AvkA/AD+A/8H/wX/Bv4D/wL/Af8B/wT/Av8B/gH+Af4B/wT/BP4A/wH/Af4A/QD9AP8B/wH/Af4A/wH/AP8A/wD/Av8B/gH/AP8B/QD9AP8A/wD/Av8C/wL/Af8A/gD/Af8B/gD+AP4A/wD/AP8A/gH/Av8F/wT/Bf4I+wLvAN8A4gDpANoA3gHzEPcR9xH8DvwO/y//Cv8K/wj8FOkC5wDNAL0AxADGAMEAyQDMANEA0gDSANoA5gDpAPQC/QL8AfwA/QL+Af8D/wb/Bv8D/gH+Af8C/wP/A/8B/gH/Af4B/wP+Af4A/wD+AP0A/gD+AP8B/wH+AP8B/wD/AP8A/wH/Av8C/wD+AP4A/gD+AP8C/wL/Af8B/wH/Af8B/wH+AP4A/wD+AP4A/wD+AP0A/QH/Av8G/w3/Cv4O/gf4AvYB9QDpAOAA3wDhAvwO/w//D/4r/jL/L/8v/QXzBeMB0wDTAMwAyADOAMcAxgDMANQA3gDtAPAA8QD4AuwB+wH9A/0D/gP+Af0A/QH+A/8E/wT/Av4B/gD/Av4A/wH/Av8B/gD/Af4A/wH/Af0A/gD/AP8B/wH+AP8A/wH/Af8B/wL/Av8B/wD+AP4A/wH/Af8B/wX/Av8C/wH/AP8B/wL/AP8A/wH/AP4A/wH/Af8B/wT+Af4E/wr/Cf8K/gX5AfkA6wDqAPAA9gD1A/0o/iv+K/UG/jL+Mv4y8wTxAfAE2wDPAMUAwwDCAMwA0QDeAOcA4wDoAOwA8wD8BP0D/AH9A/4C/wX+Af4C/QD8AP4A/wL/Av4A/gH/AP8A/wP/Av8B/gH+Af4B/wD/AP8B/gH/AP8B/wH9AP4A/wD/Af8C/wL/Af8A/gD+AP8A/wH/A/8C/wL/Af8A/wH/Af8C/wD/AP8B/gD9AP4C/gL/Af4B/wX/Bf8C/wL+Bf4D/gP+BPoB+gHuAegA8gLqAfMF9Qb1BvUG/C/8L/wv6ATlANwAywDGANMA3QDQAN0A3gDfAOkA7AD0APsC+wD7AP0A/wL/Af8B/wP/A/4B/QH9Af4A/gD9AP4C/wT+Af4A/wH/Af8B/wL/Av8B/wD/AP8B/gD/Af8B/wH+AP8A/wH/Av8B/wP/Af8A/gD/AP8B/wP/Af8B/wH/Af8B/wL/Af8A/wD/Af8A/wD/Af8B/wP/AP8A/wH/Af0A/gH/B/8F/wL+A/UA6QDuAOQA6QDnAvwP/hD+EP4Q7gXuBe8F9gHyANYAzgDGAM8A0gDPAN0A8wDuAPYA+gH6AP0B/QH+AP0B/gH/Av8B/wL/A/8C/gH/Af4A/gD+AP0A/gL/Av8B/wD/Af8A/wH/Af8B/wD/AP4A/wD/Af8A/gH+AP8A/wH/A/8D/wL/AP8A/wH/Af8A/wD/Af8B/wH/Av8C/wD/AP8A/wD/AP8A/wH/Av8B/wP/Av8C/gH9Av0C/gL/Bv8D/wT/EPkB8ADxAfIA8gH6Dv0d+SD9QP1A/hH+Ef0Q+wXmAdUAwwDEAMoA1gDPAN0A7ADwAPoB/gr9A/0C/wL+AP0A/AD+AP4B/wH/Af8C/wH+Af4A/wH+AP8B/gD+Af8D/wH+AP8A/wL/Af8B/wH/AP8A/wH/AP8B/wH+AP8B/wL/BP8D/wH/AP8B/wH/Av8C/wL/Av8C/wL/Av8A/wD/AP8A/wH/Av8B/wL/A/8C/gL/Av8B/wH/Av8C/wP/CP8F/wb+A/kA+QH9B/oB7gT8B+0D6gXtD+0P/hL+Ev4R/gf4BdYA1QDTAMgA5QDlAPMA8wDzAPkA/QH+Af4D/wH/AP8A/wD+AP0A/gH+Af4B/gD/AP8C/wH+AP8A/gD+Af4C/gL/Af8A/wH/Af8B/wH+AP4A/wH/Av8B/gD+AP8B/wP/BP8C/wH/AP8B/wH/Av8C/wL/Av8B/wH/AP8B/wH/Av8C/wL/Av4B/gH/Av4C/wH/Av8C/wP/Av8C/wP/Av8D/wH+APgA/QP9B+gB5gH3BOsE7yL8Pfw97gXuBewC+AXjAt4B2wDZANcA4ADjAO0A+AD4APkA/gX/Cf8B/AD+AP8A/wD/AP8A/gH+AP0A/gH+AP8A/wH/Av8B/wH/Af8B/gH/A/8B/gH/Av8B/wH/Av4A/gD/Av8B/gD/AP8C/wT/A/8B/wD/Af8B/wL/Av8C/wL/Af8A/wH/Af8C/wL/Av8B/wH/AP8A/gD/Af8B/wH/AP8C/wD/Af8B/wD/AP8A/wH/Av0B/QH8AfgA9gb+EfwT9iT+Df4N/Bj8GOkC1gDSAM0AwwDQAM4A0ADoAPAA/QH+AP0A/gH/A/8A/gD+AP4B/QD+AP4A/wH/Af8B/wH+AP4A/gD/AP8A/wH/Af4A/wH/Av8D/wL+Af4A/wH/Af8A/gD/Av8B/wH/Af8D/wT/Av8B/wH/Av8C/wP/Av8C/wH/Af8B/wH/Af8B/wH/Af8B/wH/Av8B/wH/Af8B/wD/AP8B/wD/AP8A/wD+AP8A/wL/A/8D/QH+A/oB/Qb9B/IE8QX+Cv4K/h3+HewG6ADjAL8AzQDQANsA4wDnAO8A/QD+Af4A/gD+A/0B/gH+APwC/AH+AP0B/wH+Af8B/wH/Af8B/gD+AP4A/wD/AP8B/wL/Af8B/wL/Av8B/gH/Af8B/gD/A/8D/gD/Av8F/wT/Af8C/wL/Av8C/wL/Av8B/wH/Af8B/wL/Af8B/wH/Av8C/wH/AP8A/wD/AP8B/wD/AP4A/gD+AP4A/wD/AP8B/wH+Af4A/QD8APYA9gH6Bv4Y/h7/Qf9B/z3/Pfw36QTbANcA2wDeAOYA8QDzAPsA/QD+AP4B/wL+Av0A/gD9AP0A/QD+AP0A/QH+AP8A/wH/AP8A/wH/Af8B/wH/AP8A/wH/Af8B/wH/Av8C/gH/A/8B/wD/Av8E/gH/BP8F/wH/Af8C/wL/Av8C/wH/Af8B/wH/Af8B/wH/Af8B/wH/Af8B/wH/Af4B/gD/Af4A/gD+AP4A/gD+AP8A/wD+AP4A/wT+AP4A/AD+APsA/QP9Bf8Z/zL/Rv9I/0z/TPpE2wXgAOcA6QDkAOQA8wD4APMA9AD+AP8B/gD9AP4A/QD9AP4A/QD9AP0A/gD+AP4A/gD+AP8A/wD/AP8B/wH/Af8B/wH/Af8B/wL/A/8B/wL+Af4B/wL/Af8D/wL/B/8C/wL/Av8C/wL/Af8B/wH/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/gD+AP8B/QD+Af4A/wD+AP0A/gD/AP4A/gH+Af4A/gD9AP4B/QP9A/wB/gX8Af0J/zH/Kf8o/Ej6Q+YN1gHVAM0A6QDpAN0A+wD9APYA/QD/AP8C/wL+AP0A/QD+Af0A/QD+AP4A/gD9AP0A/QD9AP0A/QD9AP4A/gD+AP8B/wH/Af8B/wL/Av8C/wP/Av8D/wL/Av8F/wT/Bf8C/wL/Av8B/wH/AP8A/wD+AP4A/wD+AP4A/gD9AP4A/gH/Af4A/wH/Af4B/gH/Af8A/gD+AP8A/gD+AP4A/QD9AP4A/gD9AP8E/gT8Af4G/wf9BP8t/zP/L/8v1QbVBdQB1ADTAMQA6ADqANkA+AD7APsA/gD/AP8D/gH+AP4A/wH/Af4A/gH/Af0A/gD9AP0A/QD8AP0A/QD+AP4A/gD+AP4A/gD+AP4B/gD+AP8C/wL/A/8D/wP/BP8F/wT/Av8C/wH/Af8A/wD/AP8A/wH/AP8B/gH+AP4B/wH/Af4B/wH/Af8B/gD+AP8B/gD+AP4A/QD+AP4A/gD+AP4A/gD/AP4A/gD/AP0A/QD9AP8D/wP+BP8v/zP/MP8w0gDSANMA1QDTAMQA6ADqANgA7QDwAPsA/QD9AP8D/gL+Af4A/gD+AP4A/wD/AP0A/gD+AP0A/QD9AP0A/gD/Af8B/gD/Af4A/gD/Af4A/wD/Af4A/wD/Af8B/wH/Av8E/wP/Af8B/gD+AP4B/gD+AP8B/gD+AP8C/gD+AP8D/wD/AP8A/wH/AP8A/gD+AP4A/gD+AP4A/QD+AP4A/gD9APwA/QD/Af0A/QD/AfsA+wD9AP4C/gL+A/8j/yb/MP8y1ADUANQA1gDUAMQA6ADqANsA7gDwAPkA/AD9AP8B/gH+Af0A/gD+AP0A/gD+AP0A/gD+AP0A/gD+AP4A/gH/Af8B/gH/Af8A/gD/Af8B/wH/Af8B/wH/Af8A/wD/Af8D/wX/A/8C/wH+AP8A/gD+AP8A/gD+AP8B/gD+AP8C/wD/AP8A/wD/AP8A/gD+AP4A/gD+AP4A/gD+AP4A/gD9APsA+wD/Af0A/QD/AfwA/AD9AP4B/gH/A/8i/yb/Nv812QfYBtYA1gDUAMQA6ADqANwA+AD7APoA/gD+AP8B/QH9AP0A/QD9AP0A/gD/AP0A/gD+AP0A/QD+AP4A/gD/Af8B/wH/Af8B/wH/Af8B/wH/AP8A/wD/AP8B/wL/A/8I/wj/CP8H/wX/BP8C/wH/Af8A/wD/AP8A/wD/Af8B/wH/Af8B/wD/AP8B/wD/AP8B/wD/AP8A/gD+AP8A/gD+APwA/AD/AfwA/AD/Af0A/QD9AP8B/wH/BP8z/zf/N/81/Ff5UdkG1gDVAMUA5gDqANwA+QD7APcA/QD+AP8B/wH9APwA/QD+AP0A/QD+AP4A/wD/AP8A/wD/AP4A/gD/AP8A/wD/Af8B/wD/AP8A/wD/AP8A/wH/Af8C/wL/Bv4H/wn/CP8M/wr/B/8G/wX/A/8C/wH/Af8B/wH/Af8B/wH/Af8B/wD/AP8A/wD/AP8A/wD/AP8A/gD+AP8A/gD+AP4A/gD/Af4A/gD/AP0A/QD9AP8D/wP/BP8v/zb/OP84/13+V/QM2QDeAM0A0ADiAOUA+QD3APQA9QH+BP8A/wD/Af0A/gD+AP4A/gD+AP4A/wH/Af8A/wD/Af8B/gD/AP8B/wH/AP8B/wD/AP8A/gD/AP8B/wH/Av8C/wX/DP4M/w7/DP8N/w7/Dv8J/wf/Bv8E/wL/Av8C/wP/Av8B/wH+Af8A/wD/AP8A/wD/AP8A/gD/AP4A/wD/AP4A/wD/AP8A/gD+AP4A/wD/AP0A/QD9AP8E/wX/Af8I/zX/OP84/1D/T/tB2wXhAN8A2wDhAPEA8wDxAP0D/gb/B/4B/gD+AP4A/gD+AP4A/gD+AP4A/QD+AP4A/gD/AP8B/wH/Af8B/wD/AP4A/gD/AP8B/wD/Af8C/wH/Af8E/wj/D/8Q/xT/EP8S/xT/Ef8Q/wv/Cf8I/wb/BP8D/wL/Av8B/wL/Av8B/wH+Af8A/gD/AP4A/gD+AP4A/gD+AP8A/wH/AP8A/wD+Af8C/gD/Af8B/QD9AP8E/wX/Bv8M/zf/R/9I/j/+P/IL8ADwAOkA4wDkAPUA+AD5Af4K/wb/B/8D/wP/AP4A/wD/AP4A/gD+Af0A/QD9AP0A/QD+AP4A/gD+AP8A/gD/AP4A/wD/AP8A/wH/Av8B/wL/A/8F/wv/E/8R/xX/Gf8Z/xb/Ff8Z/xL/Dv8M/wr/CP8F/wT/A/8C/wL/Af8C/wL/A/8C/gL+Af8A/gD+AP4A/wH/AP8A/wD/Af8A/wH/A/4B/wL/Af4A/gD9Av4E/gT/C/8p/zD/R/9H/zn/OfwI5QDhAOIA7gDyAPUA9wD9Af4F/wX/A/8I/wX/Af8A/wH+Af0A/gD9AP0A/QD+AP4A/gD+AP8A/wD+AP4A/wD+AP4A/wH/AP8B/wL/Af8B/wL/Bf8J/w//GP8U/xf/Jf8i/x3/HP8e/xn/GP8R/wz/DP8K/wj/Cf8E/wP/Af8B/wH/Af8C/wL/A/4B/wH+Af4B/wH/Av4A/wD/AP8A/wH/Av8C/wP/BP8E/wL/Bf8T/xb/I/8o/y7/Sf9J/Qb9Bv0C+gPpA+cB+gX0AO4A9QD3AP4C/gL/Av8C/wH/AP4A/gD8APwA/QD9AP0A/gD+AP8A/wD/Af8A/gD/AP4A/wD/AP8A/wH/Af8B/wH/Af8D/wX/Bv8K/xL/Hf8X/yT/KP8u/yn/If8m/yb/I/8U/xH/Df8N/wz/Cf8K/wX/BP8C/wL/Af8B/wH/Af8B/wH/Af8B/gH/AP8A/wL/Af8A/wD/Af8D/wP/A/8E/wT+Av8M/xz/JP8o/1P/Z/9n/xX/Ff8W/yr7J+ID7wDwAOkA/AD+BP8M/wT/A/0B/QD8APwA/QD+Af4A/gH+Af4A/gD/AP8A/gD+AP4A/wD+AP8A/wD/AP8A/wH/Af8A/wL/Av8F/wb/CP8P/xb/H/8n/y3/Mv9C/0D/PP8u/yz/I/8k/xn/Gf8S/w3/DP8K/wb/CP8G/wT/Av8B/wH/Af8B/wH+AP4A/wH/Af8B/wD/AP8A/gD+AP4B+wD6Af4H/wX/Bv8G/wr/Iv8j/zr/Wf9Z/jH+Mf4w/R71BeoA6gDzAPYA+gL5Af0D/w7/Cf8G/QL/AP0A/gH/Af8B/gH+AP0A/gD+AP8A/wD/AP8A/wD/AP8A/gD/AP8B/wH/Av8C/wH/A/8H/wX/DP8T/xv/I/8t/zT/O/9O/1f/WP9B/zr/Nv8u/x7/J/8X/wz/Df8M/wv/C/8I/wb/A/8F/wP+Av4B/wL+Af4B/gD+AP4B/gD+AP4C/wD/AP4A/AD+AfwB/AH/Cf8J/xP/Ff86/0r/Tv9O9QT1BPQE8wXzA/QC6QDwAPkC9QH5Av4N/wz+A/0D/gL+Af4A/gD+Af8D/gH+AP4A/wL+AP8A/gD/AP8A/wD+AP4A/gD/AP8A/wH/Af8C/wP/CP8G/wf/Df8U/x3/Kf8s/zj/Uf9d/23/df9V/1D/Q/84/zD/Lf8T/xP/Dv8L/wv/Df8K/wn/Bv8F/wX/BP8D/wL/Av4B/gD+Af4B/gD+AP4A/AD+Af8B/gH7APoA+wD8Av8E/wj/J/84/0f/S/9L8gDyAPIA5wDwAO8A5gDtAPcF/Qb+CP4I/wP/BP4E/QD9AP0A/gD8AP4A/wH+AP4A/gD+AP4A/wD/AP4A/gD+AP4A/gD/AP8B/wL/Af8C/wb/CP8E/wj/EP8a/yT/OP9A/1X/e/94/4H/hP9s/1v/VP9O/zf/Kf8k/x//E/8Q/wv/Cv8K/wr/Bv8H/wf/BP8F/wP/Av4C/wL/Av8D/wH/Af8B/gH/Af8C/QH9AfgB/gH/Cf8L/xT/H/8o/zn/Of856wDrAOsA7gDvAewB+wX6Ae8B+QH+BP4G/wL+A/wB/QD9AP0A/QD+AP8B/gD+AP4A/gD/AP8A/gD+AP4A/gD+AP8A/wD/Av8C/gH/A/8F/wj/Bf8G/wz/E/8h/yj/Pf9Q/1z/jP+N/5D/lf+L/3T/af9f/0T/N/8t/xj/G/8U/w//Df8J/wn/CP8J/wX/Av8E/wT/A/8D/gL/A/4C/wT+Af8F/wX/A/8E/wX/Bf4H/wj/Bv8V/yL/OP9B/0L/Qv9C6wDsCOwI8An1EeYC/ATyBu4E/Qb+BPwB/QP8Af4B/AD+AfoA/gH+AP8A/gD/AP8A/wD+AP4A/wD+AP4A/wH/Af8B/wD/Af8B/wH/A/8H/wT/BP8J/w//FP8k/zT/Sf9O/1//kf+W/6H/nv+f/47/e/9n/1T/P/8u/yT/Iv8Q/w//Dv8I/wn/CP8G/wn/Bv8B/wL/A/4B/gP/BP4C/gL+BP8G/wf/B/8H/wr/Bv8I/wz/D/8m/yz/Rf9M/0j/SP9C7Aj+YP5g/Vz4IvgE9gDfAfMA9gH0AP0B/gH/Af4C/wL+AP4A/gD+AP8A/wD+AP4A/gD/AP8A/gD+AP8B/wH/AP8B/wL+AP8B/wP/A/8D/wP/BP8F/w//F/8o/z//Uf9j/4D/jf+j/6f/ov+l/5v/gv9u/1//Q/8x/yX/HP8X/xX/D/8N/wn/Bv8F/wf/Bv8F/wP/Af8D/gH/Bf8C/gH+Av8B/wj/BP8G/wj/B/8S/w//DP8Y/zD/Lv9u/3P/c/9I/Vz9XP8m/yb+IPwV3gLkAvYA/QP8A/0I/wn/Af4B/gH/AP4A/gD+AP4A/gD+AP4A/wD+AP4A/wD/AP4B/QD/Av8C/wH/Af8B/wL/A/8C/wP/Bv8J/xP/Hv8o/0L/Sv9r/3j/gP+m/6n/qP+n/6T/nv91/1//Tf8z/yX/Iv8c/w//Dv8P/w3/Cv8D/wP/BP8F/wH/Av4B/wH/A/8F/wX+Av4B/wP+Af0B/gL/Av8D/gT/G/8O/zz/VP9X/1f/bv9u/yb/Jv8e/x7/E/kQ+AP8FvUC9QH+CP8G/wP/A/8B/wP+AP0A/gD9AP4A/gD+AP4A/gD/AP4A/wH/Af8B/gD/Af4B/wH/Af8B/wP/BP8C/wT/Bv8M/xP/H/8n/zj/Tv9V/3j/n/+h/6X/sv+o/6H/kf95/2L/TP83/yv/If8X/xD/D/8M/wv/C/8G/wP/A/8E/wH/Af8C/wH+AP4B/gP+A/4B/gD8AP4D/QH8Af8G/wf/Ef8j/zb/U/9V/1X/V/9X/x7/Hv8e/gT+BPYb9Qb9Ev4E/QH9AvsB/gP/C/8F/gL8AP4A/QD9AP4A/gD+AP4A/wD/AP8A/wD8AP4B/wL+AP4A/wH/Af8A/wL/Af8C/wT/BP8L/xX/H/8j/zb/Uf9Y/3X/kv+b/43/r/+Z/5n/hv9u/1H/Sv8w/yD/G/8W/xD/C/8K/wn/C/8K/wr/Av8D/wT/Av8B/gH+AP4A/QD+Av8A/gH+Af4B+QH+Bf8O/wj/Gf8s/zL/Uv9S/1X/Vf9V/wL+BP4E/wb/Bv4P9R71HPgH/gf/Cf4D/wn/Bv4C/gH+A/wA/gD+AP4A/QD+AP8A/wD+AP4A/AD/Af8B/wH+AP8B/gD/Af8C/wH/Af8D/wT/Bv8I/xX/IP8j/zf/Pf9g/3T/ef+V/43/of+O/4j/ef9q/1X/Qv8t/x3/Gf8Y/w//Dv8M/wX/Bv8E/wb/Av4B/wL/Av8C/wb9Af4C/gL/A/4B/gL9Bf0F/QX9A/8Z/wj/I/8y/zz/NP80/1L/Uv9V/gT/Bv8G/wb/Rv9H/kj+Kf4Q/xr/CP8H/wP+A/4B/gL9Av4A/QD9AP4A/wL+AP8A/wH/Af8A/QD/Af8B/wH+AP4A/gH/Af4A/wH/Av8D/wP/Cv8P/xP/Gf8j/zb/Pf9f/3H/cP+J/3r/if9//3D/b/9h/0v/Pv8w/yP/Fv8W/w//Df8L/wb/BP8D/wb/A/8D/gH/Av8B/gL+BP4F/AH+BP8D/gr/A/8D/wX/B/8N/yn/I/9O/1P/OP80/zT/NP9S/wb/Rv9G/0f/L/8v/07/Nv4t/xD8CP0H/QX/Av4A/AL6APwA/AD+Af0A/gH+AP4A/gD9AP8A/wL/AP4A/gD+AP4A/gD/Av8D/wH/Av8E/wP/Cv8O/xT/E/8e/yL/Pf9E/1j/a/9u/2z/Zf90/13/Xf9R/0r/K/8q/yn/Gv8S/w//Cv8J/wb/CP8F/wH/A/8D/gP+A/8B/wH/Af4C/QH8BPsB+gH+Bf0F/w7/D/8U/y7/Rf9O/3T/dP9T/zj/OP80/0b/R/8v/y//L/8u/0r+Ru8l/RT3B/4B/wL/BPwA/AD7APwA/gH+Av4A/gD9APsA/AD/AP8B/wL/AP0A/gD+AP0A/gD+AP8A/wD/A/8D/wP/Cf8K/xH/EP8Y/xz/Pv9J/1b/Y/9j/2X/U/9g/0f/S/8//zD/Mf8Y/xX/Fv8R/w//DP8K/wn/CP8F/wT/Av4B/wH+Af8D/gD/Af4E/QX+B/0B/gH8Af4F/Qf/DP8j/zX/Q/9J/3T/dP90/3T/U/84/y//L/8v/y7/Sv9J/0n9Nvwv/x/8Df8D/gP9AfwA/QD9AP8D/gH/Av0A/QD9AP4B/wH+Af8C/wL+AP0A/QD9AP4A/wH/AP8A/wP/BP8D/wP/CP8H/wz/D/8Q/xf/Hf9D/1L/XP9J/0f/Ov9O/0H/L/8t/yz/KP8c/w//FP8Q/wv/Cv8J/wn/CP8I/wf/A/8D/wP+Af8D/gH/BP4B/wb+Av0G+gH+A/4E/wj+D/84/x7/Sf9X/1f/Sf90/3T/dP90/y//Lv8u/0n/Sf9J/zn/N/8v/zH/Ef8K/wj9Af0C/gH/Af8B/wD/AP8A/QH7AP4A/gH+Af8B/gD9AP4A/AD8AP0A/gD/AP8B/wP/A/8D/wP/B/8L/wb/Bv8N/xX/E/8W/x7/If8g/zD/MP86/zv/Jf8o/yH/GP8U/wj/Dv8Q/w7/Cf8F/wX/CP8I/wf/A/8D/gH/Av8E/wX/A/8D/wP+Av4G/QH/BP8Q/x7/Iv8v/1P/Wv9a/1f/V/9X/3T/dP90/y7/Sf9J/0n/Of83/zv/O/9D/xb/Hf8L/wX6Af4G/wX+Av8D/wP+Af4C/QD9APwB/wT/Af8B/gD9APwA/AD9AP0A/wH/Af8D/wP/BP8D/wP/Bv8G/wX/Bf8I/wn/Ef8R/xn/Hf8d/yn/JP8s/yX/HP8i/xv/Ef8Q/wf/Bv8K/wn/DP8D/wj/CP8I/wP/Av8B/gD/Av4B/wP/A/8D/wP/A/8E/gX+C/8V/xr/OP87/zn/PP88/1r/Wv9X/1f/V/90/0n/Sf85/zn/N/87/zv/Vv9V/z3/MP8g/w3+BfwK/gL+A/4C/wT/AP8B/wL+A/8H/wf/Av4B/gD+AP4A/QD9AP8A/wD/Af8D/wP/B/8H/wP/Bv8F/wn/Bf8L/wz/Df8Q/xj/G/8Z/x3/F/8j/yP/Fv8X/xX/E/8Q/wr/Bf8J/wv/Cv8I/wP+Av8H/wL/Av8B/wH/BP8E/gH+Af8D/wn/B/8H/wr/Ev8T/xX/R/9N/2L/ZP88/zz/Wv9a/1r/V/9X/zn/Of83/zv/O/9W/1X/Vf9a/03/Q/8z/x7/Hf4G/gP7AfsB/gH/Af8C/wP+BP8F/gL/Av4A/AD8APwA/QD+AP8B/wP/A/8C/wP/A/8D/wL/Av4B/wP/BP8F/wv/DP8M/wz/EP8R/xH/Ef8e/x7/Ff8V/xP/B/8I/wn/Cf8D/wr/Cv8I/wb+Af8B/wH/Bf8B/wL/Bf8F/wH/Af4C/gT+CP8M/xH/GP8c/yr/Qv9L/1P/Yv9i/2T/PP88/1r/Wv9a/zf/O/87/zv/Vf9V/1r/Wv93/3f/Wv9S/w//B/0E+AH+A/4F/wb/Bv0C/wj/CP8F/gH+Af4A/AD7AP0A/QD/Av8B/wH/Av8A/wH/Af8C/wH/Av4A/wH/AP8B/wL/Cv8H/wr/D/8P/wn/Df8X/xT/F/8R/xD/BP8H/wX/Cf4C/wj/C/8J/wL7AP4A/wH/Af8B/wT/Bf8F/wL/Bf4B/QP/A/8G/xL/Lv8w/0L/SP9q/2r/U/9T/2L/Yv88/zz/PP9a/zv/O/9W/1X/Vf9a/03/d/93/3X/TP9N/yD/Cf8K/gj/Bf4F+wT/B/8H/wn+B/0B/gD8APwA+wD7AP4A/QD/Af8B/wP/Af8B/wH/Af8C/gD/Af4A/wH/Af8D/wT/Cf8G/wr/Dv8K/wz/Dv8R/xD/E/8O/w3/Av8C/wL/Cv8E/wL/B/8I/wb/Av8B/wH9AP4A/gH/Bf8J/wr/CP8I/wn+Av8T/y7/Mf82/2D/Y/9t/2r/av9L/1P/Yv9i/2T/PP88/zv/Vf9V/1r/Wv9N/3f/d/9M/0z/SP9P/zX/Kv8N/xb+D/8W/hT/CP8M/gb+BP0A/gD8APsA/QD9AP8A/wH/Af8C/wP/Af8A/wD/Af8B/gD+AP4A/wX/A/8D/wb/Bv8F/wX/CP8J/wr/Dv8R/w//Ef8M/wv/Av8C/gH/CP8I/wj/BP8E/wj/CP4B/QH+AP4A/QD/BP8J/wn/Cf8P/wP/Av8P/0v/Qf9Y/2r/Y/9j/2P/av9q/0v/U/9T/2L/Yv88/1X/Vf9a/03/d/93/3f/TP9M/0j/T/9R/0f/G/9B/yb/If8V/QX9BP8M/gX/Av8B/QD8APwA/gD+AP4A/wH/Af8C/wX/Af0A/wL/Av8B/gD+AP4A/gD/AP8B/wb/B/8F/wT/CP8J/w//Df8M/wv/Dv8M/w3/C/wB/wH/Av8I/wn/A/8E/wT/BP8G/wb/Bv0A/QD/BP8I/wr/C/8L/wT/Ev8Q/yj/L/83/2j/av9j/2P/Y/9q/2r/av9L/1P/Yv9i/1r/Wv9N/3f/d/9M/0z/SP9P/0//Uf9H/0n/Of8//zv/KP8j/Qf/CP4C/wb/Av0A/AD8AP4A/wH/Af4A/wD/AP8D/wX+Af8C/gD+AP4A/QD+AP4A/gD/Af8B/wL/Bv8F/wX/CP8N/xD/EP8J/wn/Cv8H/wX/BP0A/wH/B/8M/wz/B/8C/wT/A/8I/wr/AvwA/gL9Af4C/wn/Cv8M/w3/Fv8Z/yv/S/9f/zf/aP9q/2r/Y/9j/2P/av9q/0v/U/9T/1r/d/93/3f/TP9M/0j/T/9R/1H/R/9J/zn/Qf9m/2X/MP8k/x//Cv4C/wX/AvwA/AD8AP4C/gL8AP8B/wD/AP8D/gH/AP4A/gD+AP4A/gD+AP4A/gD/AP8A/wD/Af8E/wn/C/8N/wv/C/8I/wj/Cf8D/wT/BP8C/wP/A/8I/wn/CP8D/wL+AP4C/w3/Av4A/gD9AP4C/wf/CP8M/wn/Df8g/yj/Of9L/1//N/9o/2j/av9j/2P/Y/9q/2r/av9T/3f/d/91/0z/TP9I/0//Uf9R/0n/Sf85/0H/Zv9i/2//Z/8o/xf/B/8I/AH/APwA/gD8AP0A/gD+AP8B/wH/Af8B/gD/AP4A/gD+AP0A/gD+AP4A/wD/AP8A/wD/A/8F/wn/C/8M/wv/Av8C/wb/Bv8C/wH/B/8G/QH/Bf8E/wv/Df8M/wP/Av8C/wH/Af4A/gH/BP8F/wv/DP8O/w3/If8n/yn/KP85/0v/X/9f/2j/aP9q/2P/Y/9j/23/av9q/3f/TP9M/0z/SP9P/1H/R/9J/0n/Qf9B/2b/Yv9v/2P/XP8u/yb/CP8J/AL/AfwA/wL+Av8B/wH9APwA/gX/Bf8D/gD+AP4A/gD+AP0A/wD/AP4A/gD/Af8B/wH/A/8E/wn/Cv8M/wX/A/8C/gL+Av8D/wH/Cf8J/gL/Bf8D/wT/C/8L/wT/Av8C/wL/Cf8F/wT/Av8J/xf/Jv8r/yP/JP8n/yf/Kf8o/zn/Of9f/1//N/9o/2r/Y/9j/2P/Y/9q/0z/TP9I/0//T/9R/0f/Sf9J/0H/Qf9m/2L/b/9j/1z/Wv8u/yL/Cf8N/w//Dv8E/gP4Af4B/wH+APoA+gH/A/8C/wH/Bf4B/gD+AP4A/gD/Av8A/gD/AP8B/wH/Av8B/wH/A/8J/wX/BP0A/QD/BP8D/wP/Cf8K/wf/BP8E/wX/Bv8K/w//Df0B/QH9Av8S/xP/BP8K/xn/K/8y/yn/KP8k/yf/J/8p/yj/Of85/1//X/83/2j/av9q/2P/Y/9j/0z/SP9P/0//Uf9H/0n/Sf9B/0H/Zv9i/2//Y/9c/1r/Lv8r/yX/Df8R/xn/FP8P/w7+C/8B/wL/BP4D/QD/Af8D/wH/Av8C/wP/Av8B/wD/A/8C/wD/AP8B/wH/Av8B/wH/Av8E/wT/Av0A/QD+AP8A/wP/DP8L/wn/Cf8G/wn/DP8M/wv/BP8D/wf/Bf8J/xf/Ev8T/yT/Rf9f/2H/Kf8o/yT/J/8n/yn/KP85/zn/X/9f/zf/aP9q/2r/Y/9j/0j/T/9R/1H/R/9J/0n/Qf9B/2b/Yv9v/2P/Y/9a/y7/K/8l/0v/PP9B/z7/Gf8T/x3/Bv8E/w7/DPsB/gL9AP8C/wv/BP8D/wH/CP8I/wH/A/8D/wD+AP4A/wH/Av8B/wH/Av8E/wL/Av4A/AD9AP0A/wT/Ev8G/wX/B/8G/w3/B/8I/wf/B/8E/wz/D/8j/zn/Q/9B/yn/Rv9j/1//Yf8p/yj/J/8n/yf/Kf8o/zn/Of9f/1//N/9o/2j/av9j/0//Uf9R/0f/Sf9J/0H/Qf9i/2L/b/9j/2P/Wv9a/yv/Jf9L/zz/QP9D/zb/Nf8t/yT/Iv8d/xz+CvUB9gH8AP8B/wX/B/8H/QL/DP8M/wP/Av8C/wH+AP0A/gD/A/8D/wP/Av8C/wL/Av4A/gD+AP4B/gL/CP8F/wX/D/8F/wv/CP8T+QL5Af4J/wz/Gv8e/zP/OP81/y//Nf9G/2P/X/9h/yj/KP8n/yf/J/8p/yn/Of85/1//X/83/2j/aP9q/1H/Uf9H/0n/Sf9B/0H/Yv9i/2L/Y/9j/1r/Wv8r/yv/Jf88/zz/Q/9D/zv/X/8x/zD/QP8h/yj+IvYE/Qr4Af4B/wL/B/8H/AH+BP8E/wP/A/8E/wL/Av4B/gH/A/8D/wP/Av8C/wL/A/8C/gD+APwA/AH/A/8G/wn/Ev8I/wj/Cf8V+QP3Af4M/w//Kv8w/zP/V/9X/y//L/9G/0b/X/9h/2H/KP8o/yf/J/8p/yn/Kf85/zn/X/9f/zf/aP9o/0f/Sf9J/zn/Qf9B/2L/Yv9i/2P/Y/9a/1r/Lv8r/yX/S/88/0P/Q/87/1//Z/83/1f/Wf81/y7/Df4J/xr+B/8G/wX/Bv8I+QH5APoB+gH/A/8E/wb/Bv8G/gL/BP8E/wT/A/8C/wb/Bv8F/wT9APwA/QT9Bf8I/xX/Fv8S/xX/E/8c/hn4Bv4d/x//Rv9J/zf/Wv9X/1f/L/8v/0b/Y/9f/2H/Kf8o/yj/J/8n/yn/Kf8p/zn/Of9L/1//X/83/0n/Sf85/0H/Qf9i/2L/Yv9j/2P/Wv9a/y7/K/8l/0v/PP9D/0P/Nv87/1//N/83/1//af9i/0H/KP8e/x//Iv8R/wj/CP8P/gT+Af4G/wf/Av8C/wb/B/8I/wj/C/8L/wv/Cv8J/wf/B/8H/gP+AP4B/wn/Cf8P/yL/If8X/yT/KP8p/yf+Gf8d/zH/Nv9J/zf/N/9X/1f/Nf8v/y//Rv9j/1//Yf8p/yj/KP8n/yf/Kf8p/yn/Of85/0v/X/9f/0n/Of9B/0H/Yv9i/2L/Y/9j/1r/Wv8u/yv/Jf9L/zz/PP9D/zb/O/9f/2f/N/9X/2n/af9m/0f/VP9T/1H/Uf8x/xD/C/8l/yP/A/8C/wb/Bf8C/wT/CP8I/wz/DP8L/wv/Cv8J/wj/Cv8U/wX+Bf8L/wz+A/4H/zL/JP8n/0P/Qf9A/z//Ov9A/0H/Nv82/0n/N/9a/1f/V/81/y//Rv9G/2P/X/9h/yn/KP8o/yf/J/8p/yn/Kf85/zn/S/9f/zn/Qf9B/2L/Yv9i/2P/Y/9a/1r/Lv8r/yX/S/88/zz/Q/9D/zv/X/9f/zf/V/9f/2n/Yv9H/0f/Vf8//0H/Vf9S/0n/Fv8n/yb6BfoF/wr/Cv8F/xj/Gf8L/w7/Df8M/wz/Df8L/wv/F/8X/xb/Ff8R/xX/Gv8d/zz/Qf9a/1//WP9V/0L/Pf9A/0D/Mf82/0n/Sf83/1f/V/9X/y//L/9G/0b/Y/9f/2H/Kf8o/yj/J/8n/yn/Kf8p/zn/Of9L/0H/Qf9i/2L/Yv9j/2P/XP9a/y7/K/8l/yX/PP88/0P/Q/82/zv/X/83/zf/X/9p/2n/Zv9H/1T/P/8//0H/V/9U/zb/L/82/zb/I/8z/xf/EP8S/xv/HP8c/yP/JP8P/w//I/8d/xn/Gf8Z/xv/GP8b/0j/SP9G/z7/Uv9X/2P/Y/9V/0L/Qv86/0D/Qf82/zb/Sf83/zf/V/9X/zX/L/8v/0b/Rv9f/1//Yf8p/yj/JP8n/yf/Kf8p/yn/Of85/0H/Yv9i/2L/Y/9j/1z/Wv8u/yv/K/8l/0v/PP9A/0P/Nv87/1//Z/83/1f/X/9p/2b/R/9H/1X/P/9B/1f/V/9U/zT/Mf85/0P/RP9N/0b/DP8k/yj/I/8g/yX/KP8m/yb/J/8f/xv/G/8i/0H/Kv8o/07/T/8+/0D/cv91/2P/Y/9j/1X/Qv89/0D/QP9B/zb/Sf9J/zf/Wv9X/1f/Nf8v/zX/Rv9j/1//Yf9h/yn/KP8k/yf/J/8p/yn/Kf85/2L/Yv9i/2P/Y/9c/1r/Wv8r/yv/Jf9L/zz/PP9D/0P/O/9f/1//N/83/1//af9p/2b/R/9U/1X/P/9B/1f/VP82/zT/Mf85/0P/Uv9U/07/Ff9X/3X/cf8n/yX/KP8o/yj/J/8m/xv/If9w/3r/df9W/1b/VP8+/0D/cv91/1f/Y/9j/1X/Qv89/zr/QP9B/zb/Nv9J/zf/N/9X/1f/V/8v/y//Rv9G/2P/X/9h/2H/KP8o/yT/J/8n/yn/Kf8p/2L/Yv9j/2P/XP9a/1r/Lv8r/yX/S/88/zz/Q/9D/zv/O/9f/zf/N/9X/1//af9m/0f/R/9V/z//Qf9T/1f/VP82/zH/Of85/0P/Uv9U/07/Ff9X/3X/d/8n/yX/KP8o/yj/J/8m/xv/Iv9w/3r/df9W/1b/VP8+/0D/QP9y/1f/Y/9j/1j/Vf9C/z3/QP9A/0H/Nv9J/0n/N/83/1f/V/9X/y//L/9G/0b/Y/9f/2H/Kf8o/yj/JP8n/yf/Kf8p`,Op={mint:`#6EF2D2`,sleeveFlash:`#E9DB91`,sleeveFlashPeak:`#F2FCFF`,shadowColour:`#F8D9BF`,shadowAlpha:.88,iceTop:`#1A85F2`,iceBottom:`#33D1FF`,iceBody:`#8ED3FC`,iceSleeve:`#7ECBFD`,iceGlow:`#73E0FF`,lockBody:`#FADD0E`,keyBody:`#FCDA15`,keyhole:`#0A0A0D`,metalLight:`#9AA1B0`,metalDark:`#3B3C3F`},kp={DeepPurple:`Indigo`,Indigo:`DeepPurple`};function Ap(e,t){var n,r;return(n=e[t])==null?e[(r=kp[t])==null?``:r]:n}var jp=[.42,.74,1],Mp=Math.PI*.56,Np=Math.PI*.44;function Pp(){let e=new Uint8Array(jp.length);for(let t=0;t<jp.length;t++)e[t]=Math.round(jp[t]*255);let t=new no(e,jp.length,1,St);return t.minFilter=Qe,t.magFilter=Qe,t.generateMipmaps=!1,t.needsUpdate=!0,t}var Fp=()=>typeof document<`u`;function Ip(e,t){if(!Fp())return null;let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function Lp(e,t=!0){let n=new Go(e.canvas);return t&&(n.colorSpace=hn),n.anisotropy=4,n}function Rp(){let e=Ip(128,128);if(!e)return null;let t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.35,`rgba(255,255,255,0.55)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128),Lp(e)}function zp(){let e=Ip(64,64);if(!e)return null;e.translate(32,32);let t=e.createRadialGradient(0,0,0,0,0,30);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.beginPath();for(let t=0;t<8;t++){let n=t*Math.PI/4,r=t%2==0?30:6;e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}return e.closePath(),e.fill(),Lp(e)}var Bp={r:22,g:111,b:164,a:.56},Vp=`#8ED3FC`;function Hp(){let e=1024,t=Ip(e,128);if(!t)return null;let n=t.createImageData(e,128),r=11,i=()=>(r=r*16807%2147483647,r/2147483647),a=[],o=[];for(let t=0;t<46;t++)a.push(i()*e),o.push(i()*128);let s=(e,t,n)=>{let r=Math.abs(e-t);return Math.min(r,n-r)};for(let t=0;t<128;t++){let r=t/128,i=Math.abs(Math.sin(r*Math.PI*2)),c=(1-i)**4;for(let r=0;r<e;r++){let l=1e9,u=1e9;for(let n=0;n<46;n++){let i=s(r,a[n],e)*.42,c=s(t,o[n],128),d=Math.sqrt(i*i+c*c);d<l?(u=l,l=d):d<u&&(u=d)}let d=Math.max(0,1-(u-l)/3.2),f=l*7%10/10,p=Bp.r+f*8,m=Bp.g+f*8,h=Bp.b+f*6,g=Bp.a;p+=c*30,m+=c*14,h+=c*8;let _=d*(.4+.3*i);p+=120*_,m+=95*_,h+=70*_,g+=.16*_;let v=(t*e+r)*4;n.data[v]=Math.min(255,p),n.data[v+1]=Math.min(255,m),n.data[v+2]=Math.min(255,h),n.data[v+3]=Math.min(255,g*255)}}t.putImageData(n,0,0);let c=Lp(t);return c.wrapS=Ye,c.wrapT=Ye,c}function Up(){let e=Ip(64,64);if(!e)return null;let t=e.createLinearGradient(0,0,64,64);t.addColorStop(0,`#C2E4FF`),t.addColorStop(.5,`#7BC6FB`),t.addColorStop(1,`#6CBBF8`),e.fillStyle=t,e.fillRect(0,0,64,64),e.strokeStyle=`rgba(255,255,255,0.32)`,e.lineWidth=2.4,e.beginPath(),e.moveTo(0,24),e.lineTo(26,12),e.lineTo(64,30),e.moveTo(12,64),e.lineTo(30,38),e.lineTo(56,56),e.moveTo(26,12),e.lineTo(30,38),e.stroke(),e.fillStyle=`rgba(255,255,255,0.22)`,e.beginPath(),e.moveTo(0,0),e.lineTo(36,0),e.lineTo(18,24),e.lineTo(0,30),e.closePath(),e.fill();let n=e.createLinearGradient(0,0,0,14);return n.addColorStop(0,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,64,14),Lp(e)}function Wp(){let e=Ip(128,128);if(!e)return null;let t=e.createRadialGradient(54,44,2,64,64,66);return t.addColorStop(0,`#FFF4B0`),t.addColorStop(.16,`#FFE46E`),t.addColorStop(.42,`#FFC93C`),t.addColorStop(.78,`#F7AE2A`),t.addColorStop(1,`#E08A1E`),e.fillStyle=t,e.fillRect(0,0,128,128),Lp(e)}function Gp(e){let t=Ip(128,128);return t?(t.clearRect(0,0,128,128),t.font=`900 96px "Lilita One", "Fredoka One", "Arial Rounded MT Bold", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`,t.lineWidth=9,t.strokeStyle=`#6F93C4`,t.strokeText(String(e),64,70),t.fillStyle=`#FFFFFF`,t.fillText(String(e),64,70),Lp(t)):null}function Kp(e,t,n=0,r=.55){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`#if NUM_DIR_LIGHTS > 0
{
  vec3 rfView = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  vec3 rfH = normalize( directionalLights[ 0 ].direction + rfView );
  float rfNH = dot( normalize( normal ), rfH );
  outgoingLight += vec3( smoothstep( 0.90, 0.985, rfNH ) * ${t.toFixed(3)} );
  float rfNV = clamp( dot( normalize( normal ), rfView ), 0.0, 1.0 );
  outgoingLight *= mix( ${(1-n).toFixed(3)}, 1.0, smoothstep( 0.05, ${r.toFixed(3)}, rfNV ) );
}
#endif
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`rf-toon-${t.toFixed(3)}-${n.toFixed(3)}-${r.toFixed(3)}`,e}var qp={base:`#3B3C3F`,matcap:`#8C919E`,rim:`#D9E5FF`,rimAlpha:.55,rimMin:.55,rimMax:1,dashboardDefault:`#A0A2A9`},Jp={base:.35,matcap:3.7,neutral:1};function Yp(e,t,n){let r=new K(qp.dashboardDefault),i=e=>{let t=new K(e);return new H(t.r/r.r,t.g/r.g,t.b/r.b)},a=new K(qp.rim).multiplyScalar(qp.rimAlpha),o=i(qp.base).multiplyScalar(Jp.base),s=i(qp.matcap),c=(s.x+s.y+s.z)/3,l=s.lerp(new H(c,c,c),Jp.neutral).multiplyScalar(Jp.matcap),u=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{u.call(e,r,i),r.uniforms.rfMetalMc=t,r.uniforms.rfMetalOn=n,r.fragmentShader=r.fragmentShader.replace(`void main() {`,`uniform sampler2D rfMetalMc;
uniform float rfMetalOn;
void main() {`).replace(`#include <opaque_fragment>`,`if ( rfMetalOn > 0.5 ) {
  vec3 rfV = normalize( vViewPosition );
  vec3 rfX = normalize( vec3( rfV.z, 0.0, -rfV.x ) );
  vec3 rfY = cross( rfV, rfX );
  vec3 rfN = normalize( normal );
  vec2 rfUv = vec2( dot( rfX, rfN ), dot( rfY, rfN ) ) * 0.495 + 0.5;
  vec3 rfMc = texture2D( rfMetalMc, rfUv ).rgb;
  float rfRim = smoothstep( ${qp.rimMin.toFixed(3)}, ${qp.rimMax.toFixed(3)}, 1.0 - clamp( dot( rfN, rfV ), 0.0, 1.0 ) );
  #if NUM_DIR_LIGHTS > 0
  rfRim *= clamp( dot( rfN, directionalLights[ 0 ].direction ), 0.0, 1.0 ); // TCP2_RIM_LIGHTING_LIGHTMASK: rim on the lit side only
  #endif
  outgoingLight = diffuseColor.rgb * ( vec3( ${o.x.toFixed(4)}, ${o.y.toFixed(4)}, ${o.z.toFixed(4)} ) + rfMc * vec3( ${l.x.toFixed(4)}, ${l.y.toFixed(4)}, ${l.z.toFixed(4)} ) )
    + vec3( ${a.r.toFixed(4)}, ${a.g.toFixed(4)}, ${a.b.toFixed(4)} ) * rfRim + totalEmissiveRadiance;
}
#include <opaque_fragment>`)};let d=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`rf-metal-mc-2|${d()}`,e}var Xp={lobes:6,sharp:8,speed:2.6,gain:.6,phase:1/12};function Zp(e,t={value:0}){e.onBeforeCompile=e=>{e.uniforms.rfTime=t,e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vRfN;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vRfN = normalize( normalMatrix * normal );`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vRfN;
uniform float rfTime;
void main() {`).replace(`#include <opaque_fragment>`,`{
  vec3 rfNn = normalize( vRfN );
  float rfRim = pow( 1.0 - clamp( abs( rfNn.z ), 0.0, 1.0 ), 2.0 );
  // IceShell: the tube edges read as deeper blue glass (P1 f140 edge ~80,160,230), not a pale glow: hide more backdrop, add blue
  outgoingLight += vec3( 0.06, 0.05, 0.12 ) * rfRim;
  diffuseColor.a = min( 1.0, diffuseColor.a + 0.26 * rfRim );
  // IceShell _HighlightDir (-0.35, 0.75, 0.55), size 0.9, soft 0.08, strength 0.35: a white glassy streak on the lit side
  float rfHi = smoothstep( 0.90 - 0.08, 0.90, dot( rfNn, normalize( vec3( -0.35, 0.75, 0.55 ) ) ) );
  outgoingLight += vec3( 0.35 ) * rfHi;
  diffuseColor.a = min( 1.0, diffuseColor.a + 0.2 * rfHi );
#ifdef USE_MAP
  // frost glow lobes (RingFxManager.iceAmbientFx = PowerOrbFrostElemental, its additive Smoke clouds): the reference's frozen ring
  // brightens in ${Xp.lobes} soft spots evenly round the tube, strongest on the inner / outer edges, each pulsing on its own
  // (P1 f112-f146 per-pixel variance: 6 lobes, edge luminance 170 -> 245 over ~1 s, the crack veins light up inside a lobe)
  float rfK = floor( ( vMapUv.x - ${Xp.phase.toFixed(4)} ) * ${Xp.lobes.toFixed(1)} + 0.5 );
  float rfLobe = pow( 0.5 + 0.5 * cos( 6.2832 * ( ( vMapUv.x - ${Xp.phase.toFixed(4)} ) * ${Xp.lobes.toFixed(1)} - rfK ) ), ${Xp.sharp.toFixed(1)} );
  float rfP = 0.5 + 0.5 * sin( rfTime * ${Xp.speed.toFixed(2)} + rfK * 2.39 );
  rfP = rfP * rfP;
  vec4 rfC = texture2D( map, vMapUv );
  float rfVein = smoothstep( 0.5, 0.9, max( rfC.r, max( rfC.g, rfC.b ) ) );
  float rfGlow = rfLobe * rfP * ( 0.08 + 2.2 * rfRim + 0.45 * rfVein );
  outgoingLight += vec3( 0.85, 0.97, 1.0 ) * ${Xp.gain.toFixed(2)} * rfGlow;
  diffuseColor.a = min( 1.0, diffuseColor.a + 0.35 * rfGlow );
#endif
}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`rf-ice-rim-6`}function Qp(){let e=Dp,t=typeof atob==`function`?atob(e):Buffer.from(e,`base64`).toString(`binary`),n=new Uint8Array(36864);for(let e=0;e<9216;e++)n[e*4]=t.charCodeAt(e*2),n[e*4+1]=t.charCodeAt(e*2+1),n[e*4+3]=255;let r=new no(n,96,96,yt);return r.minFilter=tt,r.magFilter=tt,r.wrapS=r.wrapT=Xe,r.generateMipmaps=!1,r.needsUpdate=!0,r}var $p=.6,em=.6,tm=.75,nm=`#F39018`,rm=.15,im=-.69+.01,am=`#EDD1B8`,om=.45;function sm(e,t,n=rm){let r=new Gi({color:e,transparent:!0,opacity:t,depthWrite:!0,depthFunc:2,side:2});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`vec4 rfW = modelMatrix * vec4( transformed, 1.0 );
rfW.y = ${im.toFixed(3)};
rfW.z += ${n.toFixed(3)};
vec4 mvPosition = viewMatrix * rfW;
gl_Position = projectionMatrix * mvPosition;`)},r.customProgramCacheKey=()=>`rf-decor-shadow-1-${n}`,r}function cm(e,t,n=null){let r=n?new K(n):null,i=r?`outgoingLight = mix( vec3( ${r.r.toFixed(3)}, ${r.g.toFixed(3)}, ${r.b.toFixed(3)} ), outgoingLight, smoothstep( 0.0, ${tm.toFixed(3)}, abs( normalize( normal ).z ) ) );`:`outgoingLight *= mix( ${$p.toFixed(3)}, 1.0, smoothstep( 0.0, ${em.toFixed(3)}, abs( normalize( normal ).z ) ) );`;return e.onBeforeCompile=e=>{e.uniforms.rfGain={value:t},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform sampler2D rfGain;
void main() {`).replace(`#include <opaque_fragment>`,`{
  vec2 rfN = clamp( normalize( normal ).xy, -1.0, 1.0 ) * 0.5 + 0.5;
  vec4 rfG = texture2D( rfGain, rfN );
  outgoingLight = mix( diffuseColor.rgb * pow( rfG.r, 2.0 ), vec3( 1.0 ), rfG.g ) + totalEmissiveRadiance;
  // silhouette edge: the reference tubes end in a thin darker line (cyan body #14D7DB -> edge #1B9897, x0.70; P2 f0000)
  ${i}
}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`rf-tube-gain-2.0-e${$p}-${em}-${n==null?``:n}`,e}function lm(e){return Kp(e,.22,.12)}var um=class{setMetalMatcap(e){this.metalOn.value||(e.colorSpace=hn,this.textures.push(e),this.metalMatcap.value=e,this.metalOn.value=1)}setGoldMatcap(e){this.goldReal||(this.goldReal=!0,e.colorSpace=hn,this.textures.push(e),this.gold.matcap=e,this.gold.needsUpdate=!0)}constructor(e){var t;this.settings=e,this.ramp=Pp(),this.ring=new Map,this.pencil=new Map,this.iceTime={value:0},this.keyhole=new Gi({color:Op.keyhole}),this.goldOutline=new Gi({color:`#FFA62B`,side:1,transparent:!0,opacity:.9,depthWrite:!1}),this.mint=new Gi({color:Op.mint,side:1,transparent:!0,depthWrite:!1}),this.iceTexture=Hp(),this.iceCubeTexture=Up(),this.goldMatcap=Wp(),this.owned=[],this.goldReal=!1,this.metalMatcap={value:null},this.metalOn={value:0},this.textures=[],this.tubeGain=Qp(),this.textures.push(this.ramp,this.tubeGain),this.iceTexture&&this.textures.push(this.iceTexture),this.iceCubeTexture&&this.textures.push(this.iceCubeTexture),this.goldMatcap&&this.textures.push(this.goldMatcap),this.metal=Yp(Kp(this.toon(e.metalColor),.12,.6,.95),this.metalMatcap,this.metalOn),this.shackle=Kp(this.toon(e.metalColor),.12,.7,1),this.shackle.color.multiplyScalar(.82);let n=e.goldColor.toUpperCase()===`#F2A824`?new K(16777215):this.tint(e.goldColor);this.gold=this.own(new Ls({matcap:(t=this.goldMatcap)==null?void 0:t,color:n}));let r=this.ratioTint(e.iceColor,Vp);this.ice=this.own(new Gi({map:this.iceTexture,color:r,transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201})),Zp(this.ice,this.iceTime),this.iceSleeve=this.toon(Op.iceSleeve,{map:this.iceCubeTexture,color:r.clone(),transparent:!0,opacity:.96}),this.lockBody=cm(this.toon(Op.lockBody),this.tubeGain,nm),this.keyBody=cm(this.toon(Op.keyBody),this.tubeGain,nm);let i=e.backgroundStyle===`linen`;this.shadowHex=i?am:Op.shadowColour;let a=i?om:Op.shadowAlpha;this.shadow=new Gi({color:this.shadowHex,transparent:!0,opacity:a,depthWrite:!1}),this.shadowSoft=new Gi({color:this.shadowHex,transparent:!0,opacity:a*.5,depthWrite:!1}),this.decorShadow=sm(this.shadowHex,a,i?.22:rm),this.owned.push(this.decorShadow),this.owned.push(this.keyhole,this.goldOutline,this.shadow,this.shadowSoft,this.mint)}toon(e,t={},n=!1){let r=new Ps({color:this.tint(e),gradientMap:this.ramp,...t});return n&&lm(r),this.owned.push(r),r}ratioTint(e,t){if(e.toUpperCase()===t.toUpperCase())return this.tint(`#FFFFFF`);let n=new K(e),r=new K(t),i=(e,t)=>Math.min(3,e/Math.max(t,.05));if(n.setRGB(i(n.r,r.r),i(n.g,r.g),i(n.b,r.b)),this.settings.grayscale){let e=n.r*.299+n.g*.587+n.b*.114;n.setRGB(e,e,e)}return n}tint(e){let t=new K(e);if(this.settings.grayscale){let e=t.r*.299+t.g*.587+t.b*.114;t.setRGB(e,e,e)}return t}ringMaterial(e){let t=this.ring.get(e);if(!t){var n;t=cm(this.toon((n=Ap(this.settings.ringColors,e))==null?`#CCCCCC`:n),this.tubeGain),this.ring.set(e,t)}return t}pencilMaterial(e){let t=this.pencil.get(e);if(!t){var n,r;t=cm(this.toon((n=(r=Ap(this.settings.pencilColors,e))==null?Ap(this.settings.ringColors,e):r)==null?`#CCCCCC`:n),this.tubeGain),this.pencil.set(e,t)}return t}cloneMetal(e){return this.own(Yp(Kp(e.clone(),.45,.85,1),this.metalMatcap,this.metalOn))}cloneTube(e){return this.own(cm(e.clone(),this.tubeGain))}cloneToon(e,t=!1){let n=e.clone();return this.own(t?lm(n):n)}own(e){return this.owned.push(e),e}ownTexture(e){return this.textures.push(e),e}dispose(){for(let e=0;e<this.owned.length;e++)this.owned[e].dispose();for(let e=0;e<this.textures.length;e++)this.textures[e].dispose();this.owned.length=0,this.textures.length=0}},dm=Math.PI/180,fm=.05,pm=1.175;wp.spinSpeed;var mm=.875,hm=.09,gm=.88,_m=1.08,vm=1.05;function ym(e,t,n){e.traverse(e=>{let r=e;r.isMesh&&(r.material=Array.isArray(r.material)?r.material.map(e=>/keyhole/i.test(e.name)?n:t):/keyhole/i.test(r.material.name)?n:t)})}function bm(e,t,n){let r=e.clone(!0);ym(r,t,n);let i=new Ra;return i.rotation.x=-Math.PI/2,i.add(r),i.updateMatrixWorld(!0),i}function xm(e,t,n){let r=new wr,i=new wr;for(let t=0;t<e.length;t++)r.union(i.setFromObject(e[t]));let a=r.getSize(new H),o=r.getCenter(new H),s=t!==null&&a.z>1e-6?t/a.z:1,c=-o.x*s,l=-o.y*s,u=n===null?-o.z*s:n-r.min.z*s;for(let t=0;t<e.length;t++)e[t].scale.setScalar(s),e[t].position.set(c,l,u)}function Sm(e,t){return new J(e,t)}function Cm(t,n,r){var i,a;let o=(i=r==null?void 0:r.get(e.meshLock))==null?null:i,s=(a=r==null?void 0:r.get(e.meshLockShackle))==null?null:a,c=new Ra,l=new Ra;if(o&&s){let e=bm(o,n.lockBody,n.keyhole),r=bm(s,n.shackle,n.keyhole);xm([e,r],t,-.4);let i=new wr().setFromObject(e).min.z;e.scale.z*=mm;let a=new wr().setFromObject(e).min.z;e.position.z+=i-a+hm,r.scale.x*=gm,c.add(e);let u=new wr().setFromObject(e),d=new Ci;d.position.set((u.min.x+u.max.x)/2,u.max.y,u.min.z+(u.max.z-u.min.z)*Cp.keyholePivot.y),c.add(d);let f=new Ra;return f.rotation.z=-30*dm,f.add(r),l.add(f),c.add(l),{group:c,shackle:l,fromGlb:!0,keyhole:d}}let u=t/1.45,d=.95*u,f=.85*u,p=Sm(new yp(d,.32*u,f,3,.12*u),n.lockBody);p.position.set(0,.16*u,-.4+t-f/2);let m=Sm(new Jo(.1*u,14),n.keyhole);m.rotation.x=-Math.PI/2,m.position.set(0,.34*u,p.position.z-.06*u);let h=Sm(new Es(.07*u,.26*u),n.keyhole);h.rotation.x=-Math.PI/2,h.position.set(0,.34*u,p.position.z+.12*u);let g=Sm(new As(.3*u,.075*u,8,20,Math.PI),n.metal);g.rotation.x=-Math.PI/2,g.position.set(0,.1*u,-.4+.3*u+.075*u);let _=Sm(new Yo(.075*u,.075*u,.28*u,8),n.metal),v=_.clone();return _.position.set(-.3*u,.1*u,g.position.z+.14*u),v.position.set(.3*u,.1*u,g.position.z+.14*u),_.rotation.x=v.rotation.x=Math.PI/2,l.add(g,_,v),c.add(p,m,h,l),{group:c,shackle:l,fromGlb:!1}}function wm(t,n,r){var i;let a=(i=r==null?void 0:r.get(e.meshKey))==null?null:i;if(a){let e=bm(a,n.keyBody,n.keyhole),r=t*pm;xm([e],r,-(1-Sp.bowPivot.y)*r);let i=new Ra;i.rotation.z=Sp.bowTilt*dm,i.add(e);let o=new Ra;return o.add(i),{group:o,shackle:null,fromGlb:!0}}let o=new Ra,s=t/2.07,c=n.keyBody,l=Sm(new As(.2*s,.07*s,8,20),c);l.rotation.x=-Math.PI/2,l.position.set(0,.07*s,-.4+.2*s+.07*s);let u=t-.5*s,d=Sm(new ya(.12*s,.12*s,u),c);d.position.set(0,.07*s,-.4+.5*s+u/2-.06*s),o.add(l,d);for(let e=0;e<2;e++){let n=Sm(new ya(.26*s,.12*s,.12*s),c);n.position.set(.1*s,.07*s,-.4+t-.1*s-e*.3*s),o.add(n)}return{group:o,shackle:null,fromGlb:!1}}function Tm(t,n){var r;let i=(r=n==null?void 0:n.get(e.meshCarrot))==null?null:r;if(i){let e=bm(i,t.gold,t.keyhole);xm([e],null,null);let n=new Ra,r=new Ra;r.rotation.x=22*Math.PI/180;let a=new Ra;a.add(e);let o=e.clone();return o.traverse(e=>{let n=e;n.isMesh&&(n.material=t.goldOutline,n.renderOrder=-1)}),o.scale.multiplyScalar(vm),a.add(o),r.add(a),n.add(r),n.scale.setScalar(_m),{group:n,shackle:null,fromGlb:!0,spin:a}}let a=new Ra,o=[],s=[[0,-.82],[.1,-.66],[.26,-.28],[.36,.1],[.4,.38],[.3,.55],[0,.6]];for(let e=0;e<s.length;e++)o.push(new V(s[e][0],s[e][1]));let c=Sm(new Ts(o,14),t.gold);c.rotation.x=-Math.PI/2,c.position.y=.2,a.add(c);for(let e=0;e<3;e++){let n=Sm(new Xo(.1,.5,6),t.gold);n.position.set((e-1)*.16,.25,-.62-.1*(e===1)),n.rotation.x=-Math.PI/2,n.rotation.y=(e-1)*.35,a.add(n)}return{group:a,shackle:null,fromGlb:!1}}function Em(e,t){let n=[];e.group.traverse(e=>{let r=e;r.isMesh&&r.material!==t.keyhole&&r.material!==t.goldOutline&&r.material!==t.decorShadow&&n.push(r)});for(let e of n){var r;let n=new J(e.geometry,t.decorShadow);n.name=`decorShadow`,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),n.renderOrder=-2,(r=e.parent)==null||r.add(n)}}function Dm(e){e.fromGlb||e.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()})}var Om={sleeveFlash:.18,punch:.17,punchScale:1.2,barFly:.1,barFlySpeed:10,poke:.3,pokeScale:.08},km=1.4,Am=.28,jm=1.15,Mm=.45,Nm=[.5,4.8],Pm=5,Fm=1.4,Im=e=>1-(1-e)*(1-e),Lm=e=>e<.5?2*e*e:1-(-2*e+2)*(-2*e+2)/2,Rm=e=>1+2.70158*(e-1)**3+1.70158*(e-1)**2,zm=e=>e<0?0:e>1?1:e;function Bm(e){var t;return(t=$.unlockFxByColor[String(e)])==null?$.unlockFxPrefab:t}function Vm(e,t){let n=t.ringMaterial(e.def.colourName);for(let t=0;t<e.links.length;t++){let r=e.links[t];r.def.iceSleeve&&(r.material.color.copy(n.color),r.material.map=null,r.material.opacity=1,r.material.transparent=!1,r.material.emissive.set(0),r.material.emissiveIntensity=0,r.material.needsUpdate=!0)}e.body.visible=!0}var Hm=class{constructor(e){this.ctx=e,this.c1=new K,this.c2=new K,this.c1b=new K,this.v1=new H,this.white=new K(1,1,1),this.v=new H,this.contactAt=new Map}dispose(){}handle(e,t){let n=this.ctx;switch(e.type){case`ringPopped`:{let t=n.ringById.get(e.id);if(!t)return;let r=n.fx.rand()*bp.popDelayMax;t.popCombo=e.combo,r<.004?this.executePop(t):(t.popQueued=!0,t.popDelay=r);return}case`barPopped`:{let r=n.barById.get(e.id);if(!r||r.fly!==0)return;r.fly=1,r.flyT=0,r.visSlide=r.slide,r.rodOutline&&(r.rodOutline.visible=!1),r.collarOutline&&(r.collarOutline.visible=!1),r.group.visible=!0,r.shadow.visible=!0,t(r,r.slide);return}case`ringBlocked`:{let t=n.ringById.get(e.id);t&&e.reason!==`popped`&&(t.blockReason=e.reason,e.at&&this.contactAt.set(e.id,[e.at[0],e.at[1]]));return}case`barBlocked`:{let t=n.barById.get(e.id);t&&(t.blockReason=e.reason);return}case`iceChanged`:{let t=n.ringById.get(e.id);if(!t||!t.counter||!t.counterMaterial)return;e.iceLeft>0&&(t.counterMaterial.map=n.counterTexture(e.iceLeft),t.counterMaterial.needsUpdate=!0,t.iceShown=e.iceLeft),t.punchT=0;return}case`iceBroken`:{let t=n.ringById.get(e.id);if(!t)return;this.breakIce(t);return}case`keyUnlocked`:this.startKey(e.keyRing,e.lockRing);return;case`carrotCollected`:{let t=n.ringById.get(e.ringId);if(!t||!t.carrot)return;this.detachDecor(t),t.carrotT=0;let r=t.carrot.group.position;t.carrotFromX=r.x,t.carrotFromZ=r.z,n.ps.play(`SparkleExplosionYellow`,r.x,r.z,wp.collectFxScale,1);return}default:return}}contactOf(e,t){let n=this.contactAt.get(e);return n?(t[0]=n[0],t[1]=n[1],1):0}bump(e,t,n,r){let i=t.blockReason;if(i===`iced`){if(e===`ring`){let e=t;e.pokeT=0,e.punchT=0}return`ice`}if(i===`locked`)return e===`ring`&&(t.shakeT=0),`lock`;for(let e=0;e<r;e++)this.ctx.ps.play(`SparkExplosion`,n[e*2],-n[e*2+1],$.hitSparkScale,1);return`metal`}executePop(e){this.shatterRing(e,e.popCombo),this.detachDecor(e),e.root.visible=!1,e.shadowRotor.visible=!1,e.popped=!0,e.popQueued=!1}detachDecor(e){let t=this.ctx.fxRoot;e.carrot&&!e.carrotDetached&&(t.attach(e.carrot.group),e.carrotDetached=!0),e.key&&!e.keyDetached&&(t.attach(e.key.group),e.keyDetached=!0)}burstCube(e,t,n,r){let i=this.ctx.fx,a=i.range(0,Math.PI*2),o=i.range(Nm[0],Nm[1]);n&&this.c2.copy(n).multiplyScalar(i.range(.84,1.04)),i.emitBurstCube(e,t,r*i.range(.88,1.12),n?this.c2:null,Math.cos(a)*o,Math.sin(a)*o,9)}shatterRing(e,t){let{fx:n,ps:r,mats:i}=this.ctx,a=e.def,o=up(a),s=this.c1.copy(i.ringMaterial(a.colourName).color),c=o.sweepDeg*Q*a.radius,l=Math.max(6,Math.round(c/Am)),u=a.thickness*Mm,d=a.thickness*jm;for(let t=0;t<2;t++){let r=a.radius+(t===0?-u:u);for(let i=0;i<l;i++){let c=(o.startDeg+e.angle+(i+(t===0?.25:.75)+n.range(-.12,.12))*o.sweepDeg/l)*Q;this.burstCube(a.centre[0]+r*Math.cos(c),-(a.centre[1]+r*Math.sin(c)),s,d)}}for(let t of e.links){let e=this.c1b.copy(t.material.color);t.group.updateWorldMatrix(!0,!1);let r=a.radius+a.thickness*.5,i=a.radius+t.def.stemLength,o=Math.max(1,Math.round((i-r)/Am));for(let n=0;n<o;n++)this.v1.set(r+(n+.5)*(i-r)/o,0,0),t.group.localToWorld(this.v1),this.burstCube(this.v1.x,this.v1.z,e,d);for(let r=0;r<Pm;r++)this.v1.set(i+n.range(-.15,.15),0,n.range(-.22,.22)),t.group.localToWorld(this.v1),this.burstCube(this.v1.x,this.v1.z,e,d);t.group.visible=!1}r.play(`RingPop`,a.centre[0],-a.centre[1],$.breakBurstScale,$.breakBurstSpeedScale),t>0&&this.rainbow(a.centre[0],-a.centre[1])}breakLight(e,t,n){if(!$.breakLight)return;let r=this.c2.copy($.lightUsesPieceColor?n:this.white).lerp(this.white,$.lightWhiten);this.ctx.fx.emitFlash(e,t,$.lightRange*.3,r,$.lightRiseTime,$.lightDuration,.08)}rainbow(e,t){$.rainbowSparks&&this.ctx.ps.emitRainbow(e,t,$.rainbowCount,$.rainbowSpeed,$.rainbowSize,$.rainbowLifetime,$.rainbowSaturation)}breakBar(e){let{fx:t,ps:n,mats:r}=this.ctx,i=e.def,a=this.c1.copy(r.pencilMaterial(i.colourName).color),o=dp(i),s=i.pullDirDeg*Q,c=e.slide+Om.barFlySpeed*Om.barFly*.6,l=Math.cos(s)*c,u=Math.sin(s)*c,d=[0,0],f=[0,0];fp(i,o[0][0],o[0][1],d),fp(i,o[o.length-1][0],o[o.length-1][1],f);let p=Math.hypot(f[0]-d[0],f[1]-d[1]),m=Math.max(4,Math.round(p/$.fragmentSpacing)),h=$.fragmentScale*$.fragmentSpacing*km;for(let e=0;e<m;e++){let n=(e+.5+t.range(-.12,.12))/m;this.burstCube(d[0]+(f[0]-d[0])*n+l,-(d[1]+(f[1]-d[1])*n+u),a,h)}let g=(d[0]+f[0])/2+l,_=(d[1]+f[1])/2+u;e.collar.updateWorldMatrix(!0,!1),e.collar.getWorldPosition(this.v1),this.ctx.fxRoot.worldToLocal(this.v1),this.burstCube(this.v1.x,this.v1.z,null,h*Fm),n.play(`BalloonPopExplosion`,g,-_,$.breakBurstScale,$.breakBurstSpeedScale),this.breakLight(g,-_,a)}breakIce(e){let{fx:t,ps:n,mats:r}=this.ctx,i=e.def;n.play(`FrostExplosion`,i.centre[0],-i.centre[1],$.iceBreakScale,1);let a=Math.max(8,Math.round(2*Math.PI*i.radius/($.fragmentSpacing*2.2)));this.c1.set(Op.iceBody);for(let e=0;e<a;e++){let n=(e+t.range(.1,.9))/a*Math.PI*2,r=Math.cos(n),o=Math.sin(n),s=$.fragmentSpeed*t.range(.25,.8);t.emitFragment(!0,i.centre[0]+i.radius*r,-(i.centre[1]+i.radius*o),Tp.iceShardSize*t.range(.28,.45),this.c1,r*s,-o*s,7)}e.shell&&(e.shell.visible=!1),e.counter&&(e.counter.visible=!1),Vm(e,r)}startKey(e,t){let n=this.ctx,r=n.ringById.get(e),i=n.ringById.get(t);if(!r||!i||!r.key||!i.lock)return;let a=null;for(let e=0;e<n.keyAnims.length;e++)if(!n.keyAnims[e].active){a=n.keyAnims[e];break}a&&(this.detachDecor(r),r.key.group.getWorldPosition(this.v),a.fromX=this.v.x,a.fromZ=this.v.z,a.keyRing=r,a.lockRing=i,a.t=0,a.phase=0,a.openedFx=!1,a.active=!0,r.key.group.rotation.set(0,0,0),r.key.group.scale.setScalar(1))}stepKey(e,t){let n=e.keyRing,r=e.lockRing,i=n.key,a=r.lock;e.t+=t;let o=i.group,s=Sp.fallTime,c=s+Sp.flyDuration,l=c+Sp.insertDuration,u=l+Sp.twistDuration,d=.3;a.keyhole?(a.keyhole.getWorldPosition(this.v),d=this.v.y):(a.group.getWorldPosition(this.v),this.v.z+=.8);let f=this.v.x,p=this.v.z,m=d+.35;if(o.rotation.order=`YXZ`,e.t<s){let t=e.t;o.position.x=e.fromX,o.position.z=e.fromZ+.5*Sp.fallGravity*t*t,o.position.y=.6;return}if(e.phase===0&&(e.phase=1,e.flyFromX=o.position.x,e.flyFromZ=o.position.z),e.t<c){let t=(e.t-s)/Sp.flyDuration,n=Im(t);o.position.x=e.flyFromX+(f-e.flyFromX)*n,o.position.z=e.flyFromZ+(p-e.flyFromZ)*n-Sp.flyJumpPower*Math.sin(Math.PI*t),o.position.y=m+1.2*Math.sin(Math.PI*t)+(.6-m)*(1-n),o.rotation.x=Lm(Math.min(1,t*1.15))*(Math.PI/2);return}if(o.position.x=f,o.position.z=p,o.rotation.x=Math.PI/2,e.t<l){let t=(e.t-c)/Sp.insertDuration;o.position.y=m-Sp.insertDepth*Im(t);return}if(o.position.y=m-Sp.insertDepth,e.t<u){let t=(e.t-l)/Sp.twistDuration;o.rotation.y=Lm(t)*(Math.PI/2);return}if(o.rotation.y=Math.PI/2,!e.openedFx){e.openedFx=!0;let t=this.v;this.ctx.ps.play(Bm(r.def.lock?r.def.lock.colour:14),t.x,t.z+.4,$.unlockFxScale,1)}let h=e.t-u,g=Cp.openDuration,_=g+Cp.squashDuration,v=_+Cp.vanishDuration,y=a.group;if(h<g){let e=Rm(h/g);a.shackle&&(a.shackle.position.z=-Cp.shackleLift*e,a.shackle.rotation.y=Cp.shackleTilt*Q*e)}else if(a.shackle&&(a.shackle.position.z=-Cp.shackleLift,a.shackle.rotation.y=Cp.shackleTilt*Q),h<_){let e=Im((h-g)/Cp.squashDuration);y.scale.set(1+(Cp.squashScale.x-1)*e,1,1+(Cp.squashScale.y-1)*e)}else if(o.visible=!1,h<v){let e=(h-_)/Cp.vanishDuration,t=e<.4?Im(e/.4):1-Lm((e-.4)/.6),n=Cp.squashScale.x+(Cp.stretchScale.x-Cp.squashScale.x)*zm(e/.4),r=Cp.squashScale.y+(Cp.stretchScale.y-Cp.squashScale.y)*zm(e/.4),i=e<.4?1:t;y.scale.set(n*i,1,r*i)}else y.visible=!1,e.active=!1}stepShake(e,t){let n=e.lock;if(!n){e.shakeT=NaN;return}e.shakeT+=t;let r=e.shakeT;if(r<0)return;if(r>=Math.max(Cp.shakePunchDuration,Cp.shakeTiltUp+Cp.shakeTiltDown)){n.group.scale.setScalar(1),n.group.rotation.x=0,e.shakeT=NaN;return}let i=zm(r/Cp.shakePunchDuration);n.group.scale.setScalar(1+Cp.shakePunchScale*Math.sin(i*Math.PI*3)*(1-i));let a=r<Cp.shakeTiltUp?r/Cp.shakeTiltUp:1-(r-Cp.shakeTiltUp)/Cp.shakeTiltDown;n.group.rotation.x=Cp.shakeTiltX*Q*Math.max(0,a)}stepHanging(e,t){let n=e.key;if(!n||e.keyDetached||!(t>0))return;let r=n.group,i=(e.angle+e.feel.off)*Q,a=Math.cos(i),o=Math.sin(i),s=r.position.x,c=r.position.z,l=e.def.centre[0]+s*a+c*o,u=-e.def.centre[1]-s*o+c*a;if(!e.pivotInit){e.pivotInit=!0,e.pivotX=l,e.pivotZ=u,e.pivotVx=0;return}let d=(l-e.pivotX)/t,f=(d-e.pivotVx)/t;e.pivotX=l,e.pivotZ=u,e.pivotVx=d,f=Math.max(-150,Math.min(150,f))*Sp.pivotAccelScale;let p=t/Math.max(1,Math.ceil(t/.008)),m=Math.max(1,Math.ceil(t/.008));for(let t=0;t<m;t++){let t=-(Sp.pendulumGravity/Sp.pendulumLength)*Math.sin(e.swing)-Sp.pendulumDamping*e.swingVel-f/Sp.pendulumLength*Math.cos(e.swing);e.swingVel+=t*p,e.swing+=e.swingVel*p}let h=Sp.maxSwing*Q;e.swing>h?(e.swing=h,e.swingVel=Math.min(0,e.swingVel)):e.swing<-h&&(e.swing=-h,e.swingVel=Math.max(0,e.swingVel)),r.rotation.y=-i+e.swing}update(e,t){let n=this.ctx;for(let t=0;t<n.rings.length;t++){let r=n.rings[t];if(r.popQueued&&(r.popDelay-=e,r.popDelay<=0&&this.executePop(r)),!Number.isNaN(r.introT)&&(r.introT+=e,r.introT>=0)){let e=zm(r.introT/bp.introPieceDuration),t=Math.max(1e-4,Rm(e));r.root.scale.setScalar(t),r.shadowRotor.scale.setScalar(t),e>=1&&(r.introT=NaN)}if(r.outlineLeft>0){r.outlineLeft-=e;let t=r.outline;t&&r.outlineLeft<=0&&(t.visible=r.held)}for(let t=0;t<r.links.length;t++){let n=r.links[t];if(n.flashT<0)continue;n.flashT+=e/Om.sleeveFlash;let i=n.material;n.flashT>=1?(n.flashT=-1,n.def.iceSleeve&&r.iceShown>0?(i.emissive.set(Op.iceTop),i.emissiveIntensity=.1):(i.emissive.set(0),i.emissiveIntensity=0)):(i.emissive.set(Op.sleeveFlashPeak),i.emissiveIntensity=.9*Math.sin(Math.PI*n.flashT))}if(r.punchT>=0&&r.counter){r.punchT+=e;let t=r.punchT/Om.punch,n=t>=1?1:1+(Om.punchScale-1)*Math.sin(Math.PI*t);r.counter.scale.set(1.15*n,1,1.15*n),t>=1&&(r.punchT=-1)}if(r.pokeT>=0&&r.shell){r.pokeT+=e;let t=r.pokeT/Om.poke;r.shell.scale.setScalar(t>=1?1:1+Om.pokeScale*Math.sin(Math.PI*t)*(1-t*.5)),t>=1&&(r.pokeT=-1)}Number.isNaN(r.shakeT)||this.stepShake(r,e),r.key&&!r.keyDetached&&!r.popped&&this.stepHanging(r,e),r.carrot&&this.stepCarrot(r,e)}for(let r=0;r<n.bars.length;r++){let i=n.bars[r];if(!Number.isNaN(i.introT)&&(i.introT+=e,i.introT>=0)){let e=zm(i.introT/bp.introPieceDuration),t=Math.max(1e-4,Rm(e));i.group.scale.setScalar(t),i.shadow.scale.setScalar(t),e>=1&&(i.introT=NaN)}if(i.fly===1){i.flyT+=e;let n=Math.min(1,i.flyT/Om.barFly);t(i,i.slide+Om.barFlySpeed*Om.barFly*.6*Im(n)),n>=1&&(i.fly=2,i.group.visible=!1,i.shadow.visible=!1,this.breakBar(i))}i.flashT>=0&&(i.flashT+=e/Om.sleeveFlash,i.flashT>=1?(i.flashT=-1,i.collarMaterial.emissive.set(0),i.collarMaterial.emissiveIntensity=0):(i.collarMaterial.emissive.set(Op.sleeveFlashPeak),i.collarMaterial.emissiveIntensity=.9*Math.sin(Math.PI*i.flashT)))}for(let t=0;t<n.keyAnims.length;t++)n.keyAnims[t].active&&this.stepKey(n.keyAnims[t],e)}stepCarrot(e,t){let n=e.carrot;if(e.carrotT>=0){e.carrotT+=t;let r=Math.min(1,e.carrotT/wp.collectDuration),i=.3,a;a=r<i?1+(wp.popScale-1)*Rm(r/i):wp.popScale*Math.max(0,1-((r-i)/.7)**2),n.group.scale.setScalar(a*_m),n.group.position.x=e.carrotFromX,n.group.position.z=e.carrotFromZ-wp.flyHeight*Im(r),n.group.position.y=.6,n.spin&&(n.spin.rotation.z+=720*Q*t),r>=1&&(n.group.visible=!1,e.carrotT=-1)}else if(!e.carrotDetached){if(!Number.isNaN(e.carrotIntroT)&&(e.carrotIntroT+=t,e.carrotIntroT>=0)){let t=zm(e.carrotIntroT/bp.introCarrotDuration);n.group.scale.setScalar(Math.max(1e-4,Rm(t))*_m),t>=1&&(e.carrotIntroT=NaN)}e.idleT+=t,n.spin&&(n.spin.rotation.z+=wp.spinSpeed*Q*t),n.group.position.z=-Math.sin(e.idleT*wp.bobSpeed)*wp.bobHeight}}},Um=class extends Qo{constructor(e,t,n){super(),this.radius=e,this.startRad=t,this.sweepRad=n}getPoint(e,t=new H){let n=this.startRad+this.sweepRad*e;return t.set(this.radius*Math.cos(n),0,-this.radius*Math.sin(n))}},Wm=e=>Math.max(4,Math.ceil(e/3));function Gm(e,t={}){var n,r,i;let a=e.thickness*((n=t.thicknessScale)==null?1:n),o=e.radius*((r=t.radiusScale)==null?1:r),s=(i=t.radialSegments)==null?12:i;if(e.closed){let e=new As(o,a,s,96);return e.rotateX(Math.PI/2),e}let{startDeg:c,sweepDeg:l}=up(e),u=new Um(o,c*Q,l*Q),d=[new js(u,Wm(l),a,s,!1)];for(let e=0;e<2;e++){let t=u.getPoint(e),n=new Os(a,12,8);n.translate(t.x,t.y,t.z),d.push(n)}let f=Yd(d,!1);for(let e=0;e<d.length;e++)d[e].dispose();if(!f)throw Error(`buildRingGeometry: mergeGeometries failed`);return f}function Km(e){let t=dp(e),n=e=>new H(t[e][0],0,-t[e][1]);if(t.length===2)return new bs(n(0),n(1));let r=new ws,i=n(0);for(let a=1;a<t.length-1;a++){let t=n(a-1),o=n(a),s=n(a+1),c=o.clone().sub(t),l=s.clone().sub(o),u=Math.min(e.cornerRadius,c.length()*.5,l.length()*.5),d=o.clone().addScaledVector(c.normalize(),-u),f=o.clone().addScaledVector(l.normalize(),u);r.add(new bs(i,d)),r.add(new Ss(d,o,f)),i=f}return r.add(new bs(i,n(t.length-1))),r}function qm(e){let t=Km(e),n=e.shape===`straight`?6:36,r=e.thickness*1,i=[new js(t,n,r,10,!1)];for(let e=0;e<2;e++){let n=t.getPoint(e),a=new Os(r,10,7);a.translate(n.x,n.y,n.z),i.push(a)}let a=Yd(i,!1);for(let e=0;e<i.length;e++)i[e].dispose();if(!a)throw Error(`buildBarRodGeometry: mergeGeometries failed`);return a}var Jm=.6,Ym=1.4;function Xm(e){let t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++)t[n*3]=e.getX(n),t[n*3+1]=e.getY(n),t[n*3+2]=e.getZ(n);return new Yi(t,3)}function Zm(e){e.updateMatrixWorld(!0);let t=[];if(e.traverse(e=>{let n=e;if(!n.isMesh||!n.geometry)return;let r=new aa;r.setAttribute(`position`,Xm(n.geometry.getAttribute(`position`)));let i=n.geometry.getAttribute(`normal`);i&&r.setAttribute(`normal`,Xm(i)),n.geometry.index&&r.setIndex(n.geometry.index.clone()),r.applyMatrix4(n.matrixWorld),t.push(r.index?r.toNonIndexed():r)}),t.length===0)return null;let n=t.length===1?t[0]:Yd(t,!1);if(!n)return null;n.getAttribute(`normal`)||n.computeVertexNormals(),n.computeBoundingBox();let r=n.boundingBox;return n.translate(-(r.min.x+r.max.x)/2,-(r.min.y+r.max.y)/2,-(r.min.z+r.max.z)/2),n}function Qm(e,t=null){if(t){t.computeBoundingBox();let n=t.boundingBox,r=t.clone(),i=(n.max.y-n.min.y)/2,a=Ym*e.thickness/i;return r.scale(Jm/(n.max.x-n.min.x),a,a),r}let n=Ym*e.thickness,r=new Yo(n,n,Jm,18,1);return r.rotateZ(Math.PI/2),r}var $m={along:.57,height:.42,across:.64},eh=.33;function th(e=$m.height){return new yp($m.along,e,$m.across,3,.09)}function nh(e,t){let n=e.radius,r=e.radius+t,i=Math.max(.1,r-n),a=new Yo(eh/2,eh/2,i,14,1);return a.rotateZ(Math.PI/2),{geometry:a,centreX:n+i/2}}var rh=1.25;function ih(){let e=new Yo(1,1,rh,10,1),t=new Os(1,10,6),n=t.clone();t.translate(0,rh/2,0),n.translate(0,-1.25/2,0);let r=Yd([e,t,n],!1);if(e.dispose(),t.dispose(),n.dispose(),!r)throw Error(`buildChunkGeometry: mergeGeometries failed`);return r.rotateZ(Math.PI/2),r}function ah(){let e=new Ds(.82,1,48,1);return e.rotateX(-Math.PI/2),e}function oh(){let e=new Es(1,1);return e.rotateX(-Math.PI/2),e}function sh(){let e=new ya(1,1,1,3,3,3),t=e.getAttribute(`position`),n=new H,r=new H;for(let e=0;e<t.count;e++)n.fromBufferAttribute(t,e),r.copy(n).normalize().multiplyScalar(.64),n.lerp(r,.5),t.setXYZ(e,n.x,n.y,n.z);return e.computeVertexNormals(),e}var ch=1.1,lh=0,uh=-5.1,dh=32,fh=.5,ph=1.05,mh=3,hh=40,gh=.5,_h={Solid:0,Puff:1,Glow:2,Spark:3};function vh(e,t){return e.visible=!1,{mesh:e,material:e.material,active:!1,age:0,life:1,vx:0,vy:0,vz:0,sx:0,sy:0,sz:0,g:0,scale:new H(1,1,1),scaleEnd:1,drag:0,frag:0,vy2:0,rise:0,shadowOf:!1,fy:0,burst:!1,gx:0,gz:0,dz:0,fv:0,shrinkStart:.75,opacity:1,fade:!1,kind:t}}var yh=class{constructor(e,t,n,r,i=-.69){this.y=r,this.groundY=i,this.seed=1234567,this.root=new Ra,this.chunks=[],this.chips=[],this.sparks=[],this.shards=[],this.puffs=[],this.glows=[],this.shadows=[],this.metalChips=[],this.fallOutZ=hh,this.geos=[],this.mats=[],this.root.name=`fx`;let a=ih(),o=sh(),s=new ks(1,0),c=ah(),l=oh();this.geos.push(a,o,s,c,l);let u=(t,n,r,i)=>{for(let a=0;a<r;a++){let r=e.toon(`#ffffff`,{transparent:i});this.mats.push(r);let a=new J(t,r);this.root.add(a),n.push(vh(a,_h.Solid))}};u(a,this.chunks,92,!1),u(o,this.chips,320,!1),u(s,this.shards,96,!0);for(let t=0;t<6;t++){let t=new J(o,e.metal);this.root.add(t),this.metalChips.push(vh(t,_h.Solid))}let d=(e,t,n,r,i,a)=>{for(let o=0;o<n;o++){let n=new Gi({color:16777215,map:i,transparent:!0,depthWrite:!1,blending:a?2:1});this.mats.push(n);let o=new J(e,n);o.renderOrder=10,this.root.add(o),t.push(vh(o,r))}};d(c,this.puffs,8,_h.Puff,null,!1),d(l,this.glows,16,_h.Glow,t,!0),d(l,this.shadows,340,_h.Glow,t,!1),d(l,this.sparks,96,_h.Spark,n==null?t:n,!0)}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}range(e,t){return e+(t-e)*this.rand()}take(e){for(let t=0;t<e.length;t++)if(!e[t].active)return e[t];return null}start(e,t){e.active=!0,e.age=0,e.life=t,e.mesh.visible=!0,e.mesh.renderOrder=e.kind===_h.Solid?0:e.mesh.renderOrder}emitChunk(e,t,n,r,i,a,o,s,c,l,u){let d=this.take(this.chunks);d&&(d.mesh.position.set(e,this.y,t),d.mesh.rotation.set(0,n,0),d.scale.set(r/(rh+2),i,i),d.mesh.scale.copy(d.scale),d.material.color.copy(a),d.vx=o,d.vy=this.range(.5,2),d.vz=s,d.sx=l,d.sy=c,d.sz=0,d.g=31,d.shrinkStart=.78,this.start(d,u))}emitChip(e,t,n,r,i,a,o,s,c=31,l=0){let u=this.take(this.chips);u&&(u.mesh.position.set(e,this.y+.05,t),u.mesh.rotation.set(this.range(0,6),this.range(0,6),this.range(0,6)),u.scale.set(n,n,n),u.mesh.scale.copy(u.scale),u.material.color.copy(r),u.vx=i,u.vy=this.range(0,2),u.vz=a,u.sx=o*this.range(-1,1),u.sy=o*this.range(-1,1),u.sz=o*this.range(-1,1),u.g=c,u.drag=l,u.shrinkStart=.7,this.start(u,s))}emitFragment(e,t,n,r,i,a,o,s){let c=this.take(e?this.shards:this.chips);if(!c)return;c.mesh.position.set(t,this.y+.1,n),c.mesh.rotation.set(this.range(0,6),this.range(0,6),this.range(0,6)),e?c.scale.set(r,r*.5,r):c.scale.set(r,r,r),c.mesh.scale.copy(c.scale);let l=c.material;if(l.color.copy(i),e&&(l.opacity=.9,c.opacity=.9),c.fade=!1,c.vx=a,c.vz=o,c.vy=0,c.vy2=0,c.sx=s*this.range(-1,1),c.sy=s*this.range(-1,1),c.sz=s*this.range(-1,1),c.g=0,c.drag=0,c.shrinkStart=2,c.frag=1,c.shadowOf=!1,this.start(c,$.fallMaxTime*1+$.fragmentLifetime),e)return;let u=this.take(this.shadows);u&&(u.mesh.position.set(t-.14,this.y+.02,n+.2),u.mesh.rotation.set(0,0,0),u.scale.set(r*1.7,1,r*1.7),u.mesh.scale.copy(u.scale),u.material.color.set(`#EBC2A4`),u.material.opacity=.55,u.opacity=.55,u.fade=!1,u.scaleEnd=1,u.rise=0,u.vx=a,u.vz=o,u.vy=0,u.vy2=0,u.sx=u.sy=u.sz=0,u.g=0,u.drag=0,u.shrinkStart=2,u.frag=1,u.shadowOf=!0,u.fy=this.y+.1,this.start(u,$.fallMaxTime*1+$.fragmentLifetime))}emitBurstCube(e,t,n,r,i,a,o){let s=this.take(r?this.chips:this.metalChips);if(!s)return;s.mesh.position.set(e,this.y+.1,t),s.mesh.rotation.set(this.range(0,6),this.range(0,6),this.range(0,6)),s.scale.set(n,n,n),s.mesh.scale.copy(s.scale),r&&s.material.color.copy(r),s.fade=!1,s.vx=i,s.vz=a,s.vy=0,s.sx=o*this.range(-1,1),s.sy=o*this.range(-1,1),s.sz=o*this.range(-1,1),s.g=0,s.drag=0,s.frag=0,s.shadowOf=!1,s.burst=!0,s.gx=e,s.gz=t,s.dz=-.2,s.fv=uh,this.start(s,mh);let c=this.take(this.shadows);c&&(c.gx=e-.14,c.gz=t+.2,c.mesh.position.set(c.gx,this.y+.02,c.gz),c.mesh.rotation.set(0,0,0),c.scale.set(n*1.7,1,n*1.7),c.mesh.scale.copy(c.scale),c.material.color.set(`#EBC2A4`),c.material.opacity=gh,c.opacity=gh,c.fade=!1,c.scaleEnd=1,c.rise=0,c.vx=i,c.vz=a,c.vy=0,c.sx=c.sy=c.sz=0,c.g=0,c.drag=0,c.frag=0,c.shadowOf=!0,c.burst=!0,this.start(c,ph))}emitFlash(e,t,n,r,i,a,o){let s=this.take(this.glows);s&&(s.mesh.position.set(e,this.y+.3,t),s.mesh.rotation.set(0,0,0),s.scale.set(n*2,1,n*2),s.mesh.scale.copy(s.scale),s.material.color.copy(r),s.opacity=o,s.fade=!0,s.scaleEnd=1,s.rise=i,s.vx=s.vy=s.vz=s.sx=s.sy=s.sz=s.g=0,this.start(s,a))}emitShard(e,t,n,r,i,a){let o=this.take(this.shards);if(!o)return;o.mesh.position.set(e,this.y+.1,t),o.mesh.rotation.set(this.range(0,6),this.range(0,6),this.range(0,6)),o.scale.set(n,n*.5,n),o.mesh.scale.copy(o.scale);let s=o.material;s.color.set(`#BDEBFF`),s.opacity=.9,o.opacity=.9,o.fade=!0,o.vx=r,o.vy=0,o.vz=i,o.sx=this.range(-9,9),o.sy=this.range(-9,9),o.sz=this.range(-9,9),o.g=21.7,o.shrinkStart=.6,this.start(o,a)}emitSpark(e,t,n,r,i,a,o,s=0){let c=this.take(this.sparks);c&&(c.mesh.position.set(e,this.y+.6,t),c.mesh.rotation.set(0,this.range(0,6),0),c.scale.set(n,1,n),c.mesh.scale.copy(c.scale),c.material.color.copy(r),c.opacity=1,c.fade=!0,c.scaleEnd=.25,c.vx=i,c.vy=0,c.vz=a,c.sx=0,c.sy=this.range(-5,5),c.sz=0,c.g=s,this.start(c,o))}emitPuff(e,t,n,r,i,a,o=.85){let s=this.take(this.puffs);s&&(s.mesh.position.set(e,this.y+.45,t),s.mesh.rotation.set(0,0,0),s.scale.set(n,1,n),s.mesh.scale.copy(s.scale),s.material.color.copy(r),s.opacity=o,s.fade=!0,s.scaleEnd=i,s.vx=s.vy=s.vz=s.sx=s.sy=s.sz=s.g=0,this.start(s,a))}emitGlow(e,t,n,r,i,a,o=1){let s=this.take(this.glows);s&&(s.mesh.position.set(e,this.y+.7,t),s.mesh.rotation.set(0,0,0),s.scale.set(n*2,1,n*2),s.mesh.scale.copy(s.scale),s.material.color.copy(r),s.opacity=o,s.fade=!0,s.scaleEnd=i,s.vx=s.vy=s.vz=s.sx=s.sy=s.sz=s.g=0,this.start(s,a))}setGlowMap(e){for(let t of this.glows){let n=t.material;n.map=e,n.needsUpdate=!0}}get activeCount(){let e=0,t=[this.chunks,this.chips,this.sparks,this.shards,this.puffs,this.glows,this.shadows,this.metalChips];for(let n=0;n<t.length;n++)for(let r=0;r<t[n].length;r++)t[n][r].active&&e++;return e}update(e){this.step(this.chunks,e),this.step(this.chips,e),this.step(this.shards,e),this.step(this.sparks,e),this.step(this.puffs,e),this.step(this.glows,e),this.step(this.shadows,e),this.step(this.metalChips,e)}step(e,t){for(let n=0;n<e.length;n++){let r=e[n];if(!r.active)continue;if(r.age+=t,r.age>=r.life){r.active=!1,r.mesh.visible=!1,r.fade=!1,r.scaleEnd=1,r.frag=0,r.rise=0,r.burst=!1;continue}let i=r.age/r.life;if(r.burst){let e=Math.exp(-1*t);r.vx*=e,r.vz*=e,r.gx+=r.vx*t,r.gz+=r.vz*t;let n=r.mesh.position;if(r.shadowOf)n.x=r.gx,n.z=r.gz,r.material.opacity=gh*Math.max(0,Math.min(1,1-(r.age-.1)/.5));else{if(r.age>lh&&(r.fv+=dh*t,r.dz+=r.fv*t,r.vy-=fh*t),n.x=r.gx+r.vy,n.z=r.gz+r.dz,n.z-r.scale.x>this.fallOutZ){r.age=r.life,r.mesh.visible=!1;continue}let e=r.mesh.rotation;e.x+=r.sx*t,e.y+=r.sy*t,e.z+=r.sz*t}continue}if(r.frag!==0){let e=r.mesh.position;if(r.frag===1){if(r.vy2-=$.fragmentGravity*t,r.age>=$.fragmentLifetime){r.frag=2,r.shadowOf?r.fy+=$.fallLift:e.y+=$.fallLift,r.vy2=$.fallUpKick/1;let t=Math.hypot(r.vx,r.vz);t>$.fallBurstSpeed&&(r.vx*=$.fallBurstSpeed/t,r.vz*=$.fallBurstSpeed/t)}}else r.vy2-=$.fallGravity/1*t;if(r.frag===2){let e=Math.exp(-3.5*t);r.vx*=e,r.vz*=e}e.x+=r.vx*t,e.z+=r.vz*t,r.shadowOf?r.fy+=r.vy2*t:e.y+=r.vy2*t;let n=r.mesh.rotation;if(n.x+=r.sx*t,n.y+=r.sy*t,n.z+=r.sz*t,r.frag===2){let t=((r.shadowOf?r.fy:e.y)-this.groundY)/ch,n=t>=1?1:t<=0?0:t*t*(3-2*t);r.mesh.scale.set(r.scale.x*n,r.scale.y*(r.shadowOf?1:n),r.scale.z*n)}(r.shadowOf?r.fy:e.y)<this.groundY&&(r.active=!1,r.mesh.visible=!1,r.frag=0);continue}if(r.vz+=r.g*t,r.drag>0){let e=Math.exp(-r.drag*t);r.vx*=e,r.vy*=e,r.vz*=e}let a=r.mesh.position;a.x+=r.vx*t,a.y+=r.vy*t,a.z+=r.vz*t;let o=r.mesh.rotation;o.x+=r.sx*t,o.y+=r.sy*t,o.z+=r.sz*t;let s=1+(r.scaleEnd-1)*i;r.kind===_h.Solid&&i>r.shrinkStart&&(s*=1-(i-r.shrinkStart)/(1-r.shrinkStart)),r.mesh.scale.set(r.scale.x*s,r.scale.y*(r.kind===_h.Solid?s:1),r.scale.z*s),r.fade&&(r.rise>0&&r.age<r.rise?r.material.opacity=r.opacity*(r.age/r.rise):r.rise>0?r.material.opacity=r.opacity*(1-(r.age-r.rise)/Math.max(1e-6,r.life-r.rise)):r.material.opacity=r.opacity*(1-i))}}setFallOutZ(e){Number.isFinite(e)&&(this.fallOutZ=e)}reset(){let e=[this.chunks,this.chips,this.sparks,this.shards,this.puffs,this.glows,this.shadows,this.metalChips];for(let t=0;t<e.length;t++)for(let n=0;n<e[t].length;n++)e[t][n].active=!1,e[t][n].mesh.visible=!1,e[t][n].burst=!1}dispose(){for(let e=0;e<this.geos.length;e++)this.geos[e].dispose();for(let e=0;e<this.mats.length;e++)this.mats[e].dispose();this.root.removeFromParent()}};function bh(e,t,n,r,i){if(!(i>0))return e;let a=2/Math.max(1e-4,r),o=a*i,s=1/(1+o+.48*o*o+.235*o*o*o),c=e-t,l=(n.v+a*c)*i;n.v=(n.v-a*l)*s;let u=t+(c+l)*s;return t-e>0==u>t&&(u=t,n.v=(u-t)/i),u}var xh={recoilDur:.35,recoilAmp:3.5,recoilHalfWaves:3,wobbleDur:.4,wobbleAmp:3.5,wobbleHalfWaves:6,wobbleDecay:4,reHitAngle:.5,clankCooldown:.25};function Sh(e,t){return!(e>0)||e>=1?0:-t*Math.sin(e*Math.PI*xh.recoilHalfWaves)*xh.recoilAmp*(1-e)}function Ch(e){return!(e>0)||e>=1?0:Math.sin(e*Math.PI*xh.wobbleHalfWaves)*xh.wobbleAmp*Math.exp(-xh.wobbleDecay*e)*(1-e)}var wh=class{constructor(){this.latched=!1,this.angle=0,this.dir=0,this.since=1e9}hit(e,t){let n=t>0?1:t<0?-1:0;return n===0||this.latched&&n===this.dir&&Math.abs(e-this.angle)<=xh.reHitAngle||this.since<xh.clankCooldown?!1:(this.latched=!0,this.angle=e,this.dir=n,this.since=0,!0)}tick(e){this.since+=e}clear(){this.latched=!1,this.dir=0}get isLatched(){return this.latched}},Th=class{constructor(){this.latch=new wh,this.refused=!1,this.kind=0,this.t=0,this.dir=0}get off(){return this.kind===1?Sh(this.t/xh.recoilDur,this.dir):this.kind===2?Ch(this.t/xh.wobbleDur):0}hit(e,t){return this.refused||!this.latch.hit(e,t)?0:(this.kind=1,this.t=0,this.dir=t>0?1:-1,this.dir)}press(){this.refused=!0,this.kind=2,this.t=0}release(){this.latch.clear(),this.refused=!1}get active(){return this.kind!==0}update(e){if(this.latch.tick(e),this.kind===0)return;this.t+=e;let t=this.kind===1?xh.recoilDur:xh.wobbleDur;this.t>=t&&(this.kind=0,this.t=0)}},Eh=class{constructor(){this.acc=0}add(e,t){this.acc+=Math.abs(e);let n=0;for(;this.acc>=t;)this.acc-=t,n+=1;return n}reset(){this.acc=0}},Dh=Tp.barFeedbackUnit,Oh=.1,kh=[0,0],Ah=[0,0];function jh(e,t,n,r){let i=e.rings[n],a=up(i),o=t.ringAngle[n],s=[];for(let n=0;n<e.bars.length;n++){if(t.barAlive[n]===0)continue;let r=e.bars[n],c=dp(r),l=r.pullDirDeg*Q,u=Math.cos(l)*t.barSlide[n]+t.barOffX[n],d=Math.sin(l)*t.barSlide[n]+t.barOffY[n],f=null,p=i.thickness+r.thickness+Oh;for(let e=0;e<=a.sweepDeg+1e-6;e+=Tp.ringArcStepDeg){let t=(a.startDeg+o+e)*Q,n=i.centre[0]+i.radius*Math.cos(t),s=i.centre[1]+i.radius*Math.sin(t);for(let e=0;e+1<c.length;e++){fp(r,c[e][0],c[e][1],kh),fp(r,c[e+1][0],c[e+1][1],Ah);let t=kh[0]+u,a=kh[1]+d,o=Ah[0]+u-t,l=Ah[1]+d-a,m=o*o+l*l,h=m>0?((n-t)*o+(s-a)*l)/m:0;h=h<0?0:h>1?1:h;let g=t+o*h,_=a+l*h,v=Math.hypot(n-g,s-_);if(v<=p&&(f===null||v<f.d)){let e=i.thickness/(i.thickness+r.thickness);f={d:v,x:n+(g-n)*e,y:s+(_-s)*e}}}}f&&s.push(f)}s.sort((e,t)=>e.d-t.d);let c=0;for(let e=0;e<s.length&&c<Tp.maxSparksPerHit;e++){let t=!1;for(let n=0;n<c;n++)Math.hypot(r[n*2]-s[e].x,r[n*2+1]-s[e].y)<Tp.contactMergeDistance&&(t=!0);t||(r[c*2]=s[e].x,r[c*2+1]=s[e].y,c++)}return c}function Mh(e,t,n,r){let i=e.bars[n],a=dp(i),o=i.pullDirDeg*Q,s=Math.cos(o)*t.barSlide[n]+t.barOffX[n],c=Math.sin(o)*t.barSlide[n]+t.barOffY[n],l=[];for(let n=0;n<e.rings.length;n++){if(t.ringAlive[n]===0)continue;let r=e.rings[n],o=up(r),u=r.thickness+i.thickness+Oh,d=null;for(let e=0;e<=o.sweepDeg+1e-6;e+=Tp.ringArcStepDeg){let l=(o.startDeg+t.ringAngle[n]+e)*Q,f=r.centre[0]+r.radius*Math.cos(l),p=r.centre[1]+r.radius*Math.sin(l);for(let e=0;e+1<a.length;e++){fp(i,a[e][0],a[e][1],kh),fp(i,a[e+1][0],a[e+1][1],Ah);let t=kh[0]+s,n=kh[1]+c,o=Ah[0]+s-t,l=Ah[1]+c-n,m=o*o+l*l,h=m>0?((f-t)*o+(p-n)*l)/m:0;h=h<0?0:h>1?1:h;let g=t+o*h,_=n+l*h,v=Math.hypot(f-g,p-_);if(v<=u&&(d===null||v<d.d)){let e=r.thickness/(r.thickness+i.thickness);d={d:v,x:f+(g-f)*e,y:p+(_-p)*e}}}}d&&l.push(d)}l.sort((e,t)=>e.d-t.d);let u=0;for(let e=0;e<l.length&&u<Tp.maxSparksPerHit;e++)r[u*2]=l[e].x,r[u*2+1]=l[e].y,u++;return u}var Nh=14,Ph=0,Fh=1,Ih=2,Lh=3,Rh=4,zh=5,Bh=6,Vh=7,Hh=8,Uh=9,Wh=10,Gh=11,Kh=12,qh=13,Jh=`
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  vUv = uv;
  vColor = aColor;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`,Yh=`
uniform sampler2D map;
uniform float clipCut;
uniform float premul;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  vec4 t = texture2D(map, vUv);
  float a = t.a * vColor.a;
  if (a < clipCut) discard;
  // every fx texture is a white mask (alpha carries the shape): the sampled rgb is ignored, because a mask's rgb under low alpha is not
  // reliably white after decoding (it darkened every glow into a grey box)
  gl_FragColor = vec4(vColor.rgb, a);
  #include <colorspace_fragment>
  if (premul > 0.5) gl_FragColor.rgb *= gl_FragColor.a;
}`,Xh=new Map([[`cloud`,`glow`],[`cstretch`,`circle`],[`tri`,`circle`]]),Zh=class{constructor(e,t,n){var r,i;this.getTex=e,this.fallback=t,this.y=n,this.root=new Ra,this.extra={RingPop:((r=Ep.BalloonPopExplosion)==null?[]:r).filter(e=>e.tex!==`ring`&&e.tex!==`glow`),IceAmbient:((i=Ep.PowerOrbFrostElemental)==null?[]:i).filter(e=>e.n===`Sparks`)},this.batches=new Map,this.emitters=[],this.geo=oh(),this.seed=987654321,this.col=new K,this.m=new Float32Array(16),this.root.name=`psfx`;for(let e=0;e<96;e++)this.emitters.push({active:!1,spec:null,x:0,z:0,scale:1,speedScale:1,t:0,fired:0,acc:0,tr:1,tg:1,tb:1,sr:1,sg:1,sb:1,tinted:!1});for(let e of Object.values(Ep))for(let t of e)this.batchFor(t)}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}lerp(e){return e[0]+(e[1]-e[0])*this.rand()}batchFor(e){let t=`${e.blend}:${e.tex}:${+!!e.clip}`,n=this.batches.get(t);if(n)return n;let r=e.tex===`circle`||e.tex===`sparkle`?400:160,i=new Da({uniforms:{map:{value:this.fallback},clipCut:{value:e.clip?.5:0},premul:{value:+(e.blend===`p`)}},vertexShader:Jh,fragmentShader:Yh,transparent:!0,depthWrite:!1,depthTest:!1,side:2});e.blend===`+`?i.blending=2:e.blend===`p`&&(i.blending=5,i.blendSrc=201,i.blendDst=205,i.blendEquation=100);let a=this.geo.clone(),o=new ho(a,i,r);o.frustumCulled=!1,o.count=0,o.renderOrder=10+this.batches.size;let s=new oo(new Float32Array(r*4),4);return s.setUsage(xn),a.setAttribute(`aColor`,s),this.root.add(o),n={key:t,mesh:o,color:s,mat:i,data:new Float32Array(r*Nh),specs:Array(r).fill(null),cap:r,texKey:e.tex,next:0},this.batches.set(t,n),n}play(e,t,n,r=1,i=1,a=null,o=0){var s;let c=(s=Ep[e])==null?this.extra[e]:s;if(c)for(let e=0;e<c.length;e++)this.start(c[e],t,n,r,i,a,o)}playLoop(e,t,n,r=1,i=1){var a;let o=(a=Ep[e])==null?this.extra[e]:a;if(!o)return[];let s=[];for(let e=0;e<o.length;e++){let a=this.start(o[e],t,n,r,i,null,0);a>=0&&s.push(a)}return s}stopEmitters(e){for(let t of e){let e=this.emitters[t];e&&(e.active=!1)}}addPrefabs(e){this.extra={...this.extra,...e};for(let t of Object.values(e))for(let e of t)this.batchFor(e)}start(e,t,n,r,i,a,o=0){for(let s=0;s<this.emitters.length;s++){let c=this.emitters[s];if(!c.active)return c.active=!0,c.spec=e,c.x=t,c.z=n,c.scale=r,c.speedScale=i,c.t=-e.delay-o,c.fired=0,c.acc=0,c.tinted=a!==null,a&&(c.tr=a.r,c.tg=a.g,c.tb=a.b,a.getRGB(this.col,hn),c.sr=this.col.r,c.sg=this.col.g,c.sb=this.col.b),s}return-1}emitRainbow(e,t,n,r,i,a,o){let s=Qh,c=this.batchFor(s);for(let l=0;l<n;l++){this.col.setHSL(this.rand(),1,.5,hn);let n=this.col.r+(1-this.col.r)*(1-o),l=this.col.g+(1-this.col.g)*(1-o),u=this.col.b+(1-this.col.b)*(1-o),d=this.rand()*Math.PI*2,f=this.lerp(r);this.spawnRaw(c,s,e,t,Math.cos(d)*f,-Math.sin(d)*f,this.lerp(a),this.lerp(i),0,0,1,n,l,u)}}spawnRaw(e,t,n,r,i,a,o,s,c,l,u,d,f,p){let m=e.cap,h=-1;for(let t=0;t<m;t++){let n=(e.next+t)%m;if(e.specs[n]===null){h=n;break}}if(h<0)return;e.next=(h+1)%m,e.specs[h]=t;let g=e.data,_=h*Nh;g[_+Ph]=n,g[_+Fh]=r,g[_+Ih]=i,g[_+Lh]=a,g[_+Rh]=0,g[_+zh]=o,g[_+Bh]=s,g[_+Vh]=c,g[_+Hh]=l,g[_+Uh]=u,g[_+Wh]=t.damp?-Math.log(1-Math.min(.99,t.damp))*60:0,g[_+Gh]=d,g[_+Kh]=f,g[_+qh]=p}emitOne(e,t){let n=this.batchFor(t),r=e.scale*t.s,i=0,a=0,o=0,s=0,c=this.lerp(t.spd)*r*e.speedScale;if(t.shape){let e=t.flat2d?0:this.rand()*2-1,n=this.rand()*Math.PI*2,l=Math.sqrt(1-e*e),u=l*Math.cos(n),d=l*Math.sin(n),f=t.shape[1]*r*(t.shape[2]>0?1-t.shape[2]*this.rand():1);i=u*f,a=d*f,o=u*c,s=d*c}let l=t.col;this.col.setRGB(l[0],l[1],l[2],hn);let u=this.col.r,d=this.col.g,f=this.col.b,p=t.tintMix;if(e.tinted&&p){let t=this.rand();this.col.setRGB(1-(1-e.sr)*(1-p)*t,1-(1-e.sg)*(1-p)*t,1-(1-e.sb)*(1-p)*t,hn),u=this.col.r,d=this.col.g,f=this.col.b}else e.tinted&&(u*=e.tr,d*=e.tg,f*=e.tb);let m=t.rotV?t.rotV[0]+(t.rotV[1]-t.rotV[0])*this.rand():0;this.spawnRaw(n,t,e.x+i,e.z+a,o,s,this.lerp(t.life),this.lerp(t.size)*r,this.lerp(t.rot),m,r,u,d,f)}get activeCount(){let e=0;this.batches.forEach(t=>{for(let n=0;n<t.cap;n++){let r=t.specs[n];r!==null&&!r.loop&&e++}});for(let t=0;t<this.emitters.length;t++){let n=this.emitters[t];n.active&&!(n.spec&&n.spec.loop)&&e++}return e}update(e){if(e>0){for(let t=0;t<this.emitters.length;t++){let n=this.emitters[t];if(!n.active||!n.spec)continue;let r=n.spec;if(n.t+=e,!(n.t<0)){for(let e=n.fired;e<r.burst.length;e++)if(r.burst[e][0]<=n.t){let t=r.burst[e][1];for(let e=0;e<t;e++)this.emitOne(n,r);n.fired=e+1}if(r.rate>0&&(r.loop||n.t<r.dur))for(n.acc+=r.rate*e;n.acc>=1;)--n.acc,this.emitOne(n,r);!r.loop&&n.fired>=r.burst.length&&(r.rate<=0||n.t>=r.dur)&&(n.active=!1)}}this.batches.forEach(t=>this.stepBatch(t,e))}}stepBatch(e,t){if(e.mat.uniforms.map.value===this.fallback){var n,r;let t=(n=this.getTex(e.texKey))==null?this.getTex((r=Xh.get(e.texKey))==null?``:r):n;t&&(e.mat.uniforms.map.value=t)}let i=e.data,a=this.m,o=e.color.array,s=0;for(let n=0;n<e.cap;n++){let r=e.specs[n];if(r===null)continue;let l=n*Nh;i[l+Rh]+=t;let u=i[l+Rh],d=i[l+zh];if(u>=d){e.specs[n]=null;continue}let f=u/d,p=i[l+Ih],m=i[l+Lh],h=i[l+Wh];if(h>0){var c;let e=Math.hypot(p,m),n=((c=r.limit)==null?0:c)*i[l+Uh];if(e>n&&e>1e-6){let r=n+(e-n)*Math.exp(-h*t);p*=r/e,m*=r/e,i[l+Ih]=p,i[l+Lh]=m}}i[l+Ph]+=p*t,i[l+Fh]+=m*t,i[l+Vh]+=i[l+Hh]*t;let g=r.sizeC?$h(r.sizeC,f):1,_=i[l+Bh]*g,v=_,y=i[l+Vh];if(r.mode===1){let e=Math.hypot(p,m);v=Math.max(_*.6,_*r.ls+e*r.vs),y=e>.001?Math.atan2(m,-p):0}let b=Math.cos(y),x=Math.sin(y);a[0]=b*v,a[1]=0,a[2]=-x*v,a[3]=0,a[4]=0,a[5]=1,a[6]=0,a[7]=0,a[8]=x*_,a[9]=0,a[10]=b*_,a[11]=0;let S=i[l+Ph],C=i[l+Fh];if(r.mode===1&&r.headAnchor){let e=Math.hypot(p,m);e>.001&&(S-=p/e*v*.5,C-=m/e*v*.5)}a[12]=S,a[13]=this.y+r.order*.01,a[14]=C,a[15]=1,e.mesh.instanceMatrix.array.set(a,s*16);let w=i[l+Gh],T=i[l+Kh],E=i[l+qh],D=r.col[3];if(r.grad){let e=r.grad,t=e.c;if(t.length>0){let e=eg(t,f);this.col.setRGB(e[0],e[1],e[2],hn),w*=this.col.r,T*=this.col.g,E*=this.col.b}e.a.length>0&&(D*=tg(e.a,f))}let O=s*4;o[O]=w,o[O+1]=T,o[O+2]=E,o[O+3]=D,s++}e.mesh.count=s,e.mesh.instanceMatrix.needsUpdate=!0,e.color.needsUpdate=!0}reset(){for(let e=0;e<this.emitters.length;e++)this.emitters[e].active=!1;this.batches.forEach(e=>{e.specs.fill(null),e.mesh.count=0})}dispose(){this.batches.forEach(e=>{e.mesh.geometry.dispose(),e.mat.dispose(),e.mesh.dispose()}),this.batches.clear(),this.geo.dispose(),this.root.removeFromParent()}},Qh={n:`rainbow`,dur:1,loop:!1,delay:0,life:[.3,.4],spd:[0,0],size:[.1,.1],rot:[0,0],col:[1,1,1,1],burst:[],rate:0,s:1,shape:null,mode:0,ls:1,vs:0,order:2,blend:`p`,tex:`circle`,clip:!0,sizeC:[1,1,1,1,.9,.7,.5,.25,0],grav:0,grad:{c:[],a:[[0,1],[.6,1],[1,.5]]}};function $h(e,t){let n=Math.min(.9999,Math.max(0,t))*(e.length-1),r=Math.floor(n);return e[r]+(e[r+1]-e[r])*(n-r)}function eg(e,t){let n=[e[0][1],e[0][2],e[0][3]];if(t<=e[0][0])return n;for(let n=0;n+1<e.length;n++){let r=e[n],i=e[n+1];if(t<=i[0]){let e=i[0]>r[0]?(t-r[0])/(i[0]-r[0]):1;return[r[1]+(i[1]-r[1])*e,r[2]+(i[2]-r[2])*e,r[3]+(i[3]-r[3])*e]}}let r=e[e.length-1];return[r[1],r[2],r[3]]}function tg(e,t){if(t<=e[0][0])return e[0][1];for(let n=0;n+1<e.length;n++){let r=e[n],i=e[n+1];if(t<=i[0])return r[1]+(i[1]-r[1])*(i[0]>r[0]?(t-r[0])/(i[0]-r[0]):1)}return e[e.length-1][1]}var ng=class{constructor(e){this.show=e}get active(){return this.show.active}start(){this.show.active||this.show.start()}update(e,t){this.show.active&&(this.show.placeOnCamera(t),this.show.update(e))}stop(){this.show.stop()}reset(){this.show.reset()}dispose(){this.show.dispose()}},rg={systems:[{id:311,path:`FireworkBlueCluster/FireworkYellowCluster/Flash`,active:!0,sub:!1,parent:312,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:3,s:.4,lo:.3,max:[],min:[]},speed:{mm:0,s:0,lo:5,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:6,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:1,lo:1,max:[],min:[]},cycles:1,every:.01,p:1}],shape:null,sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.23009,2,2],[1,.92035,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[.00882,1,.859,.27206],[.99413,1,.56078,0]],a:[[0,1],[1,0]]}},clamp:null,inherit:null,subs:[],trail:null,rend:{mode:0,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow2`,mat:`glow2_ADD`,blend:`+`,src:5,dst:1}},{id:312,path:`FireworkBlueCluster/FireworkYellowCluster`,active:!0,sub:!1,parent:318,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:.8,lo:.5,max:[],min:[]},speed:{mm:3,s:16,lo:8,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:.06,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.4,lo:.4,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:4,lo:4,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:0,radius:.25,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.48673,0,0],[.69152,1,0,0],[1,.46018,-3.94872,-3.94872]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:3,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[.99413,1,.49804,0]],a:[[0,1],[.19706,0],[.22942,1],[.62058,0],[.65882,1],[.88888,1],[1,0]]},g1:{c:[[0,1,1,1],[1,1,.84706,0]],a:[[0,0],[.12828,1],[.80467,1],[1,0]]}},clamp:{mag:{mm:0,s:1,lo:1,max:[],min:[]},dampen:.2,drag:{mm:0,s:0,lo:0,max:[],min:[]},sep:!1,world:!1},inherit:null,subs:[{id:314,type:0,p:1},{id:313,type:2,p:1},{id:325,type:2,p:1}],trail:null,rend:{mode:1,velScale:.02,lenScale:1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`circle`,mat:`circle_ADD`,blend:`+`,src:5,dst:1}},{id:313,path:`FireworkBlueCluster/FireworkYellowCluster/FireworkCluster`,active:!0,sub:!0,parent:312,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:10,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:3,s:1.4,lo:.7,max:[],min:[]},speed:{mm:3,s:12,lo:4,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:3,s:.06,lo:.04,max:[],min:[]},sizeY:{mm:3,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.4,lo:.4,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:75,lo:75,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:0,radius:.25,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.48673,0,0],[.69152,1,0,0],[1,.46018,-3.94872,-3.94872]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:3,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[.99413,1,.43529,0]],a:[[0,1],[.19706,0],[.22942,1],[.62058,0],[.65882,1],[.88888,1],[1,0]]},g1:{c:[[0,1,1,1],[1,1,.72549,0]],a:[[0,0],[.12828,1],[.80467,1],[1,0]]}},clamp:{mag:{mm:0,s:0,lo:1,max:[],min:[]},dampen:.15,drag:{mm:0,s:0,lo:0,max:[],min:[]},sep:!1,world:!1},inherit:null,subs:[],trail:null,rend:{mode:1,velScale:.05,lenScale:.1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`circle`,mat:`circle_ADD`,blend:`+`,src:5,dst:1}},{id:314,path:`FireworkBlueCluster/FireworkYellowCluster/Trail`,active:!0,sub:!0,parent:312,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:0,s:.35,lo:5,max:[],min:[]},speed:{mm:3,s:0,lo:0,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,.55686,0,.23922],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:.4,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:1,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:0,max:[],min:[]},dist:{mm:0,s:12,lo:0,max:[],min:[]},bursts:[],shape:{type:0,radius:.01,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,1,0,0],[1,.52093,-.88384,-.88384]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]}},clamp:null,inherit:{mode:0,curve:{mm:0,s:.1,lo:0,max:[],min:[]}},subs:[],trail:null,rend:{mode:0,velScale:.05,lenScale:.1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow1`,mat:`glow1_ADD`,blend:`a`,src:5,dst:10}},{id:315,path:`FireworkBlueCluster/Flash`,active:!0,sub:!1,parent:318,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:.4,lo:.3,max:[],min:[]},speed:{mm:0,s:0,lo:5,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:6,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:1,lo:1,max:[],min:[]},cycles:1,every:.01,p:1}],shape:null,sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.23009,2,2],[1,.92035,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[.00882,0,1,1],[.99413,0,0,1]],a:[[0,1],[1,0]]}},clamp:null,inherit:null,subs:[],trail:null,rend:{mode:0,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow2`,mat:`glow2_ADD`,blend:`+`,src:5,dst:1}},{id:316,path:`FireworkBlueCluster/Trail`,active:!0,sub:!0,parent:318,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:0,s:.35,lo:5,max:[],min:[]},speed:{mm:3,s:0,lo:0,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[0,1,1,.23922],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:.4,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:1,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:0,max:[],min:[]},dist:{mm:0,s:12,lo:0,max:[],min:[]},bursts:[],shape:{type:0,radius:.01,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,1,0,0],[1,.52093,-.88384,-.88384]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]}},clamp:null,inherit:{mode:0,curve:{mm:0,s:.1,lo:0,max:[],min:[]}},subs:[],trail:null,rend:{mode:0,velScale:.05,lenScale:.1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow1`,mat:`glow1_ADD`,blend:`a`,src:5,dst:10}},{id:317,path:`FireworkBlueCluster/FireworkCluster`,active:!0,sub:!0,parent:318,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:10,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:1.4,lo:.7,max:[],min:[]},speed:{mm:3,s:12,lo:4,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:3,s:.06,lo:.04,max:[],min:[]},sizeY:{mm:3,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.4,lo:.4,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:75,lo:75,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:0,radius:.25,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.48673,0,0],[.69152,1,0,0],[1,.46018,-3.94872,-3.94872]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:3,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[.99413,0,.33725,1]],a:[[0,1],[.19706,0],[.22942,1],[.62058,0],[.65882,1],[.88888,1],[1,0]]},g1:{c:[[0,1,1,1],[1,0,1,1]],a:[[0,0],[.12828,1],[.80467,1],[1,0]]}},clamp:{mag:{mm:0,s:0,lo:1,max:[],min:[]},dampen:.15,drag:{mm:0,s:0,lo:0,max:[],min:[]},sep:!1,world:!1},inherit:null,subs:[],trail:null,rend:{mode:1,velScale:.05,lenScale:.1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`circle`,mat:`circle_ADD`,blend:`+`,src:5,dst:1}},{id:318,path:`FireworkBlueCluster`,active:!1,sub:!1,parent:null,pos:[0,.07,6.45],rot:[-0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:.8,lo:.5,max:[],min:[]},speed:{mm:3,s:16,lo:8,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:.06,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.4,lo:.4,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:4,lo:4,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:0,radius:.25,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.48673,0,0],[.69152,1,0,0],[1,.46018,-3.94872,-3.94872]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:3,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[.99413,0,.29804,1]],a:[[0,1],[.19706,0],[.22942,1],[.62058,0],[.65882,1],[.88888,1],[1,0]]},g1:{c:[[0,1,1,1],[1,0,.95686,1]],a:[[0,0],[.12828,1],[.80467,1],[1,0]]}},clamp:{mag:{mm:0,s:1,lo:1,max:[],min:[]},dampen:.2,drag:{mm:0,s:0,lo:0,max:[],min:[]},sep:!1,world:!1},inherit:null,subs:[{id:316,type:0,p:1},{id:317,type:2,p:1},{id:326,type:2,p:1}],trail:null,rend:{mode:1,velScale:.02,lenScale:1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`circle`,mat:`circle_ADD`,blend:`+`,src:5,dst:1}},{id:319,path:`FireworkBlueCluster/Trails`,active:!0,sub:!1,parent:318,pos:[0,-13.23345,3.31651],rot:[0,-.62592,-.77988,0],scale:[3.5964,3.5964,3.5964],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:1.25,lo:.9,max:[],min:[]},speed:{mm:3,s:6,lo:4,max:[],min:[]},color:{mm:4,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[.86304,1],[1,0]]}},size:{mm:0,s:.055,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:3,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.05,lo:0,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:9,lo:30,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:4,radius:.05,angle:25,arc:360,thick:1,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,1,0,0],[.85462,1,0,0],[1,0,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:null,clamp:null,inherit:null,subs:[],trail:{mode:0,ratio:1,life:{mm:1,s:.6,lo:1,max:[[0,1,-2,-2],[1,0,0,0]],min:[]},minDist:.05,world:!0,die:!0,sizeWidth:!0,sizeLife:!1,inheritColor:!0,ribbons:1,colorLife:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},width:{mm:1,s:.2,lo:1,max:[[0,.48438,8.15972,8.15972],[.14,1,0,0],[1,.63542,0,0]],min:[]},colorTrail:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,.78302,.78302,.78302]],a:[[0,1],[1,1]]}}},rend:{mode:5,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`trail_basic`,mat:`conf_basic_trail`,blend:`a`,src:5,dst:10}},{id:320,path:`FireworkBlueCluster/FireworkRedCluster`,active:!0,sub:!1,parent:318,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:.8,lo:.5,max:[],min:[]},speed:{mm:3,s:16,lo:8,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:.06,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.4,lo:.4,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:4,lo:4,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:0,radius:.25,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.48673,0,0],[.69152,1,0,0],[1,.46018,-3.94872,-3.94872]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:3,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[.99413,1,0,0]],a:[[0,1],[.19706,0],[.22942,1],[.62058,0],[.65882,1],[.88888,1],[1,0]]},g1:{c:[[0,1,1,1],[1,1,0,.22745]],a:[[0,0],[.12828,1],[.80467,1],[1,0]]}},clamp:{mag:{mm:0,s:1,lo:1,max:[],min:[]},dampen:.2,drag:{mm:0,s:0,lo:0,max:[],min:[]},sep:!1,world:!1},inherit:null,subs:[{id:323,type:0,p:1},{id:321,type:2,p:1},{id:324,type:2,p:1}],trail:null,rend:{mode:1,velScale:.02,lenScale:1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`circle`,mat:`circle_ADD`,blend:`+`,src:5,dst:1}},{id:321,path:`FireworkBlueCluster/FireworkRedCluster/FireworkCluster`,active:!0,sub:!0,parent:320,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:10,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:3,s:1.4,lo:.7,max:[],min:[]},speed:{mm:3,s:12,lo:4,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:3,s:.06,lo:.04,max:[],min:[]},sizeY:{mm:3,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:.4,lo:.4,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:75,lo:75,max:[],min:[]},cycles:1,every:.01,p:1}],shape:{type:0,radius:.25,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.48673,0,0],[.69152,1,0,0],[1,.46018,-3.94872,-3.94872]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:3,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[.99413,1,0,.27059]],a:[[0,1],[.19706,0],[.22942,1],[.62058,0],[.65882,1],[.88888,1],[1,0]]},g1:{c:[[0,1,1,1],[1,1,0,0]],a:[[0,0],[.12828,1],[.80467,1],[1,0]]}},clamp:{mag:{mm:0,s:0,lo:1,max:[],min:[]},dampen:.15,drag:{mm:0,s:0,lo:0,max:[],min:[]},sep:!1,world:!1},inherit:null,subs:[],trail:null,rend:{mode:1,velScale:.05,lenScale:.1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`circle`,mat:`circle_ADD`,blend:`+`,src:5,dst:1}},{id:322,path:`FireworkBlueCluster/FireworkRedCluster/Flash`,active:!0,sub:!1,parent:320,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:3,s:.4,lo:.3,max:[],min:[]},speed:{mm:0,s:0,lo:5,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:6,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:0,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:1,lo:1,max:[],min:[]},cycles:1,every:.01,p:1}],shape:null,sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.23009,2,2],[1,.92035,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[.00882,1,.44118,.63841],[1,1,0,.472]],a:[[0,1],[1,0]]}},clamp:null,inherit:null,subs:[],trail:null,rend:{mode:0,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow2`,mat:`glow2_ADD`,blend:`+`,src:5,dst:1}},{id:323,path:`FireworkBlueCluster/FireworkRedCluster/Trail`,active:!0,sub:!0,parent:320,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:0,s:.35,lo:5,max:[],min:[]},speed:{mm:3,s:0,lo:0,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,0,.18431,.23922],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:.4,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:1,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:0,max:[],min:[]},dist:{mm:0,s:12,lo:0,max:[],min:[]},bursts:[],shape:{type:0,radius:.01,angle:25,arc:360,thick:0,length:5,pos:[0,0,0],rot:[0,0,0],scale:[1,1,1],randDir:0,sphDir:0,randPos:0},sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,1,0,0],[1,.52093,-.88384,-.88384]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,0]]}},clamp:null,inherit:{mode:0,curve:{mm:0,s:.1,lo:0,max:[],min:[]}},subs:[],trail:null,rend:{mode:0,velScale:.05,lenScale:.1,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow1`,mat:`glow1_ADD`,blend:`a`,src:5,dst:10}},{id:324,path:`FireworkBlueCluster/FireworkRedCluster/Flash`,active:!0,sub:!0,parent:320,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:3,s:.4,lo:.3,max:[],min:[]},speed:{mm:0,s:0,lo:5,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:4,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:1,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:1,lo:2,max:[],min:[]},cycles:1,every:.01,p:1}],shape:null,sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.23009,2,2],[1,.92035,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[.00882,1,.44118,.63841],[1,1,0,.472]],a:[[0,1],[1,0]]}},clamp:null,inherit:null,subs:[],trail:null,rend:{mode:0,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow2`,mat:`glow2_ADD`,blend:`+`,src:5,dst:1}},{id:325,path:`FireworkBlueCluster/FireworkYellowCluster/Flash`,active:!0,sub:!0,parent:312,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:2.5,lo:0,max:[],min:[]},life:{mm:3,s:.4,lo:.3,max:[],min:[]},speed:{mm:0,s:0,lo:5,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:4,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:1,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:1,lo:2,max:[],min:[]},cycles:1,every:.01,p:1}],shape:null,sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.23009,2,2],[1,.92035,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[.00882,1,.859,.27206],[.99413,1,.56078,0]],a:[[0,1],[1,0]]}},clamp:null,inherit:null,subs:[],trail:null,rend:{mode:0,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow2`,mat:`glow2_ADD`,blend:`+`,src:5,dst:1}},{id:326,path:`FireworkBlueCluster/Flash`,active:!0,sub:!0,parent:318,pos:[0,.07,6.45],rot:[0,-.62592,-.77988,0],scale:[1.7982,1.7982,1.7982],dur:2,loop:!1,prewarm:!1,playOnAwake:!1,delay:{mm:0,s:.5,lo:0,max:[],min:[]},life:{mm:3,s:.4,lo:.3,max:[],min:[]},speed:{mm:0,s:0,lo:5,max:[],min:[]},color:{mm:0,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]}},size:{mm:0,s:4,lo:1,max:[],min:[]},sizeY:{mm:0,s:1,lo:1,max:[],min:[]},size3D:!1,rotation:{mm:0,s:0,lo:0,max:[],min:[]},flipRot:0,gravity:{mm:0,s:0,lo:0,max:[],min:[]},maxP:1e3,space:1,scaling:0,speedScale:1,rate:{mm:0,s:0,lo:10,max:[],min:[]},dist:{mm:0,s:0,lo:0,max:[],min:[]},bursts:[{t:0,n:{mm:0,s:1,lo:2,max:[],min:[]},cycles:1,every:.01,p:1}],shape:null,sizeLife:{x:{mm:1,s:1,lo:1,max:[[0,.23009,2,2],[1,.92035,0,0]],min:[]},y:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},z:{mm:1,s:1,lo:1,max:[[0,0,0,1],[1,1,1,0]],min:[]},sep:!1},colorLife:{mm:1,c0:[1,1,1,1],c1:[1,1,1,1],g0:{c:[[0,1,1,1],[1,1,1,1]],a:[[0,1],[1,1]]},g1:{c:[[.00882,0,1,1],[.99413,0,0,1]],a:[[0,1],[1,0]]}},clamp:null,inherit:null,subs:[],trail:null,rend:{mode:0,velScale:0,lenScale:2,minSize:0,maxSize:.5,order:0,camVel:0,pivot:[0,0,0],tex:`glow2`,mat:`glow2_ADD`,blend:`+`,src:5,dst:1}}],background:{pos:[0,-6.5,13.5],scale:[100,100,100],rot:[.21644,0,0,.9763],colorAlpha:0,active:!1},camera:{size:9,near:-100,mainSize:12}};function ig(e,t){let n=e.length;if(n===0)return 0;if(n===1||t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let r=0;for(;r+2<n&&t>e[r+1][0];)r++;let i=e[r],a=e[r+1],o=a[0]-i[0];if(!(o>0))return a[1];let s=i[3],c=a[2];if(!Number.isFinite(s)||!Number.isFinite(c))return i[1];let l=(t-i[0])/o,u=l*l,d=u*l;return(2*d-3*u+1)*i[1]+(d-2*u+l)*o*s+(-2*d+3*u)*a[1]+(d-u)*o*c}function ag(e,t,n){switch(e.mm){case 0:return e.s;case 1:return e.s*ig(e.max,t);case 2:{let r=ig(e.min,t);return e.s*(r+(ig(e.max,t)-r)*n)}default:return e.lo+(e.s-e.lo)*n}}function og(e,t,n){let r=e.c,i=0;if(r.length===0)n[0]=n[1]=n[2]=1;else if(t<=r[0][0])n[0]=r[0][1],n[1]=r[0][2],n[2]=r[0][3];else if(t>=r[r.length-1][0]){let e=r[r.length-1];n[0]=e[1],n[1]=e[2],n[2]=e[3]}else{for(;i+2<r.length&&t>r[i+1][0];)i++;let e=r[i],a=r[i+1],o=(t-e[0])/(a[0]-e[0]||1);n[0]=e[1]+(a[1]-e[1])*o,n[1]=e[2]+(a[2]-e[2])*o,n[2]=e[3]+(a[3]-e[3])*o}let a=e.a;if(a.length===0)n[3]=1;else if(t<=a[0][0])n[3]=a[0][1];else if(t>=a[a.length-1][0])n[3]=a[a.length-1][1];else{for(i=0;i+2<a.length&&t>a[i+1][0];)i++;let e=a[i],r=a[i+1];n[3]=e[1]+(r[1]-e[1])*((t-e[0])/(r[0]-e[0]||1))}}var sg=[1,1,1,1],cg=[1,1,1,1];function lg(e,t,n,r){switch(e.mm){case 0:for(let t=0;t<4;t++)r[t]=e.c1[t];return;case 1:og(e.g1,t,r);return;case 2:for(let t=0;t<4;t++)r[t]=e.c0[t]+(e.c1[t]-e.c0[t])*n;return;case 3:og(e.g0,t,sg),og(e.g1,t,cg);for(let e=0;e<4;e++)r[e]=sg[e]+(cg[e]-sg[e])*n;return;default:og(e.g1,n,r)}}var ug=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function dg(e,t,n,r,i){let a=2*(e[1]*r-e[2]*n),o=2*(e[2]*t-e[0]*r),s=2*(e[0]*n-e[1]*t);i[0]=t+e[3]*a+(e[1]*s-e[2]*o),i[1]=n+e[3]*o+(e[2]*a-e[0]*s),i[2]=r+e[3]*s+(e[0]*o-e[1]*a)}var fg=72,pg=class{constructor(){this.alive=!1,this.x=0,this.y=0,this.vx=0,this.vy=0,this.age=0,this.life=1,this.size=.1,this.r1=0,this.r2=0,this.cr=1,this.cg=1,this.cb=1,this.ca=1,this.lx=0,this.ly=0,this.dacc=0,this.hx=null,this.hy=null,this.ht=null,this.hn=0,this.hs=0,this.lastHx=0,this.lastHy=0}},mg=`
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  vUv = uv;
  vColor = aColor;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}`,hg=`
uniform sampler2D map;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  float a = texture2D(map, vUv).a * vColor.a;
  gl_FragColor = vec4(vColor.rgb, a);
  #include <colorspace_fragment>
}`,gg=`
attribute vec4 aColor;
varying vec4 vColor;
varying vec2 vUv;
void main() {
  vUv = uv;
  vColor = aColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,_g=new Map([[`glow2`,`glow`],[`trail`,`glow`],[`circle`,`glow`]]),vg={circle:`circle`,glow1:`glow`,glow2:`glow2`,trail_basic:`trail`},yg={backgroundAlpha:.85,backgroundFadeIn:.25,backgroundFadeOut:.3},bg=class{constructor(e,t,n={}){this.getTex=e,this.fallback=t,this.group=new Ra,this.sys=[],this.batches=new Map,this.ribbon=null,this.ribbonMat=null,this.ribbonPos=new Float32Array,this.ribbonUv=new Float32Array,this.ribbonCol=new Float32Array,this.seed=20261119,this.clock=-1,this.fadeOutAt=1/0,this.col=[1,1,1,1],this.col2=[1,1,1,1],this.v3=[0,0,0],this.m=new Float32Array(16),this.opts={...yg,...n},this.group.name=`winShow`,this.group.visible=!1,this.bgMat=new Gi({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),this.bg=new J(new Es(1,1),this.bgMat),this.bg.scale.set(400,400,1),this.bg.renderOrder=90,this.bg.frustumCulled=!1,this.group.add(this.bg);let r=new Map;for(let e of rg.systems){let t=e.clamp?ag(e.clamp.mag,0,0):-1,n={d:e,k:e.scale[0],pool:[],t:NaN,fired:e.bursts.map(()=>!1),subs:[],lim:t>=0&&e.clamp?t*e.scale[0]:-1,damp:e.clamp?-Math.log(1-Math.min(.99,e.clamp.dampen))*60:0,trailing:!!e.trail},i=e.trail?16:e.shape&&e.bursts.length&&ag(e.bursts[0].n,0,0)>20?420:e.dist&&e.dist.s>0?220:24;for(let e=0;e<i;e++)n.pool.push(new pg);if(e.trail)for(let e of n.pool)e.hx=new Float32Array(fg),e.hy=new Float32Array(fg),e.ht=new Float32Array(fg);r.set(e.id,n),this.sys.push(n)}for(let e of this.sys)for(let t of e.d.subs){let n=r.get(t.id);n&&e.subs.push({rt:n,type:t.type,p:t.p})}for(let e of this.sys)this.batchFor(e);let i=this.sys.filter(e=>e.trailing);i.length>0&&this.buildRibbon(i.reduce((e,t)=>e+t.pool.length,0))}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}batchFor(e){var t;let n=e.d.rend;if(n.mode===5)return null;let r=(t=vg[n.tex])==null?`glow`:t,i=`${n.blend}:${r}`,a=this.batches.get(i);if(a)return a;let o=r===`circle`?1500:r===`glow`?700:48,s=new Da({uniforms:{map:{value:this.fallback}},vertexShader:mg,fragmentShader:hg,transparent:!0,depthWrite:!1,depthTest:!1,side:2});n.blend===`+`&&(s.blending=2);let c=new Es(1,1),l=new oo(new Float32Array(o*4),4);l.setUsage(xn),c.setAttribute(`aColor`,l);let u=new ho(c,s,o);return u.frustumCulled=!1,u.count=0,u.renderOrder=100+this.batches.size,this.group.add(u),a={key:i,mesh:u,color:l,mat:s,cap:o,n:0,tex:r},this.batches.set(i,a),a}buildRibbon(e){let t=e*fg*6;this.ribbonPos=new Float32Array(t*3),this.ribbonUv=new Float32Array(t*2),this.ribbonCol=new Float32Array(t*4);let n=new aa;n.setAttribute(`position`,new Yi(this.ribbonPos,3).setUsage(xn)),n.setAttribute(`uv`,new Yi(this.ribbonUv,2).setUsage(xn)),n.setAttribute(`aColor`,new Yi(this.ribbonCol,4).setUsage(xn)),n.setDrawRange(0,0),this.ribbonMat=new Da({uniforms:{map:{value:this.fallback}},vertexShader:gg,fragmentShader:hg,transparent:!0,depthWrite:!1,depthTest:!1,side:2}),this.ribbon=new J(n,this.ribbonMat),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=99,this.group.add(this.ribbon)}get time(){return this.clock}get active(){return this.clock>=0}get backdropOpacity(){return this.bgMat.opacity}get liveCount(){let e=0;for(let t of this.sys)for(let n of t.pool)n.alive&&e++;return e}start(){this.reset(),this.clock=0,this.group.visible=!0;for(let e of this.sys)e.d.sub||(e.t=-ag(e.d.delay,0,0),e.fired=e.d.bursts.map(()=>!1))}stop(){this.clock>=0&&(this.fadeOutAt=this.clock)}reset(){this.clock=-1,this.fadeOutAt=1/0,this.group.visible=!1,this.bgMat.opacity=0;for(let e of this.sys){e.t=NaN;for(let t of e.pool)t.alive=!1,t.hn=0}this.batches.forEach(e=>{e.mesh.count=0,e.n=0}),this.ribbon&&this.ribbon.geometry.setDrawRange(0,0)}placeOnCamera(e){let t=9;if(e.isOrthographicCamera){let n=e;t=(n.top-n.bottom)/2/n.zoom}else e.isPerspectiveCamera&&(t=Math.tan(e.fov*Math.PI/360)*10);this.group.position.copy(e.position),this.group.quaternion.copy(e.quaternion),this.group.translateZ(-10),this.group.scale.setScalar(t/9)}update(e){if(this.clock<0||!(e>0))return;this.clock+=e;let t=this.clock-this.fadeOutAt,n=this.opts,r=Math.min(1,this.clock/Math.max(.001,n.backgroundFadeIn)),i=t>0?Math.max(0,1-t/Math.max(.001,n.backgroundFadeOut)):1;this.bgMat.opacity=n.backgroundAlpha*r*i;for(let t of this.sys)!t.d.sub&&!Number.isNaN(t.t)&&this.stepRoot(t,e),this.stepParts(t,e);this.draw(),this.clock>5&&this.liveCount===0&&(this.group.visible=!1,this.clock=-1)}stepRoot(e,t){if(e.t+=t,e.t<0)return;let n=e.d.bursts;for(let t=0;t<n.length;t++)e.fired[t]||e.t<n[t].t||(e.fired[t]=!0,this.burst(e,t,e.d.pos[0],e.d.pos[1],null))}burst(e,t,n,r,i){let a=e.d.bursts[t];if(a.p<1&&this.rand()>a.p)return;let o=Math.round(ag(a.n,0,this.rand()));for(let t=0;t<o;t++)this.emit(e,n,r,i)}take(e){for(let t=0;t<e.pool.length;t++)if(!e.pool[t].alive)return e.pool[t];return null}emit(e,t,n,r){let i=this.take(e);if(!i)return null;let a=e.d,o=e.k;i.alive=!0,i.age=0,i.r1=this.rand(),i.r2=this.rand(),i.life=Math.max(.01,ag(a.life,0,this.rand()));let s=ag(a.speed,0,this.rand())*o;i.size=Math.max(0,ag(a.size,0,this.rand()))*o,lg(a.color,0,this.rand(),this.col),i.cr=this.col[0],i.cg=this.col[1],i.cb=this.col[2],i.ca=this.col[3];let c=0,l=0,u=0,d=0,f=0,p=0,m=a.shape;if(m&&m.type===0){let e=this.rand()*2-1,t=this.rand()*Math.PI*2,n=Math.sqrt(1-e*e);d=n*Math.cos(t),f=n*Math.sin(t),p=e;let r=m.radius*(1-m.thick*this.rand());c=d*r,l=f*r,u=p*r}else if(m&&m.type===4){let e=this.rand()*(m.arc*Math.PI)/180,t=Math.sqrt(1-m.thick*this.rand()),n=m.angle*Math.PI/180*t;c=m.radius*t*Math.cos(e),l=m.radius*t*Math.sin(e),d=Math.sin(n)*Math.cos(e),f=Math.sin(n)*Math.sin(e),p=Math.cos(n)}if(dg(a.rot,c*o,l*o,u*o,this.v3),i.x=t+this.v3[0],i.y=n+this.v3[1],dg(a.rot,d,f,p,this.v3),i.vx=this.v3[0]*s,i.vy=this.v3[1]*s,r&&a.inherit){let e=ag(a.inherit.curve,0,0);i.vx+=r.vx*e,i.vy+=r.vy*e}i.lx=i.x,i.ly=i.y,i.dacc=0,i.hx&&(i.hn=0,i.hs=0,i.lastHx=i.x,i.lastHy=i.y,this.pushHist(i,i.x,i.y,0));for(let t=0;t<e.subs.length;t++){let n=e.subs[t];if(n.type===0)for(let e=0;e<n.rt.d.bursts.length;e++)this.burst(n.rt,e,i.x,i.y,i)}return i}pushHist(e,t,n,r){if(!e.hx||!e.hy||!e.ht)return;let i=(e.hs+e.hn)%fg;e.hn<fg?e.hn++:e.hs=(e.hs+1)%fg,e.hx[i]=t,e.hy[i]=n,e.ht[i]=r}stepParts(e,t){let n=e.pool;for(let r=0;r<n.length;r++){let i=n[r];if(i.alive){if(i.age+=t,i.age>=i.life){i.alive=!1;for(let t=0;t<e.subs.length;t++){let n=e.subs[t];if(n.type===2&&!(n.p<1&&this.rand()>n.p))for(let e=0;e<n.rt.d.bursts.length;e++)this.burst(n.rt,e,i.x,i.y,i)}i.hx&&(i.hn=Math.max(i.hn,0))}else{if(e.damp>0){let n=Math.hypot(i.vx,i.vy);if(n>e.lim&&n>1e-6){let r=e.lim+(n-e.lim)*Math.exp(-e.damp*t);i.vx*=r/n,i.vy*=r/n}}i.x+=i.vx*t,i.y+=i.vy*t;for(let t=0;t<e.subs.length;t++){let n=e.subs[t];if(n.type!==0||!n.rt.d.dist||!(n.rt.d.dist.s>0))continue;let r=i.x-i.lx,a=i.y-i.ly,o=Math.hypot(r,a)*n.rt.d.dist.s,s=i.dacc;i.dacc+=o;let c=0;for(;i.dacc>=1;){--i.dacc,c+=1;let e=o>0?Math.min(1,(c-s)/o):1;this.emit(n.rt,i.lx+r*Math.max(0,e),i.ly+a*Math.max(0,e),i)}}if(i.lx=i.x,i.ly=i.y,i.hx&&e.d.trail){let t=e.d.trail.minDist*e.k;Math.hypot(i.x-i.lastHx,i.y-i.lastHy)>=t&&(this.pushHist(i,i.x,i.y,i.age),i.lastHx=i.x,i.lastHy=i.y)}}}}}draw(){this.batches.forEach(e=>e.n=0);let e=this.m,t=0;for(let i of this.sys){let a=i.d,o=a.rend;if(o.mode===5){t=this.drawRibbons(i,t);continue}let s=this.batchFor(i);if(!s)continue;if(s.mat.uniforms.map.value===this.fallback){var n,r;let e=(n=this.getTex(s.tex))==null?this.getTex((r=_g.get(s.tex))==null?``:r):n;e&&(s.mat.uniforms.map.value=e)}let c=s.color.array;for(let t of i.pool){if(!t.alive||s.n>=s.cap)continue;let n=t.age/t.life,r=a.sizeLife?ag(a.sizeLife.x,n,t.r1):1,l=t.size*r,u=l,d=0,f=t.x,p=t.y;if(o.mode===1){let e=Math.hypot(t.vx,t.vy);u=Math.max(l,l*o.lenScale+e*o.velScale),e>1e-4&&(d=Math.atan2(t.vy,t.vx),f-=t.vx/e*(u-l)*.5,p-=t.vy/e*(u-l)*.5)}let m=Math.cos(d),h=Math.sin(d);e[0]=m*u,e[1]=h*u,e[2]=0,e[3]=0,e[4]=-h*l,e[5]=m*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=f,e[13]=p,e[14]=.001*i.d.rend.order,e[15]=1,s.mesh.instanceMatrix.array.set(e,s.n*16);let g=t.cr,_=t.cg,v=t.cb,y=t.ca;a.colorLife&&(lg(a.colorLife,n,t.r2,this.col2),g*=this.col2[0],_*=this.col2[1],v*=this.col2[2],y*=this.col2[3]);let b=s.n*4;c[b]=ug(g),c[b+1]=ug(_),c[b+2]=ug(v),c[b+3]=y,s.n++}}if(this.batches.forEach(e=>{e.mesh.count=e.n,e.mesh.instanceMatrix.needsUpdate=!0,e.color.needsUpdate=!0}),this.ribbon&&(this.ribbon.geometry.setDrawRange(0,t),this.ribbon.geometry.getAttribute(`position`).needsUpdate=!0,this.ribbon.geometry.getAttribute(`uv`).needsUpdate=!0,this.ribbon.geometry.getAttribute(`aColor`).needsUpdate=!0,this.ribbonMat&&this.ribbonMat.uniforms.map.value===this.fallback)){var i;let e=(i=this.getTex(`trail`))==null?this.getTex(`glow`):i;e&&(this.ribbonMat.uniforms.map.value=e)}}drawRibbons(e,t){let n=e.d.trail;if(!n)return t;let r=t,i=this.ribbonPos.length/3;for(let t of e.pool){if(!t.alive||!t.hx||!t.hy||!t.ht||t.hn<1)continue;let a=t.age/t.life,o=Math.max(.001,ag(n.life,a,t.r1)),s=e.d.sizeLife?ag(e.d.sizeLife.x,a,t.r1):1,c=t.size*(n.sizeWidth?s:1),l=t.x,u=t.y,d=0,f=0,p=0,m=!1;for(let e=t.hn-1;e>=0;e--){let a=(t.hs+e)%fg,s=t.hx[a],h=t.hy[a],g=(t.age-t.ht[a])/o;if(g>=1)break;let _=s-l,v=h-u,y=Math.hypot(_,v);if(y<1e-6||r+6>i)continue;let b=-v/y,x=_/y;m||(f=b,p=x,m=!0);let S=ag(n.width,d,0)*c*.5,C=ag(n.width,g,0)*c*.5;lg(n.colorTrail,d,0,this.col),lg(n.colorTrail,g,0,this.col2);let w=ug(t.cr*this.col[0]),T=ug(t.cg*this.col[1]),E=ug(t.cb*this.col[2]),D=t.ca*this.col[3],O=ug(t.cr*this.col2[0]),k=ug(t.cg*this.col2[1]),A=ug(t.cb*this.col2[2]),ee=t.ca*this.col2[3],te=[l+f*S,l-f*S,s+b*C,s-b*C],j=[u+p*S,u-p*S,h+x*C,h-x*C],ne=[d,d,g,g],re=[0,1,0,1],M=[0,1,2,1,3,2];for(let e=0;e<6;e++){let t=M[e];this.ribbonPos[r*3]=te[t],this.ribbonPos[r*3+1]=j[t],this.ribbonPos[r*3+2]=0,this.ribbonUv[r*2]=ne[t],this.ribbonUv[r*2+1]=re[t];let n=t<2;this.ribbonCol[r*4]=n?w:O,this.ribbonCol[r*4+1]=n?T:k,this.ribbonCol[r*4+2]=n?E:A,this.ribbonCol[r*4+3]=n?D:ee,r++}f=b,p=x,l=s,u=h,d=g}}return r}dispose(){var e,t;this.batches.forEach(e=>{e.mesh.geometry.dispose(),e.mat.dispose(),e.mesh.dispose()}),this.batches.clear(),(e=this.ribbon)==null||e.geometry.dispose(),(t=this.ribbonMat)==null||t.dispose(),this.bg.geometry.dispose(),this.bgMat.dispose(),this.group.removeFromParent()}},xg={stuck:[10,2.4]},Sg=e=>{let t=[];for(let n=0;n<9;n++)t.push(e(n/8));return t},Cg=e=>1-e*e*(3-2*e);function wg(e,t,n){return{n:e,dur:1,loop:!1,delay:0,life:[.15,.32],spd:[.45*n,n],size:[.07,.13],rot:[0,0],col:[1,1,1,1],burst:[[0,t]],rate:0,s:1,shape:[`sphere`,.02,0],mode:1,ls:1.2,vs:.07,order:4,blend:`a`,tex:`glow`,clip:!1,sizeC:Sg(Cg),grad:{c:[],a:[[0,1],[1,1]]},grav:0,flat2d:!0,headAnchor:!0,tintMix:.5}}var Tg={TwistSparkStuck:[wg(`TwistSparkStuck`,xg.stuck[0],xg.stuck[1])]},Eg=1.4,Dg=.3;function Og(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;l=l<0?0:l>1?1:l;let u=n+l*o-e,d=r+l*s-t;return Math.sqrt(u*u+d*d)}function kg(e,t,n,r){let i=n-e.centre[0],a=r-e.centre[1],o=Math.sqrt(i*i+a*a),s=Math.abs(o-e.radius);if(e.closed)return s;let c=up(e),l=c.startDeg+t,u=Math.atan2(a,i)/Q-l;if(u=(u%360+360)%360,u<=c.sweepDeg)return s;let d=l*Q,f=(l+c.sweepDeg)*Q,p=e.centre[0]+e.radius*Math.cos(d),m=e.centre[1]+e.radius*Math.sin(d),h=e.centre[0]+e.radius*Math.cos(f),g=e.centre[1]+e.radius*Math.sin(f);return Math.min(Math.hypot(n-p,r-m),Math.hypot(n-h,r-g))}var Ag=[0,0],jg=[0,0];function Mg(e,t,n,r,i,a){let o=dp(e),s=e.pullDirDeg*Q,c=Math.cos(s)*t+n,l=Math.sin(s)*t+r,u=1/0;for(let t=0;t+1<o.length;t++){fp(e,o[t][0],o[t][1],Ag),fp(e,o[t+1][0],o[t+1][1],jg);let n=Og(i,a,Ag[0]+c,Ag[1]+l,jg[0]+c,jg[1]+l);n<u&&(u=n)}return u}var Ng=e=>Math.max(e.thickness*Eg,Dg),Pg=e=>Math.max(e.thickness*Eg,Dg);function Fg(e){let t=e.rings.length,n=e.bars.length,r=new Uint8Array(t).fill(1),i=new Uint8Array(n).fill(1);return{ringAngle:new Float64Array(t),ringAlive:r,barSlide:new Float64Array(n),barOffX:new Float64Array(n),barOffY:new Float64Array(n),barAlive:i}}var Ig=new WeakMap;function Lg(e){var t;let n=Ig.get(e);if(n)return n;n=[];let r=new Map;for(let t=0;t<e.rings.length;t++)r.set(e.rings[t].id,t);let i=(t,i,a)=>{let o=r.get(t);if(o===void 0)return;let s=e.rings[o],c=i-s.centre[0],l=a-s.centre[1];n.push({ring:o,r0:s.radius,r1:Math.sqrt(c*c+l*l),deg:Math.atan2(l,c)/Q})};for(let t of e.links)i(t.owner,t.sleeveCentre[0],t.sleeveCentre[1]);for(let n of(t=e.orphanSleeves)==null?[]:t)i(n.owner,n.pos[0],n.pos[1]);return Ig.set(e,n),n}var Rg=.54,zg=.66;function Bg(e,t,n,r){let i=1,a=null,o=``;for(let s=0;s<e.bars.length;s++){if(t.barAlive[s]===0)continue;let c=e.bars[s],l=Mg(c,t.barSlide[s],t.barOffX[s],t.barOffY[s],n,r)/Pg(c);l*.92<i&&(i=l*.92,a=`bar`,o=c.id)}for(let s=0;s<e.rings.length;s++){if(t.ringAlive[s]===0)continue;let c=e.rings[s],l=kg(c,t.ringAngle[s],n,r)/Ng(c);l<i&&(i=l,a=`ring`,o=c.id)}let s=i<=zg?[]:Lg(e);for(let c=0;c<s.length;c++){let l=s[c];if(t.ringAlive[l.ring]===0)continue;let u=e.rings[l.ring],d=(l.deg+t.ringAngle[l.ring])*Q,f=Math.cos(d),p=Math.sin(d),m=u.centre[0]+l.r1*f,h=u.centre[1]+l.r1*p,g=Og(n,r,u.centre[0]+l.r0*f,u.centre[1]+l.r0*p,m,h)/Dg,_=Math.hypot(n-m,r-h)/Rg,v=Math.min(g,_);v<i&&(i=v,a=`ring`,o=u.id)}return a===null?null:{kind:a,id:o}}var Vg=-.69,Hg={spacing:1.6,scale:.6,speed:.15},Ug=80,Wg=3,Gg=`#D0C0B4`,Kg={x:0,z:.15},qg={z:.22,soft:1.6},Jg=22,Yg=.46,Xg=class{constructor(e={}){var t,n;this.root=new Ra,this.orthoCamera=new Tc(-1,1,1,-1,.1,200),this.perspectiveCamera=new Ma(30,1,.1,200),this.camera=this.orthoCamera,this.board=null,this.settings=null,this.rings=[],this.bars=[],this.keyAnims=[],this.ringById=new Map,this.barById=new Map,this.pose=null,this.mats=null,this.fx=null,this.ps=null,this.celebration=null,this.smoothing=!1,this.contactBuf=[0,0,0,0,0,0],this.animator=null,this.frame={centreX:0,centreY:0,halfHeight:10},this.bounds={minX:-1,maxX:1,minY:-1,maxY:1},this.aspect=9/16,this.sleeveGeo=null,this.sleeveUsed=!1,this.geometries=[],this.counterTextures=new Map,this.ground=null,this.bgTex=null,this.bgUrl=``,this.glowTex=null,this.glowReal=!1,this.sparkleTex=null,this.fxRoot=null,this.animClock=0,this.tmpA=new H,this.tmpB=new H,this.lvl=[0,0],this.meshes=(t=e.meshes)==null?null:t,this.root.name=`RingFeverBoard`,(n=this.meshes)==null||n.onLoaded(()=>this.refreshDecor())}endCelebration(){var e;(e=this.celebration)==null||e.stop()}build(e,t){var n,r,i,a,o,s;this.dispose(),this.sleeveUsed=this.sleeveTemplate()!==null,this.board=e,this.settings=t,this.bounds=pp(e);let c=this.mats=new um(t),l=(n=(r=this.meshes)==null?void 0:r.getTexture(`tex/matcap_gold`))==null?null:n;l&&c.setGoldMatcap(l);let u=(i=(a=this.meshes)==null?void 0:a.getTexture(`tex/matcap_metal`))==null?null:i;u&&c.setMetalMatcap(u),this.glowTex=c.ownTexture((o=Rp())==null?new vr:o),this.sparkleTex=c.ownTexture((s=zp())==null?new vr:s);let d=this.fx=new yh(c,this.glowTex,this.sparkleTex,0);this.fxRoot=d.root,this.ps=new Zh(e=>this.fxTexture(e),this.glowTex,1),this.ps.addPrefabs(Tg);let f=new bg(e=>this.fxTexture(e),this.glowTex);this.root.add(f.group),this.celebration=new ng(f),this.smoothing=!1,this.pose=Fg(e),this.addLights(),this.buildGround(t);let p=new Ra;p.name=`shadows`,this.root.add(p);let m=new Ra;m.name=`rings`,this.root.add(m);let h=new Ra;h.name=`bars`,this.root.add(h);for(let t=0;t<e.rings.length;t++)this.buildRing(t,m,p);for(let t=0;t<e.bars.length;t++)this.buildBar(t,h,p);this.buildOrphanSleeves(),this.root.add(d.root),this.root.add(this.ps.root);for(let e=0;e<4;e++)this.keyAnims.push({active:!1,t:0,keyRing:null,lockRing:null,fromX:0,fromZ:0,toX:0,toZ:0,openedFx:!1,phase:0,flyFromX:0,flyFromZ:0});return this.animator=new Hm({rings:this.rings,bars:this.bars,ringById:this.ringById,barById:this.barById,keyAnims:this.keyAnims,fx:d,ps:this.ps,mats:c,fxRoot:d.root,counterTexture:e=>this.counterTexture(e),ensureOutline:e=>this.ensureOutline(e),glowTint:e=>c.tint(e)}),this.applyCamera(t.camera,e),this.root}addLights(){let e=new Oc(16777215,Mp),t=new Dc(16777215,Np);t.position.set(-9,20,-9),t.target.position.set(0,0,0),this.root.add(e,t,t.target)}buildGround(t){var n,r,i,a,o;let s=oh();this.geometries.push(s);let c=t.backgroundStyle===`linen`?(n=(r=this.meshes)==null?void 0:r.getTexture(e.texLinen))==null?null:n:null,l=new Gi({color:(i=(a=this.mats)==null?void 0:a.tint(t.backgroundColor))==null?t.backgroundColor:i});c&&this.applyLinen(l,c),(o=this.mats)==null||o.own(l);let u=this.backgroundTexture(t.backgroundImage);u&&(l.map=u,l.color.set(t.grayscale?13421772:16777215));let d=new J(s,l);d.scale.set(Ug,1,Ug),d.position.y=Vg,d.name=`ground`,this.root.add(d),this.ground=d}backgroundTexture(e){var t;if(!e||typeof document>`u`)return null;if(this.bgTex&&this.bgUrl===e)return this.bgTex;(t=this.bgTex)==null||t.dispose(),this.bgUrl=e;let n=new fc().load(e,()=>this.fitBackground(),void 0,()=>console.warn(`[background] could not load the Background Image '${e}': showing the colour / style`));return n.colorSpace=hn,this.bgTex=n,n}fitBackground(){let e=this.ground,t=this.bgTex;if(!e||!t||e.material.map!==t)return;let n=this.levelPointFromNdc(-1,-1),r=n[0],i=n[1],a=this.levelPointFromNdc(1,1),o=Math.abs(a[0]-r),s=Math.abs(a[1]-i);if(!(o>0)||!(s>0))return;e.position.set((r+a[0])/2,Vg,-(i+a[1])/2),e.scale.set(o*1.02,1,s*1.02);let c=t.image,l=c&&c.width&&c.height?c.width/c.height:o/s,u=o/s;t.wrapS=t.wrapT=Xe,u>l?(t.repeat.set(1,l/u),t.offset.set(0,(1-l/u)/2)):(t.repeat.set(u/l,1),t.offset.set((1-u/l)/2,0)),t.needsUpdate=!0}applyLinen(e,t){var n;t.wrapS=t.wrapT=Ye,t.repeat.set(Ug/Wg,Ug/Wg),t.anisotropy=4,e.map=t;let r=(n=this.mats)==null?void 0:n.settings;!r||r.backgroundColor.toUpperCase()===Gg?e.color.set(r!=null&&r.grayscale?13421772:16777215):e.color.copy(this.mats.ratioTint(r.backgroundColor,Gg))}geometry(e){return this.geometries.push(e),e}buildRing(e,t,n){var r;let i=this.board,a=this.mats,o=i.rings[e],s=new Ra;s.name=`ring:${o.id}`,s.position.set(o.centre[0],0,-o.centre[1]);let c=new Ra;s.add(c),t.add(s);let l=new J(this.geometry(Gm(o)),a.ringMaterial(o.colourName));l.visible=o.iceCount<=0,c.add(l);let u=new Ra;u.position.set(o.centre[0]+Kg.x,-.6699999999999999,-o.centre[1]+this.shadowZ),n.add(u);let d=new J(this.geometry(Gm(o,{thicknessScale:1.08,radialSegments:8})),a.shadow),f=new J(this.geometry(Gm(o,{thicknessScale:((r=this.settings)==null?void 0:r.backgroundStyle)===`linen`?qg.soft:1.15,radialSegments:8})),a.shadowSoft);d.scale.y=f.scale.y=.001,f.position.y=-.005,u.add(f,d);let p={def:o,index:e,root:s,rotor:c,shadowRotor:u,body:l,outline:null,outlineLeft:0,links:[],counter:null,counterMaterial:null,shell:null,punchT:-1,held:!1,key:null,lock:null,carrot:null,carrotDetached:!1,keyDetached:!1,lockDetached:!1,popCombo:0,carrotT:-1,carrotFromX:0,carrotFromZ:0,angle:0,modelAngle:0,angleVel:{v:0},feel:new Th,blockReason:``,popped:!1,popQueued:!1,popDelay:0,iceShown:o.iceCount,iceAmbient:[],pokeT:-1,shakeT:NaN,introT:NaN,carrotIntroT:NaN,swing:0,swingVel:0,pivotX:0,pivotZ:0,pivotVx:0,pivotInit:!1,idleT:0};for(let e=0;e<i.links.length;e++){let t=i.links[e];t.owner===o.id&&p.links.push(this.buildLink(p,t,u))}if(o.iceCount>0){let e=new J(this.geometry(Gm(o,{thicknessScale:1.45,radiusScale:1.005})),a.ice);e.renderOrder=2,c.add(e),p.shell=e;let t=a.own(new Gi({transparent:!0,depthWrite:!1,map:this.counterTexture(o.iceCount)})),n=new J(this.geometry(oh()),t);n.scale.set(1.2,1,1.2),n.position.y=.45,n.renderOrder=5,s.add(n),p.counter=n,p.counterMaterial=t,p.iceAmbient=this.startIceAmbient(o)}this.rings.push(p),this.ringById.set(o.id,p),this.fillDecor(p)}buildLink(e,t,n){let r=this.mats,i=e.def,a=new Ra;a.rotation.y=t.sleeveAngleOnOwnerDeg*Q;let o=t.iceSleeve?r.iceSleeve:r.ringMaterial(i.colourName),s=t.iceSleeve?r.cloneToon(o):r.cloneTube(o),c=nh(i,t.stemLength),l=new J(this.geometry(c.geometry),s);l.position.x=c.centreX;let u=this.geometry(th(t.iceSleeve?Yg*1.15:Yg)),d=new J(u,s);d.position.x=i.radius+t.stemLength,d.rotation.y=Zg(t.angleOnHeldDeg,t.sleeveAngleOnOwnerDeg)*Q,d.renderOrder=t.iceSleeve?3:0,t.iceSleeve&&d.scale.set(1.2,1,1.2),a.add(l,d),e.rotor.add(a);let f=new Ra;f.rotation.y=a.rotation.y;let p=new J(l.geometry,this.mats.shadow);p.position.copy(l.position),p.rotation.copy(l.rotation);let m=new J(u,this.mats.shadow);return m.position.copy(d.position),m.rotation.copy(d.rotation),p.scale.y=m.scale.y=.001,f.add(p,m),n.add(f),{def:t,group:a,stem:l,sleeve:d,material:s,flashT:-1}}buildBar(e,t,n){let r=this.board,i=this.mats,a=r.bars[e],o=new Ra;o.name=`bar:${a.id}`,o.position.set(a.origin[0],0,-a.origin[1]),o.rotation.y=a.axisDeg*Q;let s=this.geometry(qm(a)),c=new J(s,i.pencilMaterial(a.colourName));c.position.y=.02;let l=i.cloneMetal(i.metal),u=new J(this.geometry(Qm(a,this.sleeveTemplate())),l);u.position.y=.04,o.add(c,u),t.add(o);let d=new Ra;d.position.set(a.origin[0]+Kg.x,-.6699999999999999,-a.origin[1]+this.shadowZ),d.rotation.y=o.rotation.y;let f=new J(s,i.shadow),p=new J(u.geometry,i.shadow);f.scale.y=p.scale.y=.001,d.add(f,p),n.add(d);let m={def:a,index:e,group:o,shadow:d,rod:c,collar:u,collarMaterial:l,collarShadow:p,rodOutline:null,collarOutline:null,clampOwner:a.clampOwner?r.rings.findIndex(e=>e.id===a.clampOwner):-1,fly:0,flyT:0,slide:0,visSlide:0,slideVel:{v:0},feel:new Th,blockReason:``,introT:NaN,flashT:-1};this.bars.push(m),this.barById.set(a.id,m)}buildOrphanSleeves(){let e=this.board.orphanSleeves;if(e)for(let t=0;t<e.length;t++){let n=e[t],r=this.ringById.get(n.owner);if(!r)continue;let i=n.pos[0]-r.def.centre[0],a=n.pos[1]-r.def.centre[1],o=Math.sqrt(i*i+a*a),s={id:`orphan${t}`,owner:n.owner,held:``,angleOnHeldDeg:Math.atan2(a,i)/Q+180,sleeveAngleOnOwnerDeg:Math.atan2(a,i)/Q,sleeveCentre:n.pos,stemLength:Math.max(.2,o-r.def.radius),iceSleeve:!1};r.links.push(this.buildLink(r,s,r.shadowRotor))}}fillDecor(e){let t=this.mats,n=e.def,r=e=>{e&&(e.group.removeFromParent(),Dm(e))};if(n.key||e.key){let i=e.keyDetached;if(r(e.key),e.key=null,n.key&&!i){let r=wm(n.key.length,t,this.meshes);r.group.position.set(n.key.localPos[0],fm,-n.key.localPos[1]),r.group.rotation.y=0,Em(r,t),e.rotor.add(r.group),e.key=r}}if((n.lock||e.lock)&&(r(e.lock),e.lock=null,n.lock)){let r=Cm(n.lock.height,t,this.meshes);r.group.position.set(n.lock.localPos[0],.12,-n.lock.localPos[1]),r.group.rotation.y=0,Em(r,t),e.rotor.add(r.group),e.lock=r}if(n.carrot){let n=e.carrotDetached;if(r(e.carrot),e.carrot=null,!n){let n=Tm(t,this.meshes);n.group.position.y=.3,n.group.rotation.y=0,Em(n,t),e.root.add(n.group),e.carrot=n}}}sleeveTemplate(){var t,n;if(this.sleeveGeo)return this.sleeveGeo;let r=(t=(n=this.meshes)==null?void 0:n.get(e.meshMetalSleeve))==null?null:t;return this.sleeveGeo=r?Zm(r):null,this.sleeveGeo}refreshCollars(){if(!this.sleeveUsed&&this.sleeveTemplate()){this.sleeveUsed=!0;for(let e=0;e<this.bars.length;e++){let t=this.bars[e],n=this.geometry(Qm(t.def,this.sleeveGeo));t.collar.geometry=n,t.collarShadow.geometry=n,t.collarOutline&&(t.collarOutline.geometry=this.geometry(Qm({...t.def,thickness:t.def.thickness+xp.outlineWidth},this.sleeveGeo)))}}}refreshDecor(){var t,n,r,i,a,o;let s=(t=(n=this.meshes)==null?void 0:n.getTexture(`tex/matcap_gold`))==null?null:t;s&&((r=this.mats)==null||r.setGoldMatcap(s));let c=(i=(a=this.meshes)==null?void 0:a.getTexture(`tex/matcap_metal`))==null?null:i;if(c&&((o=this.mats)==null||o.setMetalMatcap(c)),this.board&&this.settings){this.refreshCollars();for(let e=0;e<this.rings.length;e++)this.fillDecor(this.rings[e]);if(this.ground&&this.settings.backgroundStyle===`linen`&&!this.settings.backgroundImage){var l,u;let t=(l=(u=this.meshes)==null?void 0:u.getTexture(e.texLinen))==null?null:l,n=this.ground.material;t&&n.map!==t&&(this.applyLinen(n,t),n.needsUpdate=!0)}}}counterTexture(e){let t=this.counterTextures.get(e);return t===void 0&&(t=Gp(e),this.counterTextures.set(e,t)),t}ensureOutline(e){if(!e.outline){let t=new J(this.geometry(Gm(e.def,{thicknessScale:(e.def.thickness+xp.outlineWidth)/e.def.thickness})),this.mats.own(this.mats.mint.clone()));t.renderOrder=1;for(let n of e.links)t.add(this.linkOutline(n,t.material));t.visible=!1,e.rotor.add(t),e.outline=t}return e.outline}applyCamera(e,t){this.bounds=pp(t);let n=e.autoFit;if(n)this.frame=hp(this.bounds,this.aspect,0);else{let n=e.orthographic&&e.size>0?e.size:t.cameraOrthoSize;this.frame={centreX:e.position[0],centreY:-e.position[2],halfHeight:n}}(this.frame.halfHeight<=0||!isFinite(this.frame.halfHeight))&&(this.frame.halfHeight=t.cameraOrthoSize);let r=e.rotationDeg;if(e.orthographic){this.camera=this.orthoCamera;let t=e.position[1]>0?e.position[1]:Jg;this.orthoCamera.position.set(n?this.frame.centreX:e.position[0],t,n?-this.frame.centreY:e.position[2])}else{this.camera=this.perspectiveCamera;let t=e.size>0?e.size:30;this.perspectiveCamera.fov=t;let r=this.frame.halfHeight/Math.tan(t*Q/2),i=e.position[1],a=i>0&&(!n||i!==Jg)?i:r;this.perspectiveCamera.position.set(n?this.frame.centreX:e.position[0],a,n?-this.frame.centreY:e.position[2])}this.camera.rotation.set(r[0]*Q,r[1]*Q,r[2]*Q,`YXZ`),this.projection()}resize(e){e>0&&(this.aspect=e,this.board&&this.settings?this.applyCamera(this.settings.camera,this.board):this.projection())}get currentFrame(){return this.frame}projection(){let e=this.frame.halfHeight,t=this.orthoCamera;if(t.left=-e*this.aspect,t.right=e*this.aspect,t.top=e,t.bottom=-e,t.updateProjectionMatrix(),this.perspectiveCamera.aspect=this.aspect,this.perspectiveCamera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.fitBackground(),this.fx){let e=this.levelPointFromNdc(-1,-1)[1],t=this.levelPointFromNdc(1,-1)[1];this.fx.setFallOutZ(-Math.min(e,t))}}levelPointFromNdc(e,t){let n=this.camera;if(n.updateMatrixWorld(),n===this.orthoCamera&&Math.abs(n.rotation.x+Math.PI/2)<1e-4&&Math.abs(n.rotation.y)<1e-4&&Math.abs(n.rotation.z)<1e-4){let n=this.orthoCamera;return this.lvl[0]=n.position.x+e*((n.right-n.left)/2),this.lvl[1]=-n.position.z+t*((n.top-n.bottom)/2),this.lvl}let r=this.tmpA.set(e,t,-1).unproject(n),i=this.tmpB.set(e,t,1).unproject(n),a=i.y-r.y,o=Math.abs(a)>1e-9?-r.y/a:0;return this.lvl[0]=r.x+(i.x-r.x)*o,this.lvl[1]=-(r.z+(i.z-r.z)*o),this.lvl}pickPiece(e,t){if(!this.board||!this.pose)return null;let n=this.levelPointFromNdc(e,t);return Bg(this.board,this.pose,n[0],n[1])}levelToNdc(e,t){let n=this.camera;n.updateMatrixWorld();let r=this.tmpA.set(e,0,-t).project(n);return[r.x,r.y]}grabPoint(e,t){let n=this.board,r=this.pose;if(!n||!r)return null;let i=null,a=-1/0,o=(o,s,c)=>{if(c<=a)return;let l=this.levelToNdc(o,s);if(Math.abs(l[0])>.94||Math.abs(l[1])>.94)return;let u=Bg(n,r,o,s);u&&u.kind===e&&u.id===t&&(a=c,i=[o,s])};if(e===`ring`){let e=n.rings.findIndex(e=>e.id===t);if(e<0||r.ringAlive[e]===0)return null;let i=n.rings[e],a=up(i);for(let t=0;t<=a.sweepDeg;t+=3){let n=(a.startDeg+r.ringAngle[e]+t)*Q;o(i.centre[0]+i.radius*Math.cos(n),i.centre[1]+i.radius*Math.sin(n),Math.min(t,a.sweepDeg-t))}}else{let e=n.bars.findIndex(e=>e.id===t);if(e<0||r.barAlive[e]===0)return null;let i=n.bars[e],a=dp(i),s=i.pullDirDeg*Q,c=Math.cos(s)*r.barSlide[e]+r.barOffX[e],l=Math.sin(s)*r.barSlide[e]+r.barOffY[e],u=[0,0],d=[0,0];for(let e=0;e+1<a.length;e++){fp(i,a[e][0],a[e][1],u),fp(i,a[e+1][0],a[e+1][1],d);for(let e=0;e<=1.0001;e+=.05)o(u[0]+(d[0]-u[0])*e+c,u[1]+(d[1]-u[1])*e+l,-Math.abs(e-.5))}}return i}framePoint(e,t){return gp(this.frame,this.aspect,e,t,[0,0])}sync(e){let t=this.pose,n=this.mats;if(t&&n){for(let i=0;i<this.rings.length;i++){let a=this.rings[i],o=e.ring(a.def.id);if(a.modelAngle=o.angleDeg,t.ringAngle[i]=o.angleDeg,this.smoothing||(a.angle=o.angleDeg,a.angleVel.v=0),this.applyRing(a),o.popped)t.ringAlive[i]=0,!a.popped&&!a.popQueued&&(a.popped=!0,a.root.visible=!1,a.shadowRotor.visible=!1);else if(a.counterMaterial&&o.iceLeft!==a.iceShown){if(a.iceShown=o.iceLeft,o.iceLeft>0)a.counterMaterial.map=this.counterTexture(o.iceLeft);else{var r;(r=this.ps)==null||r.stopEmitters(a.iceAmbient),a.iceAmbient=[],a.shell&&(a.shell.visible=!1),a.counter&&(a.counter.visible=!1),Vm(a,n)}a.counterMaterial.needsUpdate=!0}}for(let n=0;n<this.bars.length;n++){let r=this.bars[n],i=e.bar(r.def.id);r.slide=i.slide,this.smoothing||(r.visSlide=i.slide,r.slideVel.v=0),i.popped?r.fly===0&&(r.group.visible=!1,r.shadow.visible=!1,t.barAlive[n]=0):(t.barSlide[n]=i.slide,this.placeBar(r,r.visSlide+r.feel.off*Dh))}}}applyRing(e){let t=(e.angle+e.feel.off)*Q;e.rotor.rotation.y=t,e.shadowRotor.rotation.y=t,e.key&&!e.keyDetached&&(e.key.group.rotation.y=-t+e.swing),e.lock&&!e.lockDetached&&(e.lock.group.rotation.y=-t)}placeBar(e,t){let n=e.def,r=this.pose,i=n.origin[0],a=n.origin[1],o=n.axisDeg,s=n.pullDirDeg;if(e.clampOwner>=0){let t=this.rings[e.clampOwner],c=t.angle*Q,l=Math.cos(c),u=Math.sin(c),d=n.origin[0]-t.def.centre[0],f=n.origin[1]-t.def.centre[1];i=t.def.centre[0]+d*l-f*u,a=t.def.centre[1]+d*u+f*l,o+=t.angle,s+=t.angle,r.barOffX[e.index]=i-n.origin[0],r.barOffY[e.index]=a-n.origin[1]}let c=s*Q,l=i+Math.cos(c)*t,u=a+Math.sin(c)*t;e.group.position.set(l,0,-u),e.group.rotation.y=o*Q,e.collar.position.x=-t,e.collarOutline&&(e.collarOutline.position.x=-t),e.collarShadow.position.x=-t,e.shadow.position.set(l+Kg.x,-.6699999999999999,-u+this.shadowZ),e.shadow.rotation.y=e.group.rotation.y}setHeld(e,t){for(let n=0;n<this.rings.length;n++){let r=this.rings[n];if(r.held=e===`ring`&&r.def.id===t,r.held){let e=this.ensureOutline(r);e.visible=!0,e.material.opacity=1,r.outlineLeft=0}else r.outline&&r.outlineLeft<=0&&(r.outline.visible=!1)}for(let n=0;n<this.bars.length;n++){let r=this.bars[n],i=e===`bar`&&r.def.id===t&&r.fly===0;i&&this.ensureBarOutline(r),r.rodOutline&&(r.rodOutline.visible=i),r.collarOutline&&(r.collarOutline.visible=i)}}startIceAmbient(e){let t=this.ps;if(!t)return[];let n=e.closed?Xp.lobes:Math.max(3,Math.round(2*Math.PI*e.radius/Hg.spacing)),r=[];for(let i=0;i<n;i++){let a=i/n*Math.PI*2+(e.closed?Xp.phase*Math.PI*2:.4),o=e.centre[0]+Math.cos(a)*e.radius,s=e.centre[1]+Math.sin(a)*e.radius;r.push(...t.playLoop(`IceAmbient`,o,-s,Hg.scale,Hg.speed))}return r}linkOutline(e,t){let n=xp.outlineWidth,r=new Ra;r.rotation.y=e.group.rotation.y;let i=new J(e.stem.geometry,t);i.position.copy(e.stem.position),i.rotation.copy(e.stem.rotation);let a=(eh/2+n)/(eh/2);i.scale.set(1,a,a),i.renderOrder=1;let o=new J(e.sleeve.geometry,t);o.position.copy(e.sleeve.position),o.rotation.copy(e.sleeve.rotation);let s=e.sleeve.geometry;s.boundingBox||s.computeBoundingBox();let c=s.boundingBox.getSize(new H),l=e=>e>0?(e+2*n)/e:1;return o.scale.set(e.sleeve.scale.x*l(c.x),e.sleeve.scale.y*l(c.y),e.sleeve.scale.z*l(c.z)),o.renderOrder=1,r.add(i,o),r}ensureBarOutline(e){if(e.rodOutline)return;let t=this.mats,n=e.def,r={...n,thickness:n.thickness+xp.outlineWidth},i=t.own(t.mint.clone()),a=new J(this.geometry(qm(r)),i);a.position.y=e.rod.position.y-.01,a.renderOrder=1;let o=new J(this.geometry(Qm({...n,thickness:n.thickness+xp.outlineWidth},this.sleeveTemplate())),i);o.position.y=e.collar.position.y-.01,o.position.x=e.collar.position.x,o.renderOrder=1,e.group.add(a,o),e.rodOutline=a,e.collarOutline=o}placeBarAt(e,t){this.placeBar(e,t)}onEvent(e){var t,n;e.type===`won`&&((t=this.celebration)==null||t.start()),(n=this.animator)==null||n.handle(e,(e,t)=>this.placeBar(e,t))}fxTexture(e){var t,n;if(e===`glow`){var r,i;let e=(r=(i=this.meshes)==null?void 0:i.getTexture(`tex/fx_glow`))==null?null:r;if(e&&!this.glowReal){var a;this.glowReal=!0,(a=this.fx)==null||a.setGlowMap(e)}return e==null?this.glowTex:e}return((t=(n=this.meshes)==null?void 0:n.getTexture(`tex/fx_${e}`))==null?null:t)||(e===`sparkle`?this.sparkleTex:null)}pushBlocked(e,t,n){let r=e===`ring`?this.ringById.get(t):this.barById.get(t);if(!r||!this.animator||e===`ring`&&r.popped)return null;let i=e===`ring`?r.modelAngle:r.slide/Dh;return r.feel.hit(i,Math.sign(n))===0?null:this.bumpEffects(e,r)}releasePush(e,t){let n=e===`ring`?this.ringById.get(t):this.barById.get(t);n==null||n.feel.release()}touchBlocked(e,t,n){let r=e===`ring`?this.ringById.get(t):this.barById.get(t);return!r||!this.animator?null:(r.blockReason=n,r.feel.press(),this.bumpEffects(e,r))}bumpEffects(e,t){let n=this.pose,r=this.board;if(!n||!r||!this.animator)return null;let i=0,a=this.contactBuf;if(e===`ring`){let e=t;e.blockReason===`ownsSleeve`?i=this.sleeveContacts(e,a):e.blockReason===`contact`?i=this.animator.contactOf(e.def.id,a):(e.blockReason===`bar`||e.blockReason===``)&&(i=jh(r,n,e.index,a))}else(t.blockReason===`bar`||t.blockReason===``)&&(i=Mh(r,n,t.index,a));return this.animator.bump(e,t,a,i)}sleeveContacts(e,t){let n=e.def.centre,r=e.modelAngle*Q,i=Math.cos(r),a=Math.sin(r),o=0;for(let r=0;r<e.links.length&&o<3;r++){let s=e.links[r].def,c=this.ringById.get(s.held);if(!c||c.popped)continue;let l=s.sleeveCentre[0]-n[0],u=s.sleeveCentre[1]-n[1];t[o*2]=n[0]+l*i-u*a,t[o*2+1]=n[1]+l*a+u*i,o++}return o}playIntro(){if(!this.board||!bp.introEnabled)return;let e=Math.max(1,this.frame.halfHeight*2),t=-1/0;for(let e=0;e<this.rings.length;e++)t=Math.max(t,this.rings[e].def.centre[1]);for(let e=0;e<this.bars.length;e++)t=Math.max(t,this.bars[e].def.origin[1]);let n=0,r=n=>bp.introStartDelay+bp.introStaggerPerScreen*(t-n)/e;for(let e=0;e<this.rings.length;e++){let t=this.rings[e],i=r(t.def.centre[1]);t.introT=-i,n=Math.max(n,i+bp.introPieceDuration),t.root.scale.setScalar(1e-4),t.shadowRotor.scale.setScalar(1e-4)}for(let e=0;e<this.bars.length;e++){let t=this.bars[e],i=r(t.def.origin[1]);t.introT=-i,n=Math.max(n,i+bp.introPieceDuration),t.group.scale.setScalar(1e-4),t.shadow.scale.setScalar(1e-4)}for(let e=0;e<this.rings.length;e++){let t=this.rings[e];t.carrot&&(t.carrotIntroT=-(n+bp.introCarrotGap),t.carrot.group.scale.setScalar(1e-4))}}update(e){var t,n,r,i;this.smoothing=!0,this.mats&&(this.mats.iceTime.value+=e);for(let t=0;t<this.rings.length;t++){let n=this.rings[t];n.popped||n.popQueued||(n.angle=bh(n.angle,n.modelAngle,n.angleVel,bp.smoothTime,e),n.feel.update(e),this.applyRing(n))}for(let t=0;t<this.bars.length;t++){let n=this.bars[t];n.fly===0&&(n.visSlide=bh(n.visSlide,n.slide,n.slideVel,bp.smoothTime,e),n.feel.update(e),n.group.visible&&this.placeBar(n,n.visSlide+n.feel.off*Dh))}(t=this.animator)==null||t.update(e,(e,t)=>this.placeBar(e,t)),(n=this.fx)==null||n.update(e),(r=this.celebration)==null||r.update(e,this.camera),(i=this.ps)==null||i.update(e),this.activeEffects>0&&(this.animClock+=e)}animSample(){return this.activeEffects>0?this.animClock:null}get shadowZ(){var e;return((e=this.settings)==null?void 0:e.backgroundStyle)===`linen`?qg.z:Kg.z}get activeEffects(){var e,t,n,r;return((e=(t=this.fx)==null?void 0:t.activeCount)==null?0:e)+((n=(r=this.ps)==null?void 0:r.activeCount)==null?0:n)}dispose(){var e,t,n,r,i;(e=this.fx)==null||e.dispose(),this.fx=null,(t=this.ps)==null||t.dispose(),this.ps=null,(n=this.celebration)==null||n.dispose(),this.celebration=null,(r=this.animator)==null||r.dispose(),this.animator=null;for(let e=0;e<this.geometries.length;e++)this.geometries[e].dispose();this.geometries.length=0,(i=this.mats)==null||i.dispose(),this.mats=null,this.counterTextures.forEach(e=>e==null?void 0:e.dispose()),this.counterTextures.clear();for(let e=this.root.children.length-1;e>=0;e--)this.root.remove(this.root.children[e]);this.rings=[],this.bars=[],this.keyAnims.length=0,this.ringById.clear(),this.barById.clear(),this.ground=null,this.pose=null}};function Zg(e,t){return((e+180-t+180)%360+360)%360-180}var Qg={1:1,2:1.122,3:1.26,4:1.498},$g=[e.sfxPop,e.sfxPopAlt1,e.sfxPopAlt2];function e_(e){return e<=1?1:e>=4?4:e}function t_(t,n=Math.random){switch(t.type){case`ringPopped`:case`barPopped`:{let r=[{id:$g[Math.min($g.length-1,Math.floor(n()*$g.length))]}];return t.combo>0&&r.push({id:e.sfxCombo,pitch:Qg[e_(t.combo)]}),r}case`ringBlocked`:case`barBlocked`:return[];case`iceBroken`:return[{id:e.sfxIceBreak}];case`carrotCollected`:case`keyUnlocked`:return[{id:e.sfxCollect}];case`won`:return[{id:e.sfxWin}];case`lost`:return[{id:e.sfxFail}];default:return[]}}function n_(t,n=Math.random){return t===`ice`?{id:e.sfxIceHit}:t===`metal`||t===`lock`?{id:e.sfxMetalHit,pitch:n()<.5?1:.92}:null}var r_=.35,i_=class{constructor(){this.step=0,this.lastS=-1/0}next(e,t,n){return this.step=e-this.lastS<=t?Math.min(4,this.step+1):1,this.lastS=e,n>this.step&&(this.step=n),this.step}reset(){this.step=0,this.lastS=-1/0}},a_=`sfx/fireworks`,o_=`sfx/confetti`,s_=.5,c_=180/Math.PI,l_=Math.PI/180,u_=.3;function d_(e,t){return(((t-e)*c_+180)%360+360)%360-180}function f_(e,t,n,r,i){return(e-n)*Math.cos(i*l_)+(t-r)*Math.sin(i*l_)}function p_(e,t,n){if(t.kind===`rotate`){let r=e.rings.find(e=>e.id===t.id);if(!r)return null;let i=n[0]-r.centre[0],a=n[1]-r.centre[1],o=Math.hypot(i,a),s=Math.atan2(a,i),c=Math.max(2,Math.ceil(Math.abs(t.deltaDeg)/5)),l=[];for(let e=0;e<=c;e++){let n=s+t.deltaDeg*l_*e/c;l.push([r.centre[0]+o*Math.cos(n),r.centre[1]+o*Math.sin(n)])}return l}let r=e.bars.find(e=>e.id===t.id);if(!r)return null;let i=Math.cos(r.pullDirDeg*l_),a=Math.sin(r.pullDirDeg*l_),o=t.delta+Math.sign(t.delta||1)*u_,s=Math.max(2,Math.ceil(Math.abs(o)/.5)),c=[];for(let e=0;e<=s;e++)c.push([n[0]+i*o*e/s,n[1]+a*o*e/s]);return c}var m_=.8,h_=.7,g_=1/30,__=.4,v_=class{constructor(e){var t,n,r;this.d=e,this.drag=null,this.taps=0,this.elapsedS=0,this.feedback=new i_,this.ctaCalls=0,this.reported=!1,this.started=!1,this.halted=!1,this.pendingCard=null,this.fireworksSfxS=-1,this.idleS=0,this.ticks=new Eh,this.boardOverride=null,this.sig={tuning:``,visual:``},this.offSettings=null,this.idleHintS=(t=e.idleHintS)==null?4:t,this.log=(n=e.log)==null?(e=>console.log(e)):n,this.random=(r=e.random)==null?Math.random:r}start(){var e;(e=this.offSettings)==null||e.call(this),this.offSettings=this.d.settings.onChange(e=>this.onSettingsChanged(e)),this.restart()}dispose(){var e;(e=this.offSettings)==null||e.call(this),this.offSettings=null,this.d.hand.stop()}restart(){var e,t;let n=this.d.settings,r={...n.getTuning()};this.boardOverride&&(r.board=this.boardOverride),this.model=this.d.createModel(this.levelsFor(r.board),r),this.drag=null,this.taps=0,this.elapsedS=0,this.feedback.reset(),this.ctaCalls=0,this.reported=!1,this.started=!1,this.halted=!1,this.pendingCard=null,this.fireworksSfxS=-1,this.idleS=0,this.ticks.reset(),this.d.redirectPolicy.reset(),this.d.redirectPolicy.setConfig(n.getRedirectConfig()),this.d.endCard.destroy(),this.d.outOfTime.hide(),this.d.hand.stop(),this.d.view.build(this.model.board,n.getVisual()),this.d.view.sync(this.model),(e=(t=this.d.view).playIntro)==null||e.call(t),this.applyUi(),this.captureSignatures(),this.d.hud.setTime(this.model.timeLeftS),n.getUiFlags().tutorialHand&&this.showHint()}levelsFor(e){var t;let n=this.d.levels.boards,r=(t=n[e])==null?{...Object.values(n)[0],board:e}:t,i=this.d.settings.resolveBoard?this.d.settings.resolveBoard(e,r):r;return n[e]===i?this.d.levels:{...this.d.levels,boards:{...n,[e]:i}}}setBoard(e){this.boardOverride=e,this.restart()}get outcome(){return this.model.outcome}get progress(){return this.model.progress}get timeLeftS(){return this.model.timeLeftS}get correctMoves(){return this.model.correctMoves}get boardKey(){return this.model.board.board}get tapCount(){return this.taps}get ctaCount(){return this.ctaCalls}get handRunning(){return this.d.hand.running}get dragging(){return this.drag!==null}get effectHeld(){return this.d.view.activeEffects}animSample(){return this.d.view.animSample()}step(e){this.halted||(this.started&&this.model.outcome===`playing`&&(this.model.tick(e),this.elapsedS+=e),this.pump())}frame(e,t=e){if(this.d.view.sync(this.model),this.d.view.update(e),this.fireworksSfxS>=0&&(this.fireworksSfxS-=t,this.fireworksSfxS<0&&this.d.audio.play(a_)),this.pendingCard&&(this.pendingCard.leftS-=t,this.pendingCard.leftS<=0)){let e=this.pendingCard;this.pendingCard=null,this.showCard(e.outcome)}!this.halted&&this.model.outcome===`playing`&&!this.drag&&this.d.settings.getUiFlags().tutorialHand&&(this.idleS+=t,this.idleS>=this.idleHintS&&!this.d.hand.running&&this.showHint())}onResize(){this.d.hand.running&&this.showHint()}onPointerDown(e,t){if(this.taps+=1,this.idleS=0,this.d.hand.stop(),this.halted||this.model.outcome!==`playing`)return;this.started=!0;let[n,r]=this.toNdc(e,t),i=this.d.view.pickPiece(n,r);if(i){var a,o;(a=(o=this.d.view).setHeld)==null||a.call(o,i.kind,i.id),this.ticks.reset(),this.touchRefused(i.kind,i.id);let e=this.d.view.levelPointFromNdc(n,r);if(i.kind===`ring`){let t=this.model.board.rings.find(e=>e.id===i.id);t&&(this.drag={kind:`ring`,id:i.id,cx:t.centre[0],cy:t.centre[1],last:Math.atan2(e[1]-t.centre[1],e[0]-t.centre[0])})}else{let t=this.model.board.bars.find(e=>e.id===i.id);t&&(this.drag={kind:`bar`,id:i.id,ox:e[0],oy:e[1],dir:t.pullDirDeg,last:0})}}this.pump()}onPointerMove(e,t){let n=this.drag;if(!n||this.halted||this.model.outcome!==`playing`)return;this.idleS=0;let[r,i]=this.toNdc(e,t),a=this.d.view.levelPointFromNdc(r,i),o=null;if(n.kind===`ring`){let e=Math.atan2(a[1]-n.cy,a[0]-n.cx),t=d_(n.last,e);n.last=e,t!==0&&(o={kind:`ring`,id:n.id,...this.stepped(t,bp.maxStepDegrees,e=>this.model.rotateRing(n.id,e))})}else{let e=f_(a[0],a[1],n.ox,n.oy,n.dir),t=e-n.last;n.last=e,t!==0&&(o={kind:`bar`,id:n.id,...this.stepped(t,bp.maxSlideStep,e=>this.model.slideBar(n.id,e))})}this.pump(),o&&this.afterMove(o.kind,o.id,o.want,o.applied)}stepped(e,t,n){let r=this.d.settings.getTuning().interactionSpeed,i=e,a=0;for(;Math.abs(i)>1e-9;){let e=Math.sign(i)*Math.min(t,Math.abs(i)),o=n(e);if(a+=o,i-=e,Math.abs(o)<Math.abs(e*r)-1e-6)break}return{want:e*r,applied:a}}afterMove(t,n,r,i){var a,o,s;let c=r-i;if(Math.abs(c)>1e-6&&this.playBump((a=(o=(s=this.d.view).pushBlocked)==null?void 0:o.call(s,t,n,c))==null?null:a),i!==0){let n=this.ticks.add(i,t===`ring`?bp.tickDegrees:bp.tickUnits);for(let t=0;t<n;t++)this.d.audio.play(e.sfxTap,{volume:r_})}}touchRefused(e,t){var n,r,i;let a=null;if(e===`ring`){let e=this.model.canRotate(t);e.ok||e.reason!==`locked`&&e.reason!==`iced`&&e.reason!==`ownsSleeve`||(a=e.reason)}else this.model.bar(t).iceLeft>0&&(a=`iced`);a&&this.playBump((n=(r=(i=this.d.view).touchBlocked)==null?void 0:r.call(i,e,t,a))==null?null:n)}playBump(e){let t=n_(e,this.random);t&&this.d.audio.play(t.id,t.pitch?{pitch:t.pitch}:void 0)}onPointerUp(){var e,t,n,r;let i=this.drag;this.drag=null,this.idleS=0,(e=(t=this.d.view).setHeld)==null||e.call(t,null,null),i&&((n=(r=this.d.view).releasePush)==null||n.call(r,i.kind,i.id)),i&&!this.halted&&(i.kind===`ring`?this.model.releaseRing(i.id):this.model.releaseBar(i.id),this.pump())}onCta(){this.ctaCalls+=1,this.d.audio.play(e.sfxTap),this.d.redirectToStore()}hintDrag(){let e=this.model.hint();return e?this.dragFor(e):null}dragFor(e){let t=e.kind===`rotate`?`ring`:`bar`,n=this.d.view.grabPoint(t,e.id);if(!n)return null;let r=p_(this.model.board,e,n);if(!r)return null;let i=this.d.rect(),a=r.map(([e,t])=>{let[n,r]=this.d.view.levelToNdc(e,t);return{x:i.left+(n+1)/2*i.width,y:i.top+(1-r)/2*i.height}});return{kind:t,id:e.id,points:a}}unitPx(){let e=this.d.rect(),[t,n]=this.d.view.levelToNdc(0,0),[r,i]=this.d.view.levelToNdc(1,0);return Math.hypot((r-t)/2*e.width,(i-n)/2*e.height)}showHint(){if(this.halted||this.model.outcome!==`playing`)return;let e=this.hintDrag();e&&this.d.hand.start(e.points,this.unitPx())}performHint(){if(this.halted||this.model.outcome!==`playing`)return null;let e=this.hintDrag();if(!e||e.points.length===0)return null;this.onPointerDown(e.points[0].x,e.points[0].y);for(let t=1;t<e.points.length;t++)this.onPointerMove(e.points[t].x,e.points[t].y);return this.onPointerUp(),e}solve(e=120){let t=0;for(;t<e&&!this.halted&&this.model.outcome===`playing`&&this.performHint();)t+=1,this.step(g_),this.d.view.sync(this.model),this.d.view.update(__);return t}advanceClock(e){if(!(e>=0))throw Error(`advanceClock: seconds must be >= 0`);this.started=!0;let t=e;for(;t>1e-9&&!this.halted&&this.model.outcome===`playing`;){let e=Math.min(g_,t);t-=e,this.step(e)}this.pump()}fireEffect(){for(let e=0;e<12&&this.model.outcome===`playing`&&this.d.view.activeEffects===0&&this.performHint();e++)this.step(g_),this.d.view.sync(this.model);return this.d.view.activeEffects>0}pump(){let e=this.model.drainEvents();for(let t=0;t<e.length;t++)this.handle(e[t]);this.d.hud.setTime(this.model.timeLeftS);let t=this.model.outcome;t!==`playing`&&!this.reported&&(this.reported=!0,this.drag=null,this.d.hand.stop(),this.log(t===`won`?`[PLA] WIN`:`[PLA] LOSE`),t===`lost`&&this.d.outOfTime.show());let n=this.d.redirectPolicy.evaluate({correctMoves:this.model.correctMoves,taps:this.taps,elapsedS:this.elapsedS,progress:this.model.progress,outcome:t});n.decision!==`none`&&this.applyDecision(n.decision,t)}handle(e){this.d.view.onEvent(e),e.type===`won`&&(this.fireworksSfxS=s_);for(let t of t_(e,this.random))this.d.audio.play(t.id,t.pitch?{pitch:t.pitch}:void 0);(e.type===`ringPopped`||e.type===`barPopped`)&&this.d.combo.show(this.feedback.next(this.elapsedS,this.d.settings.getTuning().comboStepS,e.combo))}applyDecision(e,t){if(this.halted=!0,this.drag=null,this.d.hand.stop(),e===`direct`){this.onCta();return}let n=t===`lost`?`lost`:`won`;t===`playing`?this.showCard(n):this.pendingCard={outcome:n,leftS:this.cardDelayS()+(n===`won`?h_:0)}}cardDelayS(){let e=this.d.settings.getUiFlags().endCardDelayS;return Number.isFinite(e)&&e>=0?e:m_}showCard(e){var t,n;e===`won`&&this.d.audio.play(o_),(t=(n=this.d.view).endCelebration)==null||t.call(n),this.d.endCard.show(e,{afterOutOfTime:e===`lost`}),this.d.outOfTime.hide()}onSettingsChanged(e){e.includes(`level`)&&(this.boardOverride=null);let t=this.d.settings;if(e.includes(`levels`)){this.restart();return}let n=e=>JSON.stringify(e);if(n(t.getTuning())!==this.sig.tuning){this.restart();return}let r=t.getVisual();n(r)!==this.sig.visual&&(n({...r,camera:null})===n({...JSON.parse(this.sig.visual),camera:null})?this.d.view.applyCamera(r.camera,this.model.board):(this.d.view.build(this.model.board,r),this.d.view.sync(this.model))),this.applyUi(),this.captureSignatures()}applyUi(){let e=this.d.settings,t=e.getTexts(),n=e.getUiFlags();this.d.hud.setText(t.timer),this.d.hud.setWarningSec(e.getTuning().timerWarningSec),this.d.combo.setTexts(t.combo),this.d.combo.setEnabled(n.feedbackText),this.d.endCard.setTexts({outOfTime:t.outOfTime,title:t.endTitle,subtitle:t.endSubtitle,cta:t.endCta}),n.tutorialHand||this.d.hand.stop(),this.d.redirectPolicy.setConfig(e.getRedirectConfig()),this.d.audio.refresh()}captureSignatures(){let e=this.d.settings;this.sig={tuning:JSON.stringify(e.getTuning()),visual:JSON.stringify(e.getVisual())}}toNdc(e,t){let n=this.d.rect(),r=n.width>0?n.width:1,i=n.height>0?n.height:1;return[(e-n.left)/r*2-1,1-(t-n.top)/i*2]}};function y_(e){return{state:()=>{let t=e.getOutcome();return{outcome:t,frozen:t!==`playing`,progress:Math.round(e.getProgress()*1e3)/1e3,timeLeftS:Math.round(e.getTimeLeftS()*100)/100,correctMoves:e.getCorrectMoves(),board:e.getBoard(),ctaCalls:e.getCtaCalls(),taps:e.getTaps(),handRunning:e.getHandRunning(),dragging:e.getDragging(),frames:e.observables.frames(),effectHeld:e.observables.effectHeld(),tweenSample:e.observables.tweenSample()}},ready:()=>e.observables.frames()>0&&e.getOutcome()===`playing`}}function b_(e,t,n=1){return(e===`sfx`?t.sfxEnabled:t.musicEnabled)?x_(e===`sfx`?t.sfxVolume:t.musicVolume,0,1)*x_(n,0,1):0}var x_=(e,t,n)=>Number.isFinite(e)?Math.min(n,Math.max(t,e)):t,S_=Object.values(e).filter(e=>e.startsWith(`sfx/`)||e.startsWith(`music/`)),C_=class{constructor(e){this.deps=e,this.ctx=null,this.ctxFailed=!1,this.buffers=new Map,this.loading=new Map,this.warned=new Set,this.musicGain=null,this.musicSrc=null,this.musicId=null,this.disposed=!1}get win(){var e;return(e=this.deps.win)==null?window:e}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),console.warn(`[audio] ${t}`))}ensureCtx(){var e;if(this.ctx||this.ctxFailed||this.disposed)return this.ctx;let t=(e=this.win.AudioContext)==null?this.win.webkitAudioContext:e;if(!t)return this.ctxFailed=!0,this.warnOnce(`ctx`,`WebAudio is not available; the playable stays silent`),null;try{this.ctx=new t}catch(e){this.ctxFailed=!0,this.warnOnce(`ctx`,`AudioContext could not be created (${e.message})`)}return this.ctx}get unlocked(){var e;return((e=this.ctx)==null?void 0:e.state)===`running`}unlockOnFirstTouch(e=window){let t=[`pointerdown`,`touchstart`,`mousedown`,`keydown`],n=()=>t.forEach(t=>e.removeEventListener(t,r,!0)),r=()=>{n(),this.unlock()};return t.forEach(t=>e.addEventListener(t,r,!0)),n}async unlock(){let e=this.ensureCtx();if(e){try{e.state===`suspended`&&await e.resume()}catch(e){this.warnOnce(`resume`,`AudioContext.resume failed (${e.message})`)}this.startMusicIfReady()}}async load(e=S_){await Promise.all(e.map(e=>this.loadOne(e))),this.startMusicIfReady()}has(e){return this.buffers.has(e)}loadOne(e){let t=this.loading.get(e);if(t)return t;let n=this.doLoad(e);return this.loading.set(e,n),n}async doLoad(e){let t=this.deps.assets(e);if(!t){this.warnOnce(`missing:${e}`,`${e} is not in the manifest; skipped`);return}let n=this.ensureCtx();if(n)try{var r;let i=await((r=this.deps.fetchFn)==null?fetch:r)(t);if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.arrayBuffer(),o=await new Promise((e,t)=>{let r=n.decodeAudioData(a,e,t);r&&typeof r.then==`function`&&r.then(e,t)});this.buffers.set(e,o)}catch(n){var i;this.warnOnce(`load:${e}`,`${e} (${t}) could not be loaded: ${(i=n.message)==null?n:i}`)}}play(e,t={}){var n;let r=b_(`sfx`,this.deps.flags(),(n=t.volume)==null?1:n);if(r<=0)return!1;let i=this.ctx,a=this.buffers.get(e);if(!i||!a||i.state!==`running`)return!1;try{var o;let e=i.createBufferSource();e.buffer=a,e.playbackRate.value=x_((o=t.pitch)==null?1:o,.25,4);let n=i.createGain();return n.gain.value=r,e.connect(n),n.connect(i.destination),e.start(),!0}catch(t){return this.warnOnce(`play:${e}`,`${e} could not be played: ${t.message}`),!1}}playMusic(t=e.musicBgm){this.musicId=t,this.startMusicIfReady()}stopMusic(){this.musicId=null,this.killMusic()}refresh(){let e=this.deps.flags();this.musicGain&&this.ctx&&(this.musicGain.gain.value=b_(`music`,e)),e.musicEnabled?this.startMusicIfReady():this.killMusic()}async suspend(){try{var e;await((e=this.ctx)==null?void 0:e.suspend())}catch{}}async resume(){this.ctx&&this.ctx.state===`suspended`&&await this.unlock()}dispose(){var e;this.disposed=!0,this.killMusic(),(e=this.ctx)==null||e.close().catch(()=>void 0),this.ctx=null,this.buffers.clear()}killMusic(){var e;try{var t;(t=this.musicSrc)==null||t.stop()}catch{}(e=this.musicSrc)==null||e.disconnect(),this.musicSrc=null}startMusicIfReady(){let e=this.ctx;if(!e||!this.musicId||this.musicSrc||e.state!==`running`)return;let t=this.deps.flags(),n=this.buffers.get(this.musicId);if(n&&t.musicEnabled)try{this.musicGain!=null||(this.musicGain=e.createGain()),this.musicGain.gain.value=b_(`music`,t),this.musicGain.connect(e.destination);let r=e.createBufferSource();r.buffer=n,r.loop=!0,r.connect(this.musicGain),r.start(),this.musicSrc=r}catch(e){this.warnOnce(`music`,`music could not be started: ${e.message}`)}}},w_={STORE_LINK:{IOS_LINK:`https://apps.apple.com/app/id6795041414`,ANDROID_LINK:`https://apps.apple.com/app/id6795041414`}};function T_(e,t=0){return/iPad|iPhone|iPod/i.test(e)||/Macintosh/i.test(e)&&t>1?`ios`:`android`}function E_(e){return e===`ios`?w_.STORE_LINK.IOS_LINK:w_.STORE_LINK.ANDROID_LINK}function D_(e=window){let t=e.super_html;if(t&&typeof t.download==`function`){typeof t.game_end==`function`&&t.game_end(),t.download();return}let n=E_(T_(e.navigator.userAgent,e.navigator.maxTouchPoints));e.open(n,`_blank`,`noopener`)}function O_(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){if(!n||typeof n!=`object`)continue;let e=n;typeof e.id==`string`&&typeof e.out==`string`&&e.id&&e.out&&t.push({id:e.id,kind:rp(e.kind)?e.kind:``,out:e.out})}return t}function k_(e,t=`./assets/`){let n=new Map;for(let r of e)n.set(r.id,`${t}${r.out}`);return e=>n.get(e)}async function A_(e=`./assets/`,t=fetch){try{let n=await t(`${e}data/manifest.json`);if(!n.ok)throw Error(`HTTP ${n.status}`);return k_(O_(await n.json()),e)}catch(t){return console.warn(`[manifest] could not load manifest.json (${t.message}); using fallbacks`),k_([],e)}}function j_(e=window){e.__PLA_SCENE_WATCH__=!0}function M_(e=window){e.__PLA_SCENE_UP__=!0}function N_(e,t=window){return t.__plaGame__=e,e}var P_=100,F_=3e4,I_=/^\[PLA\] (WIN|LOSE)$/;function L_(e,t=window){var n;let r=e=>new Promise(n=>t.setTimeout(n,e)),i=t,a={win:`won`,lose:`lost`},o=e=>{let n=t.document.querySelector(`[data-end-card="${a[e]}"]`),r=n?n.querySelector(`[data-qa-label="cta"]`):null;return{active:!!n&&!!r,root:n,cta:r}},s=()=>t.__t1kCta&&Array.isArray(t.__t1kCta.calls)?t.__t1kCta.calls.slice():null,c=async(e,n)=>{var a;let o=(a=t.document.elementFromPoint(e,n))==null?t.document.body:a,s=(t,r)=>{o.dispatchEvent(new i.MouseEvent(t,{clientX:e,clientY:n,button:0,buttons:r,bubbles:!0,cancelable:!0}))};return s(`mousedown`,1),await r(40),s(`mouseup`,0),o.dispatchEvent(new i.MouseEvent(`click`,{clientX:e,clientY:n,bubbles:!0,cancelable:!0})),{tapped:[Math.round(e),Math.round(n)]}},l=(()=>{let e={},n=t.__t1kCta&&Array.isArray(t.__t1kCta.calls)?t.__t1kCta.calls:null;if(n){let t=n.push.bind(n);n.push=(...n)=>{for(let t of n){var r,i;let n=String((r=t==null?void 0:t.method)==null?`unknown`:r);e[n]=((i=e[n])==null?0:i)+1}return t(...n)}}return{total:()=>({...e}),reset:()=>{for(let t of Object.keys(e))delete e[t]}}})(),u=()=>{var t,n,r;let i=e.camera;(t=i.updateMatrixWorld)==null||t.call(i);let a=0;return(n=(r=e.scene).traverse)==null||n.call(r,e=>{var t;if(!e.isMesh)return;for(let t=e;t;t=t.parent)if(t.visible===!1)return;if(!e.position)return;let n=e.position.clone();(t=e.getWorldPosition)==null||t.call(e,n),n.project(i),Math.abs(n.x)<=1&&Math.abs(n.y)<=1&&n.z>=-1&&n.z<=1&&a++}),a},d=()=>e.qa.ready()&&e.frames()>0,f=async e=>{let t=Date.now();for(;;){if(d())return!0;if(Date.now()-t>e)return!1;await r(P_)}},p=[],m={gameState:()=>e.qa.state(),state:()=>e.qa.state(),async ready(t=2e4){return{ok:await f(Math.min(t,F_)),...e.qa.state()}},async settle(t=25e3){return await f(Math.min(t,F_)),await r(200),e.qa.state()},visibleMeshCount:u,frames:()=>e.frames(),tweenSample:()=>e.qa.state().tweenSample,effectHeld:()=>e.qa.state().effectHeld,async livenessProbe(n=30){e.controls.tap();let r=[],i=0,a=0;for(let o=0;o<n;o++){await new Promise(e=>t.requestAnimationFrame(e)),a+=1;let n=e.qa.state().tweenSample;if(typeof n==`number`&&r.push(n),i=Math.max(i,e.qa.state().effectHeld),r.length>=2&&new Set(r).size>=2&&i>0)break}let o=new Set(r).size;return{ok:o>=2&&i>0,frames:a,samples:r.length,distinct:o,effectHeld:i}},endCard:o,endcards:()=>({winActive:o(`win`).active,loseActive:o(`lose`).active}),endCardCtaPoint:e=>{let t=o(e===`won`?`win`:`lose`);if(!t.active||!t.cta)return null;let n=t.cta.getBoundingClientRect();return[n.left+n.width/2,n.top+n.height/2]},labeledPoints:()=>{let e={};return t.document.querySelectorAll(`[data-qa-label]`).forEach(t=>{var n;let r=t.getBoundingClientRect();r.width<=0||r.height<=0||(e[(n=t.getAttribute(`data-qa-label`))==null?``:n]=[r.left+r.width/2,r.top+r.height/2])}),e},ctaCalls:s,ctaTotal:e=>{let t=l.total();return e!=null&&e.reset&&l.reset(),t},consoleLines:()=>p.slice(),tap:()=>e.controls.tap(),tapPage:c,reset:()=>e.controls.reset(),advanceClock:t=>e.controls.advanceClock(t),hintMove:()=>e.controls.hintMove(),solve:()=>e.controls.solve(),setBoard:t=>e.controls.setBoard(String(t)),hintDragPx:()=>e.controls.hintDragPx()},h=i.console.log.bind(i.console);i.console.log=(...e)=>{let t=typeof e[0]==`string`?e[0].trim():``;I_.test(t)&&p.push(t),h(...e)};let g=(n=t.__qa)==null?{}:n;t.__qa=Object.assign(g,m)}var R_={decision:`none`,reason:null},z_=class{constructor(e){this.config=e,this.fired=!1}setConfig(e){this.config=e}get hasFired(){return this.fired}reset(){this.fired=!1}update(e){return this.evaluate(e).decision}evaluate(e){if(this.fired)return R_;let t=this.firedTriggers(e);if(t.length===0)return R_;this.fired=!0;let n=t.find(e=>e.mode===`direct`),r=n==null?t[0]:n;return{decision:r.mode,reason:r.reason}}firedTriggers(e){let t=this.config,n=[];return e.outcome===`playing`?(t.correctMoves.enabled&&e.correctMoves>=t.correctMoves.value&&n.push({reason:`correctMoves`,mode:t.correctMoves.mode}),t.taps.enabled&&e.taps>=t.taps.value&&n.push({reason:`taps`,mode:t.taps.mode}),t.seconds.enabled&&e.elapsedS>=t.seconds.value&&n.push({reason:`seconds`,mode:t.seconds.mode}),t.progress.enabled&&e.progress*100>=t.progress.value&&n.push({reason:`progress`,mode:t.progress.mode}),n):e.outcome===`won`&&t.complete.enabled?[{reason:`complete`,mode:t.complete.mode}]:[{reason:`gameEnd`,mode:t.showEndCard?`endcard`:`direct`}]}},B_=[`Lilita One`,`Fredoka One`],V_=[`left`,`center`,`right`],H_=[`good`,`great`,`perfect`,`excellent`],U_=()=>void 0,W_=1080,G_=1920;function K_(e,t){return e-=444,tv()[e]}(function(e,t){let n=K_,r=e();for(;;)try{if(parseInt(n(464))/1*(parseInt(n(453))/2)+-parseInt(n(469))/3*(-parseInt(n(445))/4)+-parseInt(n(470))/5*(parseInt(n(449))/6)+parseInt(n(471))/7*(parseInt(n(460))/8)+-parseInt(n(444))/9+parseInt(n(456))/10+parseInt(n(474))/11*(-parseInt(n(450))/12)===t)break;r.push(r.shift())}catch{r.push(r.shift())}})(tv,436172);var q_=class{constructor(e,t,n){let r=K_;this[r(476)]=e,this[r(479)]=t,this.category=n}},J_=class extends q_{constructor(e,t,n,r){let i=K_;super(e,i(480),r),this.default=t,this[i(446)]=n[i(446)],this[i(463)]=n[i(463)],this.step=n[i(452)]}},Y_=class extends q_{constructor(e,t,n){super(e,K_(459),n),this.default=t}},X_=class extends q_{constructor(e,t,n){super(e,`color`,n),this.default=t}},Z_=class extends q_{constructor(e,t,n){let r=K_;super(e,`text`,n),this[r(477)]=t}},Q_=class extends q_{constructor(e,t,n){let r=K_;super(e,`image`,n),this[r(477)]=t}},$_=class extends q_{constructor(e,t,n,r,i,a){let o=K_;super(e,o(461),a),this.x={min:0,max:0,step:0},this.y={min:0,max:0,step:0},this.z={min:0,max:0,step:0},this[o(477)]=t,this.x=n,this.y=r,this.z=i}},ev=class extends q_{constructor(e,t,n,r){let i=K_;super(e,`select`,r),this.default=t,this[i(472)]=n}};function tv(){let e=`581192vvumIz.coordinates.font_family.max.3bdIQey.alignment.minItems.video.table.23565DVoMWg.5iQgStb.35eGHOnL.options.maxItems.22ThOxle.audio.label.default.info.type.range.3141360jkqhQE.284UCAgcx.min.parameters.animation.1592424sbhUTm.1599924UKIfya.itemDefinition.step.152886bJGgta.map.asset_3d.1669910laARId.value.number.boolean`.split(`.`);return tv=function(){return e},tv()}var nv=class extends q_{constructor(e,t,n){let r=K_;super(e,`object`,n),this.default=null,this[r(447)]=t}},rv=class extends q_{constructor(e,t,n,r,i,a,o){let s=K_;super(e,s(468),a),this[s(451)]=t,this[s(477)]=n,this[s(466)]=r,this[s(473)]=i,this[s(478)]=o}},iv=q_,av=J_,ov=Y_,sv=X_,cv=Z_,lv=Q_,uv=$_,dv=ev,fv=nv,pv=rv,mv=class extends iv{constructor(e,t,n){super(e,`formatted_text`,n),this.default={...t}}},hv=`{\r
 "P": {\r
  "Re1": [\r
   -3.6583,\r
   7.7813\r
  ],\r
  "DB1": [\r
   0.0295,\r
   8.0763\r
  ],\r
  "Or1": [\r
   3.6878,\r
   7.7813\r
  ],\r
  "Bl1": [\r
   3.5108,\r
   4.0935\r
  ],\r
  "Ye1": [\r
   -0.2951,\r
   4.0935\r
  ],\r
  "Gr1": [\r
   -3.6879,\r
   3.8722\r
  ],\r
  "Tq1": [\r
   -0.3688,\r
   0.3319\r
  ],\r
  "Pu1": [\r
   -3.4666,\r
   -3.2084\r
  ],\r
  "Br1": [\r
   0.0295,\r
   -3.2084\r
  ],\r
  "Re2": [\r
   3.4665,\r
   -3.3559\r
  ],\r
  "Ye2": [\r
   -3.4666,\r
   -7.0437\r
  ],\r
  "Bl2": [\r
   0.0737,\r
   -7.0437\r
  ],\r
  "Or2": [\r
   3.614,\r
   -7.088\r
  ]\r
 },\r
 "RAD": {\r
  "Re1": 1.3,\r
  "DB1": 1.3,\r
  "Or1": 1.3,\r
  "Bl1": 1.3,\r
  "Ye1": 1.3,\r
  "Gr1": 1.3,\r
  "Tq1": 1.41,\r
  "Pu1": 1.3,\r
  "Br1": 1.3,\r
  "Re2": 1.3,\r
  "Ye2": 1.3,\r
  "Bl2": 1.3,\r
  "Or2": 1.3\r
 },\r
 "GAP": {\r
  "Re1": 128,\r
  "DB1": -90,\r
  "Or1": 47,\r
  "Bl1": 0,\r
  "Ye1": 0,\r
  "Gr1": 90,\r
  "Tq1": 0,\r
  "Pu1": 180,\r
  "Br1": -90,\r
  "Re2": 0,\r
  "Ye2": 180,\r
  "Bl2": -62,\r
  "Or2": 240\r
 },\r
 "GS": {\r
  "Re1": 100,\r
  "DB1": 100,\r
  "Or1": 100,\r
  "Bl1": 100,\r
  "Ye1": 100,\r
  "Gr1": 100,\r
  "Tq1": 0,\r
  "Pu1": 100,\r
  "Br1": 100,\r
  "Re2": 100,\r
  "Ye2": 100,\r
  "Bl2": 96,\r
  "Or2": 100\r
 },\r
 "THK": {},\r
 "CLOSED": [\r
  "Tq1"\r
 ],\r
 "SQUARE": {},\r
 "SPARKLE": {},\r
 "SSHAPE": {},\r
 "HEART": {},\r
 "DROP": {},\r
 "GEAR": [],\r
 "CAPSULE": {},\r
 "CAPRATIO": {},\r
 "CROSS": {},\r
 "CROSSRATIO": {},\r
 "STAR": {},\r
 "TRI": {},\r
 "links": {\r
  "DB1": [\r
   [\r
    "Re1",\r
    1.2\r
   ],\r
   [\r
    "Or1",\r
    178.8\r
   ]\r
  ],\r
  "Or1": [\r
   [\r
    "Bl1",\r
    81.0\r
   ]\r
  ],\r
  "Ye1": [\r
   [\r
    "Gr1",\r
    9.0\r
   ]\r
  ],\r
  "Tq1": [\r
   [\r
    "Ye1",\r
    -83.8\r
   ]\r
  ],\r
  "Br1": [\r
   [\r
    "Pu1",\r
    0.0\r
   ]\r
  ],\r
  "Re2": [\r
   [\r
    "Br1",\r
    -6.0\r
   ]\r
  ],\r
  "Bl2": [\r
   [\r
    "Ye2",\r
    -2.1\r
   ]\r
  ],\r
  "Or2": [\r
   [\r
    "Bl2",\r
    -1.9\r
   ]\r
  ]\r
 },\r
 "bars": [\r
  {\r
   "id": "Bt",\r
   "name": "Bar_Turquoise",\r
   "color": 11,\r
   "pos": [\r
    -5.0672,\r
    9.1589\r
   ],\r
   "rot": -43.05,\r
   "path": [\r
    [\r
     -0.5751,\r
     0.0\r
    ],\r
    [\r
     3.0986,\r
     0.0\r
    ]\r
   ],\r
   "owner": null,\r
   "ext": [],\r
   "extown": [],\r
   "corner": 0.3,\r
   "ice": 0\r
  },\r
  {\r
   "id": "Bp",\r
   "name": "Bar_Pink",\r
   "color": 8,\r
   "pos": [\r
    5.08,\r
    9.1358\r
   ],\r
   "rot": -136.54,\r
   "path": [\r
    [\r
     -0.5614,\r
     0.0\r
    ],\r
    [\r
     2.9342,\r
     0.0\r
    ]\r
   ],\r
   "owner": null,\r
   "ext": [],\r
   "extown": [],\r
   "corner": 0.3,\r
   "ice": 0\r
  },\r
  {\r
   "id": "Bg",\r
   "name": "Bar_Green",\r
   "color": 5,\r
   "pos": [\r
    0.7224,\r
    -8.9118\r
   ],\r
   "rot": -69.72,\r
   "path": [\r
    [\r
     -2.9352,\r
     0.0\r
    ],\r
    [\r
     0.6819,\r
     0.0\r
    ]\r
   ],\r
   "owner": null,\r
   "ext": [],\r
   "extown": [],\r
   "corner": 0.3,\r
   "ice": 0\r
  },\r
  {\r
   "id": "Bb",\r
   "name": "Bar_Brown",\r
   "color": 3,\r
   "pos": [\r
    2.9106,\r
    -8.8653\r
   ],\r
   "rot": -110.25,\r
   "path": [\r
    [\r
     -2.8849,\r
     0.0\r
    ],\r
    [\r
     0.6527,\r
     0.0\r
    ]\r
   ],\r
   "owner": null,\r
   "ext": [],\r
   "extown": [],\r
   "corner": 0.3,\r
   "ice": 0\r
  }\r
 ],\r
 "ICE": {},\r
 "FREE": {\r
  "Re1": [\r
   [\r
    -90,\r
    0.78\r
   ]\r
  ]\r
 },\r
 "replace_bars": true,\r
 "remove_lockkey": true,\r
 "cam": 14.5,\r
 "LK": [],\r
 "BOMBS": [],\r
 "BOMBOWNER": [],\r
 "CONNS": [],\r
 "carrots": {\r
  "Collectible_Carrot_1": [\r
   0.0295,\r
   8.0763\r
  ],\r
  "Collectible_Carrot_2": [\r
   3.4665,\r
   -3.3559\r
  ],\r
  "Collectible_Carrot_3": [\r
   -3.4666,\r
   -7.0437\r
  ]\r
 },\r
 "ncarrot": 3\r
}`,gv=`{\r
 "P": {\r
  "Bl1": [\r
   -3.8615,\r
   7.7433\r
  ],\r
  "Re1": [\r
   0.1279,\r
   7.0671\r
  ],\r
  "DB1": [\r
   3.9144,\r
   7.9461\r
  ],\r
  "Bl3": [\r
   -0.7106,\r
   3.4834\r
  ],\r
  "Or1": [\r
   -4.2672,\r
   4.1596\r
  ],\r
  "Gr1": [\r
   -5.2138,\r
   0.4407\r
  ],\r
  "Pu1": [\r
   -3.9967,\r
   -2.6697\r
  ],\r
  "Or2": [\r
   -1.5625,\r
   0.035\r
  ],\r
  "Br1": [\r
   -0.4807,\r
   -4.7658\r
  ],\r
  "Gr2": [\r
   -2.5091,\r
   -7.8761\r
  ],\r
  "Tq1": [\r
   3.103,\r
   4.1596\r
  ],\r
  "Pk1": [\r
   1.9535,\r
   0.4407\r
  ],\r
  "Pu2": [\r
   3.5087,\r
   -4.6305\r
  ]\r
 },\r
 "RAD": {\r
  "Bl1": 1.34,\r
  "Re1": 1.41,\r
  "DB1": 1.47,\r
  "Bl3": 1.47,\r
  "Or1": 1.27,\r
  "Gr1": 1.27,\r
  "Pu1": 1.27,\r
  "Or2": 1.27,\r
  "Br1": 1.34,\r
  "Gr2": 1.54,\r
  "Tq1": 1.34,\r
  "Pk1": 1.34,\r
  "Pu2": 1.41\r
 },\r
 "GAP": {\r
  "Bl1": -15,\r
  "Re1": 47,\r
  "DB1": 0,\r
  "Bl3": 0,\r
  "Or1": 180,\r
  "Gr1": 180,\r
  "Pu1": -103,\r
  "Or2": -60,\r
  "Br1": 50,\r
  "Gr2": 0,\r
  "Tq1": 150,\r
  "Pk1": 0,\r
  "Pu2": -40\r
 },\r
 "GS": {\r
  "Bl1": 100,\r
  "Re1": 90,\r
  "DB1": 0,\r
  "Bl3": 0,\r
  "Or1": 100,\r
  "Gr1": 100,\r
  "Pu1": 96,\r
  "Or2": 100,\r
  "Br1": 100,\r
  "Gr2": 0,\r
  "Tq1": 100,\r
  "Pk1": 100,\r
  "Pu2": 100\r
 },\r
 "THK": {},\r
 "CLOSED": [\r
  "DB1",\r
  "Bl3",\r
  "Gr2"\r
 ],\r
 "SQUARE": {},\r
 "SPARKLE": {},\r
 "SSHAPE": {},\r
 "HEART": {},\r
 "DROP": {},\r
 "GEAR": [],\r
 "CAPSULE": {},\r
 "CAPRATIO": {},\r
 "CROSS": {},\r
 "CROSSRATIO": {},\r
 "STAR": {},\r
 "TRI": {},\r
 "links": {\r
  "DB1": [\r
   [\r
    "Re1",\r
    -8\r
   ],\r
   [\r
    "Tq1",\r
    78.7\r
   ]\r
  ],\r
  "Bl3": [\r
   [\r
    "Re1",\r
    -102.5\r
   ],\r
   [\r
    "Or1",\r
    -12.9\r
   ],\r
   [\r
    "Or2",\r
    73.6\r
   ]\r
  ],\r
  "Or1": [\r
   [\r
    "Bl1",\r
    -92.7\r
   ]\r
  ],\r
  "Gr1": [\r
   [\r
    "Or1",\r
    -113.2\r
   ]\r
  ],\r
  "Pu1": [\r
   [\r
    "Gr1",\r
    -78.1\r
   ],\r
   [\r
    "Or2",\r
    -123.8\r
   ]\r
  ],\r
  "Pk1": [\r
   [\r
    "Or2",\r
    2.8\r
   ],\r
   [\r
    "Pu2",\r
    100.8\r
   ]\r
  ],\r
  "Br1": [\r
   [\r
    "Pu1",\r
    -39.8\r
   ]\r
  ],\r
  "Gr2": [\r
   [\r
    "Br1",\r
    -127.4\r
   ]\r
  ],\r
  "Tq1": [\r
   [\r
    "Pk1",\r
    67.8\r
   ]\r
  ]\r
 },\r
 "bars": [\r
  {\r
   "id": "Bb",\r
   "name": "Bar_Blue",\r
   "color": 2,\r
   "pos": [\r
    0.2549,\r
    -3.2304\r
   ],\r
   "rot": -120.53,\r
   "path": [\r
    [\r
     -0.4155,\r
     0.0\r
    ],\r
    [\r
     2.646,\r
     0.0\r
    ]\r
   ],\r
   "owner": null,\r
   "ext": [],\r
   "extown": [],\r
   "corner": 0.3,\r
   "ice": 0\r
  },\r
  {\r
   "id": "Bo",\r
   "name": "Bar_Orange",\r
   "color": 7,\r
   "pos": [\r
    6.153,\r
    -6.0418\r
   ],\r
   "rot": -40.16,\r
   "path": [\r
    [\r
     -2.3982,\r
     0.0\r
    ],\r
    [\r
     0.4328,\r
     0.0\r
    ]\r
   ],\r
   "owner": null,\r
   "ext": [],\r
   "extown": [],\r
   "corner": 0.3,\r
   "ice": 0\r
  }\r
 ],\r
 "ICE": {\r
  "Bl3": 6\r
 },\r
 "FREE": {\r
  "Re1": [\r
   [\r
    98,\r
    0.78\r
   ],\r
   [\r
    168,\r
    0.78\r
   ]\r
  ]\r
 },\r
 "replace_bars": true,\r
 "remove_lockkey": true,\r
 "cam": 14.5,\r
 "LK": [\r
  [\r
   "Key",\r
   "Pu1",\r
   0.635,\r
   1.0999,\r
   14,\r
   2\r
  ],\r
  [\r
   "Lock",\r
   "Pu2",\r
   -0.4822,\r
   -1.325,\r
   14\r
  ]\r
 ],\r
 "BOMBS": [],\r
 "BOMBOWNER": [],\r
 "CONNS": [],\r
 "carrots": {\r
  "Collectible_Carrot_1": [\r
   3.9144,\r
   7.9461\r
  ],\r
  "Collectible_Carrot_2": [\r
   3.103,\r
   4.1596\r
  ],\r
  "Collectible_Carrot_3": [\r
   -2.5091,\r
   -7.8761\r
  ]\r
 },\r
 "ncarrot": 3\r
}`,_v=JSON.parse(`{\r
 "schema": "ringfever-board/1",\r
 "doc": "plans/261119-ringfever/LEVEL-MATCH.md (schema section)",\r
 "units": "Unity level units in the level root local XY plane: +X = screen right, +Y = screen up; angles in degrees CCW from +X",\r
 "boards": {\r
  "P1": {\r
   "board": "P1",\r
   "levelPrefab": "Level14",\r
   "LevelID": 14,\r
   "cameraOrthoSize": 15.0,\r
   "timerSec": 30,\r
   "game": {\r
    "timerSec": 120,\r
    "difficulty": "easy (LevelData Level_ID 14)"\r
   },\r
   "creativeView": {\r
    "frame": [\r
     1080,\r
     1920\r
    ],\r
    "pxPerUnit": 78.643,\r
    "rotDeg": 0.025,\r
    "levelOriginPx": [\r
     539.4,\r
     865.7\r
    ],\r
    "levelPointAtFrameCentre": [\r
     0.008,\r
     -1.199\r
    ],\r
    "equivalentOrthoSizeOn1080x1920": 12.207\r
   },\r
   "rings": [\r
    {\r
     "id": "R1",\r
     "levelGo": "Ring_Red",\r
     "levelPid": "-843736517008820572",\r
     "colour": 10,\r
     "colourName": "Red",\r
     "centre": [\r
      -3.398,\r
      5.668\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 135.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 82.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      272.6,\r
      420.6\r
     ],\r
     "fitResidualPx": 0.83\r
    },\r
    {\r
     "id": "R2",\r
     "levelGo": "Ring_DeepPurple",\r
     "levelPid": "-6463977298968906076",\r
     "colour": 4,\r
     "colourName": "DeepPurple",\r
     "centre": [\r
      0.005,\r
      5.773\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 270.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 217.5,\r
     "iceCount": 0,\r
     "carrot": true,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      540.0,\r
      410.7\r
     ],\r
     "fitResidualPx": 1.12\r
    },\r
    {\r
     "id": "R3",\r
     "levelGo": "Ring_Orange",\r
     "levelPid": "8639975472648222372",\r
     "colour": 7,\r
     "colourName": "Orange",\r
     "centre": [\r
      3.408,\r
      5.668\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 45.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 352.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      807.2,\r
      420.8\r
     ],\r
     "fitResidualPx": 0.94\r
    },\r
    {\r
     "id": "R4",\r
     "levelGo": "Ring_Green",\r
     "levelPid": "-2794378990829373788",\r
     "colour": 5,\r
     "colourName": "Green",\r
     "centre": [\r
      -3.428,\r
      2.263\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 95.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 42.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      269.5,\r
      689.1\r
     ],\r
     "fitResidualPx": 1.24,\r
     "game": {\r
      "gapCentreDeg": 270.0,\r
      "gapStartDeg": 217.5\r
     }\r
    },\r
    {\r
     "id": "R5",\r
     "levelGo": "Ring_Yellow",\r
     "levelPid": "-2588799355704772956",\r
     "colour": 14,\r
     "colourName": "Yellow",\r
     "centre": [\r
      -0.024,\r
      2.189\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 0.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 307.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      536.6,\r
      692.8\r
     ],\r
     "fitResidualPx": 1.11\r
    },\r
    {\r
     "id": "R6",\r
     "levelGo": "Ring_Blue",\r
     "levelPid": "7881198804195800740",\r
     "colour": 2,\r
     "colourName": "Blue",\r
     "centre": [\r
      3.475,\r
      2.264\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 0.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 307.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      813.1,\r
      685.1\r
     ],\r
     "fitResidualPx": 2.52\r
    },\r
    {\r
     "id": "R7",\r
     "levelGo": "Ring_Turquoise",\r
     "levelPid": "4957025834043963044",\r
     "colour": 11,\r
     "colourName": "Turquoise",\r
     "centre": [\r
      -0.359,\r
      -1.2\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": true,\r
     "gapCentreDeg": null,\r
     "gapSizeDeg": null,\r
     "gapStartDeg": null,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      511.2,\r
      960.2\r
     ],\r
     "fitResidualPx": 0.1\r
    },\r
    {\r
     "id": "R8",\r
     "levelGo": "Ring_Purple",\r
     "levelPid": "4241115418241529508",\r
     "colour": 9,\r
     "colourName": "Purple",\r
     "centre": [\r
      -3.373,\r
      -4.534\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 174.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 121.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      274.7,\r
      1223.3\r
     ],\r
     "fitResidualPx": 0.99,\r
     "game": {\r
      "gapCentreDeg": 270.0,\r
      "gapStartDeg": 217.5\r
     }\r
    },\r
    {\r
     "id": "R9",\r
     "levelGo": "Ring_Brown",\r
     "levelPid": "-74212513801308508",\r
     "colour": 3,\r
     "colourName": "Brown",\r
     "centre": [\r
      0.029,\r
      -4.678\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 270.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 217.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      541.4,\r
      1234.3\r
     ],\r
     "fitResidualPx": 0.79\r
    },\r
    {\r
     "id": "R10",\r
     "levelGo": "Ring_Red",\r
     "levelPid": "-5507664209447029084",\r
     "colour": 10,\r
     "colourName": "Red",\r
     "centre": [\r
      3.434,\r
      -4.708\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 0.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 307.5,\r
     "iceCount": 0,\r
     "carrot": true,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      808.6,\r
      1236.7\r
     ],\r
     "fitResidualPx": 1.29\r
    },\r
    {\r
     "id": "R11",\r
     "levelGo": "Ring_Yellow",\r
     "levelPid": "-153827052380096860",\r
     "colour": 14,\r
     "colourName": "Yellow",\r
     "centre": [\r
      -3.401,\r
      -8.152\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 178.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 125.5,\r
     "iceCount": 0,\r
     "carrot": true,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      272.8,\r
      1507.2\r
     ],\r
     "fitResidualPx": 0.67,\r
     "game": {\r
      "gapCentreDeg": 270.0,\r
      "gapStartDeg": 217.5\r
     }\r
    },\r
    {\r
     "id": "R12",\r
     "levelGo": "Ring_Blue",\r
     "levelPid": "4151668168043984548",\r
     "colour": 2,\r
     "colourName": "Blue",\r
     "centre": [\r
      0.004,\r
      -8.178\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 299.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 246.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      539.4,\r
      1506.5\r
     ],\r
     "fitResidualPx": 2.43\r
    },\r
    {\r
     "id": "R13",\r
     "levelGo": "Ring_Orange",\r
     "levelPid": "7919412726188209828",\r
     "colour": 7,\r
     "colourName": "Orange",\r
     "centre": [\r
      3.409,\r
      -8.208\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 240.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 187.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      807.9,\r
      1512.3\r
     ],\r
     "fitResidualPx": 1.2\r
    }\r
   ],\r
   "links": [\r
    {\r
     "id": "C1",\r
     "owner": "R1",\r
     "held": "R4",\r
     "angleOnHeldDeg": 90.0,\r
     "sleeveAngleOnOwnerDeg": 269.18,\r
     "sleeveCentre": [\r
      -3.428,\r
      3.563\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 3.4\r
    },\r
    {\r
     "id": "C2",\r
     "owner": "R2",\r
     "held": "R1",\r
     "angleOnHeldDeg": 2.0,\r
     "sleeveAngleOnOwnerDeg": 181.62,\r
     "sleeveCentre": [\r
      -2.099,\r
      5.713\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.2\r
    },\r
    {\r
     "id": "C3",\r
     "owner": "R2",\r
     "held": "R3",\r
     "angleOnHeldDeg": 178.0,\r
     "sleeveAngleOnOwnerDeg": 358.38,\r
     "sleeveCentre": [\r
      2.109,\r
      5.713\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 3.0\r
    },\r
    {\r
     "id": "C4",\r
     "owner": "R3",\r
     "held": "R6",\r
     "angleOnHeldDeg": 91.0,\r
     "sleeveAngleOnOwnerDeg": 271.21,\r
     "sleeveCentre": [\r
      3.452,\r
      3.564\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.8\r
    },\r
    {\r
     "id": "C5",\r
     "owner": "R5",\r
     "held": "R4",\r
     "angleOnHeldDeg": 359.0,\r
     "sleeveAngleOnOwnerDeg": 178.6,\r
     "sleeveCentre": [\r
      -2.128,\r
      2.24\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.0\r
    },\r
    {\r
     "id": "C6",\r
     "owner": "R7",\r
     "held": "R5",\r
     "angleOnHeldDeg": 264.0,\r
     "sleeveAngleOnOwnerDeg": 84.57,\r
     "sleeveCentre": [\r
      -0.16,\r
      0.896\r
     ],\r
     "stemLength": 0.806,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.3\r
    },\r
    {\r
     "id": "C7",\r
     "owner": "R9",\r
     "held": "R8",\r
     "angleOnHeldDeg": 358.0,\r
     "sleeveAngleOnOwnerDeg": 177.31,\r
     "sleeveCentre": [\r
      -2.074,\r
      -4.579\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.4\r
    },\r
    {\r
     "id": "C8",\r
     "owner": "R10",\r
     "held": "R9",\r
     "angleOnHeldDeg": 0.0,\r
     "sleeveAngleOnOwnerDeg": 179.18,\r
     "sleeveCentre": [\r
      1.329,\r
      -4.678\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 3.1\r
    },\r
    {\r
     "id": "C9",\r
     "owner": "R12",\r
     "held": "R11",\r
     "angleOnHeldDeg": 0.0,\r
     "sleeveAngleOnOwnerDeg": 179.29,\r
     "sleeveCentre": [\r
      -2.101,\r
      -8.152\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.7\r
    },\r
    {\r
     "id": "C10",\r
     "owner": "R13",\r
     "held": "R12",\r
     "angleOnHeldDeg": 0.0,\r
     "sleeveAngleOnOwnerDeg": 179.18,\r
     "sleeveCentre": [\r
      1.304,\r
      -8.178\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.5\r
    }\r
   ],\r
   "bars": [\r
    {\r
     "id": "P1",\r
     "levelGo": "Bar_Turquoise",\r
     "levelPid": "-659213913906940252",\r
     "colour": 11,\r
     "colourName": "Turquoise",\r
     "ring": "R1",\r
     "origin": [\r
      -4.698,\r
      6.968\r
     ],\r
     "axisDeg": 136.2,\r
     "pullDirDeg": 136.2,\r
     "shape": "straight",\r
     "pathLocal": [\r
      [\r
       -1.66,\r
       0.0\r
      ],\r
      [\r
       1.62,\r
       0.0\r
      ]\r
     ],\r
     "path": [\r
      [\r
       -3.5,\r
       5.819\r
      ],\r
      [\r
       -5.867,\r
       8.089\r
      ]\r
     ],\r
     "halfLength": 1.2,\r
     "thickness": 0.189,\r
     "cornerRadius": 0.45,\r
     "sleeveLength": 0.5,\r
     "clampOwner": null,\r
     "iceCount": 0,\r
     "rodVisibleT": [\r
      -2.89,\r
      0.69\r
     ]\r
    },\r
    {\r
     "id": "P2",\r
     "levelGo": "Bar_Pink",\r
     "levelPid": "-5754057333929609564",\r
     "colour": 8,\r
     "colourName": "Pink",\r
     "ring": "R3",\r
     "origin": [\r
      4.708,\r
      6.918\r
     ],\r
     "axisDeg": 43.6,\r
     "pullDirDeg": 43.6,\r
     "shape": "straight",\r
     "pathLocal": [\r
      [\r
       -1.64,\r
       0.0\r
      ],\r
      [\r
       1.64,\r
       0.0\r
      ]\r
     ],\r
     "path": [\r
      [\r
       3.52,\r
       5.787\r
      ],\r
      [\r
       5.896,\r
       8.049\r
      ]\r
     ],\r
     "halfLength": 1.2,\r
     "thickness": 0.189,\r
     "cornerRadius": 0.45,\r
     "sleeveLength": 0.5,\r
     "clampOwner": null,\r
     "iceCount": 0,\r
     "rodVisibleT": [\r
      -2.82,\r
      0.74\r
     ]\r
    },\r
    {\r
     "id": "P3",\r
     "levelGo": "Bar_Green",\r
     "levelPid": "9114685976637798052",\r
     "colour": 5,\r
     "colourName": "Green",\r
     "ring": "R12",\r
     "origin": [\r
      0.664,\r
      -9.919\r
     ],\r
     "axisDeg": -70.0,\r
     "pullDirDeg": 290.0,\r
     "shape": "straight",\r
     "pathLocal": [\r
      [\r
       -1.66,\r
       0.0\r
      ],\r
      [\r
       1.62,\r
       0.0\r
      ]\r
     ],\r
     "path": [\r
      [\r
       0.096,\r
       -8.359\r
      ],\r
      [\r
       1.218,\r
       -11.441\r
      ]\r
     ],\r
     "halfLength": 1.2,\r
     "thickness": 0.189,\r
     "cornerRadius": 0.45,\r
     "sleeveLength": 0.5,\r
     "clampOwner": null,\r
     "iceCount": 0,\r
     "rodVisibleT": [\r
      -2.64,\r
      0.65\r
     ]\r
    },\r
    {\r
     "id": "P4",\r
     "levelGo": "Bar_Brown",\r
     "levelPid": "-8685463806517184860",\r
     "colour": 3,\r
     "colourName": "Brown",\r
     "ring": "R13",\r
     "origin": [\r
      2.675,\r
      -9.855\r
     ],\r
     "axisDeg": -110.0,\r
     "pullDirDeg": 250.0,\r
     "shape": "straight",\r
     "pathLocal": [\r
      [\r
       -1.6,\r
       0.0\r
      ],\r
      [\r
       1.63,\r
       0.0\r
      ]\r
     ],\r
     "path": [\r
      [\r
       3.222,\r
       -8.351\r
      ],\r
      [\r
       2.118,\r
       -11.387\r
      ]\r
     ],\r
     "halfLength": 1.2,\r
     "thickness": 0.189,\r
     "cornerRadius": 0.45,\r
     "sleeveLength": 0.5,\r
     "clampOwner": null,\r
     "iceCount": 0,\r
     "rodVisibleT": [-2.51, 0.59]\r
    }\r
   ],\r
   "orphanSleeves": [],\r
   "carrots": [\r
    {\r
     "ring": "R2",\r
     "pos": [\r
      0.005,\r
      5.773\r
     ]\r
    },\r
    {\r
     "ring": "R11",\r
     "pos": [\r
      -3.401,\r
      -8.152\r
     ]\r
    },\r
    {\r
     "ring": "R10",\r
     "pos": [\r
      3.434,\r
      -4.708\r
     ]\r
    }\r
   ],\r
   "removedFromGameLevel": [\r
    {\r
     "kind": "bar",\r
     "levelGo": "Bar_Purple",\r
     "colour": 9,\r
     "clampOwner": "Ring_Pink"\r
    },\r
    {\r
     "kind": "ring",\r
     "levelGo": "Ring_Pink",\r
     "colour": 8,\r
     "centre": [\r
      3.141,\r
      -1.22\r
     ],\r
     "links": []\r
    }\r
   ]\r
  },\r
  "P2": {\r
   "board": "P2",\r
   "levelPrefab": "Level26",\r
   "LevelID": 25,\r
   "cameraOrthoSize": 17.5,\r
   "timerSec": 37,\r
   "game": {\r
    "timerSec": 90,\r
    "difficulty": "hard (LevelData Level_ID 25; prefab isHardLevel=0)"\r
   },\r
   "creativeView": {\r
    "frame": [\r
     1080,\r
     1920\r
    ],\r
    "pxPerUnit": 88.863,\r
    "rotDeg": -0.063,\r
    "levelOriginPx": [\r
     558.6,\r
     686.7\r
    ],\r
    "levelPointAtFrameCentre": [\r
     -0.209,\r
     -3.075\r
    ],\r
    "equivalentOrthoSizeOn1080x1920": 10.803\r
   },\r
   "rings": [\r
    {\r
     "id": "blueTL",\r
     "levelGo": "Ring_Blue",\r
     "levelPid": "8100833975626522221",\r
     "colour": 2,\r
     "colourName": "Blue",\r
     "centre": [\r
      -3.187,\r
      3.772\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 262.5,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 210.0,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      275.1,\r
      348.6\r
     ],\r
     "fitResidualPx": 2.69,\r
     "game": {\r
      "gapCentreDeg": 133.0,\r
      "gapStartDeg": 80.5\r
     }\r
    },\r
    {\r
     "id": "redTop",\r
     "levelGo": "Ring_Red",\r
     "levelPid": "-2955056978886304147",\r
     "colour": 10,\r
     "colourName": "Red",\r
     "centre": [\r
      0.175,\r
      3.234\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 46.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 353.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      573.4,\r
      398.9\r
     ],\r
     "fitResidualPx": 1.14\r
    },\r
    {\r
     "id": "indigoTR",\r
     "levelGo": "Ring_DeepPurple",\r
     "levelPid": "4883462100397678189",\r
     "colour": 4,\r
     "colourName": "DeepPurple",\r
     "centre": [\r
      3.506,\r
      3.939\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": true,\r
     "gapCentreDeg": null,\r
     "gapSizeDeg": null,\r
     "gapStartDeg": null,\r
     "iceCount": 0,\r
     "carrot": true,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      869.8,\r
      337.5\r
     ],\r
     "fitResidualPx": 0.86\r
    },\r
    {\r
     "id": "orangeUL",\r
     "levelGo": "Ring_Orange",\r
     "levelPid": "-1493347092824301971",\r
     "colour": 7,\r
     "colourName": "Orange",\r
     "centre": [\r
      -3.99,\r
      0.463\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 180.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 127.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      205.1,\r
      645.8\r
     ],\r
     "fitResidualPx": 1.21\r
    },\r
    {\r
     "id": "tealR",\r
     "levelGo": "Ring_Turquoise",\r
     "levelPid": "8940644934801841773",\r
     "colour": 11,\r
     "colourName": "Turquoise",\r
     "centre": [\r
      2.805,\r
      0.607\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 140.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 87.5,\r
     "iceCount": 0,\r
     "carrot": true,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      808.4,\r
      634.6\r
     ],\r
     "fitResidualPx": 1.64\r
    },\r
    {\r
     "id": "greenL",\r
     "levelGo": "Ring_Green",\r
     "levelPid": "-472981987465077139",\r
     "colour": 5,\r
     "colourName": "Green",\r
     "centre": [\r
      -4.887,\r
      -2.821\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 180.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 127.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      124.9,\r
      937.8\r
     ],\r
     "fitResidualPx": 1.24\r
    },\r
    {\r
     "id": "orangeMid",\r
     "levelGo": "Ring_Purple",\r
     "levelPid": "-199833307087675795",\r
     "colour": 7,\r
     "colourName": "Orange",\r
     "centre": [\r
      -1.344,\r
      -3.404\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 296.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 243.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      438.8,\r
      988.8\r
     ],\r
     "fitResidualPx": 0.27\r
    },\r
    {\r
     "id": "pink",\r
     "levelGo": "Ring_Pink",\r
     "levelPid": "-2378964322569593235",\r
     "colour": 8,\r
     "colourName": "Pink",\r
     "centre": [\r
      1.987,\r
      -2.698\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 0.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 307.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      733.9,\r
      927.6\r
     ],\r
     "fitResidualPx": 1.37\r
    },\r
    {\r
     "id": "purpleBL",\r
     "levelGo": "Ring_Yellow",\r
     "levelPid": "-1408945426917859731",\r
     "colour": 9,\r
     "colourName": "Purple",\r
     "centre": [\r
      -3.6,\r
      -5.95\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 270.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 217.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": {\r
      "levelGo": "Key_Yellow",\r
      "colour": 14,\r
      "colourName": "Yellow",\r
      "localPos": [\r
       0.226,\r
       1.28\r
      ],\r
      "angleOnRingDeg": 79.99,\r
      "length": 2.07\r
     },\r
     "lock": null,\r
     "refPx": [\r
      238.5,\r
      1211.5\r
     ],\r
     "fitResidualPx": 3.61\r
    },\r
    {\r
     "id": "brown",\r
     "levelGo": "Ring_Brown",\r
     "levelPid": "-3351745020433441171",\r
     "colour": 3,\r
     "colourName": "Brown",\r
     "centre": [\r
      -0.5,\r
      -7.4\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 65.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 12.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      513.6,\r
      1346.4\r
     ],\r
     "fitResidualPx": 2.16\r
    },\r
    {\r
     "id": "purpleBR",\r
     "levelGo": "Ring_Purple",\r
     "levelPid": "1034402683509431917",\r
     "colour": 9,\r
     "colourName": "Purple",\r
     "centre": [\r
      3.2,\r
      -7.3\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": false,\r
     "gapCentreDeg": 326.0,\r
     "gapSizeDeg": 105.0,\r
     "gapStartDeg": 273.5,\r
     "iceCount": 0,\r
     "carrot": false,\r
     "key": null,\r
     "lock": {\r
      "levelGo": "Lock_Yellow",\r
      "colour": 14,\r
      "colourName": "Yellow",\r
      "localPos": [\r
       -0.314,\r
       -1.261\r
      ],\r
      "angleOnRingDeg": 256.02,\r
      "height": 1.65\r
     },\r
     "refPx": [\r
      842.3,\r
      1335.5\r
     ],\r
     "fitResidualPx": 0.23\r
    },\r
    {\r
     "id": "greenBot",\r
     "levelGo": "Ring_Green",\r
     "levelPid": "-8857024132655194515",\r
     "colour": 5,\r
     "colourName": "Green",\r
     "centre": [\r
      -2.25,\r
      -10.35\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": true,\r
     "gapCentreDeg": null,\r
     "gapSizeDeg": null,\r
     "gapStartDeg": null,\r
     "iceCount": 0,\r
     "carrot": true,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      358.4,\r
      1606.9\r
     ],\r
     "fitResidualPx": 1.02\r
    },\r
    {\r
     "id": "frozen",\r
     "levelGo": "Ring_Brown",\r
     "levelPid": "-7091272961097965971",\r
     "colour": 3,\r
     "colourName": "Brown",\r
     "centre": [\r
      -0.628,\r
      -0.075\r
     ],\r
     "radius": 1.3,\r
     "thickness": 0.197,\r
     "closed": true,\r
     "gapCentreDeg": null,\r
     "gapSizeDeg": null,\r
     "gapStartDeg": null,\r
     "iceCount": 6,\r
     "carrot": false,\r
     "key": null,\r
     "lock": null,\r
     "refPx": [\r
      502.4,\r
      693.1\r
     ],\r
     "fitResidualPx": 0.43,\r
     "game": {\r
      "iceCount": 9\r
     }\r
    }\r
   ],\r
   "links": [\r
    {\r
     "id": "C2",\r
     "owner": "redTop",\r
     "held": "blueTL",\r
     "angleOnHeldDeg": 351.0,\r
     "sleeveAngleOnOwnerDeg": 170.85,\r
     "sleeveCentre": [\r
      -1.903,\r
      3.569\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.9\r
    },\r
    {\r
     "id": "C3",\r
     "owner": "indigoTR",\r
     "held": "redTop",\r
     "angleOnHeldDeg": 12.0,\r
     "sleeveAngleOnOwnerDeg": 191.92,\r
     "sleeveCentre": [\r
      1.447,\r
      3.504\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.5\r
    },\r
    {\r
     "id": "C4",\r
     "owner": "indigoTR",\r
     "held": "tealR",\r
     "angleOnHeldDeg": 78.0,\r
     "sleeveAngleOnOwnerDeg": 258.19,\r
     "sleeveCentre": [\r
      3.075,\r
      1.879\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 3.6\r
    },\r
    {\r
     "id": "C5",\r
     "owner": "orangeUL",\r
     "held": "blueTL",\r
     "angleOnHeldDeg": 256.0,\r
     "sleeveAngleOnOwnerDeg": 76.58,\r
     "sleeveCentre": [\r
      -3.501,\r
      2.511\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 0.7\r
    },\r
    {\r
     "id": "C6",\r
     "owner": "tealR",\r
     "held": "pink",\r
     "angleOnHeldDeg": 76.0,\r
     "sleeveAngleOnOwnerDeg": 256.16,\r
     "sleeveCentre": [\r
      2.301,\r
      -1.437\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.6\r
    },\r
    {\r
     "id": "C7",\r
     "owner": "greenL",\r
     "held": "orangeUL",\r
     "angleOnHeldDeg": 255.0,\r
     "sleeveAngleOnOwnerDeg": 74.55,\r
     "sleeveCentre": [\r
      -4.326,\r
      -0.793\r
     ],\r
     "stemLength": 0.804,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 0.7\r
    },\r
    {\r
     "id": "C8",\r
     "owner": "pink",\r
     "held": "orangeMid",\r
     "angleOnHeldDeg": 12.0,\r
     "sleeveAngleOnOwnerDeg": 191.95,\r
     "sleeveCentre": [\r
      -0.072,\r
      -3.134\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.0\r
    },\r
    {\r
     "id": "C9",\r
     "owner": "pink",\r
     "held": "purpleBR",\r
     "angleOnHeldDeg": 101.0,\r
     "sleeveAngleOnOwnerDeg": 286.18,\r
     "sleeveCentre": [\r
      2.952,\r
      -6.024\r
     ],\r
     "stemLength": 2.163,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 20.0\r
    },\r
    {\r
     "id": "C10",\r
     "owner": "purpleBL",\r
     "held": "greenL",\r
     "angleOnHeldDeg": 292.0,\r
     "sleeveAngleOnOwnerDeg": 112.58,\r
     "sleeveCentre": [\r
      -4.4,\r
      -4.026\r
     ],\r
     "stemLength": 0.783,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.4\r
    },\r
    {\r
     "id": "C11",\r
     "owner": "purpleBL",\r
     "held": "orangeMid",\r
     "angleOnHeldDeg": 229.0,\r
     "sleeveAngleOnOwnerDeg": 48.12,\r
     "sleeveCentre": [\r
      -2.197,\r
      -4.385\r
     ],\r
     "stemLength": 0.802,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 2.4\r
    },\r
    {\r
     "id": "C12",\r
     "owner": "brown",\r
     "held": "purpleBL",\r
     "angleOnHeldDeg": 335.0,\r
     "sleeveAngleOnOwnerDeg": 154.89,\r
     "sleeveCentre": [\r
      -2.422,\r
      -6.499\r
     ],\r
     "stemLength": 0.822,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 0.7\r
    },\r
    {\r
     "id": "C13",\r
     "owner": "greenBot",\r
     "held": "brown",\r
     "angleOnHeldDeg": 239.0,\r
     "sleeveAngleOnOwnerDeg": 59.52,\r
     "sleeveCentre": [\r
      -1.17,\r
      -8.514\r
     ],\r
     "stemLength": 0.83,\r
     "iceSleeve": false,\r
     "refSleeveResidualPx": 0.8\r
    },\r
    {\r
     "id": "C14",\r
     "owner": "frozen",\r
     "held": "redTop",\r
     "angleOnHeldDeg": 256.0,\r
     "sleeveAngleOnOwnerDeg": 76.58,\r
     "sleeveCentre": [\r
      -0.139,\r
      1.973\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": true,\r
     "refSleeveResidualPx": 7.9\r
    },\r
    {\r
     "id": "C15",\r
     "owner": "frozen",\r
     "held": "orangeUL",\r
     "angleOnHeldDeg": 351.0,\r
     "sleeveAngleOnOwnerDeg": 170.85,\r
     "sleeveCentre": [\r
      -2.706,\r
      0.26\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": true,\r
     "refSleeveResidualPx": 8.2\r
    },\r
    {\r
     "id": "C16",\r
     "owner": "frozen",\r
     "held": "orangeMid",\r
     "angleOnHeldDeg": 78.0,\r
     "sleeveAngleOnOwnerDeg": 257.78,\r
     "sleeveCentre": [\r
      -1.074,\r
      -2.132\r
     ],\r
     "stemLength": 0.805,\r
     "iceSleeve": true,\r
     "refSleeveResidualPx": 8.1\r
    }\r
   ],\r
   "bars": [\r
    {\r
     "id": "P2",\r
     "levelGo": "Bar_Orange",\r
     "levelPid": "7859236797090324077",\r
     "colour": 7,\r
     "colourName": "Orange",\r
     "ring": "purpleBR",\r
     "origin": [\r
      5.75,\r
      -8.75\r
     ],\r
     "axisDeg": -38.7,\r
     "pullDirDeg": 321.3,\r
     "shape": "L",\r
     "pathLocal": [\r
      [\r
       -2.31,\r
       0.0\r
      ],\r
      [\r
       2.95,\r
       0.0\r
      ],\r
      [\r
       2.95,\r
       -1.35\r
      ]\r
     ],\r
     "path": [\r
      [\r
       3.947,\r
       -7.306\r
      ],\r
      [\r
       8.052,\r
       -10.594\r
      ],\r
      [\r
       7.208,\r
       -11.648\r
      ]\r
     ],\r
     "halfLength": 1.2,\r
     "thickness": 0.189,\r
     "cornerRadius": 0.3,\r
     "sleeveLength": 0.5,\r
     "clampOwner": null,\r
     "iceCount": 0,\r
     "rodVisibleT": [\r
      -2.44,\r
      null\r
     ]\r
    },\r
    {\r
     "id": "P1",\r
     "levelGo": "Bar_Blue",\r
     "levelPid": "5975147794260188781",\r
     "colour": 2,\r
     "colourName": "Blue",\r
     "ring": "brown",\r
     "origin": [\r
      0.26,\r
      -6.06\r
     ],\r
     "axisDeg": 60.0,\r
     "pullDirDeg": 60.0,\r
     "shape": "straight",\r
     "pathLocal": [\r
      [\r
       -1.6,\r
       0.0\r
      ],\r
      [\r
       1.2,\r
       0.0\r
      ]\r
     ],\r
     "path": [\r
      [\r
       -0.54,\r
       -7.446\r
      ],\r
      [\r
       0.86,\r
       -5.021\r
      ]\r
     ],\r
     "halfLength": 1.2,\r
     "thickness": 0.189,\r
     "cornerRadius": 0.45,\r
     "sleeveLength": 0.5,\r
     "clampOwner": null,\r
     "iceCount": 0,\r
     "rodVisibleT": [\r
      -2.51,\r
      0.56\r
     ]\r
    }\r
   ],\r
   "orphanSleeves": [\r
    {\r
     "owner": "redTop",\r
     "pos": [\r
      -0.229,\r
      5.3\r
     ],\r
     "axisDeg": 12.5,\r
     "note": "owner clamp (BuildOwnerClamp) of the removed Bar_Yellow; visible in the creative as a sleeve that holds nothing; rigid with its owner"\r
    }\r
   ],\r
   "carrots": [\r
    {\r
     "ring": "indigoTR",\r
     "pos": [\r
      3.44,\r
      3.93\r
     ]\r
    },\r
    {\r
     "ring": "tealR",\r
     "pos": [\r
      2.805,\r
      0.607\r
     ]\r
    },\r
    {\r
     "ring": "greenBot",\r
     "pos": [\r
      -2.28,\r
      -10.37\r
     ]\r
    }\r
   ],\r
   "removedFromGameLevel": [\r
    {\r
     "kind": "bar",\r
     "levelGo": "Bar_Pink",\r
     "colour": 8,\r
     "clampOwner": null\r
    },\r
    {\r
     "kind": "bar",\r
     "levelGo": "Bar_Yellow",\r
     "colour": 14,\r
     "clampOwner": "redTop"\r
    },\r
    {\r
     "kind": "bar",\r
     "levelGo": "Bar_Turquoise",\r
     "colour": 11,\r
     "clampOwner": null\r
    }\r
   ]\r
  }\r
 }\r
}`).boards,vv=[`Blue`,`Brown`,`Indigo`,`Green`,`Orange`,`Pink`,`Purple`,`Red`,`Turquoise`,`Yellow`],yv={Blue:`#33A0FA`,Brown:`#996B49`,Indigo:`#5731C4`,Green:`#90DF26`,Orange:`#FA9522`,Pink:`#FB6BD9`,Purple:`#905BFA`,Red:`#FA3C35`,Turquoise:`#18D8DD`,Yellow:`#FADC12`},bv={...yv},xv=`#FAF1D8`,Sv=`public/assets/textures/bg_game.webp`,Cv=`#D0C0B4`,wv=[{value:`auto`,name:`Auto fit to the level`},{value:`manual`,name:`Manual (Camera Position / Size)`}],Tv=[{value:`direct`,name:`Direct (skip end card)`},{value:`endcard`,name:`Show end card`}];function Ev(e,t,n,r){var i;return{[`${e}Text`]:new mv(`${t}: Text`,{text:r.content,fontFamily:(i=r.font)==null?`Lilita One`:i,fontSize:r.size,fontColor:r.color,strokeColor:r.stroke,strokeWidth:r.strokeWidth,alignment:`center`},n),[`${e}Pos`]:new uv(`${t}: Position`,{x:r.x,y:r.y},{min:0,max:1080,step:1},{min:0,max:1920,step:1},void 0,n)}}function Dv(e,t,n,r){let i={};for(let a of vv)i[`${e}${a}`]=new sv(`${t} ${a}`,n[a],r);return i}function Ov(e,t,n,r,i){return{[`${e}Enabled`]:new ov(`${t} to Store`,!1,`Store Redirect`),[`${e}Value`]:new av(`${t}: ${n}`,r,i,`Store Redirect`),[`${e}Mode`]:new dv(`${t}: Action`,`direct`,Tv,`Store Redirect`)}}var kv=e=>JSON.stringify(JSON.parse(e)),Av=(e,t,n)=>({min:e,max:t,step:n}),jv={level:new av(`Level To Play (row # in Levels)`,1,{min:1,max:50,step:1},`Level`),levels:new pv(`Levels`,new fv(`Level`,{levelName:new cv(`Level Name`,``),levelJson:new cv(`Level JSON`,``)}),[{levelName:`P1 (game Level14)`,levelJson:JSON.stringify(_v.P1)},{levelName:`P2 (game Level26)`,levelJson:JSON.stringify(_v.P2)},{levelName:`P1 (client export)`,levelJson:kv(hv)},{levelName:`P2 (client export)`,levelJson:kv(gv)}],1,50,`Level`),timerDuration:new av(`Timer Duration (s)`,60,{min:5,max:180,step:1},`Difficulty`),frozenCounter:new av(`Frozen Counter Value`,6,{min:1,max:12,step:1},`Difficulty`),interactionSpeed:new av(`Interaction Speed`,1,{min:.25,max:3,step:.05},`Difficulty`),feedbackText:new ov(`Feedback Text (Good! / Great! ...)`,!0,`Combo Text`),timerWarningSec:new av(`Timer Warning (s left)`,5,{min:1,max:15,step:1},`Difficulty`),comboWindow:new av(`Combo Start Window (s)`,3.5,{min:1,max:10,step:.1},`Difficulty`),comboStep:new av(`Combo Step Window (s)`,1.6,{min:.5,max:5,step:.1},`Difficulty`),tutorialHand:new ov(`Tutorial Hand`,!0,`Tutorial`),tutorialHandScale:new av(`Tutorial Hand Size (x game size)`,1,{min:.4,max:2.5,step:.05},`Tutorial`),backgroundColor:new sv(`Background Color (behind the image / when it is empty)`,xv,`Visuals`),backgroundImage:new lv(`Background Image (fills the screen)`,Sv,`Visuals`),...Dv(`ring`,`Ring`,yv,`Ring Colors`),...Dv(`pencil`,`Pencil`,bv,`Pencil Colors`),metalColor:new sv(`Metal (sleeves, clamps)`,`#A0A2A9`,`Visuals`),iceColor:new sv(`Ice`,`#8ED3FC`,`Visuals`),goldColor:new sv(`Gold (carrot)`,`#F2A824`,`Visuals`),cameraMode:new dv(`Camera Mode`,`auto`,wv,`Camera`),cameraPosition:new uv(`Camera Position (X / Y / Z, manual)`,{x:0,y:22,z:0},Av(-100,100,.1),Av(-100,100,.1),Av(-100,100,.1),`Camera`),cameraRotation:new uv(`Camera Rotation (X / Y / Z deg)`,{x:-90,y:0,z:0},Av(-180,180,1),Av(-180,180,1),Av(-180,180,1),`Camera`),cameraOrthographic:new ov(`Orthographic Camera`,!0,`Camera`),cameraSize:new av(`Camera Size / Zoom (manual)`,14.5,{min:1,max:60,step:.1},`Camera`),sfxEnabled:new ov(`SFX Enabled`,!0,`Audio`),musicEnabled:new ov(`Music Enabled`,!0,`Audio`),sfxVolume:new av(`SFX Volume`,1,{min:0,max:1,step:.05},`Audio`),musicVolume:new av(`Music Volume`,.5,{min:0,max:1,step:.05},`Audio`),...Ev(`timer`,`Timer`,`HUD`,{content:`{mm}:{ss}`,size:88,x:562,y:162,font:`Fredoka One`,color:`#654527`,stroke:`#FEECC7`,strokeWidth:3}),...Ev(`outOfTime`,`Out Of Time Title`,`Out Of Time`,{content:`Out Of Time!`,size:104,x:540,y:1010,color:`#FFFFFF`,stroke:`#0E00FF`,strokeWidth:7}),...Ev(`endTitle`,`End Card Title`,`End Card`,{content:`Level Complete!`,size:108,x:540,y:1010,color:`#FFFFFF`,stroke:`#0E00FF`,strokeWidth:8}),...Ev(`endSubtitle`,`End Card Subtitle`,`End Card`,{content:`Play the full game!`,size:58,x:540,y:1130,color:`#FFFFFF`,stroke:`#0E00FF`,strokeWidth:4}),...Ev(`endCta`,`End Card CTA Label`,`End Card`,{content:`PLAY NOW`,size:84,x:540,y:1480,color:`#FFFFFF`,stroke:`#3E0C00`,strokeWidth:5}),...Ev(`comboGood`,`Combo Good`,`Combo Text`,{content:`Good!`,size:130,x:540,y:1080,color:`#55B422`,stroke:`#FFFFFF`,strokeWidth:12}),...Ev(`comboGreat`,`Combo Great`,`Combo Text`,{content:`Great!`,size:125,x:540,y:1080,color:`#2CABF6`,stroke:`#FFFFFF`,strokeWidth:11}),...Ev(`comboPerfect`,`Combo Perfect`,`Combo Text`,{content:`Perfect!`,size:105,x:540,y:1080,color:`#F7B012`,stroke:`#FFFFFF`,strokeWidth:9}),...Ev(`comboExcellent`,`Combo Excellent`,`Combo Text`,{content:`Excellent!`,size:90,x:540,y:1080,color:`#AA6EF2`,stroke:`#FFFFFF`,strokeWidth:8}),grayscale:new ov(`Grayscale`,!1,`Visuals`),...Ov(`redirectMoves`,`X Correct Moves`,`Correct Moves`,5,{min:1,max:40,step:1}),...Ov(`redirectTaps`,`X Taps`,`Taps`,10,{min:1,max:200,step:1}),...Ov(`redirectSeconds`,`X Seconds`,`Seconds`,15,{min:1,max:180,step:1}),...Ov(`redirectProgress`,`X Puzzle Progress`,`Progress %`,50,{min:1,max:100,step:1}),redirectCompleteEnabled:new ov(`Gameplay Complete to Store`,!1,`Store Redirect`),redirectCompleteMode:new dv(`Gameplay Complete: Action`,`direct`,Tv,`Store Redirect`),showEndCard:new ov(`Show End Card`,!0,`End Card`),endCardDelay:new av(`End Card Delay (s)`,.8,{min:0,max:5,step:.1},`End Card`)};function Mv(e,t){var n;if(e.length===1)return e[0];let r=Number(t);return!Number.isInteger(r)||r<1||(n=e[r-1])==null?null:n}function Nv(e=e=>console.warn(e)){let t=new Set,n=n=>{t.has(n)||(t.add(n),e(n))};return(e,t,r)=>{let i=Mv(e,t);if(!i)return n(`[levels] no row ${t} in the Levels table (${e.length} rows): using the bundled board`),r;if(i.levelJson.trim()===``)return n(`[levels] row '${i.levelName}' has an empty levelJson: using the bundled board`),r;let a;try{a=JSON.parse(i.levelJson)}catch(e){return n(`[levels] row '${i.levelName}': levelJson is not valid JSON (${e instanceof Error?e.message:String(e)}): using the bundled board`),r}try{if(typeof a==`object`&&a&&Array.isArray(a.rings))return L(a,t);let{board:e,warnings:o}=We(a,t,{timerSec:r.timerSec,levelPrefab:`Level:${i.levelName.trim()||t}`});for(let e of o)n(`[levels] row '${i.levelName}': ${e}`);return e}catch(e){return n(`[levels] row '${i.levelName}': ${e instanceof Error?e.message:String(e)}: using the bundled board`),r}}}var Pv=/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;function Fv(e){if(typeof e!=`string`)return null;let t=e.trim();if(!Pv.test(t))return null;let n=t.slice(1);return n.length===3&&(n=n.split(``).map(e=>e+e).join(``)),`#${n.slice(0,6).toUpperCase()}`}function Iv(e){let t=typeof e==`string`&&e.trim()!==``?Number(e):e;return typeof t==`number`&&Number.isFinite(t)?t:null}function Lv(e,t,n){let r=e;return typeof t==`number`&&(r=Math.max(t,r)),typeof n==`number`&&(r=Math.min(n,r)),r}function Rv(e,t){if(t==null)return e.default;switch(e.type){case`range`:{let n=Iv(t);return n===null?e.default:Lv(n,e.min,e.max)}case`number`:{let n=Iv(t);return n===null?e.default:n}case`boolean`:return typeof t==`boolean`?t:t===`true`||t===1?!0:t===`false`||t===0?!1:e.default;case`color`:var n;return(n=Fv(t))==null?e.default:n;case`text`:return typeof t==`string`?t:e.default;case`image`:return typeof t==`string`?t:typeof t==`object`&&t&&typeof t.url==`string`?t.url:e.default;case`select`:{var r;let n=String(t);return(r=e.options)!=null&&r.some(e=>e.value===n)?n:e.default}case`table`:{if(!Array.isArray(t))return e.default;let n=[];for(let e of t){if(typeof e!=`object`||!e)continue;let t=e,r=t.levelJson;n.push({levelName:typeof t.levelName==`string`?t.levelName:``,levelJson:typeof r==`string`?r:typeof r==`object`&&r?JSON.stringify(r):``})}return n}case`formatted_text`:return Hv(e.default,t);case`coordinates`:{var i,a,o,s,c,l;let n=(i=e.default)==null?{}:i,r=t;if(typeof t!=`object`)return e.default;let u=(a=(o=Iv(r.x))==null?n.x:o)==null?0:a,d=(s=(c=Iv(r.y))==null?n.y:c)==null?0:s,f=(l=Iv(r.z))==null?n.z:l;return f===void 0?{x:u,y:d}:{x:u,y:d,z:f}}default:return t}}var zv={min:8,max:400},Bv=60;function Vv(e){if(typeof e!=`string`)return``;for(let t of e.split(`,`)){let e=t.trim().replace(/^['"]|['"]$/g,``).trim();if(e)return e}return``}function Hv(e,t){var n,r;if(typeof t==`string`)return{...e,text:t};if(typeof t!=`object`||!t)return e;let i=t,a=Iv(i.fontSize),o=Iv(i.strokeWidth),s=typeof i.alignment==`string`?i.alignment.trim().toLowerCase():``;return{text:typeof i.text==`string`?i.text:e.text,fontFamily:Vv(i.fontFamily)||e.fontFamily,fontSize:a===null||a<=0?e.fontSize:Lv(a,zv.min,zv.max),fontColor:(n=Fv(i.fontColor))==null?e.fontColor:n,strokeColor:(r=Fv(i.strokeColor))==null?e.strokeColor:r,strokeWidth:o===null?e.strokeWidth:Lv(o,0,Bv),alignment:V_.includes(s)?s:e.alignment}}function Uv(e,t){let n={};for(let[r,i]of Object.entries(e)){let e;try{e=t(r)}catch{e=void 0}n[r]=Rv(i,e)}return n}function Wv(e){return{board:String(Math.max(1,Math.round(e.level))),timerSec:e.timerDuration>0?e.timerDuration:0,iceCountOverride:e.frozenCounter===6?0:Math.round(e.frozenCounter),interactionSpeed:e.interactionSpeed,timerWarningSec:Math.round(e.timerWarningSec),comboWindowS:e.comboWindow,comboStepS:e.comboStep}}function Gv(e,t){let n=t===`linen`?`linen`:`flat`,r=e.toUpperCase()===xv.toUpperCase();return{backgroundColor:n===`linen`&&r?Cv:e,backgroundStyle:n}}function Kv(e,t){let n=e,r={};for(let e of vv)r[e]=n[`${t}${e}`];return r}function qv(e){let t=typeof e==`string`?e.trim():``;return t?t.startsWith(`public/`)?`./${t.slice(7)}`:t:``}function Jv(e){var t,n;let r=Gv(e.backgroundColor,`flat`),i=e.cameraPosition,a=e.cameraRotation;return{backgroundColor:r.backgroundColor,backgroundStyle:r.backgroundStyle,backgroundImage:qv(e.backgroundImage),ringColors:Kv(e,`ring`),pencilColors:Kv(e,`pencil`),metalColor:e.metalColor,iceColor:e.iceColor,goldColor:e.goldColor,camera:{position:[i.x,i.y,(t=i.z)==null?0:t],rotationDeg:[a.x,a.y,(n=a.z)==null?0:n],orthographic:e.cameraOrthographic,autoFit:e.cameraMode!==`manual`,size:e.cameraSize},grayscale:e.grayscale}}function Yv(e,t){let n=e,r=n[`${t}Text`],i=jv[`${t}Text`].default,a=n[`${t}Pos`],o=(e,t)=>e.toUpperCase()===t.toUpperCase(),s={content:r.text,font:r.fontFamily,size:r.fontSize,x:a.x,y:a.y,align:r.alignment};return o(r.fontColor,i.fontColor)||(s.color=r.fontColor),o(r.strokeColor,i.strokeColor)||(s.strokeColor=r.strokeColor),r.strokeWidth!==i.strokeWidth&&(s.strokeWidth=r.strokeWidth),s}function Xv(e){let t={good:Yv(e,`comboGood`),great:Yv(e,`comboGreat`),perfect:Yv(e,`comboPerfect`),excellent:Yv(e,`comboExcellent`)};return{timer:Yv(e,`timer`),outOfTime:Yv(e,`outOfTime`),endTitle:Yv(e,`endTitle`),endSubtitle:Yv(e,`endSubtitle`),endCta:Yv(e,`endCta`),combo:t}}function Zv(e){return{sfxEnabled:e.sfxEnabled,musicEnabled:e.musicEnabled,sfxVolume:e.sfxVolume,musicVolume:e.musicVolume}}function Qv(e){return{feedbackText:e.feedbackText,tutorialHand:e.tutorialHand,tutorialHandScale:e.tutorialHandScale,showEndCard:e.showEndCard,endCardDelayS:e.endCardDelay,grayscale:e.grayscale}}var $v=e=>e===`endcard`?`endcard`:`direct`;function ey(e){return{correctMoves:{enabled:e.redirectMovesEnabled,value:e.redirectMovesValue,mode:$v(e.redirectMovesMode)},taps:{enabled:e.redirectTapsEnabled,value:e.redirectTapsValue,mode:$v(e.redirectTapsMode)},seconds:{enabled:e.redirectSecondsEnabled,value:e.redirectSecondsValue,mode:$v(e.redirectSecondsMode)},progress:{enabled:e.redirectProgressEnabled,value:e.redirectProgressValue,mode:$v(e.redirectProgressMode)},complete:{enabled:e.redirectCompleteEnabled,mode:$v(e.redirectCompleteMode)},showEndCard:e.showEndCard}}function ty(e){var t,n;let r=(t=e.win)==null?window:t,i=(n=e.pollMs)==null?1e3:n,a=()=>{var e;return(e=r.mainTheOneSdk)==null?r.mainVsdk:e},o=e=>{try{let t=a();return typeof(t==null?void 0:t.getParameterValue)==`function`?t.getParameterValue(e):void 0}catch{return}},s=()=>JSON.stringify(e.keys.map(o));return{get:o,subscribe(e){var t;let n=[],o=(t=r.mainTheOnePlayable)==null?r.mainPlayable:t;if(o){let t=o.onParameterUpdated,r=async n=>{try{await(t==null?void 0:t.call(o,n))}finally{e()}};o.onParameterUpdated=r,n.push(()=>{o.onParameterUpdated===r&&(o.onParameterUpdated=t)})}if(i>0){let t=s(),r=setInterval(()=>{if(!a())return;let n=s();n!==t&&(t=n,e())},i);n.push(()=>clearInterval(r))}return()=>n.forEach(e=>e())}}}function ny(e=ty({keys:Object.keys(jv)}),t=jv){let n=Uv(t,e.get),r=Nv(),i=new Set,a=e.subscribe(()=>{let r=Uv(t,e.get),a=n,o=r,s=Object.keys(o).filter(e=>JSON.stringify(o[e])!==JSON.stringify(a[e]));if(s.length!==0){n=r;for(let e of[...i])try{e(s)}catch(e){console.warn(`[settings] onChange listener threw`,e)}}});return{getValues:()=>n,getTuning:()=>Wv(n),getVisual:()=>Jv(n),getTexts:()=>Xv(n),getAudioFlags:()=>Zv(n),getUiFlags:()=>Qv(n),getRedirectConfig:()=>ey(n),resolveBoard:(e,t)=>r(n.levels,e,t),onChange(e){return i.add(e),()=>i.delete(e)},dispose(){a(),i.clear()}}}function ry(e){switch(e){case 1:return`good`;case 2:return`great`;case 3:return`perfect`;case 4:return`excellent`;default:return null}}var iy={good:{fill:[`#8BDB4F`,`#55B422`],outline:`#FFFFFF`,spriteId:`ui/word_good`},great:{fill:[`#6CCBFA`,`#2CABF6`],outline:`#FFFFFF`,spriteId:`ui/word_great`},perfect:{fill:[`#FFD25A`,`#F7B012`],outline:`#FFFFFF`,spriteId:`ui/word_perfect`},excellent:{fill:[`#C99BFA`,`#AA6EF2`],outline:`#FFFFFF`,spriteId:`ui/word_excellent`}},ay={good:`Good!`,great:`Great!`,perfect:`Perfect!`,excellent:`Excellent!`},oy={popMs:370,holdMs:550,fadeMs:450,popFrom:.55,driftPx:30,backS:3.08,popCurve:[.55,.8,.98,1.09,1.12,1.1,1.05,1,.975,.98,.992,1],soft:!0};function sy(e,t=1.70158){let n=Math.min(1,Math.max(0,e))-1;return 1+(t+1)*n*n*n+t*n*n}function cy(e,t){let n=t.popCurve;if(!n||n.length<2)return t.popFrom+(1-t.popFrom)*sy(e/t.popMs,t.backS);let r=Math.min(n.length-1,e/t.popMs*(n.length-1)),i=Math.min(n.length-2,Math.floor(r));return n[i]+(n[i+1]-n[i])*(r-i)}function ly(e=oy){return e.popMs+e.holdMs+e.fadeMs}function uy(e,t=oy){if(e<0||e>=ly(t))return null;let n=t.popMs+t.holdMs;if(t.soft){let r=1-e/ly(t),i=e<=n?0:(e-n)/t.fadeMs;return{scale:(e<t.popMs?cy(e,t):1)*(1+.06*i*i),dy:-t.driftPx*(1-r*r*r),alpha:1-i*i}}return{scale:e<t.popMs?cy(e,t):1,dy:-t.driftPx*Math.min(1,e/n),alpha:e<=n?1:1-(e-n)/t.fadeMs}}var dy=(e,t,n,r)=>({content:e,font:`Lilita One`,size:t,x:n,y:r,align:`center`}),fy={timer:{...dy(`{mm}:{ss}`,88,562,162),font:`Fredoka One`},outOfTime:dy(`Out Of Time!`,104,540,1010),endTitle:dy(`Level Complete!`,108,540,1010),endSubtitle:dy(`Play the full game!`,58,540,1130),endCta:dy(`PLAY NOW`,84,540,1480),combo:{good:dy(`Good!`,130,540,1080),great:dy(`Great!`,125,540,1080),perfect:dy(`Perfect!`,105,540,1080),excellent:dy(`Excellent!`,90,540,1080)}};function py(e,t){let n=Math.max(1,e),r=Math.max(1,t),i=Math.min(n/W_,r/G_);return{width:n,height:r,scale:i,offsetX:(n-W_*i)/2,offsetY:(r-G_*i)/2}}var my=.065;function hy(e,t){return!(e>0)||!(t>0)?0:t/e>=2?Math.round(t*my):0}function gy(e,t,n,r=10){let i=t*e.scale,a=n+r;return i>=a?0:a-i}function _y(e,t,n){return`translate(${vy(e)}px, ${vy(t)}px) scale(${vy(n,5)})`}function vy(e,t=2){let n=10**t;return Math.round(e*n)/n}var yy=new WeakMap,by=class e{static forHost(t){let n=yy.get(t);return n||(n=new e(t),yy.set(t,n)),n}constructor(e){this.layers=[],this.safe={top:0,bottom:0},this.safeOverride=null,this.layoutListeners=new Set,this.host=e,this.probe=document.createElement(`div`),this.probe.style.cssText=`position:absolute;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)`,e.appendChild(this.probe),this.layout=py(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight);let t=()=>this.relayout();window.addEventListener(`resize`,t),window.addEventListener(`orientationchange`,t)}get safeArea(){var e;return(e=this.safeOverride)==null?this.safe:e}setSafeArea(e){this.safeOverride=e,this.relayout()}attachLayer(e,t=()=>0,n=this.host){let r=document.createElement(`div`);return r.style.cssText=`position:absolute;left:0;top:0;width:${W_}px;height:${G_}px;transform-origin:0 0;pointer-events:none`,n.appendChild(r),this.layers.push({el:r,anchor:e,topY:t}),this.apply(),r}onLayout(e){return this.layoutListeners.add(e),()=>this.layoutListeners.delete(e)}detachLayer(e){this.layers=this.layers.filter(t=>t.el!==e),e.remove()}relayout(){let e=this.host.clientWidth||window.innerWidth,t=this.host.clientHeight||window.innerHeight;this.layout=py(e,t);let n=getComputedStyle(this.probe),r=parseFloat(n.paddingTop)||0;this.safe={top:r>0?r:hy(e,t),bottom:parseFloat(n.paddingBottom)||0},this.apply()}apply(){let{layout:e}=this,t=this.safeArea.top;for(let n of this.layers){let r=n.anchor===`center`?e.offsetY:gy(e,n.topY(),t);n.el.style.transform=_y(e.offsetX,r,e.scale)}for(let e of[...this.layoutListeners])e()}};function xy(e){return`'${e}', 'Arial Rounded MT Bold', 'Arial Black', 'Segoe UI Black', Impact, 'Helvetica Neue', sans-serif`}function Sy(e,t,n=16){let r=[];for(let i=0;i<n;i++){let a=i/n*Math.PI*2;r.push(`${(Math.cos(a)*t).toFixed(2)}px ${(Math.sin(a)*t).toFixed(2)}px 0 ${e}`)}return r.join(`,`)}function Cy(e,t,n,r=16){let i=[];for(let a=0;a<r;a++){let o=a/r*Math.PI*2;i.push(`${(Math.cos(o)*t).toFixed(2)}px ${(Math.sin(o)*t+n).toFixed(2)}px 0 ${e}`)}return i.join(`,`)}function wy(e,t){let n=e.createElement(`div`);n.style.cssText=`position:relative;display:inline-block;white-space:nowrap;line-height:1.05;text-align:center`;let r=t.outlineWidth>0,i=r?[Sy(t.outline,t.outlineWidth)]:[];t.extrude&&i.push(Cy(t.extrude.color,Math.max(0,t.outlineWidth),t.extrude.depth)),t.drop&&i.push(t.drop);let a=e.createElement(`span`);a.style.cssText=`display:block;color:${r?t.outline:t.fill[1]};text-shadow:${i.join(`,`)||`none`}`;let o=e.createElement(`span`);return o.style.cssText=`position:absolute;left:0;top:0;right:0;display:block;color:${t.fill[1]};background:linear-gradient(180deg,${t.fill[0]} 0%,${t.fill[1]} 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent`,n.append(a,o),{root:n,setText(e){a.textContent=e,o.textContent=e},setFont(e,t){n.style.fontFamily=xy(e),n.style.fontSize=`${t}px`}}}function Ty(e=`center`){return e===`left`?`translate(0,-50%)`:e===`right`?`translate(-100%,-50%)`:`translate(-50%,-50%)`}function Ey(e,t,n,r=`center`){e.style.position=`absolute`,e.style.width=`max-content`,e.style.left=`${t}px`,e.style.top=`${n}px`,e.style.transform=Ty(r),e.style.transformOrigin=r===`left`?`0 50%`:r===`right`?`100% 50%`:`50% 50%`,e.style.textAlign=r}function Dy(e,t){var n,r;return{...e,fill:t.color?[t.color,t.color]:e.fill,outline:(n=t.strokeColor)==null?e.outline:n,outlineWidth:(r=t.strokeWidth)==null?e.outlineWidth:r}}function Oy(e,t){e.setText(t.content),e.setFont(t.font,t.size),Ey(e.root,t.x,t.y,t.align)}var ky={good:359,great:369,perfect:372,excellent:426};function Ay(e,t,n){let r=t.color!==void 0||t.strokeColor!==void 0||t.strokeWidth!==void 0;return!!n&&!r&&t.content===ay[e]&&t.font===`Lilita One`}var jy=class{constructor(e,t={}){var n,r,i,a;this.items=new Map,this.active=null,this.startMs=0,this.raf=0,this.loop=()=>{if(!this.active)return;let e=performance.now()-this.startMs;e>=ly(this.timing)?this.hide():(this.render(e),this.raf=requestAnimationFrame(this.loop))},this.stage=by.forHost(e),this.assets=(n=t.assets)==null?U_:n,this.texts=(r=t.texts)==null?fy.combo:r,this.enabled=(i=t.enabled)==null||i,this.timing=(a=t.timing)==null?oy:a,this.layer=this.stage.attachLayer(`center`),this.layer.dataset.comboLayer=``,this.build()}get element(){return this.layer}get current(){return this.active}setEnabled(e){this.enabled=e,e||this.hide()}setTexts(e){this.texts=e,this.hide(),this.build()}show(e){let t=ry(e);return!t||!this.enabled?null:(this.begin(t),this.startMs=performance.now(),this.loop(),t)}showAt(e,t){let n=ry(e);this.hide(),n&&(this.begin(n),this.render(t))}destroy(){this.hide(),this.stage.detachLayer(this.layer)}begin(e){this.hide(),this.active=e;let t=this.items.get(e);t&&(t.wrap.style.display=`block`)}hide(){if(this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.active){let e=this.items.get(this.active);e&&(e.wrap.style.display=`none`)}this.active=null}render(e){if(!this.active)return;let t=this.items.get(this.active),n=uy(e,this.timing);t&&(n?(t.wrap.style.opacity=String(n.alpha),t.wrap.style.transform=`${t.anchor} translateY(${n.dy.toFixed(2)}px) scale(${n.scale.toFixed(4)})`):this.hide())}build(){for(let e of this.items.values())e.wrap.remove();this.items.clear();for(let e of H_){let t=this.texts[e],n=iy[e],r=document.createElement(`div`);r.dataset.comboWord=e,r.style.cssText=`display:none;will-change:transform,opacity`,Ey(r,t.x,t.y,t.align);let i=wy(document,Dy({fill:n.fill,outline:n.outline,outlineWidth:Math.max(4,Math.round(t.size*.09)),drop:`0 ${Math.round(t.size*.06)}px ${Math.round(t.size*.1)}px rgba(0,0,0,.28)`},t));Oy(i,t),i.root.style.position=`relative`,i.root.style.left=`0`,i.root.style.top=`0`,i.root.style.transform=`none`,r.appendChild(i.root);let a=null,o=this.assets(n.spriteId);if(Ay(e,t,o)){a=new Image,a.alt=``,a.draggable=!1,a.style.cssText=`display:none;width:${Math.round(ky[e]*t.size/fy.combo[e].size)}px;height:auto`;let s=i.root;a.onload=()=>{a.style.display=`block`,s.style.display=`none`},a.onerror=()=>{console.warn(`[ui] combo sprite ${n.spriteId} failed to load; using text`),a.remove()},a.src=o,r.appendChild(a)}this.layer.appendChild(r),this.items.set(e,{wrap:r,anchor:Ty(t.align),text:i.root,img:a})}}},My={outline:`#0E00FF`,underlay:`#050094`},Ny={outline:`#3E0C00`,underlay:`#3C0B00`},Py=.6,Fy={x:540,y:520,w:640,h:411},Iy={x:540,y:842,w:150,h:175},Ly={w:393.2,h:196.6,size:62},Ry={top:320,bottom:1640};function zy(e,t,n,r,i){let a=t(n);if(!a)return null;let o=new Image;return o.alt=``,o.draggable=!1,o.dataset.ec=i,o.style.cssText=`display:none;position:absolute;left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;transform:translate(-50%,-50%);object-fit:contain;pointer-events:none`,o.onload=()=>{o.style.display=`block`},o.onerror=()=>console.warn(`[ui] ${n} failed to load`),o.src=a,e.appendChild(o),o}function By(e,t){var n;let r=t.setting.size,i=wy(document,Dy({fill:[`#FFFFFF`,`#FFFFFF`],outline:t.mat.outline,outlineWidth:Math.max(2,Math.round(r*((n=t.outlineRatio)==null?.07:n))),extrude:{color:t.mat.underlay,depth:Math.max(1,Math.round(r*.04))}},t.setting));return Oy(i,t.setting),i.root.style.whiteSpace=`pre`,i.root.style.lineHeight=`0.9`,t.qaLabel&&(i.root.dataset.qaLabel=t.qaLabel),e.appendChild(i.root),i.root}function Vy(e,t,n,r){let i=document.createElement(`div`);i.style.cssText=`position:absolute;left:0;top:0;width:1080px;height:1920px;pointer-events:none`,e.appendChild(i);let a=zy(i,t,`ui/logo`,Fy,`logo`);r.timeout&&zy(e,t,`ui/ec_timeout`,Iy,`timeout`);let o=By(e,{setting:n.title,mat:My,qaLabel:r.titleQa}),s=By(e,{setting:n.subtitle,mat:My,qaLabel:`end-subtitle`});return typeof i.animate==`function`&&i.animate([{transform:`translateY(0)`},{transform:`translateY(-12px)`},{transform:`translateY(0)`}],{duration:2600,iterations:1/0,easing:`ease-in-out`}),{logo:a,texts:[o,s]}}var Hy=620,Uy=140,Wy=`cubic-bezier(0.22, 1, 0.36, 1)`;function Gy(e){return[{transform:`${e} translateY(46px) scale(0.9)`,opacity:0},{transform:`${e} translateY(-4px) scale(1.04)`,opacity:1,offset:.6},{transform:`${e} translateY(0) scale(1)`,opacity:1}]}function Ky(e,t){if(typeof e.animate!=`function`||(e.animate([{opacity:0},{opacity:1}],{duration:260,easing:`ease-out`}),!t))return;let{logo:n,texts:r}=t;n&&n.animate([{transform:`translate(-50%,-50%) scale(0.55)`,opacity:0},{transform:`translate(-50%,-50%) scale(1.06)`,opacity:1,offset:.65},{transform:`translate(-50%,-50%) scale(1)`,opacity:1}],{duration:520,easing:`ease-out`}),r.forEach((e,t)=>{let n=e.style.transform||`translate(-50%,-50%)`;e.animate(Gy(n),{duration:Hy,delay:160+t*Uy,easing:Wy,fill:`backwards`})})}function qy(e,t,n=Ry){if(!(e.width>e.height))return{k:1,dy:0};let r=Math.max(1,e.height-t.top-t.bottom);return{k:Math.min(2.4,.94*r/e.scale/(n.bottom-n.top)),dy:(t.top-t.bottom)/2/e.scale}}function Jy(e,t){let{logo:n,texts:r}=e;n&&typeof n.animate==`function`&&n.animate([{transform:`translate(-50%,-50%) scale(0.55)`,opacity:0},{transform:`translate(-50%,-50%) scale(1.06)`,opacity:1,offset:.65},{transform:`translate(-50%,-50%) scale(1)`,opacity:1}],{duration:520,easing:`ease-out`}),r.slice(1).forEach((e,t)=>{if(typeof e.animate!=`function`)return;let n=e.style.transform||`translate(-50%,-50%)`;e.animate(Gy(n),{duration:Hy,delay:120+t*Uy,easing:Wy,fill:`backwards`})}),t&&typeof t.animate==`function`&&t.animate([{transform:`translate(-50%,-50%) scale(0.6)`,opacity:0},{transform:`translate(-50%,-50%) scale(1.08)`,opacity:1,offset:.7},{transform:`translate(-50%,-50%) scale(1)`,opacity:1}],{duration:420,delay:260,easing:`ease-out`,fill:`backwards`})}function Yy(e,t){let n=Ry,r=()=>{let{k:r,dy:i}=qy(t.layout,t.safeArea,n);e.style.transformOrigin=`540px ${(n.top+n.bottom)/2}px`,e.style.transform=r===1&&i===0?``:`translateY(${i.toFixed(2)}px) scale(${r.toFixed(4)})`};return r(),t.onLayout(r)}function Xy(e){let t=document.createElement(`div`);return t.style.cssText=`position:absolute;left:0;top:0;width:1080px;height:1920px;pointer-events:none`,e.appendChild(t),t}var Zy=`rf-ui-keyframes`;function Qy(e=document){if(e.getElementById(Zy))return;let t=e.createElement(`style`);t.id=Zy,t.textContent=`@keyframes rf-glow{0%{opacity:1}100%{opacity:.2}}@keyframes rf-cta{0%,100%{transform:translate(-50%,-50%) scale(var(--rf-s,1))}50%{transform:translate(-50%,-50%) scale(calc(var(--rf-s,1) * 1.07))}}@keyframes rf-cta-l{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.06)}}`,e.head.appendChild(t)}function $y(e,t,n=`translate(-50%,-50%)`){let r=e.offsetWidth,i=r>t&&r>0?t/r:1;e.style.transform=i<1?`${n} scale(${i.toFixed(4)})`:n}var eb=[`#FF3B3B`,`#FF9A1F`,`#FFD21F`,`#5BD33A`,`#1FD3E0`,`#2F8DFF`,`#8E4DFF`,`#FF5FB8`],tb=.408,nb=20,rb=55,ib=[0,.32],ab=2e3,ob=class{constructor(e){this.host=e,this.canvas=document.createElement(`canvas`),this.pieces=[],this.raf=0,this.last=0,this.t=0,this.fired=0,this.seed=12345,this.scale=1,this.dead=!1,this.tick=e=>{if(this.dead)return;let t=Math.min(.05,Math.max(0,(e-this.last)/1e3));for(this.last=e,this.t+=t;this.fired<ib.length&&ib[this.fired]<=this.t;)this.volley(),this.fired+=1;let n=this.canvas.getContext(`2d`);if(!n)return;n.clearRect(0,0,this.canvas.width,this.canvas.height);let r=this.canvas.width/Math.max(1,this.host.getBoundingClientRect().width),i=ab*this.scale*r,a=Math.exp(-.9*t),o=0;for(let e=0;e<this.pieces.length;e++){let r=this.pieces[e];if(r.age+=t,r.age>=r.life)continue;o+=1,r.vx*=a,r.vy=r.vy*a+i*t,r.x+=r.vx*t,r.y+=r.vy*t,r.rot+=r.spin*t;let s=r.age>r.life-.5?(r.life-r.age)/.5:1;n.save(),n.globalAlpha=s,n.translate(r.x,r.y),n.rotate(r.rot),n.scale(1,Math.cos(r.phase+r.age*r.flutter)),n.fillStyle=r.colour,n.fillRect(-r.w/2,-r.h/2,r.w,r.h),n.restore()}o>0||this.fired<ib.length?this.raf=requestAnimationFrame(this.tick):this.canvas.remove()},this.canvas.dataset.qaLabel=`confetti`,this.canvas.style.cssText=`position:absolute;inset:0;width:100%;height:100%;pointer-events:none`}start(){this.host.insertBefore(this.canvas,this.host.firstChild),this.resize(),this.last=performance.now(),this.raf=requestAnimationFrame(this.tick)}destroy(){this.dead=!0,this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.canvas.remove()}rand(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}resize(){let e=this.host.getBoundingClientRect(),t=Math.min(2,window.devicePixelRatio||1);this.canvas.width=Math.max(1,Math.round(e.width*t)),this.canvas.height=Math.max(1,Math.round(e.height*t)),this.scale=Math.min(e.width/1080,e.height/1920)}volley(){let e=this.canvas.width,t=this.canvas.height,n=e/Math.max(1,this.host.getBoundingClientRect().width),r=this.scale*n;for(let n of[-1,1]){let i=n<0?0:e,a=t*tb;for(let e=0;e<rb;e++){let e=(nb+(this.rand()-.5)*36)*Math.PI/180,t=(1e3+this.rand()*700)*r,o=(18+this.rand()*16)*r;this.pieces.push({x:i,y:a,vx:-n*Math.sin(e)*t,vy:-Math.cos(e)*t,rot:this.rand()*6.28,spin:(this.rand()-.5)*12,phase:this.rand()*6.28,flutter:6+this.rand()*6,w:o,h:o*(.55+this.rand()*.35),age:0,life:2.6+this.rand()*1.2,colour:eb[Math.floor(this.rand()*eb.length)]})}}}},sb=class{constructor(e,t,n={}){var r,i,a,o,s,c,l,u,d;this.host=e,this.onCta=t,this.el=null,this.layer=null,this.offFit=null,this.confetti=null,this.assets=(r=n.assets)==null?U_:r,this.texts={outOfTime:(i=(a=n.texts)==null?void 0:a.outOfTime)==null?fy.outOfTime:i,title:(o=(s=n.texts)==null?void 0:s.title)==null?fy.endTitle:o,subtitle:(c=(l=n.texts)==null?void 0:l.subtitle)==null?fy.endSubtitle:c,cta:(u=(d=n.texts)==null?void 0:d.cta)==null?fy.endCta:u},this.stage=by.forHost(e)}get visible(){return this.el!==null}setTexts(e){this.texts={...this.texts,...e}}show(e,t={}){if(this.el)return;Qy();let n=document.createElement(`div`);n.dataset.endCard=e,n.style.cssText=`position:absolute;inset:0;pointer-events:auto;touch-action:none;background:rgba(0,0,0,${Py})`,this.layer=this.stage.attachLayer(`center`,void 0,n);let r=Xy(this.layer);this.offFit=Yy(r,this.stage);let i=e===`lost`,a=Vy(r,this.assets,{title:i?this.texts.outOfTime:this.texts.title,subtitle:this.texts.subtitle},{timeout:i,titleQa:`end-title`}),o=this.buildCta();r.appendChild(o),this.host.appendChild(n),this.el=n;let s=[[`end-title`,i?this.texts.outOfTime:this.texts.title],[`end-subtitle`,this.texts.subtitle]];for(let[e,t]of s){let r=n.querySelector(`[data-qa-label="${e}"]`);r&&$y(r,940,Ty(t.align))}i&&t.afterOutOfTime?Jy(a,o):Ky(n,a),e===`won`&&(this.confetti=new ob(n),this.confetti.start())}destroy(){var e,t,n;(e=this.offFit)==null||e.call(this),this.offFit=null,(t=this.confetti)==null||t.destroy(),this.confetti=null,this.layer&&this.stage.detachLayer(this.layer),this.layer=null,(n=this.el)==null||n.remove(),this.el=null}buildCta(){var e,t,n;let r=this.texts.cta,i=r.size/Ly.size,a=Math.round(Ly.w*i),o=Math.round(Ly.h*i),s=(e=r.strokeWidth)==null?Math.max(2,r.size*.06):e,c=Math.round(o*.3),l=document.createElement(`button`);l.type=`button`,l.dataset.qaLabel=`cta`;let u=this.assets(`ui/ec_button`),d=`background:linear-gradient(180deg,#FFD23A 0%,#FF9A00 100%);border-radius:28px;box-shadow:0 8px 0 #B35A00;`;if(l.style.cssText=`position:absolute;left:${r.x}px;top:${r.y}px;width:${a}px;height:${o}px;box-sizing:border-box;padding:0 0 ${Math.round(o*.05)}px;border:0;cursor:pointer;color:${(t=r.color)==null?`#fff`:t};white-space:nowrap;pointer-events:auto;transform:translate(-50%,-50%);text-align:${r.align};padding-left:${r.align===`left`?c:0}px;padding-right:${r.align===`right`?c:0}px;font-family:${xy(r.font)};font-size:${r.size}px;line-height:1;text-shadow:${s>0?`${Sy((n=r.strokeColor)==null?Ny.outline:n,s)},`:``}0 ${Math.round(r.size*.05)}px 0 ${Ny.underlay};`+(u?`background:transparent;`:d)+`animation:rf-cta-l 1.1s ease-in-out infinite;-webkit-tap-highlight-color:transparent`,u){let e=new Image;e.alt=``,e.draggable=!1,e.dataset.ec=`cta-bg`,e.style.cssText=`position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0`,e.onerror=()=>{console.warn(`[ui] ui/ec_button failed to load; CSS button instead`),e.remove(),l.style.cssText+=d},e.src=u,l.appendChild(e)}let f=document.createElement(`span`);return f.textContent=r.content,f.style.cssText=`position:relative;z-index:1`,l.appendChild(f),l.addEventListener(`click`,()=>this.onCta()),l}},cb={"Lilita One":`font/lilita_one`,"Fredoka One":`font/fredoka_one`};async function lb(e,t=document){let n={};return await Promise.all(B_.map(async r=>{n[r]=!1;let i=e(cb[r]);if(!i)console.warn(`[ui] font "${r}" (${cb[r]}) is not in the manifest; falling back to a system bold font`);else try{let e=await fetch(i);if(!e.ok)throw Error(`HTTP ${e.status}`);let a=new FontFace(r,await e.arrayBuffer(),{weight:`400`,style:`normal`,display:`block`});await a.load(),t.fonts.add(a),n[r]=!0}catch(e){var a;console.warn(`[ui] font "${r}" failed to load from ${i} (${(a=e.message)==null?e:a}); falling back to a system bold font`)}})),n}function ub(e,t){let n=Array.isArray(e)?e:[e];for(let e of n)e&&(e.style.filter=t?`grayscale(1)`:``,e.style.webkitFilter=t?`grayscale(1)`:``)}var db=`http://www.w3.org/2000/svg`;function fb(e,t,n){let r=document.createElementNS(db,`svg`);return r.setAttribute(`viewBox`,t),r.setAttribute(`width`,String(n)),r.setAttribute(`height`,String(n)),r.style.display=`block`,r.innerHTML=e,r}function pb(e,t=`#6B4A27`){return fb(`<circle cx="50" cy="50" r="48" fill="#C9A26C"/><circle cx="50" cy="50" r="42" fill="${t}"/><circle cx="50" cy="50" r="32" fill="#FBE1B3"/><path d="M43 24 V55 L67 68" fill="none" stroke="${t}" stroke-width="10" stroke-linecap="butt" stroke-linejoin="miter"/>`,`0 0 100 100`,e)}function mb(e){return fb(`<path d="M30 6 C36 6 39 10 39 15 L39 44 C41 40 47 40 50 43 C52 40 59 40 61 44 C64 42 70 43 71 48 L72 70 C72 86 62 96 48 96 C36 96 28 90 22 78 L12 58 C9 52 15 47 20 51 L27 60 L27 15 C27 10 30 6 30 6Z" fill="#F6CBA3" stroke="#B9835B" stroke-width="3" stroke-linejoin="round"/><path d="M50 44 L50 62 M61 45 L61 62" stroke="#B9835B" stroke-width="2.5" stroke-linecap="round"/>`,`0 0 84 100`,e)}function hb(e){return!Number.isFinite(e)||e<=0?0:Math.ceil(e-1e-6)}var gb=e=>e<10?`0${e}`:String(e);function _b(e,t){let n=hb(t);return(e.length>0?e:`{mm}:{ss}`).replace(/\{mm\}/g,gb(Math.floor(n/60))).replace(/\{ss\}/g,gb(n%60)).replace(/\{s\}/g,String(n))}function vb(e,t){if(t<=0)return!1;let n=hb(e);return n>0&&n<=t}function yb(e){return Math.floor(Math.max(0,e)*2)}var bb=88,xb=450,Sb=136,Cb=80,wb=22,Tb=`#654527`,Eb={width:3,color:`#FEECC7`},Db=.2,Ob=`#A8432A`,kb=`255,109,83`,Ab=class{constructor(e,t={}){var n,r;this.lastShown=``,this.lastWarning=!1,this.lastSecond=-1,this.lastSlot=-1,this.lastTime=0,Qy(),this.text=(n=t.text)==null?fy.timer:n,this.warningSec=(r=t.warningSec)==null?5:r,this.onTick=t.onWarningTick,this.stage=by.forHost(e);let i=t=>{let n=document.createElement(`div`),r=t===`top`?`to bottom`:`to top`;return n.style.cssText=`position:absolute;left:0;right:0;${t}:0;height:4.2%;display:none;pointer-events:none;background:linear-gradient(${r},rgba(${kb},.8) 0%,rgba(${kb},.5) 30%,rgba(${kb},.14) 60%,rgba(${kb},0) 100%)`,n.dataset.hudGlow=t,e.appendChild(n),n};this.glowTop=i(`top`),this.glowBottom=i(`bottom`),this.layer=this.stage.attachLayer(`top`,()=>this.text.y-Sb/2),this.layer.dataset.hud=`timer`,this.pill=document.createElement(`div`),this.pill.style.cssText=`position:absolute;display:flex;align-items:center;justify-content:flex-start;gap:26px;min-width:${xb}px;height:${Sb}px;box-sizing:border-box;padding:0 40px 0 26px;transform:translate(-50%,-50%);background:#FEECC7;border:3px solid #A17E4E;border-bottom:5px solid #A87C49;border-radius:46px;box-shadow:inset 0 0 0 5px #F4D4A1,inset 0 0 0 8px #B79462,inset 0 0 0 14px #FDF5DE,0 8px 14px rgba(110,84,50,.38)`,this.icon=pb(Cb),this.icon.style.flex=`none`,this.digits=document.createElement(`div`),this.digits.dataset.qaLabel=`timer`,this.digits.style.cssText=`white-space:nowrap;color:${Tb};flex:none;font-variant-numeric:tabular-nums;line-height:1;text-align:center;letter-spacing:0;-webkit-text-stroke:3px #FEECC7;text-shadow:0 4px 0 #FFF7DE,0 0 4px #FFF1D2`,this.pill.append(this.icon,this.digits),this.layer.appendChild(this.pill),this.layoutText(),this.setTime(0)}get element(){return this.layer}update(e,t){this.setTime(t)}setTime(e){this.lastTime=e;let t=_b(this.text.content,e);t!==this.lastShown&&(this.lastShown=t,this.digits.textContent=t);let n=vb(e,this.warningSec);if(n!==this.lastWarning&&(this.lastWarning=n,this.applyWarning(n)),n){let t=hb(e);t!==this.lastSecond&&(this.lastSecond=t,this.beat());let n=yb(e);if(n!==this.lastSlot){var r;this.lastSlot=n,(r=this.onTick)==null||r.call(this)}}else this.lastSecond=-1,this.lastSlot=-1}setText(e){this.text=e,this.lastShown=``,this.layoutText(),this.setTime(this.lastTime),this.stage.relayout()}setWarningSec(e){this.warningSec=e,this.setTime(this.lastTime)}setVisible(e){let t=e?``:`none`;this.layer.style.display=t,e?this.applyWarning(this.lastWarning):(this.glowTop.style.display=`none`,this.glowBottom.style.display=`none`)}destroy(){this.stage.detachLayer(this.layer),this.glowTop.remove(),this.glowBottom.remove()}layoutText(){var e,t;this.pill.style.left=`${this.text.x-wb}px`,this.pill.style.top=`${this.text.y}px`,this.digits.style.fontFamily=xy(this.text.font),this.digits.style.fontSize=`${bb}px`;let n=this.text.align;this.pill.style.transformOrigin=n===`left`?`0 50%`:n===`right`?`100% 50%`:`50% 50%`,this.pill.style.transform=`${Ty(n)} scale(${(this.text.size/bb).toFixed(4)})`;let r=(e=this.text.strokeWidth)==null?Eb.width:e;this.digits.style.setProperty(`-webkit-text-stroke`,r>0?`${r}px ${(t=this.text.strokeColor)==null?Eb.color:t}`:`0`),this.applyWarning(this.lastWarning)}applyWarning(e){var t;this.digits.style.color=e?Ob:(t=this.text.color)==null?Tb:t;for(let t of[this.glowTop,this.glowBottom])t.style.display=e?`block`:`none`,t.style.animation=`none`,t.style.opacity=String(Db)}beat(){if(typeof this.digits.animate==`function`){this.digits.animate([{transform:`scale(1)`,easing:`ease-out`},{transform:`scale(1.14)`,offset:.3,easing:`ease-in-out`},{transform:`scale(1)`}],{duration:420});for(let e of[this.glowTop,this.glowBottom])e.animate([{opacity:Db,easing:`ease-out`},{opacity:1,offset:.18,easing:`ease-in-out`},{opacity:Db}],{duration:1e3})}}},jb=class{constructor(e,t={}){var n,r;this.shown=!1;let i=(n=t.assets)==null?U_:n,a=(r=t.text)==null?fy.outOfTime:r;this.stage=by.forHost(e),this.root=document.createElement(`div`),this.root.dataset.outOfTime=``,this.root.style.cssText=`position:absolute;inset:0;background:rgba(0,0,0,${Py});display:none;pointer-events:none`,e.appendChild(this.root),this.layer=this.stage.attachLayer(`center`,void 0,this.root);let o=Xy(this.layer);zy(o,i,`ui/ec_timeout`,Iy,`timeout`);let s=By(o,{setting:a,mat:My,qaLabel:t.qaLabel});this.parts={logo:null,texts:[s]},this.offFit=Yy(o,this.stage)}get element(){return this.root}get visible(){return this.shown}show(){this.shown||(this.shown=!0,this.root.style.display=`block`,Ky(this.root,this.parts))}hide(){this.shown=!1,this.root.style.display=`none`}destroy(){this.offFit(),this.stage.detachLayer(this.layer),this.root.remove()}},Mb={fadeInMs:150,pressMs:300,msPerPx:3.2,minMoveMs:1100,maxMoveMs:1100,releaseMs:350,fadeOutMs:150,pauseMs:200,pressedScale:.88};function Nb(e){let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t}function Pb(e,t){if(e.length===0)return{x:0,y:0};if(e.length===1)return{...e[0]};let n=Nb(e);if(n===0)return{...e[0]};let r=Math.min(1,Math.max(0,t))*n;for(let t=1;t<e.length;t++){let n=Math.hypot(e[t].x-e[t-1].x,e[t].y-e[t-1].y);if(r<=n&&n>0){let i=r/n;return{x:e[t-1].x+(e[t].x-e[t-1].x)*i,y:e[t-1].y+(e[t].y-e[t-1].y)*i}}r-=n}return{...e[e.length-1]}}var Fb=e=>e<.5?2*e*e:1-(-2*e+2)**2/2;function Ib(e,t=Mb){return Math.min(t.maxMoveMs,Math.max(t.minMoveMs,Nb(e)*t.msPerPx))}function Lb(e,t=Mb){return t.fadeInMs+t.pressMs+Ib(e,t)+t.releaseMs+t.fadeOutMs+t.pauseMs}function Rb(e,t,n=Mb){if(t.length===0)return null;let r=Lb(t,n),i=(e%r+r)%r,a=t[0],o=t[t.length-1],s=Ib(t,n);return i<n.fadeInMs?{...a,scale:1,alpha:i/n.fadeInMs}:(i-=n.fadeInMs,i<n.pressMs?{...a,scale:1-(1-n.pressedScale)*Fb(i/n.pressMs),alpha:1}:(i-=n.pressMs,i<s?{...Pb(t,Fb(i/s)),scale:n.pressedScale,alpha:1}:(i-=s,i<n.releaseMs?{...o,scale:n.pressedScale+(1-n.pressedScale)*Fb(i/n.releaseMs),alpha:1}:(i-=n.releaseMs,i<n.fadeOutMs?{...o,scale:1,alpha:1-i/n.fadeOutMs}:{...a,scale:1,alpha:0}))))}var zb=2.55675,Bb={x:.36,y:.06},Vb={x:.1,y:.06},Hb=class{constructor(e,t={}){var n,r,i,a,o,s;this.host=e,this.img=null,this.path=[],this.raf=0,this.startMs=0,this.offPointer=null;let c=(n=t.assets)==null?U_:n;this.timing=(r=t.timing)==null?Mb:r,this.tip=(i=t.tip)==null?Bb:i,this.scale=(a=t.scale)==null?(()=>1):a,this.fixedSize=(o=t.sizePx)==null?null:o;let l=Math.min(e.clientWidth||window.innerWidth,e.clientHeight||window.innerHeight);this.size=Math.round((s=this.fixedSize)==null?Math.min(260,Math.max(90,l*.22)):s),this.el=document.createElement(`div`),this.el.dataset.tutorialHand=``,this.el.style.cssText=`position:absolute;left:0;top:0;width:${this.size}px;display:none;pointer-events:none;will-change:transform,opacity;transform-origin:${this.tip.x*100}% ${this.tip.y*100}%`;let u=mb(this.size);u.style.cssText+=`;width:100%;height:auto;display:block`,this.fallback=u,this.el.appendChild(u);let d=c(`ui/hand`);if(d){let e=new Image;e.alt=``,e.draggable=!1,e.style.cssText=`display:none;width:100%;height:auto`,e.onload=()=>{e.style.display=`block`,u.style.display=`none`,t.tip||(this.tip=Vb,this.el.style.transformOrigin=`${this.tip.x*100}% ${this.tip.y*100}%`)},e.onerror=()=>{console.warn(`[ui] hand sprite ui/hand failed to load; using the built-in hand`),e.remove()},e.src=d,this.img=e,this.el.appendChild(e)}e.appendChild(this.el)}get running(){return this.raf!==0}get element(){return this.el}start(e,t){if(this.fixedSize===null&&t&&t>0&&(this.size=Math.max(24,Math.round(zb*t*this.scale())),this.el.style.width=`${this.size}px`),this.path=e.map(e=>({x:e.x,y:e.y})),this.path.length===0){this.stop();return}if(this.raf)return;this.startMs=performance.now(),this.render(0),this.el.style.display=`block`;let n=()=>{this.raf!==0&&(this.render(performance.now()-this.startMs),this.raf=requestAnimationFrame(n))};this.raf=requestAnimationFrame(n)}setPath(e){this.start(e)}stop(){this.raf&&cancelAnimationFrame(this.raf),this.raf=0,this.el.style.display=`none`}stopOnFirstPointerDown(e=window){var t;(t=this.offPointer)==null||t.call(this);let n=()=>{this.stop(),this.offPointer=null};return e.addEventListener(`pointerdown`,n,{once:!0,capture:!0}),this.offPointer=()=>e.removeEventListener(`pointerdown`,n,{capture:!0}),this.offPointer}showAt(e,t){this.stop(),this.path=e.map(e=>({x:e.x,y:e.y})),this.el.style.display=`block`,this.render(t)}destroy(){var e;this.stop(),(e=this.offPointer)==null||e.call(this),this.el.remove()}render(e){let t=Rb(e,this.path,this.timing);if(!t){this.el.style.display=`none`;return}let n=t.x-this.tip.x*this.size,r=t.y-this.tip.y*this.size;this.el.style.opacity=String(t.alpha),this.el.style.transform=`translate(${n.toFixed(1)}px,${r.toFixed(1)}px) scale(${t.scale.toFixed(3)})`}},Ub=[e.meshLock,e.meshLockShackle,e.meshKey,e.meshCarrot,e.meshMetalSleeve,e.texLinen,`tex/fx_glow`,`tex/matcap_gold`,`tex/matcap_metal`,`tex/fx_circle`,`tex/fx_cstretch`,`tex/fx_ring`,`tex/fx_tri`,`tex/fx_snow`,`tex/fx_sparkle`,`tex/fx_glow2`,`tex/fx_trail`];async function Wb(){j_();let t=document.getElementById(`GameCanvas`),n=document.getElementById(`ui`),r=document.getElementById(`GameDiv`);if(!t||!n||!r)throw Error(`boot: #GameCanvas, #ui or #GameDiv not found in index.html`);let i=A_(),a=fetch(`./assets/data/levels.json`).then(e=>{if(!e.ok)throw Error(`boot: levels.json -> HTTP ${e.status}`);return e.json()}),o=ap(),s=new Zf(`./assets/`),c=s.load(Ub),l=ny(),u=tp(t),d=await i,[,f,p]=await Promise.all([lb(d),a,o]),m=ve(f);u.scene.add(p.root),await Promise.race([c,new Promise(e=>setTimeout(e,350))]);let h=new Xg({meshes:s});u.scene.add(h.root);let g=new C_({assets:d,flags:()=>l.getAudioFlags()});g.unlockOnFirstTouch(),g.playMusic(e.musicBgm),g.load(S_.concat([a_,o_])),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?g.suspend():g.resume()});let _=l.getTexts(),v=null,y=new Ab(n,{text:_.timer,warningSec:l.getTuning().timerWarningSec,onWarningTick:()=>g.play(e.sfxTick)}),b=new jy(n,{assets:d,texts:_.combo,enabled:l.getUiFlags().feedbackText}),x=new jb(n,{assets:d,text:_.outOfTime}),S=new sb(n,()=>v==null?void 0:v.onCta(),{assets:d,texts:{outOfTime:_.outOfTime,title:_.endTitle,subtitle:_.endSubtitle,cta:_.endCta}}),C=new Hb(n,{assets:d,scale:()=>l.getUiFlags().tutorialHandScale}),w=()=>ub([r,n],l.getVisual().grayscale);w(),l.onChange(w),v=new v_({levels:m,createModel:re,view:h,rect:()=>t.getBoundingClientRect(),hud:y,combo:b,endCard:S,outOfTime:x,hand:C,audio:g,redirectPolicy:new z_(l.getRedirectConfig()),settings:l,redirectToStore:()=>D_()});let T=v;u.onResize(e=>{h.resize(e),T.onResize()}),T.start();let E=0,D=y_({getOutcome:()=>T.outcome,getProgress:()=>T.progress,getTimeLeftS:()=>T.timeLeftS,getCorrectMoves:()=>T.correctMoves,getBoard:()=>T.boardKey,getCtaCalls:()=>T.ctaCount,getTaps:()=>T.tapCount,getHandRunning:()=>T.handRunning,getDragging:()=>T.dragging,observables:{effectHeld:()=>T.effectHeld,tweenSample:()=>T.animSample(),frames:()=>E}});L_({scene:u.scene,get camera(){return h.camera},canvas:t,qa:D,frames:()=>E,controls:{tap:()=>T.fireEffect(),reset:()=>T.restart(),advanceClock:e=>T.advanceClock(e),hintMove:()=>T.performHint(),solve:()=>T.solve(),setBoard:e=>T.setBoard(e),hintDragPx:()=>T.hintDrag()}},window),qe(r,window,{onDown:(e,t)=>T.onPointerDown(e,t),onMove:(e,t)=>T.onPointerMove(e,t),onUp:()=>T.onPointerUp()});let O=0,k={running:!0,scene:p.root.name,nodeCount:()=>(O=0,u.scene.traverse(()=>{O+=1}),O)};N_(k);let A=new sp(new lp),ee=new ep,te=!1,j=performance.now();op(e=>{let t=performance.now(),n=Math.max(0,(t-j)/1e3);j=t,(T.effectHeld>0||ee.consumeShadowDirty())&&(u.renderer.shadowMap.needsUpdate=!0),A.advance(e,e=>T.step(e)),T.frame(e,n),k.running=T.outcome===`playing`,u.render(h.camera),E+=1,te||(te=!0,M_())})}Wb().catch(e=>{console.error(`[boot] failed`,e)})})();