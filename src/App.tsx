import seal from './assets/berkeley-seal.png';
import {
  Actions,
  CopyEmail,
  CopyIcon,
  ResumeButton,
} from './components/Actions.tsx';
import { ShortClock } from './components/Clock.tsx';
import Experience from './components/Experience.tsx';
import Intro from './components/Intro.tsx';
import SectionNav from './components/SectionNav.tsx';
import Stack from './components/Stack.tsx';
import { education, profile } from './data/profile.ts';

export default function App() {
  return (
    <>
      <main>
        <Intro />
        <Experience />
        <Stack />
        <section id="education">
          <h2 className="label">Education</h2>
          <div className="row">
            <img alt="" height={52} src={seal} width={52} />
            <div className="grow">
              <h3>{education.school}</h3>
              <p>{education.degree}</p>
            </div>
          </div>
        </section>
        <section id="contact">
          <p className="label">Contact</p>
          <h2 className="connect">Let&apos;s connect.</h2>
          <div className="email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail icon={<CopyIcon />} />
          </div>
          <ResumeButton />
        </section>
      </main>
      <footer>
        <div>
          <p>{profile.name}</p>
          <p>
            {profile.location} · <ShortClock /> · © {new Date().getFullYear()}
          </p>
        </div>
        <Actions />
      </footer>
      <SectionNav />
    </>
  );
}
