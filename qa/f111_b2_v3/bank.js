// B2 V3 QA draft: original prompts only; no keys, no live storage.
window.F111_B2_V3_DRAFT=[
  {
    "id": "IC5_B2_WQ01",
    "number": 1,
    "lesson": 4,
    "units": [
      1,
      2
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening",
        "help": "Lucy, Michael, and Sylvie are talking. Listen and check the correct answers.",
        "rows": [
          {
            "text": "Sylvie is",
            "options": [
              "Michael’s friend.",
              "Lucy’s friend.",
              "Michael’s classmate."
            ],
            "legacyFields": [
              "A1"
            ],
            "previewId": "A_1"
          },
          {
            "text": "Sylvie’s last name is",
            "options": [
              "Marso.",
              "Marceau.",
              "Marcoe."
            ],
            "legacyFields": [
              "A2"
            ],
            "previewId": "A_2"
          },
          {
            "text": "Sylvie is from",
            "options": [
              "Vancouver.",
              "Montreal.",
              "Toronto."
            ],
            "legacyFields": [
              "A3"
            ],
            "previewId": "A_3"
          },
          {
            "text": "They are all",
            "options": [
              "in the cafeteria.",
              "in the same school.",
              "in the same chemistry class."
            ],
            "legacyFields": [
              "A4"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A1",
          "A2",
          "A3",
          "A4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Verb be",
        "help": "Complete the conversations. Use the correct form of be.",
        "rows": [
          {
            "text": "A: Where ~ you from, Riko?\nB: I’m from Tokyo. How about you?",
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "A: ~ Jacob in your class this semester?\nB: Yes. We’re in the same English class.",
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          },
          {
            "text": "A: What ~ your math class like?\nB: It’s really interesting, and the teacher’s great!",
            "legacyFields": [
              "B3"
            ],
            "previewId": "B_3"
          },
          {
            "text": "A: ~ Emma and Betty from Canada?\nB: No, they’re from England.",
            "legacyFields": [
              "B4"
            ],
            "previewId": "B_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "B1",
          "B2",
          "B3",
          "B4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Pronouns",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "A: Nice to meet you, Diego. What’s ~ last name again?\nB: ~ last name is Garcia. It’s nice to meet you, too.",
            "slots": [
              "his|their|your",
              "Her|My|Its"
            ],
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "A: This is my new friend, Elizabeth. Everyone calls ~ Beth.\nB: Hi, Beth. We’re the Johnsons. ~ first names are George and Julie.",
            "slots": [
              "me|them|her",
              "Your|His|Our"
            ],
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          }
        ],
        "points": 4,
        "legacyFields": [
          "C1",
          "C2"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Simple present",
        "help": "Complete the conversations. Use the simple present.",
        "rows": [
          {
            "text": "A: Where ~ you work?\nB: I work in a garage. I’m a mechanic.",
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "A: What ~ he do, exactly?\nB: He’s a reporter for The Boston Globe.",
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "A: Where does she ~ to school?\nB: She goes to the University of Chicago.",
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "D1",
          "D2",
          "D3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Jobs",
        "help": "Write the correct job in each set of sentences.",
        "rows": [
          {
            "text": "Carmen is a salesperson. She works for an airline. She serves drinks to passengers.\n~",
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "I work for World Travel. I’m a receptionist. I take people on tours.\n~",
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          },
          {
            "text": "Sam and Jerry are in the entertainment business. They play music. They are servers.\n~",
            "legacyFields": [
              "E3"
            ],
            "previewId": "E_3"
          }
        ],
        "example": "He’s a chef. He works for a construction company. He builds houses. → carpenter",
        "points": 3,
        "legacyFields": [
          "E1",
          "E2",
          "E3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "Time expressions",
        "help": "Complete the sentences with at, in, late, on, or until. Two words will not be used.",
        "rows": [
          {
            "text": "I sleep ~ 10:00 on weekdays.",
            "legacyFields": [
              "F1"
            ],
            "previewId": "F_1"
          },
          {
            "text": "John gets home ~ at night on weekends.",
            "legacyFields": [
              "F2"
            ],
            "previewId": "F_2"
          },
          {
            "text": "They have lunch ~ Saturdays around 1:00 P.M.",
            "legacyFields": [
              "F3"
            ],
            "previewId": "F_3"
          }
        ],
        "wordBank": [
          "at",
          "in",
          "late",
          "on",
          "until"
        ],
        "points": 3,
        "legacyFields": [
          "F1",
          "F2",
          "F3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "G",
        "title": "Reading · Email",
        "help": "Read the email. Then check the correct answers.",
        "rows": [
          {
            "text": "Ricardo is David’s",
            "options": [
              "classmate.",
              "new friend.",
              "best friend."
            ],
            "legacyFields": [
              "G1"
            ],
            "previewId": "G_1"
          },
          {
            "text": "David is a",
            "options": [
              "part-time teacher.",
              "full-time student.",
              "part-time chef."
            ],
            "legacyFields": [
              "G2"
            ],
            "previewId": "G_2"
          },
          {
            "text": "Michael",
            "options": [
              "works in the library.",
              "is Ricardo’s friend.",
              "is David’s friend."
            ],
            "legacyFields": [
              "G3"
            ],
            "previewId": "G_3"
          },
          {
            "text": "On Tuesdays and Thursdays, David",
            "options": [
              "works out at the gym.",
              "works with Michael.",
              "doesn’t study at the library."
            ],
            "legacyFields": [
              "G4"
            ],
            "previewId": "G_4"
          }
        ],
        "reading": "Hi Ricardo!\nIn your email, you asked me, “What do you do every day?”\nWell, I’m a student at the University of Denver. I really like my classes. I study tourism and\nSpanish. I go to school around 8:00 in the morning on weekdays. Around noon, I have lunch\nwith some classmates. On Mondays and Fridays, I work out at the gym before my classes. And\nin the late afternoon, on Tuesdays and Thursdays, my friend Michael and I have part-time jobs.\nWe work in the school cafeteria as servers. I also study in the library every weeknight until about\nmidnight. I’m a full-time student, and I don’t have time to watch TV.\nWhat do you do? Send me another email, please!\nWrite soon,\nDavid",
        "points": 4,
        "legacyFields": [
          "G1",
          "G2",
          "G3",
          "G4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ02",
    "number": 2,
    "lesson": 8,
    "units": [
      3,
      4
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening",
        "help": "Ann and Ben are talking in a clothing store. Listen and check the correct answers.",
        "rows": [
          {
            "text": "Ben prefers the",
            "options": [
              "green sweaters.",
              "red sweaters.",
              "blue sweaters."
            ],
            "legacyFields": [
              "A1"
            ],
            "previewId": "A_1"
          },
          {
            "text": "The blue sweaters are",
            "options": [
              "$25.",
              "$29.",
              "$41."
            ],
            "legacyFields": [
              "A2"
            ],
            "previewId": "A_2"
          },
          {
            "text": "The green sweaters are made of",
            "options": [
              "wool.",
              "silk.",
              "cotton."
            ],
            "legacyFields": [
              "A3"
            ],
            "previewId": "A_3"
          },
          {
            "text": "Ben’s size is",
            "options": [
              "large.",
              "medium.",
              "small."
            ],
            "legacyFields": [
              "A4"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A1",
          "A2",
          "A3",
          "A4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Materials",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "I really like those ~ socks.",
            "options": [
              "cotton",
              "plastic",
              "leather"
            ],
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "Your ~ tie is beautiful.",
            "options": [
              "plastic",
              "silk",
              "rubber"
            ],
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          },
          {
            "text": "This ~ necklace is perfect for me. But it’s $3,000!",
            "options": [
              "gold",
              "cotton",
              "wool"
            ],
            "legacyFields": [
              "B3"
            ],
            "previewId": "B_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "B1",
          "B2",
          "B3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Demonstratives",
        "help": "Complete the sentences with this, that, these, or those.",
        "rows": [
          {
            "text": "How much is ~ watch? I can’t find a price tag.",
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "Look at ~ black jeans over there! Aren’t they stylish?",
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "I like ~ gold earrings. They look great on me!",
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          },
          {
            "text": "Excuse me. I like ~ scarf. Can I see it, please?",
            "legacyFields": [
              "C4"
            ],
            "previewId": "C_4"
          }
        ],
        "wordBank": [
          "this",
          "that",
          "these",
          "those"
        ],
        "points": 4,
        "legacyFields": [
          "C1",
          "C2",
          "C3",
          "C4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Comparatives",
        "help": "Complete each sentence with the correct form of the adjective. Add than if necessary.",
        "rows": [
          {
            "text": "Are these boots ~ the ones over there? (large)",
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "Silk is ~ cotton. (expensive)",
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "Which dress is ~, the red one or the green one? (pretty)",
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          },
          {
            "text": "Leather jackets are usually ~ wool ones. (good)",
            "legacyFields": [
              "D4"
            ],
            "previewId": "D_4"
          }
        ],
        "example": "That purple T-shirt is nicer than the pink one. (nice)",
        "points": 4,
        "legacyFields": [
          "D1",
          "D2",
          "D3",
          "D4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Object pronouns",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "Tom Hanks is my favorite actor. I like ~ a lot.",
            "options": [
              "him",
              "it",
              "you"
            ],
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "Music videos are boring. Do you like ~?",
            "options": [
              "her",
              "them",
              "us"
            ],
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          },
          {
            "text": "My favorite TV show is Doctor Who. What do you think of ~?",
            "options": [
              "her",
              "it",
              "me"
            ],
            "legacyFields": [
              "E3"
            ],
            "previewId": "E_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "E1",
          "E2",
          "E3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "Questions",
        "help": "Complete the sentences with do, does, what, or would.",
        "rows": [
          {
            "text": "A: ~ you like to see a movie tonight?\nB: Sure. What time does it start?",
            "legacyFields": [
              "F1"
            ],
            "previewId": "F_1"
          },
          {
            "text": "A: ~ you like horror movies?\nB: No, not really.",
            "legacyFields": [
              "F2"
            ],
            "previewId": "F_2"
          },
          {
            "text": "A: What kinds of music ~ Ricardo like?\nB: Rock and classical, I think.",
            "legacyFields": [
              "F3"
            ],
            "previewId": "F_3"
          },
          {
            "text": "A: ~ does Dana play?\nB: She plays the piano.",
            "legacyFields": [
              "F4"
            ],
            "previewId": "F_4"
          }
        ],
        "wordBank": [
          "do",
          "does",
          "what",
          "would"
        ],
        "points": 4,
        "legacyFields": [
          "F1",
          "F2",
          "F3",
          "F4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "G",
        "title": "Reading · Audrey Tautou",
        "help": "Read the article. Then check the correct answers.",
        "rows": [
          {
            "text": "In high school, Audrey Tautou acts",
            "options": [
              "in plays.",
              "on television.",
              "in movies."
            ],
            "legacyFields": [
              "G1"
            ],
            "previewId": "G_1"
          },
          {
            "text": "Many Americans like the movie",
            "options": [
              "Voyous Voyelle.",
              "Amélie.",
              "The Spanish Apartment."
            ],
            "legacyFields": [
              "G2"
            ],
            "previewId": "G_2"
          },
          {
            "text": "In Coco Before Chanel, Audrey speaks",
            "options": [
              "English.",
              "French.",
              "Spanish."
            ],
            "legacyFields": [
              "G3"
            ],
            "previewId": "G_3"
          }
        ],
        "reading": "Audrey Tautou is a French actress. She has\nfans around the world. Here are some\ninteresting things about Audrey’s life\nand career.\n1978\nAudrey is born in Beaumont, France.\n1980s and 1990s\nAudrey acts in plays (especially comedies)\nin high school. After that she goes to acting\nschool. She wins two different acting awards –\none in 1998 and one in 1999.\n2000–2002\nAudrey acts in many movies, including Voyous\nVoyelle (2000). Then she plays a young woman\ncalled Amélie in a movie of the same name.\nAmélie (2001) is in French, but the movie is a\nbig international hit. Audrey becomes popular\nin many countries, including the United States.\n2003–present\nAudrey acts in many movies, including\nThe Spanish Apartment, and He Loves Me,\nHe Loves Me Not. She also acts in Dirty Pretty\nThings. This is the first time she speaks English\nin a movie. After this movie, she speaks\nEnglish in other movies, such as Coco Before\nChanel (2009). In this movie, she plays Coco\nChanel, a famous French clothing designer.",
        "points": 3,
        "legacyFields": [
          "G1",
          "G2",
          "G3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ03",
    "number": 3,
    "lesson": 13,
    "units": [
      5,
      6
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening",
        "help": "Listen to the conversations. Check the correct answers.",
        "rows": [
          {
            "text": "Catherine has _____ brothers and sisters.",
            "options": [
              "four",
              "seven",
              "ten"
            ],
            "legacyFields": [
              "A1"
            ],
            "previewId": "A_1"
          },
          {
            "text": "Right now, Mark is living",
            "options": [
              "with his parents.",
              "with a friend.",
              "with his wife."
            ],
            "legacyFields": [
              "A2"
            ],
            "previewId": "A_2"
          },
          {
            "text": "Sharon usually goes to the gym",
            "options": [
              "on Thursdays.",
              "twice a week.",
              "three times a week."
            ],
            "legacyFields": [
              "A3"
            ],
            "previewId": "A_3"
          },
          {
            "text": "The man’s younger brother and sister",
            "options": [
              "are in school.",
              "have children.",
              "are working abroad."
            ],
            "legacyFields": [
              "A4"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A1",
          "A2",
          "A3",
          "A4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Present continuous",
        "help": "Complete the conversations. Use the present continuous of the verbs.",
        "rows": [
          {
            "text": "A: How is your sister? ~ (study) these days?\nB: No, she isn’t. She ~ (work) as a salesperson at a department store.",
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "A: Is that Martin over there? Who ~ (wait) for?\nB: His parents. They ~ (meet) him for dinner.",
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          }
        ],
        "example": "A: You look nice, Anna. Are you going (go) somewhere special?\nB: Yes, I am. I’m on my way to a new restaurant downtown.",
        "points": 4,
        "legacyFields": [
          "B1",
          "B2"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Quantifiers",
        "help": "Rewrite each sentence using most, some, few, or no one.",
        "rows": [
          {
            "text": "About 80 percent of American mothers work.\n~",
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "A very small percent of Japanese families have more than three children.\n~",
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "In Britain, about 25 percent of young adult men live at home with their parents.\n~",
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          }
        ],
        "example": "In the United States, zero percent of the people can vote before age 18.\nIn the United States, no one can vote before age 18.",
        "points": 3,
        "legacyFields": [
          "C1",
          "C2",
          "C3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Sports",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "Jared does ~ every morning before breakfast.",
            "options": [
              "yoga",
              "football",
              "jogging"
            ],
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "How often do you ~ swimming in the summer?",
            "options": [
              "go",
              "do",
              "play"
            ],
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "I sometimes play ~ with my friends.",
            "options": [
              "karate",
              "aerobics",
              "baseball"
            ],
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "D1",
          "D2",
          "D3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Word order",
        "help": "Put the words in the correct order to make statements or questions.",
        "rows": [
          {
            "text": "(dinner / often / TV / I / watch / after)\n~ .",
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "(in / you / coffee / the / do / drink / ever / evening)\n~ ?",
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          },
          {
            "text": "(very / doesn’t / Jeff / much / exercise)\n~ .",
            "legacyFields": [
              "E3"
            ],
            "previewId": "E_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "E1",
          "E2",
          "E3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "Questions with How",
        "help": "Complete the conversations with good, long, often, or well.",
        "rows": [
          {
            "text": "A: How ~ do you work out?\nB: Every day. I’m a real fitness freak.",
            "legacyFields": [
              "F1"
            ],
            "previewId": "F_1"
          },
          {
            "text": "A: How ~ do you play tennis?\nB: About average. But I’m getting better and better!",
            "legacyFields": [
              "F2"
            ],
            "previewId": "F_2"
          },
          {
            "text": "A: How ~ do you spend at the gym?\nB: Just thirty minutes a day. Who has more time than that?",
            "legacyFields": [
              "F3"
            ],
            "previewId": "F_3"
          },
          {
            "text": "A: How ~ are you at soccer?\nB: OK, I guess. It’s not really my favorite sport.",
            "legacyFields": [
              "F4"
            ],
            "previewId": "F_4"
          }
        ],
        "wordBank": [
          "good",
          "long",
          "often",
          "well"
        ],
        "points": 4,
        "legacyFields": [
          "F1",
          "F2",
          "F3",
          "F4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "G",
        "title": "Reading · Hilda’s letter",
        "help": "Read Hilda’s letter. Then check four true statements.",
        "rows": [
          {
            "text": "Choose four statements.",
            "options": [
              "She walks down Guadalupe Street every day after class.",
              "She meets her friends for coffee in the evening.",
              "She never listens to live music.",
              "She enjoys going to San Antonio on weekends.",
              "She doesn’t like walking.",
              "She usually has lunch by the river in San Antonio.",
              "She plays tennis with friends every Sunday.",
              "She likes to watch football and basketball on TV."
            ],
            "max": 4,
            "legacyFields": [
              "G"
            ],
            "previewId": "G_1"
          }
        ],
        "reading": "Dear Paul,\nAustin is a great city. I really like it here! There’s always a lot to do. Every day after class, I walk down\nGuadalupe Street. I always like to go to my favorite coffee shop in the afternoon and meet my friends there\nfor coffee. In the evening, there is always something interesting to do in town or near the university.\nFor example, I sometimes see a foreign movie, and I often listen to live music.\nOn Saturday, my friends and I sometimes take the bus to San Antonio for the day. I love the shops and\nrestaurants there. It’s a great city for walking. We almost always walk along the River Walk and have lunch at\na restaurant by the river. After lunch, we always go shopping.\nOn Sunday, I sometimes like to play tennis with friends, or we watch sports on TV, like a football game or a\nbasketball game. I think football is very exciting!\nWell, that’s all for now. Hope to hear from you soon\nTake care,\nHilda",
        "points": 4,
        "legacyFields": [
          "G"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ04",
    "number": 4,
    "lesson": 16,
    "units": [
      7,
      8
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening · Vacations",
        "help": "Vicky and Paolo are talking about their vacations. Listen and check the correct answers. Select one country and two weather options for each person.",
        "rows": [
          {
            "text": "Vicky · Country visited",
            "options": [
              "Costa Rica",
              "China",
              "India"
            ],
            "legacyFields": [
              "A"
            ],
            "previewId": "A_1"
          },
          {
            "text": "Vicky · Weather",
            "options": [
              "windy",
              "sunny",
              "warm",
              "cool"
            ],
            "max": 2,
            "legacyFields": [
              "A"
            ],
            "previewId": "A_2"
          },
          {
            "text": "Paolo · Country visited",
            "options": [
              "Australia",
              "Chile",
              "Canada"
            ],
            "legacyFields": [
              "A"
            ],
            "previewId": "A_3"
          },
          {
            "text": "Paolo · Weather",
            "options": [
              "windy",
              "sunny",
              "warm",
              "cool"
            ],
            "max": 2,
            "legacyFields": [
              "A"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Past tense conversation",
        "help": "Complete the conversation. Use the correct form of verbs.",
        "rows": [
          {
            "text": "A: Did you stay (stay) home last night?\nB: No, I didn’t.\nA: What ~ you ~ (do)?\nB: I ~ (go) dancing at the new club on Eighth Street.\nSuzie and Mike ~ (be) there, too.\nA: Oh, really?\nB: Yes, we ~ (have) a great time! But where ~ (be) you?\nA: Well, I ~ (be) in the laundromat all evening.\nB: How boring!\nA: Actually, it wasn’t boring. I ~ (meet) my girlfriend there.\nWe ~ (spend) the evening laughing and talking.",
            "legacyFields": [
              "B"
            ],
            "previewId": "B_1"
          }
        ],
        "example": "The first question is completed in the original.",
        "points": 8,
        "legacyFields": [
          "B"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Places",
        "help": "Write the correct place in each set of sentences.",
        "rows": [
          {
            "text": "All my clothes were dirty. I wanted to wash them, so I went to the library.\n~",
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "I went to the post office. I was very hungry. I needed to buy food.\n~",
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "I went to the drugstore. I want to go to a party. I need a new T-shirt and jeans.\n~",
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          },
          {
            "text": "I don’t have a computer. I wanted to read the news, so I went to the grocery store.\n~",
            "legacyFields": [
              "C4"
            ],
            "previewId": "C_4"
          }
        ],
        "example": "My hair was pretty long. I needed a haircut, so I went to the theater. → hair salon",
        "points": 4,
        "legacyFields": [
          "C1",
          "C2",
          "C3",
          "C4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Quantifiers",
        "help": "Circle the correct word or phrase.",
        "rows": [
          {
            "text": "A: Excuse me. Is there a bank near here?\nB: Yes, there is. There’s ~ around the corner.",
            "options": [
              "any",
              "one",
              "some"
            ],
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "A: Are there ~ drugstores in this neighborhood?\nB: Well, there are ~.",
            "slots": [
              "few|many|much",
              "a few|a little|not much"
            ],
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "A: Is there ~ public transportation near here?\nB: No, there isn’t ~ public transportation in this town.",
            "slots": [
              "many|much|one",
              "any|one|none"
            ],
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          }
        ],
        "points": 5,
        "legacyFields": [
          "D1",
          "D2",
          "D3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Reading · Gina’s email",
        "help": "Read Gina’s email. Then check four things you can do at places in her neighborhood.",
        "rows": [
          {
            "text": "Choose four activities.",
            "options": [
              "borrow books",
              "eat different kinds of food",
              "go jogging",
              "get a haircut",
              "go dancing",
              "buy electronics",
              "make travel arrangements",
              "see movies",
              "send emails",
              "wash and dry clothes"
            ],
            "max": 4,
            "legacyFields": [
              "E"
            ],
            "previewId": "E_1"
          }
        ],
        "reading": "Hi Brittany!\nGuess what! I moved into my apartment yesterday. I really like my new roommates. I also like\nthe neighborhood. There are a lot of different restaurants here. Last night, I ate at a Mexican\nrestaurant just around the corner. The food was delicious. I want to try a new Japanese\nrestaurant near here soon. For breakfast this morning, I came to this great coffee shop across\nfrom my apartment. Actually, it has Wi-Fi, so I’m emailing you from here now.\nIt’s a really convenient neighborhood. There’s a grocery store on our street, and there are\nsome interesting stores, too. One store sells the newest computers and cell phones. I might\nget a computer there, and then I can email you from home! My roommates told me there’s a\ngreat park just two blocks away. I want to start jogging every weekend.\nCome and visit soon!\nGina",
        "points": 4,
        "legacyFields": [
          "E"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ05",
    "number": 5,
    "lesson": 21,
    "units": [
      9,
      10
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening",
        "help": "Listen to the conversations. Check the correct information.",
        "rows": [
          {
            "text": "1",
            "options": [
              "Emily is short and in her thirties.",
              "Emily is medium height and in her twenties.",
              "Emily is fairly short and about twenty-five."
            ],
            "legacyFields": [
              "A1"
            ],
            "previewId": "A_1"
          },
          {
            "text": "2",
            "options": [
              "Steve has blue eyes and black hair.",
              "Steve is really tall and has curly blond hair.",
              "Steve is 29 years old and handsome."
            ],
            "legacyFields": [
              "A2"
            ],
            "previewId": "A_2"
          },
          {
            "text": "3",
            "options": [
              "The thief was short and elderly and had a white beard.",
              "The thief had on new pants and a black T-shirt.",
              "The thief had a brown beard and was pretty tall."
            ],
            "legacyFields": [
              "A3"
            ],
            "previewId": "A_3"
          },
          {
            "text": "4",
            "options": [
              "Joe and Penny are sitting on the couch and talking to Tom.",
              "Joe and Penny are both wearing jeans and red sweaters.",
              "Joe and Penny are the good-looking couple sitting on the couch."
            ],
            "legacyFields": [
              "A4"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A1",
          "A2",
          "A3",
          "A4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Physical descriptions",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "My brother is ~ his twenties and goes to college in California.",
            "options": [
              "in",
              "about",
              "at"
            ],
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "Jackie ~ long curly red hair and green eyes.",
            "options": [
              "does",
              "has",
              "is"
            ],
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          },
          {
            "text": "Jun’s uncle ~ 6 feet tall and has a light brown beard and a mustache.",
            "options": [
              "is",
              "has",
              "are"
            ],
            "legacyFields": [
              "B3"
            ],
            "previewId": "B_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "B1",
          "B2",
          "B3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Word order",
        "help": "Put the words in the correct order to make statements or questions.",
        "rows": [
          {
            "text": "(is / beautiful / thirties / Kristi / her / really / and in)\n~ .",
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "(wear / mustache / and have / Sam / a / does / glasses)\n~ ?",
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "(red / Cindy / height / long / has / and is / medium / hair)\n~ .",
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          },
          {
            "text": "(on / person / the / couch / who’s / sitting / the)\n~ ?",
            "legacyFields": [
              "C4"
            ],
            "previewId": "C_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "C1",
          "C2",
          "C3",
          "C4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Present perfect vocabulary",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "Has Martin ever ~ octopus?",
            "options": [
              "eaten",
              "ridden",
              "lost"
            ],
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "How many times have you lost your ~?",
            "options": [
              "classes",
              "sports",
              "cell phone"
            ],
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "Have you ever ~ a truck?",
            "options": [
              "ridden",
              "driven",
              "worn"
            ],
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "D1",
          "D2",
          "D3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Present perfect",
        "help": "Complete the conversations. Use the present perfect of the verbs.",
        "rows": [
          {
            "text": "A: ~ you ~ to any good movies lately? (be)\nB: Yes, I ~ already ~ three great movies this month. (see)",
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "A: ~ he ever ~ Thai food before? (eat)\nB: No, he ~ never ~ it in his life. (have)",
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          }
        ],
        "example": "A: Has Ann called yet? (call)\nB: Yes. She called a few minutes ago.",
        "points": 4,
        "legacyFields": [
          "E1",
          "E2"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "For or since",
        "help": "Complete the sentences with for or since.",
        "rows": [
          {
            "text": "I lived in Boston ~ five years. I loved every minute I was there!",
            "legacyFields": [
              "F1"
            ],
            "previewId": "F_1"
          },
          {
            "text": "My wife and I have gone to Costa Rica every year ~ 2001.",
            "legacyFields": [
              "F2"
            ],
            "previewId": "F_2"
          },
          {
            "text": "Patrick has studied Portuguese ~ a long time. He speaks it well now.",
            "legacyFields": [
              "F3"
            ],
            "previewId": "F_3"
          }
        ],
        "wordBank": [
          "for",
          "since"
        ],
        "points": 3,
        "legacyFields": [
          "F1",
          "F2",
          "F3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "G",
        "title": "Reading · Travel Adventure",
        "help": "Read the travel adventure stories. Then write the correct title for each one.",
        "rows": [
          {
            "text": "Keith has always done dangerous\nsports. He enjoys wingsuit flying and\nkiteboarding. Ever since he was a little\nboy, he has wanted to go ice climbing.\nHe’s now been taking climbing lessons\nfor six months, and he loves it! Who\nknows what he’ll try next?\nTitle: ~",
            "options": [
              "Amazing Summer School",
              "Globe-Trotting Twosome",
              "Never Too Old",
              "The Risk Taker"
            ],
            "legacyFields": [
              "G1"
            ],
            "previewId": "G_1"
          },
          {
            "text": "Sisters Maria and Eva have traveled\nsince they were teenagers. They’ve seen\nsome fantastic places in the world. Maria\nhas visited many pyramids in Africa\nand South America, and Eva has tried\nmany unusual foods around the world.\nThey’ve recently written a travel guide for\nsingle women.\nTitle: ~",
            "options": [
              "Amazing Summer School",
              "Globe-Trotting Twosome",
              "Never Too Old",
              "The Risk Taker"
            ],
            "legacyFields": [
              "G2"
            ],
            "previewId": "G_2"
          },
          {
            "text": "Have you ever taken a boat trip? Do you\nlike taking classes? Well, here’s the trip\nfor you! Take an educational boat trip in\nChina for the month of July. You start in\nBeijing and finish in Shanghai. All lectures\nare on the boat, and the teachers are\nalso your tour guides in the cities.\nTitle: ~",
            "options": [
              "Amazing Summer School",
              "Globe-Trotting Twosome",
              "Never Too Old",
              "The Risk Taker"
            ],
            "legacyFields": [
              "G3"
            ],
            "previewId": "G_3"
          },
          {
            "text": "Since 2001, Larry and Pauline Richards\nhave taken their truck all over the United\nStates. They’ve visited 48 of the 50\nstates and hope to drive to Alaska\nthis summer. Pauline, 80, has been a\nphotographer since she was very young.\nLarry, 82, has always enjoyed meeting\npeople and hiking in national parks.\nTitle: ~",
            "options": [
              "Amazing Summer School",
              "Globe-Trotting Twosome",
              "Never Too Old",
              "The Risk Taker"
            ],
            "legacyFields": [
              "G4"
            ],
            "previewId": "G_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "G1",
          "G2",
          "G3",
          "G4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ06",
    "number": 6,
    "lesson": 24,
    "units": [
      11,
      12
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening",
        "help": "Listen to the conversations. Check the correct information.",
        "rows": [
          {
            "text": "1",
            "options": [
              "The woman visited Chuncheon for the first time.",
              "The beaches in Chuncheon are never crowded.",
              "The woman thinks Chuncheon is relaxing."
            ],
            "legacyFields": [
              "A1"
            ],
            "previewId": "A_1"
          },
          {
            "text": "2",
            "options": [
              "The man had a great vacation in Mexico City last July.",
              "The man hasn’t been to Mexico City yet.",
              "The man can’t wait to go to Mexico City in August."
            ],
            "legacyFields": [
              "A2"
            ],
            "previewId": "A_2"
          },
          {
            "text": "3",
            "options": [
              "The man has been to San Francisco.",
              "The woman thinks the man should visit Lombard Street.",
              "Winter is a good time to visit San Francisco."
            ],
            "legacyFields": [
              "A3"
            ],
            "previewId": "A_3"
          },
          {
            "text": "4",
            "options": [
              "Many people live on McNabs Island.",
              "The man took a boat from Halifax to McNabs Island.",
              "The man stayed in a hotel on McNabs Island."
            ],
            "legacyFields": [
              "A4"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A1",
          "A2",
          "A3",
          "A4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Word order",
        "help": "Put the words in the correct order to make sentences.",
        "rows": [
          {
            "text": "(really / Montreal / is / beautiful / city / a)\n~ .",
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "(an / Ecuador / country / interesting / is / extremely)\n~ .",
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          },
          {
            "text": "(me / too / for / is / Los Angeles / expensive)\n~ .",
            "legacyFields": [
              "B3"
            ],
            "previewId": "B_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "B1",
          "B2",
          "B3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Adjectives",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "New York City is very exciting, but it’s ~.",
            "options": [
              "boring",
              "interesting",
              "stressful"
            ],
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "Lisbon is an interesting city, and it’s ~, too.",
            "options": [
              "beautiful",
              "noisy",
              "polluted"
            ],
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "My cousin lives in a safe city. It’s ~, though.",
            "options": [
              "clean",
              "crowded",
              "dangerous"
            ],
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          },
          {
            "text": "My hometown is pretty boring. It’s very ~, however.",
            "options": [
              "interesting",
              "relaxing",
              "ugly"
            ],
            "legacyFields": [
              "C4"
            ],
            "previewId": "C_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "C1",
          "C2",
          "C3",
          "C4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Advice",
        "help": "Complete the sentences with should, shouldn’t, or can’t.",
        "rows": [
          {
            "text": "This city can be dangerous at night. You ~ stay out too late.",
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "You ~ travel by subway late at night. There are no trains after midnight.",
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "In Hong Kong, the weather is nice in the fall. You ~ go there then.",
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          }
        ],
        "wordBank": [
          "should",
          "shouldn’t",
          "can’t"
        ],
        "points": 3,
        "legacyFields": [
          "D1",
          "D2",
          "D3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Advice with infinitives",
        "help": "Answer the questions with the advice.",
        "rows": [
          {
            "text": "A: What do you suggest for a sunburn?\nB: It’s a good idea ~ .",
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "A: What should I do for sore muscles?\nB: It’s sometimes helpful ~ .",
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          },
          {
            "text": "A: What should I do for a toothache?\nB: It’s important ~ .",
            "legacyFields": [
              "E3"
            ],
            "previewId": "E_3"
          }
        ],
        "wordBank": [
          "take some pain medicine",
          "use a heating pad",
          "see a dentist",
          "use this lotion"
        ],
        "example": "A: What should I do for a fever?\nB: It’s sometimes helpful to take some pain medicine.",
        "points": 3,
        "legacyFields": [
          "E1",
          "E2",
          "E3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "Containers",
        "help": "Complete the conversations with bag, bottle, can, or tube.",
        "rows": [
          {
            "text": "Customer: What do you have for a cold?\nPharmacist: Get this ~ of vitamin C, and take two every day.",
            "legacyFields": [
              "F1"
            ],
            "previewId": "F_1"
          },
          {
            "text": "Customer: I need to shave my beard. What can I use for that?\nPharmacist: I suggest a ~ of this shaving cream.",
            "legacyFields": [
              "F2"
            ],
            "previewId": "F_2"
          },
          {
            "text": "Customer: My teeth hurt when I eat or drink cold things. What do you suggest?\nPharmacist: Try this ~ of special toothpaste. Of course, you should see a dentist, too.",
            "legacyFields": [
              "F3"
            ],
            "previewId": "F_3"
          },
          {
            "text": "Customer: Could I get something for a bad cough?\nPharmacist: Sure. Here’s a ~ of cough drops. They really work.",
            "legacyFields": [
              "F4"
            ],
            "previewId": "F_4"
          }
        ],
        "wordBank": [
          "bag",
          "bottle",
          "can",
          "tube"
        ],
        "points": 4,
        "legacyFields": [
          "F1",
          "F2",
          "F3",
          "F4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "G",
        "title": "Reading · Wendy’s World",
        "help": "Read Wendy’s Blog. Then check four things people suggested that Wendy should do.",
        "rows": [
          {
            "text": "Choose four suggestions.",
            "options": [
              "Ask someone for advice.",
              "Go on a vacation.",
              "Never sleep at night.",
              "Sleep less.",
              "Sleep more.",
              "See a doctor.",
              "Take some pain medicine.",
              "Try some medicinal plants.",
              "Walk before work.",
              "Work longer hours."
            ],
            "max": 4,
            "legacyFields": [
              "G1",
              "G2",
              "G3",
              "G4"
            ],
            "previewId": "G_1"
          }
        ],
        "reading": "Isn’t it amazing? You have a health problem, and\neveryone gives you different advice. For several\nmonths, I felt tired all the time. Some people suggested\nI sleep longer, but others said I was sleeping too much.\nOne friend told me I was working too hard, and she\nsaid it’s important to relax. Another friend suggested\nthat it’s helpful to get a lot of fresh air. His advice was\nthat I should go for a long walk every day after work.\nOne co-worker told me, “You’re not tired, just lazy!”\nEven different doctors gave me different advice for the\nsame problem! I visited one doctor, and she gave me\nsome vitamin C. It didn’t work. So I went to another\ndoctor, and he suggested I take a vacation. That didn’t\nwork either. A third doctor told me to pick up some\nmedicine from the drugstore. I felt even more tired!\nFinally, I went to the doctor of traditional Chinese\nmedicine. He gave me some medicinal plants. He\nadvised me to heat them in water and then drink the\nherbal mixture. It worked! Now I’m never tired, but\nI can’t sleep at night! Who should I ask for advice\nthis time?",
        "points": 4,
        "legacyFields": [
          "G1",
          "G2",
          "G3",
          "G4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ07",
    "number": 7,
    "lesson": 28,
    "units": [
      13,
      14
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening · Restaurant Check",
        "help": "A server is taking an order. Listen and complete the order form.",
        "rows": [
          {
            "text": "a ~ with ~",
            "legacyFields": [
              "A1"
            ],
            "previewId": "A_1"
          },
          {
            "text": "a small ~ with blue cheese ~",
            "legacyFields": [
              "A2"
            ],
            "previewId": "A_2"
          },
          {
            "text": "a large ~",
            "legacyFields": [
              "A3"
            ],
            "previewId": "A_3"
          },
          {
            "text": "chocolate ~",
            "legacyFields": [
              "A4"
            ],
            "previewId": "A_4"
          }
        ],
        "example": "Restaurant Check · Order 106",
        "points": 4,
        "legacyFields": [
          "A1",
          "A2",
          "A3",
          "A4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Responses",
        "help": "Check the correct response.",
        "rows": [
          {
            "text": "I’m crazy about really spicy food.",
            "options": [
              "I am, too.",
              "Oh, I can’t.",
              "Neither do I."
            ],
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "I can’t stand greasy fast food.",
            "options": [
              "Really? I can’t.",
              "Neither am I.",
              "Oh, I love it!"
            ],
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          },
          {
            "text": "I like Indian food a lot.",
            "options": [
              "So can I.",
              "So do I.",
              "So am I."
            ],
            "legacyFields": [
              "B3"
            ],
            "previewId": "B_3"
          },
          {
            "text": "I’m not in the mood for pizza.",
            "options": [
              "Neither am I.",
              "I don’t either.",
              "Really? I can’t."
            ],
            "legacyFields": [
              "B4"
            ],
            "previewId": "B_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "B1",
          "B2",
          "B3",
          "B4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Odd word out",
        "help": "Circle the word or phrase that doesn’t fit.",
        "rows": [
          {
            "text": "1",
            "options": [
              "iced coffee",
              "tea",
              "vinaigrette",
              "fresh juice"
            ],
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "2",
            "options": [
              "spicy octopus",
              "chicken salad",
              "tuna sushi",
              "shrimp curry"
            ],
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "3",
            "options": [
              "beef sandwich",
              "mixed green salad",
              "pea soup",
              "vegetable curry"
            ],
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "C1",
          "C2",
          "C3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Ordering food",
        "help": "Complete the conversation with would, will, I’d, or I’ll.",
        "rows": [
          {
            "text": "A: What ~ you like to eat?\nB: The spicy chicken, please.\nA: What kind of potatoes would you like?\nB: ~ have the french fries.\nA: Anything to drink?\nB: Yes, please. ~ like some water.\nA: Anything else?\nB: No. That ~ be all.",
            "legacyFields": [
              "D"
            ],
            "previewId": "D_1"
          }
        ],
        "wordBank": [
          "would",
          "will",
          "I’d",
          "I’ll"
        ],
        "points": 4,
        "legacyFields": [
          "D"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Geography",
        "help": "Circle the correct word.",
        "rows": [
          {
            "text": "There are lots of beautiful trees in this ~.",
            "options": [
              "ocean",
              "forest",
              "waterfall"
            ],
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "A ~ is a very dry place.",
            "options": [
              "desert",
              "river",
              "lake"
            ],
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          },
          {
            "text": "A ~ is usually taller than a hill.",
            "options": [
              "lake",
              "mountain",
              "river"
            ],
            "legacyFields": [
              "E3"
            ],
            "previewId": "E_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "E1",
          "E2",
          "E3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "Comparatives and superlatives",
        "help": "Complete each sentence with the correct form of the adjective.",
        "rows": [
          {
            "text": "Which city is ~, Buenos Aires or Lima? (crowded)",
            "legacyFields": [
              "F1"
            ],
            "previewId": "F_1"
          },
          {
            "text": "Is Disneyland ~ amusement park in the world? (famous)",
            "legacyFields": [
              "F2"
            ],
            "previewId": "F_2"
          },
          {
            "text": "What is ~ river in the world: the Amazon, the Danube, or the Nile? (long)",
            "legacyFields": [
              "F3"
            ],
            "previewId": "F_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "F1",
          "F2",
          "F3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "G",
        "title": "Reading · Visit Hawaii",
        "help": "Read the article. Then answer the questions.",
        "rows": [
          {
            "text": "What is Hawaii?",
            "options": [
              "a city",
              "a city and a state",
              "an island and a country",
              "a state and an island"
            ],
            "legacyFields": [
              "G1"
            ],
            "previewId": "G_1"
          },
          {
            "text": "How hot does it get in Kailua Kona in the winter?",
            "options": [
              "30°C (86°F)",
              "27°C (80°F)",
              "23°C (73°F)",
              "19°C (66°F)"
            ],
            "legacyFields": [
              "G2"
            ],
            "previewId": "G_2"
          },
          {
            "text": "Where does it rain the most?",
            "options": [
              "in the north",
              "in the south",
              "in the east",
              "in the west"
            ],
            "legacyFields": [
              "G3"
            ],
            "previewId": "G_3"
          },
          {
            "text": "When are water temperatures the coldest?",
            "options": [
              "in September",
              "in October",
              "in January",
              "in February"
            ],
            "legacyFields": [
              "G4"
            ],
            "previewId": "G_4"
          }
        ],
        "reading": "Everyone knows that Hawaii is a beautiful\ngroup of islands in the middle of the Pacific\nOcean. But did you know that “Hawaii” is both\nthe name of the state and the name of the\nbiggest island in the state? Yes, it’s confusing,\nso most people call the island of Hawaii the\n“Big Island.”\nThe geography and weather on the Big Island\nare very interesting. There are towns by the\nocean with beaches, and there are volcanoes,\nwaterfalls, and forests on the island. The\nweather is different in different parts of the\nisland.\nOn the west side of the island, the weather in\nsunny Kailua Kona is almost perfect. It gets up\nto about 27°C (80°F) in the winter and 30°C\n(86°F) in the summer.\nIt only goes down to 19°C (66°F) in the winter\nand 23°C (73°F) in the summer. The Kohala area\nin the north is the driest part of the island with\nabout 56 centimeters (22 inches) of rain a year.\nOn the east side, Hilo gets around 320\ncentimeters (126 inches) of rain per year. It is\none of the wettest cities in the United States!\nAll that rain makes for some amazing waterfalls\nnear Hilo.\nWater temperatures are the coldest in February\nand warmest in September and October. There\nis good snorkeling, great scuba diving, and\nwonderful fishing year-round. That makes the\nBig Island popular with people from all over the\nworld any time of the year.",
        "points": 4,
        "legacyFields": [
          "G1",
          "G2",
          "G3",
          "G4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  },
  {
    "id": "IC5_B2_WQ08",
    "number": 8,
    "lesson": 30,
    "units": [
      15,
      16
    ],
    "points": 25,
    "officialWeight": 0,
    "sections": [
      {
        "id": "A",
        "title": "Listening · Invitations",
        "help": "Listen to two telephone conversations. Check the correct information.",
        "rows": [
          {
            "text": "Wes · Invitation",
            "options": [
              "beach party",
              "birthday party",
              "dinner in a restaurant",
              "go swimming"
            ],
            "legacyFields": [
              "A"
            ],
            "previewId": "A_1"
          },
          {
            "text": "Wes · Excuse",
            "options": [
              "Amy and Terry are going to be there.",
              "He doesn’t want to get a sunburn.",
              "He starts work at 6:00 P.M.",
              "He’s going to a restaurant with Terry and Amy."
            ],
            "legacyFields": [
              "A"
            ],
            "previewId": "A_2"
          },
          {
            "text": "Rita · Invitation",
            "options": [
              "baseball game",
              "basketball game",
              "dance performance",
              "play"
            ],
            "legacyFields": [
              "A"
            ],
            "previewId": "A_3"
          },
          {
            "text": "Rita · Excuse",
            "options": [
              "She doesn’t like sports.",
              "She isn’t feeling well.",
              "She needs to study for a test.",
              "She’s going to the Odeon Theater with Lucinda."
            ],
            "legacyFields": [
              "A"
            ],
            "previewId": "A_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "A"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "B",
        "title": "Verb + infinitive",
        "help": "Complete the conversations. Use the correct form of the verb + infinitive with the verbs in parentheses.",
        "rows": [
          {
            "text": "A: What ~ you ~ (plan, do) tonight?\nB: I ~ (want, stay) home. There’s a soccer match on TV.",
            "legacyFields": [
              "B1"
            ],
            "previewId": "B_1"
          },
          {
            "text": "A: What ~ you and Dave ~ (go, do) tomorrow?\nB: We ~ (like, have) a barbecue on the beach, but it may rain.",
            "legacyFields": [
              "B2"
            ],
            "previewId": "B_2"
          },
          {
            "text": "A: What ~ you ~ (hope, do) after graduation?\nB: I ~ (love, travel) in Europe for a while.",
            "legacyFields": [
              "B3"
            ],
            "previewId": "B_3"
          }
        ],
        "points": 6,
        "legacyFields": [
          "B1",
          "B2",
          "B3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "C",
        "title": "Requests",
        "help": "Look at each message. Complete the request using the name in parentheses.",
        "rows": [
          {
            "text": "The test on Thursday is at 1:00 P.M.\nPlease tell ~ . (Ken)",
            "legacyFields": [
              "C1"
            ],
            "previewId": "C_1"
          },
          {
            "text": "Meet me after class today.\nWould you ask ~ ? (Alex)",
            "legacyFields": [
              "C2"
            ],
            "previewId": "C_2"
          },
          {
            "text": "There’s a volleyball game tonight.\nCould you tell ~ ? (Marcus)",
            "legacyFields": [
              "C3"
            ],
            "previewId": "C_3"
          },
          {
            "text": "Come to the picnic on Saturday.\nPlease ask ~ . (Paula)",
            "legacyFields": [
              "C4"
            ],
            "previewId": "C_4"
          }
        ],
        "points": 4,
        "legacyFields": [
          "C1",
          "C2",
          "C3",
          "C4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "D",
        "title": "Reported requests",
        "help": "Circle the correct word or phrase.",
        "rows": [
          {
            "text": "Please ~ Mary there’s a school party on Saturday.",
            "options": [
              "tell",
              "to tell"
            ],
            "legacyFields": [
              "D1"
            ],
            "previewId": "D_1"
          },
          {
            "text": "Would you ask Bill ~ the concert tickets tonight?",
            "options": [
              "bring",
              "to bring"
            ],
            "legacyFields": [
              "D2"
            ],
            "previewId": "D_2"
          },
          {
            "text": "Could you ~ Dana that the movie starts at 8:15?",
            "options": [
              "tell",
              "ask"
            ],
            "legacyFields": [
              "D3"
            ],
            "previewId": "D_3"
          }
        ],
        "points": 3,
        "legacyFields": [
          "D1",
          "D2",
          "D3"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "E",
        "title": "Infinitives",
        "help": "Write sentences with the groups of words. Use infinitives.",
        "rows": [
          {
            "text": "I’ve moved to a new place, but I don’t like it.\n~ .",
            "legacyFields": [
              "E1"
            ],
            "previewId": "E_1"
          },
          {
            "text": "I don’t like my hairstyle.\n~ .",
            "legacyFields": [
              "E2"
            ],
            "previewId": "E_2"
          },
          {
            "text": "I really need some new clothes.\n~ .",
            "legacyFields": [
              "E3"
            ],
            "previewId": "E_3"
          },
          {
            "text": "Another English class starts soon.\n~ .",
            "legacyFields": [
              "E4"
            ],
            "previewId": "E_4"
          }
        ],
        "wordBank": [
          "want / get a new one",
          "would like / go shopping later",
          "hope / move out soon",
          "plan / cut it short",
          "would love / have the same teacher"
        ],
        "example": "I don’t like my job anymore.\nI want to get a new one.",
        "points": 4,
        "legacyFields": [
          "E1",
          "E2",
          "E3",
          "E4"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      },
      {
        "id": "F",
        "title": "Reading · Rianna’s email",
        "help": "Read Rianna’s email. Then complete the chart with two recent changes in her life and two future plans.",
        "rows": [
          {
            "text": "Changes: ~",
            "legacyFields": [
              "F"
            ],
            "previewId": "F_1"
          },
          {
            "text": "Changes: ~",
            "legacyFields": [
              "F"
            ],
            "previewId": "F_2"
          },
          {
            "text": "Plans: ~",
            "legacyFields": [
              "F"
            ],
            "previewId": "F_3"
          },
          {
            "text": "Plans: ~",
            "legacyFields": [
              "F"
            ],
            "previewId": "F_4"
          }
        ],
        "reading": "Hi Jenny!\nHow have you been? What have you done in the past year? I’m sorry I haven’t written in a long time.\nIt’s been a crazy year.\nI’ve been pretty busy. As you know, I’m not in school anymore. My first job was OK at first. Then I got\nbored with it. It just wasn’t challenging. I knew I needed a change.\nI found a new job at a travel agency. I love it, but it’s a lot more stressful than my old job. I just got a\nraise, though. I’m happy about that because I moved to a new apartment a few months ago, and it’s\nmore expensive than my old apartment!\nI have some other big news. Ben and I got engaged! He’s still in school, and he hopes to graduate\nin the summer. We plan to get married next year, after he finishes school and gets a job. We hope to\ntravel around Mexico for our honeymoon. I can arrange it at the travel agency, so it will be a great\ntrip! We’re very excited!\nI’m looking forward to hearing all your news.\nRianna",
        "points": 4,
        "legacyFields": [
          "F"
        ],
        "storage": "PREVIEW_ONLY_NO_SERIALIZATION"
      }
    ]
  }
];
