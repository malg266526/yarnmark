import { TranslationsShape } from './pl';

export const en: TranslationsShape = {
  translation: {
    menu: {
      home: 'Home',
      whatAndWhere: 'What? Where? How?',
      workshops: 'Workshops',
      vendors: 'Vendors',
      contact: 'Contact',
      infoForVendors: 'For Vendors',
      cruise: 'Knitting-ship',
      aboutUs: 'About us',
      stands: 'Stands',
      statutes: 'Statute',
      tickets: 'Tickets',
      entranceTicket: 'Entrance tickets',
      workshopTickets: 'Workshops tickets',
      cruiseTickets: 'Cruise tickets',
      memories: 'Memories',
      hallMap: 'Hall map',
      food: 'Food',
      statuteForVendors: 'Terms and Conditions for the sale of stands',
      yarnmarkPatterns: 'Yarnmark patterns',
      after: 'After',
      teamAndPartners: 'Team & Partners',
      expandMenu: 'Expand menu',
      collapseMenu: 'Collapse menu'
    },
    goldenPretzelBand: {
      title: 'Yarnmark {{year}} Golden Pretzel Competition',
      paragraph1: "We invite you to vote for your favourite vendor of this year's edition!",
      paragraph2:
        'At the reception (or together with your gadget) you will receive a voting card. Write down the vendor whose stand impressed you the most and drop the card into the ballot box at the reception.',
      paragraph3: 'Voting ends at 3:00 PM, and the winner will be announced at 4:00 PM.'
    },
    teamAndPartners: {
      title: 'Team & Partners',
      mediaPartners: 'MEDIA PATRONS',
      mediaPartners_archive: 'MEDIA PATRONS {{year}}',
      woolPatrons: 'WOOL PARTNERS',
      woolPatrons_archive: 'WOOL PARTNERS {{year}}',
      organizers: {
        ewa: {
          name: 'Ewa',
          instagram: 'evvoola',
          title: 'Chancellor of Law & Vendor Pacts',
          description:
            'Guardian of the code and justice. She draws up pacts with the vendors and ensures everyone abides by the letter of the law.'
        },
        monia: {
          name: 'Monia',
          instagram: 'made_me_knit',
          title: 'Town Herald & Mistress of Studies',
          description:
            'To jej głos niesie się po murach miasta i w najdalsze krainy. Jako Opiekunka Nauk szykuje miejsce dla żaków i czeladników zgłębiających kunszt rzemiosła.'
        },
        karo: {
          name: 'Karo',
          instagram: 'pannaodszydelka',
          title: 'Grand Envoy & Mistress of Feasts',
          description:
            "The Keep's emissary, holding alliances with the stallholders in one hand and tidings carried out into the world in the other. She watches over the market's pacts and ensures that, after the day's labours, a legendary feast awaits."
        },
        malgo: {
          name: 'Małgo',
          instagram: 'malgo_tylkoknit',
          title: 'Grand Maester of Digital Scrolls',
          description:
            'She wields technologies of which others only whisper. She ensures that the digital heart of Yarnmark never stops beating.'
        },
        dagmara: {
          name: 'Dagmara',
          instagram: 'wloczykijki_sklep',
          title: 'Treasurer & Mistress of Studies',
          description:
            "She safeguards Yarnmark's gold, ensuring every coin is spent wisely and according to plan. As Mistress of Studies, she provides a place for apprentices and journeymen to learn, practise and master their craft."
        },

        justyna: {
          name: 'Justyna',
          instagram: 'wloczykijki_sklep',
          title: 'Steward of Storehouses & Royal Roads',
          description:
            "Steward of the Merchants' Guild, she cares for the carrier pigeons and the royal roads. She prepares the keepsakes that await every guest at the gates of the Keep."
        }
      }
    },
    tickets: {
      buyTicketsAndWorkshops: '<0>Buy</0> tickets to the fair and workshops',
      cruiseTicketHere: 'You can find a ticket for the Knitting-ship <0>here</0>',
      buyTicket: 'Buy a ticket',
      clickHere: 'Kliknij tu',
      price: 'Price',
      eventDateProvisional:
        '{{date, datetime(day: numeric)}} {{date, datetime(month: long)}} {{date, datetime(year: numeric)}}',
      yarnmarkTicket: 'Yarnmark ticket',
      yarnmarkTickets: 'Yarnmark tickets',
      cruise: 'Knitting-ship',
      entrance: 'Entry ticket',
      eventName: 'Yarnmark',
      whereToBuy:
        'You can buy an entry ticket to Krakoski Yarnmark on the official website of the store włóczykijki.pl!',
      keepYourEmail: 'Save the email with your ticket number, which you will receive after purchasing your ticket.',
      proofOfPurchase: 'You will show this proof of purchase when entering Yarnmark ;)',
      currentlyUnavailable:
        "We're already preparing the next edition! Tickets coming soon, and we'll announce the start of sales on our <0>Instagram</0>.",
      onlineDeadline:
        'Online tickets will be available for sale until {{date, datetime(day: numeric)}} {{date, datetime(month: long)}}, 6:00 p.m.',
      availability: 'On the day of the event, tickets will be available at the on-site box office.',
      gadgetGuaranteed: 'A Yarnmark {{year}} gadget is included with the first 1,000 tickets purchased!',
      promoPrice: 'Pre-order price until {{date, datetime(day: numeric)}} {{date, datetime(month: long)}}',
      priceAmount: '{{price}} zł'
    },
    location: {
      findUsOnMaps: 'Find Us on <0>Google Maps</0>',
      whereToFindUs: 'Where to find us?'
    },
    whereToEat: 'Where to eat?',
    hallMap: {
      title: 'Hall map',
      premiumStand: 'Premium spot 3x5.5m',
      standardStand: 'Standard spot 3x3,5m',
      cStand: 'Square spot 3x3m',
      miniStand: 'Mini spot 3x2m',
      taken: 'Reserved'
    },
    welcomeBand: {
      invitation: 'We heartily invite you for {{edition}} edition of yarn fair in capital of Malopolska!',
      when: '{{date, datetime(day: numeric)}} {{date, datetime(month: long)}} {{date, datetime(year: numeric)}}',
      where: 'Hala 100-lecia KS Cracovia',
      haveFun: 'We wish you successful hunting and great fun!',
      seeYou: 'See ya all!',
      logoAlt: 'Krakoski Yarnmark logo'
    },
    navigationBand: {
      anotherEdition: 'The next edition of the Wool Fair in Krakow is ahead of us!',
      knittingSaturday: 'Come spend your knitting Saturday with us in the city of Krakow!',
      linksBelow: 'Below you will find a few links that will help you plan your time in our beautiful city.',
      when: '{{date, datetime(day: numeric)}} {{date, datetime(month: long)}} {{date, datetime(year: numeric)}}'
    },
    previousEdition: {
      thankYou: 'Thank you for your presence at Yarnmark!',
      yarnmarkShop: 'Yarnmark souvenirs:',
      yarnmarkGallery: 'Yarnmark Gallery:',
      yarnmarkBag: 'Backpack tote',
      photosBy: 'Photos by {{handle}}',
      photosBySavedStories: 'Photos by {{handle}} in featured stories',
      bottle: 'Dragon Bottle'
    },
    patternsBand: {
      title: 'Yarnmark Patterns',
      viewOnRavelry: 'See pattern on Ravelry',
      patterns: {
        naPoleTee: { title: 'Na Pole Tee' },
        atropa: { title: 'Atropa' },
        laGruGru: { title: 'La Gru Gru' }
      },
      authorship: {
        monikaPrefix: 'By Monia',
        annaPrefix: 'By Ania',
        sisHomemade: 'By SisHomemade'
      },
      edition: 'Edition {{year}}',
      groupPhotoAlt: 'Yarnmark girls wearing the Na Pole Tee and Atropa patterns',
      laGruGruAlt: 'La Gru Gru crochet pigeons'
    },
    spotBand: {
      title: 'Where?',
      address: 'Avenue Marszałka Ferdynanda Focha 40',
      description: `Hala 100-lecia KS Cracovia 1906 lies in the green heart of Cracow. In the neighbourhood of recreational surroundings of Błonia next to the avenue of Marszałka Ferdynanda Focha.\n
        Great quality of the location is easily accessible communication – reaching it from every place both, with public communication and your own.`,
      publicTransport:
        'People using public communication can use bus (to arrive directly on the event) or tram (requires a short stroll through Błonia).',
      list: 'List below presents options for traveling from Cracow Main Station:',
      option1:
        '- bus line <strong>152</strong>, starting bus stop <strong>TEATR SŁOWACKIEGO</strong> (6 min away on foot from train station PKP) → direction Cmentarz Olszanica → bus stop <strong>INSTYTUT REUMATOLOGII</strong>',
      option2:
        '- bus line <strong>192</strong>, starting bus stop <strong>POLITECHNIKA</strong> (7 min away on foot from train station PKP) → direction Olszanica Bory → bus stop <strong>INSTYTUT REUMATOLOGII</strong>',
      option3:
        '- tram line <strong>20</strong> (route Mały Płaszów), starting tram stop<strong>TEATR SŁOWACKIEGO</strong> (6 min away on foot from train station  PKP) → direction Cichy Kącik → tram stop <strong>PARK JORDANA</strong> (10min on the foot through Błonia to HALA Cracovia)',
      option4:
        '- tram line nr<strong>1</strong>, (route Wańkowicza) tram stops closest to the center: <strong>POCZTA GŁÓWNA</strong>, <strong>PLAC WSZYSTKICH ŚWIĘTYCH</strong>,  → direction Cichy Kącik → tram stop <strong>PARK JORDANA</strong> (10 min away on the foot through Błonia to HALA Cracovia)',
      byCar:
        'Near the building there is a small parking lot, that on the day of the event will be free of charge for the fair participants. There is also a small number of parking spaces along Focha Avenue.',
      howToGetToUs: 'How to get to us?',
      accessibleByCar: 'Accessible by car',
      googleMaps: 'How to get to the fair with Google Maps'
    },
    after: {
      title: '#CHODŹŻENAAFTER',
      invitation:
        'When the buzz of the fair settles, we’ll head to a cozy brick cellar by the market square for some craft-style relaxation at House Of Beer. <br>With good food and refreshing drinks, we’ll celebrate our time together, show off our Yarnmarket treasures, and keep on knitting — just the way we like it most.',
      location: 'Venue',
      addressLabel: 'Address',
      addressFull: '35 św. Tomasza St., 31-027 Krakow',
      hob: 'House of Beer (the party will take place in the basement, a private space exclusive to Yarnmark participants)',
      onlyAdults: 'The event is open to adults only.',
      closeToMainStation: 'near the Main Station, next to the Main Square',
      startTime: 'Start time',
      timeDetails: 'The afterparty program begins at 6:00 PM, but doors open at 5:00 PM.',
      priceIncluded: 'The price includes entry to both Yarnmark and the afterparty',
      token:
        'Each participant will receive a token as part of their ticket, which can be exchanged for a drink of choice at the bar.',
      schedule: 'Event schedule: ',
      scheduleItems: {
        entry: '<strong>5:00 PM</strong> doors open',
        welcome: '<strong>6:00 PM</strong> welcome, time to order food and drinks',
        contests: '<strong>7:30 PM</strong> – contests with prizes',
        knitting: '<strong>9:00 PM</strong> – knitting time & admiring Yarnmark hauls',
        end: '<strong>1:45 AM</strong> end of the party'
      }
    },
    cashmereTicketsBand: {
      beautifulCruise: 'Beautiful cruise on the Knitting-ship!',
      pleaseBeEarly: 'We kindly ask you to arrive at the cruise departure point 15 minutes in advance.',
      map: {
        cruise: 'Knitting cruise on Vistula River',
        info: 'Cruise information',
        startAndStop: 'Place of departure and end of the cruise:',
        time: 'Cruise time:',
        price: 'Price',
        priceIncludesYarnmarkTicket:
          'The price includes an entry ticket to the <strong>Krakoski Yarnmark 2026</strong>',
        route: 'Route:'
      },
      invitation: 'We heartily invite you for an unforgettable cruise on the charming Vistula River in Cracow.',
      ship: 'We want the deck of the "Legenda" ship to become a stage for knitting together, creating unique moments and making new knitting acquaintances.',
      prosecco: {
        title: 'Relax!',
        intro:
          'A ship cruise on the Vistula River in Cracow is not only a awesome way to spend time, but also a great way to relax and see the city from a different side.',
        description:
          'During the cruise, we will offer you a glass of Prosecco (or a non-alcoholic drink), thus adding a touch of luxury to the atmosphere.'
      },
      buyTickets: 'Buy a ticket',
      tickets: 'Tickets'
    },
    vendors: 'Vendors',
    vendors_archive: 'Vendors {{year}}',
    contactPage: {
      title: 'Contact',
      marketingEmailLabel: 'Marketing',
      workshopsEmailLabel: 'Workshops'
    },
    infoForVendorsPage: {
      title: 'Information for vendors 2027',
      seeStatue: 'Terms and Conditions for the sale of vendors stands:',
      here: 'Here',
      invitation: 'We heartily invite you to participate in {{edition}} edition of Krakoski Yarnmark!',
      organisationInfo: 'Below a bit of organisational information for you.',
      hallInfo: {
        title: 'Hall',
        area: 'We have a hall of <strong>{{width}} × {{height}} m</strong>, an area of <strong>{{area}} m²</strong>, at our disposal.',
        openHours: 'Hall entrance in order to prepare the stand will be available at 5.00 AM. Porter will be there.',
        ramp: 'From parking lot straight to the hall leads a ramp, without need to use stairs or elevators.',
        participants:
          'Entrance for fair participants will be on the side of Foch street, where they will enter the main hall efective descent from which whole exhibition hall will be visible.',
        stands: 'There will be four types of spots in the hall:',
        standPremium: '<strong>Premium 3 × 5.5 m</strong>',
        standardStand: '<strong>Standard 3 × 3.5 m</strong>',
        standC: '<strong>Square 3 × 3 m</strong>',
        miniStand: '<strong>Mini 3 × 2 m</strong>',
        tables:
          'Premium spot includes 2 chairs and 2 tables 160x80cm. Standard spot includes 2 chairs and 2 tables 140x70cm, while a Mini spot includes 2 chairs  and 1 table 140x70cm',
        extensionCords: "Stands don't include extension cords, please bring your own",
        socialRoom:
          'Vendors will have at their disposal social room, where you can have a coffee or tea as well a separate toilet.',
        glassWall:
          'Wall behind stands P2-P3 consists of windows of full hall height, the light coming through will be awesome.'
      },
      parking: {
        title: 'Parking lot',
        parkingSpace: 'Each exhibitor is entitled to a free parking space at the hall on the day of the fair'
      },
      marketing: {
        title: 'Marketing',
        sendLogos:
          'We encourage to send your logo on email address <strong>krakoski.yarnmark@gmail.com</strong>, we will put it on "Vendors" section and this way inform the knitters, that you will be there.'
      },
      stands: {
        title: 'Stands',
        contact:
          'Please send any questions and doubts related to the stands to the e-mail address <strong>krakoski.yarnmark@gmail.com</strong>'
      },
      newsletter: {
        title: 'Mailing list',
        description: 'Join our mailing list',
        emailLabel: 'Email address',
        emailPlaceholder: 'your@address.com',
        submit: 'Sign up',
        submitting: 'Signing up...',
        success: 'Thank you! Your address is on the list.',
        submitError: 'The address could not be saved. Please try again.',
        validation: {
          emailRequired: 'Enter an email address.',
          emailInvalid: 'Enter a valid email address.'
        }
      },
      registration: {
        title: 'Reservations',
        wantToJoin: 'Do you want to become a vendor at Krakoski Yarnmark 2027?',
        newForm: 'Please visit the application form page: <0>Form</0>.',
        extraInfoByMail:
          'Would you like to receive additional information via email? Write to <strong>krakoski.yarnmark@gmail.com</strong > ',
        beAVendor:
          'If you wanna join the great group of our vendors write us an email! Email address: <strong>krakoski.yarnmark@gmail.com</strong>',
        where: 'Reservation is done by buying the spot in online shop `Włóczykijki`',
        when: 'Stand sales will start in December.',
        buyHere: 'Here you will reserve the spot',
        feedback: 'All data related to payment will be part of feedback confirming spot reservation',
        return:
          'In case of reservation and missing the payment - reservation is cancelled and will be available again for vendors'
      }
    },
    formField: {
      requirement: {
        required: 'Required'
      },
      logo: {
        change: 'Change logo',
        remove: 'Remove logo',
        previewAlt: 'Logo preview'
      }
    },
    vendorsFormPage: {
      title: 'Vendor application form',
      openingNotice: 'The form will be available from 19 October 2026 at 9:00 a.m. Polish time.',
      kicker: 'For vendors',
      submit: 'Submit application',
      submitting: 'Submitting...',
      submitError: 'The application could not be saved. Please try again.',
      logoUploadError: 'The logo file could not be read. Please choose it again.',
      logoTooLargeError: 'Logo file is too large (max 8 MB). Please choose a smaller one.',
      logoLoading: 'Processing logo…',
      draftBanner: 'This draft is stored locally in this browser until you submit the application.',
      draftStatus: {
        saved: 'Draft saved',
        restored: 'Saved draft restored'
      },
      steps: {
        storeName: {
          title: 'What is the name of your brand or store?',
          label: 'Store name',
          placeholder: 'For example: Wool from Krakow'
        },
        attendedBefore: {
          title: 'Have you already taken part in previous Yarnmark editions?',
          yes: 'Yes, I was a vendor before',
          no: 'No, this is my first time'
        },
        mainCategory: {
          title: 'Name the MAIN category of goods that your store offers',
          yarns: 'Yarns',
          accessories: 'Knitting & crochet accessories',
          ceramics: 'Ceramics',
          candles: 'Candles',
          other: 'Other',
          otherLabel: 'What category is it?',
          otherPlaceholder: 'Enter the main product category'
        },
        preferredStands: {
          title: 'Pick your preferred stands on the map',
          optionLabel: 'Option {{number}}: {{stands}}',
          optionIncomplete: 'Option {{number}}: {{stands}} — pick a neighbouring stand',
          optionsTitle: 'Your options',
          optionsEmpty: 'Click a stand on the map to add an option.',
          optionsSeparator: 'or',
          optionsAddMore: 'Click a stand on the map to pick an alternative stand.',
          addSecondStand: 'Add a second, neighbouring stand',
          hint: 'You can pick up to {{max}} alternative options. Each option is one stand — <0>if you want two neighbouring stands, tick “Add a second, neighbouring stand” next to that option.</0> Green — available, orange — selected by you.',
          orderHint: 'Order matters — the first stand you click becomes your top pick.',
          counter: '{{current}} of {{max}} selected',
          detailsHint:
            'Detailed information about stand types, dimensions, and equipment is available on the <0>Info for vendors</0> page.',
          availableLabel: 'Available',
          availableHint: 'no vendor assigned at the moment',
          highInterestLabel: 'High Interest',
          highInterestHint: 'at least 3 interested vendors',
          highInterestWarning:
            'This stand is very popular. The chance of receiving it is lower. Consider other locations as a higher priority. Affected stands: {{stands}}.',
          noInterestLabel: 'No Interest',
          noInterestHint: 'no interest yet',
          legendTitle: 'Stand types',
          premiumLabel: 'Premium',
          premiumSize: '3 × 5.5 m',
          standardLabel: 'Standard',
          standardSize: '3 × 3.5 m',
          cLabel: 'Square',
          cSize: '3 × 3 m',
          miniLabel: 'Mini',
          miniSize: '2 × 3 m'
        },
        interestedIfUnavailable: {
          title: 'If selected stands would be unavailable, are you still interested in receiving an offer from us?',
          yes: 'Yes',
          no: 'No'
        },
        sponsorshipInterest: {
          title: 'Are you interested in becoming a sponsor of workshops or contests related to the fair?',
          hint: 'Choosing neither option does not affect your ability to become a vendor.',
          yes: 'Yes',
          no: 'No'
        },
        contact: {
          title: 'How can we contact you?',
          phoneLabel: 'Phone number',
          phonePlaceholder: '+48 123 456 789',
          emailLabel: 'Email address',
          emailPlaceholder: 'your@store.com'
        },
        invoice: {
          title: 'Invoice details',
          detailsLabel: 'Invoice details',
          detailsPlaceholder: 'Enter the full invoice details',
          logoLabel: 'Logo',
          logoHint:
            'You can upload a logo image. After the application is saved, it can be downloaded from the applications panel.',
          logoSavedHint: 'The logo will be saved together with the application.'
        },
        businessDescription: {
          title: 'Short business description for promo materials',
          label: 'Business description',
          placeholder: 'Write a short description of your business.',
          limitHint: '{{current}} / {{max}} characters'
        },
        comments: {
          label: 'Comments'
        },
        statute: {
          title: 'Terms confirmation',
          prefix: 'I accept the',
          linkLabel: 'vendor stand terms and conditions',
          complianceHint:
            'Following the event rules and terms helps us maintain a fair and safe collaboration. Significant breaches may be taken into account when reviewing applications for future editions.'
        }
      },
      validation: {
        storeNameRequired: 'Enter the store name.',
        attendedBeforeRequired: 'Choose one of the answers.',
        mainCategoryRequired: 'Choose the main product category.',
        mainCategoryOtherRequired: 'Enter the main product category.',
        interestedIfUnavailableRequired: 'Choose one of the answers.',
        preferredStandsRequired: 'Choose at least one preferred stand.',
        phoneRequired: 'Enter a phone number.',
        phoneInvalid: 'Enter a valid phone number.',
        emailRequired: 'Enter an email address.',
        emailInvalid: 'Enter a valid email address.',
        invoiceDetailsRequired: 'Enter the invoice details.',
        logoRequired: 'Add a logo file.',
        businessDescriptionRequired: 'Add a business description.',
        businessDescriptionTooLong: 'The business description is too long.',
        statuteRequired: 'You must accept the terms to continue.'
      },
      summary: {
        title: 'Your application has been submitted. Thank you!',
        confirm: 'OK',
        storeName: 'Store name',
        submittedAt: 'Saved at',
        attendedBefore: 'Previous editions',
        mainCategory: 'Main category',
        preferredStands: 'Preferred stands',
        interestedIfUnavailable: 'Offer if unavailable',
        sponsorshipInterest: 'Workshop or contest sponsor',
        phone: 'Phone',
        email: 'Email',
        invoiceDetails: 'Invoice details',
        logo: 'Logo',
        businessDescription: 'Business description',
        comments: 'Comments',
        statute: 'Terms',
        accepted: 'Accepted',
        notProvided: 'Not provided'
      }
    },
    workshopsFormPage: {
      title: 'Workshop tutor application form',
      kicker: 'For workshop tutors',
      submit: 'Submit application',
      submitting: 'Submitting...',
      submitError: 'The application could not be saved. Please try again.',
      draftBanner: 'This draft is stored locally in this browser until you submit the application.',
      draftStatus: {
        saved: 'Draft saved',
        restored: 'Saved draft restored'
      },
      logoUploadError: 'The logo file could not be read. Please choose it again.',
      logoTooLargeError: 'Logo file is too large (max 8 MB). Please choose a smaller one.',
      logoUnsupportedFormatError: 'Unsupported file format. Please choose a JPG, PNG, WebP, AVIF or GIF file.',
      logoLoading: 'Processing logo…',
      steps: {
        basics: {
          title: 'Basic information',
          tutorNameLabel: 'Tutor full name',
          tutorNamePlaceholder: 'For example: Anna Kowalska',
          workshopTitleLabel: 'Workshop title',
          workshopTitlePlaceholder: 'For example: Crochet basics'
        },
        participants: {
          title: 'Number of participants',
          minLabel: 'Minimum number of participants',
          maxLabel: 'Maximum number of participants'
        },
        experienceLevel: {
          title: 'Participants experience level',
          beginner: 'Beginner',
          intermediate: 'Intermediate',
          advanced: 'Advanced',
          any: 'Any'
        },
        contact: {
          title: 'How can we contact you?',
          phoneLabel: 'Phone number',
          phonePlaceholder: '+48 123 456 789',
          emailLabel: 'Email address',
          emailPlaceholder: 'your@address.com'
        },
        description: {
          title: 'Short workshop description',
          label: 'Workshop description',
          hostLabel: 'Tutor description',
          limitHint: '{{current}} / {{max}} characters'
        },
        logistics: {
          title: 'Workshop logistics',
          durationLabel: 'Duration',
          durationPlaceholder: 'For example: 3h',
          participantsShouldBringLabel: 'What should the participant bring?',
          participantsShouldBringPlaceholder: 'e.g. yarn, needles, scissors',
          roomRequirementsLabel: 'Room requirements',
          roomRequirementsHint: 'Leave this field empty if you have no special requirements for the room.',
          requiredEquipmentLabel: 'Required equipment',
          requiredEquipmentPlaceholder: 'For example: flipchart, monitor, projector...',
          requiredEquipmentHint: 'Leave this field empty if you do not need any additional equipment.'
        },
        pricing: {
          title: 'Payment',
          grossPricePerParticipantLabel: 'Gross price per participant (PLN)',
          suggestedMaxPriceLabel: 'Suggested maximum price (PLN)',
          suggestedMaxPriceHint: 'Suggested ticket price for participants'
        },
        contractType: {
          title: 'Contract type',
          commission: 'Contract of mandate',
          specificWork: 'Contract for specific work',
          invoice: 'VAT invoice / business activity',
          unregisteredWork: 'Invoice - unregistered business activity',
          other: 'Other',
          otherLabel: 'What type of contract is it?',
          otherPlaceholder: 'Enter the contract type'
        },
        logo: {
          title: "Tutor's logo or photo",
          label: 'Choose a file',
          hint: 'Add a logo or photo in JPG, PNG or WebP format.',
          savedHint: 'The file has been saved.'
        },
        additionalInfo: {
          title: 'Additional information',
          placeholder: 'Space for additional information for the organizer.'
        }
      },
      validation: {
        tutorNameRequired: 'Enter the tutor full name.',
        workshopTitleRequired: 'Enter the workshop title.',
        descriptionRequired: 'Add a workshop description.',
        descriptionTooLong: 'The workshop description is too long.',
        hostDescriptionRequired: 'Add a tutor description.',
        hostDescriptionTooLong: 'The tutor description is too long.',
        minParticipantsRequired: 'Enter the minimum number of participants.',
        maxParticipantsRequired: 'Enter the maximum number of participants.',
        maxParticipantsTooSmall: 'The maximum number of participants cannot be lower than the minimum.',
        experienceLevelRequired: 'Select the participants experience level.',
        durationRequired: 'Enter the workshop duration.',
        participantsShouldBringRequired: 'Enter what the participant should bring.',
        grossPricePerParticipantRequired: 'Enter the gross price per participant.',
        suggestedMaxPriceInvalid: 'Enter a price greater than 0.',
        contractTypeRequired: 'Select the contract type.',
        contractTypeOtherRequired: 'Enter the contract type.',
        logoRequired: "Add the tutor's logo or photo.",
        phoneRequired: 'Enter a phone number.',
        phoneInvalid: 'Enter a valid phone number.',
        emailRequired: 'Enter an email address.',
        emailInvalid: 'Enter a valid email address.'
      },
      summary: {
        title: 'Application saved',
        confirm: 'OK',
        description: 'The application has been saved.',
        tutorName: 'Tutor',
        workshopTitle: 'Workshop title',
        hostDescription: 'Tutor description',
        submittedAt: 'Saved at',
        participants: 'Number of participants',
        participantsRange: '{{min}}–{{max}}',
        experienceLevel: 'Experience level',
        duration: 'Duration',
        participantsShouldBring: 'What the participant should bring',
        roomRequirements: 'Room requirements',
        requiredEquipment: 'Equipment provided by the organizer',
        grossPricePerParticipant: 'Gross price per participant',
        grossPricePerParticipantValue: 'PLN {{price}}',
        suggestedMaxPrice: 'Suggested maximum price',
        contractType: 'Contract type',
        logo: 'Logo',
        additionalInfo: 'Additional information',
        phone: 'Phone',
        email: 'Email',
        workshopDescription: 'Workshop description',
        notProvided: 'Not provided'
      }
    },
    vendorsApplicationsPage: {
      kicker: 'Admin panel',
      title: 'Admin panel',
      loading: 'Loading applications...',
      empty: 'No applications yet.',
      savedCount: '{{count}} applications saved',
      showByStand: 'Show by stand',
      showPlanner: 'Stand plan',
      showCards: 'Show cards',
      showRows: 'Show list',
      showSplit: 'List and map',
      showMap: 'Show map',
      showCertainStands: 'Show certain stands',
      statusField: {
        saving: 'Saving…'
      },
      planner: {
        description:
          'The stand plan draft is visible only in the admin panel. Changes reach the applications after you click “Save stand plan”. Application statuses do not change.',
        unsavedCount: 'Unsaved changes: {{count}}',
        save: 'Save stand plan',
        discard: 'Discard changes',
        selectHint: 'Click a stand on the map to assign vendors to it.',
        assigned: 'Assigned',
        addVendor: 'Add vendor',
        chooseVendor: 'Choose a vendor…',
        requestingGroup: 'Requested this stand',
        otherGroup: 'Other vendors',
        vendorWithStands: '{{name}} — already has: {{stands}}',
        removeVendor: 'Remove vendor {{name}} from stand {{standId}}',
        unassignedTitle: 'Without a stand ({{count}})',
        unassignedHint: 'Click a vendor to see their preferences on the map.',
        allAssigned: 'All vendors have a stand.'
      },
      standAssignment: {
        none: '— no stand —',
        preferredGroup: 'Vendor preferences',
        otherGroup: 'Other stands',
        preferredStand: '{{order}}. {{standId}}',
        sharedStand: '{{stand}} — assigned: {{names}}',
        sharingHint: 'A vendor can have multiple stands, and each stand can be shared by multiple vendors.',
        add: 'Add a stand',
        choose: 'Choose a stand…',
        remove: 'Remove stand {{standId}} from the assignment',
        selectedStand: '{{standId}} ×',
        assign: 'Assign',
        assignLabel: 'Assign stand {{standId}} to {{name}}',
        save: 'Save assignments'
      },
      statusUndo: {
        message: 'Status of “{{name}}” changed to “{{status}}”.',
        action: 'Undo',
        dismiss: 'Dismiss'
      },
      delete: {
        button: 'Delete application',
        deleting: 'Deleting...',
        title: 'Delete vendor application?',
        message: 'Are you sure you want to delete the “{{name}}” application? This action cannot be undone.',
        confirm: 'Delete'
      },
      acceptedQueue: {
        title: 'Step 1. Accepted vendors sorted by form submission time'
      },
      certainStands: {
        title: 'Certain stands',
        description:
          'Stands exactly one vendor applied for — there is nothing to settle. Preview only, nothing is saved.',
        counter: 'Certain stands: {{count}}',
        vendor: 'Vendor',
        choice: 'Choice {{position}}',
        multipleStands: 'Only candidate for {{count}} stands — you can assign just one',
        empty: 'No stand has exactly one candidate.'
      },
      fields: {
        applicationId: 'Application ID',
        status: 'Status',
        mainCategory: 'Main category',
        preferredStands: 'Preferred stands',
        wantsTwoStands: 'Wants two stands',
        allocatedStand: 'Assigned stands',
        allocationState: 'Allocation state',
        allocationIteration: 'Allocation iteration',
        attendedBefore: 'Previous editions',
        interestedIfUnavailable: 'Offer if unavailable',
        sponsorshipInterest: 'Workshop or contest sponsor',
        phone: 'Phone',
        email: 'Email',
        invoiceDetails: 'Invoice details',
        logoFilename: 'Logo filename',
        businessDescription: 'Business description',
        comments: 'Comments',
        acceptedStatute: 'Terms accepted'
      },
      statuses: {
        pending: 'pending',
        rejected: 'rejected',
        'reserve-list': 'reserve list',
        accepted: 'accepted',
        'stand-assigned': 'stand assigned'
      },
      allocationStates: {
        confirmed: 'confirmed',
        'manual-negotiation': 'manual negotiation',
        none: 'none',
        suggested: 'suggested'
      },
      priorities: {
        highest: 'Priority: highest',
        medium: 'Priority: medium',
        lowest: 'Priority: lowest'
      },
      downloads: {
        png: 'Download PNG',
        webp: 'Download WebP',
        avif: 'Download AVIF'
      },
      values: {
        yes: 'Yes',
        no: 'No',
        noAnswer: 'No answer',
        notAssigned: 'Not assigned',
        notProvided: 'Not provided',
        noneSelected: 'None selected'
      },
      map: {
        demandLevels: {
          none: 'No requests',
          low: '1 request',
          medium: '2 requests',
          high: '3 or more requests'
        },
        coverage: {
          summary: 'Stands in the hall: {{total}} · requested: {{requested}} · without requests: {{free}}',
          freeStandsLabel: 'Without requests'
        },
        standDemand: 'Stand {{standId}} — requests: {{count}}',
        standAssignments: 'Stand {{standId}} — assigned: {{names}}; requests: {{count}}',
        selectHint: 'Pick a stand on the map to see who requested it. The choice also sets the list filter.',
        noRequests: 'Stand {{standId}} has no requests yet.',
        loadError: 'The hall layout could not be loaded.'
      },
      flags: {
        title: 'Risk flags',
        none: '—',
        labels: {
          duplicateEmail: 'Duplicate e-mail',
          duplicateStoreName: 'Duplicate name',
          incompletePreferences: 'Incomplete preferences',
          singleStandType: 'One stand type'
        },
        descriptions: {
          duplicateEmail: 'Another application uses the same e-mail address.',
          duplicateStoreName: 'Another application uses the same store name.',
          incompletePreferences: 'Fewer than three distinct stands were picked, which leaves the cascade less room.',
          singleStandType:
            'Every picked stand is of the same type — there may be no alternative left once they are taken.'
        }
      },
      rows: {
        columns: {
          ordinal: 'No.',
          storeName: 'Store',
          submittedAt: 'Submitted',
          category: 'Category',
          preferences: 'Preferences · contenders',
          status: 'Status',
          flags: 'Flags'
        },
        competitors: 'Stand {{standId}} — applications besides this one: {{count}}',
        openDetails: 'Show details of the application “{{name}}”'
      },
      drawer: {
        label: 'Application details: {{name}}',
        close: 'Close'
      },
      toolbar: {
        statusLabel: 'Filter by status',
        allStatuses: 'All',
        searchLabel: 'Search',
        searchPlaceholder: 'Store name, e-mail or phone',
        categoryLabel: 'Category',
        allCategories: 'All categories',
        standLabel: 'Preferred stand',
        allStands: 'All stands',
        sortLabel: 'Sorting',
        sortOrders: {
          oldest: 'Oldest applications',
          newest: 'Newest applications',
          name: 'Store name A–Z',
          demand: 'Competition for 1st choice'
        },
        reset: 'Clear filters',
        exportCsv: 'Export list as CSV',
        assignedStands: 'Saved stand assignments',
        visibleCount: 'Visible applications: {{visible}} of {{total}}',
        noMatches: 'No application matches the selected filters.'
      }
    },
    workshopsApplicationsPage: {
      kicker: 'Admin panel',
      title: 'Workshop applications',
      loading: 'Loading applications...',
      empty: 'No applications yet.',
      savedCount: '{{count}} applications saved',
      showRows: 'Show list',
      showCards: 'Show cards',
      toolbar: {
        statusLabel: 'Filter by status',
        allStatuses: 'All',
        searchLabel: 'Search',
        searchPlaceholder: 'Title, tutor, e-mail or phone',
        levelLabel: 'Level',
        allLevels: 'All levels',
        sortLabel: 'Sorting',
        sortOrders: {
          oldest: 'Oldest applications',
          newest: 'Newest applications',
          title: 'Title A–Z',
          tutor: 'Tutor A–Z'
        },
        reset: 'Clear filters',
        visibleCount: 'Visible applications: {{visible}} of {{total}}',
        noMatches: 'No application matches the selected filters.'
      },
      rows: {
        columns: {
          title: 'Workshop',
          tutor: 'Tutor',
          level: 'Level',
          participants: 'Participants',
          price: 'Price',
          duration: 'Duration',
          submittedAt: 'Submitted',
          status: 'Status',
          warnings: 'Warnings'
        },
        openDetails: 'Show details of the “{{name}}” application'
      },
      drawer: {
        label: 'Application details: {{name}}',
        close: 'Close'
      },
      warnings: {
        none: 'No warnings',
        missingContract: {
          label: 'Missing contract',
          detail: 'The contract type required for settlement is missing.'
        }
      },
      delete: {
        button: 'Delete application',
        deleting: 'Deleting...',
        title: 'Delete workshop application?',
        message: 'Are you sure you want to delete the “{{name}}” application? This action cannot be undone.',
        confirm: 'Delete'
      },
      fields: {
        status: 'Status',
        tutorName: 'Tutor',
        phone: 'Phone',
        email: 'Email',
        description: 'Workshop description',
        hostDescription: 'Tutor description',
        participants: 'Number of participants',
        participantsRange: '{{min}}–{{max}}',
        experienceLevel: 'Experience level',
        duration: 'Duration',
        participantsShouldBring: 'What participants should bring',
        roomRequirements: 'Room requirements',
        requiredEquipment: 'Equipment provided by the organizer',
        grossPricePerParticipant: 'Gross price per participant',
        grossPricePerParticipantValue: 'PLN {{price}}',
        suggestedMaxPrice: 'Suggested maximum price',
        contractType: 'Contract type',
        logoFilename: 'Logo',
        additionalInfo: 'Additional information',
        warnings: 'Sanity checks',
        notProvided: 'Not provided'
      },
      statuses: {
        pending: 'pending',
        rejected: 'rejected',
        accepted: 'accepted'
      }
    },
    languageSwitcher: {
      choose: 'Choose language',
      pl: 'Polski',
      en: 'English'
    },
    carousel: {
      previousSlide: 'Previous slide',
      nextSlide: 'Next slide',
      slide: 'Slide {{number}} of {{total}}'
    },
    foodBand: {
      coffeehouseLogoAlt: 'Café in the hall',
      whereToEat: 'Where to eat?',
      bezogrodek: {
        description: 'Foodtruck park',
        discount:
          'On the day of the event, upon showing your wristband, you will receive a <strong>20%</strong> discount on the bar and a <strong>10%</strong> discount on selected food trucks.'
      },
      coffeehouse: {
        title: 'Cafe on the hall',
        description:
          'You can drink a coffee or a lemonade here and eat a snacks such as fries. If the weather is good, there will be an open terrace with deckchairs next to the café.'
      },
      bikeCafe: {
        description:
          'Just like last year, this year you will also be able to buy coffee from Bike Cafe in front of the hall.'
      }
    },
    goBack: 'Go back',
    confirmModal: {
      confirm: 'Confirm',
      cancel: 'Cancel'
    },
    workshops: {
      title: 'Workshops',
      title_archive: 'Workshops {{year}}',
      scheduleTitle: 'Workshops schedule',
      learnTitle: 'What will you learn?',
      materialsTitle: 'What should you bring?',
      instructor: 'Instructor:',
      aboutInstructor: 'About the instructor:',
      close: 'Close',
      mapTitle: 'Workshops rooms map',
      mapAlt:
        'Map of the area on Focha Avenue, opposite Błonia: the hall with the conference room, the student dormitory and the library',
      tutor: 'Instructors: ',
      buyTicket: 'Buy a ticket',
      freeAdmission: 'Free admission',
      price: 'Price',
      soldOut: 'Sold out',
      weekdays: {
        saturday: 'Saturday',
        sunday: 'Sunday'
      },
      room: {
        mirrors: 'Mirrors room',
        fencing: 'Fencing room',
        conference: 'Conference room',
        library: 'Library - al. Focha 39',
        bursa1: 'Bursa - room A - al. Focha 39',
        bursa2: 'Bursa - room B - al. Focha 39',
        skein: 'Skein - Zakopiańska 56 (entrance Lokal 19, 20. 1. floor)',
        forum: 'Forum Przestrzenie - Marii Konopnickiej 28',
        reading_room: 'Library Reading Room - al. Focha 39'
      },

      // --- KROOPA ---
      kroopa: {
        title_beginner: 'Podstawy Żakardu - Sobota',
        title_beginner_sun: 'Podstawy Żakardu - Niedziela',
        materials_sat:
          '<ul>' +
          '<li>Druty <strong>4.5 mm</strong> do żakardu + druty <strong>3-3.5 mm</strong> do ściągacza (żyłka min. 60 cm do Magic Loop)</li>' +
          '<li>Włóczkę zapewnia sponsor <strong>GABO Wool</strong></li>' +
          '</ul>',
        materials_sun:
          '<ul>' +
          '<li>Druty <strong>4.5 mm</strong> do żakardu + druty <strong>3-3.5 mm</strong> do ściągacza (żyłka min. 60 cm do Magic Loop)</li>' +
          '<li>Włóczkę zapewnia sponsor <strong>Strikke</strong></li>' +
          '</ul>',
        description:
          'Praca na wzorze na komin żakardowy dla początkujących, podobny do Easy Peasy Cowl. ' +
          'Warsztaty są dla osób początkujących we wzorach żakardowych (np. Dla takich, które nigdy jeszcze nie próbowały tej techniki), ale potrafiących robić na drutach.' +
          '<br>Warsztaty rozpocznę ok 30 minutową prezentacją, w trakcie której zdradzę wszystko co wiem na temat przerabiania wzorów żakardowych.' +
          '<br>Na warsztatach pokażę uczestnikom:' +
          '<ul>' +
          '<li>dwa sposoby trzymania dwóch nitek i pracy z nimi</li>' +
          '<li>opcjonalnie jak przerabiać trzema kolorami w jednym okrążeniu</li>' +
          '<li>jak dołączać nowy kolor</li>' +
          '<li>jak i kiedy zawijać nitki przy żakardzie</li>' +
          '<li>opowiem o wyborze kolorów</li>' +
          '<li>opowiem o doborze rozmiaru drutów</li>' +
          '<li>opowiem o elastyczności dzianiny</li>' +
          '<li>przydatne wskazówki do pracy z żakardami</li>' +
          '<li>odpowiem na pytania i wątpliwości uczestników</li></ul>' +
          'Uczestnicy w trakcie warsztatów rozpoczną przerabianie swoich kominów i otrzymają ode mnie wskazówki jak dokończyć je w domu.<br>Uczestniczy powinni mieć opanowane podstawowe umiejętności: nabieranie oczek, przerabianie ściągaczem, dodawanie oczek, praca ściegiem gładkim w okrążeniach.',
        aboutMe:
          'Karolina Adamczyk na drutach robi od dziecka, a od kilku lat naprawdę intensywnie. ' +
          'Jest to jej wielka pasja i uzależnienie do tego stopnia, że robótkę ma praktycznie zawsze przy sobie.  ' +
          'Najbardziej lubi robić wełniane czapki, skarpety i rękawiczki w kolorowe wzory. ' +
          'Jest to dla niej sposób na relaks, odpoczynek, oderwanie od problemów dnia codziennego.'
      },

      // --- IWONA ERIKSSON ---
      iwona: {
        title_socks: 'Zrozumieć skarpetki. Skarpetki od góry dla początkujących.',
        title_heels: 'Różne rodzaje pięt - Niedziela',
        materials_socks:
          '<ul>' +
          '<li>Włóczkę zapewnia sponsor <strong>Biferno</strong></li>' +
          '<li>Druty: 3-3.5 mm (na żyłce lub skarpetkowe)</li>' +
          '<li>Miara krawiecka, markery agrafkowe, nożyczki</li>' +
          '</ul>',
        materials_heels: '<ul>' + '<li>Włóczkę dostarcza sponsor <strong>Brioszka</strong></li>' + '</ul>',
        description_socks:
          'Czy marzysz o własnoręcznie wydzierganych skarpetkach, ale na samą myśl o pięcie robi Ci się słabo? Nie taki diabeł straszny, jak go malują. Na tym warsztacie przekonasz się, że dzierganie skarpetek może być logiczne, przyjemne i naprawdę satysfakcjonujące.<br>Podczas warsztatu będziemy dziergać skarpetki od góry, krok po kroku, na podstawie gotowego wzoru. W trakcie pracy omówimy wszystkie kluczowe elementy, dzięki którym kolejne pary zrobisz już z pełną swobodą.<br>Na warsztacie dowiesz się m.in.:<ul><li>z jakiej włóczki najlepiej dziergać skarpetki,</li><li>czy wybrać druty na żyłce czy 5 drutów skarpetkowych,</li><li>jak dziergać metodą magic loop,</li><li>ile oczek nabrać, by skarpetka dobrze leżała,</li><li>jak formować klasyczną piętę z klapką,</li><li>jak dopasować piętę do wysokiego podbicia,</li><li>jak uformować palce i estetycznie zamknąć oczka.</li></ul>Warsztat idealny dla osób, które chcą zrobić swoje pierwsze skarpetki bez stresu i zrozumieć, jak naprawdę działa ich konstrukcja.<br>Warsztat jest odpowiedni także dla początkujących – potrzebna jest umiejętność robienia prawych i lewych oczek oraz umiejźtność korzystania z drutów na żyłce lub pięciu skarpetkowych.',
        description_heels:
          'Różne rodzaje pięt. Znajdź piętę, którą naprawdę polubisz!<br>Czy wciąż szukasz tej jedynej metody na idealną skarpetę? A może boisz się, że wyrabianie pięty to „wyższa szkoła jazdy”? Czas to zmienić i sprawdzić, która technika stanie się Twoją ulubioną – bez względu na to, czy dziergasz od góry, czy od palców.<br>Nie ma jednej najlepszej pięty – najlepsza jest ta, która dla Ciebie jest najwygodniejsza.<br>Przejdziemy przez różne konstrukcje pięt, by wybrać technikę, z którą polubisz się najbardziej:<ul><li>Pięta klasyczna z klapką: Ta tradycyjna technika jest zawsze niezawodna.</li><li>Pięta rzędymi skróconymi: Może to właśne ta pięta jest dla Ciebie.</li><li>Pięta dorabiana: Odkryjesz sprytny sposób na dodanie pięty na samym końcu.</li><li>Pięta Fleegle: Ciekawa pięta dla odważnych.</li></ul>Dla kogo jest ten warsztat? Dla każdego, kto chce przestać walczyć z piętą, a zacząć czerpać radość z jej robienia.<br>Na warsztacie potrzebna jest umiejętność robienia prawych i lewych oczek oraz posługiwania się w okrążeniach drutami na żyłce lub pięcioma drutami skarpetkowymi.<br>Przyjdź i wybierz metodę, którą naprawdę polubisz!',
        aboutMe:
          'Nazywam się Iwona Eriksson i dziergam na drutach „od zawsze”.<br>' +
          'Od wielu lat mieszkam w Szwecji, chłonę tutejsze tradycje dziewiarstwa, ale jednocześnie pielęgnuję i rozwijam dziewiarstwo polskie.<br>' +
          'Od ponad 10 lat uczę robienia na drutach na YouTube, a także tworzę kursy dziewiarskie na moich własnych stronach www. Piszę dziewiarskie wzory, prowadzę dziewiarski podcast „Zmagania Drutoterapii” oraz tematyczne transmisje na żywo.<br>' +
          'Uczę się nowych technik, konstrukcji, ściegów i kolekcjonuję piękne włóczki.<br>' +
          'Dziewiarstwo jest moją pasją, ale mam także wiele innych zainteresowań jak historia, parapsychologia i fizyka kwantowa. Kocham zwierzęta, mój ogród i naturę.<br>' +
          'Będzie mi bardzo miło podzielić się z wami moją wiedzą.'
      },

      // --- KNITOLOG ---
      knitolog: {
        title_tricks: 'Moje dziewiarskie triki, techniki i inne myki',
        title_jacquard: 'Żakard - Niedziela',
        materials_tricks:
          '<ul>' +
          '<li>Włóczkę zapewnia sponsor - <strong>Włóczykijki</strong></li>' +
          '<li>Druty: 4.0 mm z żyłką do pracy w okrążeniach</li>' +
          '<li>Dodatkowe druty na odłożenie oczek (dowolnej długości)</li>' +
          '</ul>',
        materials_jacquard:
          '<ul>' +
          '<li>Włóczkę zapewnia sponsor - <strong>Włóczykijki</strong></li>' +
          '<li>Druty: 4.0 mm na żyłce lub skarpetkowe</li>' +
          '<li>Kilka sztuk markerów</li>' +
          '</ul>',
        description_tricks:
          'Podczas warsztatu przedstawię moje sposoby aby dzianina była estetyczna, pięknie wykończona i wyglądała "jak ze sklepu". Pokażę szereg technik i trików, które zgromadziłam podczas ośmiu lat projektowania swetrów. .',
        description_jacquard:
          'Warsztat przeznaczony jest zarówno dla osób początkujących , jak i trochę zaawansowanych. Podczas warsztatów omówię podstawy żakardu. Jak dobierać włóczkę, druty i jak komponować kolory w żakardzie, jak trzymać nitki, aby robótka wyglądała estetycznie. Omówione zostaną zagadnienia koloru dominującego. Będziemy pracować na specjalnie zaprojektowanym wzorze na mitenki. Dla osób początkujących przygotowałam łatwiejszy projekt. Dla osób które już pracowały z żakardem, będzie przygotowany wzór z metodą Ladderback Jacquard.',
        aboutMe:
          'Dorota Morawiak-Lichota (Knitolog), od 8 lat projektuje i publikuje na Ravelry wzory dziewiarskie. W swojej ofercie ma 90 projektów, które cieszą się dużym powodzeniem i sprzedawane są na całym świecie. Ponadto, od ponad 3 lat edukatorka dziergania, która prowadzi warsztaty dziewiarskie prawie na wszystkich targach włóczkowych.'
      },

      // --- EDKNITTED ---
      edknitted: {
        title: 'Wzory 101',
        description:
          'Czy zdarza Ci się patrzeć na opis wzoru i zastanawiać:<br>„Dlaczego te oczka się nie zgadzają?”<br>„Co autorka miała na myśli…?”<br>„Jak odczytać ten schemat i co mam zrobić w tym miejscu?”<br><br>Warsztaty „Wzory 101 – Jak czytać i rozumieć wzory na druty” stworzyłam z myślą o dziewiarkach i dziewiarzach, którzy potrafią robić na drutach, ale zmagają się z interpretacją wzorów.<br>Podczas warsztatów nauczysz się:<ul><li>o podstawowych rodzajach wzorów i jak je interpretować,</li><li>jak czytać schematy i przekładać je „na druty”,</li><li>rozumieć skróty i oznaczenia używane w polskich i zagranicznych wzorach,</li><li>rozróżniać drobne niuanse języka dziewiarskiego.</li></ul>Po warsztatach przestaniesz się obawiać (zagranicznych) wzorów i z większą pewnością sięgniesz po trudniejsze projekty.<br>To Twoja dziewiarska mapa świata – od „k2tog” po „ssk”, od „rząd parzysty” po „powtórz *-*”.',
        materials:
          'Przygotuj fragment wzoru, który sprawił Ci trudność – przeanalizujemy go wspólnie podczas warsztatów :)<br>' +
          'Dodatkowo, zabierz ze sobą coś do pisania i dobry humor!',
        aboutMe:
          'Zawodowo: tłumacz, tech edytor wzorów na druty, wielozadaniowiec i świetny organizator.<br>' +
          'Prywatnie: mama dwójki Maluchów, kochająca żona i zapalona dziewiarka. Dzierganie otworzyło jej drzwi do nowego świata, w którym realizuje swoje pasje i pomaga projektantkom oraz dziewiarkom. '
      },

      // --- NOWE HAFTY ---
      nowehafty: {
        title: 'Haftujemy kwiaty na wiosnę!',
        materials: 'Wszystkie materiały i akcesoria w cenie warsztatu.',
        description:
          'Zapraszamy na warsztaty haftowania, podczas których każda uczestniczka stworzy swój własny mini tamborek z kwiatowym motywem. Nauczymy się podstaw haftu ręcznego, spędzimy czas kreatywnie i w miłej atmosferze.\n' +
          'Nie potrzebujesz doświadczenia, a wszystkie materiały i akcesoria będą czekać na miejscu.<br>' +
          'Przyjdź, wyhaftuj wiosnę i zabierz ją ze sobą do domu!!',
        aboutMe:
          'Katarzyna Kępka — twórczyni projektu NoweHafty. Zajmuje się haftem ręcznym, łącząc tradycyjne techniki z nowoczesnym podejściem do wzoru i koloru. Prowadzi warsztaty haftowania, podczas których pokazuje, że haft to przyjemność, relaks i przestrzeń na własną kreatywność — nawet bez wcześniejszego doświadczenia.'
      },

      // --- SKEIN ---
      skein: {
        title_sat: 'Punch Needle - Sobota',
        title_sun: 'Punch Needle - Niedziela',
        materials:
          'Materiały zapewnia prowadzący:\n' +
          '<ul>' +
          '<li>torba, igła, tamborek, materiał, włóczki, wzory, znikopis</li>' +
          '</ul>',
        description:
          'Dlaczego punch needle? Bo prócz niskiego progu wejścia (czytaj: łatwo się tego nauczyć), daje wiele możliwości modyfikacji, błędy można łatwo usunąć, a efekty pracy są szybkie i robią piorunujące wrażenie. Warsztaty obejmują  naukę podstaw techniki haftu magiczna igłą. Naukę doboru igły do materiału, przewlekania włóczki przez igłę oraz przenoszenia wzoru na materiał.<br>' +
          'Każdy z uczestników otrzyma swoją torbę, na której będzie wykonywał haft punch needle :)',
        aboutMe:
          'Wolę nazywać swoją pracę rzemieślniczą, bo do artysty nie dorosłam.<br>' +
          'Na metodę haftu techniką magiczną igłą trafiłam przypadkiem, szukając techniki do pracy nad motoryką małą dla dzieci. Z wykształcenia jestem diagnostą laboratoryjnym, na co dzień oceniającym cytologię szyjki macicy, z pasji szeroko pojętym TWÓRCĄ.<br>' +
          '<br>' +
          'Sam proces cieszy mnie najbardziej, a jeśli efekt jest zadowalający, brnę dalej i dalej i dalej… aż do wyczerpania tematu.<br>' +
          '<br>' +
          'Dlaczego punch needle? Oprócz niskiego progu wejścia (czytaj: łatwo się tego nauczyć), daje wiele możliwości modyfikacji, błędy można łatwo usunąć, a efekty pracy są szybkie i robią piorunujące wrażenie.<br>' +
          '<br>' +
          'Miłość do wełnianych tkanin i materiałów wybuchła kilka lat wcześniej, podczas wielopieluchowania dzieci, przekształciła się w codzienność przez noszone ubrania i pozwoliła zakiełkować na nowo podczas tworzenia obrazów i przedmiotów codziennego użytku. Wełna ma nie tylko wspaniałe właściwości, ale pozwala poznać się wielowymiarowo: fakturą, kolorem i zapachem, co sprawia, że samodzielnie wykonana praca daje dużo satysfakcji.'
      },

      // --- SPLOTKA ---
      splotka: {
        title: 'Tkana makatka ze splotką',
        materials: 'Materiały zapewnia prowadząca.',
        description:
          'Warsztaty tkania od podstaw, na których wykonacie swoją pierwszą dekorację ścienną o wymiarach ok. 18 × 30 cm. Podczas kameralnego spotkania poznacie tajniki tradycyjnego rzemiosła od mistrzyni tkactwa - Splotki.  Nie jest wymagane wcześniejsze doświadczenie. <br>Zajęcia odbywają się w duchu ZERO WASTE – nic się nie marnuje. Wykorzystywać będziemy między innymi sznurki, włóczki ale i ręcznie przędzoną wełnę, len, konopie i polską przędzę spod Zakopca. Wszystkie niezbędne rzeczy dostępne na miejscu, wystarczy przynieść ze sobą odrobinę uśmiechu. Po zakończonych warsztatach istnieje możliwość zakupu narzędzi w promocyjnej cenie. <br><br>Program warsztatów obejmuje:<ul><li>naukę tkania na krośnie harfowym,</li><li>poznanie co najmniej 4 podstawowych splotów,</li><li>dobór materiałów i kolorów,</li><li>utrzymywanie napięcia wątku i osnowy,</li><li>wyrównywanie krawędzi i dodawanie frędzli,</li><li>wykończenie makatki,</li><li>recykling materiałów („zrzutów”).</li></ul>',
        aboutMe:
          'Zajęcia prowadzi Monika Splotka – artystka sztuki włókna i rzemieślniczka. Tka od 2004 roku, a od 8 lat organizuje kreatywne warsztaty w Polsce i za granicą. Specjalizuje się w kilimach - tradycyjnym rzemiośle we współczesnym designie. Jej życiowym mottem jest "Zrelaksuj się splotem, a obowiązki? Może potem".'
      },

      // --- SIS HOMEMADE ---
      sishomemade: {
        title: 'AMIGURUMI – Sekretny Projekt Yarnmarku z SisHomemade',
        materials: '<ul>' + '<li>Zestaw wraz z wzorem i akcesoriami otrzymacie na miejscu.</li>' + '</ul>',
        description:
          'Zapraszamy na warsztaty amigurumi, podczas których wspólnie wykonamy Yarnmarkowe amigurumi na podstawie wzoru zaprojektowanego przez nas, specjalnie na III edycję targów Yarnmark. <br>' +
          'Warsztaty dedykowane są dla osób, które znają podstawy, takie jak zrobienie oczek i półsłupków. Razem z nami nauczycie się, między innymi, jak zrobić niewidzialne zmniejszenie/zmianę kolorów, początkowy łańcuszek, na którym od razu zrobione są półsłupki oraz jak sprawić, żeby Wasze maskotki były jeszcze piękniejsze. ;)<br>' +
          'Zapewniamy (wszystkie) potrzebne materiały - nie musicie zabierać ze sobą niczego, poza chęcią do nauki i dobrej zabawy. :)' +
          'Będzie nam bardzo miło się z Wami spotkać!',
        aboutMe:
          'Sishomemade czyli po prostu dwie siostry - Aśka i Anka. Miłość do rękodzieła najwyraźniej wyssałyśmy z mlekiem matki, ale dotarło to do nas dopiero po 25 latach. Od tego czasu tworzymy wzory, dzięki którym każdy może wyczarować coś wyjątkowego własnymi rękami. I zakochać się w szydełkowaniu tak jak my.'
      },

      // --- INKA ---
      inka: {
        title: 'Szydełko dla leworęcznych',
        materials: 'Materiały - włóczkę i szydełko - dostarcza sponsor warsztatów <strong>Włóczykijki</strong></ul>',
        description:
          'Zajęcia dla osób leworęcznych bez doświadczenia w robieniu na szydełku. Nauczysz się jak zrobić magiczne kółko oraz podstawowe sploty, dzięki którym będziesz w stanie zacząć swoją szydełkową przygodę. Z zajęć wyjdziesz ze swoją pierwszą, własnoręcznie wykonaną podkładką pod kubek!',
        aboutMe:
          'Jestem Inka, na szydełku robię od 6 lat, a leworęczna jestem od 25 :) Sztuki szydełka uczyłam się od mojej praworęcznej mamy oraz z instruktaży na internecie, które zawsze były robione przez osoby praworęczne. Wymagało to niezłej gimnastyki mentalnej, dlatego chcę się podzielić moim doświadczeniem z innymi leworęcznymi osobami.\n' +
          '<br>' +
          'Gdy nie szydełkuję ani nie robię na drutach, spędzam czas na ściance wspinaczkowej albo spacerując po naszym pięknym Krakowie. '
      },

      // --- DRUTUTUTU ---
      drutututu: {
        title: 'Podstawy robienia na drutach',
        materials: '<ul><li>Druty 6 mm (drewno/bambus)</li><li>Sponsor zostanie potwierdzony wkrótce</li></ul>',
        description:
          'Zajęcia dla osób, które chciałyby nauczyć się robić na drutach od podstaw. ' +
          'Podczas warsztatów nauczysz się jak nabrać włóczkę na druty, jak przerabiać oczka prawe, lewe, brzegowe, jak pracować w rzędach i o co chodzi z prawą i lewą stroną dzianiny ' +
          'oraz jak zakończyć robótkę. Wszystkie poznane umiejętności przećwiczymy wspólnie. ' +
          'Dzięki tej wiedzy będziesz w stanie wydziergać szalik, prostą opaskę czy nawet koc.' +
          'Opowiem też o różnych rodzajach drutów oraz włóczek, pokażę przydatne akcesoria dziewiarskie.',
        aboutMe:
          'Jestem Magda i ponad 10 lat temu pierwszy raz nabrałam oczka na druty. Tamtej robótki nigdy nie skończyłam, ale dwa lata później złapałam bakcyla. Od 2016 roku dzierganie jest częścią mojego życia, z każdym rokiem coraz bardziej istotną.' +
          '<br><br>' +
          'W internecie znajdziesz mnie jako <strong>@drutu.tutu</strong>, opowiadam tam o mojej pasji i chętnie dzielę się wiedzą. Współpracuję ze Slow Fashion Cafe, gdzie prowadzę warsztaty dziewiarskie dla początkujących.' +
          '<br><br>' +
          'Oprócz robienia na drutach kocham Włochy i język włoski, spanko, Nutellę i mojego kota Motka. ' +
          '<br>'
      }
    },

    statutesPage: {
      kicker: 'Practical information',
      badge: 'Read before attending',
      heading: 'Krakoski Yarnmark regulations'
    },
    vendorsStatue: {
      kicker: 'For vendors',
      badge: 'Read before sending the form',
      title: 'Terms and Conditions for the sale of vendor stands 2027',
      subtitle: 'Terms and Conditions for the sale of vendor stands 2027',
      intro:
        'These Terms and Conditions clearly set out the principles the Organizers of Krakoski Yarnmark will follow when selecting vendors. In the event of a breach of the provisions below, the Organizers reserve the right to refuse participation in future editions of Krakoski Yarnmark. Out of respect for both Vendors and Visitors, we want Krakoski Yarnmark to be a diverse event with a primary focus on knitting. When selecting vendors, we therefore consider both the balance of product categories represented at the event and the quality of the products on offer.',
      explanationIntro: 'In these Terms and Conditions, the following definitions apply:',
      explanation1: '<strong>Fair</strong> - shall mean Krakoski Yarnmark 2027, to be held on 17 April 2027',
      explanation2:
        '<strong>Vendor</strong> - shall mean an entrepreneur selected by the Organizers of Krakoski Yarnmark, who has been allocated a stand as indicated in the application form.',
      explanation3:
        '<strong>Potential Vendor</strong> - shall mean an entrepreneur who has completed the application form and is applying for a stand at Krakoski Yarnmark, seeking the opportunity to offer their products and/or goods for sale, and who, following the announcement of the list of confirmed vendors, is placed on the waiting list.',
      explanation4:
        '<strong>Application Form</strong> - the form available at the <0>application form page</0> which is the basis for being considered as a <strong>Potential Vendor</strong>.',
      condition1:
        'The basis for applying for a stand at the Krakoski Yarnmark is the completion of the application form.',
      condition2:
        'Completing the application form does NOT entail an obligation of immediate payment, does NOT guarantee a place at the Fair, and does NOT constitute the conclusion of an agreement between the Organizer and the Vendor.',
      condition3:
        'The order in which applications are submitted shall not be taken into consideration when selecting Vendors.',
      condition4: 'A <strong>Potential Vendor</strong>:',
      subcondition4a: 'may not purchase a Mini stand in addition to a Premium stand;',
      subcondition4b: 'may not purchase more than one Mini stand;',
      subcondition4c: 'may not purchase more than two Standard stands.',
      condition5:
        'Premium and Standard stands may be shared by more than one <strong>Vendor</strong>. Vendors are responsible for arranging stand sharing between themselves and must notify the Organizers by 31 January 2027.',
      condition6:
        'The deadline for submitting applications is <strong>3 November 2026</strong> at <strong>23:59</strong>.',
      condition7:
        'The Organizers reserve the right to select <strong>Vendors</strong>. Notification of selection will be sent on <strong>10 November 2026</strong>. Remaining <strong>Potential Vendors</strong> will receive an email informing them of their placement on the waiting list.',
      condition8:
        'Selected <strong>Vendors</strong> will receive an invoice together with their selection notification. Payment must reach the bank account specified on the invoice by <strong>17 November 2026</strong>. If payment is not received by this deadline, the stand will be offered to the next <strong>Potential Vendor</strong> on the waiting list.',
      condition9: 'In the event of withdrawal from participation in the Krakoski Yarnmark:',
      subcondition9a: 'At least 60 days before the Fair, the Organizers shall refund 100% of the stand fee.',
      subcondition9b: 'At least 30 days before the Fair, the Organizers shall refund 50% of the stand fee.',
      subcondition9c:
        'Less than 30 days before the Fair, the Organizers shall not refund the stand fee to the <strong>Vendor</strong>.',
      vendorRulesTitle: 'RULES for Vendors',
      vendorObligations: 'The Vendor is obliged to:',
      vendorObligation1: 'inform the Organizers of any obstacles to arriving at or attending the Fair;',
      vendorObligation2:
        'publish at least one post on their business social media accounts using the promotional materials provided by the Organizers and tagging the Fair, no later than two weeks before the Fair; these materials will be sent in the second half of March 2027;',
      vendorObligation3:
        'keep all equipment, goods and advertising materials within the boundaries of their allocated stand;',
      vendorObligation4:
        'set up the stand, including laying out the goods and clearing materials from the walkways, by 9:45 on the day of the Fair;',
      vendorObligation5: 'take proper care of the equipment provided by the Organizers.',
      vendorDataConsent:
        'The Vendor consents to the processing of their personal and business data for the purpose of promoting the Fair.',
      vendorSubletting:
        'The Vendor may not sublet the stand or make it available free of charge to third parties without the prior consent of the Organizers. Such a request must be sent at least 15 working days before the Fair.',
      assistanceDogs:
        "The Organizers do not allow dogs on the premises of the Yarnmark, with the exception of assistance dogs and guide dogs. The dog's handler should carry the appropriate documents confirming the animal's status, as well as any other documents required by law."
    },
    editorPage: {
      kicker: 'Admin',
      title: 'Editor',
      hallSize: 'Hall size: {{width}}m × {{height}}m ({{cols}} × {{rows}} squares)',
      gridFooter: '{{width}}m width, {{height}}m height',
      generateJson: 'Generate JSON',
      clearAll: 'Clear All',
      removeStand: 'Remove stand',
      removeStandConfirm: 'Remove stand {{index}}? This cannot be undone.',
      clearAllConfirm: 'Remove all stands? This cannot be undone.',
      hallPresets: {
        hall2026: {
          load: 'Load 2026 map',
          confirm: 'Replace the current stands with the 2026 map? This cannot be undone.'
        },
        proposal2027: {
          load: 'Load 2027 proposal',
          confirm: 'Replace the current stands with the 2027 proposal? This cannot be undone.'
        }
      },
      standInfo: {
        title: 'Stand Info',
        noSelection: 'No stand selected',
        height: 'Height: {{value}} m',
        width: 'Width: {{value}} m',
        size: 'Size: {{value}} m²'
      },
      standForm: {
        indexLabel: 'Stand Index:',
        vendorLabel: 'Vendor:',
        descriptionLabel: 'Description:',
        typeLabel: 'Type:',
        horizontalLabel: 'Horizontal:',
        widthLabel: 'Width:',
        heightLabel: 'Height:',
        colorLabel: 'Color:',
        selectColor: 'Select color',
        saveChanges: 'Save changes',
        cancel: 'Cancel',
        addStand: 'Add Stand',
        types: {
          premium: 'premium',
          mini: 'mini',
          standard: 'standard',
          c: 'C',
          other: 'other'
        }
      },
      layoutSummary: {
        title: 'Layout summary',
        columns: {
          type: 'Type',
          count: 'Stands',
          countDifference: 'vs 2026',
          area: 'm²',
          areaDifference: 'm² vs 2026'
        },
        total: 'Total sellable',
        hallUsage: 'Hall usage: {{percent}}% of {{hallArea}} m² (2026: {{baselinePercent}}% of {{baselineHallArea}} m²)'
      },
      finance: {
        title: 'Financial summary',
        columns: {
          type: 'Type',
          price: '2027 price (PLN)',
          count: 'Stands',
          revenue: 'Revenue',
          revenueDifference: 'vs 2026'
        },
        priceLabel: '2027 price of a {{type}} stand',
        total: 'Total',
        baseline: '2026 revenue: {{revenue}} (2026 prices: premium {{premium}}, standard {{standard}}, mini {{mini}}).',
        missingPrice: 'No price for: {{types}}. These stands are not included in the 2027 revenue.'
      },
      sectionGaps: {
        toggle: 'Show distances between sections',
        distance: '{{value}} m'
      },
      collisions: {
        none: 'No overlapping stands',
        count: 'Overlapping stands: {{count}}',
        pair: '{{first}} × {{second}}',
        showPair: 'Show stand {{first}} overlapping {{second}}'
      },
      standList: {
        remove: 'Remove',
        searchLabel: 'Search stands',
        searchPlaceholder: 'Search by index or vendor',
        groupHeading: '{{type}} ({{count}})',
        area: '{{value}} m²',
        noVendor: 'no vendor',
        noResults: 'No stands match the search.',
        noStands: 'No stands on the plan.'
      }
    },
    adminNewsletterPage: {
      kicker: 'Admin panel',
      title: 'Mailing list',
      loading: 'Loading addresses...',
      empty: 'No addresses yet.',
      error: 'The addresses could not be loaded. Please try again.',
      subscribersCount: '{{count}} addresses',
      addedToExcel: 'Added to Excel?',
      excelStatus: {
        no: 'NO',
        yes: 'YES'
      }
    },
    adminUsersPage: {
      kicker: 'Admin panel',
      title: 'Panel users',
      loading: 'Loading users...',
      empty: 'No users yet.',
      noAccess: 'You do not have permission to manage users.',
      usersCount: '{{count}} users',
      fields: {
        status: 'Status',
        googleId: 'Google ID',
        currentPermissions: 'Current permissions',
        grantedPermissions: 'Permissions to grant'
      },
      statuses: {
        pending: 'pending',
        approved: 'approved',
        revoked: 'revoked'
      },
      permissions: {
        'approve-admins': 'Manage users',
        'manage-submissions': 'Manage applications',
        'view-submissions': 'View applications'
      },
      actions: {
        approve: 'Approve',
        revoke: 'Revoke access'
      },
      values: {
        noPermissions: 'None'
      }
    },
    adminLogin: {
      kicker: 'Admin',
      title: 'Admin panel',
      states: {
        initializing: 'Checking sign-in…',
        signedOut: 'Sign in with your Google account to open the panel.',
        verifying: 'Verifying account…',
        pendingApproval: 'Your account is pending approval. Please contact the administrator.',
        error: 'Could not sign in. Please try again later.'
      },
      logout: 'Log out'
    },
    adminSettingsPage: {
      kicker: 'Admin panel',
      title: 'Settings',
      newVendorSound: 'Notify me with a sound about a new vendor',
      soundVariant: {
        label: 'Notification sound',
        play: 'Play',
        playLabel: 'Play: {{name}}',
        variants: {
          chime: 'Chime',
          melody: 'Melody',
          beeps: 'Beeps'
        }
      }
    },
    adminLayout: {
      kicker: 'Admin',
      navigationLabel: 'Admin navigation',
      links: {
        applications: 'Vendor applications',
        workshopsApplications: 'Workshop applications',
        newsletter: 'Mailing list',
        users: 'Users',
        editor: 'Editor',
        vendorForm: 'Vendor form',
        workshopForm: 'Workshop form',
        settings: 'Settings'
      }
    }
  }
};
