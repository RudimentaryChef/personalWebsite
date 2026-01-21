import { useData } from '../../contexts/DataContext';
import styles from './Experience.module.css';
import PixelCard from '../UI/PixelCard';

export default function Experience() {
  const { experience } = useData();

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleBracket}>[</span>
          QUEST LOG
          <span className={styles.titleBracket}>]</span>
        </h2>

        <div className={styles.timeline}>
          {experience.map((job, index) => (
            <div
              key={job.id}
              className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
            >
              <div className={styles.levelBadge}>
                <span className={styles.levelText}>{job.level}</span>
              </div>

              <PixelCard className={styles.jobCard} glowColor={index === 0 ? '#00ff00' : '#4ecdc4'}>
                <div className={styles.jobHeader}>
                  <span className={styles.period}>{job.period}</span>
                  <span className={styles.status}>{index === 0 ? 'ACTIVE' : 'COMPLETE'}</span>
                </div>

                <h3 className={styles.jobTitle}>{job.title}</h3>
                <p className={styles.company}>@ {job.company}</p>

                <p className={styles.description}>{job.description}</p>

                <div className={styles.achievements}>
                  <span className={styles.achievementsLabel}>ACHIEVEMENTS:</span>
                  <ul className={styles.achievementsList}>
                    {job.achievements.map((achievement, i) => (
                      <li key={i} className={styles.achievement}>
                        <span className={styles.star}>★</span> {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.skills}>
                  {job.skills.map((skill) => (
                    <span key={skill} className={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              </PixelCard>
            </div>
          ))}

          <div className={styles.timelineLine}></div>
        </div>

        <div className={styles.startPoint}>
          <span className={styles.startText}>START</span>
        </div>
      </div>
    </section>
  );
}
