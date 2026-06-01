export type Article = {
  slug: string;
  category: "Story" | "Soul" | "Faith" | "Courage" | "Leadership";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
};

export type Pillar = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const articles: Article[] = [
  {
    slug: "the-weight-of-ordinary-days",
    category: "Story",
    title: "The Weight of Ordinary Days",
    excerpt:
      "There is a kind of holiness in the unremarkable — in the meals made, the prayers offered quietly, the faithfulness no one witnesses.",
    date: "May 2025",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=800&q=80",
  },
  {
    slug: "learning-to-lead-without-a-title",
    category: "Leadership",
    title: "Learning to Lead Without a Title",
    excerpt:
      "She shaped everyone around her without holding a position. This is the kind of leadership scripture speaks of most.",
    date: "April 2025",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80",
  },
  {
    slug: "when-prayer-feels-like-silence",
    category: "Soul",
    title: "When Prayer Feels Like Silence",
    excerpt:
      "What do you do when the words run dry? A reflection on staying present to God even when presence feels impossible.",
    date: "March 2025",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&q=80",
  },
  {
    slug: "the-quiet-courage-of-staying",
    category: "Courage",
    title: "The Quiet Courage of Staying",
    excerpt:
      "Sometimes the bravest thing is not a grand departure but a faithful remaining — in the hard marriage, the slow calling, the unyielding hope.",
    date: "February 2025",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1476611317561-60117649dd94?w=800&q=80",
  },
  {
    slug: "grounded-faith-in-an-anxious-age",
    category: "Faith",
    title: "Grounded Faith in an Anxious Age",
    excerpt:
      "The world offers urgency; the gospel offers rootedness. How do women of faith hold steady when everything feels uncertain?",
    date: "January 2025",
    readTime: "9 min read",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
  },
  {
    slug: "memoir-as-spiritual-practice",
    category: "Story",
    title: "Memoir as Spiritual Practice",
    excerpt:
      "To write your story honestly is an act of courage and an act of worship. You are saying: this life mattered. God was here.",
    date: "December 2024",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
  },
  {
    slug: "the-formation-beneath-the-surface",
    category: "Soul",
    title: "The Formation Beneath the Surface",
    excerpt:
      "Soul formation rarely announces itself. It happens in the in-between moments — the waiting, the losing, the slow becoming.",
    date: "November 2024",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=800&q=80",
  },
  {
    slug: "she-led-without-knowing-it",
    category: "Leadership",
    title: "She Led Without Knowing It",
    excerpt:
      "A portrait of the women who form the people around them simply by being faithful — unrecognised, unsponsored, and irreplaceable.",
    date: "October 2024",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&q=80",
  },
  {
    slug: "courage-that-costs-something",
    category: "Courage",
    title: "Courage That Costs Something",
    excerpt:
      "Real courage is not dramatic. It is staying tender when hurt. It is speaking the truth gently. It is one more day of faithfulness.",
    date: "September 2024",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1490750967868-88df5691cc6a?w=800&q=80",
  },
];

export const pillars: Pillar[] = [
  {
    id: "story",
    title: "Story",
    description:
      "Memoir, lived experience, and honest reflection. Story is not performance — it is the place where meaning is made and truth is named.",
    icon: "BookOpen",
  },
  {
    id: "soul",
    title: "Soul",
    description:
      "Spiritual formation, prayer, and inner life. The slow, sacred work of becoming — tended quietly, over years.",
    icon: "Leaf",
  },
  {
    id: "faith",
    title: "Faith",
    description:
      "Grounded, thoughtful Christianity that holds complexity without collapsing. Faith that asks hard questions and keeps showing up.",
    icon: "Anchor",
  },
  {
    id: "courage",
    title: "Courage",
    description:
      "Quiet bravery and faithful persistence. The courage to stay present, to speak truth, to remain tender when the world is harsh.",
    icon: "Flame",
  },
  {
    id: "leadership",
    title: "Leadership",
    description:
      "Women leading without the spotlight — forming the people and places around them through faithfulness, presence, and deep care.",
    icon: "Star",
  },
];
