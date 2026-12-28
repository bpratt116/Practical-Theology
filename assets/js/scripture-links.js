/* Link Bible citations to the Pilgrim reading site.
   Single verses open the verse page. Ranges open the chapter at the first verse.
   Chapter-only citations open the chapter. Book names without a chapter stay plain text. */
(function (root) {
  var BASE = "https://pilgrim.everlight-digital.com/bible/";

  var BOOKS = [
    { slug: "genesis", names: ["Genesis", "Gen", "Ge", "Gn"] },
    { slug: "exodus", names: ["Exodus", "Exod", "Exo", "Ex"] },
    { slug: "leviticus", names: ["Leviticus", "Lev", "Le", "Lv"] },
    { slug: "numbers", names: ["Numbers", "Num", "Nu", "Nm", "Nb"] },
    { slug: "deuteronomy", names: ["Deuteronomy", "Deut", "Deu", "Dt"] },
    { slug: "joshua", names: ["Joshua", "Josh", "Jos", "Jsh"] },
    { slug: "judges", names: ["Judges", "Judg", "Jdg", "Jg", "Jdgs"] },
    { slug: "ruth", names: ["Ruth", "Rth", "Ru"] },
    { slug: "1-samuel", names: numbered("Samuel", ["Sam", "Sa", "Sm"]) },
    { slug: "2-samuel", names: numbered("Samuel", ["Sam", "Sa", "Sm"], 2) },
    { slug: "1-kings", names: numbered("Kings", ["Kgs", "Ki", "Kin"]) },
    { slug: "2-kings", names: numbered("Kings", ["Kgs", "Ki", "Kin"], 2) },
    { slug: "1-chronicles", names: numbered("Chronicles", ["Chr", "Chron", "Ch"]) },
    { slug: "2-chronicles", names: numbered("Chronicles", ["Chr", "Chron", "Ch"], 2) },
    { slug: "ezra", names: ["Ezra", "Ezr", "Ez"] },
    { slug: "nehemiah", names: ["Nehemiah", "Neh", "Ne"] },
    { slug: "esther", names: ["Esther", "Esth", "Est", "Es"] },
    { slug: "job", names: ["Job", "Jb"] },
    { slug: "psalms", names: ["Psalms", "Psalm", "Pslm", "Psa", "Pss", "Ps"] },
    { slug: "proverbs", names: ["Proverbs", "Prov", "Pro", "Prv", "Pr"] },
    { slug: "ecclesiastes", names: ["Ecclesiastes", "Eccles", "Eccle", "Ecc", "Ec", "Qoh"] },
    { slug: "song-of-solomon", names: ["Song of Solomon", "Song of Songs", "Canticles", "Canticle", "Song", "SOS", "SoS", "Cant"] },
    { slug: "isaiah", names: ["Isaiah", "Isa", "Is"] },
    { slug: "jeremiah", names: ["Jeremiah", "Jer", "Je", "Jr"] },
    { slug: "lamentations", names: ["Lamentations", "Lam", "La"] },
    { slug: "ezekiel", names: ["Ezekiel", "Ezek", "Eze", "Ezk"] },
    { slug: "daniel", names: ["Daniel", "Dan", "Da", "Dn"] },
    { slug: "hosea", names: ["Hosea", "Hos", "Ho"] },
    { slug: "joel", names: ["Joel", "Jl"] },
    { slug: "amos", names: ["Amos", "Amo", "Am"] },
    { slug: "obadiah", names: ["Obadiah", "Obad", "Ob"] },
    { slug: "jonah", names: ["Jonah", "Jnh", "Jon"] },
    { slug: "micah", names: ["Micah", "Mic", "Mc"] },
    { slug: "nahum", names: ["Nahum", "Nah", "Na"] },
    { slug: "habakkuk", names: ["Habakkuk", "Hab", "Hb"] },
    { slug: "zephaniah", names: ["Zephaniah", "Zeph", "Zep", "Zp"] },
    { slug: "haggai", names: ["Haggai", "Hag", "Hg"] },
    { slug: "zechariah", names: ["Zechariah", "Zech", "Zec", "Zc"] },
    { slug: "malachi", names: ["Malachi", "Mal", "Ml"] },
    { slug: "matthew", names: ["Matthew", "Matt", "Mt"] },
    { slug: "mark", names: ["Mark", "Mrk", "Mk", "Mr"] },
    { slug: "luke", names: ["Luke", "Luk", "Lk"] },
    { slug: "john", names: ["John", "Joh", "Jhn", "Jn"] },
    { slug: "acts", names: ["Acts", "Act", "Ac"] },
    { slug: "romans", names: ["Romans", "Rom", "Ro", "Rm"] },
    { slug: "1-corinthians", names: numbered("Corinthians", ["Cor", "Co"]) },
    { slug: "2-corinthians", names: numbered("Corinthians", ["Cor", "Co"], 2) },
    { slug: "galatians", names: ["Galatians", "Gal", "Ga"] },
    { slug: "ephesians", names: ["Ephesians", "Eph", "Ephes"] },
    { slug: "philippians", names: ["Philippians", "Phil", "Php", "Pp"] },
    { slug: "colossians", names: ["Colossians", "Col", "Co"] },
    { slug: "1-thessalonians", names: numbered("Thessalonians", ["Thess", "Thes", "Th"]) },
    { slug: "2-thessalonians", names: numbered("Thessalonians", ["Thess", "Thes", "Th"], 2) },
    { slug: "1-timothy", names: numbered("Timothy", ["Tim", "Ti"]) },
    { slug: "2-timothy", names: numbered("Timothy", ["Tim", "Ti"], 2) },
    { slug: "titus", names: ["Titus", "Tit", "Ti"] },
    { slug: "philemon", names: ["Philemon", "Philem", "Phlm", "Phm", "Pm"] },
    { slug: "hebrews", names: ["Hebrews", "Heb"] },
    { slug: "james", names: ["James", "Jas", "Jm"] },
    { slug: "1-peter", names: numbered("Peter", ["Pet", "Pe", "Pt"]) },
    { slug: "2-peter", names: numbered("Peter", ["Pet", "Pe", "Pt"], 2) },
    { slug: "1-john", names: numbered("John", ["Joh", "Jhn", "Jn"]) },
    { slug: "2-john", names: numbered("John", ["Joh", "Jhn", "Jn"], 2) },
    { slug: "3-john", names: numbered("John", ["Joh", "Jhn", "Jn"], 3) },
    { slug: "jude", names: ["Jude", "Jud", "Jd"] },
    { slug: "revelation", names: ["Revelation", "Rev", "Re", "Rv", "Apocalypse"] }
  ];

  function numbered(full, shorts, n) {
    n = n || 1;
    var roman = n === 1 ? "I" : n === 2 ? "II" : "III";
    var ordinal = n === 1 ? "1st" : n === 2 ? "2nd" : "3rd";
    var names = [
      n + " " + full,
      n + full,
      roman + " " + full,
      ordinal + " " + full
    ];
    shorts.forEach(function (short) {
      names.push(n + " " + short, n + short, roman + " " + short);
    });
    return names;
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  var ALIASES = [];
  BOOKS.forEach(function (book) {
    book.names.forEach(function (name) {
      ALIASES.push({ name: name, slug: book.slug });
    });
  });
  ALIASES.sort(function (a, b) {
    return b.name.length - a.name.length;
  });

  var aliasPattern = ALIASES.map(function (alias) {
    return escapeRegExp(alias.name).replace(/ /g, "\\s+");
  }).join("|");

  var REF_RE = new RegExp(
    "(?<![A-Za-z0-9])(" + aliasPattern + ")\\.?\\s+(\\d{1,3})(?::(\\d{1,3})(?:\\s*[-\u2013\u2014]\\s*(?:(\\d{1,3})\\s*:\\s*)?(\\d{1,3}))?)?",
    "gi"
  );

  var SLUG_BY_ALIAS = {};
  ALIASES.forEach(function (alias) {
    SLUG_BY_ALIAS[alias.name.toLowerCase().replace(/\s+/g, " ")] = alias.slug;
  });

  function slugFor(rawName) {
    return SLUG_BY_ALIAS[rawName.toLowerCase().replace(/\s+/g, " ")] || null;
  }

  function hrefFor(slug, chapter, verse, endChapter, endVerse) {
    var url = BASE + slug + "/" + chapter + "/";
    if (!verse) return url;
    if (!endVerse || (endVerse === verse && (!endChapter || endChapter === chapter))) {
      return url + verse + "/";
    }
    return url + "#v" + verse;
  }

  function findReferences(text) {
    var matches = [];
    var re = new RegExp(REF_RE.source, "gi");
    var match;
    while ((match = re.exec(text))) {
      var slug = slugFor(match[1]);
      var chapter = parseInt(match[2], 10);
      if (!slug || !chapter) continue;
      var verse = match[3] ? parseInt(match[3], 10) : null;
      var endChapter = match[4] ? parseInt(match[4], 10) : null;
      var endVerse = match[5] ? parseInt(match[5], 10) : null;
      matches.push({
        text: match[0],
        index: match.index,
        href: hrefFor(slug, chapter, verse, endChapter, endVerse)
      });
    }
    return matches;
  }

  function shouldSkip(node) {
    var parent = node.parentElement;
    if (!parent) return true;
    return Boolean(parent.closest("a, code, pre, script, style, textarea, .no-scripture-links"));
  }

  function linkifyRoot(rootNode) {
    if (!rootNode || !rootNode.ownerDocument) return;
    var doc = rootNode.ownerDocument;
    var walker = doc.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (shouldSkip(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      var text = node.nodeValue;
      var refs = findReferences(text);
      if (!refs.length) return;

      var frag = doc.createDocumentFragment();
      var cursor = 0;
      refs.forEach(function (ref) {
        if (ref.index > cursor) {
          frag.appendChild(doc.createTextNode(text.slice(cursor, ref.index)));
        }
        var link = doc.createElement("a");
        link.className = "scripture-ref";
        link.href = ref.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = "Read " + ref.text + " on Pilgrim";
        link.appendChild(doc.createTextNode(ref.text));
        frag.appendChild(link);
        cursor = ref.index + ref.text.length;
      });
      if (cursor < text.length) {
        frag.appendChild(doc.createTextNode(text.slice(cursor)));
      }
      node.parentNode.replaceChild(frag, node);
    });
  }

  function linkifyDocument(doc) {
    doc = doc || document;
    var roots = doc.querySelectorAll(".page__content, .sermon-card__passage");
    Array.prototype.forEach.call(roots, linkifyRoot);
  }

  var api = {
    findReferences: findReferences,
    hrefFor: hrefFor,
    linkifyDocument: linkifyDocument
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        linkifyDocument(document);
      });
    } else {
      linkifyDocument(document);
    }
  }

  root.PilgrimScriptureLinks = api;
})(typeof window !== "undefined" ? window : globalThis);
