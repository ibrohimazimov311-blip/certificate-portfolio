import { useEffect, useRef, useState } from 'react'
import { LuCodeXml } from 'react-icons/lu'
import { MdLanguage } from 'react-icons/md'
import { GiMaterialsScience } from 'react-icons/gi'
import { FaSun } from 'react-icons/fa'
import { IoMoonSharp } from 'react-icons/io5'

const courses = ['Frontend Dasturlash', 'Backend Dasturlash', 'SMM', 'Graphic Design', 'Marketing', 'Matematika', 'Ingliz tili', 'Rus tili', 'Mental arifmetika']
const categories = { programming: ['Frontend Dasturlash', 'Backend Dasturlash', 'SMM', 'Graphic Design', 'Marketing'], languages: ['Ingliz tili', 'Rus tili'], exact: ['Matematika', 'Mental arifmetika'] }
const emptyForm = { firstName: '', lastName: '', date: '', course: courses[0], mentor: '' }
const translations = {
  uz: { certificates: 'Sertifikatlar', create: 'Yangi sertifikat', preview: 'Sertifikat preview', subtitle: 'Yaratilgan sertifikatlarni kategoriyalar bo‘yicha boshqaring.', programming: 'Dasturlash', languages: 'Tillar', exact: 'Aniq fanlar', view: 'Ko‘rish', empty: 'Bu kategoriyada sertifikat yo‘q', edit: 'Tahrirlash', download: 'PDF yuklab olish', print: 'Chop etish', formTitle: 'Sertifikat yaratish', firstName: 'Ism', lastName: 'Familiya', date: 'Tugatgan sana', course: 'Tugatilgan kurs', mentor: 'Mentor ismi', cancel: 'Bekor qilish', generate: 'Sertifikat yaratish', waiting: 'Sertifikatni ko‘rish uchun kartadagi tugmani bosing' },
  ru: { certificates: 'Сертификаты', create: 'Новый сертификат', preview: 'Предпросмотр сертификата', subtitle: 'Управляйте сертификатами по категориям.', programming: 'Программирование', languages: 'Языки', exact: 'Точные науки', view: 'Просмотр', empty: 'В этой категории сертификатов нет', edit: 'Изменить', download: 'Скачать PDF', print: 'Печать', formTitle: 'Создать сертификат', firstName: 'Имя', lastName: 'Фамилия', date: 'Дата окончания', course: 'Завершенный курс', mentor: 'Имя ментора', cancel: 'Отмена', generate: 'Создать сертификат', waiting: 'Нажмите кнопку просмотра на карточке' },
  en: { certificates: 'Certificates', create: 'New certificate', preview: 'Certificate preview', subtitle: 'Manage generated certificates by category.', programming: 'Programming', languages: 'Languages', exact: 'Exact sciences', view: 'View', empty: 'No certificates in this category', edit: 'Edit', download: 'Download PDF', print: 'Print', formTitle: 'Create certificate', firstName: 'First name', lastName: 'Last name', date: 'Completion date', course: 'Completed course', mentor: 'Mentor name', cancel: 'Cancel', generate: 'Create certificate', waiting: 'Click view on a certificate card' },
}

function Logo() { return <div className="logo"><span className="target-mark"><i /></span><span><b><em>T</em>ARGET</b><small>IT <strong>SCHOOL</strong></small></span></div> }

function Modal({ form, setForm, onClose, onSubmit, t }) {
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  return <div className="modal-layer" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true"><button className="close-button" type="button" onClick={onClose}>×</button><span className="modal-label">TARGET IT SCHOOL</span><h2>{t.formTitle}</h2><p className="modal-description">{t.subtitle}</p><form onSubmit={onSubmit}><div className="form-row"><label>{t.firstName}<input value={form.firstName} onChange={(event) => update('firstName', event.target.value)} required /></label><label>{t.lastName}<input value={form.lastName} onChange={(event) => update('lastName', event.target.value)} required /></label></div><label>{t.date}<input type="date" value={form.date} onChange={(event) => update('date', event.target.value)} required /></label><label>{t.course}<select value={form.course} onChange={(event) => update('course', event.target.value)}>{courses.map((course) => <option key={course}>{course}</option>)}</select></label><label>{t.mentor}<input value={form.mentor} onChange={(event) => update('mentor', event.target.value)} placeholder="Masalan, Abdulloh Karimov" required /></label><div className="form-actions"><button type="button" className="button secondary" onClick={onClose}>{t.cancel}</button><button type="submit" className="button primary">{t.generate}</button></div></form></section></div>
}

function Certificate({ form, certificateRef }) {
  const date = new Date(`${form.date}T12:00:00`).toLocaleDateString('uz-UZ')
  return <div className="certificate" ref={certificateRef}><div className="cert-border" /><div className="red-panel top-panel" /><div className="red-panel bottom-panel" /><div className="black-panel" /><div className="gold-panel" /><div className="cert-content"><div className="cert-header"><Logo /><span className="it-park">◆ IT <b>PARK</b><small>START LOCAL & GO GLOBAL</small></span></div><p className="organization">O‘ZBEKISTON RESPUBLIKASI&nbsp;&nbsp; TOSHKENT SHAHRI<br /><b>“TARGET IT ACADEMY” MAS’ULIYATI CHEKLANGAN<br />JAMIYAT TOMONIDAN</b></p><div className="recipient"><strong>{form.firstName} {form.lastName}</strong><i /><span>ga</span></div><p className="course-line">“{form.course.toUpperCase()}”<br /><b>YO‘NALISHINI MUVAFFAQIYATLI<br />TAMOMLAGANLIGI UCHUN</b></p><h1>SERTIFIKAT</h1><p className="presented">TAQDIM ETILDI</p><div className="certificate-meta"><div className="date-field"><b>{date}</b><i /><span>Sana</span></div><div><span>Mentor:</span><b>{form.mentor}</b><span>Direktor:</span><b>Sayfutdinov Abdulloh</b></div></div><b className="certificate-code">NAS.UZ001&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MT.0324-05</b></div><div className="seal"><b>TARGET</b><span>IT ACADEMY</span><small>XUJJATLAR UCHUN</small></div><div className="cert-footer" /></div>
}

function App() {
  const [certificates, setCertificates] = useState(() => JSON.parse(localStorage.getItem('target-certificates') || '[]'))
  const [form, setForm] = useState(emptyForm)
  const [modalOpen, setModalOpen] = useState(false)
  const [activePage, setActivePage] = useState('programming')
  const [selected, setSelected] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('target-theme') || 'light')
  const [language, setLanguage] = useState(() => localStorage.getItem('target-language') || 'uz')
  const [languageOpen, setLanguageOpen] = useState(false)
  const certificateRef = useRef(null)
  const t = translations[language]

  useEffect(() => localStorage.setItem('target-certificates', JSON.stringify(certificates)), [certificates])
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('target-theme', theme) }, [theme])
  useEffect(() => localStorage.setItem('target-language', language), [language])

  const submit = (event) => { event.preventDefault(); const created = { ...form, id: form.id || Date.now() }; setCertificates((current) => form.id ? current.map((certificate) => certificate.id === form.id ? created : certificate) : [created, ...current]); setSelected(created); setModalOpen(false); setForm(emptyForm) }
  const visible = certificates.filter((certificate) => categories[activePage].includes(certificate.course))
  const categoryCount = (category) => certificates.filter((certificate) => categories[category].includes(certificate.course)).length
  const changePage = (page) => { setActivePage(page); setSelected(null) }
  const pageButton = (page, Icon, label) => <button className={activePage === page ? 'active' : ''} onClick={() => changePage(page)}><span className="nav-icon"><Icon aria-hidden="true" /></span>{label}<em>{categoryCount(page)}</em></button>
  const openCertificatePrint = (mode) => {
    if (!certificateRef.current) return
    const exportWindow = window.open('', '_blank', 'width=1200,height=850')
    if (!exportWindow) return
    const styles = [...document.querySelectorAll('style, link[rel="stylesheet"]')].map((style) => style.outerHTML).join('')
    exportWindow.document.write(`<html><head><title>${mode === 'pdf' ? 'Certificate PDF' : 'Certificate'}</title>${styles}<style>@page{size:landscape;margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important}body{display:grid;place-items:center;min-height:100vh}.certificate{width:1000px!important;min-width:0!important;box-shadow:none!important}</style></head><body>${certificateRef.current.outerHTML}</body></html>`)
    exportWindow.document.close()
    exportWindow.focus()
    setTimeout(() => exportWindow.print(), 700)
  }
  const printCertificate = () => openCertificatePrint('print')
  const downloadPdf = async () => {
    if (!certificateRef.current) return
    const loadScript = (src) => new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`)
      if (existing) { existing.addEventListener('load', resolve, { once: true }); resolve(); return }
      const script = document.createElement('script')
      script.src = src
      script.onload = resolve
      script.onerror = reject
      document.head.appendChild(script)
    })
    try {
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js')
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')
      const canvas = await window.html2canvas(certificateRef.current, { scale: 2, useCORS: true, backgroundColor: '#fafcfc' })
      const { jsPDF } = window.jspdf
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width, canvas.height] })
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width, canvas.height)
      pdf.save(`target-${selected.firstName}-${selected.lastName}.pdf`)
    } catch (error) {
      openCertificatePrint('pdf')
    }
  }
  const languageOptions = { uz: ['uz.png', 'O‘zbekcha'], ru: ['ru.png', 'Русский'], en: ['gb.png', 'English'] }

  return <div className="app-shell"><aside className="sidebar"><Logo /><nav>{pageButton('programming', LuCodeXml, t.programming)}{pageButton('languages', MdLanguage, t.languages)}{pageButton('exact', GiMaterialsScience, t.exact)}</nav><div className="sidebar-footer"><p>Target IT School</p><small>Certificate studio</small></div></aside><section className="workspace"><header className="topbar"><div><span className="eyebrow">TARGET IT SCHOOL / STUDIO</span><h1>{t.certificates}</h1></div><div className="nav-tools"><div className="language-switcher" aria-label="Language"><button className={language === 'uz' ? 'selected' : ''} onClick={() => setLanguage('uz')} aria-label="O‘zbekcha"><img src="https://flagcdn.com/w80/uz.png" alt="O‘zbekiston" /></button><button className={language === 'ru' ? 'selected' : ''} onClick={() => setLanguage('ru')} aria-label="Русский"><img src="https://flagcdn.com/w80/ru.png" alt="Русский" /></button><button className={language === 'en' ? 'selected' : ''} onClick={() => setLanguage('en')} aria-label="English"><img src="https://flagcdn.com/w80/gb.png" alt="English" /></button></div><button className="theme-button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">{theme === 'light' ? <IoMoonSharp /> : <FaSun />}</button><button className="button primary" onClick={() => setModalOpen(true)}>＋ {t.create}</button></div></header><main className="content"><div className="heading"><div><h2>{selected ? t.preview : t[activePage]}</h2><p>{selected ? t.waiting : t.subtitle}</p></div><span className="status ready">● {certificates.length}</span></div>{selected ? <><div className="toolbar"><button className="button outline" onClick={downloadPdf}>↓ {t.download}</button><button className="button outline" onClick={printCertificate}>▣ {t.print}</button><button className="button outline blue" onClick={() => { setForm(selected); setModalOpen(true) }}>✎ {t.edit}</button><button className="button outline" onClick={() => setSelected(null)}>← {t[activePage]}</button></div><div className="preview-stage"><Certificate form={selected} certificateRef={certificateRef} /></div></> : <div className="certificate-list">{visible.length ? visible.map((certificate) => <article className="certificate-card" key={certificate.id}><div className="card-mark">✓</div><div><strong>{certificate.firstName} {certificate.lastName}</strong><span>{certificate.course}</span><small>{certificate.date}</small></div><button className="button outline blue" onClick={() => setSelected(certificate)}>{t.view}</button></article>) : <div className="empty-preview"><b>{t.empty}</b><span>{t.create} tugmasini bosib yangi sertifikat yarating.</span></div>}</div>}</main></section>{modalOpen && <Modal form={form} setForm={setForm} onClose={() => setModalOpen(false)} onSubmit={submit} t={t} />}</div>
}

export default App
