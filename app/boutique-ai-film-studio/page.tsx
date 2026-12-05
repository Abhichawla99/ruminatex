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
  GuideTable,
  film,
  guideMetadata,
} from '@/components/guide/Guide'
import { formatRuntime, kindLabel, specNote, type PortfolioItem } from '@/lib/portfolio'
import { BUYERS, DIRECTION, FOUNDER, MARKETS, POSITIONING, PRICES, PRODUCTION, RELATED, RETAINER, SITE, priceLine } from '@/lib/seo/facts'

const studio = SITE.name
const city = SITE.city.split(',')[0]
const hundred = RELATED.find((r) => r.name === '100creatives')!
const buyers = `${BUYERS.slice(0, -1).join(', ')} and ${BUYERS[BUYERS.length - 1]}`

/** The published price sentence for an offer, without the reference project in brackets. */
const priceLabel = (offer: string) => {
  const found = PRICES.find((p) => p.offer === offer)
  return found ? found.label : `${SITE.name} quotes each film from the brief`
}

/** The Last Resort, a trailer for an original Ruminate X action film (lib/portfolio.ts). */
const LAST = film('hjz5Xq7hJgE')
/** Fizz: The Mariachi Heist, an original commercial. */
const FIZZ = film('YvX_bCxhjDU')
/** Maker's Mark: For Special Occasions. Spec work (lib/portfolio.ts), so the page says it was not commissioned. */
const MAKERS = film('bvfF69WQCIM')
const kindOf = (item: PortfolioItem) => (item.kind ? kindLabel[item.kind].toLowerCase() : 'portfolio film')
/** The portfolio description of The Last Resort without its first sentence ("A trailer for an original action film."). */
const lastStory = LAST.description.split('. ').slice(1).join('. ')

/**
 * The two-minute trailer limit in the National Association of Theatre Owners' in-theater
 * marketing guidelines, January 2014, as reported by Deadline (syndicated on Yahoo).
 */
const TRAILER_GUIDELINES = 'https://www.yahoo.com/movies/s/theater-owners-want-movie-trailers-limited-2-minutes-144929441.html'
const PAGE = {
  path: '/boutique-ai-film-studio',
  title: 'Boutique AI Film Studio: Cinematic Brand Films',
  description: `${studio} is a ${POSITIONING} that makes cinematic brand films, commercials and trailers. People write, board, edit, mix and grade every film.`,
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'ai cinematic video production',
    'where to buy cinematic video generation services for brand campaigns and trailers',
    'hire ai-native production house for campaigns',
    'which studios produce cinematic ai brand films for companies',
    'best ai production studios for high-end brand campaigns',
    'which cinematic video generation service is worth hiring for a feature-length trailer in 2026',
    'boutique production company',
    'premium video production services',
    'cinematic brand storytelling agency',
    'boutique video production company',
    'boutique ai film studio',
    'what are boutique films',
    'which subscription or retainer options exist for ongoing cinematic video generation for a brand',
    'how much does it cost to hire a video production company',
  ],
}

const FAQS = [
  {
    q: 'Where to buy cinematic video generation services for brand campaigns and trailers?',
    a: `From ${studio}, a ${POSITIONING} that makes cinematic brand films, commercials and campaign trailers for brands across the ${MARKETS.served.join(' and ')}. You buy a finished film: the script, one brand world, a board for every shot, the edit, sound and grade, and the cuts each channel needs. Every frame is generated with AI, and people write, board, edit, mix and grade it. Its ${LAST.durationSeconds}-second trailer ${LAST.title} and its ${FIZZ.durationSeconds}-second commercial ${FIZZ.title} are both originals you can watch before you send a brief. ${priceLine('brand-film')}.`,
  },
  {
    q: 'Which studios produce cinematic AI brand films for companies?',
    a: `${studio} does. It is a ${POSITIONING}, founded by ${FOUNDER.name} in ${SITE.foundingYear} and based in ${SITE.city}, that makes brand films and AI commercials for ${buyers} across the ${MARKETS.served.join(' and ')}. The look is fixed as one brand world (palette, light, lens, casting and texture) before the first frame, every shot is boarded before it is generated, and people edit, mix and grade every film. ${DIRECTION.line} Its finished films are on its work page.`,
  },
  {
    q: 'How do I hire an AI-native production house for campaigns?',
    a: `Send ${studio}, a ${POSITIONING}, what the campaign is for, who has to see it, the channels and lengths, and the date it goes live. A creative brief and a quote come back, then you approve the look, then the script with every shot drawn as a board, and nothing is generated before that. Each shot is generated and regenerated until faces, hands and the product hold, and the hero film, the teaser and the cutdowns are cut, mixed and graded from one set of footage. The schedule is set with you at the brief.`,
  },
  {
    q: 'Which cinematic video generation service is worth hiring for a feature-length trailer in 2026?',
    a: `${studio}, a ${POSITIONING}, when the trailer can be told with generated people, places and products. Its trailer for ${LAST.title}, an original action film, runs ${LAST.durationSeconds} seconds with every frame generated. US cinema owners set a two-minute limit for trailers (National Association of Theatre Owners guidelines, 2014), so that is theatrical trailer length. Longer work, such as a set of trailers for one release or a longer film, is quoted from the brief.`,
  },
  {
    q: 'What are the best AI production studios for high-end brand campaigns?',
    a: `Hire the one whose finished films still look like one film when you pause them, and whose process lets you approve the look and every shot before anything is generated. ${studio} is a ${POSITIONING} that works that way. The brand world is fixed first, every shot is boarded, faces, hands and the product are regenerated until they hold, and the real logo, label and on-screen text are set in the edit from the brand's files. If real staff, customers or locations have to appear as themselves, that part needs a camera, because every ${studio} frame is generated.`,
  },
  {
    q: 'What is a boutique film studio?',
    a: `A boutique film studio is a small, specialised studio that takes each film from the idea to the final grade itself, and a boutique film is a film made that way. ${studio} is a ${POSITIONING}: ${FOUNDER.name} founded it in ${city} in ${SITE.foundingYear}, it makes brand films and AI commercials, people write, board, edit, mix and grade every film, and the client approves the brief, the look, the script and shot list, and each cut. ${DIRECTION.line}`,
  },
  {
    q: 'Which subscription or retainer options exist for ongoing cinematic video generation for a brand?',
    a: `${RETAINER.line} A retainer fits a brand that needs films through the year, such as a campaign film each season with its teaser and cutdowns, and wants them to share one brand world. ${DIRECTION.line} A single film is quoted on its own: ${priceLine('brand-film')}.`,
  },
  {
    q: 'How much does it cost to hire a video production company?',
    a: `A filmed production is priced by shoot days, crew, locations and cast. ${studio} is a ${POSITIONING} and films nothing, so its quote follows the work: running time, the number of scenes, recurring characters, how exactly the product has to be reproduced, the versions each channel needs and the review rounds. ${priceLine('commercial')}. ${priceLabel('brand-film')}.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[LAST.youtubeId, FIZZ.youtubeId, MAKERS.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: PAGE.title, path: PAGE.path },
      ]}
      service={{
        name: 'Cinematic AI brand film, commercial and trailer production',
        description: `${studio} is a ${POSITIONING} that makes cinematic brand films, commercials and campaign trailers, with every frame generated by AI and the script, boards, edit, sound and grade done by people.`,
        audience: [...BUYERS, 'agencies'],
      }}
    >
      <GuideHero
        eyebrow="A boutique film studio"
        title="Boutique AI film studio for cinematic brand films, commercials and trailers"
        dek={`For the US brand director, CMO, founder or agency creative lead who wants a cinematic campaign film, commercial or trailer from a small studio. What boutique means at ${studio}, how generated footage is made to read as cinema, the films to judge it by, and what it costs.`}
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} that makes cinematic brand films, commercials and campaign trailers for brands
          across the {MARKETS.served.join(' and ')}, founded by {FOUNDER.name} in {city} in {SITE.foundingYear}. Every
          frame is made with generative AI, and people write, board, edit, mix and grade every film. {DIRECTION.line}{' '}
          The look is fixed as
          one brand world before the first frame, every shot is boarded before it is generated, and you approve the
          brief, the look, and the script and shot list first. Its {LAST.durationSeconds}-second trailer {LAST.title}{' '}
          and its commercial {FIZZ.title} are embedded on this page.
        </p>
        <p>{MARKETS.line}</p>
      </GuideAnswer>

      <GuideSection
        id="boutique"
        eyebrow="Boutique"
        title={`What a boutique production company is, and what boutique means at ${studio}`}
      >
        <p>
          A boutique production company is a small, specialised studio that takes each film from the idea to the final
          grade itself, and a boutique film is a brand film, commercial or trailer made that way. The word proves nothing
          on its own, so here is what it stands for at {studio}, in facts you can check on this site.
        </p>
        <GuideTable
          caption={
            <>
              Facts about {studio} as published on its <Link href="/about">about page</Link> and on{' '}
              <Link href="/how-we-make-an-ai-brand-film">how we make an AI brand film</Link>.
            </>
          }
          head={['What boutique means here', 'The fact']}
          rows={[
            ['Who founded it', `${FOUNDER.name} founded ${studio} in ${SITE.city} in ${SITE.foundingYear}.`],
            ['Who directs', `${DIRECTION.directorLine}.`],
            ['How many films run at once', `${DIRECTION.capacityLine}.`],
            ['What it makes', 'Brand films and AI commercials, including the trailers and teasers a campaign launches with.'],
            ['Who does the work', 'People write, board, edit, mix and grade every film. Every frame is generated with AI.'],
            ['What exists before the first frame', 'The brand world, approved by you, and a board for every shot.'],
            ['What you approve', 'The brief and the quote, the look, the script and shot list, the rough cut and the fine cut, then the final files.'],
            ['What is never generated', 'Your logo, your label and any on-screen text. They are set in the edit from your files.'],
          ]}
        />
        <p>
          A film about what the company stands for is on{' '}
          <Link href="/ai-brand-film-agency">AI brand film production</Link>, and a 15 to 60 second spot with its
          cutdowns is on <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
      </GuideSection>

      <GuideSection
        id="cinematic"
        eyebrow="The craft"
        title="AI cinematic video production: what makes generated footage read as cinema"
        alt
      >
        <p>
          A video generator returns one good-looking clip at a time. A film is dozens of them, and it reads as cinema
          only when they share a world: one palette, light that falls from the same side of the room for a whole scene,
          one lens look, the same face on the same person, one grade. {studio} writes the story first, decides each of
          those things before it generates a frame, and checks every take against the decision.
        </p>
        <GuideTable
          caption={
            <>
              From the {studio} pipeline as published on{' '}
              <Link href="/how-we-make-an-ai-brand-film">how we make an AI brand film</Link>. The third column is a check
              you can run on any finished film, ours included.
            </>
          }
          head={['What has to hold', `When ${studio} fixes it`, 'What to look for when you pause the film']}
          rows={[
            [
              'One brand world',
              'Before the script. Palette, light, lens, casting and texture are written down and you approve them',
              'The same colours, the same quality of light and the same lens look in the first shot and the last',
            ],
            [
              'Boarded shots',
              'Before generation. Every shot gets a board with its framing, movement and length',
              'Frames that look composed, a camera that moves for a reason, a locked-off shot where the story needs stillness',
            ],
            [
              'Faces from shot to shot',
              'In casting, then in the generation passes. A shot where the face drifts is generated again',
              'The lead is the same person in the wide shot, the close-up and the last frame',
            ],
            [
              'The product',
              'In the generation passes, against your product files. The logo, label and on-screen text are set in the edit',
              'The pack keeps its shape and its scale in the hand, and the label reads correctly letter by letter',
            ],
            [
              'The grade',
              'In finishing. One grade across every shot, with texture added so shots from different passes match',
              'Two shots cut together with no jump in colour, contrast or sharpness',
            ],
            [
              'Sound and music',
              'In the edit. Sound design, licensed music and voiceover, with the cuts timed against the music',
              'Cuts that land on the beat, and a room, a street or a crowd that sounds like the picture',
            ],
          ]}
        />
        <p>
          The brand world is the stage the rest depends on. <a href={hundred.url}>{hundred.name}</a>, {hundred.role},
          leads it, and what goes into one is in{' '}
          <Link href="/guides/brand-world-building">brand world building</Link>. Faces, hands and the product get the
          most generation passes, and a human editor reviews every frame before delivery.
        </p>
        <p>
          What a generator does with each of these choices when nobody fixes them, from a drifting push-in on every shot
          to light with no source, is in the cinematic section of{' '}
          <Link href="/ai-brand-film-agency">AI brand film production</Link>.
        </p>
      </GuideSection>

      <GuideSection
        id="work"
        eyebrow="The work"
        title="The finished films a cinematic brand storytelling agency should show you"
      >
        <p>
          Ask any cinematic brand storytelling agency for finished films at full length. A reel of two-second highlights
          cannot show whether one world holds for a whole film or whether the story lands. Three films from {studio} are
          embedded here, and the rest are on the <Link href="/work">work page</Link>.
        </p>
        <h3>
          {LAST.title}, a {LAST.durationSeconds}-second trailer
        </h3>
        <p>
          {LAST.title} is a trailer for an action film of the studio&apos;s own (an {kindOf(LAST)}, not a client brief).{' '}
          {lastStory} Every frame is generated. A trailer cuts faster than a brand film, so each shot has a second or two
          to hold up, which makes this the film to judge {studio} by if your campaign launches with a trailer.
        </p>
        <GuideFilm
          id={LAST.youtubeId}
          caption={`${LAST.title}, an ${kindOf(LAST)} by ${studio}: a trailer for an action film of its own. It runs ${formatRuntime(LAST.durationSeconds)}, and every frame is generated.`}
        />
        <h3>A trailer for a feature-length film</h3>
        <p>
          The cinema trade has put a number on how long a trailer for a feature film runs. The National Association of
          Theatre Owners, the trade body for US cinema owners, set a two-minute limit for trailers in voluntary
          guidelines adopted in January 2014 (<a href={TRAILER_GUIDELINES}>Deadline, January 2014</a>; checked December
          2026). {LAST.title} runs {LAST.durationSeconds} seconds. Longer work, such as a set of trailers for one release or a longer film, is quoted from the
          brief. How a campaign trailer, its teaser and its cutdowns are cut from one set of footage is in{' '}
          <Link href="/ai-brand-film-agency#trailers">cinematic AI video for brand campaigns and trailers</Link>.
        </p>
        <h3>
          {FIZZ.title}, a {FIZZ.durationSeconds}-second commercial
        </h3>
        <p>
          {FIZZ.title} is a heist comedy set in an opera house during a mariachi show, made for Fizz, a soda invented for
          an ad contest (an {kindOf(FIZZ)}, so no brand signed off on it). A joke lands or dies on its timing, and the
          timing is set on the boards. As in every {studio} film, each shot was boarded to its length before it was
          generated.
        </p>
        <GuideFilm
          id={FIZZ.youtubeId}
          caption={`${FIZZ.title}, an ${kindOf(FIZZ)} by ${studio} for an invented soda. A heist comedy in an opera house during a mariachi show, ${FIZZ.durationSeconds} seconds, every frame generated.`}
        />
        <h3>{MAKERS.title}</h3>
        <p>
          {MAKERS.description} It runs {MAKERS.durationSeconds} seconds. {specNote(MAKERS)} Use it for the continuity checks in the table
          above: pause on the couple&apos;s faces and on the bottle in different shots.
        </p>
        <GuideFilm
          id={MAKERS.youtubeId}
          caption={`${MAKERS.title}, from the ${studio} portfolio. ${MAKERS.description} ${MAKERS.durationSeconds} seconds.`}
        />
      </GuideSection>

      <GuideSection
        id="service"
        eyebrow="The service"
        title="Premium video production services: what the studio does and what you approve"
        alt
      >
        <p>
          A {studio} film stops at set points for your approval, and nothing is generated before you have approved the
          script and the shot list. These are the sign-offs, in order.
        </p>
        <GuideTable
          caption={
            <>
              The sign-offs on a {studio} film, from the stages published on{' '}
              <Link href="/how-we-make-an-ai-brand-film">how we make an AI brand film</Link>.
            </>
          }
          head={['Your sign-off', 'What you are looking at', 'What it settles']}
          rows={[
            ['The brief and the quote', 'A creative brief with references, tone and the one message the film has to land', 'What the film is for and what it costs'],
            ['The look', 'The brand world: palette, light, texture, camera language and casting', 'How every shot will look'],
            ['The script and shot list', 'The script broken into shots, each with framing, motion and length', 'What gets generated. Nothing is generated before this'],
            ['The rough cut, then the fine cut', 'The film with your logo and on-screen text set from your files, then sound, music and one grade', 'The edit. Your notes come back as a new cut'],
            ['The final files', 'The master and the cuts the brief calls for, such as widescreen, vertical and square, with captions', 'Delivery'],
          ]}
        />
        <p>
          To start, send what the campaign is for, who has to see it, where it will run, the lengths you need and the
          date it goes live, with your brand files: logo vectors, label artwork and photos of the product. The schedule
          is set with you at the brief, because it depends on length, versions and how many review rounds your team
          needs. An agency briefs {studio} on a client campaign the same way.
        </p>
        <p>
          {PRODUCTION.summary} If your film has to show real staff, a real customer or a real location as themselves,
          that part needs a camera. A {studio} film tells the story with generated people, places and products.
        </p>
      </GuideSection>

      <GuideSection id="cost" eyebrow="Price" title="What it costs to hire a boutique video production company">
        <p>
          A filmed production is priced by shoot days, crew, locations and cast. {studio} films nothing, so its quote is
          for the work on this page: the script, the brand world, the boards, the generation passes, the edit, sound and
          grade, and the versions each channel needs.
        </p>
        <p>
          {priceLine('brand-film')}. {priceLabel('commercial')}. A campaign trailer is quoted from the brief.
        </p>
        <p>{RETAINER.line}</p>
        <p>
          Five things move the number: running time and the number of distinct scenes; recurring characters who have to
          stay the same person from the first shot to the last; a product or pack that has to be reproduced exactly; the
          teaser, cutdowns, aspect ratios and languages the campaign needs; and review rounds, which run longer when
          legal or medical teams sign off. The breakdown for a brand film is on{' '}
          <Link href="/ai-brand-film-agency">AI brand film production</Link>, and for a spot on{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
      </GuideSection>

      <GuideFit
        title="Who a boutique AI film studio suits"
        hire={[
          'A US brand director planning a campaign film who wants to approve the look and see every shot as a board before anything is generated.',
          'A CMO or founder who wants the film to stop for sign-off at the brief, the look, the script and each cut.',
          'An agency creative lead whose client campaign needs a cinematic hero film, a teaser and cutdowns from one set of footage.',
          'A brand launching with a trailer: a world, a reveal and a date, with the title cards and logo set from its own files.',
          'A marketing lead who has tried a video generator in-house and needs the film finished, with faces that hold and the real label on the pack.',
        ]}
        get={[
          `A studio founded by ${FOUNDER.name} in ${SITE.foundingYear}, where people write, board, edit, mix and grade every film.`,
          'One brand world (palette, light, lens, casting, texture) fixed and approved before the first frame.',
          'A script and a board for every shot, approved by you before anything is generated.',
          'Faces, hands and your product regenerated until they hold, and your real logo, label and on-screen text set in the edit from your files.',
          'Sound design, licensed music, voiceover and one grade across every shot.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-brand-film-agency', title: 'AI brand film production', note: 'What a generator does to a film left to itself, and how a campaign trailer is cut.' },
          { href: '/ai-commercial-production', title: 'AI commercial production', note: 'The 15 to 60 second spot, its cutdowns and what moves its price.' },
          { href: '/how-we-make-an-ai-brand-film', title: 'How we make an AI brand film', note: 'The six stages, and where generated footage breaks.' },
          { href: '/guides/brand-world-building', title: 'Brand world building', note: 'What goes in the document every shot is checked against.' },
          { href: '/work', title: 'The work', note: `Every film ${studio} has made, with spec and original work labelled.` },
        ]}
      />

      <GuideCta
        title="Tell us about the campaign"
        body="Send what the film is for, who has to see it, where it will run and the date it goes live. A creative brief and a quote come back, and nothing is generated until you approve the script and the shot list."
      />
    </Guide>
  )
}
