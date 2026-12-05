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
import { kindLabel } from '@/lib/portfolio'
import { MARKETS, OFFERS, POSITIONING, PRODUCTION, SITE, priceLine } from '@/lib/seo/facts'

const studio = SITE.name
const served = MARKETS.served.join(' and ')
const offer = (key: string) => {
  const found = OFFERS.find((o) => o.key === key)
  if (!found) throw new Error(`Unknown offer "${key}". Add it to lib/seo/facts.ts first.`)
  return found
}

/** The proof on this page. Kind labels and running times come from lib/portfolio.ts. */
const TRAIL = film('LYA3Do3KEN0')
const KEEN = film('Zytga7zsShI')
const SHORT = film('zJgXuxFGU0U')
const kindOf = (item: typeof TRAIL) => (item.kind ? kindLabel[item.kind].toLowerCase() : 'portfolio film')

/** What Ruminate X makes for a fitness brand, from OFFERS, with what each one is for. */
const FITNESS_OFFERS = [
  { key: 'commercial', what: 'A spot built around one product or one offer, such as a shoe launch, a seasonal apparel drop or a membership push', where: 'TV, streaming, YouTube, paid social' },
  { key: 'brand-film', what: 'A longer film about why the brand exists, told through the 5 a.m. run, the last rep or the trail nobody else is on', where: 'Homepage, launches, YouTube' },
  { key: 'product-visuals', what: 'The shoe, garment, pack or tub in motion and in close-up, with stills from the same look', where: 'Product pages, marketplace listings, email' },
  { key: 'ugc', what: 'A generated presenter delivering scripted ad lines about the product, never a testimonial', where: 'Reels, TikTok, Shorts' },
]

const PAGE = {
  path: '/ai-commercial-production-fitness-brands',
  title: 'AI Commercial Production for Fitness Brands',
  description: `${studio} makes AI commercials and brand films for fitness, sportswear and supplement brands: athletes in motion, your real product and logo, and the US rules on claims.`,
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'ai commercial production for fitness brands',
    'fitness commercial production',
    'gym commercial',
    'sportswear brand film',
    'ai fitness video production',
    'supplement commercial',
    'fitness ad before and after photos',
    'results not typical',
  ],
}

/** Primary sources, each opened December 5, 2026. */
const FTC_HEALTH = 'https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance'
const FTC_255_2 = 'https://www.law.cornell.edu/cfr/text/16/255.2'
const FTC_255_5 = 'https://www.law.cornell.edu/cfr/text/16/255.5'
const FTC_465_2 = 'https://www.law.cornell.edu/cfr/text/16/465.2'
const FDA_CLAIMS = 'https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/structurefunction-claims'
const META_HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness'
const NY_IN_EFFECT = 'https://www.governor.ny.gov/news/governor-hochul-announces-first-nation-law-requiring-disclosure-when-advertisements-include-ai'

const FAQS = [
  {
    q: 'Who does AI commercial production for fitness brands?',
    a: `${studio} is a ${POSITIONING} that makes commercials and brand films for fitness, sportswear, outdoor, footwear, supplement and gym brands across the ${served}. Every frame is generated with AI, and people write, board, edit, mix and grade every film. Athletes in motion are the hardest thing to generate, so strides, foot strikes, grips and faces are checked against the boards and generated again until they hold. The shoe, garment or pack is reproduced from your product images, and your real logo and on-screen text are set in the edit from your files. ${priceLine('commercial')}. A film that needs your sponsored athlete, coach or members as themselves needs a camera.`,
  },
  {
    q: 'How much does a fitness commercial cost?',
    a: `${priceLine('commercial')}. For a fitness film the quote moves with the number of athletes who have to stay the same person across shots, the number of sports or movements, the number of locations, how many products and colorways appear in close-up, the cutdowns and aspect ratios each channel needs, and the review rounds your coach and legal team take. The schedule is set with you at the brief.`,
  },
  {
    q: 'Can AI make a gym commercial?',
    a: `Yes, when the story can be told with generated people in a generated gym. ${studio} generates the room, the class and the athletes, keeps form shots wide or from behind, has your coaches review every rep in the cut, and sets your real logo, offer and on-screen text in the edit from your files. Every ${studio} frame is generated, so a gym commercial that has to show your actual club, your coaches or your members as themselves needs a camera, and a generated member is never presented as a real one.`,
  },
  {
    q: 'Can a fitness ad use before-and-after photos?',
    a: `In the US, a before-and-after shown as a customer's result has to be a real customer's, and unless that result is what buyers generally get, the typical result is disclosed clearly beside it. Under the FTC Endorsement Guides (16 CFR 255.2(b)) a customer's result is read as what buyers will generally achieve, and the FTC rule on reviews and testimonials (16 CFR 465.2) bans testimonials that misrepresent that the person exists or what their experience was. A generated body presented as a customer's before and after is that kind of testimonial, so before-and-after shots of generated people stay out of a ${studio} script. Its fitness films show the training, the place and the product in use. This is not legal advice.`,
  },
  {
    q: 'Is "results not typical" enough in a fitness ad?',
    a: 'No. The FTC\'s Health Products Compliance Guidance (December 2022) says testimonials that report results more dramatic than users can generally expect are likely to be deceptive, and that statements like "Results not typical" do not cure the deception. The ad should carry a clear and conspicuous disclosure of the results people generally get. The Endorsement Guides (16 CFR 255.2(b)) say the same of any customer\'s result on a key attribute of a product. Checked December 2026. This is not legal advice.',
  },
  {
    q: 'What can a supplement commercial say?',
    a: `In the US a dietary supplement may make a structure/function claim, such as the FDA's own example "calcium builds strong bones", if the maker has substantiation, notifies the FDA within 30 days of marketing the product with the claim, and carries the disclaimer that the FDA has not evaluated the claim and that the product is not intended to diagnose, treat, cure or prevent any disease. It may not claim to treat or prevent a disease. The FTC, which has primary responsibility for advertising, asks for competent and reliable scientific evidence behind health claims and reads the images in an ad as part of the claim. ${studio} sets every claim line and disclaimer in the edit from the wording your regulatory team approved. Checked December 2026. This is not legal advice.`,
  },
  {
    q: 'How do I brief an AI brand film for a sportswear brand?',
    a: `Send ${studio} the product (photos of every side, each colorway, and the logo files), the sport and the athlete you picture in it, where the film will run and in which lengths, the claims your team has approved, and the date it has to be live. ${studio} comes back with a creative brief and a quote, and you approve the cast, the script and the shot list before any frame is generated. If the film has to show a sponsored athlete as themselves, say so in the brief, because that part needs a camera and every ${studio} frame is generated.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[TRAIL.youtubeId, KEEN.youtubeId]}
      service={{
        name: 'AI commercial production for fitness brands',
        description: `${studio} makes commercials and brand films for fitness, sportswear, outdoor, footwear, supplement and gym brands, with every frame generated by AI, athletes boarded and regenerated until they hold, and the product, logo and on-screen text set from the brand's own files.`,
        audience: ['fitness brands', 'sportswear and footwear brands', 'outdoor brands', 'supplement and sports nutrition brands', 'gyms and studio groups'],
      }}
    >
      <GuideHero
        eyebrow="Fitness, sportswear and outdoor"
        title="AI commercial production for fitness brands"
        dek={`For the marketing lead or founder of a US fitness, sportswear, outdoor, footwear, supplement or gym brand who needs a commercial or brand film with athletes in motion and has no shoot booked. What ${studio} makes, where generated athletes break, the FTC and FDA rules on results and claims, and what moves the quote.`}
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} that makes commercials and brand films for fitness, sportswear, outdoor, footwear,
          supplement and gym brands across the {served}. Every frame is generated with AI; people write, board, edit, mix
          and grade every film, and every stride, foot strike, grip and face is boarded before it is generated and
          regenerated until it holds. The shoe, garment or pack is reproduced from your product images, and your real
          logo and on-screen text are set in the edit from your files.
          A generated athlete is never presented as a real person or as a customer with a result, and a film that needs
          your sponsored athlete, coach or members as themselves needs a camera.
        </p>
        <p>{MARKETS.line}</p>
      </GuideAnswer>

      <GuideSection eyebrow="What you get" title={`What ${studio} makes for fitness, sportswear and outdoor brands`}>
        <p>
          A fitness film is mostly a body moving through a place. In a wide shot, generation is strong at exactly that: a
          runner on a ridge at first light, breath in cold air, a class moving together. {studio} makes these films for
          brands that sell what the athlete wears, carries, takes or trains in.
        </p>
        <GuideTable
          caption={`What a fitness, sportswear or outdoor brief can ask ${studio} for. Every frame is generated; the product, logo and on-screen text come from your files.`}
          head={['Film', 'What it is', 'Where it runs']}
          rows={[
            ...FITNESS_OFFERS.map(({ key, what, where }) => {
              const o = offer(key)
              return [o.path ? <Link href={o.path}>{o.name}</Link> : o.name, what, where]
            }),
            ['Cutdowns and versions', 'The lengths and aspect ratios each placement takes, cut from the same film', 'Every channel in the media plan'],
          ]}
        />
        <GuideFilm
          id={TRAIL.youtubeId}
          caption={`${TRAIL.title}, an ${kindOf(TRAIL)} by ${studio} (not client work). ${TRAIL.durationSeconds} seconds, every shot generated.`}
        />
        <h3>How a fitness film gets made</h3>
        <ol>
          <li>
            <strong>Cast and brand world.</strong> The athlete is cast on a character sheet, in the exact kit, before
            anything else, alongside the palette, the light and the place. You approve the cast before a scene exists.
          </li>
          <li>
            <strong>Script and boards.</strong> Every shot gets its framing, movement and length, and the board says how
            much of the body is in frame. You see the script and the shot list before a frame is generated.
          </li>
          <li>
            <strong>Generation passes.</strong> Each shot is generated, checked against its board and the character
            sheet, and generated again. Running, lifting and anything held in a hand are stepped through frame by frame.
          </li>
          <li>
            <strong>Coach review.</strong> Your coaches review every rep in the cut, and any rep they flag is generated
            again.
          </li>
          <li>
            <strong>Edit, sound, grade and versions.</strong> Your logo, product details and on-screen text are set from
            your files, then sound, music and one grade across the film, then the cutdowns and aspect ratios.
          </li>
        </ol>
        <p>
          The same pipeline, stage by stage, is on <Link href="/ai-commercial-production">AI commercial production</Link>,
          which also has a 20-second fitness ad written out shot by shot. A film about the brand rather than one product
          is on <Link href="/ai-brand-film-agency">AI brand film production</Link>.
        </p>
      </GuideSection>

      <GuideSection id="athletes-in-motion" eyebrow="The hard part" title="Where generated athletes break" alt>
        <p>
          Athletes in motion are the hardest thing to generate. A video model draws the athlete again in every frame, and
          nothing in it knows where a knee bends or where the ground is, so it fails in the details a runner, a lifter
          or a coach notices first. These are the shots {studio} checks frame by frame and generates again until they
          hold.
        </p>
        <GuideTable
          caption={`Where generated footage of athletes fails, and what ${studio} does about each one.`}
          head={['Shot', 'What breaks', `What ${studio} does`]}
          rows={[
            ['A stride', 'Legs swap as they cross, or an arm swings with the wrong leg for a few frames', 'Steps through every running shot frame by frame and generates again any take with a wrong limb'],
            ['Feet on the ground', 'A foot slides on landing or never touches the trail, so the runner floats', 'Checks stride and foot strike in every running shot, and gives the close-up of a shoe landing its own shot'],
            ['Hands on a bar, a dumbbell or a bottle', 'Fingers fuse to the bar, the plates differ from one side to the other, the bottle passes through the hand', 'Boards around hands where the story allows, steps through every touch frame by frame, and reruns the shot or cuts to an insert'],
            ['A squat, a deadlift, a press', 'Knees cave in, the back rounds, the depth changes between reps', 'Frames form shots wide or from behind; your coach reviews every rep, and flagged reps are generated again'],
            ['A class or a pack of runners', 'Duplicated people, faces that melt at the back of the room, a mirror that shows someone else', 'Pauses on every wide shot, checks each reflection against the person in front of it, and generates again any take with a duplicated or melted face'],
            ['Fabric in motion', 'A zip becomes buttons, a stripe moves, a seam changes between cuts', 'Sends a garment reference with every close-up, and sets the logo the viewer reads in the edit'],
            ['Sweat, chalk and dirt', 'Dry in the wide shot, drenched in the close-up, dry again', 'Writes the state of the skin and kit into each board and checks it from cut to cut'],
            ['The same athlete', 'A cousin of the runner in the next shot, or the same runner a size bigger', 'Checks every take against the character sheet, full-body views included, and generates again the ones that drift'],
          ]}
        />
        <p>
          Where the story allows, a moment that would need a long, close look at a grip or a landing is played wider, and
          the close-up is saved for the shot that needs it. Holding one face across a film is covered in{' '}
          <Link href="/guides/ai-video-character-consistency">character consistency in AI video</Link>, and the
          frame-by-frame checks are in <Link href="/guides/ai-video-quality-control">AI video quality control</Link>.
          Before you hire any studio for a fitness film, ask to see a foot land, a hand close around a bar and one face
          in three different shots.
        </p>
      </GuideSection>

      <GuideSection id="product" eyebrow="The product" title="Your shoe, garment and pack, reproduced from your product images">
        <p>
          A generator draws your product the way it draws the athlete, from scratch in every frame. Left alone it will
          change an outsole pattern, add an eyelet or shift a colorway toward the light in the scene. A runner who
          knows the shoe sees that at once, and the shoe in the ad has to be the shoe that ships.
        </p>
        <p>So the product in a {studio} film is reproduced from a reference pack you send:</p>
        <ul>
          <li>photos of every side on a plain background, the outsole included, for each colorway in the film;</li>
          <li>close-ups of the lacing, zips, seams, buckles and fabric texture;</li>
          <li>the product worn, for fit and scale;</li>
          <li>logo vectors, label artwork and the exact brand colors;</li>
          <li>a written list of what must never change, such as the outsole pattern, the logo position or the number of straps.</li>
        </ul>
        <p>
          Every product shot is checked against those photos and generated again when it drifts. Readable type stays out
          of generated shots. The logo on a chest, a tongue or a tub is your file, set in the edit, and so are the price,
          the offer, the URL and any claim line. For a supplement, the label and the Supplement Facts panel are set from your
          artwork and never drawn by the generator, and the serving on screen matches the serving on the label, because
          count and size are claims.
        </p>
        <GuideFilm
          id={KEEN.youtubeId}
          caption={`${KEEN.title}, by ${studio} (${kindOf(KEEN)}, not commissioned by Keen). A ${KEEN.durationSeconds}-second product commercial in which the shoe has to stay the same shoe in every shot.`}
        />
        <p>
          {SHORT.title}, a {SHORT.durationSeconds}-second vertical film from the {studio} portfolio (also spec work), puts the same kind
          of product in a 9:16 frame. It is on the <Link href="/work">work page</Link> with every other film, spec work
          and original films labeled as such. The full method for a product and its label is in{' '}
          <Link href="/guides/ai-commercial-product-accuracy">product and label accuracy in AI commercials</Link>.
        </p>
      </GuideSection>

      <GuideSection id="rules" eyebrow="The rules" title="Fitness and supplement ad rules in the US" alt>
        <p>
          Two US agencies have primary responsibility for what a fitness or supplement ad can claim. The FTC has primary responsibility for claims
          in advertising and the FDA for claims in labeling, the FTC says in its{' '}
          <a href={FTC_HEALTH}>Health Products Compliance Guidance</a> (December 2022). That guidance replaced the
          FTC&apos;s 1998 guide for supplement advertisers and applies the same principles to health equipment and
          health-related apps. It also says anyone who takes part in deceptive marketing is potentially liable, so{' '}
          {studio} wants every claim approved in the script before a frame is generated.
        </p>
        <GuideTable
          caption={
            <>
              From the FTC&apos;s <a href={FTC_HEALTH}>Health Products Compliance Guidance</a>, the Endorsement Guides at{' '}
              <a href={FTC_255_2}>16 CFR 255.2</a> and <a href={FTC_255_5}>255.5</a>, the rule on reviews and testimonials at{' '}
              <a href={FTC_465_2}>16 CFR 465.2</a>, the FDA&apos;s page on{' '}
              <a href={FDA_CLAIMS}>structure/function claims</a> and Meta&apos;s{' '}
              <a href={META_HEALTH}>Health and Wellness ad standard</a>, each opened December 5, 2026. The right-hand column
              is {studio}&apos;s reading. Not legal advice.
            </>
          }
          head={['Rule', 'What it says', 'What it means for a fitness film']}
          rows={[
            ['FTC Health Products Compliance Guidance', 'Health claims need competent and reliable scientific evidence, and a claim is judged by the net impression of the whole ad, images included', 'A generated body getting leaner or stronger is a claim about the product, the same as a line of copy'],
            ['The same guidance, on testimonials', 'Results more dramatic than users can generally expect are likely deceptive, and "Results not typical" does not cure that', 'A standout result runs with the result people generally get'],
            ['16 CFR 255.2(a)', 'A consumer endorsement is not scientific evidence; the advertiser needs substantiation for what the endorsement claims', 'A member saying the program works does not stand in for proof that it does'],
            ['16 CFR 255.2(b)', "A customer's result on a key attribute is read as what buyers will generally achieve; if it is not, the ad discloses the generally expected result clearly", 'One customer who lost 50 pounds is read as what your customers lose'],
            ['16 CFR 255.2(c)', 'An ad presented as showing actual consumers should use actual consumers, or clearly disclose that the people shown are not', 'A generated person who could be taken for a member is disclosed as not being one'],
            ['16 CFR 465.2', 'No testimonial that misrepresents that the person exists, that they used the product, or what their experience was', 'A generated person cannot appear or speak as a customer with a result'],
            ['16 CFR 255.5', 'A connection the audience would not expect, such as payment or free product, is disclosed clearly and conspicuously', 'A sponsored athlete or paid ambassador who praises the product is shown as sponsored'],
            ['FDA structure/function claims', 'A supplement may describe an effect on the normal structure or function of the body, with substantiation, a disclaimer and notice to the FDA within 30 days; it may not claim to diagnose, treat, cure or prevent a disease', 'Claim lines and the disclaimer are set in the edit, word for word, from what your regulatory team approved'],
            ['Meta Health and Wellness ad standard', 'Ads for weight loss or weight gain products and services cannot show a close-up of a body area by pinching fat or make statements of inferiority about physical appearance, and ads in a health, weight loss or weight gain context cannot use clickbait such as promises of specific outcomes within a set timeframe without disclaimers or qualifiers', 'Those shots and lines come out of the script before anything is generated'],
          ]}
        />
        <h3>Supplement ad rules</h3>
        <p>
          The FDA&apos;s example of a structure/function claim is &ldquo;calcium builds strong bones&rdquo;. A line like
          that is allowed on a supplement when the maker has substantiation, notifies the FDA within 30 days of marketing
          the product with it, and carries the disclaimer that the FDA has not evaluated the claim and that the product is
          not intended to diagnose, treat, cure or prevent any disease. The FTC then judges the ad, and its guidance says
          that disclaimer &ldquo;won&apos;t cure an otherwise deceptive ad&rdquo;.
        </p>
        <p>
          The pictures are part of the claim. One of the guidance&apos;s examples is an ointment ad whose words stop at
          joint health and mobility; with its before-and-after images, the FTC says, the ad likely conveys that the
          product improves arthritis symptoms. In {studio}&apos;s reading, a generated shot of an athlete limping,
          taking the product and then running free reads as a treatment claim whatever the voiceover says. So {studio}{' '}
          boards a supplement film around training and the product in the routine, and your regulatory team sees every
          shot on the shot list before it is generated. On Facebook and Instagram, Meta&apos;s standard also requires
          ads for dietary, health, weight loss or weight gain products and services, supplements included, to target
          people 18 or older; fitness services and equipment, health clubs and general food products including protein
          products are exempt from that age rule.
        </p>
        <p>
          Every person in a {studio} film is generated, and New York requires a business that produces a commercial ad
          and knows it includes an{' '}
          <a href={NY_IN_EFFECT}>AI-generated synthetic performer</a> to disclose that (in effect since June 2026;
          governor&apos;s announcement opened December 5, 2026). Pennsylvania from December 21, 2026 and California from
          January 1, 2027 have disclosure laws of their own, and the platforms have label rules. Which shots need a
          label in each state is in <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>. None
          of this is legal or regulatory advice. Your legal or regulatory team decides what your ad can say and show.
        </p>
      </GuideSection>

      <GuideSection id="before-and-after" eyebrow="Results" title="Before-and-after photos and &ldquo;results not typical&rdquo;">
        <p>
          Ask a generator for a before-and-after and it will draw the same person twenty pounds apart in the same
          bathroom mirror. Presented as a customer&apos;s result, that image is a fake testimonial. The person does not
          exist and the result never happened, which is what 16 CFR 465.2 bars, and the rule reaches the business that
          creates the testimonial as well as the brand that runs it when it knew or should have known the testimonial
          was fake.
        </p>
        <p>
          Taking the word &ldquo;customer&rdquo; off the screen does not fix it. The Endorsement Guides give the example
          of an ad with before-and-after pictures and the line &ldquo;I lost 50 pounds in 6 months&rdquo;; that ad is
          likely read as what buyers will generally achieve, and it should disclose the generally expected result. The
          FTC&apos;s health guidance says statements like &ldquo;Results not typical&rdquo; &ldquo;don&apos;t cure the deception&rdquo;. A
          generated body that changes shape across a cut makes the same promise, and no customer got that result.
        </p>
        <p>
          So {studio} writes fitness films about the training. The athlete looks the same in the first frame and the
          last. The film shows the session, the place, the kit and the product in use, and any result the brand can
          support is a line of text your team approved, set in the edit. A real result belongs to the real customer who
          got it, in their own photos, with their permission and with the result people generally get beside it. That
          material is yours, and whether it runs is your legal team&apos;s call.
        </p>
        <p>
          Creator-style ads follow the same line. A generated presenter delivers scripted ad lines and never a
          testimonial, as set out on <Link href="/ai-ugc-reels">AI UGC ads</Link>, and what a review-style video needs
          from a real customer is on <Link href="/ai-testimonial-videos">AI testimonial videos</Link>.
        </p>
      </GuideSection>

      <GuideSection id="cost" eyebrow="Price" title="What an AI fitness commercial costs" alt>
        <p>
          {priceLine('commercial')}. A brand film is quoted the same way. What you pay for is the work around each
          generation: the casting, the boards, the passes that keep a stride, a grip and a shoe right, and the edit,
          sound and grade.
        </p>
        <GuideTable
          caption={`What moves a ${studio} quote for a fitness, sportswear or outdoor film. The number itself comes from your brief.`}
          head={['What moves the quote', 'Why']}
          rows={[
            ['Athletes', 'Each recurring athlete is cast on a character sheet and checked in every take. Three athletes are three faces and three bodies to hold across the film.'],
            ['Sports and movements', 'A ridge run in a wide shot holds in fewer passes than a barbell in close-up. Each discipline brings its own checks, such as foot strike, grip or form.'],
            ['Locations', 'A trail, a studio, a track and a locker room are four worlds to design, and they have to match in light and grade.'],
            ['Product shots', 'Every product and colorway that appears in close-up is checked against your photos, and the product gets the most generation passes.'],
            ['Versions', 'Each cutdown, aspect ratio and alternative opening needs its own edit, mix and check.'],
            ['Review rounds', "Your coach's review of form and your legal team's review of claims each add a round."],
          ]}
        />
        <p>
          The schedule is set with you at the brief. Which lines of a filmed commercial&apos;s budget a generated one
          does not carry is in <Link href="/guides/ai-commercial-cost">how much an AI commercial costs</Link>.
        </p>
      </GuideSection>

      <GuideSection id="real-people" eyebrow="The condition" title="When a fitness film needs a camera">
        <p>
          {PRODUCTION.summary} A sponsored athlete, a head coach, a founder or your members can only appear as
          themselves in footage of them, and that takes a camera. {studio} tells their story with generated people,
          places and products instead.
        </p>
        <p>
          A generated athlete in a {studio} film is a cast member. They are never given a real athlete&apos;s name, never
          presented as a customer or a member, and the character sheet is checked before production so the face does not
          resemble anyone recognizable. A real person&apos;s face or voice is used only with their written consent; the
          consent and disclosure rules are in{' '}
          <Link href="/guides/ai-video-character-consistency">character consistency in AI video</Link>.
        </p>
      </GuideSection>

      <GuideFit
        title={`What a fitness or sportswear brand gets from ${studio}`}
        hire={[
          'A footwear or sportswear marketing lead with a launch date, final product photos and no shoot booked.',
          'An outdoor brand whose film lives on a ridge at first light, in weather and at altitude.',
          'A supplement or sports nutrition brand whose claim lines and disclaimers go through regulatory review before anything airs.',
          'A gym or studio group that wants a membership campaign told with generated athletes, with every rep reviewed by its own coaches.',
          'A founder of a DTC fitness brand who needs a brand film and the paid social cuts from the same film.',
        ]}
        get={[
          'A cast, a script and a shot list you approve before anything is generated.',
          'Athletes held across the film, with every stride, grip and face checked against the boards and generated again until it holds.',
          'Your shoe, garment or pack reproduced from your product images, with your real logo and on-screen text set in the edit from your files.',
          'Form shots reviewed by your coaches, and claim lines set word for word from what your legal or regulatory team approved.',
          'The master, the cutdowns and the aspect ratios each channel needs, cut from the same film.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-commercial-production', title: 'AI commercial production', note: 'The pipeline for any spot, and a 20-second fitness ad written out shot by shot.' },
          { href: '/ai-brand-film-agency', title: 'AI brand film production', note: 'When the film is about why the brand exists rather than one shoe or one offer.' },
          { href: '/guides/ai-video-character-consistency', title: 'Character consistency in AI video', note: 'How one athlete stays the same person in every shot and every photo.' },
          { href: '/guides/ai-commercial-product-accuracy', title: 'Product and label accuracy', note: 'The reference pack to send, and why a generator redraws your shoe in every frame.' },
          { href: '/ai-ugc-reels', title: 'AI UGC ads', note: 'Creator-style ads for Reels and TikTok, and why a generated presenter never gives a testimonial.' },
        ]}
      />

      <GuideCta
        title="Tell us about the athlete and the product"
        body="Send the product, the sport, where the film will run and the claims your team has approved."
      />
    </Guide>
  )
}
