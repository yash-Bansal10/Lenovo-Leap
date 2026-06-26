import { useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Button from '../components/ui/Button'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('All fields are required.')
      return
    }

    setSuccess(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div>
      <Navbar />
      <main>
        <section className="section" style={{ minHeight: 'calc(100vh - 140px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="container" style={{ maxWidth: 600, width: '100%' }}>
            <div className="card" style={{ padding: 'var(--space-8)' }}>
              <h1 style={{ marginBottom: 'var(--space-2)', textAlign: 'center' }}>Contact <span className="gradient-text">Us</span></h1>
              <p style={{ textAlign: 'center', marginBottom: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>Have questions? We'd love to hear from you.</p>
              
              {error && <div style={{ color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)', fontSize: 'var(--text-sm)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{error}</div>}
              {success && <div style={{ color: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)', fontSize: 'var(--text-sm)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>Message sent successfully!</div>}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label htmlFor="name" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none', transition: 'border-color 0.2s' }} />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label htmlFor="email" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none', transition: 'border-color 0.2s' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label htmlFor="subject" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Subject</label>
                  <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none', transition: 'border-color 0.2s' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <label htmlFor="message" style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Message</label>
                  <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} style={{ padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', background: 'var(--color-bg)', color: 'var(--color-text)', outline: 'none', resize: 'vertical', transition: 'border-color 0.2s' }}></textarea>
                </div>

                <Button type="submit" variant="primary" style={{ marginTop: 'var(--space-2)', width: '100%', padding: '12px' }}>Send Message</Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default ContactPage
