/**
 * Collection data for detail pages.
 * Each collection: title, slug, coverImage, gallery (array of image paths, 1–20 items).
 * Naming: cover image + gallery prefix + number 1–20 (e.g. bs1.jpg … bs20.jpg).
 */
(function () {
  var MAX_GALLERY = 20;

  function buildGallery(coverPath, prefix) {
    var list = [coverPath];
    for (var i = 1; i <= MAX_GALLERY; i++) {
      list.push('images/' + prefix + i + '.jpg');
    }
    return list;
  }

  window.COLLECTIONS_DATA = {
    'sarees': {
      title: 'Sarees & Blouse Piece',
      slug: 'sarees',
      coverImage: 'images/cat-sarees.jpg',
      gallery: buildGallery('images/cat-sarees.jpg', 's'),
      description: 'Elegant sarees and blouse pieces for festivals and special occasions. Handpicked for weddings and every special moment.'
    },
    'mens-casual': {
      title: "Men's Casual Wear",
      slug: 'mens-casual',
      coverImage: 'images/cat-mens1.jpg',
      gallery: buildGallery('images/cat-mens1.jpg', 'mc'),
      description: "Comfortable and stylish casual wear for everyday and outings. Shirts, tees, trousers, and more."
    },
    'innerwear': {
      title: 'Nighties & Innerwear',
      slug: 'innerwear',
      coverImage: 'images/cat-mens2.jpg',
      gallery: buildGallery('images/cat-mens2.jpg', 'ni'),
      description: 'Nighties and quality innerwear in a range of sizes and styles. Trusted brands available at the store.'
    },
    'womens': {
      title: "Women's Wear",
      slug: 'womens',
      coverImage: 'images/cat-womens.jpg',
      gallery: buildGallery('images/cat-womens.jpg', 'ww'),
      description: "Fashion for her — from traditional to contemporary. Kurtas, salwar sets, and western wear."
    },
    'kids': {
      title: "Kids' Clothing",
      slug: 'kids',
      coverImage: 'images/cat-kids.jpg',
      gallery: buildGallery('images/cat-kids.jpg', 'k'),
      description: 'Comfortable, durable, and cute clothing for little ones. Designed for play and easy to wash.'
    },
    'bed-sheets': {
      title: 'Bed Sheets',
      slug: 'bed-sheets',
      coverImage: 'images/bedsheets.jpg',
      gallery: buildGallery('images/bedsheets.jpg', 'bs'),
      description: 'Quality bed sheets and home textiles. We stock Bombay Dyeing and more. Visit the store to browse.'
    }
  };
})();
