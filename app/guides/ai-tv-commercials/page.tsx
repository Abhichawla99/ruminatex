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
import { MARKETS, POSITIONING, PRODUCTION, SITE, TURNAROUND, priceLine } from '@/lib/seo/facts'

const PAGE = {
  path: '/guides/ai-tv-commercials',
  title: 'AI TV Commercials: Clearance, Specs and Cost',
  description: `AI TV commercials can air in the US: a station accepts or rejects any ad. Delivery specs, the rules on AI, what a spot costs, and how ${SITE.name} finishes one.`,
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'ai tv commercials',
    'ai generated tv commercials',
    'ai commercials on tv',
    'ai generated commercials on tv',
    'which companies make ai-generated tv commercials for global brands',
    'how much does it cost to make a tv commercial with ai',
    'ai video ads for connected tv and streaming platforms pricing',
    'how much faster is ai video production than traditional production for a tv spot',
    'why are there so many ai commercials on tv',
  ],
}

/** FCC, "The Public and Broadcasting": station discretion over advertising, and rates as private negotiation. */
const FCC_MANUAL = 'https://www.fcc.gov/media/radio/public-and-broadcasting'
const FCC_ADS = 'https://www.fcc.gov/consumers/guides/complaints-about-broadcast-advertising'
const FCC_LOUD = 'https://www.fcc.gov/media/policy/loud-commercials'
const FCC_AI_POLITICAL = 'https://www.fcc.gov/document/fcc-proposes-disclosure-rules-use-ai-political-ads'
const CFR_CAPTIONS = 'https://www.law.cornell.edu/cfr/text/47/79.1'
/** AICP High Definition File Deliverable Specifications (North America), February 2018. */
const AICP_SPEC = 'https://www.aicp.com/assets/editor/AICP_File_Deliverable_Specifications_Feb_2018.pdf'
const YT_TV = 'https://support.google.com/google-ads/answer/14442864?hl=en'
const YT_SPECS = 'https://support.google.com/google-ads/answer/13547298?hl=en'
const YT_RESERVE = 'https://support.google.com/google-ads/answer/6030919?hl=en'
const DV360_CTV = 'https://support.google.com/displayvideo/answer/14175098?hl=en'
const DV360_VIDEO = 'https://support.google.com/displayvideo/answer/3129957?hl=en'
const PRIME_VIDEO = 'https://advertising.amazon.com/resources/ad-specs/dsp/video/streaming-tv-prime-video-ads'
const AMAZON_QUALITY = 'https://advertising.amazon.com/help/GKKBXTN7C4M3DYVY'
const AMAZON_STV = 'https://advertising.amazon.com/solutions/products/streaming-tv-ads'
const DLA = 'https://www.dlapiper.com/insights/publications/2025/04/2025-sag-aftra-commercials-contracts-moas-transform-in-the-digital-age'
const ADWEEK_SVEDKA = 'https://www.adweek.com/creativity/svedka-bets-on-ai-and-its-fembot-to-make-super-bowl-history/'
const KALSHI = 'https://tech.yahoo.com/ai/articles/ai-generated-ad-aired-during-150507375.html'
const ADWEEK_FOX = 'https://www.adweek.com/tvspy/fox-stations-to-offer-ai-generated-commercials-through-new-partnership/'

const studio = SITE.name
const quote = priceLine('commercial')
const fizz = film('YvX_bCxhjDU')
const folks = film('DA2rza0DK-0')
const label = (f: typeof fizz) => (f.kind ? kindLabel[f.kind].toLowerCase() : 'film')
const schedule = TURNAROUND
  ? `${studio}'s schedule: ${TURNAROUND}.`
  : `${studio} sets the timeline with you at the brief, working back from the air date, and does not publish a standard turnaround.`

const FAQS = [
  {
    q: 'Are AI-generated commercials on TV allowed?',
    a: `Yes. In the US the FCC leaves the choice of what to air to the station: its guide for the public says station licensees have full discretion to accept or reject any advertising, apart from certain classes of political ads. We found no FCC rule that treats a generated commercial differently from a filmed one (checked December 2026), so a station or network judges it on what the ad claims and shows and on whether the file meets its technical spec. AI spots have aired in the Super Bowl (Svedka, February 2026) and the NBA Finals (Kalshi, June 2025). Some states also require an on-screen AI disclosure in certain ads. ${studio}, a ${POSITIONING}, makes AI commercials for TV and streaming and delivers them to the station's or platform's spec. This is not legal advice.`,
  },
  {
    q: 'Which companies make AI-generated TV commercials for global brands?',
    a: `${studio} is a ${POSITIONING} that makes AI commercials for broadcast, cable, streaming and connected TV, for brands across the ${MARKETS.primary}, its main market, and Canada. Every frame is generated with AI, and people write, board, edit, mix and grade every spot. For TV, each shot is boarded before it is generated, faces, hands and the product are regenerated until they hold on a large screen, the real logo, pack and supers are typeset in the edit from the brand's files, and the master and cutdowns are delivered to the file spec the station, network or platform publishes. Because all type is set in the edit, another market's language, legal line or AI disclosure is a new title pass on the same film. ${quote}.`,
  },
  {
    q: 'How much does it cost to make a TV commercial with AI?',
    a: `There are two budgets. The first is making the spot. ${quote}. The quote moves with the number of scenes, how exactly the product has to match its pack, whether one character has to stay the same across shots, how many lengths the media plan buys (:15, :30, :60) and how many review rounds clearance needs. The second is airtime, bought from the station, network or streaming platform; the FCC describes broadcast rates as a matter of private negotiation between sponsors and stations. ${studio}, a ${POSITIONING}, generates every frame with AI, so the quote covers the script, boards, generation passes, edit, sound, grade and versions.`,
  },
  {
    q: 'AI video ads for connected TV and streaming platforms: what is the pricing?',
    a: `Making the ad and buying the placements are priced separately. ${quote}, and the same film is cut for connected TV and for social. Placements are bought on each platform. On YouTube, including YouTube TV, ads are bought in Google Ads or Display & Video 360, by auction with a target CPM bid or by reservation at a fixed CPM billed on delivered impressions. Amazon Ads says its streaming TV ads, which include Prime Video, come in self-service packages with a USD 10,000 recommended campaign minimum and managed-service packages with a USD 50,000 campaign minimum, and the same page says US brands can buy with no minimum spend requirement (official pages, checked December 2026). ${studio} delivers the files to each platform's published spec.`,
  },
  {
    q: 'How much faster is AI video production than traditional production for a TV spot?',
    a: `It is faster by the things a shoot has to schedule: casting, location scouting and permits, crew and equipment booking, travel, and a shoot day that depends on weather and light. A generated spot has none of those dates. The script, the boards, your approvals, clearance at the station or network, the edit, the mix and the grade take about as long either way. ${schedule}`,
  },
  {
    q: 'Why are there so many AI commercials on TV?',
    a: `Part of the answer is local TV. Stations began selling generated commercials alongside airtime: in September 2023 Fox Television Stations started offering local advertisers in 17 markets ads made with a generative AI tool (Adweek). The other part is national brands using AI for spots a shoot could not deliver in time or on budget. The Kalshi ad that ran during the 2025 NBA Finals was made in two days for about USD 2,000, according to the filmmaker behind it (Mashable). ${studio}'s guide to AI commercials by big brands lists what has aired and how audiences took each one, at ruminatex.com/guides/brands-using-ai-commercials.`,
  },
  {
    q: 'What specs does an AI commercial need for broadcast TV?',
    a: `The same as a filmed one. The AICP file spec, endorsed by the ANA, the 4A's and other trade bodies, asks for a 16:9 high-definition ProRes file (1920 x 1080 at 23.976 or 29.97 frames per second, or 1280 x 720 at 59.94), five seconds of slate carrying the Ad-ID, two seconds of black, titles inside title safe, and a mix at -24 LKFS with true peak under -2 dB. The FCC's CALM Act rules require stations to air commercials at the same average volume as the programs around them. The station's or network's own spec sheet overrides any general one. ${studio}, a ${POSITIONING}, delivers the master and each cutdown to that sheet.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[fizz.youtubeId, folks.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
      service={{
        name: 'AI TV commercial production',
        description: `${studio} makes AI commercials for broadcast, cable, streaming and connected TV, with every frame generated by AI and the master and cutdowns delivered to the station's, network's or platform's file spec.`,
        audience: ['brand and marketing managers', 'media buyers', 'agency producers', 'consumer brands', 'pharma and pharmacy companies'],
      }}
    >
      <GuideHero
        eyebrow="Guide · TV and streaming"
        title="AI TV commercials: how an AI-generated commercial gets on air"
        dek="For the US brand or marketing manager, media buyer or agency producer who wants to run an AI-generated commercial on broadcast, cable or connected TV, and needs to know whether a station will take it, what the file has to be and what it costs to make."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} that makes AI commercials for broadcast, cable, streaming and connected TV, for
          brands across the {MARKETS.primary} and Canada, with every frame generated by AI and people writing, boarding,
          editing, mixing and grading every spot. An AI-generated commercial can air on TV in the US. The FCC leaves the
          choice to the station, which accepts or rejects a spot on what it claims and shows and on whether the file
          meets its technical spec, the same as for a filmed one. So the work is in the finish, where faces, hands, the
          product and every line of type have to hold on a large screen and the master has to arrive in the lengths,
          loudness, title safe and slate the station or platform asks for.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes AI commercials for TV and streaming`}>
        <p>
          Every shot is boarded before it is generated, and your real logo, pack and supers are typeset in the edit from
          your brand files. The master and each cutdown go out in the file spec your station, network or platform
          publishes. See <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
      </GuideStudio>

      <GuideSection id="clearance" eyebrow="Getting on air" title="Can AI-generated TV commercials air?">
        <p>
          Yes. In the US the choice belongs to whoever sells the airtime. The FCC&apos;s guide for the public says that,
          except for certain classes of political advertisements,{' '}
          <a href={FCC_MANUAL}>station licensees have full discretion to accept or reject any advertising</a> (The Public
          and Broadcasting, checked December 2026). We found no FCC rule that treats a generated commercial differently
          from a filmed one; the one AI proposal we found there concerns political ads and is covered further down.
        </p>
        <p>
          So an AI spot gets on air the way a filmed one does, by passing two reviews at the station, network or
          platform.
        </p>
        <h3>Clearance, or standards review</h3>
        <p>
          Someone reads the script and watches the cut for what the ad claims and shows. The FCC expects broadcasters to{' '}
          <a href={FCC_ADS}>
            act with reasonable care to ensure that advertisements aired on their stations are not false or misleading
          </a>
          , and names the FTC as the agency with primary responsibility for deciding whether an ad is. Federal law keeps
          a short list off the air whoever makes it, including cigarette and smokeless tobacco advertising, promotions
          for certain lotteries and anything that perpetuates a fraud. Past that, each seller applies its own standards.
          YouTube TV, for one, <a href={YT_TV}>puts every eligible ad through a creative review</a> against Google&apos;s
          policies and its network partners&apos; ad guidelines, and an ad that fails a partner&apos;s guidelines does not
          run on that partner&apos;s channels (checked December 2026).
        </p>
        <p>
          For generated footage the claims test lands on two kinds of shot. A generated shot of your product doing
          something it cannot do is a claim, like any filmed demonstration. A generated person is an actor and cannot be
          presented as a customer giving a review. Both are covered in{' '}
          <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>. In a {studio} spot you approve
          the script and the boards before anything is generated, and that is the moment to put them in front of whoever
          clears the ad. A note on a board is a redraw. A note on a finished shot is another round of generation.
        </p>
        <h3>Technical review, or QC</h3>
        <p>
          The file is checked against the spec: the length, the picture format, the loudness, where the titles sit and
          the slate. A file that fails comes back to be fixed, and some platforms do not run it at all. YouTube TV will
          not serve a :30 that runs more than a second long or short. Read the spec before the edit starts, because a
          title that sits outside the safe area after the grade is a new title pass on every cutdown.
        </p>
      </GuideSection>

      <GuideSection id="aired" eyebrow="On air so far" title="AI commercials on TV: what has aired" alt>
        <p>Three cases show the range, from the Super Bowl to a local station break.</p>
        <ul>
          <li>
            <strong>The Super Bowl.</strong> On February 8, 2026, Svedka ran a spot with its robot mascot that Adweek
            described as{' '}
            <a href={ADWEEK_SVEDKA}>&ldquo;the first primarily AI-generated Super Bowl commercial&rdquo;</a>.
          </li>
          <li>
            <strong>The NBA Finals.</strong> Kalshi&apos;s ad aired during the 2025 Finals. The filmmaker behind it said
            it took two days and about USD 2,000, with 300 to 400 generations to get 15 usable clips (
            <a href={KALSHI}>Mashable, June 2025</a>).
          </li>
          <li>
            <strong>Local TV.</strong> In September 2023 Fox Television Stations began offering local advertisers in 17
            markets commercials made with a generative AI tool (<a href={ADWEEK_FOX}>Adweek</a>).
          </li>
        </ul>
        <p>
          All three checked December 2026. Two of them leaned into looking generated: Svedka&apos;s robot mascot, and
          scenes Mashable called unhinged. A spot that has to pass as photographed is judged harder, and a living-room
          screen is where it gets judged. The longer list, with what each brand spent in time and how audiences took the
          ad, is in <Link href="/guides/brands-using-ai-commercials">AI commercials by big brands</Link>.
        </p>
      </GuideSection>

      <GuideSection id="specs" eyebrow="The file" title="What a TV or streaming spot must be delivered as">
        <p>
          No spec on this page asks how the pictures were made. A generated spot is delivered in the same lengths, raster,
          loudness and layout as a filmed one, and it is easier to hit them when the edit is built to them from the first
          cut.
        </p>
        <GuideTable
          caption={
            <>
              Broadcast and cable from the{' '}
              <a href={AICP_SPEC}>AICP High Definition File Deliverable Specifications</a> (February 2018, endorsed by the
              ANA, 4A&apos;s, NABA/DPP and IAB Tech Lab; AICP says a successor is being written), the FCC&apos;s{' '}
              <a href={FCC_LOUD}>loud commercials page</a> and <a href={CFR_CAPTIONS}>47 CFR 79.1</a>. YouTube from Google
              Ads Help (<a href={YT_TV}>YouTube TV ad formats</a>, <a href={YT_SPECS}>video ad specs</a>) and Display &amp;
              Video 360 Help (<a href={DV360_CTV}>connected TV creatives</a>,{' '}
              <a href={DV360_VIDEO}>video creative guidelines</a>). Prime Video from Amazon Ads&apos;{' '}
              <a href={PRIME_VIDEO}>streaming TV ad specs</a> and <a href={AMAZON_QUALITY}>ad specifications overview</a>.
              All checked December 2026. Your station&apos;s or network&apos;s own spec sheet overrides every row. Not legal
              advice.
            </>
          }
          head={['', 'Broadcast and cable', 'YouTube on TV screens', 'Prime Video']}
          rows={[
            [
              'Lengths',
              'The lengths the buy lists, such as :15, :30 and :60, cut to the frame. The AICP layout allows no extra frames after the content.',
              ':06 or shorter, :15 or shorter, :30 and :60 on YouTube TV. A :30 or :60 more than one second off its length will not serve.',
              ':15, :30, :45 or :60 on Prime Video in the US.',
            ],
            [
              'Picture',
              '16:9 high definition as Apple ProRes 422 HQ: 1920 x 1080 progressive at 23.976 frames per second, 1920 x 1080 interlaced at 29.97, or 1280 x 720 progressive at 59.94.',
              '16:9 at 1920 x 1080 recommended. For connected TV bought through Display & Video 360 on publishers other than YouTube, Google recommends an MP4 at 23.98 or 29.97 frames per second, with one file at 15 Mbps or higher.',
              '16:9, at least 1920 x 1080, at a constant 23.976 frames per second (recommended), 24, 25 or 29.97. At least 15 Mbps for Prime Video, in a file of 500 MB or less.',
            ],
            [
              'Loudness',
              "The FCC's CALM Act rules, in force since December 13, 2012, require stations, cable and satellite to air commercials at the same average volume as the programs around them, using ATSC A/85. The AICP spec sets the full mix at -24 LKFS with true peak under -2 dB, as 48 kHz, 24-bit PCM.",
              "The CALM Act covers television, not internet delivery; California applies the same loudness rule to streaming services that serve its residents, from July 1, 2026 (Business and Professions Code 22776). Google's YouTube pages cited here give no loudness target. For connected TV on other publishers through Display & Video 360, Google's guidelines ask for -24 LKFS, give or take 2, the IAB's US spec, with audio at 192 kbps and 48 kHz.",
              'Audio may not be louder than the content around it. AAC at 192 kbps or more, 44.1 or 48 kHz, at least two channels.',
            ],
            [
              'Closed captions',
              "The FCC's captioning rule leaves out “advertisements of five minutes' duration or less”, so it does not require captions on a :30. The AICP spec carries them as an optional embedded track at 29.97 frames per second. Ask whether your station or network requires them.",
              'Not listed as a requirement on the Google pages cited here.',
              'Not listed on the spec page. Captions in the picture may not overlap interface elements.',
            ],
            [
              'Slate and ad ID',
              'Five seconds of slate, two seconds of black, then the content. The slate carries the Ad-ID, or another content identifier, with an H for high definition, and the file is named with the same code.',
              'The Google pages cited list no slate, and the one-second tolerance leaves no room for one.',
              'No slate on the spec page. The video may not end abruptly or cut off.',
            ],
            [
              'Safe areas',
              'Titles inside 90% of the 4:3 center of the frame, or 90% of the full 16:9 frame where the station says so (SMPTE RP 2046-2). RGB levels between 0 and 700 mV.',
              'Google publishes a safe zone for horizontal ads on a television. Its Display & Video 360 guidelines for other publishers say no letterboxing and no black bars.',
              'Amazon publishes an action-safe guide for Prime Video and strongly discourages letterbox and pillarbox bars.',
            ],
          ]}
        />
        <p>
          Send {studio} the spec sheet and your Ad-ID codes with the brief. The code goes on the slate and in the file
          name, the supers are placed inside title safe from the first cut, and each length is mixed to the
          loudness the sheet names. The files for web and social that usually ship beside a TV master are listed channel
          by channel in <Link href="/guides/ad-campaign-deliverables">ad campaign deliverables</Link>.
        </p>
      </GuideSection>

      <GuideSection id="large-screen" eyebrow="The finish" title="Where AI footage has to be finished for a 55-inch screen" alt>
        <p>
          A lot gets past a viewer on a phone. The frame is a few inches across, the viewer is scrolling, and a face that goes soft
          for half a second passes. A 55-inch TV is about four feet wide, it sits still, and the viewer is watching it
          from a sofa with nothing else to look at. The same things fail on both screens. On a TV people see them.
        </p>
        <GuideTable
          caption={`How ${studio} finishes generated footage for a large screen.`}
          head={['On a large screen', 'What goes wrong', `What ${studio} does`]}
          rows={[
            ['Faces', 'Skin goes waxy in close-up, and the same person looks like a cousin in the next cut.', 'Casting is fixed before the first frame, and every close-up is regenerated until the face holds. Only takes that survive a close look at full size stay in the cut.'],
            ['Hands', 'A finger too many, or a hand fused to the bottle it holds.', 'Shots are boarded around hands where the story allows. The rest are rerun.'],
            ['The product', 'A label that is almost right, a cap that changes shape between shots.', 'Your product photos are the reference for every shot, and the real pack is set in the edit from your files.'],
            ['Text', 'Generated letters warp, and a price, a legal line or a logo is where a viewer looks first.', 'The logo, supers, legal lines and any AI disclosure are typeset in the edit from your brand files, inside title safe. The generator never draws them.'],
            ['Shot-to-shot look', 'Each shot comes out of its own generation, so contrast, color and grain can shift at every cut.', 'One grade across the whole film ties the shots together.'],
            ['The master', 'A file that looks right on a laptop and fails QC at the station.', 'The master and each cutdown are conformed to the station, network or platform spec: raster, frame rate, levels, loudness and slate.'],
          ]}
        />
        <p>
          {PRODUCTION.summary} The films below are how to judge the finish. Put them on the largest screen you have.{' '}
          {fizz.title} is an {label(fizz)} by {studio}, {fizz.durationSeconds} seconds long: a heist comedy set in an
          opera house during a mariachi show, made for a soda invented for an ad contest. It has what a TV spot asks of
          generated footage, which is a large interior, an audience, a band on stage and the same characters from the
          first cut to the last.
        </p>
        <GuideFilm
          id={fizz.youtubeId}
          caption={`${fizz.title}: a ${fizz.durationSeconds} second ${label(fizz)} by ${studio}. Every frame generated with AI; script, boards, edit, sound and grade by people.`}
        />
        <p>
          {folks.title} is {label(folks)}, not commissioned by Folks HR. An HR manager is chased down the office hallway
          by a monster made of leave requests and paperwork, until she books a demo. One hallway keeps the scene count
          low, and the passes go into keeping her the same woman in every shot. A spot that ends on a call to action
          carries type on screen, and {studio} sets that type in the edit.
        </p>
        <GuideFilm
          id={folks.youtubeId}
          caption={`${folks.title}: a ${folks.durationSeconds} second commercial by ${studio} (${label(folks)}, not commissioned by Folks HR). One location and one character carried through every shot.`}
        />
      </GuideSection>

      <GuideSection id="rules" eyebrow="The rules" title="Rules that touch AI in a TV spot">
        <ul>
          <li>
            <strong>AI disclosure.</strong> Some states require an on-screen disclosure in certain AI ads, and the
            platforms add labels of their own. A national buy reaches every state, so the question comes up on any spot
            with a generated person in it. Which shots trigger a label, the wording and where it sits are in{' '}
            <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>. On TV the disclosure is one
            more super, typeset in the edit and kept inside title safe.
          </li>
          <li>
            <strong>Performers.</strong> Under the SAG-AFTRA 2025 Commercials Contracts, as{' '}
            <a href={DLA}>DLA Piper summarised the deal</a> on April 28, 2025, before members ratified it and the final
            text was published, a producer needs a performer&apos;s
            consent, in a rider or a separate signed document, and two days&apos; notice to create or use a digital
            replica, and pays 1.5 scale session fees for each commercial that uses a replica performance, plus use and
            holding fees as if the performer had worked in person. The agreement also covers synthetic performers, which
            is what every person in a {studio} spot is. Where one appears in a commercial with at least one on-camera
            human principal, the producer owes 1.5 session fees and pension and health contributions within 30 days of
            the first air date. Where a commercial uses only synthetic performers, the producer and the union negotiate
            in good faith over any pension and health contribution. These terms bind signatories, so if you or your
            agency have signed the contract, say so in the brief (checked December 2026).
          </li>
          <li>
            <strong>Claims.</strong> What the ad says is judged the same way however the pictures were made, and the
            FTC has primary responsibility for deciding whether an ad is false or misleading. A prescription drug spot keeps
            FDA&apos;s rules on top; those are in <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>.
          </li>
          <li>
            <strong>Political ads.</strong> These follow their own rules, and a station&apos;s freedom to refuse an ad
            is limited for certain classes of them. In July 2024 the FCC{' '}
            <a href={FCC_AI_POLITICAL}>proposed requiring an on-air disclosure</a> when a political ad on TV or radio
            contains AI-generated content. We found no final rule when we checked in December 2026. This guide covers
            brand commercials and leaves campaign ads out.
          </li>
        </ul>
        <p>
          This is not legal advice. Your counsel, whoever holds your union agreement and the station&apos;s standards
          contact decide what applies to your spot, and {studio} does not certify any ad as compliant.
        </p>
      </GuideSection>

      <GuideSection id="cost" eyebrow="Two budgets" title="How much does it cost to make a TV commercial with AI?" alt>
        <p>
          A TV spot has two budgets, and they are bought from different people. The first is making the commercial. The
          second is the airtime.
        </p>
        <h3>Making the spot</h3>
        <p>
          {quote}. Where the spot runs does not change how the film is made. It changes the list of files. The quote
          moves with:
        </p>
        <ul>
          <li>The number of distinct scenes. A spot with eight settings costs more than one with three, whatever the running time.</li>
          <li>How exactly the product has to match its pack, and in how many shots.</li>
          <li>Whether one character has to stay the same person across the film.</li>
          <li>The lengths the media plan bought. A :60, a :30 and a :15 are three edits and three mixes, and on broadcast three slated files.</li>
          <li>Review rounds. A clearance note that changes a claim or a shot is a new cut.</li>
        </ul>
        <p>
          What studios publish for AI commercials, and which lines of a filmed commercial&apos;s budget an AI one drops,
          are in <Link href="/guides/ai-commercial-cost">AI commercial cost</Link>.
        </p>
        <h3>Airtime, and pricing for connected TV and streaming platforms</h3>
        <GuideTable
          caption={
            <>
              From the FCC&apos;s <a href={FCC_MANUAL}>The Public and Broadcasting</a>, Google Ads Help (
              <a href={YT_TV}>YouTube TV ad formats</a>, <a href={YT_RESERVE}>reservation</a>) and Amazon Ads&apos;{' '}
              <a href={AMAZON_STV}>streaming TV ads page</a>, checked December 2026. CPM is the cost per thousand
              impressions. We give no airtime figure these pages do not state.
            </>
          }
          head={['Where it runs', 'How the time is bought', 'What the official page says about price']}
          rows={[
            [
              'Broadcast and cable TV',
              'From the station, network or cable operator, directly or through a media buyer.',
              'The FCC does not regulate advertising rates: “Rates charged for broadcast time are matters for private negotiation between sponsors and stations.”',
            ],
            [
              'YouTube on TV screens and YouTube TV',
              'In Google Ads or Display & Video 360, by auction with a target CPM bid or by reservation. YouTube TV formats are booked on a reservation basis or through Display & Video 360 instant deals; Google says other reservation and auction campaigns may be eligible, but are not guaranteed, to serve on YouTube TV.',
              'Reservation buys impressions at a fixed CPM and bills only the impressions delivered. Google publishes no rate.',
            ],
            [
              'Prime Video and Amazon streaming TV',
              'Through Amazon Ads, self-service or managed service.',
              'Self-service packages have a USD 10,000 recommended campaign minimum and managed-service packages a USD 50,000 campaign minimum. The same page says US brands can buy with no minimum spend requirement, so read the first figure as a recommendation.',
            ],
          ]}
        />
        <p>
          Decide the split before asking for quotes. A media plan that buys three lengths on two platforms sets the
          deliverables list, and the deliverables list sets part of the production quote.
        </p>
      </GuideSection>

      <GuideSection id="timing" eyebrow="The calendar" title="How much faster is AI video production than traditional production for a TV spot?">
        <p>
          It is faster by the things a shoot has to schedule. A filmed spot books a cast, scouts and permits locations,
          hires a crew and equipment, travels, and then needs the weather and the light on the day. A generated spot has
          none of those dates in its calendar.
        </p>
        <p>
          The rest takes about as long either way: the script, the boards, your approvals, clearance at the station or
          network, the edit, the mix and the grade. Kalshi&apos;s NBA Finals ad was made in two days (
          <a href={KALSHI}>Mashable, June 2025</a>), and it was a deliberately rough, topical spot. A commercial that
          has to hold on a large screen spends its time on reruns of the shots that fail, and on review.
        </p>
        <p>
          {schedule} Leave room at the end for the seller&apos;s own review. Google says most YouTube TV ads are
          reviewed within one business day and asks advertisers with a fixed date to submit several days ahead (
          <a href={YT_TV}>Google Ads Help</a>, checked December 2026); stations and networks set their own deadlines.
          What each stage of a spot waits on, and the timelines studios and production companies publish, are in{' '}
          <Link href="/guides/how-long-does-an-ai-commercial-take">how long an AI commercial takes</Link>.
        </p>
        <p>
          If the spot needs your founder, your staff or a real customer on screen as themselves, it needs a camera. Every {studio} frame is generated, and the story is told
          with generated people, places and products.
        </p>
      </GuideSection>

      <GuideFit
        title={`Why brands hire ${studio} for a TV spot`}
        hire={[
          'A brand manager with a broadcast or streaming flight booked and a story that can be told with generated people, places and products.',
          'A media buyer who needs the :60, the :30 and the :15 as slated files in the station spec, with the connected TV files beside them.',
          'An agency producer whose client wants an AI spot and whose traffic team will send back any file that fails QC.',
          'A marketing lead moving a campaign from social onto connected TV, where every shot is seen on a living-room screen.',
        ]}
        get={[
          'A board for every shot, approved by you before anything is generated.',
          'Faces, hands and the product regenerated until they hold at full size on a large screen.',
          'Your real logo, pack, supers and legal lines typeset in the edit from your brand files, inside title safe.',
          'One grade and one mix across the film, and a master and cutdowns in the file spec your station, network or platform publishes.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-commercial-production', title: 'AI commercial production', note: `How ${studio} makes a commercial shot by shot, and what to send to hire it.` },
          { href: '/guides/ai-commercial-cost', title: 'AI commercial cost', note: 'What studios publish, and which lines of a filmed budget an AI spot keeps.' },
          { href: '/guides/ad-campaign-deliverables', title: 'Ad campaign deliverables', note: 'Every cutdown, ratio and still the campaign needs beside the TV master.' },
          { href: '/guides/brands-using-ai-commercials', title: 'AI commercials by big brands', note: 'What has aired, from the Super Bowl down, and how audiences took it.' },
          { href: '/guides/ai-ad-labeling-laws', title: 'AI ad labeling laws in the US', note: 'Which shots need an AI disclosure, in which states, and how it is set in the edit.' },
        ]}
      />

      <GuideCta
        title="Send the flight and the spec sheet"
        body={`Send the product, the lengths the media plan bought, where the spot airs, the station or platform spec and the air date. ${studio} comes back with a creative brief and a quote.`}
      />
    </Guide>
  )
}
