import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Kullanım Koşulları — Drive Party",
};

export default function TermsOfUsePage() {
  return (
    <LegalPage
      title="Kullanım Koşulları"
      updatedAt="22 Aralık 2026"
      intro="Drive Party web sitesini, bekleme listesini ve gelecekte yayınlanacak uygulama deneyimini kullanırken geçerli olacak temel koşullar."
      sections={[
        {
          title: "Hizmetin durumu",
          body: "Drive Party şu anda lansman öncesi aşamadadır. App Store ve Google Play bağlantıları yayınlanana kadar Coming Soon olarak gösterilir; bekleme listesi erken erişim ve lansman bilgilendirmesi içindir.",
        },
        {
          title: "Güvenli kullanım",
          body: "Drive Party sürüş koordinasyonunu kolaylaştırmak için tasarlanır. Kullanıcılar trafikte tüm yerel kurallara uymaktan, dikkatli sürmekten ve uygulamayı yalnızca güvenli koşullarda kullanmaktan sorumludur.",
        },
        {
          title: "Grup ve konum özellikleri",
          body: "Canlı konum, davet bağlantısı ve grup koordinasyonu özellikleri sürüşlerini ve yolculuklarını başkalarıyla paylaşman içindir. Canlı konumun aktif bir grup sürüşünde gruptaki üyelere, sen açarsan grup sürüşü dışında da başkalarına gösterilir. Kimin neyi gördüğü Gizlilik Politikası’nda anlatılır. Başkalarını izinsiz takip etmek, taciz etmek veya güvenliğini riske atmak yasaktır.",
        },
        {
          title: "Harici yakıt hesaplayıcı",
          body: "Yakıt hesaplama bağlantısı harici bir yardımcı araçtır ve yolculukmaliyetim.com üzerinde açılır. Harici aracın doğruluğu, kullanılabilirliği veya içerikleri Drive Party tarafından garanti edilmez.",
        },
        {
          title: "Değişiklikler",
          body: "Ürün geliştikçe bu koşullar güncellenebilir. Önemli değişiklikler için makul bilgilendirme yapılması hedeflenir.",
        },
      ]}
    />
  );
}
