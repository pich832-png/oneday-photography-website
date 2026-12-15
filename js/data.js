/* =====================================================================
   CONTENT FILE — edit here to add photos / projects.
   Put images in  images/<folder>/  and list file names in `photos`.
   Optional photo flags:  "w" = wide, "t" = tall, "big" = large feature.
   Example: photos: ["01.jpg", ["02.jpg","w"], ["03.jpg","t"]]
   hero / portrait: set to an image path, e.g. "images/hero.jpg"
   ===================================================================== */
window.SITE = {
  hero: "drive:1NUnd6XsAZ9ZCNqevfM3m8ctYxUTEralR",   // Ritz-Carlton Koh Samui — swap for any image (drive:ID or images/x.jpg)
  portrait: "",      // e.g. "images/portrait.jpg"
  categories: [
    { id: "all", en: "All", th: "ทั้งหมด" },
    { id: "architecture", en: "Architecture", th: "สถาปัตยกรรม" },
    { id: "aerial", en: "Aerial", th: "ภาพมุมสูง" },
    { id: "lifestyle", en: "Lifestyle", th: "ไลฟ์สไตล์" },
    { id: "food", en: "Food", th: "อาหาร" },
    { id: "commercial", en: "Commercial", th: "คอมเมอร์เชียล" }
  ],
  projects: [
    {"id": "ritz-samui", "cat": ["architecture", "aerial", "lifestyle"], "folder": "", "title": "The Ritz-Carlton <em>Koh Samui</em>", "place": "Taling Ngam, Koh Samui", "en": "Hillside villas and ocean horizons — architecture, landscape and light at a luxury beachfront resort.", "th": "วิลล่าบนเนินเขาและเส้นขอบฟ้าของมหาสมุทร สถาปัตยกรรม ภูมิทัศน์ และแสง ณ รีสอร์ตริมหาดระดับลักชัวรี", "photos": ["drive:1NUnd6XsAZ9ZCNqevfM3m8ctYxUTEralR", "drive:1PRljCES77HdridbbmgsnWC4G_H2s5mSz", "drive:1InKR7zcRglgZnQpAmkzoN4Q_xkOpERqI", "drive:1ikSRmz0uItwT45A4Ctnetbus5NxHsXSC", "drive:1Pn2OC_l-bW7xa4WtG89aGCNkzHfyMNh3", "drive:1SpMwwnF2dRwVdIpm1TSK5AZzBaYC3L8x", "drive:1T7VR3ibeg5GFgGCA9c9tHSZ9PLZQ53Uo", "drive:1FpPQF7M-CCM762MLESlBdSF-d5CqrtU0", "drive:1mShevJ86wd4dUnhrFCFIn0iS_6OSVAv5", "drive:1qRRv_JhaSV64pbZY3B_B4V0dY72hX11d", "drive:10uo6B0niud4yB3CzQyNOjxnOX1J7bMPh", "drive:1v7VZQgzpGWlSdiFGEBw8go5aDW-D2SJi"]},
    {"id": "cape-fahn", "cat": ["architecture", "lifestyle"], "folder": "", "title": "Cape <em>Fahn</em>", "place": "Private island, Koh Samui", "en": "Serenity and independence on a private island, cut off from the outside world — panoramic views stretching from the foot of the bed to the horizon.", "th": "ความสงบเงียบและเป็นอิสระบนเกาะส่วนตัวที่ตัดขาดจากโลกภายนอก มุมมองพาโนรามาที่ทอดยาวจากห้องปลายเตียงสู่เส้นขอบฟ้า", "photos": ["drive:1xE-Zup_VXeBoNtbVfCLEORJ_j2I523e7", "drive:1FxnWScQEB5pYeRNAyHT_Jd5Mb0WkDX0o", "drive:1aRQ_s24ht01WpvTx_TyAOi2ajQHQuFQG", "drive:1CJh3si687A_J7mK6jVJQInPiBxUwh-4m", "drive:1J79racemglJUAgA7JRgn4uI_4uxS8CKZ"]},
    {"id": "four-seasons", "cat": ["architecture", "lifestyle"], "folder": "", "title": "Four <em>Seasons</em>", "place": "Koh Samui", "en": "World-class architectural design merged with tropical landscape — simplicity of life turned into enduring luxury.", "th": "งานออกแบบโดยสถาปนิกระดับโลก ผสานภูมิทัศน์เขตร้อน ความเรียบง่ายของชีวิตกลายเป็นความหรูหราที่ยั่งยืน", "photos": ["drive:1wDsVsvT8wihBUGOl7Yk0CdIlQsQ3pXTK", "drive:1x0CFKQbsZrLXHp6tlqzqsDGtHWgCm2qe", "drive:1F2LnBQS0nCCf-qn-7bklVj0eKt-8jsNH", "drive:1GINcthYXNzc6XtbloO6WP87-8wgLdJr2", "drive:1TE9DoqeAwycQd6wquljpl0v8IDSHIrF6", "drive:1O7hmj1sa7-BAC4N2qgA7-EmU409JscTb", "drive:1JMdBJNdviByB7fl3EDghibQjFWC-nz9X", "drive:1TXtN23JxyshRbeRdpfc1o-5v_KhoUoWA", "drive:1-KstMIGraYsOJ1siiDX1buhGJ62GozCU", "drive:1ZPCqDRYnBNTD7fZ2nO_w_1JpHckMvRr8", "drive:1ugpyNom8faK0fbFIz03cIJO35UYgrDOX", "drive:137BX4qRHIcfQtsTAlnEyztJEoPRXLbYv"]},
    {"id": "kimpton", "cat": ["architecture", "lifestyle"], "folder": "", "title": "Kimpton <em>Kitalay</em>", "place": "Koh Samui", "en": "An oceanfront villa that reflects the spirit of the local community; coconut palms cast lines of light and shadow across the Olympic-size pool in the afternoon.", "th": "วิลล่าโอเชียนฟร้อนท์ที่สะท้อนจิตวิญญาณของชุมชนท้องถิ่น แนวต้นมะพร้าวสร้างเส้นแสงและเงาให้แก่สระว่ายน้ำขนาดโอลิมปิกในช่วงบ่าย", "photos": ["drive:1LwytGwyIkdAk7Igob0g68YLdreMlV2kO", "drive:1RuixIUdW-8hrmYbQOvenpbt8dCegYq6C", "drive:1YoPnefzDfqSTUbf3e2bqvNadpgecQO3P", "drive:1H1FCNj8EmFahlY7kqWH110MIfdOboVLG", "drive:1T-0Z5Tk5G23k2ZMHmR20wj9nwYgFZiVu", "drive:1B21ofDu2NOUNV2YMQHIBEo6BI3ZHjPbv", "drive:1q938OKcBeQSHDITEoi3txdTokLXFGXeJ", "drive:1BgnhfrlIZU1xKOnLkbedyhEamJLT5zNM", "drive:11jUL62QTng1zh_hZeStc9IhTsKzZ5Sfo", "drive:1DWO4w-cK0jmrB-Mp-MGPBQ20axbjrAuJ", "drive:1mZqERY0b4hfp3_Yd0W5xbrgX5w8fKQ0h", "drive:1-P61X2ocBhbShDQ8t7MPwphmTokPsdyR"]},
    {"id": "anantara", "cat": ["architecture", "lifestyle"], "folder": "", "title": "Anantara <em>Lawana</em>", "place": "Chaweng, Koh Samui", "en": "A distinctive Sino-Thai romance — local heritage blended with the calm of the coast; sunset from the beach or villa terrace as the sky turns golden orange.", "th": "มู้ดที่โดดเด่นคือความโรแมนติกแบบชิโนไทย ผสมผสานมรดกท้องถิ่นเข้ากับความสงบของชายฝั่งอย่างลงตัว จับภาพจากชายหาดหรือระเบียงวิลล่าตอนพระอาทิตย์ตก", "photos": ["drive:1SJ_cA-yXPGs-T4ue7NAlLAV_LhzvQR1l", "drive:1NB2seAi2IOXjz-9lOvcEQ3DWfYYMwGrH", "drive:10e_1s8UJQXvZxePelNoEU3xVBUhIv6p3", "drive:1MI-PGXBFth5tL2GcMVf95cOi-iSiDlEI", "drive:1RfMqLae9IBBW2p6ZaSTwzME0Bs2ynjKI", "drive:10rlQ-4HHO6bvkNPPNs1nXW_vWpvPIf36", "drive:19YIrNYEK4UhAh1SSRnO1yHmGmykx5ktL", "drive:1UJSyhOqpM6fsLTJz5DnpWTcJ6JHhUfa6", "drive:1IgKP2v-OtoYsMs5udbZDfJBaeKbdo06r", "drive:1hUftsx9TJCd0btbh6tO8U4TIVDoBWXNV", "drive:1K-kEVqedSuFWTynaIVofDSsjImls8p92", "drive:1-efBQYuxgfRsK9O0IeOYHbZulJf22_ig"]},
    {"id": "conrad", "cat": ["architecture", "aerial", "lifestyle"], "folder": "", "title": "Conrad <em>Koh Samui</em>", "place": "Koh Samui", "en": "Refined architecture, interiors and tropical landscape through natural light and considered composition.", "th": "สถาปัตยกรรม อินทีเรียร์ และภูมิทัศน์เขตร้อน ผ่านแสงธรรมชาติและองค์ประกอบภาพที่พิถีพิถัน", "photos": ["drive:1-lSPSlOFLqptPb_QWULZ-bPyMU5ZTetz", "drive:1_MTxEWCtcu12v5MKkQOdnGUvTHM51Bi9", "drive:1ZZDUYm2f34efDofhQy7Cmxt4PGJKAewu", "drive:1s5vxRta4oQ-gw1D-MHbMz5P_HL4viBpO", "drive:14C1ftW3kZOU7cTAxMatJUBeyIlYsBKp2", "drive:1iRvbHXmKUoicDLKldJq58BSdu3VITvsr", "drive:1L9UwcB2Xhz5GaHhQmUQpB6xwoxLWAJgh", "drive:1S7BK5gC3h6fZBiOy9yQ0YjsWLjDsM5Bw", "drive:11I-DsOqf42tlTmo5POnFJyhsNsq3Lpd8", "drive:17jtnuiRGYYh0wvjmnhbwc3SsxbmoFb4Q", "drive:1spmwH9cNYgvsjLWBtR2SCwqCzKqTcvlx", "drive:12fiKmQOHCLH_kotLWVlqaMbO1tUB_dlu"]},
    {"id": "oceana", "cat": ["architecture", "lifestyle"], "folder": "", "title": "Oceana", "place": "Residence", "en": "Light, space and sea air — a quiet study in coastal living.", "th": "แสง พื้นที่ และลมทะเล — งานศึกษาชีวิตริมชายฝั่งอันเงียบสงบ", "photos": ["drive:19ytZ1c0h8dzfYyxkcLRAyLTDvxdNtWwj", "drive:1b-Z04oSr9N9iK62H6la67ydc4J63kgK7", "drive:1l97twC6N9Wi4n3k_AcO9ceXYZFL7guhV", "drive:181Tod6HxAuCub-xMzu5LoDCE_Ir_-T5-", "drive:1oTxMY11i1j1CA8pHl2Me8ArS_9dqOj8Y", "drive:18gs2rHQSgo5zjPy-M9D6xSXLaMfBmNQf", "drive:1cLZx4V6jR2G7UIlQEW-Suyks3Xg7o952", "drive:1vxCE2ohoyAySMKiUCacdvUmtoM1CXJW6", "drive:1v9e9pQfmVh8G_04cGL8-drgizhMFuGTk", "drive:13vSzDhlibQ7ea1hMijq6HzU92_kRODYx", "drive:1LpcxhbAnn_xqw2o-9dNjhls5ONAZadeZ", "drive:1F_BpigwzKYjqd_SzkfA7cRDXQRZQk56x"]},
    {"id": "ritz-maldives", "cat": ["aerial", "architecture"], "folder": "", "title": "The Ritz-Carlton <em>Maldives</em>", "place": "Fari Islands, Maldives", "en": "Captured from above, these images showcase the harmony between architecture, nature and the turquoise waters of the Maldives — created for a coffee table book.", "th": "ภาพมุมสูงที่แสดงความกลมกลืนของสถาปัตยกรรม ธรรมชาติ และน้ำทะเลสีเทอร์ควอยซ์ของมัลดีฟส์ สร้างสรรค์เพื่อหนังสือ coffee table book", "photos": ["drive:1dIgQA1URKzgua-A6ugJofrhkePmZAMD4"]},
    {"id": "automotive", "cat": ["commercial"], "folder": "", "title": "Commercial <em>& Automotive</em>", "place": "MINI · Mercedes-Benz", "en": "Commercial and advertising work for automotive brands.", "th": "งานภาพถ่ายเชิงพาณิชย์และโฆษณาสำหรับแบรนด์รถยนต์", "photos": ["drive:1-ipmtvlcA8WRe3U-B9x7XEcue0nX7THO", "drive:1i8R_EY3c6_vKhKew9d7itlfJTkMdf4D9", "drive:1Cp4TN0W4se8_EmsI_hFnDcNajAbUNOtV", "drive:11VA3764XMAL8Y8tSduQVNnoDfdnfdNUq", "drive:1FPIhp8KwxowTVi9Jkv8_PaEVtAJ2C2DL", "drive:1SRruypcoFIlh_J5YZ30BWd5tv1LGJkoC","drive:149oPK9JBe6f_CowjL3F47p-9VXI1f_1P","drive:1ugZcXfo5aKBemqV6Z0xEi3X8U1rOs9P_","drive:13Y3nlRHabY1GoV6oDCBQFVnKuo1oJKvT","drive:1eYMdpg3YeEd4VcNVCPGZFwKTUZCSuBDb","drive:1_Y2fMThjo27B6bWo8UFGSbJBTTFxDZpY","drive:1DarBl1O766q_el5LoGBYyLce57xAQwF0"]},
    {"id": "food-selected", "cat": ["food"], "folder": "", "title": "Food & <em>Beverage</em>", "place": "Selected restaurants", "en": "Food and beverage photography ranging from casual dining to fine dining — natural and controlled light, tailored to each cuisine and visual concept.", "th": "ภาพอาหารและเครื่องดื่มตั้งแต่ร้านทั่วไปจนถึงไฟน์ไดนิ่ง ใช้แสงธรรมชาติและแสงควบคุมให้เหมาะกับแต่ละอาหารและคอนเซ็ปต์", "photos": ["drive:1Ous-u7B3CopWqflIj7BvSHCzwqmTGeTX", "drive:18DQdSuLSgoEXkKnQgtZ8hvK1eavB5mKx", "drive:1EHvocPhSFgT40w9WhuHqhEewxXuvxpXY", "drive:14OBeAkuLX_Ard3L2xNUY3Q78mx4kgTeM", "drive:1WV_lp_8HBa1WJXULSHwLEDZnQrGHVZHG", "drive:1hl17RRSiPcaq3lWWjS-kIA5kt-Zh3vlb", "drive:1u8kebJwKHIlBivHjEVWzBBXkB10dHKnd", "drive:1TMDra_VwVT0i0LNPIw0k7Hh4Nn4AvUKg", "drive:1VGC0F6DezL-aMyqa_ZglJjPlXb08IK8W", "drive:13PlYWM_Pcvr0GBMc0jh5kk3GlMsbbHCx", "drive:1nQTGjuuGY_7FubLAdt9Ngrv3OQPnbUUr", "drive:1v09dvsbNHJq_ksjYNLnrmsBBkr41OHwG", "drive:1jzx1m-a_zJjtFoGc2qyMZdryGicauBCM", "drive:14Gfma28nE4Y2TC5gAN_tGi1yzugbhcXH", "drive:1R981Y2q-UaQh6OHJpFosbjj0hTUiGhiL", "drive:15DyF5JZJZXViKTZoptUvih0bk7qbUlVo", "drive:1-uaCBq0v88kLqgU0_vqigQ7eVXvfgNqZ", "drive:1Ka_0gmJfCYf5hynLlqqdoaWhL1Wr5qCD"]},
    { id: "devasom", cat: ["architecture"], folder: "devasom-khao-lak",
      title: "Devasom <em>Khao Lak</em>", place: "Khao Lak, Phang Nga",
      en: "Architectural photography capturing the resort’s timeless design, refined details and atmosphere.",
      th: "ภาพสถาปัตยกรรมที่ถ่ายทอดดีไซน์ รายละเอียด และบรรยากาศอันเหนือกาลเวลาของรีสอร์ต",
      photos: [] },
    { id: "centara-reserve", cat: ["architecture","lifestyle"], folder: "centara-reserve",
      title: "Centara <em>Reserve</em>", place: "Chaweng, Koh Samui",
      en: "Design that blends classic and contemporary, giving Chaweng beachfront a distinctive identity.",
      th: "งานออกแบบที่ผสมผสานกลิ่นอายคลาสสิกเข้ากับความร่วมสมัย สร้างเอกลักษณ์ที่ไม่เหมือนใครให้กับริมหาดเฉวง",
      photos: [] },
    { id: "devasom-takola", cat: ["food"], folder: "food/devasom-takola",
      title: "Devasom <em>Takola</em> Thai Restaurant", place: "MICHELIN Guide 2021–2024",
      en: "Directional light, shadow and atmosphere to add depth and visual impact.",
      th: "ใช้แสงที่มีทิศทาง เงา และบรรยากาศ เพื่อเพิ่มมิติและพลังของภาพ",
      photos: [] },
    { id: "sook-siam", cat: ["food"], folder: "food/sook-siam",
      title: "Sook <em>Siam</em>", place: "Thai cuisine",
      en: "Controlled light and shadow to bring out the colour, texture and character of each dish.",
      th: "ควบคุมแสงและเงาเพื่อเผยสี พื้นผิว และเอกลักษณ์ของแต่ละจาน",
      photos: [] },
    { id: "suikin", cat: ["food"], folder: "food/suikin",
      title: "Suikin <em>Japanese</em> Restaurant", place: "Established 1999",
      en: "An authentic Japanese dining experience, with ingredients imported directly from Japan.",
      th: "ประสบการณ์อาหารญี่ปุ่นต้นตำรับ ก่อตั้งปี 1999 วัตถุดิบนำเข้าตรงจากญี่ปุ่น",
      photos: [] },
    { id: "penne", cat: ["food"], folder: "food/penne",
      title: "Penne <em>Italian</em> Home Cook", place: "Italian",
      en: "Clean, vibrant food photography focused on colour, texture and presentation.",
      th: "ภาพอาหารสะอาดตา สีสันสดใส เน้นสี พื้นผิว และการจัดจาน",
      photos: [] },
    { id: "hungry-beef", cat: ["food"], folder: "food/hungry-beef-noodle",
      title: "Hungry <em>Beef Noodle</em>", place: "Branding & media",
      en: "Food and product imagery for branding and media content.",
      th: "ภาพอาหารและผลิตภัณฑ์เพื่อแบรนด์และสื่อ",
      photos: [] },
    { id: "aulis", cat: ["food"], folder: "food/aulis-phuket",
      title: "Aulis <em>Phuket</em>", place: "Iniala Beach House · Michelin-starred Chef’s Table",
      en: "Working with organic textures and natural elements, with considered lighting and perspective.",
      th: "ทำงานกับพื้นผิวออร์แกนิกและองค์ประกอบธรรมชาติ ด้วยแสงและมุมมองที่พิถีพิถัน",
      photos: [] },
    { id: "royd", cat: ["food"], folder: "food/royd-phuket",
      title: "Royd <em>Phuket</em>", place: "MICHELIN Guide 2024–2026",
      en: "Fine-dining imagery, from plates to atmosphere.",
      th: "ภาพไฟน์ไดนิ่ง ตั้งแต่จานอาหารถึงบรรยากาศ",
      photos: [] }
  ]
};

window.I18N = {
  en: {
    "nav.work":"Portfolio","nav.about":"About","nav.exp":"Experience","nav.contact":"Contact",
    "hero.eyebrow":"Architectural · Hospitality · Food",
    "hero.sub":"Photographer — capturing the harmony between architecture, landscape and light.",
    "hero.cta":"View portfolio",
    "intro.quote":"“Capturing the harmony between architecture, landscape, and natural surroundings.”",
    "work.title1":"Selected","work.title2":"Work","work.role":"Location",
    "about.eyebrow":"About",
    "about.p1":"A native of Chiang Mai, Phubet began his career in Northern Thailand before expanding his practice to Bangkok. He has built an extensive portfolio in hospitality across Khao Lak, Phuket, and other key destinations in Southern Thailand.",
    "about.p2":"His expertise encompasses architectural, interior, and lifestyle photography, as well as food and fine-dining imagery. He is particularly skilled in aerial and underwater cinematography.",
    "about.p3":"Phubet is also involved in commercial film and advertising, and has collaborated with Canon as an invited specialist for photography workshops. His recent international experience includes luxury hospitality assignments in the Maldives.",
    "exp.t1":"Work","exp.t2":"Experience",
    "exp.a.t":"Architecture & Interior","exp.a.d":"Lines, design and identity of each property — rooms, public spaces and design details.",
    "exp.b.t":"Lifestyle & Moments","exp.b.d":"Calm, private, understated-luxury moments for branding, marketing and editorial.",
    "exp.c.t":"Food & Beverage","exp.c.d":"From casual dining to Michelin-recognized restaurants — natural or controlled light, tailored to each cuisine.",
    "exp.d.t":"Aerial & Underwater","exp.d.d":"Drone imagery showing location and the relationship between resort and island; underwater cinematography.",
    "exp.e.t":"Commercial Film & Advertising","exp.e.d":"Commercial film and advertising; invited specialist for Canon photography workshops.",
    "contact.eyebrow":"Get in touch"
  },
  th: {
    "nav.work":"ผลงาน","nav.about":"ประวัติ","nav.exp":"ประสบการณ์","nav.contact":"ติดต่อ",
    "hero.eyebrow":"สถาปัตยกรรม · โรงแรม · อาหาร",
    "hero.sub":"ช่างภาพ — ถ่ายทอดความกลมกลืนของสถาปัตยกรรม ธรรมชาติ และแสง",
    "hero.cta":"ดูผลงาน",
    "intro.quote":"“ถ่ายทอดความกลมกลืนระหว่างสถาปัตยกรรม ภูมิทัศน์ และธรรมชาติรอบข้าง”",
    "work.title1":"ผลงาน","work.title2":"คัดสรร","work.role":"สถานที่",
    "about.eyebrow":"ประวัติ",
    "about.p1":"ภูเบศ เป็นชาวเชียงใหม่ เริ่มต้นเส้นทางอาชีพในภาคเหนือก่อนขยายงานมายังกรุงเทพฯ สะสมผลงานด้านโรงแรมและรีสอร์ตอย่างกว้างขวางในเขาหลัก ภูเก็ต และจุดหมายสำคัญในภาคใต้",
    "about.p2":"เชี่ยวชาญภาพสถาปัตยกรรม อินทีเรียร์ ไลฟ์สไตล์ รวมถึงภาพอาหารและไฟน์ไดนิ่ง และมีทักษะโดดเด่นด้านภาพมุมสูง (Aerial) และงานใต้น้ำ (Underwater cinematography)",
    "about.p3":"ทำงานด้านภาพยนตร์โฆษณาและงานคอมเมอร์เชียล เคยร่วมงานกับ Canon ในฐานะผู้เชี่ยวชาญรับเชิญในเวิร์กชอปการถ่ายภาพ และมีประสบการณ์ต่างประเทศล่าสุดกับโรงแรมระดับลักชัวรีในมัลดีฟส์",
    "exp.t1":"ประสบการณ์","exp.t2":"การทำงาน",
    "exp.a.t":"สถาปัตยกรรม & อินทีเรียร์","exp.a.d":"เส้นสาย ดีไซน์ และเอกลักษณ์ของแต่ละโรงแรม ทั้งห้องพัก พื้นที่ส่วนกลาง และรายละเอียดการออกแบบ",
    "exp.b.t":"ไลฟ์สไตล์ & โมเมนต์","exp.b.d":"โมเมนต์ที่รู้สึกสงบ เป็นส่วนตัว และ understated luxury สำหรับแบรนดิ้ง การตลาด และ Editorial",
    "exp.c.t":"อาหารและเครื่องดื่ม","exp.c.d":"ตั้งแต่ร้านทั่วไปจนถึงร้านที่ได้รับการยอมรับจาก Michelin ใช้แสงธรรมชาติหรือแสงควบคุมให้เหมาะกับแต่ละอาหาร",
    "exp.d.t":"Aerial & Underwater","exp.d.d":"Drone shots ที่เห็น location และความสัมพันธ์ระหว่างโรงแรมกับเกาะ รวมถึงภาพใต้น้ำ",
    "exp.e.t":"ภาพยนตร์โฆษณา","exp.e.d":"งานภาพยนตร์และโฆษณาเชิงพาณิชย์ และวิทยากรรับเชิญเวิร์กชอป Canon",
    "contact.eyebrow":"ติดต่อ"
  }
};
