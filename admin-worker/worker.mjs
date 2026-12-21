const SCHEMA={"kind":"object","fields":{"siteConfig":{"kind":"object","fields":{"name":{"kind":"string"},"initials":{"kind":"string"},"professionalTitle":{"kind":"string"},"companyName":{"kind":"string"},"designation":{"kind":"string"},"location":{"kind":"string"},"graduationYear":{"kind":"string"},"preferredJobLocations":{"kind":"array","item":{"kind":"string"}},"targetRoles":{"kind":"array","item":{"kind":"string"}},"availability":{"kind":"string"},"openToWorkText":{"kind":"string"},"phone":{"kind":"string"},"email":{"kind":"string"},"links":{"kind":"object","fields":{"linkedin":{"kind":"string"},"github":{"kind":"string"},"companyWebsite":{"kind":"string"},"whatsapp":{"kind":"string"}}},"profileImagePath":{"kind":"string"},"aboutImagePath":{"kind":"string"},"founderImagePath":{"kind":"string"},"resumePdfPath":{"kind":"string"},"hero":{"kind":"object","fields":{"greeting":{"kind":"string"},"tagline":{"kind":"string"},"description":{"kind":"string"},"typingRoles":{"kind":"array","item":{"kind":"string"}}}},"about":{"kind":"object","fields":{"paragraphs":{"kind":"array","item":{"kind":"string"}},"coreValues":{"kind":"array","item":{"kind":"object","fields":{"title":{"kind":"string"},"description":{"kind":"string"}}}}}},"education":{"kind":"array","item":{"kind":"object","fields":{"degree":{"kind":"string"},"institution":{"kind":"string"},"university":{"kind":"string"},"duration":{"kind":"string"},"graduationBatch":{"kind":"string"},"location":{"kind":"string"},"areasOfStudy":{"kind":"array","item":{"kind":"string"}}}}},"footer":{"kind":"object","fields":{"quote":{"kind":"string"}}},"galleryPaths":{"kind":"array","item":{"kind":"string"}}}},"projects":{"kind":"array","item":{"kind":"object","fields":{"slug":{"kind":"string"},"title":{"kind":"string"},"category":{"kind":"string"},"filterTags":{"kind":"array","item":{"kind":"string"}},"description":{"kind":"string"},"techStack":{"kind":"array","item":{"kind":"string"}},"additionalTech":{"kind":"array","item":{"kind":"string"}},"highlights":{"kind":"array","item":{"kind":"string"}},"githubUrl":{"kind":"nullable"},"liveDemoUrl":{"kind":"nullable"},"isLiveConfigured":{"kind":"boolean"},"thumbnailPath":{"kind":"string"},"caseStudy":{"kind":"object","fields":{"problemStatement":{"kind":"string"},"solution":{"kind":"string"},"architecture":{"kind":"array","item":{"kind":"string"}},"implementedFeatures":{"kind":"array","item":{"kind":"string"}},"proposedFeatures":{"kind":"array","item":{"kind":"string"}},"futureEnhancements":{"kind":"array","item":{"kind":"string"}}}},"galleryPaths":{"kind":"array","item":{"kind":"string"}}}}},"blogArticles":{"kind":"array","item":{"kind":"object","fields":{"slug":{"kind":"string"},"title":{"kind":"string"},"category":{"kind":"string"},"summary":{"kind":"string"},"isEditableDraft":{"kind":"boolean"},"sections":{"kind":"array","item":{"kind":"object","fields":{"heading":{"kind":"string"},"body":{"kind":"string"}}}},"galleryPaths":{"kind":"array","item":{"kind":"string"}}}}},"experiences":{"kind":"array","item":{"kind":"object","fields":{"id":{"kind":"string"},"role":{"kind":"string"},"organization":{"kind":"string"},"duration":{"kind":"string"},"location":{"kind":"string"},"type":{"kind":"string"},"responsibilities":{"kind":"array","item":{"kind":"string"}},"technologies":{"kind":"array","item":{"kind":"string"}}}}},"workshopsAndLearning":{"kind":"array","item":{"kind":"object","fields":{"id":{"kind":"string"},"title":{"kind":"string"},"category":{"kind":"string"},"issuingOrganizationPlaceholder":{"kind":"string"},"datePlaceholder":{"kind":"string"},"certificateImagePlaceholder":{"kind":"string"},"notes":{"kind":"string"}}}},"companyProfile":{"kind":"object","fields":{"name":{"kind":"string"},"tagline":{"kind":"string"},"founded":{"kind":"string"},"founderAndCeo":{"kind":"string"},"businessType":{"kind":"string"},"industry":{"kind":"string"},"headquarters":{"kind":"string"},"serviceCoverage":{"kind":"string"},"website":{"kind":"string"},"email":{"kind":"string"},"phone":{"kind":"string"},"alternatePhone":{"kind":"string"},"logoPlaceholderPath":{"kind":"string"},"description":{"kind":"string"}}},"serviceCategories":{"kind":"array","item":{"kind":"object","fields":{"id":{"kind":"string"},"title":{"kind":"string"},"iconName":{"kind":"string"},"description":{"kind":"string"},"services":{"kind":"array","item":{"kind":"string"}}}}},"skillCategories":{"kind":"array","item":{"kind":"object","fields":{"id":{"kind":"string"},"title":{"kind":"string"},"subtitle":{"kind":"string"},"items":{"kind":"array","item":{"kind":"object","fields":{"name":{"kind":"string"},"usage":{"kind":"string"},"iconSlug":{"kind":"string"}}}}}}},"repositoryProfiles":{"kind":"array","item":{"kind":"object","fields":{"repoName":{"kind":"string"},"description":{"kind":"string"},"liveUrl":{"kind":"string"},"overrideDescription":{"kind":"boolean"}}}},"resumeConfig":{"kind":"object","fields":{"name":{"kind":"string"},"location":{"kind":"string"},"phone":{"kind":"string"},"email":{"kind":"string"},"linkedinUrl":{"kind":"string"},"githubUrl":{"kind":"string"},"defaultTemplate":{"kind":"string"},"summary":{"kind":"string"},"technicalSkills":{"kind":"array","item":{"kind":"object","fields":{"category":{"kind":"string"},"details":{"kind":"string"}}}},"experienceEntries":{"kind":"array","item":{"kind":"object","fields":{"title":{"kind":"string"},"dates":{"kind":"string"},"bullets":{"kind":"array","item":{"kind":"string"}}}}},"projectEntries":{"kind":"array","item":{"kind":"object","fields":{"title":{"kind":"string"},"technologies":{"kind":"string"},"liveDemoUrl":{"kind":"string"},"githubUrl":{"kind":"string"},"bullets":{"kind":"array","item":{"kind":"string"}}}}},"educationEntries":{"kind":"array","item":{"kind":"object","fields":{"degree":{"kind":"string"},"institution":{"kind":"string"},"dates":{"kind":"string"}}}},"certifications":{"kind":"array","item":{"kind":"string"}},"languages":{"kind":"array","item":{"kind":"string"}}}}}};
const HTML="<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<title>Portfolio Admin | Satvik Nayak</title>\n<link rel=\"stylesheet\" href=\"/style.css\">\n<script defer src=\"/app.js\"></script>\n</head>\n<body>\n<header class=\"topbar\">\n  <a class=\"brand\" href=\"/\"><span class=\"monogram\">SN</span><span>Portfolio Admin<small>Satvik Nayak</small></span></a>\n  <div class=\"actions\"><a class=\"link\" href=\"https://satvik-nayak.github.io/portfolio-satviknayak/\" target=\"_blank\" rel=\"noopener noreferrer\">View portfolio ↗</a><button id=\"logout\" type=\"button\" class=\"secondary\" hidden>Sign out</button></div>\n</header>\n<main id=\"app\" aria-live=\"polite\"><section class=\"login\"><h1>Loading editor…</h1></section></main>\n<noscript>JavaScript is required to manage your portfolio.</noscript>\n</body></html>\n";
const CSS=":root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:#1a2331;background:#f3f5f8;font-size:15px;line-height:1.55;--border:#dbe1e8;--blue:#1256ae;--muted:#637184;--navy:#152536}\n*{box-sizing:border-box}body{margin:0}a{color:var(--blue);text-decoration:none}button,input,textarea,select{font:inherit}button,a,input,textarea,select,summary{touch-action:manipulation}button{cursor:pointer;background:var(--blue);color:white;border:1px solid transparent;padding:.66rem 1rem;border-radius:8px;font-weight:650;min-height:42px}button:hover{filter:brightness(.96)}button:disabled{cursor:wait;opacity:.6}button.secondary{background:white;color:var(--navy);border-color:var(--border)}button.danger{background:#fff;color:#b42318;border-color:#f2c4bf}button.small{padding:.4rem .65rem;min-height:34px;font-size:.84rem}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #8dbbff;outline-offset:2px}[hidden]{display:none!important}\n.topbar{height:auto;min-height:74px;display:flex;align-items:center;justify-content:space-between;padding:14px max(20px,calc((100vw - 1440px)/2));gap:18px;background:#fff;border-bottom:1px solid var(--border)}.brand{display:flex;gap:12px;align-items:center;color:var(--navy);font-size:18px;font-weight:750;line-height:1.3}.brand small{display:block;font-weight:500;color:var(--muted);font-size:12px}.monogram{display:grid;place-items:center;width:44px;height:44px;background:#182f4a;color:white;border-radius:11px;font-size:17px;letter-spacing:-1px}.actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.link{font-size:13px;font-weight:650}.login{max-width:510px;margin:40px auto 70px;background:white;border:1px solid var(--border);border-radius:15px;padding:32px;box-shadow:0 10px 45px #122b4410}.login h1{font-size:27px;line-height:1.25;margin:0 0 8px}.login p{color:var(--muted);font-size:14px}.form{display:grid;gap:15px;margin-top:24px}.field{display:grid;gap:6px;min-width:0}.field>span,.field>label{font-size:13px;font-weight:700;color:#36465c}.field input,.field textarea,.field select{width:100%;padding:10px 12px;border:1px solid #cdd5df;border-radius:7px;color:#17283b;background:#fff;font-size:14px}.field textarea{resize:vertical;min-height:86px}.field input[type=checkbox]{width:18px;height:18px}.field small,.muted{color:var(--muted);font-size:13px}.field label{display:block}.message{padding:12px 15px;border-radius:8px;background:#eaf4ff;color:#15477b;border:1px solid #c1dbfb;overflow-wrap:anywhere}.message.error{background:#fff1ef;border-color:#f4c1ba;color:#9d291d}.message.success{background:#e8f8ed;border-color:#b6dec1;color:#215b31}.login .message{margin-top:12px}.guide{border:1px solid var(--border);border-radius:9px;padding:14px;background:#f8fafc}.guide ol{padding-left:20px;margin:8px 0;font-size:13px}\n.dashboard{max-width:1440px;margin:0 auto;display:grid;grid-template-columns:236px minmax(0,1fr);min-height:calc(100vh - 74px)}.sidebar{padding:24px 16px;border-right:1px solid var(--border);background:#fff;position:sticky;top:0;align-self:start}.sidebar h2{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:0 8px 9px}.nav{display:grid;gap:5px}.nav button{color:#36465c;text-align:left;background:transparent;border:0;font-weight:600;border-radius:8px;padding:11px 12px}.nav button.active{background:#e6effb;color:#114f99}.workspace{padding:26px clamp(18px,3vw,40px) 60px;min-width:0}.toolbar{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:18px}.toolbar h1{font-size:28px;line-height:1.2;margin:0 0 6px}.toolbar p{margin:0;color:var(--muted);font-size:13px}.workspace .message{margin-bottom:16px}.editor{display:grid;gap:16px}.editor>section,.group{min-width:0;background:white;border:1px solid var(--border);border-radius:11px;padding:18px}.group h3{margin:0 0 12px;font-size:16px}.object-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.object-grid>.wide{grid-column:1/-1}.array{display:grid;gap:10px;min-width:0}.array-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.array-head h3{margin:0;font-size:14px}.array-item{border:1px solid var(--border);border-radius:8px;background:#f8fafc;overflow:hidden}.array-item>summary{padding:12px;cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;font-weight:650}.array-item>summary::before{content:'▸';color:var(--muted)}.array-item[open]>summary::before{content:'▾'}.array-item>.rowbody{padding:0 13px 13px}.array-item>.rowbody>.actions{margin:0 0 13px;justify-content:flex-end}.array-item>.rowbody>.object-grid{gap:12px}.item-title{overflow-wrap:anywhere;min-width:0}.media{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;padding:10px;border:1px solid var(--border);border-radius:8px;background:#fafbfd}.media img{width:96px;height:72px;object-fit:cover;border-radius:5px;background:#e5e7eb}.media .file-summary{overflow:hidden;color:var(--muted);font-size:12px;overflow-wrap:anywhere}.media-actions{display:flex;gap:7px;flex-wrap:wrap;align-items:center}.media .upload{display:none}.empty{font-size:13px;color:var(--muted);margin:0}.badge{border-radius:100px;background:#e6effb;color:#114f99;padding:4px 10px;font-size:12px;font-weight:650}.status{font-size:12px;color:var(--muted)}.sticky-save{position:sticky;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#f3f5f8ee;margin-top:18px;padding:12px 0;border-top:1px solid var(--border);backdrop-filter:blur(10px)}.account{max-width:650px}.divider{border:0;height:1px;background:var(--border);margin:24px 0}.gallery-array{display:grid;gap:10px}.gallery-array .media{grid-template-columns:96px 1fr}.file-input{max-width:100%}\n@media(max-width:780px){.dashboard{grid-template-columns:1fr}.sidebar{position:relative;border-right:0;border-bottom:1px solid var(--border);padding:12px 14px}.nav{display:flex;overflow-x:auto;white-space:nowrap;gap:4px}.nav button{flex:none;min-height:40px;font-size:13px}.sidebar h2{display:none}.toolbar h1{font-size:23px}.topbar{padding:12px 14px}.brand{font-size:15px}.monogram{width:38px;height:38px}.topbar .actions{justify-content:flex-end;gap:7px}.link{font-size:12px}.topbar button{font-size:12px;padding:7px 10px;min-height:36px}.workspace{padding:18px 14px 50px}.object-grid{grid-template-columns:minmax(0,1fr)}.login{margin:24px 14px;padding:22px}.editor>section,.group{padding:13px}.sticky-save{position:static}.toolbar .actions{width:100%}.media{grid-template-columns:75px 1fr}.media img{width:75px;height:62px}}\n\n";
const JS="\"use strict\";\nconst PORTFOLIO=\"https://satvik-nayak.github.io/portfolio-satviknayak\";\nconst REPO=\"https://github.com/Satvik-Nayak/portfolio-satviknayak\";\nconst app=document.getElementById(\"app\"), logout=document.getElementById(\"logout\");\nlet state={data:null,schema:null,revision:null,uploads:new Map(),dirty:false,tab:\"siteConfig\",busy:false,email:null};\nconst sections=[\n  [\"siteConfig\",\"Personal profile & photos\",\"Profile, hero text, contact details, education, gallery and resume PDF\"],\n  [\"resumeConfig\",\"ATS resume templates\",\"Edit the resume’s contact details, summary, skills, experience, projects, education, certifications and languages. Both templates use this content.\"],\n  [\"projects\",\"Projects\",\"Add, edit, reorder or remove projects, case studies, links, cover photos and galleries\"],\n  [\"blogArticles\",\"Blog articles\",\"Write, edit or remove articles and add article photos\"],\n  [\"experiences\",\"Work experience\",\"Roles, organizations, dates, responsibilities and technologies\"],\n  [\"workshopsAndLearning\",\"Certificates & learning\",\"Workshops, issuing organizations, dates and certificate images\"],\n  [\"skillCategories\",\"Skills\",\"Skill categories, tools and learning status\"],\n  [\"companyProfile\",\"Company profile\",\"Company branding, founder details, contact information and logo\"],\n  [\"serviceCategories\",\"Services\",\"Service categories, descriptions and service lists\"],\n  [\"repositoryProfiles\",\"Public repositories\",\"Edit portfolio repository summaries and deployment links\"],\n  [\"account\",\"Account settings\",\"Change your password or renew GitHub authorization\"]\n];\nconst labels={defaultTemplate:\"Default resume design\",technicalSkills:\"Technical skills\",experienceEntries:\"Internships & experience\",projectEntries:\"Resume projects\",educationEntries:\"Education\",linkedinUrl:\"LinkedIn URL (optional)\",category:\"Category\",details:\"Skills / keywords\",dates:\"Dates\",bullets:\"Bullet points\",profileImagePath:\"Hero portrait\",aboutImagePath:\"About portrait\",founderImagePath:\"Founder portrait\",thumbnailPath:\"Cover photo\",galleryPaths:\"Photo gallery\",resumePdfPath:\"Resume PDF\",logoPlaceholderPath:\"Company logo\",certificateImagePlaceholder:\"Certificate photo\",issuingOrganizationPlaceholder:\"Issuing organization\",datePlaceholder:\"Date\",githubUrl:\"GitHub repository URL\",liveDemoUrl:\"Live demo URL\",repoName:\"Repository name\",isEditableDraft:\"Draft (internal label only)\",overrideDescription:\"Override GitHub description\",liveUrl:\"Live website URL\",iconSlug:\"Simple Icons identifier\",type:\"Experience type\",usage:\"Skill status\",slug:\"URL slug\",id:\"Unique ID\",coreValues:\"Core values\"};\nconst title=k=>labels[k]||k.replace(/([a-z])([A-Z])/g,\"$1 $2\").replace(/^./,s=>s.toUpperCase());\nfunction el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}\nfunction button(txt,cls,fn){const b=el(\"button\",cls,txt);b.type=\"button\";b.addEventListener(\"click\",fn);return b;}\nfunction link(txt,url){const a=el(\"a\",\"link\",txt);a.href=url;a.target=\"_blank\";a.rel=\"noopener noreferrer\";return a;}\nfunction msg(parent,text,kind=\"\"){let m=parent.querySelector(\":scope > .message\");if(!m){m=el(\"div\",\"message\");m.setAttribute(\"role\",\"status\");parent.prepend(m);}m.className=\"message \"+kind;m.textContent=text;m.hidden=!text;return m;}\nasync function api(path,body){\n  const res=await fetch(\"/api/\"+path,{method:body===undefined?\"GET\":\"POST\",credentials:\"same-origin\",headers:body===undefined?{}:{\"Content-Type\":\"application/json\"},body:body===undefined?undefined:JSON.stringify(body)});\n  const data=await res.json().catch(()=>({error:\"Unexpected server response.\"}));\n  if(!res.ok||!data.ok)throw new Error(data.error||\"Request failed.\");\n  return data;\n}\nfunction formField(label,opts={}){const wrap=el(\"label\",\"field\"),sp=el(\"span\",\"\",label),input=el(\"input\");input.type=opts.type||\"text\";input.required=opts.required!==false;input.autocomplete=opts.autocomplete||\"off\";if(opts.value)input.value=opts.value;if(opts.minLength)input.minLength=opts.minLength;if(opts.placeholder)input.placeholder=opts.placeholder;wrap.append(sp,input);return {wrap,input};}\nfunction loginForm(configured){\n  logout.hidden=true;app.replaceChildren();const box=el(\"section\",\"login\");app.append(box);box.append(el(\"h1\",\"\",configured?\"Owner sign in\":\"Set up owner account\"),el(\"p\",\"\",configured?\"Sign in to manage and publish your portfolio.\":\"Complete this once. Your chosen email and password will be used for future access.\"));\n  const form=el(\"form\",\"form\"),mail=formField(\"Email address\",{type:\"email\",autocomplete:\"username\",value:\"satviknayak63@gmail.com\"}),pass=formField(configured?\"Password\":\"Choose password\",{type:\"password\",autocomplete:configured?\"current-password\":\"new-password\",minLength:12});\n  let code,token,confirmPass;if(!configured){\n    const guide=el(\"div\",\"guide\");guide.append(el(\"strong\",\"\",\"Connect GitHub once\"));\n    const instructions=el(\"ol\");for(const s of [\"Create a fine-grained personal access token in your GitHub account.\",\"Select only the portfolio-satviknayak repository.\",\"Set Repository permissions → Contents to Read and write. Choose an expiration date.\",\"Copy the token into the secure field below.\"])instructions.append(el(\"li\",\"\",s));guide.append(instructions,link(\"Open GitHub token settings ↗\",\"https://github.com/settings/personal-access-tokens/new\"));form.append(guide);\n    code=formField(\"One-time setup code\",{type:\"password\",autocomplete:\"off\"});const fragment=new URLSearchParams(location.hash.slice(1));if(fragment.has(\"setup\")){code.input.value=fragment.get(\"setup\");history.replaceState(null,\"\",location.pathname);}\n    token=formField(\"Fine-grained GitHub token\",{type:\"password\",autocomplete:\"off\",placeholder:\"github_pat_…\"});confirmPass=formField(\"Confirm password\",{type:\"password\",autocomplete:\"new-password\",minLength:12});\n    form.append(code.wrap,mail.wrap,pass.wrap,confirmPass.wrap,token.wrap);form.append(el(\"small\",\"muted\",\"The token is encrypted on the server. Never share your password or token in chat.\"));\n  }else form.append(mail.wrap,pass.wrap);\n  const submit=el(\"button\",\"\",configured?\"Sign in\":\"Create account and connect\");form.append(submit);box.append(form);\n  form.addEventListener(\"submit\",async e=>{e.preventDefault();if(submit.disabled)return;submit.disabled=true;msg(box,\"Connecting…\");\n    try{if(!configured&&pass.input.value!==confirmPass.input.value)throw Error(\"Passwords do not match.\");\n      const body={email:mail.input.value,password:pass.input.value};if(!configured){body.code=code.input.value;body.githubToken=token.input.value;}\n      const r=await api(configured?\"login\":\"setup\",body);pass.input.value=\"\";if(token)token.input.value=\"\";state.email=r.email;await loadContent();\n    }catch(e){msg(box,e.message,\"error\");}finally{submit.disabled=false;}\n  });\n}\nfunction blank(s){switch(s.kind){case \"string\":return \"\";case \"nullable\":return null;case \"boolean\":return false;case \"array\":return [];case \"object\":return Object.fromEntries(Object.entries(s.fields).map(([k,v])=>[k,blank(v)]));}}\nfunction newItem(schema,key){\n  const v=blank(schema);if(!v||typeof v!==\"object\"||Array.isArray(v))return v;\n  const id=crypto.randomUUID().slice(0,8);\n  if(\"slug\" in v)v.slug=\"new-\"+id;if(\"id\" in v)v.id=\"new-\"+id;\n  if(\"title\" in v)v.title=\"New \"+(key===\"projects\"?\"project\":key===\"blogArticles\"?\"article\":\"item\");\n  if(\"thumbnailPath\" in v)v.thumbnailPath=\"/images/profile-placeholder.svg\";\n  if(\"type\" in v)v.type=\"Internship\";if(\"usage\" in v)v.usage=\"project\";if(\"iconName\" in v)v.iconName=\"code\";\n  if(\"certificateImagePlaceholder\" in v)v.certificateImagePlaceholder=\"/images/certificates/placeholder-certificate.svg\";\n  if(\"repoName\" in v)v.repoName=\"new-\"+id;\n  return v;\n}\nfunction changed(){state.dirty=true;const status=document.getElementById(\"save-status\");if(status)status.textContent=\"Unpublished changes\";document.querySelectorAll(\".publish\").forEach(b=>b.disabled=state.busy);}\nfunction imageKey(key){return /(?:ImagePath|thumbnailPath|logoPlaceholderPath|certificateImagePlaceholder|galleryPath)$/.test(key);}\nfunction previewPath(path){if(!path)return \"\";return state.uploads.get(\"public\"+path)?.preview||PORTFOLIO+path;}\nasync function readFile(file,key){\n  if(file.size>15*1024*1024)throw Error(\"Choose a file smaller than 15 MB.\");\n  let blob=file,ext=\"pdf\";\n  if(key===\"resumePdfPath\"){if(file.type!==\"application/pdf\"&&!file.name.toLowerCase().endsWith(\".pdf\"))throw Error(\"Choose a PDF file.\");}\n  else{\n    if(![\"image/jpeg\",\"image/png\",\"image/webp\"].includes(file.type))throw Error(\"Choose a JPG, PNG or WebP image.\");\n    const bitmap=await createImageBitmap(file);const ratio=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement(\"canvas\");canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));canvas.getContext(\"2d\").drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error(\"Cannot read this photo.\")),\"image/webp\",0.9));ext=\"webp\";\n  }\n  if(blob.size>3*1024*1024)throw Error(\"File is too large. Maximum compressed size is 3 MB.\");\n  const dataURL=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});\n  const path=\"/uploads/\"+crypto.randomUUID()+\".\"+ext;const entry={path:\"public\"+path,content:dataURL.split(\",\")[1],preview:URL.createObjectURL(blob),bytes:blob.size};\n  state.uploads.set(entry.path,entry);return path;\n}\nfunction mediaEditor(value,schema,key,set){\n  const wrap=el(\"div\",\"field wide\"),label=el(\"span\",\"\",title(key)),row=el(\"div\",\"media\"),details=el(\"div\"),name=el(\"div\",\"file-summary\",value?value.split(\"/\").at(-1):\"No file selected\"),actions=el(\"div\",\"media-actions\"),file=el(\"input\",\"upload\");file.type=\"file\";file.accept=key===\"resumePdfPath\"?\"application/pdf\": \"image/jpeg,image/png,image/webp\";\n  if(imageKey(key)){const img=el(\"img\");img.alt=\"Photo preview\";if(value)img.src=previewPath(value);img.addEventListener(\"error\",()=>{img.removeAttribute(\"src\");img.alt=\"Photo unavailable\";});row.append(img);}else row.append(el(\"span\",\"badge\",\"PDF\"));\n  const btn=button(value?\"Replace file\":\"Upload file\",\"secondary small\",()=>file.click());actions.append(btn,file);\n  if(key===\"resumePdfPath\"&&value)actions.append(button(\"Remove PDF\",\"danger small\",()=>{set(\"\");renderDashboard();}));\n  details.append(name,actions);row.append(details);wrap.append(label,row);\n  file.addEventListener(\"change\",async()=>{if(!file.files?.length)return;btn.disabled=true;btn.textContent=\"Processing…\";try{const path=await readFile(file.files[0],key);set(path);changed();renderDashboard();}catch(e){msg(document.querySelector(\".workspace\"),e.message,\"error\");}finally{btn.disabled=false;}});\n  return wrap;\n}\nfunction makeEditor(value,schema,key,set,path=[]){\n  if(schema.kind===\"object\"){const g=el(\"div\",\"object-grid\");for(const [k,s] of Object.entries(schema.fields)){if(k===\"isLiveConfigured\"||k===\"isEditableDraft\")continue;const current=value[k];const editor=makeEditor(current,s,k,v=>{value[k]=v;changed();},[...path,k]);if(s.kind===\"object\"||s.kind===\"array\"){const box=el(\"div\",\"group wide\");if(s.kind===\"object\")box.append(el(\"h3\",\"\",title(k)));box.append(editor);g.append(box);}else g.append(editor);}return g;}\n  if(schema.kind===\"array\"){\n    const container=el(\"div\",\"array\");\n    if(schema.item.kind===\"string\"&&key!==\"galleryPaths\"){\n      const f=el(\"label\",\"field wide\"),t=el(\"textarea\");t.value=value.join(\"\\n\");t.rows=Math.max(3,Math.min(8,value.length+1));t.addEventListener(\"input\",()=>{set(t.value.split(\"\\n\").map(s=>s.trim()).filter(Boolean));changed();});f.append(el(\"span\",\"\",title(key)),t,el(\"small\",\"muted\",\"One item per line.\"));return f;\n    }\n    const header=el(\"div\",\"array-head\");header.append(el(\"h3\",\"\",title(key)),button(key===\"galleryPaths\"?\"Add photo\":\"Add item\",\"secondary small\",()=>{if(key===\"galleryPaths\"){const picker=el(\"input\");picker.type=\"file\";picker.accept=\"image/jpeg,image/png,image/webp\";picker.multiple=true;picker.addEventListener(\"change\",async()=>{try{for(const f of picker.files)value.push(await readFile(f,\"galleryPath\"));set(value);changed();renderDashboard();}catch(e){msg(document.querySelector(\".workspace\"),e.message,\"error\");}});picker.click();}else{value.push(newItem(schema.item,key));set(value);changed();renderDashboard();}}));container.append(header);\n    if(!value.length)container.append(el(\"p\",\"empty\",\"No items yet.\"));\n    value.forEach((item,index)=>{\n      const wrapper=el(\"details\",\"array-item\"),summary=el(\"summary\"),name=typeof item===\"string\"?\"Photo \"+(index+1):(item.title||item.name||item.role||item.degree||item.heading||item.repoName||item.category||\"Item \"+(index+1));summary.append(el(\"span\",\"item-title\",name));wrapper.append(summary);\n      if(key===\"galleryPaths\"||name.startsWith(\"New\")||value.length===1)wrapper.open=true;\n      const body=el(\"div\",\"rowbody\"),buttons=el(\"div\",\"actions\");\n      const move=(delta)=>{const n=index+delta;if(n<0||n>=value.length)return;[value[index],value[n]]=[value[n],value[index]];set(value);changed();renderDashboard();};\n      const up=button(\"↑ Up\",\"secondary small\",()=>move(-1)),down=button(\"↓ Down\",\"secondary small\",()=>move(1));up.disabled=index===0;down.disabled=index===value.length-1;\n      buttons.append(up,down,button(\"Delete\",\"danger small\",()=>{if((key===\"projects\"||key===\"education\"||key===\"coreValues\")&&value.length===1){msg(document.querySelector(\".workspace\"),\"Keep at least one \"+title(key).toLowerCase()+\" item.\",\"error\");return;}if(confirm(\"Delete \"+name+\"? This becomes public only when you publish.\")){value.splice(index,1);set(value);changed();renderDashboard();}}));body.append(buttons);\n      body.append(makeEditor(item,schema.item,key===\"galleryPaths\"?\"galleryPath\":key,v=>{value[index]=v;set(value);changed();},[...path,index]));wrapper.append(body);container.append(wrapper);\n    });return container;\n  }\n  if(imageKey(key)||key===\"resumePdfPath\")return mediaEditor(value,schema,key,set);\n  if(schema.kind===\"boolean\"){\n    const wrap=el(\"label\",\"field\");const input=el(\"input\");input.type=\"checkbox\";input.checked=Boolean(value);input.addEventListener(\"change\",()=>{set(input.checked);changed();});wrap.append(el(\"span\",\"\",title(key)),input);return wrap;\n  }\n  const many=[\"description\",\"summary\",\"solution\",\"problemStatement\",\"body\",\"notes\",\"tagline\",\"availability\",\"professionalTitle\",\"details\"].includes(key);\n  const wrap=el(\"label\",\"field\"+(many?\" wide\":\"\")),label=el(\"span\",\"\",path.includes(\"projectEntries\")&&key===\"liveDemoUrl\"?\"Live Demo URL (optional)\":path.includes(\"projectEntries\")&&key===\"githubUrl\"?\"GitHub URL (optional)\":title(key)),enumValues={defaultTemplate:[\"classic\",\"modern\"],type:[\"Entrepreneurship\",\"Internship\"],usage:[\"project\",\"learning\"],iconName:[\"code\",\"shield\",\"network\",\"cpu\"]};\n  let input;\n  if(enumValues[key]){input=el(\"select\");for(const v of enumValues[key]){const option=el(\"option\",\"\",key===\"defaultTemplate\"?(v===\"classic\"?\"Classic – original navy / serif\":\"Modern – clean sans-serif\"):v);option.value=v;input.append(option);}}\n  else if(many){input=el(\"textarea\");input.rows=4;}\n  else{input=el(\"input\");input.type=key===\"email\"?\"email\":/Url$/.test(key)?\"url\":\"text\";if(path.includes(\"projectEntries\")&&[\"liveDemoUrl\",\"githubUrl\"].includes(key))input.placeholder=\"https://…\";}\n  input.value=value??\"\";input.addEventListener(\"input\",()=>{set(schema.kind===\"nullable\"&&!input.value?null:input.value);changed();});wrap.append(label,input);return wrap;\n}\nfunction accountEditor(host){\n  const panel=el(\"section\",\"account\");panel.append(el(\"h3\",\"\",\"Change password\"));\n  const f=el(\"form\",\"form\"),old=formField(\"Current password\",{type:\"password\",autocomplete:\"current-password\"}),next=formField(\"New password\",{type:\"password\",autocomplete:\"new-password\",minLength:12}),again=formField(\"Confirm new password\",{type:\"password\",autocomplete:\"new-password\",minLength:12}),save=el(\"button\",\"\",\"Change password\");f.append(old.wrap,next.wrap,again.wrap,save);panel.append(f);\n  f.addEventListener(\"submit\",async e=>{e.preventDefault();save.disabled=true;try{if(next.input.value!==again.input.value)throw Error(\"Passwords do not match.\");await api(\"password\",{currentPassword:old.input.value,newPassword:next.input.value});f.reset();msg(host,\"Password changed. Other sessions have been signed out.\",\"success\");}catch(e){msg(host,e.message,\"error\");}finally{save.disabled=false;}});\n  panel.append(el(\"hr\",\"divider\"),el(\"h3\",\"\",\"Renew GitHub token\"),el(\"p\",\"muted\",\"When your fine-grained token expires, create a new token with Contents: Read and write for this repository only.\"),link(\"Open GitHub token settings ↗\",\"https://github.com/settings/personal-access-tokens/new\"));const g=el(\"form\",\"form\"),pwd=formField(\"Current password\",{type:\"password\",autocomplete:\"current-password\"}),token=formField(\"New fine-grained token\",{type:\"password\",placeholder:\"github_pat_…\"}),renew=el(\"button\",\"\",\"Update authorization\");g.append(pwd.wrap,token.wrap,renew);panel.append(g);g.addEventListener(\"submit\",async e=>{e.preventDefault();renew.disabled=true;try{await api(\"token\",{password:pwd.input.value,githubToken:token.input.value});g.reset();msg(host,\"GitHub authorization renewed.\",\"success\");}catch(e){msg(host,e.message,\"error\");}finally{renew.disabled=false;}});return panel;\n}\nfunction renderDashboard(){\n  logout.hidden=false;app.replaceChildren();const root=el(\"div\",\"dashboard\"),side=el(\"aside\",\"sidebar\"),nav=el(\"nav\",\"nav\"),workspace=el(\"section\",\"workspace\"),toolbar=el(\"header\",\"toolbar\");side.append(el(\"h2\",\"\",\"Content\"),nav);root.append(side,workspace);app.append(root);\n  for(const [key,label]of sections){const b=button(label,state.tab===key?\"active\":\"\",()=>{state.tab=key;renderDashboard();});b.setAttribute(\"aria-current\",state.tab===key?\"page\":\"false\");nav.append(b);}\n  const [,label,sub]=sections.find(x=>x[0]===state.tab)||sections[0];const info=el(\"div\");info.append(el(\"h1\",\"\",label),el(\"p\",\"\",sub));toolbar.append(info);\n  const group=el(\"div\",\"actions\");group.append(button(\"Reload\",\"secondary\",()=>{if(!state.dirty||confirm(\"Discard unpublished changes and reload?\"))loadContent();}),button(\"Publish changes\",\"publish\",publish));toolbar.append(group);workspace.append(toolbar);\n  if(!state.data&&state.tab!==\"account\"){workspace.append(el(\"p\",\"message\",\"Could not load repository content. Renew your token in Account settings or reload.\"));return;}\n  const editor=el(\"div\",\"editor\");\n  if(state.tab===\"account\")editor.append(accountEditor(workspace));\n  else{const section=el(\"section\");if(state.tab===\"resumeConfig\"){\n    const guide=el(\"div\",\"guide resume-guide\");guide.append(el(\"strong\",\"\",\"Edit once, use both designs\"),el(\"p\",\"\",\"Classic matches your original resume; Modern uses a clean single-column layout. Both have selectable text and can be saved as PDF. Your resume contact details are separate from the portfolio profile. For each resume project, enter Live Demo and GitHub URLs in their separate fields; leave either blank to hide that link. Changes become public only after publishing.\"),link(\"Open published resume ↗\",PORTFOLIO+\"/resume/\"));section.append(guide);\n  }section.append(makeEditor(state.data[state.tab],state.schema.fields[state.tab],state.tab,v=>{state.data[state.tab]=v;changed();}));editor.append(section);}\n  workspace.append(editor);const sticky=el(\"div\",\"sticky-save\"),status=el(\"span\",\"status\",state.dirty?\"Unpublished changes\":\"All loaded changes saved\");status.id=\"save-status\";sticky.append(status,button(\"Publish changes\",\"publish\",publish));workspace.append(sticky);document.querySelectorAll(\".publish\").forEach(b=>b.disabled=state.busy||!state.dirty||!state.data);\n}\nasync function loadContent(){\n  logout.hidden=false;app.replaceChildren(el(\"section\",\"login\",\"Loading your portfolio…\"));try{const r=await api(\"content\");for(const item of state.uploads.values())URL.revokeObjectURL(item.preview);state.data=r.data;state.schema=r.schema;state.revision=r.revision;state.uploads=new Map();state.dirty=false;renderDashboard();}\n  catch(e){state.data=null;state.tab=\"account\";renderDashboard();msg(document.querySelector(\".workspace\"),e.message,\"error\");}\n}\nasync function publish(){\n  if(state.busy||!state.data||!state.dirty)return;const host=document.querySelector(\".workspace\");if(!confirm(\"Publish all changes to the public portfolio? GitHub Pages will rebuild the site.\"))return;\n  state.busy=true;document.querySelector(\".dashboard\").inert=true;logout.disabled=true;document.querySelectorAll(\".publish\").forEach(b=>b.disabled=true);msg(host,\"Uploading photos and publishing content…\");\n  try{\n    const encoded=JSON.stringify(state.data);const uploads=[...state.uploads.values()].filter(u=>!u.published&&encoded.includes(JSON.stringify(u.path.slice(6)))).map(({path,content})=>({path,content}));\n    const out=await api(\"publish\",{revision:state.revision,data:state.data,uploads});state.revision=out.revision;state.dirty=false;for(const u of uploads){const entry=state.uploads.get(u.path);if(entry)entry.published=true;}\n    renderDashboard();const now=document.querySelector(\".workspace\");const m=msg(now,out.unchanged?\"No changes needed.\":\"Saved to GitHub. The public site will update after its automatic build completes.\",\"success\");if(out.commitUrl){m.append(document.createTextNode(\" \"),link(\"View commit ↗\",out.commitUrl),document.createTextNode(\" · \"),link(\"Build status ↗\",REPO+\"/actions\"));}\n  }catch(e){msg(host,e.message,\"error\");}finally{state.busy=false;const dashboard=document.querySelector(\".dashboard\");if(dashboard)dashboard.inert=false;logout.disabled=false;document.querySelectorAll(\".publish\").forEach(b=>b.disabled=!state.dirty);}\n}\nlogout.addEventListener(\"click\",async()=>{if(state.dirty&&!confirm(\"Discard unpublished changes and sign out?\"))return;try{await api(\"logout\",{});}finally{state={data:null,schema:null,revision:null,uploads:new Map(),dirty:false,tab:\"siteConfig\",busy:false,email:null};loginForm(true);}});\nwindow.addEventListener(\"beforeunload\",e=>{if(state.dirty){e.preventDefault();e.returnValue=\"\";}});\n(async()=>{try{const s=await api(\"status\");if(s.signedIn){state.email=s.email;await loadContent();}else loginForm(s.configured);}catch(e){app.replaceChildren();const box=el(\"section\",\"login\");box.append(el(\"h1\",\"\",\"Editor unavailable\"),el(\"p\",\"message error\",e.message),button(\"Retry\",\"\",()=>location.reload()));app.append(box);}})();\n\n";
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

