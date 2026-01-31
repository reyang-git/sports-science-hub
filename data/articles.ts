export interface Article {
    id: string;
    title: string;
    sport: string;
    scienceTopic: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    summary: string;
    estimatedReadTime: number; // minutes
    viewCount: number;
    likeCount: number;
    ageRange: string;
    lastUpdated: string;
    content: {
      whatYoullLearn: string[];
      scienceExplained: string;
      sportInAction: string;
      tryItYourself: string;
      quickFact: string;
      keyIdea: string;
    };
  }
  
  export const articles: Article[] = [
    {
      id: "1",
      title: "Why Do Footballers Get Cramp?",
      sport: "Football",
      scienceTopic: "Muscle Fatigue & Hydration",
      difficulty: "Beginner",
      summary: "Learn why muscles cramp during intense exercise and how athletes prevent it.",
      estimatedReadTime: 4,
      viewCount: 1250,
      likeCount: 89,
      ageRange: "12-16",
      lastUpdated: "2025-01-15",
      content: {
        whatYoullLearn: [
          "What happens in your muscles when you get cramp",
          "Why dehydration makes cramps worse",
          "How professional athletes prevent cramps"
        ],
        scienceExplained: "Muscle cramps happen when muscle fibers contract and can't relax. During intense exercise like football, your muscles use up energy (ATP) and produce waste products like lactic acid. When you're dehydrated or low on minerals like sodium and potassium, the electrical signals that control muscle contraction get disrupted.",
        sportInAction: "Professional footballers often get cramps in extra time or during hot matches. You'll see them stretching on the pitch or drinking electrolyte drinks. In the 2014 World Cup, several matches had 'cooling breaks' because the heat in Brazil increased cramping risk.",
        tryItYourself: "Next time you exercise, notice how your muscles feel. Try holding a plank position until your muscles shake - that's fatigue building up. Proper warm-up and staying hydrated helps prevent this.",
        quickFact: "Your calf muscles are most likely to cramp because they work hard during running and jumping.",
        keyIdea: "Cramps = tired muscles + dehydration + mineral imbalance. Stay hydrated and warm up properly!"
      }
    },
    {
      id: "2",
      title: "How Do Swimmers Go Faster? The Science of Drag",
      sport: "Swimming",
      scienceTopic: "Forces & Friction",
      difficulty: "Intermediate",
      summary: "Discover how water resistance affects speed and what swimmers do to reduce drag.",
      estimatedReadTime: 5,
      viewCount: 980,
      likeCount: 72,
      ageRange: "13-17",
      lastUpdated: "2025-01-20",
      content: {
        whatYoullLearn: [
          "What drag force is and how it slows swimmers down",
          "How body position affects resistance in water",
          "Why swimmers shave their bodies and wear special suits"
        ],
        scienceExplained: "Drag is a force that opposes motion through a fluid (like water or air). The faster you move, the more drag you experience. In water, drag is about 800 times greater than in air! The drag force depends on: your speed, your surface area facing the water, and how streamlined your shape is.",
        sportInAction: "Olympic swimmers wear special suits that reduce drag by up to 10%. They also streamline their bodies - notice how they keep their head down and body horizontal. Even the way they turn at the wall is designed to maintain speed while minimizing resistance.",
        tryItYourself: "In a pool or bath, try moving your hand through water with fingers spread, then with fingers together. Feel the difference in resistance? That's drag! Swimmers minimize this by keeping a tight, streamlined shape.",
        quickFact: "Michael Phelps' wetsuit in 2008 was so effective at reducing drag that it was later banned from competition!",
        keyIdea: "Drag force increases with speed and surface area. Streamlined shapes = less drag = faster swimming!"
      }
    },
    {
      id: "3",
      title: "Why Do Basketball Players Jump Higher? Explosive Power",
      sport: "Basketball",
      scienceTopic: "Energy & Power",
      difficulty: "Beginner",
      summary: "Understand the physics and biology behind explosive jumping and how athletes train for it.",
      estimatedReadTime: 4,
      viewCount: 1420,
      likeCount: 103,
      ageRange: "12-16",
      lastUpdated: "2025-01-25",
      content: {
        whatYoullLearn: [
          "How muscles generate explosive power",
          "The role of fast-twitch muscle fibers",
          "Why technique matters as much as strength"
        ],
        scienceExplained: "Jumping requires converting stored chemical energy (in muscles) into kinetic energy (movement). Your leg muscles contract rapidly, pushing against the ground. Newton's Third Law: the ground pushes back with equal force, launching you upward. The power equation is: Power = Force × Velocity. Athletes train both strength (force) and speed (velocity).",
        sportInAction: "NBA players like Zion Williamson can jump over 40 inches vertically. They use a technique called 'plyometrics' - quick, explosive movements that train fast-twitch muscle fibers. Watch how they bend their knees and swing their arms upward to generate more force.",
        tryItYourself: "Try jumping with your arms by your side, then jump while swinging your arms up. Notice the difference? Arm swing adds momentum and helps you jump 10-15% higher!",
        quickFact: "The world record vertical jump is 63.5 inches (161 cm) - that's like jumping over a refrigerator!",
        keyIdea: "Jump height = explosive power from muscles + proper technique. Train both strength AND speed!"
      }
    }
  ];
  
  // Helper function to calculate popularity score
  export function getPopularityScore(article: Article): number {
    return (article.viewCount * 0.7) + (article.likeCount * 0.3);
  }
  
  // Get articles sorted by popularity
  export function getArticlesByPopularity(): Article[] {
    return [...articles].sort((a, b) => 
      getPopularityScore(b) - getPopularityScore(a)
    );
  }