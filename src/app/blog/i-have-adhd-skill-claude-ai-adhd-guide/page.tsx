import { Metadata } from 'next';
import Link from 'next/link';
import { BlogPostLayout } from '@/components/BlogPostLayout';

const TITLE = 'The I Have ADHD Skill and 19 More: What AI Can (and Can’t) Do for ADHD in 2026';
const DESCRIPTION =
  "We read six of the most useful guides and research reviews on AI and ADHD and pulled out where they agree: AI works as external executive function, the evidence is promising but early, output shape matters, and privacy is the real risk. Then we map every ADHD skill on the site, starting with the I Have ADHD skill, to the problem it solves.";

export const metadata: Metadata = {
  title: `${TITLE} | Claude Code Playbooks Blog`,
  description: DESCRIPTION,
  alternates: { canonical: '/blog/i-have-adhd-skill-claude-ai-adhd-guide' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.claudecodehq.com/blog/i-have-adhd-skill-claude-ai-adhd-guide',
    type: 'article',
    publishedTime: '2026-12-08T00:00:00Z',
    images: [{ url: 'https://www.claudecodehq.com/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://www.claudecodehq.com/og-image.png'],
  },
};

function PlaybookLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[#22d3ee] hover:underline font-medium">
      {children}
    </Link>
  );
}

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">
      {children}
    </a>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 my-4">
      <p className="text-sm font-mono text-[#f97316] mb-0">{children}</p>
    </div>
  );
}

function Skill({ slug, name, children }: { slug: string; name: string; children: React.ReactNode }) {
  return (
    <Link
      href={`/playbooks/${slug}`}
      className="block p-4 bg-[#161b22] border border-[#30363d] rounded-lg hover:border-[#22d3ee] transition-colors"
    >
      <p className="font-semibold text-foreground mb-1">{name}</p>
      <p className="text-sm text-muted-foreground mb-0">{children}</p>
    </Link>
  );
}

const H2 = 'text-2xl font-semibold text-foreground mt-10 mb-4 border-b border-[#30363d] pb-2';
const H3 = 'text-xl font-semibold text-foreground mt-8 mb-3';
const TH = 'text-left p-3 border-b border-[#30363d] text-foreground';
const TD = 'p-3 border-b border-[#30363d] align-top';
const GRID = 'grid grid-cols-1 sm:grid-cols-2 gap-4 my-6';

export default function IHaveAdhdSkillClaudeAiAdhdGuidePage() {
  return (
    <BlogPostLayout
      title={TITLE}
      description={DESCRIPTION}
      category="guide"
      difficulty="basic"
      readingTime="14 min read"
      createdAt="2026-12-08"
      tags={['i have adhd skill', 'i have adhd claude skill', 'ai for adhd', 'claude adhd', 'adhd ai tools', 'adhd executive function ai', 'adhd claude skills']}
      author="Claude Code Playbooks"
      slug="i-have-adhd-skill-claude-ai-adhd-guide"
    >
      <p className="text-lg">
        If you searched for the &quot;I have ADHD&quot; skill, you probably want one thing: Claude replies you can actually read and act on. That skill exists, and it&apos;s{' '}
        <PlaybookLink href="/playbooks/adhd-shaped-output">the first playbook below</PlaybookLink>. But a skill that shapes replies is one piece of a bigger question, which is what AI can and can&apos;t do for an ADHD brain.
      </p>
      <p>
        To answer that honestly, we read six of the most useful pieces published on the topic: a counselling psychologist&apos;s setup guide, an ADHD nonprofit&apos;s practical guide, a coaching organization&apos;s overview, an analysis of bias and privacy, a review of the research from 2023 to 2026, and a vendor&apos;s roundup of ADHD apps. They come at it from very different angles, and they agree on more than you would expect. This post pulls out what they agree on, where the evidence actually stands, and then maps all 20 ADHD playbooks on this site to the problems they solve.
      </p>
      <p className="text-sm text-muted-foreground">
        Nothing here is medical advice. AI tools are not a treatment for ADHD, and none of them replaces medication, therapy, coaching or a clinician. Every source we read says the same.
      </p>

      <h2 className={H2}>Short Version: Six Things the Sources Agree On</h2>
      <ol className="list-decimal pl-6 space-y-2">
        <li><strong className="text-foreground">AI works best as external executive function.</strong> It does the sorting, sequencing and remembering that ADHD makes expensive, so your energy goes to the work itself.</li>
        <li><strong className="text-foreground">The evidence is promising and unproven.</strong> The mechanisms behind the good uses are well studied. AI as an ADHD coach is not.</li>
        <li><strong className="text-foreground">The shape of the reply matters as much as the content.</strong> A correct answer in a wall of text still fails an ADHD reader.</li>
        <li><strong className="text-foreground">Start with one bottleneck and one tool.</strong> Five new apps at once is its own kind of overwhelm.</li>
        <li><strong className="text-foreground">Privacy is the risk people underestimate.</strong> The details that make AI help (schedules, moods, medication, work) are the details you least want leaking.</li>
        <li><strong className="text-foreground">It supports you; it doesn&apos;t do the thing for you.</strong> And it can&apos;t notice burnout or depression the way a person can.</li>
      </ol>

      <h2 className={H2}>1. AI as External Executive Function</h2>
      <p>
        The idea that ADHD support should move executive function out of your head and into your environment comes from Russell Barkley&apos;s work, which{' '}
        <Source href="https://drlouiselegg.com/learn/claude-adhd-accountability-partner.html">Dr Louise Legg&apos;s guide to using Claude as an accountability partner</Source>{' '}
        cites as the foundation. AI is a new kind of environment: one you can talk to. Legg&apos;s point is that the assistant does the &quot;sorting step&quot; for you, turning a jumble of tasks into an order you can follow. The{' '}
        <Source href="https://www.addrc.org/how-generative-ai-can-help-with-adhd/">ADD Resource Center</Source>{' '}
        and{' '}
        <Source href="https://www.algorithmunmasked.com/posts/ai-digital-executive-function-adhd-brains/">Algorithm Unmasked</Source>{' '}
        both describe the same role as an external working memory.
      </p>
      <p>
        Why might that suit ADHD in particular? Legg names three reasons. The feedback is fast, which matters because ADHD brains respond more to immediate rewards. There is less shame in telling a tool you are stuck than telling a person. And it is good at the planning tasks that tend to stall, such as breaking a project down or writing if-then plans.
      </p>
      <h3 className={H3}>The six problems it helps with</h3>
      <p>
        <Source href="https://www.understood.org/en/articles/adhd-ai-tools">Understood&apos;s guide to AI tools for ADHD</Source>{' '}
        organizes the practical uses around six common challenges. It&apos;s the most useful map we found, so we have used it below and paired each challenge with the playbooks on this site that address it:
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className={TH}>Challenge</th>
              <th className={TH}>What AI does</th>
              <th className={TH}>Playbooks here</th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            <tr>
              <td className={TD}><strong className="text-foreground">Time blindness</strong></td>
              <td className={TD}>Plans the day with buffers and realistic estimates</td>
              <td className={TD}><PlaybookLink href="/playbooks/reassign-adhd-day-planner">Reassign</PlaybookLink>, <PlaybookLink href="/playbooks/neurodivergent-visual-org">Visual Org</PlaybookLink></td>
            </tr>
            <tr>
              <td className={TD}><strong className="text-foreground">Prioritization paralysis</strong></td>
              <td className={TD}>Sorts a brain dump and picks the first thing</td>
              <td className={TD}><PlaybookLink href="/playbooks/adhd-task-manager">Task Manager</PlaybookLink>, <PlaybookLink href="/playbooks/ai-chief-of-staff-obsidian">AI Chief of Staff</PlaybookLink></td>
            </tr>
            <tr>
              <td className={TD}><strong className="text-foreground">Project overwhelm</strong></td>
              <td className={TD}>Breaks a project into small, ordered steps</td>
              <td className={TD}><PlaybookLink href="/playbooks/adhd-focus-coach">Focus Coach</PlaybookLink>, <PlaybookLink href="/playbooks/adhd-product-launch-tracker">Launch Tracker</PlaybookLink></td>
            </tr>
            <tr>
              <td className={TD}><strong className="text-foreground">Working memory</strong></td>
              <td className={TD}>Holds context so you don&apos;t have to</td>
              <td className={TD}><PlaybookLink href="/playbooks/ai-chief-of-staff-obsidian">AI Chief of Staff</PlaybookLink>, <PlaybookLink href="/playbooks/adhd-filter-notes">ADHD Filter</PlaybookLink></td>
            </tr>
            <tr>
              <td className={TD}><strong className="text-foreground">Task initiation</strong></td>
              <td className={TD}>Gives one physical first step and keeps you company</td>
              <td className={TD}><PlaybookLink href="/playbooks/adhd-focus-coach">Focus Coach</PlaybookLink></td>
            </tr>
            <tr>
              <td className={TD}><strong className="text-foreground">Learning</strong></td>
              <td className={TD}>Explains with visuals, analogies and quizzes</td>
              <td className={TD}><PlaybookLink href="/playbooks/teach-enhance-html-course">Teach Enhance</PlaybookLink></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className={H2}>2. What the Research Actually Says</h2>
      <p>
        The most careful source we read was{' '}
        <Source href="https://www.builtforadhd.com/blog/ai-adhd-research-what-studies-say">Built for ADHD&apos;s review of the 2023 to 2026 research</Source>, which summarizes ten studies, links every one of them, and calls the field &quot;promising and unproven.&quot; (It is written by a company that sells ADHD products, so read it with that in mind, as with any source.) Legg puts it more bluntly: there is no evidence base yet for AI as an ADHD coach. What does exist:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong className="text-foreground">The mechanisms are well studied.</strong> Implementation intentions, the &quot;if X happens, then I do Y&quot; plans that AI is good at drafting, have strong support. Legg cites a meta-analysis of 94 studies (Gollwitzer and Sheeran, 2006) with a medium-to-large effect on follow-through.</li>
        <li><strong className="text-foreground">Chatbot answers about ADHD are mostly accurate but hard to read.</strong> One 2026 study (Han and colleagues, as summarized by Built for ADHD) found ChatGPT, DeepSeek and Grok matched clinical criteria, but all wrote above recommended public-health reading levels. That finding is the case for skills that reshape output for an ADHD reader.</li>
        <li><strong className="text-foreground">Body doubling with AI has early, narrow support.</strong> A small preprint (12 adults, in VR, not a text chatbot) found an AI double helped about as much as a human one. Legg notes the evidence for body doubling is thin and mixed even with people.</li>
        <li><strong className="text-foreground">Feeling better and testing better aren&apos;t the same.</strong> A 2026 crossover trial of 77 adults using an app found better self-rated quality of life and cognition, but no significant change on objective tests. Expect both kinds of result, and notice which one you are measuring.</li>
        <li><strong className="text-foreground">Task management is relational.</strong> A 2026 study with 42 adults with ADHD (a preprint) argues that what helps is support that co-regulates emotion, not just reminders. That fits the shame-free framing Legg and Understood describe.</li>
      </ul>
      <p>
        Built for ADHD also points out what nobody has tested yet: a general chatbot&apos;s effect on symptoms over more than a few weeks, or any comparison with medication or established therapy. That is the honest state of things, and it is why every source frames AI as an aid, not a treatment.
      </p>

      <h2 className={H2}>3. The Shape of the Reply Is the Feature: The I Have ADHD Skill</h2>
      <p>
        If chatbots give accurate answers at the wrong reading level, the fix isn&apos;t a better model. It is a different output format. That is what the{' '}
        <PlaybookLink href="/playbooks/adhd-shaped-output">I Have ADHD skill</PlaybookLink>{' '}
        does. It tells Claude to lead with the next action, number the steps, restate where you are every turn, suppress tangents, give concrete time estimates and make finished work visible. Install it and every reply changes, without you having to ask each time.
      </p>
      <p>
        It has spawned a family of variants, each tuned for a different reader:
      </p>
      <div className={GRID}>
        <Skill slug="adhd-shaped-output" name="I Have ADHD skill (ADHD-Shaped Output)">The original. Next action first, bounded steps, no preamble, visible wins.</Skill>
        <Skill slug="adhd-output-style-skills-compared" name="ADHD Output Style Skills Compared">Nine community variants side by side, from plain-language to &quot;caveman&quot; compression, and which to pick.</Skill>
        <Skill slug="shut-yer-yapper-style-router" name="Shut Yer Yapper">Picks a style per reply: plain for reasoning, ADHD structure for steps, terse for status. Facts and code untouched.</Skill>
        <Skill slug="eli-adhd-5-reports" name="ELI-ADHD-5">Every report opens with three lines: what was done, does it run, and what you might object to.</Skill>
        <Skill slug="adhd-filter-notes" name="ADHD Filter">Reformats notes and docs for ADHD readers without changing a single fact.</Skill>
        <Skill slug="accessible-docs" name="Accessible Docs">Standups and project docs that open with who it&apos;s for and when you can stop reading.</Skill>
        <Skill slug="adhd-friendly-ste-technical-writer" name="ADHD-Friendly Technical Writer">Setup guides and runbooks a distracted reader can follow and pick back up.</Skill>
      </div>

      <h2 className={H2}>4. Start With One Bottleneck</h2>
      <p>
        Three of the six sources give the same advice in different words. Understood says to pick one challenge and one tool. The{' '}
        <Source href="https://lifestack.ai/blog/best-ai-assistants-for-adhd">Lifestack roundup</Source>{' '}
        (a vendor ranking its own app among others) says to choose by the part of the day that breaks down most often. Legg says to start with one prompt and attach it to a habit you already have, such as your first coffee, then swap prompts when they go stale, because novelty wears off.
      </p>
      <p>
        So pick the problem first and the tool second:
      </p>
      <h3 className={H3}>&quot;I can&apos;t start&quot;</h3>
      <div className={GRID}>
        <Skill slug="adhd-focus-coach" name="ADHD Focus Coach">Keeps exactly one next physical action in a file, 2-minute steps, body-doubled sprints, and a gentle restart after a spiral.</Skill>
        <Skill slug="adhd-task-manager" name="ADHD-Friendly Task Manager">Breaks a pile of tasks into small chunks, orders them by your energy, and names the one thing to do now.</Skill>
        <Skill slug="neurodivergent-visual-org" name="Neurodivergent Visual Org">Turns overwhelm into a diagram: a &quot;where do I start&quot; tree or a buffered timeline, with the first small step called out.</Skill>
      </div>
      <h3 className={H3}>&quot;My day falls apart&quot;</h3>
      <div className={GRID}>
        <Skill slug="reassign-adhd-day-planner" name="Reassign Day Planner">Applies Now/Next/Later, buffers and timeboxing as edits to your real schedule. Needs a Reassign trial or subscription.</Skill>
        <Skill slug="ai-chief-of-staff-obsidian" name="AI Chief of Staff">An Obsidian session loop: a Must/Should/Could briefing to start, and a note of what shipped to close.</Skill>
      </div>
      <h3 className={H3}>&quot;I did loads and it feels like nothing&quot;</h3>
      <div className={GRID}>
        <Skill slug="reverse-todo-list" name="Reverse To-Do List">Logs what you did, scores the effort, and writes a recap your brain can&apos;t quietly discount.</Skill>
      </div>
      <h3 className={H3}>&quot;I have too many ideas, or can&apos;t decide&quot;</h3>
      <div className={GRID}>
        <Skill slug="adhd-divergent-ideation" name="ADHD Mode: Divergent Ideation">Five isolated idea generators, then a separate critic that scores, clusters and keeps the best.</Skill>
        <Skill slug="breakdown-strat-founder-council" name="Breakdown Strat">A simulated advisory council for big founder decisions that always ends in one action for the next 24 hours.</Skill>
      </div>
      <h3 className={H3}>&quot;I want to hand it off and not babysit it&quot;</h3>
      <div className={GRID}>
        <Skill slug="direct-autonomous-verified-work" name="Direct">Claude works through reversible steps on its own, proves each claim, and reports in a short format.</Skill>
        <Skill slug="adhd-product-launch-tracker" name="Product Launch Operator">Runs a launch one action at a time and tracks every channel until day seven.</Skill>
        <Skill slug="interactive-codebase-atlas" name="Interactive Codebase Atlas">Turns an unfamiliar repository into a browsable map with a reading order, so you don&apos;t drown in files.</Skill>
      </div>
      <h3 className={H3}>&quot;I want to learn something&quot; and &quot;my space is working against me&quot;</h3>
      <div className={GRID}>
        <Skill slug="teach-enhance-html-course" name="Teach Enhance">Lessons as HTML pages with a TL;DR, worked example, quizzes, focus mode and read-aloud.</Skill>
        <Skill slug="adhd-friendly-home-design" name="ADHD-Friendly Home Design">Scores a room&apos;s sensory load and gives prioritized layout and lighting changes.</Skill>
      </div>

      <h2 className={H2}>5. A Starter Setup You Can Use Today</h2>
      <p>
        Legg&apos;s guide gives a set of prompts for a working day (a standing brief, a morning plan, an &quot;unsticking&quot; prompt and reviews), and her full guide is worth reading. Here is our own short version of the two that do the most work, written in the same spirit:
      </p>
      <p className="font-medium text-foreground">A standing brief (save it once, in a Claude Project or your CLAUDE.md):</p>
      <Prompt>
        I have ADHD. Keep replies short and lead with the single next action. Ask me at most two clarifying questions. Never give me more than three must-do items in a day. If I say I&apos;m stuck, give me a first step that takes under two minutes and is physical (open, click, write one line). Don&apos;t lecture me about productivity.
      </Prompt>
      <p className="font-medium text-foreground">A morning plan (pair it with something you already do every morning):</p>
      <Prompt>
        Here&apos;s everything in my head: [brain dump]. I have [hours] today and my energy is [high / medium / low]. Pick the three that matter most, put them in an order that fits my energy, and turn the first one into an if-then plan: &quot;When I [cue], I will [action].&quot;
      </Prompt>
      <p>
        If you&apos;d rather not repeat the first prompt in every conversation, that is exactly the job the{' '}
        <PlaybookLink href="/playbooks/adhd-shaped-output">I Have ADHD skill</PlaybookLink> does for you.
      </p>

      <h2 className={H2}>6. The Risks Every Source Raises</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong className="text-foreground">Privacy and confidentiality.</strong> Legg puts this before her setup instructions. Check your employer&apos;s AI policy, use an approved tool for work, never paste client or patient details, and keep your own health information (diagnosis, medication, mood) out of it. Algorithm Unmasked warns that detailed records of schedules, moods and medication could be valuable to employers or insurers, and that privacy policies don&apos;t address this. Understood says to read the privacy policy of any tool you use.</li>
        <li><strong className="text-foreground">Errors.</strong> Understood&apos;s advice is to double-check anything important. Several of the skills above build that in by making Claude show its sources or prove its claims.</li>
        <li><strong className="text-foreground">It doesn&apos;t do the thing.</strong> Legg is clear that the assistant won&apos;t make you act. Its accountability is only as real as your decision to treat it as real.</li>
        <li><strong className="text-foreground">It can&apos;t see what a person sees.</strong> It won&apos;t notice depression, burnout or fear of feedback, and it can help you optimize around a problem that needs a different kind of attention. If planning keeps failing, that is information worth taking to a professional.</li>
        <li><strong className="text-foreground">It can mirror your inner critic.</strong> A harsh tone in your prompts can come back at you. Tell it how you want to be spoken to.</li>
        <li><strong className="text-foreground">Built for neurotypical defaults.</strong> Algorithm Unmasked argues models are trained mostly on neurotypical writing and can misread ADHD communication. Output-shaping skills are a practical response to that.</li>
        <li><strong className="text-foreground">Tool overload.</strong> Adding apps is a familiar ADHD trap. One bottleneck, one tool, then reassess.</li>
      </ul>

      <h2 className={H2}>Where to Go Next</h2>
      <p>
        If you install one thing today, make it the{' '}
        <PlaybookLink href="/playbooks/adhd-shaped-output">I Have ADHD skill</PlaybookLink>, because it improves every reply you get afterwards. Then pick the one problem from section 4 that costs you the most and try the matching playbook for two weeks. For a broader walkthrough of how four foundational skills fit the ADHD brain, see our earlier guide,{' '}
        <PlaybookLink href="/blog/claude-skills-adhd">Claude Skills for ADHD: The AI Focus System That Actually Works</PlaybookLink>.
      </p>
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 my-6">
        <p className="text-sm font-semibold text-foreground mb-2">Sources we read</p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
          <li><Source href="https://drlouiselegg.com/learn/claude-adhd-accountability-partner.html">Dr Louise Legg: Using Claude as an accountability partner at work (July 2026)</Source></li>
          <li><Source href="https://www.understood.org/en/articles/adhd-ai-tools">Understood: 6 ways AI can help you manage ADHD symptoms (July 2025)</Source></li>
          <li><Source href="https://www.addrc.org/how-generative-ai-can-help-with-adhd/">ADD Resource Center: How generative AI can help with ADHD</Source></li>
          <li><Source href="https://www.algorithmunmasked.com/posts/ai-digital-executive-function-adhd-brains/">Algorithm Unmasked: How AI becomes digital executive function for ADHD brains (June 2025)</Source></li>
          <li><Source href="https://www.builtforadhd.com/blog/ai-adhd-research-what-studies-say">Built for ADHD: AI and ADHD, what the research actually says (2023 to 2026)</Source></li>
          <li><Source href="https://lifestack.ai/blog/best-ai-assistants-for-adhd">Lifestack: Best AI for ADHD, 7 assistants and apps (December 2026)</Source></li>
        </ul>
      </div>
      <p className="text-sm text-muted-foreground">
        This article is for information and isn&apos;t medical advice. Research findings are as summarized by the sources above, several of them preprints or small studies, and haven&apos;t been independently verified by us. If ADHD symptoms are affecting your work, health or relationships, talk to a qualified clinician.
      </p>
    </BlogPostLayout>
  );
}
