export interface Vocab {
    id: string;
    word: string;
    phonetic: string;
    meaning: string;
    topic: string;
}

export const vocabDb: Record<number, Vocab[]> = {
    1: [
        { id: "v1_0", word: "Cat", phonetic: "/kæt/", meaning: "Con mèo", topic: "Animals" },
        { id: "v1_1", word: "Dog", phonetic: "/dɒɡ/", meaning: "Con chó", topic: "Animals" },
        { id: "v1_2", word: "Apple", phonetic: "/ˈæp.əl/", meaning: "Quả táo", topic: "Food" },
        { id: "v1_3", word: "Banana", phonetic: "/bəˈnɑː.nə/", meaning: "Quả chuối", topic: "Food" },
        { id: "v1_4", word: "Book", phonetic: "/bʊk/", meaning: "Quyển sách", topic: "School" },
        { id: "v1_5", word: "Pen", phonetic: "/pen/", meaning: "Cái bút", topic: "School" },
        { id: "v1_6", word: "Sun", phonetic: "/sʌn/", meaning: "Mặt trời", topic: "Nature" },
        { id: "v1_7", word: "Moon", phonetic: "/muːn/", meaning: "Mặt trăng", topic: "Nature" },
        { id: "v1_8", word: "Happy", phonetic: "/ˈhæp.i/", meaning: "Vui vẻ", topic: "Emotions" },
        { id: "v1_9", word: "Sad", phonetic: "/sæd/", meaning: "Buồn bã", topic: "Emotions" },
        { id: "v1_10", word: "Red", phonetic: "/red/", meaning: "Màu đỏ", topic: "Colors" },
        { id: "v1_11", word: "Blue", phonetic: "/bluː/", meaning: "Màu xanh dương", topic: "Colors" }
    ],
    2: [
        { id: "v2_0", word: "Teacher", phonetic: "/ˈtiː.tʃər/", meaning: "Giáo viên", topic: "School" },
        { id: "v2_1", word: "Student", phonetic: "/ˈstjuː.dənt/", meaning: "Học sinh", topic: "School" },
        { id: "v2_2", word: "Water", phonetic: "/ˈwɔː.tər/", meaning: "Nước uống", topic: "Food" },
        { id: "v2_3", word: "Milk", phonetic: "/mɪlk/", meaning: "Sữa", topic: "Food" },
        { id: "v2_4", word: "Father", phonetic: "/ˈfɑː.ðər/", meaning: "Bố", topic: "Family" },
        { id: "v2_5", word: "Mother", phonetic: "/ˈmʌð.ər/", meaning: "Mẹ", topic: "Family" },
        { id: "v2_6", word: "House", phonetic: "/haʊs/", meaning: "Ngôi nhà", topic: "Places" },
        { id: "v2_7", word: "Tree", phonetic: "/triː/", meaning: "Cái cây", topic: "Nature" },
        { id: "v2_8", word: "Run", phonetic: "/rʌn/", meaning: "Chạy", topic: "Actions" },
        { id: "v2_9", word: "Jump", phonetic: "/dʒʌmp/", meaning: "Nhảy", topic: "Actions" },
        { id: "v2_10", word: "Bird", phonetic: "/bɜːd/", meaning: "Con chim", topic: "Animals" },
        { id: "v2_11", word: "Fish", phonetic: "/fɪʃ/", meaning: "Con cá", topic: "Animals" }
    ],
    3: [
        { id: "v3_0", word: "Hospital", phonetic: "/ˈhɒs.pɪ.təl/", meaning: "Bệnh viện", topic: "Places" },
        { id: "v3_1", word: "Library", phonetic: "/ˈlaɪ.brər.i/", meaning: "Thư viện", topic: "Places" },
        { id: "v3_2", word: "Beautiful", phonetic: "/ˈbjuː.tɪ.fəl/", meaning: "Xinh đẹp", topic: "Adjectives" },
        { id: "v3_3", word: "Strong", phonetic: "/strɒŋ/", meaning: "Khỏe mạnh", topic: "Adjectives" },
        { id: "v3_4", word: "Breakfast", phonetic: "/ˈbrek.fəst/", meaning: "Bữa sáng", topic: "Food" },
        { id: "v3_5", word: "Dinner", phonetic: "/ˈdɪn.ər/", meaning: "Bữa tối", topic: "Food" },
        { id: "v3_6", word: "Swim", phonetic: "/swɪm/", meaning: "Bơi lội", topic: "Sports" },
        { id: "v3_7", word: "Play", phonetic: "/pleɪ/", meaning: "Chơi", topic: "Actions" },
        { id: "v3_8", word: "Elephant", phonetic: "/ˈel.ɪ.fənt/", meaning: "Con voi", topic: "Animals" },
        { id: "v3_9", word: "Tiger", phonetic: "/ˈtaɪ.ɡər/", meaning: "Con hổ", topic: "Animals" },
        { id: "v3_10", word: "Monday", phonetic: "/ˈmʌn.deɪ/", meaning: "Thứ Hai", topic: "Time" },
        { id: "v3_11", word: "Sunday", phonetic: "/ˈsʌn.deɪ/", meaning: "Chủ Nhật", topic: "Time" }
    ],
    4: [
        { id: "v4_0", word: "Computer", phonetic: "/kəmˈpjuː.tər/", meaning: "Máy tính", topic: "Technology" },
        { id: "v4_1", word: "Internet", phonetic: "/ˈɪn.tə.net/", meaning: "Mạng internet", topic: "Technology" },
        { id: "v4_2", word: "Science", phonetic: "/ˈsaɪ.əns/", meaning: "Khoa học", topic: "School" },
        { id: "v4_3", word: "History", phonetic: "/ˈhɪs.tər.i/", meaning: "Lịch sử", topic: "School" },
        { id: "v4_4", word: "Mountain", phonetic: "/ˈmaʊn.tɪn/", meaning: "Ngọn núi", topic: "Nature" },
        { id: "v4_5", word: "River", phonetic: "/ˈrɪv.ər/", meaning: "Dòng sông", topic: "Nature" },
        { id: "v4_6", word: "Summer", phonetic: "/ˈsʌm.ər/", meaning: "Mùa hè", topic: "Time" },
        { id: "v4_7", word: "Winter", phonetic: "/ˈwɪn.tər/", meaning: "Mùa đông", topic: "Time" },
        { id: "v4_8", word: "Football", phonetic: "/ˈfʊt.bɔːl/", meaning: "Bóng đá", topic: "Sports" },
        { id: "v4_9", word: "Tennis", phonetic: "/ˈten.ɪs/", meaning: "Quần vợt", topic: "Sports" },
        { id: "v4_10", word: "Always", phonetic: "/ˈɔːl.weɪz/", meaning: "Luôn luôn", topic: "Adverbs" },
        { id: "v4_11", word: "Never", phonetic: "/ˈnev.ər/", meaning: "Không bao giờ", topic: "Adverbs" }
    ],
    5: [
        { id: "v5_0", word: "Environment", phonetic: "/ɪnˈvaɪ.rən.mənt/", meaning: "Môi trường", topic: "Nature" },
        { id: "v5_1", word: "Pollution", phonetic: "/pəˈluː.ʃən/", meaning: "Sự ô nhiễm", topic: "Nature" },
        { id: "v5_2", word: "Friendship", phonetic: "/ˈfrend.ʃɪp/", meaning: "Tình bạn", topic: "Society" },
        { id: "v5_3", word: "Neighbor", phonetic: "/ˈneɪ.bər/", meaning: "Hàng xóm", topic: "People" },
        { id: "v5_4", word: "Interesting", phonetic: "/ˈɪn.trəs.tɪŋ/", meaning: "Thú vị", topic: "Adjectives" },
        { id: "v5_5", word: "Boring", phonetic: "/ˈbɔː.rɪŋ/", meaning: "Nhàm chán", topic: "Adjectives" },
        { id: "v5_6", word: "Celebrate", phonetic: "/ˈsel.ə.breɪt/", meaning: "Kỷ niệm / Ăn mừng", topic: "Events" },
        { id: "v5_7", word: "Festival", phonetic: "/ˈfes.tɪ.vəl/", meaning: "Lễ hội", topic: "Events" },
        { id: "v5_8", word: "Dictionary", phonetic: "/ˈdɪk.ʃən.ər.i/", meaning: "Từ điển", topic: "Education" },
        { id: "v5_9", word: "Knowledge", phonetic: "/ˈnɒl.ɪdʒ/", meaning: "Kiến thức", topic: "Education" },
        { id: "v5_10", word: "Delicious", phonetic: "/dɪˈlɪʃ.əs/", meaning: "Ngon miệng", topic: "Adjectives" },
        { id: "v5_11", word: "Terrible", phonetic: "/ˈter.ə.bəl/", meaning: "Kinh khủng", topic: "Adjectives" }
    ],
    6: [
        { id: "v6_0", word: "Volunteer", phonetic: "/ˌvɒl.ənˈtɪər/", meaning: "Tình nguyện viên", topic: "Society" },
        { id: "v6_1", word: "Community", phonetic: "/kəˈmjuː.nə.ti/", meaning: "Cộng đồng", topic: "Society" },
        { id: "v6_2", word: "Confident", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "Tự tin", topic: "Personality" },
        { id: "v6_3", word: "Shy", phonetic: "/ʃaɪ/", meaning: "Ngại ngùng", topic: "Personality" },
        { id: "v6_4", word: "Advantage", phonetic: "/ədˈvɑːn.tɪdʒ/", meaning: "Lợi thế", topic: "Concepts" },
        { id: "v6_5", word: "Disadvantage", phonetic: "/ˌdɪs.ədˈvɑːn.tɪdʒ/", meaning: "Bất lợi", topic: "Concepts" },
        { id: "v6_6", word: "Tradition", phonetic: "/trəˈdɪʃ.ən/", meaning: "Truyền thống", topic: "Culture" },
        { id: "v6_7", word: "Custom", phonetic: "/ˈkʌs.təm/", meaning: "Phong tục", topic: "Culture" },
        { id: "v6_8", word: "Energy", phonetic: "/ˈen.ə.dʒi/", meaning: "Năng lượng", topic: "Science" },
        { id: "v6_9", word: "Solar", phonetic: "/ˈsəʊ.lər/", meaning: "Thuộc về mặt trời", topic: "Science" },
        { id: "v6_10", word: "Provide", phonetic: "/prəˈvaɪd/", meaning: "Cung cấp", topic: "Verbs" },
        { id: "v6_11", word: "Receive", phonetic: "/rɪˈsiːv/", meaning: "Nhận được", topic: "Verbs" }
    ],
    7: [
        { id: "v7_0", word: "Transportation", phonetic: "/ˌtræn.spɔːˈteɪ.ʃən/", meaning: "Giao thông vận tải", topic: "Travel" },
        { id: "v7_1", word: "Vehicle", phonetic: "/ˈvɪə.kəl/", meaning: "Bản lề / Phương tiện", topic: "Travel" },
        { id: "v7_2", word: "Renewable", phonetic: "/rɪˈnjuː.ə.bəl/", meaning: "Có thể tái tạo", topic: "Environment" },
        { id: "v7_3", word: "Protect", phonetic: "/prəˈtekt/", meaning: "Bảo vệ", topic: "Environment" },
        { id: "v7_4", word: "Convenient", phonetic: "/kənˈviː.ni.ənt/", meaning: "Tiện lợi", topic: "Adjectives" },
        { id: "v7_5", word: "Complicated", phonetic: "/ˈkɒm.plɪ.keɪ.tɪd/", meaning: "Phức tạp", topic: "Adjectives" },
        { id: "v7_6", word: "Festival", phonetic: "/ˈfes.tɪ.vəl/", meaning: "Lễ hội", topic: "Culture" },
        { id: "v7_7", word: "Exhibition", phonetic: "/ˌek.sɪˈbɪʃ.ən/", meaning: "Triển lãm", topic: "Art" },
        { id: "v7_8", word: "Healthcare", phonetic: "/ˈhelθ.keər/", meaning: "Chăm sóc sức khỏe", topic: "Health" },
        { id: "v7_9", word: "Disease", phonetic: "/dɪˈziːz/", meaning: "Căn bệnh", topic: "Health" },
        { id: "v7_10", word: "Improve", phonetic: "/ɪmˈpruːv/", meaning: "Cải thiện", topic: "Verbs" },
        { id: "v7_11", word: "Encourage", phonetic: "/ɪnˈkʌr.ɪdʒ/", meaning: "Khuyến khích", topic: "Verbs" }
    ],
    8: [
        { id: "v8_0", word: "Fascinating", phonetic: "/ˈfæs.ɪ.neɪ.tɪŋ/", meaning: "Vô cùng hấp dẫn", topic: "Adjectives" },
        { id: "v8_1", word: "Spectacular", phonetic: "/spekˈtæk.jə.lər/", meaning: "Ngoạn mục", topic: "Adjectives" },
        { id: "v8_2", word: "Heritage", phonetic: "/ˈher.ɪ.tɪdʒ/", meaning: "Di sản", topic: "Culture" },
        { id: "v8_3", word: "Monument", phonetic: "/ˈmɒn.jə.mənt/", meaning: "Đài kỷ niệm", topic: "Culture" },
        { id: "v8_4", word: "Disaster", phonetic: "/dɪˈzɑː.stər/", meaning: "Thảm họa", topic: "Nature" },
        { id: "v8_5", word: "Earthquake", phonetic: "/ˈɜːθ.kweɪk/", meaning: "Động đất", topic: "Nature" },
        { id: "v8_6", word: "Communicate", phonetic: "/kəˈmjuː.nɪ.keɪt/", meaning: "Giao tiếp", topic: "Society" },
        { id: "v8_7", word: "Interact", phonetic: "/ˌɪn.təˈrækt/", meaning: "Tương tác", topic: "Society" },
        { id: "v8_8", word: "Experience", phonetic: "/ɪkˈspɪə.ri.əns/", meaning: "Kinh nghiệm / Trải nghiệm", topic: "Concepts" },
        { id: "v8_9", word: "Challenge", phonetic: "/ˈtʃæl.ɪndʒ/", meaning: "Thử thách", topic: "Concepts" },
        { id: "v8_10", word: "Determine", phonetic: "/dɪˈtɜː.mɪn/", meaning: "Xác định / Quyết tâm", topic: "Verbs" },
        { id: "v8_11", word: "Achieve", phonetic: "/əˈtʃiːv/", meaning: "Đạt được", topic: "Verbs" }
    ],
    9: [
        { id: "v9_0", word: "Sustainable", phonetic: "/səˈsteɪ.nə.bəl/", meaning: "Bền vững", topic: "Environment" },
        { id: "v9_1", word: "Reservation", phonetic: "/ˌrez.əˈveɪ.ʃən/", meaning: "Sự đặt chỗ trước", topic: "Travel" },
        { id: "v9_2", word: "Destination", phonetic: "/ˌdes.tɪˈneɪ.ʃən/", meaning: "Điểm đến", topic: "Travel" },
        { id: "v9_3", word: "Bilingual", phonetic: "/baɪˈlɪŋ.ɡwəl/", meaning: "Song ngữ", topic: "Education" },
        { id: "v9_4", word: "Fluent", phonetic: "/ˈfluː.ənt/", meaning: "Trôi chảy", topic: "Education" },
        { id: "v9_5", word: "Inspiration", phonetic: "/ˌɪn.spɪˈreɪ.ʃən/", meaning: "Nguồn cảm hứng", topic: "Art" },
        { id: "v9_6", word: "Masterpiece", phonetic: "/ˈmɑː.stə.piːs/", meaning: "Kiệt tác", topic: "Art" },
        { id: "v9_7", word: "Generation", phonetic: "/ˌdʒen.əˈreɪ.ʃən/", meaning: "Thế hệ", topic: "Society" },
        { id: "v9_8", word: "Population", phonetic: "/ˌpɒp.jəˈleɪ.ʃən/", meaning: "Dân số", topic: "Society" },
        { id: "v9_9", word: "Maintain", phonetic: "/meɪnˈteɪn/", meaning: "Duy trì", topic: "Verbs" },
        { id: "v9_10", word: "Overcome", phonetic: "/ˌəʊ.vəˈkʌm/", meaning: "Vượt qua", topic: "Verbs" },
        { id: "v9_11", word: "Significant", phonetic: "/sɪɡˈnɪf.ɪ.kənt/", meaning: "Đáng kể", topic: "Adjectives" }
    ],
    10: [
        { id: "v10_0", word: "Entrepreneur", phonetic: "/ˌɒn.trə.prəˈnɜːr/", meaning: "Doanh nhân", topic: "Business" },
        { id: "v10_1", word: "Investment", phonetic: "/ɪnˈvest.mənt/", meaning: "Sự đầu tư", topic: "Business" },
        { id: "v10_2", word: "Revolution", phonetic: "/ˌrev.əˈluː.ʃən/", meaning: "Cuộc cách mạng", topic: "History" },
        { id: "v10_3", word: "Independence", phonetic: "/ˌɪn.dɪˈpen.dəns/", meaning: "Sự độc lập", topic: "History" },
        { id: "v10_4", word: "Biodiversity", phonetic: "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/", meaning: "Sự đa dạng sinh học", topic: "Science" },
        { id: "v10_5", word: "Ecosystem", phonetic: "/ˈiː.kəʊˌsɪs.təm/", meaning: "Hệ sinh thái", topic: "Science" },
        { id: "v10_6", word: "Sponsor", phonetic: "/ˈspɒn.sər/", meaning: "Tài trợ / Nhà tài trợ", topic: "Events" },
        { id: "v10_7", word: "Tournament", phonetic: "/ˈtʊə.nə.mənt/", meaning: "Giải đấu", topic: "Events" },
        { id: "v10_8", word: "Contribute", phonetic: "/kənˈtrɪb.juːt/", meaning: "Đóng góp", topic: "Verbs" },
        { id: "v10_9", word: "Acknowledge", phonetic: "/əkˈnɒl.ɪdʒ/", meaning: "Công nhận", topic: "Verbs" },
        { id: "v10_10", word: "Vital", phonetic: "/ˈvaɪ.təl/", meaning: "Thiết yếu", topic: "Adjectives" },
        { id: "v10_11", word: "Crucial", phonetic: "/ˈkruː.ʃəl/", meaning: "Quan trọng / Quyết định", topic: "Adjectives" }
    ],
    11: [
        { id: "v11_0", word: "Infrastructure", phonetic: "/ˈɪn.frəˌstrʌk.tʃər/", meaning: "Cơ sở hạ tầng", topic: "Society" },
        { id: "v11_1", word: "Urbanization", phonetic: "/ˌɜː.bən.aɪˈzeɪ.ʃən/", meaning: "Sự đô thị hóa", topic: "Society" },
        { id: "v11_2", word: "Hypothesis", phonetic: "/haɪˈpɒθ.ə.sɪs/", meaning: "Giả thuyết", topic: "Academic" },
        { id: "v11_3", word: "Phenomenon", phonetic: "/fəˈnɒm.ɪ.nən/", meaning: "Hiện tượng", topic: "Academic" },
        { id: "v11_4", word: "Demographic", phonetic: "/ˌdem.əˈɡræf.ɪk/", meaning: "Nhân khẩu học", topic: "Geography" },
        { id: "v11_5", word: "Atmosphere", phonetic: "/ˈæt.mə.sfɪər/", meaning: "Bầu khí quyển", topic: "Geography" },
        { id: "v11_6", word: "Innovative", phonetic: "/ˈɪn.ə.və.tɪv/", meaning: "Có tính đổi mới", topic: "Adjectives" },
        { id: "v11_7", word: "Conservative", phonetic: "/kənˈsɜː.və.tɪv/", meaning: "Bảo thủ", topic: "Adjectives" },
        { id: "v11_8", word: "Establish", phonetic: "/ɪˈstæb.lɪʃ/", meaning: "Thành lập", topic: "Verbs" },
        { id: "v11_9", word: "Implement", phonetic: "/ˈɪm.plɪ.ment/", meaning: "Thi hành / Thực hiện", topic: "Verbs" },
        { id: "v11_10", word: "Compulsory", phonetic: "/kəmˈpʌl.sər.i/", meaning: "Bắt buộc", topic: "Education" },
        { id: "v11_11", word: "Curriculum", phonetic: "/kəˈrɪk.jə.ləm/", meaning: "Chương trình giảng dạy", topic: "Education" }
    ],
    12: [
        { id: "v12_0", word: "Alleviate", phonetic: "/əˈliː.vi.eɪt/", meaning: "Làm giảm bớt", topic: "Formal Verbs" },
        { id: "v12_1", word: "Exacerbate", phonetic: "/ɪɡˈzæs.ə.beɪt/", meaning: "Làm trầm trọng thêm", topic: "Formal Verbs" },
        { id: "v12_2", word: "Paradigm", phonetic: "/ˈpær.ə.daɪm/", meaning: "Mô hình", topic: "Academic" },
        { id: "v12_3", word: "Ubiquitous", phonetic: "/juːˈbɪk.wɪ.təs/", meaning: "Khắp mọi nơi", topic: "Advanced Adjectives" },
        { id: "v12_4", word: "Metropolitan", phonetic: "/ˌmet.rəˈpɒl.ɪ.tən/", meaning: "Thuộc vùng đô thị", topic: "Geography" },
        { id: "v12_5", word: "Cosmopolitan", phonetic: "/ˌkɒz.məˈpɒl.ɪ.tən/", meaning: "Mang tính quốc tế", topic: "Geography" },
        { id: "v12_6", word: "Implication", phonetic: "/ˌɪm.plɪˈkeɪ.ʃən/", meaning: "Hệ lụy / Ẩn ý", topic: "Concepts" },
        { id: "v12_7", word: "Perspective", phonetic: "/pəˈspek.tɪv/", meaning: "Góc nhìn", topic: "Concepts" },
        { id: "v12_8", word: "Incorporate", phonetic: "/ɪnˈkɔː.pər.eɪt/", meaning: "Sát nhập / Kết hợp", topic: "Verbs" },
        { id: "v12_9", word: "Facilitate", phonetic: "/fəˈsɪl.ɪ.teɪt/", meaning: "Tạo điều kiện thuận lợi", topic: "Verbs" },
        { id: "v12_10", word: "Inevitable", phonetic: "/ɪˈnev.ɪ.tə.bəl/", meaning: "Không thể tránh khỏi", topic: "Adjectives" },
        { id: "v12_11", word: "Profound", phonetic: "/prəˈfaʊnd/", meaning: "Sâu sắc / Uyên thâm", topic: "Adjectives" }
    ]
};
