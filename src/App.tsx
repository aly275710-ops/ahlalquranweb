import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

const NAVY = '#0B1F4B'
const NAVY_LIGHT = '#132C63'
const GOLD = '#D4A941'

const SECTIONS = [
  { id: 'report', title: 'تقرير الطالب', text: 'التقييم العام والمستوى والملاحظات' },
  { id: 'homework', title: 'الواجبات', text: 'قائمة الواجبات وحالة كل واجب' },
  { id: 'attendance', title: 'الحضور والغياب', text: 'سجل الحضور حسب التواريخ' },
  { id: 'info', title: 'معلومات الطالب', text: 'البيانات الشخصية وبيانات ولي الأمر' },
  { id: 'competitions', title: 'المسابقات', text: 'المسابقات الحالية والسابقة ونتائجها' },
  { id: 'progress', title: 'التطور', text: 'رسم يوضح تقدّم الطالب عبر الوقت' },
]

export default function App() {
  const [name, setName] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      const uid = data.user?.id
      if (!uid) return
      const { data: student } = await supabase
        .from('students')
        .select('full_name')
        .eq('user_id', uid)
        .maybeSingle()
      if (student) setName(student.full_name)
    })
  }, [])

  return (
    <div
      dir="rtl"
      style={{
        minHeight: '100vh',
        background: NAVY,
        color: '#FFFFFF',
        fontFamily: "'Tajawal', sans-serif",
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          padding: '16px 24px',
          borderBottom: `2px solid ${GOLD}`,
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}logo.jpg`}
          alt="شعار أهل القرآن"
          style={{ height: 72, background: '#FFFFFF', borderRadius: 8, padding: 4 }}
        />

        <nav style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              style={{ color: '#FFFFFF', textDecoration: 'none', fontWeight: 600 }}
            >
              {s.title}
            </a>
          ))}
        </nav>
      </header>

      <section
        style={{
          padding: '80px 24px',
          textAlign: 'center',
          background: `linear-gradient(180deg, ${NAVY_LIGHT}, ${NAVY})`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            background: GOLD,
            color: NAVY,
            padding: '6px 18px',
            borderRadius: 999,
            fontWeight: 700,
            marginBottom: 24,
          }}
        >
          جمعية المحافظة على القرآن الكريم
        </div>

        <h1
          style={{
            fontSize: 'clamp(32px, 6vw, 56px)',
            fontWeight: 800,
            color: GOLD,
            margin: 0,
          }}
        >
          أهلاً وسهلاً فيك{name ? `، ${name}` : ''}
        </h1>

        <p style={{ fontSize: 20, opacity: 0.85, marginTop: 16 }}>
          متابعة تقدّم الطالب في حفظ القرآن الكريم وتلاوته
        </p>

        <a
          href="#report"
          style={{
            display: 'inline-block',
            marginTop: 32,
            background: GOLD,
            color: NAVY,
            padding: '14px 36px',
            borderRadius: 12,
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          تصفح الآن
        </a>
      </section>

      <main style={{ padding: '48px 24px', maxWidth: 1100, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
          }}
        >
          {SECTIONS.map((s) => (
            <div
              key={s.id}
              id={s.id}
              style={{
                background: NAVY_LIGHT,
                border: `1px solid ${GOLD}`,
                borderRadius: 16,
                padding: 24,
                scrollMarginTop: 24,
              }}
            >
              <h2 style={{ color: GOLD, fontSize: 22, margin: '0 0 8px' }}>{s.title}</h2>
              <p style={{ margin: 0, opacity: 0.85, lineHeight: 1.7 }}>{s.text}</p>
            </div>
          ))}
        </div>

        <section id="stories" style={{ marginTop: 64, scrollMarginTop: 24 }}>
          <h2 style={{ color: GOLD, fontSize: 28, textAlign: 'center' }}>قصص من القرآن</h2>
          <div
            style={{
              background: NAVY_LIGHT,
              border: `1px solid ${GOLD}`,
              borderRadius: 16,
              padding: 32,
              marginTop: 24,
              textAlign: 'center',
              lineHeight: 1.8,
              opacity: 0.9,
            }}
          >
            تأملات وقصص من القرآن الكريم، تُنشر هنا على شكل سلسلة.
          </div>
        </section>
      </main>
    </div>
  )
}
