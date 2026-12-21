let data,
	prompts,
	frogScores,
	frogNames,
	frogFacts,
	allFrogImgs,
	frogImgs,
	frogLinks;

// Snapshot of the four public Which Froggie tables.
data = {
  "quizInfo": [
    {
      "question": "how would you describe your toxic level?",
      "answer1": "i'm just honest",
      "frog1": "blue",
      "answer2": "only when I need to be",
      "frog2": "tomato milk mimic",
      "answer3": "i'm not really toxic",
      "frog3": "red glass"
    },
    {
      "question": "what is your outlook on life?",
      "answer1": "go with the flow",
      "frog1": "tomato mimic",
      "answer2": "i have strong goals i want to complete",
      "frog2": "blue",
      "answer3": "i stress about it all the time",
      "frog3": "glass milk",
      "answer4": "i'm not sure",
      "frog4": "red"
    },
    {
      "question": "which describes you best?",
      "answer1": "i'm outgoing",
      "frog1": "blue",
      "answer2": "i'm a homebody",
      "frog2": "red tomato",
      "answer3": "i'm in between",
      "frog3": "glass milk mimic"
    },
    {
      "question": "what kind of sleeper are you?",
      "answer1": "i'm a night owl",
      "frog1": "red glass milk",
      "answer2": "i have a consistant sleeping pattern",
      "frog2": "blue mimic",
      "answer3": "i sleep enough",
      "frog3": "tomato"
    },
    {
      "question": "how are you in social occasions?",
      "answer1": "i can keep a conversation going",
      "frog1": "red tomato",
      "answer2": "i have fun!",
      "frog2": "blue mimic",
      "answer3": "what are those? lol",
      "frog3": "glass milk"
    },
    {
      "question": "how do you handle confrontation?",
      "answer1": "don't try me",
      "frog1": "blue mimic",
      "answer2": "\"lol ok\"",
      "frog2": "red tomato",
      "answer3": "run away/stay quiet",
      "frog3": "glass milk"
    },
    {
      "question": "how are you towards your loved ones?",
      "answer1": "if you hurt them i'll hurt you",
      "frog1": "blue",
      "answer2": "i hug them any time i can",
      "frog2": "red milk mimic",
      "answer3": "i secretly love them",
      "frog3": "glass tomato"
    },
    {
      "question": "which do you relate to most?",
      "answer1": "i don't trust people",
      "frog1": "red blue mimic",
      "answer2": "i tust too easily/too much",
      "frog2": "glass tomato milk"
    },
    {
      "question": "how are your eating habits?",
      "answer1": "i snack a lot",
      "frog1": "red tomato",
      "answer2": "i sometimes forget to eat",
      "frog2": "glass",
      "answer3": "i eat three meals a day",
      "frog3": "blue milk mimic"
    },
    {
      "question": "pick a color",
      "answer1": "blue",
      "frog1": "blue",
      "answer2": "green",
      "frog2": "red glass",
      "answer3": "red",
      "frog3": "tomato",
      "answer4": "rainbow",
      "frog4": "mimic",
      "answer5": "other",
      "frog5": "milk"
    }
  ],
  "journalInfo": [
    {
      "frog": "red",
      "description": "The Red-Eyed Tree Frog can be found in Mexico to northern South America. They are nocturnal, sensitive, have remarkable adaptations and can change their whole coloring based on their mood (darker green or reddish-brown)",
      "link": "https://www.rainforest-alliance.org/species/tree-frog/",
      "step1image": "https://media.giphy.com/media/xHxRtOOZ1OgCTGfecc/giphy.gif",
      "step2image": "https://media.giphy.com/media/foDnNc1Qr18UrYv7ax/giphy.gif",
      "step3image": "https://media.giphy.com/media/sqUNm91a16fo8k6JdA/giphy.gif",
      "step4image": "https://media.giphy.com/media/4huKIa8ItbnVj5z8xo/giphy.gif",
      "step5image": "https://media.giphy.com/media/OR1y2Fw2lxy2XQFLPb/giphy.gif",
      "step6image": "https://media.giphy.com/media/9HOCSmgJWnAtT22Rxy/giphy.gif",
      "step7image": "https://media.giphy.com/media/j4CzP07owW9JRBZ3Hb/giphy.gif",
      "step8image": "https://media.giphy.com/media/13UK2mhX9GiTksemBw/giphy.gif"
    },
    {
      "frog": "blue",
      "description": "The Blue Poison Dart Frog can be found in southern Suriname and extend into northern Brazil. They are nature’s unique treasures and also release toxic substance through its skin. They are bold, confident, very territorial, very curious about their surroundings and may be friendly.",
      "link": "https://livingrainforest.org/learning-resources/blue-poison-dart-frog",
      "step1image": "https://media.giphy.com/media/c39YP24xFy7wS4VfCj/giphy.gif",
      "step2image": "https://media.giphy.com/media/VzUTKbKLFReBwgJmQ7/giphy.gif",
      "step3image": "https://media.giphy.com/media/gtNLNaixplbDaUmQJd/giphy.gif",
      "step4image": "https://media.giphy.com/media/4qGmj7soF2oPR0n6QW/giphy.gif",
      "step5image": "https://media.giphy.com/media/pHZxjlM555V5Zy6pKO/giphy.gif",
      "step6image": "https://media.giphy.com/media/jpjXFEQ3t3QhwV0v6N/giphy.gif",
      "step7image": "https://media.giphy.com/media/BZkUThFDKqoQql10k7/giphy.gif",
      "step8image": "https://media.giphy.com/media/iKliezEvo3qOUnWj6n/giphy.gif"
    },
    {
      "frog": "mimic",
      "description": "The Mimic Poison Frog can be found in central Peru. They have a wide variation in color patterns. They are bold, less toxic and very caring.",
      "link": "https://reptiles.fandom.com/wiki/Mimic_poison_dart_frog",
      "step1image": "https://media.giphy.com/media/0ha5YScuwb8H6tr7ph/giphy.gif",
      "step2image": "https://media.giphy.com/media/mUySnlw6Od1Ojc0VdO/giphy.gif",
      "step3image": "https://media.giphy.com/media/JjccBBbihuh948cBtI/giphy.gif",
      "step4image": "https://media.giphy.com/media/ZMgRLj76twrhrJSIZq/giphy.gif",
      "step5image": "https://media.giphy.com/media/IKsL3LjadnHJxfM4P4/giphy.gif",
      "step6image": "https://media.giphy.com/media/T0LLz00osbJNS4HfRg/giphy.gif",
      "step7image": "https://media.giphy.com/media/O4X5SYUrWkxWIW3cD6/giphy.gif",
      "step8image": "https://media.giphy.com/media/P6UWEaWzbjgiinKOVz/giphy.gif"
    },
    {
      "frog": "glass",
      "description": "The Glass Frog is transparent yet a mystery. They are prone to overthinking and emotional or stressed quite easily. You can see their heart. They also nocturnal, caring, picky and they blend in more with their environment which means they're good at hiding.",
      "link": "https://a-z-animals.com/animals/glass-frog/",
      "step1image": "https://media.giphy.com/media/9rUculAZilqbyQX06q/giphy.gif",
      "step2image": "https://media.giphy.com/media/NJEXSVhyBwRIolVsSs/giphy.gif",
      "step3image": "https://media.giphy.com/media/yYxx29j9VVsz8iHfGl/giphy.gif",
      "step4image": "https://media.giphy.com/media/3LyYeYx9BXPRkd8vU9/giphy.gif",
      "step5image": "https://media.giphy.com/media/6VXttFPz2wQywMyoNy/giphy.gif",
      "step6image": "https://media.giphy.com/media/CGPOchkSt0jNtqDuRJ/giphy.gif",
      "step7image": "https://media.giphy.com/media/pJXVoZ4GlFr8SfSHKn/giphy.gif",
      "step8image": "https://media.giphy.com/media/DDyoaL611Yx3tBU6pZ/giphy.gif"
    },
    {
      "frog": "milk",
      "description": "The Amazon Milk Frog is unique and beautifully colored species. They are nocturnal and friendly. They can blend into the trees and have poisonous secretions that exude from its skin when the animal is stressed (lack of food or faced by predator)",
      "link": "https://www.lvzoo.org/animals/amazon-milk-frog/",
      "step1image": "https://media.giphy.com/media/K8kcRRdba3SmTV3UqM/giphy.gif",
      "step2image": "https://media.giphy.com/media/m7mQ2i0Pnb74gqOdiw/giphy.gif",
      "step3image": "https://media.giphy.com/media/ehA09S5aFXCCseB6hH/giphy.gif",
      "step4image": "https://media.giphy.com/media/QOZsWFfy8MK3F2QQWI/giphy.gif",
      "step5image": "https://media.giphy.com/media/3PEbUquKkb1t03uLgk/giphy.gif",
      "step6image": "https://media.giphy.com/media/XjgvuopHOeXtoK2QcD/giphy.gif",
      "step7image": "https://media.giphy.com/media/X37uVpP23fSKZjiDCT/giphy.gif",
      "step8image": "https://media.giphy.com/media/w9BjAngxvikRvRRvi9/giphy.gif"
    },
    {
      "frog": "tomato",
      "description": "The Tomato Frog can be found in northeastern Madagascar. When threatened, the tomato frog secretes a white, glue-like substance from its skin. They are docile, calm and not very territorial.",
      "link": "https://critterfacts.com/tomatofrog/",
      "step1image": "https://media.giphy.com/media/0TjcPg3N31JtnbgAaw/giphy.gif",
      "step2image": "https://media.giphy.com/media/Re4ZCFvIOqNoG8ta77/giphy.gif",
      "step3image": "https://media.giphy.com/media/DF1ieSYpn0yOjaLuWn/giphy.gif",
      "step4image": "https://media.giphy.com/media/vjMWs7c4oUkhRZenZi/giphy.gif",
      "step5image": "https://media.giphy.com/media/Kd92pFsplbcCEIWd0c/giphy.gif",
      "step6image": "https://media.giphy.com/media/Z9ShhS6qiYTZGNgjPE/giphy.gif",
      "step7image": "https://media.giphy.com/media/hUBAqfYsG3jU7VWE5x/giphy.gif",
      "step8image": "https://media.giphy.com/media/I90xAYvqiUhn5xhQb8/giphy.gif"
    }
  ],
  "journalPrompts": [
    "when was a time when you felt the most alive?",
    "what is a childhood memory you go back to a lot?",
    "when was the last time you appreciated yourself?",
    "how do you work through tough situations?",
    "which song has a lot of meaning to you and why?",
    "when was the last time you took some time for yourself?",
    "what is something you’re grateful for?",
    "what is your favorite thing about your favorite person?",
    "what is something you’re glad you went through?",
    "what was your dream as a kid?",
    "who was your greatest inspiration as a kid?",
    "where is your favorite place?",
    "where is a place you like to go to when you’re feeling sad?",
    "what are some things you like to collect?",
    "what is your favorite movie quote?",
    "what is one experience you’ll never forget?",
    "what is something you wish you were told sooner?",
    "what are some small things that bring you joy?",
    "why is your favorite movie your favorite movie?",
    "why is your favorite song your favorite song?",
    "what is the best food you’ve ever tasted?",
    "what is something you wish you could do?",
    "what is something that brings you peace?",
    "what is a funny memory you have?",
    "which animal do you wish you could be?",
    "if you could switch lives with one person for a day who would it be and why?",
    "what is something you want to learn?",
    "what is something you can do for hours and not get bored?",
    "what is your favorite childhood memory?",
    "what was your favorite show growing up?"
  ],
  "frogFacts": [
    "There are over 6,000 species of frogs worldwide",
    "frogs in captivity have been known to live more than 20 years",
    "Launched by their long legs, many frogs can leap more than 20 times their body length",
    "One of the smallest is the Cuban tree toad, which grows to half an inch long",
    "The world's largest frog is the goliath frog of West Africa—it can grow to 15 inches and weigh up to 7 pounds",
    "Toads are frogs. The word \"toad\" is usually used for frogs that have warty and dry skin, as well as shorter hind legs",
    "There is evidence that frogs have roamed the Earth for more than 200 million years, at least as long as the dinosaurs",
    "One gram of the toxin produced by the skin of the golden poison dart frog could kill 100,000 people",
    "a group of frogs is called an army",
    "There is a frog in Indonesia that has no lungs – it breathes entirely through its skin",
    "The glass frog has translucent skin, so you can see its internal organs, bones and muscles through its skin. You can even observe its heart beating and its stomach digesting food",
    "Frogs don’t drink water, they absorb water through their skin"
  ]
};

function fetchData(callback) {
	frogScores = {
		tomato: 0,
		milk: 0,
		mimic: 0,
		blue: 0,
		red: 0,
		glass: 0,
	};

	frogNames = {
		tomato: "Tomato Frog",
		milk: "Amazon Milk Frog",
		mimic: "Mimic Poison Dart Frog",
		blue: "Blue Poison Dart Frog",
		red: "Red Eyed Tree Frog",
		glass: "Glass Frog",
	};

	// Restructure journal prompts
	prompts = data["journalPrompts"];

	// Restructure frog facts
	frogFacts = {};
	data["frogFacts"].forEach((f, i) => {
		frogFacts[i + 1] = f;
	});

	// Restructure all the step-by-step frog pics
	allFrogImgs = {};
	data["journalInfo"].forEach((i) => {
		let frogName = i["frog"];
		allFrogImgs[frogName] = {
			1: i["step1image"],
			2: i["step2image"],
			3: i["step3image"],
			4: i["step4image"],
			5: i["step5image"],
			6: i["step6image"],
			7: i["step7image"],
			8: i["step8image"],
		};
	});

	frogLinks = {};
	data["journalInfo"].forEach((e) => {
		frogLinks[e["frog"]] = e["link"];
	});
	callback(data);
}