import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import TechMarquee from './TechMarquee.jsx';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../../data/skills.js';

export default function Skills() {
  return (
    <section id="skills" className="relative border-b border-line/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="02"
            eyebrow="Technical Skills"
            title="Core stack & developer toolkit"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <TechMarquee rowOne={MARQUEE_ROW_ONE} rowTwo={MARQUEE_ROW_TWO} />
        </Reveal>
      </div>
    </section>
  );
}
