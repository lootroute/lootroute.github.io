/* LootRoute visit + unlock counter (Abacus, no cookies, no personal data) */
(function(){
  var NS='lootroute-gta6', API='https://abacus.jasoncameron.dev/hit/'+NS+'/';
  function src(){
    try{
      var p=new URLSearchParams(location.search), s=(p.get('src')||'').toLowerCase().replace(/[^a-z]/g,'');
      if(!s){
        if(p.get('fbclid')) s='fb';
        else { var r=document.referrer||'';
          s=/facebook|fb\.com/.test(r)?'fb':/instagram/.test(r)?'ig':/tiktok/.test(r)?'tt':/youtube|youtu\.be/.test(r)?'yt':/pinterest|pin\.it/.test(r)?'pin':/google|bing|duckduckgo|yahoo/.test(r)?'search':/lootroute\.github\.io/.test(r)?'':(r?'other':'direct'); }
      }
      if(s){ sessionStorage.setItem('lr_src',s); } else { s=sessionStorage.getItem('lr_src')||'direct'; }
      return s;
    }catch(e){return 'direct'}
  }
  var page=(location.pathname.replace(/^\/gta6\/?/,'').replace(/\/?(index\.html)?$/,'').replace(/\.html$/,'')||'hub').replace(/[^a-z0-9-]/g,'')||'hub';
  var s=src();
  function hit(k){ try{ fetch(API+k,{mode:'cors',keepalive:true}).catch(function(){}); }catch(e){} }
  hit('v-'+page+'-'+s); hit('v-all');
  var done=false;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[onclick*="og_load"]');
    if(b&&!done){ done=true; hit('u-'+page+'-'+s); hit('u-all'); setTimeout(function(){done=false},4000); }
  },true);
})();
