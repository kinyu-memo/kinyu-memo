(function(){
var d=document.documentElement;d.classList.add('js');
try{if(localStorage.getItem('big')==='1')d.classList.add('big');}catch(e){}
addEventListener('DOMContentLoaded',function(){
  // 下に動かすと、ふわっと出てくる
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')});}
  // 文字の大きさ
  document.querySelectorAll('[data-big]').forEach(function(b){
    b.addEventListener('click',function(){var on=d.classList.toggle('big');try{localStorage.setItem('big',on?'1':'0');}catch(e){}});
  });
  // レポート：#s5 のように節へ飛んできたら、その節を開く
  function openHash(){var id=location.hash.slice(1);if(!id)return;var t=document.getElementById(id);if(!t)return;
    var dd=t.closest&&t.closest('details');if(dd&&!dd.open){dd.open=true;}t.scrollIntoView();}
  openHash();addEventListener('hashchange',openHash);
  // 用語集：言葉で探す
  var q=document.getElementById('gq');
  if(q){var ws=document.querySelectorAll('.gw'),n=document.getElementById('gn');
    q.addEventListener('input',function(){var v=q.value.trim(),c=0;
      ws.forEach(function(w){var hit=!v||w.getAttribute('data-k').indexOf(v)>=0;w.classList.toggle('hide',!hit);if(hit)c++;});
      if(n)n.textContent=v?(c+'語が見つかりました'):'';});}
});
})();
