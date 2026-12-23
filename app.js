(() => {
  'use strict';

  const I18N = {
    ar: {
      pageTitle: 'JH Construction — Jaber Hassan Constructions & Sons | صيدا، لبنان',
      brand: { tagline: 'البناء · التعهدات · التجارة' },
      nav: {
        services: 'القطاعات',
        projects: 'المشاريع',
        process: 'طريقة العمل',
        quality: 'الجودة والسلامة',
        contact: 'تواصل معنا'
      },
      actions: {
        quote: 'اطلب استشارة',
        install: 'تثبيت التطبيق'
      },
      hero: {
        eyebrow: 'البناء · التعهدات · تجارة المواد',
        title: 'نبني بدقّة هندسية تدوم وتفوق التوقّعات',
        subtitle:
          'شركة JH Construction تتولى تنفيذ المشاريع السكنية والتجارية والتعهدات المتكاملة، مدعومةً بسلسلة توريد وتجارة مواد بناء مطابقة لأعلى المواصفات الفنية.',
        ctaPrimary: 'استكشف أعمالنا',
        ctaSecondary: 'تعرّف على طريقة العمل'
      },
      metrics: {
        sectors: 'قطاعات متكاملة',
        stages: 'مراحل ضبط جودة',
        supervision: 'إشراف هندسي مباشر',
        materials: 'معايير توريد المواد'
      },
      services: {
        eyebrow: 'قطاعات العمل',
        title: 'ثلاث ركائز مترابطة تضمن جودة التنفيذ من الأساس حتى التسليم',
        lead:
          'الجمع بين التنفيذ الإنشائي، إدارة التعهدات، وتجارة مواد البناء يمنح عملاءنا سيطرة كاملة على الجودة، الجدول الزمني، والتكلفة.',
        items: {
          construction: {
            title: 'البناء والتطوير',
            desc: 'تنفيذ المباني السكنية، الفلل الخاصة، والمجمّعات التجارية وفق مخططات إنشائية دقيقة وتفاصيل معمارية متقنة.',
            p1: 'الهياكل الخرسانية والباطون المكشوف',
            p2: 'أعمال الإكساء والتشطيبات الفاخرة',
            p3: 'التجديد وإعادة التأهيل الإنشائي'
          },
          contracting: {
            title: 'التعهدات العامة',
            desc: 'إدارة شاملة للمشروع بنظام تسليم المفتاح، مع تنسيق الفرق الفنية والمقاولين الفرعيين وتقارير تقدم دورية.',
            p1: 'إدارة الموقع والجدول الزمني',
            p2: 'تنسيق الأعمال الكهروميكانيكية (MEP)',
            p3: 'الالتزام التام بالميزانية والعقود'
          },
          trading: {
            title: 'تجارة مواد البناء',
            desc: 'توريد مباشر لمواد إنشائية ومعمارية منتقاة بعناية لتلبية احتياجات مشاريعنا ومشاريع العملاء والمقاولين.',
            p1: 'الحديد والخرسانة والمواد الإنشائية',
            p2: 'الأحجار الطبيعية، الرخام، والواجهات',
            p3: 'مستلزمات التشطيب والعزل المعتمدة'
          }
        }
      },
      projects: {
        eyebrow: 'معرض الأعمال',
        title: 'مشاريع نماذج تُبرز مستوى التنفيذ',
        sampleNote:
          '* نماذج توضيحية قابلة للاستبدال بصور ومعلومات مشاريعكم الفعلية فور تزويدنا بها.',
        viewDetails: 'عرض التفاصيل ومنهجية التنفيذ ←',
        modalScope: 'نطاق العمل',
        modalQuality: 'إجراءات الجودة المطبّقة',
        filters: {
          all: 'الكل',
          residential: 'سكني',
          commercial: 'تجاري',
          contracting: 'تعهدات',
          trading: 'توريد وتجارة'
        }
      },
      process: {
        eyebrow: 'طريقة العمل',
        title: 'منهجية واضحة من الدراسة الأولية حتى تسليم المشروع',
        lead:
          'اضغط على أي مرحلة للاطلاع على تفاصيل التنفيذ والمخرجات الهندسية ونقاط الفحص المعتمدة.',
        deliverablesTitle: 'مخرجات المرحلة',
        checksTitle: 'نقاط ضبط الجودة'
      },
      quality: {
        eyebrow: 'الجودة والسلامة',
        title: 'الجودة ليست مرحلة نهائية، بل نظام يُطبَّق يومياً داخل الموقع',
        lead:
          'نعتمد إجراءات فحص وتوثيق واضحة لكل بند إنشائي ولكل شحنة مواد تدخل المشروع لضمان السلامة والاستدامة على المدى الطويل.',
        caption: 'إشراف هندسي ومراجعة مخططات يومية في موقع التنفيذ',
        items: {
          testing: {
            title: 'فحوصات مخبرية وإنشائية',
            desc: 'اختبارات مقاومة الباطون، فحص عينات الحديد، والتدقيق في سماكة العزل قبل الانتقال لأي مرحلة جديدة.'
          },
          traceability: {
            title: 'مطابقة المواد والمصادر',
            desc: 'اعتماد عينات ومواصفات مكتوبة لكل مادة موردة عبر قسم التجارة مع شهادات مطابقة من الموردين المعتمدين.'
          },
          safety: {
            title: 'تنظيم الموقع والسلامة المهنية',
            desc: 'التزام كامل بمعدات الوقاية، تنظيم مسارات العمل، وتفتيش دوري لمنع الحوادث والحفاظ على كفاءة الفرق.'
          },
          reporting: {
            title: 'تقارير شفافية دورية للعميل',
            desc: 'توثيق بالصور ونِسَب الإنجاز ومقارنة التنفيذ الفعلي بالجدول الزمني المتفق عليه.'
          }
        }
      },
      trading: {
        eyebrow: 'قسم التجارة والتوريد',
        title: 'اختيار المواد الصحيحة هو الأساس الأول لمتانة أي مشروع',
        lead:
          'نوفر عبر شبكة موردين موثوقة مجموعة منتقاة من مواد البناء والتشطيبات المعمارية، مع ضبط الجودة عند الاستلام وتوقيت تسليم متناغم مع برنامج العمل في الموقع.',
        cta: 'اطلب عرض أسعار مواد',
        specs: {
          s1: { label: 'الإنشاءات', val: 'حديد تسليح، باطون، قوالب ومثبتات' },
          s2: { label: 'الواجهات', val: 'حجر طبيعي، ترافرتين، ألمنيوم وزجاج' },
          s3: { label: 'التشطيبات', val: 'رخام، سيراميك، دهانات وعوازل معتمدة' },
          s4: { label: 'التسليم', val: 'توريد مباشر ومجدول إلى موقع المشروع' }
        }
      },
      contact: {
        eyebrow: 'تواصل معنا',
        title: 'لنتحدّث عن مشروعك القادم',
        lead:
          'سواء كنت تخطط لمشروع بناء جديد، تعهد متكامل، أو توريد مواد بناء، فريق JH Construction جاهز للاستماع وتقديم دراسة أولية واضحة.',
        phoneLabel: 'الهاتف / واتساب',
        emailLabel: 'البريد الإلكتروني',
        locationLabel: 'المقر الرئيسي',
        locationVal: 'صيدا، لبنان',
        hoursLabel: 'أوقات العمل',
        hoursVal: 'الإثنين – السبت | 08:00 – 17:00',
        waButton: 'تواصل مباشرة عبر واتساب',
        callButton: 'اتصال هاتفي'
      },
      form: {
        title: 'نموذج طلب استشارة أو عرض سعر',
        name: 'الاسم الكامل',
        namePh: 'مثال: أحمد خوري',
        phone: 'رقم الهاتف',
        phonePh: '+961 ...',
        email: 'البريد الإلكتروني (اختياري)',
        emailPh: 'name@company.com',
        service: 'نوع الخدمة المطلوبة',
        optConstruction: 'البناء والتطوير',
        optContracting: 'التعهدات العامة',
        optTrading: 'تجارة وتوريد مواد البناء',
        optConsult: 'استشارة هندسية أولية',
        message: 'تفاصيل المشروع',
        messagePh: 'اذكر نبذة مختصرة عن المشروع، الموقع، أو المواد المطلوبة...',
        submit: 'إرسال الطلب عبر واتساب',
        errorRequired: 'يرجى تعبئة الاسم الكامل، رقم الهاتف، وتفاصيل المشروع.',
        successMsg:
          'تم تجهيز طلبك وفتح واتساب لإرساله مباشرة إلى JH Construction (+961 3 104 044).'
      },
      footer: {
        sub: 'البناء والتعهدات وتجارة مواد البناء — صيدا، لبنان',
        copy: '© 2026 JH Construction — Jaber Hassan Constructions & Sons. جميع الحقوق محفوظة.'
      }
    },

    en: {
      pageTitle: 'JH Construction — Jaber Hassan Constructions & Sons | Saida, Lebanon',
      brand: { tagline: 'Construction · Contracting · Trading' },
      nav: {
        services: 'Sectors',
        projects: 'Projects',
        process: 'Methodology',
        quality: 'Quality & Safety',
        contact: 'Contact'
      },
      actions: {
        quote: 'Request Consultation',
        install: 'Install App'
      },
      hero: {
        eyebrow: 'Construction · Contracting · Materials Trading',
        title: 'Built with engineering precision that lasts',
        subtitle:
          'JH Construction delivers residential developments, commercial builds, and turnkey contracting, backed by direct trading of specification-grade building materials.',
        ctaPrimary: 'Explore Projects',
        ctaSecondary: 'See Our Methodology'
      },
      metrics: {
        sectors: 'Integrated Sectors',
        stages: 'Quality Gate Stages',
        supervision: 'Direct Engineering Oversight',
        materials: 'Material Supply Standards'
      },
      services: {
        eyebrow: 'Core Sectors',
        title: 'Three connected pillars ensuring quality from foundation to handover',
        lead:
          'Uniting structural construction, general contracting, and materials trading gives every client clear control over quality, schedule, and cost.',
        items: {
          construction: {
            title: 'Construction & Development',
            desc: 'Execution of residential buildings, private villas, and commercial hubs guided by precise structural plans and refined architectural detailing.',
            p1: 'Reinforced & fair-faced concrete structures',
            p2: 'High-end cladding and interior finishing',
            p3: 'Structural renovation and rehabilitation'
          },
          contracting: {
            title: 'General Contracting',
            desc: 'End-to-end turnkey project management uniting technical crews, specialized subcontractors, and transparent progress reporting.',
            p1: 'Site management & schedule control',
            p2: 'Full MEP systems coordination',
            p3: 'Strict contract & budget discipline'
          },
          trading: {
            title: 'Building Materials Trading',
            desc: 'Direct sourcing and supply of curated structural and architectural materials supporting both our builds and external contractors.',
            p1: 'Structural steel, concrete & core supplies',
            p2: 'Natural stone, marble & facade systems',
            p3: 'Certified waterproofing & finishing materials'
          }
        }
      },
      projects: {
        eyebrow: 'Portfolio',
        title: 'Representative projects showcasing execution standards',
        sampleNote:
          '* Sample showcases ready to be replaced with your real project photos and specifications.',
        viewDetails: 'View scope & quality method →',
        modalScope: 'Scope of Work',
        modalQuality: 'Applied Quality Controls',
        filters: {
          all: 'All',
          residential: 'Residential',
          commercial: 'Commercial',
          contracting: 'Contracting',
          trading: 'Trading & Supply'
        }
      },
      process: {
        eyebrow: 'Our Methodology',
        title: 'A disciplined five-stage workflow from feasibility to handover',
        lead:
          'Select any stage to review key engineering deliverables and the quality checkpoints required before advancing.',
        deliverablesTitle: 'Stage Deliverables',
        checksTitle: 'Quality Checkpoints'
      },
      quality: {
        eyebrow: 'Quality & Safety',
        title: 'Quality is not a final check — it is a daily site system',
        lead:
          'Every structural pour, reinforcement layout, and material delivery undergoes documented verification to guarantee long-term safety and durability.',
        caption: 'Daily engineering supervision and drawing verification on site',
        items: {
          testing: {
            title: 'Structural & Lab Testing',
            desc: 'Concrete strength tests, rebar inspection, and waterproofing checks completed before any next phase begins.'
          },
          traceability: {
            title: 'Material Traceability',
            desc: 'Approved written specifications and sample sign-offs for materials delivered through our trading division.'
          },
          safety: {
            title: 'Site Order & Safety',
            desc: 'Strict PPE compliance, organized staging zones, and routine safety audits protecting crews and timelines.'
          },
          reporting: {
            title: 'Transparent Client Reporting',
            desc: 'Documented photo updates, completion ratios, and live comparison against the agreed project schedule.'
          }
        }
      },
      trading: {
        eyebrow: 'Trading & Supply',
        title: 'Selecting the right materials is the first pillar of lasting work',
        lead:
          'Through trusted supplier networks, we supply vetted structural and architectural finishes with receiving inspections timed to your site schedule.',
        cta: 'Request Materials Quote',
        specs: {
          s1: { label: 'Structural', val: 'Rebar, ready-mix concrete, formwork & anchors' },
          s2: { label: 'Facades', val: 'Natural stone, travertine, aluminum & glazing' },
          s3: { label: 'Finishes', val: 'Marble, porcelain, coatings & certified membranes' },
          s4: { label: 'Logistics', val: 'Direct scheduled delivery to project sites' }
        }
      },
      contact: {
        eyebrow: 'Contact Us',
        title: 'Let’s discuss your next project',
        lead:
          'Whether planning a new build, turnkey contracting package, or material supply, the JH Construction team is ready to review your requirements.',
        phoneLabel: 'Phone / WhatsApp',
        emailLabel: 'Email',
        locationLabel: 'Head Office',
        locationVal: 'Saida, Lebanon',
        hoursLabel: 'Working Hours',
        hoursVal: 'Mon – Sat | 08:00 – 17:00',
        waButton: 'Message on WhatsApp',
        callButton: 'Call Now'
      },
      form: {
        title: 'Request a Consultation or Quote',
        name: 'Full Name',
        namePh: 'e.g., Karim Haddad',
        phone: 'Phone Number',
        phonePh: '+961 ...',
        email: 'Email (Optional)',
        emailPh: 'name@company.com',
        service: 'Service Required',
        optConstruction: 'Construction & Development',
        optContracting: 'General Contracting',
        optTrading: 'Building Materials Trading',
        optConsult: 'Engineering Consultation',
        message: 'Project Details',
        messagePh: 'Briefly describe the project scope, location, or materials needed...',
        submit: 'Send Inquiry via WhatsApp',
        errorRequired: 'Please complete your name, phone number, and project details.',
        successMsg:
          'Your inquiry is ready and WhatsApp has opened to send it directly to JH Construction (+961 3 104 044).'
      },
      footer: {
        sub: 'Construction, Contracting & Building Materials Trading — Saida, Lebanon',
        copy: '© 2026 JH Construction — Jaber Hassan Constructions & Sons. All rights reserved.'
      }
    }
  };

  const PROJECTS = [
    {
      id: 'villa-hillside',
      category: 'residential',
      image: './assets/project-villa.jpg',
      year: '2025',
      ar: {
        cat: 'سكني',
        title: 'فيلا سكنية معاصرة بالحجر والباطون',
        location: 'نموذج مشروع سكني',
        summary: 'تصميم وتنفيذ هيكل خرساني بارز مع تكسية حجر طبيعي وواجهات زجاجية بانورامية.',
        scope: [
          'أعمال الحفر والأساسات وجدران الدعم',
          'صب الباطون المعماري المكشوف للأسقف المعلّقة',
          'تكسية الحجر الطبيعي وتجهيز التراس الخارجي'
        ],
        quality: [
          'فحص عزل حراري ومائي للأسطح والحوض الخارجي',
          'مطابقة أبعاد الألمنيوم العازل والزجاج المزدوج',
          'إشراف مهندس مقيم خلال جميع مراحل التشطيب'
        ]
      },
      en: {
        cat: 'Residential',
        title: 'Contemporary Stone & Concrete Villa',
        location: 'Sample Residential Build',
        summary: 'Cantilevered architectural concrete paired with natural limestone walls and expansive sliding glazing.',
        scope: [
          'Excavation, deep foundations & retaining walls',
          'Exposed architectural concrete slab casting',
          'Natural stone cladding & travertine terrace'
        ],
        quality: [
          'Thermal and waterproofing verification on roof & pool',
          'Precision alignment checks for acoustic aluminum glazing',
          'Full-time resident engineer throughout finishing'
        ]
      }
    },
    {
      id: 'mixed-use-flagship',
      category: 'commercial',
      image: './assets/hero-building.jpg',
      year: '2025',
      ar: {
        cat: 'تجاري',
        title: 'مجمّع تجاري وسكني بواجهات برونزية',
        location: 'نموذج تطوير عقاري',
        summary: 'مبنى متعدد الاستخدامات يجمع بين الخرسانة المعمارية، الزجاج العازل، وكاسرات الشمس المعدنية.',
        scope: [
          'تنفيذ الهيكل الإنشائي المتعدد الطوابق',
          'تركيب واجهات الزجاج وكاسرات الشمس المؤكسدة',
          'أعمال البنية التحتية والمداخل العامة'
        ],
        quality: [
          'اختبارات ضغط الباطون لكل عملية صب أساسية',
          'فحص تثبيت الواجهات الخارجية ومقاومتها للعوامل الجوية',
          'مراجعة يومية لمطابقة التنفيذ مع المخططات التنفيذية'
        ]
      },
      en: {
        cat: 'Commercial',
        title: 'Mixed-Use Concrete & Bronze Complex',
        location: 'Sample Commercial Build',
        summary: 'Multi-level commercial and residential building blending fair-faced concrete, glass, and bronze louvers.',
        scope: [
          'Multi-story reinforced concrete superstructure',
          'Curtain-wall glazing & bronze-anodized shading louvers',
          'Site infrastructure & public lobby plaza'
        ],
        quality: [
          'Cube crushing strength tests on every structural pour',
          'Weatherproofing and anchor load checks on facade panels',
          'Daily drawing coordination across engineering disciplines'
        ]
      }
    },
    {
      id: 'corporate-hq',
      category: 'commercial',
      image: './assets/project-commercial.jpg',
      year: '2024',
      ar: {
        cat: 'تجاري',
        title: 'مقر إداري بواجهة حجرية طبيعية',
        location: 'نموذج مكاتب حديثة',
        summary: 'مبنى مكاتب متوسط الارتفاع بمدخل زجاجي مزدوج الارتفاع وساحة خارجية مبلّطة بالحجر.',
        scope: [
          'تجهيز المبنى الكامل بنظام تسليم المفتاح',
          'توريد وتركيب حجر الواجهات الخارجي',
          'تنسيق أعمال التكييف المركزي والإضاءة المعمارية'
        ],
        quality: [
          'تدقيق استقامة فواصل الحجر وتناسق الألوان',
          'اختبارات تشغيل كاملة لأنظمة MEP قبل التسليم',
          'سجل تسليم موثق للضمانات والمخططات النهائية'
        ]
      },
      en: {
        cat: 'Commercial',
        title: 'Limestone Corporate Headquarters',
        location: 'Sample Office Development',
        summary: 'Mid-rise corporate office building featuring a double-height glass lobby and paved stone plaza.',
        scope: [
          'Complete turnkey building execution',
          'Supply & mechanical fixing of exterior limestone',
          'HVAC, electrical & architectural lighting integration'
        ],
        quality: [
          'Joint alignment and natural color grading inspection',
          'Full MEP commissioning tests prior to handover',
          'Documented as-built drawings & warranty package'
        ]
      }
    },
    {
      id: 'structural-complex',
      category: 'contracting',
      image: './assets/project-contracting.jpg',
      year: '2026',
      ar: {
        cat: 'تعهدات',
        title: 'تعهد تنفيذ هيكل إنشائي لمجمّع ضخم',
        location: 'نموذج تعهدات عامة',
        summary: 'إدارة موقع متكاملة وأعمال تسليح وصب خرسانية عالية التنظيم وفق جدول زمني مضغوط.',
        scope: [
          'إدارة الرافعات البرجية ومسارات التوريد اليومية',
          'أعمال القوالب المعدنية والخشبية وتسليح الأعمدة',
          'جدولة الفرق الفنية والمقاولين الفرعيين'
        ],
        quality: [
          'استلام هندسي للحديد قبل كل عملية صب',
          'حواجز وشبكات سلامة مهنية على جميع الطوابق',
          'تقارير إنجاز أسبوعية موثقة بالصور للجهة المالكة'
        ]
      },
      en: {
        cat: 'Contracting',
        title: 'Large-Scale Structural Frame Package',
        location: 'Sample Contracting Package',
        summary: 'Disciplined site logistics, modular formwork, and synchronized concrete pouring under a tight schedule.',
        scope: [
          'Tower crane logistics & daily site staging',
          'Steel column reinforcement & precision formwork',
          'Multi-trade crew coordination & scheduling'
        ],
        quality: [
          'Pre-pour rebar inspection checklists signed by site engineers',
          'Perimeter fall protection and safety netting on every deck',
          'Weekly photo-backed progress reports for ownership'
        ]
      }
    },
    {
      id: 'engineering-qa',
      category: 'contracting',
      image: './assets/site-inspection.jpg',
      year: '2026',
      ar: {
        cat: 'تعهدات',
        title: 'نظام الإشراف وضبط الجودة الميداني',
        location: 'إدارة مشاريع وإشراف',
        summary: 'تطبيق منهجية التحقق اليومي من المخططات الإنشائية والتفاصيل الميدانية قبل التنفيذ.',
        scope: [
          'مراجعة المخططات التنفيذية (Shop Drawings) في الموقع',
          'مطابقة نقاط الخدمات الكهروميكانيكية مع الهيكل',
          'إدارة التعديلات الميدانية بأقل تأثير على التكلفة'
        ],
        quality: [
          'محاضر استلام رسمية لكل بند عمل منجز',
          'تتبع فوري للملاحظات الفنية وإغلاقها قبل الإكساء',
          'ضبط دقيق للمقاسات والمناسيب بأجهزة المساحة'
        ]
      },
      en: {
        cat: 'Contracting',
        title: 'On-Site Supervision & QA Protocol',
        location: 'Project Management System',
        summary: 'Daily verification of structural blueprints and field tolerances ensuring zero-compromise execution.',
        scope: [
          'On-site shop drawing & detail verification',
          'MEP sleeve and structural clash checks',
          'Controlled change-order review protecting budgets'
        ],
        quality: [
          'Formal signed inspection logs per completed trade',
          'Punch-list tracking closed before concealment',
          'Laser surveying verification of levels and axes'
        ]
      }
    },
    {
      id: 'materials-supply',
      category: 'trading',
      image: './assets/trading-materials.jpg',
      year: '2025',
      ar: {
        cat: 'توريد وتجارة',
        title: 'باقة توريد مواد البناء والتشطيبات المعمارية',
        location: 'قسم التجارة والتوريد',
        summary: 'انتقاء وتوريد أحجار الترافرتين، المقاطع المعدنية، الزجاج، والمواد الإنشائية المعتمدة.',
        scope: [
          'تأمين عينات معتمدة ومقارنات فنية قبل الطلب',
          'توريد الأحجار الطبيعية والمعادن المعمارية والزجاج',
          'تنسيق مواعيد الشحن مع مراحل العمل في الموقع'
        ],
        quality: [
          'فحص الكميات والمواصفات فور وصول كل شحنة',
          'التأكد من مطابقة السماكات والتشطيب للعينات المعتمدة',
          'شهادات منشأ وجودة للمواد الإنشائية الأساسية'
        ]
      },
      en: {
        cat: 'Trading & Supply',
        title: 'Curated Structural & Architectural Supply',
        location: 'Trading Division',
        summary: 'Direct procurement of travertine stone, bronze profiles, structural steel, and glazing packages.',
        scope: [
          'Sample boards and technical comparison prior to order',
          'Sourcing natural stone, steel sections & architectural glass',
          'Just-in-time delivery synchronized with site milestones'
        ],
        quality: [
          'Receiving verification for quantities and finish grading',
          'Thickness and tone matching against signed samples',
          'Supplier origin & compliance documentation'
        ]
      }
    }
  ];

  const PROCESS_STEPS = [
    {
      num: '01',
      ar: {
        tab: 'الدراسة والتحليل',
        title: 'فهم المتطلبات ودراسة الموقع',
        desc: 'نبدأ بزيارة ميدانية وتحليل كامل للأهداف، الميزانية التقديرية، والجدول الزمني المطلوب لتحديد أفضل مسار تنفيذي.',
        deliverables: [
          'ملخص نطاق العمل الفني (Scope of Work)',
          'تقدير أولي للتكلفة وبدائل المواد',
          'خطة زمنية مبدئية لمراحل المشروع'
        ],
        checks: [
          'مطابقة الجدوى الهندسية مع طبيعة الموقع',
          'توثيق كامل للمتطلبات وتوقعات العميل'
        ]
      },
      en: {
        tab: 'Discovery & Study',
        title: 'Site Assessment & Scope Definition',
        desc: 'We begin with an on-site visit and thorough review of goals, target budget, and schedule to define the optimal execution path.',
        deliverables: [
          'Clear technical Scope of Work document',
          'Preliminary cost estimate & material options',
          'Baseline milestone timeline'
        ],
        checks: [
          'Feasibility alignment with site conditions',
          'Written confirmation of client objectives'
        ]
      }
    },
    {
      num: '02',
      ar: {
        tab: 'المخططات والمواد',
        title: 'التحضير الهندسي واعتماد العينات',
        desc: 'نُعدّ المخططات التنفيذية وجداول الكميات ونختار المواد من قسم التجارة مع اعتماد العينات خطياً قبل بدء التنفيذ.',
        deliverables: [
          'مخططات تنفيذية منسّقة بين الإنشائي والخدمات',
          'جدول كميات ومواصفات (BOQ)',
          'لوحة عينات معتمدة للتشطيبات والواجهات'
        ],
        checks: [
          'مراجعة التعارضات بين المخططات الإنشائية وMEP',
          'اعتماد مواصفات المواد وموردين موثوقين'
        ]
      },
      en: {
        tab: 'Planning & Materials',
        title: 'Engineering Coordination & Material Approval',
        desc: 'Detailed shop drawings, bills of quantities, and vetted trading material samples are finalized and signed off before mobilization.',
        deliverables: [
          'Coordinated structural & MEP shop drawings',
          'Detailed Bill of Quantities (BOQ)',
          'Approved material & finish sample boards'
        ],
        checks: [
          'Clash detection before on-site execution',
          'Supplier compliance & lead-time verification'
        ]
      }
    },
    {
      num: '03',
      ar: {
        tab: 'التنفيذ والإشراف',
        title: 'تنفيذ ميداني منظّم تحت إشراف مباشر',
        desc: 'نُدير فرق العمل والمقاولين الفرعيين يومياً مع التزام صارم بتنظيم الموقع، السلامة المهنية، وتسلسل المهام.',
        deliverables: [
          'برنامج عمل أسبوعي للموقع والتوريدات',
          'تنفيذ الأعمال الإنشائية والكهروميكانيكية والتشطيبات',
          'تقارير تقدم دورية مدعومة بالصور'
        ],
        checks: [
          'حضور يومي لمهندس الإشراف على الموقع',
          'مراقبة معدات السلامة ونظافة مناطق العمل'
        ]
      },
      en: {
        tab: 'Execution & Oversight',
        title: 'Organized Site Execution Under Direct Supervision',
        desc: 'Specialized teams and subcontractors operate on a synchronized weekly schedule with active site safety and engineering oversight.',
        deliverables: [
          'Weekly look-ahead construction & supply schedules',
          'Structural, MEP & architectural finishing execution',
          'Photo-documented progress updates for the client'
        ],
        checks: [
          'Daily resident engineering supervision',
          'Routine site housekeeping and PPE compliance audits'
        ]
      }
    },
    {
      num: '04',
      ar: {
        tab: 'فحص الجودة',
        title: 'الاختبارات الفنية واستلام البنود',
        desc: 'لا يُغلق أي بند ولا يُنتقل إلى المرحلة التالية قبل اجتياز الفحوصات المخبرية والتدقيق الهندسي الموثق.',
        deliverables: [
          'نتائج فحوصات الباطون والحديد والعزل',
          'اختبارات تشغيل الأنظمة الكهربائية والصحية',
          'قائمة الملاحظات الفنية النهائية وإغلاقها (Snag List)'
        ],
        checks: [
          'مطابقة الأبعاد والمناسيب مع المخططات',
          'معالجة أي ملاحظة قبل الإكساء أو التسليم'
        ]
      },
      en: {
        tab: 'Quality Assurance',
        title: 'Technical Testing & Trade Sign-Off',
        desc: 'No work package closes until it passes documented structural tests, dimensional verification, and commissioning protocols.',
        deliverables: [
          'Concrete, steel & waterproofing test records',
          'Electrical, plumbing & HVAC commissioning logs',
          'Closed punch-list / snag resolution report'
        ],
        checks: [
          'Tolerance and level checks against drawings',
          'Zero open defects prior to concealment or handover'
        ]
      }
    },
    {
      num: '05',
      ar: {
        tab: 'التسليم والضمان',
        title: 'تسليم نهائي موثّق ودعم ما بعد التسليم',
        desc: 'نُسلّم المشروع جاهزاً ونظيفاً مع ملف كامل للمخططات النهائية وضمانات المواد وخدمة المتابعة الفنية.',
        deliverables: [
          'محضر تسليم نهائي ومفاتيح المشروع',
          'المخططات النهائية المنفّذة (As-Built)',
          'شهادات الضمان وإرشادات الصيانة'
        ],
        checks: [
          'جولة استلام نهائية مشتركة مع العميل',
          'توثيق التزامات الصيانة والمتابعة بعد التسليم'
        ]
      },
      en: {
        tab: 'Handover & Warranty',
        title: 'Documented Handover & Ongoing Support',
        desc: 'We hand over a clean, turnkey project complete with as-built documentation, material warranties, and responsive post-handover support.',
        deliverables: [
          'Formal handover certificate & keys',
          'Complete As-Built drawing package',
          'Warranty certificates & care guidance'
        ],
        checks: [
          'Joint final walkthrough with the client',
          'Defined warranty & post-handover support schedule'
        ]
      }
    }
  ];

  // State
  let currentLang = localStorage.getItem('jh_lang') === 'en' ? 'en' : 'ar';
  let currentFilter = 'all';
  let currentStepIdx = 0;
  let deferredInstallPrompt = null;

  // Helpers
  function getNested(obj, path) {
    return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('jh_lang', lang);

    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = getNested(dict, el.dataset.i18n);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const value = getNested(dict, el.dataset.i18nPlaceholder);
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.lang === lang);
    });

    renderProjects();
    renderProcessTabs();
    renderProcessPanel();
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const dict = I18N[currentLang].projects;
    const filtered =
      currentFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === currentFilter);

    grid.innerHTML = filtered
      .map((project) => {
        const data = project[currentLang];
        return `
          <button
            type="button"
            class="project-card"
            data-project-id="${project.id}"
            aria-label="${data.title}"
          >
            <div class="project-thumb">
              <img src="${project.image}" alt="${data.title}" loading="lazy" />
              <span class="project-cat-tag">${data.cat}</span>
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span>${data.location}</span>
                <span>${project.year}</span>
              </div>
              <h3 class="project-title">${data.title}</h3>
              <p class="project-summary">${data.summary}</p>
              <span class="project-link">${dict.viewDetails}</span>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
    });
  }

  function renderProcessTabs() {
    const container = document.getElementById('process-tabs');
    if (!container) return;

    container.innerHTML = PROCESS_STEPS.map((step, idx) => {
      const active = idx === currentStepIdx;
      return `
        <button
          type="button"
          class="process-tab${active ? ' is-active' : ''}"
          role="tab"
          aria-selected="${active}"
          data-step-idx="${idx}"
          id="process-tab-${step.num}"
        >
          <span class="step-num">${step.num}</span>
          <span class="step-label">${step[currentLang].tab}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.process-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentStepIdx = Number(btn.dataset.stepIdx);
        renderProcessTabs();
        renderProcessPanel();
      });
    });
  }

  function renderProcessPanel() {
    const panel = document.getElementById('process-panel');
    if (!panel) return;

    const step = PROCESS_STEPS[currentStepIdx];
    const data = step[currentLang];
    const dict = I18N[currentLang].process;

    panel.innerHTML = `
      <p class="panel-eyebrow">${currentLang === 'ar' ? `المرحلة ${step.num}` : `STAGE ${step.num}`}</p>
      <h3 class="panel-title">${data.title}</h3>
      <p class="panel-desc">${data.desc}</p>
      <div class="panel-columns">
        <div class="panel-col">
          <h4>${dict.deliverablesTitle}</h4>
          <ul>${data.deliverables.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <div class="panel-col">
          <h4>${dict.checksTitle}</h4>
          <ul>${data.checks.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
      </div>
    `;
  }

  function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!modal || !body || !project) return;

    const data = project[currentLang];
    const labels = I18N[currentLang].projects;

    body.innerHTML = `
      <img src="${project.image}" alt="${data.title}" class="modal-cover" />
      <div class="modal-content">
        <div class="modal-meta-row">
          <span><strong>${data.cat}</strong></span>
          <span>${data.location}</span>
          <span>${project.year}</span>
        </div>
        <h3 class="modal-title" id="modal-title">${data.title}</h3>
        <p class="modal-desc">${data.summary}</p>
        <div class="modal-details-grid">
          <div class="modal-box">
            <h4>${labels.modalScope}</h4>
            <ul>${data.scope.map((item) => `<li>${item}</li>`).join('')}</ul>
          </div>
          <div class="modal-box">
            <h4>${labels.modalQuality}</h4>
            <ul>${data.quality.map((item) => `<li>${item}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close')?.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function initEvents() {
    // Language switch
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });

    // Project filters
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderProjects();
      });
    });

    // Modal close
    document.getElementById('modal-close')?.addEventListener('click', closeProjectModal);
    document.getElementById('project-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });

    // Mobile drawer
    const menuBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!isOpen));
        drawer.hidden = isOpen;
      });
      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          menuBtn.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        });
      });
    }

    // Sticky header elevation
    const header = document.getElementById('site-header');
    window.addEventListener(
      'scroll',
      () => {
        header?.classList.toggle('is-scrolled', window.scrollY > 12);
      },
      { passive: true }
    );

    // Inquiry form validation & direct WhatsApp dispatch
    const form = document.getElementById('inquiry-form');
    const feedback = document.getElementById('form-feedback');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const email = form.email.value.trim();
      const serviceEl = form.service;
      const serviceLabel = serviceEl.options[serviceEl.selectedIndex]?.text || serviceEl.value;
      const message = form.message.value.trim();
      const dict = I18N[currentLang].form;

      if (!name || !phone || !message) {
        if (feedback) {
          feedback.textContent = dict.errorRequired;
          feedback.className = 'form-feedback is-error';
        }
        return;
      }

      const lines =
        currentLang === 'ar'
          ? [
              'مرحباً JH Construction، لدي استفسار جديد:',
              `الاسم: ${name}`,
              `الهاتف: ${phone}`,
              email ? `البريد: ${email}` : '',
              `الخدمة: ${serviceLabel}`,
              `التفاصيل: ${message}`
            ].filter(Boolean)
          : [
              'Hello JH Construction, I have a new inquiry:',
              `Name: ${name}`,
              `Phone: ${phone}`,
              email ? `Email: ${email}` : '',
              `Service: ${serviceLabel}`,
              `Details: ${message}`
            ].filter(Boolean);

      const waUrl = `https://wa.me/9613104044?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (feedback) {
        feedback.textContent = dict.successMsg;
        feedback.className = 'form-feedback is-success';
      }
      form.reset();
    });

    // PWA install prompt
    const installBtn = document.getElementById('pwa-install-btn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });

    installBtn?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.hidden = true;
    });

    // Register service worker
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // Boot
  applyLanguage(currentLang);
  initEvents();
})();
