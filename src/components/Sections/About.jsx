import { useState } from 'react';
import styles from './About.module.css';
import PixelCard from '../UI/PixelCard';

const stats = [
  { name: 'Machine Learning', level: 95, color: '#00ff00' },
  { name: 'NLP', level: 92, color: '#4ecdc4' },
  { name: 'Backend', level: 88, color: '#ffe66d' },
  { name: 'Data Science', level: 90, color: '#ff6b6b' },
  { name: 'Research', level: 94, color: '#6b9eff' }
];

const skills = {
  languages: ['Python', 'Java', 'C++', 'SQL', 'JavaScript', 'TypeScript', 'Kotlin'],
  ml: ['PyTorch', 'TensorFlow', 'BERT', 'Keras', 'Stable Baselines', 'OpenAI Gym'],
  backend: ['FastAPI', 'Flask', 'MySQL', 'MongoDB', 'Cloud Run', 'Docker'],
  tools: ['Git', 'Slurm', 'Google Cloud', 'Tableau', 'Pandas', 'React']
};

export default function About() {
  const [activeTab, setActiveTab] = useState('languages');

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleBracket}>[</span>
          CHARACTER STATS
          <span className={styles.titleBracket}>]</span>
        </h2>

        <div className={styles.content}>
          <PixelCard className={styles.characterCard}>
            <div className={styles.portrait}>
              <div className={styles.pixelAvatar}>
                <span className={styles.avatarText}>AK</span>
              </div>
            </div>

            <div className={styles.info}>
              <h3 className={styles.characterName}>Adi Krish</h3>
              <p className={styles.characterClass}>LVL 99 ML Engineer</p>
              <div className={styles.statusBars}>
                <div className={styles.statusBar}>
                  <span className={styles.statusLabel}>HP</span>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: '100%', background: '#ff6b6b' }}></div>
                  </div>
                  <span className={styles.statusValue}>100/100</span>
                </div>
                <div className={styles.statusBar}>
                  <span className={styles.statusLabel}>MP</span>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: '85%', background: '#4ecdc4' }}></div>
                  </div>
                  <span className={styles.statusValue}>85/100</span>
                </div>
                <div className={styles.statusBar}>
                  <span className={styles.statusLabel}>XP</span>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: '70%', background: '#ffe66d' }}></div>
                  </div>
                  <span className={styles.statusValue}>7000/10000</span>
                </div>
              </div>
            </div>
          </PixelCard>

          <div className={styles.statsPanel}>
            <PixelCard className={styles.bioCard}>
              <h4 className={styles.bioTitle}>&gt; BIO</h4>
              <p className={styles.bioText}>
                CS student at Georgia Tech with a 4.0 GPA, passionate about
                machine learning and NLP. Meta ML intern who generated $5M/year
                in additional revenue. Recipient of the President's Undergraduate
                Research Award and Fusen Fellowship ($150K investment).
              </p>
            </PixelCard>

            <PixelCard className={styles.skillsCard}>
              <h4 className={styles.skillsTitle}>&gt; ABILITIES</h4>
              <div className={styles.statsList}>
                {stats.map((stat) => (
                  <div key={stat.name} className={styles.statItem}>
                    <span className={styles.statName}>{stat.name}</span>
                    <div className={styles.statBarTrack}>
                      <div
                        className={styles.statBarFill}
                        style={{ width: `${stat.level}%`, background: stat.color }}
                      ></div>
                    </div>
                    <span className={styles.statLevel}>{stat.level}</span>
                  </div>
                ))}
              </div>
            </PixelCard>
          </div>
        </div>

        <PixelCard className={styles.inventoryCard}>
          <h4 className={styles.inventoryTitle}>&gt; INVENTORY (Skills)</h4>
          <div className={styles.tabs}>
            {Object.keys(skills).map((tab) => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>
          <div className={styles.skillGrid}>
            {skills[activeTab].map((skill, index) => (
              <div
                key={skill}
                className={styles.skillItem}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </PixelCard>
      </div>
    </section>
  );
}
