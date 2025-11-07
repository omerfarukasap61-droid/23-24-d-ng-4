// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (4. Döngü Sınavı - 100 Soru)
const questions = [
    {
        qNumber: "1",
        question: "Hipoparatiroidzm (hipokalsemi) ile ilgili aşağıda yer alan bilgilerden yanlış olanı işaretleyin?",
        options: [
            "Bu bulgular tiroid yada paratiroid cerrahisi uygulamasından sonra bir saat içinde ortaya çıkar",
            "Korpopedal spazma laringeal spazm eşlik eder ve ölümcül olabilir",
            "Tedavisi İV ve oral yolla kalsiyum ve Vit D verilmesi şeklindedir",
            "Hipoparatiroidinin klinik bulguları ağız çevresi, parmak uçlarında hissizlik uyuşma, anksiyete depresyon, Chvostek bulgusu..., Trousseu bulgusu... görülebilir",
            "Sıklıkla tiroid ve paratiroid cerrahisi sonucudur"
        ],
        correctAnswer: "Bu bulgular tiroid yada paratiroid cerrahisi uygulamasından sonra bir saat içinde ortaya çıkar"
    },
    {
        qNumber: "2",
        question: "Sekonder hiperparatiroidizm ile ilgili aşağıda verilen bilgilerden yanlış olanı işaretleyin?",
        options: [
            "Uygulanacak cerrahi tedavi tüm paratiroid bezlerin çıkartılması şeklinde olmalıdır",
            "Artmış paratiroid hormonu fonksiyonu bir yıldan fazla devam ettiği durumlarda cerrahi tedavi gerekebilir",
            "Renal transplantasyondan sonra bir yıl süreyle otonomi kazanmış artmış paratiroid fonksiyonu devam edebilir",
            "Bulguları primer hiperparatiroidizm ile aynı karakterdedir",
            "Sekonder hiperparatiroidizm genellikle yapılan renal transplantasyonla böbrekten kalsiyum kaçağının düzeltilmesiyle ortaya çıkar"
        ],
        correctAnswer: "Uygulanacak cerrahi tedavi tüm paratiroid bezlerin çıkartılması şeklinde olmalıdır"
    },
    {
        qNumber: "3",
        question: "Hiperkalsemik kriz ile ilgili aşağıda verilen bilgilerden yanlış olanı işaretleyin?",
        options: [
            "Cerrahi tedavi ile olguların ancak yarısında başarılı bir kalsiyum kontrolü sağlanır",
            "Nadiren kan Ca seviyeleri 16-20Mg/dl düzeylerine çıkabilir ve bu durumda diyaliz gerekebilir",
            "Acil durum düzeltildikten sonra cerrahi tedavi uygulanır",
            "Daha çok paratiroid bezin kanserleri ve ve ailesel primer hiperparatiroidilerde ortaya çıkar",
            "Primer hiperparatiroidizmli hastalarda bazen bulantı kusma, bitkinlik, kas güçsüzlüğü, konfüzyon ve bilinç düzeyinde azalma şeklinde hiperkalsemik kriz görülebilir"
        ],
        correctAnswer: "Cerrahi tedavi ile olguların ancak yarısında başarılı bir kalsiyum kontrolü sağlanır"
    },
    {
        qNumber: "4",
        question: "Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
        options: [
            "E-cadherin delesyonu",
            "p53 delesyonu",
            "APC delesyonu",
            "COX-2 amplifikasyonu",
            "C-erb B2 overexpresyonu"
        ],
        correctAnswer: "E-cadherin delesyonu"
    },
    {
        qNumber: "5",
        question: "Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
        options: [
            "Pepsinojen",
            "Gastrik asit",
            "Mukus",
            "Gastrin",
            "Intrensek faktör"
        ],
        correctAnswer: "Pepsinojen"
    },
    {
        qNumber: "6",
        question: "Aşağıdakilerden hangisi Özofagus squamöz hücreli kanseri için risk faktörleri arasında değildir?",
        options: [
            "Obesite",
            "Alkol",
            "Sigara",
            "Tylosis",
            "Akalazya"
        ],
        correctAnswer: "Obesite"
    },
    {
        qNumber: "7",
        question: "Aşağıdakilerden hangisi özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
        options: [
            "pH metre",
            "Impedans",
            "Özofagus transit sintigrafisi",
            "Özofageal manometre",
            "Endoskopi"
        ],
        correctAnswer: "pH metre"
    },
    {
        qNumber: "8",
        question: "Aşağıdaki ifadelerden doğru olan ifadeyi işaretleyiniz",
        options: [
            "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için tüm kan tahlillerini istememiz gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için Bilgisayarlı Tomografi çektirmek gerekir",
            "Fizik muayeneye başlarken once palpasyon ile başlanır, sonra oskültasyon ve en son inspeksiyon yapılır",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için PET-BT çektirmek gerekir"
        ],
        correctAnswer: "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir"
    },
    {
        qNumber: "9",
        question: "Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir",
            "Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir",
            "Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir",
            "GİS kanamadan şüphelenilen hastalarda hematokezya ve ya melena olup olmadığı değerlendirilebilir",
            "İşlem öncesi hastaya muyenenin nasıl yapılacağı ve neden yapılacağı konusunda bilgi verilmelidir"
        ],
        correctAnswer: "GİS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir"
    },
    {
        qNumber: "10",
        question: "Aşağıdaki ifadelerden yanlış olanı işaretleyiniz",
        options: [
            "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir.",
            "Pankreas batın içerisinde retroperitoneal yerleşimli bir organımızdır.",
            "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir.",
            "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur",
            "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır"
        ],
        correctAnswer: "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir."
    },
    {
        qNumber: "11",
        question: "Meme kanseri ve memedeki lezyonlar ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Memede kitle ile başvuran 44 yaş kadın hastada... Luminal A meme kanseridir... Hasta için uygulanacak olan tedavi neoadjuvan kemoterapi ile başlamalıdır",
            "LCIS kanser öncüsü değildir, riskin arttığını gösterir. Tedavide yoğun izlem bir seçenek olduğu gibi bilateral total mastektomi de uygulanabilir.",
            "35 yaş kadın hastada... DCIS tespit edildi... Meme koruyucu cerrahi uygulanacak cerrahi tedavi için yeterlidir.",
            "Dens memeye sahip olmak, daha önce meme kanseri tanısı almak, ailede meme kanseri hikayesi olmak ve ileri yaş meme kanseri için risk faktörleridir.",
            "İnflamatuar meme kanseri deride kızarıklık ve lenfatik ödem ile gider, kötü prognozludur ve mastit ile karışabilir."
        ],
        correctAnswer: "Memede kitle ile başvuran 44 yaş kadın hastada... Luminal A meme kanseridir... Hasta için uygulanacak olan tedavi neoadjuvan kemoterapi ile başlamalıdır"
    },
    {
        qNumber: "12",
        question: "Memenin enfeksiyöz ve inflamatuar hastalıklarından olmayan hangisidir?",
        options: [
            "Memenin paget hastalığı",
            "Zuska hastalığı",
            "Zona Zoster",
            "Hidradenitis supurativa",
            "Mondor hastalığı"
        ],
        correctAnswer: "Memenin paget hastalığı"
    },
    {
        qNumber: "13",
        question: "Tarama amaçlı çekilen mamografisi BIRADS 1 olarak bildirilen hasta için aşağıdakilerden hangisi doğrudur?",
        options: [
            "Negatif demektir. Yıllık mamografi ile takibe devam edilir",
            "Yaklaşık % 2'lik malignite ihtimali vardır. Oran düşük olmakla beraber biyopsi alınması için yönlendirilir",
            "Malignite şüphesinin kuvvetli olduğunu gösterir. Biyopsi alınması için yönlendirilir.",
            "Yetersiz tetkik demektir. İleri merkezde mamografi konsülte edilmeli yada meme ultrasonografi ile desteklenmelidir",
            "Malignite ihtimali yoktur ancak yakın takip gerektiren benign lezyonlar mevcuttur. Ultrasonografi ile desteklenmeli, 4-6 ay sonra ultrasonografi ve yıllık mamografi ile takip edilmelidir."
        ],
        correctAnswer: "Negatif demektir. Yıllık mamografi ile takibe devam edilir"
    },
    {
        qNumber: "14",
        question: "I-Pankreas transplantasyonunun en önemli endikasyonu tip 1 DM'dir\nII- Böbrek yetmezliği olan DM hastalarında... böbrek nakli ile birlikte yapıldığında...\nIII-Pankreas nakli en sık izole pankreas nakli şeklinde yapılır...\nIV-Pankreas tercihen karın içerisine ve daha sık sağ tarafa yerleştirilir.\nV-Tip 2 DM olup İnsülin direnci düşük ve insülin üretimi az olan hastalarda...\nPankreas transplantasyonu hakkındaki... doğru olanların hepsinin... seçenek hangisidir?",
        options: [
            "I-II-IV-V",
            "I-II-III-IV-V",
            "I-II-III-IV",
            "I-II-V",
            "I-II-III-V"
        ],
        correctAnswer: "I-II-IV-V"
    },
    {
        qNumber: "15",
        question: "Hangisi laparoskopik ayarlanabilir gastrik bandın komplikasyonlarından değildir?",
        options: [
            "Stapler hattı kaçağı",
            "Prolapsus",
            "Bandın kayması",
            "Port enfeksiyonu",
            "Migrasyon"
        ],
        correctAnswer: "Stapler hattı kaçağı"
    },
    {
        qNumber: "16",
        question: "I-Perikist vücudun kiste karşı gösterdiği reaksiyon sonucu...\nII-E.granulosus'un neden olduğu kistler en sık akciğerde gözükür.\nIII-Kist hidatik çoğu zaman asemptomatiktir.\nIV-Laboratuvarda lökositoz ve eozinofili tablosu hakimdir.\nV-Serolojik testler... Negatif olması kist hidatik tanısını dışlar.\nKist hidatik... doğru olanların hepsinin... seçenek hangisidir?",
        options: [
            "I-III",
            "I-II-III-IV-V",
            "I-III-IV-V",
            "I-III-IV",
            "I-II-III-V"
        ],
        correctAnswer: "I-III"
    },
    {
        qNumber: "17",
        question: "62 yaşında... progresif karın ağrısı, bulantı ve kusma... 15 yıl önce geçirdiği kolesistektomi... en olası tanı nedir?",
        options: [
            "Intestinal obstrüksiyon",
            "Ülseratif kolit",
            "Irritabl barsak sendromu",
            "Akut apandisit",
            "Gastroenterit"
        ],
        correctAnswer: "Intestinal obstrüksiyon"
    },
    {
        qNumber: "18",
        question: "I-Intussusception\nII-Abdominal operasyon\nIII-Peritonit\nIV-Hipopotasemi\nV-Retroperitoneal kanama\nVI-Bezoar\nYukarıdakilerden paralitik ileus sebebi olanların hepsinin doğru belirtildiği şık hangisidir?",
        options: [
            "II-III-IV-V",
            "I-II-III-IV-V-VI",
            "III-IV-V",
            "I-IV-V",
            "I-V-VI"
        ],
        correctAnswer: "II-III-IV-V"
    },
    {
        qNumber: "19",
        question: "Karaciğerin kan akımı ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
        options: [
            "Portal hipertansiyon durumunda, normalde kapalı olan portokaval anastomozlar aktifleşerek özofagus varis kanamalarına yol açabilir.",
            "Karaciğerin kan akımı, vücut ağırlığına bağlı olarak değişir ve ortalama 50-150 ml/kg/dakika arasındadır",
            "Karaciğer kan akımının yaklaşık %75'i hepatik arter yoluyla sağlanır, geri kalan kısım ise portal venden gelir",
            "Portal ven; splanik alandan, mide, pankreas, dalak, ince bağırsak ve sağ kolonun kanını drene eder ve valv içerir",
            "Normal portal ven basıncı 10-15 mmHg arasındadır ve portal hipertansiyonda bu değer 5-10 mmHg seviyelerine düşer."
        ],
        correctAnswer: "Portal hipertansiyon durumunda, normalde kapalı olan portokaval anastomozlar aktifleşerek özofagus varis kanamalarına yol açabilir."
    },
    {
        qNumber: "20",
        question: "I-Tek veya multipl olabilir. Çoğunlukla sağ lobda yerleşir.\nII-Etken en sık entamoeba histolyticadır.\nIII-Batın içi enfeksiyonlar... immunsupresif alan hastalarda daha sık gözükür.\nIV-Tek, 5 cm'den küçük apselerde anatomik karaciğer rezeksiyonu ilk tercih edilen seçenektir.\nPiyojenik karaciğer apseleri... doğru olanların hepsinin yer aldığı seçenek... hangisidir?",
        options: [
            "I-III",
            "I",
            "I-IV",
            "II-III-IV",
            "I-II-III-V"
        ],
        correctAnswer: "I-III"
    },
    {
        qNumber: "21",
        question: "Anal fissür ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Çoğunlukla multipl olurlar.",
            "Distal anal kanal yassı epitelinin longitudinal olarak çatlamasıdır.",
            "Erkek ve kadınlar arasında eşit sıklıkta görülür. Daha çok 20-40 yaş aralığında gözükür",
            "Daha çok anal kanalın posterior orta hattında gözükür",
            "Patogenezinde sert feçes travması, iskemi ve internal anal sfinkter spazmı etkindir"
        ],
        correctAnswer: "Çoğunlukla multipl olurlar."
    },
    {
        qNumber: "22",
        question: "I-Internal hemoroid... squamoz epitelle örtülü bölgesinden gelişir.\nII-Kabızlık, diyare, gebelik, doğum vb... predispozasyon oluşturan faktörlerdendir.\nIII-Hemoroidal hastalıkta kanama parlak kırmızı renkli, genellikle ağrılı...\nIV-Evre 3 hemoroidal hastalıkta hemoroid pakeler sürekli dışarıda ve irreduktabldır.\nV-Hemoroidal hastalıkta tedavinin ana kuralı konstipasyonun... önlenmesidir...\nHemoroidal hastalık... doğru olanların hepsinin... seçenek hangisidir?",
        options: [
            "II, V",
            "I, II, V",
            "I, II, III, IV, V",
            "II, III, V",
            "II, III, IV, V"
        ],
        correctAnswer: "II, V"
    },
    {
        qNumber: "23",
        question: "Anal apse ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "En sık gözüken anal apse iskiorektal apsedir.",
            "Anal apse gelişen hastaların %15-40'ında fistül gelişir",
            "Anal apse acil cerrahi müdahale gerektiren bir durumdur. Apsenin hızlı ve doğru cerrahi teknikle boşaltılması gerekir.",
            "Erkek cinsiyette daha sık gözükür",
            "Anüs çevresinde bulunan salgı bezlerinin enfeksiyonundan kaynaklanır."
        ],
        correctAnswer: "En sık gözüken anal apse iskiorektal apsedir."
    },
    {
        qNumber: "24",
        question: "I- Kolon ve rektum kanserlerinde klinik genellikle nonspesifiktir...\nII-Kolon ve rektum rezeke edildikten sonra... Hartmann prosedürü olarak isimlendirilir.\nIII-Neoadjuvan kemoradyoterapi lokal ileri kolon kanserinde... başlangıç tedavisidir.\nIV-Sağ kolon kanserlerinde anemi... daha sık gözükür\nV-Hartmann prosedüründe kalıcı kolostomi açılır...\nKolorektal kanserler... doğru olanların hepsinin yer aldığı seçenek hangisidir?",
        options: [
            "I-II-IV",
            "I-II-III-IV-V",
            "I-II-III-IV",
            "I-IV-V",
            "II-III-IV"
        ],
        correctAnswer: "I-II-IV"
    },
    {
        qNumber: "25",
        question: "Sol kolon kanseri nedeni ile opere edilerek... tümörün submukozada olduğu... 23 lenf nodunda metastatik lenf nodu bulunmadığı bildiriliyor. Bu hastanın evresi nedir?",
        options: [
            "Evre 1",
            "Evre 2A",
            "Evre 3A",
            "Evre 3B",
            "Evre 2B"
        ],
        correctAnswer: "Evre 1"
    },
    {
        qNumber: "26",
        question: "Hangi fizik muayene bulgusu akut kolesistitte inspirasyonla artan sağ üst kadran palpasyon ağrısını gösterir?",
        options: [
            "Murphy",
            "Rovsing",
            "Mc Burney",
            "Psoas",
            "Cullen"
        ],
        correctAnswer: "Murphy"
    },
    {
        qNumber: "27",
        question: "Kan değerlerinde hipertiroidi saptanan hastada tiroit bezi ve nodüllerin fonksiyonel durumunu belirlemek amacıyla istenen görüntüleme yöntemi hangisidir?",
        options: [
            "Sintigrafi",
            "MR",
            "BT",
            "Usg",
            "Elastografi"
        ],
        correctAnswer: "Sintigrafi"
    },
    {
        qNumber: "28",
        question: "Gebelikte cerrahi gerektiren non-obstetrik akut batın patolojilerinden en sık görüleni hangisidir?",
        options: [
            "Akut Apandisit",
            "Akut Kolesistit",
            "İleus",
            "Divertikülit",
            "Akut Pankreatit"
        ],
        correctAnswer: "Akut Apandisit"
    },
    {
        qNumber: "29",
        question: "Diferansiye tiroid kanserlerinde, ameliyat sonrası uzun dönemde hastalık nüksü takibinde hangisi kullanılır?",
        options: [
            "Tiroglobulin",
            "Prokalsitonin",
            "Kalsitonin",
            "Tiroksin",
            "ACE"
        ],
        correctAnswer: "Tiroglobulin"
    },
    {
        qNumber: "30",
        question: "Akut apandisit geçirmesine karşın doğru tanı konulamayan... 3 hafta sonra... \"kahve çekirdeği\"... barsak içeriğinin cilde fistülize olduğu tespit ediliyor. ...yaklaşımda uygun olmaz?",
        options: [
            "Fistül bölgesine kolostomi torbası takılmalı ve oral antibiyotik tedavisi ile hasta ayaktan izlenmelidir.",
            "Hastaya hastane şartlarında yatılı olarak geniş spektrumlu antibiyotik tedavisi başlanmalıdır.",
            "Batında enfeksiyonun genişliği bilgisayarlı tomografi tetkiki ile değerlendirilmelidir.",
            "Hastanın oral beslenmesi kesilerek parenteral nütrisyon tedavisine geçilmeli...",
            "Yüksek debili fistüllerde hastanın enfeksiyon durumu kontrole alındıktan... bir ameliyat planlanmalıdır."
        ],
        correctAnswer: "Fistül bölgesine kolostomi torbası takılmalı ve oral antibiyotik tedavisi ile hasta ayaktan izlenmelidir."
    },
    {
        qNumber: "31",
        question: "Kronik hepatit C virüsü enfeksiyonuna bağlı gelişen karaciğer hasarı varlığında aynı anda görülme sıklığı yüksek olan tümörler aşağıdakilerin hangileridir?",
        options: [
            "Hepatoselüler karsinom ve intrahepatik kolanjioselüler karsinom",
            "Hepatoselüler karsinom ve ekstrahepatik kolanjioselüler karsinom",
            "Hepatoselüler karsinom ve nöroendokrin tümör metastazı",
            "Hepatoselüler karsinom ve kolorektal kanser metastazı",
            "Hepatoselüler karsinom ve lenfoma"
        ],
        correctAnswer: "Hepatoselüler karsinom ve intrahepatik kolanjioselüler karsinom"
    },
    {
        qNumber: "32",
        question: "Sağ üst kadran ağrısı... GGT, ALT ve AST değerleri... 300, 250 ve 280 U/L... beyaz küresi 25000... safra kesesi... duvar kalınlığı 7 mm... koledok çapı değerlendirilemiyor. ...yaklaşımlardan hangisi yanlıştır?",
        options: [
            "Hastaya oral ürnodeoksikolik asit tedavisi düzenlenip ayaktan takip edilmelidir.",
            "Hasta hastaneye yatırılarak intravenöz sıvı tedavisine başlanmalıdır",
            "Hasta hastaneye yatırılarak intravenöz antibiyotik tedavisine başlanmalıdır",
            "Hasta hastaneye yatırılarak klinik gözlem altında tutulmalı...",
            "Hastanın safra yollarında taş veya çamur olup olmadığı MRCP tetkiki ile değerlendirilmelidir."
        ],
        correctAnswer: "Hastaya oral ürnodeoksikolik asit tedavisi düzenlenip ayaktan takip edilmelidir."
    },
    {
        qNumber: "33",
        question: "Gebelikte hipertansiyonun en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Gestasyonel hipertansiyon",
            "Kronik hipertansiyon",
            "Delta hipertansiyonu",
            "Preeklampsi",
            "Süperempoze preeklampsi"
        ],
        correctAnswer: "Gestasyonel hipertansiyon"
    },
    {
        qNumber: "34",
        question: "Aşağıdakilerden hangisi ağır preeklampsi-hafif preeklampsi ayırımında kullanılmaz?",
        options: [
            "Proteinüri miktarı",
            "Trombosit sayısı",
            "Serum Kreatinin değeri",
            "Sistolik Tansiyon değeri",
            "Aspartat Aminotransferaz değeri"
        ],
        correctAnswer: "Proteinüri miktarı"
    },
    {
        qNumber: "35",
        question: "Son adet tarihine göre 17. gebelik haftasında olan ve su gelişi... vajinal ph 8... hangisi mevcut gebelik haftasında hasta için uygun değildir?",
        options: [
            "Fetal akciğer matürasyonu için deksametazon yapılabilir",
            "Gebeliğin terminasyonu seçeneği sunulabilir",
            "Hospitalizisyon yapılıp antibiyotik başlanabilir.",
            "Hospitalizasyon yapılıp uterin hassasiyet takibi yapılabilir",
            "Hospitalizasyon yapılıp gün aşırı akut faz reaktan takibi yapılabilir"
        ],
        correctAnswer: "Fetal akciğer matürasyonu için deksametazon yapılabilir"
    },
    {
        qNumber: "36",
        question: "Görmüş olduğunuz NST paterni aşağıdakilerden hangisi ile uyumludur?",
        options: [
            "Geç deselerasyon",
            "Akselerasyon",
            "Erken deselerasyon",
            "Variabl (değişken) deselerasyon",
            "Fetal bradikardi"
        ],
        correctAnswer: "Geç deselerasyon"
    },
    {
        qNumber: "37",
        question: "Aşırı aktif mesanenin olmazsa olmaz komponentleri hangi şıkta doğru verilmiştir?\nI. Sık idrara çıkma\nII. Sıkışma hissi\nIII. Stres üriner inkontinans\nIV. Urge üriner inkontinans",
        options: [
            "I-II",
            "II-IV",
            "I-II-III",
            "I-II-IV",
            "I-II-III-IV"
        ],
        correctAnswer: "I-II"
    },
    {
        qNumber: "38",
        question: "Reprodüktif dönemdeki bir kadının vajinal ph'sı kaçtır?",
        options: [
            "3.5-4.5",
            "5-6",
            "6-7",
            "7-8",
            "8-10"
        ],
        correctAnswer: "3.5-4.5"
    },
    {
        qNumber: "39",
        question: "Aşağıdakilerden hangisi Tokolitik amaçlı kullanılmaz?",
        options: [
            "Misoprostol",
            "Atosiban",
            "Nifedipin",
            "Indometazin",
            "Ritodrin"
        ],
        correctAnswer: "Misoprostol"
    },
    {
        qNumber: "40",
        question: "Döllenmeden sonra uterusa implante olan yapı aşağıdakilerden hangisidir?",
        options: [
            "Blastosist",
            "Zigot",
            "Morula",
            "Blastomer",
            "Gastrula"
        ],
        correctAnswer: "Blastosist"
    },
    {
        qNumber: "41",
        question: "Hangi jinekolojik kansere karşı aşı geliştirme çalışmaları yapılmaktadır?",
        options: [
            "Serviks",
            "Tuba",
            "Endometrium",
            "Vulva",
            "Over"
        ],
        correctAnswer: "Serviks"
    },
    {
        qNumber: "42",
        question: "Aşağıdakilerden hangisi invaziv serviks kanseri için uyarıcı olacak kolposkopi bulgularından değildir?",
        options: [
            "Ektropion",
            "Servikste kıvrımlı, düzensiz seyir gösteren atipik damarlar",
            "Temasta kanamalı, ülsere, düzensiz alan varlığı",
            "Lugol negatif alanlar",
            "Asetik asit ile beyaz boyanan alanlar"
        ],
        correctAnswer: "Ektropion"
    },
    {
        qNumber: "43",
        question: "Döllenmeden sonra uterusa implante olan yapı aşağıdakilerden hangisidir?",
        options: [
            "Blastosist",
            "Zigot",
            "Morula",
            "Blastomer",
            "Gastrula"
        ],
        correctAnswer: "Blastosist"
    },
    {
        qNumber: "44",
        question: "Fetal kalp atım hızı paternleri ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "Normal bazal seviyer 110-160 bpm arasındadır",
            "Non-Stress Test (NST) de akselerasyon olması fetal distresi gösterir.",
            "NST de variable deselerasyon olması fetal iyilik halinin devam ettiğini gösterir",
            "NST de geç deselerasyon olması fetal iyilik halinin devam ettiğini gösterir",
            "NST de erken deselerasyon olması fetal iyilik halinin bozulduğunu gösterir"
        ],
        correctAnswer: "Normal bazal seviyer 110-160 bpm arasındadır"
    },
    {
        qNumber: "45",
        question: "Aşağıdakilerden hangisi doğal aile planlaması yöntemidir?",
        options: [
            "Koitus interruptus",
            "Spermisid",
            "Deri altı implant",
            "Kondom",
            "Servikal kap"
        ],
        correctAnswer: "Koitus interruptus"
    },
    {
        qNumber: "46",
        question: "Aktif vajinal kanama nedeni ile acile başvuran 30 haftalık gebeliği olan hastanın plasenta previa tanısı takipli olduğu öğrenilmiş olup bu hastanın ilk müdahalesinde aşağıdakilerden hangisi yapılmamalıdır?",
        options: [
            "Vajinal tuşe ile servikal açıklık değerlendirilir",
            "Kan hazırlatılır",
            "Damar yolu açılır",
            "İdrar sondası takılır",
            "Fetal kardiak aktivite takibi yapılır"
        ],
        correctAnswer: "Vajinal tuşe ile servikal açıklık değerlendirilir"
    },
    {
        qNumber: "47",
        question: "Aşağıdakilerden hangisi omuz takılması için risk faktörü değildir?",
        options: [
            "Preeklampsi",
            "Fetal makrozomi",
            "Maternal diyabet",
            "Postterm gebelik",
            "Multiparite"
        ],
        correctAnswer: "Preeklampsi"
    },
    {
        qNumber: "48",
        question: "İkiz gebeliğin prenatal tanısında en uygun tanı yöntemi hangisinde doğru verilmiştir?",
        options: [
            "Ultrason",
            "X-ray",
            "MR",
            "Kan HCG testi",
            "Serbest fetal DNA testi"
        ],
        correctAnswer: "Ultrason"
    },
    {
        qNumber: "49",
        question: "Aşağıdakilerden hangisi monokoryonik ikizlere özel gebelik komplikasyonlarından biri değildir?",
        options: [
            "Preterm eylem",
            "TTTS",
            "Yapışık ikiz",
            "Diskordans",
            "TAPS"
        ],
        correctAnswer: "Preterm eylem"
    },
    {
        qNumber: "50",
        question: "Gebelikte plazma relaksin hormonunun en yüksek olduğu gebelik haftası hangisinde doğru verilmiştir?",
        options: [
            "8-12",
            "16-20",
            "24-28",
            "32-34",
            "38-40"
        ],
        correctAnswer: "8-12"
    },
    {
        qNumber: "51",
        question: "Doğum eyleminde kasılmayı kontrol eden oksitosin hormonu primer olarak nereden sentezlenir?",
        options: [
            "Maternal arka hipofiz",
            "Plasenta",
            "Hipotalamus",
            "Over",
            "Fetal sürrenal"
        ],
        correctAnswer: "Maternal arka hipofiz"
    },
    {
        qNumber: "52",
        question: "76 yaşında... postmenopozal lekelenme... smear sonucu AGUS... endometrial kavitede yaklaşık 30 mm kalınlık, her iki overde 3 cm solid kitle... Tanısal değerlendirme açısından... hangisi öncelikle önerilmelidir?",
        options: [
            "Endometrial/Endoservikal/servikal biyopsi",
            "Kolposkopi",
            "Pelvik MRG",
            "Pelvik BT",
            "Sonohisterografi"
        ],
        correctAnswer: "Endometrial/Endoservikal/servikal biyopsi"
    },
    {
        qNumber: "53",
        question: "Aşağıdakilerden hangisi servikal hastalık tarama yöntemlerinden biri değildir?",
        options: [
            "Collins test",
            "HPV test",
            "Kolposkopi",
            "Surepath testi",
            "Thinprep testi"
        ],
        correctAnswer: "Collins test"
    },
    {
        qNumber: "54",
        question: "Aşağıdakilerden hangisi postpartum kanamanın predispozan faktörlerinden biri değildir?",
        options: [
            "1500 gram bebek doğurma",
            "Uzamış eylem",
            "Term ikiz doğum",
            "Presipite eylem",
            "IVF gebelik"
        ],
        correctAnswer: "1500 gram bebek doğurma"
    },
    {
        qNumber: "55",
        question: "Doğum sonu gelişen vulvar hematomda en sık görülen semptom hangisinde doğru verilmiştir?",
        options: [
            "Ağrı",
            "Kanama",
            "Konstipasyon",
            "Üriner retansiyon",
            "Akıntı"
        ],
        correctAnswer: "Ağrı"
    },
    {
        qNumber: "56",
        question: "Aşağıdakilerden hangisi endometritin ana bulgularından değildir?",
        options: [
            "Göğüs ağrısı",
            "Ateş",
            "Hassas ve yumuşak uterus",
            "Pürülan loşi",
            "Karın ağrısı"
        ],
        correctAnswer: "Göğüs ağrısı"
    },
    {
        qNumber: "57",
        question: "Aşağıdaki puerperal ateş nedenlerinden hangisi en sık görülür?",
        options: [
            "Angorjman",
            "Mastit",
            "Atelektazi",
            "Endomyometrit",
            "Tromboflebit"
        ],
        correctAnswer: "Angorjman"
    },
    {
        qNumber: "58",
        question: "Postmenapozal kanama ayırıcı tanısında aşağıdakilerden hangisi düşünülmez?",
        options: [
            "Fibromyalji",
            "Atrofi",
            "Polip",
            "Endometrial kanser",
            "Hormonal etki"
        ],
        correctAnswer: "Fibromyalji"
    },
    {
        qNumber: "59",
        question: "Aşağıdakilerden hangisi disfonksiyonel uterin kanamanın medikal tedavisinde kullanılmaz?",
        options: [
            "Metotrexat",
            "NSAİİ",
            "Oral progestin",
            "KOK",
            "Etamsilat"
        ],
        correctAnswer: "Metotrexat"
    },
    {
        qNumber: "60",
        question: "Serbest fetal DNA analizi için aşağıdaki ifadelerden hangisi yanlış olarak verilmiştir?",
        options: [
            "Test sonucunun negatif gelmesi bebeğin normal olduğunu gösterir.",
            "Gebelik sırasında plasentadan anne kanına geçen ve hücre içerisinde bulunmayan serbest olarak saptanan genetik materyaldir.",
            "DNA'nın esas kaynağının plasentadaki sitsityotrofoblastların apopitozu olduğu düşünülmektedir.",
            "Gebelikte genellikle 9. haftadan sonra saptanabilmektedir",
            "Rh faktör taraması amacıyla da kullanılabilir."
        ],
        correctAnswer: "Test sonucunun negatif gelmesi bebeğin normal olduğunu gösterir."
    },
    {
        qNumber: "61",
        question: "Sezaryen sectio için aşağıdaki bulgulardan hangisi bir endikasyon oluşturmaz?",
        options: [
            "Multipar bir gebenin 35 yaşında olması",
            "Tokografik değerlendirmede geç deselerasyon saptanması",
            "Plasenta dekolmanı",
            "Plasenta previa totalis",
            "Makat prezentasyonunda fetüs"
        ],
        correctAnswer: "Multipar bir gebenin 35 yaşında olması"
    },
    {
        qNumber: "62",
        question: "Ultrasonografik olarak fetüste ense kalınlığı (NT) ölçümünde belirgin bir artış saptanması aşağıdaki hangi hastalıkları düşündürmez?",
        options: [
            "Erken membran rüptürü",
            "Fetal kardiyak defekt",
            "Fetal kromozomal anomaliler",
            "Genetik sendromlar",
            "İntrauterin enfeksiyonlar"
        ],
        correctAnswer: "Erken membran rüptürü"
    },
    {
        qNumber: "63",
        question: "Sağlık Bakanlığı Gebe Takip Kılavuzuna göre hangi gebenin bir üst kuruluşa sevk edilmesi gerekmemektedir?",
        options: [
            "Gebenin bir önceki gebeliğinde abortus öyküsü alması",
            "Gebenin hemoglobin değeri < 7 g/dl",
            "Gebede HPV (+) ve sitoloji anormal",
            "Gebenin hemoglobin değeri 14.6 g/dl",
            "Gebe tansiyonunun 160/110 mmHg olarak ölçülmesi"
        ],
        correctAnswer: "Gebenin bir önceki gebeliğinde abortus öyküsü alması"
    },
    {
        qNumber: "64",
        question: "Aşağıdakilerden hangisi idrarın boşaltılmasıyla ilgili belirtilerden birisi değildir?",
        options: [
            "Noktüri",
            "Zayıf idrar akımı",
            "Kesintili idrar akımı",
            "Terminal damlama",
            "İdrara geç başlayabilme"
        ],
        correctAnswer: "Noktüri"
    },
    {
        qNumber: "65",
        question: "Alt üriner sistem disfonksiyonları ile ilgili doğru tanımlama hangisidir?",
        options: [
            "Kadınlarda vaskülarize olan sağlıklı üretral mukoza ve submukoza kontinansa katkı sağlar",
            "Normal mesane döngüsünün büyük kısmını boşaltım fazı oluşturur.",
            "Mesanenin depolama fazında baskın olarak parasempatik etki mevcuttur.",
            "Kronik kabızlık ve ağır egzersiz sıkışma tipi inkontinans için birer risk faktörü olarak sıralanamaz.",
            "İnkontinans hastalarının değerlendirilmesinde üroflowmetrenin tanısal değeri yoktur"
        ],
        correctAnswer: "Kadınlarda vaskülarize olan sağlıklı üretral mukoza ve submukoza kontinansa katkı sağlar"
    },
    {
        qNumber: "66",
        question: "Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Struvite taşlarında altta yatan herhangi bir bakteriyel etken yoktur",
            "Benign prostat hiperplazisi mesane taşlarının etiyopatogenezinde yer alır",
            "Tanı tetkiklerinden olan ultrasonografi çocuklarda ve gebelerde ilk seçenektir.",
            "Magnezyum, sitrat, sülfatlar taş oluşumunu inhibe eden moleküllerdir.",
            "Saf ürik asit, ksantin, dihidroksi adenin radyolusent taşlar arasında yer almaktadır."
        ],
        correctAnswer: "Struvite taşlarında altta yatan herhangi bir bakteriyel etken yoktur"
    },
    {
        qNumber: "67",
        question: "Üreter taşlarının tedavi seçeneklerinden olmayan hangisidir?",
        options: [
            "Perkütan nefrolitotomi",
            "Medikal tedavi verilerek konservatif yaklaşım",
            "ESWL",
            "Üreterorenoskop ile endoskopik taş tedavisi",
            "Laparoskopik üreterolitotomi"
        ],
        correctAnswer: "Perkütan nefrolitotomi"
    },
    {
        qNumber: "68",
        question: "Konjenital üriner sistem anomalileri ile ilgili doğru ifade aşağıdaki hangisidir?",
        options: [
            "Hipospadias olgularında prepisyum defekti ve peniste eğrilik (kordi) eşlik edebilir.",
            "Ekstrofia vezikaliste mesane tabanı ve trigon gelişmemiştir.",
            "Böbrek malrotasyonları üreteropelvik bileşke darlığı ile beraber görülmez",
            "Posterior üretral valv erkek ve kız çocuklarda görülen bir konjenital üretra anomalisidir.",
            "Konjenital üreteropelvik darlıkta hidronefroz beklenen bir bulgu değildir."
        ],
        correctAnswer: "Hipospadias olgularında prepisyum defekti ve peniste eğrilik (kordi) eşlik edebilir."
    },
    {
        qNumber: "69",
        question: "İnmemiş testis ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Retraktil testisin öncelikli tedavisi orşiopeksidir",
            "İnfertilite ve kanser gelişim riski inmemiş testise eşlik eder",
            "İnmemiş testisler palpe edilebilen ve palpe edilemeyen şeklinde 2 ana gruba ayrılırlar.",
            "Tanı ve sınıflamada esas yöntem fizik muayenedir.",
            "Ektopik testis bir inmemiş testis türüdür."
        ],
        correctAnswer: "Retraktil testisin öncelikli tedavisi orşiopeksidir"
    },
    {
        qNumber: "70",
        question: "Hipospadias ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Perineal hipospadias ile ambigius genitalya arasında ilişki yoktur.",
            "Hipospadias olgularının büyük çoğunluğunu distal (anterior) hipospadiaslar oluşturur.",
            "İnmemiş testis ve inguinal herni en sık eşlik eden anomaliler arasında yer alır.",
            "Cerrahi onarım sırasında penil, prepüsyal ve skrotal cilt ile serbest greftler kullanılmaktadır",
            "Perineal hipospadiasta interseks durumu araştırılmalıdır."
        ],
        correctAnswer: "Perineal hipospadias ile ambigius genitalya arasında ilişki yoktur."
    },
    {
        qNumber: "71",
        question: "Sistoskopi endikasyonlarından olmayan hangisidir?",
        options: [
            "Böbreğe perkütan nefrostomi konulması amacıyla",
            "Mesaneden histolojik ve sitolojik örnek almak amacıyla",
            "Üreteral kateter veya stent yerleştirmek amacıyla",
            "Makroskopik veya mikroskobik hematüride tanı amacıyla",
            "Üst üriner sistemi retrograd pyelografi ile görüntülemek amacıyla"
        ],
        correctAnswer: "Böbreğe perkütan nefrostomi konulması amacıyla"
    },
    {
        qNumber: "72",
        question: "Aşağıdaki ilaç gruplarından hangisi Benign Prostat Hiperplazisi (BPH)'nin semptomatik tedavisinde kullanılmamaktadır?",
        options: [
            "Antienflamatuarlar",
            "Alfablokörler",
            "Antimuskarinikler",
            "5 alfa redüktaz enzim inhibitörleri",
            "PDE5 enzim inhibitörleri"
        ],
        correctAnswer: "Antienflamatuarlar"
    },
    {
        qNumber: "73",
        question: "BPH ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "BPH ayırıcı tanısında Mesane kanseri, prostatit ve nörojenik mesane gibi hastalıklar olabilir.",
            "Medikal tedavide sık kullanılan alfa-blokör ilaçlar hastalığın progresyonunu yavaşlatırlar.",
            "6 aydan uzun süredir 5-alfa redüktaz inhibitörü kullanan hastaların serum PSA değerlerinde bir değişiklik olmaz.",
            "BPH tedavisinde ilk seçenek TUR-P operasyonudur.",
            "Yaş ilerledikçe leyding hücrelerinden salgılanan testosteron düzeyleri azaldığından prevalansı da azalmaktadır."
        ],
        correctAnswer: "BPH ayırıcı tanısında Mesane kanseri, prostatit ve nörojenik mesane gibi hastalıklar olabilir."
    },
    {
        qNumber: "74",
        question: "AAST renal hasar dereceleme skalasına göre aşağıdakilerden hangisi doğru değildir?",
        options: [
            "Grade III böbrek yaralanmasında idrar ekstravazasyonu olur.",
            "Grade I böbrek yaralanması subkapsüler hematomu tanımlar.",
            "Grade II böbrek yaralanmasında korteks laserasyonu 1 cm'den küçüktür.",
            "Renal pedikül kopması Grade V olarak sınıflandırılır.",
            "İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır."
        ],
        correctAnswer: "Grade III böbrek yaralanmasında idrar ekstravazasyonu olur."
    },
    {
        qNumber: "75",
        question: "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
        options: [
            "Penil fraktür olgularında penis sağlam kavernöz cisim kısmına doğru eğilmiştir.",
            "Posterior üretra travmasının en sık nedeni iyatrojenik travmalardır.",
            "Mesanenin peritoneal yüzündeki büyük rüptürler geniş lümenli sonda ile konservatif tedavi edilebilir.",
            "Üreter travmalarının çoğu ateşli silah yaralanmaları nedeniyle gelişir.",
            "Derece 3 böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır."
        ],
        correctAnswer: "Penil fraktür olgularında penis sağlam kavernöz cisim kısmına doğru eğilmiştir."
    },
    {
        qNumber: "76",
        question: "6 yaşında nonspesifik toplum kökenli üriner sistem enfeksiyonu gelişen bir kız çocuğunda ÜSE tedavisinde aşağıdaki antibiyotiklerin hangisi belirtilen dozlarda kullanılamaz?",
        options: [
            "Siprofloksasin 5-10mg/kg/gün",
            "Seftriakson 50-75 mg/kg/gün",
            "Trimetoprim/Sulfametaksazol 8mg/kg/gün",
            "Sefuroksim 20-40 mg/kg/gün",
            "Gentamisin 5-7.5 mg/kg/gün"
        ],
        correctAnswer: "Siprofloksasin 5-10mg/kg/gün"
    },
    {
        qNumber: "77",
        question: "Aşağıdakilerden hangisi Yenidoğan dönemi Üriner Sistem Enfeksiyonu (ÜSE) bulgularından değildir?",
        options: [
            "Dizüri",
            "Uzamış sarılık",
            "Hipotermi",
            "Ateş",
            "Kusma"
        ],
        correctAnswer: "Dizüri"
    },
    {
        qNumber: "78",
        question: "Aşağıdaki CYBE'dan hangisinde yapılan fizik muayenede genital bölgede bulunan papüller zaman içinde tipik olarak ortası çökük veziküller şeklini alarak sonrasında ülserleşir?",
        options: [
            "Genital Herpes",
            "Şankroid",
            "Lenforonuloma Venerum",
            "Genital Sfiliz",
            "Conduloma Accuminata"
        ],
        correctAnswer: "Genital Herpes"
    },
    {
        qNumber: "79",
        question: "Aşağıdakilerden hangisi Cinsel yolla bulaşan enfeksiyonlardan (CYBE) Lenfogronulama Venerum'a neden olan patojendir?",
        options: [
            "Clamydia Trachomatis",
            "Treponema Pallidum",
            "Human Papilloma Virus (özellikle Tip 6 ve Tip 11)",
            "Herpes Simpleks Virüs",
            "Heamophilus Ducrei"
        ],
        correctAnswer: "Clamydia Trachomatis"
    },
    {
        qNumber: "80",
        question: "UÇEP 2020'de Obstrüktif Üropati ile ilişkilendirilmeyen semptom hangisidir?",
        options: [
            "Pollaküri",
            "Kolik ağrı",
            "Pelvik kitle",
            "İdrar retansiyonu",
            "Karında kitle"
        ],
        correctAnswer: "Pollaküri"
    },
    {
        qNumber: "81",
        question: "Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi doğru değildir?",
        options: [
            "Akut üriner retansiyonlar genellikle asemptomatiktir",
            "Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir",
            "Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmeli",
            "BPH'ya bağlı infravezikal obstrüksiyon karında kitleye ve kronik böbrek yetmezliğine neden olabilir",
            "Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır"
        ],
        correctAnswer: "Akut üriner retansiyonlar genellikle asemptomatiktir"
    },
    {
        qNumber: "82",
        question: "Testis tümörleri ile ilgili aşağıdaki histolojik tiplerden hangileri non-seminom sınıfına girer?",
        options: [
            "Hepsi",
            "Teratom, Yolk sac tümörü",
            "Koryokarsinom, Embriyonal karsinom",
            "Seminom, Yolk Sac tümörü",
            "Teratokarsinom"
        ],
        correctAnswer: "Hepsi"
    },
    {
        qNumber: "83",
        question: "Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
        options: [
            "AFP tüm hastaların %50-70'inde yükselir, seminomda yükselmez",
            "hCG tüm hastaların %40-60'ında yükselir, seminomda yükselmez",
            "Serum yarılanma ömrü AFP=3-4 gün, HCG=2-3 gündür",
            "hCG koryokarsinomlarda %70, LDH sadece seminomlarda yükselir",
            "Yolk sac tümöründe sadece AFP yükselir"
        ],
        correctAnswer: "AFP tüm hastaların %50-70'inde yükselir, seminomda yükselmez"
    },
    {
        qNumber: "84",
        question: "Prostat kanseri ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür",
            "Prostat kanserleri sıklıkla osteoklastik kemik metastazı yaparlar",
            "Prostat kanserlerinin en sık semptomu ağrısız hematüridir.",
            "Prostat kanserleri için en önemli risk faktörü sigaradır.",
            "Orşiektominin prostat kanseri tedavisinde yeri yoktur."
        ],
        correctAnswer: "Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür"
    },
    {
        qNumber: "85",
        question: "Aşağıdakilerden hangisi prostat kanserinde nüks ve metastazları tespit etmede duyarlılık ve özgüllüğü en yüksek yöntemdir?",
        options: [
            "Ga-68 PSMA PET",
            "Multiparametrik Prostat MR",
            "Tüm vucut kemik sintigrafisi",
            "Bilgisayarlı Tomografi",
            "Tüm vucut MR"
        ],
        correctAnswer: "Ga-68 PSMA PET"
    },
    {
        qNumber: "86",
        question: "Hangisi metastatik böbrek tümörlerinin tedavisinde kullanılan ajanlardan değildir?",
        options: [
            "Docetaksel",
            "IL-2",
            "INF-alfa",
            "Sunitinib",
            "Pazopanib"
        ],
        correctAnswer: "Docetaksel"
    },
    {
        qNumber: "87",
        question: "Aşağıdakilerden hangisi böbrek tümörleri için doğrudur?",
        options: [
            "Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır",
            "Böbrek tümörlerinin cerrahi tedavisinde rutin olarak adrenalektomi yapılır",
            "Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır",
            "Nefron koruyucu cerrahinin günümüzde böbrek tümörlerinin cerrahi tedavisinde yeri yoktur",
            "Wilms tümörü benign karakterli kitlelerdendir"
        ],
        correctAnswer: "Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır"
    },
    {
        qNumber: "88",
        question: "Aşağıdakilerden hangisi hematüri ile ilgili doğru bir tanımlamadır?",
        options: [
            "Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir",
            "Ağrısız hematüri sıklıkla patolojik bir duruma bağlı değildir.",
            "Üst üriner sistem tümörlerinde hematüri beklenen bir semptom değildir.",
            "Yaşlı erkeklerde hematürinin en sık sebebi hematolojik bozukluklardır.",
            "Renal ven trombozunda hematüri beklenen bir bulgu değildir."
        ],
        correctAnswer: "Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir"
    },
    {
        qNumber: "89",
        question: "Testis torsiyonları için aşağıdakilerden hangisi yanlıştır?",
        options: [
            "Testis torsiyonu antibiyotiklerle tedavi edilir.",
            "Ekstravaginal torsiyon doğum öncesi veya doğum sonrası ilk 30 günlük dönemde görülür.",
            "İntravaginal torsiyon en sık 10-14 y arasında gözlenir.",
            "Testis torsiyonunda Phren bulgusu negatiftir.",
            "Testis torsiyonun da travmalar predispozan rol oynayabilirler."
        ],
        correctAnswer: "Testis torsiyonu antibiyotiklerle tedavi edilir."
    },
    {
        qNumber: "90",
        question: "Aşağıdakilerden hangisi mesane tümörleri ile ilgili olarak doğru bir tanımlamadır.",
        options: [
            "En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır",
            "Shistosomisis hematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörü değildir.",
            "En sık görülen primer semptomlar dizüri, pollaküri ve urgencydir.",
            "İVP mesane tümörlerinin tanısında günümüzde sık kullanılan görüntüleme yöntemlerinden biridir.",
            "Tanısal değerlendirmede sistoskopinin yeri yoktur."
        ],
        correctAnswer: "En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır"
    },
    {
        qNumber: "91",
        question: "Pelvik ağrı ile ilişkilendirilmiş \"çekirdek hastalık\" veya \"klinik problem\" başlıkları içinde \"acil durumu tanımlayarak ilk tedavisini yapabilmeli, gerektiğinde uzmana yönlendirebilmeli\" düzeyine de sahip olan seçeneği bulunuz (UÇEP-2020 kapsamında)!",
        options: [
            "Üriner sistem taş hastalığı",
            "üriner sistem enfeksiyonları",
            "premenstrüel sendrom",
            "pelvik enflamatuvar hastalık",
            "pelvik ağrı sendromu"
        ],
        correctAnswer: "Üriner sistem taş hastalığı"
    },
    {
        qNumber: "92",
        question: "Skrotum içinde yer alan kitlenin intratestiküler olduğu ortaya konulursa akla gelmesi gereken durum nedir?",
        options: [
            "testis tümörü",
            "inguinal herni",
            "varikosel",
            "hidrosel",
            "spermatik kord kisti"
        ],
        correctAnswer: "testis tümörü"
    },
    {
        qNumber: "93",
        question: "Erkekte erektil disfonksiyon varlığında yardım alınabilecek uzmanlık dalları ile ilgili verilenler içinde yanlış ifade içereni seçiniz!",
        options: [
            "madde kullanımı ile erektil disfonksiyon arasında ilişki yoktur",
            "endokrinolojik patolojiler erektil disfonksiyon nedeni olabilir",
            "nörolojik patolojilerin erektil fonksiyonu olumsuz yönde etkileyemeyeceği iddia edilemez",
            "erektil disfonksiyon kardiyolojik patolojilerin ilk bulgusu olabilir",
            "erektil disfonksiyonun nedeni psikiyatrik bozukluklar olabilir"
        ],
        correctAnswer: "madde kullanımı ile erektil disfonksiyon arasında ilişki yoktur"
    },
    {
        qNumber: "94",
        question: "Erkekte fertilite potansiyelini olumsuz yönde etkileyebilecek durumların dışında kalan seçeneği bulunuz!",
        options: [
            "egzersiz",
            "sigara",
            "alkol",
            "obezite",
            "inmemiş testis öyküsü"
        ],
        correctAnswer: "egzersiz"
    },
    {
        qNumber: "95",
        question: "Multikistik displastik böbrek için aşağıdakilerden hangisi doğrudur?",
        options: [
            "Sıklıkla tek taraflıdır",
            "Böbrek fonksiyonu normaldir.",
            "İleri yaşda görülür.",
            "Malignite potansiyeli vardır.",
            "Genetik geçişlidir."
        ],
        correctAnswer: "Sıklıkla tek taraflıdır"
    },
    {
        qNumber: "96",
        question: "Ani başlangıçlı şiddetli pelvik ağrısı olan 25 yaşındaki kadın hastada birinci basamak görüntüleme yöntemi olarak hangisini kullanırsınız?",
        options: [
            "Ultrasonografi",
            "Manyetik rezonans görüntüleme",
            "Direkt üriner sistem grafisi",
            "Ayakta direkt batın grafisi",
            "Bilgisayarlı tomografi"
        ],
        correctAnswer: "Ultrasonografi"
    },
    {
        qNumber: "97",
        question: "Akut kolesistit düşünülen hastada ilk kullanılacak görüntüleme yöntemi hangisidir?",
        options: [
            "Ultrasonografi",
            "Yatarak batın grafisi",
            "Bilgisayarlı Tomografi",
            "Ayakta batın grafisi",
            "MR Kolanjiyopankreatikografi"
        ],
        correctAnswer: "Ultrasonografi"
    },
    {
        qNumber: "98",
        question: "40 yaşında sağ memeden spontan kanlı meme başı akıntısı olan kadında ilk istenecek radyolojik tetkik ne olmalıdır?",
        options: [
            "Mamografi",
            "Meme ultrasonografisi",
            "Duktografi",
            "Kontrastlı Meme MRG",
            "Difüzyon MRG"
        ],
        correctAnswer: "Mamografi"
    },
    {
        qNumber: "99",
        question: "Dizüri şikayeti olan ve üriner sistem enfeksiyonu tanısı düşünülen bir hasta hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Anatomik veya fonksiyonel ürogenital sistem anomalileri enfeksiyonlar için risk faktörü değildir.",
            "Etken olarak anaerob bakteriler düşünüldüğünde suprapubik aspirasyon yöntemi ile idrar örneği alınmalıdır.",
            "Oda sıcaklığında (15-25°C) iki saatten fazla bekletilen idrar örneğinde pH değeri yükselir.",
            "Semptomatik olgularda ve/veya piyüri varlığında kültürlerde üreme olmaması durumunda etken olarak anaeroblar, mantar enfeksiyonu düşünülebilir.",
            "Önceden geçirilmiş enfeksiyon tedavisini takiben, iki hafta içinde aynı bakteri ile gelişen enfeksiyon durumuna relaps denir."
        ],
        correctAnswer: "Anatomik veya fonksiyonel ürogenital sistem anomalileri enfeksiyonlar için risk faktörü değildir."
    },
    {
        qNumber: "100",
        question: "FDA sınıflandırmasında B kategorisindeki ilaçların tanımı aşağıdakilerden hangisidir?",
        options: [
            "Hayvanda teratojen değil, insanda bilinmiyor/güvenli",
            "İnsan ve hayvanda güvenli",
            "İnsan ve hayvanlarda etkisi bilinmiyor",
            "Gebelikte kesin olarak kullanılmaz",
            "İnsan ve hayvanda teratojen"
        ],
        correctAnswer: "Hayvanda teratojen değil, insanda bilinmiyor/güvenli"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru metninden numarayı ayır
    const questionText = question.question.substring(question.question.indexOf('-') + 1).trim();
    
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${questionText.replace(/\n/g, '<br>')}`;
    
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
