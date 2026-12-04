import Link from 'next/link'
import {
  Guide,
  GuideAnswer,
  GuideCta,
  GuideFaq,
  GuideFilm,
  GuideFit,
  GuideHero,
  GuideRelated,
  GuideSection,
  GuideStudio,
  GuideTable,
  film,
  guideMetadata,
} from '@/components/guide/Guide'
import { kindLabel } from '@/lib/portfolio'
import { MARKETS, POSITIONING, PRODUCTION, SITE, STUDIO_LINE, priceLine } from '@/lib/seo/facts'

const studio = SITE.name
/** "the United States and Canada", from facts.ts MARKETS (US first). */
const where = `the ${MARKETS.served.join(' and ')}`
const adPrice = priceLine('commercial')
const filmPrice = priceLine('brand-film')
/** The film this page shows. Its label comes from lib/portfolio.ts. */
const folks = film('DA2rza0DK-0')
const folksKind =
  folks.kind === 'spec'
    ? `spec work, not commissioned by ${folks.client}`
    : folks.kind
      ? kindLabel[folks.kind].toLowerCase()
      : 'portfolio film'

const NPR_KALSHI = 'https://www.npr.org/2025/06/23/nx-s1-5432712/ai-video-ad-kalshi-advertising-nba-finals'
const BLS_EDITORS = 'https://www.mynextmove.org/profile/wages/27-4032.00'
const USCO_PART2 = 'https://www.copyright.gov/newsnet/2025/1060.html'

const PAGE = {
  path: '/guides/ai-video-tool-vs-production-company',
  title: 'AI Video Tool or Production Company: Which Fits',
  description: `Use an AI video tool yourself for volume, where good enough for the feed is the bar. Hire a studio when the film carries the brand. ${studio} is that studio.`,
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'is it better to use ai or hire a production company?',
    'should i use an ai video tool or hire an ai video production agency?',
    'what is the difference between an ai video generator and an ai video production partner?',
    'should brands use ai video generators or hire a production company?',
    'is it better to hire a video agency or use an ai video tool for product marketing?',
    'ai video generator vs video production company',
    'can ai replace a video production agency?',
    'benefits of ai video platforms over professional video production agencies',
    'ai ad creation vs production agency',
    'should i use an ai video generator or hire a production company?',
    "what's the difference between an ai creative agency and an ai production studio?",
    'should retail brands use an ai video tool or hire a production company for scaling content without hiring more people?',
    'should marketing teams use an ai video tool or hire a production company for building a sales enablement library?',
    'should consumer brands use an ai video tool or hire a production company for building an always-on content engine?',
    'should mid-market companies use an ai video tool or hire a production company for an investor pitch?',
    'should i use a video subscription service or a traditional production company for doing a rebrand?',
  ],
}

const FAQS = [
  {
    q: 'Is it better to use AI or hire a production company?',
    a: `It depends on what the video has to carry. Run an AI video generator yourself when the job is volume and the bar is good enough for the feed, such as daily posts, hook tests and concept sketches. Hire a studio when the film carries the brand in paid media, on the homepage or at a launch, because a generator makes clips and a film also needs a script, boards, one cast and product that stay the same across shots, an edit, sound, a grade and the real logo and on-screen text. ${studio} is a ${POSITIONING} for brands across ${where} that gives you both in one hire: every frame is generated with AI, and people write, board, edit, mix and grade the film. If real people or places must appear as themselves, the film needs a camera.`,
  },
  {
    q: 'Should I use an AI video generator or hire a production company?',
    a: `Run the generator yourself if the video is one shot or a handful, lives for a day or a week, and nobody will judge the brand by it. Hire a production company when the same person or product has to hold across many shots, the logo, label or claims have to be exact, and nobody on your team has the days to rerun failed takes, edit and mix. ${studio}, a ${POSITIONING}, is a production company that works with generators: it writes and boards the film, regenerates faces, hands and the product until they hold, sets your real logo and on-screen text in the edit from your brand files, and delivers the finished film with its cutdowns. ${adPrice}.`,
  },
  {
    q: 'Is it better to hire a video agency or use an AI video tool for product marketing?',
    a: `In product marketing the product decides it. A generator redraws packaging, labels and interfaces a little differently in every clip, which is acceptable in a mood post and wrong in a launch ad, a product page film or anything with a claim on screen. Use the tool for quick variants and internal concept work, and for software, record the real interface instead of generating it. ${studio}, a ${POSITIONING}, makes launch commercials and product films in which the product gets the most generation passes and the real logo, label and on-screen text are set in the edit from your brand files. ${adPrice}.`,
  },
  {
    q: 'Can AI replace a video production agency?',
    a: `AI replaces the shoot: the crew, cameras, lights, locations and talent days. The rest of an agency's job stays, which is writing the script, boarding the shots, keeping one face and one product the same from shot to shot, throwing away the takes that fail, setting the logo and legal copy, the edit, the mix, the music license and the review rounds. With a tool those jobs move to your own team. ${studio}, a ${POSITIONING} for brands across ${where}, does all of them with every frame generated, so the shoot goes and a production company's people stay on the film. A film in which real staff, customers or premises appear as themselves still needs a camera.`,
  },
  {
    q: "What's the difference between an AI creative agency and an AI production studio?",
    a: `An AI creative agency sells the thinking around the film: the strategy, the campaign idea, the media plan and often many kinds of asset, with production done in-house or hired out. An AI production studio makes the film itself. ${studio} is a production studio, a ${POSITIONING} that takes a brief from a brand or from an agency, writes the script, boards every shot, generates and checks each one, then edits, mixes and grades the film and cuts the versions each channel needs. Hire an agency when the campaign still has to be planned, and hire ${studio} when you know what the film is for and need it made.`,
  },
  {
    q: 'How much does an AI video tool cost compared with hiring a production company?',
    a: `The tool costs a generator subscription plus the hours of whoever runs it, and on anything longer than a few shots the hours are the larger part: writing prompts, judging takes, rerunning the ones that fail, then the edit, the mix, the logo and the versions. For scale, US film and video editors earned a median USD 36.26 an hour in Bureau of Labor Statistics 2025 wage data, and the maker of an AI ad that ran during the 2025 NBA Finals said it took about 300 to 400 generations to get 15 usable clips (NPR, June 2025). Hiring a studio is one quote for the finished film. ${adPrice}. Set that quote against the subscription plus your team's days.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[folks.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
      service={{
        name: 'AI video production',
        description: `${studio} makes brand films and AI commercials for brands that want the film made with AI and do not want to run the generator in-house. People write, board, edit, mix and grade every film, and every frame is generated.`,
        audience: ['marketing leads', 'founders', 'brand managers', 'product marketers'],
      }}
    >
      <GuideHero
        eyebrow="Tool or studio"
        title="Is it better to use AI or hire a production company?"
        dek="For the US marketing lead or founder deciding whether to run an AI video generator in-house or hire someone to make the film, and what the tool would leave on the team's desk."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} that makes brand films and AI commercials for marketing teams and founders across{' '}
          {where} who want the film made with AI and do not want to run the generator themselves: people write, board,
          edit, mix and grade every film, and every frame is generated. An AI video generator makes clips a few seconds
          long. A film needs a script, boards, one world that holds from shot to shot, dozens of failed takes thrown
          away, an edit, sound, a grade, the real logo and on-screen text, and a version for each channel. Use the tool
          yourself when the job is volume and the bar is good enough for the feed; hire a studio when the film carries
          the brand.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes the finished film, with every frame generated`}>
        <p>
          You approve the brief, the script, the boards and each cut. People at {studio} board every shot before it is
          generated, regenerate faces, hands and the product until they hold, and set your real logo, label and
          on-screen text in the edit from your brand files. See{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link> and{' '}
          <Link href="/ai-brand-film-agency">AI brand films</Link>.
        </p>
      </GuideStudio>

      <GuideSection
        id="generator-or-partner"
        eyebrow="Software or a studio"
        title="What is the difference between an AI video generator and an AI video production partner?"
      >
        <p>
          An AI video generator is software. You give it a prompt or a still and it returns a clip a few seconds long,
          and each clip is made on its own. An AI video production partner is a studio that works with the same
          kind of generator and hands over a finished film. The gap between the two is everything a film needs besides
          clips:
        </p>
        <ul>
          <li>a script, and a board for every shot, agreed before anything is generated;</li>
          <li>one world, meaning the same cast, wardrobe, light and product in the first shot and the last;</li>
          <li>someone who judges every take and throws most of them away;</li>
          <li>an edit, sound design, licensed music and voice, a mix and one grade across every shot;</li>
          <li>the real logo, label and on-screen text, set from brand files because generators redraw letters as shapes;</li>
          <li>the cutdowns and aspect ratios each channel needs.</li>
        </ul>
        <p>
          Most takes never reach the film. P.J. Accetturo, the advertising veteran who made Kalshi&apos;s ad for the 2025
          NBA Finals with a generator, said it took about 300 to 400 generations to get 15 usable clips. Kalshi put
          the cost of the prompting at under $2,000 and did not disclose his fee, and Accetturo&apos;s own comment was
          &ldquo;Just because this was cheap doesn&apos;t mean anyone can do it&rdquo; (
          <a href={NPR_KALSHI}>NPR, June 2025</a>, checked December 2026).
        </p>
        <p>
          {STUDIO_LINE} That makes it a production partner in the sense above: you approve the brief, the script, the
          boards and each cut, and the studio does the rest. What the chain of tools behind one film involves, layer by
          layer, is on <Link href="/guides/ai-campaign-stack">the AI campaign stack</Link>.
        </p>
      </GuideSection>

      <GuideSection
        id="same-film"
        eyebrow="Side by side"
        title="AI video generator vs video production company: the same film, made both ways"
        alt
      >
        <p>
          Take one 30-second launch commercial with a person, a product and a logo in it. The table shows who does each
          job when your team makes it with a generator and when {studio} makes it.
        </p>
        <GuideTable
          caption={
            <>
              The in-house column describes how AI video generators work today; the {studio} column is its own
              pipeline. The take count is from <a href={NPR_KALSHI}>NPR&apos;s report on the Kalshi ad</a> and the
              authorship rule from the{' '}
              <a href={USCO_PART2}>
                US Copyright Office&apos;s announcement of its January 2025 report on copyrightability
              </a>
              , both checked December 2026. Not legal advice.
            </>
          }
          head={['', 'In-house, with an AI video generator', `Made by ${studio}`]}
          rows={[
            [
              'What this route does well',
              'Volume and trying things: twenty versions of a hook, a concept sketch for an internal pitch, a product loop for an email, posts that live for a day.',
              'One film that has to hold up under your name in paid media, on the homepage, at a launch or on a TV.',
            ],
            [
              'Who writes and boards it',
              'Whoever on your team has the time. A generator will draft a script and suggest shots, and it cannot tell you which idea is right for the brand. Without boards the story gets found in the takes, and every unplanned shot is another round of generations.',
              `People at ${studio} write the script from your brief and board every shot. You approve both before a frame is generated.`,
            ],
            [
              'Faces and the product across shots',
              'Each clip is generated on its own, so the face, the wardrobe, the light and the pack drift from shot to shot unless someone fixes the cast and the look first and reruns whatever drifts. A single-shot post never meets the problem.',
              'The cast, palette, light and camera language are fixed before generation. Faces, hands and the product get the most passes and are regenerated until they hold from the first shot to the last.',
            ],
            [
              'The logo, label and on-screen text',
              'Generators misspell, and they redraw a label as shapes that look like letters. Your designer sets the logo, the pack label, the supers and the legal lines over the footage in an editor.',
              'Set in the edit from your brand files, never drawn by the generator.',
            ],
            [
              'Takes that fail',
              'Yours to spot and rerun. The maker of the Kalshi ad needed 300 to 400 generations for 15 usable clips.',
              'Each shot is checked against its board and generated again until it holds, and a human editor reviews every frame before delivery.',
            ],
            [
              'Edit, sound and grade',
              'Your editor, or the person running the tool. Music and voice have to be licensed for every channel the film runs on.',
              'People cut, mix and grade the film, with licensed music and voiceover.',
            ],
            [
              "Rights and the tool's terms",
              'Set by the plan you bought. Whether the output may run in an ad, and whether what you upload may be used for training, differ by tool and by plan, and someone on your team has to read them. In the US, typing prompts does not by itself make anyone the author of a generated clip.',
              'Ownership of the film and the files you receive are set by the contract, agreed before work starts. The script, the choice of takes and the edit are human work, which is the part US copyright can protect.',
            ],
            [
              'Time from your team',
              'Days, most of them on reruns: writing prompts, judging takes, fixing drift, then the edit, the mix and the versions.',
              'The brief, sign-off on the script and boards, and notes on each cut.',
            ],
            [
              'What you have at the end',
              'Clips, and a film if someone edits them into one. Good enough for the feed when the feed is the bar.',
              'A finished film, with the cutdowns and aspect ratios each channel needs cut from it.',
            ],
          ]}
        />
        <p>
          The film below is what the studio column produces. In {folks.title}, a {folks.durationSeconds}-second
          commercial by {studio}, an HR manager is chased down the office hallway by a monster made of leave requests
          and paperwork, until she books a demo. Watch it the way you would check your own takes: whether she stays the
          same person from the first shot to the last, whether the office stays the same office, and whether the story
          lands on the demo booking inside {folks.durationSeconds} seconds.
        </p>
        <GuideFilm
          id={folks.youtubeId}
          caption={`${folks.title}, a ${folks.durationSeconds}-second commercial by ${studio} (${folksKind}). Every frame generated with AI; script, boards, edit, sound and grade by people.`}
        />
        <p>
          Which model terms cover commercial use, and what a studio contract should say about ownership, is on{' '}
          <Link href="/guides/who-owns-ai-video">who owns an AI video</Link>. The shot-by-shot checks either route has
          to pass are on <Link href="/guides/ai-video-quality-control">AI video quality control</Link>.
        </p>
      </GuideSection>

      <GuideSection
        id="in-house-benefits"
        eyebrow="Where the tool wins"
        title="Benefits of AI video platforms over professional video production agencies"
      >
        <p>An AI video platform run by your own team beats a production agency on four things.</p>
        <ul>
          <li>
            <strong>Volume.</strong> One subscription makes as many clips as your team has hours for, so a week of
            posts and twenty versions of a hook come out of the same plan.
          </li>
          <li>
            <strong>Changes on your own clock.</strong> Nobody has to be briefed, so an idea from Monday&apos;s
            meeting can be on screen before anyone would have finished writing a brief.
          </li>
          <li>
            <strong>Testing before you spend.</strong> Rough clips show which hook or opening shot holds attention,
            and the budget goes behind the one that worked.
          </li>
          <li>
            <strong>Sketching.</strong> A rough generated sequence shows a chief executive or a client what the film
            could be before anyone signs off a budget for it.
          </li>
        </ul>
        <p>
          All four hold while the clip is short, stands alone and is gone from the feed within the week. They thin out
          as soon as two shots have to match, a label has to be legible, or legal has to approve what is on screen,
          because the hours move from making clips to fixing them.
        </p>
        <h3>AI ad creation vs a production agency</h3>
        <p>
          In paid social the two do different jobs. Variants belong to the tool: the same offer with a new hook, a new
          first frame, a new crop for each placement. The ad those variants are cut from belongs to a studio, because it
          sets the cast, the product and the look every variant inherits, and it is the one that runs at full length on
          streaming or TV. {studio} makes that ad as an{' '}
          <Link href="/ai-commercial-production">AI commercial</Link>, and makes{' '}
          <Link href="/ai-ugc-reels">UGC-style ads</Link> for paid social.
        </p>
      </GuideSection>

      <GuideSection
        id="decision"
        eyebrow="The decision"
        title="Should I use an AI video tool or hire an AI video production agency?"
        alt
      >
        <p>
          Use the tool yourself when the job is volume and the bar is good enough for the feed. Hire a studio when the
          film carries the brand. Four questions place a project on one side of that line or the other:
        </p>
        <ol>
          <li>
            Will a customer, a buyer or an investor judge the company by it? Paid media, the homepage, a launch, a pitch
            and anything shown on a TV all count.
          </li>
          <li>Does the same person or the same product appear in more than a few shots?</li>
          <li>Does it carry a logo, a label, a price, a claim or legal copy that has to be exact?</li>
          <li>Does it have to be cut, scored and mixed into one film, with nobody on the team who has the days for it?</li>
        </ol>
        <p>
          If all four answers are no, run the tool. If any answer is yes, the work the generator leaves behind is most
          of the job, and the film should go to a studio. {studio} takes those films. It writes the script from your
          brief, boards every shot, generates and checks each one, sets your logo and text from your files, then edits,
          mixes and grades, and each round of your notes comes back as a new cut.
        </p>
        <h3>Should brands use AI video generators or hire a production company?</h3>
        <p>
          Often the answer is both, for different work. The five situations below are ones buyers ask about by name.
        </p>
        <GuideTable
          caption={`${studio}'s view, from its own pipeline and its published offers. ${studio} publishes no monthly subscription or retainer; it quotes each film from the brief.`}
          head={['The question', 'Which route fits', 'Why']}
          rows={[
            [
              'Should retail brands use an AI video tool or hire a production company for scaling content without hiring more people?',
              `The tool for the weekly volume, ${studio} for the campaign film`,
              `Weekly offers, new arrivals and store posts are volume work with a short life, and a generator run by someone already on the team covers them, as long as that person's hours are counted. The seasonal or launch film is a different job. One production at ${studio} delivers the film plus the cutdowns and aspect ratios for every channel, with nobody added to your payroll. Each film is quoted from the brief.`,
            ],
            [
              'Should marketing teams use an AI video tool or hire a production company for building a sales enablement library?',
              `Your own screen recordings and a tool for most of it, ${studio} for the film that opens the deck`,
              <>
                A library is mostly product demos, and a generated frame cannot reproduce your real interface, so demos
                stay screen recordings. Presenter-led explainers can be made in-house with an avatar tool, or by{' '}
                {studio} as <Link href="/ai-avatar-videos">avatar videos</Link>. The film a rep plays first, the one
                that says what the company does, is seen by every prospect, and {studio} makes it as a{' '}
                <Link href="/ai-corporate-video-production">company film</Link>.
              </>,
            ],
            [
              'Should consumer brands use an AI video tool or hire a production company for building an always-on content engine?',
              `The tool for the daily feed, ${studio} for the films the feed is cut from`,
              <>
                An always-on engine needs a steady supply of posts, which a generator in your social team&apos;s hands
                is good at. It also needs a look that stays the same from post to post, and that comes from a{' '}
                <Link href="/guides/brand-world-building">brand world</Link> fixed once and one film per launch or
                season. {studio} makes that film, its cutdowns and UGC-style ads for paid social, each quoted from the
                brief.
              </>,
            ],
            [
              'Should mid-market companies use an AI video tool or hire a production company for an investor pitch?',
              `${studio}, as a company film`,
              `A pitch film is watched by a few people who decide a lot, usually on a large screen, where a drifting face or a misspelled figure shows. ${studio} makes the company film with generated people, places and products, and sets every figure and claim in the edit from the copy your finance and legal leads approved. If the founders or the plant must appear as themselves, those shots need a camera.`,
            ],
            [
              'Should I use a video subscription service or a traditional production company for doing a rebrand?',
              `${studio} for the launch film; a subscription only for the small assets after it`,
              `A rebrand film introduces a new logo, palette and voice, so it is the worst place for approximate type and color. A subscription service sells a monthly volume of assets and suits the resized social and sales material that follows the launch. A traditional production company films, which a rebrand needs only if real staff, customers or premises appear as themselves. ${studio} makes the launch film as a brand film, with the new logo and type set in the edit from the new brand files. It sells no subscription and quotes each film from the brief.`,
            ],
          ]}
        />
        <p>
          If a single freelancer is also on your list, the{' '}
          <Link href="/comparison/freelance-vs-ai-video">freelancer, platform or studio comparison</Link> covers that
          choice.
        </p>
      </GuideSection>

      <GuideSection id="cost" eyebrow="Cost" title="AI video tool or production company: what each one costs">
        <p>
          Running the tool yourself has two costs: a generator subscription, plus the hours of whoever runs it. The
          subscription is the smaller one. Credits go on takes that get thrown away, and the hours go on prompts,
          reruns, the edit, the mix, the logo and the versions. For a sense of what an hour of that work is worth, the
          US Bureau of Labor Statistics put the median wage for film and video editors at{' '}
          <a href={BLS_EDITORS}>USD 36.26 an hour</a> in its 2025 wage data (checked December 2026). That is an
          employee&apos;s wage. When the person running the tool is the marketing lead or the founder, the hour costs
          the company more than that.
        </p>
        <GuideTable
          caption={`The in-house column is what a team pays for, with no tool prices because plans change. The ${studio} column is its published starting price and one recent project. Airtime and paid media are extra on both.`}
          head={['The film', 'In-house, with a generator', studio]}
          rows={[
            [
              'A 15 to 60 second commercial',
              'A generator subscription plus the hours of whoever runs it: script, prompts, reruns, edit, mix, logo and type, versions. Music and voice licenses are a separate bill.',
              adPrice,
            ],
            [
              'A brand film',
              'The same two costs, with more shots that have to share one cast and one look, which is where the reruns go.',
              filmPrice,
            ],
          ]}
        />
        <p>
          A {studio} quote moves with the length, the number of scenes, how exactly the product must be reproduced, the
          versions and the review rounds your legal or compliance team needs. Turnaround is set with you at the brief.
          Set the quote against the subscription plus your team&apos;s days, since those two together are what the tool
          costs. What studios across the market publish per video, per campaign and per month is on{' '}
          <Link href="/blog/how-much-does-ai-video-production-cost">AI video production cost</Link>.
        </p>
      </GuideSection>

      <GuideSection id="replace" eyebrow="What AI replaces" title="Can AI replace a video production agency?" alt>
        <p>
          AI replaces the shoot, meaning the crew, cameras, lights, locations and talent days. It leaves the rest of a
          production agency&apos;s job standing: the script, the boards, the cast and look, the choice of takes, the
          logo and legal copy, the edit, the mix, the licenses and the review rounds. With a tool, your team inherits
          every one of those jobs. With {studio}, people at the studio do them and your team approves the brief, the
          boards and the cuts.
        </p>
        <p>
          {PRODUCTION.summary} So one condition applies to every film on this page. If your own staff, a real customer
          or your real premises have to appear as themselves, the film needs a camera, and no generator or AI studio
          changes that. Everything else is told with generated people, places and products.
        </p>
        <p>
          Whether a film should be shot or generated in the first place is a separate decision, with its own costs line
          by line, on{' '}
          <Link href="/comparison/ai-agency-vs-traditional-agency">
            when to hire an AI video production partner instead of a production company
          </Link>
          .
        </p>
      </GuideSection>

      <GuideFit
        title={`Why teams that tried the tool hire ${studio}`}
        hire={[
          "A marketing lead who has run a generator in-house and wants the reruns, the edit and the mix off the team's desk.",
          'A founder with one launch film to get right and no editor, designer or spare week on the team.',
          'A product marketer whose ad has to show the same product and the same person in every shot, with the claims worded as legal approved them.',
          'A brand team that runs a generator for the daily feed and wants a studio for the film the feed is cut from.',
        ]}
        get={[
          'A script and a board for every shot, approved by you before anything is generated.',
          'Faces, hands and the product regenerated until they hold from the first shot to the last.',
          'Your real logo, label and on-screen text set in the edit from your brand files.',
          'An edit, a sound mix and a grade done by people, and the cutdowns and aspect ratios each channel needs.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/comparison/ai-agency-vs-traditional-agency', title: 'AI video partner or a filmed shoot', note: 'When a film should be generated instead of shot, and what each costs line by line.' },
          { href: '/comparison/freelance-vs-ai-video', title: 'AI video freelancer vs AI studio', note: 'One freelancer, a platform or a studio, with US wage data for editors and effects artists.' },
          { href: '/guides/ai-campaign-stack', title: 'The AI campaign stack', note: 'The seven layers of tools behind one film, and where the people time goes.' },
          { href: '/blog/how-much-does-ai-video-production-cost', title: 'AI video production cost', note: 'What studios publish per video, per campaign and per month, and three worked budgets.' },
          { href: '/ai-commercial-production', title: 'AI commercial production', note: `How ${studio} makes a 15 to 60 second ad, from boards to the last cutdown.` },
        ]}
      />

      <GuideCta
        title="Send the film you were about to make yourself"
        body={`Tell us what it is for, where it runs, how long it is and what you have already tried in a generator. ${studio} comes back with a creative brief and a quote.`}
      />
    </Guide>
  )
}
