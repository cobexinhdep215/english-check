export interface TopicContent {
    id: string;
    title: string;
    theory: string[];
    quiz: {
        question: string;
        options: string[];
        answer: string;
    }[];
}

export const topicsDb: Record<string, TopicContent> = {
    objects: {
        id: "objects",
        title: "Tân Ngữ (Objects) là gì?",
        theory: [
            "Tân ngữ là từ hoăc cụm từ đứng sau động từ để chỉ đối tượng chịu tác động của hành động đó.",
            "Có hai loại tân ngữ chính: Tân ngữ trực tiếp (Direct Object) và Tân ngữ gián tiếp (Indirect Object).",
            "Ví dụ 1: I bought a book. ('a book' là tân ngữ trực tiếp chịu tác động của 'bought').",
            "Ví dụ 2: She gave me a gift. ('me' là tân ngữ gián tiếp, 'a gift' là tân ngữ trực tiếp).",
            "Đại từ làm tân ngữ (Object Pronouns): me, you, him, her, it, us, them."
        ],
        quiz: [
            { question: "Xác định tân ngữ trong câu: 'He kicked the ball.'", options: ["He", "kicked", "the ball", "Không có tân ngữ"], answer: "the ball" },
            { question: "Trong câu 'I love her', từ nào là tân ngữ?", options: ["I", "love", "her", "Không từ nào"], answer: "her" },
            { question: "Đại từ tân ngữ của 'We' là gì?", options: ["Us", "Our", "Them", "Ourselves"], answer: "Us" }
        ]
    },
    auxiliary: {
        id: "auxiliary",
        title: "Trợ Động Từ (Auxiliary Verbs)",
        theory: [
            "Trợ động từ là động từ đi kèm với động từ chính để tạo thành các thì, thể bị động, câu hỏi hoặc câu phủ định.",
            "3 trợ động từ cơ bản nhất: Be (am/is/are/was/were), Do (do/does/did), Have (have/has/had).",
            "Trợ động từ khuyết thiếu (Modal verbs): can, could, will, would, shall, should, may, might, must.",
            "Ví dụ: She DOES NOT like apples. (does là trợ động từ dùng trong câu phủ định thì Hiện Tại Đơn).",
            "Ví dụ: I HAVE finished my target. (have là trợ động từ tạo nên thì Hiện Tại Hoàn Thành)."
        ],
        quiz: [
            { question: "Chọn trợ động từ phù hợp: 'Where ___ you go last night?'", options: ["do", "did", "have", "were"], answer: "did" },
            { question: "Trong câu 'She is sleeping', từ 'is' đóng vai trò gì?", options: ["Động từ chính", "Trợ động từ", "Tân ngữ", "Giới từ"], answer: "Trợ động từ" },
            { question: "Điền trợ động từ: 'I ___ not like playing tennis.'", options: ["am", "is", "do", "have"], answer: "do" }
        ]
    },
    prepositions: {
        id: "prepositions",
        title: "Giới từ Cơ Bản (Prepositions)",
        theory: [
            "Giới từ dùng để chỉ sự liên quan giữa hai từ trong câu, phổ biến nhất là giới từ chỉ vị trí và thời gian.",
            "IN (Trong): dùng cho tháng, năm, mùa, quốc gia, phòng ở. (Ví dụ: in 1990, in summer, in Vietnam).",
            "ON (Trên): dùng cho ngày cụ thể trong tuần, ngày tháng năm, các bề mặt. (Ví dụ: on Monday, on July 4th, on the table).",
            "AT (Tại): dùng cho giờ giấc chính xác, dịp lễ, địa điểm cụ thể mang tính sự kiện. (Ví dụ: at 6 AM, at Christmas, at the cinema)."
        ],
        quiz: [
            { question: "We have an English test ___ Monday.", options: ["in", "at", "on", "to"], answer: "on" },
            { question: "She was born ___ 2010.", options: ["in", "at", "on", "from"], answer: "in" },
            { question: "The meeting will start ___ 9:00 AM.", options: ["in", "on", "at", "by"], answer: "at" }
        ]
    }
};
