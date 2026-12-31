globalThis.RABBIT_SAVVY_QUESTION_DATA = (() => {
    const QUESTIONS_PER_GAME = 10;

    const allQuestions = [
        // Question 1
        {
            id: "question-1",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do before touching a rabbit?",
            options: ["Wash your hands", "Run up and clap", "Give it some candy"],
            correctIndex: 0,
            fact: "Clean hands help keep rabbits healthy.",
        },
        // Question 2
        {
            id: "question-2",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What does a rabbit need to drink every day?",
            options: ["Fresh water", "Orange soda", "Apple juice"],
            correctIndex: 0,
            fact: "Check that your rabbit has clean, fresh water every day.",
        },
        // Question 3
        {
            id: "question-3",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What is a good food for a rabbit to munch?",
            options: ["Grass hay", "Potato chips", "Chocolate"],
            correctIndex: 0,
            fact: "Grass hay is an important everyday food for rabbits.",
        },
        // Question 4
        {
            id: "question-4",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "How should you talk near a rabbit?",
            options: ["With a quiet voice", "By shouting", "By making loud noises"],
            correctIndex: 0,
            fact: "Rabbits can be startled by loud sounds, so calm voices help them feel safe.",
        },
        // Question 5
        {
            id: "question-5",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "Is it ok to pick up a rabbit by the scruff of the neck?",
            options: ["No, never", "Yes, anytime", "Only if it is small"],
            correctIndex: 0,
            fact: "Picking up a rabbit by the scruff of the neck can hurt it.",
        },
        // Question 6
        {
            id: "question-6",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "Where is the best place to pet or play with your rabbit?",
            options: ["Sitting low on the floor", "Standing on a tall chair", "While running outside"],
            correctIndex: 0,
            fact: "Being low to the ground helps keep both you and the rabbit safe.",
        },
        // Question 7
        {
            id: "question-7",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do if a rabbit is hiding and does not want to come out?",
            options: ["Give it quiet space", "Pull it by the leg or ears", "Bang on its cage"],
            correctIndex: 0,
            fact: "Rabbits need a quiet place to feel safe. Give them time to come out on their own.",
        },
        // Question 8
        {
            id: "question-8",
            topic: "Health & Biosecurity",
            studyTrack: "cloverbud",
            prompt: "What should you do if your rabbit does not want to eat?",
            options: ["Tell a grown-up right away", "Give it some candy instead", "Wait a week and then look"],
            correctIndex: 0,
            fact: "A rabbit that is not eating needs a grown-up to check on it right away.",
        },
        // Question 9
        {
            id: "question-9",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What is a gentle way to pet a rabbit?",
            options: ["Use a soft, slow hand", "Pull on its long ears", "Poke its round tummy"],
            correctIndex: 0,
            fact: "Gentle pets help a rabbit feel calm and safe.",
        },
        // Question 10
        {
            id: "question-10",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do after helping care for a rabbit?",
            options: ["Wash your hands", "Touch your face", "Leave a mess"],
            correctIndex: 0,
            fact: "Wash your hands after handling rabbits or their supplies.",
        },
        // Question 11
        {
            id: "question-11",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should a rabbit's home be like?",
            options: ["Clean and dry", "Wet and messy", "Full of toys"],
            correctIndex: 0,
            fact: "A clean, dry home helps rabbits stay comfortable and healthy.",
        },
        // Question 12
        {
            id: "question-12",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do before opening a rabbit's cage?",
            options: ["Ask a grown-up if it's okay", "Open it as fast as you can", "Shake the door to say hello"],
            correctIndex: 0,
            fact: "A grown-up can help you open and close the cage safely.",
        },
        // Question 13
        {
            id: "question-13",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What does it mean when a rabbit thumps its foot?",
            options: ["It is worried or startled", "It wants to play a game now", "It is hungry for dinner"],
            correctIndex: 0,
            fact: "A rabbit may thump when it feels worried or startled.",
        },
        // Question 14
        {
            id: "question-14",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What can a rabbit chew for fun?",
            options: ["A plain cardboard tube", "A soft plastic toy bag", "A sharp yellow pencil"],
            correctIndex: 0,
            fact: "Safe chew toys can help keep a rabbit busy.",
        },
        // Question 15
        {
            id: "question-15",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "Where should a rabbit stay on a hot day?",
            options: ["In a cool, shaded place", "Out in the hot sunshine", "Right next to a heater"],
            correctIndex: 0,
            fact: "On hot days rabbits need access to fresh water and sometimes a few frozen water bottles to help them cool down.",
        },
        // Question 16
        {
            id: "question-16",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "How should a cage door be left after caring for a rabbit?",
            options: ["Closed and latched", "Left wide open", "Open just a little bit"],
            correctIndex: 0,
            fact: "A closed, latched door helps keep a rabbit safe at home.",
        },
        // Question 17
        {
            id: "question-17",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do when a rabbit is eating?",
            options: ["Let it eat quietly", "Take its food away", "Tap on its bowl"],
            correctIndex: 0,
            fact: "Quiet eating time helps a rabbit feel safe.",
        },
        // Question 18
        {
            id: "question-18",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What covers a rabbit's body?",
            options: ["Fur", "Feathers", "Scales"],
            correctIndex: 0,
            fact: "A rabbit's fur helps keep it warm.",
        },
        // Question 19
        {
            id: "question-19",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "When a rabbit runs super fast and hops in the air, what is this called?",
            options: ["Binky and Zoomies", "Jumps and sprints", "Playtime"],
            correctIndex: 0,
            fact: "A binky is a happy jump that rabbits do when they are excited.",
        },
        // Question 20
        {
            id: "question-20",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What can you use to learn about your rabbit?",
            options: ["A rabbit care book", "A racing video game", "A loud alarm clock"],
            correctIndex: 0,
            fact: "Learning with a grown-up helps you become a kind rabbit helper.",
        },
        // Question 21
        {
            id: "question-21",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do after giving a rabbit fresh water?",
            options: ["Make sure it can reach the water", "Pour the water out on the floor", "Hide the water behind the cage"],
            correctIndex: 0,
            fact: "A rabbit needs water it can easily reach.",
        },
        // Question 22
        {
            id: "question-22",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What food helps keep a rabbit's tummy healthy?",
            options: ["Grass hay and rabbit pellets", "Candy and chocolate chips", "Cookies and sweet cereal bars"],
            correctIndex: 0,
            fact: "Hay and rabbit pellets are good everyday foods for rabbits.",
        },
        // Question 23
        {
            id: "question-23",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "Who should help trim a rabbit's nails?",
            options: ["A grown-up who knows how", "A friend who has never tried", "Another rabbit in the barn"],
            correctIndex: 0,
            fact: "A grown-up can trim nails carefully to help keep a rabbit comfortable.",
        },
        // Question 24
        {
            id: "question-24",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What can a rabbit rest on in its home?",
            options: ["A clean resting board or mat", "A soaking wet bath towel", "A tall, wobbly pile of toys"],
            correctIndex: 0,
            fact: "A resting board or mat gives a rabbit a comfortable place to relax.",
        },
        // Question 25
        {
            id: "question-25",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "When should you place a nest box for a pregnant doe?",
            options: ["The day breeding happens", "About 7 days before the due date", "After you see kits born"],
            correctIndex: 1,
            fact: "Provide a box and straw or hay about 7 days before the due date, and allow the doe to line it herself.",
        },

        // Genetics section continues unchanged…
        // Question 26
        {
            id: "question-26",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "Two chestnut agouti (AA) parents each carry one recessive chinchilla gene. What percent of kits do you expect to be chinchilla?",
            options: ["25%", "50%", "75%"],
            correctIndex: 0,
            fact: "A simple Punnett square for two carriers predicts one out of four kits with two copies of the chinchilla gene.",
        },
        // Question 27
        {
            id: "question-27",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "How does a kit receive its coat-color genes?",
            options: ["Both copies come from the buck", "One allele comes from each parent", "Whichever grandparent had the darkest coat"],
            correctIndex: 1,
            fact: "Every kit inherits two alleles per locus—one from each parent.",
        },
        // Question 28
        {
            id: "question-28",
            topic: "Genetics",
            studyTrack: "senior",
            prompt:
                "If a heterozygous agouti (Aa) is bred to a self-colored recessive (aa), what percent of kits show the dominant agouti pattern?",
            options: ["0%", "25%", "50%"],
            correctIndex: 2,
            fact:
                "Half the kits receive the dominant A from the heterozygous parent, so about 50% present agouti.",
        },
        // Question 29
        {
            id: "question-29",
            topic: "Health & Biosecurity",
            studyTrack: "cloverbud",
            prompt: "What can show that a rabbit is doing well?",
            options: ["It is eating and drinking normally", "It is hiding and sitting still all day", "It has not touched its food or water"],
            correctIndex: 0,
            fact: "Healthy rabbits eat and drink daily. A grown-up should check this each day.",
        },
        // Question 30
        {
            id: "question-30",
            topic: "Health & Biosecurity",
            studyTrack: "cloverbud",
            prompt: "What should you do with a rabbit's water bowl?",
            options: ["Keep it clean", "Fill it with dirt", "Hide it"],
            correctIndex: 0,
            fact: "Rabbits need clean water every day. Wash and refill bowls often.",
        },
        // Question 31
        {
            id: "question-31",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What is a rabbit's baby called?",
            options: ["A kit", "A puppy", "A chick"],
            correctIndex: 0,
            fact: "A baby rabbit is called a kit.",
        },
        // Question 32
        {
            id: "question-32",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do near a sleeping rabbit?",
            options: ["Let it rest", "Wake it by yelling", "Tap its cage"],
            correctIndex: 0,
            fact: "Quiet rest helps rabbits feel safe.",
        },
        // Question 33
        {
            id: "question-33",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do if a rabbit looks scared?",
            options: ["Move slowly and be quiet", "Chase it around the room", "Make loud, silly sounds"],
            correctIndex: 0,
            fact: "Slow, quiet movements help rabbits feel safer.",
        },
        // Question 34
        {
            id: "question-34",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "Where should rabbit food stay?",
            options: ["In a clean feeder", "On the dirty floor", "In the water bowl"],
            correctIndex: 0,
            fact: "Clean food in a feeder helps rabbits stay healthy.",
        },
        // Question 35
        {
            id: "question-35",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What can you do to help clean a rabbit's home?",
            options: ["Work with a grown-up", "Make the home messier", "Throw food around"],
            correctIndex: 0,
            fact: "Helping keep a rabbit's home clean is kind care.",
        },
        // Question 36
        {
            id: "question-36",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should a rabbit have for a comfy nap?",
            options: ["A clean, dry place", "A cold, wet puddle", "A loud television"],
            correctIndex: 0,
            fact: "A clean, dry place helps rabbits rest comfortably.",
        },
        // Question 37
        {
            id: "question-37",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What is a kind way to give a rabbit space?",
            options: ["Watch from nearby", "Crowd around its cage", "Pull on its fur"],
            correctIndex: 0,
            fact: "Rabbits need room to rest and explore calmly.",
        },
        // Question 38
        {
            id: "question-38",
            topic: "Husbandry",
            studyTrack: "cloverbud",
            prompt: "What should you do if a rabbit's cage is open?",
            options: ["Tell a grown-up", "Walk away", "Scare the rabbit"],
            correctIndex: 0,
            fact: "A grown-up can help make sure the rabbit is safe.",
        },
        // Question 39
        {
            id: "question-39",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt:
                "On a 1–5 body condition scale, what score do breeders target for a show-ready rabbit?",
            options: ["2 (too lean)", "3 (ideal)", "5 (overweight)"],
            correctIndex: 1,
            fact:
                "A score of 3 means the loin feels smooth with a slight layer of flesh—ideal for posing on the table.",
        },
        // Question 40
        {
            id: "question-40",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is the single most critical nutrient to keep available at all times?",
            options: ["Pellets", "Fresh water", "Salt wheels"],
            correctIndex: 1,
            fact:
                "Rabbits can skip a meal briefly, but lack of water stops digestion and milk production almost immediately.",
        },
        // Question 41
        {
            id: "question-41",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "At how many days post-breeding can you gently palpate to confirm pregnancy?",
            options: ["5–7 days", "10–14 days", "25–30 days"],
            correctIndex: 1,
            fact:
                "Around day 12 the embryos feel like grapes or walnuts, giving breeders an early read on conception.",
        },
        // Question 42
        {
            id: "question-42",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "When should medium-breed kits typically be weaned?",
            options: ["1–2 weeks", "3–8 weeks", "10–12 weeks"],
            correctIndex: 1,
            fact:
                "Kits are weaned between 3 and 8 weeks old, once they are eating pellets well on their own.",
        },
        // Question 43
        {
            id: "question-43",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "Which ventilation practice best limits ammonia buildup in a rabbitry?",
            options: ["Keep every window shut so the air stays warm and still", "Use fans to bring in fresh air and push out stale air", "Spray cages and floors with water daily to settle dust"],
            correctIndex: 1,
            fact:
                "Constant airflow whisks away moisture and ammonia so respiratory systems stay clear.",
        },
        // Question 44
        {
            id: "question-44",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "Why does ARBA require a permanent tattoo in the rabbit's left ear?",
            options: ["It is a decoration that shows who won at past shows", "It is the official ID that matches the show paperwork", "It shows judges the rabbit's color variety and weight class"],
            correctIndex: 1,
            fact:
                "The tattoo number ties the rabbit to its entry card and pedigree during shows and registrations.",
        },
        // Question 45
        {
            id: "question-45",
            topic: "Genetics",
            studyTrack: "senior",
            prompt:
                "A homozygous agouti buck (AA) bred to a self-colored doe (aa) will produce kits with which genotype?",
            options: ["All Aa, showing agouti", "All aa, showing self", "Half Aa and half aa"],
            correctIndex: 0,
            fact:
                "Agouti (A) is dominant, so every kit from AA × aa turns out agouti while carrying the recessive self gene.",
        },
        // Question 46
        {
            id: "question-46",
            topic: "Genetics",
            studyTrack: "senior",
            prompt:
                "What phenotype results from pairing two homozygous recessive self rabbits (aa × aa)?",
            options: ["All kits agouti", "All kits self-colored", "Half agouti and half self"],
            correctIndex: 1,
            fact:
                "With only recessive alleles available, every kit receives aa and expresses the self color.",
        },
        // Question 47
        {
            id: "question-47",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "What is a common early sign of rabbit pasteurella (snuffles)?",
            options: ["Bright, clear eyes with a damp chin", "Sneezing with white nasal discharge", "A blue tongue and very cold ears"],
            correctIndex: 1,
            fact:
                "Snuffles often leaves thick white mucus on the forepaws where the rabbit wipes its nose.",
        },
        // Question 48
        {
            id: "question-48",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "How can breeders reduce the risk of RHDV2 entering their rabbitry?",
            options: ["Share water crocks between barns to build immunity", "Quarantine new or returning rabbits for 30+ days", "Let visitors handle the rabbits to get them used to germs"],
            correctIndex: 1,
            fact:
                "Dedicated equipment and strict quarantine help keep rabbit hemorrhagic disease outside your herd.",
        },

        // Question 49
        {
            id: "question-49",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "What is the recommended response when you suspect a contagious disease in your herd?",
            options: ["Sell the rabbits quickly before more of them get sick", "Isolate symptomatic rabbits and call a rabbit-savvy vet", "Wait until show season to see whether they recover"],
            correctIndex: 1,
            fact:
                "Immediate isolation, sanitation, and veterinary guidance slow outbreaks and protect the colony.",
        },
        // Question 50
        {
            id: "question-50",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt:
                "Which fur type features short guard hairs about half the length of normal coats, creating a plush texture?",
            options: ["Satin", "Rex", "Wool"],
            correctIndex: 1,
            fact:
                "Rex fur stands upright with very short guard hairs, so it feels like velvet when brushed backward.",
        },
        // Question 51
        {
            id: "question-51",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What body type describes meat breeds like the New Zealand or Californian?",
            options: ["Semi-arch", "Commercial", "Compact"],
            correctIndex: 1,
            fact:
                "Commercial body types are deep and rounded for efficient muscling and meat production.",
        },
        // Question 52
        {
            id: "question-52",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Flemish Giants are placed in which body type category?",
            options: ["Semi-arch", "Full-arch", "Compact"],
            correctIndex: 0,
            fact:
                "The semi-arch type, also called mandolin, rises slowly behind the shoulders and peaks over the hips, just like the Flemish.",
        },
        // Question 53
        {
            id: "question-53",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt:
                "Which show grouping highlights primarily pet or fancy breeds such as Dutch or Holland Lops?",
            options: ["Commercial", "Fancy", "Meat pen"],
            correctIndex: 1,
            fact:
                "Fancy breeds are prized for their markings and personality rather than production traits.",
        },
        // Question 54
        {
            id: "question-54",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does the term 'moon eye' describe in rabbit judging?",
            options: ["A desirable blue sheen across the coat", "A milky white spot or film on the eye", "A copper-colored ring around the iris"],
            correctIndex: 1,
            fact: "Moon eye, also called wall eye, is a disqualification. The cornea looks whitish, which gives the eye a milky appearance.",
        },
        // Question 55
        {
            id: "question-55",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "Which gene is required to produce blue-eyed white (BEW) rabbits?",
            options: ["Vienna gene", "Agouti gene", "Steel gene"],
            correctIndex: 0,
            fact: "BEW rabbits have two copies of the recessive Vienna gene (vv). REW rabbits have two copies of the albino gene (cc) instead.",
        },
        // Question 56
        {
            id: "question-56",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which of the following is recognized as a giant breed in the Standard?",
            options: ["Netherland Dwarf", "Flemish Giant", "Dutch"],
            correctIndex: 1,
            fact:
                "Flemish Giants regularly exceed 14 pounds, placing them squarely in the giant breed class.",
        },
        // Question 57
        {
            id: "question-57",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed consistently ranks among the most popular show entries in the U.S.?",
            options: ["Holland Lop", "Silver Marten", "Belgian Hare"],
            correctIndex: 0,
            fact: "Holland Lops are among ARBA's most popular breeds, known for their compact body type, rollback fur, and friendly nature.",
        },
        // Question 58
        {
            id: "question-58",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt:
                "How should a full-arch breed like a Tan or Checkered Giant be shown on the table?",
            options: ["Press the belly down until it touches the table", "Let it stand naturally showing daylight under the body", "Stretch it out flat with the legs behind it like a rug"],
            correctIndex: 1,
            fact:
                "Full-arch breeds are not posed. Let them run the table so they can show their natural arch from shoulders to hips.",
        },
        // Question 59
        {
            id: "question-59",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What is a 'charlie' in broken patterned rabbits?",
            options: ["A solid rabbit with no white markings at all", "A broken pattern with less than 10% color", "Any white rabbit that has two blue eyes"],
            correctIndex: 1,
            fact:
                "Charlies have two copies of the broken gene, so they show less than 10% color, often only on ears or nose.",
        },
        // Question 60
        {
            id: "question-60",
            topic: "Genetics",
            studyTrack: "junior",
            prompt: "Which description best matches the broken pattern?",
            options: ["Solid coat with ticking spread evenly from nose to tail", "White base with patches of color and a butterfly nose marking", "Agouti banding on every hair with a white belly and white tail"],
            correctIndex: 1,
            fact:
                "Broken rabbits display white fur and colored patches, ideally with a butterfly marking on the muzzle.",
        },
        // Question 61
        {
            id: "question-61",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How should a Harlequin rabbit's color be arranged?",
            options: ["Random splashes of three or more colors across the whole body", "Alternating bars or blocks of two colors on face, body, and feet", "A solid light body with darker color on the ears, nose, and feet"],
            correctIndex: 1,
            fact:
                "Harlequins look best with alternating orange and black (or blue/chocolate/lilac) sections like a checkerboard.",
        },
        // Question 62
        {
            id: "question-62",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does 'brindling' mean when judging coat color?",
            options: ["Evenly mixed guard hairs and undercolor", "Random streaks of two colors mixed together", "One solid self color from the skin to the tip"],
            correctIndex: 1,
            fact:
                "Brindling is when two colors streak together, often seen in Harlequins and sometimes faulted if too heavy.",
        },

        // Question 63
        {
            id: "question-63",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which marking error will fault a Dutch rabbit?",
            options: ["A straight saddle line around the body", "Uneven stop markings on the back feet", "A clean, even blaze on the face"],
            correctIndex: 1,
            fact:
                "Dutch stops must be even; a longer white foot on one side is a fault that lowers the score.",
        },
        // Question 64
        {
            id: "question-64",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What happens when a rabbit carries only one copy of the Vienna gene (Vv)?",
            options: ["It becomes an albino with bright pink eyes", "It shows Vienna marks like white paws or nose", "It grows a short, plush rex coat instead"],
            correctIndex: 1,
            fact:
                "Vienna carriers often show white mittens or a snip even though they are not full blue-eyed whites.",
        },
        // Question 65
        {
            id: "question-65",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "What does the rufus modifier add to a rabbit's coat?",
            options: ["Extra blue-gray shading", "Warm red/orange richness", "White ticking on the tips"],
            correctIndex: 1,
            fact: "Rufus deepens rusty orange tones, giving breeds like the Red New Zealand a rich, warm color.",
        },
        // Question 66
        {
            id: "question-66",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "Which grooming tool lifts shed undercoat during a heavy molt without breaking guard hairs?",
            options: [
                "Slicker brush with sharp wires",
                "Wide-tooth metal comb or rake",
                "Scissors to trim the coat",
            ],
            correctIndex: 1,
            fact:
                "A wide-tooth rake reaches through the topcoat and teases out loose wool while leaving guard hairs intact.",
        },
        // Question 67
        {
            id: "question-67",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "At what temperature should breeders begin emergency cooling steps such as frozen bottles or fans?",
            options: [
                "65°F (18°C)",
                "75°F (24°C)",
                "85°F (29°C)",
            ],
            correctIndex: 2,
            fact:
                "Once air temps climb into the mid-80s, rabbits struggle to dump heat, so active cooling prevents heat stress.",
        },
        // Question 68
        {
            id: "question-68",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is the average gestation length for domestic rabbits?",
            options: ["21 days", "31 days", "42 days"],
            correctIndex: 1,
            fact:
                "Most does kindle at about 31 days, so nest boxes go in around day 24.",
        },
        // Question 69
        {
            id: "question-69",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "Which absorbent material works best in a drop pan under wire cages?",
            options: ["A single layer of newspaper sheets", "Kiln-dried pine pellets or shavings", "Scented, clay-based clumping cat litter"],
            correctIndex: 1,
            fact:
                "Pine pellets or shavings soak urine and control odor while remaining safe if chewed.",
        },
        // Question 70
        {
            id: "question-70",
            topic: "Health & Biosecurity",
            studyTrack: "junior",
            prompt: "How often should you scrub crocks or water bottles to prevent biofilm build-up?",
            options: ["About once every month", "About once every week", "Daily or every other day"],
            correctIndex: 2,
            fact:
                "Biofilm forms quickly; frequent washing keeps bacteria from colonizing drinking equipment.",
        },
        // Question 71
        {
            id: "question-71",
            topic: "Health & Biosecurity",
            studyTrack: "junior",
            prompt: "What is the safest first step when a rabbit shows signs of overheating?",
            options: ["Immerse the rabbit in a tub of ice water right away", "Move it to a cool area and mist the ears with tepid water", "Offer chilled fruit treats and wait for it to settle down"],
            correctIndex: 1,
            fact:
                "Cooling the ears with room-temperature water and airflow lowers body temperature without shocking the rabbit.",
        },
        // Question 72
        {
            id: "question-72",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "How long should new or returning rabbits remain in quarantine before joining the herd?",
            options: ["7 days", "14 days", "30 days"],
            correctIndex: 2,
            fact:
                "A full 30-day quarantine lets hidden respiratory or GI issues appear before exposing the barn.",
        },
        // Question 73
        {
            id: "question-73",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What crude protein percentage do quality grower pellets supply for fryers and juniors?",
            options: ["12%", "16%", "22%"],
            correctIndex: 1,
            fact:
                "Most breeders feed a balanced 16% pellet to support muscle growth without making rabbits overly fat.",
        },
        // Question 74
        {
            id: "question-74",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "Meat-pen fryers are typically shown at what individual weight range?",
            options: [
                "2.0–3.0 lb (0.9–1.4 kg)",
                "3.5–5.5 lb (1.6–2.5 kg)",
                "6.5–7.0 lb (3.0–3.2 kg)",
            ],
            correctIndex: 1,
            fact:
                "Each rabbit in a meat pen must be no more than 10 weeks old and weigh 3.5 to 5.5 lb. A pen is three rabbits of the same breed and variety.",
        },
        // Question 75
        {
            id: "question-75",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "How should you store bagged pellets to keep nutrients intact?",
            options: ["Leave the bag open near the cages for easy scooping", "Seal them in a metal bin away from heat and sunlight", "Keep them on the shelf beside the lawn chemicals"],
            correctIndex: 1,
            fact:
                "A sealed metal bin in a cool, dry spot keeps pellets from absorbing moisture or odors.",
        },
        // Question 76
        {
            id: "question-76",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "How often should you check nest boxes during the first few days after kindling?",
            options: ["Once a week", "Once each day", "Only if you hear noise"],
            correctIndex: 1,
            fact:
                "Daily checks let you remove dead kits, add hay, and ensure everyone is warm and fed.",
        },
        // Question 77
        {
            id: "question-77",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What information belongs on a breeding record card to plan future pairings?",
            options: ["Only the doe's name, color, and current cage number", "Breeding date, buck used, due date, and litter results", "A full pedigree and show record for every single ancestor"],
            correctIndex: 1,
            fact:
                "Recording dates, mates, and litter notes helps you spot productive crosses and schedule rebreeds.",
        },
        // Breeding Rabbit Project - Juniors
        // Question 78
        {
            id: "question-78",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "Rabbits are known as 'prey animals.' What does that mean?",
            options: ["They hunt other animals for food", "They are hunted by other animals", "They only eat meat and insects", "They live alone underground"],
            correctIndex: 1,
            fact: "Prey animals are hunted by predators, making rabbits naturally cautious and easily stressed.",
        },
        // Question 79
        {
            id: "question-79",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "When should the nest box be placed in the hutch?",
            options: [
                "At birth",
                "At 10 days old",
                "About a week before kindling",
                "After kits open their eyes",
            ],
            correctIndex: 2,
            fact: "Placing the nest box about 7 days before kindling gives the doe time to prepare it with fur and hay.",
        },
        // Question 80
        {
            id: "question-80",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What does gestation mean?",
            options: [
                "Nursing young",
                "Pregnancy period",
                "Eye opening",
                "Pedigree recording",
            ],
            correctIndex: 1,
            fact: "Gestation is the period from conception to birth, averaging 31 days in rabbits.",
        },
        // Question 81
        {
            id: "question-81",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "How old are rabbits when they first open their eyes?",
            options: [
                "3–4 days",
                "8–10 days",
                "14–16 days",
                "21 days",
            ],
            correctIndex: 1,
            fact: "Newborn kits open their eyes around 8–10 days old as their eyelids develop.",
        },
        // Question 82
        {
            id: "question-82",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is kindling?",
            options: [
                "Rabbit pregnancy",
                "Rabbit giving birth",
                "Rabbit nursing",
                "Rabbit tattooing",
            ],
            correctIndex: 1,
            fact: "Kindling is the term used when a doe gives birth to a litter of kits.",
        },
        // Question 83
        {
            id: "question-83",
            topic: "ARBA Procedures",
            studyTrack: "junior",
            prompt: "What is a pedigree?",
            options: ["A tattoo in the rabbit's ear", "A family record of ancestry", "A type of show-quality fur", "A weekly feeding program"],
            correctIndex: 1,
            fact: "A pedigree documents the ancestry of a rabbit, showing parents, grandparents, and great-grandparents.",
        },

        // Question 84
        {
            id: "question-84",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is a male rabbit called? What is a female rabbit called? What is a newborn called?",
            options: [
                "Buck, Doe, Kit",
                "Ram, Ewe, Lamb",
                "Bull, Cow, Calf",
                "Drake, Hen, Chick",
            ],
            correctIndex: 0,
            fact: "Buck is the male, doe is the female, and kit is the newborn rabbit.",
        },
        // Question 85
        {
            id: "question-85",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "According to the Standard, how many breeds of rabbits are there? Name the most recent breed.",
            options: [
                "20, Lionhead",
                "50, Lionhead",
                "50+, Velveteen Lop",
                "100, Flemish Giant",
            ],
            correctIndex: 2,
            fact: "ARBA recognizes more than 50 breeds. The Velveteen Lop is the newest, recognized in October 2026.",
        },
        // Question 86
        {
            id: "question-86",
            topic: "ARBA Procedures",
            studyTrack: "junior",
            prompt: "What does a national rabbit-breeders association provide?",
            options: ["Breed standards, registration, and shows", "Free cages and feed for all its members", "Veterinary care for every show rabbit", "A home for rabbits that need rescuing"],
            correctIndex: 0,
            fact: "A national rabbit-breeders association provides breed standards, registration, education, and show programs.",
        },
        // Question 87
        {
            id: "question-87",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is the range of gestation for rabbits?",
            options: [
                "10–15 days",
                "20–25 days",
                "28–32 days",
                "40–45 days",
            ],
            correctIndex: 2,
            fact: "Rabbit gestation typically ranges from 28–32 days, with most does kindling around day 31.",
        },
        // Question 88
        {
            id: "question-88",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is the most important nutrient for rabbits?",
            options: [
                "Protein",
                "Carbohydrates",
                "Water",
                "Fiber",
            ],
            correctIndex: 2,
            fact: "Water is critical for all body functions; rabbits can survive longer without food than without water.",
        },
        // Question 89
        {
            id: "question-89",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Name a breed that is a 4-class rabbit and a breed that is a 6-class rabbit.",
            options: [
                "Mini Rex (4-class), New Zealand (6-class)",
                "Flemish Giant (4-class), Netherland Dwarf (6-class)",
                "Lop (4-class), Angora (6-class)",
                "Netherland Dwarf (4-class), Holland Lop (6-class)",
            ],
            correctIndex: 0,
            fact: "Class is a weight category: 4-class breeds split into junior and senior for each sex, while heavier 6-class breeds add an intermediate class. Mini Rex are 4-class; New Zealands are 6-class.",
        },
        // Question 90
        {
            id: "question-90",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What is a disqualification?",
            options: ["A rabbit removed from show for not meeting standards", "A rabbit that wins its class but is not registered", "A rabbit that is shown without a full pedigree", "A rabbit that is tattooed on the day of the show"],
            correctIndex: 0,
            fact: "A disqualification removes a rabbit from competition for serious deviations from breed standards.",
        },
        // Question 91
        {
            id: "question-91",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is the 4-H Motto?",
            options: ["To Make the Best Better", "Always Do Your Very Best", "Learning by Doing", "Grow with 4-H"],
            correctIndex: 0,
            fact: "The 4-H motto 'To Make the Best Better' reflects the organization's commitment to improvement.",
        },
        // Question 92
        {
            id: "question-92",
            topic: "Health & Biosecurity",
            studyTrack: "junior",
            prompt: "Name one reason you would quarantine a rabbit.",
            options: ["To prevent disease spread", "To help it gain weight faster", "To improve its fur", "To train it for shows"],
            correctIndex: 0,
            fact: "Quarantine isolates sick or new rabbits for 30+ days to prevent contagious diseases from spreading.",
        },
        // Question 93
        {
            id: "question-93",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "Rabbits are naturally nervous and subject to stress. Name one thing people can do to avoid frightening them.",
            options: [
                "Loud noises",
                "Sudden movements",
                "Gentle handling",
                "Bright lights",
            ],
            correctIndex: 2,
            fact: "Gentle, calm handling reduces stress and prevents injuries from frightened rabbits kicking or jumping.",
        },
        // Question 94
        {
            id: "question-94",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What does lactate mean?",
            options: [
                "To produce milk",
                "To give birth",
                "To tattoo",
                "To eat cecotropes",
            ],
            correctIndex: 0,
            fact: "Lactate means to produce milk; lactation in does is essential for kit survival.",
        },
        // Breeding Rabbit Project - Intermediates
        // Question 95
        {
            id: "question-95",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "When should the nesting box be removed from the cage?",
            options: [
                "At birth",
                "At 2 weeks",
                "At 4 weeks",
                "At 8 weeks",
            ],
            correctIndex: 2,
            fact: "Remove the nest box at 3–4 weeks, when kits are moving around and starting to eat pellets. Weaning can happen any time from 3 to 8 weeks.",
        },
        // Question 96
        {
            id: "question-96",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which option lists three grounds for disqualification?",
            options: ["Wrong color, missing toenail, malocclusion", "Complete pedigree, clear tattoo, heavy bone", "Soft fur, clean cage, recent feeding", "Long whiskers, round eyes, short tail"],
            correctIndex: 0,
            fact: "Disqualifications include serious faults like wrong body color, malocclusion (buck teeth), and missing claws.",
        },
        // Question 97
        {
            id: "question-97",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "What causes mastitis?",
            options: ["Too much hay in the nest box", "Bacterial infection in mammary glands", "Poor airflow through the rabbitry", "A long-term shortage of vitamin D in the diet"],
            correctIndex: 1,
            fact: "Mastitis is a painful bacterial infection of the udder, often caused by dirty conditions or injury.",
        },
        // Question 98
        {
            id: "question-98",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is a sire?",
            options: ["Female rabbit that has kindled", "Male rabbit used for breeding", "Newborn rabbit in the nest box", "A written pedigree record"],
            correctIndex: 1,
            fact: "A sire is a male rabbit selected for breeding; the term is also used for a pedigree ancestor.",
        },
        // Question 99
        {
            id: "question-99",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Name a rabbit breed used for wool production.",
            options: [
                "Angora",
                "Rex",
                "Lop",
                "Californian",
            ],
            correctIndex: 0,
            fact: "Angoras are famous for their soft, long wool, which is harvested for yarn and textiles.",
        },
        // Question 100
        {
            id: "question-100",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "What are the four breeding programs?",
            options: ["Line breeding, inbreeding, outcrossing, crossbreeding", "Tattooing, weighing, registering, and pedigree writing", "Agouti, self, shaded, and tan pattern", "Junior, intermediate, senior, and market"],
            correctIndex: 0,
            fact: "These four programs control how genetics are managed to improve breed qualities and health.",
        },
        // Question 101
        {
            id: "question-101",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What is 'finish' in rabbit judging?",
            options: ["The condition of fur and body", "The final week of gestation", "The last step of tattooing", "The last line of a pedigree record"],
            correctIndex: 0,
            fact: "Finish refers to how well-groomed and conditioned a rabbit appears, affecting show scores.",
        },

        // Question 102
        {
            id: "question-102",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "What is the treatment for Vent Disease?",
            options: [
                "Penicillin",
                "Vitamin C",
                "Tattooing",
                "Quarantine only",
            ],
            correctIndex: 0,
            fact: "Vent Disease (spirochetosis) is treated with penicillin injections; affected rabbits may be culled.",
        },
        // Question 103
        {
            id: "question-103",
            topic: "ARBA Procedures",
            studyTrack: "junior",
            prompt: "Why should you tattoo a rabbit?",
            options: [
                "Identification",
                "Fur quality",
                "Pedigree",
                "Feeding program",
            ],
            correctIndex: 0,
            fact: "Tattoos permanently identify rabbits and link them to registration papers and show entries.",
        },
        // Question 104
        {
            id: "question-104",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are the four types of fur found in recognized rabbit breeds?",
            options: [
                "Normal, Rex, Satin, Wool",
                "Short, Long, Curly, Straight",
                "Agouti, Self, Shaded, Tan",
                "Guard, Undercoat, Wool, Satin",
            ],
            correctIndex: 0,
            fact: "The standard recognizes four fur types: Normal, Rex, Satin, and Wool.",
        },
        // Question 105
        {
            id: "question-105",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is coprophagy?",
            options: ["Eating cecotropes", "Eating long-stem hay", "Eating pellets", "Eating loose fur"],
            correctIndex: 0,
            fact: "Coprophagy is the rabbit's natural behavior of eating cecotropes to extract nutrients.",
        },
        // Question 106
        {
            id: "question-106",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            prompt: "What is VCPR?",
            options: ["Veterinary Client Patient Relationship", "Voluntary Cage and Pen Registration", "Verified Care Program for Pet Rabbits", "Veterinary Certificate for Pet Rabbits"],
            correctIndex: 0,
            fact: "VCPR is required before using prescription medications; it establishes a legal vet-owner relationship.",
        },
        // Question 107
        {
            id: "question-107",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "Name two causes of losses in newborn litters.",
            options: [
                "Chilling, starvation",
                "Tattooing, grooming",
                "Pedigree, fur type",
                "Cage size, feed type",
            ],
            correctIndex: 0,
            fact: "Chilling and starvation are common causes of kit mortality; proper nest boxes prevent these.",
        },
        // Question 108
        {
            id: "question-108",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What is the Standard of Perfection?",
            options: ["The official guide for judging each breed", "A feeding plan for show-ready rabbits", "A step-by-step tattooing method", "A breeding plan for improving litter size"],
            correctIndex: 0,
            fact: "The Standard of Perfection is ARBA's official guide describing ideal characteristics for each breed.",
        },
        // Market Rabbit Project - Juniors
        // Question 109
        {
            id: "question-109",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "In the United States, how are rabbits raised for meat or fiber usually classified?",
            options: ["Livestock", "Wildlife", "Poultry", "Exotic pets"],
            correctIndex: 0,
            fact: "Rabbits raised for meat or fiber are generally treated as livestock, which is why 4-H and fairs offer rabbit market projects. Local rules for pet rabbits can vary.",
        },
        // Question 110
        {
            id: "question-110",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "Name two purposes a rabbit is used for.",
            options: [
                "Meat and fur",
                "Guard animals and draft work",
                "Transportation",
                "Companionship only",
            ],
            correctIndex: 0,
            fact: "Rabbits are primarily raised for meat and fur; they are also kept as pets and show animals.",
        },
        // Question 111
        {
            id: "question-111",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "In which ear should rabbits be tattooed?",
            options: [
                "Left",
                "Right",
                "Both",
                "Either is acceptable",
            ],
            correctIndex: 0,
            fact: "The rabbit's own ID goes in the left ear. The right ear is saved for the registration mark that a registrar adds.",
        },
        // ARBA Standard & Genetics - Advanced
        // Question 112
        {
            id: "question-112",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed is recognized in the Standard as having a 'mandolin' body type?",
            options: [
                "Mini Rex",
                "American Fuzzy Lop",
                "American",
                "Netherland Dwarf",
            ],
            correctIndex: 2,
            fact: "Mandolin is another name for the semi-arch type. The American breed is a classic mandolin/semi-arch breed.",
        },
        // Question 113
        {
            id: "question-113",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed was most recently added to the Standard of Perfection?",
            options: [
                "Velveteen Lop",
                "Silver Marten",
                "Harlequin",
                "Champagne d'Argent",
            ],
            correctIndex: 0,
            fact: "ARBA recognized the Velveteen Lop in October 2026. It is known for its long lopped ears and plush fur.",
        },
        // Question 114
        {
            id: "question-114",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What genotype produces a 'Blue' rabbit?",
            options: [
                "aa B_ C_ dd E_",
                "aa bb C_ D_ E_",
                "A_ B_ C_ D_ E_",
                "aa B_ C_ D_ E_",
            ],
            correctIndex: 0,
            fact: "Blue is black plus dilution. The rabbit has the black gene (B_), and two dilute genes (dd) soften the black to blue.",
        },
        // Question 115
        {
            id: "question-115",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group does 'Sable Point' belong to?",
            options: [
                "Agouti",
                "Shaded",
                "Self",
                "Tan Pattern",
            ],
            correctIndex: 1,
            fact: "Sable Point is a shaded color pattern with darker coloring on points like ears and face.",
        },
        // Question 116
        {
            id: "question-116",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which of the following is a disqualification in rabbit shows?",
            options: ["Missing toenail", "Slightly uneven fur", "Small litter size", "A little loose fur"],
            correctIndex: 0,
            fact: "Missing toenails are considered disqualifications as they affect the rabbit's structure and movement.",
        },
        // Question 117
        {
            id: "question-117",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which condition is a permanent disqualification?",
            options: [
                "Malocclusion",
                "Broken toenail",
                "Minor ear tear",
                "Slightly dirty coat",
            ],
            correctIndex: 0,
            fact: "Malocclusion (buck teeth or misaligned jaw) is a permanent disqualification that affects eating.",
        },
        // Question 118
        {
            id: "question-118",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "What must be true for a rabbit to be registered with ARBA?",
            options: ["Rabbit must meet breed standard and have a complete 3-generation pedigree", "Rabbit must be tattooed, weigh over 5 lbs, and have won at least one show", "Rabbit must be shown at least once and have placed first in its class", "Rabbit must be bred by the registrar who signs the certificate"],
            correctIndex: 0,
            fact: "ARBA registration requires a rabbit at least 6 months old that meets the senior requirements for its breed and has a complete three-generation pedigree.",
        },
        // Question 119
        {
            id: "question-119",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "What is the minimum age for a rabbit to be registered with ARBA?",
            options: [
                "6 weeks",
                "3 months",
                "6 months",
                "1 year",
            ],
            correctIndex: 2,
            fact: "ARBA animal registration requires a rabbit to be at least 6 months old. Animal registration and show entry are separate processes.",
        },

        // Question 120
        {
            id: "question-120",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "What does the 'E' locus control in rabbit genetics?",
            options: ["Texture of the fur", "Extension of color", "Shape of the body", "Length of the ears"],
            correctIndex: 1,
            fact: "The E locus controls whether pigment is extended throughout the coat or restricted.",
        },
        // Question 121
        {
            id: "question-121",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "On the show table, what does 'finish' mean?",
            options: ["The overall condition of flesh and fur", "The last step in tattooing the ear", "The final days of a doe's gestation", "The completed family record on a pedigree"],
            correctIndex: 0,
            fact: "Finish refers to the overall condition of flesh and fur, showing grooming and health.",
        },
        // Question 122
        {
            id: "question-122",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is classified as a 4-class rabbit?",
            options: [
                "Mini Rex",
                "Flemish Giant",
                "New Zealand",
                "Californian",
            ],
            correctIndex: 0,
            fact: "Mini Rex are lighter breeds, placing them in the 4-class category by weight.",
        },
        // Question 123
        {
            id: "question-123",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is classified as a 6-class rabbit?",
            options: [
                "New Zealand",
                "Netherland Dwarf",
                "Mini Rex",
                "Holland Lop",
            ],
            correctIndex: 0,
            fact: "New Zealand rabbits are large meat breeds, placing them in the 6-class category.",
        },
        // Question 124
        {
            id: "question-124",
            topic: "ARBA Procedures",
            studyTrack: "junior",
            prompt: "What is ARBA dedicated to?",
            options: ["Promoting, developing, and improving rabbits and cavies", "Rescuing and rehoming pet rabbits, cavies, and hamsters", "Protecting wild rabbits and the places where they live", "Running youth livestock programs for all farm animals"],
            correctIndex: 0,
            fact: "ARBA is dedicated to the promotion, development, and improvement of the domestic rabbit and cavy.",
        },
        // Question 125
        {
            id: "question-125",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which body type is NOT recognized in the Standard?",
            options: [
                "Compact",
                "Commercial",
                "Cylindrical",
                "Athletic",
            ],
            correctIndex: 3,
            fact: "The standard recognizes compact, commercial, cylindrical, semi-arch, and full-arch body types.",
        },
        // Question 126
        {
            id: "question-126",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is known for wool production?",
            options: [
                "Angora",
                "Rex",
                "Californian",
                "Lop",
            ],
            correctIndex: 0,
            fact: "Angoras produce long, soft wool that is harvested for textiles and yarn.",
        },
        // Question 127
        {
            id: "question-127",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed originated in France?",
            options: ["Champagne d'Argent", "American Chinchilla", "Netherland Dwarf", "English Spot"],
            correctIndex: 0,
            fact: "Champagne d'Argent rabbits originated in France and are known for their silvery coat.",
        },
        // Question 128
        {
            id: "question-128",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is palpation used for in rabbit breeding?",
            options: ["To feel for pregnancy", "To check the fur texture", "To measure body type", "To read the tattoo"],
            correctIndex: 0,
            fact: "Palpation around day 10–14 allows breeders to confirm pregnancy by feeling embryos.",
        },
        // Question 129
        {
            id: "question-129",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of the following is a temporary disqualification?",
            options: [
                "Sore hocks",
                "Malocclusion",
                "Wrong eye color",
                "Missing toenail",
            ],
            correctIndex: 0,
            fact: "Sore hocks are a disqualification when the foot is infected or bleeding, not merely bare. The rabbit may be shown again after they heal.",
        },
        // Question 130
        {
            id: "question-130",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed has a cylindrical body type?",
            options: [
                "Himalayan",
                "Flemish Giant",
                "Mini Rex",
                "Lop",
            ],
            correctIndex: 0,
            fact: "Himalayans have a distinctive cylindrical body shape, narrow at shoulders and hindquarters.",
        },
        // Question 131
        {
            id: "question-131",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed has a compact body type?",
            options: ["Netherland Dwarf", "Flemish Giant", "New Zealand", "American Chinchilla"],
            correctIndex: 0,
            fact: "Netherland Dwarfs are small and compact, representing the smallest recognized breed type.",
        },
        // Question 132
        {
            id: "question-132",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed has a commercial body type?",
            options: [
                "Californian",
                "Himalayan",
                "Mini Rex",
                "Holland Lop",
            ],
            correctIndex: 0,
            fact: "Californians have a deep, commercial body type ideal for meat production.",
        },
        // Question 133
        {
            id: "question-133",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed has a semi-arch body type?",
            options: ["Flemish Giant", "Californian", "Mini Rex", "French Angora"],
            correctIndex: 0,
            fact: "Flemish Giants display the semi-arch body, rising behind the shoulders and over the hips.",
        },
        // Question 134
        {
            id: "question-134",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breed has a full-arch body type?",
            options: ["Belgian Hare", "Californian", "Mini Rex", "French Angora"],
            correctIndex: 0,
            fact: "Belgian Hares have a distinctive full-arch, with the body arched high throughout.",
        },
        // Question 135
        {
            id: "question-135",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What is the Standard of Perfection used for?",
            options: [
                "Judging rabbits",
                "Feeding rabbits",
                "Tattooing rabbits",
                "Breeding rabbits",
            ],
            correctIndex: 0,
            fact: "The Standard of Perfection is the official guideline judges use to evaluate rabbits in shows.",
        },
        // Question 136
        {
            id: "question-136",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of the following is NOT a recognized fur type in the Standard?",
            options: [
                "Normal",
                "Rex",
                "Satin",
                "Curly",
            ],
            correctIndex: 3,
            fact: "The standard recognizes Normal, Rex, Satin, and Wool fur types; Curly is not an official category.",
        },
        // Question 137
        {
            id: "question-137",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is known for satin fur?",
            options: [
                "Satin",
                "Rex",
                "Angora",
                "Californian",
            ],
            correctIndex: 0,
            fact: "The Satin breed features a distinctive lustrous, satiny coat texture.",
        },

        // Question 138
        {
            id: "question-138",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is known for rex fur?",
            options: [
                "Rex",
                "Satin",
                "Angora",
                "Californian",
            ],
            correctIndex: 0,
            fact: "Rex breeds have short, plush fur. Their guard hairs are very short and even with the rest of the coat, giving a velvet-like texture.",
        },
        // Question 139
        {
            id: "question-139",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is known for wool fur?",
            options: [
                "Angora",
                "Rex",
                "Satin",
                "Californian",
            ],
            correctIndex: 0,
            fact: "Angoras produce long, woolly coats that require regular grooming and harvesting.",
        },
        // Question 140
        {
            id: "question-140",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is known for normal fur?",
            options: ["New Zealand", "Rex", "Satin", "English Angora"],
            correctIndex: 0,
            fact: "New Zealand rabbits have normal fur, the standard coat type for most rabbit breeds.",
        },
        // Question 141
        {
            id: "question-141",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "Which of the following is required for rabbit registration?",
            options: [
                "Tattoo",
                "Show record",
                "Breeder's certificate",
                "Fur type approval",
            ],
            correctIndex: 0,
            fact: "A permanent tattoo in the left ear is required for registration, to link the rabbit to its papers.",
        },
        // Advanced Genetics - Gene Loci
        // Question 142
        {
            id: "question-142",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "Which gene locus controls chinchilla coloration?",
            options: [
                "A locus",
                "B locus",
                "C locus",
                "D locus",
            ],
            correctIndex: 2,
            fact: "The C locus controls pigment deposition; the chinchilla allele reduces yellow pigment, creating the chinchilla pattern.",
        },
        // Question 143
        {
            id: "question-143",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "Which gene locus determines dilute vs. full color?",
            options: [
                "A locus",
                "B locus",
                "C locus",
                "D locus",
            ],
            correctIndex: 3,
            fact: "The D locus controls pigment granule size; dd creates dilute colors like blue and lilac.",
        },
        // Question 144
        {
            id: "question-144",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "Which gene locus determines chocolate vs. black?",
            options: [
                "A locus",
                "B locus",
                "C locus",
                "D locus",
            ],
            correctIndex: 1,
            fact: "The B locus controls brown pigment; bb creates chocolate coloration, while B_ produces black.",
        },
        // Question 145
        {
            id: "question-145",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "Which gene locus determines agouti vs. self coloring?",
            options: [
                "A locus",
                "B locus",
                "C locus",
                "D locus",
            ],
            correctIndex: 0,
            fact: "The A locus controls agouti banding in the hair; aa produces self-colored rabbits.",
        },
        // Question 146
        {
            id: "question-146",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "Which gene locus determines full color vs. albino?",
            options: [
                "A locus",
                "B locus",
                "C locus",
                "D locus",
            ],
            correctIndex: 2,
            fact: "The C locus controls pigment production; the albino allele (cc) results in no pigment deposition.",
        },
        // Question 147
        {
            id: "question-147",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What genotype produces a Chocolate rabbit?",
            options: [
                "aa bb C_ D_ E_",
                "aa B_ C_ dd E_",
                "A_ B_ C_ D_ E_",
                "A_ bb C_ D_ E_",
            ],
            correctIndex: 0,
            fact: "Chocolate rabbits are self-colored (aa) with brown pigment (bb).",
        },
        // Question 148
        {
            id: "question-148",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What genotype produces a Lilac rabbit?",
            options: [
                "aa bb C_ D_ E_",
                "aa B_ C_ dd E_",
                "aa bb C_ dd E_",
                "A_ B_ C_ D_ E_",
            ],
            correctIndex: 2,
            fact: "Lilac requires self coloring (aa), brown pigment (bb), and dilution (dd).",
        },
        // Question 149
        {
            id: "question-149",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What genotype produces a Himalayan rabbit?",
            options: [
                "aa B_ chch D_ E_",
                "aa bb C_ D_ E_",
                "A_ B_ C_ D_ E_",
                "aa B_ C_ D_ E_",
            ],
            correctIndex: 0,
            fact: "The Himalayan gene is written ch. In a rabbit with two copies (chch), color shows only on cooler areas like the ears, nose, feet, and tail.",
        },
        // Question 150
        {
            id: "question-150",
            topic: "Genetics",
            studyTrack: "senior",
            prompt: "What genotype produces a Chocolate Chinchilla rabbit?",
            options: ["A_ bb cchd_ D_ E_", "A_ B_ C_ D_ E_", "aa bb C_ D_ E_", "A_ B_ chch D_ E_"],
            correctIndex: 0,
            fact: "Chocolate Chinchilla combines agouti (A_), brown pigment (bb), the chinchilla gene (cchd), and undiluted color (D_).",
        },
        // Registration & Registrar Rules
        // Question 151
        {
            id: "question-151",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "How many generations must appear on a pedigree for ARBA registration?",
            options: [
                "2 generations",
                "3 generations",
                "4 generations",
                "5 generations",
            ],
            correctIndex: 1,
            fact: "ARBA registration requires a complete three-generation pedigree: the rabbit's parents, grandparents, and great-grandparents.",
        },
        // Question 152
        {
            id: "question-152",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "Who assigns a rabbit's registration number?",
            options: ["Any breeder", "The registrar", "The show secretary", "The judge"],
            correctIndex: 1,
            fact: "The registrar assigns the number on the day of registration. The ARBA office then processes the application and issues the certificate.",
        },
        // Question 153
        {
            id: "question-153",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "What must a registrar verify before signing a registration certificate?",
            options: ["The number of shows the rabbit has won this year", "Correct tattoo and conformity to breed standard", "The rabbit's fur type and nothing else", "The length of the pedigree and nothing else"],
            correctIndex: 1,
            fact: "Registrars must ensure the rabbit meets its breed standard and has proper identification.",
        },
        // Question 154
        {
            id: "question-154",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "How long is a rabbit's registration valid?",
            options: ["For one year after signing", "For three years", "Until the rabbit's next show", "For the life of the rabbit"],
            correctIndex: 3,
            fact: "Registration is permanent and remains valid throughout the rabbit's lifetime.",
        },
        // Question 155
        {
            id: "question-155",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "How many qualifying show legs are required for a rabbit to earn a Grand Champion certificate?",
            options: [
                "2 legs",
                "3 legs",
                "4 legs",
                "5 legs",
            ],
            correctIndex: 1,
            fact: "A rabbit must be registered and earn 3 qualifying show legs to become a Grand Champion.",
        },
        // Question 156
        {
            id: "question-156",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "Who can issue a Grand Champion certificate?",
            options: [
                "Any breeder",
                "The ARBA office",
                "The show secretary",
                "The judge",
            ],
            correctIndex: 1,
            fact: "The owner sends the qualifying legs to the ARBA office, which issues the Grand Champion certificate.",
        },
        // Disqualifications - Eye Color
        // Question 157
        {
            id: "question-157",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which eye color is a disqualification in a Blue rabbit?",
            options: ["Blue-gray eyes that are bright", "Only brown eyes, not pink ones", "Only pink eyes, not brown ones", "Any color other than blue-gray"],
            correctIndex: 3,
            fact: "Blue rabbits must have blue-gray eyes; any other eye color is a disqualification.",
        },
        // Question 158
        {
            id: "question-158",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which eye color should a Lilac rabbit have?",
            options: ["Brown eyes", "Pink eyes", "Blue-gray eyes", "Hazel eyes"],
            correctIndex: 2,
            fact: "Lilac rabbits must have blue-gray eyes; any other eye color is a disqualification.",
        },
        // Breed Standards - Fur Characteristics
        // Question 159
        {
            id: "question-159",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is recognized for having 'flyback' fur?",
            options: ["New Zealand", "Rex", "Satin", "English Angora"],
            correctIndex: 0,
            fact: "New Zealand rabbits have flyback fur that springs back quickly when brushed backward.",
        },
        // Question 160
        {
            id: "question-160",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is recognized for having 'rollback' fur?",
            options: ["Mini Rex", "Holland Lop", "Checkered Giant", "Californian"],
            correctIndex: 1,
            fact: "Holland Lops have rollback fur that slowly returns when brushed backward.",
        },
        // Question 161
        {
            id: "question-161",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is recognized for having 'standing' fur?",
            options: ["Silver Fox", "Rex", "Satin", "English Angora"],
            correctIndex: 0,
            fact: "Silver Fox rabbits have standing fur that remains upright and does not lie flat.",
        },
        // Show & SOP Knowledge - Body Types
        // Question 162
        {
            id: "question-162",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How many body types are recognized in the Standard?",
            options: [
                "4 types",
                "5 types",
                "6 types",
                "7 types",
            ],
            correctIndex: 1,
            fact: "The standard recognizes five body types: Compact, Commercial, Cylindrical, Semi-Arch, and Full-Arch.",
        },
        // Show & SOP Knowledge - Fur Types
        // Question 163
        {
            id: "question-163",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which fur type is unique for its sheen caused by transparent hair shafts?",
            options: [
                "Satin",
                "Rex",
                "Wool",
                "Normal",
            ],
            correctIndex: 0,
            fact: "Satin hair has a finer shaft and a more transparent outer shell, so it reflects more light and creates a lustrous sheen.",
        },
        // Question 164
        {
            id: "question-164",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which fur type has very short guard hairs that are even with the rest of the coat?",
            options: [
                "Rex",
                "Satin",
                "Wool",
                "Normal",
            ],
            correctIndex: 0,
            fact: "Rex guard hairs are short, upright, and the same length as the rest of the fur, creating a uniform plush texture.",
        },

        // Breed Judging Specialties
        // Question 165
        {
            id: "question-165",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which breed is judged primarily on wool quality?",
            options: [
                "Angora",
                "Rex",
                "Satin",
                "Californian",
            ],
            correctIndex: 0,
            fact: "Angoras are evaluated primarily on wool length, density, texture, and condition.",
        },
        // Question 166
        {
            id: "question-166",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which breeds are judged primarily on meat type and commercial qualities?",
            options: ["New Zealand and Californian", "Rex and Mini Rex", "English and French Angora", "American Fuzzy Lop and Mini Lop"],
            correctIndex: 0,
            fact: "New Zealand and Californian are classic meat breeds, judged on commercial body type, condition, and uniformity.",
        },
        // Question 167
        {
            id: "question-167",
            topic: "Breeds & Judging",
            studyTrack: "senior",
            prompt: "According to the Standard of Perfection, what are the four factors for judging meat pens (in order)?",
            options: ["Meat type, condition, uniformity, fur", "Uniformity, fur, meat type, condition", "Size, color, pedigree, tattoo", "Condition, fur, pedigree, tattoo"],
            correctIndex: 0,
            fact: "Meat pen judging prioritizes meat type first, then condition, uniformity, and fur quality.",
        },
        // Question 168
        {
            id: "question-168",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What is the primary purpose of the Standard of Perfection?",
            options: ["To provide judging criteria that promote breed improvement", "To record the pedigrees of every registered show rabbit", "To track which feed programs produce the heaviest rabbits", "To regulate the tattooing methods that breeders may use"],
            correctIndex: 0,
            fact: "The Standard of Perfection gives judges uniform criteria and guides breeders toward improving each breed.",
        },
        // Question 169
        {
            id: "registration-pedigree-details",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "What must a registration pedigree list for every ancestor?",
            options: ["Name and birthplace only", "Name, ear number, variety, and weight", "Show wins, judge names, and class sizes", "Feed program and vaccination dates"],
            correctIndex: 1,
            fact: "ARBA's registration guide asks for each ancestor's name, ear number, variety, and weight. Registration and Grand Champion numbers are added if the ancestor has them.",
        },
        // Question 170
        {
            id: "question-170",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of the following is a breed-specific disqualification in Rex rabbits?",
            options: ["Fur under ½ inch or over ⅞ inch", "A slightly dirty coat on show day", "A minor tear on the tip of one ear", "A toenail that is broken but present"],
            correctIndex: 0,
            fact: "Rex fur should be about ⅝ inch long. Fur shorter than ½ inch or longer than ⅞ inch is a disqualification. Rex are also judged on commercial body type, condition, and balance.",
        },
        // Question 171
        {
            id: "question-171",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which three wool qualities are judged in Angora rabbits?",
            options: ["Density, texture, and length", "Color, scent, and thickness", "Weight, age, and curl", "Shine, shade, and warmth"],
            correctIndex: 0,
            fact: "Wool is judged on density, texture, and length for each wool breed, including the balance of guard hairs and underwool.",
        },
        // Question 172
        {
            id: "question-172",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "Which of the following is a fault but NOT a disqualification?",
            options: ["Slightly uneven fur", "Malocclusion of the teeth", "Missing toenail", "Wrong eye color"],
            correctIndex: 0,
            fact: "Slightly uneven fur is a fault that deducts points but does not disqualify the rabbit.",
        },
        // Question 173
        {
            id: "question-173",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "You are registering a rabbit with a missing toenail. What do you do?",
            options: [
                "Register it anyway",
                "Refuse registration",
                "Ask the breeder to tattoo again",
                "Ignore the fault",
            ],
            correctIndex: 1,
            fact: "A missing toenail is a disqualification from both competition and registration, so the rabbit cannot be registered.",
        },

        // Registrar Scenario - Incomplete Pedigree
        // Question 174
        {
            id: "question-174",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "A rabbit has a pedigree missing one grandparent. Can it be registered?",
            options: [
                "Yes, with a note",
                "No",
                "Only if shown",
                "Only if tattooed",
            ],
            correctIndex: 1,
            fact: "ARBA registration requires a complete three-generation pedigree, so every parent, grandparent, and great-grandparent must be listed.",
        },
        // Question 175
        {
            id: "question-175",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "A rabbit has sore hocks at the time of registration. What is the correct action?",
            options: ["Register it anyway and note the hocks on the form", "Temporary disqualification—wait until healed", "Permanent disqualification from registration", "Ignore the condition"],
            correctIndex: 1,
            fact: "Sore hocks that are infected or bleeding are a temporary disqualification; the rabbit may be registered after they heal. Bare hocks alone do not count.",
        },
        // Question 176
        {
            id: "question-176",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "A rabbit meets the breed standard but has no tattoo. What is the registrar's action?",
            options: [
                "Register it anyway",
                "Require a tattoo before registration",
                "Register with the breeder's signature only",
                "Register with photo ID",
            ],
            correctIndex: 1,
            fact: "A permanent tattoo in the left ear is required for registration, so the rabbit must be tattooed first.",
        },
        // Question 177
        {
            id: "question-177",
            topic: "ARBA Procedures",
            studyTrack: "intermediate",
            prompt: "A rabbit has three qualifying show legs but is not yet registered. Can it be a Grand Champion?",
            options: ["Yes, as soon as it has three legs", "No, it must be registered first", "Only if it is shown again", "Only if tattooed twice"],
            correctIndex: 1,
            fact: "Legs earned before registration count, but the rabbit must be registered before it can become a Grand Champion.",
        },
        // Question 178
        {
            id: "question-178",
            topic: "Breeds & Judging",
            studyTrack: "senior",
            prompt: "You are judging a meat pen. One rabbit has excellent meat type but poor uniformity. What is the correct scoring priority?",
            options: [
                "Uniformity first",
                "Meat type first",
                "Fur first",
                "Tattoo first",
            ],
            correctIndex: 1,
            fact: "Per the Standard of Perfection, meat type is the first priority when judging meat pens, followed by condition, uniformity, then fur.",
        },
        // Question 179
        {
            id: "question-179",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "A Rex rabbit has fur longer than ⅞ inch. What does the SOP require?",
            options: [
                "Fault",
                "Disqualification",
                "Registration note",
                "Ignore the issue",
            ],
            correctIndex: 1,
            fact: "Rex fur longer than ⅞ inch or shorter than ½ inch is a disqualification. Rex are also judged on commercial body type, condition, and balance in addition to coat.",
        },
        // Question 180
        {
            id: "question-180",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "A rabbit has an eye color that does not match the Standard for its variety. What does the SOP require?",
            options: [
                "Accept the entry",
                "Disqualification",
                "Fault",
                "Ignore the discrepancy",
            ],
            correctIndex: 1,
            fact: "Incorrect eye color as specified in the Standard of Perfection is a disqualification for that variety.",
        },
        // Question 181
        {
            id: "question-181",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Netherland Dwarf?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Netherland Dwarfs are one of the smallest breeds and are classified as 4-class.",
        },
        // Question 182
        {
            id: "question-182",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Holland Lop?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Holland Lops are compact lop-eared breeds and are classified as 4-class.",
        },

        // Question 183
        {
            id: "question-183",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Mini Rex?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Mini Rex are small rex-furred breeds, classified as 4-class.",
        },
        // Question 184
        {
            id: "question-184",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Mini Satin?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Mini Satins are smaller versions of the Satin breed, classified as 4-class.",
        },
        // Question 185
        {
            id: "question-185",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Polish?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Polish rabbits are small fancy breeds, classified as 4-class.",
        },
        // Question 186
        {
            id: "question-186",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Britannia Petite?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Britannia Petites are a full-arch breed with flyback fur, 4-class, with a maximum weight of 2.5 lb.",
        },
        // Question 187
        {
            id: "question-187",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Dwarf Hotot?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Dwarf Hotots are small eye-banded breeds, classified as 4-class.",
        },
        // Question 188
        {
            id: "question-188",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Lionhead?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Lionheads are distinctive maned breeds, classified as 4-class.",
        },
        // Question 189
        {
            id: "question-189",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the American Fuzzy Lop?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "American Fuzzy Lops are woolly lop-eared breeds, classified as 4-class.",
        },
        // Question 190
        {
            id: "question-190",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Jersey Wooly?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Jersey Woolys are small wool breeds, classified as 4-class.",
        },
        // Question 191
        {
            id: "question-191",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Standard Chinchilla?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Standard Chinchillas are a compact breed, classified as 4-class.",
        },
        // Question 192
        {
            id: "question-192",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Silver?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Silver rabbits are small silvered breeds, classified as 4-class.",
        },
        // Question 193
        {
            id: "question-193",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Silver Marten?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Silver Martens are a commercial-type breed with flyback fur, classified as 4-class.",
        },
        // Question 194
        {
            id: "question-194",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Tan?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Tans are a full-arch breed with flyback fur, 4-class, mature weight 4-5.5 lb, shown in Black, Blue, Chocolate, and Lilac.",
        },
        // Question 195
        {
            id: "question-195",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Himalayan?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Himalayans are small cylindrical breeds, classified as 4-class.",
        },
        // Cylindrical body type — the three recognized cylindrical breeds
        // Question 196
        {
            id: "question-196",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which three breeds have the cylindrical body type?",
            options: ["Himalayan, Czech Frosty, Blue Holicer", "Himalayan, Britannia Petite, Netherland Dwarf", "Rex, Satin, New Zealand", "Flemish Giant, American, Beveren"],
            correctIndex: 0,
            fact: "Himalayan, Czech Frosty, and Blue Holicer are the cylindrical breeds. Himalayans are long and narrow, while the Czech Frosty and Blue Holicer are stockier.",
        },
        // Question 197
        {
            id: "question-197",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which fur type does the Himalayan have?",
            options: [
                "Flyback",
                "Slow rollback",
                "Wool",
                "Satin",
            ],
            correctIndex: 0,
            fact: "The Himalayan is a cylindrical, 4-class breed with short, fine, silky flyback fur and a mature weight of 2.5–4.5 lb.",
        },
        // Question 198
        {
            id: "question-198",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which varieties are recognized in the Himalayan?",
            options: ["Black, Blue, Chocolate, Lilac", "Black, Fawn, Golden, and Lynx", "Seal, Sable, Tortoise, Opal", "White, Red, Fawn, Steel"],
            correctIndex: 0,
            fact: "Himalayans are genetically albino with colored points (ears, nose, tail, feet) and come in Black, Blue, Chocolate, and Lilac.",
        },
        // Question 199
        {
            id: "question-199",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Czech Frosty?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "The Czech Frosty is a cylindrical breed with slow-rollback fur, a mature weight of 6.25–8.25 lb, and is 4-class. Its single variety is Frosty.",
        },
        // Question 200
        {
            id: "question-200",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is the surface appearance of the Czech Frosty's coat?",
            options: ["Dark sepia-tipped guard hairs giving a dark haze or veil", "A lustrous satin sheen from transparent hair shells", "Long woolly fur that hangs in loose waves to the table", "Solid jet black with silver ticking spread over the whole body"],
            correctIndex: 0,
            fact: "The Czech Frosty shows dark sepia-tipped guard hairs over the coat, creating a dark haze or veil.",
        },
        // Question 201
        {
            id: "question-201",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Blue Holicer?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "The Blue Holicer is a cylindrical breed with slow-rollback fur, a mature weight of 5.5–7.25 lb, and is 4-class. It is only shown in blue.",
        },
        // Question 202
        {
            id: "question-202",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Dutch?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Dutch rabbits are distinctive marked fancy breeds, classified as 4-class.",
        },
        // Question 203
        {
            id: "question-203",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Havana?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Havana rabbits are small self-colored breeds, classified as 4-class.",
        },
        // Question 204
        {
            id: "question-204",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Harlequin?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Harlequins are a commercial-type breed with a striped two-color pattern, classified as 4-class.",
        },
        // Question 205
        {
            id: "question-205",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the English Angora?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "English Angoras are wool breeds, classified as 4-class.",
        },
        // Question 206
        {
            id: "question-206",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Satin Angora?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Satin Angoras are satiny wool breeds, classified as 4-class.",
        },


        // Question 207
        {
            id: "question-207",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the French Angora?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "French Angoras are 4-class commercial wool rabbits weighing 7.5-10.5 lb. They have an oval head, erect ears that may have wool only on the tips, and a medium-length, deep, well-rounded body with a curved topline.",
        },
        // Question 208
        {
            id: "question-208",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the American Sable?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "American Sables are a commercial-type shaded breed with rollback fur, classified as 4-class.",
        },
        // Compact body type - owner-supplied breed specifications
        // Question 209
        {
            id: "question-209",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which body type describes the Lionhead?",
            options: ["Compact", "Commercial", "Full-arch", "Cylindrical"],
            correctIndex: 0,
            fact: "Lionheads are compact, 4-class rabbits with wool and rollback fur, weighing no more than 3.75 lb.",
        },
        // Question 210
        {
            id: "question-210",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which Lionhead varieties are recognized?",
            options: ["Black, Chocolate, Ruby-Eyed White, Seal, Siamese Sable, Smoke Pearl, Tortoise", "Black, Blue, Chocolate, and Lilac", "Broken, Chestnut, Fawn, Golden, Lynx, Opal, Orange, Red, Squirrel, and Steel", "Ruby-Eyed White only"],
            correctIndex: 0,
            fact: "The Lionhead has a short, compact, well-rounded body with broad, well-filled shoulders and chest. Its bold head and erect ears are well set, though the ears need not touch.",
        },
        // Question 211
        {
            id: "question-211",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How are Mini Rex entered at shows?",
            options: ["By individual color, with brokens entered as a group", "By solid pattern or broken pattern, whatever the color", "By agouti, self, and shaded groups, with no brokens", "All colors together in a single class"],
            correctIndex: 0,
            fact: "Mini Rex are compact, rex-furred, 4-class rabbits. Bucks weigh 3-4.25 lb and does 3.25-4.5 lb; they have a full head close to the shoulders, short close-set erect ears, and a smooth, short, well-developed body.",
        },
        // Question 212
        {
            id: "question-212",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What body shape is expected in a Mini Lop?",
            options: ["Massive, thick-set, and heavily muscled, like a basketball", "Long, narrow, and tubular with a flat topline throughout", "Long and narrow with a full arch and daylight underneath", "Medium length with the depth equal to the width"],
            correctIndex: 0,
            fact: "Mini Lops are compact, rollback-furred, 4-class rabbits weighing 4.5-6.5 lb. Their head is strong and sturdy; rounded, well-furred ears rise from a strong basal ridge and lop vertically with the opening toward the head.",
        },
        // Question 213
        {
            id: "question-213",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which groups are recognized in the Mini Lop?",
            options: ["Agouti, Broken, Pointed White, Self, Shaded, Ticked, Wide Band", "Agouti, Broken, Self, Shaded, Tan Pattern, Ticked, Wide Band", "Agouti, AOV, Broken, Pointed White, Self, Shaded, Tan Pattern, Ticked", "Pointed White and Self only"],
            correctIndex: 0,
            fact: "Mini Lops are compact rabbits with thick, short, straight legs. Their body should look rounded and symmetrical from the top, side, and back, like a basketball with a small head.",
        },
        // Question 214
        {
            id: "question-214",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What crown and ear carriage are required in a Holland Lop?",
            options: ["A strongly defined crown, with thick ears lopping vertically", "No noticeable crown, with thin ears carried low and outward", "A V-shaped crown, with erect ears that touch at the tips", "No crown at all, with ears that stand straight up and apart"],
            correctIndex: 0,
            fact: "Holland Lops are compact, rollback-furred, 4-class rabbits weighing no more than 4 lb. The head is massive, wide, rounded, and high and close to the shoulders; the short body is massive, well-muscled, compact, and thick set.",
        },
        // Question 215
        {
            id: "question-215",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which varieties are recognized in the Dwarf Papillon?",
            options: ["Black, Blue, Chocolate, Lilac, Tortoise", "Black, Fawn, Golden, Gray, Red", "Chocolate only", "Ruby-Eyed White only"],
            correctIndex: 0,
            fact: "Dwarf Papillons are 4-class, compact, flyback-furred rabbits weighing 2.5-4.25 lb. They have a bold head close to the body, a relatively stocky body with shoulders and hindquarters of equal width, and erect, rounded, well-furred ears.",
        },
        // Question 216
        {
            id: "question-216",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How is the Standard Chinchilla coat banded?",
            options: ["Dark slate blue base, pearl middle, very narrow black top edge", "Solid black from the skin up, with a few white guard hairs", "White base, black middle, and a wide orange band at the top edge", "Orange base with black stripes across the back and sides"],
            correctIndex: 0,
            fact: "Standard Chinchillas are compact, 4-class rabbits with a medium-full head on a short neck, distinctive black ear lacing, and a compact body with well-developed shoulders and hindquarters.",
        },
        // Question 217
        {
            id: "question-217",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these colors are recognized in the Mini Satin?",
            options: ["Copper, Lynx, Smoke Pearl, and Squirrel", "Cream, Fawn, Frosty, and Orange", "Golden, Gray, Sandy, and Steel", "Amber, Castor, Magpie, and Seal"],
            correctIndex: 0,
            fact: "Mini Satins are recognized in Black, Blue, Broken, Chinchilla, Chocolate, Chocolate Agouti, Copper, Himalayan, Lilac, Lynx, Opal, Otter, Red, Sable, Siamese, Silver Marten, Smoke Pearl, Squirrel, Tortoise, and White. They are compact, satin-furred, 4-class rabbits with a maximum weight of 4.75 lb.",
        },
        // Question 218
        {
            id: "question-218",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What body type, fur type, and class describe the Thrianta?",
            options: ["Compact, rollback, 4-class", "Commercial, satin, 6-class", "Full-arch, flyback, 4-class", "Cylindrical, wool, 4-class"],
            correctIndex: 0,
            fact: "Thriantas are compact, rollback-furred, 4-class rabbits with a mature weight of 4-6 lb.",
        },
        // Question 219
        {
            id: "question-219",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What coat color and eye color identify the Lilac?",
            options: ["Medium dove gray with a delicate pink tint and blue-gray eyes", "Rich sepia brown that fades to a pale saddle, with brown eyes", "Pure white from nose to tail, with bright pink eyes", "Black with a dark slate undercolor and brown eyes"],
            correctIndex: 0,
            fact: "Lilacs are compact, rollback-furred, 4-class rabbits. Bucks weigh 5.5-7.5 lb and does 6-8 lb; they have a short, well-filled head and moderately short, well-rounded ears.",
        },
        // Question 220
        {
            id: "question-220",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What coat and eye color identify the Florida White?",
            options: ["Pure white coat with pink eyes", "White with dark bands around the eyes", "White with black points", "Bluish white with black hairs"],
            correctIndex: 0,
            fact: "Florida Whites are compact, flyback-furred, 4-class rabbits weighing 4-6 lb. They have a round full head, stocky erect ears, and a rather short, close-coupled body with a gradual curve to the topline.",
        },
        // Question 221
        {
            id: "question-221",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which groups are recognized in the Netherland Dwarf?",
            options: ["Self, Shaded, Agouti, Tan, AOV", "Agouti, Broken, Self, Shaded, Ticked, Wide Band", "Pointed White and Self only", "Black, Blue, Chocolate, and Lilac only"],
            correctIndex: 0,
            fact: "Netherland Dwarfs are compact, rollback-furred, 4-class rabbits weighing no more than 2.5 lb. They have a round head set high and close to the shoulders, short pointed erect ears, and a compact short body.",
        },
        // Question 222
        {
            id: "question-222",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which groups are recognized in the English Angora?",
            options: ["Agouti, Pointed White, Self, Shaded, Ticked, Wide Band", "Agouti, Broken, Self, Shaded, Ticked, Wide Band", "Self, Shaded, Agouti, Tan, AOV", "Black, Blue, Chocolate, and Lilac only"],
            correctIndex: 0,
            fact: "English Angoras are compact, wool-furred, 4-class rabbits weighing 5-7.5 lb. Their short, broad head and short ears are abundantly fringed and tasseled with wool; the body is short coupled and compact.",
        },
        // Question 223
        {
            id: "question-223",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which groups are recognized in the Jersey Wooly?",
            options: ["Agouti, AOV, Broken, Self, Shaded, Tan Pattern", "Agouti, Broken, Self, Shaded, Ticked, Wide Band", "Self, Shaded, Agouti, Tan, AOV", "Black, Blue, Chocolate, and Lilac only"],
            correctIndex: 0,
            fact: "Jersey Woolys are compact, wool-furred, 4-class rabbits weighing no more than 3.5 lb. Their bold, rounded head has a short dense wool cap, and their short compact body has a gradually curving topline.",
        },
        // Question 224
        {
            id: "question-224",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which varieties are recognized in the Silver?",
            options: ["Black, Brown, and Fawn", "Black, Blue, Chocolate, and Lilac", "Golden and Lynx", "White and Red"],
            correctIndex: 0,
            fact: "Silver rabbits are compact, flyback-furred, 4-class rabbits weighing 4-7 lb. Their body is medium length with a slight taper from hindquarters to shoulders, and the ears are upright with a strong base.",
        },
        // Question 225
        {
            id: "question-225",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which Polish varieties are recognized?",
            options: ["Black, Blue, Broken, Chocolate, Lilac, Blue-Eyed White, Ruby-Eyed White", "Black, Blue, Broken, Chinchilla, Fawn, Pointed White, Siamese Sable", "Blue-Eyed White, Cream, Frosty, Golden, Lynx, Orange, Red, Ruby-Eyed White", "White and Red"],
            correctIndex: 0,
            fact: "Polish are compact, 4-class rabbits. Their medium-full short head has full cheeks and muzzle; small ears sit close together and touch all the way up, and their feet and legs are fine boned and short.",
        },
        // Question 226
        {
            id: "question-226",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which Havana varieties are recognized?",
            options: ["Black, Blue, Broken, Chocolate, and Lilac", "Black, Blue, Broken, Chinchilla, and Sable", "Golden and Lynx", "White and Red"],
            correctIndex: 0,
            fact: "Havanas are compact, flyback-furred, 4-class rabbits weighing up to 6.5 lb. They have a short broad head, erect close-set ears, and a compact body with a smooth, continuously curved topline.",
        },
        // Question 227
        {
            id: "question-227",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How are Dutch markings divided on the body?",
            options: ["White front half and colored rear half with a straight division", "White body with color on the ears, nose, feet, and tail but not the back", "Black hairs spread evenly through a bluish white coat", "Alternating sections of orange and black from head to tail"],
            correctIndex: 0,
            fact: "Dutch are compact, flyback-furred, 4-class rabbits weighing 3.5-5.5 lb. Their colored head and ears have a white blaze from nose to ears, while the rear half of the body is colored.",
        },
        // Question 228
        {
            id: "question-228",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which groups are recognized in the American Fuzzy Lop?",
            options: ["Agouti, Broken, Pointed White, Self, Shaded, Tan Pattern, Wide Band", "Agouti, AOV, Broken, Frosty, Harlequin, Self, Shaded, Ticked, Wide Band", "Self, Shaded, Agouti, Tan, AOV", "Pointed White and Self only"],
            correctIndex: 0,
            fact: "American Fuzzy Lops are compact, wool-furred, 4-class rabbits weighing no more than 4 lb. They have a massive rounded head, vertically lopped ears, and a short, close-coupled, heavily muscled body.",
        },
        // Question 229
        {
            id: "question-229",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What coat and eye marking identifies the Dwarf Hotot?",
            options: ["Pure white coat with rich dark eye bands", "White with black or chocolate points", "White with an orange cast and silver ticking", "Rich deep red with a slate-blue undercolor"],
            correctIndex: 0,
            fact: "Dwarf Hotots are compact, rollback-furred, 4-class rabbits weighing no more than 3 lb. They have a bold head without a visible neck, dark brown eyes, and a short, compact, well-rounded body.",
        },
        // ARBA Breed Classes - 6-Class Breeds
        // Question 230
        {
            id: "question-230",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the New Zealand?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "New Zealand rabbits are large meat breeds, classified as 6-class.",
        },
        // Question 231
        {
            id: "question-231",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Californian?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Californians are large commercial meat breeds, classified as 6-class.",
        },
        // Question 232
        {
            id: "question-232",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Flemish Giant?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Flemish Giants are a semi-arch (mandolin) breed with rollback fur, 6-class, with bucks 13 lb and over and does 14 lb and over.",
        },
        // Question 233
        {
            id: "question-233",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the American?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "American rabbits have a mandolin (semi-arch) body type and are classified as 6-class.",
        },
        // Semi-arch (mandolin) body type — breed details
        // Question 234
        {
            id: "question-234",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which fur type does the Flemish Giant have?",
            options: [
                "Rollback",
                "Flyback",
                "Wool",
                "Satin",
            ],
            correctIndex: 0,
            fact: "The Flemish Giant is a semi-arch (mandolin) breed with rollback fur.",
        },
        // Question 235
        {
            id: "question-235",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are recognized in the Flemish Giant?",
            options: ["Black, Blue, Fawn, Light Gray, Sandy, Steel Gray, White", "Black, Blue, Broken, Chocolate, Lilac, Red, Tortoise", "Black, Castor, Chinchilla, Opal, Red, Sable, Seal, White", "Golden and Lynx"],
            correctIndex: 0,
            fact: "Flemish Giants are recognized in seven colors: Black, Blue, Fawn, Light Gray, Sandy, Steel Gray, and White.",
        },
        // Question 236
        {
            id: "question-236",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How should the Giant Chinchilla's coat be banded?",
            options: ["Dark slate blue base, light pearl middle, narrow black band at the top", "Solid jet black from the skin to the tip of every guard hair", "White base, light orange middle, wide chocolate band across the whole top", "Golden from the base up, with darker shading on the sides and belly"],
            correctIndex: 0,
            fact: "The Giant Chinchilla's coat resembles a real chinchilla: dark slate blue at the base, light pearl in the middle, and a narrow black band at the top edge.",
        },
        // Question 237
        {
            id: "question-237",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which variety and fur type define the American breed?",
            options: ["Blue and White varieties with flyback fur", "Chinchilla variety only, with long wool fur", "Pointed White with satin fur", "Golden and Lynx with rollback fur"],
            correctIndex: 0,
            fact: "The American is a semi-arch (mandolin) breed with flyback fur, shown in Blue and White, mature weight 9-12 lb.",
        },
        // Question 238
        {
            id: "question-238",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What is a defining feature of the English Lop's ears?",
            options: ["At least 21 inches from tip to tip", "Carried erect in a wide V shape", "Short, rounded, and thickly furred", "Folded flat against both cheeks"],
            correctIndex: 0,
            fact: "English Lop ears are carried low with no noticeable crown and measure at least 21 inches from tip to tip.",
        },
        // Question 239
        {
            id: "question-239",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color groups are recognized in the English Lop?",
            options: ["Agouti, Broken, Self, Shaded, Tan Pattern, Ticked, Wide Band", "Agouti, AOV, Frosty, Harlequin, Pointed White, Self", "Pointed White, Self, and Tan Pattern only", "Black, Blue, Chocolate, Lilac, Golden, and Lynx"],
            correctIndex: 0,
            fact: "English Lop colors fall into the Agouti, Broken, Self, Shaded, Tan Pattern, Ticked, and Wide Band groups. At shows, they are entered as Solid Pattern or Broken Pattern.",
        },
        // Question 240
        {
            id: "question-240",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How are the Beveren's ears carried?",
            options: [
                "In a V shape",
                "Folded and lopped",
                "Erect and pointed forward",
                "Flat along the back",
            ],
            correctIndex: 0,
            fact: "The Beveren is a semi-arch breed with a distinctively curved head and well-furred ears carried in a V shape.",
        },
        // Question 241
        {
            id: "question-241",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Giant Angora?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Giant Angoras are large wool breeds, classified as 6-class.",
        },
        // Question 242
        {
            id: "question-242",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Giant Chinchilla?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Giant Chinchillas are a semi-arch (mandolin) breed with flyback fur, 6-class, with bucks 12-15 lb and does 13-16 lb.",
        },
        // Question 243
        {
            id: "question-243",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Checkered Giant?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Checkered Giants are a full-arch breed with flyback fur, 6-class (buck min 11 lb, doe min 12 lb), shown in Black and Blue.",
        },
        // Question 244
        {
            id: "question-244",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the English Lop?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "English Lops are a semi-arch breed with flyback fur, 6-class, with ears at least 21 inches tip to tip; bucks 10 lb and over, does 10.5 lb and over.",
        },
        // Question 245
        {
            id: "question-245",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the French Lop?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "French Lops are 6-class commercial rabbits with rollback fur. Bucks weigh 11 lb and over, does 11.5 lb and over; they have a massive, thick-set, well-muscled body with a gradually curving topline.",
        },
        // Question 246
        {
            id: "question-246",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the American Chinchilla?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "American Chinchillas are a commercial-type breed weighing 9-12 lb, classified as 6-class.",
        },
        // Question 247
        {
            id: "question-247",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Champagne d'Argent?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Champagne d'Argents are large silvered breeds, classified as 6-class.",
        },
        // Question 248
        {
            id: "question-248",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Crème d'Argent?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Crème d'Argents are large silvered breeds, classified as 6-class.",
        },
        // Question 249
        {
            id: "question-249",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Palomino?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Palominos are large colored breeds, classified as 6-class.",
        },
        // Question 250
        {
            id: "question-250",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Satin?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Satins are 6-class commercial rabbits with satin fur. Bucks weigh 8.5-10.5 lb and does 9-11 lb; their finer hair shaft and more transparent hair shell create the characteristic sheen.",
        },
        // Question 251
        {
            id: "question-251",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            // AUTHORITATIVE per owner (breeder): Rex is a 4-CLASS breed. Do NOT change to 6-class.
            series: "show-class",
            prompt: "Which show class type is the Rex?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Class is a weight category. The Rex is a commercial-type breed classified as 4-class (junior and senior for each sex).",
        },
        // Question 252
        {
            id: "question-252",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Argente Brun?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Argente Bruns are large silvered breeds, classified as 6-class commercial.",
        },
        // Question 253
        {
            id: "question-253",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Cinnamon?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Cinnamons are a commercial-type breed the color of cinnamon toast, classified as 6-class.",
        },
        // Question 254
        {
            id: "question-254",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the English Spot?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "English Spots are a full-arch breed with flyback fur, 4-class, mature weight 5-8 lb.",
        },
        // Question 255
        {
            id: "question-255",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Belgian Hare?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Belgian Hares are a full-arch breed with flyback fur, 4-class, mature weight 6-9.5 lb, carrying the body high off the ground.",
        },
        // Question 256
        {
            id: "question-256",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Blanc de Hotot?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Blanc de Hotots are large white, black-eye-banded breeds, classified as 6-class, commercial.",
        },
        // Question 257
        {
            id: "question-257",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Beveren?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Beverens are a semi-arch breed with rollback fur, 6-class, recognized in Black, Blue, and White.",
        },
        // Question 258
        {
            id: "question-258",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Rhinelander?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 0,
            fact: "Rhinelanders are a full-arch breed with flyback fur, 4-class, shown in Black (black and orange) and Blue (blue and fawn) with both colors equally represented.",
        },
        // Full-arch (running) body type — breed details
        // Question 259
        {
            id: "question-259",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which fur type is shared by the full-arch running breeds?",
            options: [
                "Flyback",
                "Rollback",
                "Wool",
                "Satin",
            ],
            correctIndex: 0,
            fact: "The full-arch breeds (Checkered Giant, Belgian Hare, English Spot, Rhinelander, Tan, Britannia Petite) all carry flyback fur.",
        },
        // Question 260
        {
            id: "question-260",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are recognized in the Checkered Giant?",
            options: [
                "Black and Blue",
                "Only Black",
                "White, Red, Black",
                "Golden and Lynx",
            ],
            correctIndex: 0,
            fact: "Checkered Giants are shown in Black and Blue, with a dorsal stripe from the ears to the tail, butterfly nose marking, cheek spots, and eye circles.",
        },
        // Question 261
        {
            id: "question-261",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What color is the Belgian Hare's coat?",
            options: ["Rich deep red or tan/chestnut with a slate blue undercoat", "White with black points on the ears, nose, feet, and tail", "Bluish white with black ticking spread over the body", "Golden cream with darker shading on the head, belly, and legs"],
            correctIndex: 0,
            fact: "The Belgian Hare has a brilliant rich deep red or tan/chestnut coat with a slate blue undercoat, and carries its long body high off the ground.",
        },
        // Question 262
        {
            id: "question-262",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are recognized in the English Spot?",
            options: ["Black, Blue, Chocolate, Gold, Gray, Lilac, Tortoise", "Black, Broken, Castor, Chinchilla, Opal, Red, White", "Black, Cream, Fawn, Golden, Lynx, Orange, Red", "Golden and Lynx"],
            correctIndex: 0,
            fact: "English Spots are shown in seven colors and marked with nose spots, eye circles, flank spots, and a dorsal stripe from the ears to the tail.",
        },
        // Question 263
        {
            id: "question-263",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How many hip spots are preferred on each side of a Rhinelander?",
            options: [
                "8 to 10 spots",
                "1 to 2 spots",
                "No spots",
                "20 or more spots",
            ],
            correctIndex: 0,
            fact: "Rhinelanders prefer 8 to 10 equally colored spots on each hip, not extending above the waistline; extra body spots are a disqualification.",
        },
        // Question 264
        {
            id: "question-264",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What eye color pairs with the Rhinelander's black (black and orange) variety?",
            options: [
                "Brown",
                "Blue",
                "Purple",
                "Pink",
            ],
            correctIndex: 0,
            fact: "Brown eyes go with the black-and-orange variety, while blue or purple eyes go with the blue-and-fawn variety.",
        },
        // Question 265
        {
            id: "question-265",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are recognized in the Tan?",
            options: ["Black, Blue, Chocolate, Lilac", "Black, Fawn, Golden, and Lynx", "White, Red, and Black only", "Golden and Lynx only"],
            correctIndex: 0,
            fact: "Tans are shown in Black, Blue, Chocolate, and Lilac, with eyes encircled in even tan and ears laced inside with rich tan.",
        },
        // Question 266
        {
            id: "question-266",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is the maximum weight for a Britannia Petite?",
            options: [
                "2.5 pounds",
                "4.5 pounds",
                "6 pounds",
                "9 pounds",
            ],
            correctIndex: 0,
            fact: "The Britannia Petite is a full-arch breed with a wedge-shaped head and a maximum weight of 2.5 lb.",
        },
        // Question 267
        {
            id: "question-267",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            series: "show-class",
            prompt: "Which show class type is the Silver Fox?",
            options: [
                "4-class",
                "6-class",
                "Wool breed",
                "Not recognized",
            ],
            correctIndex: 1,
            fact: "Silver Foxes are large silvered standing-coat breeds, classified as 6-class.",
        },
        // Commercial body type - owner-supplied breed specifications read from 4H breed flashcards.
        // Question 268
        {
            id: "question-268",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which groups are recognized in the Satin Angora?",
            options: ["Agouti, Broken, Pointed White, Self, Shaded, Ticked, Wide Band", "Agouti, AOV, Frosty, Harlequin, Self, Shaded, Steel, Tan Pattern", "Black, Blue, Chocolate, Lilac only", "Golden and Lynx only"],
            correctIndex: 0,
            fact: "Satin Angoras are commercial-type, wool-furred, 4-class rabbits weighing 6.5-9.5 lb. Their oval head sits close to the body, with erect ears that may have plain or slightly tufted tips.",
        },
        // Question 269
        {
            id: "question-269",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which varieties are recognized in the Silver Marten?",
            options: ["Black, Blue, Chocolate, Lilac, Sable", "Black, Blue, Cream, Fawn, Tortoise", "Black, Golden, Lynx, and White", "White and Red"],
            correctIndex: 0,
            fact: "Silver Martens are commercial-type, flyback-furred, 4-class rabbits. Bucks weigh 6.5-9 lb and does 7-9.5 lb; their markings include eye circles, silver-tipped side hairs, a nape triangle and collar, silver-white inner ears and nostrils, and a silver-white X.",
        },
        // Question 270
        {
            id: "question-270",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What fur type and body type describe the Rex?",
            options: ["Rex fur and commercial body type", "Wool fur and compact body type", "Flyback fur and full-arch body type", "Rollback fur and semi-arch body type"],
            correctIndex: 0,
            fact: "Rex are 4-class commercial rabbits with rex fur. Bucks weigh 7.5-9.5 lb and does 8-10.5 lb. They have a broad head, erect moderately thick ears, and a medium-length body with well-rounded hips and a well-filled loin, rib, and shoulders.",
        },
        // Question 271
        {
            id: "question-271",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Where is the deepest sepia brown shading found on an American Sable?",
            options: ["Ears, face, back, legs, and upper side of the tail", "Belly, chest, and the insides of all four legs", "Around the eyes and along both sides of the body", "Across the shoulders, flanks, and rounded saddle area"],
            correctIndex: 0,
            fact: "The 4-class American Sable is commercial-type with rollback fur. Its rich sepia-brown saddle fades to a paler shade; the body is medium length, deep, and wide with a smooth, continuously curving topline.",
        },
        // Question 272
        {
            id: "question-272",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How are Japanese and Magpie Harlequin varieties distinguished?",
            options: ["Japanese is golden fawn or orange with stripes; Magpie is white with stripes", "Japanese is white with colored points; Magpie is solid black on the whole body", "Japanese is blue with a pale saddle; Magpie is red with dark ticking", "They are two names for exactly the same variety"],
            correctIndex: 0,
            fact: "Harlequins are 4-class commercial rabbits with flyback fur. Their Japanese and Magpie groups have brindled stripes; black and orange or black and fawn are common color pairings.",
        },
        // Question 273
        {
            id: "question-273",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What produces the silver appearance of a Champagne d'Argent?",
            options: ["Jet-black hairs evenly distributed through a bluish-white coat", "A pure white coat with dark points on the ears, nose, and feet", "Silver-tipped guard hairs found only along the sides of the body", "A solid pearl-gray coat with no other color"],
            correctIndex: 0,
            fact: "Champagne d'Argents are 6-class commercial rabbits with flyback fur, weighing 9-12 lb. Their dark slate blue undercolor and evenly distributed jet-black hairs create a silver effect from a distance.",
        },
        // Question 274
        {
            id: "question-274",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How is the American Chinchilla coat colored?",
            options: ["Dark slate blue base, light pearl middle, narrow black top band", "Solid black guard hairs over a thick, pure white undercolor", "White body with black points on the ears, nose, feet, and tail", "Orange base with wide black stripes running across the back and sides"],
            correctIndex: 0,
            fact: "American Chinchillas are 6-class commercial rabbits weighing 9-12 lb. Their erect ears are close together with narrow jet-black lacing, and their medium-length body has a curved topline.",
        },
        // Question 275
        {
            id: "question-275",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which varieties are recognized in the Giant Angora?",
            options: ["Chestnut and Ruby-Eyed White", "Black and Blue-Eyed White", "Fawn and Siamese Sable", "Ruby-Eyed White only"],
            correctIndex: 0,
            fact: "Giant Angoras are shown as Colored (Chestnut) or White (Ruby-Eyed White, with ruby-red eyes). They are 6-class commercial wool rabbits. Bucks weigh 9.5 lb and over, does 10 lb and over; their ears are carried in a close V shape.",
        },
        // Question 276
        {
            id: "question-276",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which mature weights apply to New Zealand rabbits?",
            options: ["Bucks 9-11 lb; does 10-12 lb", "Bucks 6.5-9 lb; does 7-9.5 lb", "Bucks 8-10 lb; does 9-11 lb", "Bucks 13 lb and over; does 14 lb and over"],
            correctIndex: 0,
            fact: "New Zealands are 6-class commercial rabbits with flyback fur. They have a full head close to the shoulders, medium-thick erect ears, and a well-rounded, medium-length body with a gradually curving topline.",
        },
        // Question 277
        {
            id: "question-277",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What coat pattern identifies the Cinnamon?",
            options: ["Rust or cinnamon with uniform smoke-gray ticking across the back", "White with a narrow black eye band and a few gray guard hairs", "Bluish white with black hairs spread evenly through the coat", "Sable brown on the ears and face, fading to a pale saddle and sides"],
            correctIndex: 0,
            fact: "Cinnamons are 6-class commercial rabbits weighing 8.5-11 lb. They have rust lap spots inside the hind legs, a butterfly on the nose and muzzle, and distinctive dark eye circles.",
        },
        // Question 278
        {
            id: "question-278",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What coat description matches the Crème d'Argent?",
            options: ["White with an orange cast and silver ticking", "White with black points on the ears, nose, and feet", "Solid cinnamon with smoke-gray ticking", "Jet black with a dark slate-blue undercolor"],
            correctIndex: 0,
            fact: "The Crème d'Argent is a commercial breed with a cream-colored, silver-ticked coat. It has a medium-length body, well-developed shoulders and hindquarters, a rounded back, and strong, straight legs.",
        },
        // Question 279
        {
            id: "question-279",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What surface color is required for an Argente Brun?",
            options: ["Evenly silvered and frosted chocolate brown", "Deep red with a smooth slate-blue undercolor", "White with a narrow black band around each eye", "White with black or chocolate points"],
            correctIndex: 0,
            fact: "Argente Bruns are 6-class commercial rabbits with flyback fur, weighing 8-9.5 lb. They have a broad, bold head on a short neck, erect medium-length ears, and a body whose depth approximately equals its width.",
        },
        // Question 280
        {
            id: "question-280",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which Palomino varieties are recognized?",
            options: ["Golden and Lynx", "Black and Blue", "Black, Blue, Chocolate, and Lilac", "White and Red"],
            correctIndex: 0,
            fact: "Palominos are 6-class commercial rabbits with flyback fur. Bucks weigh 8-10 lb and does 9-11 lb; their medium-sized, well-rounded body has a smooth, gradual arc to the topline.",
        },
        // Question 281
        {
            id: "question-281",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What marking distinguishes the Blanc de Hotot?",
            options: ["Dark eye bands on a frosty white coat", "Black or chocolate points", "A butterfly on the nose and muzzle", "Silver-tipped guard hairs along the sides"],
            correctIndex: 0,
            fact: "Blanc de Hotots are 6-class commercial rabbits with rollback fur, weighing 8-11 lb. They have dark brown eyes, V-shaped ears, a thick-set well-rounded body, and strong hind legs.",
        },
        // Question 282
        {
            id: "question-282",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What combination identifies the Silver Fox coat?",
            options: ["Black or chocolate with evenly interspersed white-tipped hairs", "Bluish white with evenly distributed jet-black hairs", "White with an orange cast and a light silver ticking", "Rich sepia brown on the face, fading to a pale saddle"],
            correctIndex: 0,
            fact: "Silver Foxes are 6-class commercial rabbits with standing fur. Bucks weigh 9-11 lb and does 10-12 lb; they have a medium-length body with a curved topline and well-filled shoulders, rib section, and hindquarters.",
        },
        // Breed Varieties and Colors
        // Question 283
        {
            id: "question-283",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these is listed as a group in Mini Rex, rather than a single color?",
            options: ["Broken", "Castor", "Opal", "Seal"],
            correctIndex: 0,
            fact: "Mini Rex are listed by individual color, and rabbits with broken patterns are entered in the Broken group.",
        },
        // Question 284
        {
            id: "question-284",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these colors are recognized in Mini Rex?",
            options: ["Amber, Castor, Lynx, and Opal", "Chestnut, Frosty, Orange, and Steel", "Copper, Cream, Sandy, and Squirrel", "Golden, Gray, Magpie, and Silver"],
            correctIndex: 0,
            fact: "Mini Rex are recognized in Amber, Black, Blue, Blue-Eyed White, Brindle, Broken, Castor, Chinchilla, Chocolate, Himalayan, Lilac, Lynx, Opal, Otter, Red, Sable, Sable Marten, Sable Point, Seal, Silver Marten, Smoke Pearl, Smoke Pearl Marten, Tortoise, and White. Brindle was added in December 2026.",
        },
        // Question 285
        {
            id: "question-285",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which group includes the broken New Zealand variety?",
            options: [
                "Broken",
                "Agouti",
                "Shaded",
                "Tan Pattern",
            ],
            correctIndex: 0,
            fact: "New Zealand has Black, Blue, Red, and White self varieties, plus a Broken variety in the Broken group.",
        },
        // Question 286
        {
            id: "question-286",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are recognized in New Zealand?",
            options: ["White, Red, Black, Blue, Broken", "White, Red, Chocolate, Lilac, Fawn", "White and Red only", "Chinchilla, Silver Marten"],
            correctIndex: 0,
            fact: "New Zealand are recognized in White, Red, Black, Blue, and Broken.",
        },
        // Question 287
        {
            id: "question-287",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color groups are recognized in Holland Lop?",
            options: ["Agouti, Broken, Pointed White, Self, Shaded, Tan Pattern, Ticked, Wide Band", "Agouti, AOV, Broken, Frosty, Harlequin, Marten, Self, Shaded, Steel, Tan Pattern", "Self, Shaded, Agouti, Tan, AOV, Broken", "Black, Blue, Chocolate, and Lilac only"],
            correctIndex: 0,
            fact: "Holland Lop colors fall into the Agouti, Broken, Pointed White, Self, Shaded, Tan Pattern, Ticked, and Wide Band groups. At shows, they are entered as Solid Pattern or Broken Pattern.",
        },
        // Question 288
        {
            id: "question-288",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these colors are recognized in Holland Lop?",
            options: ["Chestnut Agouti, Frosty, Orange, and Otter", "Amber, Castor, Copper, and Sandy", "Golden, Gray, Magpie, and Rufus", "Brown, Japanese, Light Gray, and Silver"],
            correctIndex: 0,
            fact: "Holland Lops come in many colors, including Black, Blue, Chocolate, Lilac, Chestnut Agouti, Chinchilla, Cream, Frosty, Lynx, Opal, Orange, Otter, Red, Sable Point, Seal, Siamese Sable, Smoke Pearl, Squirrel, Steel, Tortoise, Tri-color, and White.",
        },
        // Question 289
        {
            id: "question-289",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Californians shown in?",
            options: [
                "Pointed White",
                "Agouti",
                "Self",
                "Tan Pattern",
            ],
            correctIndex: 0,
            fact: "Californians belong to the Pointed White group.",
        },
        // Question 290
        {
            id: "question-290",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What color should a Californian's points be?",
            options: ["Nearly black", "Medium chocolate brown", "Pale blue or lilac", "Red or orange"],
            correctIndex: 0,
            fact: "Californians come in one variety: a white body with points on the ears, nose, feet, and tail. The points are often a dark sepia that looks almost black, and the closer to pure black, the better.",
        },
        // Question 291
        {
            id: "question-291",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these Flemish Giant varieties is a self color?",
            options: ["Blue", "Sandy", "Light Gray", "Steel Gray"],
            correctIndex: 0,
            fact: "Black, Blue, and White Flemish Giants are self colors, so the coat is one color all over. Sandy and Light Gray have agouti coats with bands of color on each hair, and Steel Gray has light-tipped hairs.",
        },
        // Question 292
        {
            id: "question-292",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Flemish Giant?",
            options: ["Black, Blue, Fawn, Light Gray, Sandy, Steel Gray, White", "Black, Blue, Broken, Chocolate, Lilac, Opal, Tortoise", "Castor, Chinchilla, Copper, Otter, Red, Siamese, and White", "Only Chocolate"],
            correctIndex: 0,
            fact: "Flemish Giants come in seven recognized colors.",
        },
        // Question 293
        {
            id: "question-293",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these is listed as a group in Rex, rather than a single color?",
            options: ["Broken", "Amber", "Lynx", "Sable"],
            correctIndex: 0,
            fact: "Rex are listed by individual color, and rabbits with broken patterns are entered in the Broken group.",
        },
        // Question 294
        {
            id: "question-294",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these colors are recognized in Rex?",
            options: ["Amber, Castor, Himalayan, and Sable", "Copper, Frosty, Orange, and Steel", "Fawn, Golden, Gray, and Squirrel", "Magpie, Sandy, Silver, and Tortoise"],
            correctIndex: 0,
            fact: "Rex are recognized in Amber, Black, Blue, Broken, Castor, Chinchilla, Chocolate, Himalayan, Lilac, Lynx, Opal, Otter, Red, Sable, Seal, and White.",
        },
        // Question 295
        {
            id: "question-295",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these Satin varieties are recognized?",
            options: ["Copper, Himalayan, Siamese, and Silver Marten", "Cream, Fawn, Frosty, and Orange", "Golden, Lynx, Opal, and Tortoise", "Castor, Sandy, Seal, and Steel"],
            correctIndex: 0,
            fact: "Satins are recognized in Black, Blue, Broken, Chinchilla, Chocolate, Copper, Himalayan, Lilac, Otter, Red, Siamese, Silver Marten, and White. Silver Marten was added in December 2026.",
        },
        // Question 296
        {
            id: "question-296",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is unusual about Satin fur?",
            options: ["It has a finer-diameter hair shaft and more transparent hair shell", "It has no guard hairs, so the undercoat forms the whole surface", "It remains standing when stroked forward and never lies back down", "It is made entirely of wool that must be plucked several times a year"],
            correctIndex: 0,
            fact: "The Satin's fine hair shaft and transparent hair shell give the coat its lustrous satin appearance. The commercial body is medium length, with depth approximately equal to width throughout.",
        },
        // Question 297
        {
            id: "question-297",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color groups are recognized in English Angora?",
            options: ["Agouti, Pointed White, Self, Shaded, Ticked, Wide Band", "Frosty, Harlequin, Marten, Steel, Tan Pattern, and AOV", "Agouti and Shaded only", "Self only"],
            correctIndex: 0,
            fact: "English Angoras are recognized in six color groups: Agouti, Pointed White, Self, Shaded, Ticked, and Wide Band.",
        },
        // Question 298
        {
            id: "question-298",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which of these is not a recognized color group in English Angora?",
            options: ["Broken", "Agouti", "Shaded", "Wide Band"],
            correctIndex: 0,
            fact: "English Angora groups are Agouti, Pointed White, Self, Shaded, Ticked, and Wide Band. French Angoras and Satin Angoras have a Broken group.",
        },
        // Question 299
        {
            id: "question-299",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group do Seal, Siamese Sable, and Tortoise Lionheads belong to?",
            options: ["Shaded", "Agouti", "Self", "Tan Pattern"],
            correctIndex: 0,
            fact: "Seal, Siamese Sable, Smoke Pearl, and Tortoise are shaded colors. Lionheads also come in Black, Chocolate, and Ruby-Eyed White.",
        },
        // Question 300
        {
            id: "question-300",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Lionhead?",
            options: ["Black, Chocolate, Ruby-Eyed White, Seal, Siamese Sable, Smoke Pearl, Tortoise", "Brown, Copper, Cream, Frosty, Golden, Gray, Japanese, Light Gray, Magpie, Orange, Rufus, Sandy, Silver, Squirrel, and Steel", "Black and White only, with broken patterns accepted in black but not in any other color", "Red and Blue only"],
            correctIndex: 0,
            fact: "Lionheads come in seven recognized varieties: Black, Chocolate, Ruby-Eyed White, Seal, Siamese Sable, Smoke Pearl, and Tortoise.",
        },
        // Question 301
        {
            id: "question-301",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which two patterns are French Lops entered in at shows?",
            options: ["Solid and Broken", "Self and Shaded", "Agouti and Ticked", "Japanese and Magpie"],
            correctIndex: 0,
            fact: "French Lops are entered as Solid Pattern or Broken Pattern. Their colors include agouti, self, shaded, steel, silver, and tri-color. Otter was added in December 2026.",
        },
        // Question 302
        {
            id: "question-302",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How are French Lop ears carried?",
            options: ["They lop vertically and extend below the chin", "They are short and stand erect in a V shape", "They lie flat along the back when it is posed", "They are carried low with no noticeable crown"],
            correctIndex: 0,
            fact: "French Lop ears are well furred, rounded, set high on the head, and rise from the crown before lopping vertically. Their legs are thick, short, straight, and parallel to the body.",
        },
        // Question 303
        {
            id: "question-303",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color groups are recognized in French Angora?",
            options: ["Agouti, Broken, Pointed White, Self, Shaded, Ticked, Wide Band", "Agouti, AOV, Harlequin, Self, Shaded, Silvered, Steel, Tan Pattern", "Pointed White and Self only", "Black, Blue, Chocolate, and Lilac only"],
            correctIndex: 0,
            fact: "French Angoras are shown in the Agouti, Broken, Pointed White, Self, Shaded, Ticked, and Wide Band groups. They do not have silvered varieties, but Broken varieties are accepted.",
        },
        // Question 304
        {
            id: "question-304",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Standard Chinchilla varieties shown in?",
            options: [
                "Agouti",
                "Self",
                "Shaded",
                "Tan Pattern",
            ],
            correctIndex: 0,
            fact: "The chinchilla coloration is an agouti-group pattern.",
        },
        // Question 305
        {
            id: "question-305",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Standard Chinchilla?",
            options: ["Slate blue base, pearl middle, and a narrow black top edge", "Solid black from the skin up, with a bright white belly", "Red patches on white, with a dark stripe down the back", "Blue only"],
            correctIndex: 0,
            fact: "Standard Chinchillas come in one color. Each hair is dark slate blue at the base, pearl in the middle, and has a very narrow black top edge.",
        },
        // Question 306
        {
            id: "question-306",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Silver Marten varieties shown in?",
            options: [
                "Tan Pattern",
                "Agouti",
                "Shaded",
                "Self",
            ],
            correctIndex: 0,
            fact: "Silver Martens are a tan-pattern (marten) group.",
        },
        // Question 307
        {
            id: "question-307",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Silver Marten?",
            options: ["Black, Blue, Chocolate, Lilac, Sable with silver ticking", "Castor, Fawn, Lynx, Opal, Orange with rusty red ticking", "White with colored points on the ears, nose, and feet", "Only Red"],
            correctIndex: 0,
            fact: "Silver Martens come in five varieties, all with silver-tipped side hairs: Black, Blue, Chocolate, Lilac, and Sable.",
        },
        // Question 308
        {
            id: "question-308",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Tan varieties shown in?",
            options: [
                "Tan Pattern",
                "Agouti",
                "Self",
                "Shaded",
            ],
            correctIndex: 0,
            fact: "Tans belong to the Tan Pattern group.",
        },
        // Question 309
        {
            id: "question-309",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Tan?",
            options: ["Black, Blue, Chocolate, Lilac with tan markings", "Castor, Fawn, Opal, Orange with white markings", "White with tan markings on the ears, nose, and feet", "Only Red"],
            correctIndex: 0,
            fact: "Tans come in four base colors with distinctive tan markings.",
        },
        // Question 310
        {
            id: "question-310",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Harlequin varieties shown in?",
            options: ["Harlequin", "Agouti", "Pointed White", "Broken"],
            correctIndex: 0,
            fact: "Harlequin is its own pattern group, with Japanese and Magpie varieties.",
        },
        // {
        //     prompt: "Which colors are allowed in Harlequin?",
        //     options: [
        //         "Black, Blue or Chocolate with Orange and Blue, Chocolate and Fawn, Lilac and Fawn",
        //         "Only Black and White",
        //         "Only Red",
        //         "Only Agouti",
        //     ],
        //     correctIndex: 0,
        //     fact: "Japanese varieties are golden fawn or orand with a second color of black or chocolate. Magpie varieties are white with blue, black or chocolate.",
        // },
        // {
        //     prompt: "Which coat varieties are recognized in Silver Fox?",
        //     options: [
        //         "Silver",
        //         "Agouti",
        //         "Self",
        //         "Tan Pattern",
        //     ],
        //     correctIndex: 0,
        //     fact: "Silver Foxes recognize only the Silver variety.",
        // },
        // Question 311
        {
            id: "question-311",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Silver Fox?",
            options: ["Black or chocolate, with white-tipped hairs", "Rich red with a slate undercoat and orange-tipped hairs", "White with black points on the ears, nose, and feet", "Chinchilla with a pearl middle band and black ticking"],
            correctIndex: 0,
            fact: "Silver Foxes come in Black and Chocolate, with white-tipped hairs spread evenly through the coat.",
        },
        // Question 312
        {
            id: "question-312",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Beveren varieties shown in?",
            options: [
                "Self",
                "Agouti",
                "Shaded",
                "Tan Pattern",
            ],
            correctIndex: 0,
            fact: "Beveren varieties fall in the Self group.",
        },
        // Question 313
        {
            id: "question-313",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Beveren?",
            options: ["Black, Blue, White", "Agouti, Fawn, Opal", "Red, Orange, Cream", "Only Chocolate"],
            correctIndex: 0,
            fact: "Beverens come in three recognized colors.",
        },
        // {
        //     prompt: "Which coat varieties are recognized in Champagne d'Argent?",
        //     options: [
        //         "Self",
        //         "Agouti",
        //         "Shaded",
        //         "Broken",
        //     ],
        //     correctIndex: 0,
        //     fact: "Champagne d'Argents recognize only the Self variety.",
        // },
        // Question 314
        {
            id: "question-314",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Champagne d'Argent?",
            options: ["Bluish white with jet black hairs", "Jet black with white-tipped hairs", "Deep red with a blue undercolor", "Solid slate blue"],
            correctIndex: 0,
            fact: "Champagne d'Argents only have one variety and that is a bluish white with jet black hairs set evenly throughout the coat, giving it a silver effect when viewed from a distance.",
        },
        // Question 315
        {
            id: "question-315",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are English Spot varieties shown in?",
            options: ["Marked", "Agouti", "Self", "Broken"],
            correctIndex: 0,
            fact: "English Spots are a marked/spotted pattern group.",
        },
        // Question 316
        {
            id: "question-316",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in English Spot?",
            options: ["Black, Blue, Chocolate, Gold, Gray, Lilac and Tortoise spotting", "Broken, Castor, Chinchilla, Opal, Red, Seal and Sable spotting", "Cream, Copper, Fawn, Golden, Lynx, Orange, Red and Sandy spotting", "White with no spotting"],
            correctIndex: 0,
            fact: "English Spots come in seven recognized colors with spotting.",
        },
        // {
        //     prompt: "Which coat varieties are recognized in Belgian Hare?",
        //     options: [
        //         "Agouti",
        //         "Self",
        //         "Shaded",
        //         "Broken",
        //     ],
        //     correctIndex: 0,
        //     fact: "Belgian Hares recognize only the Agouti variety.",
        // },
        // Question 317
        {
            id: "question-317",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color varieties are allowed in Belgian Hare?",
            options: [
                "Rufus and Tan",
                "Only Black and White",
                "Only Red",
                "Only Blue",
            ],
            correctIndex: 0,
            fact: "Belgian Hares are shown as Rufus or Tan. The coat is a brilliant, rich, deep red, or a tan or chestnut shade, with a slate blue undercoat.",
        },
        // Question 318
        {
            id: "question-318",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Dutch?",
            options: ["Black, Blue, Chinchilla, Chocolate, Golden Yellow, Gray, Lilac, Steel, Tortoise", "Broken, Castor, Copper, Fawn, Lynx, Opal, Orange, Red, Squirrel", "White with colored points", "Red and White only"],
            correctIndex: 0,
            fact: "Dutch come in nine recognized colors: Black, Blue, Chinchilla, Chocolate, Golden Yellow, Gray (Chestnut Agouti), Lilac, Steel, and Tortoise.",
        },
        // Question 319
        {
            id: "question-319",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Himalayan varieties shown in?",
            options: [
                "Pointed White",
                "Agouti",
                "Shaded",
                "Tan Pattern",
            ],
            correctIndex: 0,
            fact: "Himalayans are a Pointed White pattern group.",
        },
        // Question 320
        {
            id: "question-320",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Himalayan?",
            options: ["Black, Blue, Chocolate, Lilac", "Castor, Chinchilla, Copper, Opal", "Black and White only", "Agouti and Red only"],
            correctIndex: 0,
            fact: "Himalayans come in four recognized colors: Black, Blue, Chocolate, and Lilac. The color shows on the ears, nose, tail, and feet.",
        },
        // Question 321
        {
            id: "question-321",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which color group are Checkered Giant varieties shown in?",
            options: ["Marked", "Agouti", "Self", "Broken"],
            correctIndex: 0,
            fact: "Checkered Giants are a marked breed, shown in Black and Blue.",
        },
        // Question 322
        {
            id: "question-322",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which colors are allowed in Checkered Giant?",
            options: ["White with Black or Blue markings", "White with Chocolate or Lilac markings", "White with no markings", "Red and White only"],
            correctIndex: 0,
            fact: "Checkered Giants are shown in Black and Blue. Their markings include a butterfly, eye circles, cheek spots, a dorsal stripe, and two spots on each side.",
        },
        // Question 323
        {
            id: "palomino-body-fur",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What body type and fur type describe the Palomino?",
            options: ["Commercial body with flyback fur", "Compact body with rollback fur", "Full-arch body with flyback fur", "Semi-arch body with rollback fur"],
            correctIndex: 0,
            fact: "Palominos are commercial-type rabbits with flyback fur. Bucks weigh 8-10 lb and does 9-11 lb.",
        },
        // Question 324
        {
            id: "question-324",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which varieties are recognized in Palomino?",
            options: ["Golden and Lynx", "Golden and Fawn", "Red and White", "Black and Blue"],
            correctIndex: 0,
            fact: "Palominos are recognized in two varieties: Golden and Lynx.",
        },
        // Rabbit anatomy and judging terminology - owner-supplied glossary
        // Question 325
        {
            id: "question-325",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does carriage describe in rabbit judging?",
            options: ["How a rabbit carries itself and its ears", "How long its fur grows over the whole body", "Which show class it enters by weight", "Which eye color its variety needs"],
            correctIndex: 0,
            fact: "Carriage is the manner in which a rabbit carries itself: its style or characteristic pose, including the style in which it carries its ears.",
        },
        // Question 326
        {
            id: "question-326",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a dewlap?",
            options: ["A pendulous fold of loose skin hanging from the throat", "A thick fold of fur covering the hock of each hind leg", "The colored area that stretches over the upper back", "A raised ridge of cartilage found at the base of the ears"],
            correctIndex: 0,
            fact: "A dewlap is a pendulous fold of loose skin hanging from the throat. It is common in does, should be proportional to body size, and is a disqualification in some breeds.",
        },
        // Question 327
        {
            id: "question-327",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are tassels?",
            options: ["Longer wool on top of the ears of some wool breeds", "Long guard hairs along the back of some satin breeds", "Loose skin that hangs beneath the throat", "White fur inside the ears"],
            correctIndex: 0,
            fact: "Tassels are the longer wool on top of the ears of some wool breeds.",
        },
        // Question 328
        {
            id: "question-328",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Where are a rabbit's cheeks?",
            options: ["The face below the eyes", "The side between the rib and hip", "The upper rounded hindquarters", "The area below the hock"],
            correctIndex: 0,
            fact: "Cheeks are the face below the eyes. In Dutch markings, the rounded colored head markings form the blaze and carry down along the jawline.",
        },
        // Question 329
        {
            id: "question-329",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does saddle mean in rabbit judging?",
            options: ["The upper back; on a Dutch, where white fur meets colored fur", "The throat; on a Dutch, the loose skin below the white blaze", "The rear leg; on a Dutch, where the white stop marking begins", "The ear base; on a lop, where the crown rises from the head"],
            correctIndex: 0,
            fact: "The saddle is the upper portion of the back. For a Dutch, it is the marking where white fur ceases and colored fur begins on the upper part of the body.",
        },
        // Question 330
        {
            id: "question-330",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are bell ears?",
            options: ["Ears with large, heavy tips and a distinctive fold", "Short, erect ears carried close together on the head", "Long ears carried low without a crown", "Ears with wool tassels only"],
            correctIndex: 0,
            fact: "Bell ears have large, heavy tips with a distinctive fold.",
        },
        // Question 331
        {
            id: "question-331",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Where is a rabbit's flank?",
            options: ["The side between the rib and hip above the belly", "The joint that attaches the hind leg to the trunk", "The upper rounded hindquarters", "The area from the neck through the sixth rib"],
            correctIndex: 0,
            fact: "The flank is the side of the rabbit between the rib and the hip, above the belly.",
        },
        // Question 332
        {
            id: "question-332",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is included in a rabbit's hind leg?",
            options: ["Foot, hock, stifle, and hip joint", "Pastern, shoulder, loin, and neck", "Rib, flank, and rump", "Muzzle, cheek, and neck"],
            correctIndex: 0,
            fact: "The hind leg consists of the foot, hock, stifle (knee), and hip joint. The hip is the joint attaching the hind leg to the trunk.",
        },
        // Question 333
        {
            id: "question-333",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is an arch?",
            options: ["The gentle curve of the spine from neck or shoulders to rear", "The colored section above a Dutch's saddle, seen from the side", "The angle at which a rabbit holds its ears above the head", "The fold of loose skin at the throat"],
            correctIndex: 0,
            fact: "An arch is the gentle curvature of the spine extending from the neck or shoulders to the rear in some breeds. It is best seen from the side profile.",
        },
        // Question 334
        {
            id: "question-334",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does topline describe?",
            options: ["The side profile of the shoulders, back, and hindquarters", "The colored line running from the ears down to the tail", "The underside of the rabbit from the chest to the hind legs", "The line where a Dutch saddle begins"],
            correctIndex: 0,
            fact: "Topline is the side profile of the shoulders, back, and hindquarters.",
        },
        // Question 335
        {
            id: "question-335",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are the rump and ribs?",
            options: ["Rump: upper rounded hindquarters; ribs: curved sides behind the shoulders", "Rump: back of the neck; ribs: the outer curve of the two hind legs", "Rump: base of the ears; ribs: the rounded cheek markings on a Dutch", "Rump: weight-bearing part of the hock; ribs: the joint below the shoulder"],
            correctIndex: 0,
            fact: "The rump is the upper rounded portion of the hindquarters. The ribs are the curved portions of the sides immediately behind and under the shoulders.",
        },
        // Question 336
        {
            id: "question-336",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What portion of the body is the shoulder?",
            options: ["From the neck through the sixth rib, including the upper joint of the foreleg", "From the last rib back to the hip joint, including the tops of both hind legs", "From the sixth rib to the rear legs", "The upper rounded hindquarters"],
            correctIndex: 0,
            fact: "The shoulder is the portion of the body from the neck back through the sixth rib and includes the upper joint of the foreleg.",
        },
        // Question 337
        {
            id: "question-337",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is the loin?",
            options: ["The back on each side of the spine, from last rib to hip joint", "The foot area below the hock that carries the rabbit's weight", "The side of the body between the rib and hip, above the belly", "The front of the chest, from the throat down to the forelegs"],
            correctIndex: 0,
            fact: "The loin is the portion of the back on each side of the vertebrae, from the last rib to the hip joint.",
        },
        // Question 338
        {
            id: "question-338",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How are the forequarter, midsection, and hindquarter divided?",
            options: ["Forequarter: neck through last rib; midsection: sixth rib to rear legs; hindquarter: last rib rearward", "Forequarter: head and ears only; midsection: neck to last rib; hindquarter: the tail and hind feet only", "Forequarter: shoulders only; midsection: loin only; hindquarter: feet only", "They are all names for the same area"],
            correctIndex: 0,
            fact: "The forequarter runs from the neck through the last rib. The midsection runs from the sixth rib to the rear legs. The hindquarter begins at the last rib and includes the loin, hips, hind legs, and rump.",
        },
        // Question 339
        {
            id: "question-339",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are the back, neck, and muzzle?",
            options: ["Back: shoulders to hindquarters; neck: joins head and body; muzzle: lower face and nose", "Back: belly and flank; neck: the hip joint area; muzzle: the raised base of both ears", "Back: top of the tail; neck: the shoulder joint; muzzle: the loose dewlap at the throat", "They are all marking terms"],
            correctIndex: 0,
            fact: "The back is the top portion of the shoulders, loins, and hindquarters. The neck connects the head to the body; on a Dutch, it also names a wedge-shaped collar marking behind the ears. The muzzle is the lower part of the face and nose.",
        },
        // Question 340
        {
            id: "question-340",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are the hock, pastern, and stifle?",
            options: ["Hock: weight-bearing foot area; pastern: ankle/area below it; stifle: knee joint", "Hock: top of the hip; pastern: shoulder joint; stifle: ridge at the base of the ear", "Hock: muzzle; pastern: cheek; stifle: rump", "They are all names for the tail"],
            correctIndex: 0,
            fact: "The hock is the area of the foot that carries the rabbit's weight. The pastern is the ankle and the portion below it; on the rear leg, this is below the hock. The stifle is the knee joint.",
        },
        // Question 341
        {
            id: "question-341",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a crown on a lop-eared rabbit?",
            options: ["A ridge of cartilage atop the head that forms the ear base", "A fold of loose skin that hangs below the throat of a doe", "A wedge-shaped marking behind the ears on a Dutch rabbit", "A ring of darker color that circles each eye evenly"],
            correctIndex: 0,
            fact: "The crown is a strong basal ridge of cartilage at the top of the head, forming the ear base on some lop-eared breeds.",
        },
        // Question 342
        {
            id: "question-342",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Where are rabbit dewclaws found?",
            options: ["On the inside of the front legs only", "On the inside of all four of its legs", "Only on the hind legs", "At the tip of both ears"],
            correctIndex: 0,
            fact: "Dewclaws are on the inside of the front legs and can help with digging, burrowing, and scratching. Rabbits do not have dewclaws on their hind legs.",
        },
        // Rabbit terms - owner-supplied glossary
        // Question 343
        {
            id: "question-343",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a fault in rabbit judging?",
            options: ["A deviation from perfection or a physical imperfection", "An automatic disqualification from every show that day", "A required marking", "A type of coat"],
            correctIndex: 0,
            fact: "A fault is a deviation from perfection or a physical imperfection. A fault may reduce a score without necessarily being a disqualification.",
        },
        // Question 344
        {
            id: "question-344",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What are a buck and a doe?",
            options: ["An intact male and an intact female rabbit", "A young rabbit and an adult rabbit", "A rabbit with long fur and one with short fur", "A show rabbit and a pet rabbit"],
            correctIndex: 0,
            fact: "A buck is an intact male rabbit. A doe is an intact female rabbit.",
        },
        // Question 345
        {
            id: "question-345",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "What does a tattoo identify on a rabbit?",
            options: ["A permanent ID mark; in the right ear, it shows registration", "A temporary color mark on the coat; it washes off after shows", "The rabbit's body type; a right-ear tattoo means commercial", "Its age class"],
            correctIndex: 0,
            fact: "A tattoo is a permanent identification mark placed in the left ear or both ears. A tattoo in the right ear indicates an officially registered rabbit.",
        },
        // Question 346
        {
            id: "question-346",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What do lactate and kindle mean?",
            options: ["Produce milk and give birth", "Grow new fur and shed old fur", "Mate and wean", "Tattoo and register"],
            correctIndex: 0,
            fact: "Lactate means to produce milk. Kindle means the act of giving birth by rabbits.",
        },
        // Question 347
        {
            id: "question-347",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            prompt: "What information does a pedigree record?",
            options: ["Ancestors, birth dates, colors, weights, and registration numbers", "The rabbit's current weight, feed schedule, and vaccination dates", "The sire's name and show wins, but nothing about the dam's side", "Only show wins"],
            correctIndex: 0,
            fact: "A pedigree is a genealogy of male and female ancestors, showing the rabbit's parents, grandparents, great-grandparents, dates of birth, and often color, weight, and registration information.",
        },
        // Question 348
        {
            id: "question-348",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is a fryer or single fryer market rabbit?",
            options: ["A rabbit up to 10 weeks old weighing 3.5-5.5 lb", "A rabbit under 6 months old weighing 5.5-9 lb", "A rabbit over 6 months old weighing over 8 lb", "Any rabbit raised for breeding"],
            correctIndex: 0,
            fact: "A fryer, also called a single fryer, is a market rabbit no more than 10 weeks old weighing at least 3.5 lb and no more than 5.5 lb.",
        },
        // Question 349
        {
            id: "question-349",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a white toenail?",
            options: ["A nail without pigment that shows the pink blood vessel", "A nail with a white tip and a solid black base at the toe", "A nail that is broken or split", "A disqualifying nail color in every breed"],
            correctIndex: 0,
            fact: "A white toenail has no pigmentation and shows only the pink cast of the blood vessel.",
        },
        // Question 350
        {
            id: "question-350",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What can the term breeder mean?",
            options: ["A person raising a breed to standard, or a rabbit kept for offspring", "A registrar who signs certificates, or a judge who awards show legs", "A male rabbit of any age, or a cage set aside for pregnant does", "A market-class rabbit"],
            correctIndex: 0,
            fact: "A breeder can be a person who raises a breed or variety meeting the Standard of Perfection, or a rabbit used primarily to produce offspring.",
        },
        // Question 351
        {
            id: "question-351",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What do breed and purebred mean?",
            options: ["A breed reproduces its traits; purebred means three generations meeting them", "A breed is a color group; purebred means the rabbit has one solid coat color", "A breed is a weight class; purebred means it has won at every show it entered", "They both mean any mixed-breed rabbit"],
            correctIndex: 0,
            fact: "A breed is a class of domestic rabbits that reproduces distinctive characteristics such as fur, markings, shape, and size. Purebred is used for rabbits approximating their breed standard for at least three generations.",
        },
        // Question 352
        {
            id: "question-352",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "What is a mutation?",
            options: ["A sudden physical change caused by an altered gene", "A temporary change in coat caused by seasonal shedding", "A normal age division", "A marking fault"],
            correctIndex: 0,
            fact: "A mutation is a sudden change in a physical characteristic caused by an alteration in a gene. Rex and Satin are well-known mutations affecting fur structure.",
        },
        // Question 353
        {
            id: "question-353",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "Which market class describes a roaster?",
            options: ["Under 6 months old and 5.5-9 lb", "Under 10 weeks old and 3.5-5.5 lb", "Over 6 months old and over 8 lb", "Any senior breeding rabbit"],
            correctIndex: 0,
            fact: "A roaster is a rabbit under 6 months of age weighing between 5.5 and 9 lb.",
        },
        // Question 354
        {
            id: "question-354",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "Which market class describes a stewer?",
            options: ["Over 6 months old and over 8 lb", "Under 10 weeks old and 3.5-5.5 lb", "Under 6 months old and 5.5-9 lb", "Any rabbit under 3 months old"],
            correctIndex: 0,
            fact: "A stewer is a rabbit over 6 months of age and over 8 lb.",
        },
        // Question 355
        {
            id: "question-355",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does definition mean when judging color?",
            options: ["Sharpness and clarity of a color break or contrast between colors", "The heaviest weight allowed for a rabbit in each showroom class", "The way a rabbit holds its ears when it is posed on the table", "The amount and length of wool growing around the tips of both ears"],
            correctIndex: 0,
            fact: "Definition means the sharpness and clarity of a color break on a hair shaft, such as ring color in agouti fur, and the contrast between two or more colors.",
        },
        // Question 356
        {
            id: "question-356",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does prime condition mean?",
            options: ["Ideal condition of flesh and coat", "A rabbit under three months old", "A rabbit ready for registration", "A rabbit with a permanent ear tattoo"],
            correctIndex: 0,
            fact: "A rabbit in prime condition exhibits ideal flesh and coat condition.",
        },
        // Question 357
        {
            id: "question-357",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is an adult rabbit?",
            options: ["A mature rabbit of breeding age", "Any rabbit over 10 weeks old", "A rabbit in the intermediate class", "A rabbit with a pedigree"],
            correctIndex: 0,
            fact: "An adult is a mature rabbit of breeding age.",
        },
        // Question 358
        {
            id: "question-358",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does mandolin describe?",
            options: ["A semi-arch body with an arch beginning behind the shoulders", "A compact body with a short back and no visible arch at all", "A full-arch body with long legs and daylight underneath it", "A cylindrical body with a flat topline and a narrow, even width"],
            correctIndex: 0,
            fact: "Mandolin describes the semi-arch body shape, whose arch begins at the back of the shoulders rather than at the nape of the neck.",
        },
        // Question 359
        {
            id: "question-359",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How do group and variety differ?",
            options: ["A group is a broad color pattern; a variety is a color within a breed or group", "They are exactly the same thing", "A group is a body type shared by many breeds; a variety is one kind of fur type", "A group is an age class used at shows; a variety is a weight class by sex"],
            correctIndex: 0,
            fact: "A group is broader than a variety and is usually applied to color-pattern groupings. A variety is a division within a breed or group determined by color.",
        },
        // Question 360
        {
            id: "question-360",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "Which rabbits may show in an intermediate class?",
            options: ["Rabbits 6 to under 8 months old in eligible 6-class breeds", "Any rabbit under 6 months old that meets the minimum weight", "Any rabbit 8 months or older", "Only 4-class breed rabbits"],
            correctIndex: 0,
            fact: "Intermediate is used only in 6-class breeds with a minimum ideal senior weight of 9 lb or more. It includes rabbits 6 months to under 8 months old, subject to breed-standard weights.",
        },
        // Question 361
        {
            id: "question-361",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "When is a rabbit a senior?",
            options: ["At 6 months in 4-class breeds, or 8 months in 6-class breeds", "At 8 months in 4-class breeds, or 6 months in 6-class breeds", "At 6 months in every breed", "Only after registration"],
            correctIndex: 0,
            fact: "A senior is 6 months or older in 4-class breeds and 8 months or older in 6-class breeds, subject to any minimum senior weight in the breed standard.",
        },
        // Question 362
        {
            id: "question-362",
            topic: "Breeds & Judging",
            studyTrack: "junior",
            prompt: "What are junior and pre-junior rabbits?",
            options: ["Junior: under 6 months; pre-junior: under 3 months when that class is allowed", "Junior: 6 to 8 months old; pre-junior: 3 to 6 months when that class is allowed", "Junior: any adult; pre-junior: any fryer", "They are both market classes"],
            correctIndex: 0,
            fact: "A junior is under 6 months old. A pre-junior is under 3 months old and can be shown only when the breed's showroom classes specifically allow it, separately by sex and variety.",
        },
        // Question 363
        {
            id: "question-363",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What does type mean in a rabbit breed standard?",
            options: ["Physical conformation or structure unique to a recognized breed", "Color division within a breed, such as black, blue, or chocolate", "Weight class used at shows", "Permanent identification mark"],
            correctIndex: 0,
            fact: "Type is the physical conformation or structure unique to each recognized breed.",
        },
        // Question 364
        {
            id: "question-364",
            topic: "Husbandry",
            studyTrack: "intermediate",
            prompt: "What is gestation?",
            options: ["The period from conception to birth, usually about 31 days", "The period from birth to weaning, usually about 3 to 8 weeks", "The act of producing milk", "The process of registration"],
            correctIndex: 0,
            fact: "Gestation is the length of time between conception and birth, usually about 31 days in rabbits.",
        },
        // Question 365
        {
            id: "question-365",
            topic: "Genetics",
            studyTrack: "intermediate",
            prompt: "What is a strain?",
            options: ["A genetically related bloodline with heritable distinguishing traits", "A temporary illness that passes between rabbits in the same barn", "A market class for related rabbits sold together by total weight", "A color fault that appears in rabbits after several years of showing"],
            correctIndex: 0,
            fact: "A strain is a genetically related bloodline with distinguishable traits, such as type, color, or coat, and the ability to pass those traits to offspring.",
        },
        // Coat and fur terminology - owner-supplied glossary
        // Question 366
        {
            id: "question-366",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "How do rollback and flyback coats differ?",
            options: ["When stroked forward, rollback returns slowly; flyback returns quickly", "When stroked forward, rollback stays upright; flyback falls out easily", "Rollback has no guard hairs; flyback has very long, coarse guard hairs", "They are the same fur type"],
            correctIndex: 0,
            fact: "Rollback fur returns gradually to normal after being stroked from hindquarters to shoulders. Flyback fur quickly returns to its smooth, normal position after the same stroke.",
        },
        // Question 367
        {
            id: "question-367",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What do density, texture, and coat describe?",
            options: ["Fur-fiber quantity, the feel of fur, and the rabbit's fur covering", "Body weight, the shape of the head, and the way the ears are carried", "Color group, variety, and class", "Age, sex, and pedigree"],
            correctIndex: 0,
            fact: "Density is the number of fur fibers in an area. Texture is the tactile surface characteristic or feel of fur. A coat is the fur covering of a rabbit.",
        },
        // Question 368
        {
            id: "question-368",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a pelt?",
            options: ["The hide and fur of an animal after removal", "The soft undercoat that is left after a molt", "A type of ear carriage", "A permanent identification mark"],
            correctIndex: 0,
            fact: "A pelt is the hide and fur of an animal after it has been removed.",
        },
        // Question 369
        {
            id: "question-369",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What makes rex fur distinctive?",
            options: ["Guard hairs are upright and equal to the regular fur, creating an even coat", "Guard hairs are much longer than the other fur, creating a rough and open coat", "The coat is entirely wool", "It has a transparent outer hair shell"],
            correctIndex: 0,
            fact: "Rex is a genetic recessive variation in which the guard hairs are upright and equal in length to the regular fur. Rex guard hairs should not protrude beyond the undercoat.",
        },
        // Question 370
        {
            id: "question-370",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What is a molt?",
            options: ["Natural shedding of fur", "A permanent coat-color change", "A rabbit giving birth", "A way to measure body depth"],
            correctIndex: 0,
            fact: "A molt is the natural shedding of fur.",
        },
        // Question 371
        {
            id: "question-371",
            topic: "Husbandry",
            studyTrack: "junior",
            prompt: "What are mats or matted fur?",
            options: ["Areas of wool or fur entangled in a thick mass", "Loose fur that falls out evenly during a normal molt", "Long guard hairs on a Rex", "A coat with high density"],
            correctIndex: 0,
            fact: "Mats are areas of entangled wool or fur. Matted means wool or fur is entangled in a thick mass.",
        },
        // Question 372
        {
            id: "question-372",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is the job of a guard hair?",
            options: ["It protects the undercoat and gives the coat resilience", "It produces the wool that breeders harvest for spinning", "It shows the judge which age class a rabbit belongs in", "It causes a satin sheen"],
            correctIndex: 0,
            fact: "Guard hairs are the longer, coarser, protruding hairs that protect the undercoat and give a coat wearing quality and resilience. In Rex fur, they ideally match the undercoat length rather than protruding.",
        },
        // Question 373
        {
            id: "question-373",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What do glossy, luster, and sheen describe?",
            options: ["The natural reflection, brightness, and brilliance of healthy fur", "The thickness, length, and weight of the wool on a mature rabbit", "The length of the guard hairs compared with the soft undercoat below", "A coat-color fault"],
            correctIndex: 0,
            fact: "Glossy describes natural reflection, luster, or brightness in healthy fur. Luster is the brightness and brilliance of fur. Sheen is the bright luster characteristic of the satin mutation.",
        },
        // Question 374
        {
            id: "question-374",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What do condition and finish mean?",
            options: ["Condition: overall health and grooming; finish: perfected coat, color, and flesh", "Condition: weight and age at the show; finish: the final placing given by a judge", "Condition: the color group; finish: the variety entered within that group", "The undercoat and guard-hair balance"],
            correctIndex: 0,
            fact: "Condition is a rabbit's overall physical state in relation to health, cleanliness, fur, and grooming. Finish is the desired degree of perfection in condition, including a fully prime coat, color, and flesh.",
        },
        // Question 375
        {
            id: "question-375",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is undercolor or base color?",
            options: ["The color at the base of the fur shaft next to the skin", "The color at the tip of the longest and coarsest guard hair", "The white portion of a broken pattern", "The color around a rabbit's eye"],
            correctIndex: 0,
            fact: "Undercolor, also called base color, is the color at the base of the fur shaft next to the skin.",
        },
        // Question 376
        {
            id: "question-376",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is plush fur?",
            options: ["Dense, fine hair with a very soft feel", "Long wool with prominent tassels", "Coarse guard hairs that stand upright", "Fur that quickly returns when stroked"],
            correctIndex: 0,
            fact: "Plush describes dense, fine hair with a very soft feel and is often used to describe Rex fur.",
        },
        // Question 377
        {
            id: "question-377",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are wool and undercoat?",
            options: ["Wool balances guard hair and underwool; undercoat is short fur under guard hairs", "Wool and undercoat are both names for flyback fur that returns quickly when stroked", "Wool is only the coat on the ears", "Undercoat is the long outer hair"],
            correctIndex: 0,
            fact: "For wool breeds, the balance of guard hairs and underwool is judged by density, texture, and length. Undercoat is short fur partly concealed by longer, coarser guard hairs.",
        },
        // Question 378
        {
            id: "question-378",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What makes standing fur unique?",
            options: ["It stays upright when stroked rump to head, until it is stroked back down", "It instantly lies smooth again after every stroke, no matter the direction", "It has no undercoat, so the guard hairs stand straight up from the skin", "It is a wool-only coat"],
            correctIndex: 0,
            fact: "Standing fur is unique to the Silver Fox. It is long and dense, remains upright when stroked from rump toward head, and returns to normal when stroked from head toward rump.",
        },
        // Question 379
        {
            id: "question-379",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What can depth describe in rabbits?",
            options: ["Topline to lowest body point, or how far color extends down a hair", "Ear length from base to tip, or how widely the ears are spread apart", "How many fur fibers grow in one area, or how soft the coat feels", "The distance from hip to tail"],
            correctIndex: 0,
            fact: "Depth can mean the measurement straight down from any point on the topline to the lowest portion of the body, or the extension of color down the hair shaft.",
        },
        // Question 380
        {
            id: "question-380",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What causes the satin sheen?",
            options: ["A glass-like translucent guard-hair shell that reflects light", "An absence of guard hairs that leaves the undercoat showing", "Long, dense wool that traps natural oils close to the skin", "A slow rollback coat that is brushed until smooth before each show"],
            correctIndex: 0,
            fact: "Satin is a mutation that increases translucency of the outer hair shell, allowing pigment to show more clearly and reflect more light. Its sheen is the principal feature of this mutation.",
        },
        // Health and disqualification terminology - owner-supplied glossary
        // Question 381
        {
            id: "question-381",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What is mastitis?",
            options: ["Inflammation of one or more mammary glands", "Natural shedding of fur around the belly", "A fold of loose skin hanging at the throat", "A color fault found on the belly or inner legs"],
            correctIndex: 0,
            fact: "Mastitis is inflammation of one or more mammary glands and is a disqualification from competition.",
        },
        // Question 382
        {
            id: "question-382",
            topic: "Breeds & Judging",
            studyTrack: "senior",
            prompt: "What is simple malocclusion?",
            options: ["Upper and lower incisors meet without an overbite", "Upper incisors overlap the lower incisors normally", "A rabbit's ears fold inward", "A slight curve in the spine"],
            correctIndex: 0,
            fact: "Simple malocclusion occurs when the top and bottom incisors meet evenly without the upper incisors overlapping the lower incisors. It is a disqualification from competition.",
        },
        // Question 383
        {
            id: "question-383",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are sore hocks?",
            options: ["Bruised areas under the hocks that can become infected or abscessed", "Tiny parasites living deep in the ear that cause crusty scabs", "A fracture of the hip joint that makes the hind legs drag behind", "A white, opaque lens in the eye that slowly causes a complete loss of vision"],
            correctIndex: 0,
            fact: "Sore hocks are bruised areas under the hocks that may become infected or abscessed. They are not considered a disease.",
        },
        // Question 384
        {
            id: "question-384",
            topic: "Breeds & Judging",
            studyTrack: "senior",
            prompt: "What is splay leg?",
            options: ["Underdeveloped limb support that spreads the legs outward", "A tail that is permanently bent or twisted toward one side", "A split opening in the penis", "A narrow protruding breastbone"],
            correctIndex: 0,
            fact: "Splay leg occurs when underdeveloped muscles and ligaments supporting the limbs cause the legs to spread outward. It may be hereditary and is a non-protestable disqualification from competition.",
        },
        // Question 385
        {
            id: "question-385",
            topic: "Breeds & Judging",
            studyTrack: "registrar",
            prompt: "What is a split penis?",
            options: ["A large opening extending more than halfway along the shaft", "A minor scratch on the genital area that heals within a week", "A normal doe's genital opening", "A fold of loose throat skin"],
            correctIndex: 0,
            fact: "A split penis is a disqualification in which a large opening extends more than halfway up or down the shaft. The shaft may splay open and can resemble a doe's genitalia.",
        },
        // Question 386
        {
            id: "question-386",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a disqualification from competition?",
            options: ["A defect or blemish making a rabbit ineligible to compete or register", "A small deviation that lowers a score but lets the rabbit still place", "A preferred trait that gives a rabbit extra points on the show table", "A grooming choice, such as trimming nails, made shortly before a show begins"],
            correctIndex: 0,
            fact: "A disqualification is one or more defects, deformities, or blemishes that render a rabbit ineligible for competition or registration.",
        },
        // Question 387
        {
            id: "question-387",
            topic: "Breeds & Judging",
            studyTrack: "senior",
            prompt: "What is a wry tail?",
            options: ["A tail permanently bent, carried, or twisted to one side", "A tail with a white tip", "A tail carried straight and in line with the rabbit's spine", "A tail covered in wool"],
            correctIndex: 0,
            fact: "A wry tail is an abnormal tail permanently bent, carried, or twisted to one side. A corkscrew tail is a form of wry tail.",
        },
        // Question 388
        {
            id: "question-388",
            topic: "Breeds & Judging",
            studyTrack: "senior",
            prompt: "What is pigeon breast?",
            options: ["A narrow chest with a protruding V-shaped breastbone", "A broad, well-filled chest with smooth, even shoulders", "A deep firm loin", "A pointed muzzle"],
            correctIndex: 0,
            fact: "Pigeon breast is a narrow chest with a protruding V-shaped breastbone and is a non-protestable disqualification from competition.",
        },
        // Question 389
        {
            id: "question-389",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What is a hernia?",
            options: ["A protrusion of an organ or other viscera through its containing wall", "A coat with badly entangled fur that has formed a thick, solid mass", "An opaque lens in the eye that blocks light and clouds the pupil", "A natural shedding of old fur that happens as the seasons slowly change"],
            correctIndex: 0,
            fact: "A hernia is a protrusion of an organ or other viscera through the wall or cavity containing it. It can occur near the abdomen, umbilicus, or genitals and is a disqualification from competition.",
        },
        // Question 390
        {
            id: "question-390",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are parasites, lice, and mites?",
            options: ["Organisms that live on or in a host; lice and mites can infest rabbits", "Types of rabbit fur; lice and mites describe the length of guard hairs", "Normal color-pattern groups; lice and mites are two shaded varieties", "Showroom age classes"],
            correctIndex: 0,
            fact: "A parasite lives on or within a host animal. Lice are sluggish, blood-sucking insects; mites are tiny pests that may appear as dandruff, often around the back of the neck. Parasites are disqualifications from competition.",
        },
        // Question 391
        {
            id: "question-391",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are pinworms?",
            options: ["Small worms about one-quarter inch long found on or around the anus", "Tiny mites found deep inside the ears that leave brown, crusty scabs", "A type of caked teat", "A form of malocclusion"],
            correctIndex: 0,
            fact: "Pinworms are small worms approximately one-quarter inch long that may be found on or around the anus.",
        },
        // Question 392
        {
            id: "question-392",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are dead tail and deviated spine?",
            options: ["Dead tail: hard and brittle from lost circulation; deviated spine: misaligned vertebrae", "Dead tail: a tail with a white tip; deviated spine: a normal, smoothly curved topline", "Dead tail: a short tail from birth; deviated spine: a spine longer than the standard allows", "Normal age changes"],
            correctIndex: 0,
            fact: "Dead tail is hard and brittle because of lost circulation and is not a disqualification. A deviated spine has deformed or misaligned vertebrae, often detected by gentle topline palpation, and is a disqualification from competition.",
        },
        // Question 393
        {
            id: "question-393",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What is a caked teat or breast?",
            options: ["A swollen, hard mammary gland caused by excess milk", "A scabby, inflamed ear condition caused by mites", "An inflamed eye with a thick, white discharge", "A coat with thick mats across the whole chest and belly"],
            correctIndex: 0,
            fact: "A caked teat or breast is a swollen, hard, milk-filled mammary gland caused by excessive milk production.",
        },
        // Question 394
        {
            id: "question-394",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What is ringworm?",
            options: ["Hair loss in circumscribed patches, usually on the head", "A small white worm that is usually found near the anus", "A hard, brittle tail caused by a loss of blood circulation", "A white opaque eye lens"],
            correctIndex: 0,
            fact: "Ringworm is a fungal infection that causes hair loss in circumscribed patches, usually on the head but sometimes elsewhere. It excludes a rabbit from competition until healed.",
        },
        // Question 395
        {
            id: "question-395",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What are peg teeth?",
            options: ["Small residual incisors just behind the normal upper incisors", "Upper and lower incisors that meet evenly without any overlap", "A discolored toenail", "Small growths on the ear"],
            correctIndex: 0,
            fact: "Peg teeth are small residual incisors just behind the normal upper incisors. The term is sometimes incorrectly used for budding teeth.",
        },
        // Question 396
        {
            id: "question-396",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are an abscess and purulent discharge?",
            options: ["A localized infection-related swelling; a white pus discharge", "A normal seasonal molt of fur; a healthy reflection in the eye", "A body type; a color variety", "A pregnancy sign; a pedigree record"],
            correctIndex: 0,
            fact: "An abscess or boil is a localized infection-related inflammation that may cause swelling, heat, redness, or pus. Purulent discharge is white pus from the nose or an abscess. Both are disqualifications from competition.",
        },
        // Question 397
        {
            id: "question-397",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are weepy eye, cataract, and entropion?",
            options: ["Eye discharge, an opaque lens, and an inward-folding eyelid", "A rough coat texture, a thin undercoat, and a heavy fur molt", "Three body faults of the legs", "Three market classes"],
            correctIndex: 0,
            fact: "Weepy eye is abnormal eye discharge that mats the area below the eye and is disqualifying if combined with conjunctivitis. A cataract is an opaque or white lens. Entropion is an inward-folding eyelid that can injure the eye; cataract and entropion are disqualifications from competition.",
        },
        // Question 398
        {
            id: "question-398",
            topic: "Breeds & Judging",
            studyTrack: "intermediate",
            prompt: "What is a blemish?",
            options: ["Any defect or fault that detracts from appearance", "A required marking on the face or body of a Dutch", "A healthy coat sheen", "A normal rabbit color group"],
            correctIndex: 0,
            fact: "A blemish is any defect or fault that detracts from a rabbit's appearance.",
        },
        // Question 399
        {
            id: "question-399",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What is wry neck?",
            options: ["Head tilt with loss of balance", "A bent or twisted tail", "A narrow protruding breastbone", "A split opening in the penis"],
            correctIndex: 0,
            fact: "Wry neck is head tilt with loss of balance when the balance center in the ear or brain is disturbed. Possible causes include ear infection, E. cuniculi, head injury, liver disease, or dietary imbalance.",
        },
        // Question 400
        {
            id: "question-400",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What conditions can be caused by mites?",
            options: ["Mange on the skin and an inflamed, scabby ear condition", "Malocclusion of the front teeth and small, residual peg teeth", "Caked teat and mastitis", "Cataract and entropion"],
            correctIndex: 0,
            fact: "Mange is a skin disease caused by parasitic mites and may cause itching, dandruff, lesions, scabs, hair loss, and disqualification. Ear mites cause an inflamed, scabby condition inside the ear and are a disqualification from competition.",
        },
        // Question 401
        {
            id: "question-401",
            topic: "Health & Biosecurity",
            studyTrack: "senior",
            prompt: "What are tumor, deviated sternum, cold, and vent disease?",
            options: ["A growth, an irregular breastbone, a respiratory illness, and a venereal disease", "Four types of fur that differ in length, density, texture, and how they return", "Four show classes based on a rabbit's age, sex, weight, and registration status", "Four color groups"],
            correctIndex: 0,
            fact: "A tumor is an abnormal tissue growth. A deviated sternum is an irregular breastbone, often a lower-rib-cage lump or cone-shaped protrusion. A cold may include repeated sneezing and white nasal discharge. Vent disease affects both sexes and may cause scabby, reddened genitalia with pus. Each is a disqualification from competition.",
        },]

    const scenarioQuestions = [
        // Question 402
        {
            id: "scenario-returning-rabbit",
            topic: "Health & Biosecurity",
            studyTrack: "intermediate",
            source: "Practice scenario | Biosecurity guidance",
            prompt: "A rabbit returns from a show and begins sneezing two days later. What should happen before it rejoins the herd?",
            options: ["Return it to its usual cage and watch it closely for about two weeks", "Isolate it, use dedicated equipment, and contact a rabbit-savvy vet", "Give it treats to improve its appetite and move it closer to the herd"],
            correctIndex: 1,
            fact: "Returning rabbits should be quarantined, monitored, and handled with separate equipment to protect the herd.",
        },
        // Question 403
        {
            id: "scenario-registration-tattoo",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "Practice scenario | ARBA procedures",
            prompt: "At a registration appointment, the rabbit's left-ear tattoo does not match its paperwork. What is the correct next step?",
            options: ["Ask the registrar to use the paperwork and skip the tattoo check", "Pause the registration and resolve the identification discrepancy", "Tattoo a new number over the existing tattoo at the registration table"],
            correctIndex: 1,
            fact: "Permanent identification and paperwork must agree. Resolve discrepancies before proceeding with registration.",
        },
        // Question 404
        {
            id: "scenario-heat-stress",
            topic: "Husbandry",
            studyTrack: "junior",
            source: "Practice scenario | General husbandry guidance",
            prompt: "The rabbitry is 88°F (31°C), and a rabbit is breathing rapidly with warm ears. What is the best immediate action?",
            options: ["Move it somewhere cooler, add airflow, and wet the ears with tepid water", "Submerge it in ice water until its breathing slows back down to normal", "Leave it alone until evening, when the barn cools, to see whether it improves"],
            correctIndex: 0,
            fact: "Act promptly and cool gradually. Seek veterinary guidance if signs are severe or do not improve.",
        },
        // Question 405
        {
            id: "genetics-tyr-melanin",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Song et al., Scientific Reports (2017), doi:10.1038/s41598-017-01727-y",
            prompt: "In rabbit pigmentation research, what did reducing tyrosinase (TYR) activity affect?",
            options: ["Melanin and coat color", "Ear length and ear shape", "Litter size", "Nail color only"],
            correctIndex: 0,
            fact: "A rabbit study linked a TYR 3' UTR deletion to reduced melanin and a gray coat phenotype.",
        },
        // Question 406
        {
            id: "genetics-tyr-utr",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Song et al., Scientific Reports (2017), doi:10.1038/s41598-017-01727-y",
            prompt: "Which part of the rabbit TYR gene was deleted in a study that produced graying?",
            options: ["The 3' untranslated region", "The entire first chromosome", "Only the promoter", "A mitochondrial gene"],
            correctIndex: 0,
            fact: "The study used CRISPR/Cas9 to delete the 3' UTR of TYR and observed graying with reduced melanin.",
        },
        // Question 407
        {
            id: "genetics-asip-black-tan",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Letko et al., Animal Genetics (2020), doi:10.1111/age.12881",
            prompt: "Which gene was associated with the black-and-tan coat pattern in rabbits?",
            options: ["ASIP", "TYR only", "IGF1", "Myostatin"],
            correctIndex: 0,
            fact: "Animal Genetics reported an ASIP-region deletion strongly associated with the black-and-tan phenotype in rabbits.",
        },
        // Question 408
        {
            id: "genetics-asip-protein",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Letko et al., Animal Genetics (2020), doi:10.1111/age.12881",
            prompt: "What protein does the ASIP gene encode?",
            options: ["Agouti signaling protein", "A muscle-building protein", "An antibody", "A digestive enzyme"],
            correctIndex: 0,
            fact: "ASIP encodes agouti signaling protein, a regulator of pigmentation signaling.",
        },
        // Question 409
        {
            id: "genetics-black-tan-pattern",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Letko et al., Animal Genetics (2020), doi:10.1111/age.12881",
            prompt: "What coat pattern describes black-and-tan rabbits in the ASIP study?",
            options: ["Black dorsal areas with sharply bounded tan ventral areas", "One solid black color running evenly from the head to the tail", "White fur with red eyes", "Random white spots only"],
            correctIndex: 0,
            fact: "The study describes black-and-tan rabbits as having tan ventral surfaces sharply separated from black dorsal surfaces.",
        },
        // Question 410
        {
            id: "genetics-methylation",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Chen et al., Frontiers in Genetics (2021), doi:10.3389/fgene.2020.603528",
            prompt: "What molecular feature was associated with inherited coat-color dilution in Rex rabbit hair follicles?",
            options: ["DNA methylation differences", "A shortage of vitamin A in feed", "A change in cage size", "Different numbers of ears"],
            correctIndex: 0,
            fact: "A Frontiers in Genetics study found an association between coat-color dilution and DNA methylation differences in hair follicles.",
        },
        // Question 411
        {
            id: "genetics-wgbs",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Chen et al., Frontiers in Genetics (2021), doi:10.3389/fgene.2020.603528",
            prompt: "What did researchers use to compare DNA methylation across the Rex rabbit genome?",
            options: ["Whole-genome bisulfite sequencing", "Side-by-side eye-color comparison", "A pedigree alone", "A kitchen scale"],
            correctIndex: 0,
            fact: "The study used whole-genome bisulfite sequencing to compare methylation patterns in hair follicles.",
        },
        // Question 412
        {
            id: "genetics-gnai2-melanin",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Hu et al., Genes (2021), doi:10.3390/genes12081130",
            prompt: "What happened when GNAI2 was overexpressed in rabbit melanocytes?",
            options: ["Melanin content increased", "Melanin disappeared fully", "Ear growth stopped", "Gestation was shortened"],
            correctIndex: 0,
            fact: "In cultured rabbit melanocytes, GNAI2 overexpression increased melanin content and cell proliferation.",
        },
        // Question 413
        {
            id: "genetics-gnai2-expression",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Hu et al., Genes (2021), doi:10.3390/genes12081130",
            prompt: "Which rabbit skin color group had the highest GNAI2 levels in one study?",
            options: ["Black skin", "White skin", "All groups were identical", "The study did not measure expression"],
            correctIndex: 0,
            fact: "The study reported the highest GNAI2 levels in black skin and the lowest in white skin among the groups examined.",
        },
        // Question 414
        {
            id: "genetics-replication",
            topic: "Genetics",
            studyTrack: "senior",
            source: "Chen et al., Frontiers in Genetics (2021), doi:10.3389/fgene.2020.603528",
            prompt: "Why should breeders avoid treating one genetics study as the final word on a trait?",
            options: ["Results may need replication and traits can have multiple influences", "Genes never affect visible traits, so genetics studies have no value", "Only coat color matters", "Pedigrees replace research"],
            correctIndex: 0,
            fact: "The coat-dilution study notes its small sample size and the need for replication; responsible breeding decisions use multiple reliable sources.",
        },
        // Question 415
        {
            id: "registrar-owner-membership",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "Who must be a current ARBA member when a rabbit is registered?",
            options: ["The owner and any co-owners", "Only the rabbit's original breeder", "Only the person carrying the rabbit", "The judge who last placed the rabbit"],
            correctIndex: 0,
            fact: "The primary owner and every co-owner must show a current ARBA membership card or other proof of membership.",
        },
        // Question 416
        {
            id: "registrar-right-ear",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "Where does the registrar place a rabbit's registration mark?",
            options: ["In the right ear", "In the left ear", "On the inside of a hind leg", "Under the tail"],
            correctIndex: 0,
            fact: "The registration mark, an R inside a circle, is tattooed in the rabbit's right ear. The left ear holds the rabbit's own ID.",
        },
        // Question 417
        {
            id: "registrar-number-zeros",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "The application number is J0123K. If the full number is tattooed, what goes in the ear?",
            options: ["J123K", "J0123K", "0123", "JK"],
            correctIndex: 0,
            fact: "The full registration number keeps the first and last letters and drops any zeros in front of the numbers, so J0123K becomes J123K.",
        },
        // Question 418
        {
            id: "registrar-submit-deadline",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "How soon must the registrar send the application to the ARBA office?",
            options: ["Within 15 days", "Within 45 days", "Within 90 days", "By the end of the year"],
            correctIndex: 0,
            fact: "The registrar sends the application within 15 days of the date the rabbit was registered.",
        },
        // Question 419
        {
            id: "registrar-owner-signature",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "When should the owner sign the registration application?",
            options: ["After proofreading the finished application", "Before the registrar starts filling it out", "When the certificate arrives in the mail", "After the rabbit wins its first leg"],
            correctIndex: 0,
            fact: "The owner checks the whole finished application for mistakes or missing details, and only then signs it.",
        },
        // Question 420
        {
            id: "registrar-pedigree-breed",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "What breed must the ancestors on a registration pedigree be?",
            options: ["The same breed as the rabbit being registered", "Any breed with the same body type and fur", "Any breed, as long as each one was registered", "Any breed recognized by ARBA"],
            correctIndex: 0,
            fact: "Every rabbit listed on the pedigree must be the same breed as the rabbit being registered.",
        },
        // Question 421
        {
            id: "registrar-ancestors-registered",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "Does every rabbit on the pedigree have to be registered?",
            options: ["No, but each one needs complete information", "Yes, all three generations must be registered", "Only the sire and the dam must be registered", "Only the grandparents must be registered"],
            correctIndex: 0,
            fact: "Ancestors can be unregistered. Each one still needs its name, ear number, variety, and weight.",
        },
        // Question 422
        {
            id: "registrar-owner-name",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "How must a rabbit's owner be listed on a registration?",
            options: ["By each person's own name", "By the rabbitry name only", "By the family name only", "By a company name"],
            correctIndex: 0,
            fact: "Ownership is listed under individual names, not under a company, rabbitry, or family name.",
        },
        // Question 423
        {
            id: "registrar-adult-youth-owners",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "An adult and a youth own a rabbit together. Which shows can it enter?",
            options: ["Open shows only", "Youth shows only", "Both open and youth shows", "Neither kind of show"],
            correctIndex: 0,
            fact: "A rabbit owned by an adult and co-owned by a youth can only be shown in an open show.",
        },
        // Question 424
        {
            id: "registrar-weighing",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "Why does the registrar weigh a rabbit before registering it?",
            options: ["To confirm it meets the senior weight for its breed", "To decide how much the registration will cost", "To choose which show class it enters next", "To compare it with its sire and dam"],
            correctIndex: 0,
            fact: "A rabbit must meet all senior requirements for its breed, including weight, to be registered.",
        },
        // Question 425
        {
            id: "registrar-import-ancestor",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "A pedigree lists one ancestor only as \"import.\" What does the registrar need?",
            options: ["Its name, ear number, variety, and weight", "Its shipping papers and a health certificate", "A photo of the rabbit in its home country", "Nothing more, because imports are exempt"],
            correctIndex: 0,
            fact: "The word \"import\" alone is not enough. Imported ancestors need the same details as every other rabbit on the pedigree.",
        },
        // Question 426
        {
            id: "registrar-certificate-office",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: How to Register a Rabbit or Cavy",
            prompt: "Who issues the registration certificate after the application is processed?",
            options: ["The ARBA office", "The show secretary", "The rabbit's breeder", "The state 4-H office"],
            correctIndex: 0,
            fact: "The registrar assigns the number and sends in the application. The ARBA office processes it and issues the certificate.",
        },
        // Question 427
        {
            id: "grand-champion-judges",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: Grand Champions",
            prompt: "Grand Champion legs must come from at least how many different judges?",
            options: ["Two", "One", "Four", "Five"],
            correctIndex: 0,
            fact: "The three legs must be earned under at least two different judges.",
        },
        // Question 428
        {
            id: "grand-champion-shows",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: Grand Champions",
            prompt: "A Grand Champion's three legs must come from how many different shows?",
            options: ["Three", "One", "Two", "Five"],
            correctIndex: 0,
            fact: "Each of the three legs must come from a different show. ARBA checks the sanction numbers.",
        },
        // Question 429
        {
            id: "grand-champion-older-leg",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: Grand Champions",
            prompt: "Which leg must be included in a Grand Champion request?",
            options: ["One won as an intermediate or senior", "One won as a junior under three months", "One won at a national convention", "One won at a youth show"],
            correctIndex: 0,
            fact: "At least one leg must be an intermediate (6/8) or senior win.",
        },
        // Question 430
        {
            id: "grand-champion-past-owner",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: Grand Champions",
            prompt: "Can legs won under a past owner count toward Grand Champion?",
            options: ["Yes, once the rabbit is registered or transferred to you", "No, only legs you won yourself can ever be counted", "Only if the past owner was the rabbit's breeder", "Only if all three legs came from one owner"],
            correctIndex: 0,
            fact: "Legs won by a past owner count once the rabbit is registered or transferred to the new owner.",
        },
        // Question 431
        {
            id: "grand-champion-not-transferable",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: Grand Champions",
            prompt: "You buy a Grand Champion. Can the certificate be reissued in your name?",
            options: ["No, the win stays with the owner who earned it", "Yes, for the cost of a new registration", "Yes, after it wins one more leg for you", "Yes, if the breeder signs a letter"],
            correctIndex: 0,
            fact: "A Grand Champion win cannot be transferred, and a rabbit can only receive one.",
        },
        // Question 432
        {
            id: "grand-champion-original-leg",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA guide: Grand Champions",
            prompt: "A printed leg has no barcode. What should you send ARBA?",
            options: ["The original leg", "A clear photocopy", "A photo by email", "The show catalog"],
            correctIndex: 0,
            fact: "Printed legs without a barcode must be the originals. Copies of emailed legs with a barcode are accepted.",
        },
        // Question 433
        {
            id: "show-leg-minimums",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "What is the fewest animals and exhibitors needed to earn a leg?",
            options: ["5 animals shown by 3 exhibitors", "3 animals shown by 1 exhibitor", "10 animals shown by 5 exhibitors", "8 animals shown by 2 exhibitors"],
            correctIndex: 0,
            fact: "A Grand Champion leg needs at least five animals shown by at least three exhibitors.",
        },
        // Question 434
        {
            id: "show-tattoo-characters",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "What may a rabbit's ear tattoo contain?",
            options: ["Numbers 0–9 and letters A–Z", "Numbers only, with no letters", "Any symbol the owner likes", "The rabbitry's logo"],
            correctIndex: 0,
            fact: "ARBA show rules allow only the numbers 0–9 and the letters A–Z.",
        },
        // Question 435
        {
            id: "show-ear-number-mismatch",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "A rabbit's ear number does not match its entry form. What happens?",
            options: ["It is removed and the class count goes down by one", "It is placed last and the class count stays the same", "It is judged as usual and corrected after the show", "It is moved into the next higher class"],
            correctIndex: 0,
            fact: "The rabbit is removed from the class, and the number in the class is reduced.",
        },
        // Question 436
        {
            id: "show-leg-band",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "A rabbit wears a leg band but has no ear tattoo. What does the judge do?",
            options: ["Disqualifies it from the class", "Reads the leg band instead", "Places it below tattooed rabbits", "Asks the owner to write on the ear"],
            correctIndex: 0,
            fact: "A leg band does not replace a tattoo. A rabbit also needs a readable tattoo in its left ear.",
        },
        // Question 437
        {
            id: "show-injury-statement",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "A rabbit is injured at a show and would now be disqualified. What can a signed statement from the show allow?",
            options: ["Registration within six months", "Showing for the rest of the year", "A free Grand Champion leg", "A refund of all its past entry fees"],
            correctIndex: 0,
            fact: "The statement lets the rabbit be registered within six months if it passes everything except that injury. It cannot be shown.",
        },
        // Question 438
        {
            id: "show-family-judge",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "Can you show a rabbit under a judge who is your aunt?",
            options: ["No, she is immediate family", "Yes, if the class is large", "Yes, if she does not know", "Only in the fur class"],
            correctIndex: 0,
            fact: "ARBA counts aunts, uncles, cousins, grandparents, and anyone living with the judge as immediate family.",
        },
        // Question 439
        {
            id: "show-display-points",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "A rabbit takes second in a class of 10. How many display points does it earn?",
            options: ["40", "60", "20", "10"],
            correctIndex: 0,
            fact: "Second place counts as 4. Multiply that by the 10 animals judged to get 40 points.",
        },
        // Question 440
        {
            id: "show-report-deadline",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "How soon after a show must exhibitors receive their show report?",
            options: ["Within 30 days", "Within 90 days", "Within 6 months", "By the next show"],
            correctIndex: 0,
            fact: "The show secretary must send each exhibitor an official report within 30 days after the show closes.",
        },
        // Question 441
        {
            id: "show-pre-junior-awards",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "Can a pre-junior rabbit compete for Best of Breed?",
            options: ["No, pre-junior classes are for exhibition", "Yes, if it wins its class", "Yes, if it is heavy enough", "Only at a youth show"],
            correctIndex: 0,
            fact: "Pre-junior classes are for exhibition. A pre-junior cannot be considered for Best of Variety, Group, or Breed.",
        },
        // Question 442
        {
            id: "show-distance",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Official Show Rules, effective 12/10/2025",
            prompt: "How far apart must most ARBA shows on the same date be?",
            options: ["At least 100 miles", "At least 10 miles", "At least 25 miles", "At least 500 miles"],
            correctIndex: 0,
            fact: "Sanctioned shows on the same date must be at least 100 miles apart, with exceptions such as fairs and national breed shows.",
        },
        // Question 443
        {
            id: "license-membership",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Judge and Registrar Licensing Policy, 2025",
            prompt: "How long must you be an ARBA member before applying to be a registrar?",
            options: ["Three years in a row", "Six months in a row", "Ten years in a row", "No membership is needed"],
            correctIndex: 0,
            fact: "Applicants must have been continuous ARBA members for at least three years.",
        },
        // Question 444
        {
            id: "license-passing-score",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Judge and Registrar Licensing Policy, 2025",
            prompt: "What score must a registrar applicant earn on the oral and written exams?",
            options: ["At least 70% on both", "At least 50% on both", "At least 95% on both", "A perfect score on one"],
            correctIndex: 0,
            fact: "A registrar applicant needs at least 70 percent on both the oral and the written exam.",
        },
        // Question 445
        {
            id: "license-endorsements",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Judge and Registrar Licensing Policy, 2025",
            prompt: "A registrar applicant works under judges at three shows. How many of those judges must endorse them?",
            options: ["At least two", "None of them", "At least five", "Only the first one"],
            correctIndex: 0,
            fact: "The applicant works at three shows and needs the endorsement of at least two of those judges, plus the show registrar they worked with.",
        },
        // Question 446
        {
            id: "license-judge-experience",
            topic: "ARBA Procedures",
            studyTrack: "registrar",
            source: "ARBA Judge and Registrar Licensing Policy, 2025",
            prompt: "What license must someone hold before applying to be an ARBA judge?",
            options: ["A registrar's license for two years", "A driver's license for five years", "A breeder's license for one year", "A veterinary license"],
            correctIndex: 0,
            fact: "Judge applicants must have held a registrar's license for at least two years just before applying.",
        },
        // Question 447
        {
            id: "judging-partial-toenail",
            topic: "Breeds & Judging",
            studyTrack: "registrar",
            source: "ARBA general disqualification rules (2017 copy)",
            prompt: "Part of a toenail is missing, but its color can still be seen. How is it judged?",
            options: ["It is acceptable", "It is disqualified", "It is moved to another class", "It must be trimmed again"],
            correctIndex: 0,
            fact: "A partly missing toenail is acceptable if its color can still be determined. A nail too short to show its color is a disqualification.",
        },
        // Question 448
        {
            id: "judging-white-toenail",
            topic: "Breeds & Judging",
            studyTrack: "registrar",
            source: "ARBA general disqualification rules (2017 copy)",
            prompt: "Which toenail disqualifies a solid black rabbit?",
            options: ["A white toenail", "A dark toenail", "A freshly trimmed toenail", "A slightly curved toenail"],
            correctIndex: 0,
            fact: "White toenails disqualify rabbits in all colored breeds and varieties.",
        },
        // Question 449
        {
            id: "judging-meat-pen-weight",
            topic: "Breeds & Judging",
            studyTrack: "registrar",
            source: "ARBA general disqualification rules (2017 copy)",
            prompt: "One rabbit in a meat pen is overweight. What happens to the pen?",
            options: ["The whole pen is disqualified", "Only that rabbit is removed", "The pen drops one placing", "The owner may swap the rabbit"],
            correctIndex: 0,
            fact: "All three rabbits must qualify. If one is overweight, underweight, or disqualified, the whole pen is disqualified.",
        },
        // Question 450
        {
            id: "judging-senior-buck",
            topic: "Breeds & Judging",
            studyTrack: "registrar",
            source: "ARBA general disqualification rules (2017 copy)",
            prompt: "What must a senior buck show at the time of judging?",
            options: ["Two normally descended testicles", "At least one descended testicle", "A dewlap that matches his body", "A tattoo in each ear"],
            correctIndex: 0,
            fact: "Intermediate and senior bucks must show two normally descended testicles. Juniors must show both or neither.",
        },
    ]

    // How many questions of each level and topic are free, taken from the top of the list. Totals 50.
    const freeQuestionPlan = {
        cloverbud: { "Husbandry": 17, "Health & Biosecurity": 3 },
        junior: { "Husbandry": 8, "Health & Biosecurity": 3, "Genetics": 1, "ARBA Procedures": 2, "Breeds & Judging": 4 },
        intermediate: { "Health & Biosecurity": 1, "Genetics": 2, "ARBA Procedures": 2, "Breeds & Judging": 3 },
        senior: { "Health & Biosecurity": 1, "Genetics": 2, "Breeds & Judging": 1 },
    };

    function selectFreeQuestions(questions) {
        return Object.entries(freeQuestionPlan).flatMap(([track, topics]) =>
            Object.entries(topics).flatMap(([topic, count]) =>
                questions.filter((question) => question.studyTrack === track && question.topic === topic).slice(0, count)));
    }

    return { QUESTIONS_PER_GAME, allQuestions, scenarioQuestions, freeQuestionPlan, selectFreeQuestions };
})();
