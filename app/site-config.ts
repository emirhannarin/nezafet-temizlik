export const siteConfig = {
  name: 'Nezafet Temizlik',
  description: 'İstanbul’un Avrupa ve Anadolu (Asya) yakalarında ev, ofis, koltuk ve inşaat sonrası temizlik hizmetleri.',
  phoneDisplay: '05523921102',
  phoneHref: 'tel:+905523921102',
  whatsappPhone: '905523921102',
  email: 'E-posta adresi eklenecek',
  serviceArea: 'İstanbul — Avrupa ve Anadolu (Asya) Yakası',
};

export function whatsappUrl(message: string) {
  const phone = siteConfig.whatsappPhone.replace(/\D/g, '');
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : '/#contact-form';
}
