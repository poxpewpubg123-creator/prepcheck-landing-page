(() => {
  const CASES = {
    vi: {
      caution: {
        name: 'Case #104 · Cà phê Cầu Giấy',
        badge: 'DỪNG CỌC / ĐÀM PHÁN LẠI',
        badgeClass: 'verdict-badge is-danger',
        confidence: 'Độ tin cậy: Cao (92%)',
        declared: '165 triệu / tháng',
        observed: '88 – 102 triệu',
        observedClass: 'stat-val mono-num accent',
        savings: 'Tiền cọc tránh mất: 90.000.000đ',
        checks: [
          {
            dot: 'is-danger',
            title: 'Pha ẩn danh 6 ca (T4 & T7)',
            text: 'Lượng khách thực chỉ đạt 54% hóa đơn POS chủ quán gửi mẫu.',
          },
          {
            dot: 'is-warn',
            title: 'Hao mòn máy pha & tủ mát',
            text: 'Áp suất bơm tụt ngưỡng 7.8 bar, dự kiến tốn ~18tr bảo trì trong 3 tháng.',
          },
          {
            dot: 'is-danger',
            title: 'Bẫy hợp đồng mặt bằng #04',
            text: 'Điều khoản cho phép chủ nhà lấy lại mặt bằng báo trước 30 ngày không đền cọc.',
          },
        ],
      },
      verified: {
        name: 'Case #112 · Trà sữa Đống Đa',
        badge: 'KHỚP SỐ LIỆU · AN TOÀN ĐÀM PHÁN',
        badgeClass: 'verdict-badge is-safe',
        confidence: 'Độ tin cậy: Cao (95%)',
        declared: '210 triệu / tháng',
        observed: '198 – 216 triệu',
        observedClass: 'stat-val mono-num sage',
        savings: 'Thương lượng giảm giá máy: 24.000.000đ',
        checks: [
          {
            dot: 'is-safe',
            title: 'Pha ẩn danh 6 ca khớp POS',
            text: 'Sai lệch giữa khách đếm thực tế và đơn POS + GrabFood dưới 4,5%.',
          },
          {
            dot: 'is-safe',
            title: 'Hóa đơn điện nước & nguyên liệu',
            text: 'Đối chiếu OCR/AI khớp chu kỳ nhập trà, sữa và công suất vận hành.',
          },
          {
            dot: 'is-warn',
            title: 'Hao mòn 2 điều hòa âm trần',
            text: 'Dữ liệu kiểm định giúp người mua đề nghị giảm 24tr vào giá sang nhượng.',
          },
        ],
      },
    },
    en: {
      caution: {
        name: 'Case #104 · Cau Giay Cafe',
        badge: 'HOLD DEPOSIT / RENEGOTIATE',
        badgeClass: 'verdict-badge is-danger',
        confidence: 'Confidence: High (92%)',
        declared: '165M VND / mo',
        observed: '88M – 102M VND',
        observedClass: 'stat-val mono-num accent',
        savings: 'Deposit loss avoided: 90,000,000 VND',
        checks: [
          {
            dot: 'is-danger',
            title: '6-shift mystery audit (Wed & Sat)',
            text: 'Observed footfall reached only 54% of the sample POS receipts shared by the seller.',
          },
          {
            dot: 'is-warn',
            title: 'Espresso & chiller wear check',
            text: 'Pump pressure drops to 7.8 bar, requiring ~18M VND in near-term servicing.',
          },
          {
            dot: 'is-danger',
            title: 'Lease trap #04 detected',
            text: 'Landlord clause permits 30-day termination without returning the security deposit.',
          },
        ],
      },
      verified: {
        name: 'Case #112 · Dong Da Tea Bar',
        badge: 'VERIFIED · SAFE TO NEGOTIATE',
        badgeClass: 'verdict-badge is-safe',
        confidence: 'Confidence: High (95%)',
        declared: '210M VND / mo',
        observed: '198M – 216M VND',
        observedClass: 'stat-val mono-num sage',
        savings: 'Equipment discount won: 24,000,000 VND',
        checks: [
          {
            dot: 'is-safe',
            title: '6-shift count matches POS',
            text: 'Variance between observed orders and POS + GrabFood logs is under 4.5%.',
          },
          {
            dot: 'is-safe',
            title: 'Utility & supplier OCR audit',
            text: 'Power, water, and ingredient invoices reconcile with reported daily volume.',
          },
          {
            dot: 'is-warn',
            title: 'Ceiling AC wear logged',
            text: 'Measured compressor wear gave the buyer leverage for a 24M VND price reduction.',
          },
        ],
      },
    },
  };

  const PROTOCOLS = {
    vi: [
      {
        badge: 'BƯỚC B2 · PHA ẨN DANH',
        title: 'Đo lưu lượng khách thật khi chủ quán chưa hề hay biết',
        body: '02 nhân sự khảo sát đóng vai khách hàng bình thường trong 1 ngày thường và 1 ngày cuối tuần (3 khung giờ Sáng – Trưa – Tối) trước khi bên mua thông báo sang nhượng. Quét thêm lịch sử đánh giá Google Maps và phản hồi trên app giao đồ ăn.',
        items: [
          'Triệt tiêu 100% chiêu thuê người ngồi kín bàn hoặc dồn đơn vào ngày hẹn xem quán.',
          'Không quay chụp cận mặt khách hàng, tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15.',
          'Chỉ gắn Red Flag từ chối POS nếu sau pha ẩn danh đã có Văn bản Ủy quyền hợp lệ mà bên bán vẫn né tránh.',
        ],
      },
      {
        badge: 'BƯỚC B4–B5 · ĐỐI CHIẾU CHÉO',
        title: 'Bóc tách hóa đơn nguyên liệu, điện nước & POS bằng OCR/AI',
        body: 'Sau khi xong Pha Ẩn danh, bên mua thông báo bên bán và gửi Văn bản Xác thực Ủy quyền 3 bên kèm NDA. Đội phân tích đối chiếu trực tiếp máy POS, lịch sử đơn GrabFood/ShopeeFood với hóa đơn điện nước và phiếu nhập hàng.',
        items: [
          'Phát hiện đơn ảo hoặc doanh thu thổi phồng không tương xứng với lượng điện, nước và nguyên liệu đầu vào.',
          'Nếu chủ quán từ chối mở POS, chuyển sang đối soát số thứ tự bill giấy và kiểm tra chéo nguồn nhập.',
          'Lưu dấu vết chênh lệch bằng thuật ngữ trung lập, bảo mật hai chiều.',
        ],
      },
      {
        badge: 'BƯỚC B4–B6 · KỸ THUẬT & PHÁP LÝ',
        title: 'Kiểm định hao mòn máy móc và rà Checklist 10 bẫy mặt bằng',
        body: 'Kỹ sư Cơ khí – Điện lạnh đo trực tiếp nhiệt độ tủ mát, áp suất máy pha, điều hòa và chỉ số nước TDS; song song bộ phận pháp lý rà soát từng điều khoản hợp đồng thuê nhà.',
        items: [
          'Định lượng chi phí sửa chữa hoặc thay thế thiết bị ẩn giấu trong 3–6 tháng đầu vận hành.',
          'Bắt các điều khoản bẫy: tăng giá thuê đột biến, thu hồi mặt bằng sớm hoặc không sang tên được hợp đồng.',
          'Tạo cơ sở bằng chứng vật lý để người mua thương lượng giảm 5%–8% giá sang nhượng.',
        ],
      },
      {
        badge: 'BƯỚC B7 · BÀN GIAO 72 GIỜ',
        title: 'Xuất Red Flag Report kèm PrepCheck Benchmark theo quận',
        body: 'Dữ liệu thực địa được đối chiếu với kho PrepCheck Benchmark tại Hà Nội để kết luận Khoảng ước lượng doanh thu thực và Mức độ tin cậy (Cao / Trung bình / Thấp).',
        items: [
          'Cam kết hoàn 100% phí nếu trễ hạn 72 giờ (tính từ mốc hoàn tất pha ẩn danh và đủ ủy quyền POS).',
          'Báo cáo gắn mã QR đối chứng chỉ do người mua nắm giữ và quyết định chia sẻ.',
          'Đủ dữ kiện dứt khoát: Ký tiếp, Đàm phán lại giá, hoặc Dừng cọc kịp thời.',
        ],
      },
    ],
    en: [
      {
        badge: 'STEP B2 · MYSTERY AUDIT',
        title: 'Measure true footfall before the seller knows an audit is underway',
        body: 'Two field auditors visit as regular customers across one weekday and one weekend day (morning, noon, evening shifts) before the buyer notifies the seller. Public Google Maps and delivery-app reviews are cross-scanned.',
        items: [
          'Eliminates staged crowds or fake delivery spikes timed for buyer viewings.',
          'Zero close-up filming of guests, compliant with Personal Data Protection Law 91/2025/QH15.',
          'POS refusal flags are only issued if the seller declines access after formal three-party authorization.',
        ],
      },
      {
        badge: 'STEPS B4–B5 · OCR/AI RECONCILIATION',
        title: 'Cross-check POS logs against utility bills and supplier receipts',
        body: 'Once the mystery phase completes, the buyer notifies the seller with a signed three-party authorization and NDA. Analysts reconcile POS history and GrabFood/ShopeeFood orders with electricity, water, and ingredient invoices.',
        items: [
          'Spots inflated sales that do not match utility draw or ingredient restock cycles.',
          'If POS access is declined, shifts to paper receipt sequence audits and supply verification.',
          'All discrepancies are documented in neutral, legally sound language.',
        ],
      },
      {
        badge: 'STEPS B4–B6 · HARDWARE & LEASE',
        title: 'Measure equipment wear and screen 10 commercial lease traps',
        body: 'Mechanical and refrigeration engineers inspect chillers, espresso machines, AC units, and TDS water quality while legal analysts review every landlord termination, sublease, and escalation clause.',
        items: [
          'Quantifies hidden 3-to-6-month repair liabilities before handover.',
          'Flags early-reclaim clauses, sudden rent hikes, and non-transferable lease terms.',
          'Arms the buyer with physical evidence to negotiate 5%–8% off the takeover price.',
        ],
      },
      {
        badge: 'STEP B7 · 72H DELIVERY',
        title: 'Deliver the Red Flag Report against district PrepCheck Benchmarks',
        body: 'Field evidence is benchmarked against Hanoi district baselines to deliver a realistic revenue band and an explicit confidence grade (High / Medium / Low).',
        items: [
          '100% fee refund guarantee if delivery exceeds 72 hours after authorization and POS handover.',
          'Verification QR code belongs strictly to the buyer—never sold to shop owners.',
          'Clear decision output: Proceed, Renegotiate, or Walk away before wiring a deposit.',
        ],
      },
    ],
  };

  const I18N = {
    vi: {
      skip: 'Chuyển đến nội dung chính',
      brandTag: 'PCS 72h',
      navProcess: 'Quy trình 72h',
      navCalculator: 'Tính mức bảo vệ',
      navPricing: 'Gói thẩm định',
      navCharter: 'Minh bạch',
      navCta: 'Đặt thẩm định',
      heroEyebrow: 'Thẩm định F&B tiền đặt cọc · Hà Nội',
      heroTitle: 'Đằng sau một quán <em>kín bàn</em>, là dòng tiền thật hay cái bẫy sang nhượng?',
      heroLead: 'Kiểm toán lớn bỏ ngỏ phân khúc dưới 1 tỷ. Môi giới lại ăn hoa hồng từ chủ cũ. PrepCheck đứng độc lập về phía người mua: khảo sát ẩn danh 6 ca, đối chiếu POS bằng OCR/AI và rà 10 bẫy hợp đồng mặt bằng trong 72 giờ.',
      heroPrimaryCta: 'Đặt lịch thẩm định 72 giờ',
      heroSecondaryCta: 'Tính thử rủi ro tiền cọc',
      metric1Label: 'Cam kết xuất báo cáo',
      metric1Sub: 'hoàn 100% nếu trễ',
      metric2Label: 'Phân khúc phục vụ',
      metric2Val: '100tr – 1 tỷ',
      metric3Label: 'Độc lập tài chính',
      metric3Val: '0đ',
      metric3Sub: 'từ bên bán quán',
      dossierKicker: 'MẪU BÁO CÁO RED FLAG REPORT',
      caseTab1: 'Cảnh báo đỏ',
      caseTab2: 'Tin cậy cao',
      statDeclared: 'Chủ quán rao doanh thu',
      statObserved: 'Khoảng doanh thu thực địa',
      dossierCta: 'Thẩm định quán của bạn →',
      gapEyebrow: 'Khoảng trống thị trường F&B',
      gapTitle: 'Vì sao người mua quán nhỏ luôn chịu phần thiệt?',
      gapNote: 'Dữ liệu iPOS.vn & Nestlé Professional (2024–2026) cùng khảo sát lọc 1.340 tin sang nhượng tại Hà Nội (10/2026) cho thấy mức độ thanh lọc cực cao.',
      gapCol1Title: 'Tự đi xem hoặc nghe môi giới',
      gapCol1Cost: 'Phí 0đ · Rủi ro mất 100% tiền cọc',
      gapCol1Body: 'Đi xem 1–2 buổi tối rất dễ gặp cảnh chủ cũ thuê người ngồi kín bàn hoặc bơm đơn ảo trên app. Môi giới thu 3%–5% hoa hồng từ người bán nên hiếm khi cảnh báo điểm chết.',
      gapCol2Title: 'Kiểm toán / Tư vấn M&A SME',
      gapCol2Cost: '70 – 200 triệu/vụ · Mất 2–4 tuần',
      gapCol2Body: 'Chi phí vượt quá giá trị thương vụ quán nhỏ, chủ yếu đọc sổ sách thuế trên giấy và không có nhân sự trực tiếp đếm khách, đo áp suất máy pha hay test điện lạnh tại quầy.',
      gapCol3Title: 'PrepCheck PCS 4 Lớp',
      gapCol3Cost: '250k – 4,5 triệu · Trả kết quả sau 72h',
      gapCol3Body: 'Kết hợp nhân sự phân tích tài chính, pháp lý hợp đồng và kỹ sư cơ khí – điện lạnh. Khảo sát ẩn danh trước khi báo bên bán để giữ nguyên hiện trạng thật của quán.',
      fact1: 'Điểm bán F&B toàn quốc (2025), dự báo 333.600 trong 2026',
      fact2: 'Quán đóng cửa trong nửa đầu năm 2025 (iPOS.vn)',
      fact3: 'Tin sang nhượng thực tế/tháng tại Hà Nội (100tr – 1 tỷ) sau lọc rác 44,8%',
      protoEyebrow: 'Hệ thống PCS 4 Lớp',
      protoTitle: 'Ẩn danh trước, ủy quyền sau. Không để chủ quán kịp diễn.',
      protoAside: 'Đồng hồ cam kết 72 giờ chỉ bắt đầu đếm sau khi hoàn tất Pha Ẩn danh (1 ngày thường + 1 ngày cuối tuần) và nhận đủ Giấy ủy quyền 3 bên cùng dữ liệu POS.',
      step1Title: 'Khảo sát thực địa ẩn danh (6 ca)',
      step1Sub: 'Trước khi thông báo bên bán · Giờ 0',
      step2Title: 'Đối chiếu POS & hóa đơn OCR/AI',
      step2Sub: 'Giờ 12 – 52 · Hóa đơn điện nước, nguyên liệu, Grab/ShopeeFood',
      step3Title: 'Đo thiết bị & Rà 10 bẫy mặt bằng',
      step3Sub: 'Giờ 36 – 64 · Kỹ sư điện lạnh & rà soát hợp đồng thuê',
      step4Title: 'PrepCheck Benchmark & Red Flag Report',
      step4Sub: 'Giờ 64 – 72 · Khoảng doanh thu thực & mức tin cậy',
      calcEyebrow: 'Ước tính rủi ro & biên độ bảo vệ',
      calcTitle: 'So sánh chi phí thẩm định với tiền cọc đang đặt cược',
      calcDesc: 'Kéo chọn giá sang nhượng dự kiến và khu vực tại Hà Nội để xem tỷ lệ phí PrepCheck trên tổng vốn thương vụ và mức tiết kiệm tham chiếu.',
      calcPriceLabel: 'Giá sang nhượng / nhượng quyền dự kiến',
      calcDistrictLabel: 'Khu vực dự kiến (Benchmark Hà Nội)',
      calcPosLabel: 'Tình trạng minh bạch từ bên bán',
      calcResultKicker: 'PHÂN TÍCH SƠ BỘ THƯƠNG VỤ',
      meterLow: 'Rủi ro thấp',
      meterHigh: 'Cảnh báo cao',
      calcDepositRisk: 'Tiền cọc có nguy cơ mất trắng (10%–20%)',
      calcNegoSave: 'Biên độ đàm phán giảm giá (5%–8%)',
      calcRecLabel: 'Gói PrepCheck phù hợp nhất',
      priceEyebrow: '3 Gói Dịch Vụ Minh Bạch',
      priceTitle: 'Chi phí cố định, không phụ thuộc việc bạn có chốt mua hay không',
      t1Name: 'Tự kiểm tra (Self-Audit)',
      t1Fit: 'Dành cho người mới tìm hiểu quán hoặc muốn tự soi vòng đầu trước khi thuê khảo sát.',
      perPack: '/ bộ công cụ',
      perDeal: '/ thương vụ',
      t1F1: 'Checklist 30 điểm soi quán F&B thực chiến',
      t1F2: 'File Excel tự động tính điểm hòa vốn & dòng tiền',
      t1F3: 'Bộ 10 câu hỏi chốt bẫy hợp đồng cho chủ nhà & chủ quán',
      t1Cta: 'Nhận bộ Gói T1',
      recommended: 'KHUYÊN DÙNG · CHỦ LỰC',
      t2Name: 'Thẩm định Tiêu chuẩn',
      t2Fit: 'Cho thương vụ sang nhượng quán 100 – 500 triệu đồng trên toàn nội thành Hà Nội.',
      t2F1: 'Khảo sát ẩn danh 6 ca (1 ngày thường + 1 ngày cuối tuần)',
      t2F2: 'Đối chiếu POS, GrabFood/ShopeeFood & hóa đơn bằng OCR/AI',
      t2F3: 'Đo vật lý tủ mát, máy pha, điều hòa & rà 10 bẫy mặt bằng',
      t2F4: 'Hoàn 100% phí nếu trễ đồng hồ cam kết 72 giờ',
      t2Cta: 'Đặt Gói 72 Giờ',
      t3Name: 'Mở rộng & Đàm phán',
      t3Fit: 'Cho thương vụ 500 triệu – 1 tỷ đồng hoặc mua mô hình nhượng quyền F&B.',
      t3F1: 'Bao gồm toàn bộ 4 lớp thẩm định của Gói 72 Giờ',
      t3F2: 'Khảo sát đối chứng thêm 3 đối thủ hoặc cơ sở cùng chuỗi',
      t3F3: 'Tham chiếu kho PrepCheck Benchmark theo quận & hỗ trợ trả giá',
      t3Cta: 'Đặt Gói Pro',
      charterEyebrow: 'Nguyên tắc chống xung đột lợi ích',
      charterTitle: 'Chủ quán không thể mua nhãn "PrepCheck Verified"',
      charterLead: 'Sự độc lập là tài sản duy nhất khiến một báo cáo thẩm định có giá trị. PrepCheck khóa chặt ba ranh giới pháp lý và tài chính ngay từ ngày đầu.',
      cRule1Title: 'Chỉ Người mua trả phí',
      cRule1Body: 'PrepCheck không thu bất kỳ khoản phí nào từ chủ quán cũ để làm đẹp hồ sơ. Mã QR tóm tắt chỉ gắn cho báo cáo đã hoàn tất do người mua đặt.',
      cRule2Title: 'Đối tác B2B tách rời kết quả deal',
      cRule2Body: 'Nếu người mua đến qua đối tác giới thiệu, khoản chiết khấu 250.000đ được công khai minh bạch và chỉ phát sinh khi mua gói kiểm tra, không phụ thuộc việc chốt mua quán.',
      cRule3Title: 'Báo cáo trung lập, chuẩn pháp lý',
      cRule3Body: 'Chỉ trình bày chênh lệch số liệu ghi nhận và khoảng ước lượng doanh thu kèm mức độ tin cậy, bảo mật dữ liệu POS hai chiều bằng NDA.',
      faqHeading: 'Câu hỏi thường gặp',
      faq1Q: 'Nếu chủ quán từ chối mở phần mềm POS thì sao?',
      faq1A: 'Vì PrepCheck đã hoàn tất Pha Ẩn danh 6 ca trước khi báo bên bán, bạn vẫn có dữ liệu lưu lượng thực địa chuẩn xác. Nếu đã xuất trình Giấy ủy quyền hợp lệ mà chủ quán vẫn từ chối mở POS, đội kỹ thuật chuyển sang kiểm số thứ tự hóa đơn giấy, hóa đơn nguyên liệu và gắn cờ cảnh báo Red Flag ở mức tin cậy Trung bình.',
      faq2Q: 'Đồng hồ cam kết hoàn tiền 72 giờ bắt đầu chạy từ lúc nào?',
      faq2A: 'Để đảm bảo lịch khảo sát ẩn danh luôn phủ đủ 1 ngày thường và 1 ngày cuối tuần không bị kẹt lịch giữa tuần, đồng hồ 72 giờ xuất báo cáo chính thức bắt đầu đếm từ thời điểm hoàn tất khảo sát ẩn danh và nhận đủ Giấy ủy quyền cùng dữ liệu POS từ bên bán.',
      faq3Q: 'PrepCheck hiện phục vụ những khu vực nào?',
      faq3A: 'Giai đoạn hiện tại đội ngũ 5 thành viên cơ động trực tiếp đảm nhận toàn bộ các quận nội thành Hà Nội (trừ khu vực ngoại thành xa như Thạch Thất, Sơn Tây, Hòa Lạc) trước khi mở rộng thêm cộng tác viên và sang TP.HCM.',
      faq4Q: 'Chi phí khảo sát đồ uống trong pha ẩn danh ai chịu?',
      faq4A: 'Chi phí đồ uống thực nghiệm trong 6 ca khảo sát ẩn danh và đi lại đã được tính trọn gói trong mức phí 2.500.000đ (Gói 72 giờ) hoặc 4.500.000đ (Gói Pro), không phát sinh phụ phí cho người mua.',
      finalEyebrow: 'Đừng đặt cọc bằng cảm tính',
      finalTitle: 'Dành 72 giờ kiểm chứng trước khi ký hợp đồng sang nhượng hàng trăm triệu.',
      finalCta1: 'Đặt lịch thẩm định ngay',
      finalCta2: 'Bắt đầu từ Gói T1 (250.000đ)',
      footerNote: 'Dự án Apex Minds · Trường Kinh tế, Đại học Công nghiệp Hà Nội · SE Hackathon Challenge 2026',
      dlgKicker: 'ĐĂNG KÝ THẨM ĐỊNH PREPCHECK',
      dlgTitle: 'Đặt lịch kiểm tra thương vụ F&B',
      dlgPkg: 'Gói dịch vụ lựa chọn',
      dlgName: 'Họ và tên người mua',
      dlgPhone: 'Số điện thoại / Zalo',
      dlgLink: 'Địa chỉ quán hoặc link tin rao sang nhượng (tùy chọn)',
      dlgNda: 'Mọi thông tin quán được bảo mật tuyệt đối; không liên hệ bên bán trước khi xong pha ẩn danh.',
      dlgSubmit: 'Xác nhận đặt lịch',
      dlgDoneTitle: 'Đã ghi nhận yêu cầu thẩm định',
      dlgDoneBtn: 'Đóng cửa sổ',
    },
    en: {
      skip: 'Skip to main content',
      brandTag: 'PCS 72h',
      navProcess: '72h Protocol',
      navCalculator: 'Risk Calculator',
      navPricing: 'Packages',
      navCharter: 'Independence',
      navCta: 'Book Audit',
      heroEyebrow: 'Pre-Deposit F&B Due Diligence · Hanoi',
      heroTitle: 'Behind a <em>packed</em> cafe, is it real cash flow or a takeover trap?',
      heroLead: 'Traditional M&A firms ignore deals under 1B VND, while brokers earn commissions from sellers. PrepCheck works solely for buyers: 6 mystery-audit shifts, OCR/AI POS reconciliation, and a 10-point lease trap check in 72 hours.',
      heroPrimaryCta: 'Book a 72-Hour Audit',
      heroSecondaryCta: 'Estimate Deposit Risk',
      metric1Label: 'Report turnaround',
      metric1Sub: '100% refund if late',
      metric2Label: 'Target deal size',
      metric2Val: '100M – 1B',
      metric3Label: 'Zero conflict',
      metric3Val: '0 VND',
      metric3Sub: 'from shop sellers',
      dossierKicker: 'SAMPLE RED FLAG REPORT',
      caseTab1: 'Red Flag',
      caseTab2: 'High Trust',
      statDeclared: 'Seller claimed revenue',
      statObserved: 'Field-verified range',
      dossierCta: 'Audit your target shop →',
      gapEyebrow: 'The F&B Due Diligence Gap',
      gapTitle: 'Why small F&B buyers always carry the downside',
      gapNote: 'iPOS.vn & Nestlé Professional reports (2024–2026) and our Hanoi listing audit (1,340 raw posts in Oct 2026) show relentless store churn.',
      gapCol1Title: 'Self-viewing or broker tips',
      gapCol1Cost: '0 VND fee · 100% deposit at risk',
      gapCol1Body: 'One or two evening visits are easy to stage with hired crowds or fake delivery orders. Brokers take 3%–5% from sellers and rarely flag fatal flaws.',
      gapCol2Title: 'SME M&A / Audit Firms',
      gapCol2Cost: '70M – 200M VND · 2–4 weeks',
      gapCol2Body: 'Costs more than the shop itself, focuses on paper tax filings, and puts zero engineers on site to test espresso pressure or chiller wear.',
      gapCol3Title: 'PrepCheck 4-Layer PCS',
      gapCol3Cost: '250k – 4.5M VND · Delivered in 72h',
      gapCol3Body: 'Pairs financial analysts, lease reviewers, and refrigeration engineers. Mystery audits run before the seller is notified so reality stays unscripted.',
      fact1: 'F&B outlets nationwide (2025), forecast 333,600 in 2026',
      fact2: 'Outlets closed in H1 2025 alone (iPOS.vn)',
      fact3: 'Verified Hanoi takeover listings/mo (100M–1B) after filtering 44.8% noise',
      protoEyebrow: '4-Layer PCS System',
      protoTitle: 'Mystery audit first, authorization second. Zero staged traffic.',
      protoAside: 'The 72-hour SLA clock starts only after mystery shifts (1 weekday + 1 weekend) finish and three-party POS authorization is received.',
      step1Title: 'Mystery field count (6 shifts)',
      step1Sub: 'Before notifying seller · Hour 0',
      step2Title: 'POS & OCR/AI invoice cross-check',
      step2Sub: 'Hours 12–52 · Utilities, supplies, Grab/ShopeeFood',
      step3Title: 'Equipment test & 10 lease traps',
      step3Sub: 'Hours 36–64 · Hardware engineer & contract audit',
      step4Title: 'PrepCheck Benchmark & Red Flag Report',
      step4Sub: 'Hours 64–72 · Revenue band & confidence grade',
      calcEyebrow: 'Risk & Protection Estimator',
      calcTitle: 'Compare audit cost against the deposit on the line',
      calcDesc: 'Adjust the expected takeover price and Hanoi district to see how PrepCheck fee ratio compares with typical deposit exposure.',
      calcPriceLabel: 'Expected takeover / franchise price',
      calcDistrictLabel: 'Target district (Hanoi Benchmark)',
      calcPosLabel: 'Seller transparency posture',
      calcResultKicker: 'PRELIMINARY DEAL EXPOSURE',
      meterLow: 'Low exposure',
      meterHigh: 'High risk',
      calcDepositRisk: 'Deposit at risk (10%–20%)',
      calcNegoSave: 'Expected price leverage (5%–8%)',
      calcRecLabel: 'Recommended PrepCheck tier',
      priceEyebrow: 'Three Transparent Tiers',
      priceTitle: 'Flat buyer-only pricing, independent of deal outcome',
      t1Name: 'Self-Audit Kit',
      t1Fit: 'For buyers screening early listings before booking an on-site team.',
      perPack: '/ toolkit',
      perDeal: '/ deal',
      t1F1: '30-point F&B shop inspection checklist',
      t1F2: 'Excel break-even & cash flow workbook',
      t1F3: '10 lease & seller interview scripts',
      t1Cta: 'Get Tier T1 Kit',
      recommended: 'RECOMMENDED · CORE',
      t2Name: 'Standard 72-Hour Audit',
      t2Fit: 'For 100M – 500M VND shop takeovers across urban Hanoi.',
      t2F1: '6-shift mystery audit (1 weekday + 1 weekend day)',
      t2F2: 'OCR/AI cross-check of POS, delivery apps & utility bills',
      t2F3: 'Hardware test (chillers, espresso, AC) & 10-trap lease audit',
      t2F4: '100% refund if 72-hour SLA is missed',
      t2Cta: 'Book 72-Hour Audit',
      t3Name: 'Pro & Negotiation',
      t3Fit: 'For 500M – 1B VND deals or small franchise evaluations.',
      t3F1: 'Everything in the Standard 72-Hour Audit',
      t3F2: 'Benchmark visits to 3 local competitors or sister branches',
      t3F3: 'District PrepCheck Benchmark & price negotiation support',
      t3Cta: 'Book Pro Audit',
      charterEyebrow: 'Conflict-of-Interest Charter',
      charterTitle: 'Sellers cannot buy a "PrepCheck Verified" badge',
      charterLead: 'Independence is the only reason an audit report holds weight. PrepCheck enforces three strict boundaries from day one.',
      cRule1Title: 'Buyers are the sole paying party',
      cRule1Body: 'PrepCheck never charges sellers to polish listings. Summary QR codes belong strictly to completed buyer-commissioned reports.',
      cRule2Title: 'B2B referrals decoupled from closing',
      cRule2Body: 'Any 250,000 VND partner referral fee is disclosed upfront and applies only to audit bookings, never tied to whether you buy the shop.',
      cRule3Title: 'Neutral, NDA-protected reporting',
      cRule3Body: 'Reports present measured variances and revenue confidence intervals, backed by mutual POS non-disclosure agreements.',
      faqHeading: 'Frequently Asked Questions',
      faq1Q: 'What if the seller refuses to open their POS software?',
      faq1A: 'Because PrepCheck completes the 6-shift mystery count before the seller is notified, you already hold verified footfall evidence. If POS access is still refused after formal authorization, we audit paper ticket sequences and supply invoices and flag the report at Medium confidence.',
      faq2Q: 'When does the 72-hour refund clock start?',
      faq2A: 'To ensure every mystery audit covers one weekday and one weekend without mid-week delays, the 72-hour delivery SLA begins once the mystery shifts finish and signed authorization plus POS records are provided.',
      faq3Q: 'Which areas does PrepCheck cover right now?',
      faq3A: 'Our 5-person core team directly covers all urban districts of Hanoi (excluding distant outer areas like Thach That, Son Tay, and Hoa Lac) before expanding with student field auditors and launching in Ho Chi Minh City.',
      faq4Q: 'Who pays for mystery-audit drinks during the 6 shifts?',
      faq4A: 'All test beverages and field travel across the 6 mystery shifts are included in the flat 2.5M VND (72h) and 4.5M VND (Pro) packages with zero hidden add-ons.',
      finalEyebrow: 'Never wire a deposit on guesswork',
      finalTitle: 'Spend 72 hours verifying before signing a multi-hundred-million takeover.',
      finalCta1: 'Book an audit now',
      finalCta2: 'Start with Tier T1 (250,000 VND)',
      footerNote: 'Apex Minds · School of Economics, Hanoi University of Industry · SE Hackathon Challenge 2026',
      dlgKicker: 'PREPCHECK AUDIT REQUEST',
      dlgTitle: 'Schedule an F&B deal inspection',
      dlgPkg: 'Selected package',
      dlgName: 'Buyer full name',
      dlgPhone: 'Phone / Zalo number',
      dlgLink: 'Shop address or listing link (optional)',
      dlgNda: 'Strict confidentiality: we never contact the seller before mystery shifts conclude.',
      dlgSubmit: 'Confirm booking',
      dlgDoneTitle: 'Audit request recorded',
      dlgDoneBtn: 'Close window',
    },
  };

  let currentLang = 'vi';
  let currentCase = 'caution';
  let currentStep = 0;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function renderDossier() {
    const data = CASES[currentLang][currentCase];
    $('#dossierName').textContent = data.name;
    const badge = $('#verdictBadge');
    badge.textContent = data.badge;
    badge.className = data.badgeClass;
    $('#verdictConfidence').textContent = data.confidence;
    $('#statDeclared').textContent = data.declared;
    const obs = $('#statObserved');
    obs.textContent = data.observed;
    obs.className = data.observedClass;
    $('#dossierSavings').textContent = data.savings;

    const checksEl = $('#dossierChecks');
    checksEl.replaceChildren();
    data.checks.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'check-row';
      const dot = document.createElement('span');
      dot.className = `check-dot ${item.dot}`;
      const wrap = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = item.title;
      const p = document.createElement('p');
      p.textContent = item.text;
      wrap.append(strong, p);
      row.append(dot, wrap);
      checksEl.append(row);
    });
  }

  function renderProtocol() {
    const item = PROTOCOLS[currentLang][currentStep];
    const panel = $('#protocolDetail');
    if (panel) {
      panel.classList.remove('is-swapping');
      void panel.offsetWidth;
      panel.classList.add('is-swapping');
    }
    $('#protoBadge').textContent = item.badge;
    $('#protoTitleText').textContent = item.title;
    $('#protoBodyText').textContent = item.body;
    const list = $('#protoList');
    list.replaceChildren();
    item.items.forEach((txt) => {
      const li = document.createElement('li');
      li.textContent = txt;
      list.append(li);
    });
  }

  function updateCalculator() {
    const priceM = Number($('#dealPriceRange').value);
    const district = $('#districtSelect').value;
    const posPosture = $('#posSelect').value;

    const isPro = priceM > 500 || posPosture === 'rush';
    const feeM = isPro ? 4.5 : 2.5;
    const feeText = isPro
      ? (currentLang === 'vi' ? 'Gói Pro · 4.500.000đ' : 'Pro Tier · 4,500,000 VND')
      : (currentLang === 'vi' ? 'Gói 72 Giờ · 2.500.000đ' : '72h Tier · 2,500,000 VND');

    const depLow = Math.round(priceM * 0.10);
    const depHigh = Math.round(priceM * 0.20);
    const saveLow = Math.round(priceM * 0.05);
    const saveHigh = Math.round(priceM * 0.08);
    const ratioPct = ((feeM / priceM) * 100).toFixed(2).replace('.', currentLang === 'vi' ? ',' : '.');

    const districtNames = {
      'cau-giay': currentLang === 'vi' ? 'Cầu Giấy' : 'Cau Giay',
      'dong-da': currentLang === 'vi' ? 'Đống Đa' : 'Dong Da',
      'hoan-kiem': currentLang === 'vi' ? 'Hoàn Kiếm' : 'Hoan Kiem',
      'hai-ba-trung': currentLang === 'vi' ? 'Hai Bà Trưng' : 'Hai Ba Trung',
      'thanh-xuan': currentLang === 'vi' ? 'Thanh Xuân' : 'Thanh Xuan',
    };

    $('#dealPriceOutput').textContent = currentLang === 'vi'
      ? `${priceM} triệu đồng`
      : `${priceM}M VND`;

    $('#calcDepositVal').textContent = currentLang === 'vi'
      ? `${depLow} – ${depHigh} triệu`
      : `${depLow}M – ${depHigh}M VND`;

    $('#calcSaveVal').textContent = currentLang === 'vi'
      ? `${saveLow} – ${saveHigh} triệu`
      : `${saveLow}M – ${saveHigh}M VND`;

    $('#calcTierName').textContent = feeText;
    $('#calcBookBtn').dataset.openBooking = isPro ? 'pro' : '72h';
    $('#calcBookBtn').textContent = currentLang === 'vi'
      ? `Đặt ${isPro ? 'Gói Pro' : 'Gói 72 Giờ'} cho thương vụ này`
      : `Book ${isPro ? 'Pro Tier' : '72h Tier'} for this deal`;

    const ratioPill = $('#calcRatioPill');
    if (ratioPill) {
      ratioPill.textContent = currentLang === 'vi' ? `${ratioPct}% vốn` : `${ratioPct}% of deal`;
    }

    const meterFill = $('#riskMeterFill');
    if (meterFill) {
      const baseRisk = ((priceM - 100) / 900) * 52 + 24;
      const postureBonus = posPosture === 'rush' ? 24 : posPosture === 'hesitant' ? 14 : 0;
      const pct = Math.min(98, Math.max(18, Math.round(baseRisk + postureBonus)));
      meterFill.style.width = `${pct}%`;
    }

    const noteEl = $('#calcTierNote');
    if (currentLang === 'vi') {
      const postureHint = posPosture === 'hesitant'
        ? ' Bên bán ngại mở POS cần ưu tiên pha ẩn danh 6 ca trước khi báo.'
        : posPosture === 'rush'
          ? ' Bên bán hối cọc gấp là tín hiệu rủi ro cao, cần đối chiếu thêm đối thủ khu vực.'
          : '';
      noteEl.innerHTML = `Chi phí thẩm định chỉ tương đương <strong>${ratioPct}%</strong> tổng vốn thương vụ tại ${districtNames[district]}.${postureHint}`;
    } else {
      const postureHint = posPosture === 'hesitant'
        ? ' Seller reluctance on POS makes 6-shift mystery counting essential.'
        : posPosture === 'rush'
          ? ' Pressure for a fast deposit warrants Pro competitor benchmarking.'
          : '';
      noteEl.innerHTML = `Audit cost equals just <strong>${ratioPct}%</strong> of your deal value in ${districtNames[district]}.${postureHint}`;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    $$('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });

    $$('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const optMaps = {
      vi: {
        '#districtSelect': [
          'Cầu Giấy (Mật độ cao · Cạnh tranh mạnh)',
          'Đống Đa (Mặt bằng đắt · Chi phí thuê nhạy cảm)',
          'Hoàn Kiếm (Lưu lượng du lịch · Biến động mùa)',
          'Hai Bà Trưng (Sinh viên & văn phòng)',
          'Thanh Xuân (Khu dân cư · Giao hàng cao)',
        ],
        '#posSelect': [
          'Chủ quán sẵn sàng mở POS sau khi ủy quyền',
          'Chủ quán né tránh, chỉ gửi ảnh chụp doanh thu',
          'Bên bán hối thúc đặt cọc gấp trong 48 giờ',
        ],
        '#pkgSelect': [
          'Gói T1 – Tự kiểm tra (250.000đ)',
          'Gói 72 Giờ – Thẩm định tiêu chuẩn (2.500.000đ)',
          'Gói Pro – Mở rộng & Đàm phán (4.500.000đ)',
        ],
      },
      en: {
        '#districtSelect': [
          'Cau Giay (High density · Strong competition)',
          'Dong Da (High rent · Margin sensitive)',
          'Hoan Kiem (Tourist footfall · Seasonal shifts)',
          'Hai Ba Trung (University & office crowd)',
          'Thanh Xuan (Residential · Heavy delivery)',
        ],
        '#posSelect': [
          'Seller willing to open POS after authorization',
          'Seller hesitant, shares screenshots only',
          'Seller pushing for fast deposit within 48h',
        ],
        '#pkgSelect': [
          'Tier T1 – Self-Audit Kit (250,000 VND)',
          '72-Hour Tier – Standard Audit (2,500,000 VND)',
          'Pro Tier – Benchmark & Negotiation (4,500,000 VND)',
        ],
      },
    };

    Object.entries(optMaps[lang]).forEach(([sel, labels]) => {
      const select = $(sel);
      if (!select) return;
      Array.from(select.options).forEach((opt, i) => {
        if (labels[i]) opt.textContent = labels[i];
      });
    });

    $('#buyerName').placeholder = lang === 'vi' ? 'Nguyễn Văn A' : 'Alex Nguyen';
    $('#shopLink').placeholder = lang === 'vi'
      ? 'Ví dụ: Quán cà phê đường Xuân Thủy, Cầu Giấy'
      : 'e.g. Cafe on Xuan Thuy St, Cau Giay';

    renderDossier();
    renderProtocol();
    updateCalculator();
  }

  // Case tabs
  $$('.case-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentCase = tab.dataset.case;
      $$('.case-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderDossier();
    });
  });

  // Protocol tabs
  $$('.proto-step').forEach((step) => {
    step.addEventListener('click', () => {
      currentStep = Number(step.dataset.step);
      $$('.proto-step').forEach((s) => {
        const active = s === step;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-selected', String(active));
      });
      renderProtocol();
    });
  });

  // Language switcher
  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Calculator listeners
  $('#dealPriceRange').addEventListener('input', updateCalculator);
  $('#districtSelect').addEventListener('change', updateCalculator);
  $('#posSelect').addEventListener('change', updateCalculator);

  // Mobile menu
  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileNav.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Native Dialog Booking Flow
  const dialog = $('#bookingDialog');
  const form = $('#bookingForm');
  const fieldsBox = $('#bookingFields');
  const successBox = $('#bookingSuccess');
  const errorBox = $('#formError');

  function openBooking(pkg) {
    $('#pkgSelect').value = pkg || '72h';
    fieldsBox.hidden = false;
    successBox.hidden = true;
    errorBox.hidden = true;
    dialog.showModal();
  }

  $$('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(btn.dataset.openBooking));
  });

  $('#closeDialogBtn').addEventListener('click', () => dialog.close());
  $('#doneCloseBtn').addEventListener('click', () => dialog.close());

  // Light dismiss on backdrop click
  dialog.addEventListener('click', (e) => {
    const rect = dialog.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#buyerName').value.trim();
    const phone = $('#buyerPhone').value.trim();
    const pkg = $('#pkgSelect').selectedOptions[0].textContent;
    const shop = $('#shopLink').value.trim();

    if (name.length < 2 || phone.length < 8) {
      errorBox.hidden = false;
      errorBox.textContent = currentLang === 'vi'
        ? 'Vui lòng nhập họ tên và số điện thoại hợp lệ để đội ngũ liên hệ tư vấn.'
        : 'Please enter a valid name and phone number so our team can reach you.';
      return;
    }

    errorBox.hidden = true;
    fieldsBox.hidden = true;
    successBox.hidden = false;
    $('#successSummary').textContent = currentLang === 'vi'
      ? `Cảm ơn ${name}. Yêu cầu ${pkg}${shop ? ` cho địa điểm "${shop}"` : ''} đã được lưu nháp. Bạn có thể liên hệ ngay Hotline 0794 161 925 để kích hoạt lịch khảo sát ẩn danh.`
      : `Thank you, ${name}. Your ${pkg}${shop ? ` request for "${shop}"` : ''} is queued. Reach 0794 161 925 anytime to initiate the mystery audit.`;
  });

  // --------------------------------------------------------------------------
  // 3D Depth, Ambient Perspective Canvas & Scroll Kinetics
  // --------------------------------------------------------------------------
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initScrollProgress() {
    const update = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      doc.style.setProperty('--scroll-progress', progress.toFixed(4));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    if (!target || reducedMotion) return;
    const prefix = el.dataset.prefix || '';
    const start = performance.now();
    const duration = 900;
    const fmt = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${prefix}${fmt(Math.round(target * eased))}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initReveals() {
    const targets = $$('[data-reveal]');
    if (!targets.length) return;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('[data-count]').forEach((numEl) => {
            if (!numEl.dataset.counted) {
              numEl.dataset.counted = '1';
              animateCounter(numEl);
            }
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => obs.observe(el));
  }

  function initDossier3D() {
    const card = $('#dossierCard');
    if (!card || reducedMotion) return;

    let targetRx = 0;
    let targetRy = -2.2;
    let currentRx = 0;
    let currentRy = -2.2;
    let hovering = false;
    let targetMx = 65;
    let targetMy = 25;
    let currentMx = 65;
    let currentMy = 25;

    const canHover = window.matchMedia('(hover: hover)').matches;
    if (canHover) {
      card.addEventListener('pointerenter', () => {
        hovering = true;
        card.style.setProperty('--sheen-alpha', '0.85');
      });
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        targetRy = (nx - 0.5) * 11;
        targetRx = (0.5 - ny) * 9;
        targetMx = nx * 100;
        targetMy = ny * 100;
      });
      card.addEventListener('pointerleave', () => {
        hovering = false;
        targetRx = 0;
        targetRy = -2.2;
        card.style.setProperty('--sheen-alpha', '0.45');
      });
    }

    const startTime = performance.now();
    function frame(now) {
      const t = (now - startTime) / 1000;
      const idleFloatY = Math.sin(t * 1.15) * 5.5;
      const idleRx = hovering ? 0 : Math.cos(t * 0.85) * 1.3;
      const idleRy = hovering ? 0 : Math.sin(t * 0.7) * 1.6;

      currentRx += (targetRx + idleRx - currentRx) * 0.09;
      currentRy += (targetRy + idleRy - currentRy) * 0.09;
      currentMx += (targetMx - currentMx) * 0.12;
      currentMy += (targetMy - currentMy) * 0.12;

      card.style.transform = `translate3d(0, ${idleFloatY.toFixed(2)}px, 0) rotateX(${currentRx.toFixed(
        2
      )}deg) rotateY(${currentRy.toFixed(2)}deg)`;
      card.style.setProperty('--mx', `${currentMx.toFixed(1)}%`);
      card.style.setProperty('--my', `${currentMy.toFixed(1)}%`);

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCardMicroTilt() {
    if (reducedMotion || !window.matchMedia('(hover: hover)').matches) return;
    $$('.price-card, .ledger-col').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) translate3d(0, -4px, 0) rotateX(${(-ny * 4.5).toFixed(
          2
        )}deg) rotateY(${(nx * 5.5).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  function initHeroCanvas() {
    const canvas = $('#heroAmbient');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let pointerX = 0;
    let pointerY = 0;
    let isHeroVisible = true;

    const nodes = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 100) / 100 - 0.5,
      y: ((i * 41) % 100) / 100 - 0.5,
      z: ((i * 29) % 100) / 100,
      phase: i * 0.65,
      accent: i % 5 === 0,
    }));

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener(
      'pointermove',
      (e) => {
        pointerX = e.clientX / Math.max(1, window.innerWidth) - 0.5;
        pointerY = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      },
      { passive: true }
    );

    if ('IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
        },
        { threshold: 0.01 }
      );
      heroObs.observe(canvas.parentElement);
    }

    const start = performance.now();
    function draw(now) {
      requestAnimationFrame(draw);
      if (!isHeroVisible || width < 10) return;

      const t = (now - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const angleY = t * 0.08 + pointerX * 0.35;
      const angleX = pointerY * 0.22;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = nodes.map((n) => {
        const wx = n.x * 1.15;
        const wy = n.y * 0.9 + Math.sin(t * 0.7 + n.phase) * 0.04;
        const wz = n.z - 0.5;

        const rx = wx * cosY - wz * sinY;
        const rz1 = wx * sinY + wz * cosY;
        const ry = wy * cosX - rz1 * sinX;
        const rz = wy * sinX + rz1 * cosX;

        const depth = 1.65 / (2.15 + rz);
        return {
          sx: width * 0.52 + rx * width * 0.68 * depth,
          sy: height * 0.5 + ry * height * 0.75 * depth,
          r: Math.max(1.2, 2.7 * depth),
          alpha: Math.min(0.32, Math.max(0.05, 0.22 * depth)),
          accent: n.accent,
        };
      });

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 21000) {
            const lineAlpha = (1 - distSq / 21000) * 0.075;
            ctx.strokeStyle =
              projected[i].accent || projected[j].accent
                ? `rgba(217, 93, 57, ${lineAlpha.toFixed(3)})`
                : `rgba(20, 20, 19, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      projected.forEach((p) => {
        ctx.fillStyle = p.accent
          ? `rgba(217, 93, 57, ${(p.alpha * 1.35).toFixed(3)})`
          : `rgba(20, 20, 19, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    requestAnimationFrame(draw);
  }

  // Init
  applyLanguage('vi');
  initScrollProgress();
  initReveals();
  initDossier3D();
  initCardMicroTilt();
  initHeroCanvas();
})();
