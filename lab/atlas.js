// الأطلس: خرائط مصورة، تضغط أي شكل ويتحول بالمورف ويشرح نفسه
{
// الشكل، الاسم، الإنجليزي، اللون، وش هو، معلومة، المرتبط فيه
const A=[
{k:'body',ar:'جسم الإنسان',ic:['organheart','#d9443f'],bg:'body',pos:[[290,80],[710,80],[95,160],[905,160],[710,240],[290,240],[95,320],[905,320],[290,400],[905,480],[710,400],[95,480]],dot:[[494,58],[511,76],[474,86],[504,98],[509,205],[486,190],[484,236],[512,248],[486,272],[524,345],[522,425],[478,400]],it:[
['brain','الدماغ','Brain','#f0a0a8','مركز التحكم: يستقبل الإشارات من الحواس ويرسل الأوامر للجسم كله.','وزنه تقريبًا 1.4 كيلو، ويستهلك حوالي خُمس طاقة الجسم.',['neuron','vessel']],
['eye','العين','Eye','#4aa3f0','العدسة تجمع الضوء على الشبكية، والشبكية تحوله إلى إشارات عصبية يقرأها الدماغ.','خلايا العصي للضوء الخافت، وخلايا المخاريط للألوان.',['neuron','brain']],
['ear','الأذن','Ear','#e8b088','تحوّل اهتزازات الهواء إلى إشارات عصبية داخل القوقعة.','الأذن الداخلية مسؤولة عن التوازن بعد، مو السمع بس.',['neuron','brain']],
['tooth','السن','Tooth','#f7f3ea','يقطع الأكل ويطحنه، وهذي أول خطوة في الهضم.','المينا اللي تغطيه أقسى مادة في الجسم.',['bone','stomach']],
['organheart','القلب','Heart','#d9443f','مضخة عضلية من أربع حجرات: الجهة اليمنى تدفع الدم للرئتين، واليسرى تدفعه للجسم.','ينبض تقريبًا 100 ألف مرة في اليوم.',['vessel','rbc','lungs']],
['lungs','الرئتان','Lungs','#e98a92','فيها حويصلات رقيقة يدخل منها الأكسجين للدم ويطلع منها ثاني أكسيد الكربون.','اليمنى ثلاث فصوص، واليسرى فصين عشان تترك مكان للقلب.',['o2','co2','rbc']],
['liver','الكبد','Liver','#a8483f','ينظف الدم من السموم، ويخزن السكر، ويصنع العصارة الصفراء اللي تساعد على هضم الدهون.','أكبر عضو داخلي، ويقدر يجدد نفسه إذا انقص جزء منه.',['glucose','stomach']],
['stomach','المعدة','Stomach','#e58a7a','تخلط الأكل بحمض وإنزيمات، ويبدأ فيها هضم البروتين.','يحميها من حمضها طبقة مخاط تتجدد باستمرار.',['protein','enzyme','liver']],
['kidney','الكلية','Kidney','#b5524a','تصفي الدم: ترجع المفيد للجسم، وتطلع الفضلات والماء الزايد كبول.','ترشح الكليتين تقريبًا 180 لتر في اليوم، ويرجع أغلبها للدم.',['vessel','drop']],
['muscle','العضلة','Muscle','#d9534f','تنقبض وترتخي فتحرك العظم. وتشتغل العضلات غالبًا أزواج: وحدة تشد والثانية ترتخي.','في الجسم أكثر من 600 عضلة هيكلية.',['bone','mitochondria']],
['bone','العظم','Bone','#f3ead6','يشيل الجسم ويحمي الأعضاء، وداخله نخاع يصنع خلايا الدم.','عند البالغ 206 عظمة، والمولود عنده أكثر لأن بعضها يلتحم مع العمر.',['rbc','muscle']],
['vessel','الوعاء الدموي','Blood vessel','#d9443f','الشرايين تطلع الدم من القلب، والأوردة ترجعه، والشعيرات يتم فيها التبادل مع الخلايا.','الشعيرة ضيقة لدرجة إن كريات الدم تمر فيها وحدة ورا وحدة.',['organheart','rbc']]]},
{k:'cell',ar:'الخلية',ic:['cell','#7fd0c0'],bg:'cell',it:[
['cell','الخلية الحيوانية','Animal cell','#7fd0c0','أصغر وحدة حية في الجسم. غشاؤها ينظم اللي يدخل واللي يطلع.','كل خلية تجي من خلية قبلها بالانقسام.',['nucleus','mitochondria','protein']],
['plantcell','الخلية النباتية','Plant cell','#5fb84f','مثل الحيوانية وزيادة: جدار خلوي، وبلاستيدات خضراء، وفجوة كبيرة.','البلاستيدات هي اللي تصنع السكر من الضوء.',['leaf','glucose','nucleus']],
['nucleus','النواة','Nucleus','#8a5cd6','تحفظ الـDNA وتتحكم في وش تصنع الخلية.','لها غشاء مزدوج فيه ثقوب تطلع منها التعليمات.',['dna','cell']],
['mitochondria','الميتوكوندريا','Mitochondria','#ff8a5c','تكسر الجلوكوز بوجود الأكسجين وتطلع طاقة ATP.','عندها DNA خاص فيها غير اللي في النواة.',['glucose','o2','muscle']],
['dna','الحمض النووي','DNA','#ff8a5c','سلسلتين ملفوفة مثل السلم، ترتيب درجاتها هو تعليمات صنع البروتينات.','القواعد تتزاوج بنظام ثابت: A مع T، وG مع C.',['nucleus','protein']],
['protein','البروتين','Protein','#4aa3f0','سلسلة أحماض أمينية تنطوي بشكل معين، والشكل هو اللي يحدد وظيفتها.','20 نوع من الأحماض الأمينية تكفي لصنع آلاف البروتينات.',['enzyme','antibody','dna']],
['enzyme','الإنزيم','Enzyme','#3fc6a5','يسرّع التفاعل بدون ما يُستهلك. المادة تدخل موقعه النشط مثل المفتاح في القفل.','الحرارة العالية تخرب شكله فيوقف شغله.',['protein','flask']],
['neuron','العصبون','Neuron','#ffd45e','يستقبل الإشارة من الزوائد الشجرية، وتمشي كهربائيًا في المحور، وتنتقل للي بعده عبر المشبك.','بعض المحاور طولها يقارب المتر، من أسفل الظهر للقدم.',['brain','muscle']]]},
{k:'blood',ar:'الدم والمناعة',ic:['rbc','#e0302f'],bg:'body',it:[
['rbc','كرية الدم الحمراء','Red blood cell','#e0302f','تنقل الأكسجين بمادة الهيموجلوبين اللي فيها حديد.','بدون نواة عند الإنسان، وتعيش تقريبًا 120 يوم.',['o2','bone','vessel']],
['wbc','خلية الدم البيضاء','White blood cell','#cfe0ff','جنود الجسم: تتعرف على الميكروبات وتهاجمها.','أنواعها كثيرة، وبعضها يتذكر الميكروب سنين.',['antibody','bacteria','virus']],
['platelet','الصفيحة الدموية','Platelet','#f3c16a','تتجمع عند الجرح وتبدأ تكوين الجلطة اللي توقف النزيف.','هي أجزاء من خلية أكبر، مو خلية كاملة.',['vessel','rbc']],
['antibody','الجسم المضاد','Antibody','#ffd45e','بروتين على شكل حرف Y يلتصق بالميكروب ويعلّمه عشان تهاجمه المناعة.','كل جسم مضاد يناسب هدف محدد.',['protein','virus','wbc']],
['virus','الفيروس','Virus','#7ab648','مادة وراثية داخل غلاف بروتين. ما يتكاثر إلا إذا دخل خلية واستعمل أدواتها.','المضاد الحيوي ما يأثر عليه.',['dna','cell','antibody']],
['bacteria','البكتيريا','Bacteria','#58b8a8','كائن من خلية وحدة بدون نواة، يتكاثر بالانقسام.','أغلبها ما يضر، وبعضها في الأمعاء يفيدنا.',['wbc','dna']]]},
{k:'chem',ar:'الكيمياء',ic:['atom','#4aa3f0'],bg:'dark',it:[
['atom','الذرة','Atom','#4aa3f0','نواة فيها بروتونات ونيوترونات، وحولها إلكترونات.','أغلب حجم الذرة فراغ، وكتلتها كلها تقريبًا في النواة.',['proton','neutron','electron']],
['proton','البروتون','Proton','#e0453f','جسيم موجب داخل النواة. عدده هو العدد الذري، وهو اللي يحدد العنصر.','ذرة فيها بروتون واحد هي هيدروجين دايمًا.',['atom','electron']],
['neutron','النيوترون','Neutron','#9aa3b5','جسيم بدون شحنة داخل النواة.','اختلاف عدده في نفس العنصر يعطينا النظائر.',['atom','proton']],
['electron','الإلكترون','Electron','#ffd45e','جسيم سالب حول النواة. مشاركته أو انتقاله بين الذرات هو الرابطة الكيميائية.','أخف من البروتون بحوالي 1836 مرة.',['atom','bolt']],
['water','جزيء الماء','Water, H₂O','#e0453f','ذرة أكسجين مع ذرتين هيدروجين بروابط تساهمية.','جزيء قطبي، وعشان كذا يذوّب مواد كثيرة.',['o2','drop']],
['o2','الأكسجين','Oxygen, O₂','#7fd8ff','ذرتين أكسجين بينهم رابطة مزدوجة.','يشكل تقريبًا 21% من الهواء.',['rbc','lungs','flame']],
['co2','ثاني أكسيد الكربون','Carbon dioxide, CO₂','#b6bccb','ذرة كربون بين ذرتين أكسجين. يطلع من التنفس والاحتراق، ويستعمله النبات.','نسبته في الهواء قليلة، حوالي 0.04%.',['leaf','lungs']],
['glucose','الجلوكوز','Glucose, C₆H₁₂O₆','#f7f3ea','سكر بسيط، وقود الخلايا الأساسي.','النبات يصنعه بالبناء الضوئي.',['mitochondria','leaf']],
['flask','التفاعل الكيميائي','Chemical reaction','#58b8a8','روابط تنكسر وروابط جديدة تتكون، فتطلع مواد جديدة.','عدد الذرات قبل التفاعل يساوي عددها بعده.',['enzyme','thermometer']],
['thermometer','الحرارة','Temperature','#e0453f','مقياس لمتوسط حركة الجسيمات: كل ما زادت حركتها زادت الحرارة.','الماء يغلي عند 100 مئوية عند مستوى سطح البحر.',['flame','flask']]]},
{k:'phys',ar:'الفيزياء',ic:['magnet','#e0453f'],bg:'board',it:[
['weight','الكتلة والوزن','Mass and weight','#8b95ad','الكتلة كمية المادة وما تتغير، والوزن قوة جذب الأرض لها: W = m × g.','g على الأرض تقريبًا 9.8 m/s²، وعلى القمر حوالي السدس.',['spring','globe','moon']],
['spring','النابض','Spring','#c7d0e0','كل ما سحبته أكثر رجّعك بقوة أكبر: F = k × x.','هذا قانون هوك، ويصح لين حد المرونة.',['weight']],
['pulley','البكرة','Pulley','#f3b93c','الثابتة تغيّر اتجاه القوة، والمتحركة تقلل القوة اللي تحتاجها للنص تقريبًا.','توفر في القوة، بس تسحب حبل أطول.',['weight','gear']],
['incline','السطح المائل','Inclined plane','#c8a06a','ترفع الجسم بقوة أقل على مسافة أطول.','كل ما كان الميل أخف، صارت القوة أقل.',['weight']],
['gear','الترس','Gear','#9aa3b5','ينقل الدوران بين الأجزاء ويغيّر السرعة أو العزم.','ترس صغير يدوّر كبير: السرعة تقل والعزم يزيد.',['pulley']],
['magnet','المغناطيس','Magnet','#e0453f','له قطبين: المتشابهة تتنافر والمختلفة تتجاذب.','لو قسمته نصين، يطلع لكل نص قطبين.',['globe','bolt']],
['battery','البطارية','Battery','#4fa86a','تحوّل الطاقة الكيميائية إلى كهربائية وتدفع الشحنات في الدائرة.','جهدها ينقاس بالفولت.',['bulb','resistor','electron']],
['resistor','المقاومة','Resistor','#d9a86a','تقلل مرور التيار: V = I × R.','تنقاس بالأوم، والطاقة الضايعة فيها تطلع حرارة.',['battery','thermometer']],
['bulb','المصباح','Light bulb','#ffd45e','يحوّل الكهرباء إلى ضوء.','مصباح LED يعطي نفس الضوء بطاقة أقل بكثير من القديم.',['battery','bolt']],
['bolt','الكهرباء','Electricity','#ffd45e','التيار هو حركة شحنات، غالبًا إلكترونات في سلك.','التيار ينقاس بالأمبير.',['electron','battery','magnet']]]},
{k:'nature',ar:'الطبيعة',ic:['tree','#3f9a45'],bg:'field',it:[
['tree','الشجرة','Tree','#3f9a45','الجذور تسحب الماء والأملاح، والأوراق تصنع الغذاء، والساق ينقل بينهم.','حلقات الجذع تعطيك تقدير لعمرها.',['leaf','drop']],
['leaf','الورقة','Leaf','#5fae3a','مصنع البناء الضوئي: ماء + ثاني أكسيد الكربون + ضوء = سكر + أكسجين.','لونها أخضر لأن الكلوروفيل يعكس الأخضر.',['sun','co2','glucose']],
['flower','الزهرة','Flower','#ff6f91','عضو التكاثر في النبات، ومنها تتكون البذور والثمار.','ألوانها وريحتها تجذب الحشرات اللي تنقل اللقاح.',['wheat','tree']],
['wheat','القمح','Wheat','#e3b64a','حبوب غنية بالنشا، والنشا سلاسل من الجلوكوز.','من أكثر المحاصيل زراعة في العالم.',['glucose','flower']],
['cloud','السحابة','Cloud','#e9f2fb','بخار ماء برد وتكثف إلى قطرات صغيرة جدًا.','تحتاج القطرة ذرة غبار أو ملح تتكون حولها.',['drop','wave']],
['drop','الماء','Water','#4fb8ea','يتبخر ثم يتكثف ثم ينزل مطر ويرجع للبحر: دورة الماء.','الجليد يطفو لأنه أقل كثافة من الماء السائل.',['water','cloud','wave']],
['wave','الموج','Wave','#38a6d8','الموجة تنقل طاقة، والماء نفسه يتحرك تقريبًا في مكانه.','المد والجزر سببه الأساسي جاذبية القمر.',['moon','drop']],
['mountain','الجبل','Mountain','#7d8bb0','كثير منها يتكون لما تتصادم الصفائح الأرضية وترتفع القشرة.','كل ما ارتفعت قل ضغط الهواء وبردت الحرارة.',['rock','globe']],
['rock','الصخر','Rock','#9a8f86','ثلاث أنواع: ناري من الصهارة، ورسوبي من الترسبات، ومتحول بالضغط والحرارة.','النوع الواحد يقدر يتحول للثاني مع الزمن.',['mountain','flame']],
['flame','النار','Fire','#ff7a3c','احتراق يحتاج ثلاثة: وقود وأكسجين وحرارة.','إذا شلت واحد منها انطفت.',['o2','co2']]]},
{k:'space',ar:'الفضاء',ic:['planet','#f3b93c'],bg:'space',it:[
['sun','الشمس','Sun','#ffcf4a','نجم يطلع طاقته من اندماج الهيدروجين إلى هيليوم.','ضوؤها يوصلنا في 8 دقايق وشوي.',['globe','leaf','star']],
['globe','الأرض','Earth','#3f8fd8','الكوكب الثالث من الشمس، وميل محورها هو سبب الفصول.','تدور حول نفسها في يوم، وحول الشمس في سنة.',['moon','sun']],
['moon','القمر','Moon','#f1e4a8','يدور حول الأرض ويعكس ضوء الشمس.','نشوف منه نفس الوجه دايمًا لأن دورانه حول نفسه يساوي دورانه حولنا.',['globe','wave']],
['planet','الكوكب','Planet','#f3b93c','جسم يدور حول نجم وما يصدر ضوء من نفسه.','في مجموعتنا الشمسية 8 كواكب، أكبرها المشتري.',['sun','satellite']],
['star','النجم','Star','#ffe9a0','كرة غاز حارة تضيء بالاندماج النووي.','الأزرق أسخن من الأحمر.',['sun']],
['satellite','القمر الصناعي','Satellite','#a8b7d8','يدور حول الأرض للاتصالات والطقس وتحديد المواقع.','يبقى في مداره لأن سرعته توازن سقوطه نحو الأرض.',['globe','rocket']],
['rocket','الصاروخ','Rocket','#e0453f','يدفع الغازات لتحت فتدفعه لفوق: لكل فعل رد فعل.','يشيل معه الأكسجين، فيشتغل حتى في الفراغ.',['flame','satellite']]]},
{k:'tech',ar:'التقنية',ic:['chip','#4aa3f0'],bg:'dark',it:[
['laptop','الكمبيوتر','Computer','#4aa3f0','يستقبل بيانات ويعالجها ويطلع نتيجة، حسب تعليمات البرنامج.','كل شي داخله ينتهي إلى أصفار وآحاد.',['chip','folder']],
['chip','المعالج','Processor','#3fc6a5','ينفذ تعليمات البرامج وحدة وحدة بسرعة هائلة.','فيه مليارات الترانزستورات.',['laptop','bolt']],
['server','الخادم','Server','#5a7bd8','كمبيوتر يستقبل طلبات الأجهزة ويرد عليها.','لما تفتح موقع، جهازك يطلب والخادم يرسل الصفحة.',['database','phone']],
['database','قاعدة البيانات','Database','#4aa3f0','تخزن المعلومات بشكل منظم عشان نوصلها ونعدلها بسرعة.','في النوع الجدولي، المفتاح يميز كل سجل.',['server','key']],
['phone','الجوال','Phone','#8a5cd6','كمبيوتر صغير يتصل بموجات الراديو مع أقرب برج.','المكالمة تتحول إلى أرقام قبل ما تنرسل.',['server','chip']],
['folder','الملف','File','#f3b93c','بيانات محفوظة لها اسم ونوع.','8 بت تساوي بايت واحد.',['laptop','database']],
['lock','التشفير','Encryption','#f3b93c','يحوّل الكلام لشكل ما ينقرأ إلا بمفتاح.','القفل اللي جنب رابط الموقع يعني إن الاتصال مشفر.',['key','server']],
['key','المفتاح','Key','#ffd45e','قيمة سرية تفتح البيانات المشفرة.','كل ما كان أطول صار تخمينه أصعب.',['lock']]]}];
const IX={};A.forEach(c=>c.it.forEach((t,i)=>{(IX[t[0]]??=[]).push({c,i,t})}));
const id=(c,i)=>`${c.k}_${i}`,obj=(c,i,o)=>{const t=c.it[i];return{id:id(c,i),shape:t[0],color:t[3],...o}};
const grid=(n,i)=>{const r=n>7?2:n>4?2:1,a=Math.ceil(n/r),row=i<a?0:1,m=row?n-a:a,k=row?i-a:i;return[500+(((m-1)/2-k)*Math.min(190,900/a)),r===1?270:row?410:140]};
const FXS={organheart:'beat',lungs:'pulse',sun:'spin',gear:'spin',cloud:'float',atom:'spin',bolt:'pulse',star:'glow',rocket:'float',bird:'float',satellite:'float',magnet:'swing',flame:'pulse'};
function mapStep(c,from=[]){const n=c.it.length,s=n>10?104:n>8?135:150,objs=[],links=[];if(c.dot)objs.push({id:'bd',shape:'person',x:500,y:275,s:500,color:'#ffd9c2',op:.5});c.it.forEach((t,i)=>{const[x,y]=c.pos?c.pos[i]:grid(n,i);objs.push(obj(c,i,{x,y,s,label:t[1],from:from[i]?[from[i]]:[]}));if(c.dot){objs.push({id:'d'+i,shape:'dot',x:c.dot[i][0],y:c.dot[i][1],s:13,color:'#ffd45e',fx:'pulse'});links.push({a:id(c,i),b:'d'+i,kind:'dash',color:'#c07880'})}});return{bg:c.bg,say:`خريطة ${c.ar}. اضغط أي شكل ويتحول قدامك ويشرح نفسه.`,objs,links}}
function itemStep(c,i,from=[]){const t=c.it[i],me=id(c,i),rel=t[6].map(k=>(IX[k]?.find(x=>x.c===c)||IX[k]?.[0])).filter(Boolean).slice(0,3),ys=[[],[285],[170,395],[115,280,445]][rel.length]||[];
 return{bg:c.bg,say:`${t[1]}: ${t[4]} ${t[5]}`,objs:[obj(c,i,{x:660,y:285,s:330,fx:FXS[t[0]]||'',from}),{id:'nm',text:t[1],x:660,y:62,s:56,color:'#ffd45e'},{id:'en',text:t[2],x:660,y:512,s:34,color:'#ffffff'},...rel.map((r,j)=>obj(r.c,r.i,{x:210,y:ys[j],s:118,label:r.t[1]}))],links:rel.map(r=>({a:me,b:id(r.c,r.i),kind:'dash',color:'#ffffff'}))}}
window.Atlas={list:A,find:k=>IX[k]?.[0],mapStep,itemStep,
 mount(host,o={}){let c=A.find(x=>x.k===o.cat)||A[0],cur=null,prev=null,q='';
  host.innerHTML=`<div class="tabs" id="atc" role="group" aria-label="الخرائط">${A.map(x=>`<button class="btn" data-c="${x.k}">${icon(...x.ic)}${x.ar}</button>`).join('')}</div><div class="atl" id="atp"></div><div id="ati" aria-live="polite"></div><input class="in" id="atq" type="search" placeholder="ابحث في الأطلس بالعربي أو الإنجليزي" aria-label="بحث في الأطلس"><div class="atg" id="atg"></div>`;
  const P=new Player($('#atp',host),{}),cv=$('canvas',P.el);P.el.classList.add('atl');
  const play=step=>{const first=!prev,st=first?[step]:[prev,step];const sc=MorphKit.normalize({title:'الأطلس',steps:st});P.load(sc,false);const k=st.length-1,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;P.m.t=P.m.tm[k].t0+(calm?P.m.tm[k].tr:0);prev=step;$('.cap',P.el).textContent=step.say;P.m.play();if(P.voice&&cur!=null)P.speak(step.say)};
  const info=()=>{const e=$('#ati',host);if(cur==null){e.innerHTML='';return}const t=c.it[cur];e.innerHTML=`<div class="sheet"><h2>${esc(t[1])} <span dir="ltr" class="ate">${esc(t[2])}</span></h2><div class="row" style="margin-top:.6rem"><button class="btn pri" id="atx">اشرحه بالتفصيل</button><button class="btn" id="ats">احفظه مصطلح</button><button class="btn" id="atb">رجوع للخريطة</button></div></div>`;$('#atx').onclick=()=>o.explain?.(`وش هو ${t[1]}؟`,t);$('#ats').onclick=()=>{addTerm({t:t[2],m:t[1],subj:curSubj(),c:t[3]})};$('#atb').onclick=()=>map()};
  const cards=()=>{const s=q.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه'),nz=v=>v.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه'),L=q?A.flatMap(x=>x.it.map((t,i)=>[x,i,t])).filter(([,,t])=>nz(t[1]+' '+t[2]).includes(s)):c.it.map((t,i)=>[c,i,t]);$('#atg',host).innerHTML=L.map(([x,i,t])=>`<button class="atk" data-i="${x.k}|${i}" aria-pressed="${x===c&&i===cur}">${icon(t[0],t[3])}<b>${esc(t[1])}</b><small dir="ltr">${esc(t[2])}</small></button>`).join('')||'<p class="empty">ما لقيته في الأطلس. اكتبه في «اشرح سؤال» ويشرحه لك المصوّر.</p>';$$('[data-i]',host).forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.i.split('|');item(A.find(x=>x.k===k),+i,true)})};
  const tabs=()=>$$('[data-c]',host).forEach(b=>{b.setAttribute('aria-pressed',b.dataset.c===c.k);b.onclick=()=>{c=A.find(x=>x.k===b.dataset.c);q=$('#atq',host).value='';map()}});
  const ids=()=>prev?prev.objs.filter(x=>x.shape&&x.shape!=='dot'&&x.id!=='bd').map(x=>x.id):[];
  function map(){const old=ids();cur=null;play(mapStep(c,old.length>1?old:c.it.map(()=>old[0])));tabs();info();cards()}
  function item(x,i,up){const me=id(x,i),had=prev?.objs.some(z=>z.id===me),big=cur!=null?id(c,cur):null;c=x;cur=i;play(itemStep(c,i,big&&big!==me?[big]:had?[]:ids().slice(0,1)));tabs();info();cards();if(up)P.el.scrollIntoView({block:'nearest',behavior:'smooth'})}
  cv.onclick=e=>{const h=P.m.hit(e.clientX,e.clientY);if(!h)return;const m=/^([a-z]+)_(\d+)$/.exec(h.id);const x=m&&A.find(z=>z.k===m[1]);if(x&&!(x===c&&+m[2]===cur))item(x,+m[2])};cv.style.cursor='pointer';
  $('#atq',host).oninput=e=>{q=e.target.value.trim();cards()};
  MorphKit.ready().then(()=>{if(!host.isConnected)return;const f=o.open&&IX[o.open]?.[0];tabs();if(f){prev=mapStep(f.c);item(f.c,f.i)}else map()});return{P,item,map}}};
}
