/*
 * Learning content, based on the "English Solo" method (Fastouby).
 * Every row holds the same phrase in all supported languages, separated by "|",
 * always in this order:  en | fr | es | pt | de | ar | tr
 * To add a language: add a column to every row and an entry in SOLO_LANGS.
 */
window.SOLO_LANGS = [
  { code: 'en', native: 'English',   speech: 'en-GB', dir: 'ltr' },
  { code: 'fr', native: 'Français',  speech: 'fr-FR', dir: 'ltr' },
  { code: 'es', native: 'Español',   speech: 'es-ES', dir: 'ltr' },
  { code: 'pt', native: 'Português', speech: 'pt-BR', dir: 'ltr' },
  { code: 'de', native: 'Deutsch',   speech: 'de-DE', dir: 'ltr' },
  { code: 'ar', native: 'العربية',   speech: 'ar-SA', dir: 'rtl' },
  { code: 'tr', native: 'Türkçe',    speech: 'tr-TR', dir: 'ltr' }
];

window.SOLO_CONTENT = {
  lessons: [
    {
      id: 'verbs',
      items: [
        { x: 'to be|être|ser / estar|ser / estar|sein|كان|olmak', ex: 'I am happy.|Je suis heureux.|Estoy feliz.|Estou feliz.|Ich bin glücklich.|أنا سعيد.|Ben mutluyum.' },
        { x: 'to have|avoir|tener|ter|haben|امتلك|sahip olmak', ex: 'She has a car.|Elle a une voiture.|Ella tiene un coche.|Ela tem um carro.|Sie hat ein Auto.|لديها سيارة.|Onun bir arabası var.' },
        { x: 'to go|aller|ir|ir|gehen|ذهب|gitmek', ex: 'We go to school.|Nous allons à l\'école.|Vamos a la escuela.|Nós vamos à escola.|Wir gehen zur Schule.|نذهب إلى المدرسة.|Okula gidiyoruz.' },
        { x: 'to do|faire|hacer|fazer|machen|فعل|yapmak', ex: 'What do you do?|Que fais-tu ?|¿Qué haces?|O que você faz?|Was machst du?|ماذا تفعل؟|Ne yapıyorsun?' },
        { x: 'to say|dire|decir|dizer|sagen|قال|söylemek', ex: 'He says hello.|Il dit bonjour.|Él dice hola.|Ele diz olá.|Er sagt Hallo.|يقول مرحبًا.|Merhaba diyor.' },
        { x: 'to make|fabriquer|fabricar|fabricar|herstellen|صنع|üretmek', ex: 'I make coffee.|Je fais du café.|Hago café.|Eu faço café.|Ich mache Kaffee.|أُحضّر القهوة.|Kahve yapıyorum.' },
        { x: 'to know|savoir / connaître|saber / conocer|saber / conhecer|wissen / kennen|عرف|bilmek / tanımak', ex: 'I know the answer.|Je connais la réponse.|Sé la respuesta.|Eu sei a resposta.|Ich weiß die Antwort.|أعرف الجواب.|Cevabı biliyorum.' },
        { x: 'to want|vouloir|querer|querer|wollen|أراد|istemek', ex: 'I want a book.|Je veux un livre.|Quiero un libro.|Eu quero um livro.|Ich will ein Buch.|أريد كتابًا.|Bir kitap istiyorum.' },
        { x: 'to need|avoir besoin de|necesitar|precisar|brauchen|احتاج|ihtiyaç duymak', ex: 'I need help.|J\'ai besoin d\'aide.|Necesito ayuda.|Eu preciso de ajuda.|Ich brauche Hilfe.|أحتاج إلى مساعدة.|Yardıma ihtiyacım var.' },
        { x: 'to like|aimer|gustar|gostar|mögen|أحبّ|sevmek', ex: 'They like music.|Ils aiment la musique.|Les gusta la música.|Eles gostam de música.|Sie mögen Musik.|يحبون الموسيقى.|Müziği seviyorlar.' },
        { x: 'to come|venir|venir|vir|kommen|جاء|gelmek', ex: 'She comes home.|Elle vient à la maison.|Ella viene a casa.|Ela vem para casa.|Sie kommt nach Hause.|تأتي إلى البيت.|Eve geliyor.' },
        { x: 'to think|penser|pensar|pensar|denken|فكّر|düşünmek', ex: 'I think a lot.|Je pense beaucoup.|Pienso mucho.|Eu penso muito.|Ich denke viel.|أفكر كثيرًا.|Çok düşünüyorum.' },
        { x: 'to take|prendre|tomar|pegar|nehmen|أخذ|almak', ex: 'Take a break.|Prends une pause.|Tómate un descanso.|Faça uma pausa.|Mach eine Pause.|خذ استراحة.|Bir mola ver.' },
        { x: 'to give|donner|dar|dar|geben|أعطى|vermek', ex: 'He gives me money.|Il me donne de l\'argent.|Él me da dinero.|Ele me dá dinheiro.|Er gibt mir Geld.|يعطيني مالًا.|Bana para veriyor.' },
        { x: 'to see|voir|ver|ver|sehen|رأى|görmek', ex: 'I see the sky.|Je vois le ciel.|Veo el cielo.|Eu vejo o céu.|Ich sehe den Himmel.|أرى السماء.|Gökyüzünü görüyorum.' },
        { x: 'to hear|entendre|oír|ouvir|hören|سمع|duymak', ex: 'Can you hear me?|Est-ce que tu m\'entends ?|¿Me oyes?|Você me ouve?|Hörst du mich?|هل تسمعني؟|Beni duyuyor musun?' },
        { x: 'to speak|parler|hablar|falar|sprechen|تكلّم|konuşmak', ex: 'We speak English.|Nous parlons anglais.|Hablamos inglés.|Nós falamos inglês.|Wir sprechen Englisch.|نتكلم الإنجليزية.|İngilizce konuşuyoruz.' },
        { x: 'to understand|comprendre|entender|entender|verstehen|فهم|anlamak', ex: 'Do you understand?|Tu comprends ?|¿Entiendes?|Você entende?|Verstehst du?|هل تفهم؟|Anlıyor musun?' },
        { x: 'to learn|apprendre|aprender|aprender|lernen|تعلّم|öğrenmek', ex: 'I learn languages.|J\'apprends des langues.|Aprendo idiomas.|Eu aprendo idiomas.|Ich lerne Sprachen.|أتعلم اللغات.|Dil öğreniyorum.' },
        { x: 'to live|vivre|vivir|morar|wohnen|سكن|yaşamak', ex: 'I live in Paris.|Je vis à Paris.|Vivo en París.|Eu moro em Paris.|Ich wohne in Paris.|أسكن في باريس.|Paris\'te yaşıyorum.' }
      ]
    },
    {
      id: 'tenses',
      items: [
        { g: 'tag_past',    x: 'I went to school yesterday.|Je suis allé à l\'école hier.|Fui a la escuela ayer.|Eu fui à escola ontem.|Ich bin gestern zur Schule gegangen.|ذهبتُ إلى المدرسة أمس.|Dün okula gittim.' },
        { g: 'tag_present', x: 'I go to school every day.|Je vais à l\'école tous les jours.|Voy a la escuela todos los días.|Eu vou à escola todos os dias.|Ich gehe jeden Tag zur Schule.|أذهب إلى المدرسة كل يوم.|Her gün okula giderim.' },
        { g: 'tag_future',  x: 'I will go to school tomorrow.|J\'irai à l\'école demain.|Iré a la escuela mañana.|Eu irei à escola amanhã.|Ich werde morgen zur Schule gehen.|سأذهب إلى المدرسة غدًا.|Yarın okula gideceğim.' },
        { g: 'tag_past',    x: 'I ate pizza last night.|J\'ai mangé de la pizza hier soir.|Comí pizza anoche.|Eu comi pizza ontem à noite.|Ich habe gestern Abend Pizza gegessen.|أكلتُ البيتزا ليلة أمس.|Dün akşam pizza yedim.' },
        { g: 'tag_present', x: 'I eat breakfast at seven.|Je prends le petit-déjeuner à sept heures.|Desayuno a las siete.|Eu tomo café da manhã às sete.|Ich frühstücke um sieben.|أتناول الفطور في الساعة السابعة.|Saat yedide kahvaltı yaparım.' },
        { g: 'tag_future',  x: 'I will eat pizza tonight.|Je mangerai de la pizza ce soir.|Comeré pizza esta noche.|Eu comerei pizza hoje à noite.|Ich werde heute Abend Pizza essen.|سآكل البيتزا هذا المساء.|Bu akşam pizza yiyeceğim.' },
        { g: 'tag_past',    x: 'I worked all day.|J\'ai travaillé toute la journée.|Trabajé todo el día.|Eu trabalhei o dia todo.|Ich habe den ganzen Tag gearbeitet.|عملتُ طوال اليوم.|Bütün gün çalıştım.' },
        { g: 'tag_present', x: 'I work in a hospital.|Je travaille dans un hôpital.|Trabajo en un hospital.|Eu trabalho num hospital.|Ich arbeite in einem Krankenhaus.|أعمل في مستشفى.|Bir hastanede çalışıyorum.' },
        { g: 'tag_future',  x: 'I will work all day.|Je travaillerai toute la journée.|Trabajaré todo el día.|Eu trabalharei o dia todo.|Ich werde den ganzen Tag arbeiten.|سأعمل طوال اليوم.|Bütün gün çalışacağım.' },
        { g: 'tag_past',    x: 'She played the piano.|Elle a joué du piano.|Ella tocó el piano.|Ela tocou piano.|Sie hat Klavier gespielt.|عزفت على البيانو.|Piyano çaldı.' },
        { g: 'tag_present', x: 'She plays the piano.|Elle joue du piano.|Ella toca el piano.|Ela toca piano.|Sie spielt Klavier.|تعزف على البيانو.|Piyano çalıyor.' },
        { g: 'tag_future',  x: 'She will play the piano.|Elle jouera du piano.|Ella tocará el piano.|Ela tocará piano.|Sie wird Klavier spielen.|ستعزف على البيانو.|Piyano çalacak.' },
        { g: 'tag_past',    x: 'They made a cake.|Ils ont fait un gâteau.|Hicieron un pastel.|Eles fizeram um bolo.|Sie haben einen Kuchen gebacken.|صنعوا كعكة.|Bir pasta yaptılar.' },
        { g: 'tag_present', x: 'They make lunch together.|Ils préparent le déjeuner ensemble.|Preparan el almuerzo juntos.|Eles fazem o almoço juntos.|Sie machen zusammen Mittagessen.|يحضّرون الغداء معًا.|Öğle yemeğini birlikte yaparlar.' },
        { g: 'tag_future',  x: 'They will make a cake.|Ils feront un gâteau.|Harán un pastel.|Eles farão um bolo.|Sie werden einen Kuchen backen.|سيصنعون كعكة.|Bir pasta yapacaklar.' },
        { g: 'tag_past',    x: 'They lived in Paris.|Ils ont vécu à Paris.|Vivieron en París.|Eles moraram em Paris.|Sie haben in Paris gewohnt.|عاشوا في باريس.|Paris\'te yaşadılar.' },
        { g: 'tag_present', x: 'They live in London.|Ils vivent à Londres.|Viven en Londres.|Eles moram em Londres.|Sie wohnen in London.|يعيشون في لندن.|Londra\'da yaşıyorlar.' },
        { g: 'tag_future',  x: 'They will live in Paris.|Ils vivront à Paris.|Vivirán en París.|Eles vão morar em Paris.|Sie werden in Paris wohnen.|سيعيشون في باريس.|Paris\'te yaşayacaklar.' }
      ]
    },
    {
      id: 'everyday',
      items: [
        { g: 'tag_present', x: 'My name is Sarah.|Je m\'appelle Sarah.|Me llamo Sarah.|Meu nome é Sarah.|Ich heiße Sarah.|اسمي سارة.|Benim adım Sarah.' },
        { g: 'tag_present', x: 'I speak a little.|Je parle un peu.|Hablo un poco.|Eu falo um pouco.|Ich spreche ein bisschen.|أتكلم قليلًا.|Biraz konuşuyorum.' },
        { g: 'tag_present', x: 'I like coffee.|J\'aime le café.|Me gusta el café.|Eu gosto de café.|Ich mag Kaffee.|أحب القهوة.|Kahveyi severim.' },
        { g: 'tag_present', x: 'I work every day.|Je travaille tous les jours.|Trabajo todos los días.|Eu trabalho todos os dias.|Ich arbeite jeden Tag.|أعمل كل يوم.|Her gün çalışırım.' },
        { g: 'tag_past',    x: 'I visited Abidjan last year.|J\'ai visité Abidjan l\'année dernière.|Visité Abiyán el año pasado.|Eu visitei Abidjan no ano passado.|Ich habe letztes Jahr Abidjan besucht.|زرتُ أبيدجان السنة الماضية.|Geçen yıl Abidjan\'ı ziyaret ettim.' },
        { g: 'tag_past',    x: 'We studied yesterday.|Nous avons étudié hier.|Estudiamos ayer.|Nós estudamos ontem.|Wir haben gestern gelernt.|درسنا أمس.|Dün ders çalıştık.' },
        { g: 'tag_past',    x: 'He went to the market.|Il est allé au marché.|Fue al mercado.|Ele foi ao mercado.|Er ist zum Markt gegangen.|ذهب إلى السوق.|Pazara gitti.' },
        { g: 'tag_past',    x: 'I didn\'t understand.|Je n\'ai pas compris.|No entendí.|Eu não entendi.|Ich habe es nicht verstanden.|لم أفهم.|Anlamadım.' },
        { g: 'tag_future',  x: 'I will go to Abidjan next month.|J\'irai à Abidjan le mois prochain.|Iré a Abiyán el mes que viene.|Eu irei a Abidjan no mês que vem.|Ich werde nächsten Monat nach Abidjan fahren.|سأذهب إلى أبيدجان الشهر القادم.|Gelecek ay Abidjan\'a gideceğim.' },
        { g: 'tag_future',  x: 'She will call you.|Elle t\'appellera.|Ella te llamará.|Ela vai te ligar.|Sie wird dich anrufen.|ستتصل بك.|Seni arayacak.' },
        { g: 'tag_future',  x: 'It will be sunny.|Il fera beau.|Hará sol.|Vai fazer sol.|Es wird sonnig sein.|سيكون الجو مشمسًا.|Hava güneşli olacak.' },
        { g: 'tag_future',  x: 'I will help you.|Je t\'aiderai.|Te ayudaré.|Eu vou te ajudar.|Ich werde dir helfen.|سأساعدك.|Sana yardım edeceğim.' }
      ]
    },
    {
      id: 'questions',
      items: [
        { g: 'tag_present', x: 'Do you like coffee?|Est-ce que tu aimes le café ?|¿Te gusta el café?|Você gosta de café?|Magst du Kaffee?|هل تحب القهوة؟|Kahveyi sever misin?' },
        { g: 'tag_present', x: 'Where does she live?|Où habite-t-elle ?|¿Dónde vive ella?|Onde ela mora?|Wo wohnt sie?|أين تسكن؟|Nerede yaşıyor?' },
        { g: 'tag_present', x: 'Why does he study English?|Pourquoi étudie-t-il l\'anglais ?|¿Por qué estudia inglés?|Por que ele estuda inglês?|Warum lernt er Englisch?|لماذا يدرس الإنجليزية؟|Neden İngilizce çalışıyor?' },
        { g: 'tag_past',    x: 'Did you enjoy the movie?|As-tu aimé le film ?|¿Te gustó la película?|Você gostou do filme?|Hat dir der Film gefallen?|هل أعجبك الفيلم؟|Filmi beğendin mi?' },
        { g: 'tag_past',    x: 'What did you eat yesterday?|Qu\'as-tu mangé hier ?|¿Qué comiste ayer?|O que você comeu ontem?|Was hast du gestern gegessen?|ماذا أكلت أمس؟|Dün ne yedin?' },
        { g: 'tag_past',    x: 'When did they arrive?|Quand sont-ils arrivés ?|¿Cuándo llegaron?|Quando eles chegaram?|Wann sind sie angekommen?|متى وصلوا؟|Ne zaman geldiler?' },
        { g: 'tag_future',  x: 'Will you help me?|Est-ce que tu m\'aideras ?|¿Me ayudarás?|Você vai me ajudar?|Wirst du mir helfen?|هل ستساعدني؟|Bana yardım edecek misin?' },
        { g: 'tag_future',  x: 'Will she come tomorrow?|Est-ce qu\'elle viendra demain ?|¿Vendrá ella mañana?|Ela virá amanhã?|Kommt sie morgen?|هل ستأتي غدًا؟|Yarın gelecek mi?' },
        { g: 'tag_future',  x: 'What will you do next?|Que feras-tu ensuite ?|¿Qué harás después?|O que você vai fazer depois?|Was wirst du als Nächstes machen?|ماذا ستفعل بعد ذلك؟|Sonra ne yapacaksın?' }
      ]
    },
    {
      id: 'negation',
      items: [
        { g: 'tag_present', x: 'I don\'t like coffee.|Je n\'aime pas le café.|No me gusta el café.|Eu não gosto de café.|Ich mag keinen Kaffee.|لا أحب القهوة.|Kahveyi sevmem.' },
        { g: 'tag_present', x: 'She doesn\'t work.|Elle ne travaille pas.|Ella no trabaja.|Ela não trabalha.|Sie arbeitet nicht.|هي لا تعمل.|O çalışmıyor.' },
        { g: 'tag_past',    x: 'He didn\'t call me.|Il ne m\'a pas appelé.|Él no me llamó.|Ele não me ligou.|Er hat mich nicht angerufen.|لم يتصل بي.|Beni aramadı.' },
        { g: 'tag_past',    x: 'They didn\'t finish the project.|Ils n\'ont pas terminé le projet.|No terminaron el proyecto.|Eles não terminaram o projeto.|Sie haben das Projekt nicht beendet.|لم ينهوا المشروع.|Projeyi bitirmediler.' },
        { g: 'tag_future',  x: 'She won\'t come.|Elle ne viendra pas.|Ella no vendrá.|Ela não virá.|Sie wird nicht kommen.|لن تأتي.|Gelmeyecek.' },
        { g: 'tag_future',  x: 'We won\'t forget you.|Nous ne t\'oublierons pas.|No te olvidaremos.|Nós não vamos te esquecer.|Wir werden dich nicht vergessen.|لن ننساك.|Seni unutmayacağız.' }
      ]
    },
    {
      id: 'modals',
      items: [
        { x: 'Can you swim?|Sais-tu nager ?|¿Sabes nadar?|Você sabe nadar?|Kannst du schwimmen?|هل تستطيع السباحة؟|Yüzebilir misin?' },
        { x: 'I can\'t drive.|Je ne sais pas conduire.|No sé conducir.|Eu não sei dirigir.|Ich kann nicht Auto fahren.|لا أستطيع القيادة.|Araba kullanamam.' },
        { x: 'Should I call her?|Devrais-je l\'appeler ?|¿Debería llamarla?|Devo ligar para ela?|Soll ich sie anrufen?|هل يجب أن أتصل بها؟|Onu aramalı mıyım?' },
        { x: 'You shouldn\'t lie.|Tu ne devrais pas mentir.|No deberías mentir.|Você não deveria mentir.|Du solltest nicht lügen.|لا ينبغي أن تكذب.|Yalan söylememelisin.' },
        { x: 'May I help you?|Puis-je vous aider ?|¿Puedo ayudarle?|Posso ajudar?|Kann ich Ihnen helfen?|هل يمكنني مساعدتك؟|Size yardım edebilir miyim?' },
        { x: 'We must leave now.|Nous devons partir maintenant.|Debemos irnos ahora.|Nós devemos sair agora.|Wir müssen jetzt gehen.|يجب أن نغادر الآن.|Şimdi gitmeliyiz.' },
        { x: 'We mustn\'t smoke.|Nous ne devons pas fumer.|No debemos fumar.|Nós não devemos fumar.|Wir dürfen nicht rauchen.|يجب ألا ندخن.|Sigara içmemeliyiz.' },
        { x: 'May I sit here?|Puis-je m\'asseoir ici ?|¿Puedo sentarme aquí?|Posso sentar aqui?|Darf ich mich hier hinsetzen?|هل يمكنني الجلوس هنا؟|Buraya oturabilir miyim?' }
      ]
    },
    {
      id: 'dialogues',
      items: [
        { g: 'd_intro', who: 'A', x: 'Hello! What\'s your name?|Bonjour ! Comment tu t\'appelles ?|¡Hola! ¿Cómo te llamas?|Olá! Qual é o seu nome?|Hallo! Wie heißt du?|مرحبًا! ما اسمك؟|Merhaba! Adın ne?' },
        { g: 'd_intro', who: 'B', x: 'My name is Lina. I\'m from Morocco.|Je m\'appelle Lina. Je viens du Maroc.|Me llamo Lina. Soy de Marruecos.|Meu nome é Lina. Sou do Marrocos.|Ich heiße Lina. Ich komme aus Marokko.|اسمي لينا. أنا من المغرب.|Benim adım Lina. Faslıyım.' },
        { g: 'd_intro', who: 'A', x: 'Nice to meet you! Do you speak English?|Enchanté ! Tu parles anglais ?|¡Mucho gusto! ¿Hablas inglés?|Prazer! Você fala inglês?|Freut mich! Sprichst du Englisch?|تشرفت بمعرفتك! هل تتكلم الإنجليزية؟|Tanıştığıma memnun oldum! İngilizce konuşuyor musun?' },
        { g: 'd_intro', who: 'B', x: 'A little bit. I\'m learning!|Un petit peu. J\'apprends !|Un poquito. ¡Estoy aprendiendo!|Um pouquinho. Estou aprendendo!|Ein bisschen. Ich lerne noch!|قليلًا. أنا أتعلم!|Biraz. Öğreniyorum!' },
        { g: 'd_restaurant', who: 'A', x: 'Hello, I would like a coffee, please.|Bonjour, je voudrais un café, s\'il vous plaît.|Hola, quisiera un café, por favor.|Olá, eu queria um café, por favor.|Hallo, ich hätte gern einen Kaffee, bitte.|مرحبًا، أريد قهوة من فضلك.|Merhaba, bir kahve istiyorum, lütfen.' },
        { g: 'd_restaurant', who: 'B', x: 'Sure! Anything else?|Bien sûr ! Autre chose ?|¡Claro! ¿Algo más?|Claro! Mais alguma coisa?|Gern! Sonst noch etwas?|بالتأكيد! شيء آخر؟|Tabii! Başka bir şey?' },
        { g: 'd_restaurant', who: 'A', x: 'No, thank you. That\'s all.|Non, merci. C\'est tout.|No, gracias. Eso es todo.|Não, obrigado. É só isso.|Nein, danke. Das ist alles.|لا، شكرًا. هذا كل شيء.|Hayır, teşekkürler. Hepsi bu.' },
        { g: 'd_restaurant', who: 'B', x: 'Here you go.|Voilà.|Aquí tiene.|Aqui está.|Bitte schön.|تفضل.|Buyurun.' },
        { g: 'd_restaurant', who: 'A', x: 'Thank you very much!|Merci beaucoup !|¡Muchas gracias!|Muito obrigado!|Vielen Dank!|شكرًا جزيلًا!|Çok teşekkür ederim!' },
        { g: 'd_help', who: 'A', x: 'Excuse me, can you help me?|Excusez-moi, pouvez-vous m\'aider ?|Disculpe, ¿puede ayudarme?|Com licença, pode me ajudar?|Entschuldigung, können Sie mir helfen?|عفوًا، هل يمكنك مساعدتي؟|Affedersiniz, bana yardım edebilir misiniz?' },
        { g: 'd_help', who: 'B', x: 'Yes, what do you need?|Oui, de quoi avez-vous besoin ?|Sí, ¿qué necesita?|Sim, do que você precisa?|Ja, was brauchen Sie?|نعم، ماذا تحتاج؟|Evet, neye ihtiyacınız var?' },
        { g: 'd_help', who: 'A', x: 'I can\'t find the train station.|Je ne trouve pas la gare.|No encuentro la estación de tren.|Não encontro a estação de trem.|Ich finde den Bahnhof nicht.|لا أجد محطة القطار.|Tren istasyonunu bulamıyorum.' },
        { g: 'd_help', who: 'B', x: 'No problem, I will show you.|Pas de problème, je vais vous montrer.|No hay problema, se la mostraré.|Sem problema, eu vou te mostrar.|Kein Problem, ich zeige es Ihnen.|لا مشكلة، سأريك.|Sorun değil, size göstereceğim.' }
      ]
    }
  ],

  words: {
    pronouns: [
      'I|Je|Yo|Eu|Ich|أنا|Ben',
      'You|Tu / Vous|Tú / Usted|Você|Du / Sie|أنتَ / أنتِ|Sen / Siz',
      'He|Il|Él|Ele|Er|هو|O (erkek)',
      'She|Elle|Ella|Ela|sie (Singular)|هي|O (kadın)',
      'We|Nous|Nosotros|Nós|Wir|نحن|Biz',
      'They|Ils / Elles|Ellos / Ellas|Eles / Elas|sie (Plural)|هم|Onlar'
    ],
    time: [
      'Today|Aujourd\'hui|Hoy|Hoje|Heute|اليوم|Bugün',
      'Tomorrow|Demain|Mañana|Amanhã|Morgen|غدًا|Yarın',
      'Yesterday|Hier|Ayer|Ontem|Gestern|أمس|Dün',
      'Now|Maintenant|Ahora|Agora|Jetzt|الآن|Şimdi',
      'Later|Plus tard|Más tarde|Mais tarde|Später|لاحقًا|Sonra',
      'Always|Toujours|Siempre|Sempre|Immer|دائمًا|Her zaman',
      'Never|Jamais|Nunca|Nunca|Nie|أبدًا|Asla',
      'Often|Souvent|A menudo|Frequentemente|Oft|غالبًا|Sık sık',
      'Sometimes|Parfois|A veces|Às vezes|Manchmal|أحيانًا|Bazen'
    ],
    home: [
      'House|Maison|Casa|Casa|Haus|بيت|Ev',
      'Room|Chambre|Habitación|Quarto|Zimmer|غرفة|Oda',
      'Door|Porte|Puerta|Porta|Tür|باب|Kapı',
      'Window|Fenêtre|Ventana|Janela|Fenster|نافذة|Pencere',
      'Bed|Lit|Cama|Cama|Bett|سرير|Yatak',
      'Table|Table|Mesa|Mesa|Tisch|طاولة|Masa',
      'Chair|Chaise|Silla|Cadeira|Stuhl|كرسي|Sandalye',
      'Light|Lumière|Luz|Luz|Licht|ضوء|Işık'
    ],
    food: [
      'Bread|Pain|Pan|Pão|Brot|خبز|Ekmek',
      'Water|Eau|Agua|Água|Wasser|ماء|Su',
      'Coffee|Café|Café|Café|Kaffee|قهوة|Kahve',
      'Milk|Lait|Leche|Leite|Milch|حليب|Süt',
      'Fruit|Fruit|Fruta|Fruta|Obst|فاكهة|Meyve',
      'Meat|Viande|Carne|Carne|Fleisch|لحم|Et',
      'Rice|Riz|Arroz|Arroz|Reis|أرز|Pirinç',
      'Fish|Poisson|Pescado|Peixe|Fisch|سمك|Balık'
    ],
    useful: [
      'Yes|Oui|Sí|Sim|Ja|نعم|Evet',
      'No|Non|No|Não|Nein|لا|Hayır',
      'Please|S\'il vous plaît|Por favor|Por favor|Bitte|من فضلك|Lütfen',
      'Thank you|Merci|Gracias|Obrigado|Danke|شكرًا|Teşekkürler',
      'Sorry|Désolé|Lo siento|Desculpe|Es tut mir leid|آسف|Özür dilerim',
      'Goodbye|Au revoir|Adiós|Tchau|Auf Wiedersehen|مع السلامة|Hoşça kal',
      'What|Quoi|Qué|O quê|Was|ماذا|Ne',
      'Where|Où|Dónde|Onde|Wo|أين|Nerede',
      'Why|Pourquoi|Por qué|Por quê|Warum|لماذا|Neden',
      'How|Comment|Cómo|Como|Wie|كيف|Nasıl'
    ],
    greetings: [
      'Good morning|Bonjour|Buenos días|Bom dia|Guten Morgen|صباح الخير|Günaydın',
      'Good evening|Bonsoir|Buenas tardes|Boa noite|Guten Abend|مساء الخير|İyi akşamlar',
      'Hi|Salut|Hola|Oi|Hallo|أهلًا|Selam',
      'How are you?|Comment ça va ?|¿Cómo estás?|Como vai?|Wie geht\'s?|كيف حالك؟|Nasılsın?',
      'I\'m fine.|Je vais bien.|Estoy bien.|Estou bem.|Mir geht\'s gut.|أنا بخير.|İyiyim.',
      'You\'re welcome.|De rien.|De nada.|De nada.|Gern geschehen.|على الرحب والسعة.|Rica ederim.',
      'Excuse me|Excusez-moi|Disculpe|Com licença|Entschuldigung|عفوًا|Affedersiniz'
    ]
  },

  quotes: [
    'Don\'t wait. The time will never be just right.|N\'attends pas. Le moment ne sera jamais parfait.|No esperes. El momento nunca será perfecto.|Não espere. O momento nunca será perfeito.|Warte nicht. Der perfekte Moment kommt nie.|لا تنتظر. لن يأتي الوقت المثالي أبدًا.|Bekleme. Zaman asla tam doğru olmayacak.',
    'Small steps every day.|De petits pas chaque jour.|Pequeños pasos cada día.|Pequenos passos todos os dias.|Jeden Tag kleine Schritte.|خطوات صغيرة كل يوم.|Her gün küçük adımlar.',
    'Mistakes show me where to go next.|Les erreurs me montrent où aller ensuite.|Los errores me muestran adónde ir.|Os erros me mostram para onde ir.|Fehler zeigen mir, wohin es weitergeht.|الأخطاء تريني إلى أين أذهب بعد ذلك.|Hatalar bana nereye gideceğimi gösterir.',
    'No matter how long it takes, I will reach my goals.|Peu importe le temps que cela prendra, j\'atteindrai mes objectifs.|No importa cuánto tarde, alcanzaré mis metas.|Não importa quanto tempo leve, vou alcançar meus objetivos.|Egal wie lange es dauert, ich werde meine Ziele erreichen.|مهما طال الوقت، سأحقق أهدافي.|Ne kadar sürerse sürsün, hedeflerime ulaşacağım.',
    'I learn a little every day.|J\'apprends un peu chaque jour.|Aprendo un poco cada día.|Aprendo um pouco todos os dias.|Ich lerne jeden Tag ein bisschen.|أتعلم قليلًا كل يوم.|Her gün biraz öğreniyorum.'
  ]
};
