// 상세 페이지 메뉴: 지금 보고 있는 곳에 밑줄을 그어요.
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tabs a[href^="#"]')),secs=tabs.map(function(a){return document.querySelector(a.getAttribute('href'))}),wait=false;
  function mark(){
    wait=false;var now=0,end=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
    secs.forEach(function(s,i){if(s.getBoundingClientRect().top<=130)now=i});
    if(end)now=secs.length-1;
    tabs.forEach(function(a,i){a.classList.toggle('on',i===now);if(i===now)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  }
  addEventListener('scroll',function(){if(!wait){wait=true;requestAnimationFrame(mark)}},{passive:true});
  addEventListener('resize',mark);mark();
})();
