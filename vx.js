window.VX=function(){const O=t=>new Set(t.split(" ")),pt=["<pad>","<bos>","<eos>","<sp>","<unk>",",",".","?","!",";",":","…","b","d","dʒ","dˤ","f","h","j","k","l","lˤ","m","n","q","r","s","sˤ","t","tˤ","w","x","z","ð","ðˤ","ħ","ɣ","ʃ","ʔ","ʕ","θ","p","ɡ","v","ʒ","ŋ","ɹ","tʃ","ɾ","a","i","u","aː","iː","uː","ɑ","ɑː","eː","oː","ə","ɐ","ɚ","ᵻ","ɪ","ɛ","æ","ʌ","ɔ","ɔː","ʊ","ɜː","eɪ","aɪ","ɔɪ","oʊ","aʊ","iə","ɑːɹ","ɔːɹ","oːɹ","ɪɹ","ɛɹ","ʊɹ","aɪɚ","aɪə","əl","n̩"],mt=new Map(pt.map((t,e)=>[t,e])),At=new Set(pt.slice(5,12)),fn=new Map(`<pad>|<bos>|<eos>|<sp>|<unk>|,|.|?|!|;|:|"|'|(|)|—|…|p|b|t|d|k|ɡ|f|v|θ|ð|s|z|ʃ|ʒ|h|m|n|ŋ|l|ɹ|j|w|tʃ|dʒ|ɾ|ʔ|ə|ɐ|ɚ|ᵻ|ɪ|i|iː|ɛ|æ|ʌ|ɑː|ɔ|ɔː|ʊ|uː|ɜː|eɪ|aɪ|ɔɪ|oʊ|aʊ|iə|oː|ɑːɹ|ɔːɹ|oːɹ|ɪɹ|ɛɹ|ʊɹ|aɪɚ|aɪə|əl|n̩`.split("|").map((t,e)=>[t,e])),x="َ",tt="ُ",Z="ِ",G="ْ",B="ّ",q="ً",nt="ٌ",et="ٍ",vt="ٰ",Rt=new Set([x,tt,Z,G,B,q,nt,et,vt]),P={[x]:"a",[tt]:"u",[Z]:"i"},J={[q]:"a",[nt]:"u",[et]:"i"},Lt={ء:"ʔ",أ:"ʔ",إ:"ʔ",ؤ:"ʔ",ئ:"ʔ",ب:"b",ت:"t",ث:"θ",ج:"dʒ",ح:"ħ",خ:"x",د:"d",ذ:"ð",ر:"r",ز:"z",س:"s",ش:"ʃ",ص:"sˤ",ض:"dˤ",ط:"tˤ",ظ:"ðˤ",ع:"ʕ",غ:"ɣ",ف:"f",ق:"q",ك:"k",ل:"l",م:"m",ن:"n",ه:"h",و:"w",ي:"j",ة:"t"},jt=new Set("تثدذرزسشصضطظلن"),zt=O("sˤ dˤ tˤ ðˤ q lˤ"),cn=O("x ɣ r"),st=O("a i u aː iː uː ɑ ɑː eː oː"),Mt=O("aː iː uː ɑː eː oː"),hn={هذا:"haːðaː",هذه:"haːðihi",هذان:"haːðaːni",هذين:"haːðajni",هؤلاء:"haːʔulaːʔi",ذلك:"ðaːlika",ذلكم:"ðaːlikum",تلك:"tilka",لكن:"laːkin",لكنه:"laːkinnahu",لكنها:"laːkinnahaː",لكنني:"laːkinnaniː",لكني:"laːkinniː",أولئك:"ʔulaːʔika",هكذا:"haːkaðaː",الله:"ʔallˤaːh",والله:"wallˤaːhi",بالله:"billaːhi",لله:"lillaːhi",الرحمن:"ʔarraħmaːn",إله:"ʔilaːh",طه:"tˤaːhaː",داود:"daːwuːd",عمرو:"ʕamr",مئة:"miʔa",مائة:"miʔa"},Dt=O("القرآن قرآن قرار القرار قرارات قانون القانون قوانين اقتصاد الاقتصاد اقتصادي اقتصادية قطاع القطاع قسم القسم مقال المقال مقالة قصة القصة قصص القصص قمة القمة قضية القضية قيادة القيادة تقنية التقنية تقني تقنيات استقرار القدس القاهرة قطر القطاعات مستقبل المستقبل وقت الوقت أوقات الأوقات حقيقة الحقيقة حقيقي حقوق الحقوق تحقيق التحقيق تطبيق التطبيق تطبيقات التطبيقات موقع الموقع مواقع المواقع منطقة المنطقة مناطق تنسيق التنسيق دقيقة دقايق دقائق الدقيقة طريقة الطريقة سابق السابق سابقا قيمة القيمة القيم قائمة القائمة القوائم إقامة الإقامة تقرير التقرير تقارير التقارير قسط الأقساط"),Ut={وش:"weːʃ",ايش:"ʔeːʃ",إيش:"ʔeːʃ",وشلون:"weːʃloːn",شلون:"ʃloːn",ابي:"ʔabi",أبي:"ʔabi",تبي:"tabi",تبين:"tabiːn",نبي:"nabi",يبي:"jabi",يبون:"jabuːn",تبون:"tabuːn",ابغى:"ʔabɣa",أبغى:"ʔabɣa",تبغى:"tabɣa",نبغى:"nabɣa",يبغى:"jabɣa",تبغين:"tabɣiːn",يبغون:"jabɣuːn",تبغون:"tabɣuːn",الحين:"alħiːn",اللحين:"allaħiːn",زين:"zeːn",كذا:"kiðaː",كذي:"kiðiː",مره:"marra",مرره:"marra",حق:"ħaɡɡ",حقي:"ħaɡɡi",حقك:"ħaɡɡak",حقه:"ħaɡɡah",حقها:"ħaɡɡaha",حقنا:"ħaɡɡana",حقهم:"ħaɡɡahum",حقكم:"ħaɡɡakum",حقت:"ħaɡɡat",حقتي:"ħaɡɡati",حقتك:"ħaɡɡatak",حقتنا:"ħaɡɡatna",ترى:"taraː",تراه:"taraːh",تراني:"taraːni",ليش:"leːʃ",وين:"weːn",منين:"mneːn",متى:"mita",هذولا:"haðoːla",هذولي:"haðoːli",ذولا:"ðoːla",ذا:"ðaː",ذي:"ði",هذي:"haːði",هذا:"haːða",ذاك:"ðaːk",ذيك:"ðiːk",شي:"ʃeːʔ",شوي:"ʃwajj",شوية:"ʃwajja",بعدين:"baʕdeːn",عشان:"ʕaʃaːn",علشان:"ʕalaʃaːn",لين:"leːn",يعني:"jaʕni",طيب:"tˤajjib",زي:"zajj",اللي:"illi",مو:"muː",مب:"mub",بس:"bass",كيف:"keːf",كيفك:"keːfak",كيفكم:"keːfkum",بكرة:"bukra",بكره:"bukra",امس:"ʔams",أمس:"ʔams",توه:"tawwah",توني:"tawwani",سوي:"sawwi",أسوي:"ʔasawwi",اسوي:"ʔasawwi",تسوي:"tsawwi",نسوي:"nsawwi",يسوي:"jsawwi",يسوون:"jsawwuːn",سويت:"sawweːt",سوينا:"sawweːna",سووا:"sawwu",سوو:"sawwu",قاعد:"ɡaːʕid",قاعدة:"ɡaːʕda",قاعدين:"ɡaːʕdiːn",قلت:"ɡilt",قال:"ɡaːl",قالت:"ɡaːlat",قالوا:"ɡaːlu",يقول:"jɡuːl",تقول:"tɡuːl",أقول:"ʔaɡuːl",اقول:"ʔaɡuːl",نقول:"nɡuːl",هلا:"hala",حياك:"ħajjaːk",حياكم:"ħajjaːkum",يالله:"jallˤa",يلا:"jallˤa",عاد:"ʕaːd",بعد:"baʕad",واجد:"waːjid",مافيه:"maːfiːh",فيه:"fiːh",عندي:"ʕindi",عندك:"ʕindak",عندنا:"ʕindana",ابد:"ʔabad",أبد:"ʔabad",خلاص:"xalaːsˤ",يوم:"joːm",اليوم:"aljoːm",نوم:"noːm",فوق:"foːɡ",تحت:"taħat",بيت:"beːt",البيت:"albeːt",ليل:"leːl",الليل:"alleːl",بالليل:"billeːl",عين:"ʕeːn",كمان:"kamaːn",أبدا:"ʔabad",ابدا:"ʔabad",شوف:"ʃuːf",تشوف:"tʃuːf",أشوف:"ʔaʃuːf",اشوف:"ʔaʃuːf",نشوف:"nʃuːf",يشوف:"jʃuːf",تشوفون:"tʃuːfuːn",شفت:"ʃift",شفنا:"ʃifna",شافوا:"ʃaːfu",أرسلت:"ʔarsalt",ارسلت:"ʔarsalt",أرسل:"ʔarsil",الربع:"arrabʕ",ربعي:"rabʕi",حرمة:"ħurma",رجال:"rajjaːl",رجّال:"rajjaːl",الدوام:"addawaːm",دوام:"dawaːm"},at=new Map("لَمَّا رَاح مَلَف مَلَفَّك مَلَفَّات مَلَفَّاتِك مَلَفَّاتِي مَلَفِّي ثِيم بْرُوتِين بْرُوتِينَات بْرُوتُون بْرُوتُونَات أَنْزِيم أَنْزِيمَات إِنْزِيم إِنْزِيمَات إِلِكْتْرُون إِلِكْتْرُونَات إِلِكْتْرُونِين اِلِكْتْرُون اِلِكْتْرُونَات أُكْسِجِين أُكْسِجِينُه اُكْسِجِين أُكْسِيد هَيْدْرُوجِين نَيْتْرُوجِين هِيمُوجْلُوبِين جْلُوكُوز مِيتُوكُونْدْرِيَا بَكْتِيرِيَا مِيكْرُوب مِيكْرُوبَات نْيُوتْرُون نْيُوتْرُونَات كْلُور كْلُورُوفِيل فْلُور يُود كَرْبُون كَرْبُونَات كَرْبُوهَيْدْرَات هَيْدْرُوكْسِيد هَيْدْرُوكْلُورِيك كِيلُوجْرَام كِيلُو تْرَانْزِسْتُور تْرَانْزِسْتُورَات فِيدْيُو سِيرْفَر كُمْبْيُوتَر إِنْتَرْنِت اِنْتَرْنِت كْلَاوْد عَزُّوز ذَرَّة ذَرَّتَيْن ذَرَّات ذَرِّيَّة شِحْنَات شِحْنَة سُكَّر سُكَّرِيَّات نْبَسِّط نْرَتِّبْهَا نْوَصِّلْهَا نْعَدِّلْهَا نْعَبِّيهَا نْفُكَّهَا نَقْسِم نْقَرِّب نْحَدِّد نْعَوِّض نْخَلِّي نْطَلِّع نْشِيل نْحُطّ يِطْلَع تِطْلَع نِطْلَع تْضُخّ يْضُخّ ضَخّ تْضُخُّه مِضَخَّة تْدُور يْدُور تْرُوح يْرُوح نْرُوح يْشِيل تْشِيل تْخَلِّي يْخَلِّي خَلِّنَا خَلِّينَا خَلِّيه خَلِّيهَا تِنْزِل يِنْزِل نِنْزِل تِمْسِك يِمْسِك يِمْسِكُه تِكْسِر يِكْسِر تِكْسِرُه تِسْحَب يِسْحَب تِفْتَح يِفْتَح يِلْمَس تِلْمَس يِقْطَع يِسْمَع تِسْمَع يِسْتَخْدِم تِسْتَخْدِم يِسْتَهْلِك تِسْتَهْلِك نِسْتَبْعِد تِنْقُل يِنْقُل تِدْخُل يِدْخُل تِدْفَع يِدْفَع تِجْذِب يِجْذِب تِرْجَع يِرْجَع تِفْصِل يِفْصِل تِمْشِي يِمْشِي تْحَرِّك يْحَرِّك تْحُطّ يْحُطّ تْشِدّ يْشِدّ تْسَخِّن حَلّ رَقَم مَتْجَر قُدَّامَك قُدَّام مَيْل قُفْل مَعْنَى صِفْر خَمْس مُشَفَّرَة بَرَّا جُوَّا بَرْضُو بَرْضُه دَحِّين أُوكِي نْيُوتُن أُوم أَمْبِير فُولْت جُول كِيلُومِتْر عَطْنِي وَضِّحْلِي اِشْرَحْلِي أَتْقَنْت تَخَيَّل تَخَيَّلْهَا اِحْسِب جَرِّب فَكِّر كَمِّل نُقَاط أَنْسِجَة بْلَازْمَا سَيْتُوبْلَازْم سَايْتُوبْلَازْم رَايْبُوسُوم كْرُومُوسُوم كْرُومُوسُومَات بْلَاسْتِيدَات بْلَاسْتِيدَة كُولَاجِين أَدْرِينَالِين هُرْمُون هُرْمُونَات فِيتَامِين فِيتَامِينَات أَنْتِيبْيُوتِك تْرَكِّز وَاط هَرْتِز بَاسْكَال كْلُورِيد صُودْيُوم بُوتَاسْيُوم كَالْسْيُوم مَغْنِيسْيُوم مِيثَان إِيثَان إِيثَانُول جِرَام جْرَام قْرَام غْرَام مُول مِتْر لِتْر أَيُون أَيُونَات أَيُونِيَّة أَيُونِي تَسَاهُمِيَّة تَسَاهُمِي مُصَوِّر مُصَوَّرَة عَرْض طُول مِيزَان مَلْيَان لَحَالُه لَحَالْهَا لَحَالْهُم لَلْحِين لَتَحْت لَفُوق وَيَّا مَعَاه مَعَاك مَعَاهَا اِثْنَيْن ثَلَاثَة ثْلَاثَة سِتَّة سَبْعَة عَشَرَة بَاللُّون مْكَوَّن مُكَوَّن غَلَط صَحّ سَهْل صَعْب جَوَاب سُؤَال أَزْوَاج زَوْج".split(" ").map(t=>[[...t].filter(e=>e<"ً"||e>"ْ").join(""),t]));Object.assign(Ut,{مية:"mijja",ميتين:"miteːn",ثلاثمية:"θalaːθmijja",أربعمية:"ʔarbaʕmijja",خمسمية:"xamsmijja",ستمية:"sittmijja",سبعمية:"sabʕmijja",ثمانمية:"θamaːnmijja",تسعمية:"tisʕmijja",اثنين:"iθneːn",عشرين:"ʕiʃriːn",ألفين:"ʔalfeːn",بعده:"baʕdah",عنده:"ʕindah",عندها:"ʕindaha",معه:"maʕah",منه:"minnah",مني:"minni",منك:"minnak",نحط:"nħutˤtˤ",نطلع:"nitˤlaʕ",اثنينهم:"iθneːnhum",أشوفك:"ʔaʃuːfak",بشرح:"baʃraħ",باشرح:"baʃraħ",مهلك:"mahlak",تخيل:"taxajjal"});const dn=t=>{const e=at.get(t);if(e)return e;if(t.length<4)return null;const n=/^([وف]?)([بلك]?)(ال)?(.+)$/.exec(t);if(!n)return null;for(const[a,s,i,f]of[[n[1],n[2],n[3],n[4]],[n[1],"",n[3],(n[2]||"")+(n[3],"")+n[4]]]){const g=at.get(f);if(g&&(a||s||i)&&a+(s||"")+(i||"")+f===t)return(a?a+"َ":"")+(s?s+(s==="ك"?"َ":"ِ"):"")+(i||"")+g}const l=/^([وف]?)لل(.+)$/.exec(t);return l&&at.get(l[2])?(l[1]?l[1]+"َ":"")+"لِل"+at.get(l[2]):null},pn=t=>t.match(/dʒ|sˤ|dˤ|tˤ|ðˤ|lˤ|eː|oː|aː|iː|uː|ɑː|[abdfhijklmnqrstuwxzɡʔʕħθðʃɣɑeo]/g),Ot={و:"w",ف:"f",ب:"b",ل:"l",ك:"k"},it=(t,e)=>Object.prototype.hasOwnProperty.call(t,e)?t[e]:void 0;function Bt(t,e){const n=a=>{const s=it(Ut,a);if(!s)return null;let i=pn(s);return a.startsWith("ال")&&i[0]==="a"&&(i=e?["ʔ",...i]:i.slice(1)),i},l=n(t);if(l)return l;if(t.length>2&&Ot[t[0]]){let a=n(t.slice(1));if(a)return a[0]==="ʔ"&&"اأإ".includes(t[1])&&(a=a.slice(1)),[Ot[t[0]],..."aiu".includes(a[0])?[]:["وف".includes(t[0])?"a":"i"],...a]}return null}const C=t=>[...t].filter(e=>!Rt.has(e)).join(""),mn=t=>{const e=[];for(const n of t)Rt.has(n)&&e.length?e.at(-1)[1].add(n):(n>="ء"&&n<="ي"||n==="ٱ")&&e.push([n,new Set]);return e},F=(t,e)=>{for(const n of t)if(n in e)return n;return null},gt=(t,e)=>{for(const n in e)t.delete(n)};function An(t,e,n){const l=C(t),a=Bt(l,e);if(a)return[a.map(r=>[r,0]),!1];const s=it(hn,l);if(s){let r=s.match(/dʒ|sˤ|dˤ|tˤ|ðˤ|lˤ|[a-zʔʕħθðʃɣχ]ː?/g);return l.startsWith("ال")&&!e&&(r=r.slice(2)),!n&&"aiu".includes(s.at(-1))&&r.length>1?[r.map((m,H)=>[m,H===r.length-1?1:0]),l.startsWith("ال")]:[r.map(m=>[m,0]),l.startsWith("ال")]}const i=mn(t);if(!i.length)return[[],!1];const f=i.at(-1);if(i.length>2&&f[0]==="ك"&&(f[1].has(x)||f[1].has(Z))&&!"اويى".includes(i.at(-2)[0])){const r=x,m=i.at(-2)[1];gt(m,P),gt(m,J),m.delete(G),m.add(r),f[1].delete(x),f[1].delete(Z),f[1].add(G)}i.length>4&&["ها","هم","كم","نا","هن"].includes(i.at(-2)[0]+f[0])&&!"اويى".includes(i.at(-3)[0])&&F(i.at(-3)[1],P)&&!i.at(-3)[1].has(G)&&(gt(i.at(-3)[1],P),i.at(-3)[1].add(G));let g=!1;{const r="اى".includes(i.at(-1)[0])&&i.length>1?i.length-2:i.length-1;i[r][1].has(q)&&i[r][0]!=="ة"&&(i[r][1].delete(q),i[r][1].add(G),g=!0,r===i.length-2&&i.pop())}const d=!Dt.has(l)&&!("وفبل".includes(l[0])&&Dt.has(l.slice(1))),u=[];let E=!1,h=0,b=!1;const k=[],p=i.length;p>2&&"وفبك".includes(i[0][0])&&i[1][0]==="ا"&&i[2][0]==="ل"&&(k.push(i[0]),h=1),h===0&&p>2&&i[0][0]==="ل"&&i[1][0]==="ل"&&!i[0][1].has(G)&&(u.push(["l",0],["i",0]),h=1,b=!0);for(const[r,m]of k){const H=F(m,P)||(r==="ب"?Z:x);u.push([Lt[r],0],[P[H],0])}if(!b&&h<p-1&&"اٱ".includes(i[h][0])&&i[h+1][0]==="ل"){const r=h+2<p?i[h+2][0]:"";k.length||(E=!0,e&&u.push(["ʔ",0],["a",0])),h++,jt.has(r)?(h++,i[h][0]!=="ل"&&i[h][1].add(B)):(u.push(["l",0]),h++)}else if(b){h=1;const r=p>2?i[2][0]:"";jt.has(r)&&r!=="ل"?(h=2,i[2][1].add(B)):(u.push(["l",0]),h=2)}else if(h===0&&"اٱ".includes(i[0][0])){E=!0;const r=P[F(i[0][1],P)||Z];e&&u.push(["ʔ",0],[r,0]),h=1}for(;h<p;){const[r,m]=i[h];let H=m;const j=h===p-1,L=i[h+1],w=u.length?u.at(-1)[0]:"";if(r==="ا"){w==="a"||w==="ɑ"?u[u.length-1]=["aː",0]:h===p-1&&p>1&&i[h-1]?.[0]==="و"||h&&i[h-1][1].has(q)||u.push(["aː",0]),h++;continue}if(r==="آ"){u.push(["ʔ",0],["aː",0]),h++;continue}if(r==="ى"){w==="a"||w==="ɑ"||!w?u.length?u[u.length-1]=["aː",0]:u.push(["aː",0]):w==="i"?u[u.length-1]=["iː",0]:u.push(["aː",0]),h++;continue}if((r==="و"||r==="ي")&&!F(H,P)&&!F(H,J)&&!H.has(B)){const R=r==="و"?["u","uː"]:["i","iː"];if(w===R[0]){u[u.length-1]=[R[1],0],h++;continue}if((w==="a"||w==="ɑ")&&H.has(G)){u[u.length-1]=[r==="ي"?"eː":"oː",0],h++;continue}if((!w||st.has(w))&&!H.has(G)&&!H.size&&!st.has(w)){u.push([R[1],0]),h++;continue}}let v;if(r==="ة"){h++;continue}else r==="ق"&&d?v="ɡ":v=Lt[r];if(!v){h++;continue}u.push([v,0]),(r==="أ"||r==="إ")&&!F(H,P)&&!F(H,J)&&!H.has(G)&&L&&!"اوي".includes(L[0])&&(H=new Set([...H,r==="إ"?Z:x])),H.has(B)&&u.push([v,0]),H.has(vt)&&u.push(["aː",0]);const Y=F(H,J),y=F(H,P);Y?J[Y]==="a"&&u.push(["aː",0]):y&&!j&&u.push([P[y],0]),h++}return g&&u.push(["a",0],["n",0]),[u,E]}const gn=t=>{const e=[...t];return e.forEach((n,l)=>{if(n!=="a"&&n!=="aː")return;const a=l?e[l-1]:"",s=e[l+1]||"";(zt.has(a)||cn.has(a)||zt.has(s))&&(e[l]=n==="a"?"ɑ":"ɑː")}),e};function Hn(t){const e=t.map((l,a)=>st.has(l)?a:-1).filter(l=>l>=0);if(!e.length)return-1;const n=e.map((l,a)=>{const s=Math.max(0,a+1<e.length?e[a+1]-l-2:t.length-l-1),i=Mt.has(t[l]);return[l,!i&&!s?1:(i?1:0)+s===1?2:3]});return n.length===1?n[0][0]:n.at(-1)[1]===3?n.at(-1)[0]:n.at(-2)[1]>=2||n.length===2?n.at(-2)[0]:n.at(-3)[0]}function Kt(t){const e=t.split(/\s+/).filter(Boolean),n=e.map((l,a)=>An(l,a===0,a===e.length-1));for(let l=1;l<n.length;l++)if(n[l][1]&&n[l-1][0].length){const a=n[l-1][0],s=a.at(-1)[0];if(Mt.has(s))a[a.length-1]=[{aː:"a",iː:"i",uː:"u",ɑː:"ɑ"}[s]||s,0];else if(st.has(s))a.at(-1)[1]&&(a[a.length-1]=[s,0]);else{const i=C(e[l-1]);a.push([["هم","أنتم","لكم","عليهم","بكم","منهم"].includes(i)?"u":i==="من"?"a":"i",0])}}for(let l=1;l<e.length;l++)C(e[l])==="الله"&&n[l-1][0].at(-1)?.[0]==="i"&&(n[l][0]=n[l][0].map(([a,s])=>[a==="lˤ"?"l":a,s]));return n.map(([l])=>l).filter(l=>l.length).map(l=>{const a=gn(l.map(i=>i[0])),s=Hn(a);return a.map((i,f)=>[i,f===s?1:0])})}const bn={"'":"ء","|":"آ",">":"أ","&":"ؤ","<":"إ","}":"ئ",A:"ا",b:"ب",p:"ة",t:"ت",v:"ث",j:"ج",H:"ح",x:"خ",d:"د","*":"ذ",r:"ر",z:"ز",s:"س",$:"ش",S:"ص",D:"ض",T:"ط",Z:"ظ",E:"ع",g:"غ",f:"ف",q:"ق",k:"ك",l:"ل",m:"م",n:"ن",h:"ه",w:"و",Y:"ى",y:"ي"," ":" "},wn=["<PAD>","<BOS>","<EOS>"," ","$","&","'","*","<",">","A","D","E","H","S","T","Y","Z","b","d","f","g","h","j","k","l","m","n","p","q","r","s","t","v","w","x","y","z","|","}"],En=new Map(wn.slice(3).map((t,e)=>[bn[t],e+3])),In=["","","","",B+tt,B+nt,B+x,B+q,B+Z,B+et,q,et,nt,x,Z,G,tt,B],Ht=t=>t.replace(/[\u064b-\u0652\u0640\u0670]/g,"").replace(/ٱ/g,"ا").replace(/[^\u0621-\u063A\u0641-\u064A ]/g," ").split(/\s+/).filter(Boolean).join(" ");let lt,Gt,Pt;const X=new Map;async function xt(t){const e=[...new Set(t)].filter(n=>!X.has(n)&&Ht(n));if(e.length){const n=e.map(Ht),l=Math.max(...n.map(p=>p.length))+2,a=n.length,s=new BigInt64Array(a*l),i=n.map(p=>p.length+2);n.forEach((p,r)=>{s[r*l]=1n,[...p].forEach((m,H)=>s[r*l+H+1]=BigInt(En.get(m)||3)),s[r*l+p.length+1]=2n});const f=(p,r)=>{const m=r.reduce((j,L)=>j*L,1),H=new Uint8Array(m);return p(H),new lt.Tensor("bool",H,r)},g=new lt.Tensor("int64",s,[a,l]),d=await Gt.run({src:g,src_mask:f(p=>{for(let r=0;r<a;r++)for(let m=0;m<l;m++)for(let H=0;H<l;H++)p[(r*l+m)*l+H]=m<i[r]&&H<i[r]?1:0},[a,1,l,l])}),u=Object.values(d)[0],E=Array.from({length:a},()=>[1]),h=l-1;E.forEach((p,r)=>{for(let m=1;m<l;m++)p.push(s[r*l+m]===3n?3:13)});const b=f(p=>{for(let r=0;r<a;r++)for(let m=0;m<h;m++)for(let H=0;H<i[r];H++)p[(r*h+m)*l+H]=1},[a,1,h,l]),k=f(p=>{for(let r=0;r<a;r++)for(let m=0;m<h;m++)for(let H=0;H<=m;H++)p[(r*h+m)*h+H]=1},[a,1,h,h]);for(let p=0;p<l;p++){const r=new BigInt64Array(a*h);E.forEach((w,v)=>{for(let Y=0;Y<h;Y++)r[v*h+Y]=BigInt(w[Y])});const m=Object.values(await Pt.run({trg:new lt.Tensor("int64",r,[a,h]),enc_src:u,trg_mask:k,src_trg_mask:b}))[0],H=m.dims[2],j=m.data;let L=!1;for(let w=0;w<a;w++)for(let v=0;v<i[w]-2;v++){const Y=(w*h+v)*H;let y=1;for(let R=3;R<H;R++)(y<3||j[Y+R]>j[Y+y])&&(y=R);s[w*l+v+1]===3n&&(y=3),E[w][v+1]!==y&&(E[w][v+1]=y,L=!0)}if(!L)break}e.forEach((p,r)=>{X.size>600&&X.clear(),X.set(p,[...n[r]].map((m,H)=>m+(In[E[r][H+1]]||"")).join(""))})}return t.map(n=>kn(n,X.get(n)||""))}const kn=(t,e)=>{const n=t.replace(/ـ/g,"").split(/\s+/).filter(a=>Ht(a)),l=e.split(" ");return n.length!==l.length?e:l.map((a,s)=>!/[\u064b-\u0652]/.test(n[s])&&!Bt(C(a),!0)&&dn(C(a))||(/[\u064b-\u0652]/.test(n[s])&&n[s].match(/[\u064b-\u0652]/g).length>=C(n[s]).length/3&&C(a)===C(n[s])?n[s]:a)).join(" ")},K=O("ə ɐ ɚ ᵻ ɪ i iː ɛ æ ʌ ɑː ɔ ɔː ʊ uː ɜː eɪ aɪ ɔɪ oʊ aʊ iə oː ɑːɹ ɔːɹ oːɹ ɪɹ ɛɹ ʊɹ aɪɚ aɪə əl n̩"),ot=O("AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW"),Wn={B:"b",CH:"tʃ",D:"d",DH:"ð",F:"f",G:"ɡ",HH:"h",JH:"dʒ",K:"k",L:"l",M:"m",N:"n",NG:"ŋ",P:"p",R:"ɹ",S:"s",SH:"ʃ",T:"t",TH:"θ",V:"v",W:"w",Y:"j",Z:"z",ZH:"ʒ"},yn={AA:"ɑː",AE:"æ",AH:"ʌ",AO:"ɔː",AW:"aʊ",AY:"aɪ",EH:"ɛ",ER:"ɜː",EY:"eɪ",IH:"ɪ",IY:"iː",OW:"oʊ",OY:"ɔɪ",UH:"ʊ",UW:"uː"},Sn=O("S Z SH ZH CH JH"),_=t=>t.trim().split(/\s+/).map(e=>{const n=e[0]==="ˈ"?1:e[0]==="ˌ"?2:0;return[n?e.slice(1):e,n]}),Zt=t=>t.replace(/[012]$/,"");let Ft,Q,rt,ut=new Map,ft=new Map,_t=new Map;function $t(t,e){e=e.map(Zt);const n=t.length,l=e.length;if(!l||n>4*l)return null;const a=-1e18,s=Array.from({length:l+1},()=>Array(n+1).fill(a)),i=Array.from({length:l+1},()=>Array(n+1).fill(0));s[0][0]=0;for(let d=1;d<=l;d++){const u=Ft[e[d-1]]||{};for(let E=0;E<=n;E++)for(let h=0;h<=Math.min(4,E);h++)if(s[d-1][E-h]>a){const b=t.slice(E-h,E),k=s[d-1][E-h]+(it(u,b)??-14-2*Math.abs(h-1));k>s[d][E]&&(s[d][E]=k,i[d][E]=h)}}if(s[l][n]<=a)return null;const f=[];let g=n;for(let d=l;d>0;d--){const u=i[d][g];f.unshift(t.slice(g-u,g)),g-=u}return f}function Ct(t,e,n){const l=e.map(Zt),a=e.map(o=>/[012]$/.test(o)?+o.at(-1):null),s=!!n,i=n||e.map(()=>""),f=[];let g=0;for(const o of i)f.push(g),g+=o.length;const d=l.length,u=o=>o>=0&&o<d?l[o]:null,E=o=>o>=0&&o<d&&ot.has(l[o]),h=o=>E(o)&&!a[o],b=o=>[...i[o]].filter(c=>"aeiouy".includes(c)).join(""),k=o=>s?t.slice(0,f[o]):"",p=o=>s?t.slice(f[o]+i[o].length):"",r=(o,...c)=>l.slice(o+1).join(" ")===c.join(" "),m=o=>!l.slice(0,o).some(c=>ot.has(c)),H=o=>{for(let c=o+1;c<d;c++)if(ot.has(l[c]))return a[c];return null},j=o=>s&&m(o)&&b(o)==="e"&&/^(be|de|re|pre)/.test(t)&&["b","d","r","pr"].includes(k(o)),L=o=>!!o&&"aeiouy".includes(o),w=(o,c)=>{if(!s)return"ɔː";const I=b(o);if(["oa","oo","ou"].includes(I))return"oː";if(I!=="o")return"ɔː";const z=i[o],M=z.slice(z.indexOf("o")+1)+p(o),D=M.slice(1);return c?D.startsWith("r")?"ɔː":/^(y|ies|ied|a|as|ah|er|ers)$|^(ia|io|iu|ing|age)/.test(D)?"oː":"ɔː":D.startsWith("e")||k(o).endsWith("p")&&D.startsWith("t")||/forc|ford|sword|worn|torn|sworn|borne|shorn|pork|divorc/.test(t)?"oː":"ɔː"},v=o=>{const c=u(o+1),I=u(o+2);return c==="F"&&I==="AH"&&u(o+3)==="L"?"i":c==="T"&&I==="IY"||c==="B"&&(I==="AH"||I==="L")||c==="F"&&I==="AY"||c==="T"&&r(o,"T")&&["R","ER"].includes(u(o-1))&&t.endsWith("ite")?"ᵻ":"ɪ"},Y=o=>{const c=u(o+1),I=u(o-1);return c==="T"&&(r(o,"T")||r(o,"T","S"))?I==="L"?"ə":I==="R"?"ᵻ":"ɪ":c==="S"&&(r(o,"S","T")||r(o,"S","T","L","IY"))||c==="JH"?"ɪ":c==="K"&&u(o+2)==="T"?"ɛ":c==="D"&&r(o,"D")?"ɪ":"ə"},y=o=>{if(o+1>=d||s&&!(i[o]+i[o+1]).includes("e"))return!1;const c=u(o+1),I=u(o-1);return c==="D"&&(I==="T"||I==="D")&&(r(o,"D")||r(o,"D","L","IY"))?!0:c==="Z"&&Sn.has(I)&&r(o,"Z")},R=o=>{if(!s||!m(o)||!H(o))return null;const c=t;return o===0&&c[0]==="e"?c.startsWith("ex")||"nms".includes(c[1]||"-")&&c[2]&&!L(c[2])&&c[2]!==c[1]?"ɛ":"ɪ":j(o)?c.startsWith("pre")||c.startsWith("be")&&"cg".includes(c[2]||"-")?"ɪ":"ᵻ":b(o)==="i"&&c.startsWith("di")&&c.length>3&&!L(c[2])&&c[2]!=="s"&&L(c[3])?"ᵻ":null},T=o=>{const c=l[o],I=b(o),z=u(o+1),M=u(o-1);if(c==="IH"&&z==="NG")return"ɪ";if(y(o))return"ᵻ";if(c==="AH"){if(M==="Y"&&(i[o-1]+i[o]).includes("u"))return"ʊ";if(o===0&&t[0]==="a")return"ɐ";if(o===0&&z==="N"&&t.startsWith("un"))return"ʌ";if(I==="a"&&["dis","mis","un","in","re","non","over","pre"].includes(k(o))&&i[o][0]==="a")return"ɐ"}const D=R(o);return D||(I==="e"&&(z==="K"||z==="G")&&i[o+1][0]==="x"&&H(o)?"ɛ":["i","ai","ui","y"].includes(I)?v(o):I==="e"?Y(o):I==="a"?z==="JH"||z==="N"&&u(o+2)==="JH"||z==="S"&&r(o,"S")&&t.endsWith("ace")||c==="IH"&&!(z==="T"&&r(o,"T"))?"ɪ":"ə":c==="AH"&&z==="M"&&r(o,"M")&&t.endsWith("ome")?"ʌ":c==="IH"&&!["o","u","ou"].includes(I)?"ɪ":"ə")},U=o=>{const c=u(o+1);return c===null||r(o,"Z")||r(o,"D")?["i",0]:E(o+1)?[c==="IH"&&u(o+2)==="NG"?"i":"ɪ",0]:j(o)?H(o)===1?["ᵻ",0]:["iː",2]:["ɪ",0]},S=[],N=(o,c)=>S.push([o,c||0]);let A=0;for(;A<d;){const o=l[A],c=a[A]||0,I=u(A+1);if(!ot.has(o)){if(o==="Y"&&I==="AH"&&h(A+1)&&["N","L"].includes(u(A-1))&&u(A+2)!=="L"&&(!s||(i[A]+i[A+1]).includes("i"))){N("iə"),A+=2;continue}N(Wn[o]),A++;continue}const z=E(A+2);if(o==="ER")N(c?"ɜː":"ɚ",c),I==="R"&&A++,E(A+1)&&N("ɹ");else if(I==="R"&&o==="AW")N("aʊ",c),N("ɚ"),z&&N("ɹ"),A++;else if(I==="R"&&["AA","AO","IH","IY","EH","UH","UW","AY"].includes(o)){let M,D;if(o==="AA")M="ɑː",D="ɑːɹ";else if(o==="AO")M=w(A,z),D=M+"ɹ";else if(o==="IH"||o==="IY")M=c&&["e","eo"].includes(b(A))?"iə":"ɪ",D="ɪɹ";else if(o==="EH"){const $n=(i[A+1]+p(A+1)).startsWith("rr")||i[A].endsWith("r")&&i[A+1].startsWith("r");M=b(A)==="a"&&$n?"æ":"ɛ",D="ɛɹ"}else o[0]==="U"?M=D="ʊɹ":(M=!s||["ing","ings","ingly","able","y","er","ers","est"].includes(p(A+1))?"aɪɚ":"aɪ",D="aɪɚ");z?(N(M,c),N("ɹ")):N(D,c),A++}else if(o==="AY"&&I==="ER"&&h(A+1)&&i[A+1]==="er"&&i[A]!=="i")N("aɪ",c);else if(o==="AY"&&I==="ER"&&h(A+1))N("aɪɚ",c),A++,E(A+1)&&N("ɹ");else if(o==="AY"&&I==="AH"&&h(A+1))N("aɪə",c),A++;else if(o==="IY"&&I==="AH"&&h(A+1)&&!j(A)){const M=u(A+2);c!==1&&(["L","D","T"].includes(M)||M==="N"&&u(A+3)==="S")?N("ɪ"):(N("iə",c),A++)}else!c&&o==="AH"&&I==="N"&&u(A-1)==="T"&&u(A+2)!=="T"&&S.length>=2&&S.at(-1)[0]==="t"&&K.has(S.at(-2)[0])&&S.at(-2)[1]?(S.at(-1)[0]="ʔ",N("n̩"),A++):!c&&o==="AH"&&I==="W"&&u(A+2)==="AH"&&h(A+2)&&(i[A]+i[A+1]).includes("u")?(N("uː"),A++):!c&&o==="AH"&&I==="L"&&A>0&&!(E(A+2)&&a[A+2])?b(A)==="i"&&E(A+2)?N("ɪ"):u(A-1)==="Y"&&(i[A-1]+i[A]).includes("u")?N("ʊ"):(N("əl"),A++):!c&&(o==="AH"||o==="IH")?N(T(A)):o==="IY"&&(!c||c===2&&I===null)?N(...U(A)):!c&&o==="AE"&&A===0&&/^(ad|acc)/.test(t)&&(I==="D"||I==="K")?N("ɐ"):(o==="AA"||o==="AO")&&b(A)==="a"&&/(w|qu)$/.test(k(A))&&I==="N"||o==="AO"&&b(A)==="o"?N("ɔ",c):N(yn[o],c);A++}for(let o=1;o<S.length-1;o++){if(S[o][0]!=="t")continue;const c=S[o-1][0],[I,z]=S[o+1];if(!K.has(c)&&c!=="ɹ"||c==="n̩"||c==="əl"||!K.has(I)||I==="n̩")continue;const M=I==="oʊ"&&(o+2===S.length||o+3===S.length&&S[o+2][0]==="z");z&&!M||(I==="ə"||I==="ɚ")&&o+2<S.length&&S[o+2][0]==="n"||(S[o][0]="ɾ")}for(let o=0;o<S.length-1;o++)S[o][0]==="n"&&(S[o+1][0]==="k"||S[o+1][0]==="ɡ")&&(S[o][0]="ŋ");return qt(S)}const qt=t=>{const e=t.map(a=>[...a]),n=e.map((a,s)=>K.has(a[0])?s:-1).filter(a=>a>=0),l=n.filter(a=>e[a][1]===1);for(const a of l.slice(0,-1))e[a][1]=2;return n.forEach((a,s)=>{e[a][1]===2&&[n[s-1],n[s+1]].some(i=>i!==void 0&&e[i][1]===1)&&(e[a][1]=0)}),e},bt=t=>{const e=t.map(l=>l[1]);if(e.includes(1))return t;const n=e.includes(2)?e.lastIndexOf(2):t.findIndex(l=>K.has(l[0]));return t.map((l,a)=>[l[0],a===n?1:l[1]])},ct={ɑːɹ:"ɑː",ɔːɹ:"ɔː",oːɹ:"oː",ɪɹ:"ɪ",ɛɹ:"ɛ"},Yn=O("ɚ ɜː aɪɚ ʊɹ"),Tn=O("s z ʃ ʒ tʃ dʒ"),Vt=O("p t k f θ ʔ"),wt="bcdfghjklmnpqrstvwxz",W=(...t)=>t.map(e=>[e,0]),$=(t,e)=>{const n=t.map(f=>[...f]);if(!n.length||!e.length)return[...n,...e];const[l,a]=n.at(-1),[s,i]=e[0];return K.has(s)?ct[l]?n.splice(-1,1,[ct[l],a],["ɹ",0]):Yn.has(l)?n.push(["ɹ",0]):l==="t"&&n.length>1&&(K.has(n.at(-2)[0])||n.at(-2)[0]==="ɹ")&&!i&&!(s==="ə"&&e[1]?.[0]==="n")?n[n.length-1]=["ɾ",0]:l==="i"&&(n[n.length-1]=[s!=="ɪ"?"ɪ":"i",a]):l==="i"&&"nlfm".includes(s)?n[n.length-1]=["ɪ",a]:l==="n"&&(s==="k"||s==="ɡ")&&(n[n.length-1]=["ŋ",0]),[...n,...e]},V=t=>$(t,Tn.has(t.at(-1)[0])?W("ᵻ","z"):Vt.has(t.at(-1)[0])?W("s"):W("z")),Jt=t=>{const e=t.at(-1)[0];return"tdɾ".includes(e)?$(t,W("ᵻ","d")):$(t,Vt.has(e)||["s","ʃ","tʃ"].includes(e)?W("t"):W("d"))},Xt=t=>$(t,["əl","l"].includes(t.at(-1)[0])?W("i"):W("l","i")),Nn=[["fully",W("f","əl","i")],["lessly",W("l","ə","s","l","i")],["ness",W("n","ə","s")],["less",W("l","ə","s")],["ments",W("m","ə","n","t","s")],["ment",W("m","ə","n","t")],["ful",W("f","əl")],["ship",[["ʃ",0],["ɪ",2],["p",0]]],["hood",[["h",0],["ʊ",2],["d",0]]],["like",[["l",0],["aɪ",2],["k",0]]],["dom",W("d","ə","m")],["ish",W("ɪ","ʃ")],["able",W("ə","b","əl")],["ism",W("ɪ","z","ə","m")],["ist",W("ɪ","s","t")],["wards",W("w","ɚ","d","z")],["ward",W("w","ɚ","d")],["age",W("ɪ","dʒ")],["ers",W("ɚ","z")],["er",W("ɚ")],["est",W("ɪ","s","t")],["y",W("i")]],vn=[["ʌ",2],["n",0]],Rn=[["under",0,[["ʌ",2],["n",0],["d",0],["ɚ",0]]],["over",0,[["oʊ",2],["v",0],["ɚ",0]]],["anti",0,[["æ",2],["n",0],["t",0],["i",0]]],["semi",0,[["s",0],["ɛ",2],["m",0],["i",0]]],["non",0,[["n",0],["ɑː",2],["n",0]]],["out",0,[["aʊ",2],["t",0]]],["dis",W("d","ɪ","s"),[["d",0],["ɪ",2],["s",0]]],["mis",W("m","ɪ","s"),[["m",0],["ɪ",2],["s",0]]],["un",W("ʌ","n"),vn],["in",W("ɪ","n"),[["ɪ",2],["n",0]]],["re",W("ɹ","ᵻ"),[["ɹ",0],["iː",2]]],["pre",0,[["p",0],["ɹ",0],["iː",2]]]],Ln=[["isation","ization"],["ising","izing"],["ised","ized"],["ises","izes"],["ise","ize"],["yse","yze"],["our","or"],["tre","ter"],["bre","ber"],["ence","ense"],["ogue","og"],["mme","m"],["lled","led"],["lling","ling"],["ller","ler"],["oul","ol"],["ae","e"],["enqui","inqui"]],Et=t=>{if(it(an,t))return _(an[t]);const e=ft.get(t);if(e){const l=e.split(" ");return l.every(a=>/^[A-Z]{1,2}[012]?$/.test(a))?Ct(t,l,$t(t,l)):_(e)}const n=rt.get(t);return n?_(n):null},jn=t=>rt.has(t)||ut.has(t)||ft.has(t),Qt=t=>t.length<3||!["s","es","ed","ing"].some(e=>rt.has(t+e))?null:Et(t),It=t=>{const e=[t],n=t.at(-1);return t.length>2&&n===t.at(-2)&&wt.includes(n)&&e.push(t.slice(0,-1)),t&&(wt+"u").includes(n)&&(/(?:^|[^aeiou])[aeiou](?:[bcdfgklmnprstvz]|th)$/.test(t)?e.unshift(t+"e"):e.push(t+"e")),t.endsWith("i")&&t.length>2&&e.push(t.slice(0,-1)+"y"),e};function kt(t,e=0){const n=i=>i.length<2?null:Et(i)||(e<2?kt(i,e+1):null),l=(i,f)=>{for(const g of i){const d=n(g);if(d){const u=f(d);if(u)return u}}return null},a=t.length;let s;if(t.endsWith("'s"))return l([t.slice(0,-2)],V);if(t.endsWith("s'"))return l([t.slice(0,-1)],i=>i);if(t.endsWith("ies")&&a>4&&(s=l([t.slice(0,-3)+"y"],V))||t.endsWith("ves")&&a>4&&(s=l([t.slice(0,-3)+"f",t.slice(0,-3)+"fe"],i=>i.at(-1)[0]==="f"?$([...i.slice(0,-1),["v",0]],W("z")):null))||t.endsWith("es")&&a>3&&"sxzh".includes(t.at(-3))&&(s=l([t.slice(0,-2)],V))||t.endsWith("s")&&!/(ss|us|is)$/.test(t)&&a>3&&(s=l([t.slice(0,-1)],V))||t.endsWith("ied")&&a>4&&(s=l([t.slice(0,-3)+"y"],Jt))||t.endsWith("ed")&&a>3&&(s=l(It(t.slice(0,-2)),Jt))||t.endsWith("ing")&&a>4&&(s=l(It(t.slice(0,-3)),i=>$(i,W("ɪ","ŋ"))))||t.endsWith("ily")&&a>4&&(s=l([t.slice(0,-3)+"y"],Xt))||t.endsWith("ly")&&a>3&&(s=l(/(bly|ply)$/.test(t)?[t.slice(0,-2),t.slice(0,-2)+"le",t.slice(0,-1)+"e"]:[t.slice(0,-2)],Xt)))return s;for(const[i,f]of Nn)if(t.endsWith(i)&&a-i.length>2){const g=t.slice(0,-i.length);if(i==="y"&&!wt.includes(g.at(-1)))continue;if(s=l(K.has(f[0][0])?It(g):g.endsWith("i")?[g.slice(0,-1)+"y",g]:[g],d=>$(d,f)))return s}for(const[i,f,g]of Rn)if(t.startsWith(i)&&a-i.length>2){const d=n(t.slice(i.length));if(d){const u=d.find(E=>K.has(E[0]));return $(f&&u&&u[1]===1?f:g,d)}}for(const[i,f]of Ln)if(t.includes(i)){const g=n(t.replace(i,f));if(g)return g}if(!e){let i=null;for(let f=4;f<a-3;f++){const g=Qt(t.slice(0,f)),d=Qt(t.slice(f));if(g&&d){const u=Math.min(f,a-f);(!i||u>i[0])&&(i=[u,g,d])}}if(i)return $(i[1],i[2].map(([f,g])=>[f,g===1?2:g]))}return null}const Wt=(t,e,n,l,a,s)=>{const i=new Float32Array(e*a);for(let f=0;f<e;f++)for(let g=0;g<a;g++){let d=s?s[g]:0;for(let u=0;u<n;u++)d+=t[f*n+u]*l[g*n+u];i[f*a+g]=d}return i},tn=t=>1/(1+Math.exp(-t));function nn(t){const e=Q.s,n=Q.w,l=e.slots,a=n.embed__weight,s=a.shape[1],i=t.length*l;let f=new Float32Array(i*s);[...t].forEach((b,k)=>{const p=e.letters.indexOf(b)+1;for(let r=0;r<l;r++)for(let m=0;m<s;m++)f[(k*l+r)*s+m]=a.data[p*s+m]+n.slot.data[r*s+m]});for(let b=0;b<e.convs;b++){const k=n[`norms__${b}__weight`].data,p=n[`norms__${b}__bias`].data,r=new Float32Array(i*s);for(let Y=0;Y<i;Y++){let y=0,R=0;for(let T=0;T<s;T++)y+=f[Y*s+T];y/=s;for(let T=0;T<s;T++)R+=(f[Y*s+T]-y)**2;R=Math.sqrt(R/s+1e-5);for(let T=0;T<s;T++)r[Y*s+T]=(f[Y*s+T]-y)/R*k[T]+p[T]}const m=n[`convs__${b}__weight`],H=n[`convs__${b}__bias`].data,[j,L,w]=m.shape,v=w>>1;for(let Y=0;Y<i;Y++)for(let y=0;y<j;y++){let R=H[y];for(let T=0;T<w;T++){const U=Y+T-v;if(!(U<0||U>=i))for(let S=0;S<L;S++)R+=r[U*s+S]*m.data[(y*L+S)*w+T]}R>0&&(f[Y*s+y]+=R)}}let g=s;for(let b=0;b<e.layers;b++){const k=["","_reverse"].map((m,H)=>{const j=n[`gru__weight_ih_l${b}${m}`],L=n[`gru__weight_hh_l${b}${m}`],w=L.shape[1],v=Wt(f,i,g,j.data,3*w,n[`gru__bias_ih_l${b}${m}`].data),Y=n[`gru__bias_hh_l${b}${m}`].data;let y=new Float32Array(w);const R=new Float32Array(i*w);for(let T=0;T<i;T++){const U=H?i-1-T:T,S=Wt(y,1,w,L.data,3*w,Y),N=new Float32Array(w);for(let A=0;A<w;A++){const o=tn(v[U*3*w+A]+S[A]),c=tn(v[U*3*w+w+A]+S[w+A]),I=Math.tanh(v[U*3*w+2*w+A]+o*S[2*w+A]);N[A]=(1-c)*I+c*y[A]}y=N,R.set(y,U*w)}return[R,w]}),p=k[0][1],r=new Float32Array(i*2*p);for(let m=0;m<i;m++)r.set(k[0][0].subarray(m*p,m*p+p),m*2*p),r.set(k[1][0].subarray(m*p,m*p+p),m*2*p+p);f=r,g=2*p}const d=n.out__weight.shape[0],u=Wt(f,i,g,n.out__weight.data,d,n.out__bias.data),E=[];let h=0;for(let b=0;b<i;b++){let k=0;for(let p=1;p<d;p++)u[b*d+p]>u[b*d+k]&&(k=p);k!==h&&k&&E.push(e.symbols[k-1]),h=k}return E}const en={a:"ˈeɪ",b:"b ˈiː",c:"s ˈiː",d:"d ˈiː",e:"ˈiː",f:"ˈɛ f",g:"dʒ ˈiː",h:"ˈeɪ tʃ",i:"ˈaɪ",j:"dʒ ˈeɪ",k:"k ˈeɪ",l:"ˈɛ l",m:"ˈɛ m",n:"ˈɛ n",o:"ˈoʊ",p:"p ˈiː",q:"k j ˈuː",r:"ˈɑːɹ",s:"ˈɛ s",t:"t ˈiː",u:"j ˈuː",v:"v ˈiː",w:"d ˈʌ b əl j uː",x:"ˈɛ k s",y:"w ˈaɪ",z:"z ˈiː"},yt=t=>{const e=[...t.toLowerCase()].filter(n=>en[n]);return e.flatMap((n,l)=>_(en[n]).map(([a,s])=>[a,s&&l<e.length-1?2:s]))},St=new Map,sn=t=>{const e=t.normalize("NFKD").replace(/[^a-z']/g,"").replace(/^'+|'+$/g,"");if(!e)return[];const n=nn(e);return n.forEach((l,a)=>{l==="R"&&![a-1,a+1].some(s=>/[012]$/.test(n[s]||""))&&(n[a]="ER0")}),n.some(l=>/[012]$/.test(l))?bt(Ct(e,n,$t(e,n))):yt(t)},an={covalent:"k oʊ v ˈeɪ l ə n t",ribosome:"ɹ ˈaɪ b ə s ˌoʊ m",ribosomes:"ɹ ˈaɪ b ə s ˌoʊ m z",ribosomal:"ɹ ˌaɪ b ə s ˈoʊ m əl",lysosome:"l ˈaɪ s ə s ˌoʊ m",aureus:"ˈɔː ɹ iə s",pneumoniae:"n uː m ˈoʊ n i ˌiː",pyogenes:"p aɪ ˈɑː dʒ ə n ˌiː z",escherichia:"ˌɛ ʃ ə ɹ ˈɪ k iə",neisseria:"n aɪ s ˈɪ ɹ iə",gonorrhoeae:"ɡ ˌɑː n ə ɹ ˈiː i",gonorrhea:"ɡ ˌɑː n ə ɹ ˈiː ə",aeruginosa:"ɪ ɹ ˌuː dʒ ɪ n ˈoʊ s ə",difficile:"d ˌɪ f ɪ s ˈiː l",tetani:"t ˈɛ t ə n ˌaɪ",botulinum:"b ˌɑː tʃ ə l ˈaɪ n ə m",peptidoglycan:"p ˌɛ p t ɪ d oʊ ɡ l ˈaɪ k æ n",lipopolysaccharide:"l ˌɪ p oʊ p ˌɑː l i s ˈæ k ə ɹ ˌaɪ d",polysaccharide:"p ˌɑː l i s ˈæ k ə ɹ ˌaɪ d",exotoxin:"ˌɛ k s oʊ t ˈɑː k s ɪ n",coagulase:"k oʊ ˈæ ɡ j ə l ˌeɪ s",oxidase:"ˈɑː k s ɪ d ˌeɪ s",hemolysis:"h iː m ˈɑː l ɪ s ɪ s",hemolytic:"h ˌiː m ə l ˈɪ ɾ ɪ k",flagella:"f l ə dʒ ˈɛ l ə",flagellum:"f l ə dʒ ˈɛ l ə m",pili:"p ˈaɪ l aɪ",biofilm:"b ˈaɪ oʊ f ˌɪ l m",methicillin:"m ˌɛ θ ɪ s ˈɪ l ɪ n",ampicillin:"ˌæ m p ɪ s ˈɪ l ɪ n",amoxicillin:"ə m ˌɑː k s ɪ s ˈɪ l ɪ n",tetracycline:"t ˌɛ t ɹ ə s ˈaɪ k l iː n",erythromycin:"ɪ ɹ ˌɪ θ ɹ ə m ˈaɪ s ɪ n",gentamicin:"dʒ ˌɛ n t ə m ˈaɪ s ɪ n",molarity:"m oʊ l ˈæ ɹ ᵻ ɾ i",polymerase:"p ə l ˈɪ m ɚ ɹ ˌeɪ s",enthalpy:"ˈɛ n θ ˌæ l p i",alkyne:"ˈæ l k aɪ n",aldehyde:"ˈæ l d ə h ˌaɪ d",synapse:"s ˈɪ n æ p s",myocardium:"m ˌaɪ ə k ˈɑːɹ d iə m",glomerulus:"ɡ l oʊ m ˈɛ ɹ j ə l ə s",alveoli:"æ l v ˈiː ə l ˌaɪ",glucagon:"ɡ l ˈuː k ə ɡ ˌɑː n",hypothalamus:"h ˌaɪ p oʊ θ ˈæ l ə m ə s",agar:"ˈɑː ɡ ɚ",bacilli:"b ə s ˈɪ l aɪ",cocci:"k ˈɑː k s aɪ",staphylococci:"s t ˌæ f ə l oʊ k ˈɑː k s aɪ",streptococci:"s t ɹ ˌɛ p t ə k ˈɑː k s aɪ",staphylococcus:"s t ˌæ f ə l oʊ k ˈɑː k ə s",streptococcus:"s t ɹ ˌɛ p t ə k ˈɑː k ə s",immunoglobulin:"ˌɪ m j ə n oʊ ɡ l ˈɑː b j ə l ɪ n",thymine:"θ ˈaɪ m iː n",ribose:"ɹ ˈaɪ b oʊ s",lipid:"l ˈɪ p ɪ d",lipids:"l ˈɪ p ɪ d z",phospholipid:"f ˌɑː s f oʊ l ˈɪ p ɪ d",prokaryotic:"p ɹ oʊ k ˌæ ɹ i ˈɑː ɾ ɪ k",eukaryotic:"j uː k ˌæ ɹ i ˈɑː ɾ ɪ k",prokaryote:"p ɹ oʊ k ˈæ ɹ i oʊ t",eukaryote:"j uː k ˈæ ɹ i oʊ t",nucleotide:"n ˈuː k l iə t ˌaɪ d",mitochondria:"m ˌaɪ ɾ oʊ k ˈɑː n d ɹ iə",mitochondrion:"m ˌaɪ ɾ oʊ k ˈɑː n d ɹ iə n",erythrocyte:"ɪ ɹ ˈɪ θ ɹ ə s ˌaɪ t"},Yt=t=>{if(St.has(t))return St.get(t);let e=Et(t);return e||(e=kt(t),e=e&&qt(e)),!e&&t.endsWith("'s")&&t.length>3&&(e=V(sn(t.slice(0,-2)))),e||=sn(t),St.set(t,e),e},ht="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),zn="  twenty thirty forty fifty sixty seventy eighty ninety".split(" "),dt=t=>t<20?[ht[t]]:t<100?[zn[t/10|0],...t%10?[ht[t%10]]:[]]:t<1e3?[ht[t/100|0],"hundred",...t%100?dt(t%100):[]]:t<1e6?[...dt(t/1e3|0),"thousand",...t%1e3?dt(t%1e3):[]]:[...String(t)].map(e=>ht[e]);function ln(t){const e=t.split(" ").flatMap(a=>a.match(/Q0[a-z]+|[A-Za-z']+|\d+/g)||[]),n=[];for(let a=0;a<e.length;a++){const s=e[a];if(/^\d/.test(s)){for(const u of dt(+s))n.push({w:u,p:Yt(u),k:"c"});continue}if(/^Q0/.test(s)){n.push({w:s,p:yt(s.slice(2)),k:"p"});continue}let i=0;for(let u=Math.min(4,e.length-a);u>1&&!i;u--){const E=e.slice(a,a+u).map(b=>b.toLowerCase()).join(" "),h=_t.get(E);if(h){const b=h[1].split("|");b.length===1?n.push({w:E,p:_(b[0]),k:h[0],f:h[2]&&_(h[2])}):b.forEach((k,p)=>n.push({w:E.split(" ")[p],p:_(k),k:h[0]})),i=u}}if(i){a+=i-1;continue}const f=s.toLowerCase(),g=s.replace(/'s$/i,"");if(g.length===1&&!(g==="a"||g==="I")||/^[A-Z]{2,5}s?$/.test(g)&&!jn(f)||/^(DNA|RNA|ATP|US|IT|AI|PCR|CPU|GPU|USB|ID|PDF|ADP|NADH|LED|MRI|CT|IQ|TV|PC)$/.test(g)){const u=/[A-Z]s$/.test(g)?g.slice(0,-1):g;let E=yt(u);(u!==g||/'s$/i.test(s))&&(E=V(E)),n.push({w:f,p:E,k:"p"});continue}const d=!ft.has(f)&&ut.get(f)||ut.get(f);d?n.push({w:f,p:_(d[1]),k:d[0],f:d[2]&&_(d[2])}):n.push({w:f,p:Yt(f),k:"c"})}let l=!1;for(let a=n.length-1;a>=0;a--){const s=n[a],i=()=>s.f||bt(s.p),f=()=>s.p.map(d=>[d[0],0]),g=a===n.length-1;s.p=s.k==="u"?f():s.k==="uf"?g?i():f():s.k==="ur"?l?f():i():s.k==="s"?l?s.p:i():s.k==="si"?l?a===0?s.p:f():i():s.k==="pf"&&g?i():s.p,l||=s.p.some(d=>d[1]===1)}if(n.length&&!n.some(a=>a.p.some(s=>s[1]))){for(const a of[...n].reverse())if(a.p.some(s=>K.has(s[0]))){a.p=bt(a.p);break}}for(let a=0;a<n.length-1;a++){const s=n[a],i=n[a+1];if(!s.p.length||!i.p.length||!K.has(i.p[0][0]))continue;const[f,g]=s.p.at(-1),d=s.w.split(" ").at(-1),u=s.p.slice(0,-1);d==="the"&&f==="ə"?s.p=[...u,["ɪ",g]]:d==="to"&&f==="ə"?s.p=[...u,["ʊ",g]]:["and","or","if"].includes(i.w.split(" ")[0])||(ct[f]||f==="ʊɹ"?s.p=[...u,[ct[f]||"ʊ",g],["ɹ",0]]:["ɚ","ɜː","aɪɚ"].includes(f)?s.p=[...s.p,["ɹ",0]]:f==="t"&&(s.w==="it"||s.w==="at")&&s.p.length>1&&K.has(s.p.at(-2)[0])&&(s.p=[...u,["ɾ",0]]))}return n.map(a=>a.p).filter(a=>a.length)}const Mn=/[ء-يٱ]/,on={و:["w","a"],ف:["f","a"]},Dn={و:["w","a"],ف:["f","a"],ب:["b","i"],ك:["k","a"],ل:["l","i"]},Un=O("t d s z n l ɹ ʃ θ ð"),On={"،":",","؟":"?","؛":";"};function Bn(t){return t=t.normalize("NFC").replace(/[’‘]/g,"'").replace(/(?<![ء-ي])([وف]?[بكلف])ـ\s*(?=[ء-ي])/g,"$1").replace(/ـ(?!\s*[A-Za-z0-9])/g,"").replace(/(?<=[A-Za-z0-9])\s*\+\s*(?=[A-Za-z0-9])/g," plus ").replace(/(?<=[A-Za-z])\s*&\s*(?=[A-Za-z])/g," and ").replace(/&/g,/[ء-ي]/.test(t)?" و ":" and ").replace(/["«»“”()\[\]{}<>*_~`|\/\\]/g," ").replace(/\s*[-–—]\s*/g," ").replace(/(?<=[A-Za-z])\.(?=[A-Za-z])/g," dot ").replace(/ـ\s*/g,"ـ "),t.replace(/\s+/g," ").trim()}function rn(t){const e=Bn(t).split(/([،,.؟?!:;؛…]+)/),n=[];for(let l=0;l<e.length;l+=2){const a=e[l].trim(),s=e[l+1]?.[0]||"";a&&/[ء-يٱA-Za-z0-9]/.test(a)?n.push([a,s]):s&&n.length&&(n.at(-1)[1]||=s)}return n}function un(t){const e=[];for(let n of t.split(" ")){const l=/^([وف]?[بك]?)(ال|لل)ـ$|^([وف]?[بكل])ـ$/.exec(n);if(l){e.push(["art",[l[2]?l[1]:l[3],l[2]||""]]);continue}const a=/^[A-Za-z0-9']+$/.test(n)?"en":Mn.test(n)?"ar":"";if(a)if(e.at(-1)?.[0]===a)e.at(-1)[1]+=" "+n;else{let s=e.at(-1)?.[0]==="art"?e.pop()[1]:null;s&&a!=="en"&&(n=s[0]+s[1]+n,s=null),e.push([a,n,s])}}return e.filter(n=>n[0]!=="art")}const Kn=([t,e],n,l)=>{let a=[...t].flatMap(s=>Dn[s]);if(e==="لل")a.push("l","i");else if(e)t||(a=l?["ʔ","a"]:["a"]);else return a;return a.push(Un.has(n)?n:"l"),a};async function Gn(t,e){const n=rn(t);if(!n.length)return null;const l=n.map(d=>un(d[0])),a=[...new Set(l.flat().filter(d=>d[0]==="ar").map(d=>d[1]))],s=new Map((a.length?await xt(a):[]).map((d,u)=>[a[u],d])),i=["<bos>"],f=[0],g=(d,u=0)=>{i.push(d),f.push(u)};return n.forEach(([,d],u)=>{let E=!0;for(const[h,b,k]of l[u]){let p;if(h==="ar"){p=Kt(s.get(b));const r=b.split(" ")[0];p.length&&on[r]&&(p[0]=on[r].map(m=>[m,0]))}else p=ln(b),p.length&&k&&(p[0]=[...Kn(k,p[0][0][0],E).map(r=>[r,0]),...p[0]]);for(const r of p)if(r.length){i.at(-1)!=="<bos>"&&!At.has(i.at(-1))&&g("<sp>");for(const[m,H]of r)g(mt.has(m)?m:"<unk>",H);E=!1}}d&&i.at(-1)!=="<bos>"&&!At.has(i.at(-1))&&g(On[d]||(At.has(d)?d:","))}),g("<eos>"),i.some(d=>mt.get(d)>11)?{S:i,ids:i.map(d=>e?fn.get(d)??4:mt.get(d)),st:f}:null}const Pn=t=>{const e=[];let n="";for(const l of t.replace(/\s+/g," ").trim().split(/(?:(?<=[.!?؟…])|(?<=[.!?؟…]["')\]»]))\s+(?=\S)/))n=n?n+" "+l:l,(!/(?:\b(?:mr|mrs|ms|dr|prof|vs|etc|no|e\.g|i\.e)|\b[A-Z])\.$/i.test(n)||/[ء-ي]\.$/.test(n))&&(e.push(n),n="");return n&&e.push(n),e.filter(l=>/[\p{L}\p{N}]/u.test(l))},Tt=(t,e)=>{for(const n of t.split(`
`)){const l=n.trim();l&&l[0]!=="#"&&e(l.split(/\t+| {2,}/).map(a=>a.trim()))}};async function xn(t){const e=new DataView(t),n=new Uint8Array(t),l={};let a=t.byteLength-22;for(;e.getUint32(a,!0)!==101010256;)a--;let s=e.getUint32(a+16,!0);for(let i=e.getUint16(a+10,!0);i--;){const f=e.getUint16(s+10,!0),g=e.getUint32(s+20,!0),d=e.getUint16(s+28,!0),u=e.getUint16(s+30,!0),E=e.getUint16(s+32,!0),h=e.getUint32(s+42,!0),b=new TextDecoder().decode(n.subarray(s+46,s+46+d)),k=h+30+e.getUint16(h+26,!0)+e.getUint16(h+28,!0);let p=n.slice(k,k+g);f&&(p=new Uint8Array(await new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()));const r=new DataView(p.buffer),m=p[6],H=m>1?r.getUint32(8,!0):r.getUint16(8,!0),j=new TextDecoder().decode(p.subarray(m>1?12:10,(m>1?12:10)+H)),L=p.slice((m>1?12:10)+H).buffer,w=/\(([^)]*)\)/.exec(j)[1].split(",").map(Y=>Y.trim()).filter(Boolean).map(Number);let v;if(j.includes("<f4"))v=new Float32Array(L);else if(j.includes("<f2")){const Y=new Uint16Array(L);v=Float32Array.from(Y,y=>{const R=y>>15?-1:1,T=y>>10&31,U=y&1023;return T?T===31?NaN:R*2**(T-15)*(1+U/1024):R*2**-14*(U/1024)})}else throw Error("npz "+j);l[b.replace(".npy","")]={shape:w,data:v},s+=46+d+u+E}return l}const Zn=`the	u	ð ə
a	u	ɐ
an	u	ɐ n
i	uf	aɪ
you	u	j uː
he	u	h iː
she	u	ʃ iː
it	u	ɪ t
we	u	w iː
they	u	ð eɪ
me	ss	m ˌiː
him	ss	h ˌɪ m
her	u	h ɜː
us	ss	ˌʌ s
them	ss	ð ˌɛ m
my	uf	m aɪ
your	u	j ʊɹ
his	uf	h ɪ z
its	u	ɪ t s
our	ss	ˌaʊ ɚ
their	u	ð ɛɹ
this	uf	ð ɪ s
that	uf	ð æ t
these	uf	ð iː z
those	uf	ð oʊ z
some	ss	s ˌʌ m
any	ss	ˌɛ n i
who	s	h ˌuː
whose	s	h ˌuː z
which	ss	w ˌɪ tʃ
what	si	w ˌʌ t
where	s	w ˌɛɹ
when	si	w ˌɛ n
why	s	w ˌaɪ
how	s	h ˌaʊ
there	uf	ð ɛɹ
am	u	æ m
is	u	ɪ z
are	u	ɑːɹ
was	u	w ʌ z
were	u	w ɜː
be	uf	b iː
been	ss	b ˌɪ n
being	s	b ˌiː ɪ ŋ
have	uf	h æ v
has	uf	h ɐ z	h ˈæ z
had	uf	h æ d	h ˌæ d
having	ss	h ˌæ v ɪ ŋ
will	ur	w ɪ l
would	uf	w ʊ d
shall	ss	ʃ ˌæ l
should	s	ʃ ˌʊ d
can	ur	k æ n
could	uf	k ʊ d
might	s	m ˌaɪ t
get	ur	ɡ ɛ t
got	ur	ɡ ɑː t
getting	ss	ɡ ˌɛ ɾ ɪ ŋ
go	s	ɡ ˌoʊ
goes	ur	ɡ oʊ z
going	s	ɡ ˌoʊ ɪ ŋ
gone	ur	ɡ ɔ n
went	uf	w ɛ n t
make	ss	m ˌeɪ k
makes	ss	m ˌeɪ k s
making	ss	m ˌeɪ k ɪ ŋ
made	s	m ˌeɪ d
put	ss	p ˌʊ t
doing	ss	d ˌuː ɪ ŋ
became	ss	b ɪ k ˌeɪ m
become	s	b ɪ k ˌʌ m
i'm	u	aɪ m
i'll	u	aɪ l
i've	u	aɪ v
i'd	u	aɪ d
you're	u	j ʊɹ
you'll	u	j uː l
you've	u	j uː v
you'd	u	j uː d
he's	u	h iː z
he'll	u	h iː l
he'd	u	h iː d
she's	u	ʃ iː z
she'll	u	ʃ iː l
she'd	u	ʃ iː d
it's	u	ɪ t s
it'll	ss	ˌɪ ɾ əl
we're	u	w ɪɹ
we'll	u	w iː l
we've	u	w iː v
we'd	u	w iː d
they're	u	ð eɪ ɚ
they'll	u	ð eɪ l
they've	u	ð eɪ v
they'd	u	ð eɪ d
that's	u	ð æ t s
there's	u	ð ɛɹ z
what's	ss	w ˌʌ t s
who's	ss	h ˌuː z
where's	ss	w ˌɛɹ z
how's	ss	h ˌaʊ z
isn't	s	ˌɪ z ə n t
won't	uf	w oʊ n t
couldn't	s	k ˌʊ d ə n t
shouldn't	s	ʃ ˌʊ d ə n t
of	u	ʌ v
to	uf	t ə	t uː
in	uf	ɪ n
on	s	ˌɔ n
at	u	æ t
by	uf	b aɪ
for	u	f ɔːɹ
from	u	f ɹ ʌ m
with	u	w ɪ ð
as	u	æ z
than	u	ð ɐ n
and	uf	æ n d
or	u	ɔːɹ
if	u	ɪ f
but	s	b ˌʌ t
so	s	s ˌoʊ
not	s	n ˌɑː t
up	s	ˌʌ p
down	s	d ˌaʊ n
about	s	ɐ b ˌaʊ t
above	s	ə b ˌʌ v
across	ss	ə k ɹ ˌɑː s
among	ss	ɐ m ˌʌ ŋ
before	s	b ᵻ f ˌoːɹ
behind	s	b ᵻ h ˌaɪ n d
below	s	b ᵻ l ˌoʊ
beneath	ss	b ᵻ n ˌiː θ
beside	s	b ᵻ s ˌaɪ d
between	s	b ᵻ t w ˌiː n
beyond	ss	b ᵻ j ˌɔ n d
into	ss	ˌɪ n t ʊ
onto	ss	ˌɑː n t ʊ
unto	ss	ˌʌ n t ʊ
upon	ss	ə p ˌɑː n
over	s	ˌoʊ v ɚ
under	s	ˌʌ n d ɚ
near	s	n ˌɪɹ
nearly	ss	n ˌɪɹ l i
through	ur	θ ɹ uː
within	s	w ɪ ð ˌɪ n
without	s	w ɪ ð ˌaʊ t
while	s	w ˌaɪ l
though	s	ð ˌoʊ
together	s	t ə ɡ ˌɛ ð ɚ
already	s	ɔː l ɹ ˌɛ d i
whenever	ss	w ɛ n ˌɛ v ɚ
sir	s	s ˌɜː
one	pf	w ˈʌ n	w ˌʌ n
thirteen	pf	θ ˈɜː t iː n	θ ɜː t ˈiː n
fourteen	pf	f ˈoːɹ t iː n	f oːɹ t ˈiː n
fifteen	pf	f ˈɪ f t iː n	f ɪ f t ˈiː n
sixteen	pf	s ˈɪ k s t iː n	s ɪ k s t ˈiː n
seventeen	pf	s ˈɛ v ə n t iː n	s ɛ v ə n t ˈiː n
eighteen	pf	ˈeɪ t iː n	eɪ t ˈiː n
nineteen	pf	n ˈaɪ n t iː n	n aɪ n t ˈiː n`,Fn=`every	EH1 V R IY0
because	B IH0 K AH1 Z
really	ɹ ˈiə l i
real	ɹ ˈiː ə l
thirty	TH ER1 T IY0
houses	HH AW1 Z AH0 Z
enough	ɪ n ˈʌ f
minutes	m ˈɪ n ɪ t s
email	IY1 M EY2 L
emails	IY1 M EY2 L Z
monday	M AH1 N D EY2
tuesday	T UW1 Z D EY2
wednesday	W EH1 N Z D EY2
thursday	TH ER1 Z D EY2
friday	F R AY1 D EY2
saturday	S AE1 T ER0 D EY2
sunday	S AH1 N D EY2
yesterday	Y EH1 S T ER0 D EY2
didn't	d ˈɪ d n t
wasn't	w ˈʌ z n̩ t
cannot	K AE0 N AA1 T
different	D IH1 F R AH0 N T
difference	D IH1 F R AH0 N S
differences	D IH1 F R AH0 N S AH0 Z
sometimes	S AH1 M T AY2 M Z
downtown	D AW1 N T AW2 N
putting	P UH1 T IH0 NG
women	w ˈɪ m ɪ n
maybe	m ˈeɪ b iː
herself	h ɜː s ˈɛ l f
yourself	j oːɹ s ˈɛ l f
yours	j ˈoːɹ z
direct	d ᵻ ɹ ˈɛ k t
directly	d ᵻ ɹ ˈɛ k t l i
direction	d ᵻ ɹ ˈɛ k ʃ ə n
directions	d ᵻ ɹ ˈɛ k ʃ ə n z
director	d ᵻ ɹ ˈɛ k t ɚ
schedule	S K EH1 JH UW0 L
schedules	S K EH1 JH UW0 L Z
scheduled	S K EH1 JH UW0 L D
conference	K AA1 N F R AH0 N S
conferences	K AA1 N F R AH0 N S AH0 Z
polished	P AA1 L IH0 SH T
polishing	P AA1 L IH0 SH IH0 NG
polishes	P AA1 L IH0 SH IH0 Z
address	AH0 D R EH1 S
addresses	AH0 D R EH1 S IH0 Z
government	G AH1 V ER0 N M AH0 N T
governments	G AH1 V ER0 N M AH0 N T S
wifi	W AY1 F AY2
wi	W AY1
covid	K OW1 V IH0 D
emoji	IH0 M OW1 JH IY0
emojis	IH0 M OW1 JH IY0 Z
selfie	S EH1 L F IY0
selfies	S EH1 L F IY0 Z
blog	B L AO1 G
blogs	B L AO1 G Z
podcast	P AA1 D K AE2 S T
podcasts	P AA1 D K AE2 S T S
smartphone	S M AA1 R T F OW2 N
smartphones	S M AA1 R T F OW2 N Z
bluetooth	B L UW1 T UW2 TH
hashtag	HH AE1 SH T AE2 G
hashtags	HH AE1 SH T AE2 G Z
login	L AO1 G IH2 N
username	Y UW1 Z ER0 N EY2 M
meme	M IY1 M
memes	M IY1 M Z
gif	G IH1 F
jpeg	JH EY1 P EH2 G
json	JH EY1 S AH0 N
linux	L IH1 N AH0 K S
github	G IH1 T HH AH2 B
chatbot	CH AE1 T B AA2 T
chatbots	CH AE1 T B AA2 T S
webcam	W EH1 B K AE2 M
touchscreen	T AH1 CH S K R IY2 N
netflix	N EH1 T F L IH0 K S
spotify	S P AA1 T IH0 F AY2
instagram	IH1 N S T AH0 G R AE2 M
tiktok	T IH1 K T AA2 K
whatsapp	W AH1 T S AE2 P
youtube	Y UW1 T UW2 B
iphone	AY1 F OW2 N
ipad	AY1 P AE2 D
android	AE1 N D R OY2 D
google	G UW1 G AH0 L
uber	UW1 B ER0
tesla	T EH1 S L AH0
okay	OW2 K EY1
emmaleigh	EH1 M AH0 L IY0
hermione	HH ER0 M AY1 AH0 N IY0
persephone	P ER0 S EH1 F AH0 N IY0
coeliac	S IY1 L IY0 AE2 K
celiac	S IY1 L IY0 AE2 K
scabies	S K EY1 B IY0 Z
lyssavirus	L IH1 S AH0 V AY2 R AH0 S
provirus	P R OW0 V AY1 R AH0 S
bobsleigh	B AA1 B S L EY2
tsk	T IH1 S K
psst	P S T
pfft	P F T
hmph	HH AH1 M F
psh	P SH
pssh	P SH
milliamp	M IH1 L IY0 AE2 M P
kilocalorie	K IH1 L AH0 K AE2 L ER0 IY0
kilocalories	K IH1 L AH0 K AE2 L ER0 IY0 Z
gigabit	G IH1 G AH0 B IH2 T
gigabits	G IH1 G AH0 B IH2 T S
megabits	M EH1 G AH0 B IH2 T S
kilobits	K IH1 L AH0 B IH2 T S
nginx	EH1 N JH AH0 N EH2 K S
conf	K AA1 N F
yaml	Y AE1 M AH0 L
toml	T AA1 M AH0 L
mpeg	EH1 M P EH2 G
flac	F L AE1 K
epub	IY1 P AH2 B
skibidi	S K IH1 B IH0 D IY0
rizz	R IH1 Z
rizzler	R IH1 Z L ER0
rizzed	R IH1 Z D
gyatt	G Y AE1 T
gyat	G Y AE1 T
fanum	F AE1 N AH0 M
delulu	D IH0 L UW1 L UW0
solulu	S AH0 L UW1 L UW0
bussin	B AH1 S IH0 N
sussy	S AH1 S IY0
yeet	Y IY1 T
simp	S IH1 M P
bruh	B R AH1
brainrot	B R EY1 N R AA2 T
doomscroll	D UW1 M S K R OW2 L
doomscrolling	D UW1 M S K R OW2 L IH0 NG
mewing	M Y UW1 IH0 NG
mog	M AA1 G
mogging	M AA1 G IH0 NG
mogged	M AA1 G D
looksmaxxing	L UH1 K S M AE2 K S IH0 NG
looksmaxing	L UH1 K S M AE2 K S IH0 NG
crashout	K R AE1 SH AW2 T
goated	G OW1 T IH0 D
unc	AH1 NG K
huzz	HH AH1 Z
bruzz	B R AH1 Z
labubu	L AH0 B UW1 B UW0
matcha	M AA1 CH AH0
clanker	K L AE1 NG K ER0
gurt	G ER1 T
pookie	P UH1 K IY0
bestie	B EH1 S T IY0
lowkey	L OW1 K IY2
highkey	HH AY1 K IY2
finna	F IH1 N AH0
boutta	B AW1 T AH0
tryna	T R AY1 N AH0
imma	AY1 M AH0
fomo	F OW1 M OW0
uwu	UW1 W UW0
bae	B EY1
poggers	P AA1 G ER0 Z
kek	K EH1 K
noob	N UW1 B
stonks	S T AA1 NG K S
chungus	CH AH1 NG G AH0 S
amogus	AH0 M OW1 G AH0 S
griddy	G R IH1 D IY0
blud	B L AH1 D
opps	AA1 P S
ragebait	R EY1 JH B EY2 T
parasocial	P EH2 R AH0 S OW1 SH AH0 L
brr	B ER1
tung	T UW1 NG
sahur	S AA0 HH UH1 R
tung tung tung sahur	T UW1 NG | T UW2 NG | T UW2 NG | S AA0 HH UH1 R
tralalero	T R AA2 L AH0 L EH1 R OW0
tralala	T R AA2 L AH0 L AA1
tralaleritos	T R AA2 L AH0 L EH0 R IY1 T OW0 S
bombardiro	B AA2 M B AA0 R D IY1 R OW0
crocodilo	K R AA2 K AH0 D IY1 L OW0
cappuccina	K AE2 P AH0 CH IY1 N AH0
ballerino	B AE2 L ER0 IY1 N OW0
patapim	P AA2 T AH0 P IY1 M
lirili	L IH2 R IY0 L IY1
larila	L AA2 R IY0 L AA1
chimpanzini	CH IH2 M P AE0 N Z IY1 N IY0
bananini	B AE2 N AH0 N IY1 N IY0
trippi	T R IH1 P IY0
troppi	T R AA1 P IY0
assassino	AE2 S AH0 S IY1 N OW0
vaca	V AA1 K AH0
saturno	S AH0 T ER1 N OW0
saturnita	S AE2 T ER0 N IY1 T AH0
boneca	B OW0 N EH1 K AH0
ambalabu	AA2 M B AH0 L AH0 B UW1
camelo	K AH0 M EH1 L OW0
bombombini	B AA2 M B AA0 M B IY1 N IY0
gusini	G UW0 Z IY1 N IY0
trulimero	T R UW2 L IH0 M EH1 R OW0
trulicina	T R UW2 L IH0 CH IY1 N AH0
glorbo	G L AO1 R B OW0
fruttodrillo	F R UW2 T OW0 D R IH1 L OW0
burbaloni	B ER2 B AH0 L OW1 N IY0
luliloli	L UW2 L IY0 L OW1 L IY0
baraboom	B AA2 R AH0 B UW1 M
girafa	JH IH0 R AA1 F AH0
celestre	CH EH0 L EH1 S T R EY0
orangutini	AO0 R AE2 NG AH0 T IY1 N IY0
ananasini	AA2 N AH0 N AH0 S IY1 N IY0
udin	UW1 D IH0 N
espressona	EH2 S P R EH0 S OW1 N AH0
cocofanto	K OW2 K OW0 F AA1 N T OW0
elefanto	EH2 L AH0 F AA1 N T OW0
toasterino	T OW2 S T ER0 IY1 N OW0
garama	G AH0 R AA1 M AH0
madundung	M AA0 D UW1 N D UW0 NG`,_n=`of the	u	ʌ v ð ə
in the	u	ɪ n ð ə
on the	u	ɔ n ð ə
for the	u	f ɚ ð ə
from the	u	f ɹ ʌ m ð ə
with the	u	w ɪ ð ð ə
that the	u	ð æ t ð ə
was the	u	w ʌ z ð ə
of a	u	ə v ə
of an	u	ə v ə n
for a	u	f ɚ ɹ ə
for an	u	f ɚ ɹ ə n
at a	u	æ ɾ ə
was a	u	w ʌ z ɐ
to be	uf	t ə b i	t ə b ˈiː
had to	u	h æ d t ə
i am	u	aɪ ɐ m
i shall	ss	aɪ ʃ ˌɐ l
we shall	ss	w iː ʃ ˌɐ l
had been	u	h ɐ d b ɪ n
have been	u	h ɐ v b ɪ n
has been	p	h ˈæ z b iː n
would have	u	w ʊ d h ɐ v
could have	ss	k ˌʊ d ɐ v
should have	ss	ʃ ˌʊ d ə v
might have	ss	m ˌaɪ t h ɐ v
must have	p	m ˈʌ s t ɐ v
did not	s	d ɪ d n ˌɑː t
do not	s	d uː n ˌɑː t
does not	s	d ʌ z n ˌɑː t
have not	s	h ɐ v n ˌɑː t
there was	s	ð ɛɹ w ˌʌ z
there were	s	ð ɛɹ w ˌɜː
there are	ss	ð ɛ ɹ ˌɑːɹ
out of	ss	ˌaʊ ɾ ə v
at once	p	ɐ t w ˈʌ n s
no one	p	n ˈoʊ w ˈʌ n
that one	p	ð ˈæ t w ˌʌ n
this one	p	ð ˈɪ s w ˌʌ n
that it	ss	ð ˌɐ ɾ ɪ t
that a	ss	ð ˌæ ɾ ə
not a	ss	n ˌɑː ɾ ə
not have	ss	n ˌɑː ɾ ɐ v
of which	p	ʌ v w ˈɪ tʃ
in which	ss	ɪ n w ˌɪ tʃ
so much	p	s ˈoʊ | m ˌʌ tʃ
so far	p	s ˈoʊ | f ˌɑːɹ
too much	p	t ˈuː | m ʌ tʃ
no longer	p	n ˌoʊ | l ˈɔ ŋ ɡ ɚ`,Nt=t=>new TextDecoder().decode(t);return{SYM:pt,phonemize:Gn,sents:Pn,async init(t){lt=t.ort,Gt=t.enc,Pt=t.dec,rt=new Map(Nt(t.lexicon).split(`
`).filter(Boolean).map(e=>{const n=e.indexOf("	");return[e.slice(0,n),e.slice(n+1)]})),Ft=JSON.parse(Nt(t.align)),Q={s:JSON.parse(Nt(t.g2pj)),w:await xn(t.g2pw)},Q.s.letters=[...Q.s.letters],Tt(Zn,e=>ut.set(e[0],e.slice(1))),Tt(Fn,e=>{e[0].includes(" ")||ft.set(e[0].toLowerCase(),e[1])}),Tt(_n,e=>_t.set(e[0],e.slice(1)))},_:{arabic:Kt,english:ln,tash:xt,runs:un,phrases:rn,predict:nn,word:Yt,derive:kt}}};
