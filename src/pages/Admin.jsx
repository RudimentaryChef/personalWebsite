import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import styles from './Admin.module.css';

export default function Admin() {
  const { currentUser, login, logout, isAdmin, error: authError } = useAuth();
  const {
    profile, experience, projects,
    saveProfile, addExperience, updateExperience, deleteExperience,
    addProject, updateProject, deleteProject
  } = useData();
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('profile');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(loginForm.email, loginForm.password);
      setMessage('Login successful!');
    } catch (err) {
      setMessage('Login failed: ' + err.message);
    }
  };

  const handleLogout = async () => {
    await logout();
    setMessage('');
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  // Profile handlers
  const handleProfileSave = async () => {
    const success = await saveProfile({ ...profile, ...formData });
    if (success) {
      showMessage('Profile saved!');
      setEditingItem(null);
      setFormData({});
    }
  };

  // Experience handlers
  const handleExperienceSave = async () => {
    if (editingItem === 'new') {
      const id = await addExperience(formData);
      if (id) showMessage('Experience added!');
    } else {
      const success = await updateExperience(editingItem, formData);
      if (success) showMessage('Experience updated!');
    }
    setEditingItem(null);
    setFormData({});
  };

  const handleExperienceDelete = async (id) => {
    if (confirm('Delete this experience?')) {
      const success = await deleteExperience(id);
      if (success) showMessage('Experience deleted!');
    }
  };

  // Project handlers
  const handleProjectSave = async () => {
    if (editingItem === 'new') {
      const id = await addProject(formData);
      if (id) showMessage('Project added!');
    } else {
      const success = await updateProject(editingItem, formData);
      if (success) showMessage('Project updated!');
    }
    setEditingItem(null);
    setFormData({});
  };

  const handleProjectDelete = async (id) => {
    if (confirm('Delete this project?')) {
      const success = await deleteProject(id);
      if (success) showMessage('Project deleted!');
    }
  };

  // Login screen
  if (!currentUser || !isAdmin()) {
    return (
      <div className={styles.loginContainer}>
        <div className={styles.loginBox}>
          <h1 className={styles.loginTitle}>ADMIN LOGIN</h1>
          <div className={styles.scanlines}></div>

          <form onSubmit={handleLogin} className={styles.loginForm}>
            <div className={styles.inputGroup}>
              <label>&gt; EMAIL:</label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label>&gt; PASSWORD:</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
              />
            </div>
            <button type="submit" className={styles.loginBtn}>AUTHENTICATE</button>
          </form>

          {(authError || message) && (
            <p className={styles.error}>{authError || message}</p>
          )}

          <button onClick={() => navigate('/')} className={styles.backBtn}>
            &lt; BACK TO SITE
          </button>
        </div>
      </div>
    );
  }

  // Admin dashboard
  return (
    <div className={styles.adminContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>[ADMIN PANEL]</h1>
        <div className={styles.headerActions}>
          <span className={styles.user}>Logged in as: {currentUser.email}</span>
          <button onClick={() => navigate('/')} className={styles.viewSiteBtn}>VIEW SITE</button>
          <button onClick={handleLogout} className={styles.logoutBtn}>LOGOUT</button>
        </div>
      </header>

      {message && <div className={styles.message}>{message}</div>}

      <nav className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'profile' ? styles.active : ''}`}
          onClick={() => { setActiveTab('profile'); setEditingItem(null); }}
        >
          PROFILE
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'experience' ? styles.active : ''}`}
          onClick={() => { setActiveTab('experience'); setEditingItem(null); }}
        >
          EXPERIENCE
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'projects' ? styles.active : ''}`}
          onClick={() => { setActiveTab('projects'); setEditingItem(null); }}
        >
          PROJECTS
        </button>
      </nav>

      <main className={styles.content}>
        {/* PROFILE TAB */}
        {activeTab === 'profile' && (
          <div className={styles.section}>
            <h2>&gt; PROFILE SETTINGS</h2>

            {editingItem === 'profile' ? (
              <div className={styles.editor}>
                <div className={styles.field}>
                  <label>Name:</label>
                  <input
                    value={formData.name ?? profile.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Tagline:</label>
                  <input
                    value={formData.tagline ?? profile.tagline}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Bio:</label>
                  <textarea
                    value={formData.bio ?? profile.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className={styles.field}>
                  <label>Titles (comma separated):</label>
                  <input
                    value={(formData.titles ?? profile.titles)?.join(', ')}
                    onChange={(e) => setFormData({ ...formData, titles: e.target.value.split(', ') })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Email:</label>
                  <input
                    value={formData.email ?? profile.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Phone:</label>
                  <input
                    value={formData.phone ?? profile.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>GitHub URL:</label>
                  <input
                    value={formData.github ?? profile.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>LinkedIn URL:</label>
                  <input
                    value={formData.linkedin ?? profile.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  />
                </div>
                <div className={styles.actions}>
                  <button onClick={handleProfileSave} className={styles.saveBtn}>SAVE</button>
                  <button onClick={() => { setEditingItem(null); setFormData({}); }} className={styles.cancelBtn}>CANCEL</button>
                </div>
              </div>
            ) : (
              <div className={styles.preview}>
                <p><strong>Name:</strong> {profile.name}</p>
                <p><strong>Tagline:</strong> {profile.tagline}</p>
                <p><strong>Bio:</strong> {profile.bio}</p>
                <p><strong>Titles:</strong> {profile.titles?.join(', ')}</p>
                <p><strong>Email:</strong> {profile.email}</p>
                <p><strong>Phone:</strong> {profile.phone}</p>
                <p><strong>GitHub:</strong> {profile.github}</p>
                <p><strong>LinkedIn:</strong> {profile.linkedin}</p>
                <button onClick={() => setEditingItem('profile')} className={styles.editBtn}>EDIT PROFILE</button>
              </div>
            )}
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>&gt; EXPERIENCE</h2>
              <button
                onClick={() => { setEditingItem('new'); setFormData({ level: 'Level 1', title: '', company: '', period: '', description: '', skills: [], achievements: [] }); }}
                className={styles.addBtn}
              >
                + ADD NEW
              </button>
            </div>

            {editingItem && (editingItem === 'new' || experience.find(e => e.id === editingItem)) && (
              <div className={styles.editor}>
                <div className={styles.field}>
                  <label>Level:</label>
                  <input
                    value={formData.level ?? ''}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    placeholder="e.g., Level 5"
                  />
                </div>
                <div className={styles.field}>
                  <label>Title:</label>
                  <input
                    value={formData.title ?? ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Company:</label>
                  <input
                    value={formData.company ?? ''}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Period:</label>
                  <input
                    value={formData.period ?? ''}
                    onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                    placeholder="e.g., May 2025 - Aug 2025"
                  />
                </div>
                <div className={styles.field}>
                  <label>Description:</label>
                  <textarea
                    value={formData.description ?? ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className={styles.field}>
                  <label>Skills (comma separated):</label>
                  <input
                    value={(formData.skills ?? []).join(', ')}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value.split(', ').filter(s => s) })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Achievements (one per line):</label>
                  <textarea
                    value={(formData.achievements ?? []).join('\n')}
                    onChange={(e) => setFormData({ ...formData, achievements: e.target.value.split('\n').filter(a => a) })}
                    rows={3}
                  />
                </div>
                <div className={styles.actions}>
                  <button onClick={handleExperienceSave} className={styles.saveBtn}>SAVE</button>
                  <button onClick={() => { setEditingItem(null); setFormData({}); }} className={styles.cancelBtn}>CANCEL</button>
                </div>
              </div>
            )}

            <div className={styles.list}>
              {experience.map((exp) => (
                <div key={exp.id} className={styles.listItem}>
                  <div className={styles.listItemContent}>
                    <h3>{exp.title}</h3>
                    <p>{exp.company} | {exp.period}</p>
                    <p className={styles.desc}>{exp.description}</p>
                  </div>
                  <div className={styles.listItemActions}>
                    <button onClick={() => { setEditingItem(exp.id); setFormData(exp); }} className={styles.editBtn}>EDIT</button>
                    <button onClick={() => handleExperienceDelete(exp.id)} className={styles.deleteBtn}>DELETE</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>&gt; PROJECTS</h2>
              <button
                onClick={() => { setEditingItem('new'); setFormData({ title: '', description: '', tech: [], color: '#00ff00', link: '#', github: '#' }); }}
                className={styles.addBtn}
              >
                + ADD NEW
              </button>
            </div>

            {editingItem && (editingItem === 'new' || projects.find(p => p.id === editingItem)) && (
              <div className={styles.editor}>
                <div className={styles.field}>
                  <label>Title:</label>
                  <input
                    value={formData.title ?? ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Description:</label>
                  <textarea
                    value={formData.description ?? ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>
                <div className={styles.field}>
                  <label>Tech Stack (comma separated):</label>
                  <input
                    value={(formData.tech ?? []).join(', ')}
                    onChange={(e) => setFormData({ ...formData, tech: e.target.value.split(', ').filter(t => t) })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Accent Color:</label>
                  <input
                    type="color"
                    value={formData.color ?? '#00ff00'}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>Live Link:</label>
                  <input
                    value={formData.link ?? ''}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  />
                </div>
                <div className={styles.field}>
                  <label>GitHub Link:</label>
                  <input
                    value={formData.github ?? ''}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  />
                </div>
                <div className={styles.actions}>
                  <button onClick={handleProjectSave} className={styles.saveBtn}>SAVE</button>
                  <button onClick={() => { setEditingItem(null); setFormData({}); }} className={styles.cancelBtn}>CANCEL</button>
                </div>
              </div>
            )}

            <div className={styles.list}>
              {projects.map((proj) => (
                <div key={proj.id} className={styles.listItem} style={{ borderLeftColor: proj.color }}>
                  <div className={styles.listItemContent}>
                    <h3>{proj.title}</h3>
                    <p className={styles.desc}>{proj.description}</p>
                    <p className={styles.tech}>{proj.tech?.join(' | ')}</p>
                  </div>
                  <div className={styles.listItemActions}>
                    <button onClick={() => { setEditingItem(proj.id); setFormData(proj); }} className={styles.editBtn}>EDIT</button>
                    <button onClick={() => handleProjectDelete(proj.id)} className={styles.deleteBtn}>DELETE</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
