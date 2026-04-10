const fs = require('fs');
const path = require('path');

console.log("Generating highly curated English-Vietnamese dictionary...");

const curatedData = {
    1: [
        { word: "Cat", phonetic: "/kæt/", meaning: "Con mèo", topic: "Animals" },
        { word: "Dog", phonetic: "/dɒɡ/", meaning: "Con chó", topic: "Animals" },
        { word: "Apple", phonetic: "/ˈæp.əl/", meaning: "Quả táo", topic: "Food" },
        { word: "Banana", phonetic: "/bəˈnɑː.nə/", meaning: "Quả chuối", topic: "Food" },
        { word: "Book", phonetic: "/bʊk/", meaning: "Quyển sách", topic: "School" },
        { word: "Pen", phonetic: "/pen/", meaning: "Cái bút", topic: "School" },
        { word: "Sun", phonetic: "/sʌn/", meaning: "Mặt trời", topic: "Nature" },
        { word: "Moon", phonetic: "/muːn/", meaning: "Mặt trăng", topic: "Nature" },
        { word: "Happy", phonetic: "/ˈhæp.i/", meaning: "Vui vẻ", topic: "Emotions" },
        { word: "Sad", phonetic: "/sæd/", meaning: "Buồn bã", topic: "Emotions" },
        { word: "Red", phonetic: "/red/", meaning: "Màu đỏ", topic: "Colors" },
        { word: "Blue", phonetic: "/bluː/", meaning: "Màu xanh dương", topic: "Colors" }
    ],
    2: [
        { word: "Teacher", phonetic: "/ˈtiː.tʃər/", meaning: "Giáo viên", topic: "School" },
        { word: "Student", phonetic: "/ˈstjuː.dənt/", meaning: "Học sinh", topic: "School" },
        { word: "Water", phonetic: "/ˈwɔː.tər/", meaning: "Nước uống", topic: "Food" },
        { word: "Milk", phonetic: "/mɪlk/", meaning: "Sữa", topic: "Food" },
        { word: "Father", phonetic: "/ˈfɑː.ðər/", meaning: "Bố", topic: "Family" },
        { word: "Mother", phonetic: "/ˈmʌð.ər/", meaning: "Mẹ", topic: "Family" },
        { word: "House", phonetic: "/haʊs/", meaning: "Ngôi nhà", topic: "Places" },
        { word: "Tree", phonetic: "/triː/", meaning: "Cái cây", topic: "Nature" },
        { word: "Run", phonetic: "/rʌn/", meaning: "Chạy", topic: "Actions" },
        { word: "Jump", phonetic: "/dʒʌmp/", meaning: "Nhảy", topic: "Actions" },
        { word: "Bird", phonetic: "/bɜːd/", meaning: "Con chim", topic: "Animals" },
        { word: "Fish", phonetic: "/fɪʃ/", meaning: "Con cá", topic: "Animals" }
    ],
    3: [
        { word: "Hospital", phonetic: "/ˈhɒs.pɪ.təl/", meaning: "Bệnh viện", topic: "Places" },
        { word: "Library", phonetic: "/ˈlaɪ.brər.i/", meaning: "Thư viện", topic: "Places" },
        { word: "Beautiful", phonetic: "/ˈbjuː.tɪ.fəl/", meaning: "Xinh đẹp", topic: "Adjectives" },
        { word: "Strong", phonetic: "/strɒŋ/", meaning: "Khỏe mạnh", topic: "Adjectives" },
        { word: "Breakfast", phonetic: "/ˈbrek.fəst/", meaning: "Bữa sáng", topic: "Food" },
        { word: "Dinner", phonetic: "/ˈdɪn.ər/", meaning: "Bữa tối", topic: "Food" },
        { word: "Swim", phonetic: "/swɪm/", meaning: "Bơi lội", topic: "Sports" },
        { word: "Play", phonetic: "/pleɪ/", meaning: "Chơi", topic: "Actions" },
        { word: "Elephant", phonetic: "/ˈel.ɪ.fənt/", meaning: "Con voi", topic: "Animals" },
        { word: "Tiger", phonetic: "/ˈtaɪ.ɡər/", meaning: "Con hổ", topic: "Animals" },
        { word: "Monday", phonetic: "/ˈmʌn.deɪ/", meaning: "Thứ Hai", topic: "Time" },
        { word: "Sunday", phonetic: "/ˈsʌn.deɪ/", meaning: "Chủ Nhật", topic: "Time" }
    ],
    4: [
        { word: "Computer", phonetic: "/kəmˈpjuː.tər/", meaning: "Máy tính", topic: "Technology" },
        { word: "Internet", phonetic: "/ˈɪn.tə.net/", meaning: "Mạng internet", topic: "Technology" },
        { word: "Science", phonetic: "/ˈsaɪ.əns/", meaning: "Khoa học", topic: "School" },
        { word: "History", phonetic: "/ˈhɪs.tər.i/", meaning: "Lịch sử", topic: "School" },
        { word: "Mountain", phonetic: "/ˈmaʊn.tɪn/", meaning: "Ngọn núi", topic: "Nature" },
        { word: "River", phonetic: "/ˈrɪv.ər/", meaning: "Dòng sông", topic: "Nature" },
        { word: "Summer", phonetic: "/ˈsʌm.ər/", meaning: "Mùa hè", topic: "Time" },
        { word: "Winter", phonetic: "/ˈwɪn.tər/", meaning: "Mùa đông", topic: "Time" },
        { word: "Football", phonetic: "/ˈfʊt.bɔːl/", meaning: "Bóng đá", topic: "Sports" },
        { word: "Tennis", phonetic: "/ˈten.ɪs/", meaning: "Quần vợt", topic: "Sports" },
        { word: "Always", phonetic: "/ˈɔːl.weɪz/", meaning: "Luôn luôn", topic: "Adverbs" },
        { word: "Never", phonetic: "/ˈnev.ər/", meaning: "Không bao giờ", topic: "Adverbs" }
    ],
    5: [
        { word: "Environment", phonetic: "/ɪnˈvaɪ.rən.mənt/", meaning: "Môi trường", topic: "Nature" },
        { word: "Pollution", phonetic: "/pəˈluː.ʃən/", meaning: "Sự ô nhiễm", topic: "Nature" },
        { word: "Friendship", phonetic: "/ˈfrend.ʃɪp/", meaning: "Tình bạn", topic: "Society" },
        { word: "Neighbor", phonetic: "/ˈneɪ.bər/", meaning: "Hàng xóm", topic: "People" },
        { word: "Interesting", phonetic: "/ˈɪn.trəs.tɪŋ/", meaning: "Thú vị", topic: "Adjectives" },
        { word: "Boring", phonetic: "/ˈbɔː.rɪŋ/", meaning: "Nhàm chán", topic: "Adjectives" },
        { word: "Celebrate", phonetic: "/ˈsel.ə.breɪt/", meaning: "Kỷ niệm / Ăn mừng", topic: "Events" },
        { word: "Festival", phonetic: "/ˈfes.tɪ.vəl/", meaning: "Lễ hội", topic: "Events" },
        { word: "Dictionary", phonetic: "/ˈdɪk.ʃən.ər.i/", meaning: "Từ điển", topic: "Education" },
        { word: "Knowledge", phonetic: "/ˈnɒl.ɪdʒ/", meaning: "Kiến thức", topic: "Education" },
        { word: "Delicious", phonetic: "/dɪˈlɪʃ.əs/", meaning: "Ngon miệng", topic: "Adjectives" },
        { word: "Terrible", phonetic: "/ˈter.ə.bəl/", meaning: "Kinh khủng", topic: "Adjectives" }
    ],
    6: [
        { word: "Volunteer", phonetic: "/ˌvɒl.ənˈtɪər/", meaning: "Tình nguyện viên", topic: "Society" },
        { word: "Community", phonetic: "/kəˈmjuː.nə.ti/", meaning: "Cộng đồng", topic: "Society" },
        { word: "Confident", phonetic: "/ˈkɒn.fɪ.dənt/", meaning: "Tự tin", topic: "Personality" },
        { word: "Shy", phonetic: "/ʃaɪ/", meaning: "Ngại ngùng", topic: "Personality" },
        { word: "Advantage", phonetic: "/ədˈvɑːn.tɪdʒ/", meaning: "Lợi thế", topic: "Concepts" },
        { word: "Disadvantage", phonetic: "/ˌdɪs.ədˈvɑːn.tɪdʒ/", meaning: "Bất lợi", topic: "Concepts" },
        { word: "Tradition", phonetic: "/trəˈdɪʃ.ən/", meaning: "Truyền thống", topic: "Culture" },
        { word: "Custom", phonetic: "/ˈkʌs.təm/", meaning: "Phong tục", topic: "Culture" },
        { word: "Energy", phonetic: "/ˈen.ə.dʒi/", meaning: "Năng lượng", topic: "Science" },
        { word: "Solar", phonetic: "/ˈsəʊ.lər/", meaning: "Thuộc về mặt trời", topic: "Science" },
        { word: "Provide", phonetic: "/prəˈvaɪd/", meaning: "Cung cấp", topic: "Verbs" },
        { word: "Receive", phonetic: "/rɪˈsiːv/", meaning: "Nhận được", topic: "Verbs" }
    ],
    7: [
        { word: "Transportation", phonetic: "/ˌtræn.spɔːˈteɪ.ʃən/", meaning: "Giao thông vận tải", topic: "Travel" },
        { word: "Vehicle", phonetic: "/ˈvɪə.kəl/", meaning: "Bản lề / Phương tiện", topic: "Travel" },
        { word: "Renewable", phonetic: "/rɪˈnjuː.ə.bəl/", meaning: "Có thể tái tạo", topic: "Environment" },
        { word: "Protect", phonetic: "/prəˈtekt/", meaning: "Bảo vệ", topic: "Environment" },
        { word: "Convenient", phonetic: "/kənˈviː.ni.ənt/", meaning: "Tiện lợi", topic: "Adjectives" },
        { word: "Complicated", phonetic: "/ˈkɒm.plɪ.keɪ.tɪd/", meaning: "Phức tạp", topic: "Adjectives" },
        { word: "Festival", phonetic: "/ˈfes.tɪ.vəl/", meaning: "Lễ hội", topic: "Culture" },
        { word: "Exhibition", phonetic: "/ˌek.sɪˈbɪʃ.ən/", meaning: "Triển lãm", topic: "Art" },
        { word: "Healthcare", phonetic: "/ˈhelθ.keər/", meaning: "Chăm sóc sức khỏe", topic: "Health" },
        { word: "Disease", phonetic: "/dɪˈziːz/", meaning: "Căn bệnh", topic: "Health" },
        { word: "Improve", phonetic: "/ɪmˈpruːv/", meaning: "Cải thiện", topic: "Verbs" },
        { word: "Encourage", phonetic: "/ɪnˈkʌr.ɪdʒ/", meaning: "Khuyến khích", topic: "Verbs" }
    ],
    8: [
        { word: "Fascinating", phonetic: "/ˈfæs.ɪ.neɪ.tɪŋ/", meaning: "Vô cùng hấp dẫn", topic: "Adjectives" },
        { word: "Spectacular", phonetic: "/spekˈtæk.jə.lər/", meaning: "Ngoạn mục", topic: "Adjectives" },
        { word: "Heritage", phonetic: "/ˈher.ɪ.tɪdʒ/", meaning: "Di sản", topic: "Culture" },
        { word: "Monument", phonetic: "/ˈmɒn.jə.mənt/", meaning: "Đài kỷ niệm", topic: "Culture" },
        { word: "Disaster", phonetic: "/dɪˈzɑː.stər/", meaning: "Thảm họa", topic: "Nature" },
        { word: "Earthquake", phonetic: "/ˈɜːθ.kweɪk/", meaning: "Động đất", topic: "Nature" },
        { word: "Communicate", phonetic: "/kəˈmjuː.nɪ.keɪt/", meaning: "Giao tiếp", topic: "Society" },
        { word: "Interact", phonetic: "/ˌɪn.təˈrækt/", meaning: "Tương tác", topic: "Society" },
        { word: "Experience", phonetic: "/ɪkˈspɪə.ri.əns/", meaning: "Kinh nghiệm / Trải nghiệm", topic: "Concepts" },
        { word: "Challenge", phonetic: "/ˈtʃæl.ɪndʒ/", meaning: "Thử thách", topic: "Concepts" },
        { word: "Determine", phonetic: "/dɪˈtɜː.mɪn/", meaning: "Xác định / Quyết tâm", topic: "Verbs" },
        { word: "Achieve", phonetic: "/əˈtʃiːv/", meaning: "Đạt được", topic: "Verbs" }
    ],
    9: [
        { word: "Sustainable", phonetic: "/səˈsteɪ.nə.bəl/", meaning: "Bền vững", topic: "Environment" },
        { word: "Reservation", phonetic: "/ˌrez.əˈveɪ.ʃən/", meaning: "Sự đặt chỗ trước", topic: "Travel" },
        { word: "Destination", phonetic: "/ˌdes.tɪˈneɪ.ʃən/", meaning: "Điểm đến", topic: "Travel" },
        { word: "Bilingual", phonetic: "/baɪˈlɪŋ.ɡwəl/", meaning: "Song ngữ", topic: "Education" },
        { word: "Fluent", phonetic: "/ˈfluː.ənt/", meaning: "Trôi chảy", topic: "Education" },
        { word: "Inspiration", phonetic: "/ˌɪn.spɪˈreɪ.ʃən/", meaning: "Nguồn cảm hứng", topic: "Art" },
        { word: "Masterpiece", phonetic: "/ˈmɑː.stə.piːs/", meaning: "Kiệt tác", topic: "Art" },
        { word: "Generation", phonetic: "/ˌdʒen.əˈreɪ.ʃən/", meaning: "Thế hệ", topic: "Society" },
        { word: "Population", phonetic: "/ˌpɒp.jəˈleɪ.ʃən/", meaning: "Dân số", topic: "Society" },
        { word: "Maintain", phonetic: "/meɪnˈteɪn/", meaning: "Duy trì", topic: "Verbs" },
        { word: "Overcome", phonetic: "/ˌəʊ.vəˈkʌm/", meaning: "Vượt qua", topic: "Verbs" },
        { word: "Significant", phonetic: "/sɪɡˈnɪf.ɪ.kənt/", meaning: "Đáng kể", topic: "Adjectives" }
    ],
    10: [
        { word: "Entrepreneur", phonetic: "/ˌɒn.trə.prəˈnɜːr/", meaning: "Doanh nhân", topic: "Business" },
        { word: "Investment", phonetic: "/ɪnˈvest.mənt/", meaning: "Sự đầu tư", topic: "Business" },
        { word: "Revolution", phonetic: "/ˌrev.əˈluː.ʃən/", meaning: "Cuộc cách mạng", topic: "History" },
        { word: "Independence", phonetic: "/ˌɪn.dɪˈpen.dəns/", meaning: "Sự độc lập", topic: "History" },
        { word: "Biodiversity", phonetic: "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/", meaning: "Sự đa dạng sinh học", topic: "Science" },
        { word: "Ecosystem", phonetic: "/ˈiː.kəʊˌsɪs.təm/", meaning: "Hệ sinh thái", topic: "Science" },
        { word: "Sponsor", phonetic: "/ˈspɒn.sər/", meaning: "Tài trợ / Nhà tài trợ", topic: "Events" },
        { word: "Tournament", phonetic: "/ˈtʊə.nə.mənt/", meaning: "Giải đấu", topic: "Events" },
        { word: "Contribute", phonetic: "/kənˈtrɪb.juːt/", meaning: "Đóng góp", topic: "Verbs" },
        { word: "Acknowledge", phonetic: "/əkˈnɒl.ɪdʒ/", meaning: "Công nhận", topic: "Verbs" },
        { word: "Vital", phonetic: "/ˈvaɪ.təl/", meaning: "Thiết yếu", topic: "Adjectives" },
        { word: "Crucial", phonetic: "/ˈkruː.ʃəl/", meaning: "Quan trọng / Quyết định", topic: "Adjectives" }
    ],
    11: [
        { word: "Infrastructure", phonetic: "/ˈɪn.frəˌstrʌk.tʃər/", meaning: "Cơ sở hạ tầng", topic: "Society" },
        { word: "Urbanization", phonetic: "/ˌɜː.bən.aɪˈzeɪ.ʃən/", meaning: "Sự đô thị hóa", topic: "Society" },
        { word: "Hypothesis", phonetic: "/haɪˈpɒθ.ə.sɪs/", meaning: "Giả thuyết", topic: "Academic" },
        { word: "Phenomenon", phonetic: "/fəˈnɒm.ɪ.nən/", meaning: "Hiện tượng", topic: "Academic" },
        { word: "Demographic", phonetic: "/ˌdem.əˈɡræf.ɪk/", meaning: "Nhân khẩu học", topic: "Geography" },
        { word: "Atmosphere", phonetic: "/ˈæt.mə.sfɪər/", meaning: "Bầu khí quyển", topic: "Geography" },
        { word: "Innovative", phonetic: "/ˈɪn.ə.və.tɪv/", meaning: "Có tính đổi mới", topic: "Adjectives" },
        { word: "Conservative", phonetic: "/kənˈsɜː.və.tɪv/", meaning: "Bảo thủ", topic: "Adjectives" },
        { word: "Establish", phonetic: "/ɪˈstæb.lɪʃ/", meaning: "Thành lập", topic: "Verbs" },
        { word: "Implement", phonetic: "/ˈɪm.plɪ.ment/", meaning: "Thi hành / Thực hiện", topic: "Verbs" },
        { word: "Compulsory", phonetic: "/kəmˈpʌl.sər.i/", meaning: "Bắt buộc", topic: "Education" },
        { word: "Curriculum", phonetic: "/kəˈrɪk.jə.ləm/", meaning: "Chương trình giảng dạy", topic: "Education" }
    ],
    12: [
        { word: "Alleviate", phonetic: "/əˈliː.vi.eɪt/", meaning: "Làm giảm bớt", topic: "Formal Verbs" },
        { word: "Exacerbate", phonetic: "/ɪɡˈzæs.ə.beɪt/", meaning: "Làm trầm trọng thêm", topic: "Formal Verbs" },
        { word: "Paradigm", phonetic: "/ˈpær.ə.daɪm/", meaning: "Mô hình", topic: "Academic" },
        { word: "Ubiquitous", phonetic: "/juːˈbɪk.wɪ.təs/", meaning: "Khắp mọi nơi", topic: "Advanced Adjectives" },
        { word: "Metropolitan", phonetic: "/ˌmet.rəˈpɒl.ɪ.tən/", meaning: "Thuộc vùng đô thị", topic: "Geography" },
        { word: "Cosmopolitan", phonetic: "/ˌkɒz.məˈpɒl.ɪ.tən/", meaning: "Mang tính quốc tế", topic: "Geography" },
        { word: "Implication", phonetic: "/ˌɪm.plɪˈkeɪ.ʃən/", meaning: "Hệ lụy / Ẩn ý", topic: "Concepts" },
        { word: "Perspective", phonetic: "/pəˈspek.tɪv/", meaning: "Góc nhìn", topic: "Concepts" },
        { word: "Incorporate", phonetic: "/ɪnˈkɔː.pər.eɪt/", meaning: "Sát nhập / Kết hợp", topic: "Verbs" },
        { word: "Facilitate", phonetic: "/fəˈsɪl.ɪ.teɪt/", meaning: "Tạo điều kiện thuận lợi", topic: "Verbs" },
        { word: "Inevitable", phonetic: "/ɪˈnev.ɪ.tə.bəl/", meaning: "Không thể tránh khỏi", topic: "Adjectives" },
        { word: "Profound", phonetic: "/prəˈfaʊnd/", meaning: "Sâu sắc / Uyên thâm", topic: "Adjectives" }
    ]
};

let finalContent = `export interface Vocab {
    id: string;
    word: string;
    phonetic: string;
    meaning: string;
    topic: string;
}

export const vocabDb: Record<number, Vocab[]> = {\n`;

let totalGenerated = 0;

for (let grade = 1; grade <= 12; grade++) {
    finalContent += `    ${grade}: [\n`;

    const words = curatedData[grade] || curatedData[1];

    // We duplicate the lists slightly but safely 
    // to give them around 24 distinct words per grade if needed,
    // but the user only needs high quality so exactly the base array is best.
    const expandedWords = [...words, ...words];

    for (let i = 0; i < words.length; i++) {
        const item = words[i];
        const id = `v${grade}_${i}`;
        const line = `        { id: "${id}", word: "${item.word}", phonetic: "${item.phonetic}", meaning: "${item.meaning}", topic: "${item.topic}" }`;

        if (i === words.length - 1) {
            finalContent += `${line}\n`;
        } else {
            finalContent += `${line},\n`;
        }
        totalGenerated++;
    }

    if (grade === 12) {
        finalContent += `    ]\n`;
    } else {
        finalContent += `    ],\n`;
    }
}

finalContent += `};\n`;

const targetPath = path.join(__dirname, '..', 'src', 'data', 'vocabDb.ts');
fs.writeFileSync(targetPath, finalContent, 'utf-8');

console.log(`Successfully wrote ${totalGenerated} highly curated vocabulary items`);
