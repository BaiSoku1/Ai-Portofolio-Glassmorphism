export const mountAbout = (root: HTMLElement): (() => void) => {
  const section = document.createElement('section');
  section.id = 'about';
  section.className = 'section';

  section.innerHTML = `
    <div class="container">
      <span class="eyebrow reveal">About</span>
      <div class="about__grid">
        <div class="about__body reveal">
          <p class="about__lead">
            Nine years of shipping interfaces with the belief that restraint is a
            feature — not a constraint.
          </p>
          <p>
            I work at the intersection of design engineering and product thinking. My
            focus is on systems: the tokens, motion primitives, and interaction patterns
            that let a product feel like one coherent surface rather than a stack of
            screens.
          </p>
          <p>
            Previously led design systems at fintech and productivity startups, driving
            measurable gains in design velocity and UI consistency across dozens of
            squads.
          </p>
          <div class="about__stats">
            <div class="stat glass">
              <div class="stat__num">09</div>
              <div class="stat__label">Years crafting</div>
            </div>
            <div class="stat glass">
              <div class="stat__num">42+</div>
              <div class="stat__label">Products shipped</div>
            </div>
            <div class="stat glass">
              <div class="stat__num">18</div>
              <div class="stat__label">Teams advised</div>
            </div>
            <div class="stat glass">
              <div class="stat__num">∞</div>
              <div class="stat__label">Cups of tea</div>
            </div>
          </div>
        </div>
        <div class="timeline glass reveal">
          <div class="timeline__title">Selected experience</div>
          <div class="timeline__item">
            <div class="timeline__year">2022 — Now</div>
            <div>
              <div class="timeline__role">Principal Product Engineer</div>
              <div class="timeline__org">Vertex Labs · Design Systems</div>
            </div>
          </div>
          <div class="timeline__item">
            <div class="timeline__year">2019 — 2022</div>
            <div>
              <div class="timeline__role">Senior Frontend Engineer</div>
              <div class="timeline__org">Northwind · Fintech</div>
            </div>
          </div>
          <div class="timeline__item">
            <div class="timeline__year">2017 — 2019</div>
            <div>
              <div class="timeline__role">Frontend Engineer</div>
              <div class="timeline__org">Studio Mono · Agency</div>
            </div>
          </div>
          <div class="timeline__item">
            <div class="timeline__year">2015 — 2017</div>
            <div>
              <div class="timeline__role">UI Engineer</div>
              <div class="timeline__org">Freelance</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  root.appendChild(section);
  return () => section.remove();
};
