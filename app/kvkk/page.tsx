import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni — Drive Party",
};

export default function KvkkPage() {
  return (
    <LegalPage
      title="KVKK Aydınlatma Metni"
      updatedAt="31 Aralık 2026"
      intro="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Drive Party için hazırlanan ön bilgilendirme metni."
      sections={[
        {
          title: "Veri sorumlusu ve iletişim",
          body: "Drive Party ile ilgili kişisel veri talepleri için contact@dblabs.site adresinden iletişim kurulabilir.",
        },
        {
          title: "İşlenen kişisel veriler",
          body: "Lansman öncesinde bekleme listesi e-posta adresi işlenir. Uygulama yayına alındığında hesap bilgileri, profil bilgilerin (fotoğrafın ve şehrin gibi), arkadaşlıkların ve arkadaşlık isteklerin, Pro aboneliğinin bilgileri, çevrimiçi durumun ve en son etkin olduğun zaman, sürüş grubu bilgileri, davet verileri, mesajların, Yol Akışı gönderilerin, yol bildirimlerin, bildirdiğin içerikler, senin hakkındaki bildirimler (bildirilen içeriğinin kopyasıyla) ve engellediğin kişiler, konum verileri, kaydedilen yolculuklar, araç ve yakıt bilgileri, telefonunun bildirim adresi (cihaz belirteci) ve bildirimlerin dili, acil durum uyarısı kayıtları, uygulama hata raporları ve grup sesli sohbetinde iletilen ses işlenebilir. Konum verileri yalnızca aktif grup sürüşünde değil, kullandığın özelliğe göre grup sürüşü dışında ve uygulama ekranda değilken de işlenebilir. Konumunu, hareket sensörünü ve mikrofonu kullanan başlıca özellikler Gizlilik Politikası’nda anlatılır.",
        },
        {
          title: "İşleme amaçları",
          body: "Veriler lansman bilgilendirmesi yapmak, beta davetlerini yönetmek, grup sürüşü koordinasyonu sağlamak, güvenliği korumak, kullanıcı taleplerini yanıtlamak ve hizmeti geliştirmek amacıyla işlenebilir.",
        },
        {
          title: "Hukuki sebepler",
          body: "Kişisel veriler açık rıza, sözleşmenin kurulması veya ifası, meşru menfaat ve kanuni yükümlülükler gibi KVKK kapsamındaki hukuki sebeplere dayanılarak işlenebilir.",
        },
        {
          title: "Hakların",
          body: "KVKK kapsamındaki bilgi alma, düzeltme, silme, işlemeye itiraz etme ve ilgili diğer hakların için contact@dblabs.site adresinden başvurabilirsin.",
        },
      ]}
    />
  );
}
