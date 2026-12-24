import { iconFor } from '../data/icons.ts';
import { stack } from '../data/profile.ts';

export default function Stack() {
  return (
    <section id="stack">
      <p className="label">Tech stack</p>
      <h2>What I build with</h2>
      <div className="stack">
        {stack.map(({ items, title }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((name) => (
                <li key={name}>
                  <span>
                    <img alt="" src={iconFor(name)} />
                  </span>
                  {name.replace('Azure Functions', 'Functions')}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
