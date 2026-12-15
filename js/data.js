/* =====================================================================
   CONTENT FILE — edit here to add photos / projects.
   Put images in  images/<folder>/  and list file names in `photos`.
   Optional photo flags:  "w" = wide, "t" = tall, "big" = large feature.
   Example: photos: ["01.jpg", ["02.jpg","w"], ["03.jpg","t"]]
   hero / portrait: set to an image path, e.g. "images/hero.jpg"
   ===================================================================== */
window.SITE = {
  hero: "",          // e.g. "images/hero.jpg"
  portrait: "",      // e.g. "images/portrait.jpg"
  categories: [
    { id: "all", en: "All", th: "ทั้งหมด" },
    { id: "architecture", en: "Architecture", th: "สถาปัตยกรรม" },
    { id: "aerial", en: "Aerial", th: "ภาพมุมสูง" },
    { id: "lifestyle", en: "Lifestyle", th: "ไลฟ์สไตล์" },
    { id: "food", en: "Food", th: "อาหาร" }
  ],
  projects: [
    { id: "ritz-maldives", cat: ["aerial","architecture"], folder: "ritz-carlton-maldives",
      title: "The Ritz-Carlton <em>Maldives</em>", place: "Fari Islands, Maldives",
      en: "Captured from above, these images showcase the harmony between architecture, nature and the turquoise waters of the Maldives — created for a coffee table book.",
      th: "ภาพมุมสูงที่แสดงความกลมกลืนของสถาปัตยกรรม ธรรมชาติ และน้ำทะเลสีเทอร์ควอยซ์ของมัลดีฟส์ สร้างสรรค์เพื่อหนังสือ coffee table book",
      photos: [] },
    { id: "devasom", cat: ["architecture"], folder: "devasom-khao-lak",
      title: "Devasom <em>Khao Lak</em>", place: "Khao Lak, Phang Nga",
      en: "Architectural photography capturing the resort’s timeless design, refined details and atmosphere.",
      th: "ภาพสถาปัตยกรรมที่ถ่ายทอดดีไซน์ รายละเอียด และบรรยากาศอันเหนือกาลเวลาของรีสอร์ต",
      photos: [] },
    { id: "samui", cat: ["architecture","lifestyle","aerial"], folder: "samui-luxury-collection",
      title: "Samui <em>Luxury Collection</em>", place: "Koh Samui",
      en: "A visual journey through Koh Samui’s luxury hospitality — Cape Fahn, Four Seasons, Kimpton Kitalay, Anantara Lawana and Centara Reserve — through natural light, refined composition and the effortless beauty of island living.",
      th: "การเดินทางผ่านโรงแรมหรูของเกาะสมุย — Cape Fahn, Four Seasons, Kimpton Kitalay, Anantara Lawana และ Centara Reserve ผ่านแสงธรรมชาติและองค์ประกอบภาพที่ประณีต",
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
