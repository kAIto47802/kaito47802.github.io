import ArrowContent from '@/components/pure/ArrowContent';
import SlideInLeft from '@/components/pure/SlideInLeft';
import SlideInRight from '@/components/pure/SlideInRight';
import type { OpenSourceContribution as OpenSourceContributionData } from '@/types';
import styles from './OpenSourceContribution.module.css';

const OpenSourceContribution = ({
  name,
  url,
  role,
  descriptions,
}: OpenSourceContributionData) => (
  <ArrowContent className={styles.contribution}>
    <SlideInLeft>
      <h2 className={styles.projectName}>
        <a href={url}>{name}</a>
      </h2>
      {role && <p className={styles.role}>{role}</p>}
    </SlideInLeft>
    <SlideInRight>
      <ul className={styles.descriptions}>
        {descriptions.map((description) => (
          <li key={description}>{description}</li>
        ))}
      </ul>
    </SlideInRight>
  </ArrowContent>
);

export default OpenSourceContribution;
