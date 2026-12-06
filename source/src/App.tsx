import React, { useEffect } from 'react';
import logo from './assets/logo.png';
import room from './assets/room.jpg';

const SERVICES = [
  {
    ar: 'علاج أسنان الأطفال',
    d: 'وقاية وتعليم، وتعامل مع الأطفال مصمم ألا يخيفهم.',
  },
  {
    ar: 'تجميل الأسنان',
    d: 'تقويم، وتيجان، وعدسات، وتبييض، وجسور، وإعادة تشكيل اللثة.',
  },
  {
    ar: 'علاج وحشو الأسنان',
    d: 'تشخيص السن المتضرر وعلاجه وحشوه.',
  },
  {
    ar: 'جراحة الأسنان',
    d: 'جراحات الفم والأسنان للكبار والصغار.',
  },
  {
    ar: 'علاج الجذور (حشو العصب)',
    d: 'الحفاظ على السن الطبيعي بدل خلعه.',
  },
  {
    ar: 'زراعة الأسنان',
    d: 'تعويض الأسنان المفقودة أو التي ستُخلع.',
  },
];

const COMFORT = [
  'ثلاث مناطق انتظار منفصلة، وإحداها مخصصة للأطفال.',
  'تعقيم الأدوات بأجهزة حديثة بعد كل مريض.',
  'تقليل عدد الحجوزات في اليوم حتى لا ينتظر المريض داخل العيادة.',
  'تهوية طبيعية جيدة داخل العيادة.',
];

export function App() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('e-js');
    const els = Array.from(document.querySelectorAll('.e-rv'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('e-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('e-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="e" dir="rtl" lang="ar">
      <a className="e-skip" href="#services">
        تخطَّ إلى الخدمات
      </a>

      <div className="e-shell">
        <aside className="e-rail">
          <div className="e-rail-in">
            <div className="e-mark">
              <img src={logo} alt="شعار عيادة إيف دنتال" width={900} height={1038} />
            </div>
            <p className="e-name-ar">مركز د/ عفاف الجمل</p>
            <p className="e-name-sub">لطب وجراحة الأسنان</p>
            <p className="e-name-lat">Eve Dental Clinic</p>

            <div className="e-rail-block">
              <p className="e-rail-label">الحجز والاستفسار</p>
              <a className="e-tel" href="tel:+201551120206" dir="ltr">
                0155 112 0206
              </a>
            </div>

            <div className="e-rail-block">
              <p className="e-rail-label">العنوان</p>
              <p className="e-addr">
                برج ٢٤ بفاريا تاورز، الشارع التجاري، زهراء المعادي، خلف مركز صيانة بفاريا فرع دائري
                المعادي.
              </p>
            </div>

            <div className="e-rail-block">
              <p className="e-rail-label">الحضور</p>
              <p className="e-hours-mini">
                الأحد – الخميس
                <br />
                ١٠ ص – ٤ م &nbsp;·&nbsp; ٦ م – ٩ م
                <br />
                الجمعة والسبت: مغلق
              </p>
            </div>

            <a
              className="e-fb"
              href="https://www.facebook.com/EveDentalClinic/"
              rel="noopener noreferrer"
              target="_blank"
            >
              صفحة العيادة على فيسبوك
            </a>
          </div>
        </aside>

        <main className="e-main">
          <section className="e-intro">
            <p className="e-kicker">زهراء المعادي — القاهرة</p>
            <h1 className="e-h1">
              عيادة أسنان
              <span>للسيدات والأطفال</span>
            </h1>
            <p className="e-stand">
              العيادة تعرّف نفسها بأنها أول عيادة أسنان في المعادي متخصصة في أسنان السيدات
              والأطفال، وتقول إنها تعطي كل مريض ما يستحقه من الاهتمام حتى يخرج مطمئنًا.
            </p>
            <p className="e-stand-2">
              «الاهتمام والجودة والأمان» — الكلمات الثلاث التي تلخّص بها العيادة عملها.
            </p>
          </section>

          <figure className="e-plate e-rv">
            <img
              src={room}
              alt="غرفة علاج أسنان حديثة: كرسي، ومصباح، ووحدة أدوات بجانب النافذة."
              width={1200}
              height={1583}
            />
            <figcaption>
              غرفة علاج أسنان — صورة توضيحية من ويكيميديا كومنز، رخصة CC BY 2.0، وليست من عيادة
              المركز.
            </figcaption>
          </figure>

          <section className="e-services" id="services">
            <div className="e-sec-head e-rv">
              <h2 className="e-h2">الخدمات</h2>
              <p className="e-sec-note">ست خدمات كما وردت في الموقع القديم للعيادة.</p>
            </div>
            <ul className="e-svc">
              {SERVICES.map((s) => (
                <li className="e-svc-item e-rv" key={s.ar}>
                  <h3>{s.ar}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="e-comfort">
            <div className="e-sec-head e-rv">
              <h2 className="e-h2">داخل العيادة</h2>
              <p className="e-sec-note">ما تذكره العيادة عن ترتيب المكان والانتظار.</p>
            </div>
            <ul className="e-points e-rv">
              {COMFORT.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          <section className="e-hours">
            <div className="e-sec-head e-rv">
              <h2 className="e-h2">المواعيد</h2>
              <p className="e-sec-note">مواعيد العمل المنشورة على الموقع القديم.</p>
            </div>
            <table className="e-table e-rv">
              <tbody>
                <tr>
                  <th scope="row">الأحد – الخميس</th>
                  <td>
                    ١٠ صباحًا – ٤ عصرًا
                    <span>و ٦ مساءً – ٩ مساءً</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">الجمعة والسبت</th>
                  <td className="e-closed">مغلق</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="e-contact">
            <div className="e-sec-head e-rv">
              <h2 className="e-h2">الحجز</h2>
            </div>
            <div className="e-contact-in e-rv">
              <a className="e-contact-tel" href="tel:+201551120206" dir="ltr">
                0155 112 0206
              </a>
              <p className="e-contact-line">
                الاتصال على الرقم أعلاه لحجز موعد. العنوان: برج ٢٤ بفاريا تاورز، الشارع التجاري،
                زهراء المعادي.
              </p>
            </div>
          </section>

          <footer className="e-foot">
            <p className="e-foot-name">Eve Dental Clinic — مركز د/ عفاف الجمل</p>
            <p className="e-foot-line">
              تصميم عرض غير رسمي. النصوص والبيانات من الموقع القديم للعيادة، وصورة غرفة العلاج من
              ويكيميديا كومنز برخصة CC BY 2.0.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
