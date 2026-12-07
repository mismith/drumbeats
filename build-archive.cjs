const fs=require('node:fs');
fs.rmSync('public',{recursive:true,force:true});fs.mkdirSync('public');
for(const f of ["index.html", "assets", "robots.txt"])fs.cpSync(f,'public/'+f,{recursive:true});
