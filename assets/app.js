(function(){
  window.AP = {};

  // status bar time
  document.querySelectorAll('.sbTime').forEach(function(el){
    var d = new Date();
    var h = d.getHours()%12 || 12, m = d.getMinutes();
    el.textContent = h + ':' + (m<10?'0':'') + m;
  });

  AP.toast = function(msg, ms){
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function(){ t.classList.add('show'); });
    setTimeout(function(){ t.classList.remove('show'); setTimeout(function(){t.remove();}, 300); }, ms || 1800);
  };

  // generic PIN keypad: fills dots, calls onComplete(pin) when length reached
  AP.wirePinpad = function(len, onComplete){
    var dots = [].slice.call(document.querySelectorAll('.pinDot'));
    var pin = '';
    function render(){
      dots.forEach(function(d,i){ d.classList.toggle('filled', i < pin.length); });
    }
    document.querySelectorAll('.key[data-k]').forEach(function(k){
      k.addEventListener('click', function(){
        var v = k.dataset.k;
        k.classList.add('tap'); setTimeout(function(){k.classList.remove('tap');}, 150);
        if(v === 'del'){ pin = pin.slice(0,-1); render(); return; }
        if(pin.length >= len) return;
        pin += v; render();
        if(pin.length === len){ setTimeout(function(){ onComplete(pin); }, 350); }
      });
    });
  };
})();
