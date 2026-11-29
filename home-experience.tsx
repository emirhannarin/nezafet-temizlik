'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CircleCheck, Copy, MapPin, MessageCircle, Pause, Play, Sparkles } from 'lucide-react';
import { services, faqs } from '../data';
import { siteConfig, whatsappUrl } from '../site-config';
import { SiteHeader, SiteFooter } from './site-shell';
import './home-experience.css';

const featuredServices = [services[0], services[2], services[3]];
const quoteServices = [services[0], services[1], services[2], services[3], services[5]];
const photos = ['/images/living.webp', '/images/sofa-cleaning.webp', '/images/post-construction.webp'];
const photoDescriptions = ['Gün ışığı alan, açık renkli koltuklarla döşenmiş ferah bir salon', 'Koltuk yüzeyini temizleyen kişinin temsili fotoğrafı', 'İnşaat sonrası geniş bir alanda zemin temizliği yapan ekibin temsili fotoğrafı'];
const serviceNotes = [
  'Günlük hayatın temposunda temizliğe değil, evinizin keyfine zaman ayırın. Yaşam alanı, mutfak ve banyo ihtiyaçlarınızı birlikte değerlendirelim.',
  'Sevdiğiniz köşeye yeniden yerleşin. Kumaş türünü, kullanım durumunu ve temizlik ihtiyacını değerlendirerek koltuklarınız için uygun yaklaşımı belirleyelim.',
  'Yeni teslim edilen veya tadilat gören alanlarda toz, ince kalıntı, cam ve zemin detaylarını birlikte değerlendirerek kullanıma hazır bir plan oluşturalım.',
];
const generalMessage = 'Merhaba Nezafet Temizlik, temizlik hizmetleriniz hakkında teklif almak istiyorum.';

function Photo({ src, alt, priority = false, sizes = '(max-width: 800px) 100vw, 55vw' }: { src: string; alt: string; priority?: boolean; sizes?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="nx-photo-fallback" role="img" aria-label={alt}><Sparkles size={42} /><span>Alanınıza özen, hayatınıza ferahlık.</span></div>;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setFailed(true)} />;
}

function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const service = featuredServices[active];
  return <section id="hizmetler" className="nx-section nx-services" data-service-picker>
    <div className="nx-heading nx-entrance"><div><span className="nx-kicker">01 / İYİ HİSSETTİREN ALANLAR</span><h2>Her alanın ihtiyacı farklı.<br /><em>Özenimiz aynı.</em></h2></div><p>Eviniz, koltuğunuz ya da yeni teslim edilen alanınız.<br />Size uygun hizmeti keşfedin.</p></div>
    <div className="nx-service-options" role="group" aria-label="Keşfetmek istediğiniz hizmet">
      {featuredServices.map((item, index) => <button key={item.slug} type="button" aria-pressed={active === index} aria-controls="service-preview" onClick={() => setActive(index)}><span>0{index + 1}</span>{item.title}<ArrowUpRight size={19} /></button>)}
    </div>
    <div id="service-preview" className="nx-service-stage">
      <div className="nx-service-photo" key={service.slug}><Photo src={photos[active]} alt={photoDescriptions[active]} /><span className="nx-photo-caption">{service.eyebrow}</span></div>
      <div className="nx-service-story" aria-live="polite" aria-atomic="true"><span className="nx-service-index" aria-hidden="true">0{active + 1}</span><div className="nx-kicker">NEZAFET / {service.title.toLocaleUpperCase('tr-TR')}</div><h3>{active === 0 ? 'Evinize iyi gelen bir dokunuş.' : active === 1 ? 'Sevdiğiniz köşeye yeniden.' : 'Yeni alanınıza temiz bir başlangıç.'}</h3><p>{serviceNotes[active]}</p><ul>{service.points.map(point => <li key={point}><Check size={16} />{point}</li>)}</ul><Link className="nx-link" href={`/hizmetler/${service.slug}`}>Hizmet detaylarını keşfet <ArrowUpRight size={19} /></Link></div>
    </div>
    <p className="nx-image-note">Görseller yaşam alanlarını temsil eder; tamamlanmış müşteri işleri değildir.</p>
  </section>;
}

function ServiceCatalog() {
  return <section className="nx-catalog nx-section" id="tum-hizmetler">
    <div className="nx-heading nx-entrance"><div><span className="nx-kicker">04 / HİZMET MENÜSÜ</span><h2>Tek bir ihtiyaç değil.<br /><em>Birçok alanda yanınızdayız.</em></h2></div><p>Evden ofise, inşaat sonrası detaylardan cam ve zemin temizliğine kadar hizmet kapsamınızı birlikte belirleyelim.</p></div>
    <div className="nx-catalog-grid">{services.map((service, index) => <Link className="nx-catalog-item nx-entrance" href={`/hizmetler/${service.slug}`} key={service.slug}><span className="nx-catalog-index">{String(index + 1).padStart(2, '0')}</span><span><strong>{service.title}</strong><small>{service.eyebrow}</small></span><ArrowUpRight size={20} /></Link>)}</div>
  </section>;
}

function QuoteStudio() {
  const [selected, setSelected] = useState<string>(quoteServices[0].title);
  const [district, setDistrict] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [prepared, setPrepared] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const message = `Merhaba Nezafet Temizlik, ${selected.toLocaleLowerCase('tr-TR')} hizmetiniz için teklif almak istiyorum.${name.trim() ? `\nAdım: ${name.trim()}` : ''}${phone.trim() ? `\nTelefon: ${phone.trim()}` : ''}${district.trim() ? `\nİlçem: ${district.trim()}` : ''}${notes.trim() ? `\nİhtiyacım: ${notes.trim()}` : ''}`;
  const configured = /^\+?[1-9]\d{7,14}$/.test(siteConfig.whatsappPhone);
  async function copyMessage() {
    try { await navigator.clipboard.writeText(message); setCopyStatus('Mesaj kopyalandı.'); }
    catch { setCopyStatus('Kopyalanamadı. Mesajı önizleme alanından seçip kopyalayabilirsiniz.'); }
  }
  return <section className="nx-quote" id="contact-form">
    <div className="nx-quote-intro"><span className="nx-kicker">BİRLİKTE PLANLAYALIM</span><h2>Ferahlığa<br />ilk <em>adım.</em></h2><p>İhtiyacınızı seçin, mesajınızı hazırlayın.<br />Gerisini birlikte konuşalım.</p><div className="nx-quote-note"><MessageCircle size={24} /><span>Otomatik rezervasyon değil,<br />doğrudan iletişim.</span></div></div>
    <form className="nx-quote-form" onSubmit={event => { event.preventDefault(); setPrepared(true); setCopyStatus(''); }}>
      <fieldset><legend><span>01</span> Hangi hizmete ihtiyacınız var?</legend><div className="nx-choice-row">{quoteServices.map(service => <label key={service.slug} className={selected === service.title ? 'selected' : ''}><input type="radio" name="service" value={service.title} checked={selected === service.title} onChange={() => { setSelected(service.title); setPrepared(false); }} /><span>{service.title}</span></label>)}<label className={selected === 'Diğer' ? 'selected' : ''}><input type="radio" name="service" value="Diğer" checked={selected === 'Diğer'} onChange={() => { setSelected('Diğer'); setPrepared(false); }} /><span>Diğer</span></label></div></fieldset>
      <fieldset><legend><span>02</span> Sizi ve alanınızı tanıyalım</legend><div className="nx-fields"><label>Adınız<input name="name" autoComplete="name" required maxLength={80} value={name} onChange={e => setName(e.target.value)} placeholder="Adınız soyadınız" /></label><label>Telefonunuz<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={24} pattern="[+0-9() .\-]{7,24}" value={phone} onChange={e => setPhone(e.target.value)} placeholder="İletişim numaranız" /></label></div><label>Bulunduğunuz ilçe<input name="district" maxLength={80} required value={district} onChange={e => setDistrict(e.target.value)} placeholder="İstanbul’daki ilçeniz (Avrupa veya Anadolu Yakası)" /></label><label>Temizlik ihtiyacınız <span className="nx-optional">(isteğe bağlı)</span><textarea name="message" rows={2} maxLength={1000} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Alan büyüklüğü, koltuk adedi veya uygun olduğunuz gün…" /></label></fieldset>
      <button className="nx-btn nx-btn-dark" type="submit">Mesajımı hazırla <ArrowUpRight size={20} /></button>
      <p className="nx-privacy">Bilgiler bu form üzerinden sunucuya gönderilmez. Mesajı WhatsApp’ta kendiniz gönderirsiniz.</p>
      {prepared && <div className="nx-message-preview" role="region" aria-label="Teklif mesajı önizlemesi"><h3>Mesajınız hazır</h3><p className="nx-message-text">{message}</p>{configured ? <a className="nx-btn" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">WhatsApp’ta aç <ArrowUpRight size={18} /></a> : <p className="nx-config-notice" role="status">WhatsApp numarası henüz eklenmedi. Mesaj gönderilmedi; hazırladığınız metni kopyalayabilirsiniz.</p>}<button className="nx-copy" type="button" onClick={copyMessage}><Copy size={16} /> Mesajı kopyala</button><span role="status">{copyStatus}</span></div>}
    </form>
  </section>;
}

export default function HomeExperience() {
  const [motion, setMotion] = useState(true);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (motion && !preference.matches) entry.target.animate([{ opacity: .25, transform: 'translateY(26px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)' });
        observer.unobserve(entry.target);
      }
    }), { threshold: .08 });
    document.querySelectorAll('.nx-entrance').forEach(node => observer.observe(node));
    let frame = 0;
    function update() { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const total = document.documentElement.scrollHeight - window.innerHeight; if (progress.current) progress.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`; }); }
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, [motion]);
  return <div className="nx-site" data-motion={motion ? 'on' : 'off'}>
    <a className="nx-skip" href="#main-content">İçeriğe geç</a><div className="nx-progress" ref={progress} aria-hidden="true" /><SiteHeader />
    <main id="main-content">
      <section className="nx-hero">
        <div className="nx-hero-copy"><span className="nx-kicker"><span className="nx-live-dot" /> İSTANBUL / AVRUPA & ASYA</span><h1>Yaşam<br />alanlarınıza<br /><em>ferahlık</em><span className="nx-hero-last">katıyoruz.</span></h1><p>Evinizde, ofisinizde, inşaat sonrası alanlarda ve en sevdiğiniz köşede.<br />Hayata daha ferah bir yer açın.</p><div className="nx-hero-actions"><a className="nx-btn" href={whatsappUrl(generalMessage)}>Hemen teklif al <ArrowUpRight size={21} /></a><a className="nx-quiet-link" href="#hizmetler">Keşfet <ArrowDown size={17} /></a></div><div className="nx-hero-foot"><span>EV / OFİS / İNŞAAT SONRASI</span><button type="button" onClick={() => setMotion(!motion)} aria-pressed={!motion} aria-label={motion ? 'Animasyonları durdur' : 'Animasyonları etkinleştir'}>{motion ? <Pause size={14} /> : <Play size={14} />}<span>{motion ? 'Hareketi durdur' : 'Hareketi aç'}</span></button></div></div>
        <div className="nx-hero-scene"><Photo src="/images/living.webp" alt={photoDescriptions[0]} priority /><div className="nx-brand-plaque"><Image src="/images/nezafet-logo.png" alt="Nezafet Temizlik" width={156} height={105} /></div><div className="nx-scene-label"><Sparkles size={17} /> DAHA FAZLA FERAHLIK.</div><div className="nx-scene-bottom"><span>Temiz bir alan.<br /><strong>Yeni bir başlangıç.</strong></span><a href="#hizmetler" aria-label="Hizmetleri keşfet"><ArrowDown size={26} /></a></div><div className="nx-inset"><div className="nx-inset-photo"><Photo src="/images/sofa-cleaning.webp" alt={photoDescriptions[1]} sizes="180px" /></div><div><span>SEVDİĞİNİZ KÖŞEYE</span><strong>Biraz daha özen.</strong><Sparkles size={16} /></div></div></div>
      </section>
      <div className="nx-assurance"><span><CircleCheck size={18} /> İhtiyaca özel planlama</span><span><MessageCircle size={18} /> Doğrudan iletişim</span><span><Sparkles size={18} /> Detaylara özen</span><span className="nx-assurance-location"><MapPin size={18} /> İstanbul’un iki yakası</span></div>
      <ServiceExplorer />
      <section className="nx-philosophy nx-section">
        <div className="nx-philosophy-title nx-entrance"><span className="nx-kicker">02 / NEZAFET YAKLAŞIMI</span><h2>Sadece temiz değil.<br /><em>İyi hissettiren.</em></h2><p>Bir alanın temizliği kadar, o alanda nasıl hissettiğiniz de önemli. Bu yüzden işimize özen, iletişimimize açıklık katıyoruz.</p><Link href="/hakkimizda" className="nx-link">Bizi yakından tanıyın <ArrowUpRight size={19} /></Link></div>
        <div className="nx-bento"><article className="nx-bento-photo nx-entrance"><Photo src="/images/detail-showcase.webp" alt="Parlak yaşam alanında yüzey, cam, koltuk ve zemin detaylarını gösteren temsili temizlik görseli" sizes="(max-width: 800px) 100vw, 30vw" /><div><span>YAKLAŞIMIMIZ</span><h3>Detaylar fark yaratır.</h3></div></article><article className="nx-bento-mint nx-entrance"><Sparkles size={30} strokeWidth={1.3} /><h3>Size özel.<br />Alanınıza uygun.</h3><p>Standart bir liste değil, ihtiyacınıza göre netleşen bir hizmet kapsamı.</p></article><article className="nx-bento-dark nx-entrance"><MessageCircle size={27} strokeWidth={1.3} /><h3>Aramızda sadece<br />bir mesaj var.</h3><a href={whatsappUrl(generalMessage)}>Birlikte planlayalım <ArrowUpRight size={21} /></a></article></div>
      </section>
      <section className="nx-process nx-section"><div className="nx-heading nx-entrance"><div><span className="nx-kicker">03 / NASIL ÇALIŞIYORUZ?</span><h2>Sizin için kolay.<br /><em>Bizim için özenli.</em></h2></div><p>Karmaşık süreçler yok.<br />İhtiyacınızdan başlayalım.</p></div><ol>{[['Tanışalım.', 'Temizlik ihtiyacınızı ve bulunduğunuz ilçeyi bizimle paylaşın.'], ['Birlikte planlayalım.', 'Kapsamı, uygun günü ve teklif detaylarını netleştirelim.'], ['Ferahlığa yer açın.', 'Kararlaştırılan hizmeti, planlanan zamanda uygulayalım.']].map(([title, body], index) => <li className="nx-entrance" key={title}><span className="nx-step-number">0{index + 1}</span><ArrowRight size={24} /><h3>{title}</h3><p>{body}</p></li>)}</ol></section>
      <section className="nx-region"><div className="nx-region-art" aria-hidden="true"><div /><div /><div /><MapPin size={43} strokeWidth={1.25} /><span>İSTANBUL / AVRUPA & ASYA</span></div><div className="nx-region-copy nx-entrance"><span className="nx-kicker">YAKININIZDAYIZ</span><h2>Şehrin her iki yakasında,<br /><em>sizin yanınızda.</em></h2><p>İstanbul’un Avrupa ve Anadolu (Asya) yakalarında ev, ofis, koltuk, cam, zemin ve inşaat sonrası temizlik hizmetlerini ihtiyacınıza göre planlıyoruz.</p><a className="nx-btn nx-btn-white" href={whatsappUrl("Merhaba Nezafet Temizlik, İstanbul’da bulunduğum bölge için temizlik hizmeti hakkında bilgi almak istiyorum.")}>Bölgem için bilgi al <ArrowUpRight size={20} /></a></div></section>
      <ServiceCatalog />
      <section className="nx-faq nx-section" id="sss"><div className="nx-entrance"><span className="nx-kicker">AKLINIZDA KALMASIN</span><h2>Küçük sorular.<br /><em>Net cevaplar.</em></h2><p>Başka bir sorunuz mu var?</p><a className="nx-link" href={whatsappUrl(generalMessage)}>Bize yazın <ArrowUpRight size={19} /></a></div><div>{faqs.map(([question, answer], index) => <details key={question}><summary><span>0{index + 1}</span>{question}<ChevronDown size={20} /></summary><p>{answer}</p></details>)}</div></section>
      <QuoteStudio />
    </main>
    <div className="nx-footer-word" aria-hidden="true">nezafet<span>✳</span></div><SiteFooter />
  </div>;
}
