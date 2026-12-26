"use strict";
// Reading and verification by discipline. Titles are kept in the source language.
SP.higher.sources = n => {
  const { tr } = SP.higher;
  const book = (title, slug) => {
    const page = slug === "organic-chemistry" ? "1-why-this-chapter" :
      /^(college-physics|principles-(financial|finance|marketing))/.test(slug) ? "preface" : "1-introduction";
    return ["OpenStax · " + title, "https://openstax.org/books/" + slug + "/pages/" + page];
  };
  const ocw = (title, slug) => ["MIT OpenCourseWare · " + title, "https://ocw.mit.edu/courses/" + slug + "/"];
  const math = [book("Calculus, volume 1", "calculus-volume-1"), ocw("Mathematics for Computer Science", "6-042j-mathematics-for-computer-science-spring-2015")];
  const bio = book("Biology 2e", "biology-2e");
  const chem = book("Chemistry 2e", "chemistry-2e");
  const cs = book("Introduction to Computer Science", "introduction-computer-science");
  const phy = book("College Physics 2e", "college-physics-2e");
  const anat = book("Anatomy and Physiology 2e", "anatomy-and-physiology-2e");
  const law = (ru, en, id) => [tr(ru, en), "https://www.consultant.ru/document/cons_doc_LAW_" + id + "/"];
  const constitution = law("Конституция РФ", "Constitution of the Russian Federation", 28399);
  const civil = law("Гражданский кодекс РФ · часть первая", "Russian Civil Code · Part One", 5142);
  const text = tr("Правовые примеры относятся к РФ, если не указано иное. Проверяй редакцию нормы на дату события.",
    "Legal examples refer to Russia unless otherwise noted. Check the law in force on the date of the event.");
  const med = tr("Модели и числовые примеры предназначены для обучения. Для диагностики и лечения они не подходят.",
    "The models and numbers are for study only. They are unsuitable for diagnosis or treatment.");
  if (n === 101) return [chem];
  if (n === 102) return [bio];
  if (n === 103) return [cs, ["Unicode · UTF-8", "https://www.unicode.org/faq/utf_bom.html"]];
  if (n === 3 || n === 4) return [ocw("Linear Algebra", "18-06-linear-algebra-spring-2010"), ...math];
  if (n === 6 || n === 7) return [book("Introductory Statistics 2e", "introductory-statistics-2e")];
  if (n === 8) return [ocw("Differential Equations", "18-03-differential-equations-spring-2010")];
  if (n === 10) return [ocw("Introduction to Numerical Analysis", "18-330-introduction-to-numerical-analysis-spring-2012")];
  if (n === 12) return [ocw("Complex Variables with Applications", "18-04-complex-variables-with-applications-spring-2018")];
  if (n < 13) return math;
  if (n === 20) return [book("Astronomy 2e", "astronomy-2e"), phy];
  if (n < 20) return [phy, book("University Physics, volume 3", "university-physics-volume-3")];
  if (n === 21) return [book("Organic Chemistry", "organic-chemistry"), chem];
  if (n < 24) return [chem, bio];
  if (n === 27) return [["Physical Geology · BCcampus", "https://opentextbc.ca/physicalgeology2ed/"]];
  if (n < 27) return [bio, book("Microbiology", "microbiology")];
  if (n === 34) return [cs, ["NIST · Cybersecurity Framework", "https://www.nist.gov/cyberframework"]];
  if (n === 36) return [cs, ["MDN · Learn web development", "https://developer.mozilla.org/en-US/docs/Learn_web_development"]];
  if (n === 37 || n === 38) return [cs, ["An Introduction to Statistical Learning", "https://www.statlearning.com/"]];
  if (n < 41) return [cs, ["Open Data Structures", "https://opendatastructures.org/"]];
  if (n === 41 || n === 53) return [ocw("Dynamics and Control II", "2-004-dynamics-and-control-ii-spring-2008"), phy];
  if (n === 42 || n === 43) return [ocw("Design and Manufacturing I", "2-007-design-and-manufacturing-i-spring-2009")];
  if (n >= 46 && n <= 48) return [ocw("Circuits and Electronics", "6-002-circuits-and-electronics-spring-2007"), phy];
  if (n === 52) return [["BIPM · JCGM publications", "https://www.bipm.org/en/committees/jc/jcgm/publications"], phy];
  if (n === 54) return [["МЧС России", "https://mchs.gov.ru/"], ["NIOSH · Hierarchy of Controls", "https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html"]];
  if (n < 54) return [phy, ["Engineering LibreTexts", "https://eng.libretexts.org/Bookshelves/Mechanical_Engineering"]];
  if (n === 58) return [book("Principles of Accounting, Volume 1", "principles-financial-accounting")];
  if (n === 59) return [book("Principles of Finance", "principles-finance")];
  if (n === 61) return [book("Principles of Marketing", "principles-marketing")];
  if ([60,62,63,65].includes(n)) return [book("Principles of Management", "principles-management"), book("Entrepreneurship", "entrepreneurship")];
  if (n === 64) return [["Introduction to Econometrics with R", "https://www.econometrics-with-r.org/"]];
  if (n === 66) return [book("Principles of Economics 3e", "principles-economics-3e"), ["ФНС России", "https://www.nalog.gov.ru/"]];
  if (n < 67) return [book("Principles of Economics 3e", "principles-economics-3e")];
  if ([67,68,76].includes(n)) return [book("Introduction to Philosophy", "introduction-philosophy"), ["Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/"]];
  if ([69,75].includes(n)) return [book("Psychology 2e", "psychology-2e"), ["Learning Scientists", "https://www.learningscientists.org/"]];
  if (n === 71) return [book("Introduction to Political Science", "introduction-political-science")];
  if (n === 70 || n === 72) return [book("Introduction to Sociology 3e", "introduction-sociology-3e")];
  if (n === 73) return [["Президентская библиотека · История России", "https://www.prlib.ru/"],
    ["Президентская библиотека · Источники по истории России XVI–XVII веков", "https://www.prlib.ru/education/collection/history/7_grade"]];
  if (n === 74) return [book("World History, Volume 1", "world-history-volume-1"), book("World History, Volume 2", "world-history-volume-2")];
  if (n === 78) return [["Грамота.ру · Справочники", "https://gramota.ru/biblioteka/spravochniki"]];
  if (n === 80) return [["British Council · English grammar reference", "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference"],
    ["Purdue OWL · Grammar", "https://owl.purdue.edu/owl/general_writing/grammar/index.html"]];
  if (n < 81) return [["Purdue OWL · Writing", "https://owl.purdue.edu/owl/general_writing/"]];
  if (n === 88) return [["United Nations · Charter", "https://www.un.org/en/about-us/un-charter/full-text"],
    ["United Nations · Statute of the International Court of Justice", "https://www.un.org/ru/about-us/un-charter/statute-of-the-international-court-of-justice"],
    ["Vienna Convention on the Law of Treaties", "https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf"]];
  if (n === 89) return [["NIST · Forensic Science", "https://www.nist.gov/forensic-science"],
    ["NIST · SP 1500-28", "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-28.pdf"],
    ["NIST · Chain of custody", "https://csrc.nist.gov/glossary/term/chain_of_custody"]];
  if (n < 88) {
    const code = { 85: law("Уголовный кодекс РФ", "Russian Criminal Code", 10699),
      86: law("КоАП РФ", "Russian Code of Administrative Offences", 34661),
      87: law("Трудовой кодекс РФ", "Russian Labour Code", 34683) }[n];
    return [text, code || civil, constitution, ...(n===82 ? [["Cornell Law School · Binding precedent", "https://www.law.cornell.edu/wex/binding_precedent"]] : [])];
  }
  const refs = {
    91: [["NCBI Bookshelf · Anatomic dead space", "https://www.ncbi.nlm.nih.gov/books/NBK442016/"],
      ["NCBI Bookshelf · Osmosis", "https://www.ncbi.nlm.nih.gov/books/NBK557609/"]],
    92: [["NCBI Bookshelf · Respiratory epithelium", "https://www.ncbi.nlm.nih.gov/books/NBK541061/"]],
    93: [["Core concepts of pharmacology", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8611774/"], ["Drug Distribution", "https://www.ncbi.nlm.nih.gov/books/NBK567736/"]],
    94: [["MSD Manual · Overview of the Immune System", "https://www.msdmanuals.com/professional/immunology-allergic-disorders/biology-of-the-immune-system/overview-of-the-immune-system"],
      ["CDC · Principles of vaccination", "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-1-principles-of-vaccination.html"]],
    95: [["StatPearls · Necrosis Pathology", "https://www.ncbi.nlm.nih.gov/books/NBK557627/"],
      ["NCI · Metastatic cancer", "https://www.cancer.gov/types/metastatic-cancer"],
      ["NCI · Cancer staging", "https://www.cancer.gov/about-cancer/diagnosis-staging/staging"]],
    96: [bio, ["NHGRI · Meiosis", "https://www.genome.gov/genetics-glossary/Meiosis"]],
    97: [["CDC · Principles of Epidemiology", "https://stacks.cdc.gov/view/cdc/6914"], ["CDC · Field Epidemiology Manual", "https://www.cdc.gov/field-epi-manual/php/chapters/analyze-interpret-data.html"]],
    98: [["WHO · Social determinants of health", "https://www.who.int/news-room/fact-sheets/detail/social-determinants-of-health"]],
    99: [book("Psychology 2e", "psychology-2e"), ["AHRQ · Teach-back", "https://www.ahrq.gov/sites/default/files/wysiwyg/sdm/share-approach/share-teachback-guide.pdf"]],
    100: [phy, ["IAEA · Medical physics (PDF)", "https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1610_web.pdf"],
      ["DICOM · Look Up Tables and Presentation States", "https://dicom.nema.org/medical/Dicom/2014b/output/chtml/part03/sect_C.11.html"]]
  };
  return [med, ...(refs[n] || []), anat];
};
