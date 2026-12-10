import { OutfitId } from '../types/game';

export interface EthnicGroupInfo {
  order: number;
  name: string;
  languageFamily:
    | 'Việt - Mường'
    | 'Tày - Thái'
    | 'Môn - Khơ Me'
    | 'Mông - Dao'
    | 'Ka Đai'
    | 'Nam Đảo'
    | 'Hán'
    | 'Tạng - Miến';
  mainRegion: string;
  inLangSon?: boolean;
  featured?: boolean;
  highlight: string;
  cultureDetail: string;
}

export const ETHNIC_54_GROUPS: EthnicGroupInfo[] = [
  {
    order: 1,
    name: 'Kinh (Việt)',
    languageFamily: 'Việt - Mường',
    mainRegion: 'Khắp 63 tỉnh thành (bao gồm Lạng Sơn)',
    inLangSon: true,
    highlight: 'Chiếm đa số dân số cả nước, nền văn minh lúa nước lâu đời.',
    cultureDetail: 'Nổi tiếng với áo dài truyền thống, lễ hội đình làng, hát quan họ, ca trù và ẩm thực phong phú.',
  },
  {
    order: 2,
    name: 'Tày',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Cao Bằng, Lạng Sơn, Bắc Kạn, Tuyên Quang, Thái Nguyên',
    inLangSon: true,
    highlight: 'Dân tộc thiểu số đông dân nhất Việt Nam, đông đảo tại Xứ Lạng.',
    cultureDetail: 'Đặc trưng với đàn tính, hát Then, lễ hội Lồng Tồng (xuống đồng) và trang phục chàm giản dị.',
  },
  {
    order: 3,
    name: 'Thái',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Sơn La, Điện Biên, Lai Châu, Hòa Bình, Nghệ An',
    highlight: 'Nổi tiếng với múa xòe Thái (Di sản văn hóa phi vật thể UNESCO) và nhà sàn.',
    cultureDetail: 'Áo cóm duyên dáng cùng khăn piêu rực rỡ, lễ hội Hết Chá và ẩm thực xôi ngũ sắc.',
  },
  {
    order: 4,
    name: 'Mường',
    languageFamily: 'Việt - Mường',
    mainRegion: 'Hòa Bình, Thanh Hóa, Phú Thọ',
    highlight: 'Lưu giữ sử thi Đẻ đất đẻ nước và nghệ thuật cồng chiêng đặc sắc.',
    cultureDetail: 'Sống trong nhà sàn rùa, nổi tiếng với cơm lam, rượu cần và trang phục cạp váy thêu hoa văn cổ.',
  },
  {
    order: 5,
    name: 'Khmer',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Sóc Trăng, Trà Vinh, An Giang, Kiên Giang',
    highlight: 'Rực rỡ với kiến trúc chùa tháp, lễ hội Ok Om Bok và đua ghe Ngo.',
    cultureDetail: 'Nền văn hóa gắn với Phật giáo Nam tông, nghệ thuật sân khấu Dù Kê và nhạc ngũ âm.',
  },
  {
    order: 6,
    name: 'Hoa',
    languageFamily: 'Hán',
    mainRegion: 'TP. Hồ Chí Minh, Đồng Nai, Lạng Sơn, Quảng Ninh',
    inLangSon: true,
    highlight: 'Giao thương phát triển, nổi tiếng múa lân sư rồng và đèn lồng.',
    cultureDetail: 'Tết Nguyên tiêu rộn ràng, nghệ thuật thư pháp và ẩm thực dimsum, mì kéo tay.',
  },
  {
    order: 7,
    name: 'Nùng',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Lạng Sơn, Cao Bằng, Bắc Giang, Thái Nguyên',
    inLangSon: true,
    highlight: 'Cùng với người Tày tạo nên bản sắc hát Sli - Lượn của tỉnh Lạng Sơn.',
    cultureDetail: 'Trang phục nhuộm chàm truyền thống, lễ hội Nàng Hai và các phiên chợ tình vùng cao.',
  },
  {
    order: 8,
    name: "H'Mông (Mông)",
    languageFamily: 'Mông - Dao',
    mainRegion: 'Hà Giang, Lào Cai, Yên Bái, Sơn La, Lạng Sơn',
    inLangSon: true,
    highlight: 'Tiếng khèn Mông vang vọng núi cao và váy lanh sáp ong sặc sỡ.',
    cultureDetail: 'Tổ chức lễ hội Gầu Tào đầu xuân, giỏi rèn đúc nông cụ và canh tác ruộng bậc thang.',
  },
  {
    order: 9,
    name: 'Dao',
    languageFamily: 'Mông - Dao',
    mainRegion: 'Lào Cai, Yên Bái, Tuyên Quang, Quảng Ninh, Lạng Sơn',
    inLangSon: true,
    highlight: 'Nổi bật với Lễ Cấp sắc trưởng thành và trang phục thêu chỉ đỏ.',
    cultureDetail: 'Có nhiều nhóm như Dao Đỏ, Dao Tiền, Dao Thanh Y; nổi tiếng với bài thuốc tắm lá rừng.',
  },
  {
    order: 10,
    name: 'Gia Rai',
    languageFamily: 'Nam Đảo',
    mainRegion: 'Gia Lai, Kon Tum, Đắk Lắk',
    highlight: 'Nhà rông cao vút và nghệ thuật tượng gỗ nhà mồ Tây Nguyên.',
    cultureDetail: 'Nằm trong Không gian văn hóa Cồng chiêng Tây Nguyên, lễ bỏ mả Pơ Thi trang trọng.',
  },
  {
    order: 11,
    name: 'Ê Đê',
    languageFamily: 'Nam Đảo',
    mainRegion: 'Đắk Lắk, Phú Yên, Khánh Hòa',
    highlight: 'Chế độ mẫu hệ và ngôi nhà dài hàng chục mét độc đáo.',
    cultureDetail: 'Lưu giữ trường ca Đam San bất hủ, cồng chiêng và lễ cúng bến nước.',
  },
  {
    order: 12,
    name: 'Ba Na',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Gia Lai, Kon Tum, Bình Định',
    highlight: 'Sở hữu những ngôi nhà Rông mái cao vút giữa buôn làng Tây Nguyên.',
    cultureDetail: 'Thạo dệt thổ cẩm hoa văn hình thoi, múa xoang quanh cây nêu ngày hội.',
  },
  {
    order: 13,
    name: 'Xơ Đăng',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Kon Tum, Quảng Nam, Quảng Ngãi',
    highlight: 'Gắn bó với rừng già Ngọc Linh và nghệ thuật đàn K’lông pút.',
    cultureDetail: 'Lễ ăn trâu, lễ mừng lúa mới và nghề rèn sắt truyền thống.',
  },
  {
    order: 14,
    name: 'Sán Chay (Cao Lan - Sán Chỉ)',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Tuyên Quang, Thái Nguyên, Bắc Giang, Lạng Sơn',
    inLangSon: true,
    highlight: 'Điệu hát Sình ca trữ tình và múa Tắc Xình cầu mùa màng.',
    cultureDetail: 'Trang phục áo dài chàm thắt lưng xanh hoặc đỏ, sống hòa thuận bên sườn đồi.',
  },
  {
    order: 15,
    name: 'Cơ Ho',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Lâm Đồng, Bình Thuận',
    highlight: 'Cư dân bản địa cao nguyên Langbiang với bộ chiêng 6 chiếc.',
    cultureDetail: 'Độc đáo lễ cưới bắt chồng theo mẫu hệ và lễ Nhô Rê mừng lúa mới.',
  },
  {
    order: 16,
    name: 'Chăm',
    languageFamily: 'Nam Đảo',
    mainRegion: 'Ninh Thuận, Bình Thuận, An Giang',
    highlight: 'Di sản Tháp Chàm cổ kính, gốm Bàu Trúc và dệt thổ cẩm Mỹ Nghiệp.',
    cultureDetail: 'Lễ hội Katê rộn ràng tiếng trống Paranưng và kèn Saranai.',
  },
  {
    order: 17,
    name: 'Sán Dìu',
    languageFamily: 'Hán',
    mainRegion: 'Thái Nguyên, Vĩnh Phúc, Bắc Giang, Quảng Ninh',
    highlight: 'Hát Soọng cô đối đáp suốt đêm và bánh chưng gù truyền thống.',
    cultureDetail: 'Nghề làm xe quệt (xe trâu kéo không bánh) độc đáo vùng trung du.',
  },
  {
    order: 18,
    name: 'Hrê',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Quảng Ngãi, Bình Định',
    highlight: 'Giai điệu hát Ka-lêu, Ka-choi cùng bộ chiêng ba truyền thống.',
    cultureDetail: 'Nổi tiếng nghề rèn nông cụ và những ngôi nhà sàn mái vát hai đầu.',
  },
  {
    order: 19,
    name: 'Mnông',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Đắk Nông, Đắk Lắk, Bình Phước',
    highlight: 'Nghề săn bắt và thuần dưỡng voi rừng Bản Đôn trứ danh.',
    cultureDetail: 'Lưu truyền sử thi Ot N’rông và nhạc cụ đàn đá cổ.',
  },
  {
    order: 20,
    name: 'Ra Glai',
    languageFamily: 'Nam Đảo',
    mainRegion: 'Ninh Thuận, Khánh Hòa',
    highlight: 'Chủ nhân của những bộ đàn đá Khánh Sơn cổ và kèn bầu Ma La.',
    cultureDetail: 'Phong tục lễ bỏ mả độc đáo và chế độ mẫu hệ bền chặt.',
  },
  {
    order: 21,
    name: 'Xtiêng',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Bình Phước, Tây Ninh, Đồng Nai',
    highlight: 'Văn hóa cồng chiêng vùng Đông Nam Bộ và nghề đan gùi tinh xảo.',
    cultureDetail: 'Trang phục khố dệt hoa văn sặc sỡ và lễ đâm trâu cầu mùa.',
  },
  {
    order: 22,
    name: 'Bru - Vân Kiều',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Quảng Trị, Quảng Bình',
    highlight: 'Cư dân dãy Trường Sơn kiên cường, đậm tình nghĩa Bắc - Nam.',
    cultureDetail: 'Hát dân ca Xà nớt, chơi đàn Ta lư và sáo A-mam.',
  },
  {
    order: 23,
    name: 'Thổ',
    languageFamily: 'Việt - Mường',
    mainRegion: 'Nghệ An, Thanh Hóa',
    highlight: 'Nổi tiếng với điệu hát Đu đu điềng điềng và nghề dệt võng gai.',
    cultureDetail: 'Làng bản sống dọc các thung lũng miền tây xứ Nghệ.',
  },
  {
    order: 24,
    name: 'Giáy',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Lào Cai, Hà Giang, Lai Châu, Cao Bằng',
    highlight: 'Trang phục áo cài khuy nách màu xanh ngọc, hồng tươi tắn.',
    cultureDetail: 'Tổ chức lễ hội Roóng Poọc xuống đồng đầu năm ở Tả Van (Sa Pa).',
  },
  {
    order: 25,
    name: 'Cơ Tu',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Quảng Nam, Thừa Thiên Huế',
    highlight: 'Điệu múa Tung tung Da dá và nghệ thuật điêu khắc gỗ nhà Gươl.',
    cultureDetail: 'Dệt thổ cẩm cườm chì tinh xảo và văn hóa nói lý - hát lý.',
  },
  {
    order: 26,
    name: 'Gié Triêng',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Kon Tum, Quảng Nam',
    highlight: 'Âm vang ống nứa Đinh Tút và tục đắp củi hứa hôn độc đáo.',
    cultureDetail: 'Sinh hoạt cộng đồng xoay quanh ngôi nhà Rông trung tâm.',
  },
  {
    order: 27,
    name: 'Mạ',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Lâm Đồng, Đắk Nông',
    highlight: 'Nổi tiếng nghề dệt thổ cẩm và lễ hội Yang Koi cầu thần lúa.',
    cultureDetail: 'Sống quần tụ trong những ngôi nhà dài truyền thống dọc sông Đồng Nai.',
  },
  {
    order: 28,
    name: 'Khơ Mú',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Nghệ An, Điện Biên, Sơn La, Lai Châu',
    highlight: 'Điệu múa Tơm, múa Tăng bu (gõ ống tre) rộn rã ngày hội.',
    cultureDetail: 'Nổi tiếng với kỹ nghệ đan lát mây tre phục vụ đời sống núi cao.',
  },
  {
    order: 29,
    name: 'Co',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Quảng Ngãi, Quảng Nam',
    highlight: 'Vùng trồng quế Trà Bồng và điệu múa Cà đáo bên tiếng chiêng.',
    cultureDetail: 'Trang trí cây nêu cao vút có tượng chim chèo bẻo rất công phu.',
  },
  {
    order: 30,
    name: 'Tà Ôi',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Thừa Thiên Huế, Quảng Trị',
    highlight: 'Nghệ nhân dệt vải Zèng đính hạt cườm (Di sản văn hóa quốc gia).',
    cultureDetail: 'Lễ hội Ada Koonh (mừng lúa mới) giàu tính nhân văn.',
  },
  {
    order: 31,
    name: 'Chơ Ro',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Đồng Nai, Bà Rịa - Vũng Tàu',
    highlight: 'Lễ cúng thần Rừng và thần Lúa (Sayangva) vùng Đông Nam Bộ.',
    cultureDetail: 'Độc đáo nhạc cụ goong k’la làm từ ống tre nứa.',
  },
  {
    order: 32,
    name: 'Kháng',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Sơn La, Điện Biên, Lai Châu',
    highlight: 'Tài hoa đóng thuyền độc mộc đuôi én vượt sông Đà.',
    cultureDetail: 'Múa xoè và uống rượu cần bằng ống hút tre vào dịp lễ Tết.',
  },
  {
    order: 33,
    name: 'Xinh Mun',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Sơn La, Điện Biên',
    highlight: 'Lễ hội Ksai Saíp cầu thầy cúng tạ ơn bảo vệ bản mường.',
    cultureDetail: 'Giữ nét văn hóa uống rượu cần tập thể và mặc áo cóm đen.',
  },
  {
    order: 34,
    name: 'Hà Nhì',
    languageFamily: 'Tạng - Miến',
    mainRegion: 'Lai Châu, Lào Cai, Điện Biên',
    highlight: 'Những ngôi nhà trình tường đất dày mái tranh như cây nấm khổng lồ.',
    cultureDetail: 'Lễ hội Khô Già Già (cầu mùa) và Tết Hồ Sự Chà ấm áp.',
  },
  {
    order: 35,
    name: 'Chu Ru',
    languageFamily: 'Nam Đảo',
    mainRegion: 'Lâm Đồng, Ninh Thuận',
    highlight: 'Nghề làm nhẫn bạc thủ công truyền thống và hệ thống thủy lợi nương rẫy.',
    cultureDetail: 'Điệu múa Aria và lễ cúng đập nước (Pơ thi) trang trọng.',
  },
  {
    order: 36,
    name: 'Lào',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Điện Biên, Sơn La, Lai Châu',
    highlight: 'Rộn ràng Lễ hội Té nước Bun Hột Nậm cầu may mắn đầu năm.',
    cultureDetail: 'Dệt thổ cẩm rồng phượng tinh xảo và điệu múa lăm vông.',
  },
  {
    order: 37,
    name: 'La Chí',
    languageFamily: 'Ka Đai',
    mainRegion: 'Hà Giang, Lào Cai',
    highlight: 'Lễ hội Khu Cù Tê (Tết tháng 7) tôn vinh tổ tiên và ruộng bậc thang.',
    cultureDetail: 'Trang phục áo dài tứ thân màu chàm xẻ tà rất duyên dáng.',
  },
  {
    order: 38,
    name: 'La Ha',
    languageFamily: 'Ka Đai',
    mainRegion: 'Sơn La, Lào Cai',
    highlight: 'Điệu múa Sặng (múa gậy) và lễ hội Pang A cầu sức khỏe.',
    cultureDetail: 'Kỹ thuật canh tác nương rẫy lâu đời bên triền núi Tây Bắc.',
  },
  {
    order: 39,
    name: 'Phù Lá',
    languageFamily: 'Tạng - Miến',
    mainRegion: 'Lào Cai, Yên Bái, Hà Giang, Điện Biên',
    highlight: 'Trang phục đính hạt cườm trắng thành hình ngôi sao và hoa văn.',
    cultureDetail: 'Độc đáo nghề đan gùi tre hai lớp và múa xòe quanh cây nêu.',
  },
  {
    order: 40,
    name: 'La Hủ',
    languageFamily: 'Tạng - Miến',
    mainRegion: 'Lai Châu (huyện Mường Tè)',
    highlight: 'Sống gắn bó cùng núi rừng thượng nguồn sông Đà, giỏi đan lát.',
    cultureDetail: 'Trang phục áo dài đen viền đỏ, lễ cúng bản đầu năm mới.',
  },
  {
    order: 41,
    name: 'Lự',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Lai Châu (Tam Đường, Phong Thổ)',
    highlight: 'Nổi tiếng với nghệ thuật dệt vải hai mặt và tục nhuộm răng đen.',
    cultureDetail: 'Lễ hội cầu mưa và trang phục váy đen thêu hoa văn hình thoi lấp lánh.',
  },
  {
    order: 42,
    name: 'Lô Lô',
    languageFamily: 'Tạng - Miến',
    mainRegion: 'Hà Giang (Đồng Văn, Mèo Vạc) & Cao Bằng (Bảo Lạc)',
    featured: true,
    highlight: 'Chủ nhân của Lễ hội Rửa làng (Lô Chư Hô), Trống đồng cổ & trang phục ghép vải ngũ sắc.',
    cultureDetail:
      'Gồm Lô Lô Hoa và Lô Lô Đen; nổi danh với điệu múa Ma Cỏ, lễ cầu mưa, bảo vệ rừng thiêng và trang phục ghép hàng nghìn mảnh vải hình học tuyệt đẹp.',
  },
  {
    order: 43,
    name: 'Chứt',
    languageFamily: 'Việt - Mường',
    mainRegion: 'Quảng Bình, Hà Tĩnh',
    highlight: 'Gồm các nhóm Sách, Mày, Rục, Arem, Mã Liềng sinh sống vùng Trường Sơn.',
    cultureDetail: 'Lễ hội Lấp lỗ (gieo hạt) và tiếng đàn môi tâm tình.',
  },
  {
    order: 44,
    name: 'Mảng',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Lai Châu (Mường Tè, Nậm Nhùn, Sìn Hồ)',
    highlight: 'Phong tục xăm cằm truyền thống và nghề dệt vải lanh cây rừng.',
    cultureDetail: 'Lễ hội cơm mới và các điệu múa dân gian quanh bếp lửa.',
  },
  {
    order: 45,
    name: 'Pà Thẻn',
    languageFamily: 'Mông - Dao',
    mainRegion: 'Hà Giang (Quang Bình), Tuyên Quang',
    highlight: 'Nổi tiếng với Lễ hội Nhảy Lửa huyền bí vào mùa đông.',
    cultureDetail: 'Trang phục màu đỏ rực tượng trưng cho lửa và ánh sáng mặt trời.',
  },
  {
    order: 46,
    name: 'Cơ Lao',
    languageFamily: 'Ka Đai',
    mainRegion: 'Hà Giang (Hoàng Su Phì, Đồng Văn)',
    highlight: 'Giỏi khai khẩn ruộng bậc thang đá vôi và lễ cúng thần Hoàng Đế.',
    cultureDetail: 'Trang phục áo dài xanh xẻ nách viền vải khác màu bắt mắt.',
  },
  {
    order: 47,
    name: 'Cống',
    languageFamily: 'Tạng - Miến',
    mainRegion: 'Điện Biên, Lai Châu',
    highlight: 'Rộn ràng Tết Hoa Mào Gà (Mìn Lồ Phà) mừng mùa thu hoạch.',
    cultureDetail: 'Váy đen dệt hoa văn đỏ và mũ đội trang trí vỏ ốc bạc.',
  },
  {
    order: 48,
    name: 'Bố Y',
    languageFamily: 'Tày - Thái',
    mainRegion: 'Hà Giang (Quản Bạ), Lào Cai',
    highlight: 'Nổi tiếng nghề rèn bạc và trang phục áo ngũ thân đính khuy bạc.',
    cultureDetail: 'Hát dân ca đối đáp giao duyên vào dịp hội xuân.',
  },
  {
    order: 49,
    name: 'Si La',
    languageFamily: 'Tạng - Miến',
    mainRegion: 'Lai Châu (Mường Tè), Điện Biên',
    highlight: 'Mũ đội của phụ nữ kết bằng đồng xu bạc và hạt cườm lấp lánh.',
    cultureDetail: 'Lễ cúng bản và tục gói bánh chưng đầu năm bên dòng Nậm Na.',
  },
  {
    order: 50,
    name: 'Pu Péo',
    languageFamily: 'Ka Đai',
    mainRegion: 'Hà Giang (Đồng Văn, Mèo Vạc, Yên Minh)',
    highlight: 'Một trong những dân tộc ít người nhất với nghề ghép vải tinh xảo.',
    cultureDetail: 'Nghi lễ cúng thần rừng và điệu hát giao duyên mộc mạc.',
  },
  {
    order: 51,
    name: 'Brâu',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Kon Tum (làng Đăk Mế, Bờ Y)',
    highlight: 'Lưu giữ bộ chiêng Tha quý hiếm và tục cà răng căng tai cổ xưa.',
    cultureDetail: 'Kiến trúc nhà sàn nóc hình mai rùa tại ngã ba Đông Dương.',
  },
  {
    order: 52,
    name: 'Ơ Đu',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Nghệ An (bản Văng Môn, Tương Dương)',
    highlight: 'Đón Tết Tiếng Sấm (Chăm Phtrông) khi tiếng sấm đầu mùa vang lên.',
    cultureDetail: 'Dân tộc có dân số ít nhất trong đại gia đình 54 dân tộc Việt Nam.',
  },
  {
    order: 53,
    name: 'Rơ Măm',
    languageFamily: 'Môn - Khơ Me',
    mainRegion: 'Kon Tum (làng Le, Mô Rai)',
    highlight: 'Lễ mở kho thóc và trồng lúa rẫy theo tín ngưỡng vạn vật hữu linh.',
    cultureDetail: 'Trang phục dệt sợi bông tự nhiên trang trí hoa văn đỏ đen.',
  },
  {
    order: 54,
    name: 'Ngái',
    languageFamily: 'Hán',
    mainRegion: 'Thái Nguyên, Bắc Giang, Lạng Sơn, Đồng Nai',
    inLangSon: true,
    highlight: 'Chăm chỉ canh tác nông lâm nghiệp, giữ nhiều nét phong tục cổ truyền.',
    cultureDetail: 'Nổi tiếng với hát Sơn ca và mâm cỗ Tết đoàn viên ấm cúng.',
  },
];

export interface LoloCultureSection {
  id: string;
  kicker: string;
  title: string;
  content: string;
  highlights: string[];
}

export const LOLO_DOSSIER_SECTIONS: LoloCultureSection[] = [
  {
    id: 'overview',
    kicker: '01 · Bản sắc & Không gian sống',
    title: 'Dân tộc Lô Lô trên Cao nguyên đá',
    content:
      'Người Lô Lô thuộc nhóm ngôn ngữ Tạng - Miến, sinh sống tập trung tại các huyện vùng cao như Đồng Văn, Mèo Vạc (Hà Giang) và Bảo Lạc, Bảo Lâm (Cao Bằng). Người Lô Lô gồm hai nhóm chính là Lô Lô Đen và Lô Lô Hoa.',
    highlights: [
      'Trang phục phụ nữ ghép từ hàng trăm mảnh vải tam giác, hình vuông đa sắc màu rực rỡ.',
      'Nhà trình tường đất dày vững chãi hoặc nhà sàn gỗ chống chọi sương gió vùng núi cao.',
      'Trống đồng cổ Lô Lô được xem là bảo vật thiêng kết nối con người với tổ tiên và thần linh.',
    ],
  },
  {
    id: 'festival-origin',
    kicker: '02 · Văn bản Ngữ Văn 8',
    title: 'Ý nghĩa Lễ Hội Rửa Làng (Lô Chư Hô)',
    content:
      'Lễ hội rửa làng là nghi lễ cộng đồng thiêng liêng bậc nhất của người Lô Lô, thường tổ chức vào dịp đầu xuân hoặc sau vụ mùa. Người dân cùng nhau cầu thần rừng, thần đất và tổ tiên gột rửa điều xui rủi, xua đuổi tà ma, dịch bệnh để bản làng bước vào chu kỳ mới bình an, mùa màng tươi tốt.',
    highlights: [
      'Tên gọi mang ý nghĩa thanh tẩy không gian sống, bảo vệ sức khỏe cho từng gia đình và gia súc.',
      'Thể hiện tinh thần đoàn kết cộng đồng: cả bản cùng góp lễ vật, dựng cổng và thụ lộc chung.',
      'Góp phần giáo dục ý thức gìn giữ rừng thiêng và môi trường thiên nhiên sạch đẹp.',
    ],
  },
  {
    id: 'rituals',
    kicker: '03 · Nghi thức đặc sắc',
    title: '5 Bước trong Lễ Hội Rửa Làng Lô Lô',
    content:
      'Lễ hội gồm phần Lễ trang nghiêm và phần Hội náo nhiệt kéo dài suốt ngày. Mọi người tham gia đều tuân thủ quy ước kiêng kỵ để giữ sự thanh sạch cho bản làng.',
    highlights: [
      'Dựng cổng lá gai / cành cây thiêng ở lối vào bản nhằm ngăn tà khí và người lạ mang điều xấu.',
      'Thầy cúng bày mâm lễ (gà, lợn, rượu ngô, hương, giấy bản, bát nước lá thơm) dâng thần linh.',
      'Đánh đôi Trống đồng đực - cái tạo âm thanh vang vọng gọi thần núi, thần rừng về chứng giám.',
      'Đoàn rước cùng nhân vật "Ma Cỏ" (quấn cỏ cây hóa trang) vừa múa vừa vẩy nước thơm khắp ngõ xóm.',
      'Buộc sợi chỉ đỏ / chỉ ngũ sắc lên cổ tay cầu bình an và cùng nhau quây quần thụ lộc.',
    ],
  },
];

export interface EthnicCostumeShowcase {
  id: string;
  ethnicName: string;
  costumeName: string;
  region: string;
  palette: [string, string, string];
  motifs: string;
  culturalMeaning: string;
  outfitId?: OutfitId;
}

export const ETHNIC_COSTUMES_SHOWCASE: EthnicCostumeShowcase[] = [
  {
    id: 'lolo',
    ethnicName: 'Dân tộc Lô Lô (Hoa & Đen)',
    costumeName: 'Áo Ghép Vải Thổ Cẩm & Váy Lô Lô',
    region: 'Hà Giang (Đồng Văn, Mèo Vạc) · Cao Bằng',
    palette: ['#111827', '#dc2626', '#facc15'],
    motifs: 'Ghép hàng trăm mảnh vải tam giác, hình vuông đa sắc đỏ - vàng - xanh - lam cùng đồng bạc cổ.',
    culturalMeaning:
      'Biểu trưng cho sự khéo léo, ký ức nguồn cội và sắc màu rực rỡ trong Lễ hội Rửa làng (Lô Chư Hô).',
    outfitId: 'ethnic_lolo',
  },
  {
    id: 'tay_nung',
    ethnicName: 'Dân tộc Tày - Nùng (Xứ Lạng)',
    costumeName: 'Áo Chàm Cổ Đứng & Dải Lưng Dệt Tay',
    region: 'Lạng Sơn · Cao Bằng · Bắc Kạn',
    palette: ['#1e3a8a', '#3b82f6', '#f8fafc'],
    motifs: 'Vải bông nhuộm chàm xanh thẫm bền màu, hàng khuy vải hoặc cúc bạc gài chéo bên nách.',
    culturalMeaning:
      'Gắn bó với các làn điệu hát Then, hát Sli - Lượn và lễ hội Lồng Tồng đặc trưng của tỉnh Lạng Sơn.',
    outfitId: 'ethnic_tay_nung',
  },
  {
    id: 'hmong',
    ethnicName: 'Dân tộc H’Mông',
    costumeName: 'Váy Xòe Lanh Sáp Ong & Vòng Cổ Bạc',
    region: 'Hà Giang · Lào Cai · Yên Bái · Lạng Sơn',
    palette: ['#be123c', '#1e293b', '#38bdf8'],
    motifs: 'Vẽ hoa văn bằng sáp ong trên vải lanh, thêu chỉ màu rực rỡ và phối tạp dề trước váy.',
    culturalMeaning:
      'Thể hiện tinh thần phóng khoáng vùng núi cao, rực rỡ nhất vào dịp lễ hội Gầu Tào đầu xuân.',
    outfitId: 'ethnic_hmong',
  },
  {
    id: 'dao',
    ethnicName: 'Dân tộc Dao Đỏ',
    costumeName: 'Áo Chàm Đính Bông Đỏ & Hạt Cườm Bạc',
    region: 'Lào Cai · Tuyên Quang · Quảng Ninh · Lạng Sơn',
    palette: ['#0f172a', '#ef4444', '#e2e8f0'],
    motifs: 'Nẹp cổ áo đính chùm len bông đỏ tươi, thêu chữ thập hình cây thông, mặt trời và chim muông.',
    culturalMeaning:
      'Màu đỏ tượng trưng cho ngọn lửa thiêng, nguồn sống ấm no và niềm tự hào trong Lễ Cấp sắc.',
    outfitId: 'ethnic_dao',
  },
  {
    id: 'kinh',
    ethnicName: 'Dân tộc Kinh (Việt)',
    costumeName: 'Áo Dài Truyền Thống Việt Nam',
    region: 'Khắp 63 tỉnh thành Việt Nam',
    palette: ['#be185d', '#fbcfe8', '#facc15'],
    motifs: 'Cổ cao thanh lịch, hai tà áo xẻ thướt tha cùng họa tiết hoa sen hoặc gấm truyền thống.',
    culturalMeaning:
      'Di sản văn hóa biểu tượng cho vẻ đẹp dịu dàng, trang trọng của người Việt qua bao thế hệ.',
    outfitId: 'ao_dai_vn',
  },
  {
    id: 'thai',
    ethnicName: 'Dân tộc Thái',
    costumeName: 'Áo Cóm Hàng Cúc Bướm & Khăn Piêu',
    region: 'Sơn La · Điện Biên · Lai Châu · Hòa Bình',
    palette: ['#0f766e', '#f43f5e', '#fde047'],
    motifs: 'Áo ngắn ôm vừa vặn với hàng cúc bạc hình bướm (mắc pém), váy đen thêu gấu và khăn Piêu đội đầu.',
    culturalMeaning:
      'Tôn vinh nét duyên dáng trong điệu múa Xòe Thái — Di sản văn hóa phi vật thể đại diện nhân loại.',
  },
];

