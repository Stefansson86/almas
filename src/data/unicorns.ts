import unicornHeroImg from '../assets/images/unicorn_hero_1797061887487.jpg';
import unicornFlowerImg from '../assets/images/unicorn_flower_1797061893566.jpg';
import unicornCloudImg from '../assets/images/unicorn_cloud_1797061890003.jpg';
import unicornCelebrateImg from '../assets/images/unicorn_celebrate_1797061890876.jpg';
import unicornBerryImg from '../assets/images/unicorn_berry_1797063155080.jpg';
import unicornRainbowImg from '../assets/images/unicorn_rainbow_1797063153937.jpg';
import unicornWinterImg from '../assets/images/unicorn_winter_1797063155708.jpg';
import unicornCrownImg from '../assets/images/unicorn_crown_1797063156441.jpg';
import type { TopicMeta, UnicornCompanion } from '../types/game';

export const CELEBRATION_IMAGE = unicornCelebrateImg;

export const UNICORNS: UnicornCompanion[] = [
  {
    id: 'luna',
    name: 'Luna',
    title: 'Stjärnans vän',
    description: 'Lugn och nyfiken enhörning som älskar tiokompisar och mjuka rosa moln.',
    starsRequired: 0,
    image: unicornHeroImg,
    cheerLine: 'Ta det lugnt, Alma. Vi räknar tillsammans!',
  },
  {
    id: 'blomma',
    name: 'Blomma',
    title: 'Ängens väktare',
    description: 'Bär en krans av vilda rosor och hjälper dig gärna med dubbelt och hälften.',
    starsRequired: 8,
    image: unicornFlowerImg,
    cheerLine: 'Vad fint du räknar, Alma!',
  },
  {
    id: 'hallon',
    name: 'Hallon',
    title: 'Smultronvännen',
    description: 'Nosar på små smultronblommor med fjärilar och älskar kluriga plustal.',
    starsRequired: 16,
    image: unicornBerryImg,
    cheerLine: 'Sött och smart räknat, Alma!',
  },
  {
    id: 'molntuss',
    name: 'Molntuss',
    title: 'Drömmarnas föl',
    description: 'Vilar på ett varmt moln under månskäran och gillar lugna talmönster.',
    starsRequired: 24,
    image: unicornCloudImg,
    cheerLine: 'Titta noga på talen — du klarar det!',
  },
  {
    id: 'regnbage',
    name: 'Regnbåge',
    title: 'Pastellbågens vän',
    description: 'Står under en mjuk pastellfärgad regnbåge och hejar på varje steg.',
    starsRequired: 36,
    image: unicornRainbowImg,
    cheerLine: 'Vilket fint steg framåt, Alma!',
  },
  {
    id: 'stjarna',
    name: 'Stjärna',
    title: 'Himmelens hoppare',
    description: 'Skuttar bland guldstjärnorna när du har samlat riktigt många poäng.',
    starsRequired: 48,
    image: unicornCelebrateImg,
    cheerLine: 'Vilket mattesprång, Alma!',
  },
  {
    id: 'snoflinga',
    name: 'Snöflinga',
    title: 'Vintermysaren',
    description: 'Har en varm stickad halsduk och leker bland glittrande snöflingor.',
    starsRequired: 64,
    image: unicornWinterImg,
    cheerLine: 'Du är lika skarp som en snöstjärna!',
  },
  {
    id: 'krona',
    name: 'Krona',
    title: 'Mattedrottningen',
    description: 'Bär en liten guldkrona för de allra flitigaste matteräknarna.',
    starsRequired: 80,
    image: unicornCrownImg,
    cheerLine: 'Kungligt räknat, Alma!',
  },
];

export const TOPICS: TopicMeta[] = [
  {
    id: 'tiokompisar',
    title: 'Tiokompisar',
    shortTitle: 'Tiokompisar',
    description: 'Hitta vilka två tal som tillsammans blir tio.',
    lgr22Area: 'Taluppfattning · Talens uppdelning',
    example: '7 + ? = 10',
  },
  {
    id: 'addition',
    title: 'Plus',
    shortTitle: 'Plus',
    description: 'Lägg ihop tal steg för steg med hjälp av tioramen.',
    lgr22Area: 'Taluppfattning · Addition 0–20',
    example: '8 + 5 = ?',
  },
  {
    id: 'subtraktion',
    title: 'Minus',
    shortTitle: 'Minus',
    description: 'Räkna ut hur många som blir kvar när några tas bort.',
    lgr22Area: 'Taluppfattning · Subtraktion 0–20',
    example: '12 − 4 = ?',
  },
  {
    id: 'dubbelt_halften',
    title: 'Dubbelt & Hälften',
    shortTitle: 'Dubbelt & Hälften',
    description: 'Träna på att dubbla ett tal och dela jämna tal i två lika delar.',
    lgr22Area: 'Taluppfattning · Hälften och dubbelt',
    example: 'Hälften av 14',
  },
  {
    id: 'monster',
    title: 'Mönster & Likhet',
    shortTitle: 'Mönster & Likhet',
    description: 'Fortsätt enkla talföljder och känn igen likhetstecknets betydelse.',
    lgr22Area: 'Algebra · Mönster och likhet',
    example: '4, 6, ?, 10',
  },
  {
    id: 'blandat',
    title: 'Blandad runda',
    shortTitle: 'Blandat',
    description: 'En varierad runda med lite av allt från första klass.',
    lgr22Area: 'Lgr22 Årskurs 1 · Alla områden',
    example: '8 blandade tal',
  },
];

export function getUnicornById(id: string): UnicornCompanion {
  return UNICORNS.find((u) => u.id === id) ?? UNICORNS[0];
}

export function getTopicMeta(id: TopicMeta['id']): TopicMeta {
  return TOPICS.find((t) => t.id === id) ?? TOPICS[0];
}
