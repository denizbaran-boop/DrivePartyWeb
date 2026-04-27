import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Çerez Politikası — Drive Party",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Çerez Politikası"
      updatedAt="27 Nisan 2026"
      intro="Bu sayfa, Drive Party web sitesinde kullanılabilecek çerez ve benzer teknolojilere ilişkin kısa bilgilendirme sunar."
      sections={[
        {
          title: "Zorunlu çerezler",
          body: "Web sitesinin güvenli, hızlı ve temel işlevleriyle çalışması için gerekli teknik çerezler kullanılabilir. Bu çerezler genellikle hizmetin sunulması için gereklidir.",
        },
        {
          title: "Analitik çerezleri",
          body: "Site performansını, ziyaretçi davranışlarını ve kampanya etkisini anlamak için gizlilik odaklı analitik araçları kullanılabilir. Zorunlu olmayan analitiklerde ilgili tercih ve yasal gereklilikler gözetilir.",
        },
        {
          title: "Bekleme listesi",
          body: "Bekleme listesi formu e-posta gönderimini sağlar. Tarayıcıda e-posta adresinin kısa süreli yerel kayıtla hatırlanması yalnızca kullanıcı deneyimini iyileştirmek içindir.",
        },
        {
          title: "Harici bağlantılar",
          body: "Yakıt hesaplayıcı bağlantısı yolculukmaliyetim.com adresine gider. Harici siteler kendi çerezlerini kullanabilir; bu kullanımlar ilgili sitenin politikalarına tabidir.",
        },
        {
          title: "Tercihlerin yönetimi",
          body: "Tarayıcı ayarlarından çerezleri silebilir veya engelleyebilirsin. Bazı teknik çerezlerin kapatılması site deneyimini etkileyebilir.",
        },
      ]}
    />
  );
}
