import LegalPage from "@/components/legal/LegalPage";
import { legalMetadata } from "@/components/legal/legalMetadata";

export const metadata = legalMetadata({
  title: "Kullanım Koşulları",
  description: "Drive Party uygulamasını ve web sitesini kullanırken geçerli olan koşullar.",
  path: "/terms-of-use",
  languages: { tr: "/terms-of-use", en: "/en/terms-of-use" },
});

// The English version is app/en/terms-of-use/page.tsx: change both together.
export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Kullanım Koşulları"
      updatedAt="1 Ocak 2027"
      translation={{ label: "English", href: "/en/terms-of-use" }}
      intro="Drive Party uygulamasını ve web sitesini kullanırken geçerli olan koşullar."
      sections={[
        {
          title: "Bu koşullar",
          body: "Drive Party’yi (uygulamadaki adıyla DriveParty) Deniz Baran sunar. Adres: Caferağa Mah. General Asım Gündüz Cad. No: 62, Bahariye Plaza, Daire 5, 34000 Kadıköy/İstanbul, Türkiye. E-posta: [contact@dblabs.site](mailto:contact@dblabs.site). Hesap açarak ya da uygulamayı kullanarak bu koşulları kabul edersin. Uygulamanın lisansı için [Apple’ın standart lisans sözleşmesi](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) de geçerlidir; bu koşullar ona ek olarak uygulanır. İkisi de tüketici olarak yasalardan doğan haklarını sınırlamaz. Drive Party’yi kullanmak için en az 13, Türkiye’de en az 15 yaşında olmalısın; bulunduğun ülkenin yasaları daha yüksek bir yaş öngörüyorsa o yaş geçerlidir.",
        },
        {
          title: "Drive Party ne sunar",
          body: "Drive Party, iPhone için bir uygulamadır ve CarPlay’de de çalışır. App Store’da yayınlanana kadar uygulamayı yalnızca davet ettiğimiz test kullanıcıları Apple’ın TestFlight uygulamasıyla kullanabilir; test sürümünde yapılan satın almalardan ücret alınmaz. Birlikte sürmek için sürüş grupları, canlı konum ve yolculuk paylaşımı, yolculuk kaydı, yakıt takibi ve Yol Akışı sunar. Uygulamayı indirmek ve hesap açmak ücretsizdir; bazı özellikler için aşağıda anlatılan Drive Party Pro gerekir. Bazı özellikler yalnızca belirli ülkelerde çalışır; örneğin güncel yakıt fiyatları ve yakıt ön uyarıları Türkiye içindir. Yakıt ve elektrik tüketimi, menzil, maliyet ve varış saatleri tahmindir; yurt dışında da maliyet Türkiye’deki fiyatlarla hesaplanır. Harita, trafik, hız sınırı, hava, istasyon ve yakıt fiyatı bilgileri başka kaynaklardan, yol bildirimleri diğer kullanıcılardan gelir; bunlar eksik, gecikmiş ya da hatalı olabilir. Bir yol için kayıtlı hız sınırı yoksa uygulama Türkiye’de sınırı yol türüne göre tahmin edebilir ya da hiç göstermez; bu tahmin otomobil sınırlarına göredir, motosiklet ve diğer araçlar için sınır daha düşük olabilir. Yakıt ön uyarıları haber kaynaklarındaki beklentilerdir; tutar ve tarih değişebilir.",
        },
        {
          title: "Güvenli kullanım",
          body: "Drive Party birlikte sürmeyi kolaylaştırmak için tasarlandı. Trafikte bütün yerel kurallara uymaktan, dikkatli sürmekten ve uygulamayı yalnızca güvenli koşullarda kullanmaktan sen sorumlusun. Sürerken telefonunla ilgilenme; ayarlarını yola çıkmadan ya da güvenli bir yerde durduğunda yap. Yoldaki işaretler her zaman uygulamada gördüğün rotadan, hız sınırından ve uyarılardan önce gelir.",
        },
        {
          title: "Kaza algılama ve acil durum uyarısı",
          body: "Kaza algılama ve acil durum uyarısı yalnızca arkadaşlarına bildirim gönderir. Acil servisleri aramaz ve onların yerine geçmez; yardıma ihtiyacın varsa 112’yi ya da bulunduğun ülkenin acil numarasını ara. Kaza algılama sen açana kadar kapalıdır; bir kaza algılanınca 15 saniyelik geri sayımı iptal etmezsen bütün arkadaşlarına adınla bir bildirim gider ve bu bildirimde konumun yer almaz. Kaza algılama yalnızca uygulama sürüşünü takip ederken çalışır (yolculuk kaydı, navigasyon, grup sürüşü ya da uygulama açıkken); uygulamayı uygulama değiştiriciden kapatırsan çalışmaz. Kaza algılama bir kazayı kaçırabilir ya da kaza olmadan çalışabilir. Her kazanın fark edileceğini ve uyarının arkadaşlarına ulaşacağını garanti edemeyiz.",
        },
        {
          title: "Grup ve konum özellikleri",
          body: "Canlı konum, grup daveti, grup kodu ve canlı yolculuk bağlantısı, sürüşlerini ve yolculuklarını başkalarıyla paylaşman içindir. Canlı konumun aktif bir grup sürüşünde gruptaki üyelere, sen açarsan arkadaşlarına ve yolculuğunu canlı paylaştığın kişilere gösterilir. Kimin neyi gördüğü [Gizlilik Politikası](/privacy-policy)’nda anlatılır. Başkalarını izinsiz takip etmek, taciz etmek veya onların güvenliğini riske atmak yasaktır.",
        },
        {
          title: "Paylaşımlar ve mesajlar",
          body: [
            "Yol Akışı’nda, profilinde, grup adlarında, mesajlarda, sesli sohbette ve yol bildirimlerinde paylaştıklarından sen sorumlusun. Uygunsuz içeriğe ve başkalarına kötü davranan kullanıcılara hoşgörü göstermeyiz. Şunlar yasaktır: taciz ve hakaret, şiddet ve tehdit, nefret söylemi, cinsel içerik, birinin özel görüntülerini izni olmadan paylaşmak, spam ve reklam, başkasının haklarını ihlal eden içerik, bilerek verilen yanlış yol bildirimleri ve aşırı hızı ya da tehlikeli sürüşü özendiren paylaşımlar.",
            "Bir gönderiyi, mesajı ya da profili uygulamadan bildirebilir, bir kişiyi engelleyebilirsin. Uygulamadan bildiremediğin bir şeyi [contact@dblabs.site](mailto:contact@dblabs.site) adresine yaz. Belirli saldırgan kelimeleri içeren gönderiler, ad değişiklikleri ve grup adları kabul edilmez. Birkaç kişinin bildirdiği bir gönderi, biz bakana kadar gizlenebilir.",
            "Bildirimleri inceler, bu kurallara aykırı içeriği kaldırır ve kuralları çiğneyenlerin hesabını kapatırız.",
            "Paylaştıkların senin kalır; uygulamanın çalışması için onları saklamamıza ve Gizlilik Politikası’nda anlatılan kişilere gösterip iletmemize izin verirsin. “Herkes” ile paylaştığın bir araç gönderisi “Ayın Favori Taşıtı” seçilirse gönderi silinmedikçe ve gizlenmedikçe bir ay boyunca adın ve profil fotoğrafınla birlikte bütün kullanıcılara gösterilir.",
            "Uygulamanın güncel sürümünde, Yol Akışı’ndaki kendi gönderini akışta göründüğü sürece silebilirsin. Bu sürüm, ilk gönderinden önce sana kuralların kısa bir özetini gösterir ve bu koşulları kabul etmeni ister.",
          ].join("\n\n"),
        },
        {
          title: "Drive Party Pro",
          body: [
            "Drive Party Pro, App Store’dan bir aylık ya da bir yıllık alınan, kendiliğinden yenilenen bir aboneliktir. Pro şunları açar: sürüş grubunda sesli sohbet, arkadaşlarla mesajlaşma, acil durum uyarısı ve kaza algılama, aracının haritada 3D görünümü, Türkiye’deki yakıt ön uyarıları ve seçilebilir widget arka planları. Mesajlaşmak ve sesli sohbette birbirinizi duymak için karşıdakinin de Pro’su olmalıdır.",
            "Fiyat, satın alırken App Store’un sana gösterdiği fiyattır; ülkene göre fiyat ve para birimi değişebilir. Ödeyeceğin fiyatı satın almadan önce Pro sayfasında ve Apple’ın onay ekranında görürsün. Ödeme, satın almayı onayladığında, ücretsiz denemen varsa deneme bittiğinde Apple Hesabından alınır. App Store sana ücretsiz deneme sunuyorsa kaç gün sürdüğü Pro sayfasında yazar; deneme bitmeden en az 24 saat önce iptal etmezsen ücretli abonelik başlar.",
            "Abonelik, dönem bitmeden en az 24 saat önce iptal etmezsen aynı süre için kendiliğinden yenilenir ve ücreti yeniden alınır. Aboneliğini uygulamada “Hesap” bölümündeki “Aboneliği Yönet” ile ya da iPhone’unda Ayarlar, adın, Abonelikler yolundan yönetir ve iptal edersin. İptal edince Pro, denemenin ya da ödediğin dönemin sonuna kadar açık kalır; Apple ücreti iade ederse hemen kapanır. Drive Party hesabını silmen, hesabını bizim kapatmamız ya da uygulamayı telefondan kaldırman aboneliği iptal etmez; onu yukarıdaki yoldan kendin iptal edersin.",
            "Aynı Apple Hesabını ve aynı Drive Party hesabını kullandığın başka bir iPhone’da Pro’yu, Pro sayfasındaki “Satın Alımları Geri Yükle” ile açabilirsin. Pro, satın alırken açık olan Drive Party hesabına bağlıdır; başka ya da yeni bir Drive Party hesabında bazı Pro özellikleri çalışmaz.",
            "İadeyi [Apple’dan](https://reportaproblem.apple.com) istersin; iadelerde ve fiyat değişikliklerinde Apple’ın kuralları geçerlidir. Yenileme, iptal, cayma ve iade konusunda yasa sana daha fazla hak tanıyorsa yasa geçerlidir.",
          ].join("\n\n"),
        },
        {
          title: "Hesabını silmek",
          body: "Hesabını uygulamada, “Ana sayfa”nın üstündeki profil düğmesiyle açılan “Hesap” bölümünün en altındaki “Hesabı Sil” ile istediğin zaman silebilirsin. Neyin silindiği [Gizlilik Politikası](/privacy-policy)’nda anlatılır.",
        },
        {
          title: "Harici yakıt hesaplayıcı",
          body: "Web sitesindeki yakıt hesaplama bağlantısı harici bir yardımcı araçtır ve yolculukmaliyetim.com üzerinde açılır. Harici aracın doğruluğu, kullanılabilirliği veya içerikleri Drive Party tarafından garanti edilmez.",
        },
        {
          title: "Değişiklikler",
          body: "Ürün geliştikçe özellikler ve bu koşullar güncellenebilir. Önemli değişiklikleri sana makul bir süre önce bildirmeyi hedefleriz. Türkçe ve İngilizce metin arasında fark olursa Türkçe metin geçerlidir.",
        },
      ]}
    />
  );
}
