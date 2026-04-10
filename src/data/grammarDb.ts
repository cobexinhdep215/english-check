export interface GrammarContent {
    id: string;
    title: string;
    level: string;
    definition: string;
    formulas: { label: string; items: string[] }[];
    usages: string[];
    signals: string[];
    quiz: { q: string; options: string[]; answer: string }[];
}

export const grammarDb: GrammarContent[] = [
    {
        id: "g1",
        title: "Thì Hiện tại tiếp diễn (Present Continuous)",
        level: "Cơ bản",
        definition: "Diễn tả hành động đang diễn ra tại thời điểm nói hoặc một kế hoạch chắc chắn trong tương lai gần.",
        formulas: [
            {
                label: "Cấu trúc cơ bản",
                items: [
                    "(+) S + am/is/are + V-ing",
                    "(-) S + am/is/are + not + V-ing",
                    "(?) Am/Is/Are + S + V-ing?"
                ]
            }
        ],
        usages: [
            "Hành động đang xảy ra lúc nói (VD: I am reading now).",
            "Kế hoạch chắc chắn trong tương lai (VD: We are playing tennis tomorrow)."
        ],
        signals: [
            "Now, right now, at present, at the moment.",
            "Look! Listen! Be careful!"
        ],
        quiz: [
            { q: "Look! The bus ___.", options: ["comes", "is coming", "coming", "come"], answer: "is coming" },
            { q: "I ___ a book right now.", options: ["read", "reading", "am reading", "reads"], answer: "am reading" },
            { q: "___ they playing soccer?", options: ["Do", "Are", "Is", "Does"], answer: "Are" },
            { q: "She ___ not sleeping at the moment.", options: ["is", "am", "are", "do"], answer: "is" },
            { q: "We ___ having dinner now.", options: ["am", "is", "are", "have"], answer: "are" }
        ]
    },
    {
        id: "g2",
        title: "Thì Quá khứ đơn (Past Simple)",
        level: "Cơ bản",
        definition: "Diễn tả hành động đã xảy ra và kết thúc trong quá khứ.",
        formulas: [
            {
                label: "Với Động từ Khuyết thiếu / To Be",
                items: [
                    "(+) S + was/were + ...",
                    "(-) S + was/were + not + ..."
                ]
            },
            {
                label: "Với Động từ Thường",
                items: [
                    "(+) S + V2/V-ed + ...",
                    "(-) S + did not + V(nguyên mẫu)"
                ]
            }
        ],
        usages: [
            "Hành động kết thúc trong quá khứ.",
            "Chuỗi hành động liên tiếp trong quá khứ."
        ],
        signals: ["Yesterday, last night, last week, ago, in 1990."],
        quiz: [
            { q: "I ___ him yesterday.", options: ["see", "saw", "seeing", "seed"], answer: "saw" },
            { q: "They ___ to the beach last week.", options: ["go", "went", "goes", "gone"], answer: "went" },
            { q: "She ___ not know the answer.", options: ["do", "does", "did", "was"], answer: "did" },
            { q: "___ you finish the report?", options: ["Do", "Did", "Were", "Are"], answer: "Did" },
            { q: "He ___ a new car two days ago.", options: ["buys", "buy", "bought", "buyed"], answer: "bought" }
        ]
    },
    {
        id: "g3",
        title: "Thì Tương lai đơn (Future Simple)",
        level: "Cơ bản",
        definition: "Diễn tả hành động sẽ xảy ra trong tương lai hoặc một quyết định tại thời điểm nói.",
        formulas: [
            {
                label: "Cấu trúc Will",
                items: [
                    "(+) S + will + V",
                    "(-) S + will not (won't) + V",
                    "(?) Will + S + V?"
                ]
            }
        ],
        usages: [
            "Tiên đoán không có căn cứ chắc chắn.",
            "Lời hứa, yêu cầu, hoặc quyết định ngay lúc nói."
        ],
        signals: ["Tomorrow, next week/month, in the future, soon."],
        quiz: [
            { q: "I ___ help you with that.", options: ["will", "do", "am", "have"], answer: "will" },
            { q: "They ___ arrive tomorrow.", options: ["will", "are", "do", "did"], answer: "will" },
            { q: "___ you open the door, please?", options: ["Do", "Will", "Are", "Did"], answer: "Will" },
            { q: "She ___ not come to the party.", options: ["don't", "isn't", "won't", "wasn't"], answer: "won't" },
            { q: "We ___ travel to Japan next year.", options: ["travels", "will travel", "travelled", "travelling"], answer: "will travel" }
        ]
    },
    {
        id: "g4",
        title: "So sánh hơn (Comparative)",
        level: "Cơ bản",
        definition: "Dùng để so sánh đặc điểm, tính chất giữa 2 người hoặc vật.",
        formulas: [
            {
                label: "Tính từ ngắn (Short Adj)",
                items: ["S1 + be + Adj-er + than + S2"]
            },
            {
                label: "Tính từ dài (Long Adj)",
                items: ["S1 + be + more + Adj + than + S2"]
            }
        ],
        usages: ["Chỉ sử dụng khi có 2 thực thể đem ra so sánh với nhau."],
        signals: ["Có từ 'than' trong câu. Ngoại lệ: good->better, bad->worse."],
        quiz: [
            { q: "He is ___ than me.", options: ["tall", "taller", "tallest", "more tall"], answer: "taller" },
            { q: "This book is ___ than that one.", options: ["more interesting", "interesting", "interestinger", "most interesting"], answer: "more interesting" },
            { q: "My car is ___ than yours.", options: ["fast", "faster", "fastest", "more fast"], answer: "faster" },
            { q: "She is ___ than her sister.", options: ["beautiful", "beautifuler", "more beautiful", "most beautiful"], answer: "more beautiful" },
            { q: "Today the weather is ___ than yesterday.", options: ["good", "better", "best", "more good"], answer: "better" }
        ]
    },
    {
        id: "g5",
        title: "Giới từ nâng cao (By, With, Between...)",
        level: "Cơ bản",
        definition: "Sử dụng các giới từ đặc biệt để diễn tả vị trí phức tạp hoặc trạng thái hành động.",
        formulas: [
            {
                label: "Cấu trúc giới từ",
                items: [
                    "By: Cạnh bên / Bởi ai đó",
                    "With: Với (sử dụng công cụ)",
                    "Between: Ở giữa 2 vật",
                    "Among: Ở giữa nhiều vật (>2)"
                ]
            }
        ],
        usages: ["Diễn tả chính xác vị trí trong không gian hoặc công cụ thực hiện."],
        signals: ["By bus/car, cut with a knife, between A and B."],
        quiz: [
            { q: "I cut the apple ___ a knife.", options: ["by", "with", "in", "on"], answer: "with" },
            { q: "She sat ___ Tom and Mary.", options: ["among", "between", "next", "in"], answer: "between" },
            { q: "I go to school ___ bus.", options: ["by", "with", "on", "in"], answer: "by" },
            { q: "The letter was written ___ John.", options: ["with", "by", "for", "in"], answer: "by" },
            { q: "He is standing ___ the crowd.", options: ["between", "among", "by", "with"], answer: "among" }
        ]
    },
    {
        id: "g6",
        title: "Thì Hiện tại hoàn thành (Present Perfect)",
        level: "Cơ bản",
        definition: "Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và có thể tiếp tục ở tương lai.",
        formulas: [
            {
                label: "Cấu trúc",
                items: [
                    "(+) S + have/has + V3/ed",
                    "(-) S + have/has + not + V3/ed",
                    "(?) Have/Has + S + V3/ed?"
                ]
            }
        ],
        usages: ["Hành động trong quá khứ có kết quả ở hiện tại.", "Trải nghiệm cá nhân."],
        signals: ["Since, for, just, already, yet, recently."],
        quiz: [
            { q: "I ___ lived here for 10 years.", options: ["has", "have", "am", "was"], answer: "have" },
            { q: "She ___ just finished her work.", options: ["have", "has", "is", "did"], answer: "has" },
            { q: "___ you ever been to Paris?", options: ["Has", "Have", "Did", "Do"], answer: "Have" },
            { q: "We haven't seen him ___ 2020.", options: ["for", "since", "in", "on"], answer: "since" },
            { q: "They have been married ___ 5 years.", options: ["since", "in", "for", "ago"], answer: "for" }
        ]
    },
    {
        id: "g7",
        title: "Cụm giới từ (Prepositional Phrases)",
        level: "Cơ bản",
        definition: "Một nhóm từ bắt đầu bằng giới từ và kết thúc bằng danh từ/đại từ.",
        formulas: [
            {
                label: "Một số cụm thường gặp",
                items: [
                    "Interested IN (quan tâm đến)",
                    "Good AT (giỏi về)",
                    "Afraid OF (sợ)",
                    "Dependent ON (phụ thuộc vào)"
                ]
            }
        ],
        usages: ["Làm rõ ý nghĩa cho tính từ hoặc động từ đi trước nó."],
        signals: ["Thường đi kèm cố định với các tính từ đặc thù."],
        quiz: [
            { q: "She is interested ___ learning English.", options: ["on", "in", "at", "about"], answer: "in" },
            { q: "He is good ___ math.", options: ["in", "on", "at", "with"], answer: "at" },
            { q: "Are you afraid ___ ghosts?", options: ["for", "of", "with", "in"], answer: "of" },
            { q: "My success depends ___ you.", options: ["on", "in", "at", "with"], answer: "on" },
            { q: "They are proud ___ their son.", options: ["of", "in", "about", "for"], answer: "of" }
        ]
    },
    {
        id: "g8",
        title: "Thì Quá khứ tiếp diễn (Past Continuous)",
        level: "Cơ bản",
        definition: "Diễn tả hành động ĐANG xảy ra tại một thời điểm CHÍNH XÁC trong quá khứ.",
        formulas: [
            {
                label: "Cấu trúc cơ bản",
                items: [
                    "(+) S + was/were + V-ing",
                    "(-) S + was/were + not + V-ing",
                    "(?) Was/Were + S + V-ing?"
                ]
            }
        ],
        usages: [
            "Hành động đang xảy ra thì có hành động khác xen vào (When/While).",
            "Hai hành động song song cùng xảy ra trong quá khứ."
        ],
        signals: ["At 8 PM yesterday, At this time last week, while, when."],
        quiz: [
            { q: "I ___ watching TV at 8 PM yesterday.", options: ["am", "was", "were", "did"], answer: "was" },
            { q: "They ___ playing soccer when it rained.", options: ["was", "were", "are", "do"], answer: "were" },
            { q: "While she was reading, I ___ sleeping.", options: ["am", "was", "were", "is"], answer: "was" },
            { q: "___ you sleeping when I called?", options: ["Was", "Were", "Are", "Do"], answer: "Were" },
            { q: "He was ___ his homework.", options: ["do", "does", "did", "doing"], answer: "doing" }
        ]
    },
    {
        id: "g9",
        title: "Phrasal Verbs (Cụm động từ)",
        level: "Cơ bản",
        definition: "Sự kết hợp giữa 1 Động từ và 1 Giới từ/Phó từ tạo ra nghĩa hoàn toàn mới.",
        formulas: [
            {
                label: "Một số cụm thường gặp",
                items: [
                    "Give up (Từ bỏ)",
                    "Look after (Chăm sóc)",
                    "Take off (Cất cánh / Cởi đồ)",
                    "Turn on/off (Bật/Tắt)"
                ]
            }
        ],
        usages: ["Sử dụng rất nhiều trong tiếng Anh giao tiếp hàng ngày thay cho từ học thuật."],
        signals: ["Thường không dịch được nghĩa nếu tách rời động từ và giới từ."],
        quiz: [
            { q: "Please turn ___ the lights.", options: ["on", "in", "at", "for"], answer: "on" },
            { q: "Never give ___, keep trying!", options: ["in", "up", "on", "out"], answer: "up" },
            { q: "Can you look ___ my dog?", options: ["at", "after", "for", "into"], answer: "after" },
            { q: "The plane takes ___ at 9 AM.", options: ["on", "in", "off", "up"], answer: "off" },
            { q: "He put ___ his coat because it's cold.", options: ["on", "in", "off", "up"], answer: "on" }
        ]
    },
    {
        id: "g10",
        title: "Gerund and Infinitive (V-ing và To V)",
        level: "Cơ bản",
        definition: "Sự khác biệt giữa việc sử dụng Danh động từ (V-ing) và Động từ nguyên mẫu (To V) sau động từ khác.",
        formulas: [
            {
                label: "Quy tắc cốt lõi",
                items: [
                    "V-ing: Sau Enjoy, mind, avoid, finish, suggest...",
                    "To V: Sau Want, plan, decide, hope, expect..."
                ]
            }
        ],
        usages: ["Một số từ có thể đi với cả 2 nhưng khác nghĩa: Stop V-ing (dừng hẳn việc đang làm) vs Stop to V (Dừng lại ĐỂ làm việc khác)."],
        signals: ["Phụ thuộc hoàn toàn vào Động Từ đi trước nó."],
        quiz: [
            { q: "I enjoy ___ books.", options: ["read", "to read", "reading", "reads"], answer: "reading" },
            { q: "She wants ___ a doctor.", options: ["be", "to be", "being", "been"], answer: "to be" },
            { q: "He avoided ___ my question.", options: ["answer", "to answer", "answering", "answered"], answer: "answering" },
            { q: "They decided ___ a new car.", options: ["buy", "to buy", "buying", "bought"], answer: "to buy" },
            { q: "Do you mind ___ the window?", options: ["open", "to open", "opening", "opened"], answer: "opening" }
        ]
    },
    {
        id: "g11",
        title: "Câu điều kiện loại 1 (Conditional Type 1)",
        level: "Nâng cao",
        definition: "Diễn tả sự việc CÓ THỂ xảy ra ở hiện tại hoặc tương lai.",
        formulas: [
            {
                label: "Cấu trúc If",
                items: [
                    "If + S + V(Hiện tại đơn), S + will/can + V(Nguyên mẫu)"
                ]
            }
        ],
        usages: ["Dùng để đe dọa, hứa hẹn hoặc dự đoán có cơ sở."],
        signals: ["Câu có chứa mệnh đề If, sự việc hoàn toàn khả thi."],
        quiz: [
            { q: "If it rains, we ___ at home.", options: ["stay", "will stay", "stayed", "would stay"], answer: "will stay" },
            { q: "If she ___, she will pass the exam.", options: ["studies", "study", "studied", "studying"], answer: "studies" },
            { q: "I will call you if I ___ time.", options: ["has", "have", "had", "having"], answer: "have" },
            { q: "If he comes, I ___ happy.", options: ["am", "will be", "was", "be"], answer: "will be" },
            { q: "You will fail if you ___ not try.", options: ["do", "does", "did", "are"], answer: "do" }
        ]
    },
    {
        id: "g12",
        title: "Câu bị động (Passive Voice)",
        level: "Nâng cao",
        definition: "Dùng để nhấn mạnh đối tượng gánh chịu sự kiện, thay vì ai đã gây ra kiện.",
        formulas: [
            {
                label: "Công thức chung",
                items: [
                    "S + BE + V3/ed + (By Agent)"
                ]
            }
        ],
        usages: ["Khi không biết AI làm thực hiện hành động, hoặc thủ phạm không quan trọng."],
        signals: ["Có chữ 'By' (được làm bởi...). Động từ Be chia theo thì của Active."],
        quiz: [
            { q: "This house ___ in 1999.", options: ["built", "was built", "builts", "is build"], answer: "was built" },
            { q: "English ___ all over the world.", options: ["speaks", "spoke", "is spoken", "is speaking"], answer: "is spoken" },
            { q: "My bike ___ yesterday.", options: ["steal", "stole", "is stolen", "was stolen"], answer: "was stolen" },
            { q: "The letter ___ by John.", options: ["writes", "wrote", "is written", "was written"], answer: "was written" },
            { q: "The window ___ broken.", options: ["are", "am", "was", "did"], answer: "was" }
        ]
    },
    {
        id: "g13",
        title: "Câu điều kiện loại 2 (Conditional Type 2)",
        level: "Nâng cao",
        definition: "Câu điều kiện diễn tả sự việc KHÔNG CÓ THẬT ở hiện tại.",
        formulas: [
            {
                label: "Cấu trúc If",
                items: [
                    "If + S + V2/ed, S + would/could + V(inf)"
                ]
            }
        ],
        usages: ["Dùng để ước ao một sự kiện trái ngược với hiện thực."],
        signals: ["If I WERE you... Mọi chủ ngữ đều dùng WERE cho To Be trong mđ If."],
        quiz: [
            { q: "If I ___ a bird, I would fly.", options: ["am", "was", "were", "be"], answer: "were" },
            { q: "If he ___ harder, he would pass.", options: ["study", "studies", "studied", "studying"], answer: "studied" },
            { q: "I would buy it if I ___ rich.", options: ["am", "was", "were", "have"], answer: "were" },
            { q: "If she knew the truth, she ___ cry.", options: ["will", "would", "is", "can"], answer: "would" },
            { q: "We ___ travel if we had money.", options: ["will", "would", "can", "are"], answer: "would" }
        ]
    },
    {
        id: "g14",
        title: "Câu tường thuật (Reported Speech)",
        level: "Nâng cao",
        definition: "Cách kể lại lời người khác nói (Gián tiếp) mà không trích dẫn trực tiếp trong ngoặc kép.",
        formulas: [
            {
                label: "Nguyên tắc Lùi Thì",
                items: [
                    "Hiện tại đơn -> Quá khứ đơn",
                    "Will -> Would",
                    "Now -> Then",
                    "Yesterday -> The day before"
                ]
            }
        ],
        usages: ["Thay đổi đại từ, lùi thì thời, và đổi trạng từ thời gian/nơi chốn."],
        signals: ["He said that, She told me that..."],
        quiz: [
            { q: "He said that he ___ tired.", options: ["is", "am", "was", "were"], answer: "was" },
            { q: "She told me she ___ call me later.", options: ["will", "would", "can", "is"], answer: "would" },
            { q: "John said he liked ___ book.", options: ["this", "that", "these", "here"], answer: "that" },
            { q: "They said they were coming ___.", options: ["tomorrow", "the next day", "yesterday", "now"], answer: "the next day" },
            { q: "She said, 'I live in HN' -> She said she ___ in HN.", options: ["live", "lives", "lived", "living"], answer: "lived" }
        ]
    },
    {
        id: "g15",
        title: "Câu điều ước (Wish Sentences)",
        level: "Nâng cao",
        definition: "Dùng để diễn đạt sự tiếc nuối hoặc mong muốn thay đổi 1 việc ở Hiện Tại hoặc Quá Khứ.",
        formulas: [
            {
                label: "Cấu trúc S + Wish",
                items: [
                    "Ước ở hiện tại: S + wish + S + V2/ed / were",
                    "Ước ở quá khứ: S + wish + S + had + V3/ed"
                ]
            }
        ],
        usages: ["Ước điều ngược với sự thật."],
        signals: ["I wish I had... Mệnh đề sau wish LUÔN lùi 1 thì."],
        quiz: [
            { q: "I wish I ___ a king.", options: ["am", "was", "were", "is"], answer: "were" },
            { q: "She wishes she ___ the answer now.", options: ["know", "knows", "knew", "known"], answer: "knew" },
            { q: "I wish I ___ that car yesterday.", options: ["buy", "bought", "had bought", "buying"], answer: "had bought" },
            { q: "We wish it ___ stop raining.", options: ["will", "would", "is", "did"], answer: "would" },
            { q: "He wishes he ___ taller.", options: ["is", "was", "were", "did"], answer: "were" }
        ]
    },
    {
        id: "g16",
        title: "Câu bị động với Modal Verbs",
        level: "Nâng cao",
        definition: "Cấu trúc bị động đi kèm các Động từ khuyết thiếu.",
        formulas: [
            {
                label: "Cấu trúc (Can, Must, Should, May)",
                items: [
                    "S + modal + BE + V3/ed"
                ]
            }
        ],
        usages: ["Khi cần kết hợp ý nghĩa Mệnh lệnh (Must) hoặc Khả năng (Can) vào câu bị động."],
        signals: ["Can be done, Must be finished."],
        quiz: [
            { q: "The work must ___ today.", options: ["finish", "finished", "be finished", "be finish"], answer: "be finished" },
            { q: "This problem can ___ easily.", options: ["solve", "solved", "be solved", "is solved"], answer: "be solved" },
            { q: "Vegetables should ___ every day.", options: ["eat", "ate", "be eaten", "eaten"], answer: "be eaten" },
            { q: "The rules must ___ strictly.", options: ["follow", "be followed", "following", "follows"], answer: "be followed" },
            { q: "It may ___ tomorrow.", options: ["do", "done", "be done", "is done"], answer: "be done" }
        ]
    }
];
