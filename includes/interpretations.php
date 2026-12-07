<?php
declare(strict_types=1);

function astro_ordinal_suffix(int $n): string
{
    if ($n % 100 >= 11 && $n % 100 <= 13) return 'th';
    return match ($n % 10) {
        1 => 'st',
        2 => 'nd',
        3 => 'rd',
        default => 'th',
    };
}

function get_sign_tone(string $sign): array
{
    $tones = [
        'Aries' => [
            'style' => 'direct, pioneering, and unfiltered',
            'motivation' => 'initiating bold action and proving self-reliance',
            'expression' => 'with immediate candor, instinct, and fearless momentum',
            'gift' => 'decisive courage and an unshakeable willingness to begin',
            'shadow' => 'impatience when results unfold slowly or require negotiation',
            'elementalTone' => 'Cardinal Fire',
            'careerNote' => 'entrepreneurial initiative, rapid problem-solving, and independent leadership',
            'loveNote' => 'direct passion, mutual respect, and lively honesty without mixed signals',
            'everydayExample' => 'You prefer jumping straight into a challenge rather than waiting weeks for consensus, and people rely on your honesty.',
            'helpfulTip' => 'Give yourself a ten-second pause before reacting in heated moments so your boldness builds trust instead of friction.',
        ],
        'Taurus' => [
            'style' => 'grounded, sensory, and steadfast',
            'motivation' => 'building lasting stability and tangible beauty',
            'expression' => 'through calm consistency, patience, and tactile appreciation',
            'gift' => 'unwavering loyalty and quiet endurance under pressure',
            'shadow' => 'stubborn attachment to familiar routines even after they outlive their purpose',
            'elementalTone' => 'Fixed Earth',
            'careerNote' => 'long-term craftsmanship, finance, design, and steady resource stewardship',
            'loveNote' => 'devotion expressed through consistent presence, touch, and shared daily comfort',
            'everydayExample' => 'You take pride in finishing what you start, notice the quality of surroundings, and dislike unnecessary drama.',
            'helpfulTip' => 'Stay open to small gradual changes before life forces a sudden shift out of your comfort zone.',
        ],
        'Gemini' => [
            'style' => 'curious, articulate, and multifaceted',
            'motivation' => 'connecting ideas, perspectives, and people',
            'expression' => 'with agile wit, keen observation, and lively dialogue',
            'gift' => 'intellectual versatility and the knack for translating complex thoughts clearly',
            'shadow' => 'mental restlessness or scattering energy across too many parallel paths',
            'elementalTone' => 'Mutable Air',
            'careerNote' => 'communication, research, media, technology, and agile cross-disciplinary roles',
            'loveNote' => 'witty conversation, shared curiosity, and room for intellectual variety',
            'everydayExample' => 'You often juggle multiple interests at once, enjoy spirited banter, and quickly spot connections other people miss.',
            'helpfulTip' => 'Pick one or two priorities to bring across the finish line before starting the next fascinating project.',
        ],
        'Cancer' => [
            'style' => 'intuitive, protective, and deeply feeling',
            'motivation' => 'cultivating emotional sanctuary and enduring belonging',
            'expression' => 'through empathy, memory, and quiet devotion to loved ones',
            'gift' => 'emotional attunement and fierce care for what matters most',
            'shadow' => 'retreating behind protective walls when vulnerability feels risky',
            'elementalTone' => 'Cardinal Water',
            'careerNote' => 'mentoring, hospitality, human-centered design, architecture, and protective care',
            'loveNote' => 'attentive nurturing, emotional security, and deep loyalty to chosen family',
            'everydayExample' => 'You read the emotional mood of a room right away and remember thoughtful details about the people you care for.',
            'helpfulTip' => 'Say what you need clearly out loud instead of hoping loved ones will guess how you feel.',
        ],
        'Leo' => [
            'style' => 'radiant, generous, and expressive',
            'motivation' => 'creating wholeheartedly and inspiring warmth in others',
            'expression' => 'with dignified presence, humor, and unmistakable personal flair',
            'gift' => 'wholehearted loyalty and the courage to stand in authentic visibility',
            'shadow' => 'sensitivity to feeling unappreciated or clinging to pride',
            'elementalTone' => 'Fixed Fire',
            'careerNote' => 'creative direction, public leadership, teaching, and inspiring visibility',
            'loveNote' => 'warmhearted romance, pride in a partner, and generous emotional devotion',
            'everydayExample' => 'Your enthusiasm lifts a whole room, and you give generously when people show genuine warmth and respect.',
            'helpfulTip' => 'Remember that quiet appreciation is as real as applause—never let wounded pride stop you from sharing your heart.',
        ],
        'Virgo' => [
            'style' => 'discerning, methodical, and quietly devoted',
            'motivation' => 'refining raw potential into useful, coherent order',
            'expression' => 'through thoughtful observation, precision, and practical care',
            'gift' => 'editorial clarity and dependable stewardship of daily craft',
            'shadow' => 'harsh self-criticism or worrying over minor imperfections',
            'elementalTone' => 'Mutable Earth',
            'careerNote' => 'analysis, healthcare, editing, engineering, and detail-critical craft',
            'loveNote' => 'attentive acts of service, thoughtful listening, and steady everyday reliability',
            'everydayExample' => 'Friends come to you when they need an honest, well-organized plan or practical help fixing a messy situation.',
            'helpfulTip' => 'Treat yourself with the same patience and kindness you automatically extend to everyone else.',
        ],
        'Libra' => [
            'style' => 'diplomatic, aesthetic, and relationship-minded',
            'motivation' => 'creating balance, fairness, and graceful connection',
            'expression' => 'with poise, curiosity about others, and an eye for proportion',
            'gift' => 'the ability to bridge opposing views with tact and charm',
            'shadow' => 'hesitation when every path involves displeasing someone',
            'elementalTone' => 'Cardinal Air',
            'careerNote' => 'mediation, law, art direction, diplomacy, aesthetics, and client strategy',
            'loveNote' => 'harmonious partnership, mutual consideration, and refined shared culture',
            'everydayExample' => 'You naturally see both sides of an argument, value good taste, and feel unsettled when tension hangs unresolved.',
            'helpfulTip' => 'Make the honest choice you believe is right rather than delaying just to keep everybody temporarily pleased.',
        ],
        'Scorpio' => [
            'style' => 'perceptive, intense, and psychologically honest',
            'motivation' => 'uncovering hidden truth and experiencing deep transformation',
            'expression' => 'with quiet magnetism, focus, and zero tolerance for superficiality',
            'gift' => 'unflinching resilience and transformative emotional depth',
            'shadow' => 'guarded suspicion or holding tightly to unspoken grievances',
            'elementalTone' => 'Fixed Water',
            'careerNote' => 'psychology, investigative work, crisis strategy, finance, and deep research',
            'loveNote' => 'unspoken loyalty, emotional candor, and deeply transformative intimacy',
            'everydayExample' => 'Small talk drains you quickly, while honest one-on-one conversations and meaningful challenges bring you to life.',
            'helpfulTip' => 'Practice letting trusted people see your softer side without assuming vulnerability will be used against you.',
        ],
        'Sagittarius' => [
            'style' => 'expansive, philosophical, and candid',
            'motivation' => 'pursuing wisdom, freedom, and wider horizons',
            'expression' => 'with buoyant optimism, humor, and big-picture honesty',
            'gift' => 'an infectious sense of meaning that lifts people above petty concerns',
            'shadow' => 'overpromising or speaking bluntly before checking timing',
            'elementalTone' => 'Mutable Fire',
            'careerNote' => 'higher learning, publishing, international work, strategy, and mentorship',
            'loveNote' => 'friendship-first romance, shared exploration, and freedom to grow together',
            'everydayExample' => 'You thrive when learning something new, planning adventures, or seeing how everyday choices fit a bigger life purpose.',
            'helpfulTip' => 'Double-check practical details and follow through on small promises so your grand vision turns into real results.',
        ],
        'Capricorn' => [
            'style' => 'strategic, composed, and enduring',
            'motivation' => 'achieving mastery and building structures that outlast trends',
            'expression' => 'through quiet competence, dry wit, and measured determination',
            'gift' => 'self-discipline and calm authority when stakes are high',
            'shadow' => 'measuring personal worth strictly through external achievement',
            'elementalTone' => 'Cardinal Earth',
            'careerNote' => 'executive strategy, architecture, engineering, law, and lasting institutions',
            'loveNote' => 'steady commitment, long-range partnership planning, and dependable tenderness',
            'everydayExample' => 'While others panic under pressure, you quietly break big goals into sensible steps and deliver reliably.',
            'helpfulTip' => 'Schedule real rest and play without feeling you must earn every relaxing hour through hard work.',
        ],
        'Aquarius' => [
            'style' => 'original, independent, and future-oriented',
            'motivation' => 'reimagining systems and honoring authentic individuality',
            'expression' => 'with objective clarity, inventiveness, and principled curiosity',
            'gift' => 'visionary insight that spots patterns years ahead of consensus',
            'shadow' => 'emotional detachment or resisting helpful structure just to stay contrarian',
            'elementalTone' => 'Fixed Air',
            'careerNote' => 'technology, systems design, scientific inquiry, civic advocacy, and innovation',
            'loveNote' => 'intellectual companionship, mutual autonomy, and unprejudiced honesty',
            'everydayExample' => 'You question rules that do not make sense, connect naturally with diverse groups, and value personal freedom.',
            'helpfulTip' => 'Stay connected to your feelings and close relationships even when your mind is absorbed in big ideas.',
        ],
        'Pisces' => [
            'style' => 'imaginative, empathetic, and boundary-softening',
            'motivation' => 'sensing underlying unity, beauty, and compassion',
            'expression' => 'through poetic intuition, gentleness, and creative receptivity',
            'gift' => 'profound empathy and artistic sensitivity to unseen currents',
            'shadow' => 'absorbing surrounding stress or postponing firm practical boundaries',
            'elementalTone' => 'Mutable Water',
            'careerNote' => 'music, visual arts, counseling, healing professions, and imaginative writing',
            'loveNote' => 'tender compassion, poetic devotion, and gentle emotional attunement',
            'everydayExample' => 'You pick up unspoken moods instantly, recharge near art, music, or quiet nature, and forgive easily.',
            'helpfulTip' => 'Protect your time and energy with simple daily routines so other people’s stress does not overwhelm you.',
        ],
    ];
    return $tones[$sign] ?? $tones['Aries'];
}

function get_house_meta(int $houseNum): array
{
    $houses = [
        1  => ['title' => 'House of Self',        'plainTitle' => 'Self, Appearance & First Impressions',     'arena' => 'personal identity, physical energy, and first impressions',        'expression' => 'making this planet immediately noticeable in your posture, tone, and how you greet new situations'],
        2  => ['title' => 'House of Value',       'plainTitle' => 'Money, Values & Self-Worth',               'arena' => 'earned income, material security, self-worth, and practical talents', 'expression' => 'tying your confidence and stability directly to what you build, earn, and value consistently'],
        3  => ['title' => 'House of Mind',        'plainTitle' => 'Communication, Learning & Daily Life',     'arena' => 'everyday conversations, writing, siblings, and short trips',       'expression' => 'keeping your mind busy with reading, sharing ideas, and connecting with people around you'],
        4  => ['title' => 'House of Roots',       'plainTitle' => 'Home, Family & Private Roots',             'arena' => 'home life, family background, heritage, and private peace',        'expression' => 'shaping how you recharge behind closed doors and build a warm emotional foundation'],
        5  => ['title' => 'House of Creation',    'plainTitle' => 'Creativity, Romance & Fun',                'arena' => 'creative hobbies, dating, playfulness, children, and joy',         'expression' => 'inviting you to take heartfelt creative risks and enjoy life without overthinking'],
        6  => ['title' => 'House of Craft',       'plainTitle' => 'Work Habits, Health & Daily Routine',      'arena' => 'daily schedules, wellness, practical service, and daily craft',    'expression' => 'helping you feel your best when everyday routines, health habits, and work flow smoothly'],
        7  => ['title' => 'House of Partnership', 'plainTitle' => 'Marriage, Partnerships & Close Allies',    'arena' => 'committed love, business partnerships, marriage, and agreements',  'expression' => 'showing traits you admire in close partners and lessons you learn through teamwork'],
        8  => ['title' => 'House of Depth',       'plainTitle' => 'Deep Trust, Shared Resources & Renewal',   'arena' => 'deep emotional intimacy, shared finances, healing, and renewal',   'expression' => 'pulling you past small talk into fearless honesty, trust, and meaningful personal growth'],
        9  => ['title' => 'House of Horizon',     'plainTitle' => 'Travel, Higher Learning & Life Philosophy','arena' => 'higher education, travel, beliefs, and big-picture meaning',       'expression' => 'expanding your mind through new cultures, study, and searching for deeper truth'],
        10 => ['title' => 'House of Calling',     'plainTitle' => 'Career, Reputation & Public Impact',       'arena' => 'career direction, public reputation, leadership, and legacy',      'expression' => 'putting this planet front and center in your professional path and how the wider world knows you'],
        11 => ['title' => 'House of Community',   'plainTitle' => 'Friendships, Communities & Future Dreams', 'arena' => 'friend circles, teamwork, social causes, and long-term hopes',     'expression' => 'connecting your personal talents to supportive groups, allies, and shared goals'],
        12 => ['title' => 'House of Sanctuary',   'plainTitle' => 'Rest, Dreams & Inner Reflection',          'arena' => 'quiet solitude, dreams, subconscious habits, and compassion',      'expression' => 'working quietly behind the scenes, where rest, journaling, and intuition recharge your spirit'],
    ];
    return $houses[$houseNum] ?? $houses[1];
}

function get_dignity_plain_label(string $dignity): string
{
    return match ($dignity) {
        'Domicile'   => 'Domicile (Home Sign — Very Strong)',
        'Exaltation' => 'Exaltation (Honored Guest — Amplified)',
        'Detriment'  => 'Detriment (Unconventional — Works Harder)',
        'Fall'       => 'Fall (Sensitive — Learns Through Growth)',
        default      => 'Neutral (Balanced Expression)',
    };
}

function get_aspect_plain_badge(string $type): string
{
    return match ($type) {
        'Conjunction' => 'Blended Energy (Strong Focus)',
        'Trine'       => 'Natural Flow (Easy Talent)',
        'Sextile'     => 'Helpful Link (Opportunity)',
        'Square'      => 'Creative Friction (Motivates Action)',
        'Opposition'  => 'Balancing Mirror (Needs Harmony)',
        default       => 'Planetary Link',
    };
}

function get_planet_lens(string $planet): array
{
    $lenses = [
        'Sun'     => ['role' => 'Core Identity & Life Purpose',         'plainSubtitle' => 'Your main personality, willpower, and what makes you feel truly alive',     'verb' => 'conscious vitality, confidence, and central life purpose shine brightest'],
        'Moon'    => ['role' => 'Emotional Instincts & Inner Comfort',  'plainSubtitle' => 'Your private feelings, gut instincts, and what you need to feel safe',       'verb' => 'emotional nourishment, instinctive security, and private memory center'],
        'Mercury' => ['role' => 'Thought Process & Communication',      'plainSubtitle' => 'How you think, learn, make decisions, and talk with others',                 'verb' => 'analytical focus, curiosity, writing, and daily exchanges concentrate'],
        'Venus'   => ['role' => 'Affection, Harmony & Personal Values', 'plainSubtitle' => 'How you love, what attracts you, and what brings you joy and beauty',        'verb' => 'pleasure, social grace, artistic sensibility, and relational harmony flourish'],
        'Mars'    => ['role' => 'Drive, Courage & Initiative',          'plainSubtitle' => 'How you take action, pursue goals, and handle frustration',                  'verb' => 'ambition, decisive action, courage, and boundary-setting mobilize'],
        'Jupiter' => ['role' => 'Growth, Wisdom & Opportunity',         'plainSubtitle' => 'Where luck, optimism, learning, and big opportunities open up',              'verb' => 'expansion, generosity, good fortune, and philosophical optimism open up'],
        'Saturn'  => ['role' => 'Discipline, Mastery & Long-Term Craft', 'plainSubtitle' => 'Where you build patience, responsibility, and lasting achievement',         'verb' => 'accountability, patient structure, resilience, and earned authority build over time'],
        'Uranus'  => ['role' => 'Originality & Independence',           'plainSubtitle' => 'How you innovate, break old routines, and express your unique streak',       'verb' => 'unconventional breakthroughs, autonomy, and sudden insight spark change'],
        'Neptune' => ['role' => 'Imagination, Idealism & Intuition',    'plainSubtitle' => 'Your dreams, creativity, empathy, and spiritual sensitivity',                'verb' => 'creative dreaming, empathy, idealism, and subtle intuition dissolve rigid limits'],
        'Pluto'   => ['role' => 'Deep Renewal & Resilience',            'plainSubtitle' => 'How you transform after major life chapters and tap inner strength',         'verb' => 'profound transformation, emotional intensity, and quiet regeneration unfold'],
    ];
    return $lenses[$planet] ?? ['role' => 'Planetary Archetype', 'plainSubtitle' => 'Core planetary quality', 'verb' => 'planetary themes express visibly'];
}

function interpret_planet_detailed(array $planet): array
{
    $t = get_sign_tone($planet['sign']);
    $name = $planet['planet'];
    $sign = $planet['sign'];
    $lens = get_planet_lens($name);

    $text = match ($name) {
        'Sun'     => "With your Sun in {$sign} ({$t['elementalTone']}), your conscious identity is anchored in being {$t['style']}. You feel most energized when {$t['motivation']}, expressing yourself {$t['expression']}. Your natural superpower is {$t['gift']}, while your biggest growth edge is handling {$t['shadow']}.",
        'Moon'    => "A Moon in {$sign} shapes an emotional world that is {$t['style']}. Deep down, your instincts crave {$t['motivation']}, and you process feelings {$t['expression']}. In close relationships, your emotional strength is {$t['gift']}; under stress, watch out for {$t['shadow']}.",
        'Mercury' => "Mercury in {$sign} shapes how you gather information, solve problems, and speak. Your thinking style is {$t['style']}, drawn toward {$t['motivation']}. In conversation and writing, you communicate {$t['expression']}, bringing {$t['gift']} while guarding against {$t['shadow']}.",
        'Venus'   => "Venus in {$sign} guides how you show affection, build friendships, and enjoy life. Your heart leans {$t['style']}, valuing {$t['motivation']}. You express care {$t['expression']}, offering loved ones {$t['gift']} while learning to balance {$t['shadow']}.",
        'Mars'    => "Mars in {$sign} fuels your motivation, energy levels, and courage. When chasing a goal or standing up for yourself, your approach is {$t['style']}, energized by {$t['motivation']}. You take action {$t['expression']}, backed by {$t['gift']}, though frustration can look like {$t['shadow']}.",
        'Jupiter' => "Jupiter in {$sign} highlights where confidence and good opportunities expand naturally. Your approach to growth is {$t['style']}, finding meaning through {$t['motivation']}. Doors open most easily when you act {$t['expression']}, sharing {$t['gift']} without drifting into {$t['shadow']}.",
        'Saturn'  => "Saturn in {$sign} shows where life asks for steady effort, patience, and maturity. Your relationship with responsibility is {$t['style']}, growing stronger through {$t['motivation']}. Over the years, you earn deep respect {$t['expression']}, turning {$t['shadow']} into {$t['gift']}.",
        'Uranus'  => "Uranus in {$sign} blends generational change with your personal need for freedom. Where routines feel outdated, your instinct is {$t['style']}, sparked by {$t['motivation']}. Through its house and aspects, you innovate {$t['expression']}, contributing {$t['gift']}.",
        'Neptune' => "Neptune in {$sign} colors your imagination and intuition with a tone that is {$t['style']}. Your creative ideals gravitate toward {$t['motivation']}, sensing subtle feelings {$t['expression']}. Pairing {$t['gift']} with common-sense boundaries keeps you grounded.",
        'Pluto'   => "Pluto in {$sign} reflects a deep, generational theme of renewal that turns personal through its house and aspects. During major life transitions, your resilience is {$t['style']}, driven by {$t['motivation']}. You rebuild {$t['expression']}, drawing on {$t['gift']}.",
        default   => "{$name} in {$sign} expresses {$t['style']} qualities.",
    };

    $decan = (int)($planet['decan'] ?? 1);
    $decanRuler = (string)($planet['decanRuler'] ?? 'Mars');
    $decanLens = strtolower(get_planet_lens($decanRuler)['role']);
    $decanNote = "Sub-tone (Decan {$decan} of {$sign}): Adds a gentle {$decanRuler} flavor, blending extra {$decanLens} into how you express {$sign}.";

    $dignity = (string)($planet['dignity'] ?? 'Peregrine');
    $dignityNote = match ($dignity) {
        'Domicile'   => 'Strong & Natural Fit (Domicile): Because this planet rules this sign, its traits flow easily and confidently without second-guessing.',
        'Exaltation' => 'Elevated Strength (Exaltation): Like an honored guest, this planet operates at high clarity, bringing out the noblest qualities of the sign.',
        'Detriment'  => 'Unconventional Blend (Detriment): This planet works outside its usual comfort zone, often giving you original, creative workarounds rather than textbook reactions.',
        'Fall'       => 'Growth-Focused Blend (Fall): Expressing this planet takes a little extra conscious practice, which builds remarkable empathy and wisdom over time.',
        default      => null,
    };

    $houseContext = null;
    if (!empty($planet['house'])) {
        $hNum = (int)$planet['house'];
        $hMeta = get_house_meta($hNum);
        $houseContext = "Life Area — House {$hNum} ({$hMeta['plainTitle']}): Here, your {$lens['verb']}. In plain terms, this shows up around {$hMeta['arena']}—{$hMeta['expression']}.";
    }

    $retrogradeNote = null;
    if (!empty($planet['isRetrograde'])) {
        $spd = number_format(abs((float)($planet['speedDegPerDay'] ?? 0.0)), 2);
        $retrogradeNote = "Retrograde (℞): Moving backward in the sky ({$spd}°/day) from Earth’s view. This doesn’t mean anything is “broken”—it simply means your {$name} energy works more privately and thoughtfully first before you share it outwardly.";
    }

    return [
        'role' => $lens['role'],
        'plainSubtitle' => $lens['plainSubtitle'],
        'text' => $text,
        'everydayExample' => $t['everydayExample'],
        'helpfulTip' => $t['helpfulTip'],
        'decanNote' => $decanNote,
        'dignityNote' => $dignityNote,
        'houseContext' => $houseContext,
        'retrogradeNote' => $retrogradeNote,
    ];
}

function interpret_planet_in_sign(array $planet): string
{
    $d = interpret_planet_detailed($planet);
    $parts = [$d['text']];
    if ($d['houseContext']) $parts[] = $d['houseContext'];
    if ($d['retrogradeNote']) $parts[] = $d['retrogradeNote'];
    return implode(' ', $parts);
}

function interpret_rising_sign(string $sign): string
{
    $t = get_sign_tone($sign);
    return "With {$sign} rising on the eastern horizon when you were born, people immediately sense a tone that is {$t['style']}. Before anyone learns your Sun or Moon sign, they see you act {$t['expression']}. Think of your Rising Sign as the front door of your chart—it sets the style for how you approach new experiences using {$t['gift']}, while reminding you to watch for {$t['shadow']}.";
}

function interpret_lunar_phase(string $phaseName, float $angleDeg): string
{
    $degInt = (int)round($angleDeg);
    return match ($phaseName) {
        'New Moon'        => "Born near a New Moon ({$degInt}° Sun–Moon angle), you carry fresh-start energy—thriving when launching new ideas and trusting your gut instinct.",
        'Waxing Crescent' => "Born under a Waxing Crescent Moon ({$degInt}° angle), you combine fresh enthusiasm with quiet determination to push past early obstacles.",
        'First Quarter'   => "Born at the First Quarter Moon ({$degInt}° angle), you are built for turning challenges into concrete action and measurable progress.",
        'Waxing Gibbous'  => "Born under a Waxing Gibbous Moon ({$degInt}° angle), you naturally love refining skills, improving systems, and making things work better.",
        'Full Moon'       => "Born near a Full Moon ({$degInt}° angle), relationships act like a vivid mirror—helping you balance your own goals with other people’s perspectives.",
        'Waning Gibbous'  => "Born under a Waning Gibbous Moon ({$degInt}° angle), you naturally gather life lessons and enjoy sharing practical wisdom as a mentor or friend.",
        'Last Quarter'    => "Born at the Last Quarter Moon ({$degInt}° angle), you question outdated habits thoughtfully and reshape traditions into what truly fits you.",
        'Waning Crescent' => "Born under a Waning Crescent Moon ({$degInt}° angle), you possess deep reflection, strong intuition, and a gift for bringing chapters to peaceful closure.",
        default           => "Your birth Moon phase ({$phaseName}) shapes how your conscious goals and emotional instincts work together.",
    };
}

function interpret_lunar_nodes(array $northNode, array $southNode): string
{
    $nnTone = get_sign_tone($northNode['sign']);
    $snTone = get_sign_tone($southNode['sign']);
    $houseClause = '';
    if (!empty($northNode['house'])) {
        $hNum = (int)$northNode['house'];
        $hMeta = get_house_meta($hNum);
        $houseClause = " In House {$hNum} ({$hMeta['plainTitle']}), you grow fastest whenever you lean bravely into {$hMeta['arena']}.";
    }
    return "In plain English, your North Node ({$northNode['sign']}) shows the direction where life invites you to grow—learning to be more {$nnTone['style']} and centered on {$nnTone['motivation']}. Your South Node ({$southNode['sign']}) represents habits that already feel easy ({$snTone['gift']}), which serve you best when you don’t let {$snTone['shadow']} keep you stuck on autopilot.{$houseClause}";
}

function interpret_part_of_fortune(array $pof, ?bool $isDayChart): string
{
    $t = get_sign_tone($pof['sign']);
    $sect = $isDayChart === null ? '' : ($isDayChart ? ' (using the daytime birth formula)' : ' (using the nighttime birth formula)');
    $houseNote = '';
    if (!empty($pof['house'])) {
        $hNum = (int)$pof['house'];
        $hMeta = get_house_meta($hNum);
        $houseNote = " Placed in House {$hNum} ({$hMeta['plainTitle']}), natural luck and satisfaction flow around {$hMeta['arena']}.";
    }
    return "Your Part of Fortune in {$pof['sign']}{$sect} points to your natural \"sweet spot\" in life—things click smoothly when you embrace {$t['motivation']}.{$houseNote}";
}

function interpret_chart_ruler(array $chart): ?string
{
    if (empty($chart['chartRuler']) || empty($chart['ascendant'])) return null;
    $r = $chart['chartRuler'];
    $t = get_sign_tone($r['sign']);
    $houseText = '';
    if (!empty($r['house'])) {
        $hNum = (int)$r['house'];
        $hMeta = get_house_meta($hNum);
        $houseText = " in House {$hNum} ({$hMeta['plainTitle']})";
    }
    return "Because {$chart['ascendant']['sign']} is your Rising Sign, {$r['planet']} acts as your Chart Ruler—essentially the “captain” steering your birth chart. Sitting in {$r['sign']}{$houseText}, it focuses your life energy on {$t['motivation']}, expressed {$t['expression']}.";
}

function interpret_hemispheres(array $chart): ?string
{
    if (empty($chart['hemispheresCount'])) return null;
    $h = $chart['hemispheresCount'];
    if ($h['Eastern'] > $h['Western']) {
        $ew = "Self-Driven Focus ({$h['Eastern']} East vs. {$h['Western']} West): You prefer taking charge and shaping outcomes directly rather than waiting on others.";
    } elseif ($h['Western'] > $h['Eastern']) {
        $ew = "Relationship & Teamwork Focus ({$h['Western']} West vs. {$h['Eastern']} East): Many of your biggest milestones arrive through partnerships, clients, and collaboration.";
    } else {
        $ew = "Balanced Independence & Teamwork ({$h['Eastern']} East / {$h['Western']} West): You switch comfortably between working solo and teaming up.";
    }

    if ($h['Southern'] > $h['Northern']) {
        $ns = "Public & Career Visibility ({$h['Southern']} Top vs. {$h['Northern']} Bottom): Your energy leans outward toward community, goals, and career achievement.";
    } elseif ($h['Northern'] > $h['Southern']) {
        $ns = "Private Roots & Inner Life ({$h['Northern']} Bottom vs. {$h['Southern']} Top): Your deepest fulfillment comes from home, family, inner peace, and quiet mastery.";
    } else {
        $ns = "Balanced Private & Public Life ({$h['Northern']} Bottom / {$h['Southern']} Top): You invest evenly in home foundations and outward career goals.";
    }

    return "{$ew} {$ns}";
}

function interpret_house_detailed(array $cusp): string
{
    $hMeta = get_house_meta((int)$cusp['house']);
    $t = get_sign_tone($cusp['sign']);
    $rulerPlacement = !empty($cusp['rulerHouse'])
        ? " Its “manager” planet ({$cusp['ruler']}) sits in {$cusp['rulerSign']} inside House {$cusp['rulerHouse']}, tying " . strtolower($hMeta['plainTitle']) . " directly to " . strtolower(get_house_meta((int)$cusp['rulerHouse'])['plainTitle']) . "."
        : " Its “manager” planet is {$cusp['ruler']} in {$cusp['rulerSign']}.";
    $occupantNote = !empty($cusp['planets'])
        ? " Because " . implode(', ', $cusp['planets']) . " sit right inside this house, this area is an active priority throughout your life."
        : " Even with no planets inside this house, you naturally handle it in a {$t['style']} way.";

    return "Governs {$hMeta['arena']}. With {$cusp['sign']} leading this house, you approach these areas {$t['expression']}.{$rulerPlacement}{$occupantNote}";
}

function describe_aspect_pair(array $aspect): string
{
    $pair = [$aspect['planetA'], $aspect['planetB']];
    sort($pair);
    $key = implode('-', $pair);

    $specificPairs = [
        'Moon-Sun' => [
            'fused' => 'Your goals (Sun) and your feelings (Moon) pull in the exact same direction—giving clear intuition about what you want and how you feel.',
            'harmonious' => 'What you want to achieve in life and what makes you feel emotionally happy support each other smoothly.',
            'dynamic' => 'Sometimes your head/ambition (Sun) wants one thing while your heart/mood (Moon) needs another—learning to honor both brings deep self-awareness.',
        ],
        'Mercury-Sun' => [
            'fused' => 'Your voice and ideas sit front and center in your personality; thinking, writing, and speaking are core to who you are.',
            'harmonious' => 'Clear thinking reinforces your confidence effortlessly.',
            'dynamic' => 'Lively debate keeps your ideas sharp and well-tested.',
        ],
        'Sun-Venus' => [
            'fused' => 'Warmth, charm, and an appreciation for beauty blend straight into your personality, making people feel welcome around you.',
            'harmonious' => 'Social grace, kindness, and creative taste come naturally, helping you build warm friendships and romance.',
            'dynamic' => 'Learning to balance keeping the peace with standing up for your true desires deepens both your love life and creativity.',
        ],
        'Mars-Sun' => [
            'fused' => 'Confidence and drive team up strongly—when you set your sights on something, people immediately notice your stamina and determination.',
            'harmonious' => 'Your willpower turns smoothly into practical, confident action without unnecessary burnout.',
            'dynamic' => 'Strong drive meets bold independence; channeling passion into focused goals keeps impatience from getting in your way.',
        ],
        'Jupiter-Sun' => [
            'fused' => 'Natural optimism, generosity, and big-picture confidence expand your presence and attract helpful people.',
            'harmonious' => 'Positive outlook and steady faith in growth bring mentors, travel, and broad opportunities.',
            'dynamic' => 'Big dreams push you beyond comfort zones—reminding you to pair bold leaps with realistic daily planning.',
        ],
        'Saturn-Sun' => [
            'fused' => 'Quiet integrity, reliability, and high personal standards grow stronger every decade—turning early self-pressure into lasting respect.',
            'harmonious' => 'Steady self-discipline helps you transform ambitious goals into real, durable achievements.',
            'dynamic' => 'You may feel extra pressure to prove yourself early in life; patient consistency turns self-doubt into rock-solid confidence.',
        ],
        'Moon-Venus' => [
            'fused' => 'Gentle emotional warmth pairs with natural charm, creating affectionate, comforting relationships and a love of beauty at home.',
            'harmonious' => 'Caring instincts and easy diplomacy help you nurture peaceful homes and sincere bonds.',
            'dynamic' => 'Balancing deep emotional sensitivity with relationship harmony teaches healthy boundaries alongside genuine kindness.',
        ],
        'Mars-Moon' => [
            'fused' => 'Your feelings turn quickly into protective action—when you care, your passion and gut courage leave zero doubt.',
            'harmonious' => 'Emotional instincts and courageous follow-through cooperate smoothly when defending what matters.',
            'dynamic' => 'Quick emotional reactions can spark impatient responses; taking a brief breath turns fiery feelings into steady courage.',
        ],
        'Moon-Saturn' => [
            'fused' => 'Deep emotional loyalty and protective self-control run strong—allowing loved ones in gently softens inner pressure.',
            'harmonious' => 'Calm emotional steadiness makes you a dependable rock that friends and family trust in tough times.',
            'dynamic' => 'Keeping feelings guarded can feel safer at first; trusting close allies with vulnerability unlocks lasting emotional peace.',
        ],
        'Mercury-Venus' => [
            'fused' => 'Tactful words and artistic taste color your speech and writing with natural warmth and diplomacy.',
            'harmonious' => 'Warm phrasing and genuine curiosity help soothe conflicts and put feelings into clear words.',
            'dynamic' => 'Honest clarity and diplomatic grace keep each other lively.',
        ],
        'Mars-Mercury' => [
            'fused' => 'Quick thinking, sharp wit, and direct honesty—especially strong when paired with patient listening.',
            'harmonious' => 'Clear thinking and fast follow-through work together briskly to turn ideas into finished plans.',
            'dynamic' => 'Fast, assertive thoughts make you a sharp problem-solver; mindful pacing keeps blunt words from hurting feelings unintentionally.',
        ],
        'Mars-Venus' => [
            'fused' => 'Vivid romantic spark blending passionate drive with heartfelt charm and creative energy.',
            'harmonious' => 'Passion and affection stay balanced, supporting healthy attraction, creativity, and playful romance.',
            'dynamic' => 'Lively pull between independence and closeness keeps relationships exciting while teaching give-and-take.',
        ],
        'Jupiter-Saturn' => [
            'fused' => 'Big vision and grounded realism sit side by side—able to build ambitious projects on solid foundations.',
            'harmonious' => 'Measured optimism balances bold growth with practical timing across work and personal goals.',
            'dynamic' => 'Pushing between dreaming big and playing it safe teaches smart timing across major life milestones.',
        ],
    ];

    $badge = get_aspect_plain_badge($aspect['type']);
    if (isset($specificPairs[$key])) {
        $entry = $specificPairs[$key];
        $text = $aspect['type'] === 'Conjunction'
            ? $entry['fused']
            : (($aspect['nature'] ?? '') === 'Harmonious' ? $entry['harmonious'] : $entry['dynamic']);
        return "{$text} (Strength: {$aspect['formattedOrb']} off exact · {$badge})";
    }

    $verb = match ($aspect['type']) {
        'Conjunction' => 'blends directly together with',
        'Sextile'     => 'creates a helpful teamwork link with',
        'Square'      => 'pushes growth through friction with',
        'Trine'       => 'flows easily alongside',
        'Opposition'  => 'acts as a balancing mirror with',
        default       => 'interacts with',
    };
    $roleA = strtolower(get_planet_lens($aspect['planetA'])['role']);
    $roleB = strtolower(get_planet_lens($aspect['planetB'])['role']);
    return "{$aspect['planetA']} {$verb} {$aspect['planetB']} ({$aspect['formattedOrb']} off exact), connecting {$roleA} with {$roleB}.";
}

function describe_angle_aspect(array $aspect): string
{
    $targetDesc = $aspect['angleName'] === 'Ascendant'
        ? 'your outer personality, energy, and first impressions'
        : 'your career path, reputation, and public goals';
    $verb = $aspect['type'] === 'Conjunction'
        ? 'sits right on'
        : (($aspect['nature'] ?? '') === 'Harmonious' ? 'supports and boosts' : 'challenges and sharpens');
    return "{$aspect['planet']} {$verb} {$targetDesc} ({$aspect['formattedOrb']} off exact), making {$aspect['planet']}’s style very noticeable in how people experience you.";
}

function synthesize_natal_reading(array $chart): array
{
    $byPlanet = [];
    foreach ($chart['planets'] as $p) {
        $byPlanet[$p['planet']] = $p;
    }
    $sun     = $byPlanet['Sun'];
    $moon    = $byPlanet['Moon'];
    $mercury = $byPlanet['Mercury'];
    $venus   = $byPlanet['Venus'];
    $mars    = $byPlanet['Mars'];
    $jupiter = $byPlanet['Jupiter'];
    $saturn  = $byPlanet['Saturn'];

    $sunT    = get_sign_tone($sun['sign']);
    $moonT   = get_sign_tone($moon['sign']);
    $mercT   = get_sign_tone($mercury['sign']);
    $venusT  = get_sign_tone($venus['sign']);
    $marsT   = get_sign_tone($mars['sign']);
    $jupT    = get_sign_tone($jupiter['sign']);
    $saturnT = get_sign_tone($saturn['sign']);

    $elements = $chart['elementsCount'] ?? ['Fire' => 0, 'Earth' => 0, 'Air' => 0, 'Water' => 0];
    arsort($elements);
    $elemKeys = array_keys($elements);
    $dominantElement = $elemKeys[0];
    $dominantElementCount = $elements[$dominantElement];
    $leastElement = $elemKeys[count($elemKeys) - 1];
    $leastElementCount = $elements[$leastElement];

    $modalities = $chart['modalitiesCount'] ?? ['Cardinal' => 0, 'Fixed' => 0, 'Mutable' => 0];
    arsort($modalities);
    $modKeys = array_keys($modalities);
    $dominantModality = $modKeys[0];
    $dominantModalityCount = $modalities[$dominantModality];

    $elementPlain = [
        'Fire'  => 'Fire (passionate, enthusiastic, and action-ready)',
        'Earth' => 'Earth (practical, steady, and grounded)',
        'Air'   => 'Air (curious, social, and idea-driven)',
        'Water' => 'Water (empathetic, intuitive, and deeply feeling)',
    ];
    $modalityPlain = [
        'Cardinal' => 'Cardinal (self-starter energy that loves initiating new chapters)',
        'Fixed'    => 'Fixed (loyal, determined energy that finishes what it starts)',
        'Mutable'  => 'Mutable (flexible, adaptable energy that adjusts smoothly to change)',
    ];

    $pol = $chart['polaritiesCount'] ?? ['Yang' => 5, 'Yin' => 5];
    $polaritySummary = $pol['Yang'] >= $pol['Yin']
        ? "outward & action-oriented ({$pol['Yang']} Active vs {$pol['Yin']} Reflective placements)"
        : "reflective & receptive ({$pol['Yin']} Reflective vs {$pol['Yang']} Active placements)";

    $sectText = '';
    if ($chart['isDayChart'] !== null) {
        $sectText = $chart['isDayChart']
            ? 'You were born during daylight hours (a Day Chart), which tends to bring your outward goals and leadership qualities into clearer public view.'
            : 'You were born at night (a Night Chart), which deepens your intuition, inner emotional awareness, and thoughtful reflection.';
    }

    $lp = $chart['lunarPhase'] ?? ['name' => 'Lunar Phase', 'illuminationPct' => 50];
    $cosmicOverview = trim("{$sectText} Born during a {$lp['name']} ({$lp['illuminationPct']}% lunar brightness), your chart leans most strongly toward {$elementPlain[$dominantElement]} ({$dominantElementCount} out of 10 placements) and {$modalityPlain[$dominantModality]} ({$dominantModalityCount}/10). Overall, your balance is {$polaritySummary}.");

    $risingClause = !empty($chart['ascendant'])
        ? "and come across outwardly through a {$chart['ascendant']['sign']} Rising sign (" . get_sign_tone($chart['ascendant']['sign'])['style'] . ")"
        : "while your Rising Sign requires an exact birth time";

    $tightestAspect = $chart['aspects'][0] ?? null;
    $tightestClause = $tightestAspect
        ? " Your strongest planetary connection is {$tightestAspect['planetA']} " . strtolower($tightestAspect['type']) . " {$tightestAspect['planetB']} ({$tightestAspect['formattedOrb']} orb), making that blend a signature part of your personality."
        : '';

    $corePersonality = "Your core identity pairs a {$sun['sign']} Sun with a {$moon['sign']} Moon, {$risingClause}. In everyday life, you are energized by {$sunT['motivation']}, moving {$sunT['expression']}.{$tightestClause}";

    $moonHouseClause = '';
    if (!empty($moon['house'])) {
        $mh = get_house_meta((int)$moon['house']);
        $moonHouseClause = " Because it sits in House {$moon['house']} ({$mh['plainTitle']}), your moods connect closely with {$mh['arena']}.";
    }
    $elementMatchClause = $sun['element'] !== $moon['element']
        ? " Having your Sun in {$sun['element']} and Moon in {$moon['element']} means your public drive and private feelings have slightly different styles—honoring both brings deep balance."
        : " Having both Sun and Moon in {$sun['element']} means your outer choices and gut feelings naturally agree.";

    $emotionalPatterns = "Emotionally, your {$moon['sign']} Moon needs {$moonT['motivation']} to feel truly calm and settled.{$moonHouseClause} While your Sun pursues {$sunT['style']} goals, your inner self recharges {$moonT['expression']}.{$elementMatchClause}";

    $mercRetroClause = !empty($mercury['isRetrograde'])
        ? ' Because Mercury was retrograde at birth, you think things through carefully before speaking and often do your sharpest thinking in writing or quiet review.'
        : ' Direct Mercury energy supports quick, clear everyday conversation.';

    $communicationStyle = "Mercury in {$mercury['sign']}" . (!empty($mercury['isRetrograde']) ? ' (Retrograde)' : '') . " gives you a mind that is {$mercT['style']}. You organize thoughts {$mercT['expression']}, excelling at {$mercT['gift']}.{$mercRetroClause}";

    $loveAndRelationships = "In love and close friendships, Venus in {$venus['sign']} looks for {$venusT['loveNote']}. Paired with Mars in {$mars['sign']}, affection and drive show {$marsT['expression']}. Relationships flourish when partners appreciate {$venusT['gift']} while giving both closeness and space to grow.";

    $mcContext = !empty($chart['midheaven'])
        ? "Your Midheaven (career peak) in {$chart['midheaven']['sign']} points your public path toward " . get_sign_tone($chart['midheaven']['sign'])['careerNote'] . ", while "
        : '';
    $careerAndAmbitions = "{$mcContext}Mars in {$mars['sign']} energizes {$marsT['careerNote']}. Saturn in {$saturn['sign']} rewards patience around {$saturnT['motivation']}, and Jupiter in {$jupiter['sign']} opens doors whenever you share {$jupT['gift']}.";

    $karmicAndNodes = interpret_lunar_nodes($chart['northNode'], $chart['southNode']);
    if (!empty($chart['partOfFortune'])) {
        $karmicAndNodes .= ' ' . interpret_part_of_fortune($chart['partOfFortune'], $chart['isDayChart']);
    }

    $harmoniousCount = count(array_filter($chart['aspects'], fn($a) => ($a['nature'] ?? '') === 'Harmonious'));
    $dynamicCount = count(array_filter($chart['aspects'], fn($a) => ($a['nature'] ?? '') === 'Dynamic'));
    $retroPlanets = array_values(array_map(fn($p) => $p['planet'], array_filter($chart['planets'], fn($p) => !empty($p['isRetrograde']))));

    $strengths = [
        "{$sun['sign']} Sun strength: " . ucfirst($sunT['gift']) . '.',
        "{$moon['sign']} Moon empathy: " . ucfirst($moonT['gift']) . '.',
        "Strong {$dominantElement} balance ({$dominantElementCount}/10 placements) giving natural confidence in " . strtolower($dominantElement) . ' qualities.',
        $harmoniousCount >= $dynamicCount
            ? "{$harmoniousCount} harmonious aspects giving smooth natural teamwork between different parts of your personality."
            : "{$dynamicCount} dynamic aspects fueling strong ambition, grit, and creative problem-solving.",
    ];

    $challenges = [
        "{$sun['sign']} Sun blind spot: Watch out for {$sunT['shadow']}.",
        "{$moon['sign']} Moon habit: Notice when stress pulls you toward {$moonT['shadow']}.",
        "Quieter {$leastElement} energy ({$leastElementCount}/10 placements) that improves with deliberate practice.",
        count($retroPlanets) > 0
            ? 'Being patient with ' . count($retroPlanets) . ' reflective retrograde planet' . (count($retroPlanets) > 1 ? 's' : '') . ' (' . implode(', ', $retroPlanets) . ') instead of overthinking.'
            : 'Remembering to slow down and check in emotionally instead of rushing ahead nonstop.',
    ];

    $anchorLesson = $tightestAspect
        ? "{$tightestAspect['planetA']} and {$tightestAspect['planetB']}"
        : "your {$moon['sign']} Moon";
    $personalGrowthThemes = "Over time, your growth comes from pairing your {$sun['sign']} desire for {$sunT['motivation']} with Saturn in {$saturn['sign']}’s patience around {$saturnT['gift']}. Practicing your quieter {$leastElement} side—and working consciously with {$anchorLesson}—turns natural talent into lasting wisdom.";

    return [
        'cosmicOverview' => $cosmicOverview,
        'corePersonality' => $corePersonality,
        'emotionalPatterns' => $emotionalPatterns,
        'communicationStyle' => $communicationStyle,
        'loveAndRelationships' => $loveAndRelationships,
        'careerAndAmbitions' => $careerAndAmbitions,
        'karmicAndNodes' => $karmicAndNodes,
        'strengths' => $strengths,
        'challenges' => $challenges,
        'personalGrowthThemes' => $personalGrowthThemes,
    ];
}

function generate_plain_english_summary(array $chart, string $mode = 'detailed'): string
{
    $byPlanet = [];
    foreach ($chart['planets'] as $p) {
        $byPlanet[$p['planet']] = $p;
    }
    $sun     = $byPlanet['Sun'];
    $moon    = $byPlanet['Moon'];
    $mercury = $byPlanet['Mercury'];
    $venus   = $byPlanet['Venus'];
    $mars    = $byPlanet['Mars'];
    $jupiter = $byPlanet['Jupiter'];
    $saturn  = $byPlanet['Saturn'];

    $sunT   = get_sign_tone($sun['sign']);
    $moonT  = get_sign_tone($moon['sign']);
    $mercT  = get_sign_tone($mercury['sign']);
    $venusT = get_sign_tone($venus['sign']);
    $marsT  = get_sign_tone($mars['sign']);
    $jupT   = get_sign_tone($jupiter['sign']);
    $satT   = get_sign_tone($saturn['sign']);
    $nnT    = get_sign_tone($chart['northNode']['sign']);

    $elements = $chart['elementsCount'] ?? ['Fire' => 0, 'Earth' => 0, 'Air' => 0, 'Water' => 0];
    arsort($elements);
    $elemKeys = array_keys($elements);
    $topEl = $elemKeys[0];
    $topElCount = $elements[$topEl];
    $elementSummary = [
        'Fire'  => 'warm, enthusiastic, and action-oriented',
        'Earth' => 'grounded, practical, and dependable',
        'Air'   => 'curious, communicative, and thoughtful',
        'Water' => 'empathetic, intuitive, and emotionally deep',
    ];

    $label = !empty($chart['input']['name']) ? ($chart['input']['name'] . '’s') : 'YOUR';
    $timeInfo = !empty($chart['input']['unknown_time'])
        ? 'birth time unknown'
        : ($chart['input']['birth_time'] . ' ' . $chart['input']['timezone']);

    $lines = [
        strtoupper($label) . ' PLAIN-ENGLISH BIRTH CHART GUIDE',
        'Born ' . $chart['input']['birth_date'] . ' (' . $timeInfo . ') in ' . $chart['input']['city'] . ', ' . $chart['input']['country'],
        '',
        '1. THE BIG PICTURE',
        "Think of your birth chart as a snapshot of the sky the moment you arrived. Overall, your chart leans heavily toward {$topEl} energy ({$topElCount} of 10 planets), which makes your everyday personality feel naturally {$elementSummary[$topEl]}.",
        '',
        '2. WHO YOU ARE AT YOUR CORE (Sun in ' . $sun['sign'] . ($sun['house'] ? ', House ' . $sun['house'] : '') . ')',
        "Your Sun Sign is the heart of who you are. With a {$sun['sign']} Sun, you are {$sunT['style']}, and you feel happiest when {$sunT['motivation']}. {$sunT['everydayExample']} Helpful reminder: {$sunT['helpfulTip']}",
        '',
        '3. HOW YOU FEEL ON THE INSIDE (Moon in ' . $moon['sign'] . ($moon['house'] ? ', House ' . $moon['house'] : '') . ')',
        "Your Moon Sign describes your private emotions and gut instincts. A {$moon['sign']} Moon needs {$moonT['motivation']} to feel calm and secure. Around close friends and family, your gift is {$moonT['gift']}.",
        '',
        !empty($chart['ascendant'])
            ? "4. YOUR FIRST IMPRESSION (Rising Sign in {$chart['ascendant']['sign']})\nPeople meeting you for the first time notice your {$chart['ascendant']['sign']} Rising energy right away: " . get_sign_tone($chart['ascendant']['sign'])['style'] . ". It acts like the front door to your chart, shaping how you enter new spaces."
            : "4. YOUR FIRST IMPRESSION (Rising Sign Unavailable)\nBecause your exact birth time wasn’t entered, your Rising Sign and life-area Houses couldn’t be calculated. Everything else below is still completely accurate for your birthday.",
    ];

    if ($mode === 'detailed') {
        $mercRetro = !empty($mercury['isRetrograde']) ? ' (Reflective Retrograde)' : '';
        $mercExtra = !empty($mercury['isRetrograde'])
            ? ' Because Mercury was retrograde at birth, you process big ideas privately before speaking them out loud.'
            : '';
        $mcPart = !empty($chart['midheaven']) ? ", Midheaven in {$chart['midheaven']['sign']}" : '';
        $aspNote = '';
        if (!empty($chart['aspects'][0])) {
            $a0 = $chart['aspects'][0];
            $aspNote = ' Keep an eye on your strongest planet link (' . $a0['planetA'] . ' ' . strtolower($a0['type']) . ' ' . $a0['planetB'] . '): ' . describe_aspect_pair($a0);
        }

        $lines[] = '';
        $lines[] = "5. HOW YOU THINK & COMMUNICATE (Mercury in {$mercury['sign']}{$mercRetro})";
        $lines[] = "You think and learn in a way that is {$mercT['style']}, naturally bringing {$mercT['gift']} to everyday conversations.{$mercExtra}";
        $lines[] = '';
        $lines[] = "6. LOVE, FRIENDSHIP & VALUES (Venus in {$venus['sign']} & Mars in {$mars['sign']})";
        $lines[] = "In relationships, Venus in {$venus['sign']} looks for {$venusT['loveNote']}. Meanwhile, Mars in {$mars['sign']} shows how you chase goals and stand your ground—acting {$marsT['expression']}.";
        $lines[] = '';
        $lines[] = "7. WORK, LUCK & LONG-TERM SUCCESS (Jupiter in {$jupiter['sign']}, Saturn in {$saturn['sign']}{$mcPart})";
        $lines[] = "Opportunity opens naturally when you lean into {$jupT['gift']}, while long-term career respect builds steadily around {$satT['careerNote']}.";
        $lines[] = '';
        $lines[] = "8. YOUR BIGGEST LIFE LESSON & GROWTH DIRECTION (North Node in {$chart['northNode']['sign']})";
        $lines[] = "Life rewards you most when you step outside old habits and practice being {$nnT['style']}, focusing on {$nnT['motivation']}.{$aspNote}";
    } else {
        $lines[] = '';
        $lines[] = '5. THINKING, LOVE & DIRECTION IN ONE MINUTE';
        $lines[] = "• Thinking & Talking (Mercury in {$mercury['sign']}): You communicate in a {$mercT['style']} way.";
        $lines[] = "• Love & Joy (Venus in {$venus['sign']}): You value {$venusT['loveNote']}.";
        $lines[] = "• Drive & Action (Mars in {$mars['sign']}): You go after goals {$marsT['expression']}.";
        $lines[] = "• Life Growth Edge (North Node in {$chart['northNode']['sign']}): You thrive most when stepping into {$nnT['motivation']}.";
    }

    return implode("\n", $lines);
}
