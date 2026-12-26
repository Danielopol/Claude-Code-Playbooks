import { Metadata } from 'next';
import Link from 'next/link';
import { BlogPostLayout } from '@/components/BlogPostLayout';

const SLUG = 'do-ai-cover-letters-work-research';
const TITLE = 'Do AI Cover Letters Actually Get You Hired? What the Experiments Found';
const DESCRIPTION =
  'Three studies tested AI cover letters with real recruiters and real job applications. The letters got better, but interviews barely moved. Here is why, which part of the letter still matters, and how to use AI without wasting it.';

export const metadata: Metadata = {
  title: `${TITLE} | Claude Code Playbooks Blog`,
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://www.claudecodehq.com/blog/${SLUG}`,
    type: 'article',
    publishedTime: '2026-12-20T00:00:00Z',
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

/** Link to our own product, tagged so visits can be traced back to this post. */
function resumeSkillsHref(path: string) {
  return `https://resume-skills.com${path}?utm_source=claudecodehq.com&utm_medium=crosspromo&utm_campaign=resume-skills&utm_content=blog:${SLUG}`;
}

const H2 = 'text-2xl font-semibold text-foreground mt-10 mb-4 border-b border-[#30363d] pb-2';
const H3 = 'text-xl font-semibold text-foreground mt-8 mb-3';
const TH = 'text-left p-3 border-b border-[#30363d] text-foreground';
const TD = 'p-3 border-b border-[#30363d] align-top';

export default function DoAiCoverLettersWorkResearchPage() {
  return (
    <BlogPostLayout
      title={TITLE}
      description={DESCRIPTION}
      category="guide"
      difficulty="basic"
      readingTime="9 min read"
      createdAt="2026-12-20"
      tags={['ai cover letter', 'do ai cover letters work', 'chatgpt cover letter', 'ai job application', 'cover letter research', 'claude cover letter', 'job search ai']}
      author="Claude Code Playbooks"
      slug={SLUG}
    >
      <p className="text-lg">
        AI will probably make your cover letter better. It probably won&apos;t get you more interviews. Both statements come from the same experiment, in which recruiters at four multinationals graded letters without knowing which applicants had used ChatGPT.
      </p>
      <p>
        That sounds like a contradiction until you look at which parts of the letter AI improves and which parts recruiters care about. They are different parts. Once you know that, it&apos;s fairly clear what to hand to AI and what to write yourself.
      </p>

      <h2 className={H2}>What Three Studies Found</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className={TH}>Study</th>
              <th className={TH}>Setting</th>
              <th className={TH}>Result</th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            <tr>
              <td className={TD}>
                <Source href="https://doi.org/10.1086/744669">Abbas Nejad and colleagues</Source>, <em>Journal of Labor Economics</em>, 2026 (accepted, peer-reviewed)
              </td>
              <td className={TD}>137 students writing to four multinationals, then 401 recruiters rating a set of those letters</td>
              <td className={TD}>Better letters, no significant gain in interview chances</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://arxiv.org/abs/2509.25054">Cui, Dias and Ye</Source>, working paper
              </td>
              <td className={TD}>5 million cover letters for more than 100,000 jobs on Freelancer.com</td>
              <td className={TD}>More tailored letters, a small and shaky gain in callbacks, and a tailoring advantage that halved</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://pubsonline.informs.org/doi/10.1287/mnsc.2024.07027">Cowgill, Hernández-Lagos and Wright</Source>, <em>Management Science</em> (peer-reviewed)
              </td>
              <td className={TD}>Experiments in hiring and start-up investing</td>
              <td className={TD}>Evaluators became 4% to 9% less accurate at telling strong candidates from weak ones</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className={H2}>AI Improves the Parts Recruiters Care About Least</h2>
      <p>
        In the first study, some applicants could use ChatGPT while writing and others couldn&apos;t. Letters written with access scored about 0.2 standard deviations higher overall, which is a modest improvement, and weaker writers gained the most.
      </p>
      <p>
        The gain came from the introduction and the closing. Those are the most standard parts of any letter. The section on the applicant&apos;s motivation didn&apos;t improve significantly, even though the chat logs show people asking ChatGPT for help with it several times. And motivation was the section that best predicted whether a recruiter wanted to interview the person.
      </p>
      <p>
        This makes sense if you think about what the model has to work with. It knows how opening paragraphs usually sound. It doesn&apos;t know why you want this job, so it writes a reason that could belong to anyone.
      </p>

      <h2 className={H2}>When Everyone Can Tailor, Tailoring Stops Standing Out</h2>
      <p>
        Freelancer.com added a tool in April 2023 that writes a bid letter from the job description. Only some members had access, so researchers could compare them with members who didn&apos;t.
      </p>
      <p>
        Letters became more closely matched to the job posts. Access raised the chance of a callback by about 5%, but the authors call that result suggestive and say it isn&apos;t robust. You may have seen this study quoted as proof that AI gets you more callbacks. The current version of the paper doesn&apos;t support a claim that strong.
      </p>
      <p>
        The clearer finding is about the market. After the launch, the link between a well-tailored letter and a callback fell by about 52%. Letters written without the tool lost value too. Employers shifted toward something harder to generate: the link between callbacks and a worker&apos;s track record on the platform rose by 22%. The authors point out that this favors established workers over newcomers.
      </p>
      <p>
        The third study shows the same thing from the employer&apos;s side. With AI, pitches got better and also more alike, so evaluators made more mistakes and asked for other evidence. There was an exception: for candidates from non-English-speaking countries, AI made screening <em>more</em> accurate. If English isn&apos;t your first language, the case for using AI is stronger.
      </p>

      <h2 className={H2}>Can Recruiters Tell You Used AI?</h2>
      <p>
        Mostly not. Asked to spot the ChatGPT letters, recruiters in the first study were right 49% of the time, which is no better than a coin flip. They already assumed that 61% of applicants use AI.
      </p>
      <p>
        When they were <em>told</em> which letters were AI-assisted, most ratings didn&apos;t change. What changed was how they treated the best letters: strong ones written without AI earned higher marks and better interview odds. So AI assistance wasn&apos;t punished across the board, but an excellent letter counted for more when recruiters knew a person had written it. We go through the other tests in{' '}
        <PlaybookLink href="/blog/can-recruiters-tell-you-used-ai">Can Recruiters Tell You Used AI?</PlaybookLink>
      </p>

      <h2 className={H2}>How to Use AI on Your Next Cover Letter</h2>
      <p>
        The studies don&apos;t test a recipe, so this is our reading of them.
      </p>
      <h3 className={H3}>1. Check that the job deserves a letter</h3>
      <p>
        If tailoring is worth less than it used to be, sending more tailored letters isn&apos;t much of a strategy. Put the effort into jobs where you can point to evidence for what they ask.
      </p>
      <div className="bg-[#161b22] border border-[#a855f7]/40 rounded-lg p-5 my-6">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">From the team behind this site</p>
        <p className="text-sm text-muted-foreground mb-0">
          Our other site, Resume Skills, has a{' '}
          <a href={resumeSkillsHref('/job-check')} target="_blank" rel="noopener" className="text-[#22d3ee] hover:underline font-medium">
            job check
          </a>{' '}
          built for this. Upload your CV and paste the ad, and it matches each requirement to the line in your CV that proves it, or marks it missing. It will tell you not to apply if the job isn&apos;t worth your time. The first check is free and needs no account. There is also a free{' '}
          <a href={resumeSkillsHref('/ats-resume-checker')} target="_blank" rel="noopener" className="text-[#22d3ee] hover:underline font-medium">
            ATS resume checker
          </a>{' '}
          that shows the text hiring software can read from your file.
        </p>
      </div>
      <h3 className={H3}>2. Write the motivation yourself, with AI asking the questions</h3>
      <p>
        This is the section that mattered most and improved least. Use the model as an interviewer instead of a ghostwriter:
      </p>
      <Prompt>
        I&apos;m applying for the job below. Don&apos;t write anything yet. Ask me five questions, one at a time, to find out why I want this job at this company and what I&apos;ve done that proves it. Push back when my answer could have come from any applicant. Then give me my own best sentences back as bullet points. [paste the job ad]
      </Prompt>
      <p>
        Then write that paragraph from the bullets in your own words.
      </p>
      <h3 className={H3}>3. Let AI do the standard parts</h3>
      <p>
        The introduction, the closing, the grammar and the layout are where AI helped or where the stakes are low. Layout also predicted interviews in the first study, so ask for short paragraphs and a clean structure. The{' '}
        <PlaybookLink href="/playbooks/cover-letter">Cover Letter Writer</PlaybookLink> and{' '}
        <PlaybookLink href="/playbooks/cover-letter-generator">Cover Letter Generator</PlaybookLink> playbooks set Claude up to work from your resume and the job ad.
      </p>
      <h3 className={H3}>4. Edit the draft before you send it</h3>
      <p>
        Most AI letters on Freelancer.com were sent with little or no editing. People who spent more time editing their drafts were more likely to get an offer. That&apos;s an association, not proof that editing caused it, but it costs you ten minutes.
      </p>
      <Prompt>
        Read this letter as a recruiter who has seen 200 today. Mark every sentence that another applicant could have sent unchanged. For each one, ask me for the specific fact that would make it mine. Don&apos;t invent any facts. [paste your letter]
      </Prompt>
      <h3 className={H3}>5. Add something that can be checked</h3>
      <p>
        Employers moved toward track record once letters became easy to produce. Include a link, a number or a piece of work they can verify. If your best evidence is sitting in old projects,{' '}
        <PlaybookLink href="/playbooks/resume-from-code-and-projects">these skills turn real project work into resume entries</PlaybookLink>, and the{' '}
        <PlaybookLink href="/playbooks/resume-bullet-writers-compared">resume bullet writers comparison</PlaybookLink> covers tools that ask you for numbers instead of making them up.
      </p>

      <h2 className={H2}>What These Studies Can&apos;t Tell You</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>The first study is small (137 students) and covers entry-level applicants. A small effect on interviews could have gone undetected.</li>
        <li>Recruiters in that study scored how likely they would be to invite someone. The letters weren&apos;t tracked through to actual job offers.</li>
        <li>Freelancer.com covers short remote contracts in two categories, PHP and internet marketing. A salaried job with three interview rounds may work differently.</li>
        <li>The AI tools tested are from 2023 and 2024. Newer models write better, though they still don&apos;t know why you want the job.</li>
      </ul>

      <h2 className={H2}>The Short Answer</h2>
      <p>
        Use AI for your cover letter, especially if writing is hard for you or English is your second language. Just don&apos;t expect polish to win you the interview, because everyone else has it too. Spend the time it saves on the paragraph only you can write and on evidence someone can check. For the resume side, see{' '}
        <PlaybookLink href="/blog/claude-skills-resume-cv">our guide to Claude skills for resumes and CVs</PlaybookLink>.
      </p>
      <p className="text-sm text-muted-foreground">
        Sources: figures for the first study are from its{' '}
        <Source href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5185035">working paper</Source>{' '}
        versions, because we couldn&apos;t access the final journal text. Figures for the Freelancer.com study are from the version on arXiv on 20 December 2026, and some differ slightly from earlier versions. Resume Skills is our own product.
      </p>
    </BlogPostLayout>
  );
}
