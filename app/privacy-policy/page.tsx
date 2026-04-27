import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — Drive Party",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Gizlilik Politikası"
      updatedAt="27 Nisan 2026"
      intro="Bu politika, Drive Party web sitesi ve yakında yayınlanacak sosyal sürüş uygulaması kapsamında kişisel verilerin nasıl ele alınacağını özetler."
      sections={[
        {
          title: "Toplanan bilgiler",
          body: "Bekleme listesine katıldığında e-posta adresini toplarız. Uygulama yayına alındığında grup sürüşleri için hesap bilgileri, davet bağlantıları, sürüş grubu tercihleri ve yalnızca aktif sürüş sırasında gerekli konum verileri işlenebilir.",
        },
        {
          title: "Konum paylaşımı",
          body: "Drive Party, konum paylaşımını aktif sürüş gruplarıyla sınırlı olacak şekilde tasarlamaktadır. Konumun herkese açık hale getirilmesi veya sürekli takip amacıyla kullanılması hedeflenmez.",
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
