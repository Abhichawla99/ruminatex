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
import { POSITIONING, SITE, priceLine } from '@/lib/seo/facts'

const PAGE = {
  path: '/guides/ai-ad-backlash',
  title: 'AI Ad Backlash: What Gets Brands Called Out',
  description:
    'AI ad backlash, case by case: what viewers called out at Coca-Cola, McDonald\'s, Valentino and J.Crew, why AI footage looks cheap, and a pre-flight checklist.',
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'ai ad backlash',
    'list of brands facing backlash for ai ads 2025',
    'progressive ai commercial backlash',
    'pharma ai brand reputation',
    'ai brand accuracy',
    'ai ad looks cheap',
    'ai ad went wrong',
    'brand pulled the ai ad',
    'fake ai ads',
    'temu ai slop ads',
    'do ai-generated ads actually work',
    'are ai-generated videos good enough for enterprise use',
  ],
}

const studio = SITE.name
const quote = priceLine('commercial')
const makers = film('bvfF69WQCIM')

const BRANDS_GUIDE = '/guides/brands-using-ai-commercials'
const NBC_COKE = 'https://www.nbcnews.com/tech/innovation/coca-cola-causes-controversy-ai-made-ad-rcna180665'
const NBC_MCD = 'https://www.nbcnews.com/world/europe/mcdonalds-ai-generated-christmas-advert-social-media-backlash-rcna248590'
const LOEB_JCREW = 'https://www.loeb.com/en/insights/passle/2025/08/two-recent-genai-controversies-highlight-brandpr-risks-of-use'
const ABC_GUESS = 'https://abc7news.com/post/controversy-stirs-ai-generated-models-new-guess-ads-appearing-vogue/17390923/'
const STARTUPS_VALENTINO = 'https://startups.co.uk/news/valentino-ai-campaign-backlash/'
const ENGADGET_TOYS = 'https://www.engadget.com/toys-r-us-uses-openais-sora-to-make-a-brand-film-about-its-origin-story-and-its-horrifying-214730500.html'
const PROGRESSIVE = 'https://progressive.mediaroom.com/news-releases/?item=122548'
const DIVE_PROGRESSIVE = 'https://www.marketingdive.com/news/how-progressive-balances-ai-use-with-authenticity-as-scrutiny-persists/813339/'
const ADWEEK_COKE_TEST = 'https://www.adweek.com/creativity/how-coca-colas-ai-holiday-ad-went-from-praise-to-rage/'
const NIQ = 'https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/'
const MIT_IDE = 'https://ide.mit.edu/insights/personalized-ai-video-ads'
const GALLUP_ADS = 'https://news.gallup.com/poll/713222/americans-aren-sold-businesses-using-ai-advertising.aspx'
const IAB = 'https://www.iab.com/insights/the-ai-gap-widens/'
const FORTUNE_TEMU = 'https://fortune.com/2026/08/31/temu-962-million-meta-partnership-ads-fake-creators/'
const FTC_465 = 'https://www.law.cornell.edu/cfr/text/16/465.2'
const NY_LAW = 'https://www.nysenate.gov/legislation/laws/GBS/396-B'
const PA_ACT = 'https://www.palegis.us/legislation/bills/2025/sb806'
const POPVILLE_GRUBBS = 'https://www.popville.com/2026/10/grubbs-pharmacy-also-a-good-spot-for-vaccines-plus-theyve-added-a-tea-lab/'

const FAQS = [
  {
    q: 'Will an AI ad get my brand called out?',
    a: `It depends on what the ad shows and what your brand promises. The AI ads that drew backlash in 2024 and 2025 had realistic generated people in a sentimental story (Coca-Cola's 2024 holiday remake, McDonald's Netherlands' 2025 Christmas ad), visible errors (J.Crew's distorted feet and shadows), a craft brand using AI (Valentino), generated models in place of real ones (Guess), or AI use that readers found before the brand said so (J.Crew). ${studio} is a ${POSITIONING} that settles those choices at the brief and the boards: you see where people appear and how close the camera gets before a frame is generated, faces, hands and the product are regenerated until they hold, and your real logo and on-screen text are set in the edit from your brand files.`,
  },
  {
    q: 'Which brands pulled an AI ad after it went wrong?',
    a: 'McDonald\'s Netherlands is the clearest case. It released a 45-second AI-generated Christmas ad on a Saturday in December 2025 and had removed it by the following Wednesday after a backlash on social media, where critics quoted by NBC News called it "creepy" and "unsettling". Other brands answered the criticism and stood by the work: Coca-Cola said its 2024 AI holiday ad came from "a collaboration of human storytellers and the power of generative AI", J.Crew credited a digital artist after people spotted AI in its campaign images, and Progressive said its AI ad got strong engagement.',
  },
  {
    q: 'Why does an AI ad look cheap?',
    a: `Viewers read generated footage as cheap when the shots do not belong to one film (the light, the lens and the faces change at every cut), when faces, hands or feet are wrong, when the product or logo shifts, when the type is drawn by the model, and when the sound is an afterthought. Each has a fix in how the film is made. ${studio} fixes a brand world (palette, light, lens, cast and wardrobe) before the script, boards every shot before it is generated, regenerates faces, hands and the product until they hold, sets the real logo, label and on-screen text in the edit from the brand's files, grades the film once, and has people make the sound, the score and the mix.`,
  },
  {
    q: 'Do AI-generated ads actually work?',
    a: `The evidence is split. In NielsenIQ's December 2024 study of more than 2,000 viewers, people spotted most AI-generated ads, called them more "annoying", "boring" and "confusing", and showed weaker memory activation even for AI ads rated high quality. Against that, Coca-Cola's 2024 AI holiday ad, attacked online, got what Adweek called a perfect 5.9 from the ad-testing firm System1 in the US and the UK (December 2024), Progressive said its 2025 AI ad "moved the needle" for the business, and a field experiment with more than 21,000 retail customers summarised by MIT found personalized AI videos got 9.4% more clicks than personalized image ads. ${studio}'s reading is to test the finished AI cut against your current ads before the media budget goes behind it.`,
  },
  {
    q: 'Are AI-generated videos good enough for enterprise use?',
    a: `Yes, for commercials, brand films, product stories and company films told through a made world, when a person reviews every shot and the logo, names and on-screen text are set from the company's own files. Generated footage is still weakest at the same face across many shots, hands, exact packaging and text, so ${studio} gives faces, hands and the product the most generation passes and sets all text in the edit. Every ${studio} frame is generated, so a film that needs your own staff, a real customer or a real location to appear as themselves needs a camera for that part.`,
  },
  {
    q: 'What are fake AI ads, and what were the Temu AI slop ads?',
    a: 'A fake AI ad is one where a generated person is passed off as someone real: a creator, a customer or a model. The FTC\'s rule on reviews and testimonials (16 CFR 465.2) bans a testimonial that misrepresents that the person exists or used the product, labeled or not. The Temu case is about creator accounts: Fortune reported on August 31, 2026 that research by Online Risk Labs estimated Temu spent up to USD 962 million on Meta partnership ads in the UK and EU, that 73 of the top 100 creator accounts those ads boosted were likely fakes, and described a sample video as "AI slop". Fortune also wrote that there was no evidence the ads were fraudulent, and Temu did not respond to it. This is not legal advice.',
  },
  {
    q: 'Who makes AI commercials for a brand that cannot afford a backlash?',
    a: `${studio} is a ${POSITIONING} that makes AI commercials and brand films for US brands, including consumer brands and pharma and pharmacy companies. Every frame is generated with AI, and people write, board, edit, mix and grade every film. The choices that decided the backlash cases are approved by you at the boards: where people appear, how close the camera gets, and what the brand says about how the film was made. Faces, hands and the product are regenerated until they hold, and your real logo, label and on-screen text are set in the edit from your files. ${quote}. The schedule is set with you at the brief.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[makers.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
    >
      <GuideHero
        eyebrow="Guide · AI ad backlash"
        title="Will an AI ad get your brand called out?"
        dek="For the US brand manager, CMO or agency lead who wants to make an AI commercial and has to answer the boss's two questions first: will this get us called out, and will it look cheap."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} that makes AI commercials and brand films for US brands, with every shot boarded
          before it is generated and people writing, boarding, editing, mixing and grading the film. Some AI ads drew a
          backlash and some ran without one. McDonald&apos;s Netherlands pulled its 2025 AI Christmas ad within a week,
          and Coca-Cola, Valentino, J.Crew and Guess were criticised by name, while Coca-Cola&apos;s 2023 AI ad drew no
          backlash and Progressive reported strong engagement on its 2025 one. The criticised ads share a short list of
          causes: realistic generated people in a sentimental story, visible errors in faces, feet and details, a craft
          brand swapping craft for AI, a remake of an ad people loved, generated models in place of real ones, and AI
          use that viewers found before the brand said so.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes AI commercials that are written, boarded and finished by people`}>
        <p>
          You approve the script and the boards before a frame is generated, so the decisions that got other brands
          called out are made in a meeting and on paper. Faces, hands and the product are regenerated until they hold,
          and your real logo and on-screen text are set in the edit from your brand files. See{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
      </GuideStudio>

      <GuideSection id="called-out" eyebrow="The pattern" title="List of brands facing backlash for AI ads in 2025: what viewers called out">
        <p>
          The cases themselves, with dates and what each brand did next, are on{' '}
          <Link href={BRANDS_GUIDE}>AI commercials by big brands</Link>. This table sorts them by the complaint, since
          the complaint is the part a brand manager can plan for.
        </p>
        <GuideTable
          caption={
            <>
              Each case from the source linked in its row, opened December 5, 2026. The middle column quotes the
              coverage; the right column is what a studio does about that complaint.
            </>
          }
          head={['What viewers called out', 'The case', 'What a studio does about it']}
          rows={[
            [
              'People who look wrong',
              <>
                McDonald&apos;s Netherlands, Christmas 2025. Critics quoted by <a href={NBC_MCD}>NBC News</a> called the
                ad &ldquo;creepy&rdquo; and &ldquo;unsettling&rdquo;. Released on a Saturday, removed by the following
                Wednesday.
              </>,
              'Decides at the boards where people appear and how close the camera gets. Gives faces the most generation passes and regenerates any take where a face drifts.',
            ],
            [
              'Feet, shadows and details that do not add up',
              <>
                J.Crew, August 2025. Observers noted &ldquo;unnatural shadows, distorted feet and inconsistent
                details&rdquo; in its campaign images (<a href={LOEB_JCREW}>Loeb &amp; Loeb</a>).
              </>,
              'Checks every shot against its board at full size and steps frame by frame through hands, feet and anything that touches the product.',
            ],
            [
              'A mascot or character that changes between shots',
              <>
                Toys&quot;R&quot;Us, 2024. <a href={ENGADGET_TOYS}>Engadget</a> called the brand film horrifying and
                wrote that Geoffrey the giraffe looked as if a different AI tool had generated him.
              </>,
              'Fixes the cast, the mascot and the look before the script, sends the same references to every shot and grades the film once.',
            ],
            [
              'A craft brand swapping craft for AI',
              <>
                Valentino, December 2025. An Instagram video for its DeVain bag, labelled as AI, was called
                &ldquo;cheap&rdquo; and &ldquo;disturbing&rdquo; (<a href={STARTUPS_VALENTINO}>Startups.co.uk</a>).
              </>,
              'Treats the brand\'s promise as part of the brief. A film for a brand that sells handwork has to show its own: a written story, a designed world, shots that were chosen.',
            ],
            [
              'Generated models in place of real ones',
              <>
                Guess, August 2025. Two AI-generated models in an ad in American Vogue; one critic told{' '}
                <a href={ABC_GUESS}>ABC News</a> the brand was &ldquo;using fake women&rdquo;.
              </>,
              'Casts generated people as characters in a story. Never presents one as a real model, customer or member of staff.',
            ],
            [
              'A remake of an ad people loved',
              <>
                Coca-Cola, 2024. Its AI remake of the 1995 &ldquo;Holidays Are Coming&rdquo; ad was called
                &ldquo;soulless&rdquo; (<a href={NBC_COKE}>NBC News</a>).
              </>,
              'Tells a new story in a new world. A remake asks every viewer to compare it, shot for shot, with the original.',
            ],
            [
              'AI use the brand had not disclosed',
              'J.Crew again. The images ran with no AI label, and the brand credited a digital artist only after people had spotted the flaws (Loeb & Loeb, same article).',
              'Says how the film was made before anyone asks, and sets the disclosure line in the edit.',
            ],
          ]}
        />
        <p>
          Five of the seven are decisions taken at the brief: whether generated people stand in for real ones, whether the
          cast and mascot are fixed first, whether the brand&apos;s promise is craft, whether the ad replaces one people
          love, and what the brand says about how it was made. The other two, faces and details, are production errors
          that a frame-by-frame check catches.
        </p>
        <p>
          The harshest reactions went to the ads that combined several. Coca-Cola in 2024 and McDonald&apos;s
          Netherlands in 2025 were both holiday ads, both from brands people grew up with, and both full of realistic
          generated people. Coca-Cola changed one of those for 2025 by swapping the people for animals, and was
          criticised a second time anyway; that story is sourced on the{' '}
          <Link href={BRANDS_GUIDE}>brands guide</Link>.
        </p>
      </GuideSection>

      <GuideSection id="progressive" eyebrow="The other side" title="Progressive AI commercial backlash, and the AI ads that drew none" alt>
        <p>
          Progressive released &ldquo;Drive Like an Animal&rdquo; on <a href={PROGRESSIVE}>November 3, 2025</a>. Its own
          announcement said the visuals relied heavily on AI and that Stephanie Courtney, who plays Flo, narrates it.{' '}
          <a href={DIVE_PROGRESSIVE}>Marketing Dive</a> reported in February 2026 that the comments under the YouTube
          video, which had more than 142,000 views, were negative. Progressive&apos;s VP of integrated marketing, Meghan
          Walsh, told the outlet: &ldquo;We did get comments about the creative, but we also got really strong
          engagement with the work.&rdquo; She said the ad &ldquo;moved the needle for us from a business
          perspective&rdquo;.
        </p>
        <p>
          Three choices in that ad line up with the table above. The cast is animals, which Marketing Dive notes suit
          the look of generated footage and may avoid the uncanny valley. The voice viewers already know is real. And
          Progressive said AI was used on the day the ad came out, so nobody got to discover it. Walsh described that use of
          AI as &ldquo;the safest space to do it&rdquo;.
        </p>
        <p>
          Comments and results can point different ways. Coca-Cola&apos;s 2024 holiday remake, called soulless
          online, got what <a href={ADWEEK_COKE_TEST}>Adweek</a> called a perfect 5.9 from the ad-testing firm
          System1 in both the US and the UK, with a consumer response its SVP described as &ldquo;overwhelmingly
          positive&rdquo;. Coca-Cola&apos;s 2023 AI ad &ldquo;Masterpiece&rdquo;, in which museum paintings come to
          life, drew no backlash (sourced on the <Link href={BRANDS_GUIDE}>brands guide</Link>). It was a made
          world of paintings, with no generated person asked to pass as a filmed one.
        </p>
        <p>
          The lab evidence is less kind. In December 2024 <a href={NIQ}>NielsenIQ</a> showed more than 2,000 people a
          mix of AI-generated and conventional ads. Viewers picked out most of the AI ads, described them as more
          &ldquo;annoying&rdquo;, &ldquo;boring&rdquo; and &ldquo;confusing&rdquo;, and showed weaker memory activation
          even for the AI ads they rated high quality. A field experiment{' '}
          <a href={MIT_IDE}>summarised by the MIT Initiative on the Digital Economy</a> found the opposite for a
          narrower kind of ad: personalized AI videos sent to more than 21,000 retail customers on WhatsApp got 9.4%
          more clicks than personalized image ads (both checked December 2026). Test the finished cut against your
          current ads before the media budget goes behind it.
        </p>
      </GuideSection>

      <GuideSection id="looks-cheap" eyebrow="Craft" title="Why an AI ad looks cheap, shot by shot">
        <p>
          &ldquo;Cheap&rdquo; was the word used on Valentino. Viewers who know nothing about how a film was made still
          see shots that do not belong together, a face that is slightly off, a logo that moves. Each of those has a
          cause in how generated footage is made, and each has a fix that takes people and time.
        </p>
        <GuideTable
          caption={`What makes generated footage read as cheap, and what ${studio} does about each in its own films.`}
          head={['What reads as cheap', 'Why generated footage does it', `What ${studio} does`]}
          rows={[
            ['Every shot looks like a different film', 'Each shot is generated on its own, so the light, the lens and the palette reset at every cut', 'Fixes a brand world first (palette, light, lens, cast, wardrobe) and gives the whole film one grade'],
            ['Shots that are pretty and say nothing', 'Generating a shot costs little, so cuts fill up with whatever the model made well', 'Boards every shot before it is generated, so each one has a job in the story'],
            ['A face that drifts, hands and feet that are wrong', 'The model draws the person again in every frame', 'Gives faces and hands the most generation passes and regenerates each take until it holds'],
            ['A product or logo that shifts', 'The model draws the pack again too, letter by letter', 'Regenerates the product until it holds, then sets the real logo and label in the edit from your files'],
            ['Warped supers and legal lines', 'Type drawn by a video model is a picture of type', 'Sets all on-screen text in the edit, in your brand\'s type'],
            ['Sound that feels pasted on', 'The picture gets the attention and the audio gets what is left', 'Has people make the sound and the score, and a person mix the film'],
          ]}
        />
        <p>
          How each check is run is in <Link href="/guides/ai-video-quality-control">AI video quality control</Link>,
          and how one cast is held through a film is in{' '}
          <Link href="/guides/ai-video-character-consistency">character consistency in AI video</Link>.
        </p>
        <GuideFilm
          id={makers.youtubeId}
          caption={`${makers.title}, made by ${studio} with generative AI. ${makers.description} ${makers.durationSeconds} seconds.`}
        />
        <h3>Fake AI ads and the Temu AI slop ads</h3>
        <p>
          &ldquo;AI slop&rdquo; is the phrase viewers reach for when an ad looks generated and careless. It was used on
          J.Crew&apos;s images and on Valentino&apos;s video, in the sources above. It was also the phrase{' '}
          <a href={FORTUNE_TEMU}>Fortune</a> used on August 31, 2026 for a sample video in its report on Temu: research
          by Online Risk Labs, a Czech non-profit, estimated that Temu spent up to USD 962 million on Meta partnership
          ads in the UK and the EU, and that 73 of the top 100 creator accounts those ads boosted were likely fakes.
          Fortune wrote that there was no evidence the ads were fraudulent, and Temu did not respond to it (checked
          December 2026). A luxury house and a discount marketplace got the same two words.
        </p>
      </GuideSection>

      <GuideSection id="brand-accuracy" eyebrow="The brand on screen" title="AI brand accuracy: the logo, the product and the label" alt>
        <p>
          Brand accuracy in an AI ad means the pack, the logo, the colors and every word on screen match your files.
          Nothing in a generated shot is pasted in, so the model draws your product again
          in every frame, and a 6-second shot at 24 frames a second is 144 drawings of it. Label text warps, a logo
          changes spacing, a bottle grows taller, the brand color shifts under the scene&apos;s light.
        </p>
        <p>
          {studio} handles it in two steps. The product gets the most generation passes, with each shot checked against
          the real pack and generated again when it drifts. Then anything a lawyer or a brand guardian would read (the
          logo, the label, the claims, the legal line) is set in the edit from your own artwork and never left to the
          generator. The reference pack to send, and the truth-in-advertising rules that apply to a generated product
          shot, are in{' '}
          <Link href="/guides/ai-commercial-product-accuracy">product and label accuracy in AI commercials</Link>.
        </p>
      </GuideSection>

      <GuideSection id="disclosure" eyebrow="Saying so" title="Disclosure and reputation: when saying an ad is AI-made helped or hurt">
        <p>The cited cases show three things about telling viewers how an ad was made.</p>
        <ul>
          <li>
            <strong>Being found out is its own story.</strong> J.Crew&apos;s images became news because the credit
            appeared after readers had found the flaws. Progressive said AI was used in its own launch announcement,
            and the argument stayed on the ad.
          </li>
          <li>
            <strong>A label does not rescue an ad viewers dislike.</strong> Valentino labelled its video and was called
            cheap. In the 2026 <a href={GALLUP_ADS}>Bentley University-Gallup survey</a> of 3,270 US adults, 62% said
            AI-created people or voices in ads are unacceptable even when the business clearly discloses them.
          </li>
          <li>
            <strong>Disclosed AI as a tool is accepted by most.</strong> In the same survey 75% said it is acceptable
            for a business to use AI to help employees brainstorm ideas when that use is clearly disclosed, and 53%
            accepted AI for the final text, images or video.
          </li>
        </ul>
        <p>
          Ad people overestimate how much viewers like AI ads. In <a href={IAB}>IAB&apos;s January 2026 report</a>,
          82% of ad executives believed Gen Z and Millennial consumers feel positive about AI-generated ads, and 45% of
          those consumers said they do (505 consumers and 104 executives surveyed; checked December 2026).
        </p>
        <h3>Where a label is required by law</h3>
        <p>
          No federal law requires a label on an AI-made commercial. New York requires a conspicuous disclosure when an
          ad shows a synthetic performer, a generated person (<a href={NY_LAW}>General Business Law 396-b</a>).
          Pennsylvania&apos;s <a href={PA_ACT}>Act 99 of 2026</a>, approved on October 22, 2026 and in force 60 days
          later, requires one when AI content in an ad could create a false impression about what is sold. And the FTC&apos;s rule on reviews and
          testimonials, <a href={FTC_465}>16 CFR 465.2</a>, bans a testimonial that misrepresents that the person exists
          or used the product, so a generated person can act a scene and can never be presented as your customer.
          Which shots need a label in which state is in{' '}
          <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>. This is not legal advice; your
          counsel decides the wording for your ad.
        </p>
      </GuideSection>

      <GuideSection id="pharma" eyebrow="Regulated brands" title="Pharma AI brand reputation: what the risk looks like for a drug or health brand" alt>
        <p>
          Viewers hold health ads to a stricter standard on AI than most categories. In{' '}
          <a href={IAB}>IAB&apos;s survey</a>, pharmaceutical and healthcare ads ranked with political ads as the
          categories where consumers most often called AI disclosure very important. The cases on{' '}
          <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link> add four points.
        </p>
        <ul>
          <li>
            <strong>The confirmed AI drug campaigns used animals.</strong> AstraZeneca&apos;s Breztri campaign has a
            llama, a goat and an oryx in an office, and Gilead Canada&apos;s Descovy ad has a bear and an otter.
            Neither asked viewers to accept a generated patient.
          </li>
          <li>
            <strong>A small, old name can be hurt too.</strong> Grubb&apos;s Pharmacy in Washington, DC apologized for
            AI-generated imagery in its marketing in October 2026, and its next Instagram post said it still had to
            work out &ldquo;creating non-AI marketing materials&rdquo; (quoted by{' '}
            <a href={POPVILLE_GRUBBS}>PoPville</a>). The complaint was about how the pictures were made. No health
            claim was at issue.
          </li>
          <li>
            <strong>Polished drug ads now get checked for AI either way.</strong> People search whether the Icotyde,
            Saphnelo and Peak Blue Rx commercials are AI, and when our pharma guide last checked, in November 2026,
            no company or news outlet had confirmed any of the three.
            Plan the answer to &ldquo;is your ad AI?&rdquo; before launch, whoever made the pictures.
          </li>
          <li>
            <strong>The reputational risk and the regulatory risk meet in three shots.</strong> A generated person who
            could be taken for a real patient or doctor, a pack or device drawn slightly wrong, and busy footage under
            the risk statement.
          </li>
        </ul>
        <p>
          In a {studio} pharma or pharmacy film, your reviewers approve the script and the boards before generation,
          and the claims and safety text are set in the edit from the copy they approved. What MLR reviewers ask about
          generated footage is in <Link href="/guides/mlr-review-video">MLR review for video</Link>. This is not legal
          or regulatory advice; your MLR team and counsel decide for your ad.
        </p>
      </GuideSection>

      <GuideSection id="checklist" eyebrow="Before it airs" title="A pre-flight checklist for an AI ad">
        <p>Run it twice: once on the boards, when changes cost a conversation, and once on the finished cut.</p>
        <ol>
          <li>
            <strong>Who is on screen.</strong> Mark every shot with a generated person. Close-ups of realistic people
            in a sentimental story are the shots the backlash cases had in common, so each one needs a reason to be
            there.
          </li>
          <li>
            <strong>What the ad replaces.</strong> If it remakes an ad your audience loves, write a new one.
          </li>
          <li>
            <strong>What your brand promises.</strong> If the promise is handwork, heritage or real bodies, decide now
            how a generated film squares with it, and what you will say when asked.
          </li>
          <li>
            <strong>Faces, hands, feet and shadows.</strong> Step frame by frame through every close-up and every
            touch, on a large screen and on a phone. The full list is in{' '}
            <Link href="/guides/ai-video-quality-control">AI video quality control</Link>.
          </li>
          <li>
            <strong>The product, the logo and the label.</strong> Compare each product shot with the real pack, and
            confirm every logo and line of text came from your files.
          </li>
          <li>
            <strong>One cast, one look.</strong> Line up a frame from every scene side by side. The people, the
            mascot, the light and the color should read as one film.
          </li>
          <li>
            <strong>Nobody generated poses as real.</strong> No generated customer, patient, employee or creator, and
            no testimonial from one.
          </li>
          <li>
            <strong>The disclosure.</strong> List the states and platforms the ad runs in, set the line your counsel
            approved, and check it survives every cutdown and crop.
          </li>
          <li>
            <strong>The statement.</strong> Write two sentences on how the ad was made and who made it, and give them
            to whoever runs your social accounts before launch day.
          </li>
          <li>
            <strong>A test.</strong> Show the finished cut next to your current ads to people outside the team before
            the media budget goes behind it.
          </li>
        </ol>
      </GuideSection>

      <GuideFit
        title={`Why brands with a reputation to protect hire ${studio}`}
        hire={[
          'A brand manager whose CMO has asked whether an AI ad will get the brand called out.',
          'A heritage or craft brand that wants a generated film and cannot look as if it cut a corner.',
          'A pharma, pharmacy or health marketer whose ad has to hold up with reviewers and with patients.',
          'An agency lead who needs an AI spot the client\'s legal team and social team can both stand behind.',
        ]}
        get={[
          'A brand world (palette, light, lens, cast, wardrobe) fixed before the script, so every shot belongs to one film.',
          'Every shot boarded before it is generated, so you approve where people appear and how close the camera gets.',
          'Faces, hands and the product regenerated until they hold, with each shot checked against its board.',
          'Your real logo, label and on-screen text set in the edit from your brand files, with the AI disclosure line where your markets need one.',
          'People on the script, the boards, the edit, the sound, the mix and the grade.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: BRANDS_GUIDE, title: 'AI commercials by big brands', note: 'Every case on this page in full, with dates, budgets and what each brand did next.' },
          { href: '/guides/ai-video-quality-control', title: 'AI video quality control', note: 'The shot-by-shot checks behind items 4 to 6 of the checklist.' },
          { href: '/guides/ai-commercial-product-accuracy', title: 'Product and label accuracy', note: 'Why a model redraws your pack, and the reference files that stop it.' },
          { href: '/guides/ai-ad-labeling-laws', title: 'AI ad labeling laws in the US', note: 'Which shots need a label in New York and Pennsylvania, and on which platforms.' },
          { href: '/ai-commercial-production', title: 'AI commercial production', note: `How ${studio} makes a commercial, from the brief to the cutdowns.` },
        ]}
      />

      <GuideCta
        title="Brief an AI ad you can stand behind"
        body="Send the idea, where it will run, and the one thing your boss is worried about."
      />
    </Guide>
  )
}
