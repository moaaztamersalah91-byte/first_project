// Full bilingual interface (English / Arabic)
const translations = {
  "Home": "الرئيسية",
  "Menu": "القائمة",
  "About": "من نحن",
  "Gallery": "معرض الصور",
  "Book a Table": "احجز طاولة",
  "Contact": "تواصل معنا",
  "AR": "عربي",
  "EN": "English",
  "Restaurant": "مطعم",
  "About Us": "من نحن",
  "Our": "نحن",
  "Story": "قصتنا",
  "Good Food. Great Moments.": "طعام شهي.. ولحظات رائعة",
  "Good Food,": "طعام شهي،",
  "Great Moments": "لحظات رائعة",
  "Share delicious moments with your family and friends.": "شاركوا لحظات لذيذة مع العائلة والأصدقاء.",
  "Order Now": "اطلب الآن",
  "Our Mission": "مهمتنا",
  "Our Vision": "رؤيتنا",
  "Why Choose Us?": "لماذا تختارنا؟",
  "Delicious Food": "طعام شهي",
  "Made with the finest ingredients": "نُحضّره بأجود المكونات",
  "Top Quality": "جودة عالية",
  "Fresh & high quality in every dish": "مكونات طازجة وجودة في كل طبق",
  "Friendly Service": "خدمة ودودة",
  "A warm welcome always": "نرحب بكم دائمًا",
  "Fast Delivery": "توصيل سريع",
  "Your order, on time": "طلبك يصلك في الموعد",
  "Great Prices": "أسعار رائعة",
  "More value, more happiness": "قيمة أكبر وسعادة أكثر",
  "Our Specialties": "أطباقنا المميزة",
  "Discover our most popular dishes that our customers love!": "اكتشف أشهر أطباقنا التي يحبها عملاؤنا!",
  "Explore Menu": "استكشف القائمة",
  "Our Numbers": "أرقامنا",
  "Dishes": "طبق",
  "Happy Customers": "عميل سعيد",
  "Customer Rating": "تقييم العملاء",
  "Years of Experience": "سنوات من الخبرة",
  "Bite House Restaurant was born from a simple idea: to serve delicious food made with fresh ingredients, cooked with passion, and served with a smile. Since our opening, we've been committed to creating unforgettable dining experiences for our valued customers.": "بدأ مطعم بايت هاوس من فكرة بسيطة: تقديم طعام شهي بمكونات طازجة، يُحضّر بشغف ويُقدّم بابتسامة. ومنذ افتتاحنا، نحرص على تقديم تجارب طعام لا تُنسى لعملائنا الأعزاء.",
  "Whether you're here for a quick bite or a special meal with family and friends, we're here to make it delicious!": "سواء جئت لتناول وجبة سريعة أو لقضاء وقت مميز مع العائلة والأصدقاء، نحن هنا لنجعل تجربتك شهية!",
  "To provide high-quality food and excellent service, making every meal a special experience.": "تقديم طعام عالي الجودة وخدمة ممتازة تجعل من كل وجبة تجربة مميزة.",
  "To be the most loved restaurant brand, known for great taste, warm atmosphere, and care for our customers.": "أن نصبح المطعم الأقرب إلى قلوبكم، والمعروف بالمذاق الرائع والأجواء الدافئة والاهتمام بعملائنا.",
  "Reserve Your": "احجز",
  "Table": "طاولتك",
  "Enjoy a wonderful dining experience with your loved ones.": "استمتع بتجربة طعام رائعة مع أحبائك.",
  "Date": "التاريخ",
  "Time": "الوقت",
  "1 Guest": "ضيف واحد",
  "2 Guests": "ضيفان",
  "3 Guests": "3 ضيوف",
  "4 Guests": "4 ضيوف",
  "5 Guests": "5 ضيوف",
  "6 Guests": "6 ضيوف",
  "Number of Guests": "عدد الضيوف",
  "Book Now": "احجز الآن",
  "Are you sure you want to confirm this reservation?": "هل أنت متأكد من تأكيد هذا الحجز؟",
  "Yes.": "نعم",
  "No.": "لا",
  "Booking": "الحجز",
  "Confirmed!": "تم التأكيد!",
  "Thank you! Your table is reserved. We look forward to seeing you.": "شكرًا لك! تم حجز طاولتك. نتطلع إلى رؤيتك.",
  "Close": "إغلاق",
  "Cancelled!": "تم الإلغاء!",
  "Your reservation was cancelled. You can book a new table anytime.": "تم إلغاء حجزك. يمكنك حجز طاولة جديدة في أي وقت.",
  "Our Location": "موقعنا",
  "123Foodie Street, Cairo, Egypt": "شارع فودي 123، القاهرة، مصر",
  "Call US": "اتصل بنا",
  "Email US": "راسلنا",
  "Send Us a": "أرسل لنا",
  "Message": "رسالة",
  "Feel free to reach out anytime!": "لا تتردد في التواصل معنا في أي وقت!",
  "Send Message": "إرسال الرسالة",
  "Sending": "جارٍ الإرسال",
  "Thank you! Your message has been sent successfully. We appreciate you contacting us!": "شكرًا لك! تم إرسال رسالتك بنجاح. نُقدّر تواصلك معنا!",
  "All Dishes": "كل الأطباق",
  "Main Dishes": "الأطباق الرئيسية",
  "Pizzas": "البيتزا",
  "Pastas": "المكرونة",
  "Dessetes": "الحلويات",
  "Desserts": "الحلويات",
  "Drinks": "المشروبات",
  "Press to View Details": "اضغط لعرض التفاصيل",
  "close the tab": "إغلاق النافذة",
  "Royal Burger": "برجر رويال",
  "A delicious grilled beef patty topped with melted cheese, fresh lettuce, tomatoes, and our special royal sauce. A rich and juicy burger crafted to deliver a truly royal taste in every bite!": "قطعة برجر لحم مشوية شهية، تعلوها الجبنة الذائبة والخس الطازج والطماطم وصوص رويال الخاص. برجر غني وعصاري يمنحك مذاقًا ملكيًا في كل قضمة!",
  "Crispy Chicken": "دجاج كرسبي",
  "A crispy chicken fillet topped with fresh lettuce, ripe tomatoes, creamy mayo, and our special spicy hot sauce. A crispy chicken burger made to bring a really delicious taste in every bite!": "قطعة دجاج مقرمشة مع الخس الطازج والطماطم الناضجة والمايونيز الكريمي وصوصنا الحار المميز. برجر شهي ومقرمش في كل قضمة!",
  "Italian Pizza": "بيتزا إيطالي",
  "A classic Italian pizza topped with fresh mozzarella, tomatoes, basil leaves, and our fresh tomato sauce today! An Italian pizza made to bring a really delicious taste in every single bite!": "بيتزا إيطالية كلاسيكية بجبنة الموزاريلا الطازجة والطماطم وأوراق الريحان وصلصة الطماطم المنزلية. مذاق إيطالي رائع في كل قضمة!",
  "Grilled Steak": "ستيك مشوي",
  "A juicy grilled steak topped with fresh herbs, cracked pepper, garlic butter, and our special house-made sauce. A juicy grilled steak made to bring a really rich taste in every single bite!": "شريحة ستيك طرية ومشوية، مع الأعشاب الطازجة والفلفل المجروش وزبدة الثوم وصوص المطعم الخاص. مذاق غني في كل قضمة!",
  "Grilled Salamon": "سلمون مشوي",
  "Grilled Salmon": "سلمون مشوي",
  "A fresh grilled salmon topped with fresh herbs, cracked pepper, lemon butter, and our special house-made sauce. A tender grilled salmon made to bring a very rich taste in every single bite!": "سلمون طازج مشوي مع الأعشاب والفلفل المجروش وزبدة الليمون وصوص المطعم الخاص. طعم غني وقوام طري ولذيذ!",
  "Spaggetti Bolognes": "سباغيتي بولونيز",
  "Spaghetti Bolognese": "سباغيتي بولونيز",
  "A hearty spaghetti Bolognese topped with rich meat sauce, fresh herbs, parmesan, and our homemade tomato sauce. A hearty spaghetti Bolognese made to bring a rich taste in every single bite!": "سباغيتي بولونيز شهية مع صلصة اللحم الغنية والأعشاب الطازجة وجبنة البارميزان وصلصة الطماطم المنزلية.",
  "Chocolate Brownie": "براوني بالشوكولاتة",
  "A rich chocolate brownie topped with melted chocolate, crunchy nuts, vanilla cream and our special fudge sauce. A chocolate brownie made to bring the truly sweet taste in every single bite!": "براوني شوكولاتة غني مغطى بالشوكولاتة الذائبة والمكسرات المقرمشة وكريمة الفانيليا وصوص الفادج الخاص.",
  "Lava Cake": "لافا كيك",
  "A warm chocolate lava cake filled with melted chocolate, served with vanilla ice cream, berries, and sweet sauce. A chocolate lava cake that brings a rich, sweet taste with every single bite!": "كيكة شوكولاتة دافئة بقلب سائل من الشوكولاتة، تُقدّم مع آيس كريم الفانيليا والتوت والصوص الحلو.",
  "Strawberry Milkshake": "ميلك شيك بالفراولة",
  "A creamy strawberry milkshake blended with fresh strawberries, cold milk, vanilla ice cream, and special sauce. A strawberry milkshake made to bring a fresh sweet taste with every single sip!": "ميلك شيك كريمي بالفراولة الطازجة والحليب البارد وآيس كريم الفانيليا والصوص الخاص. مذاق منعش وحلو في كل رشفة!",
  "Mango Juice": "عصير مانجو",
  "A refreshing mango juice blended with fresh, ripe mangoes, cold water, fresh lime, and our special sweet syrup! A mango juice made to bring a really refreshing flavor with every single sip!": "عصير مانجو منعش محضّر من المانجو الطازجة الناضجة والماء البارد والليمون والشراب المُحلّى الخاص.",
  "Juicy burger layered with fresh lettuce, tomato, cheese, and our signature sauce.": "برجر شهي مع الخس الطازج والطماطم والجبنة وصوصنا المميز.",
  "Classic pizza topped with rich cheese, savory sauce, and fresh herbs.": "بيتزا كلاسيكية بالجبنة الغنية والصوص اللذيذ والأعشاب الطازجة.",
  "Golden, crunchy chicken pieces seasoned to perfection and served hot.": "قطع دجاج ذهبية ومقرمشة، متبّلة بإتقان وتُقدّم ساخنة.",
  "Tender grilled steak with a rich savory flavor and a touch of herbs.": "ستيك طري مشوي بنكهة غنية ولمسة من الأعشاب.",
  "Classic Italian pasta tossed with rich tomato and slow-cooked meat sauce.": "مكرونة إيطالية كلاسيكية مع صلصة الطماطم واللحم المطهو ببطء.",
  "Fresh salmon grilled until tender and served with fragrant herbs.": "سلمون طازج مشوي حتى يصبح طريًا ويُقدّم مع أعشاب عطرية.",
  "Rich, fudgy chocolate brownie with a soft center and deep cocoa flavor.": "براوني شوكولاتة غنية بقلب طري ونكهة كاكاو عميقة.",
  "Warm chocolate cake with a delicate crust and a smooth, flowing center.": "كيكة شوكولاتة دافئة بقشرة رقيقة وقلب شوكولاتة سائل.",
  "Refreshing mango juice blended smooth for a naturally sweet taste.": "عصير مانجو منعش بقوام ناعم ومذاق حلو طبيعي.",
  "Creamy strawberry milkshake blended with sweet strawberries.": "ميلك شيك كريمي ممزوج بالفراولة الحلوة.",
  "Our most loved dishes, made with passion": "أطباقنا الأكثر حبًا، نحضّرها بكل شغف",
  "Best Seller": "الأكثر مبيعًا",
  "Juicy royal burger with fresh ingredients.": "برجر رويال شهي بمكونات طازجة.",
  "Classic Ittalian Pasta.": "مكرونة إيطالية كلاسيكية.",
  "Crispy & delicious.": "مقرمش وشهي.",
  "Rich Chocolate dessert.": "حلوى شوكولاتة غنية.",
  "Healthy & tasty.": "صحي ولذيذ.",
  "Order Now &rarr;": "اطلب الآن ←",
  "Your Name": "اسمك",
  "Your Email": "بريدك الإلكتروني",
  "Your Phone": "رقم هاتفك",
  "Enter at least 4 characters": "أدخل 4 أحرف على الأقل",
  "All": "الكل"
};
const languageButtons = document.querySelectorAll(".language-btn");
let currentLanguage = localStorage.getItem("biteHouseLanguage") || "en";
const originalTextNodes = new Map();
const originalAttributes = new Map();
function applyLanguage(language) {
  currentLanguage = language;
  const arabic = language === "ar";
  document.documentElement.lang = arabic ? "ar" : "en";
  document.documentElement.dir = arabic ? "rtl" : "ltr";
  document.body.classList.toggle("arabic-language", arabic);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const original = originalTextNodes.get(node);
    const key = original.trim();
    if (!key) continue;
    const translated = translations[key];
    node.nodeValue = arabic && translated !== undefined
      ? original.replace(key, translated)
      : original;
  }
  const attrs = ["placeholder", "aria-label", "title", "alt"];
  document.querySelectorAll("*").forEach((el) => attrs.forEach((attr) => {
    if (!el.hasAttribute(attr)) return;
    const id = `${attr}`;
    if (!originalAttributes.has(el)) originalAttributes.set(el, {});
    const saved = originalAttributes.get(el);
    if (!(id in saved)) saved[id] = el.getAttribute(attr);
    const value = saved[id];
    el.setAttribute(attr, arabic ? (translations[value] || value) : value);
  }));
  languageButtons.forEach((button) => { button.textContent = arabic ? "EN" : "AR"; });
  const logoTitle = document.querySelector("#text-logo");
  if (logoTitle) logoTitle.textContent = arabic ? "بايت هاوس" : "Bite House";
  const pageTitle = document.title;
  if (!document.documentElement.dataset.englishTitle) document.documentElement.dataset.englishTitle = pageTitle;
  document.title = arabic ? (translations[document.documentElement.dataset.englishTitle] || "بايت هاوس") : document.documentElement.dataset.englishTitle;
  localStorage.setItem("biteHouseLanguage", language);
}
languageButtons.forEach((button) => button.addEventListener("click", () => {
  applyLanguage(currentLanguage === "en" ? "ar" : "en");
}));
applyLanguage(currentLanguage);

// Dark mode: save and restore the selected theme
const DARK_MODE_KEY = "biteHouseDarkMode";
const modeButtons = document.querySelectorAll(".mode-icon");

function applyDarkMode(enabled) {
  document.body.classList.toggle("dark-mode", enabled);
  modeButtons.forEach((modeBtn) => {
    modeBtn.classList.toggle("bx-moon", !enabled);
    modeBtn.classList.toggle("bx-sun", enabled);
    modeBtn.setAttribute("aria-label", enabled ? "Switch to light mode" : "Switch to dark mode");
  });
}

const savedDarkMode = localStorage.getItem(DARK_MODE_KEY) === "true";
applyDarkMode(savedDarkMode);

modeButtons.forEach((modeBtn) => {
  modeBtn.addEventListener("click", () => {
    const enabled = !document.body.classList.contains("dark-mode");
    applyDarkMode(enabled);
    localStorage.setItem(DARK_MODE_KEY, String(enabled));
  });
});

// Mobile menu (3 lines <-> X)
const menuBtn = document.querySelector(".menu-toggle");
const menuIcon = document.querySelector(".menu-toggle i");
const navPopup = document.querySelector(".popup-pages");

if (menuBtn && menuIcon && navPopup) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navPopup.classList.toggle("active");

    menuIcon.classList.toggle("bx-menu", !isOpen);
    menuIcon.classList.toggle("bx-x", isOpen);

    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

// Highlight the current page (compare file names, so it also works for "/HTML/")
const getFileName = (path) => decodeURIComponent(path.split("/").pop());
const currentPage = getFileName(window.location.pathname) || "index.html";

document.querySelectorAll(".Desktop-menu ul li a").forEach((link) => {
  link.classList.toggle(
    "active-menu-pc",
    getFileName(link.pathname) === currentPage,
  );
});

document.querySelectorAll(".menu-mobile ul li a").forEach((link) => {
  link.classList.toggle(
    "active-menu-mobile",
    getFileName(link.pathname) === currentPage,
  );
});

// Home page slider
const slideImages = [
  "assets/Images/Hero Images/Hero1.webp",
  "assets/Images/Hero Images/Hero2.webp",
  "assets/Images/Hero Images/Hero3.webp",
  "assets/Images/Hero Images/Hero4.webp",
  "assets/Images/Hero Images/Hero5.webp",
  "assets/Images/Hero Images/Hero6.webp",
];

const previousImg = document.querySelector(".previous-img");
const nextImg = document.querySelector(".next-img");
const heroImg = document.querySelector(".hero-img");
const dots = document.querySelectorAll(".dot");

if (previousImg && nextImg && heroImg && dots.length > 0) {
  let currentIndex = 0;

  const showSlide = (index) => {
    currentIndex = (index + slideImages.length) % slideImages.length;

    heroImg.src = slideImages[currentIndex];

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active-dot", dotIndex === currentIndex);
    });
  };

  previousImg.addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });

  nextImg.addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

  showSlide(0);
}

// Favourite dishes: keep the same favourite state across Home and Menu
const FAVOURITES_KEY = "biteHouseFavourites";

function getDishKey(favBtn) {
  const card = favBtn.closest(".dish-card");
  const image = card?.querySelector(".dish-card__media img");
  if (!image) return null;

  // The image filename is stable even when the page language changes.
  return decodeURIComponent(image.getAttribute("src").split("/").pop()).toLowerCase();
}

function readFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVOURITES_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

let favouriteDishes = readFavourites();

function updateFavouriteButton(favBtn, isLiked) {
  const heartIcon = favBtn.querySelector("i");
  if (!heartIcon) return;

  favBtn.classList.toggle("is-liked", isLiked);
  heartIcon.classList.toggle("fa-regular", !isLiked);
  heartIcon.classList.toggle("fa-solid", isLiked);
  favBtn.setAttribute("aria-pressed", String(isLiked));
}

function saveFavourites() {
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify([...favouriteDishes]));
}

document.querySelectorAll(".dish-card__fav").forEach((favBtn) => {
  const dishKey = getDishKey(favBtn);
  if (!dishKey) return;

  updateFavouriteButton(favBtn, favouriteDishes.has(dishKey));

  favBtn.addEventListener("click", () => {
    if (favouriteDishes.has(dishKey)) {
      favouriteDishes.delete(dishKey);
    } else {
      favouriteDishes.add(dishKey);
    }

    updateFavouriteButton(favBtn, favouriteDishes.has(dishKey));
    saveFavourites();
  });
});

const main_dishes = document.querySelectorAll(".main-dishes");
const pizza_dishes = document.querySelectorAll(".pizza-dishes");
const pasta_dishes = document.querySelectorAll(".pasta");
const desserts_dishes = document.querySelectorAll(".desserts");
const drinks_dishes = document.querySelectorAll(".drinks");
const all_dishes_btn = document.querySelectorAll(".all-dishes-btn");
const main_dishes_btn = document.querySelectorAll(".main-dishes-btn");
const pizza_dishes_btn = document.querySelectorAll(".pizza-btn");
const pasta_dishes_btn = document.querySelectorAll(".pasta-btn");
const dessert_dishes_btn = document.querySelectorAll(".dessert-btn");
const drinks_dishes_btn = document.querySelectorAll(".drinks-btn");

const menu_dish_btn = document.querySelectorAll(".menu-dishes-btn");

menu_dish_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    menu_dish_btn.forEach((btn) => {
      if (btn.classList.contains("active")) {
        btn.classList.remove("active");
      }
    });
    btn.classList.add("active");
  });
});

all_dishes_btn.forEach((btn) => {
  btn.classList.add("active");
});

all_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });
  });
});

main_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

pizza_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

pasta_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

dessert_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

drinks_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });
  });
});

// btns Cards Details

const btn_burger_details = document.querySelectorAll(".btn-burger-details");
const btn_Chicken_Crispy_details = document.querySelectorAll(
  ".btn-Chicken-Crispy-details",
);
const btn_pizza_details = document.querySelectorAll(".btn-pizza-details");
const btn_grilled_steak_details = document.querySelectorAll(
  ".btn-Grilled-Steak-details",
);
const btn_grilled_salamon_details = document.querySelectorAll(
  ".btn-Grilled-Salamon-details",
);
const btn_Spaghetti_Bolognes_details = document.querySelectorAll(
  ".btn-Spaghetti-Bolognes-details",
);
const btn_Lava_Cake_details = document.querySelectorAll(
  ".btn-Lava-Cake-details",
);
const btn_Chocolate_Brownie_details = document.querySelectorAll(
  ".btn-Chocolate-Brownie-details",
);
const btn_Mango_Juice_details = document.querySelectorAll(
  ".btn-Mango-Juice-details",
);
const btn_Strawberry_Milkshake_details = document.querySelectorAll(
  ".btn-Strawberry-Milkshake-details",
);

// Cards Details

const burger_details = document.querySelectorAll(".burger-details");
const crispy_chiken_details = document.querySelectorAll(
  ".crispy-chiken-details",
);
const italian_pizza_details = document.querySelectorAll(
  ".italian-pizza-details",
);
const grilled_steak_details = document.querySelectorAll(
  ".grilled-steak-details",
);
const grilled_salamon_details = document.querySelectorAll(
  ".grilled-salamon-details",
);
const pasta_details = document.querySelectorAll(".pasta-details");
const lava_cake_details = document.querySelectorAll(".lava-cake-details");
const chocolate_brownie_details = document.querySelectorAll(
  ".chocolate-brownie-details",
);
const mango_juice_details = document.querySelectorAll(".mango-juice-details");
const strawberry_milkshake_details = document.querySelectorAll(
  ".strawberry-milkshake-details",
);

const card_details = document.querySelectorAll(".card-details");
const dark_site = document.querySelectorAll(".dark-site");
const close_card_details = document.querySelectorAll(".close-card-details");

close_card_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    card_details.forEach((details) => {
      details.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_burger_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    burger_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Chicken_Crispy_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    crispy_chiken_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_pizza_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    italian_pizza_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_grilled_steak_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    grilled_steak_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_grilled_salamon_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    grilled_salamon_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Spaghetti_Bolognes_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    pasta_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Lava_Cake_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    lava_cake_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Chocolate_Brownie_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    chocolate_brownie_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Mango_Juice_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    mango_juice_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Strawberry_Milkshake_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    strawberry_milkshake_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

const btn_book_table_now = document.querySelectorAll(".btn-book-table-now");
const check_booking = document.querySelectorAll(".check-booking");

btn_book_table_now.forEach((btn) => {
  btn.form.addEventListener("submit", (event) => {
    event.preventDefault();
    check_booking.forEach((check) => {
      check.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

const btn_yes = document.querySelectorAll(".yes");
const btn_no = document.querySelectorAll(".no");
const booking_checked_yes = document.querySelectorAll(".booking-checked-yes");
const booking_checked_no = document.querySelectorAll(".booking-checked-no");

btn_no.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_no.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_yes.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_yes.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

const btn_close_booking_checked = document.querySelectorAll(
  ".close-booking-checked-btn",
);
const btn_closing_booking_checked = document.querySelectorAll(
  ".btn-closing-booking-checked",
);

btn_close_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_yes.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_closing_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_yes.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_close_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_no.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_closing_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_no.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

const btn_send_message_contact = document.querySelectorAll(
  ".btn-send-message-contact",
);
const textarea_contact = document.querySelector(".textarea-contact");
const inputs_contact_text = document.querySelector(".input-contact-text");
const inputs_contact_email = document.querySelector(".input-contact-email");

btn_send_message_contact.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (
      textarea_contact.value.trim() === "" ||
      textarea_contact.value.length < 4 ||
      inputs_contact_text.value.trim() === "" ||
      inputs_contact_text.value.length < 4 ||
      inputs_contact_email.value.trim() === "" ||
      inputs_contact_email.value.length < 4
    ) {
      booking_checked_yes.forEach((check) => {
        check.classList.remove("active");
      });
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    } else {
      booking_checked_yes.forEach((check) => {
        if (!check.classList.contains("active")) {
          check.classList.add("active");
        }
      });
      dark_site.forEach((dark) => {
        if (!dark.classList.contains("active")) {
          dark.classList.add("active");
        }
      });
    }
  });
});
