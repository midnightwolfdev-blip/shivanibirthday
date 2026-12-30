// Easy-to-edit content lives here.
const BIRTHDAY_MESSAGE = "Happy birthday, Shivani! You're 28 now — old enough to give life advice, young enough to ignore your own advice, and talented enough to turn our normal day into a full-blown episode. Never change. 😂💗";
const STORY_SCRIPT = [
 {speaker:"narrator",scene:"intro",location:"A little office · October 2022",emotion:"warm",text:"Oct 2022 ki wo baat hai jab Shivani and Manish ka milan hua,",caption:"October 2022. Two people, one beginning…",pauseBefore:500,pauseAfter:850},
 {speaker:"narrator",scene:"intro",location:"Two very different personalities",emotion:"curious",text:"ek introvert toh ek extrovert.....dono hi opposite...kaise chalega aage ?",caption:"One introvert. One extrovert. Total opposites…",pauseBefore:450,pauseAfter:1000},
 {speaker:"narrator",scene:"friends",location:"And slowly, a friendship began",emotion:"warm",text:"But firr bhi dono ne dosti kari ....aur bahot hi mehnat karne ke baad both upgraded themselves to Best Friends 💝💞 ....",caption:"And somehow, they became best friends. 💝",pauseBefore:550,pauseAfter:1300},
 {speaker:"people",scene:"audience",location:"The audience wants to know",emotion:"curious",text:"Fir kya hua ?",caption:"The audience leans in: “Fir kya hua?”",pauseBefore:700,pauseAfter:1100},
 {speaker:"narrator",scene:"tension",location:"Every friendship has its plot twists",emotion:"dramatic",text:"Firr kya tha ....firr hui takrar ...aayi dosti mein darar, jhagde hue hazar magar dono mana lete the.",caption:"There were clashes, cracks, and countless fights… but they always made up.",pauseBefore:450,pauseAfter:1400},
 {speaker:"people",scene:"reaction",location:"A little audience reaction",emotion:"light",text:"yeh toh accha hai na",caption:"The audience smiles: “Yeh toh accha hai na.”",pauseBefore:650,pauseAfter:1000},
 {speaker:"narrator",scene:"ending",location:"To be continued…",emotion:"tender",text:"aage ki kahani baad mein sunaunga.",caption:"The rest of the story… another day. ♡",pauseBefore:500,pauseAfter:500}
];
// Browser speech synthesis provides two distinct voice profiles; actual voice availability depends on device/browser.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const photos=["IMG-20240805-WA0002.jpg","IMG_20241226_185604.jpg","IMG_20241226_185712.jpg","IMG_20241226_185833.jpg","IMG_20241226_185957.jpg","IMG_20241227_101731.jpg","IMG_20241227_123018.jpg","IMG_20241227_143329.jpg","IMG_20241230_105855.jpg","IMG_20241231_115628.jpg","IMG-20260809-WA0002.jpg","Snapchat-137698107.jpg","Snapchat-1571929586.jpg","Snapchat-1800956115.jpg","Snapchat-1870934168.jpg","Snapchat-1943939512.jpg","Snapchat-1959728371.jpg","Snapchat-423933743.jpg"];
const captions=["Shivani: Original Edition 😂👶","little moments","main character energy","a day to remember","good times","the photo dump","core memory","bestie chronicles","pure chaos","birthday sparkle","just us","smiles all around","one for the album","friendship things","more memories","the good old days","no context needed","forever iconic"];
const grid=$("#photoGrid"); photos.forEach((p,i)=>{const b=document.createElement("button");b.className="gallery-item";b.type="button";b.setAttribute("aria-label",i===0?"Open Shivani baby photo":"Open photo "+i);b.innerHTML=`<img src="photos/${p}" alt="Friendship memory ${i+1}" loading="lazy"><span>${captions[i]}</span>`;b.addEventListener("click",()=>openPhoto(i));grid.append(b)});
let photoIndex=0;function openPhoto(i){photoIndex=i;updatePhoto();$("#lightbox").classList.add("open");$("#lightbox").setAttribute("aria-hidden","false")}function updatePhoto(){$("#lightboxImg").src="photos/"+photos[photoIndex];$("#lightboxCount").textContent=`${photoIndex+1} / ${photos.length}`}function closePhoto(){$("#lightbox").classList.remove("open");$("#lightbox").setAttribute("aria-hidden","true")}
$("#lightbox .lightbox-close").onclick=closePhoto;$("#lightbox .lightbox-prev").onclick=()=>{photoIndex=(photoIndex+photos.length-1)%photos.length;updatePhoto()};$("#lightbox .lightbox-next").onclick=()=>{photoIndex=(photoIndex+1)%photos.length;updatePhoto()};
let touchX=0;$("#lightbox").addEventListener("touchstart",e=>touchX=e.changedTouches[0].screenX,{passive:true});$("#lightbox").addEventListener("touchend",e=>{let d=e.changedTouches[0].screenX-touchX;if(Math.abs(d)>45){photoIndex=(photoIndex+(d<0?1:photos.length-1))%photos.length;updatePhoto()}},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closePhoto();closeModal()}if($("#lightbox").classList.contains("open")){if(e.key==="ArrowRight")$("#lightbox .lightbox-next").click();if(e.key==="ArrowLeft")$("#lightbox .lightbox-prev").click()}});
function celebrate(){const colors=["#e8a8be","#d8b8ec","#f2d47c","#a8cdb6","#f4a18d"];for(let i=0;i<100;i++){const el=document.createElement("i");el.className="confetti-piece";el.style.left=Math.random()*100+"%";el.style.background=colors[i%colors.length];el.style.animationDelay=Math.random()*1.1+"s";el.style.transform=`rotate(${Math.random()*180}deg)`;$("#confetti").append(el);setTimeout(()=>el.remove(),5000)}}
$("#unlockForm").addEventListener("submit",e=>{e.preventDefault();if($("#password").value.trim().toLowerCase()==="shivani"){$("#gate").classList.add("leaving");$("#gate").style.transition="opacity .7s, transform .7s";$("#gate").style.opacity="0";$("#gate").style.transform="scale(1.03)";setTimeout(()=>{$("#gate").hidden=true;$("#main").hidden=false;document.body.classList.add("main-active");setBotMood("");celebrate();startCounter()},650)}else{$("#gateHint").textContent="Oopsie! Not quite 😜 Hint: it's literally shivani.";$("#password").value="";$("#password").focus()}});
function startCounter(){const start=new Date("2022-10-01T00:00:00");const out=$("#friendCounter");function tick(){let ms=Math.max(0,Date.now()-start);let days=Math.floor(ms/86400000),years=Math.floor(days/365.2425),months=Math.floor((days-years*365.2425)/30.4369);out.textContent=`${years} years, ${months} months & ${days} days of friendship (and counting)`}tick();setInterval(tick,60000)}
const warning=$("#warningModal"),story=$("#storyModal"),logoutModal=$("#logoutModal"),logoutFinal=$("#logoutFinalModal");
function openModal(m){if(!m)return;m.classList.add("open");m.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeModal(){[warning,story].forEach(m=>{if(m){m.classList.remove("open");m.setAttribute("aria-hidden","true")}});document.body.style.overflow="";stopStory()}
$$("[data-close]").forEach(b=>b.addEventListener("click",closeModal));
function setBotMood(mood){const bot=$("#flyingBot");if(!bot)return;bot.classList.remove("bot-excited","bot-watching","bot-crying");if(mood==="bot-crying"){bot.style.left="auto";bot.style.top="auto";bot.style.right="14px";bot.style.bottom="14px"}if(mood)bot.classList.add(mood)}
function positionBotAtPassword(){
 const bot=$("#flyingBot"),field=$("#password"),gate=$("#gate");
 if(!bot||!field||!gate||gate.hidden)return;
 const r=field.getBoundingClientRect(),w=bot.offsetWidth||76,h=bot.offsetHeight||72;
 const left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w/2));
 const top=Math.max(8,Math.min(window.innerHeight-h-8,r.top-h-12));
 bot.style.right="auto";bot.style.bottom="auto";bot.style.left=left+"px";bot.style.top=top+"px";
 bot.classList.add("bot-flying-to-password");
}
const passwordField=$("#password");
if(passwordField){
 const watch=()=>{positionBotAtPassword();setBotMood(passwordField.value.length?"bot-excited":"bot-watching")};
 passwordField.addEventListener("focus",watch);
 passwordField.addEventListener("input",watch);
 passwordField.addEventListener("blur",()=>setBotMood(""));
 window.addEventListener("resize",positionBotAtPassword);
 window.addEventListener("orientationchange",()=>setTimeout(positionBotAtPassword,220));
 requestAnimationFrame(()=>requestAnimationFrame(positionBotAtPassword));
 setTimeout(positionBotAtPassword,350);
}
function openLogoutModal(m){
 if(!m)return;
 setBotMood("bot-crying");
 document.body.classList.remove("main-active");
 [logoutModal,logoutFinal].forEach(x=>{x.classList.remove("open");x.setAttribute("aria-hidden","true")});
 m.classList.add("open");m.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";
}
function closeLogoutModals(){
 [logoutModal,logoutFinal].forEach(m=>{m.classList.remove("open");m.setAttribute("aria-hidden","true")});
 document.body.style.overflow="";
 if(!$("#main").hidden)document.body.classList.add("main-active");
 setBotMood("");
}
const logoutButton=$("#logoutButton"),stayButton=$("#stayButton"),leaveButton=$("#leaveButton");
if(logoutButton)logoutButton.onclick=e=>{e.preventDefault();openLogoutModal(logoutModal)};
document.querySelectorAll("[data-logout-close]").forEach(el=>{el.onclick=e=>{e.preventDefault();closeLogoutModals()}});
if(stayButton)stayButton.onclick=e=>{e.preventDefault();openLogoutModal(logoutFinal)};
if(leaveButton)leaveButton.onclick=e=>{
 e.preventDefault();closeLogoutModals();stopStory();document.body.classList.remove("main-active");
 $("#main").hidden=true;$("#gate").hidden=false;$("#gate").style.opacity="1";$("#gate").style.transform="none";
 $("#password").value="";$("#gateHint").textContent="The universe is still here whenever you return. ♡";
 setBotMood("");requestAnimationFrame(()=>positionBotAtPassword());window.scrollTo({top:0,behavior:"smooth"});
};
const storyOpenButton=$("#storyOpen"),haanButton=$("#haanBatao");
if(storyOpenButton)storyOpenButton.onclick=()=>openModal(warning);
if(haanButton)haanButton.onclick=()=>{closeModal();openModal(story);$("#voiceStatus").textContent="🎙️ Narrator is ready when you are.";$("#sceneCaption").textContent="Every great story starts somewhere…"};
// Reliable Web Speech setup: wait for voices, resume a suspended engine, and recover from silent utterances.
let voices=[];
const hasSpeech=("speechSynthesis" in window)&&("SpeechSynthesisUtterance" in window);
function loadVoices(){voices=hasSpeech?speechSynthesis.getVoices():[];return voices}
function waitForVoices(){return new Promise(resolve=>{if(!hasSpeech)return resolve([]);let list=loadVoices();if(list.length)return resolve(list);let done=false;const finish=()=>{if(done)return;done=true;resolve(loadVoices())};speechSynthesis.addEventListener("voiceschanged",finish,{once:true});setTimeout(finish,1400)})}
function chooseVoice(){const v=voices;return v.find(x=>/^hi-IN$/i.test(x.lang))||v.find(x=>/^en-IN$/i.test(x.lang))||v.find(x=>/^hi/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||v[0]||null}
function wait(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
function setStoryScene(line){const stage=$("#storyStage");stage.dataset.scene=line.scene;$("#sceneLocation").textContent=line.location;$("#sceneCaption").textContent=line.caption;$("#storyAudience").querySelector("b").textContent=line.text}
let speechRun=0;
function speakLine(line){return new Promise(resolve=>{
 if(!hasSpeech){$("#voiceStatus").textContent="Voice playback is not supported in this browser. Captions are available.";resolve(false);return}
 const run=++speechRun;let settled=false,watchdog;
 const finish=ok=>{if(settled)return;settled=true;clearTimeout(watchdog);resolve(ok)};
 try{
  const utterance=new SpeechSynthesisUtterance(line.text),voice=chooseVoice();
  if(voice){utterance.voice=voice;utterance.lang=voice.lang}else utterance.lang="hi-IN";
  utterance.rate=line.speaker==="narrator"?.88:.96;utterance.pitch=line.speaker==="narrator"?.94:1.08;utterance.volume=1;
  utterance.onstart=()=>{$("#voiceStatus").textContent=(line.speaker==="narrator"?"🎙️ Narrator":"🗣️ Audience")+" · speaking"};
  utterance.onend=()=>finish(true);
  utterance.onerror=e=>{if(e.error!=="canceled"&&e.error!=="interrupted")$("#voiceStatus").textContent="Voice engine issue — try Play again. Captions remain available.";finish(false)};
  watchdog=setTimeout(()=>{if(run===speechRun){speechSynthesis.cancel();$("#voiceStatus").textContent="Voice took too long to respond. Tap Play to retry.";finish(false)}},Math.max(9000,line.text.length*180));
  if(speechSynthesis.paused)speechSynthesis.resume();speechSynthesis.speak(utterance);
 }catch(err){$("#voiceStatus").textContent="Voice playback could not start. Captions remain available.";finish(false)}
})}
let playing=false;
async function playStory(){
 if(playing)return;playing=true;$("#playStory").disabled=true;$("#voiceStatus").textContent="Checking your browser's voice…";
 if(!hasSpeech){playing=false;$("#playStory").disabled=false;return}
 await waitForVoices();try{speechSynthesis.cancel();speechSynthesis.resume()}catch(e){}
 for(const line of STORY_SCRIPT){
  if(!playing)break;setStoryScene(line);$("#voiceStatus").textContent="A little pause…";
  await wait(line.pauseBefore??650);if(!playing)break;
  const ok=await speakLine(line);if(!playing)break;await wait(line.pauseAfter??900);if(!ok)await wait(500);
 }
 playing=false;$("#playStory").disabled=false;
 if($("#voiceStatus").textContent.includes("issue")||$("#voiceStatus").textContent.includes("long"))return;
 $("#voiceStatus").textContent="♡ End of this chapter. To be continued…";
}
function stopStory(){playing=false;speechRun++;if(hasSpeech)speechSynthesis.cancel();$("#playStory").disabled=false}
async function testVoice(){
 if(!hasSpeech){$("#voiceStatus").textContent="This browser does not support speech. Please open the site in Chrome.";return}
 $("#voiceStatus").textContent="Testing voice…";await waitForVoices();
 try{speechSynthesis.cancel();speechSynthesis.resume();const ok=await speakLine({speaker:"narrator",text:"Hello Shivani. Happy birthday. Ek chhota sa pause. Aur phir… dosti zindabad!"});$("#voiceStatus").textContent=ok?"Voice test complete. Tap Play the story.":"Voice test did not finish. Check phone media volume and browser permissions."}
 catch(e){$("#voiceStatus").textContent="Voice test failed. Try opening in Chrome and check media volume."}
}
$("#testVoice").onclick=testVoice;
$("#playStory").onclick=playStory;$("#replayStory").onclick=()=>{stopStory();setTimeout(playStory,150)};story.addEventListener("click",e=>{if(e.target.matches("[data-close]"))stopStory()});document.addEventListener("visibilitychange",()=>{if(document.hidden)stopStory()});
