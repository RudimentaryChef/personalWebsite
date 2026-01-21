import { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import styles from './Contact.module.css';
import PixelButton from '../UI/PixelButton';

export default function Contact() {
  const { profile } = useData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [terminalLines, setTerminalLines] = useState([
    { type: 'system', text: 'COMMUNICATION TERMINAL v1.0' },
    { type: 'system', text: '================================' },
    { type: 'info', text: '> Ready to receive transmission...' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTerminalLines((prev) => [
      ...prev,
      { type: 'input', text: `> NAME: ${formData.name}` },
      { type: 'input', text: `> EMAIL: ${formData.email}` },
      { type: 'input', text: `> MESSAGE: ${formData.message.slice(0, 50)}...` },
      { type: 'process', text: '> Processing transmission...' }
    ]);

    setTimeout(() => {
      setTerminalLines((prev) => [
        ...prev,
        { type: 'success', text: '> MESSAGE SENT SUCCESSFULLY!' },
        { type: 'info', text: '> Thank you for reaching out.' },
        { type: 'info', text: '> Response incoming soon...' }
      ]);
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleBracket}>[</span>
          TRANSMISSION
          <span className={styles.titleBracket}>]</span>
        </h2>

        <div className={styles.content}>
          <div className={styles.terminal}>
            <div className={styles.terminalHeader}>
              <div className={styles.terminalDots}>
                <span className={styles.dot} style={{ background: '#ff6b6b' }}></span>
                <span className={styles.dot} style={{ background: '#ffe66d' }}></span>
                <span className={styles.dot} style={{ background: '#00ff00' }}></span>
              </div>
              <span className={styles.terminalTitle}>terminal@portfolio</span>
            </div>
            <div className={styles.terminalBody}>
              {terminalLines.map((line, index) => (
                <p
                  key={index}
                  className={`${styles.terminalLine} ${styles[line.type]}`}
                >
                  {line.text}
                </p>
              ))}
              <span className={styles.cursor}>_</span>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="name" className={styles.label}>&gt; NAME:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter your name..."
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>&gt; EMAIL:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter your email..."
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="message" className={styles.label}>&gt; MESSAGE:</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Type your message..."
                rows={5}
                required
              />
            </div>

            <PixelButton
              type="submit"
              variant="primary"
              size="large"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'SENDING...' : 'SEND TRANSMISSION'}
            </PixelButton>
          </form>
        </div>

        <div className={styles.socialLinks}>
          <span className={styles.socialLabel}>FIND ME AT:</span>
          <div className={styles.links}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              [GitHub]
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              [LinkedIn]
            </a>
            <a href={`tel:${profile.phone}`} className={styles.socialLink}>
              [Phone]
            </a>
            <a href={`mailto:${profile.email}`} className={styles.socialLink}>
              [Email]
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
