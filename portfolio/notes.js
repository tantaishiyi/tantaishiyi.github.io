/* Field notes. Order by composition date, not by the date of the source image. */
function fieldNotes(){
 const stories=[
 [0,'01   /   SGLI',
 L('最初、地面だと思った。','第一眼，我以为那是地面。','I thought it was land.'),
 L('中国北部を写した画像の左上に、黄色い帯がありました。地面だと思って地図を見たのに、どうしても形が合わない。そこで、同じ観測の別の波長を青に割り当て、赤の表示範囲も変えてみました。','中国北部的卫星图上，左上角有一条黄色的带子。我认定那是地面。可顺着轮廓去找，怎么也和地图对不上。于是我换了蓝色通道对应的波段，也调整了红色通道的显示范围。','A yellow band crossed the upper left of a satellite image of northern China. I tried to trace it on a map. The outlines refused to match. I took the same observation, assigned a different band to blue, and changed the display range for red.'),
 L('地表が暗くなると、黄砂の帯が浮かび上がりました。平面の画像を見ていて、私の頭の中に「高さ」が加わった瞬間です。次に知りたくなったのは、写真の外にある時間。この砂は、どこから来たのだろう。','地表暗了下去，沙尘带显了出来。看着这张平面的图，我脑子里忽然多了一个高度。紧接着，我又想知道照片里没有的那段时间。这些沙子是从哪里来的？','The surface grew darker. The band of dust stood out. I was looking at a flat image and suddenly thinking about height. Then I wanted to know about the time missing from that single frame. Where had the dust come from?'),
 L('画像を切り替える','切换波段','Switch bands'),L('二枚を重ねる','拖动对比原图','Compare the images')],
 [2,'02   /   PYTHON',
 L('三日目で、少し待つ。','第三天，先停一下。','A pause on day three.'),
 L('一日目に一円、二日目に二円。五日目までの合計なら、すぐに十五円と答えられるかもしれません。ところが、三日目の「三円」と「六円」は、いったい何が違うのでしょう。','第一天存一日元，第二天存两日元。问五天总共存多少，也许一下就能说出十五。可第三天，三和六分别是什么？','One yen on day one, two on day two. Someone might tell me straight away that five days add up to fifteen. On the third day, though, what exactly do three and six each mean?'),
 L('授業では、紙に書いた表とループの中で表示する数字を一行ずつ比べます。AIなら一瞬で答えてくれる問いです。それでも私は、学生が自分の予想と違う数字を見て「どうして？」と思う時間を残しておきたい。','我让学生把纸上的表和循环里打印出来的数字一行行对照。这个问题，AI 一瞬间就能给出答案。我却想给学生留一点时间，等他看到一个和自己预想不同的数字，问出那句「为什么」。','In class we compare a handwritten table with the numbers printed inside a loop, line by line. AI can answer the question in an instant. I want to leave room for the moment when a student sees a number they did not expect and asks why.'),
 L('合計を確かめる','核对累计金额','Reveal the balance'),L('一日ずつ試す','自己走一遍循环','Step through the loop')],
 [1,'03   /   ANCHOR',
 L('答えが一つ消えたら。','如果少了一条回答。','One reply short.'),
 L('次に何を勉強しよう。毎日の小さな迷いを減らしたくて、生活を支えるアプリを作り始めました。その中で気になったのが、いくつもの質問をAIにまとめて渡したときのことです。','下一件事学什么？我做 anchor，是想少花一点精力在日常那些琐碎的选择上。做着做着，我开始在意一个细节。一次把几个问题交给 AI，其中一个没回答，会发生什么？','What should I study next? I started building anchor to take some friction out of small daily decisions. One detail kept me thinking. What if I send several questions to an AI at once and one goes unanswered?'),
 L('二番目が抜けても、三番目の答えは読みやすい文章のままです。間違った場所に収まるから、気づきにくい。そこで、件数が合わないときに処理を止める仕組みを切り出しました。数が合った後にも、内容を確かめる仕事は残ります。','第二条漏了，第三条依然是一句通顺的话。它只是在错误的位置上，反而很难察觉。我把核对数量的逻辑单独拿了出来，少一条就先停。数量对上之后，还得看内容。','The third reply can still read beautifully in the second slot. That makes the mistake easy to miss. I isolated a check that stops the batch when the counts differ. Matching counts still leave the harder question of whether each reply belongs.'),
 L('画面を拡大','放大界面','Enlarge view'),L('一件外してみる','试着移除一条回答','Drop a reply')]
 ];
 page.innerHTML='<div class="journal"><div class="jtop"><small>FIELD NOTES　 /　2026.12</small><h2>'+L('問いの途中で','追问途中','Open questions')+'</h2><div id="chapters"></div></div><div id="leaf"></div></div>';
 function pick(k){
 let [dest,tag,title,lead,second,tryIt,link]=stories[k];
 $('chapters').innerHTML=stories.map((s,i)=>'<button aria-pressed="'+(i===k)+'">'+s[1]+'</button>').join('');
 Array.from($('chapters').children).forEach((b,j)=>b.onclick=()=>pick(j));
 $('leaf').innerHTML='<section><div id="plate">'+[
 '<img src="assets/sgli-1.png" alt="SGLI 08 05 03"><img class="alternate" src="assets/sgli-2.png" alt="SGLI 08 05 01">',
 '<div id="numbers">DAY 03<br><strong>3 + 3</strong><br><span>Σ　?</span></div>',
 '<img src="assets/focus.jpg" alt="anchor">'
 ][k]+'</div><button id="turn" aria-pressed="false">'+tryIt+'　↔</button></section><section><h3>'+title+'</h3><p>'+lead+'</p><p>'+second+'</p><a id="follow" href="'+(k?'#'+ids[dest]:'satellite.html?lang='+lang)+'">'+link+'　→</a></section>';
 $('turn').onclick=()=>{const on=$('plate').classList.toggle('flip');$('turn').setAttribute('aria-pressed',on);if(k===1)$('numbers').querySelector('span').textContent=on?'Σ　6':'Σ　?'};
 if(!reduce)$('leaf').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:450});
 }
 pick(0);
}
function addMoons(){
 const world=buttons[0], moon=document.createElement('div');
 moon.className='moon';world.append(moon);
 const wrap=document.createElement('div');wrap.className='moon';buttons[1].append(wrap);
}
function moons(t){
 buttons.slice(0,2).forEach((b,i)=>{
 const a=b.querySelector('.moon');if(!a)return;
 const f=t*(i?1.7:1)+i*1.6;
 a.style.transform='translate(-50%,-50%) rotate('+(i?24:-24)+'deg) translate('+(Math.cos(f)*b.offsetWidth*.79)+'px,'+(Math.sin(f)*b.offsetWidth*.32)+'px)';
 a.style.zIndex=Math.sin(f)>0?'3':'-1';
 });
}
