import { useData } from '../../contexts/DataContext';
import styles from './Projects.module.css';

export default function Projects() {
  const { projects } = useData();

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleBracket}>[</span>
          ARCADE
          <span className={styles.titleBracket}>]</span>
        </h2>
        <p className={styles.subtitle}>Select a game cartridge to explore</p>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={styles.cartridge}
              style={{ '--accent-color': project.color, animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.cartridgeTop}>
                <div className={styles.label}>
                  <span className={styles.labelNumber}>#{String(project.id).padStart(2, '0')}</span>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                </div>
                <div className={styles.screen}>
                  <div className={styles.screenContent}>
                    <span className={styles.screenIcon}>▶</span>
                  </div>
                  <div className={styles.screenGlow}></div>
                </div>
              </div>

              <div className={styles.cartridgeBody}>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.techStack}>
                  {project.tech.map((tech) => (
                    <span key={tech} className={styles.techTag}>{tech}</span>
                  ))}
                </div>

                <div className={styles.actions}>
                  <a
                    href={project.link}
                    className={styles.actionBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PLAY
                  </a>
                  <a
                    href={project.github}
                    className={styles.actionBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CODE
                  </a>
                </div>
              </div>

              <div className={styles.cartridgeSlot}></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
