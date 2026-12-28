// Swap the case of every ASCII letter: /input/<id>.in -> /output/<id>.out
// (MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR when set). Byte-level XOR 32:
// digits, punctuation, whitespace and non-ASCII bytes pass through
// unchanged, lines are preserved, and a trailing newline is appended
// when the input lacks one (empty input becomes a single newline).
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from"node:fs";
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
mkdirSync(O,{recursive:true});
for(let n of readdirSync(I)){
let b=readFileSync(I+"/"+n);
b.forEach((c,i)=>{if(c>64&&(c|32)>96&&(c|32)<123)b[i]=c^32});
writeFileSync(O+"/"+n.replace(/in$/,"out"),b.at(-1)==10?b:Buffer.concat([b,Buffer.from("\n")]));
}
