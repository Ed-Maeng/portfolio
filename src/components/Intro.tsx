import { profile } from '../data/profile.ts';
import { Actions } from './Actions.tsx';
import Avatar from './Avatar.tsx';
import { RollingClock } from './Clock.tsx';
import RichText from './RichText.tsx';

const Words = ({ start = 0, text }: { start?: number; text: string }) =>
  text.split(' ').map((word, i) => (
    <span key={i}>
      <span
        className="word"
        style={{ animationDelay: `${(start + i) * 45}ms` }}
      >
        {word}
      </span>{' '}
    </span>
  ));

export default function Intro() {
  return (
    <section className="intro" id="intro">
      <div className="identity">
        <Avatar />
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
      </div>
      <p className="headline">
        <Words text={profile.headline} />
        <span className="dim">
          <Words
            start={profile.headline.split(' ').length}
            text={profile.headlineNow}
          />
        </span>
      </p>
      {profile.about.map((text) => (
        <p className="about" key={text}>
          <RichText text={text} />
        </p>
      ))}
      <p className="where">
        Based in {profile.location} · <RollingClock />
      </p>
      <Actions />
    </section>
  );
}
