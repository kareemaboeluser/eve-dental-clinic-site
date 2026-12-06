import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';

import chairPhoto from './photos/chair.jpg';
import waitingPhoto from './photos/waiting.jpg';
import kidsPhoto from './photos/kids.jpg';
import corridorPhoto from './photos/corridor.jpg';
import toolsPhoto from './photos/tools.jpg';
import roomPhoto from './photos/room.jpg';

const WA = '201551120206';
const TEL = '+201551120206';
const TEL_DISPLAY = '01551120206';
const MAPS = 'https://maps.google.com/?q=' + encodeURIComponent('برج 24 بفاريا تاورز، الشارع التجاري، زهراء المعادي، القاهرة');

const wa = (message: string) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;

const SERVICES = [
    { n: '١', title: 'علاج أسنان الأطفال', note: 'زيارات هادية للأطفال، والتعامل معاهم مدرب عليه.' },
    { n: '٢', title: 'تجميل الأسنان', note: 'تقويم، تيجان، فينير، تبييض، جسور، وتجميل اللثة.' },
    { n: '٣', title: 'علاج وحشو الأسنان', note: 'تشخيص وحشو الضرس اللي فيه مشكلة.' },
    { n: '٤', title: 'جراحة الأسنان', note: 'خلع وجراحات الفم والأسنان.' },
    { n: '٥', title: 'علاج الجذور (حشو العصب)', note: 'إنقاذ الضرس بدل خلعه.' },
    { n: '٦', title: 'زراعة الأسنان', note: 'تعويض الأسنان المفقودة بزرعة.' },
];

const HOURS = [
    { day: 'الأحد', slots: ['١٠ ص – ٤ م', '٦ م – ٩ م'] },
    { day: 'الاثنين', slots: ['١٠ ص – ٤ م', '٦ م – ٩ م'] },
    { day: 'الثلاثاء', slots: ['١٠ ص – ٤ م', '٦ م – ٩ م'] },
    { day: 'الأربعاء', slots: ['١٠ ص – ٤ م', '٦ م – ٩ م'] },
    { day: 'الخميس', slots: ['١٠ ص – ٤ م', '٦ م – ٩ م'] },
    { day: 'الجمعة', slots: ['مغلق'] },
    { day: 'السبت', slots: ['مغلق'] },
];

function WaIcon() {
    return (
        <svg className="eve-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
                d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.86 9.86 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm0 17.96h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.15 8.15 0 0 1-1.25-4.34c0-4.52 3.68-8.2 8.2-8.2a8.2 8.2 0 0 1 8.19 8.21c0 4.52-3.67 8.17-8.19 8.17Zm4.5-6.13c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.65.8-.8.97-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.7 2.6 4.12 3.64.58.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.42-.58 1.62-1.15.2-.56.2-1.05.14-1.15-.06-.1-.23-.16-.48-.29Z"
                fill="currentColor"
            />
        </svg>
    );
}

function useReveal() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (!items.length) return;
        root.classList.add('eve-reveal-ready');
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        (entry.target as HTMLElement).classList.add('is-in');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
        );
        items.forEach((item) => io.observe(item));
        return () => io.disconnect();
    }, []);
    return ref;
}

function RoomCube() {
    const tiltRef = useRef<HTMLDivElement>(null);

    const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
        const el = tiltRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty('--eve-tilt-x', `${(-py * 10).toFixed(2)}deg`);
        el.style.setProperty('--eve-tilt-y', `${(px * 14).toFixed(2)}deg`);
    };
    const onLeave = () => {
        const el = tiltRef.current;
        if (!el) return;
        el.style.setProperty('--eve-tilt-x', '0deg');
        el.style.setProperty('--eve-tilt-y', '0deg');
    };

    return (
        <div className="eve-cube" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div className="eve-cube__tilt" ref={tiltRef}>
                <div className="eve-cube__spin">
                    <figure className="eve-face eve-face--front">
                        <img src={chairPhoto} alt="غرفة علاج في العيادة" loading="lazy" />
                        <figcaption>غرفة العلاج</figcaption>
                    </figure>
                    <figure className="eve-face eve-face--right">
                        <img src={kidsPhoto} alt="ركن الأطفال في العيادة" loading="lazy" />
                        <figcaption>ركن الأطفال</figcaption>
                    </figure>
                    <figure className="eve-face eve-face--top">
                        <img src={waitingPhoto} alt="صالة الانتظار في العيادة" loading="lazy" />
                        <figcaption>صالة الانتظار</figcaption>
                    </figure>
                </div>
            </div>
            <p className="eve-cube__note">صور من موقع العيادة.</p>
        </div>
    );
}

export function App() {
    const pageRef = useReveal();

    useEffect(() => {
        const meta = document.createElement('meta');
        meta.name = 'robots';
        meta.content = 'noindex, nofollow';
        document.head.appendChild(meta);
        return () => {
            meta.remove();
        };
    }, []);

    return (
        <FileCard>
            <div className="eve-page" ref={pageRef} dir="rtl" lang="ar">
                <header className="eve-top">
                    <a className="eve-brand" href="#top">
                        <span className="eve-brand__mark" aria-hidden="true">E</span>
                        <span className="eve-brand__text">
                            <span className="eve-brand__name">Eve Dental Clinic</span>
                            <span className="eve-brand__sub">مركز د/ عفاف الجمل · المعادي</span>
                        </span>
                    </a>
                    <nav className="eve-nav" aria-label="أقسام الصفحة">
                        <a href="#services">الخدمات</a>
                        <a href="#hours">المواعيد</a>
                        <a href="#inside">العيادة</a>
                        <a href="#place">العنوان</a>
                    </nav>
                    <a className="eve-topcta" href={wa('السلام عليكم، أرجو حجز ميعاد في Eve Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                        <WaIcon />
                        واتساب
                    </a>
                </header>

                <section className="eve-hero" id="top">
                    <div className="eve-hero__copy">
                        <p className="eve-eyebrow">أسنان الكبار والأطفال · زهراء المعادي</p>
                        <h1>
                            عيادة أسنان
                            <span>للسيدات والأطفال.</span>
                        </h1>
                        <p className="eve-lede">
                            مركز د/ عفاف الجمل في زهراء المعادي: علاج وتجميل وزراعة أسنان، وركن مخصص للأطفال،
                            ومواعيد من الأحد للخميس على فترتين.
                        </p>
                        <div className="eve-hero__actions">
                            <a className="eve-btn eve-btn--solid" href={wa('السلام عليكم، أرجو حجز ميعاد في Eve Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                احجز على واتساب
                            </a>
                            <a className="eve-btn eve-btn--ghost" href={`tel:${TEL}`}>
                                <span dir="ltr">{TEL_DISPLAY}</span>
                            </a>
                        </div>
                        <p className="eve-hero__fine">
                            الصفحة دي عرض تصميم، والحجز بيتفتح في واتساب. مفيش بيانات بتتخزن هنا.
                        </p>
                    </div>
                    <RoomCube />
                </section>

                <section className="eve-strip" aria-label="ملخص سريع">
                    <div className="eve-strip__cell">
                        <span className="eve-strip__label">التخصص</span>
                        <span className="eve-strip__value">طب وجراحة الأسنان</span>
                    </div>
                    <div className="eve-strip__cell">
                        <span className="eve-strip__label">المكان</span>
                        <span className="eve-strip__value">زهراء المعادي — بفاريا تاورز</span>
                    </div>
                    <div className="eve-strip__cell">
                        <span className="eve-strip__label">المواعيد</span>
                        <span className="eve-strip__value">الأحد – الخميس · فترتين</span>
                    </div>
                    <div className="eve-strip__cell">
                        <span className="eve-strip__label">الحجز</span>
                        <span className="eve-strip__value">واتساب أو تليفون · <span dir="ltr">{TEL_DISPLAY}</span></span>
                    </div>
                </section>

                <section className="eve-sec" id="services">
                    <div className="eve-sec__head" data-reveal>
                        <h2>الخدمات</h2>
                        <p>الست خدمات اللي منشورة على موقع العيادة، من غير إضافات.</p>
                    </div>
                    <div className="eve-cards">
                        {SERVICES.map((service) => (
                            <article className="eve-card" key={service.n} data-reveal>
                                <span className="eve-card__n">{service.n}</span>
                                <h3>{service.title}</h3>
                                <p>{service.note}</p>
                                <a className="eve-card__cta" href={wa(`السلام عليكم، عندي سؤال عن: ${service.title}.`)} target="_blank" rel="noopener noreferrer">
                                    اسأل على واتساب
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="eve-sec eve-sec--tint" id="hours">
                    <div className="eve-sec__head" data-reveal>
                        <h2>المواعيد</h2>
                        <p>الأحد للخميس على فترتين، والجمعة والسبت العيادة مقفولة.</p>
                    </div>
                    <div className="eve-hours">
                        {HOURS.map((row) => {
                            const closed = row.slots[0] === 'مغلق';
                            return (
                                <div className={`eve-hour${closed ? ' is-closed' : ''}`} key={row.day} data-reveal>
                                    <span className="eve-hour__day">{row.day}</span>
                                    <span className="eve-hour__slots">
                                        {row.slots.map((slot) => (
                                            <span key={slot}>{slot}</span>
                                        ))}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                    <p className="eve-note">
                        المواعيد منقولة من موقع العيادة الرسمي. أكد الميعاد على واتساب قبل ما تيجي.
                    </p>
                </section>

                <section className="eve-sec" id="inside">
                    <div className="eve-sec__head" data-reveal>
                        <h2>العيادة من جوه</h2>
                        <p>صور من موقع العيادة، وبتستخدم هنا في عرض التصميم بس.</p>
                    </div>
                    <div className="eve-gallery">
                        <figure data-reveal>
                            <img src={roomPhoto} alt="غرفة علاج" loading="lazy" />
                            <figcaption>غرفة علاج</figcaption>
                        </figure>
                        <figure data-reveal>
                            <img src={corridorPhoto} alt="ممر العيادة" loading="lazy" />
                            <figcaption>الممر</figcaption>
                        </figure>
                        <figure data-reveal>
                            <img src={toolsPhoto} alt="أدوات الأسنان" loading="lazy" />
                            <figcaption>الأدوات</figcaption>
                        </figure>
                    </div>
                </section>

                <section className="eve-place" id="place">
                    <div className="eve-place__copy">
                        <h2>العنوان والوصول</h2>
                        <address>
                            برج ٢٤ بفاريا تاورز، الشارع التجاري
                            <br />
                            زهراء المعادي، القاهرة — خلف مركز صيانة بفاريا، فرع الدائري
                        </address>
                        <p className="eve-place__phone">
                            <span dir="ltr">{TEL_DISPLAY}</span>
                        </p>
                        <div className="eve-place__actions">
                            <a className="eve-btn eve-btn--solid" href={wa('السلام عليكم، أرجو حجز ميعاد في Eve Dental Clinic.')} target="_blank" rel="noopener noreferrer">
                                <WaIcon />
                                واتساب
                            </a>
                            <a className="eve-btn eve-btn--ghost" href={MAPS} target="_blank" rel="noopener noreferrer">
                                افتح على الخريطة
                            </a>
                        </div>
                    </div>
                    <div className="eve-place__aside">
                        <p className="eve-place__kicker">اللي بيتميز بيه المركز</p>
                        <ul>
                            <li>عيادة مخصصة للسيدات والأطفال.</li>
                            <li>ركن انتظار للأطفال داخل العيادة.</li>
                            <li>تعقيم للأدوات بين كل مريض.</li>
                        </ul>
                        <p className="eve-place__fine">
                            دي نقاط من كلام المركز عن نفسه على موقعه، مش تقييم مننا.
                        </p>
                    </div>
                </section>

                <footer className="eve-foot eve-foot--slim">
                    <p>نموذج تصميم غير رسمي — مش الصفحة الرسمية للعيادة. الصور من موقع العيادة وحقوقها للعيادة.</p>
                </footer>
            </div>
        </FileCard>
    );
}
