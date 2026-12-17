// V6.5 Scene style: AI backgrounds painted in the art style of the character's own world.
// Anime characters get anime background art, game characters game environment art, and so on; real-world
// characters keep the photographic plate. No extra AI request: the style comes from (1) words in the character's
// own description, (2) the one scene-description request that already ran before (it names the source world's
// medium once per character, then it is remembered), (3) how the 3D model itself is shaded (toon = anime).
// The image model is FLUX.2 [klein] 4B behind the user's relay; style goes first and last in the prompt.

const KEYS = {
  pixel: /\b(pixel ?art|8-bit|16-bit|retro game|sprite)\b/gi,
  anime: /\b(anime|manga|waifu|senpai|kawaii|isekai|shonen|shounen|shoujo|shojo|light novel|visual novel|otaku|chibi|magical girl|vtuber|vocaloid|hatsune miku|naruto|one piece|jujutsu kaisen|demon slayer|evangelion|sailor moon|dragon ball|attack on titan|my hero academia|spy x family|chainsaw man|bleach|hunter x hunter|re:zero|konosuba|genshin|honkai|arknights|blue archive|azur lane|zenless|wuthering waves)\b|\w-(?:chan|kun|sama)\b/gi,
  game: /\b(video ?games?|game character|gaming world|rpg|mmo|final fantasy|zelda|hyrule|league of legends|overwatch|valorant|fortnite|minecraft|halo|skyrim|elder scrolls|witcher|mass effect|cyberpunk 2077|resident evil|tomb raider|street fighter|tekken|mortal kombat|nier|kingdom hearts|elden ring|dark souls|world of warcraft|warcraft|apex legends|bioshock|metal gear|devil may cry|bayonetta|baldur'?s gate|dragon age|starcraft|diablo)\b/gi,
  cartoon: /\b(cartoon|disney|pixar|dreamworks|animated (?:film|movie|series|show)|looney tunes)\b/gi,
  comic: /\b(comic ?books?|comics|marvel|dc comics|superhero|super-hero|graphic novel)\b/gi,
  realistic: /\b(realistic|real person|photo-?real|photograph(?:ic)?|live[- ]action|real[- ]world|actress|actor|movie star)\b/gi,
};
export const MEDIA = ['anime', 'game', 'pixel', 'cartoon', 'comic', 'realistic'];

// What the image model is told, per medium: [opening, closing]. Composition rules are the same for all: the
// picture sits behind her, so a flat walkable floor low in the frame, the main feature centred, nothing in front.
const FRAME = 'Wide establishing view at standing eye height looking straight ahead, horizon slightly below the middle, flat even ground in the lower third, the main feature centred, nothing blocking the middle of the frame, balanced symmetrical composition.';
const STYLE = {
  anime: ['Anime background art: a hand-painted 2D background from a Japanese anime film, clean outlines, soft cel shading, luminous painted sky with stylised clouds, vivid saturated colours, crisp detail.',
    'Anime film background painting, 2D illustration, not a photograph, no characters, no people, no text, no watermark.'],
  game: ['Video game environment art: a stylised 3D game world from a modern game engine, hand-crafted painterly textures, readable shapes, atmospheric game lighting, rich detail.',
    'Game environment concept art, not a photograph, no characters, no people, no interface, no text, no watermark.'],
  pixel: ['Detailed pixel art background: a 16-bit era video game scene, crisp square pixels, limited harmonious palette, dithered sky, parallax layers.',
    'Pixel art, no characters, no people, no text, no watermark.'],
  cartoon: ['3D animated feature film background: soft rounded stylised shapes, warm saturated colours, gentle global illumination, whimsical storybook detail.',
    'Animated film still background, stylised, not a photograph, no characters, no people, no text, no watermark.'],
  comic: ['Comic book background art: bold black ink outlines, flat vibrant colours, halftone shading, dramatic perspective and strong shadows.',
    'Comic book panel background, inked illustration, no characters, no people, no speech bubbles, no text, no watermark.'],
  realistic: ['Photorealistic background plate, shot at standing eye height looking straight ahead, 35mm lens, everything in focus.',
    'Natural cinematic lighting, high detail, sharp, no people, no text, no watermark.'],
};

// Medium named in the character's own words, or null.
export function fromWords(text) {
  const score = {};
  for (const [m, re] of Object.entries(KEYS)) score[m] = (String(text || '').match(re) || []).length;
  if (score.pixel) return 'pixel';
  const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
  return best[1] ? best[0] : null;
}
// Medium from how the 3D model is shaded: toon (MToon) models are anime-styled, PBR models realistic.
export function fromAvatar(avatar) {
  if (!avatar?.vrm && !avatar?.model && avatar?.realistic == null) return null;
  return avatar.realistic ? 'realistic' : 'anime';
}
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const describe = person => [person.name, person.tagline, person.persona, person.backstory].filter(Boolean).join('. ');
const NAME = 'cmp_sceneStyle';
function memory(store) { try { return JSON.parse(store.getItem(NAME)) || {}; } catch { return {}; } }
function remember(store, id, value) { try { const m = memory(store); m[id] = value; store.setItem(NAME, JSON.stringify(m)); } catch {} }

// The medium for this character right now, and whether the scene request should still ask the AI to name it.
export function decide(person, avatar, id, store) {
  const text = describe(person), words = fromWords(text), key = hash(text);
  const seen = memory(store)[id];
  const known = seen?.hash === key ? seen : null;
  return { medium: words || known?.medium || fromAvatar(avatar) || 'realistic', askMedium: !words && !known, key };
}

const MEDIUM_LINE = /^\s*MEDIUM:\s*([a-z]+)\s*\n?/i;
// Build the full image prompt for a place. ask(system, message, maxTokens) is the app's own AI call, or null.
export async function prompt(place, { person = {}, avatar = null, id = 'x', ask = null, store = globalThis.localStorage } = {}) {
  let { medium, askMedium, key } = decide(person, avatar, id, store);
  let description = place;
  if (ask) {
    const who = describe(person).slice(0, 700);
    const system = 'You write prompts for an image model that paints the background a character is standing in front of. ' +
      `Character (only for the world they come from; never draw them): ${who}\n` +
      (askMedium ? 'First line exactly: "MEDIUM: <word>" — the art style of the world this character comes from: anime (Japanese anime, manga or anime-style games), game (a video game), pixel (a retro pixel-art game), cartoon (western animation), comic (comic books), realistic (live-action film, TV or the real world), or unknown (an original character with no known source).\nThen on' : 'On') +
      " the next line describe the place in 60-90 words: the setting and era that fit this character's world, what stands where (the main thing centred in front of the viewer), the ground, what is overhead, time of day, weather, light sources and colours, atmosphere. Concrete visual nouns; no story, no people, no text, and no words about cameras, photos or art style. Reply with that only.";
    try {
      let reply = String(await ask(system, 'Place: ' + place, 300) || '');
      const m = MEDIUM_LINE.exec(reply);
      if (m) {
        reply = reply.slice(m[0].length);
        const named = m[1].toLowerCase();
        if (askMedium) {
          const valid = MEDIA.includes(named) ? named : null;
          remember(store, id, { hash: key, medium: valid });                  // asked once per character
          if (valid) medium = valid;
        }
      } else if (askMedium) remember(store, id, { hash: key, medium: null });
      reply = reply.replace(/^["'\s]+|["'\s]+$/g, '');
      if (reply.length > 40) description = reply;
    } catch {}
  }
  const [open, close] = STYLE[medium] || STYLE.realistic;
  return { prompt: (medium === 'realistic' ? `${open} ${FRAME.replace('Wide establishing view at standing eye height looking straight ahead, ', '')} ${description} ${close}` : `${open} ${FRAME} ${description} ${close}`).slice(0, 1950), medium };
}
