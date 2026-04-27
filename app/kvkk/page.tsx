import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni — Drive Party",
};

export default function KvkkPage() {
  return (
    <LegalPage
      title="KVKK Aydınlatma Metni"
      updatedAt="27 Nisan 2026"
      intro="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Drive Party için hazırlanan ön bilgilendirme metni."
      sections={[
        {
          title: "Veri sorumlusu ve iletişim",
          body: "Drive Party ile ilgili kişisel veri talepleri için contact@driveparty.online adresinden iletişim kurulabilir.",
        },
        {
          title: "İşlenen kişisel veriler",
          body: "Lansman öncesinde bekleme listesi e-posta adresi işlenir. Uygulama yayına alındığında hesap bilgileri, sürüş grubu bilgileri, davet verileri ve aktif sürüş sırasında konum verileri işlenebilir.",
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
          body: "KVKK kapsamındaki bilgi alma, düzeltme, silme, işlemeye itiraz etme ve ilgili diğer hakların için contact@driveparty.online adresinden başvurabilirsin.",
        },
      ]}
    />
  );
}
