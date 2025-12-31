const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<label>Date <input id="d" type="date" /></label><div class="bar"><div id="fill" class="fill"></div></div>';
function run(){const now=document.getElementById('d').value?new Date(document.getElementById('d').value+'T12:00:00Z'):new Date();const y=now.getUTCFullYear();const s=Date.UTC(y,0,1),e=Date.UTC(y+1,0,1);const p=(now.getTime()-s)/(e-s);document.getElementById('fill').style.width=`${Math.max(0,Math.min(100,p*100)).toFixed(2)}%`;out.textContent=`Year: ${y}\nProgress: ${(p*100).toFixed(2)}%`;}
ui.addEventListener('input',run);run();
