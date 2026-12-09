/* 표 머리글 경계를 마우스로 끌어 칸 너비 조절 (모든 페이지 공통). 더블클릭: 그 표 기본 너비로 */
(function(){
  var LK='bpv-cw:'+((location.pathname.split('/').pop())||'index'),M={};
  try{M=JSON.parse(localStorage.getItem(LK)||'{}')}catch(e){}
  function sv(){try{localStorage.setItem(LK,JSON.stringify(M))}catch(e){}}
  function hd(t){var r=(t.tHead&&t.tHead.rows[0])||t.rows[0];if(!r)return[];var c=[].slice.call(r.cells);return c.every(function(x){return x.tagName==='TH'})?c:[]}
  function ok(h){return h.length>1&&h.every(function(c){return c.colSpan<=1})}
  function key(h){return h.map(function(c){return c.textContent.replace(/[^\p{L}\p{N}]/gu,'')}).join('|')}
  function build(t,w){
    var cg=t.querySelector(':scope>colgroup.rz');
    if(!cg){cg=document.createElement('colgroup');cg.className='rz';t.insertBefore(cg,t.firstChild);w.forEach(function(){cg.appendChild(document.createElement('col'))})}
    w.forEach(function(x,i){cg.children[i].style.width=x+'px'});
    var s=w.reduce(function(a,b){return a+b},0);
    t.style.tableLayout='fixed';t.style.width=s+'px';t.style.minWidth='0';t.classList.add('rzt');
  }
  function reset(t){var cg=t.querySelector(':scope>colgroup.rz');if(cg)cg.remove();t.style.tableLayout='';t.style.width='';t.style.minWidth='';t.classList.remove('rzt')}
  function scan(){
    var ts=document.querySelectorAll('table:not(.rzs)');
    for(var i=0;i<ts.length;i++){var t=ts[i],h=hd(t);if(!ok(h))continue;t.classList.add('rzs');
      var w=M[key(h)];if(w&&w.length===h.length)build(t,w)}
  }
  var st=document.createElement('style');
  st.textContent='.rzt td,.rzt th{overflow:hidden;text-overflow:ellipsis}table.rzs th.rzh{cursor:col-resize}';
  document.head.appendChild(st);
  var tm=0;function sched(){clearTimeout(tm);tm=setTimeout(scan,120)}
  new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
  scan();
  function edge(e){var th=e.target.closest&&e.target.closest('table.rzs th');if(!th)return null;var r=th.getBoundingClientRect();return(r.right-e.clientX<=7&&r.right-e.clientX>=-2)?th:null}
  document.addEventListener('mousemove',function(e){
    var th=e.target.closest&&e.target.closest('table.rzs th');
    if(th){th.classList.toggle('rzh',!!edge(e))}
  },true);
  var drag=0;
  document.addEventListener('pointerdown',function(e){
    if(e.pointerType==='touch'||e.button!==0)return;var th=edge(e);if(!th)return;
    var t=th.closest('table'),h=hd(t);if(!ok(h))return;var idx=h.indexOf(th);if(idx<0)return;
    e.preventDefault();e.stopPropagation();
    var w=h.map(function(c){return Math.round(c.getBoundingClientRect().width)});build(t,w);
    var x0=e.clientX,w0=w[idx];document.body.style.userSelect='none';document.body.style.cursor='col-resize';
    function mv(ev){w[idx]=Math.max(28,Math.round(w0+ev.clientX-x0));build(t,w);drag=1}
    function up(){document.removeEventListener('pointermove',mv,true);document.removeEventListener('pointerup',up,true);
      document.body.style.userSelect='';document.body.style.cursor='';M[key(h)]=w.slice();sv();setTimeout(function(){drag=0},60)}
    document.addEventListener('pointermove',mv,true);document.addEventListener('pointerup',up,true);
  },true);
  document.addEventListener('click',function(e){if(drag||edge(e)){e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('dblclick',function(e){var th=edge(e);if(!th)return;var t=th.closest('table'),h=hd(t);delete M[key(h)];sv();reset(t)},true);
})();
