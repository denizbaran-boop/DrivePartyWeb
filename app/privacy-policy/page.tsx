import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — Drive Party",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Gizlilik Politikası"
      updatedAt="22 Aralık 2026"
      intro="Bu politika, Drive Party web sitesi ve yakında yayınlanacak sosyal sürüş uygulaması kapsamında kişisel verilerin nasıl ele alınacağını özetler."
      sections={[
        {
          title: "Toplanan bilgiler",
          body: "Bekleme listesine katıldığında e-posta adresini toplarız. Uygulama yayına alındığında hesap bilgileri, davet bağlantıları, sürüş grubu tercihleri, konum verileri ve kaydedilen yolculuklar işlenebilir. Konumunu, hareket sensörünü ve mikrofonu kullanan başlıca özellikler aşağıda anlatılır.",
        },
        {
          title: "Konum paylaşımı",
          body: [
            "Canlı konumun herkese açık değildir. Kimin görebileceği kullandığın özelliğe bağlıdır. Paylaşılan konumlar sunucumuzda (Supabase altyapısı) tutulur.",
            "Sürüş grupları: Aktif bir grup sürüşü boyunca konumun, hızın ve yönün, telefonun kilitliyken de, o gruptaki üyelere canlı gösterilir. Bu, sürüş başlatıldığında kendiliğinden başlar ve “Konumu Paylaş” anahtarından bağımsızdır. Grubu kuran kişi sürüşü bitirdiğinde ya da sen gruptan ayrıldığında üyeler konumunu bu yolla artık göremez. Varış noktasına ulaşman bu paylaşımı kendiliğinden durdurmaz. Üyelerin telefonları, rotayı ve varış süresini hesaplamak için birbirinin konumunu Apple Haritalar servisine gönderir.",
            "Arkadaşlar: Gizlilik ayarlarındaki “Konumu Paylaş” anahtarını açarsan konumun, hızın ve yönün, uygulama açıkken ve navigasyon sürerken (telefonun kilitliyken de) arkadaşlarına gösterilir. Aktif bir grup sürüşünde bu anahtar açık olsa da canlı konumunu arkadaşların değil, o gruptakiler görür. “Sürüşte Paylaş” ayrı bir anahtardır ve sen açana kadar kapalıdır. Bunu da açarsan arkadaşların, kaydedilen yolculuklarda telefonun kilitliyken de arabanı görür. “Konumu Sadece Haritada Kullan” ayarı canlı paylaşımı Harita sekmesinin seçili olduğu zamanla sınırlar; daha önce paylaşılan son konumunu ve park yerini silmez.",
            "Saklama: Bu paylaşımlar için sunucuda yalnızca son konumun tutulur. Arkadaşların, uygulamayı kapattıktan sonra da silinene kadar bu son konumu görebilir. Yeni konum gönderilmezse son konumun yaklaşık 24 saat sonra silinir. “Konumu Paylaş” anahtarını kapattığında arkadaşlarına gösterilen konum silinir. O sırada internet yoksa uygulama birkaç dakika boyunca yeniden dener, yine olmazsa internet varken bir sonraki açılışında siler.",
            "Park edilen araç: Park yerini haritada elle işaretlersen, “Konumu Paylaş” kapalı olsa da arkadaşların ve aktif sürüş grubundaki üyeler bu yeri görebilir. Yolculuk sonunda otomatik işaretlenen park yeri yalnızca “Konumu Paylaş” açıkken paylaşılır. Paylaşılan park yeri, işareti kaldırdığında ya da uygulama aracın oradan ayrıldığını algıladığında sunucudan silinir. Ayrılış algılanmazsa sen işareti kaldırana kadar kalır.",
            "Yol bildirimleri: Haritadan ya da CarPlay’den kaza, radar gibi bir yol bildirimi gönderirsen bildirimin türü ve yeri, süresi dolana kadar diğer Drive Party kullanıcılarına gösterilir.",
          ].join("\n\n"),
        },
        {
          title: "Canlı yolculuk paylaşımı",
          body: [
            "Kaydedilen yolculuklarını bir arkadaşınla ya da tek kullanımlık bir bağlantıyla canlı paylaşabilirsin. Bu paylaşım “Konumu Paylaş” anahtarından bağımsızdır ve karşı taraf kabul ettiğinde başlar. Kendiliğinden kaydedilen yolculuklarda ve telefonun kilitliyken de sürer.",
            "Neler görünür: Canlı konumun, hızın, yolculuğun başından beri geçtiğin yol, aracın, süre, mesafe, ortalama ve en yüksek hız, sert fren ve hızlanma sayısı gibi yolculuk bilgilerin. Varış noktan ve kalan rotan ile yakıt ve maliyet bilgilerin de görünür, ama bunları paylaşırken gizleyebilirsin. Yolculuk başladığında ve bittiğinde karşı tarafa adınla bildirim gider; gizlemediysen varış bildiriminde varış noktan da yazar. Bu bildirimleri paylaşırken kapatabilirsin.",
            "Ne kadar sürer: Süreyi sen seçersin (tek bir yolculuk, 1 saat ile 3 gün arasında bir süre ya da sen kapatana kadar). Kabul edildiği sırada süren yolculuk da görünür. Süre dolmadan başlayan bir yolculuk bitene kadar görünür. Biten yolculuk haritada yaklaşık 10 dakika, en fazla 30 dakika daha kalır. Süren bir paylaşımı, internet bağlantın varken istediğin an durdurabilirsin. Birini arkadaş listenden çıkardığında aranızdaki canlı yolculuk paylaşımları iki yönde de durur.",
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
            "Saklama: Yolculuk kayıtları için bir süre sınırı yoktur; sen silene ya da hesabını silene kadar sunucumuzda kalır. Bir yolculuğu internet yokken silersen, sunucudan bağlantı geldiğinde silinir. Yol Akışı’nda paylaştığın gönderi yolculukla birlikte silinmez, genellikle 30 gün sonra silinir. Çıkış yaptığında telefondaki kayıtlar silinir, sunucudakiler kalır. O ana kadar sunucuya yüklenmemiş yolculuklar kaybolur, internet yokken sildiğin bir yolculuk ise sunucuda kalabilir. Yeniden giriş yaptığında uygulama son 50 yolculuğunu gösterir.",
            "Otomatik kaydı “Sürüş ayarları” içindeki “Yolculuk kaydı” bölümünden kapatabilirsin. Kapalıyken yalnızca senin başlattığın yolculuklar kaydedilir.",
          ].join("\n\n"),
        },
        {
          title: "Kaza algılama ve acil durum uyarısı",
          body: [
            "“Kaza sonrası arkadaşlarını uyar” bir Pro özelliğidir ve sen açana kadar kapalıdır. Açıksa, uygulama konumunu kullanırken (örneğin yolculuk kaydı sırasında) telefonun hareket sensörü ve hızın izlenir. Uygulama bir yolculuk için arka planda kendiliğinden başladıysa kaza algılama, sen uygulamayı internet varken açana kadar çalışmayabilir. Değerlendirme telefonunda yapılır, sensör verisi sunucumuza gönderilmez. Her kazanın algılanacağı garanti edilmez.",
            "Sert bir darbe ve ardından ani duruş algılanırsa 15 saniyelik bir geri sayım başlar. Ana sayfadaki acil durum düğmesi de aynı geri sayımı başlatır; bu düğme de Pro özelliğidir ve ayardan bağımsız çalışır. Geri sayım uygulamanın ekranında gösterilir ve oradan iptal edilir. Telefonun kilitliyken bunun için ayrıca bir uyarı sesi ya da bildirim gelmez.",
            "İptal etmezsen arkadaş listendeki herkese, acil bir durumda olabileceğini söyleyen ve adını içeren bir bildirim gönderilir. Bu bildirimde konumun yer almaz. Bunun için internet bağlantısı gerekir ve bildirimin arkadaşlarına ulaşacağı garanti edilmez. Uygulama 112’yi aramaz.",
            "Adın, uyarının zamanı, nasıl başlatıldığı ve arkadaşlarına iletilme durumu sunucumuzda tutulur ve yaklaşık 30 gün sonra silinir. Arkadaşlarına giden, adını içeren bildirimin kaydı sunucumuzda bundan ayrı saklanır ve bu süreyle silinmez. Kaza algılamayı “Sürüş ayarları” içindeki “Güvenlik” bölümünden kapatabilirsin.",
          ].join("\n\n"),
        },
        {
          title: "Mikrofon ve sesli sohbet",
          body: [
            "Mikrofon yalnızca sürüş grubundaki sesli sohbet (telsiz) için kullanılır. Bu bir Pro özelliğidir. Telsiz düğmesine dokunduğunda mikrofon açılır ve yeniden dokunana, gruptan ayrılana ya da grup kapanana kadar, uygulama ekranda değilken de açık kalır. Telefon görüşmesi gibi kesintilerde ve bağlantı koptuğunda kapanır; kesinti bittiğinde sen dokunmadan yeniden açılabilir.",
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
            "Bulunduğun ilin yakıt fiyatlarını göstermek, yolculuk maliyetini hesaplamak ve yakıt alımı eklerken fiyat önermek için konumun, il adını bulmak üzere OpenStreetMap’in adres servisine (nominatim.openstreetmap.org) gönderilir. Bu, ana sayfadaki yakıt kartı, yakıt ekranı ya da aracının yakıt göstergesi açıldığında ve navigasyon başladığında olur. Araçla kaydedilen yolculuklarda başlangıç ve bitiş konumun da gönderilir. Bu isteklerde konumun yuvarlanmaz.",
            "Fiyat listesi scrape-petrol.vercel.app adresinden indirilir; bu isteğe konumun eklenmez. Bu iş için tam konumunu sunucumuza göndermeyiz. Yakıt uyarıları ekranını açtığında ise, daha önce il seçmediysen, bulunduğun ilin adı hesabına kaydedilir; bunu orada başka bir ille değiştirebilirsin.",
            "Bu istekler için uygulamada ayrı bir anahtar yoktur. Konum iznini kapatırsan gönderilmez.",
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
