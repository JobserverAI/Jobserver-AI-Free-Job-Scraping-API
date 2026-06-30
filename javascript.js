const f=new FormData();
f.append("Fsearch","Developer");
fetch("https://jobserver.ai/api-injector/fetchjobs",{method:"POST",body:f}).then(r=>r.json()).then(console.log);