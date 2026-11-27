(() => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');

  // Sticky header glass transition
  const syncHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Mobile menu drawer
  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
  };

  menuToggle.addEventListener('click', () => toggleDrawer(true));
  menuClose.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer.querySelectorAll('a, button[data-open-enquiry]').forEach((el) => {
    el.addEventListener('click', () => toggleDrawer(false));
  });

  // Hero background switcher (Pool vs Evening Lounge)
  const heroBg = document.getElementById('heroBgImage');
  const heroAlt = document.getElementById('heroAltImage');
  document.querySelectorAll('[data-hero-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-hero-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const showLounge = btn.dataset.heroView === 'lounge';
      heroBg.classList.toggle('active', !showLounge);
      heroAlt.classList.toggle('active', showLounge);
    });
  });

  // Spaces / Gallery filter tabs + Suite Side-by-Side / Bedroom / Bathroom switcher
  const filterTabs = document.querySelectorAll('.filter-tab');
  const spacesGrid = document.getElementById('spacesGrid');
  const spaceCards = document.querySelectorAll('.space-card');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      let visibleCount = 0;
      spaceCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
        if (match) visibleCount += 1;
      });
      spacesGrid.classList.toggle('cols-2', filter === 'bedrooms');
      spacesGrid.classList.toggle('cols-3', filter === 'pool-lounge' || filter === 'dining-parking');
    });
  });

  document.querySelectorAll('.suite-pair-card').forEach((card) => {
    const chips = card.querySelectorAll('[data-suite-view]');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        card.dataset.suiteMode = chip.dataset.suiteView;
      });
    });
  });

  // Show All Amenities toggle (+ triggers inside amenity cards also expand)
  const toggleAmenitiesBtn = document.getElementById('toggleAllAmenitiesBtn');
  const amenitiesDrawer = document.getElementById('allAmenitiesDrawer');
  const toggleAmenities = () => {
    const isHidden = amenitiesDrawer.hasAttribute('hidden');
    if (isHidden) {
      amenitiesDrawer.removeAttribute('hidden');
      toggleAmenitiesBtn.querySelector('span').textContent = 'Hide Full Amenities';
      toggleAmenitiesBtn.querySelector('.pill-icon-light').textContent = '−';
      toggleAmenitiesBtn.setAttribute('aria-expanded', 'true');
    } else {
      amenitiesDrawer.setAttribute('hidden', '');
      toggleAmenitiesBtn.querySelector('span').textContent = 'Show All Amenities';
      toggleAmenitiesBtn.querySelector('.pill-icon-light').textContent = '+';
      toggleAmenitiesBtn.setAttribute('aria-expanded', 'false');
    }
  };
  toggleAmenitiesBtn.addEventListener('click', toggleAmenities);
  document.querySelectorAll('[data-expand-amenities]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (amenitiesDrawer.hasAttribute('hidden')) {
        toggleAmenities();
      }
      amenitiesDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  // Active pill nav tracking on click
  const navPills = document.querySelectorAll('.nav-pill');
  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      navPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Location / Landmarks filter
  const locTabs = document.querySelectorAll('.loc-tab');
  const landmarkRows = document.querySelectorAll('.landmark-row');
  locTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.loc;
      locTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      landmarkRows.forEach((row) => {
        const match = target === 'all' || row.dataset.locType === target;
        row.classList.toggle('hidden-card', !match);
      });
    });
  });

  // Property Policy tabs
  const policyTabs = document.querySelectorAll('.policy-tab');
  const policyPanels = document.querySelectorAll('.policy-panel');
  policyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.policy;
      policyTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      policyPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `panel-${target}`);
      });
    });
  });

  // Lightbox viewer
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const zoomBtns = Array.from(document.querySelectorAll('.zoom-btn'));
  let activeIndex = 0;

  const openLightboxDirect = (src, caption) => {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const showLightboxAt = (idx) => {
    activeIndex = (idx + zoomBtns.length) % zoomBtns.length;
    const btn = zoomBtns[activeIndex];
    openLightboxDirect(btn.dataset.lightboxSrc, btn.dataset.lightboxCaption);
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  zoomBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => showLightboxAt(idx));
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => showLightboxAt(activeIndex - 1));
  document.getElementById('lightboxNext').addEventListener('click', () => showLightboxAt(activeIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Google Maps Guest Reviews (from dataset_google-maps-apify-actor_2026-11-26_17-39-39-171.json)
  const REVIEWS = [
    {
      name: 'Vijay Sundaram',
      stars: 5,
      publishedAt: '10 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjXl3B8sQwkSbfDJeBnOuMCYEg7OQoX0RAXF9I-BgYRQ3Sms6cDR3A=s64-c-rp-mo-ba12-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25wbE4weEVVVWxQUWxOWVEzVkZkbE55VEVKb1lVRRAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOnplN0xEUUlPQlNYQ3VFdlNyTEJoYUE%7C%7C?hl=en-US',
      text: "Our stay at Sana Villa was absolutely wonderful! From the moment we arrived, we felt less like tourists and more like guests in a friend's home. The hospitality was top-notch, and the hosts went above and beyond to ensure we were comfortable. The rooms were spotless, the decor was charming, and the overall vibe was so peaceful. If you're looking for an authentic and warm experience in Pondicherry, this is the place to be. Highly recommended and<br>The location is perfect—tucked away enough to be quiet, but close enough to easily explore all the best cafes and heritage sites in Pondicherry. The villa itself is beautifully maintained with all the amenities you’d need. We especially loved the swimmingpool and restarea. It’s the perfect blend of comfort and convenience. Will definitely be coming back!",
      images: []
    },
    {
      name: 'Krishnakumar M',
      stars: 5,
      publishedAt: '7 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVgcys4ByTXkr--3Z2EfQtzJbpCb6mvmf8lKXey8mBSvxSkl1PJWQ=s64-c-rp-mo-ba12-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25keGMzUTNaREpETjNka2JWQjRia041UVVrdFZuYxAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOndxc3Q3ZDJDN3dkbVB4bkN5QUktVnc%7C%7C?hl=en-US',
      text: "I visited Sana Villa resort last week with my family and had a wonderful stay.<br>Our room was spacious enough to fit two king-sized beds comfortably, and the bathroom was large and well-maintained. We had a great time at the swimming pool. Some rooms also come with a private pool and a Jacuzzi, which is a lovely option if you are looking for something more exclusive.<br>The manager and staff were warm, courteous, and helpful throughout our stay. The overall ambience of the resort is peaceful and pleasant, with jackfruit and cashew trees dotting the surroundings :-)<br>One practical tip: Don't rely on Google Maps to get here, as it tends to show incorrect or unnecessarily long routes. It's worth getting directions directly from the resort",
      images: []
    },
    {
      name: 'Shashi Sundaram',
      stars: 5,
      publishedAt: '9 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocLxTB1Cvdqs2dgVU6tSbZfQCoKlw63ser1l4UT1hxtGEeqIPg=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25Rd2IyNW5TbnBtYVdaMk9GSXRaRms1WkhoR1gxRRAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOnQwb25nSnpmaWZ2OFItZFk5ZHhGX1E%7C%7C?hl=en-US',
      text: 'Pleasent stay with complete privacy, the property is well maintained. Especially the private swimming pool gives extra marks to the villa.  We had elderly woman I loved the peace and food at Sana villa.<br><br>I am visiting with my family and friends for sure.',
      images: []
    },
    {
      name: 'Ravindra Borkar',
      stars: 5,
      publishedAt: '10 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocLLOetusKipzh_Yxws3I5y9r2kxmckNzWB0ixyIkROoNq76Tw=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21GMk1FTXpjVkJPTFRsMU0wdFVUSEpNUkRSck0zYxAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOmF2MEMzcVBOLTl1M0tUTHJMRDRrM3c%7C%7C?hl=en-US',
      text: 'One of my best stay experience. I stayed in a room with private swimming pool.<br>Its a property along side some more villa resorts.<br>Eventhough reaching the property is little hassle due to bad road condition but it fully made up for the effort to reach.<br>Host and the security was very cordial and took care of any need.<br>Its not far from auroville and having my own vehicle made my visits to places enjoyable',
      images: []
    },
    {
      name: 'siddharth prakasha',
      stars: 5,
      publishedAt: '5 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjXnY9dOg6PbRnvG7RCU0HryFKO7hMIUPrwL2nd8Zj1LFAuVMdYKYQ=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25GVU5GWmpWV1ZPZVc5SllXcFlUekJVWTJaNVdtYxAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOnFUNFZjVWVOeW9JYWpYTzBUY2Z5Wmc%7C%7C?hl=en-US',
      text: 'Excellent stay the property is clean maintained.',
      images: []
    },
    {
      name: 'Akshay Rao',
      stars: 5,
      publishedAt: '3 weeks ago',
      photoUrl: 'https://lh3.googleusercontent.com/a/ACg8ocIW6JR2YYqWRjJ0Ou62uBMvIniHTefviOBDXPv0e_w6KfgWVA=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT205UVFVUlJZMmxqYWtwUVNtNUdRbE15WTJ0cVpXYxAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOm9QQURRY2ljakpQSm5GQlMyY2tqZWc%7C%7C?hl=en-US',
      text: 'Good experience',
      images: []
    },
    {
      name: 'durai arun',
      stars: 5,
      publishedAt: '10 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjUtXNAD3_o--VXuYiNNGO432eC9ODSA_tMrr5vEb4Xpk0ToYD-hxg=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xGaU1EUkljM1phZG1nMk5VVnRYM1Y0WWpWdVNFRRAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOlFiMDRIc3Zadmg2NUVtX3V4YjVuSEE%7C%7C?hl=en-US',
      text: 'Very nice place for family and bachelors you can enjoy your day very super in this resort',
      images: []
    },
    {
      name: "H2'S TIMEPASS CHANNEL",
      stars: 5,
      publishedAt: '10 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVhqm0BfFZiHYrrt8kZZjYCU831XrdXZ6jsv2Smz290Nlbpd05v=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xsTVFYUktabXhuTVZSNE5rUklMUzAyVFdWd2JGRRAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOllMQXRKZmxnMVR4NkRILS02TWVwbFE%7C%7C?hl=en-US',
      text: 'Very nice place to stay with family and friends, nice hospitality.',
      images: []
    },
    {
      name: 'DHARUN',
      stars: 5,
      publishedAt: '2 months ago',
      photoUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVT6QeeEODcf9jufxtDpLcz9KrUnEb_mAhiMxC1LGGMI9P8CfY=s64-c-rp-mo-br100',
      reviewUrl: 'https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tWSlZGUjJUWHBPWlVKbE9HcEdhMlJKZEVScFpIYxAB!2m1!1s0x0:0xed473e4e10900647!3m1!1s2@1:CAIQACodChtycF9oOkVJVFR2TXpOZUJlOGpGa2RJdERpZHc%7C%7C?hl=en-US',
      text: '',
      images: []
    }
  ];

  const reviewsGrid = document.getElementById('reviewsGrid');
  const revTabs = document.querySelectorAll('.rev-tab');
  const toggleReviewsBtn = document.getElementById('toggleReviewsBtn');
  let currentRevFilter = 'all';
  let showAllReviews = false;

  const getInitials = (name) =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');

  const appendParagraphs = (container, rawText, limit) => {
    container.replaceChildren();
    const normalized = rawText.replace(/<br\s*\/?>/gi, '\n').trim();
    const displayText = limit && normalized.length > limit
      ? `${normalized.slice(0, limit).trimEnd()}…`
      : normalized;
    displayText.split(/\n+/).forEach((line) => {
      const p = document.createElement('p');
      p.textContent = line;
      container.appendChild(p);
    });
  };

  const renderReviews = () => {
    const filtered = REVIEWS.filter((r) => currentRevFilter === 'all' || String(r.stars) === currentRevFilter);
    const visible = currentRevFilter === 'all' && !showAllReviews ? filtered.slice(0, 6) : filtered;

    reviewsGrid.classList.remove('cols-3', 'cols-1');
    if (visible.length === 9) {
      reviewsGrid.classList.add('cols-3');
    } else if (visible.length === 1) {
      reviewsGrid.classList.add('cols-1');
    }

    if (currentRevFilter === 'all') {
      toggleReviewsBtn.removeAttribute('hidden');
      toggleReviewsBtn.textContent = showAllReviews ? 'Show Fewer Reviews' : 'Show All 9 Reviews';
      toggleReviewsBtn.setAttribute('aria-expanded', String(showAllReviews));
    } else {
      toggleReviewsBtn.setAttribute('hidden', '');
    }

    reviewsGrid.replaceChildren();
    visible.forEach((rev) => {
      const card = document.createElement('article');
      card.className = 'review-card';

      // Head
      const head = document.createElement('div');
      head.className = 'review-head';

      const meta = document.createElement('div');
      meta.className = 'reviewer-meta';

      const avatarImg = document.createElement('img');
      avatarImg.className = 'reviewer-avatar';
      avatarImg.src = rev.photoUrl;
      avatarImg.alt = `${rev.name} profile photo`;
      avatarImg.loading = 'lazy';
      avatarImg.addEventListener('error', () => {
        const fallback = document.createElement('div');
        fallback.className = 'reviewer-initials';
        fallback.textContent = getInitials(rev.name);
        avatarImg.replaceWith(fallback);
      });

      const nameBlock = document.createElement('div');
      const nameEl = document.createElement('div');
      nameEl.className = 'reviewer-name';
      nameEl.textContent = rev.name;
      const dateEl = document.createElement('div');
      dateEl.className = 'review-date';
      dateEl.textContent = rev.publishedAt;
      nameBlock.append(nameEl, dateEl);

      meta.append(avatarImg, nameBlock);

      const ratingPill = document.createElement('span');
      ratingPill.className = `review-rating-pill${rev.stars <= 2 ? ' low' : ''}`;
      ratingPill.textContent = `${'★'.repeat(rev.stars)}${'☆'.repeat(5 - rev.stars)}`;

      head.append(meta, ratingPill);

      // Body
      const bodyWrap = document.createElement('div');
      const textEl = document.createElement('div');
      textEl.className = 'review-text';

      const plainLength = rev.text.replace(/<br\s*\/?>/gi, ' ').trim().length;
      if (!plainLength) {
        textEl.classList.add('muted-empty');
        textEl.textContent = `Rated ${rev.stars} out of 5 stars on Google Maps.`;
        bodyWrap.appendChild(textEl);
      } else if (plainLength > 230) {
        let expanded = false;
        appendParagraphs(textEl, rev.text, 230);
        const readBtn = document.createElement('button');
        readBtn.className = 'review-read-more';
        readBtn.type = 'button';
        readBtn.textContent = 'Read full review';
        readBtn.addEventListener('click', () => {
          expanded = !expanded;
          appendParagraphs(textEl, rev.text, expanded ? null : 230);
          readBtn.textContent = expanded ? 'Show less' : 'Read full review';
        });
        bodyWrap.append(textEl, readBtn);
      } else {
        appendParagraphs(textEl, rev.text, null);
        bodyWrap.appendChild(textEl);
      }

      card.append(head, bodyWrap);

      // Attached review photos if present
      if (rev.images.length) {
        const photosRow = document.createElement('div');
        photosRow.className = 'review-photos';
        rev.images.forEach((imgUrl, idx) => {
          const photoBtn = document.createElement('button');
          photoBtn.type = 'button';
          photoBtn.className = 'review-photo-btn';
          photoBtn.setAttribute('aria-label', `View photo ${idx + 1} from ${rev.name}`);
          const thumb = document.createElement('img');
          thumb.src = imgUrl;
          thumb.alt = `Guest photo ${idx + 1} by ${rev.name}`;
          thumb.loading = 'lazy';
          photoBtn.appendChild(thumb);
          photoBtn.addEventListener('click', () => {
            openLightboxDirect(imgUrl, `Google Review Photo ${idx + 1} — ${rev.name}`);
          });
          photosRow.appendChild(photoBtn);
        });
        card.appendChild(photosRow);
      }

      // Footer
      const footer = document.createElement('div');
      footer.className = 'review-footer';
      const sourceSpan = document.createElement('span');
      sourceSpan.textContent = 'Google Maps Review';
      const extLink = document.createElement('a');
      extLink.className = 'review-ext-link';
      extLink.href = rev.reviewUrl;
      extLink.target = '_blank';
      extLink.rel = 'noopener noreferrer';
      extLink.textContent = 'Open on Google \u2197';
      footer.append(sourceSpan, extLink);

      card.appendChild(footer);
      reviewsGrid.appendChild(card);
    });
  };

  revTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentRevFilter = tab.dataset.revFilter;
      revTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      renderReviews();
    });
  });

  toggleReviewsBtn.addEventListener('click', () => {
    showAllReviews = !showAllReviews;
    renderReviews();
  });

  renderReviews();

  // Stay Enquiry Modal
  const enquiryModal = document.getElementById('enquiryModal');
  const enquiryForm = document.getElementById('enquiryForm');
  const enquirySuccess = document.getElementById('enquirySuccess');
  const roomSelect = document.getElementById('roomSelect');
  const summaryBox = document.getElementById('enquirySummaryBox');
  const copySummaryBtn = document.getElementById('copySummaryBtn');

  const openEnquiry = (roomChoice) => {
    if (roomChoice) {
      roomSelect.value = roomChoice;
    }
    enquiryModal.classList.add('open');
    enquiryModal.setAttribute('aria-hidden', 'false');
  };

  const closeEnquiry = () => {
    enquiryModal.classList.remove('open');
    enquiryModal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-open-enquiry]').forEach((btn) => {
    btn.addEventListener('click', () => openEnquiry(btn.dataset.room));
  });
  document.getElementById('enquiryClose').addEventListener('click', closeEnquiry);
  enquiryModal.addEventListener('click', (e) => {
    if (e.target === enquiryModal) closeEnquiry();
  });

  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(enquiryForm);
    const addons = data.getAll('addon');
    const summary = [
      'SANA VILLA — AUROVILLE STAY ENQUIRY',
      '------------------------------------',
      `Guest Name: ${data.get('guestName')}`,
      `Phone / WhatsApp: ${data.get('phone')}`,
      `Accommodation: ${data.get('roomOption')}`,
      `Check-In: ${data.get('checkIn')} (12:00 PM)`,
      `Check-Out: ${data.get('checkOut')} (11:00 AM)`,
      `Group Profile: ${data.get('groupType')}`,
      `Add-ons Requested: ${addons.length ? addons.join(', ') : 'None'}`,
      'Policy Ack: 18+ Primary Guest, Valid Govt. ID, Property Rules Confirmed'
    ].join('\n');

    summaryBox.textContent = summary;
    enquiryForm.setAttribute('hidden', '');
    enquirySuccess.removeAttribute('hidden');
  });

  copySummaryBtn.addEventListener('click', async () => {
    const label = copySummaryBtn.querySelector('span');
    try {
      await navigator.clipboard.writeText(summaryBox.textContent);
      label.textContent = 'Copied!';
      setTimeout(() => {
        label.textContent = 'Copy Summary';
      }, 2000);
    } catch {
      label.textContent = 'Select & Copy Manually';
    }
  });

  document.getElementById('resetEnquiryBtn').addEventListener('click', () => {
    enquirySuccess.setAttribute('hidden', '');
    enquiryForm.removeAttribute('hidden');
  });

  // Keyboard shortcuts for modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeEnquiry();
      toggleDrawer(false);
    } else if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') showLightboxAt(activeIndex - 1);
      if (e.key === 'ArrowRight') showLightboxAt(activeIndex + 1);
    }
  });
})();
