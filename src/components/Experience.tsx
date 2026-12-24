import { iconFor } from '../data/icons.ts';
import { jobs, type Job } from '../data/profile.ts';
import RichText from './RichText.tsx';

const JobEntry = ({ job }: { job: Job }) => (
  <article>
    <div className="row">
      <span className="tile">
        <img
          alt=""
          className={job.company === 'VMware' ? 'wide' : undefined}
          src={iconFor(job.company)}
        />
      </span>
      <div className="grow">
        <h3>{job.company}</h3>
        <p>
          {job.role} <span className="place">{job.place}</span>
        </p>
      </div>
      <div className="meta">
        <p>{job.mode}</p>
        <p>{job.dates}</p>
      </div>
    </div>
    <p className="summary">{job.summary}</p>
    <ul className="highlights">
      {job.highlights.map((text) => (
        <li key={text}>
          <RichText text={text} />
        </li>
      ))}
    </ul>
    <ul aria-label="Technologies" className="tech">
      {job.tech.map((name) => (
        <li key={name}>
          <img alt={name} src={iconFor(name)} />
          <span aria-hidden="true" className="tip">
            {name}
          </span>
        </li>
      ))}
    </ul>
  </article>
);

export default function Experience() {
  return (
    <section id="experience">
      <p className="label">Experience</p>
      <h2>Where I&apos;ve worked</h2>
      {jobs.map((job) => (
        <JobEntry job={job} key={job.company} />
      ))}
    </section>
  );
}
