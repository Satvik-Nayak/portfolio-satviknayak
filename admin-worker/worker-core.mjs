const REPO = "Satvik-Nayak/portfolio-satviknayak";
const API = "https://api.github.com";
const COOKIE = "__Host-portfolio_session";
const SESSION_SECONDS = 8 * 60 * 60;
const FILES = {
  "src/config/site.ts": ["siteConfig"],
  "src/config/projects.ts": ["projects"],
  "src/config/blog.ts": ["blogArticles"],
  "src/config/experience.ts": ["experiences", "workshopsAndLearning"],
  "src/config/services.ts": ["companyProfile", "serviceCategories"],
  "src/config/skills.ts": ["skillCategories"],
  "src/config/repositories.ts": ["repositoryProfiles"],
  "src/config/resume.ts": ["resumeConfig"]
};
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const enc = str => encoder.encode(str);
const hex = bytes => [...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,"0")).join("");
const b64 = bytes => { let s=""; const a=new Uint8Array(bytes); for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), c=>c.charCodeAt(0));
const rand = (n=32) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async x => hex(await crypto.subtle.digest("SHA-256", enc(x)));
const equal = (a,b) => { if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false; let v=0;for(let i=0;i<a.length;i++)v|=a.charCodeAt(i)^b.charCodeAt(i);return v===0; };
const err = (message,status=400) => Object.assign(new Error(message),{status});
const headers = {
  "Cache-Control":"no-store, max-age=0",
  "X-Content-Type-Options":"nosniff",
  "X-Frame-Options":"DENY",
  "Referrer-Policy":"no-referrer",
  "X-Robots-Tag":"noindex, nofollow",
  "Permissions-Policy":"camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: data: https://satvik-nayak.github.io; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'"
};
const reply=(body,status=200,more={})=>new Response(JSON.stringify(body),{status,headers:{...headers,"Content-Type":"application/json; charset=utf-8",...more}});
const asset=(body,type)=>new Response(body,{headers:{...headers,"Content-Type":type}});
async function readJSON(req,max=14*1024*1024){
  if(!req.headers.get("content-type")?.startsWith("application/json"))throw err("Expected JSON.");
  const size=Number(req.headers.get("content-length")||0);
  if(size>max)throw err("Upload too large.",413);
  const bytes=await req.arrayBuffer();
  if(bytes.byteLength>max)throw err("Upload too large.",413);
  try{return JSON.parse(decoder.decode(bytes));}catch{throw err("Invalid request.");}
}
async function aesKey(env){
  return crypto.subtle.importKey("raw",unb64(env.MASTER_KEY),{name:"AES-GCM"},false,["encrypt","decrypt"]);
}
async function seal(value,env){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:enc(REPO)},await aesKey(env),enc(value));
  return b64(iv)+"."+b64(encrypted);
}
async function open(value,env){
  const [iv,data]=value.split(".");
  return decoder.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(iv),additionalData:enc(REPO)},await aesKey(env),unb64(data)));
}
async function passwordHash(password,salt,env){
  const pepper=await crypto.subtle.importKey("raw",unb64(env.MASTER_KEY),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const pwd=await crypto.subtle.sign("HMAC",pepper,enc("portfolio-password-v1:"+password));
  const key=await crypto.subtle.importKey("raw",pwd,"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc(salt),iterations:100000},key,256));
}
function validatePassword(value){if(typeof value!=="string"||value.length<12||value.length>128)throw err("Choose a password of 12–128 characters.");}
function email(value){if(typeof value!=="string"||value.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))throw err("Enter a valid email address."); return value.trim().toLowerCase();}
async function owner(env){return env.DB.prepare("SELECT * FROM owner WHERE id=1").first();}
async function throttle(req,env,scope,limit=8){
  const now=Math.floor(Date.now()/1000), window=Math.floor(now/900);
  const ip=req.headers.get("CF-Connecting-IP")||"unknown";
  const key=await sha(scope+":"+ip+":"+window);
  const row=await env.DB.prepare("INSERT INTO attempts (key,window,attempts) VALUES (?,?,1) ON CONFLICT(key) DO UPDATE SET attempts=attempts+1 RETURNING attempts").bind(key,window).first();
  if(row.attempts>limit)throw err("Too many attempts. Please wait 15 minutes.",429);
  await env.DB.prepare("DELETE FROM attempts WHERE window < ?").bind(window-2).run();
}
function cookieValue(req){return (req.headers.get("Cookie")||"").split(";").map(s=>s.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1)||"";}
async function auth(req,env){
  const value=cookieValue(req);
  if(!/^[0-9a-f]{64}$/.test(value))return null;
  const row=await env.DB.prepare("SELECT s.token_hash,o.* FROM sessions s JOIN owner o ON o.id=1 WHERE s.token_hash=? AND s.expires>?").bind(await sha(value),Math.floor(Date.now()/1000)).first();
  return row;
}
async function session(env,emailAddress){
  const token=rand();
  await env.DB.prepare("DELETE FROM sessions WHERE expires<?").bind(Math.floor(Date.now()/1000)).run();
  await env.DB.prepare("INSERT INTO sessions(token_hash,expires) VALUES (?,?)").bind(await sha(token),Math.floor(Date.now()/1000)+SESSION_SECONDS).run();
  return reply({ok:true,email:emailAddress},200,{"Set-Cookie":COOKIE+"="+token+"; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age="+SESSION_SECONDS});
}
async function github(token,path,method="GET",body){
  const res=await fetch(API+path,{method,headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","User-Agent":"Satvik-Portfolio-Editor","X-GitHub-Api-Version":"2022-11-28",...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined});
  if(!res.ok){
    if(res.status===401||res.status===403)throw err("GitHub authorization failed. Check or renew your fine-grained repository token.",422);
    if(res.status===404)throw err("GitHub repository or content is unavailable. Confirm the token has access to the portfolio repository.",422);
    if(res.status===409||res.status===422)throw err("GitHub rejected the update. Reload the latest content and check your token permissions.",409);
    throw err("GitHub is temporarily unavailable. Try again.",502);
  }
  return res.json();
}
const repoPath="/repos/"+REPO;
async function verifyToken(token){
  if(typeof token!=="string"||!token.startsWith("github_pat_")||token.length>300)throw err("Enter a fine-grained GitHub personal access token.");
  const user=await github(token,"/user");
  if(user.login?.toLowerCase()!=="satvik-nayak")throw err("The token must belong to Satvik-Nayak.",403);
  const repo=await github(token,repoPath);
  if(repo.full_name?.toLowerCase()!==REPO.toLowerCase())throw err("The token cannot access this portfolio repository.");
  await github(token,repoPath+"/git/blobs","POST",{content:"Portfolio editor authorization check",encoding:"utf-8"});
}
async function head(token){return (await github(token,repoPath+"/git/ref/heads/main")).object.sha;}
function markers(text,name){
  const start="/* cms:"+name+":start */\n",end="\n/* cms:"+name+":end */";
  const i=text.indexOf(start),j=text.indexOf(end,i+start.length);
  if(i<0||j<0||text.indexOf(start,i+1)>=0)throw err("Portfolio source format has changed. Ask the developer to update the editor.",409);
  return {i:i+start.length,j};
}
function getContent(text,name){const {i,j}=markers(text,name); return JSON.parse(text.slice(i,j));}
function putContent(text,name,value){const {i,j}=markers(text,name); return text.slice(0,i)+JSON.stringify(value,null,2).replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")+text.slice(j);}
async function loadSource(token,revision){
  const data={},sources={};
  await Promise.all(Object.entries(FILES).map(async([path,names])=>{
    const item=await github(token,repoPath+"/contents/"+path+"?ref="+encodeURIComponent(revision));
    if(item.encoding!=="base64"||!item.content)throw err("Could not read portfolio content.",502);
    const text=decoder.decode(unb64(item.content.replace(/\s/g,"")));
    sources[path]={text,sha:item.sha};
    for(const n of names)data[n]=getContent(text,n);
  }));
  return {data,sources};
}
function normalize(value,schema,path){
  const fail=()=>{throw err("Invalid field: "+path);};
  if(schema.kind==="nullable"){
    if(value===null||value==="")return null;
    if(typeof value!=="string")fail();
    return value.slice(0,20000);
  }
  if(schema.kind==="string"){
    if(typeof value!=="string"||value.length>20000)fail();
    return value;
  }
  if(schema.kind==="boolean"){if(typeof value!=="boolean")fail();return value;}
  if(schema.kind==="array"){
    if(!Array.isArray(value)||value.length>150)fail();
    return value.map((v,i)=>normalize(v,schema.item,path+"."+i));
  }
  if(!value||Array.isArray(value)||typeof value!=="object")fail();
  const result={};
  for(const k of Object.keys(value))if(!Object.hasOwn(schema.fields,k))fail();
  for(const [k,s] of Object.entries(schema.fields)){
    const v=Object.hasOwn(value,k)?value[k]:blank(s);
    result[k]=normalize(v,s,path+"."+k);
  }
  // Migrate the previous combined link bullet only when a resume project still uses the old format.
  if (/^content\.resumeConfig\.projectEntries\.\d+$/.test(path)) {
    const legacy = result.bullets.find(v => /^Live (?:Demo|Site): https?:\/\/[^\s|]+ \| GitHub: https?:\/\/[^\s|]+$/.test(v));
    if (legacy) {
      const match = legacy.match(/^Live (?:Demo|Site): (https?:\/\/[^\s|]+) \| GitHub: (https?:\/\/[^\s|]+)$/);
      if (!Object.hasOwn(value,"liveDemoUrl")) result.liveDemoUrl=match[1];
      if (!Object.hasOwn(value,"githubUrl")) result.githubUrl=match[2];
      result.bullets=result.bullets.filter(v=>v!==legacy);
    }
    result.liveDemoUrl=result.liveDemoUrl.trim();
    result.githubUrl=result.githubUrl.trim();
  }
  return result;
}
function blank(schema){switch(schema.kind){case "string":return "";case "nullable":return null;case "boolean":return false;case "array":return [];case "object":return Object.fromEntries(Object.entries(schema.fields).map(([key,s])=>[key,blank(s)]));}}
function pathOk(p){return typeof p==="string"&&/^\/(?:images|uploads|resume)\/[a-zA-Z0-9/_.-]+$/.test(p)&&!p.includes("..")&&!p.includes("//");}
function urlOk(s){if(!s)return true;try{const u=new URL(s);return ["https:","http:"].includes(u.protocol)&&!u.username&&!u.password;}catch{return false;}}
function keyList(items,key,label){
  const set=new Set();for(const item of items){const v=item[key];if(typeof v!=="string"||! /^[a-z0-9][a-z0-9-]{0,99}$/.test(v)||set.has(v))throw err(label+" must use unique lowercase IDs containing letters, numbers or hyphens.");set.add(v);}
}
function validateData(raw){
  if(!raw||typeof raw!=="object"||Array.isArray(raw)||JSON.stringify(raw).length>800000)throw err("Content too large or invalid.");
  const data=normalize(raw,SCHEMA,"content");
  if(!data.siteConfig.name.trim()||!data.siteConfig.hero.typingRoles.length||!data.siteConfig.about.coreValues.length||!data.siteConfig.education.length)throw err("Provide a name, at least one typing role, education record and core value.");
  const resume=data.resumeConfig;
  if(!resume.name.trim()||!resume.summary.trim()||!resume.email.trim()||!resume.phone.trim())throw err("Provide a resume name, email, phone and professional summary.");
  email(resume.email);
  if(!["classic","modern"].includes(resume.defaultTemplate))throw err("Choose a valid resume template.");
  for(const x of resume.technicalSkills)if(!x.category.trim()||!x.details.trim())throw err("Each resume skill category needs a category and details.");
  for(const x of [...resume.experienceEntries,...resume.projectEntries])if(!x.title.trim())throw err("Each resume experience or project needs a title.");
  for(const x of resume.educationEntries)if(!x.degree.trim()||!x.institution.trim())throw err("Each resume education entry needs a degree and institution.");
  if(!data.projects.length)throw err("Keep at least one project so existing case-study routing remains available.");
  for(const [items,key,label] of [[data.projects,"slug","Projects"],[data.blogArticles,"slug","Articles"],[data.experiences,"id","Experience"],[data.workshopsAndLearning,"id","Workshops"],[data.skillCategories,"id","Skills"],[data.serviceCategories,"id","Services"]])keyList(items,key,label);
  for(const p of data.projects){if(!p.title.trim()||!p.category.trim()||!p.thumbnailPath)throw err("Each project needs a title, category and cover image.");p.isLiveConfigured=Boolean(p.liveDemoUrl);}
  for(const a of data.blogArticles){if(!a.title.trim())throw err("Each article needs a title.");}
  for(const p of data.serviceCategories)if(!["code","shield","network","cpu"].includes(p.iconName))throw err("Choose a valid service icon.");
  for(const x of data.experiences)if(!["Entrepreneurship","Internship"].includes(x.type))throw err("Choose a valid experience type.");
  for(const cat of data.skillCategories)for(const x of cat.items)if(!["project","learning"].includes(x.usage))throw err("Choose a valid skill usage type.");
  const repoNames=new Set();for(const p of data.repositoryProfiles){if(!/^[a-zA-Z0-9_.-]{1,100}$/.test(p.repoName)||repoNames.has(p.repoName.toLowerCase()))throw err("Repository names must be unique and valid.");repoNames.add(p.repoName.toLowerCase());}
  return data;
}
function validateMediaAndLinks(data,validPaths){
  const visit=(item,key="")=>{
    if(Array.isArray(item)){for(const v of item)visit(v,key==="galleryPaths"?"galleryPath":key);return;}
    if(item&&typeof item==="object"){for(const [k,v]of Object.entries(item))visit(v,k);return;}
    if(typeof item!=="string")return;
    const media=/Path$/.test(key)||key==="certificateImagePlaceholder";
    if(media&&item&&(!pathOk(item)||!validPaths.has("public"+item)))throw err("Image or PDF not found: "+item);
    if(["profileImagePath","aboutImagePath","founderImagePath","thumbnailPath","logoPlaceholderPath","certificateImagePlaceholder","galleryPath"].includes(key)&&!item)throw err("Select a photo or remove the empty gallery item.");
    if(media&&item&&key==="resumePdfPath"&&!item.toLowerCase().endsWith(".pdf"))throw err("Resume must be a PDF.");
    if(media&&item&&key!=="resumePdfPath"&&!/\.(?:jpg|jpeg|png|webp|svg)$/i.test(item))throw err("Select a supported image format.");
    if((/Url$/.test(key)||["linkedin","github","companyWebsite","whatsapp","website"].includes(key))&&!urlOk(item))throw err("Enter a valid http or https link for "+key+".");
  };
  visit(data);
}
function validateUploads(list){
  if(!Array.isArray(list)||list.length>12)throw err("Upload at most 12 files per publish.");
  let total=0;const seen=new Set();
  return list.map(u=>{
    if(!u||typeof u.path!=="string"||typeof u.content!=="string"||!/^public\/uploads\/[0-9a-f-]{36}\.(webp|pdf|jpg|png)$/.test(u.path)||seen.has(u.path))throw err("Invalid upload path.");
    seen.add(u.path);
    let bytes;try{bytes=unb64(u.content);}catch{throw err("Invalid upload encoding.");}
    total+=bytes.length;if(bytes.length>3*1024*1024||total>9*1024*1024)throw err("Files are limited to 3 MB each and 9 MB per publish.");
    const ext=u.path.split(".").at(-1);const signature=decoder.decode(bytes.slice(0,12));
    const ok=ext==="pdf"?signature.startsWith("%PDF-"):ext==="webp"?signature.startsWith("RIFF")&&signature.slice(8,12)==="WEBP":ext==="jpg"?bytes[0]===255&&bytes[1]===216:ext==="png"?bytes[0]===137&&String.fromCharCode(...bytes.slice(1,4))==="PNG":false;
    if(!ok)throw err("File content does not match its format.");
    return {path:u.path,content:u.content};
  });
}
async function publish(token,payload){
  const revision=payload.revision;if(!/^[0-9a-f]{40}$/.test(revision||""))throw err("Missing source revision.");
  if(await head(token)!==revision)throw err("Someone updated the portfolio since you opened it. Reload before publishing.",409);
  const data=validateData(payload.data),uploads=validateUploads(payload.uploads||[]);
  const [{sources},commit]=await Promise.all([loadSource(token,revision),github(token,repoPath+"/git/commits/"+revision)]);
  const tree=await github(token,repoPath+"/git/trees/"+commit.tree.sha+"?recursive=1");
  if(tree.truncated)throw err("Repository tree too large.",409);
  const validPaths=new Set(tree.tree.filter(x=>x.type==="blob").map(x=>x.path));
  for(const u of uploads){if(validPaths.has(u.path))throw err("Upload filename already exists.");validPaths.add(u.path);}
  validateMediaAndLinks(data,validPaths);
  const changes=[];
  for(const [path,names] of Object.entries(FILES)){let text=sources[path].text;for(const name of names)text=putContent(text,name,data[name]);if(text!==sources[path].text)changes.push({path,mode:"100644",type:"blob",content:text});}
  for(const u of uploads){const blob=await github(token,repoPath+"/git/blobs","POST",{content:u.content,encoding:"base64"});changes.push({path:u.path,mode:"100644",type:"blob",sha:blob.sha});}
  if(!changes.length)return {ok:true,unchanged:true,revision};
  const newTree=await github(token,repoPath+"/git/trees","POST",{base_tree:commit.tree.sha,tree:changes});
  const newCommit=await github(token,repoPath+"/git/commits","POST",{message:"Update portfolio content from owner dashboard",tree:newTree.sha,parents:[revision]});
  if(await head(token)!==revision)throw err("The repository changed while publishing. Reload and retry.",409);
  await github(token,repoPath+"/git/refs/heads/main","PATCH",{sha:newCommit.sha,force:false});
  return {ok:true,revision:newCommit.sha,commitUrl:"https://github.com/"+REPO+"/commit/"+newCommit.sha};
}
export default {
  async fetch(req,env) {
    const url=new URL(req.url), p=url.pathname;
    try{
      if(req.method==="GET"&&p==="/")return asset(HTML,"text/html; charset=utf-8");
      if(req.method==="GET"&&p==="/app.js")return asset(JS,"text/javascript; charset=utf-8");
      if(req.method==="GET"&&p==="/style.css")return asset(CSS,"text/css; charset=utf-8");
      if(req.method==="GET"&&p==="/robots.txt")return asset("User-agent: *\nDisallow: /\n","text/plain");
      if(!p.startsWith("/api/"))return reply({ok:false,error:"Not found"},404);
      if(req.method!=="GET"&&(req.method!=="POST"||req.headers.get("Origin")!==url.origin))throw err("Request origin not allowed.",403);
      if(p==="/api/status"&&req.method==="GET"){
        const [o,s]=await Promise.all([owner(env),auth(req,env)]);
        return reply({ok:true,configured:Boolean(o),signedIn:Boolean(s),email:s?.email||null});
      }
      if(p==="/api/setup"&&req.method==="POST"){
        await throttle(req,env,"setup",6);
        if(await owner(env))throw err("Owner setup already completed.",409);
        const body=await readJSON(req,15000);
        if(!equal(await sha(String(body.code||"")),await sha(env.SETUP_CODE)))throw err("Invalid setup code.",403);
        const mail=email(body.email);validatePassword(body.password);
        await verifyToken(body.githubToken);
        const salt=rand(16),hash=await passwordHash(body.password,salt,env),token=await seal(body.githubToken,env);
        const result=await env.DB.prepare("INSERT OR IGNORE INTO owner(id,email,salt,password_hash,github_token) VALUES(1,?,?,?,?)").bind(mail,salt,hash,token).run();
        if(!result.meta.changes)throw err("Owner setup already completed.",409);
        return session(env,mail);
      }
      if(p==="/api/login"&&req.method==="POST"){
        await throttle(req,env,"login",8);
        const body=await readJSON(req,15000),o=await owner(env);
        if(!o)throw err("Complete the one-time owner setup.",409);
        const mail=typeof body.email==="string"?body.email.trim().toLowerCase():"";
        const password=typeof body.password==="string"&&body.password.length<=128?body.password:"";
        const hash=await passwordHash(password,o.salt,env);
        if(!equal(hash,o.password_hash)||mail!==o.email)throw err("Incorrect email or password.",401);
        return session(env,o.email);
      }
      const s=await auth(req,env);if(!s)throw err("Sign in to continue.",401);
      if(p==="/api/logout"&&req.method==="POST"){
        await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(s.token_hash).run();
        return reply({ok:true},200,{"Set-Cookie":COOKIE+"=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0"});
      }
      if(p==="/api/password"&&req.method==="POST"){
        await throttle(req,env,"password",6);
        const body=await readJSON(req,15000);validatePassword(body.newPassword);
        if(typeof body.currentPassword!=="string"||body.currentPassword.length>128||!equal(await passwordHash(body.currentPassword,s.salt,env),s.password_hash))throw err("Current password is incorrect.",401);
        const salt=rand(16),hash=await passwordHash(body.newPassword,salt,env);
        await env.DB.batch([env.DB.prepare("UPDATE owner SET salt=?,password_hash=? WHERE id=1").bind(salt,hash),env.DB.prepare("DELETE FROM sessions")]);
        return session(env,s.email);
      }
      if(p==="/api/token"&&req.method==="POST"){
        await throttle(req,env,"token",6);
        const body=await readJSON(req,15000);
        if(typeof body.password!=="string"||body.password.length>128||!equal(await passwordHash(body.password,s.salt,env),s.password_hash))throw err("Password is incorrect.",401);
        await verifyToken(body.githubToken);
        await env.DB.prepare("UPDATE owner SET github_token=? WHERE id=1").bind(await seal(body.githubToken,env)).run();
        return reply({ok:true});
      }
      if(p==="/api/content"&&req.method==="GET"){
        const token=await open(s.github_token,env),revision=await head(token);
        const {data}=await loadSource(token,revision);
        return reply({ok:true,revision,data:normalize(data,SCHEMA,"content"),schema:SCHEMA});
      }
      if(p==="/api/publish"&&req.method==="POST"){
        const payload=await readJSON(req);
        return reply(await publish(await open(s.github_token,env),payload));
      }
      return reply({ok:false,error:"Not found"},404);
    }catch(e){
      return reply({ok:false,error:e.status?e.message:"The editor encountered an error. Please try again."},e.status||500);
    }
  }
};

