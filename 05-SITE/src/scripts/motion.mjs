// Public Astro pages. Add data-dg-phrase to intact, authored phrase spans.
// Include after parsing via type=module. Mark one framed image data-dg-plate.
// An unmodified HTML document is already the final, fully readable layout.
export function mountMotion(main=document.querySelector('main')){
 if (!main || !Element.prototype.animate || !window.IntersectionObserver) return ()=>{}
 const q=matchMedia('(prefers-reduced-motion: reduce)')
 const live=new Map(), seen=new WeakSet()
 let io
 function play(el,frames,duration,delay=0){
  if(q.matches || !el || seen.has(el) || document.hidden)return
  seen.add(el)
  const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.22,.76,.24,1)',fill:'backwards'})
  live.set(el,a)
  a.onfinish=a.oncancel=()=>live.delete(el)
 }
 function reset(){
  io?.disconnect()
  for(const a of live.values())a.cancel()
  live.clear()
 }
 function setup(){
  reset()
  if(q.matches)return
  const far=matchMedia('(min-width:800px)').matches
  const phrases=[...main.querySelectorAll('[data-dg-phrase]')].slice(0,3)
  if(scrollY<40&&!location.hash){
   const list=phrases.length?phrases:[main.querySelector('h1')]
   list.forEach((el,i)=>play(el,[{transform:'translateY(-'+(far?15:10)+'px)',opacity:.78},{transform:'translateY(0)',opacity:1}],490,65*i))
   const plate=main.querySelector('[data-dg-plate]')
   if(plate)play(plate,[{transform:'scale(1.027)'},{transform:'scale(1)'}],790)
  }
  io=new IntersectionObserver(items=>{
   for(const x of items)if(x.isIntersecting){
    const el=x.target
    io.unobserve(el)
    play(el,[{transform:'translateY(-10px)',opacity:.72},{transform:'translateY(0)',opacity:1}],420)
   }
  },{rootMargin:'0px 0px -6% 0px',threshold:.12})
  main.querySelectorAll('[data-dg-heading], .section-head h2').forEach(el=>io.observe(el))
 }
 function focus(e){for(const [el,a] of live)if(el.contains(e.target))a.cancel()}
 function hidden(){if(document.hidden)reset();else setup()}
 setup()
 q.addEventListener('change',setup)
 document.addEventListener('visibilitychange',hidden)
 main.addEventListener('focusin',focus)
 return ()=>{reset();q.removeEventListener('change',setup);document.removeEventListener('visibilitychange',hidden);main.removeEventListener('focusin',focus)}
}
