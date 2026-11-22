const dirPrefix = '/about_me';

type Activity = {
  name: string;
  description: string;
  image: string;
};

export type HobbyCategory = {
  category: string;
  /** Material Symbols icon name used for the category tab */
  icon: string;
  activity: Activity[];
};

export const currentHobbies: HobbyCategory[] = [
  {
    category: 'Athletic',
    icon: 'fitness_center',
    activity: [
      {
        name: 'Weight Lifting',
        description:
          "I enjoy weight lifting and pushing the limits of how much I can lift. It's very rewarding since I know my strength gained in the gym lets me do other physical activities with more confidence.",
        image: dirPrefix + '/weight lift.jpg',
      },
    ],
  },
  {
    category: 'Art',
    icon: 'brush',
    activity: [
      {
        name: 'Wood Carving',
        description:
          'I carve small animals out of wood by hand. Each piece starts as a plain block and slowly turns into a tiny creature, and I love how relaxing and patient the process is. There is something special about holding a little animal that you whittled into existence yourself.',
        image: dirPrefix + '/fox.jpg',
      },
      {
        name: 'Zine',
        description:
          'Attended clubs at UConn focused on making magazines and collages. I love making my own magazines, and I still make them when I can :)',
        image: dirPrefix + '/zine.png',
      },
    ],
  },
  {
    category: 'Academic/Engineering',
    icon: 'school',
    activity: [
      {
        name: 'Masters Program',
        description:
          "I'm currently working through my master's degree. Balancing classes with a full-time job keeps me busy, but I enjoy going deeper into the theory behind the work I do every day and coming out of each semester with new tools to apply.",
        image: dirPrefix + '/graduate.svg',
      },
      // {
      //   name: 'Engineering Projects',
      //   description:
      //     'I like building things that solve real problems, whether that means tinkering with hardware, wiring up electronics, or putting together software for my homelab. Each project is an excuse to learn something new and end up with something tangible at the end.',
      //   image: dirPrefix + '/engineering.jpg',
      // },
      {
        name: 'Software Projects',
        description: 'During my free time I apply the software skills I have to either causes I care about, cool theories, or something that seems funny. ' +
        'This helps keep my passion for this industry, learn new material, and create products that change the way people interact with their electronic ' +
        'devices!',
        image: dirPrefix + '/computer-software.png'
      }
    ],
  },
  {
    category: 'Leisure',
    icon: 'sports_esports',
    activity: [
      {
        name: 'Video Games',
        description:
          'Video games are how I unwind. I enjoy everything from stardew valley to elden ring, and I especially appreciate games with great art direction and music. In addition to single player games, I play with friends to stay connected.',
        image: dirPrefix + '/gamer.png',
      },
      {
        name: 'Music Collection',
        description:
          'Recently I\'ve been listening to albums in their entirety, trying to get recommendations from friends, and purchase physical CD\'s. All in an effort to be more intentional in what I listen to.',
        image: dirPrefix + '/radio-show.jpg',
      },
    ],
  },
];

/** Hobbies on pause, which may pick back up whenever another hobby frees up time. */
export const pastHobbies: HobbyCategory[] = [
  {
    category: 'Athletic',
    icon: 'fitness_center',
    activity: [
      {
        name: 'Biking',
        description:
          'Was in multiple biking clubs, and used to bike every day. At one point I even tried to form my own small biking group. Now I still try to bike every day, and look for biking organizations outside of UConn.',
        image: dirPrefix + '/bike-trip.jpg',
      },
      {
        name: 'Rock Climbing',
        description:
          'I love to climb anything such as walls, trees, boulders, and more. I used to frequent climbing gyms, however, due to time constraints my climbing is relegated to trees.',
        image: dirPrefix + '/cowboy-climb.jpg',
      },
      {
        name: 'Skydiving',
        description:
          "I've skydived once, and I'd do it again. At first, when falling to earth at terminal velocity it can be stressful, but after a minute it becomes relaxing due to the beautiful view and weightless feeling.",
        image: dirPrefix + '/sky-dive.jpg',
      },
      {
        name: 'Krav Maga',
        description:
          'For 1.5 years I occasionally attended a Krav Maga self-defense class. The classes were always fun since the knowledge I learned made me feel more capable and diligent. I still enjoy sparring every once in a while, and hope to start attending lessons again in the future.',
        image: dirPrefix + '/krav_maga.jpg',
      },
    ],
  },
  {
    category: 'Art',
    icon: 'brush',
    activity: [
      {
        name: 'Radio Show',
        description:
          'UConn has a radio station where students can slot an hour to be a DJ. While I attended the university, I had a lot of fun hosting my own radio show, talking, and playing music.',
        image: dirPrefix + '/radio-show.jpg',
      },
      {
        name: 'Breakdancing',
        description:
          "I've been breakdancing for two years, and I'm trying to keep it up. It's hard to find both time and a place to breakdance, but I still try. In the past, I've won a casual, informal dancing competition, and that was the peak of my dancing :v.",
        image: dirPrefix + '/bboy.jpg',
      },
      {
        name: 'Swing dancing',
        description:
          'Before I did breakdancing, I spent six months or so dancing to jazz music and enjoyed it, although I found it difficult due to its structured nature.',
        image: dirPrefix + '/swing-dancing.jpg',
      },
      {
        name: 'Saxophone',
        description:
          "I've played saxophone since elementary school and still enjoy it. I don't play as much as I used to.",
        image: dirPrefix + '/sax.jpg',
      },
    ],
  },
  {
    category: 'Environment/Agriculture',
    icon: 'forest',
    activity: [
      {
        name: 'Wood Cutting',
        description: `I have been helping my father cut wood for our fireplace since I was a child. I spent summers arriving at sites where large trees had recently been cut, taking the rolls of lumber into my family truck, and cutting them in my backyard to *cut* the electric bill in the winter. Continuing the tradition as my father grows older.`,
        image: dirPrefix + '/wood-cutting.webp',
      },
      {
        name: 'Hiking/Camping',
        description:
          'My first backpacking trip was at the age of 12 when I decided to hike 50 miles in one week with my scout troop, carrying a 30-pound pack—one-third of my body weight. On the first day, half of my fellow Boy Scouts left early, I rolled my ankle, and by day two, the trip was canceled. Despite this less-than-stellar first experience, I still enjoy camping and hiking today—though in moderation and with significantly more preparation.',
        image: dirPrefix + '/camping.webp',
      },
      {
        name: 'Beekeeping',
        description:
          'For a year I attended a bee club, learning the theory of beekeeping, and in my last month there I finally kept some bees. I love bees, and managing them is rewarding, but it takes more time than I have right now.',
        image: dirPrefix + '/bees.jpg',
      },
      {
        name: 'Eco Husky',
        description:
          "An organization at UConn that promotes green habits and pushes for a more sustainable campus. I still try to support organizations that try to make the world a more environmentally friendly place now that I've graduated college.",
        image: dirPrefix + '/eco.jpg',
      },
    ],
  },
];
