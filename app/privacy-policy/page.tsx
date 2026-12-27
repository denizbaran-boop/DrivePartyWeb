import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — Drive Party",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Gizlilik Politikası"
      updatedAt="27 Aralık 2026"
      intro="Bu politika, Drive Party web sitesi ve yakında yayınlanacak sosyal sürüş uygulaması kapsamında kişisel verilerin nasıl ele alınacağını özetler."
      sections={[
        {
          title: "Toplanan bilgiler",
          body: "Bekleme listesine katıldığında e-posta adresini toplarız. Uygulama yayına alındığında hesap bilgileri, davet bağlantıları, sürüş grubu tercihleri, konum verileri ve kaydedilen yolculuklar işlenebilir. Konumunu, hareket sensörünü ve mikrofonu kullanan başlıca özellikler aşağıda anlatılır.",
        },
        {
          title: "Profilin",
          body: [
            "Adını, kullanıcı adını, profil fotoğrafını, profiline yazdığın şehri ve Pro üyesi olup olmadığını oturum açmış bütün Drive Party kullanıcıları görebilir; adınla, kullanıcı adınla ya da yazdığın şehirle aranabilirsin. Profil fotoğrafını, bağlantısını bilen herkes açabilir. E-posta adresin diğer kullanıcılara gösterilmez ve onunla aranamazsın.",
            "Uygulamada çevrimiçi olup olmadığın ve en son ne zaman etkin olduğun sunucumuzda (Supabase altyapısı) saklanır ve diğer kullanıcılara gösterilebilir. Bunun için ayrı bir ayar yoktur; “Konumu Paylaş” kapalıyken de geçerlidir. Son etkin olduğun zaman, çıkış yaptığında silinmez, hesabını silene kadar kalır.",
          ].join("\n\n"),
        },
        {
          title: "Konum paylaşımı",
          body: [
            "Canlı konumun herkese açık değildir. Kimin görebileceği kullandığın özelliğe bağlıdır. Paylaşılan konumlar sunucumuzda (Supabase altyapısı) tutulur.",
            "Sürüş grupları: Aktif bir grup sürüşü boyunca konumun, hızın ve yönün, telefonun kilitliyken de, o gruptaki üyelere canlı gösterilir. Bu, sürüş başlatıldığında kendiliğinden başlar ve “Konumu Paylaş” anahtarından bağımsızdır. Sürüşü yalnızca grupta “Kurucu” olarak görünen kişi bitirebilir. Kurucu gruptan ayrılırsa bu rol, grupta en uzun süredir bulunan üyeye geçer ve sürüş devam eder; kurucu hesabını silerse grup ve sürüş sona erer. Kurucu sürüşü ya da grubu sonlandırdığında, sen gruptan ayrıldığında ya da gruptan çıkarıldığında üyeler konumunu bu yolla artık göremez. Sürüşü kimse bitirmezse, yaklaşık 12 saat boyunca gruptan kimsenin yolda olduğu algılanmadığında sürüş kendiliğinden sona erer. Varış noktasına ulaşman bu paylaşımı kendiliğinden durdurmaz. Üyelerin telefonları, rotayı ve varış süresini hesaplamak için birbirinin konumunu Apple Haritalar servisine gönderir. Gruba bir üyenin davetiyle, grup koduyla ya da kurucunun onayıyla girilir; her üye kendi arkadaşlarını davet edebilir. Sonradan katılanlar da süren sürüşte konumunu görür. Grubun adını ve kurucunun adını uygulamayı kullanan herkes aramada görebilir. Arkadaşların ayrıca bir grupta olduğunu, gruptaki kişi sayısını ve grubun yolda olup olmadığını ana sayfalarında görebilir.",
            "Arkadaşlar: Gizlilik ayarlarındaki “Konumu Paylaş” anahtarını açarsan konumun, hızın ve yönün, uygulama telefonunun ekranında açıkken arkadaşlarına gösterilir. Uygulama ekranda değilken ya da telefonun kilitliyken yeni konum gönderilmez. Aktif bir grup sürüşünde bu anahtar açık olsa da canlı konumunu arkadaşların değil, o gruptakiler görür. “Sürüşte Paylaş” ayrı bir anahtardır ve sen açana kadar kapalıdır. Bunu da açarsan arkadaşların, kaydedilen yolculuklarda ve CarPlay’de navigasyon sürerken, uygulama telefonunun ekranında değilken ve telefonun kilitliyken de arabanı görür. “Konumu Sadece Haritada Kullan” ayarı arkadaşlarınla canlı paylaşımı uygulama ekrandayken Harita sekmesinin seçili olduğu zamanla sınırlar ve bu ayar açıkken “Sürüşte Paylaş” çalışmaz. Bu ayar canlı yolculuk paylaşımını durdurmaz, aktif bir grup sürüşünde konumunu gruptan tam olarak gizlemez, daha önce paylaşılan son konumunu ve park yerini de silmez.",
            "Saklama: Bu paylaşımlar için sunucuda yalnızca son konumun tutulur. Arkadaşların, uygulamayı kapattıktan sonra da silinene kadar bu son konumu görebilir. Süren bir grup sürüşünde gruptakiler de son konumunu görebilir; “Konumu Paylaş”ı kapatman ya da çıkış yapman onu gruptan gizlemez, çıkış yapmak seni gruptan da çıkarmaz. Yeni konum gönderilmezse son konumun yaklaşık 24 saat sonra silinir. “Konumu Paylaş” anahtarını kapattığında arkadaşlarına gösterilen konum silinir. O sırada internet yoksa uygulama birkaç dakika boyunca yeniden dener, yine olmazsa internet varken bir sonraki açılışında siler. Bağlantı gelmeden çıkış yaparsan bu, aynı hesapla bu telefonda yeniden giriş yaptığında yapılır; son konumun yaklaşık 24 saat sonra her durumda silinir.",
            "Park edilen araç: Park yerini haritada elle de işaretlesen, yolculuk sonunda otomatik olarak da işaretlense, bu yer yalnızca “Konumu Paylaş” açıkken paylaşılır. O zaman arkadaşların ve aktif sürüş grubundaki üyeler bu yeri görebilir. Bu, telefonun kilitliyken biten yolculuklarda, “Sürüşte Paylaş” kapalı ya da “Konumu Sadece Haritada Kullan” açık olsa da olur. “Konumu Paylaş”ı kapattığında paylaşılan park yeri sunucudan silinir, araç yalnızca kendi haritanda işaretli kalır; ayarı yeniden açman o yeri kendiliğinden paylaşmaz. Paylaşılan park yeri, işareti kaldırdığında ya da uygulama aracın oradan ayrıldığını algıladığında da sunucudan silinir. Ayrılış algılanmazsa sen işareti kaldırana kadar kalır. Silme sırasında internet yoksa park yeri görünmeye devam edebilir ve en geç internet varken uygulamayı bir sonraki açışında silinir. Çıkış yaptığında paylaşılan park yeri silinmez; aynı hesapla yeniden giriş yaptığında haritanda yeniden görünür ve işareti oradan kaldırabilirsin. İşareti internet yokken kaldırıp bağlantı gelmeden çıkış yaparsan, park yerin sunucudan ancak aynı hesapla bu telefonda yeniden giriş yaptığında silinir.",
            "Yol bildirimleri: Haritadan ya da CarPlay’den kaza, radar gibi bir yol bildirimi gönderirsen bildirimin türü ve yeri, süresi dolana kadar diğer Drive Party kullanıcılarına gösterilir. Bildirimi kimin gönderdiğini onlara göstermeyiz.",
          ].join("\n\n"),
        },
        {
          title: "Canlı yolculuk paylaşımı",
          body: [
            "Kaydedilen yolculuklarını bir arkadaşınla ya da tek kullanımlık bir bağlantıyla canlı paylaşabilirsin. Bu paylaşım “Konumu Paylaş” anahtarından bağımsızdır ve karşı taraf kabul ettiğinde başlar. Kendiliğinden kaydedilen yolculuklarda ve telefonun kilitliyken de sürer.",
            "Neler görünür: Canlı konumun, hızın, yolculuğun başından beri geçtiğin yol, aracın, süre, mesafe, ortalama ve en yüksek hız, sert fren ve hızlanma sayısı gibi yolculuk bilgilerin. Varış noktan ve kalan rotan ile yakıt ve maliyet bilgilerin de görünür, ama bunları paylaşırken gizleyebilirsin. Yolculuk başladığında ve bittiğinde karşı tarafa adınla bildirim gider; gizlemediysen varış bildiriminde varış noktan da yazar. Bu bildirimleri paylaşırken kapatabilirsin.",
            "Ne kadar sürer: Süreyi sen seçersin (tek bir yolculuk, 1 saat ile 3 gün arasında bir süre ya da sen kapatana kadar). Kabul edildiği sırada süren yolculuk da görünür. Süre dolmadan başlayan bir yolculuk bitene kadar görünür. Biten yolculuk haritada yaklaşık 10 dakika, en fazla 30 dakika daha kalır. Süresiz bir paylaşımda, sen kapatana kadar kaydedilen her yolculuğun canlı görünür; CarPlay’de ve telefonun kilitliyken de. Süren bir paylaşımı tek bir kişi için ya da “Herkes için durdur” ile herkes için istediğin an durdurabilirsin. “Bu yolculuğu gizle” ile de paylaşımları bozmadan yalnızca o anki yolculuğu gizlersin; sunucudaki kaydı silinir, sonraki yolculuğun yeniden paylaşılır. Bunları internet bağlantın yokken yaparsan telefonun o andan sonra konum göndermez, sunucuya ise bağlantı gelince iletilir. O zamana kadar karşı taraf daha önce gönderilen son durumu görebilir. Birini arkadaş listenden çıkardığında aranızdaki canlı yolculuk paylaşımları iki yönde de durur.",
            "Bağlantı: Bağlantıyı Drive Party hesabıyla ilk kabul eden kişi kullanır. Bu kişinin arkadaş listende olması gerekmez. Bağlantıyı hesabıyla açan kişi, kabul etmeden önce adını, kullanıcı adını ve profil fotoğrafını görür. Kabul edilmeyen bağlantı 7 gün sonra geçersiz olur.",
            "Saklama: Yolculuğun son durumu ve geçtiğin yol sunucumuzda (Supabase altyapısı) tutulur. Paylaşımı durdurduğunda yolculuğu görebilecek başka kimse kalmadıysa hemen, diğer durumlarda son güncellemeden yaklaşık 24 saat sonra silinir. Karşı tarafa anlık iletilen konum mesajlarının kopyaları bu altyapıda birkaç gün daha kalabilir. Kiminle ne zaman paylaştığının kaydı, paylaşım bittikten yaklaşık 30 gün sonra silinir. Bu kayıtta, yolculuk sürerken karşı tarafın haritayı ya da canlı görünümü en son ne zaman açık tuttuğu da yer alır. Bununla ne sıklıkta veri gönderileceği ayarlanır; paylaşan kişi yalnızca o anda canlı görünümü kimlerin izlediğini görür.",
          ].join("\n\n"),
        },
        {
          title: "Yolculuk geçmişi",
          body: [
            "Drive Party yolculuklarını kaydeder ve geçmişini sana gösterir. Kaydı “Başlat” düğmesiyle kendin başlatabilirsin. “Yolculukları otomatik kaydet” de başlangıçta açıktır: kayıt CarPlay bağlandığında, aracın ses sistemine bağlıyken yola çıktığında ya da navigasyon açıkken araç hareket ettiğinde kendiliğinden başlar ve telefonun kilitliyken de sürer. “Hareketten otomatik kayıt” açıksa bir araçta olduğun algılandığında da başlar. Bu ayar, “Her Zaman” konum izniyle Hareket ve Fitness iznini verdiysen, sen değiştirmedikçe açıktır. Çok kısa yolculuklar (kendiliğinden biten kayıtlarda 500 metrenin altı) genellikle ayrı bir yolculuk olarak saklanmaz; az önce biten bir yolculuğun devamıysa ona eklenir.",
            "Neler kaydedilir: Geçtiğin yol, başlangıç ve bitiş yeri, saatler, süre, mesafe, yol boyunca hızın, en yüksek hız, duraklamalar, sert fren ve hızlanmalar ile yerleri, aracın, yakıt tüketimi ve maliyeti, yolculuğun türü ve amacı. Sert fren ve hızlanmalar hızındaki değişimden bulunur ve telefonun hareket sensörüyle doğrulanır. “Motor durunca duraklat” açıksa motorun çalışıp çalışmadığı da hareket sensörüyle algılanır. Sensörün ham verisi sunucumuza gönderilmez ve bunun için mikrofon kullanılmaz.",
            "Kimler görür: Kayıtlar telefonunda ve hesabına bağlı olarak sunucumuzda (Supabase altyapısı) tutulur. Arkadaşların ve sürüş grubundaki üyeler yolculuk geçmişini göremez. Bir yolculuğu Yol Akışı’nda paylaşırsan gönderiyi arkadaşların görür; gönderideki görsel ise bağlantısını bilen herkes tarafından açılabilir. Yolculuğu PDF ya da görsel olarak gönderirsen gönderdiğin kişiler görür.",
            "Aracın: Aktif aracının adını, modelini, türünü, rengini ve girdiysen plakasını arkadaşların görebilir; “Araba ve Galeriyi Göster” ayarı kapalıyken de. Arkadaşın olmayanlar garajındaki araç kaydını göremez. Canlı yolculuk paylaştığın kişi ise, arkadaşın olmasa da aracının markasını ve modelini görür, türünü ve rengini de görebilir.",
            "Araç fotoğrafların: Garajdaki aracına eklediğin fotoğraflar sunucumuzda (Supabase altyapısı) saklanır. “Araba ve Galeriyi Göster” ayarı başlangıçta açıktır; açıkken aktif aracının fotoğraflarını yalnızca arkadaşların görür. Ayarı kapatırsan ya da arkadaşlığı bitirirsen fotoğraflar sunucudan artık onlara verilmez; daha önce indirilen bir kopya, uygulama değişikliği öğrenene ya da o hesaptan çıkılana kadar arkadaşının telefonunda kalabilir. Diğer araçlarının fotoğraflarını yalnızca sen görürsün.",
            "Saklama: Yolculuk kayıtları için bir süre sınırı yoktur; sen silene ya da hesabını silene kadar sunucumuzda kalır. Bir yolculuğu internet yokken silersen, sunucudan bağlantı geldiğinde silinir. Yol Akışı’nda paylaştığın gönderi yolculukla birlikte silinmez, genellikle 30 gün sonra silinir. Çıkış yaptığında sunucuya yüklenmiş kayıtlar telefondan silinir, sunucudakiler kalır. O ana kadar gönderilememiş yolculuklar, yakıt alımları ve silme işlemleri bu telefonda bekler. Bunlar yalnızca aynı hesapla bu telefonda yeniden giriş yaptığında gönderilir, başka bir hesapta görünmez. Hesabını bu telefondan silersen bekleyen kayıtlar da silinir. Yeniden giriş yaptığında sunucudaki bütün yolculukların telefonuna yeniden indirilir.",
            "Otomatik kaydı “Sürüş ayarları” içindeki “Yolculuk kaydı” bölümünden kapatabilirsin. Kapalıyken yalnızca senin başlattığın yolculuklar kaydedilir.",
          ].join("\n\n"),
        },
        {
          title: "Kaza algılama ve acil durum uyarısı",
          body: [
            "“Kaza sonrası arkadaşlarını uyar” bir Pro özelliğidir ve sen açana kadar kapalıdır. Açıksa, uygulama konumunu kullanırken (yolculuk kaydı, navigasyon, grup sürüşü ya da uygulama ekrandayken) telefonun hareket sensörü ve hızın izlenir. Bu, uygulama bir yolculuk için arka planda kendiliğinden başladığında, CarPlay’de, telefonun kilitliyken ve internet yokken de çalışır. Sürüş hızında sert bir darbe algılanırsa, durup durmadığını anlamak için konumun kısa bir süre (yaklaşık 12 saniye) daha sık okunur. Değerlendirme telefonunda yapılır; sensör verisi ve bu konumlar sunucumuza gönderilmez. Uygulamayı uygulama değiştiriciden kapattıysan ya da telefonunu yeniden başlattıktan sonra kilidini henüz açmadıysan kaza algılama çalışmaz. Her kazanın algılanacağı garanti edilmez.",
            "Sert bir darbe ve ardından ani duruş algılanırsa 15 saniyelik bir geri sayım başlar. Telefonun kilitliyken ve sessizdeyken de bir alarm sesi çalar; sesin yüksekliği telefonunun medya sesine bağlıdır. Bildirimlere izin verdiysen kilit ekranında bir uyarı çıkar; CarPlay’de Drive Party açıksa orada da gösterilir. Uygulamadan, bildirimden, Canlı Etkinlik’ten ya da CarPlay’den “İyiyim”i seçersen kimseye uyarı gitmez. Ana sayfadaki acil durum düğmesi de 15 saniyelik bir geri sayım başlatır; bu düğme de Pro özelliğidir ve ayardan bağımsız çalışır. Düğmeyle başlattığın geri sayım yalnızca uygulamanın ekranında gösterilir, oradan iptal edilir ve alarm çalmaz.",
            "İptal etmezsen arkadaş listendeki herkese, acil bir durumda olabileceğini söyleyen ve adını içeren bir bildirim gönderilir. Bu bildirimde konumun yer almaz. Bunun için internet bağlantısı gerekir. Bağlantı yoksa uygulama yaklaşık 15 dakika boyunca yeniden dener, bu sürede gönderilemezse uyarı iptal olur. Beklerken hesabından çıkarsan ya da telefonda başka bir hesap açılırsa da gönderilmez. Bildirimin arkadaşlarına ulaşacağı garanti edilmez. Uygulama 112’yi aramaz.",
            "Adın, uyarının zamanı, nasıl başlatıldığı ve arkadaşlarına iletilme durumu sunucumuzda tutulur ve yaklaşık 30 gün sonra silinir. Arkadaşlarına giden, adını içeren bildirimin kaydı sunucumuzda bundan ayrı saklanır ve bu süreyle silinmez. Kaza algılamayı “Sürüş ayarları” içindeki “Güvenlik” bölümünden kapatabilirsin.",
          ].join("\n\n"),
        },
        {
          title: "Mikrofon ve sesli sohbet",
          body: [
            "Mikrofon yalnızca sürüş grubundaki sesli sohbet (telsiz) için kullanılır. Bu bir Pro özelliğidir. Telsiz düğmesine dokunduğunda mikrofon açılır ve yeniden dokunana, gruptan ayrılana, grup kapanana, hesabından çıkana ya da Pro üyeliğin bitene kadar, uygulama ekranda değilken de açık kalır. Pro üyeliğin bittiğinde birkaç dakika içinde kendiliğinden kapanır. Telefon görüşmesi gibi kesintilerde ve bağlantı koptuğunda kapanır; kesinti bittiğinde sen dokunmadan yeniden açılabilir.",
            "Konuşup konuşmadığın telefonunda algılanır. Yalnızca konuşma algılandığında sesin, hemen öncesi ve sonrasıyla birlikte, sunucumuz (Supabase altyapısı) üzerinden grubun o an sesli sohbete bağlı üyelerine canlı iletilir. Bu ses uçtan uca şifreli değildir. Uygulama sesi telefonunda ya da sunucumuzda kaydetmez.",
            "Mikrofon iznini iOS Ayarları’ndan istediğin zaman kapatabilirsin.",
          ].join("\n\n"),
        },
        {
          title: "Yakıt ve şarj istasyonları",
          body: [
            "Telefonda ya da CarPlay ekranında yakındaki istasyonları açtığında, istasyonları, yol süresini ve rotayı bulmak için konumun Apple Haritalar servisine gönderilir. Haritada başka bir bölgede ararsan o bölgenin konumu gönderilir. Telefonda bu ekran açıkken yaklaşık 1,5 km yol aldığında arama yenilenir.",
            "Çalışma saatleri, yakıt türleri ve soketler için, ayrıca Apple Haritalar servisinin az istasyon bildiği yerlerde, OpenStreetMap verisi sunan overpass.private.coffee sunucusuna, yanıt alınamazsa ovp.dresel.systems sunucusuna sorulur. Bu sunuculara tam konumun değil, yalnızca yaklaşık bir bölge gönderilir: kenarı yaklaşık 10 km olan (0,1 derecelik) harita kareleri ya da bu karelerden oluşan daha geniş bir alan. Türkiye ve yakın çevresindeki şarj istasyonları için aynı karelerden oluşan bir alan, oturum açtığın hesapla kendi sunucumuza sorulur.",
            "OpenStreetMap ve şarj istasyonu yanıtları telefonunda önbelleğe alınır. “Az yakıt uyarısı” telefonunda hesaplanır. İstasyon araması, sen istasyonları açmadan başlamaz.",
          ].join("\n\n"),
        },
        {
          title: "Yakıt fiyatları",
          body: [
            "Bulunduğun ilin yakıt fiyatlarını göstermek, yolculuk maliyetini hesaplamak ve yakıt alımı eklerken fiyat önermek için hangi ilde (İstanbul’da Boğaz’ın hangi yakasında) olduğun, uygulamanın içindeki il sınırlarıyla telefonunda bulunur. Bunun için konumun hiçbir sunucuya gönderilmez.",
            "Fiyat listesi scrape-petrol.vercel.app adresinden indirilir; bu isteğe konumun ya da ilin eklenmez. Yakıt uyarıları ekranını açtığında ise, daha önce il seçmediysen, bulunduğun ilin adı (İstanbul’da yakasıyla birlikte) hesabına kaydedilir; bunu orada başka bir ille değiştirebilirsin.",
          ].join("\n\n"),
        },
        {
          title: "Hız sınırları",
          body: [
            "Yolculuk kaydı sürerken “Hız uyarısı” açıksa, bulunduğun yolun hız sınırı OpenStreetMap verisinden okunur; sınır kayıtlı değilse yol türüne göre telefonunda belirlenir. Bunun için overpass-api.de sunucusuna, yanıt alınamazsa overpass.private.coffee sunucusuna, bulunduğun ve az ilerideki yerin kenarı yaklaşık 1 km olan harita kareleri gönderilir. Tam konumun ve hızın gönderilmez. Yol verisi telefonunda önbelleğe alınır.",
            "“Hız uyarısı” başlangıçta açıktır. “Sürüş ayarları” içindeki “Yol uyarıları” bölümünden kapatabilirsin.",
          ].join("\n\n"),
        },
        {
          title: "Hava durumu",
          body: [
            "Hava bilgisi Apple Weather (WeatherKit) servisinden, oradan alınamazsa Norveç Meteoroloji Enstitüsü’nden (MET Norway, api.met.no) istenir. Buzlanma uyarısı (yolculuk kaydı sırasında), haritadaki yağmur ve kar ile 3B araç görünümünün ışığı için kullanılır. Apple’a bulunduğun ya da haritada baktığın yer yuvarlanmadan, MET Norway’e ise yaklaşık 1 km’ye yuvarlanarak gönderilir.",
            "Yakıt tüketimi ve rota maliyeti tahmininde dış sıcaklığı hesaba katmak için bulunduğun yer, yaklaşık 10 km’ye yuvarlanarak MET Norway’e gönderilir. Gelen saatlik sıcaklıklar telefonunda tutulur. Araçla kaydedilen bir yolculuğun başladığı andaki sıcaklık, yolculuk kaydının parçası olarak sunucumuzda da saklanır.",
            "“Buzlanma uyarısı” ve “Haritada yağmur ve kar” başlangıçta açıktır. İkisini de “Sürüş ayarları” içindeki “Yol uyarıları” bölümünden kapatabilirsin. Araç ışığı ve tüketim tahmini için ayrı bir anahtar yoktur.",
          ].join("\n\n"),
        },
        {
          title: "Harita ve hava servisleri",
          body: [
            "Uygulamadaki harita, yer araması, rotalar ve yolculuklardaki yer adları Apple Haritalar ile çalışır. Bir yolculuk kaydedildiğinde başlangıç ve bitiş konumu, yer adlarını ve trafiksiz yol süresini bulmak için Apple’a gönderilir. Bu istekler telefonundan doğrudan Apple’a gider ve Apple’ın kendi gizlilik politikası vardır.",
            "OpenStreetMap ve MET Norway sunucularına giden isteklere adını, hesabını ya da cihaz kimliğini eklemeyiz. Her internet isteğinde olduğu gibi bu sunucular IP adresini görebilir. Bu sunucuları Drive Party işletmez ve verileri ne kadar sakladıklarını belirlemez.",
            "iOS Ayarları’ndan Drive Party için konum iznini istediğin zaman kapatabilirsin. “Tam Konum” seçeneğini kapatırsan uygulama yalnızca yaklaşık konumunu alır. Konum izni kapalıyken de haritada baktığın yerin hava durumu istenebilir.",
          ].join("\n\n"),
        },
        {
          title: "Hesabını silme",
          body: "Hesabını uygulamadaki “Hesap” bölümünden silebilirsin. Bunu yaptığında profilin, araçların ve fotoğrafların, yolculukların, mesajların, arkadaşlıkların, gönderilerin ve bildirim adreslerin sunucumuzdan silinir. Daha önce başkalarına gönderilmiş, adını içeren bildirimlerin kaydı (örneğin acil durum uyarısı ya da grup daveti) bununla silinmez. Pro aboneliğin bununla iptal olmaz; aboneliği App Store’dan iptal edersin.",
        },
        {
          title: "Uygulama hata raporları",
          body: "Uygulama çöktüğünde, donduğunda ya da telefonu aşırı zorladığında Apple’ın telefonunda oluşturduğu teknik rapor, o sırada açık olan hesaba bağlı olarak sunucumuza (Supabase altyapısı) gönderilir. Raporda hatanın türü, uygulamanın ve iOS’un sürümü, telefonunun modeli ve bölge ayarı (ülke) gibi teknik bilgiler ile hatanın uygulamanın neresinde olduğu yer alır; uygulama rapora konumunu ya da mesajlarını eklemez. Bunun için uygulamada ayrı bir ayar yoktur. Raporlar o hesap silinene kadar saklanır.",
        },
        {
          title: "Bekleme listesi e-postaları",
          body: "E-posta adresin lansman duyuruları, private beta davetleri ve önemli ürün güncellemeleri için kullanılır. Her e-postada abonelikten çıkma imkanı sunulması planlanır.",
        },
        {
          title: "Analitik ve çerezler",
          body: "Web sitesinde temel performans, güvenlik ve ürün analitiği için çerezler veya benzer teknolojiler kullanılabilir. Zorunlu olmayan analitikler için ilgili çerez açıklamalarına Cookie Policy sayfasından ulaşabilirsin.",
        },
        {
          title: "Harici bağlantılar",
          body: "Yakıt hesaplama butonları yolculukmaliyetim.com adresine yönlendirir. Bu harici sitenin veri işleme süreçlerinden Drive Party sorumlu değildir.",
        },
      ]}
    />
  );
}
