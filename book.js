const strings={
en:"A little corner for your thoughts.|Leave me a message, a song, or a little piece of your imagination. I’d love to know what makes you think of them.|I can’t promise to bring every idea to life, but I’d love to hear them all. ♡|Sign the guestbook|All|Messages|Songs|Ideas|No login needed. Your post will appear after review.|Nickname (optional)|Song title & artist|What’s on your mind?|Submit|Anonymous|Remove|What makes you think of them? (optional)|What scene do you imagine?",
'zh-CN':"给你的心里话，留一个小角落。|留一句话、一首歌，或一小段天马行空的想象吧。我很想知道，什么会让你想起他们。|虽然不能保证把每一个灵感都变成现实，但我很乐意听听你们的想法。♡|写下留言|全部|留言|歌曲|灵感|无需登录，留言和回复审核后公开。|昵称（可匿名）|歌名和歌手|有什么想对我说的？|提交|匿名|删除|哪一刻让你想起了他们？（选填）|你想象中的他们在做什么？",
ko:"당신의 마음을 위한 작은 공간.|한마디나 노래 한 곡, 상상 속 한 장면을 남겨 주세요. 어떤 순간에 두 사람이 떠오르는지 궁금해요.|모든 아이디어를 작품으로 만들겠다고 약속할 순 없지만, 하나하나 다 듣고 싶어요. ♡|글 남기기|전체|메시지|노래|아이디어|로그인 없이 남길 수 있어요. 검토 후 공개됩니다.|닉네임 (선택)|곡명과 가수|하고 싶은 이야기|보내기|익명|삭제|어떤 순간에 두 사람이 떠오르나요? (선택)|어떤 장면이 떠오르나요?",
ja:"あなたの想いを綴る、小さな場所。|ひと言でも、一曲でも、想像の中のワンシーンでも。どんな時にふたりを思い出すのか、ぜひ教えてください。|すべてを作品にできるとは約束できないけれど、どのアイデアも聞いてみたいです。♡|書き込む|すべて|メッセージ|曲|アイデア|ログイン不要です。投稿は確認後に公開されます。|ニックネーム（任意）|曲名とアーティスト|伝えたいこと|送信する|匿名|削除|ふたりを思い出す瞬間は？（任意）|どんな場面が浮かびますか？",
es:"Un rinconcito para tus pensamientos.|Déjame un mensaje, una canción o un pedacito de tu imaginación. Me encantaría saber qué te hace pensar en ellos.|No puedo prometer que daré vida a cada idea, pero me encantaría conocerlas todas. ♡|Firmar el libro|Todo|Mensajes|Canciones|Ideas|No necesitas iniciar sesión. Tu mensaje se publicará tras la revisión.|Apodo (opcional)|Canción y artista|¿Qué quieres contarme?|Enviar|Anónimo|Eliminar|¿Qué te recuerda a ellos? (opcional)|¿Qué escena imaginas?",
id:"Sudut kecil untuk isi hatimu.|Tinggalkan pesan, lagu, atau sepotong imajinasimu. Aku ingin tahu apa yang membuatmu teringat pada mereka.|Aku tak bisa berjanji akan mewujudkan setiap ide, tapi aku ingin mendengar semuanya. ♡|Isi buku tamu|Semua|Pesan|Lagu|Ide|Tidak perlu masuk. Kirimanmu akan tampil setelah ditinjau.|Nama panggilan (opsional)|Judul lagu dan artis|Apa yang ingin kamu sampaikan?|Kirim|Anonim|Hapus|Apa yang mengingatkanmu pada mereka? (opsional)|Adegan apa yang kamu bayangkan?"
}
const el=id=>document.getElementById(id),paper=el('paper'),form=el('post'),msg=el('msg'),song=el('song'),nick=el('nick')
function add(parent,tag,cls,value=''){const node=document.createElement(tag);node.className=cls;node.textContent=value;parent.append(node);return node}
function tabs(id,active,change){const box=el(id);box.replaceChildren();for(let i=id==='filters'?4:5;i<=7;i++){const b=add(box,'button','',t[i]);b.type='button';b.setAttribute('aria-pressed',i===active);b.onclick=()=>change(i)}}
const labels={
en:['Reply','Creator','Guest','Reply to','Write a reply…'],
'zh-CN':['回复','作者','访客','回复','写下你的回复…'],
ko:['답글','작가','방문자','답글 받는 사람','답글을 남겨 주세요…'],
ja:['返信','作者','ゲスト','返信先','返信を書く…'],
es:['Responder','Autora','Visitante','Responder a','Escribe tu respuesta…'],
id:['Balas','Kreator','Tamu','Balas kepada','Tulis balasan…']
}
function mode(i){
 kind=i;tabs('types',kind,mode)
 song.hidden=kind!==6;song.required=!song.hidden;msg.required=song.hidden
 field(msg,t[kind===5?11:kind===6?15:16]);countChars()
}
function countChars(){el('count').textContent=msg.value.length+' / 600'}
const client=supabase.createClient('https://mkwktwanydovyzrexdbt.supabase.co','sb_publishable_vn4o0CZ_e-A-YhoyF7Bflw_y_BLWmPr',{auth:{flowType:'pkce',detectSessionInUrl:false,storageKey:'yi-creator-v1'}})
const ui={
en:'Creator login|Sign out|No creator access|Couldn’t connect. Please try again.|Thank you! Your post is awaiting review. ♡|No entries yet. ♡|Review|Approve|Pin|Unpin|Delete this entry and its replies?|Please choose another nickname.|Please wait a minute before posting again.|Pinned|Refresh|No posts awaiting review.|Loading…|Unanswered|No unanswered posts.|Public|Post|This will be visible to everyone.',
'zh-CN':'作者登录|退出登录|当前账号没有作者权限|连接失败，请重试。|收到啦！审核通过后就能看到你的留言。♡|这里还没有留言。♡|待审核|通过|置顶|取消置顶|删除这条内容及其全部回复？|请换一个昵称。|请等一分钟再提交。|已置顶|刷新|暂无待审核内容。|加载中…|未回复|暂无未回复留言。|已公开|发布|发布后所有人可见。',
ko:'작가 로그인|로그아웃|작가 권한이 없습니다|연결하지 못했어요. 다시 시도해 주세요.|고마워요! 검토 후 공개할게요. ♡|아직 글이 없어요. ♡|검토 대기|승인|고정|고정 해제|이 글과 모든 답글을 삭제할까요?|다른 닉네임을 사용해 주세요.|1분 후에 다시 보내 주세요.|고정됨|새로고침|검토할 글이 없어요.|불러오는 중…|미답변|답변할 글이 없어요.|공개|게시|게시하면 누구나 볼 수 있어요.',
ja:'作者ログイン|ログアウト|作者権限がありません|接続できませんでした。もう一度お試しください。|ありがとう！確認後に公開します。♡|まだ投稿はありません。♡|確認待ち|承認|固定|固定解除|投稿とすべての返信を削除しますか？|別のニックネームをお使いください。|1分待ってからもう一度お試しください。|固定済み|更新|確認待ちの投稿はありません。|読み込み中…|未返信|未返信の投稿はありません。|公開中|公開する|投稿は全員に公開されます。',
es:'Acceso de la autora|Cerrar sesión|Sin permisos de autora|No se pudo conectar. Inténtalo de nuevo.|¡Gracias! Tu mensaje está pendiente de revisión. ♡|Aún no hay mensajes. ♡|Pendientes|Aprobar|Fijar|Desfijar|¿Eliminar esta publicación y todas sus respuestas?|Elige otro apodo.|Espera un minuto antes de volver a publicar.|Fijado|Actualizar|Nada pendiente de revisión.|Cargando…|Sin respuesta|No hay mensajes sin respuesta.|Publicados|Publicar|Todos podrán ver tu publicación.',
id:'Masuk sebagai kreator|Keluar|Akun ini bukan kreator|Koneksi gagal. Coba lagi.|Terima kasih! Kirimanmu menunggu persetujuan. ♡|Belum ada pesan. ♡|Menunggu tinjauan|Setujui|Sematkan|Lepas sematan|Hapus kiriman ini beserta semua balasannya?|Gunakan nama lain.|Tunggu satu menit sebelum mengirim lagi.|Disematkan|Muat ulang|Tidak ada kiriman untuk ditinjau.|Memuat…|Belum dibalas|Semua pesan sudah dibalas.|Publik|Terbitkan|Semua orang dapat melihat kiriman ini.'
}
let kind=5,filter=4,t,L,w,rows=[],owner=false,signed=false,view=19,target=null,loading=true,busy=false,notice=-1,version=0
const kinds=['message','song','idea'],login=el('login'),box=el('entries'),manage=el('manage')
const table=()=>client.from('guestbook_entries')
const field=(node,label)=>{node.placeholder=label;node.setAttribute('aria-label',label)}
const nameOf=a=>a.is_creator?'Yi':a.nickname||t[13]
function button(parent,label,fn){const b=add(parent,'button','action',label);b.type='button';b.onclick=fn;return b}
function translate(){
 t=strings[menu.value].split('|');L=labels[menu.value];w=ui[menu.value].split('|')
 document.querySelectorAll('[data-i]').forEach(x=>x.textContent=t[x.dataset.i])
 el('titleBook').textContent=el('bookLink').textContent
 document.title=el('titleBook').textContent+' · Yi’s Film Archive'
 field(nick,t[9]);field(song,t[10]);draw()
}
function compose(a=null,parent=null){
 form.reset();target=a?{parent,to:nameOf(a)}:null
 el('issue').textContent='';nick.hidden=owner
 el('heading').textContent=a?L[3]+' · '+nameOf(a):t[3]
 el('types').hidden=!!a
 if(a){song.hidden=true;song.required=false;msg.required=true;field(msg,L[4]);countChars()}
 else mode(filter===4?5:filter)
 el('send').textContent=owner?w[20]:t[12]
 paper.querySelector('small').textContent=owner?w[21]:t[8]
 paper.showModal()
}
function line(a,root,container){
 const reply=!!a.parent_id,node=add(container,'div',(reply?'response':'note')+(a.is_creator?' author':''))
 const who=add(node,'div',reply?'signature':'by')
 add(who,'span',reply?'':'name',nameOf(a))
 if(a.is_creator)add(who,'span','badge',L[1])
 if(!reply)add(who,'div','tag',(a.pinned?'✦ '+w[13]+' · ':'')+t[5+kinds.indexOf(a.kind)])
 const body=add(node,'div','content')
 if(a.song)add(body,'div','track','♫  '+a.song)
 const words=add(body,'div',reply?'':'words')
 if(a.reply_to)add(words,'span','target','@'+a.reply_to+' ')
 add(words,'span','copyText',a.body)
 const tools=add(body,'div','actions')
 add(tools,'time','stamp',new Intl.DateTimeFormat(menu.value,{dateStyle:'medium'}).format(new Date(a.created_at)))
 if(a.approved&&view!==6)button(tools,'↳ '+L[0],()=>compose(a,root.id))
 if(owner){
 if(!a.approved)button(tools,w[7],()=>change(a,{approved:true}))
 else if(!reply&&view!==6)button(tools,w[a.pinned?9:8],()=>change(a,{pinned:!a.pinned}))
 if(view!==6||!a.approved)button(tools,t[14],()=>{if(confirm(w[10]))change(a,null)})
 }
 return body
}
function draw(){
 tabs('filters',filter,i=>{filter=i;draw()})
 login.disabled=loading;login.textContent=signed?w[1]:w[0]
 el('authState').textContent=owner?'Yi ♡ · '+L[1]:signed&&!loading?w[2]:''
 el('notice').textContent=notice<0?'':w[notice]
 box.replaceChildren();manage.replaceChildren();manage.hidden=!owner
 if(loading){box.textContent=w[16];return}
 const roots=rows.filter(a=>!a.parent_id),threads=new Map()
 for(const r of rows)if(r.parent_id){if(!threads.has(r.parent_id))threads.set(r.parent_id,[]);threads.get(r.parent_id).push(r)}
 const replies=a=>threads.get(a.id)||[]
 const unanswered=a=>a.approved&&!a.is_creator&&!replies(a).some(r=>r.is_creator&&r.approved)
 if(owner)for(const [v,n] of [[19,roots.filter(a=>a.approved).length],[6,rows.filter(a=>!a.approved).length],[17,roots.filter(unanswered).length]]){
 button(manage,w[v]+' · '+n,()=>{view=v;filter=4;draw()}).setAttribute('aria-pressed',v===view)
 }
 for(const a of roots){
 if(filter!==4&&a.kind!==kinds[filter-5])continue
 if(view===6?a.approved&&!replies(a).some(r=>!r.approved):!a.approved||view===17&&!unanswered(a))continue
 const body=line(a,a,box),group=replies(a).filter(r=>view===6?!r.approved:r.approved).reverse()
 if(group.length){const list=add(body,'div','thread');for(const r of group)line(r,a,list)}
 }
 if(!box.children.length&&notice!==3)add(box,'p','empty',w[view===6?15:view===17?18:5])
 button(box,w[14],()=>refresh())
}
async function refresh(info=-1){
 const id=++version;loading=true;notice=info;draw()
 try{
 const session=await client.auth.getSession()
 if(session.error)throw session.error
 const active=!!session.data.session,check=active?await client.rpc('guestbook_is_creator'):{data:false}
 if(check.error)throw check.error
 const all=[]
 for(let from=0;;from+=500){
 const res=await table().select('*').order('pinned',{ascending:false}).order('created_at',{ascending:false}).order('id').range(from,from+499)
 if(res.error)throw res.error
 all.push(...res.data);if(res.data.length<500)break
 }
 if(id!==version)return
 signed=active;owner=check.data===true;rows=all.filter(a=>a.approved||owner&&!a.is_creator)
 }catch{if(id!==version)return;rows=[];owner=false;notice=3}
 if(!owner)view=19
 loading=false;draw()
}
async function change(a,patch){
 if(busy||!owner)return
 busy=true
 try{const res=await (patch?table().update(patch):table().delete()).eq('id',a.id).select('id').single()
 if(res.error)throw res.error
 await refresh()}catch{notice=3;draw()}finally{busy=false}
}
el('compose').onclick=()=>compose()
el('closeBook').onclick=()=>paper.close()
msg.oninput=countChars
form.onsubmit=async e=>{
 e.preventDefault();if(busy||loading)return
 const isSong=!target&&kind===6,required=isSong?song:msg
 if(!required.value.trim()){required.value='';required.reportValidity();return}
 const entry={kind:target?'reply':kinds[kind-5],parent_id:target?.parent||null,reply_to:target?.to||'',nickname:owner?'Yi':nick.value.trim(),body:msg.value.trim(),song:isSong?song.value.trim():''}
 if(owner)Object.assign(entry,{approved:true,is_creator:true})
 busy=el('send').disabled=true
 try{
 const result=await table().insert(entry)
 if(result.error)throw result.error
 paper.close();form.reset();filter=4;view=19;await refresh(owner?-1:4)
 el('book').scrollIntoView()
 }catch(err){el('issue').textContent=w[err.message==='reserved_name'?11:err.message==='try_later'?12:3]}
 finally{busy=el('send').disabled=false}
}
login.onclick=async()=>{
 login.disabled=true
 try{
 if(signed){const res=await client.auth.signOut({scope:'local'});if(res.error)throw res.error;await refresh()}
 else{const res=await client.auth.signInWithOAuth({provider:'github',options:{redirectTo:location.origin+'/guestbook.html'}});if(res.error)throw res.error}
 }catch{notice=3;draw();el('notice').scrollIntoView()}
}
async function boot(){
 translate()
 const q=new URLSearchParams(location.search),code=q.get('code'),returning=code||q.has('error')||location.hash.startsWith('#error')
 if(returning)history.replaceState(null,'',location.pathname+'#book')
 let failed=false
 if(returning)try{if(!code||(await client.auth.exchangeCodeForSession(code)).error)failed=true}catch{failed=true}
 await refresh(failed?3:-1)
 if(returning)el('book').scrollIntoView()
 client.auth.onAuthStateChange(event=>{if(['SIGNED_OUT','SIGNED_IN'].includes(event))setTimeout(()=>refresh(),0)})
}
menu.addEventListener('change',translate);boot()
