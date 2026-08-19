const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const subredditData = {
  technology: [
    {
      title: "AI is changing the way developers build software",
      score: 542,
      author: "tech_explorer",
      sentiment: "positive",
    },
    {
      title: "What do you think about the latest smartphone technology?",
      score: 318,
      author: "future_user",
      sentiment: "neutral",
    },
    {
      title: "This new programming tool has completely changed my workflow",
      score: 467,
      author: "code_master",
      sentiment: "positive",
    },
    {
      title: "I am worried about the future of online privacy",
      score: 276,
      author: "privacy_first",
      sentiment: "negative",
    },
    {
      title: "Which laptop would you recommend for a computer science student?",
      score: 198,
      author: "student_dev",
      sentiment: "neutral",
    },
    {
      title: "Open source software continues to impress me",
      score: 389,
      author: "opensource_fan",
      sentiment: "positive",
    },
    {
      title: "Tech companies need to do better with data protection",
      score: 241,
      author: "digital_user",
      sentiment: "negative",
    },
    {
      title: "What technology do you think will become mainstream next?",
      score: 167,
      author: "curious_mind",
      sentiment: "neutral",
    },
    {
      title: "This developer community has helped me learn so much",
      score: 421,
      author: "learning_dev",
      sentiment: "positive",
    },
    {
      title: "The amount of technology around us is getting overwhelming",
      score: 154,
      author: "simple_life",
      sentiment: "negative",
    },
  ],

  gaming: [
    {
      title: "This game has one of the best stories I have ever played",
      score: 731,
      author: "gamer_pro",
      sentiment: "positive",
    },
    {
      title: "Which game are you currently playing?",
      score: 412,
      author: "casual_gamer",
      sentiment: "neutral",
    },
    {
      title: "The new update made the game much more enjoyable",
      score: 628,
      author: "update_fan",
      sentiment: "positive",
    },
    {
      title: "The latest patch completely ruined the experience",
      score: 356,
      author: "angry_player",
      sentiment: "negative",
    },
    {
      title: "What is your favorite game of all time?",
      score: 287,
      author: "retro_gamer",
      sentiment: "neutral",
    },
    {
      title: "Finally completed the game after 100 hours!",
      score: 519,
      author: "achievement_hunter",
      sentiment: "positive",
    },
    {
      title: "Microtransactions are becoming too expensive",
      score: 445,
      author: "budget_player",
      sentiment: "negative",
    },
    {
      title: "Looking for recommendations for a new RPG",
      score: 213,
      author: "rpg_fan",
      sentiment: "neutral",
    },
    {
      title: "Gaming with friends is still the best way to spend a weekend",
      score: 584,
      author: "multiplayer_fan",
      sentiment: "positive",
    },
    {
      title: "The matchmaking system needs serious improvement",
      score: 301,
      author: "competitive_player",
      sentiment: "negative",
    },
  ],

  programming: [
    {
      title: "What programming language should beginners learn in 2026?",
      score: 642,
      author: "new_developer",
      sentiment: "neutral",
    },
    {
      title: "I finally built my first full-stack application",
      score: 583,
      author: "junior_dev",
      sentiment: "positive",
    },
    {
      title: "JavaScript has made my development workflow much easier",
      score: 397,
      author: "js_developer",
      sentiment: "positive",
    },
    {
      title: "Debugging this project has been extremely frustrating",
      score: 218,
      author: "frustrated_dev",
      sentiment: "negative",
    },
    {
      title: "What resources helped you become a better programmer?",
      score: 354,
      author: "learning_programmer",
      sentiment: "neutral",
    },
    {
      title: "React is still one of my favorite tools for frontend development",
      score: 486,
      author: "frontend_dev",
      sentiment: "positive",
    },
    {
      title: "I spent three days fixing a problem caused by one typo",
      score: 721,
      author: "debugging_survivor",
      sentiment: "negative",
    },
    {
      title: "Which backend technology should I learn next?",
      score: 264,
      author: "backend_beginner",
      sentiment: "neutral",
    },
    {
      title: "Open source projects are the best way to gain experience",
      score: 519,
      author: "opensource_dev",
      sentiment: "positive",
    },
    {
      title: "Trying to learn too many frameworks at once was a mistake",
      score: 341,
      author: "experienced_dev",
      sentiment: "negative",
    },
  ],

  movies: [
    {
      title: "This movie completely exceeded my expectations",
      score: 613,
      author: "movie_fan",
      sentiment: "positive",
    },
    {
      title: "What movie are you planning to watch this weekend?",
      score: 287,
      author: "cinema_user",
      sentiment: "neutral",
    },
    {
      title: "The cinematography in this film is absolutely beautiful",
      score: 524,
      author: "film_lover",
      sentiment: "positive",
    },
    {
      title: "The ending made no sense to me",
      score: 193,
      author: "confused_viewer",
      sentiment: "negative",
    },
    {
      title: "Which movie deserves a sequel?",
      score: 348,
      author: "movie_discussion",
      sentiment: "neutral",
    },
    {
      title: "One of the best performances I have seen this year",
      score: 481,
      author: "cinema_lover",
      sentiment: "positive",
    },
    {
      title: "The remake was nowhere near as good as the original",
      score: 276,
      author: "classic_fan",
      sentiment: "negative",
    },
    {
      title: "Looking for some underrated movie recommendations",
      score: 225,
      author: "film_seeker",
      sentiment: "neutral",
    },
    {
      title: "That final scene gave me chills",
      score: 556,
      author: "movie_buff",
      sentiment: "positive",
    },
    {
      title: "The pacing completely ruined the movie for me",
      score: 201,
      author: "critical_viewer",
      sentiment: "negative",
    },
  ],

  india: [
    {
      title: "What is your favorite city in India to visit?",
      score: 452,
      author: "travel_india",
      sentiment: "positive",
    },
    {
      title: "What are your plans for the upcoming weekend?",
      score: 218,
      author: "indian_user",
      sentiment: "neutral",
    },
    {
      title: "Indian food is seriously underrated around the world",
      score: 634,
      author: "food_lover",
      sentiment: "positive",
    },
    {
      title: "Traffic in major cities needs a serious solution",
      score: 389,
      author: "daily_commuter",
      sentiment: "negative",
    },
    {
      title: "Which Indian city would you recommend for students?",
      score: 274,
      author: "student_india",
      sentiment: "neutral",
    },
    {
      title: "India's startup ecosystem is growing rapidly",
      score: 518,
      author: "startup_fan",
      sentiment: "positive",
    },
    {
      title: "Public transport still needs major improvements",
      score: 341,
      author: "city_user",
      sentiment: "negative",
    },
    {
      title: "What is the best state to visit during winter?",
      score: 236,
      author: "travel_planner",
      sentiment: "neutral",
    },
    {
      title: "Indian festivals have such an amazing atmosphere",
      score: 587,
      author: "culture_lover",
      sentiment: "positive",
    },
    {
      title: "The cost of living is becoming difficult for young people",
      score: 419,
      author: "young_indian",
      sentiment: "negative",
    },
  ],
};

// Generate demo data for an unknown subreddit
function generateGenericPosts(subreddit) {
  const name = subreddit.replace(/[^a-zA-Z0-9_]/g, "");

  return [
    {
      title: `Welcome to the r/${name} community`,
      score: 245,
      author: "community_member",
      sentiment: "positive",
    },
    {
      title: `What do you think about the latest discussions in r/${name}?`,
      score: 183,
      author: "curious_user",
      sentiment: "neutral",
    },
    {
      title: `I really enjoy being part of r/${name}`,
      score: 321,
      author: "happy_member",
      sentiment: "positive",
    },
    {
      title: `Some things in r/${name} could definitely be improved`,
      score: 156,
      author: "critical_user",
      sentiment: "negative",
    },
    {
      title: `What is your favorite topic discussed here?`,
      score: 198,
      author: "discussion_user",
      sentiment: "neutral",
    },
    {
      title: `This community has helped me a lot`,
      score: 287,
      author: "grateful_user",
      sentiment: "positive",
    },
    {
      title: `I disagree with the direction of the community`,
      score: 143,
      author: "concerned_user",
      sentiment: "negative",
    },
    {
      title: `What should new members know about this subreddit?`,
      score: 174,
      author: "new_member",
      sentiment: "neutral",
    },
    {
      title: `Great discussion happening today`,
      score: 356,
      author: "active_member",
      sentiment: "positive",
    },
    {
      title: `Some recent discussions have been disappointing`,
      score: 129,
      author: "honest_user",
      sentiment: "negative",
    },
  ];
}

app.get("/", (req, res) => {
  res.json({
    message: "Subreddit Vibe Check API is running",
  });
});

app.get("/api/reddit/:subreddit", (req, res) => {
  const subreddit = req.params.subreddit
    .trim()
    .toLowerCase()
    .replace(/^r\//, "");

  let posts = subredditData[subreddit];

  if (!posts) {
    posts = generateGenericPosts(subreddit);
  }

  const formattedPosts = posts.map((post) => ({
    ...post,
    url: `https://www.reddit.com/r/${subreddit}/`,
  }));

  res.json(formattedPosts);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});