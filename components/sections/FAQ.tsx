"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Drive Party nedir?",
    a: "Drive Party, arkadaşlarınla grup sürüşleri organize etmeyi kolaylaştıran sosyal sürüş uygulamasıdır. Grup oluşturabilir, davet linki paylaşabilir, canlı konumla birbirinizi görebilir ve ortak rotada ilerleyebilirsiniz.",
  },
  {
    q: "Uygulama ne zaman yayınlanacak?",
    a: "Drive Party iOS ve Android için geliştirme aşamasında. Bekleme listesine katıldığında lansman duyurusunu ve uygun olduğunda private beta davetlerini e-posta ile alırsın.",
  },
  {
    q: "Bekleme listesine katılmak ücretli mi?",
    a: "Hayır. Bekleme listesine katılmak ücretsizdir. E-posta adresini yalnızca lansman, beta ve önemli ürün güncellemeleri için kullanırız; istediğin zaman abonelikten çıkabilirsin.",
  },
  {
    q: "Konum paylaşımım nasıl çalışır?",
    a: "Canlı konumun herkese açık değildir. Aktif bir grup sürüşünde o gruptaki üyelere gösterilir; grubu kuran kişi sürüşü bitirince ya da sen gruptan ayrılınca bu paylaşım durur. “Konumu Paylaş” ayarını açarsan arkadaşların da canlı konumunu görür. İstersen yolculuklarını bir arkadaşınla ya da bir bağlantıyla canlı paylaşabilirsin. Ayrıntılar Gizlilik Politikası sayfasındadır.",
  },
  {
    q: "Yakıt hesaplayıcı Drive Party'nin parçası mı?",
    a: "Hayır. Yakıt hesaplama ikincil bir yardımcı bağlantıdır ve yolculukmaliyetim.com üzerinde yeni sekmede açılır. Drive Party'nin ana odağı sosyal sürüş, canlı konum ve grup koordinasyonudur.",
  },
  {
    q: "Uygulama ücretsiz mi olacak?",
    a: "Temel sosyal sürüş özelliklerinin ücretsiz sunulması planlanıyor. Gelecekte daha büyük gruplar veya gelişmiş özellikler için isteğe bağlı planlar duyurulabilir.",
  },
  {
    q: "App Store ve Google Play linkleri neden kapalı?",
    a: "Uygulama henüz yayınlanmadığı için mağaza butonları Coming Soon olarak gösteriliyor. Yayınlandığında bekleme listesindeki kullanıcılara doğrudan haber verilecek.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-bold text-brand-400 uppercase tracking-widest mb-4">
            SSS
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
            Aklındaki sorular,
            <span className="text-gradient"> net cevaplar.</span>
          </h2>
        </motion.div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="rounded-2xl border border-white/8 bg-white/4 backdrop-blur-sm overflow-hidden"
            >
              <button
                id={`faq-button-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-panel-${i}`}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-semibold text-white/85 text-sm leading-snug">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-white/40 flex-shrink-0 transition-transform duration-250 ${open === i ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-white/50 leading-relaxed border-t border-white/6 pt-3">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
