'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ArrowRight, Menu, X, MessageCircle, Send } from 'lucide-react';
import { services } from '../data';
import { siteConfig, whatsappUrl } from '../site-config';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape') {
      setOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
    }
  }}>
    <div className="container nav-wrap">
      <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Nezafet Temizlik ana sayfa"><Image className="brand-logo" src="/images/nezafet-logo.png" alt="Nezafet Temizlik" width={212} height={77} priority /></Link>
      <button className="menu-toggle" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="site-navigation" aria-label="Ana menü" className={open ? 'main-nav is-open sub-nav' : 'main-nav sub-nav'}>
        <Link href="/" onClick={() => setOpen(false)}>Ana Sayfa</Link><Link href="/#hizmetler" onClick={() => setOpen(false)}>Hizmetlerimiz</Link><Link href="/hakkimizda" onClick={() => setOpen(false)}>Hakkımızda</Link><Link href="/iletisim" onClick={() => setOpen(false)}>İletişim</Link>
        <a className="button button-small" onClick={() => setOpen(false)} href={whatsappUrl('Merhaba Nezafet Temizlik, temizlik hizmetleriniz hakkında fiyat teklifi almak istiyorum.')}>Teklif Al <ArrowRight size={16}/></a>
      </nav>
    </div>
  </header>;
}
export function SiteFooter() { return <><footer className="footer"><div className="container footer-grid"><div><Link href="/" className="brand brand-light"><Image className="brand-logo footer-logo" src="/images/nezafet-logo.png" alt="Nezafet Temizlik" width={212} height={77} /></Link><p>{siteConfig.description}</p></div><div><h3>Hizmetler</h3>{services.slice(0, 6).map(s => <Link key={s.slug} href={`/hizmetler/${s.slug}`}>{s.title}</Link>)}</div><div><h3>Hızlı bağlantılar</h3><Link href="/hakkimizda">Hakkımızda</Link><Link href="/iletisim">İletişim</Link><Link href="/#sss">Sık sorulanlar</Link></div><div><h3>İletişim</h3><span>{siteConfig.serviceArea}</span><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a><span>{siteConfig.email}</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nezafet Temizlik. Tüm hakları saklıdır.</span><span>Temiz alanlar, daha iyi günler.</span></div></footer><CustomerChatDemo /></> }
const demoInitialMessage = 'Merhaba, ben Nezafet Temizlik müşteri temsilcisiyim. Hizmetlerimiz veya teklif süreci hakkında yardımcı olabilirim.';

function demoReply(input: string) {
  const text = input.toLocaleLowerCase('tr-TR');
  if (text.includes('inşaat') || text.includes('tadilat')) return 'İnşaat sonrası temizlikte toz, ince kalıntı, cam ve zemin detaylarını alanın durumuna göre planlıyoruz.';
  if (text.includes('koltuk') || text.includes('halı')) return 'Koltuk ve halı temizliği için yüzey türünü, yaklaşık adedi ve ilçenizi WhatsApp üzerinden paylaşabilirsiniz.';
  if (text.includes('ofis') || text.includes('iş yeri')) return 'Ofis temizliği için alanın büyüklüğünü, uygun günleri ve bulunduğunuz ilçeyi paylaşmanız yeterli.';
  if (text.includes('bölge') || text.includes('ilçe') || text.includes('istanbul')) return 'İstanbul’un Avrupa ve Anadolu (Asya) yakalarında hizmet veriyoruz. İlçenizi paylaşırsanız birlikte netleştirebiliriz.';
  if (text.includes('fiyat') || text.includes('teklif')) return 'Teklif için hizmet türü, ilçe ve kısa bir ihtiyaç notu yeterli. Aşağıdaki WhatsApp butonuyla doğrudan yazabilirsiniz.';
  return 'Size doğru yönlendirme yapabilmem için ev, ofis, koltuk, cam veya inşaat sonrası temizlikten hangisiyle ilgilendiğinizi yazabilirsiniz.';
}

export function CustomerChatDemo() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [messages, setMessages] = useState([{ from: 'bot', text: demoInitialMessage }]);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    setMessages(current => [...current, { from: 'user', text }, { from: 'bot', text: demoReply(text) }]);
    setValue('');
  }
  return <div className="customer-chat">
    {open && <section id="customer-chat-panel" className="customer-chat-panel" role="dialog" aria-label="Nezafet müşteri temsilcisi" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
      <header><div><strong>Nezafet Asistan</strong><small>Müşteri temsilcisi</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Sohbeti kapat"><X size={17} /></button></header>
      <div className="customer-chat-messages" aria-live="polite">{messages.map((message, index) => <p className={message.from === 'user' ? 'is-user' : 'is-bot'} key={`${message.from}-${index}`}>{message.text}</p>)}</div>
      <div className="customer-chat-actions"><a href={whatsappUrl('Merhaba Nezafet Temizlik, bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer">WhatsApp’tan yaz</a><Link href="/#contact-form">Teklif formu</Link></div>
      <form onSubmit={submit}><input value={value} onChange={event => setValue(event.target.value)} placeholder="Mesajınızı yazın…" aria-label="Mesajınız" /><button type="submit" aria-label="Mesaj gönder"><Send size={16} /></button></form>
      <small className="customer-chat-note">Sorularınıza hızlıca yanıt vermek ve doğru hizmete yönlendirmek için buradayız.</small>
    </section>}
    <button className="customer-chat-toggle" type="button" aria-expanded={open} aria-controls="customer-chat-panel" onClick={() => setOpen(current => !current)}><MessageCircle size={19} /><span>Bize yazın</span></button>
  </div>;
}

export function FloatingWhatsApp() { return <a className="floating-whatsapp" href={whatsappUrl('Merhaba Nezafet Temizlik, bilgi almak istiyorum.')} aria-label="WhatsApp ile iletişime geç"><MessageCircle size={24}/><span>WhatsApp</span></a> }
