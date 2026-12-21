"use strict";
const PORTFOLIO="https://satvik-nayak.github.io/portfolio-satviknayak";
const REPO="https://github.com/Satvik-Nayak/portfolio-satviknayak";
const app=document.getElementById("app"), logout=document.getElementById("logout");
let state={data:null,schema:null,revision:null,uploads:new Map(),dirty:false,tab:"siteConfig",busy:false,email:null};
const sections=[
  ["siteConfig","Personal profile & photos","Profile, hero text, contact details, education, gallery and resume PDF"],
  ["resumeConfig","ATS resume templates","Edit the resume’s contact details, summary, skills, experience, projects, education, certifications and languages. Both templates use this content."],
  ["projects","Projects","Add, edit, reorder or remove projects, case studies, links, cover photos and galleries"],
  ["blogArticles","Blog articles","Write, edit or remove articles and add article photos"],
  ["experiences","Work experience","Roles, organizations, dates, responsibilities and technologies"],
  ["workshopsAndLearning","Certificates & learning","Workshops, issuing organizations, dates and certificate images"],
  ["skillCategories","Skills","Skill categories, tools and learning status"],
  ["companyProfile","Company profile","Company branding, founder details, contact information and logo"],
  ["serviceCategories","Services","Service categories, descriptions and service lists"],
  ["repositoryProfiles","Public repositories","Edit portfolio repository summaries and deployment links"],
  ["account","Account settings","Change your password or renew GitHub authorization"]
];
const labels={defaultTemplate:"Default resume design",technicalSkills:"Technical skills",experienceEntries:"Internships & experience",projectEntries:"Resume projects",educationEntries:"Education",linkedinUrl:"LinkedIn URL (optional)",category:"Category",details:"Skills / keywords",dates:"Dates",bullets:"Bullet points",profileImagePath:"Hero portrait",aboutImagePath:"About portrait",founderImagePath:"Founder portrait",thumbnailPath:"Cover photo",galleryPaths:"Photo gallery",resumePdfPath:"Resume PDF",logoPlaceholderPath:"Company logo",certificateImagePlaceholder:"Certificate photo",issuingOrganizationPlaceholder:"Issuing organization",datePlaceholder:"Date",githubUrl:"GitHub repository URL",liveDemoUrl:"Live demo URL",repoName:"Repository name",isEditableDraft:"Draft (internal label only)",overrideDescription:"Override GitHub description",liveUrl:"Live website URL",iconSlug:"Simple Icons identifier",type:"Experience type",usage:"Skill status",slug:"URL slug",id:"Unique ID",coreValues:"Core values"};
const title=k=>labels[k]||k.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/^./,s=>s.toUpperCase());
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function button(txt,cls,fn){const b=el("button",cls,txt);b.type="button";b.addEventListener("click",fn);return b;}
function link(txt,url){const a=el("a","link",txt);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function msg(parent,text,kind=""){let m=parent.querySelector(":scope > .message");if(!m){m=el("div","message");m.setAttribute("role","status");parent.prepend(m);}m.className="message "+kind;m.textContent=text;m.hidden=!text;return m;}
async function api(path,body){
  const res=await fetch("/api/"+path,{method:body===undefined?"GET":"POST",credentials:"same-origin",headers:body===undefined?{}:{"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body)});
  const data=await res.json().catch(()=>({error:"Unexpected server response."}));
  if(!res.ok||!data.ok)throw new Error(data.error||"Request failed.");
  return data;
}
function formField(label,opts={}){const wrap=el("label","field"),sp=el("span","",label),input=el("input");input.type=opts.type||"text";input.required=opts.required!==false;input.autocomplete=opts.autocomplete||"off";if(opts.value)input.value=opts.value;if(opts.minLength)input.minLength=opts.minLength;if(opts.placeholder)input.placeholder=opts.placeholder;wrap.append(sp,input);return {wrap,input};}
function loginForm(configured){
  logout.hidden=true;app.replaceChildren();const box=el("section","login");app.append(box);box.append(el("h1","",configured?"Owner sign in":"Set up owner account"),el("p","",configured?"Sign in to manage and publish your portfolio.":"Complete this once. Your chosen email and password will be used for future access."));
  const form=el("form","form"),mail=formField("Email address",{type:"email",autocomplete:"username",value:"satviknayak63@gmail.com"}),pass=formField(configured?"Password":"Choose password",{type:"password",autocomplete:configured?"current-password":"new-password",minLength:12});
  let code,token,confirmPass;if(!configured){
    const guide=el("div","guide");guide.append(el("strong","","Connect GitHub once"));
    const instructions=el("ol");for(const s of ["Create a fine-grained personal access token in your GitHub account.","Select only the portfolio-satviknayak repository.","Set Repository permissions → Contents to Read and write. Choose an expiration date.","Copy the token into the secure field below."])instructions.append(el("li","",s));guide.append(instructions,link("Open GitHub token settings ↗","https://github.com/settings/personal-access-tokens/new"));form.append(guide);
    code=formField("One-time setup code",{type:"password",autocomplete:"off"});const fragment=new URLSearchParams(location.hash.slice(1));if(fragment.has("setup")){code.input.value=fragment.get("setup");history.replaceState(null,"",location.pathname);}
    token=formField("Fine-grained GitHub token",{type:"password",autocomplete:"off",placeholder:"github_pat_…"});confirmPass=formField("Confirm password",{type:"password",autocomplete:"new-password",minLength:12});
    form.append(code.wrap,mail.wrap,pass.wrap,confirmPass.wrap,token.wrap);form.append(el("small","muted","The token is encrypted on the server. Never share your password or token in chat."));
  }else form.append(mail.wrap,pass.wrap);
  const submit=el("button","",configured?"Sign in":"Create account and connect");form.append(submit);box.append(form);
  form.addEventListener("submit",async e=>{e.preventDefault();if(submit.disabled)return;submit.disabled=true;msg(box,"Connecting…");
    try{if(!configured&&pass.input.value!==confirmPass.input.value)throw Error("Passwords do not match.");
      const body={email:mail.input.value,password:pass.input.value};if(!configured){body.code=code.input.value;body.githubToken=token.input.value;}
      const r=await api(configured?"login":"setup",body);pass.input.value="";if(token)token.input.value="";state.email=r.email;await loadContent();
    }catch(e){msg(box,e.message,"error");}finally{submit.disabled=false;}
  });
}
function blank(s){switch(s.kind){case "string":return "";case "nullable":return null;case "boolean":return false;case "array":return [];case "object":return Object.fromEntries(Object.entries(s.fields).map(([k,v])=>[k,blank(v)]));}}
function newItem(schema,key){
  const v=blank(schema);if(!v||typeof v!=="object"||Array.isArray(v))return v;
  const id=crypto.randomUUID().slice(0,8);
  if("slug" in v)v.slug="new-"+id;if("id" in v)v.id="new-"+id;
  if("title" in v)v.title="New "+(key==="projects"?"project":key==="blogArticles"?"article":"item");
  if("thumbnailPath" in v)v.thumbnailPath="/images/profile-placeholder.svg";
  if("type" in v)v.type="Internship";if("usage" in v)v.usage="project";if("iconName" in v)v.iconName="code";
  if("certificateImagePlaceholder" in v)v.certificateImagePlaceholder="/images/certificates/placeholder-certificate.svg";
  if("repoName" in v)v.repoName="new-"+id;
  return v;
}
function changed(){state.dirty=true;const status=document.getElementById("save-status");if(status)status.textContent="Unpublished changes";document.querySelectorAll(".publish").forEach(b=>b.disabled=state.busy);}
function imageKey(key){return /(?:ImagePath|thumbnailPath|logoPlaceholderPath|certificateImagePlaceholder|galleryPath)$/.test(key);}
function previewPath(path){if(!path)return "";return state.uploads.get("public"+path)?.preview||PORTFOLIO+path;}
async function readFile(file,key){
  if(file.size>15*1024*1024)throw Error("Choose a file smaller than 15 MB.");
  let blob=file,ext="pdf";
  if(key==="resumePdfPath"){if(file.type!=="application/pdf"&&!file.name.toLowerCase().endsWith(".pdf"))throw Error("Choose a PDF file.");}
  else{
    if(!["image/jpeg","image/png","image/webp"].includes(file.type))throw Error("Choose a JPG, PNG or WebP image.");
    const bitmap=await createImageBitmap(file);const ratio=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));canvas.getContext("2d").drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("Cannot read this photo.")),"image/webp",0.9));ext="webp";
  }
  if(blob.size>3*1024*1024)throw Error("File is too large. Maximum compressed size is 3 MB.");
  const dataURL=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});
  const path="/uploads/"+crypto.randomUUID()+"."+ext;const entry={path:"public"+path,content:dataURL.split(",")[1],preview:URL.createObjectURL(blob),bytes:blob.size};
  state.uploads.set(entry.path,entry);return path;
}
function mediaEditor(value,schema,key,set){
  const wrap=el("div","field wide"),label=el("span","",title(key)),row=el("div","media"),details=el("div"),name=el("div","file-summary",value?value.split("/").at(-1):"No file selected"),actions=el("div","media-actions"),file=el("input","upload");file.type="file";file.accept=key==="resumePdfPath"?"application/pdf": "image/jpeg,image/png,image/webp";
  if(imageKey(key)){const img=el("img");img.alt="Photo preview";if(value)img.src=previewPath(value);img.addEventListener("error",()=>{img.removeAttribute("src");img.alt="Photo unavailable";});row.append(img);}else row.append(el("span","badge","PDF"));
  const btn=button(value?"Replace file":"Upload file","secondary small",()=>file.click());actions.append(btn,file);
  if(key==="resumePdfPath"&&value)actions.append(button("Remove PDF","danger small",()=>{set("");renderDashboard();}));
  details.append(name,actions);row.append(details);wrap.append(label,row);
  file.addEventListener("change",async()=>{if(!file.files?.length)return;btn.disabled=true;btn.textContent="Processing…";try{const path=await readFile(file.files[0],key);set(path);changed();renderDashboard();}catch(e){msg(document.querySelector(".workspace"),e.message,"error");}finally{btn.disabled=false;}});
  return wrap;
}
function makeEditor(value,schema,key,set,path=[]){
  if(schema.kind==="object"){const g=el("div","object-grid");for(const [k,s] of Object.entries(schema.fields)){if(k==="isLiveConfigured"||k==="isEditableDraft")continue;const current=value[k];const editor=makeEditor(current,s,k,v=>{value[k]=v;changed();},[...path,k]);if(s.kind==="object"||s.kind==="array"){const box=el("div","group wide");if(s.kind==="object")box.append(el("h3","",title(k)));box.append(editor);g.append(box);}else g.append(editor);}return g;}
  if(schema.kind==="array"){
    const container=el("div","array");
    if(schema.item.kind==="string"&&key!=="galleryPaths"){
      const f=el("label","field wide"),t=el("textarea");t.value=value.join("\n");t.rows=Math.max(3,Math.min(8,value.length+1));t.addEventListener("input",()=>{set(t.value.split("\n").map(s=>s.trim()).filter(Boolean));changed();});f.append(el("span","",title(key)),t,el("small","muted","One item per line."));return f;
    }
    const header=el("div","array-head");header.append(el("h3","",title(key)),button(key==="galleryPaths"?"Add photo":"Add item","secondary small",()=>{if(key==="galleryPaths"){const picker=el("input");picker.type="file";picker.accept="image/jpeg,image/png,image/webp";picker.multiple=true;picker.addEventListener("change",async()=>{try{for(const f of picker.files)value.push(await readFile(f,"galleryPath"));set(value);changed();renderDashboard();}catch(e){msg(document.querySelector(".workspace"),e.message,"error");}});picker.click();}else{value.push(newItem(schema.item,key));set(value);changed();renderDashboard();}}));container.append(header);
    if(!value.length)container.append(el("p","empty","No items yet."));
    value.forEach((item,index)=>{
      const wrapper=el("details","array-item"),summary=el("summary"),name=typeof item==="string"?"Photo "+(index+1):(item.title||item.name||item.role||item.degree||item.heading||item.repoName||item.category||"Item "+(index+1));summary.append(el("span","item-title",name));wrapper.append(summary);
      if(key==="galleryPaths"||name.startsWith("New")||value.length===1)wrapper.open=true;
      const body=el("div","rowbody"),buttons=el("div","actions");
      const move=(delta)=>{const n=index+delta;if(n<0||n>=value.length)return;[value[index],value[n]]=[value[n],value[index]];set(value);changed();renderDashboard();};
      const up=button("↑ Up","secondary small",()=>move(-1)),down=button("↓ Down","secondary small",()=>move(1));up.disabled=index===0;down.disabled=index===value.length-1;
      buttons.append(up,down,button("Delete","danger small",()=>{if((key==="projects"||key==="education"||key==="coreValues")&&value.length===1){msg(document.querySelector(".workspace"),"Keep at least one "+title(key).toLowerCase()+" item.","error");return;}if(confirm("Delete "+name+"? This becomes public only when you publish.")){value.splice(index,1);set(value);changed();renderDashboard();}}));body.append(buttons);
      body.append(makeEditor(item,schema.item,key==="galleryPaths"?"galleryPath":key,v=>{value[index]=v;set(value);changed();},[...path,index]));wrapper.append(body);container.append(wrapper);
    });return container;
  }
  if(imageKey(key)||key==="resumePdfPath")return mediaEditor(value,schema,key,set);
  if(schema.kind==="boolean"){
    const wrap=el("label","field");const input=el("input");input.type="checkbox";input.checked=Boolean(value);input.addEventListener("change",()=>{set(input.checked);changed();});wrap.append(el("span","",title(key)),input);return wrap;
  }
  const many=["description","summary","solution","problemStatement","body","notes","tagline","availability","professionalTitle","details"].includes(key);
  const wrap=el("label","field"+(many?" wide":"")),label=el("span","",path.includes("projectEntries")&&key==="liveDemoUrl"?"Live Demo URL (optional)":path.includes("projectEntries")&&key==="githubUrl"?"GitHub URL (optional)":title(key)),enumValues={defaultTemplate:["classic","modern"],type:["Entrepreneurship","Internship"],usage:["project","learning"],iconName:["code","shield","network","cpu"]};
  let input;
  if(enumValues[key]){input=el("select");for(const v of enumValues[key]){const option=el("option","",key==="defaultTemplate"?(v==="classic"?"Classic – original navy / serif":"Modern – clean sans-serif"):v);option.value=v;input.append(option);}}
  else if(many){input=el("textarea");input.rows=4;}
  else{input=el("input");input.type=key==="email"?"email":/Url$/.test(key)?"url":"text";if(path.includes("projectEntries")&&["liveDemoUrl","githubUrl"].includes(key))input.placeholder="https://…";}
  input.value=value??"";input.addEventListener("input",()=>{set(schema.kind==="nullable"&&!input.value?null:input.value);changed();});wrap.append(label,input);return wrap;
}
function accountEditor(host){
  const panel=el("section","account");panel.append(el("h3","","Change password"));
  const f=el("form","form"),old=formField("Current password",{type:"password",autocomplete:"current-password"}),next=formField("New password",{type:"password",autocomplete:"new-password",minLength:12}),again=formField("Confirm new password",{type:"password",autocomplete:"new-password",minLength:12}),save=el("button","","Change password");f.append(old.wrap,next.wrap,again.wrap,save);panel.append(f);
  f.addEventListener("submit",async e=>{e.preventDefault();save.disabled=true;try{if(next.input.value!==again.input.value)throw Error("Passwords do not match.");await api("password",{currentPassword:old.input.value,newPassword:next.input.value});f.reset();msg(host,"Password changed. Other sessions have been signed out.","success");}catch(e){msg(host,e.message,"error");}finally{save.disabled=false;}});
  panel.append(el("hr","divider"),el("h3","","Renew GitHub token"),el("p","muted","When your fine-grained token expires, create a new token with Contents: Read and write for this repository only."),link("Open GitHub token settings ↗","https://github.com/settings/personal-access-tokens/new"));const g=el("form","form"),pwd=formField("Current password",{type:"password",autocomplete:"current-password"}),token=formField("New fine-grained token",{type:"password",placeholder:"github_pat_…"}),renew=el("button","","Update authorization");g.append(pwd.wrap,token.wrap,renew);panel.append(g);g.addEventListener("submit",async e=>{e.preventDefault();renew.disabled=true;try{await api("token",{password:pwd.input.value,githubToken:token.input.value});g.reset();msg(host,"GitHub authorization renewed.","success");}catch(e){msg(host,e.message,"error");}finally{renew.disabled=false;}});return panel;
}
function renderDashboard(){
  logout.hidden=false;app.replaceChildren();const root=el("div","dashboard"),side=el("aside","sidebar"),nav=el("nav","nav"),workspace=el("section","workspace"),toolbar=el("header","toolbar");side.append(el("h2","","Content"),nav);root.append(side,workspace);app.append(root);
  for(const [key,label]of sections){const b=button(label,state.tab===key?"active":"",()=>{state.tab=key;renderDashboard();});b.setAttribute("aria-current",state.tab===key?"page":"false");nav.append(b);}
  const [,label,sub]=sections.find(x=>x[0]===state.tab)||sections[0];const info=el("div");info.append(el("h1","",label),el("p","",sub));toolbar.append(info);
  const group=el("div","actions");group.append(button("Reload","secondary",()=>{if(!state.dirty||confirm("Discard unpublished changes and reload?"))loadContent();}),button("Publish changes","publish",publish));toolbar.append(group);workspace.append(toolbar);
  if(!state.data&&state.tab!=="account"){workspace.append(el("p","message","Could not load repository content. Renew your token in Account settings or reload."));return;}
  const editor=el("div","editor");
  if(state.tab==="account")editor.append(accountEditor(workspace));
  else{const section=el("section");if(state.tab==="resumeConfig"){
    const guide=el("div","guide resume-guide");guide.append(el("strong","","Edit once, use both designs"),el("p","","Classic matches your original resume; Modern uses a clean single-column layout. Both have selectable text and can be saved as PDF. Your resume contact details are separate from the portfolio profile. For each resume project, enter Live Demo and GitHub URLs in their separate fields; leave either blank to hide that link. Changes become public only after publishing."),link("Open published resume ↗",PORTFOLIO+"/resume/"));section.append(guide);
  }section.append(makeEditor(state.data[state.tab],state.schema.fields[state.tab],state.tab,v=>{state.data[state.tab]=v;changed();}));editor.append(section);}
  workspace.append(editor);const sticky=el("div","sticky-save"),status=el("span","status",state.dirty?"Unpublished changes":"All loaded changes saved");status.id="save-status";sticky.append(status,button("Publish changes","publish",publish));workspace.append(sticky);document.querySelectorAll(".publish").forEach(b=>b.disabled=state.busy||!state.dirty||!state.data);
}
async function loadContent(){
  logout.hidden=false;app.replaceChildren(el("section","login","Loading your portfolio…"));try{const r=await api("content");for(const item of state.uploads.values())URL.revokeObjectURL(item.preview);state.data=r.data;state.schema=r.schema;state.revision=r.revision;state.uploads=new Map();state.dirty=false;renderDashboard();}
  catch(e){state.data=null;state.tab="account";renderDashboard();msg(document.querySelector(".workspace"),e.message,"error");}
}
async function publish(){
  if(state.busy||!state.data||!state.dirty)return;const host=document.querySelector(".workspace");if(!confirm("Publish all changes to the public portfolio? GitHub Pages will rebuild the site."))return;
  state.busy=true;document.querySelector(".dashboard").inert=true;logout.disabled=true;document.querySelectorAll(".publish").forEach(b=>b.disabled=true);msg(host,"Uploading photos and publishing content…");
  try{
    const encoded=JSON.stringify(state.data);const uploads=[...state.uploads.values()].filter(u=>!u.published&&encoded.includes(JSON.stringify(u.path.slice(6)))).map(({path,content})=>({path,content}));
    const out=await api("publish",{revision:state.revision,data:state.data,uploads});state.revision=out.revision;state.dirty=false;for(const u of uploads){const entry=state.uploads.get(u.path);if(entry)entry.published=true;}
    renderDashboard();const now=document.querySelector(".workspace");const m=msg(now,out.unchanged?"No changes needed.":"Saved to GitHub. The public site will update after its automatic build completes.","success");if(out.commitUrl){m.append(document.createTextNode(" "),link("View commit ↗",out.commitUrl),document.createTextNode(" · "),link("Build status ↗",REPO+"/actions"));}
  }catch(e){msg(host,e.message,"error");}finally{state.busy=false;const dashboard=document.querySelector(".dashboard");if(dashboard)dashboard.inert=false;logout.disabled=false;document.querySelectorAll(".publish").forEach(b=>b.disabled=!state.dirty);}
}
logout.addEventListener("click",async()=>{if(state.dirty&&!confirm("Discard unpublished changes and sign out?"))return;try{await api("logout",{});}finally{state={data:null,schema:null,revision:null,uploads:new Map(),dirty:false,tab:"siteConfig",busy:false,email:null};loginForm(true);}});
window.addEventListener("beforeunload",e=>{if(state.dirty){e.preventDefault();e.returnValue="";}});
(async()=>{try{const s=await api("status");if(s.signedIn){state.email=s.email;await loadContent();}else loginForm(s.configured);}catch(e){app.replaceChildren();const box=el("section","login");box.append(el("h1","","Editor unavailable"),el("p","message error",e.message),button("Retry","",()=>location.reload()));app.append(box);}})();

