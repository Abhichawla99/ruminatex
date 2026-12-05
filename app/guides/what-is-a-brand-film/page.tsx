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
import { BUYERS, OFFERS, POSITIONING, PRODUCTION, RELATED, SITE, priceLine } from '@/lib/seo/facts'

const PAGE = {
  path: '/guides/what-is-a-brand-film',
  title: 'What Is a Brand Film? Brand Film vs Commercial',
  description:
    'A brand film is a story-driven film about what a company stands for. How it differs from a commercial, how long it should be, where it runs and who needs one.',
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'what is a brand film',
    'brand film vs commercial',
    'how long should a brand film be',
    'ai brand film',
    'ai brand films',
    'brand film ai generator',
    'short brand film automation',
    'cinematic brand',
  ],
}

/** Google Ads Help, "About video ad formats": the length each YouTube ad format allows. Opened 2026-12-05. */
const GOOGLE_ADS_FORMATS = 'https://support.google.com/google-ads/answer/2375464?hl=en'

const studio = SITE.name
const brandFilm = OFFERS.find((o) => o.key === 'brand-film')!
const aboutUs = OFFERS.find((o) => o.key === 'about-us')!
const hundred = RELATED.find((r) => r.name === '100creatives')!
const quote = priceLine('brand-film')

/** The Love of Trail Running: a Ruminate X original (lib/portfolio.ts). */
const trail = film('LYA3Do3KEN0')
/** Calgary Stampede 2026: spec work (lib/portfolio.ts), not commissioned by the Stampede. */
const stampede = film('d-s9SxA4Klk')
const stampedeLine = stampede.description.replace(/\.$/, '').replace(/^An /, 'an ')
/** Maker's Mark: For Special Occasions: a spec commercial (lib/portfolio.ts). */
const makers = film('bvfF69WQCIM')

const FAQS = [
  {
    q: 'What is a brand film?',
    a: `A brand film is ${brandFilm.plain}: why the company exists, what it believes and what it is like to buy from it or work for it. It is longer and slower than a commercial, usually a minute to a few minutes, and it plays where people choose to watch, such as the homepage, a launch, an all-hands or a careers page, with shorter cuts for paid social. ${studio} is a ${POSITIONING} that makes brand films for brands across the United States and Canada. Every frame is generated with AI, and people write, board, edit, mix and grade every film. ${quote}.`,
  },
  {
    q: 'What is the difference between a brand film and a commercial?',
    a: `A commercial sells one product or offer to one audience in 15 to 60 seconds, runs in placements the brand pays for, asks for one action and is judged by the campaign's numbers. A brand film sells the company. It runs longer, plays mostly on screens the company owns (the homepage, a launch stage, an all-hands, a careers page), asks the viewer to keep watching, and is judged by whether the people it was made for watched it and what they did next. One production can deliver both. ${studio}, a ${POSITIONING}, cuts the 15 and 30 second versions from the same generated footage as the film.`,
  },
  {
    q: 'How long should a brand film be?',
    a: `There is no single rule, and published guides disagree: the ones a search returned in December 2026 put the main cut anywhere from about 90 seconds to five minutes. Set the length by where the film plays. A homepage or careers page film usually runs from one minute to a few. An opener for an event or all-hands is set by the run of show, often 60 to 90 seconds. Paid social cutdowns run 6 to 30 seconds. Among ${studio}'s films, ${trail.title} runs ${trail.durationSeconds} seconds and ${stampede.title} runs ${stampede.durationSeconds}. ${studio}, a ${POSITIONING}, agrees the length with you at the brief and boards every shot to it before anything is generated.`,
  },
  {
    q: 'Does my company need a brand film?',
    a: `A company needs a brand film when it has something to say about itself, a screen to play it on and an audience that will give it a minute or more. The usual cases are a rebrand that changed what the company stands for, a launch into a new market, a funding round where the product is hard to picture, hiring for work candidates cannot see from outside, and a trade show booth. If the job is to sell one product this quarter, a commercial does it better. ${studio} is a ${POSITIONING} that makes both. ${quote}.`,
  },
  {
    q: 'Do we need actors, or can we use real employees and customers?',
    a: `It depends on how the film is made. In a filmed brand film, real employees and customers can appear, and actors are cast where they cannot. In a ${studio} brand film every frame is generated with AI, so the people on screen are generated characters, cast in the brand world before the script so each one stays the same person from the first shot to the last. They are never presented as your real staff or customers. A film that has to show your real founder, staff or customers as themselves needs a camera. A story about them told with generated people, places and products does not, and that is the brand film ${studio} makes.`,
  },
  {
    q: 'Can a brand film AI generator or short brand film automation make a brand film?',
    a: `A video generator makes clips a few seconds long. A brand film is dozens of those shots, and they have to share one look, one cast and one story and carry your real logo and on-screen text, so a generator on its own gives you raw material. ${studio}, a ${POSITIONING}, makes the film from it: people write the script, fix the brand world, board every shot, regenerate faces, hands and the product until they hold, set the logo and text in the edit from your brand files, then edit, mix and grade. Short brand film automation stops at the same point: generating a shot can be automated, and choosing, fixing and cutting the shots is done by people.`,
  },
  {
    q: 'What makes a cinematic brand film?',
    a: `A cinematic brand film is one where every shot looks chosen: a frame composed for the final crop, a lens picked for the shot, light that comes from somewhere in the scene, a camera that moves for a reason, and one grade and one sound mix across the whole film. You can check it by pausing a film on five frames from different scenes and seeing whether the light, the lens look and the color hold. ${studio}, a ${POSITIONING}, fixes those choices in the brand world and the boards before anything is generated and checks every take against them.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[trail.youtubeId, makers.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
    >
      <GuideHero
        eyebrow="Guide · Brand films"
        title="What is a brand film, and does your company need one?"
        dek="For the marketing lead, founder or comms director who has heard &ldquo;we need a brand film&rdquo; and wants to know what one is, how it differs from a commercial, how long it should run and where it plays, before talking to a studio."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          A brand film is {brandFilm.plain}, and {studio} is a {POSITIONING} that makes them for brands across the
          United States and Canada. Where a commercial sells one product in 15 to 60 seconds, a brand film sells the
          company: why it exists, what it believes and what it is like to buy from it or work for it, usually in a
          minute to a few minutes, on the homepage, at a launch, at an all-hands or conference and in recruiting. At{' '}
          {studio} every frame is generated with AI, and people write, board, edit, mix and grade every film.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes brand films with every frame generated`}>
        <p>
          People write the script, board every shot and edit, mix and grade the film. Faces, hands and the product are
          regenerated until they hold, and your real logo and on-screen text are set in the edit from your brand files.
          The service is on <Link href="/ai-brand-film-agency">AI brand film production</Link>.
        </p>
      </GuideStudio>

      <GuideSection id="definition" eyebrow="The format" title="What a brand film is, and what it is for">
        <p>
          A brand film is a short film a company commissions about itself. It has a story with a beginning and an end,
          and the product may never be named in it. Its job is to leave the viewer with one belief about the company:
          why it exists, what it cares about, or what it is like to buy from it or work for it.
        </p>
        <p>
          The term gets used loosely. Any video a company puts out is sometimes called a brand film, product demos and
          event recaps included. Marketers and studios mean something narrower, which is a film led by story and
          identity, made to be watched for its own sake, with the selling left to the ads around it.
        </p>
        <p>
          Companies play a brand film on the homepage and the about page, at the top of a launch, at an all-hands or a
          conference, on the careers page and on a trade show booth, and cut shorter versions from it for paid social.
          Most of those are screens the company owns, where the viewer chose to press play, so the film can take its
          time.
        </p>
        <p>
          {trail.title} is a brand film in that sense. It is a {studio} original, {trail.durationSeconds} seconds long,
          about the passion and beauty of trail running, and every shot in it is generated.
        </p>
        <GuideFilm
          id={trail.youtubeId}
          caption={`${trail.title}, a ${studio} original film (not client work). ${trail.durationSeconds} seconds, every shot generated; script, edit, sound and grade by people.`}
        />
      </GuideSection>

      <GuideSection id="vs-commercial" eyebrow="The comparison" title="Brand film vs commercial" alt>
        <p>
          The two get confused because they can look alike on screen. They are bought for different jobs, and the
          length, the brief and the way you judge the result all follow from the job.
        </p>
        <GuideTable
          caption={
            <>
              How each format is commissioned and used. Commercial lengths follow the slots media plans buy: on YouTube,
              non-skippable in-stream ads run 15 to 60 seconds depending on the campaign (
              <a href={GOOGLE_ADS_FORMATS} rel="noopener">
                Google Ads Help, About video ad formats
              </a>
              , checked December 2026). No platform sets a length for a brand film.
            </>
          }
          head={['', 'Brand film', 'Commercial']}
          rows={[
            [
              'The job',
              'Sells the company: why it exists, what it believes, what it is like to buy from it or work for it.',
              'Sells one product or offer to one audience.',
            ],
            [
              'Length',
              'Usually a minute to a few minutes, set by where it plays.',
              '15 to 60 seconds, set by the slot the media plan buys.',
            ],
            [
              'Where it runs',
              'Mostly on screens the company owns: the homepage, the about page, a launch or keynote screen, an all-hands, the careers page, a booth. Cutdowns go to paid social.',
              'In placements the brand pays for: TV, streaming, pre-roll and paid social.',
            ],
            [
              'What it asks the viewer to do',
              'Keep watching, and leave with one belief about the company. It ends on the company’s name.',
              'One thing, now: buy, book, sign up or visit. It ends on the product and the next step.',
            ],
            [
              'How success is judged',
              'By whether the people it was made for watched it through, and what they did next: enquiries, applications, replies from investors. The brief names the measure.',
              'By the campaign’s numbers: reach, click-through, cost per result and sales while it runs.',
            ],
            [
              'How it is briefed',
              'From what the company stands for, who the film is for, where it will play and the one feeling the viewer should leave with.',
              'From the product, the offer, the audience, the placements and every length the media plan buys.',
            ],
          ]}
        />
        <p>
          {makers.title}, below, is a spec commercial in the {studio} portfolio. It runs {makers.durationSeconds} seconds and
          has one product and one occasion. Set it beside {trail.title} above, which takes {trail.durationSeconds}{' '}
          seconds and is about a sport.
        </p>
        <GuideFilm
          id={makers.youtubeId}
          caption={`${makers.title}, a commercial in the ${studio} portfolio. ${makers.durationSeconds} seconds. ${makers.description}`}
        />
        <p>
          You can commission both from one production. {studio} cuts the 15 and 30 second versions from the same
          generated footage as the film, so the ad and the film share a cast, a light and a grade. For the spot on its
          own, see <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
        <h3>How is a brand film different from a corporate video?</h3>
        <p>
          Corporate video is the wider category. It covers about-us films, onboarding, presenter-led updates and event
          openers. A brand film is the one told as a story, for customers and the public as much as for staff. An
          about-us film is more direct: it is {aboutUs.plain}, often carried by a voiceover. {studio} makes both, and
          the company films are on <Link href="/ai-corporate-video-production">AI corporate video production</Link>.
        </p>
      </GuideSection>

      <GuideSection id="length" eyebrow="Running time" title="How long should a brand film be?">
        <p>
          There is no single rule. The guides a search returned for this question on December 5, 2026 put the main cut
          anywhere from about 90 seconds to five minutes, and none of the ones we opened cites research for its number.
          Set the length by where the film will play, because that decides how long a viewer will give it.
        </p>
        <GuideTable
          caption={
            <>
              Common lengths are how the format gets used; your brief sets yours. Ad limits from{' '}
              <a href={GOOGLE_ADS_FORMATS} rel="noopener">
                Google Ads Help, About video ad formats
              </a>
              , checked December 2026: bumper ads run 6 seconds, non-skippable in-stream ads 15 to 60 seconds depending
              on the campaign, and skippable in-stream ads have no maximum, with under three minutes recommended.
            </>
          }
          head={['Where it plays', 'What sets the length', 'Common length']}
          rows={[
            [
              'Homepage, about page or careers page',
              'The viewer chose to press play and can leave at any second. The film runs as long as the story holds.',
              'One minute to a few minutes',
            ],
            [
              'Launch, keynote, conference or all-hands',
              'The room is seated and the film plays once on a big screen. The run of show sets the slot.',
              '60 to 90 seconds as an opener',
            ],
            [
              'Trade show booth',
              'People walk past and the hall is loud. The film loops and has to read with the sound off.',
              'A short loop cut from the master, with the message in on-screen text',
            ],
            [
              'Paid social and pre-roll',
              'The placement sets a limit, and the viewer did not ask to see the film.',
              '6 to 30 seconds, cut from the master',
            ],
          ]}
        />
        <p>
          The films in the {studio} portfolio show the spread. {trail.title}, a {studio} original, runs{' '}
          {trail.durationSeconds} seconds. {stampede.title}, {stampedeLine}, runs {stampede.durationSeconds}. Its job is
          gratitude, which makes it a brand film at under a minute. {makers.title}, a commercial, runs{' '}
          {makers.durationSeconds}. Those two are spec work, not commissioned by the brands in them. All three are on
          the <Link href="/work">work page</Link>.
        </p>
        <p>
          Length costs differently in a generated film. Generators make clips a few seconds long, so every extra 30
          seconds is more shots to board, generate and match, and a character who appears in all of them has to stay
          the same person. {studio} settles the length at the brief and boards every shot to it before anything is
          generated.
        </p>
        <h3>Can one brand film be cut down for social media?</h3>
        <p>
          Yes, and it should be planned before the boards are drawn. A 16:9 film cropped to 9:16 keeps under a third of
          its width, so shots with a face or the product in them are framed for the vertical cut and often generated
          again for it. {studio} lists every cutdown and ratio in the brief and makes them from the same footage as the
          master. What each channel asks for is on{' '}
          <Link href="/guides/ad-campaign-deliverables">ad campaign deliverables</Link>.
        </p>
      </GuideSection>

      <GuideSection id="kinds" eyebrow="AI brand films" title="AI brand films: the kinds companies commission, and which need a camera" alt>
        <p>
          An AI brand film is a brand film in which the footage is generated instead of filmed. {PRODUCTION.summary}{' '}
          People still write the film, design how it looks, choose and fix every shot, and edit, mix and grade it. For
          each kind of brand film below, the test is whether the story needs real people to appear as themselves.
        </p>
        <GuideTable
          caption={`The brand films companies commission most often, how ${studio} makes each with every frame generated, and the version of each that has to be filmed.`}
          head={['Kind of brand film', 'What it is for', `How ${studio} makes it, every frame generated`, 'Needs a camera when']}
          rows={[
            [
              'Origin or founder story',
              'How and why the company started.',
              'The story told with a generated founder and early team, in the decade and the place it happened: the garage, the first shop, the factory in 1920.',
              'The real founder has to appear or speak on screen as themselves.',
            ],
            [
              'Mission or values film',
              'What the company believes, for staff, customers and partners.',
              'Metaphor, history and place carry it: where the product goes, who it reaches, work at a scale no camera sees.',
              'Named employees or customers have to say it in their own words.',
            ],
            [
              'Launch film',
              'Announces a product, a market or a new name at the top of a launch page or a keynote.',
              'A made world around the product, with the product matched to your real product images and the logo, title cards and date set in the edit from your files.',
              'The launch depends on a real spokesperson or ambassador appearing as themselves.',
            ],
            [
              'Anniversary film',
              'Marks a milestone year for staff, customers and partners.',
              'The decades rebuilt as generated scenes, each in the look of its time.',
              'The people who were there have to appear and speak as themselves.',
            ],
            [
              'Recruiting film',
              'Shows candidates what the company is building and why.',
              'The work and the world it happens in, told as a story a candidate can watch in a minute or two.',
              'Candidates need to see and hear current employees as themselves.',
            ],
          ]}
        />
        <p>
          Every {studio} frame is generated, so the condition is the same in each row. A founder story that must show
          the real founder needs a camera. The same story told with generated people, places and products does not,
          and the people in it are characters, never presented as your real staff or customers.
        </p>
        <p>
          Generated footage suits a brand film told as a made world: places and weather, metaphor, history, science no
          camera can film, the product in places it has never been. Which named brands have run films and ads made this way,
          and how audiences took them, is on{' '}
          <Link href="/guides/brands-using-ai-commercials">AI commercials by big brands</Link>.
        </p>
        <h3>Brand film AI generator and short brand film automation</h3>
        <p>
          A video generator makes clips a few seconds long, and each clip is generated separately, so faces, light and
          the product drift from one to the next. A brand film is dozens of those clips that have to read as one film.
          Generating a shot can be automated. At {studio} people write the story, fix the look, choose the takes,
          regenerate the ones that fail and cut the film. What breaks in a longer AI film, shot by shot, is on{' '}
          <Link href="/ai-brand-film-agency">AI brand film production</Link>.
        </p>
      </GuideSection>

      <GuideSection id="need-one" eyebrow="The decision" title="Does my company need a brand film?">
        <p>
          A brand film is worth commissioning when three things are true. The company has something to say about itself
          that an ad cannot carry, there is a screen to play it on, and the audience will give it a minute or more. The
          request usually comes up in one of five situations.
        </p>
        <GuideTable
          caption={`A studio's judgment, stated as conditions. No statistic sits behind any row. ${studio} makes brand films and commercials, so either answer can be briefed.`}
          head={['Situation', 'A brand film fits when', 'It is the wrong spend when']}
          rows={[
            [
              'Rebrand',
              'What the company stands for has changed, and staff and customers need to see the new story in one sitting. The film opens the internal launch, then sits on the homepage.',
              'Only the logo and colors changed. There is no new story for a film to tell.',
            ],
            [
              'Product or market launch',
              'The launch changes what the company is: a new category, a new country, a new audience. The film tops the launch page or opens the keynote, with teasers cut from it.',
              'The job is to sell this product this quarter. That is a commercial.',
            ],
            [
              'Fundraising',
              'The product, the science or the size of the problem is hard to picture from slides, and the film opens the pitch.',
              'The numbers carry the round. A film does not stand in for them, and every claim in it has to match the deck.',
            ],
            [
              'Recruiting',
              'Candidates cannot see the work from outside (a lab, a plant, a remote team) and need to know what the company is building and why.',
              'Candidates mostly want the job details and a conversation with the people they would work with.',
            ],
            [
              'Trade show',
              'The booth needs one film that tells people walking past what the company does, looped with the sound off, and the same film opens your talk.',
              'The booth screen is needed for live product demos.',
            ],
          ]}
        />
        <h3>Is a brand film worth it for a small business?</h3>
        <p>
          Size matters less than how you sell and whether you have somewhere to play the film. A firm that sells on
          trust over a long sales cycle gets more from a brand film than a shop that needs sales this month. {studio}{' '}
          works with {BUYERS[1]}. {quote}. If that is most of the year&apos;s video budget and the goal is sales this
          quarter, spend it on a commercial first.
        </p>
      </GuideSection>

      <GuideSection id="how-it-is-made" eyebrow={`At ${studio}`} title={`How a brand film gets made at ${studio}, and what it costs`} alt>
        <p>
          {studio} makes a brand film in six stages: brief, brand world, script and boards, generation passes, edit,
          sound and grade, and delivery. You approve the brief and the quote, then the look, then the script with every
          shot drawn as a board. Nothing is generated before that. After generation you review the rough cut and the
          fine cut.
        </p>
        <ul>
          <li>
            The brief is one page: what the company stands for, who the film is for, where it will play, how long it
            can run and the one feeling the viewer should leave with. The template is on{' '}
            <Link href="/guides/video-production-brief">how to brief a video production company</Link>.
          </li>
          <li>
            The brand world fixes palette, light, texture, camera language and casting before the script, so the last
            shot matches the first. <a href={hundred.url}>{hundred.name}</a>, {hundred.role}, leads it. What goes in one
            is on <Link href="/guides/brand-world-building">brand world building</Link>.
          </li>
          <li>
            Every shot is boarded with framing, movement and length. Faces, hands and the product get the most
            generation passes, and takes that drift are thrown away.
          </li>
          <li>
            Your real logo, product label and on-screen text are set in the edit from your brand files, never drawn by
            the generator. Voiceover, licensed music, sound design and one grade finish the film.
          </li>
        </ul>
        <p>
          Each stage, with what you approve in it, is on{' '}
          <Link href="/how-we-make-an-ai-brand-film">how we make an AI brand film</Link>.
        </p>
        <p>
          {quote}. Running time and the number of scenes, recurring characters who must stay the same person, a product
          or real place reproduced exactly, the cutdowns, ratios and languages you need, and the review rounds move the
          number. The schedule is set with you at the brief. More on the budget is on{' '}
          <Link href="/guides/brand-film-cost">brand film cost</Link>.
        </p>
      </GuideSection>

      <GuideFit
        title={`Why companies hire ${studio} for a brand film`}
        hire={[
          'A marketing lead whose CEO has said “we need a brand film” and who has to turn that into a brief, a length and a place to play it.',
          'A founder who wants the origin of the company told in the decade and the place it happened, with generated characters playing the early team.',
          'A comms director with a rebrand, an anniversary or an all-hands on the calendar and a big screen to fill.',
          'A brand team entering a new market that needs one film for the launch page and cutdowns for paid social.',
          'A pharma, lab or medical company whose story is science no camera can film, with claims that go through review.',
        ]}
        get={[
          'A brief and a brand world you approve before anything is generated.',
          'A script and a board for every shot, with framing, movement and length.',
          'Faces, hands and your product given the most generation passes, and every take checked against its board.',
          'Your real logo and on-screen text set in the edit from your brand files, then voiceover, licensed music, sound design and one grade.',
          'The master, the cutdowns and the aspect ratios each channel needs, with captions.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-brand-film-agency', title: 'AI brand film production', note: `The service: what ${studio} makes, what breaks in a longer AI film and who owns the result.` },
          { href: '/how-we-make-an-ai-brand-film', title: 'How we make an AI brand film', note: 'The six stages from brief to final cut, and what you approve in each.' },
          { href: '/guides/video-production-brief', title: 'How to brief a video production company', note: 'The one page to send, with the lines an AI-made film adds.' },
          { href: '/guides/brand-world-building', title: 'Brand world building', note: 'How the look, the cast and the places are fixed before the script.' },
          { href: '/ai-corporate-video-production', title: 'AI corporate video production', note: 'About-us, mission, onboarding and all-hands films for staff, candidates and investors.' },
        ]}
      />

      <GuideCta
        title="Turn “we need a brand film” into a brief"
        body={`Send what the company stands for, who the film is for and where it will play. ${studio} comes back with a creative brief and a quote, and nothing is generated until you approve it.`}
      />
    </Guide>
  )
}
