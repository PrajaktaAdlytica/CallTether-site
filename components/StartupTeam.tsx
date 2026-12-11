import "./startup-team.css";


const people = [
  {
    "id": "phan-yen-chau",
    "name": "Phan Yến Châu",
    "role": "Founder, Product",
    "bio": "Shapes how reviewers see a routed request, its policy decision, and the next authorized action."
  },
  {
    "id": "vu-duc-lam",
    "name": "Vũ Đức Lâm",
    "role": "Platform Engineering",
    "bio": "Works on the routing boundary and the context that travels with each eligible call."
  },
  {
    "id": "trinh-moc-an",
    "name": "Trịnh Mộc An",
    "role": "Policy Design",
    "bio": "Designs decision explanations and review paths for calls that need a person's approval."
  },
  {
    "id": "bui-huu-thinh",
    "name": "Bùi Hữu Thịnh",
    "role": "Evaluation Lead",
    "bio": "Defines how teams use sample calls to evaluate outcomes, exceptions, and gaps in coverage."
  }
];

export function StartupTeam({ full = false }: { full?: boolean }) {

  return (
    <section id={full ? undefined : "meet-the-team"} className="startup-team" aria-labelledby="startup-team-title">
      <div className="startup-team-inner">
        <header className="startup-team-head">
          <p className="startup-team-place">Ho Chi Minh City, Vietnam</p>
          {full ? <h1 id="startup-team-title">The people behind CallTether</h1> : <h2 id="startup-team-title">The people behind CallTether</h2>}
          <p className="startup-team-lead">Policy, engineering, and human review at the point of action.</p>
          {!full && <a className="startup-team-link" href="/team">View team profiles <span aria-hidden="true">↗</span></a>}
        </header>
        <ul className="startup-team-grid" role="list">
          {people.map((person) => {
            const portrait = (
              <span className="startup-team-photo">
                <img src={"/team-portraits/" + person.id + ".webp"} alt="" width="600" height="750" loading="lazy" decoding="async" />
              </span>
            );
            return (
              <li id={full ? person.id : undefined} key={person.id}>
                {full ? (
                  <article className="startup-team-card" aria-labelledby={person.id + "-name"}>
                    {portrait}
                    <div className="startup-team-copy">
                      <h2 id={person.id + "-name"}>{person.name}</h2>
                      <p className="startup-team-role">{person.role}</p>
                      <p className="startup-team-bio">{person.bio}</p>
                    </div>
                  </article>
                ) : (
                  <a className="startup-team-card" href={"/team#" + person.id}>
                    {portrait}
                    <span className="startup-team-copy">
                      <strong>{person.name}</strong>
                      <span className="startup-team-role">{person.role}</span>
                      <span className="startup-team-arrow" aria-hidden="true">↗</span>
                    </span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <p className="startup-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
