/* ⏰ 시계를 돌려 전체 테스트를 돈다(v5.32 · 해 넘김 점검)
   NODE_OPTIONS="--require <절대경로>/tests/clock.js" RB_NOW=2027-01-01T09:00:00+09:00 bash tests/run.sh all
   node 와 페이지의 Date 를 같은 만큼 민다 — 시간은 계속 흐른다. 테스트가 스스로 시계를 고정하면 그쪽이 이긴다 */
if(process.env.RB_NOW){
  const off=new Date(process.env.RB_NOW).getTime()-Date.now();
  const shift=o=>{const R=Date;if(R.__rb)return;
    class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+o);}static now(){return R.now()+o;}}
    D.__rb=1;globalThis.Date=D;};
  shift(off);
  const M=require('module'),load=M._load;
  M._load=function(id,...r){const m=load.call(this,id,...r);
    if((id==='playwright'||id==='playwright-core')&&m.chromium&&!m.chromium.__rb){const c=m.chromium,L=c.launch.bind(c);c.__rb=1;
      c.launch=async(...a)=>{const b=await L(...a),N=b.newContext.bind(b);
        b.newContext=async(...x)=>{const k=await N(...x);await k.addInitScript(shift,off);return k;};
        b.newPage=async(...x)=>{const k=await b.newContext(...x);const p=await k.newPage();const cl=p.close.bind(p);p.close=async()=>{await cl();await k.close();};return p;};
        return b;};}
    return m;};
}
