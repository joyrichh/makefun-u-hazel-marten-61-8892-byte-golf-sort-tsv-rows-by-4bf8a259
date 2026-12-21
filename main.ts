import*as f from"fs"
let i=f.readdirSync("/input")[0]
f.writeFileSync("/output/"+i.slice(0,-2)+"out",(f.readFileSync("/input/"+i)+"").slice(0,-1).split("\n").map(s=>[s.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0)),s]).sort(([a],[b])=>a<b?-1:a>b).map(x=>x[1]).join("\n")+"\n")
