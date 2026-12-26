import type { BankCourse, Course } from '../types/schedule.ts';

export const DEFAULT_COURSE_BANK: BankCourse[] = [
  {
    "code": "1001",
    "title": "مقاصد الشريعة",
    "sections": [
      {
        "crn": "10584",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-02",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10060",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-02",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10442",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-02",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10339",
        "section": "",
        "instructor": "محمد فهد الزريقي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-02",
            "startMin": 750,
            "endMin": 840
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "1116",
    "title": "الحكم الشرعي",
    "sections": [
      {
        "crn": "23695",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23650",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23629",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23514",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23284",
        "section": "",
        "instructor": "عبدالله احمد السلمان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23421",
        "section": "",
        "instructor": "عبدالله احمد السلمان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23718",
        "section": "",
        "instructor": "عبدالله احمد السلمان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23667",
        "section": "",
        "instructor": "عبدالله احمد السلمان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23488",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "11 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23221",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23827",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "4 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23828",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "1151",
    "title": "أدلة الأحكام 1",
    "sections": [
      {
        "crn": "23254",
        "section": "",
        "instructor": "يزيد احمد عبدالله النصيان",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23728",
        "section": "",
        "instructor": "يزيد احمد عبدالله النصيان",
        "status": "11 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23263",
        "section": "",
        "instructor": "مهند عمير ال متعب",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23680",
        "section": "",
        "instructor": "يزيد احمد عبدالله النصيان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23784",
        "section": "",
        "instructor": "مهند عمير ال متعب",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23638",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "29 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23261",
        "section": "",
        "instructor": "محمد صالح السليم",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23462",
        "section": "",
        "instructor": "",
        "status": "4 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23671",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "32 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23771",
        "section": "",
        "instructor": "المثنى عبدالعزيز الجربا",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24183",
        "section": "",
        "instructor": "المثنى عبدالعزيز الجربا",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24184",
        "section": "",
        "instructor": "مصعب حمد سعد العجلان",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24195",
        "section": "",
        "instructor": "محمد صالح السليم",
        "status": "33 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24196",
        "section": "",
        "instructor": "مصعب حمد سعد العجلان",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "1217",
    "title": "أدلة الأحكام 2",
    "sections": [
      {
        "crn": "23250",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23422",
        "section": "",
        "instructor": "عمر عبدالعزيز الصامل",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23648",
        "section": "",
        "instructor": "عمر عبدالعزيز الصامل",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23631",
        "section": "",
        "instructor": "عمر عبدالعزيز الصامل",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23536",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23229",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23541",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "7 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23564",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23461",
        "section": "",
        "instructor": "عيسى علي السهيمي",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23389",
        "section": "",
        "instructor": "",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23859",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "1252",
    "title": "أدلة الأحكام 3",
    "sections": [
      {
        "crn": "23418",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23329",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23497",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23533",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23262",
        "section": "",
        "instructor": "عبدالعزيز سعد الحقباني",
        "status": "20 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23387",
        "section": "",
        "instructor": "عبدالعزيز سعد الحقباني",
        "status": "34 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23545",
        "section": "",
        "instructor": "",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23719",
        "section": "",
        "instructor": "عبدالرحمن عايض آل مسبل",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23753",
        "section": "",
        "instructor": "عبدالرحمن عايض آل مسبل",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23642",
        "section": "",
        "instructor": "",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24996",
        "section": "",
        "instructor": "توفيق عبدالرحمن سالم العكايلة",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24997",
        "section": "",
        "instructor": "توفيق عبدالرحمن سالم العكايلة",
        "status": "15 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24998",
        "section": "",
        "instructor": "توفيق عبدالرحمن سالم العكايلة",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "1253",
    "title": "مناهج البحث وأخلاقياته",
    "sections": [
      {
        "crn": "23294",
        "section": "",
        "instructor": "عمر عوض الشهراني",
        "status": "1 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23307",
        "section": "",
        "instructor": "عمر عوض الشهراني",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23769",
        "section": "",
        "instructor": "عمر عوض الشهراني",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23340",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23656",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23473",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23535",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "24 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23412",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23399",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23318",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24999",
        "section": "",
        "instructor": "محمد ابراهيم الشامي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25000",
        "section": "",
        "instructor": "المثنى عبدالعزيز الجربا",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25001",
        "section": "",
        "instructor": "محمد ابراهيم الشامي",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1254",
    "title": "الخلاف والمناظرة",
    "sections": [
      {
        "crn": "23335",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23495",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23822",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23595",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23386",
        "section": "",
        "instructor": "محمد فهد الزريقي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23498",
        "section": "",
        "instructor": "محمد فهد الزريقي",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23530",
        "section": "",
        "instructor": "محمد ابراهيم محمد القنام",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23801",
        "section": "",
        "instructor": "محمد ابراهيم محمد القنام",
        "status": "21 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23475",
        "section": "",
        "instructor": "",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23869",
        "section": "",
        "instructor": "",
        "status": "30 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24993",
        "section": "",
        "instructor": "يزيد احمد عبدالله النصيان",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24994",
        "section": "",
        "instructor": "دسوقي يوسف دسوقي نصر",
        "status": "7 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24995",
        "section": "",
        "instructor": "دسوقي يوسف دسوقي نصر",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1351",
    "title": "القواعد الفقهية 1",
    "sections": [
      {
        "crn": "23763",
        "section": "",
        "instructor": "مسفر هادي علي ال دواس",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23705",
        "section": "",
        "instructor": "مسفر هادي علي ال دواس",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23633",
        "section": "",
        "instructor": "مسفر هادي علي ال دواس",
        "status": "7 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23762",
        "section": "",
        "instructor": "مسفر هادي علي ال دواس",
        "status": "27 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23231",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23694",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "31 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23343",
        "section": "",
        "instructor": "احمد محمد العنقري",
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23220",
        "section": "",
        "instructor": "احمد محمد العنقري",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23817",
        "section": "",
        "instructor": "عبدالله عيسى العيسى",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23413",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23876",
        "section": "",
        "instructor": "عبدالله عيسى العيسى",
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "1354",
    "title": "أدلة الأحكام 4",
    "sections": [
      {
        "crn": "23661",
        "section": "",
        "instructor": "محمد ابراهيم الشامي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23635",
        "section": "",
        "instructor": "محمد ابراهيم الشامي",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23439",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23806",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23643",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23550",
        "section": "",
        "instructor": "عبدالعزيز سعد الشثري",
        "status": "9 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23299",
        "section": "",
        "instructor": "عبدالعزيز سعد الشثري",
        "status": "47 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23214",
        "section": "",
        "instructor": "عبدالعزيز غانم القحطاني",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23323",
        "section": "",
        "instructor": "عبدالعزيز سعد الشثري",
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23240",
        "section": "",
        "instructor": "",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23878",
        "section": "",
        "instructor": "عبدالعزيز غانم القحطاني",
        "status": "16 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "1356",
    "title": "دلالات الألفاظ 1",
    "sections": [
      {
        "crn": "23777",
        "section": "",
        "instructor": "عبدالمجيد خالد المبارك",
        "status": "2 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23781",
        "section": "",
        "instructor": "عبدالمجيد خالد المبارك",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23274",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23525",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "12 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23251",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23230",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الدهمش",
        "status": "25 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23893",
        "section": "",
        "instructor": "ياسر عوض معيض القحطاني",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23902",
        "section": "",
        "instructor": "",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23903",
        "section": "",
        "instructor": "ياسر عوض معيض القحطاني",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23904",
        "section": "",
        "instructor": "ياسر عوض معيض القحطاني",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25787",
        "section": "",
        "instructor": "عبدالله عثمان السنيدي",
        "status": "12 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25798",
        "section": "",
        "instructor": "عبدالله عثمان السنيدي",
        "status": "29 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "1357",
    "title": "القواعد الفقهية 2",
    "sections": [
      {
        "crn": "23502",
        "section": "",
        "instructor": "عيسى محمد العويس",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23470",
        "section": "",
        "instructor": "عبدالله عثمان السنيدي",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23503",
        "section": "",
        "instructor": "عبدالله عثمان السنيدي",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23741",
        "section": "",
        "instructor": "عبدالله احمد السلمان",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23657",
        "section": "",
        "instructor": "عبدالله احمد السلمان",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23325",
        "section": "",
        "instructor": "ياسر عوض معيض القحطاني",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23894",
        "section": "",
        "instructor": "عبدالعزيز سعد الحقباني",
        "status": "24 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23660",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "1 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23267",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23561",
        "section": "",
        "instructor": "مصعب حمد سعد العجلان",
        "status": "26 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25788",
        "section": "",
        "instructor": "مصعب حمد سعد العجلان",
        "status": "2 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25799",
        "section": "",
        "instructor": "مصعب حمد سعد العجلان",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "1451",
    "title": "دلالات الألفاظ 2",
    "sections": [
      {
        "crn": "23594",
        "section": "",
        "instructor": "عبدالرحمن عزاز آل عزاز",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23754",
        "section": "",
        "instructor": "عبدالرحمن عزاز آل عزاز",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23383",
        "section": "",
        "instructor": "معاذ ابراهيم السياري",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23382",
        "section": "",
        "instructor": "معاذ ابراهيم السياري",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23928",
        "section": "",
        "instructor": "احمد بن نجيب السويلم",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23929",
        "section": "",
        "instructor": "احمد بن نجيب السويلم",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23930",
        "section": "",
        "instructor": "عيسى محمد العويس",
        "status": "11 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23931",
        "section": "",
        "instructor": "ناصر محمد المقبل",
        "status": "51 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23932",
        "section": "",
        "instructor": "محمد سليمان العريني",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23933",
        "section": "",
        "instructor": "ناصر محمد المقبل",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23934",
        "section": "",
        "instructor": "ناصر محمد المقبل",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "1452",
    "title": "مقاصد الشريعة",
    "sections": [
      {
        "crn": "23644",
        "section": "",
        "instructor": "محمد عبدالعزيز المبارك",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23664",
        "section": "",
        "instructor": "",
        "status": "32 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23458",
        "section": "",
        "instructor": "محمد عبدالعزيز المبارك",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23654",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "25 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23528",
        "section": "",
        "instructor": "توفيق عبدالرحمن سالم العكايلة",
        "status": "18 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23442",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "32 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23895",
        "section": "",
        "instructor": "",
        "status": "25 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23905",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23906",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "18 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23907",
        "section": "",
        "instructor": "احمد ابراهيم الضويحي",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25789",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25800",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "1453",
    "title": "تخريج الفروع على الأصول",
    "sections": [
      {
        "crn": "23778",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23222",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23444",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23611",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "41 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23941",
        "section": "",
        "instructor": "حمد عامر البسام",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23942",
        "section": "",
        "instructor": "حمد عامر البسام",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23292",
        "section": "",
        "instructor": "حمد عامر البسام",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23943",
        "section": "",
        "instructor": "عيسى علي السهيمي",
        "status": "45 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23944",
        "section": "",
        "instructor": "طارق بن الحميدي الدغيلبي العتيبي",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23945",
        "section": "",
        "instructor": "طارق بن الحميدي الدغيلبي العتيبي",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23946",
        "section": "",
        "instructor": "عيسى علي السهيمي",
        "status": "25 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1456",
    "title": "الاجتهاد",
    "sections": [
      {
        "crn": "23571",
        "section": "",
        "instructor": "دسوقي يوسف دسوقي نصر",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23482",
        "section": "",
        "instructor": "دسوقي يوسف دسوقي نصر",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23302",
        "section": "",
        "instructor": "خالد مساعد الرويتع",
        "status": "44 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23287",
        "section": "",
        "instructor": "خالد مساعد الرويتع",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23936",
        "section": "",
        "instructor": "دسوقي يوسف دسوقي نصر",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23304",
        "section": "",
        "instructor": "عبدالعزيز عبدالرحمن المشعل",
        "status": "10 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23816",
        "section": "",
        "instructor": "عبدالعزيز عبدالرحمن المشعل",
        "status": "26 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23937",
        "section": "",
        "instructor": "عبدالعزيز عبدالرحمن المشعل",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23938",
        "section": "",
        "instructor": "جميل عبدالمحسن الخلف",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23939",
        "section": "",
        "instructor": "دسوقي يوسف دسوقي نصر",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "27094",
        "section": "",
        "instructor": "هشام محمد السعيد",
        "status": "10 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1495",
    "title": "البحث العلمي (أصول الفقه )",
    "sections": [
      {
        "crn": "23406",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23290",
        "section": "",
        "instructor": "عبدالرحمن عزاز آل عزاز",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23616",
        "section": "",
        "instructor": "هشام محمد السعيد",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23235",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23685",
        "section": "",
        "instructor": "عبدالمجيد خالد المبارك",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23225",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23285",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "2 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23649",
        "section": "",
        "instructor": "ناصر محمد المقبل",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23505",
        "section": "",
        "instructor": "ناصر محمد المقبل",
        "status": "3 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23723",
        "section": "",
        "instructor": "عمر عبدالعزيز الصامل",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "2201",
    "title": "أصول الفقه 1",
    "sections": [
      {
        "crn": "11023",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11157",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11150",
        "section": "",
        "instructor": "",
        "status": "11 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "2202",
    "title": "أصول الفقه 2",
    "sections": [
      {
        "crn": "11074",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "4 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11171",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "36 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11145",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "18 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "2203",
    "title": "القواعد الفقهية",
    "sections": [
      {
        "crn": "11084",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "2 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11068",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "32 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11347",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "0 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "6121",
    "title": "دلالات الألفاظ",
    "sections": [
      {
        "crn": "26081",
        "section": "",
        "instructor": "توفيق عبدالرحمن سالم العكايلة",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-03",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "6122",
    "title": "دراسة تحليلية لنصوص أصولية",
    "sections": [
      {
        "crn": "26082",
        "section": "",
        "instructor": "يحيى حسين الظلمي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "6125",
    "title": "دلالات الألفاظ : دراسة تطبيقية",
    "sections": [
      {
        "crn": "26072",
        "section": "",
        "instructor": "علي عبدالعزيز المطرودي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "6127",
    "title": "تطبیقات القواعد الفقھیة",
    "sections": [
      {
        "crn": "26074",
        "section": "",
        "instructor": "احمد عبدالله الضويحي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "6131",
    "title": "التعارض والترجيح",
    "sections": [
      {
        "crn": "26086",
        "section": "",
        "instructor": "عبدالله بن سعد آل مغيرة",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "6132",
    "title": "التخريج عند الفقهاء والأصوليين",
    "sections": [
      {
        "crn": "26085",
        "section": "",
        "instructor": "جميل عبدالمحسن الخلف",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "7111",
    "title": "الاجتهاد والفتوى",
    "sections": [
      {
        "crn": "26091",
        "section": "",
        "instructor": "وليد فهد الودعان",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 930,
            "endMin": 1035
          },
          {
            "day": "W",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "7112",
    "title": "المناهج الأصولية",
    "sections": [
      {
        "crn": "26092",
        "section": "",
        "instructor": "اسامة محمد الشيبان",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1040,
            "endMin": 1200
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "7113",
    "title": "مقاصد الشريعة",
    "sections": [
      {
        "crn": "26093",
        "section": "",
        "instructor": "احمد عبدالله الضويحي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1040,
            "endMin": 1200
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "7115",
    "title": "الاجتهاد ومناهج الفتوى",
    "sections": [
      {
        "crn": "26102",
        "section": "",
        "instructor": "عبداللطيف سعود الصرامي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 930,
            "endMin": 1070
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "7116",
    "title": "مقاصد الشريعة",
    "sections": [
      {
        "crn": "26103",
        "section": "",
        "instructor": "احمد عبدالله الضويحي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1151",
    "title": "المدخل إلى الأنظمة",
    "sections": [
      {
        "crn": "23402",
        "section": "",
        "instructor": "عثمان صالح البليهي",
        "status": "7 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23380",
        "section": "",
        "instructor": "عثمان صالح البليهي",
        "status": "9 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23356",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23453",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23604",
        "section": "",
        "instructor": "",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23637",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "13 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23355",
        "section": "",
        "instructor": "",
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23417",
        "section": "",
        "instructor": "",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23558",
        "section": "",
        "instructor": "",
        "status": "21 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23589",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23829",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23830",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1251",
    "title": "نظام العمل",
    "sections": [
      {
        "crn": "23313",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23252",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23615",
        "section": "",
        "instructor": "",
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23286",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23714",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23587",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23526",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23403",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23598",
        "section": "",
        "instructor": "",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23666",
        "section": "",
        "instructor": "",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23861",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "24002",
        "section": "",
        "instructor": "",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "1351",
    "title": "النظام التجاري",
    "sections": [
      {
        "crn": "23468",
        "section": "",
        "instructor": "ابراهيم عبدالله اللحيدان",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23792",
        "section": "",
        "instructor": "ابراهيم عبدالله اللحيدان",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23662",
        "section": "",
        "instructor": "عبدالله احمد محمد المنيعي",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23712",
        "section": "",
        "instructor": "عبدالله احمد محمد المنيعي",
        "status": "33 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23585",
        "section": "",
        "instructor": "",
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23316",
        "section": "",
        "instructor": "",
        "status": "10 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23410",
        "section": "",
        "instructor": "",
        "status": "39 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23303",
        "section": "",
        "instructor": "",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23682",
        "section": "",
        "instructor": "",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23260",
        "section": "",
        "instructor": "",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23886",
        "section": "",
        "instructor": "",
        "status": "23 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "1352",
    "title": "القانون الدولي",
    "sections": [
      {
        "crn": "23532",
        "section": "",
        "instructor": "",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23275",
        "section": "",
        "instructor": "",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23490",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23820",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23321",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23377",
        "section": "",
        "instructor": "",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23596",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23454",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23675",
        "section": "",
        "instructor": "",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23725",
        "section": "",
        "instructor": "",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24004",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25006",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25007",
        "section": "",
        "instructor": "",
        "status": "3 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25814",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "1353",
    "title": "النظام الإداري",
    "sections": [
      {
        "crn": "23724",
        "section": "",
        "instructor": "",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23401",
        "section": "",
        "instructor": "",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23773",
        "section": "",
        "instructor": "ابراهيم عبدالله اللحيدان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23426",
        "section": "",
        "instructor": "ابراهيم عبدالله اللحيدان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23580",
        "section": "",
        "instructor": "",
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23640",
        "section": "",
        "instructor": "",
        "status": "24 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23405",
        "section": "",
        "instructor": "",
        "status": "27 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23203",
        "section": "",
        "instructor": "",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23391",
        "section": "",
        "instructor": "",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23378",
        "section": "",
        "instructor": "",
        "status": "14 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23888",
        "section": "",
        "instructor": "",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "1354",
    "title": "نظام المعاملات المدنية",
    "sections": [
      {
        "crn": "23699",
        "section": "",
        "instructor": "",
        "status": "10 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23345",
        "section": "",
        "instructor": "",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23623",
        "section": "",
        "instructor": "احمد عبدالعزيز سليمان الشبيب",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23614",
        "section": "",
        "instructor": "احمد عبدالعزيز سليمان الشبيب",
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23711",
        "section": "",
        "instructor": "",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23663",
        "section": "",
        "instructor": "",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23896",
        "section": "",
        "instructor": "",
        "status": "27 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23909",
        "section": "",
        "instructor": "فهاد عبدالرحمن الملحم",
        "status": "20 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23910",
        "section": "",
        "instructor": "",
        "status": "37 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25217",
        "section": "",
        "instructor": "",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25795",
        "section": "",
        "instructor": "",
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25805",
        "section": "",
        "instructor": "",
        "status": "24 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "1451",
    "title": "الوسائل البديلة لتسوية المنازع",
    "sections": [
      {
        "crn": "23228",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "1 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23448",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23739",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23795",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23807",
        "section": "",
        "instructor": "",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23513",
        "section": "",
        "instructor": "",
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23672",
        "section": "",
        "instructor": "",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23265",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23554",
        "section": "",
        "instructor": "",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23789",
        "section": "",
        "instructor": "",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25008",
        "section": "",
        "instructor": "",
        "status": "22 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25009",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25010",
        "section": "",
        "instructor": "",
        "status": "14 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "1452",
    "title": "نظام الإجراءات الجزائية",
    "sections": [
      {
        "crn": "23605",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23324",
        "section": "",
        "instructor": "",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23305",
        "section": "",
        "instructor": "صالح ابراهيم التويجري",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23207",
        "section": "",
        "instructor": "صالح ابراهيم التويجري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23622",
        "section": "",
        "instructor": "",
        "status": "25 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23521",
        "section": "",
        "instructor": "",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23897",
        "section": "",
        "instructor": "",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23908",
        "section": "",
        "instructor": "",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23911",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23912",
        "section": "",
        "instructor": "حسن بن علي السفياني",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25796",
        "section": "",
        "instructor": "",
        "status": "18 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25806",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1453",
    "title": "النظام الجزائي العام",
    "sections": [
      {
        "crn": "23749",
        "section": "",
        "instructor": "",
        "status": "19 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23701",
        "section": "",
        "instructor": "",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23393",
        "section": "",
        "instructor": "",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23692",
        "section": "",
        "instructor": "",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23567",
        "section": "",
        "instructor": "",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23584",
        "section": "",
        "instructor": "",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23898",
        "section": "",
        "instructor": "",
        "status": "26 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23913",
        "section": "",
        "instructor": "",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23914",
        "section": "",
        "instructor": "",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23915",
        "section": "",
        "instructor": "",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25797",
        "section": "",
        "instructor": "",
        "status": "25 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25807",
        "section": "",
        "instructor": "",
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1456",
    "title": "الصياغة القانونية",
    "sections": [
      {
        "crn": "23560",
        "section": "",
        "instructor": "",
        "status": "44 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23791",
        "section": "",
        "instructor": "",
        "status": "23 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23268",
        "section": "",
        "instructor": "",
        "status": "18 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23483",
        "section": "",
        "instructor": "",
        "status": "29 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23961",
        "section": "",
        "instructor": "",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23962",
        "section": "",
        "instructor": "",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23963",
        "section": "",
        "instructor": "",
        "status": "12 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23964",
        "section": "",
        "instructor": "",
        "status": "42 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23965",
        "section": "",
        "instructor": "",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23966",
        "section": "",
        "instructor": "",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23967",
        "section": "",
        "instructor": "",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "1457",
    "title": "نظام المرافعات",
    "sections": [
      {
        "crn": "23336",
        "section": "",
        "instructor": "",
        "status": "20 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23314",
        "section": "",
        "instructor": "",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23499",
        "section": "",
        "instructor": "عبد الله فهد القاسم",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23315",
        "section": "",
        "instructor": "عبد الله فهد القاسم",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23449",
        "section": "",
        "instructor": "",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23969",
        "section": "",
        "instructor": "",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23970",
        "section": "",
        "instructor": "",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23971",
        "section": "",
        "instructor": "",
        "status": "21 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23972",
        "section": "",
        "instructor": "",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23973",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23974",
        "section": "",
        "instructor": "",
        "status": "2 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "1458",
    "title": "نظام الإثبات والتنفيذ",
    "sections": [
      {
        "crn": "23346",
        "section": "",
        "instructor": "",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23780",
        "section": "",
        "instructor": "",
        "status": "9 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23573",
        "section": "",
        "instructor": "",
        "status": "12 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23227",
        "section": "",
        "instructor": "",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23339",
        "section": "",
        "instructor": "",
        "status": "5 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23976",
        "section": "",
        "instructor": "",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23977",
        "section": "",
        "instructor": "",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23978",
        "section": "",
        "instructor": "",
        "status": "9 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23979",
        "section": "",
        "instructor": "",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23980",
        "section": "",
        "instructor": "",
        "status": "7 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23981",
        "section": "",
        "instructor": "",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "1481",
    "title": "الملكية الفكرية",
    "sections": [
      {
        "crn": "23297",
        "section": "",
        "instructor": "",
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23509",
        "section": "",
        "instructor": "",
        "status": "13 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23659",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "34 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "1495",
    "title": "البحث العلمي (الأنظمة)",
    "sections": [
      {
        "crn": "23601",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "5 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23751",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "4 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23655",
        "section": "",
        "instructor": "عبدالله احمد محمد المنيعي",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23206",
        "section": "",
        "instructor": "فهاد عبدالرحمن الملحم",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23296",
        "section": "",
        "instructor": "عبدالله احمد محمد المنيعي",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23559",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "5 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23264",
        "section": "",
        "instructor": "فهاد عبدالرحمن الملحم",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23289",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "1 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23653",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "8 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23341",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "4 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "28705",
        "section": "",
        "instructor": "",
        "status": "17 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": []
      },
      {
        "crn": "28706",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1340,
            "endMin": 1390
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "6121",
    "title": "التحقيق والإثبات الجنائي",
    "sections": [
      {
        "crn": "26070",
        "section": "",
        "instructor": "صالح ابراهيم التويجري",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "6133",
    "title": "أصول صياغة الأنظمة واللوائح",
    "sections": [
      {
        "crn": "26083",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1001",
    "title": "فقه العبادات والأسرة",
    "sections": [
      {
        "crn": "10270",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "150 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "U",
            "date": "2027-05-30",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10346",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "150 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "U",
            "date": "2027-05-30",
            "startMin": 570,
            "endMin": 660
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1115",
    "title": "تاريخ الفقه",
    "sections": [
      {
        "crn": "10003",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23259",
        "section": "",
        "instructor": "عمر عبدالعزيز الغديان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23487",
        "section": "",
        "instructor": "فهد عبدالعزيز الكثيري",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23266",
        "section": "",
        "instructor": "عبدالرحمن سعد الحيد",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23563",
        "section": "",
        "instructor": "فهد عبدالعزيز الكثيري",
        "status": "1 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23609",
        "section": "",
        "instructor": "عبدالرحمن علي هديان",
        "status": "11 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23233",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23793",
        "section": "",
        "instructor": "عبدالرحمن علي هديان",
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23282",
        "section": "",
        "instructor": "مشاري سليمان ابابطين",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23481",
        "section": "",
        "instructor": "عبدالحميد عبدالله عبدالرحمن بن خنين",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23478",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "14 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23722",
        "section": "",
        "instructor": "عمر عبدالعزيز الغديان",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "1116",
    "title": "فقه العبادات 1",
    "sections": [
      {
        "crn": "23748",
        "section": "",
        "instructor": "",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23427",
        "section": "",
        "instructor": "هشام مزروع المزروع",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23349",
        "section": "",
        "instructor": "ناصر سعد العصفور",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23369",
        "section": "",
        "instructor": "ابراهيم سليمان الزمامي",
        "status": "21 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23243",
        "section": "",
        "instructor": "هشام مزروع المزروع",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23569",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23379",
        "section": "",
        "instructor": "عبدالرحمن عبدالله عبدالرحمن الراشد",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23357",
        "section": "",
        "instructor": "عبدالرحمن عبدالله عبدالرحمن الراشد",
        "status": "11 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23365",
        "section": "",
        "instructor": "عبدالمجيد بدر الجويان",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23798",
        "section": "",
        "instructor": "عبدالمجيد بدر الجويان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23825",
        "section": "",
        "instructor": "ابراهيم سليمان الزمامي",
        "status": "21 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23826",
        "section": "",
        "instructor": "ناصر سعد العصفور",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "1151",
    "title": "فقه العبادات 2",
    "sections": [
      {
        "crn": "23277",
        "section": "",
        "instructor": "",
        "status": "1 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23613",
        "section": "",
        "instructor": "عبدالله ناصر المشعل",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23709",
        "section": "",
        "instructor": "ماجد هديب القحطاني",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23419",
        "section": "",
        "instructor": "ماجد هديب القحطاني",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23455",
        "section": "",
        "instructor": "عبدالله بن صالح المضحي",
        "status": "3 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23491",
        "section": "",
        "instructor": "عثمان بن محمد ابا حسين",
        "status": "20 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23360",
        "section": "",
        "instructor": "عبدالحميد عبدالله عبدالرحمن بن خنين",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23652",
        "section": "",
        "instructor": "سلامة مسلط السبيعي",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23326",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23517",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24181",
        "section": "",
        "instructor": "سلامة مسلط السبيعي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24182",
        "section": "",
        "instructor": "عبدالحميد عبدالله عبدالرحمن بن خنين",
        "status": "15 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24193",
        "section": "",
        "instructor": "ماجد هديب القحطاني",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24194",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "1217",
    "title": "فقه العبادات 3",
    "sections": [
      {
        "crn": "23348",
        "section": "",
        "instructor": "ياسر بن ابراهيم الخضيري",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23810",
        "section": "",
        "instructor": "صالح علي الجوعي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23693",
        "section": "",
        "instructor": "مشاري سليمان ابابطين",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23556",
        "section": "",
        "instructor": "مشاري سليمان ابابطين",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23450",
        "section": "",
        "instructor": "عبدالله بن راشد الفضلي",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23460",
        "section": "",
        "instructor": "ياسر بن ابراهيم الخضيري",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23846",
        "section": "",
        "instructor": "عثمان بن محمد ابا حسين",
        "status": "12 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23848",
        "section": "",
        "instructor": "عثمان بن محمد ابا حسين",
        "status": "15 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23510",
        "section": "",
        "instructor": "صالح علي الجوعي",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23765",
        "section": "",
        "instructor": "فهد عبدالعزيز الكثيري",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23857",
        "section": "",
        "instructor": "فهد عبدالعزيز الكثيري",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "1251",
    "title": "فقه الأطعمة",
    "sections": [
      {
        "crn": "23636",
        "section": "",
        "instructor": "عبدالحميد عبدالله عبدالرحمن بن خنين",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23434",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23687",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23799",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23770",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23464",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23746",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23645",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23802",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23236",
        "section": "",
        "instructor": "عبدالله عبدالعزيز المسند",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23995",
        "section": "",
        "instructor": "عبدالرحمن علي هديان",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23996",
        "section": "",
        "instructor": "عبدالرحمن علي هديان",
        "status": "7 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25002",
        "section": "",
        "instructor": "عبدالله عبدالعزيز المسند",
        "status": "16 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25815",
        "section": "",
        "instructor": "مصعب بن عبدالله الخنين",
        "status": "2 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "25816",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "1252",
    "title": "فقه المعاملات 1",
    "sections": [
      {
        "crn": "23506",
        "section": "",
        "instructor": "عبدالرحمن سعد الحيد",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23494",
        "section": "",
        "instructor": "عبدالرحمن سعد الحيد",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23226",
        "section": "",
        "instructor": "عبدالله عبدالرحمن بخاري",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23208",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23812",
        "section": "",
        "instructor": "هشام مزروع المزروع",
        "status": "28 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23219",
        "section": "",
        "instructor": "احمد حمود المخلفي",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23328",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23278",
        "section": "",
        "instructor": "عبدالله عبدالرحمن بخاري",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23504",
        "section": "",
        "instructor": "",
        "status": "25 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23688",
        "section": "",
        "instructor": "",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25003",
        "section": "",
        "instructor": "عمر محمد العجلان",
        "status": "28 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25004",
        "section": "",
        "instructor": "عمر محمد العجلان",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25005",
        "section": "",
        "instructor": "",
        "status": "22 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "1351",
    "title": "فقه المعاملات 2",
    "sections": [
      {
        "crn": "23493",
        "section": "",
        "instructor": "عبدالإله سعود السيف",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23334",
        "section": "",
        "instructor": "رائد بن عبدالرحمن الشعلان",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23738",
        "section": "",
        "instructor": "عمر عبدالعزيز الغديان",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23411",
        "section": "",
        "instructor": "عبدالإله سعود السيف",
        "status": "41 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23456",
        "section": "",
        "instructor": "",
        "status": "32 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23241",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "30 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23808",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23288",
        "section": "",
        "instructor": "عمر عبدالعزيز الغديان",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23553",
        "section": "",
        "instructor": "",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23237",
        "section": "",
        "instructor": "محمد سعد الدوسري",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23884",
        "section": "",
        "instructor": "رائد بن عبدالرحمن الشعلان",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1352",
    "title": "الفرائض 1",
    "sections": [
      {
        "crn": "23239",
        "section": "",
        "instructor": "علي عبدالله الكثيري",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23441",
        "section": "",
        "instructor": "علي عبدالله الكثيري",
        "status": "14 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23437",
        "section": "",
        "instructor": "علي ناصر الشلعان",
        "status": "50 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23224",
        "section": "",
        "instructor": "علي ناصر الشلعان",
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23676",
        "section": "",
        "instructor": "عبدالإله سعود السيف",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23761",
        "section": "",
        "instructor": "عاصم علي الزهراني",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23787",
        "section": "",
        "instructor": "عاصم علي الزهراني",
        "status": "30 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23606",
        "section": "",
        "instructor": "عاصم علي الزهراني",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23697",
        "section": "",
        "instructor": "عاصم علي الزهراني",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23436",
        "section": "",
        "instructor": "",
        "status": "26 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23880",
        "section": "",
        "instructor": "",
        "status": "23 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1353",
    "title": "فقه العقوبات",
    "sections": [
      {
        "crn": "23668",
        "section": "",
        "instructor": "مصعب بن عبدالله الخنين",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23489",
        "section": "",
        "instructor": "",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23519",
        "section": "",
        "instructor": "عبدالله عبدالعزيز التميمي",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23479",
        "section": "",
        "instructor": "",
        "status": "45 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23216",
        "section": "",
        "instructor": "ماجد عبدالرحمن آل فريان",
        "status": "36 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23253",
        "section": "",
        "instructor": "مصعب بن عبدالله الخنين",
        "status": "35 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23744",
        "section": "",
        "instructor": "احمد بن عبدالله ال طالب",
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23670",
        "section": "",
        "instructor": "احمد سعد الحيد",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23717",
        "section": "",
        "instructor": "محمد بن عبدالله عبدالعزيز المديميغ",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23416",
        "section": "",
        "instructor": "احمد بن عبدالله ال طالب",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23882",
        "section": "",
        "instructor": "",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "1356",
    "title": "فقه القضاء",
    "sections": [
      {
        "crn": "23474",
        "section": "",
        "instructor": "",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23518",
        "section": "",
        "instructor": "مصعب بن عبدالله الخنين",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23579",
        "section": "",
        "instructor": "علي ناصر الشلعان",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23414",
        "section": "",
        "instructor": "ناصر سعد العصفور",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23465",
        "section": "",
        "instructor": "ماجد عبدالرحمن آل فريان",
        "status": "29 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23543",
        "section": "",
        "instructor": "ابراهيم سليمان الزمامي",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23603",
        "section": "",
        "instructor": "ناصر سعد العصفور",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23779",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23612",
        "section": "",
        "instructor": "احمد بن عبدالله الشلالي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23788",
        "section": "",
        "instructor": "علي ناصر الشلعان",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23999",
        "section": "",
        "instructor": "",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "24000",
        "section": "",
        "instructor": "ناصر سعد العصفور",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25809",
        "section": "",
        "instructor": "",
        "status": "20 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "25810",
        "section": "",
        "instructor": "",
        "status": "1 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "25811",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "1357",
    "title": "الفرائض 2",
    "sections": [
      {
        "crn": "23572",
        "section": "",
        "instructor": "",
        "status": "10 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23492",
        "section": "",
        "instructor": "علي عبدالله الكثيري",
        "status": "18 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23459",
        "section": "",
        "instructor": "عبدالله فهد السند",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23486",
        "section": "",
        "instructor": "عبدالله فهد السند",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23301",
        "section": "",
        "instructor": "علي عبدالله الكثيري",
        "status": "32 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23209",
        "section": "",
        "instructor": "سلامة مسلط السبيعي",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23327",
        "section": "",
        "instructor": "سعود منصور السماري",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23362",
        "section": "",
        "instructor": "سعود منصور السماري",
        "status": "1 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23205",
        "section": "",
        "instructor": "عبدالله عبدالعزيز الربيعة",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23280",
        "section": "",
        "instructor": "عبدالله عبدالعزيز الربيعة",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23997",
        "section": "",
        "instructor": "",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23998",
        "section": "",
        "instructor": "",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25812",
        "section": "",
        "instructor": "فهد بن عبدالعزيز الداود",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "25813",
        "section": "",
        "instructor": "",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "1358",
    "title": "فقه الأسرة 1",
    "sections": [
      {
        "crn": "23476",
        "section": "",
        "instructor": "يوسف محمد مقبول العلياني",
        "status": "0 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23322",
        "section": "",
        "instructor": "محمد ابراهيم النفيسة",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23804",
        "section": "",
        "instructor": "عبدالله خالد الشافي",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23776",
        "section": "",
        "instructor": "عبدالله خالد الشافي",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23471",
        "section": "",
        "instructor": "محمد ابراهيم النفيسة",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23760",
        "section": "",
        "instructor": "عبدالله خالد الشافي",
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23350",
        "section": "",
        "instructor": "يوسف محمد مقبول العلياني",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23310",
        "section": "",
        "instructor": "يوسف محمد مقبول العلياني",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23819",
        "section": "",
        "instructor": "عاصم بن منصور أباحسين",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23523",
        "section": "",
        "instructor": "عبدالعزيز محمد الجبرين",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "25794",
        "section": "",
        "instructor": "محمد سعد الدوسري",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "25804",
        "section": "",
        "instructor": "",
        "status": "22 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "1451",
    "title": "فقه الأسرة 2",
    "sections": [
      {
        "crn": "23364",
        "section": "",
        "instructor": "صالح علي الجوعي",
        "status": "25 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23588",
        "section": "",
        "instructor": "",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23338",
        "section": "",
        "instructor": "يوسف محمد مقبول العلياني",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23409",
        "section": "",
        "instructor": "عبدالرحمن فؤاد العامر",
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23516",
        "section": "",
        "instructor": "عاصم بن منصور أباحسين",
        "status": "25 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23948",
        "section": "",
        "instructor": "عبدالعزيز محمد الجبرين",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23949",
        "section": "",
        "instructor": "عبدالرحمن فؤاد العامر",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23950",
        "section": "",
        "instructor": "صالح علي الجوعي",
        "status": "43 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23951",
        "section": "",
        "instructor": "عبدالإله سعود السيف",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23952",
        "section": "",
        "instructor": "عبدالعزيز محمد الجبرين",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23953",
        "section": "",
        "instructor": "عبدالعزيز محمد الجبرين",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "1454",
    "title": "فقه النوازل",
    "sections": [
      {
        "crn": "23625",
        "section": "",
        "instructor": "",
        "status": "9 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23309",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23258",
        "section": "",
        "instructor": "عبدالله فهد السند",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23407",
        "section": "",
        "instructor": "عبدالله فهد السند",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23366",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "18 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23529",
        "section": "",
        "instructor": "احمد سعد الحيد",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23955",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "10 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23956",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "29 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23957",
        "section": "",
        "instructor": "",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23958",
        "section": "",
        "instructor": "",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "23959",
        "section": "",
        "instructor": "",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "1481",
    "title": "فقه أنظمة الأوقاف والعمل الخيري",
    "sections": [
      {
        "crn": "23651",
        "section": "",
        "instructor": "احمد بن فهد حمين الفهد",
        "status": "36 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23918",
        "section": "",
        "instructor": "ياسر بن ابراهيم الخضيري",
        "status": "40 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "1482",
    "title": "مقدمة في فقه المصارف والأسواق",
    "sections": [
      {
        "crn": "23698",
        "section": "",
        "instructor": "",
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23433",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23501",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "11 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "24006",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "1483",
    "title": "فقه الأنشطة العقارية",
    "sections": [
      {
        "crn": "23805",
        "section": "",
        "instructor": "رائد بن عبدالرحمن الشعلان",
        "status": "30 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23794",
        "section": "",
        "instructor": "رائد بن عبدالرحمن الشعلان",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23445",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
        "status": "0 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "1495",
    "title": "البحث العلمي (الفقه)",
    "sections": [
      {
        "crn": "23736",
        "section": "",
        "instructor": "عبدالله فهد السند",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23721",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23813",
        "section": "",
        "instructor": "عبدالحكيم بن مزروع المزروع",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23215",
        "section": "",
        "instructor": "ماجد هديب القحطاني",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23201",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23270",
        "section": "",
        "instructor": "عثمان بن محمد ابا حسين",
        "status": "2 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23425",
        "section": "",
        "instructor": "عبدالمجيد بدر الجويان",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23713",
        "section": "",
        "instructor": "اياس ابراهيم محمد الهزاع",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "23246",
        "section": "",
        "instructor": "عمر محمد العجلان",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "23271",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "2 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "27484",
        "section": "",
        "instructor": "ابراهيم سليمان الزمامي",
        "status": "4 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "27485",
        "section": "",
        "instructor": "عبدالله عبدالعزيز المسند",
        "status": "2 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "27486",
        "section": "",
        "instructor": "ابراهيم سليمان الزمامي",
        "status": "5 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      },
      {
        "crn": "27487",
        "section": "",
        "instructor": "مشاري سليمان ابابطين",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "R",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "27488",
        "section": "",
        "instructor": "يحيى علي كعب العمري",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "T",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "27489",
        "section": "",
        "instructor": "يحيى علي كعب العمري",
        "status": "0 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 1140,
            "endMin": 1190
          }
        ],
        "finals": []
      },
      {
        "crn": "27490",
        "section": "",
        "instructor": "يحيى علي كعب العمري",
        "status": "1 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "2101",
    "title": "فقه العبادات 1",
    "sections": [
      {
        "crn": "11354",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11182",
        "section": "",
        "instructor": "عبدالله خالد الشافي",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11008",
        "section": "",
        "instructor": "",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11268",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11357",
        "section": "",
        "instructor": "",
        "status": "9 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11312",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11300",
        "section": "",
        "instructor": "",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11017",
        "section": "",
        "instructor": "",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11378",
        "section": "",
        "instructor": "",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11384",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "2102",
    "title": "فقه العبادات 2",
    "sections": [
      {
        "crn": "11372",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11297",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11102",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11358",
        "section": "",
        "instructor": "",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11217",
        "section": "",
        "instructor": "",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11251",
        "section": "",
        "instructor": "هشام مزروع المزروع",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11321",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11231",
        "section": "",
        "instructor": "",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21543",
        "section": "",
        "instructor": "",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "21553",
        "section": "",
        "instructor": "خالد عبدالله القحطاني",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "2103",
    "title": "فقه المعاملات المالية",
    "sections": [
      {
        "crn": "11092",
        "section": "",
        "instructor": "",
        "status": "6 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11165",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "0 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11073",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "4 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "2204",
    "title": "فقه الأسرة",
    "sections": [
      {
        "crn": "11192",
        "section": "",
        "instructor": "",
        "status": "12 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11324",
        "section": "",
        "instructor": "",
        "status": "36 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11244",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "11 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "2205",
    "title": "فقه الأطعمة والأيمان والجنايات والحدود",
    "sections": [
      {
        "crn": "11154",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "22 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11039",
        "section": "",
        "instructor": "عبدالمجيد بدر الجويان",
        "status": "13 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11222",
        "section": "",
        "instructor": "",
        "status": "33 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "2306",
    "title": "فرائض",
    "sections": [
      {
        "crn": "11010",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "0 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11371",
        "section": "",
        "instructor": "",
        "status": "18 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11239",
        "section": "",
        "instructor": "",
        "status": "31 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "353",
    "title": "فرائض 2",
    "sections": [
      {
        "crn": "23367",
        "section": "",
        "instructor": "جبران سلمان سحاري",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23539",
        "section": "",
        "instructor": "عبدالله بن صالح المضحي",
        "status": "42 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "25801",
        "section": "",
        "instructor": "جبران سلمان سحاري",
        "status": "39 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "25803",
        "section": "",
        "instructor": "جبران سلمان سحاري",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "432",
    "title": "فقه الجنايات",
    "sections": [
      {
        "crn": "23785",
        "section": "",
        "instructor": "",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23759",
        "section": "",
        "instructor": "اياس ابراهيم محمد الهزاع",
        "status": "2 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23991",
        "section": "",
        "instructor": "احمد حمود المخلفي",
        "status": "0 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23992",
        "section": "",
        "instructor": "",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "442",
    "title": "فقه الحدود والتعزيرات",
    "sections": [
      {
        "crn": "23669",
        "section": "",
        "instructor": "احمد بن عبدالله الشلالي",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23337",
        "section": "",
        "instructor": "احمد بن عبدالله الشلالي",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23993",
        "section": "",
        "instructor": "عبدالرحمن عبدالله عبدالرحمن الراشد",
        "status": "14 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23994",
        "section": "",
        "instructor": "عبدالرحمن عبدالله عبدالرحمن الراشد",
        "status": "0 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": true,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "6122",
    "title": "فقه العقوبات",
    "sections": [
      {
        "crn": "26067",
        "section": "",
        "instructor": "عبدالرحمن ابراهيم العثمان",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-03",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "6124",
    "title": "المھارات القضائیة",
    "sections": [
      {
        "crn": "26071",
        "section": "",
        "instructor": "سعد عبدالعزيز الشويرخ",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "6125",
    "title": "فقه النوازل في العبادات",
    "sections": [
      {
        "crn": "26079",
        "section": "",
        "instructor": "احمد بن عبدالله الشلالي",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50",
      "border": "border-sky-500",
      "text": "text-sky-950",
      "badge": "bg-sky-600"
    }
  },
  {
    "code": "6126",
    "title": "نوازل الأوقاف والعمل الخیري",
    "sections": [
      {
        "crn": "26073",
        "section": "",
        "instructor": "فهد بن عبدالعزيز الداود",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1040,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50",
      "border": "border-purple-500",
      "text": "text-purple-950",
      "badge": "bg-purple-600"
    }
  },
  {
    "code": "6133",
    "title": "النظريات الفقهية",
    "sections": [
      {
        "crn": "26069",
        "section": "",
        "instructor": "محمد بن سعد الحنين",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50",
      "border": "border-teal-500",
      "text": "text-teal-950",
      "badge": "bg-teal-600"
    }
  },
  {
    "code": "7111",
    "title": "نوازل فقه الأسرة",
    "sections": [
      {
        "crn": "26097",
        "section": "",
        "instructor": "عبدالعزيز بن إبراهيم محمد الشبل",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 930,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50",
      "border": "border-orange-500",
      "text": "text-orange-950",
      "badge": "bg-orange-500"
    }
  },
  {
    "code": "7112",
    "title": "معاملات مالية معاصرة",
    "sections": [
      {
        "crn": "26100",
        "section": "",
        "instructor": "سعد تركي الخثلان",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 930,
            "endMin": 1145
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50",
      "border": "border-indigo-500",
      "text": "text-indigo-950",
      "badge": "bg-indigo-600"
    }
  },
  {
    "code": "7113",
    "title": "نوازل العقوبات",
    "sections": [
      {
        "crn": "26099",
        "section": "",
        "instructor": "عبدالرحمن ابراهيم العثمان",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 930,
            "endMin": 1090
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50",
      "border": "border-emerald-500",
      "text": "text-emerald-950",
      "badge": "bg-emerald-600"
    }
  },
  {
    "code": "7151",
    "title": "قضايا فقهية معاصرة",
    "sections": [
      {
        "crn": "26088",
        "section": "",
        "instructor": "عبدالله محمد العمراني",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1040,
            "endMin": 1200
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50",
      "border": "border-amber-500",
      "text": "text-amber-950",
      "badge": "bg-amber-500"
    }
  },
  {
    "code": "7152",
    "title": "النظريات الفقهية",
    "sections": [
      {
        "crn": "26089",
        "section": "",
        "instructor": "محمد بن سعد الحنين",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 930,
            "endMin": 1035
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50",
      "border": "border-rose-500",
      "text": "text-rose-950",
      "badge": "bg-rose-600"
    }
  },
  {
    "code": "1496",
    "title": "التدريب الميداني",
    "sections": [
      {
        "crn": "23276",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23646",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23293",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23583",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23420",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23408",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23752",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23548",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23782",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23593",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23742",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23568",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23451",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23212",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23368",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23678",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23690",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23404",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23394",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23352",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23210",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23540",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "23351",
        "section": "",
        "instructor": "",
        "status": "8 من 8 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1002",
    "title": "التاريخ الوطني",
    "sections": [
      {
        "crn": "10125",
        "section": "",
        "instructor": "منى بنت عبدالعزيز بن محمد العقل",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10030",
        "section": "",
        "instructor": "محمد عبدالرحمن الشيحه",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10031",
        "section": "",
        "instructor": "ضيف الله بن رازن",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10491",
        "section": "",
        "instructor": "سالم اسعد الزارع",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10278",
        "section": "",
        "instructor": "محمد عبدالرحمن الشيحه",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10697",
        "section": "",
        "instructor": "محمد بن سالم الوهابي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10460",
        "section": "",
        "instructor": "ضيف الله بن رازن",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10124",
        "section": "",
        "instructor": "فيصل بن سالم بن محمد الشدقاء",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10261",
        "section": "",
        "instructor": "منى بنت عبدالعزيز بن محمد العقل",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10008",
        "section": "",
        "instructor": "راكان عبدالكريم الاحمدي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10428",
        "section": "",
        "instructor": "غادة بنت عبدالرحمن جلوي المسعود",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10687",
        "section": "",
        "instructor": "راكان عبدالكريم الاحمدي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10260",
        "section": "",
        "instructor": "منى بنت عبدالعزيز بن محمد العقل",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10498",
        "section": "",
        "instructor": "علي عبدالعزيز علي الجليفي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "10528",
        "section": "",
        "instructor": "احمد محمد هزازي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "24207",
        "section": "",
        "instructor": "علي عبدالعزيز علي الجليفي",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "25913",
        "section": "",
        "instructor": "عبدالاله عبدالله الأحمري",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "25914",
        "section": "",
        "instructor": "منى بنت عبدالعزيز بن محمد العقل",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "25915",
        "section": "",
        "instructor": "عبدالاله عبدالله الأحمري",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      },
      {
        "crn": "25916",
        "section": "",
        "instructor": "عبدالاله عبدالله الأحمري",
        "status": "75 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 750,
            "endMin": 840
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1001",
    "title": "أساسيات الذكاء الاصطناعي",
    "sections": [
      {
        "crn": "10838",
        "section": "",
        "instructor": "",
        "status": "104 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10474",
        "section": "",
        "instructor": "",
        "status": "103 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10828",
        "section": "",
        "instructor": "",
        "status": "105 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10765",
        "section": "",
        "instructor": "",
        "status": "105 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10377",
        "section": "",
        "instructor": "محمد عبدالله الجماز",
        "status": "109 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10759",
        "section": "",
        "instructor": "",
        "status": "129 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10712",
        "section": "",
        "instructor": "",
        "status": "77 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10286",
        "section": "",
        "instructor": "",
        "status": "102 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10066",
        "section": "",
        "instructor": "",
        "status": "102 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10242",
        "section": "",
        "instructor": "",
        "status": "100 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10512",
        "section": "",
        "instructor": "محمد ثعيل العتيبي",
        "status": "82 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10593",
        "section": "",
        "instructor": "",
        "status": "129 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "24309",
        "section": "",
        "instructor": "عادل إبراهيم السالم",
        "status": "76 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "24310",
        "section": "",
        "instructor": "ناصر محمد أحمد",
        "status": "129 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "24311",
        "section": "",
        "instructor": "ميلاد محمد التزغدانتي",
        "status": "109 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "24312",
        "section": "",
        "instructor": "ميلاد محمد التزغدانتي",
        "status": "82 من 150 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-01",
            "startMin": 570,
            "endMin": 660
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0110",
    "title": "مبادئ الإحصاء",
    "sections": [
      {
        "crn": "26323",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26838",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26939",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 900,
            "endMin": 1070
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0103",
    "title": "مبادئ إدارة الأعمال",
    "sections": [
      {
        "crn": "26967",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0104",
    "title": "مبادئ الإدارة",
    "sections": [
      {
        "crn": "26330",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26840",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26839",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26940",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0105",
    "title": "إدارة الجودة الشاملة",
    "sections": [
      {
        "crn": "26856",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26862",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0115",
    "title": "إدارة الموارد البشرية",
    "sections": [
      {
        "crn": "26845",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26852",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0205",
    "title": "مبادئ الابتكار وريادة الأعمال",
    "sections": [
      {
        "crn": "26847",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 660,
            "endMin": 770
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26854",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 540,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26964",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 780,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0208",
    "title": "قانون الأعمال",
    "sections": [
      {
        "crn": "26846",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26853",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0290",
    "title": "التدريب الميداني",
    "sections": [
      {
        "crn": "26870",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26887",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26888",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26889",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26890",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26891",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26892",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26893",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0293",
    "title": "تدريب ميداني",
    "sections": [
      {
        "crn": "26894",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27093",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27785",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27786",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27787",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27789",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0294",
    "title": "تدريب ميداني 2",
    "sections": [
      {
        "crn": "26895",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26972",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0298",
    "title": "مشروع التخرج",
    "sections": [
      {
        "crn": "26869",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26871",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26872",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26873",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26874",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26875",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26876",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26877",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26878",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26879",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26880",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26881",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26882",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26883",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26884",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26885",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26886",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0935",
    "title": "الريادة في الأعمال",
    "sections": [
      {
        "crn": "26859",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26865",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0941",
    "title": "السلوك التنظيمي",
    "sections": [
      {
        "crn": "26848",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26855",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0942",
    "title": "إدارة الأعمال الدولية",
    "sections": [
      {
        "crn": "26860",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26866",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 660,
            "endMin": 770
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0104",
    "title": "مبادئ الأعمال المصرفية",
    "sections": [
      {
        "crn": "26858",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26864",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0101",
    "title": "أساسيات أمن المعلومات",
    "sections": [
      {
        "crn": "27057",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26986",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0102",
    "title": "مكونات أنظمة تقنية المعلومات",
    "sections": [
      {
        "crn": "27064",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0104",
    "title": "أساسيات علم التشفير",
    "sections": [
      {
        "crn": "27076",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 780,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0105",
    "title": "مبادئ التصميم في الأمن السيبراني",
    "sections": [
      {
        "crn": "27138",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 780,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0201",
    "title": "ادارة المخاطر",
    "sections": [
      {
        "crn": "27083",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0202",
    "title": "التهديدات السيبرانية",
    "sections": [
      {
        "crn": "27084",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0208",
    "title": "ادارة أمن المعلومات",
    "sections": [
      {
        "crn": "27141",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0209",
    "title": "أمن أنظمة التشغيل",
    "sections": [
      {
        "crn": "27078",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0211",
    "title": "الاختراق الأخلاقي",
    "sections": [
      {
        "crn": "27085",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 780,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0291",
    "title": "مشروع تخرج",
    "sections": [
      {
        "crn": "27087",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27088",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27089",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27090",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27091",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0201",
    "title": "مبادئ التأمين وإدارة المخاطر",
    "sections": [
      {
        "crn": "26843",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26850",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0100",
    "title": "مبادئ المالية",
    "sections": [
      {
        "crn": "26319",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26837",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0102",
    "title": "مبادئ التمويل والاستثمار",
    "sections": [
      {
        "crn": "26861",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26868",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0103",
    "title": "حساب التفاضل والتكامل",
    "sections": [
      {
        "crn": "27165",
        "section": "",
        "instructor": "",
        "status": "15 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0101",
    "title": "فيزياء عامة",
    "sections": [
      {
        "crn": "27166",
        "section": "",
        "instructor": "",
        "status": "15 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 770
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0101",
    "title": "كيمياء غير عضوية",
    "sections": [
      {
        "crn": "27167",
        "section": "",
        "instructor": "",
        "status": "15 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 710
          },
          {
            "day": "U",
            "startMin": 720,
            "endMin": 770
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0102",
    "title": "كيمياء فيزيائية",
    "sections": [
      {
        "crn": "27168",
        "section": "",
        "instructor": "",
        "status": "15 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0103",
    "title": "كيمياء تحليلية",
    "sections": [
      {
        "crn": "27169",
        "section": "",
        "instructor": "",
        "status": "15 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0201",
    "title": "كيمياء عضوية",
    "sections": [
      {
        "crn": "27171",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 770
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0202",
    "title": "طرق التحليل الكهربائي",
    "sections": [
      {
        "crn": "27172",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0203",
    "title": "طرق التحليل الطيفي",
    "sections": [
      {
        "crn": "27173",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0204",
    "title": "كيمياء الحفز والسطوح والغرويات",
    "sections": [
      {
        "crn": "27174",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 720,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0405",
    "title": "كيمياء معالجة المياه",
    "sections": [
      {
        "crn": "27176",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 780,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0011",
    "title": "اللغة الإنجليزية A2",
    "sections": [
      {
        "crn": "25858",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 660,
            "endMin": 830
          },
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26298",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "T",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26834",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "U",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26932",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "R",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "27164",
        "section": "",
        "instructor": "",
        "status": "15 من 15 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 890
          },
          {
            "day": "W",
            "startMin": 720,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "27062",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26983",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0012",
    "title": "اللغة الإنجليزية B1",
    "sections": [
      {
        "crn": "26842",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "R",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26849",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26948",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          },
          {
            "day": "T",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "27170",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "26993",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          },
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0105",
    "title": "الإنجليزية في سوق العمل",
    "sections": [
      {
        "crn": "26857",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26863",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26930",
        "section": "",
        "instructor": "",
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "27004",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0115",
    "title": "محاسبة الزكاة والضريبة 2",
    "sections": [
      {
        "crn": "26912",
        "section": "",
        "instructor": "",
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0201",
    "title": "مبادئ التسويق",
    "sections": [
      {
        "crn": "26308",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26836",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0103",
    "title": "أساسيات الشبكات",
    "sections": [
      {
        "crn": "27060",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26988",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0104",
    "title": "صيانة الحاسب الآلي",
    "sections": [
      {
        "crn": "26999",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 780,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0105",
    "title": "التوجيه والتحويل 1",
    "sections": [
      {
        "crn": "27002",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0207",
    "title": "مراقبة وصيانة الشبكات",
    "sections": [
      {
        "crn": "27007",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0210",
    "title": "أنظمة تشغيل الشبكات",
    "sections": [
      {
        "crn": "27001",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 805,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0212",
    "title": "بروتوكولات الشبكات الواسعة",
    "sections": [
      {
        "crn": "27006",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0213",
    "title": "توصيل الشبكات المحلية",
    "sections": [
      {
        "crn": "27009",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 780,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0216",
    "title": "أمن شبكات الحاسب",
    "sections": [
      {
        "crn": "27075",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "27010",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 780,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0294",
    "title": "تدريب ميداني",
    "sections": [
      {
        "crn": "27029",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27161",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0295",
    "title": "تدريب ميداني 2",
    "sections": [
      {
        "crn": "27026",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27162",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0296",
    "title": "مشروع تخرج",
    "sections": [
      {
        "crn": "27015",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27017",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27018",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27019",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27020",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0297",
    "title": "تدريب ميداني",
    "sections": [
      {
        "crn": "27790",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27791",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27792",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "27793",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0299",
    "title": "تدريب ميداني",
    "sections": [
      {
        "crn": "27028",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0106",
    "title": "تطبيقات الحاسب المتقدمة",
    "sections": [
      {
        "crn": "27152",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0115",
    "title": "أساسيات البرمجة",
    "sections": [
      {
        "crn": "27059",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 720,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26987",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 720,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0116",
    "title": "تطبيقات الحاسب",
    "sections": [
      {
        "crn": "26303",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": []
      },
      {
        "crn": "26835",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": []
      },
      {
        "crn": "26934",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": []
      },
      {
        "crn": "27175",
        "section": "",
        "instructor": "",
        "status": "16 من 16 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": []
      },
      {
        "crn": "26985",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 890
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0117",
    "title": "رياضيات الحاسب",
    "sections": [
      {
        "crn": "27066",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26990",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 720,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0122",
    "title": "البرمجة 1",
    "sections": [
      {
        "crn": "27074",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": []
      },
      {
        "crn": "26998",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 780,
            "endMin": 1010
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0130",
    "title": "مقدمة لقواعد البيانات",
    "sections": [
      {
        "crn": "27150",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0132",
    "title": "أساسيات قواعد البيانات",
    "sections": [
      {
        "crn": "27025",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0133",
    "title": "البرمجة بلغة البايثون",
    "sections": [
      {
        "crn": "27086",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "27013",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0135",
    "title": "تصميم وبرمجة الويب",
    "sections": [
      {
        "crn": "27079",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0210",
    "title": "برمجة انترنت",
    "sections": [
      {
        "crn": "27154",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0211",
    "title": "برمجة انترنت متقدم",
    "sections": [
      {
        "crn": "27157",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 840,
            "endMin": 1070
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0220",
    "title": "برمجة 2",
    "sections": [
      {
        "crn": "27163",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 720,
            "endMin": 950
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0221",
    "title": "برمجة 3",
    "sections": [
      {
        "crn": "27156",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0230",
    "title": "تصميم قواعد البيانات",
    "sections": [
      {
        "crn": "27155",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0231",
    "title": "برمجة قواعد بيانات",
    "sections": [
      {
        "crn": "27158",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0242",
    "title": "إدارة نظم التشغيل",
    "sections": [
      {
        "crn": "27160",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0262",
    "title": "اتجاهات حديثة في تقنية المعلومات",
    "sections": [
      {
        "crn": "26996",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 780,
            "endMin": 950
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0291",
    "title": "مشروع التخرج",
    "sections": [
      {
        "crn": "27092",
        "section": "",
        "instructor": "",
        "status": "3 من 3 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0296",
    "title": "تدريب ميداني",
    "sections": [
      {
        "crn": "27159",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0101",
    "title": "مبادئ المحاسبة المالية",
    "sections": [
      {
        "crn": "25988",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26844",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26851",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 840,
            "endMin": 1010
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "26936",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0104",
    "title": "المحاسبة الحكومية",
    "sections": [
      {
        "crn": "26969",
        "section": "",
        "instructor": "",
        "status": "1 من 1 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0106",
    "title": "ضريبة القيمة المضافة",
    "sections": [
      {
        "crn": "26938",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0107",
    "title": "المحاسبة في المنشآت العامة والمنشآت غير الربحية",
    "sections": [
      {
        "crn": "26963",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0109",
    "title": "محاسبة الزكاة",
    "sections": [
      {
        "crn": "26954",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 590
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0213",
    "title": "استخدام الحاسب في المحاسبة",
    "sections": [
      {
        "crn": "26914",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": []
      },
      {
        "crn": "26929",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0215",
    "title": "تحليل القوائم المالية",
    "sections": [
      {
        "crn": "26913",
        "section": "",
        "instructor": "",
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0216",
    "title": "المراجعة الخارجية",
    "sections": [
      {
        "crn": "26910",
        "section": "",
        "instructor": "",
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0217",
    "title": "المحاسبة المتوسطة 1",
    "sections": [
      {
        "crn": "26955",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 480,
            "endMin": 710
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0218",
    "title": "المحاسبة المتوسطة 2",
    "sections": [
      {
        "crn": "26911",
        "section": "",
        "instructor": "",
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 720,
            "endMin": 890
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0219",
    "title": "مبادئ محاسبة التكاليف والإدارية",
    "sections": [
      {
        "crn": "26961",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "0220",
    "title": "المراجعة الداخلية",
    "sections": [
      {
        "crn": "26958",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "0290",
    "title": "مشروع تخرج",
    "sections": [
      {
        "crn": "26915",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26917",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26918",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26919",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26921",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26922",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26923",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26924",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26925",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "0291",
    "title": "تدريب ميداني",
    "sections": [
      {
        "crn": "26916",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26926",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26927",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "26928",
        "section": "",
        "instructor": "",
        "status": "9 من 9 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "0293",
    "title": "تدريب ميداني 1",
    "sections": [
      {
        "crn": "26971",
        "section": "",
        "instructor": "",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "0102",
    "title": "المهارات المهنية",
    "sections": [
      {
        "crn": "25992",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 840,
            "endMin": 950
          }
        ],
        "finals": []
      },
      {
        "crn": "26335",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 840,
            "endMin": 950
          }
        ],
        "finals": []
      },
      {
        "crn": "26841",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 840,
            "endMin": 950
          }
        ],
        "finals": []
      },
      {
        "crn": "26908",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 840,
            "endMin": 950
          }
        ],
        "finals": []
      },
      {
        "crn": "26909",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 840,
            "endMin": 950
          }
        ],
        "finals": []
      },
      {
        "crn": "26944",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 840,
            "endMin": 950
          }
        ],
        "finals": []
      },
      {
        "crn": "27011",
        "section": "",
        "instructor": "",
        "status": "30 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 720,
            "endMin": 830
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "0101",
    "title": "إدارة الموارد البشرية",
    "sections": [
      {
        "crn": "25984",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "0102",
    "title": "تخطيط وتوظيف الموارد البشرية",
    "sections": [
      {
        "crn": "25995",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "0103",
    "title": "الأنظمة القانونية للموارد البشرية",
    "sections": [
      {
        "crn": "25987",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 510,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "0104",
    "title": "إدارة الرواتب والتعويضات",
    "sections": [
      {
        "crn": "25996",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "0205",
    "title": "تحليل وتصميم الوظائف",
    "sections": [
      {
        "crn": "25994",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 480,
            "endMin": 650
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "0211",
    "title": "إدارة الأداء الوظيفي",
    "sections": [
      {
        "crn": "25990",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 770
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "0212",
    "title": "تطبيقات الحاسب الآلي في إدارة الموارد البشرية",
    "sections": [
      {
        "crn": "25866",
        "section": "",
        "instructor": "",
        "status": "20 من 20 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 660,
            "endMin": 830
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1001",
    "title": "القرآن الكريم",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "10263",
        "section": "",
        "instructor": "",
        "status": "10 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10863",
        "section": "",
        "instructor": "يوسف عبدالرحمن يوسف المسعود",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "10797",
        "section": "",
        "instructor": "",
        "status": "22 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10249",
        "section": "",
        "instructor": "",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10665",
        "section": "",
        "instructor": "يوسف عبدالرحمن يوسف المسعود",
        "status": "35 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "10015",
        "section": "",
        "instructor": "يوسف عبدالرحمن يوسف المسعود",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "10298",
        "section": "",
        "instructor": "",
        "status": "31 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10049",
        "section": "",
        "instructor": "يوسف عبدالرحمن يوسف المسعود",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "10747",
        "section": "",
        "instructor": "",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10001",
        "section": "",
        "instructor": "يوسف عبدالرحمن يوسف المسعود",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "10713",
        "section": "",
        "instructor": "",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "10453",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "10325",
        "section": "",
        "instructor": "",
        "status": "22 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "10131",
        "section": "",
        "instructor": "",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10136",
        "section": "",
        "instructor": "",
        "status": "30 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "10026",
        "section": "",
        "instructor": "عادل صالح الخمعلي",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "22250",
        "section": "",
        "instructor": "",
        "status": "23 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "22899",
        "section": "",
        "instructor": "",
        "status": "10 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1101",
    "title": "التلاوة والحفظ 1",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11066",
        "section": "",
        "instructor": "عبدالمجيد عبدالله الحسين",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "11117",
        "section": "",
        "instructor": "عبدالمجيد عبدالله الحسين",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11193",
        "section": "",
        "instructor": "ناصر عبدالله الحسين",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11072",
        "section": "",
        "instructor": "ناصر عبدالله الحسين",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11005",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "9 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "11021",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11241",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11306",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11374",
        "section": "",
        "instructor": "",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11380",
        "section": "",
        "instructor": "محمد عبدالله الحسين",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1102",
    "title": "التجويد 1",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "11120",
        "section": "",
        "instructor": "عبدالله عمر العمر",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11156",
        "section": "",
        "instructor": "سعد عبدالعزيز الشثري",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11137",
        "section": "",
        "instructor": "سعد عبدالعزيز الشثري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11180",
        "section": "",
        "instructor": "إبراهيم سعيد الدوسري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11276",
        "section": "",
        "instructor": "",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11184",
        "section": "",
        "instructor": "احمد سعد المطيري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11255",
        "section": "",
        "instructor": "",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11337",
        "section": "",
        "instructor": "علي عبدالرحمن النجاشي",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11375",
        "section": "",
        "instructor": "علي عبدالرحمن النجاشي",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11381",
        "section": "",
        "instructor": "",
        "status": "4 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1103",
    "title": "التلاوة والحفظ 2",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11304",
        "section": "",
        "instructor": "",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "11071",
        "section": "",
        "instructor": "ظافر سعد الشهري",
        "status": "7 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "21556",
        "section": "",
        "instructor": "محمد مفضي الشراري",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11085",
        "section": "",
        "instructor": "عبدالرحمن ناصر الشيبان",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11366",
        "section": "",
        "instructor": "عبدالرحمن ناصر الشيبان",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "11195",
        "section": "",
        "instructor": "",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11194",
        "section": "",
        "instructor": "ناصر عبدالله الحسين",
        "status": "1 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11332",
        "section": "",
        "instructor": "ناصر عبدالله الحسين",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "21536",
        "section": "",
        "instructor": "",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "21546",
        "section": "",
        "instructor": "",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1116",
    "title": "القرآن الكريم 1",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23428",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "11 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "23480",
        "section": "",
        "instructor": "اسامه فهد السعيد",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23821",
        "section": "",
        "instructor": "اسامه فهد السعيد",
        "status": "13 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "23679",
        "section": "",
        "instructor": "اسامه فهد السعيد",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "23774",
        "section": "",
        "instructor": "",
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23602",
        "section": "",
        "instructor": "",
        "status": "14 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "23735",
        "section": "",
        "instructor": "",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "23429",
        "section": "",
        "instructor": "عبدالرزاق حامد السلمي",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23823",
        "section": "",
        "instructor": "",
        "status": "20 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "23824",
        "section": "",
        "instructor": "",
        "status": "15 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1117",
    "title": "تفسير آيات الأحكام 1",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "23716",
        "section": "",
        "instructor": "علي عبدالرحمن النجاشي",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23627",
        "section": "",
        "instructor": "علي عبدالرحمن النجاشي",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23512",
        "section": "",
        "instructor": "عبدالعزيز محمد السحيباني",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23674",
        "section": "",
        "instructor": "عبدالعزيز محمد السحيباني",
        "status": "16 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23245",
        "section": "",
        "instructor": "عبدالله ناصر الموسى",
        "status": "20 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23363",
        "section": "",
        "instructor": "عبدالله ناصر الموسى",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23255",
        "section": "",
        "instructor": "",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23703",
        "section": "",
        "instructor": "",
        "status": "21 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23358",
        "section": "",
        "instructor": "عبدالله زيد الزيد",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23677",
        "section": "",
        "instructor": "عبدالله زيد الزيد",
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23831",
        "section": "",
        "instructor": "تركي سعد الهويمل",
        "status": "21 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23832",
        "section": "",
        "instructor": "تركي سعد الهويمل",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1120",
    "title": "علوم القرآن 1",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11035",
        "section": "",
        "instructor": "عبدالله عمر العمر",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11261",
        "section": "",
        "instructor": "عبدالله عمر العمر",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11265",
        "section": "",
        "instructor": "عبدالله عمر العمر",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11364",
        "section": "",
        "instructor": "ظافر سعد الشهري",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11254",
        "section": "",
        "instructor": "ظافر سعد الشهري",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11159",
        "section": "",
        "instructor": "محمد عبدالله الشدي",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21537",
        "section": "",
        "instructor": "",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21547",
        "section": "",
        "instructor": "",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1151",
    "title": "القرآن الكريم 2",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23750",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "23397",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "23257",
        "section": "",
        "instructor": "اسامه فهد السعيد",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "23734",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "26126",
        "section": "",
        "instructor": "الوليد محمد الخضيري",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "26127",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "26128",
        "section": "",
        "instructor": "",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "26130",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1152",
    "title": "تفسير آيات الأحكام 2",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "23400",
        "section": "",
        "instructor": "احمد عبدالله العبدالكريم",
        "status": "2 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23415",
        "section": "",
        "instructor": "دخيل عبدالله الدخيل",
        "status": "12 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23333",
        "section": "",
        "instructor": "اسامه احمد الباتلي",
        "status": "10 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23295",
        "section": "",
        "instructor": "اسامه احمد الباتلي",
        "status": "2 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23684",
        "section": "",
        "instructor": "اسامه احمد الباتلي",
        "status": "4 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23272",
        "section": "",
        "instructor": "عبدالرحمن عبدالوهاب عبداللطيف المهيدب",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24186",
        "section": "",
        "instructor": "عبدالرحمن عبدالوهاب عبداللطيف المهيدب",
        "status": "9 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24197",
        "section": "",
        "instructor": "",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24198",
        "section": "",
        "instructor": "",
        "status": "12 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "118",
    "title": "تلاوة القرآن 1",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11106",
        "section": "",
        "instructor": "",
        "status": "23 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1204",
    "title": "التلاوة والحفظ 3",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11175",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "11206",
        "section": "",
        "instructor": "عبدالملك احمد المسعود",
        "status": "24 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "11018",
        "section": "",
        "instructor": "ناصر عبدالله الحسين",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "22234",
        "section": "",
        "instructor": "",
        "status": "32 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "11007",
        "section": "",
        "instructor": "ناصر هزاع المطرفي",
        "status": "29 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "11350",
        "section": "",
        "instructor": "ناصر عبدالله الحسين",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1205",
    "title": "التلاوة والحفظ 4",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11107",
        "section": "",
        "instructor": "معاذ عبدالله تركستاني",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "11243",
        "section": "",
        "instructor": "عبدالرحمن ناصر الشيبان",
        "status": "25 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11033",
        "section": "",
        "instructor": "",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "11351",
        "section": "",
        "instructor": "عبدالرحمن ناصر الشيبان",
        "status": "22 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1216",
    "title": "القرآن الكريم 3",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23438",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "23435",
        "section": "",
        "instructor": "عبدالرحمن عبدالوهاب عبداللطيف المهيدب",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "23218",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "23361",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "20 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "23851",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "26144",
        "section": "",
        "instructor": "",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "26145",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "26147",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "26148",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "26149",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "26150",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1218",
    "title": "علوم القرآن",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "23840",
        "section": "",
        "instructor": "",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23381",
        "section": "",
        "instructor": "",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23467",
        "section": "",
        "instructor": "",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23202",
        "section": "",
        "instructor": "",
        "status": "2 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23484",
        "section": "",
        "instructor": "",
        "status": "8 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23586",
        "section": "",
        "instructor": "عبدالعزيز محمد السحيباني",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23853",
        "section": "",
        "instructor": "",
        "status": "3 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1221",
    "title": "علوم القرآن 2",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11298",
        "section": "",
        "instructor": "إبراهيم محمد دومري",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11260",
        "section": "",
        "instructor": "إبراهيم محمد دومري",
        "status": "22 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11144",
        "section": "",
        "instructor": "ظافر سعد الشهري",
        "status": "11 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11317",
        "section": "",
        "instructor": "",
        "status": "23 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "123",
    "title": "تلاوة القرآن 3",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11133",
        "section": "",
        "instructor": "",
        "status": "24 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "124",
    "title": "تلاوة القرآن 4",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11333",
        "section": "",
        "instructor": "",
        "status": "22 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1240",
    "title": "تفسير آيات الاعتقاد 1",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11062",
        "section": "",
        "instructor": "عبدالرحمن ناصر الشيبان",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11203",
        "section": "",
        "instructor": "عبدالرحمن ناصر الشيبان",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11168",
        "section": "",
        "instructor": "فهد فرج الجهني",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11100",
        "section": "",
        "instructor": "إبراهيم سعيد الدوسري",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11349",
        "section": "",
        "instructor": "إبراهيم سعيد الدوسري",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11061",
        "section": "",
        "instructor": "",
        "status": "28 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "125",
    "title": "تلاوة القرآن 5",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11313",
        "section": "",
        "instructor": "",
        "status": "23 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1251",
    "title": "القرآن الكريم 4",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23562",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "23818",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "18 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "23396",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23537",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "20 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "23704",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "26151",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "26152",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "26153",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "18 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "26154",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "26155",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "28 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "26156",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "28 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "26157",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "26158",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "127",
    "title": "توجيه القراءات",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "11443",
        "section": "",
        "instructor": "",
        "status": "27 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1306",
    "title": "التلاوة والحفظ 5",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11099",
        "section": "",
        "instructor": "",
        "status": "10 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "11391",
        "section": "",
        "instructor": "",
        "status": "18 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "11392",
        "section": "",
        "instructor": "يحيى محمد الفيفي",
        "status": "24 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "R",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "11135",
        "section": "",
        "instructor": "عادل صالح الخمعلي",
        "status": "22 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1312",
    "title": "مدخل إلى علم القراءات",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "21562",
        "section": "",
        "instructor": "",
        "status": "14 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11041",
        "section": "",
        "instructor": "رياض علي القحطاني",
        "status": "25 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11323",
        "section": "",
        "instructor": "يحيى محمد الفيفي",
        "status": "9 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11214",
        "section": "",
        "instructor": "يحيى محمد الفيفي",
        "status": "23 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1313",
    "title": "التجويد 2",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "11164",
        "section": "",
        "instructor": "محمد مفضي الشراري",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1314",
    "title": "التلاوة والحفظ 6",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11286",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1315",
    "title": "علوم القرآن 3",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11060",
        "section": "",
        "instructor": "رياض علي القحطاني",
        "status": "32 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1316",
    "title": "أصول القراءات السبع",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "11095",
        "section": "",
        "instructor": "احمد سعد المطيري",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1317",
    "title": "تفسير آيات الاعتقاد 2",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11287",
        "section": "",
        "instructor": "محمد مفضي الشراري",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1318",
    "title": "تاريخ التفسير ومناهجه",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11020",
        "section": "",
        "instructor": "عبدالرحمن عبدالوهاب عبداللطيف المهيدب",
        "status": "31 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "132",
    "title": "تلاوة القرآن 2",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11362",
        "section": "",
        "instructor": "",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1341",
    "title": "تفسير آيات الأحكام",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11011",
        "section": "",
        "instructor": "صالح عبدالرحمن الدرويش",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11096",
        "section": "",
        "instructor": "صالح عبدالرحمن الدرويش",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11001",
        "section": "",
        "instructor": "محمد فرحان الهواملة",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11259",
        "section": "",
        "instructor": "محمد عبدالله الوزره الدوسري",
        "status": "18 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1342",
    "title": "تفسير آيات القيم والأخلاق والأداب",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11004",
        "section": "",
        "instructor": "محمد عبدالله الشدي",
        "status": "13 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11326",
        "section": "",
        "instructor": "محمد عبدالله الشدي",
        "status": "3 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11393",
        "section": "",
        "instructor": "",
        "status": "19 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11341",
        "section": "",
        "instructor": "سعد عبدالعزيز الشثري",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1351",
    "title": "القرآن الكريم 5",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23815",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23213",
        "section": "",
        "instructor": "تركي سعد الهويمل",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "23800",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "23737",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "23632",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "23248",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "40 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "23872",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "19 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "26159",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "26160",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "37 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "26161",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "16 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "26162",
        "section": "",
        "instructor": "تركي عبدالله سليمان المحيذيف",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "26163",
        "section": "",
        "instructor": "",
        "status": "44 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "26164",
        "section": "",
        "instructor": "",
        "status": "41 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "26165",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1352",
    "title": "القرآن الكريم 6",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23621",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "23485",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "29 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "23767",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "23707",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      },
      {
        "crn": "23871",
        "section": "",
        "instructor": "اسامه احمد الباتلي",
        "status": "34 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "23385",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "37 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "26168",
        "section": "",
        "instructor": "",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "26169",
        "section": "",
        "instructor": "عبدالرزاق حامد السلمي",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "26172",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "26173",
        "section": "",
        "instructor": "",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "26174",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "32 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "26175",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1419",
    "title": "التلاوة والحفظ 7",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "11394",
        "section": "",
        "instructor": "رياض علي القحطاني",
        "status": "29 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1420",
    "title": "علوم القرآن 4",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11395",
        "section": "",
        "instructor": "رياض علي القحطاني",
        "status": "32 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1421",
    "title": "إعجاز القرآن",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11396",
        "section": "",
        "instructor": "عبدالله حمود العماج",
        "status": "27 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1422",
    "title": "أصول القراءات الثلاث",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "11397",
        "section": "",
        "instructor": "ناصر هزاع المطرفي",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1423",
    "title": "قواعد التفسير",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11398",
        "section": "",
        "instructor": "ناصر محمد العشوان",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1424",
    "title": "أصول التفسير",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11399",
        "section": "",
        "instructor": "ناصر هزاع المطرفي",
        "status": "26 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1425",
    "title": "تفسير آيات الاعتقاد 3",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11400",
        "section": "",
        "instructor": "عبدالله حمود العماج",
        "status": "31 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1426",
    "title": "التفسير الموضوعي",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11401",
        "section": "",
        "instructor": "فهد متعب الدوسري",
        "status": "24 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "144",
    "title": "غريب القرآن",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11470",
        "section": "",
        "instructor": "عبدالله حمود العماج",
        "status": "7 من 10 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1451",
    "title": "القرآن الكريم 7",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23552",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "23809",
        "section": "",
        "instructor": "",
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "23600",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "23892",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "32 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23899",
        "section": "",
        "instructor": "عبدالرزاق حامد السلمي",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      },
      {
        "crn": "23900",
        "section": "",
        "instructor": "",
        "status": "42 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "23901",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": []
      },
      {
        "crn": "26189",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "22 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "26191",
        "section": "",
        "instructor": "عبدالله ناصر الموسى",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "26193",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "26194",
        "section": "",
        "instructor": "",
        "status": "37 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "26195",
        "section": "",
        "instructor": "عبدالرزاق حامد السلمي",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1456",
    "title": "القرآن الكريم 8",
    "college": "quran",
    "department": "quran_recitation",
    "sections": [
      {
        "crn": "23766",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "28 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "23581",
        "section": "",
        "instructor": "عبدالرحمن يوسف الشبل",
        "status": "29 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23306",
        "section": "",
        "instructor": "عبدالرحمن علي الريس",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "23921",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "33 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": []
      },
      {
        "crn": "23922",
        "section": "",
        "instructor": "",
        "status": "35 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": []
      },
      {
        "crn": "23923",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "36 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": []
      },
      {
        "crn": "23926",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": []
      },
      {
        "crn": "26198",
        "section": "",
        "instructor": "عبدالملك ابراهيم التميمي",
        "status": "37 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": []
      },
      {
        "crn": "26200",
        "section": "",
        "instructor": "عبدالله عبدالرحمن الشثري",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": []
      },
      {
        "crn": "26201",
        "section": "",
        "instructor": "",
        "status": "31 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": []
      },
      {
        "crn": "26202",
        "section": "",
        "instructor": "عبدالعزيز محمد التركي",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "146",
    "title": "مناهج المفسرين",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11148",
        "section": "",
        "instructor": "محمد مفضي الشراري",
        "status": "25 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1493",
    "title": "خبرة ميدانية 2",
    "college": "quran",
    "department": "quran_general",
    "sections": [
      {
        "crn": "11082",
        "section": "",
        "instructor": "",
        "status": "6 من 6 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "158",
    "title": "مشروع التخرج",
    "college": "quran",
    "department": "quran_general",
    "sections": [
      {
        "crn": "11119",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11339",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11291",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11115",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11134",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11242",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11038",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11147",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11200",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11174",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11257",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11152",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11190",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11309",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11355",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11179",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11170",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11288",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11330",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11289",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "10999",
        "section": "",
        "instructor": "",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "166",
    "title": "أصول القراءات",
    "college": "quran",
    "department": "qiraat",
    "sections": [
      {
        "crn": "11445",
        "section": "",
        "instructor": "",
        "status": "27 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "167",
    "title": "التفسير العلمي",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11444",
        "section": "",
        "instructor": "",
        "status": "28 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "174",
    "title": "التفسير الإجمالي",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11320",
        "section": "",
        "instructor": "عبدالله عبدالعزيز الدغيثر",
        "status": "21 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "176",
    "title": "إعجاز القرآن",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11101",
        "section": "",
        "instructor": "",
        "status": "21 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "192",
    "title": "تاريخ التفسير",
    "college": "quran",
    "department": "tafsir",
    "sections": [
      {
        "crn": "11225",
        "section": "",
        "instructor": "محمد مفضي الشراري",
        "status": "26 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1001",
    "title": "المهارات اللغوية",
    "college": "arabic",
    "department": "arabic_general",
    "sections": [
      {
        "crn": "10857",
        "section": "",
        "instructor": "ابراهيم بن سليمان المطرودي",
        "status": "29 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10679",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالعزيز المقبل",
        "status": "50 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10129",
        "section": "",
        "instructor": "عبدالله بن ماجد المهنا",
        "status": "32 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10854",
        "section": "",
        "instructor": "عبدالله عبدالرحمن العيدان",
        "status": "42 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10860",
        "section": "",
        "instructor": "خليل بن ابراهيم العباس",
        "status": "45 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "U",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10251",
        "section": "",
        "instructor": "احمد ابراهيم صالح الطويان",
        "status": "33 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10565",
        "section": "",
        "instructor": "ابراهيم بن سليمان المطرودي",
        "status": "37 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10044",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالعزيز المقبل",
        "status": "44 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "M",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10618",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "46 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10746",
        "section": "",
        "instructor": "عبدالله بن ماجد المهنا",
        "status": "25 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10323",
        "section": "",
        "instructor": "محمد عبدالستار علي ابو زيد",
        "status": "29 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10148",
        "section": "",
        "instructor": "عبدالله بن مبارك أبودجين",
        "status": "31 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "T",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10596",
        "section": "",
        "instructor": "عبدالله بن ثاني الرويلي",
        "status": "58 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10169",
        "section": "",
        "instructor": "عبدالله بن مبارك أبودجين",
        "status": "29 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10821",
        "section": "",
        "instructor": "ناصر بن محمد بن ناصر كريري",
        "status": "31 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10581",
        "section": "",
        "instructor": "احمد ابراهيم صالح الطويان",
        "status": "61 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10086",
        "section": "",
        "instructor": "فارس عبدالعزيز عبدالرحمن العبيد",
        "status": "27 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      },
      {
        "crn": "10510",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "40 من 75 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 1230,
            "endMin": 1280
          },
          {
            "day": "W",
            "startMin": 1285,
            "endMin": 1335
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-05-31",
            "startMin": 570,
            "endMin": 660
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1103",
    "title": "النحو 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22471",
        "section": "",
        "instructor": "عبدالله بن ثاني الرويلي",
        "status": "28 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22354",
        "section": "",
        "instructor": "عبدالله بن سالم الدوسري",
        "status": "7 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22401",
        "section": "",
        "instructor": "عبدالله بن مبارك أبودجين",
        "status": "19 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22445",
        "section": "",
        "instructor": "عبدالرحمن بن صالح السلوم",
        "status": "44 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22499",
        "section": "",
        "instructor": "عبدالله بن سالم الدوسري",
        "status": "13 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 555
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1106",
    "title": "الدلالة والمعجم",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22310",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "27 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 860,
            "endMin": 990
          }
        ]
      },
      {
        "crn": "22320",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "18 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22434",
        "section": "",
        "instructor": "",
        "status": "7 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 560,
            "endMin": 665
          }
        ]
      },
      {
        "crn": "22505",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "37 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22508",
        "section": "",
        "instructor": "",
        "status": "8 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 555
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1107",
    "title": "الصرف 1",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22447",
        "section": "",
        "instructor": "ابراهيم بن ناصر الشقاري",
        "status": "40 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 860,
            "endMin": 990
          }
        ]
      },
      {
        "crn": "22410",
        "section": "",
        "instructor": "خليل بن ابراهيم العباس",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 860,
            "endMin": 990
          }
        ]
      },
      {
        "crn": "22291",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالله الخضيري",
        "status": "25 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1116",
    "title": "النحو1",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "23700",
        "section": "",
        "instructor": "محمد بن عبدالله الحجيلان",
        "status": "1 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23508",
        "section": "",
        "instructor": "سليمان عبدالله النتيفي",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23547",
        "section": "",
        "instructor": "عبدالعزيز علي احمد الغامدي",
        "status": "13 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23430",
        "section": "",
        "instructor": "عبدالعزيز علي احمد الغامدي",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23211",
        "section": "",
        "instructor": "سليمان عبدالله النتيفي",
        "status": "17 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23398",
        "section": "",
        "instructor": "ماجد مقبل الخضيري",
        "status": "7 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23591",
        "section": "",
        "instructor": "عبدالله عبدالرحمن العيدان",
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23232",
        "section": "",
        "instructor": "",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23835",
        "section": "",
        "instructor": "ابراهيم بن ناصر الشقاري",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23836",
        "section": "",
        "instructor": "اشرف طه خالد صقر",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 480,
            "endMin": 600
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1151",
    "title": "النحو 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "23574",
        "section": "",
        "instructor": "",
        "status": "20 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23371",
        "section": "",
        "instructor": "فارس عبدالعزيز عبدالرحمن العبيد",
        "status": "5 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24192",
        "section": "",
        "instructor": "محمد عمار درين",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "W",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24203",
        "section": "",
        "instructor": "ايمن السيد احمد بيومي",
        "status": "24 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1205",
    "title": "النحو 3",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22279",
        "section": "",
        "instructor": "ايمن السيد احمد بيومي",
        "status": "38 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22413",
        "section": "",
        "instructor": "عبدالعزيز علي احمد الغامدي",
        "status": "42 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22290",
        "section": "",
        "instructor": "محمد بن سعد الشواي",
        "status": "44 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22491",
        "section": "",
        "instructor": "محمد بن سعد الشواي",
        "status": "41 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22556",
        "section": "",
        "instructor": "عبدالرحمن بن محمد العمار",
        "status": "36 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22402",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "42 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 555
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1208",
    "title": "النحو 4",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22483",
        "section": "",
        "instructor": "عبدالرحمن بن صالح السلوم",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22522",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "44 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22390",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "40 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 560,
            "endMin": 665
          }
        ]
      },
      {
        "crn": "22558",
        "section": "",
        "instructor": "عبدالرحمن بن محمد العمار",
        "status": "39 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22377",
        "section": "",
        "instructor": "عبدالرحمن بن صالح السلوم",
        "status": "34 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 615,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1209",
    "title": "العروض",
    "college": "arabic",
    "department": "arabic_prosody",
    "sections": [
      {
        "crn": "22397",
        "section": "",
        "instructor": "لؤي البدر العتيبي",
        "status": "29 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 560,
            "endMin": 665
          }
        ]
      },
      {
        "crn": "22341",
        "section": "",
        "instructor": "لؤي البدر العتيبي",
        "status": "41 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 860,
            "endMin": 990
          }
        ]
      },
      {
        "crn": "22359",
        "section": "",
        "instructor": "اشرف طه خالد صقر",
        "status": "31 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 505,
            "endMin": 610
          }
        ]
      },
      {
        "crn": "22548",
        "section": "",
        "instructor": "لؤي البدر العتيبي",
        "status": "44 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 860,
            "endMin": 990
          }
        ]
      },
      {
        "crn": "22436",
        "section": "",
        "instructor": "محمد احمد بلال الصديق",
        "status": "28 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 560,
            "endMin": 665
          }
        ]
      },
      {
        "crn": "22429",
        "section": "",
        "instructor": "محمد احمد بلال الصديق",
        "status": "26 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 555
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1210",
    "title": "الصرف 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22517",
        "section": "",
        "instructor": "عبدالله بن سالم الدوسري",
        "status": "30 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 615,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "22470",
        "section": "",
        "instructor": "محمد حمدنا الله رملي",
        "status": "25 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22355",
        "section": "",
        "instructor": "عبدالله بن سالم الدوسري",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-17",
            "startMin": 560,
            "endMin": 665
          }
        ]
      },
      {
        "crn": "22328",
        "section": "",
        "instructor": "اشرف طه خالد صقر",
        "status": "36 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22318",
        "section": "",
        "instructor": "عبدالله بن سالم الدوسري",
        "status": "41 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22417",
        "section": "",
        "instructor": "عبدالله بن سالم الدوسري",
        "status": "38 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 560,
            "endMin": 665
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1214",
    "title": "علم اللغة 2",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22353",
        "section": "",
        "instructor": "ممدوح ابراهيم محمود محمد",
        "status": "38 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 560,
            "endMin": 665
          }
        ]
      },
      {
        "crn": "22439",
        "section": "",
        "instructor": "محمد حمدنا الله رملي",
        "status": "32 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22476",
        "section": "",
        "instructor": "حمدي سلطان حسن",
        "status": "35 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 555
          }
        ]
      },
      {
        "crn": "22456",
        "section": "",
        "instructor": "محمد احمد بلال الصديق",
        "status": "42 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22457",
        "section": "",
        "instructor": "محمد احمد بلال الصديق",
        "status": "28 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 560,
            "endMin": 665
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1311",
    "title": "النحو 5",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22492",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "38 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 805,
            "endMin": 910
          }
        ]
      },
      {
        "crn": "22330",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "39 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22666",
        "section": "",
        "instructor": "احمد ابراهيم صالح الطويان",
        "status": "49 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 805,
            "endMin": 910
          }
        ]
      },
      {
        "crn": "22431",
        "section": "",
        "instructor": "",
        "status": "49 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1313",
    "title": "النحو6",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22460",
        "section": "",
        "instructor": "عبدالرحمن بن صالح السلوم",
        "status": "29 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22661",
        "section": "",
        "instructor": "ايمن السيد احمد بيومي",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 670,
            "endMin": 800
          }
        ]
      },
      {
        "crn": "22571",
        "section": "",
        "instructor": "عبدالرحمن بن صالح السلوم",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22347",
        "section": "",
        "instructor": "خليل بن ابراهيم العباس",
        "status": "45 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1315",
    "title": "تاريخ النحو وأصوله",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22352",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "37 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "U",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 940,
            "endMin": 1045
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1316",
    "title": "مدخل إلى علم اللغة الحاسوبي",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22432",
        "section": "",
        "instructor": "ممدوح ابراهيم محمود محمد",
        "status": "45 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1317",
    "title": "التطبيقات الصوتية",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22477",
        "section": "",
        "instructor": "ممدوح ابراهيم محمود محمد",
        "status": "48 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1319",
    "title": "المهارات الإعرابية",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22412",
        "section": "",
        "instructor": "محمد عبدالستار علي ابو زيد",
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 670,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "22564",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 750,
            "endMin": 800
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1320",
    "title": "القضايا النحوية",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22421",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1321",
    "title": "الصرف 3",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22427",
        "section": "",
        "instructor": "محمد بن سعد الشواي",
        "status": "37 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1322",
    "title": "التطبيقات الدلالية",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22582",
        "section": "",
        "instructor": "سليمان عمر السحيباني",
        "status": "45 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1326",
    "title": "التطبيقات الصرفية 1",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22369",
        "section": "",
        "instructor": "لؤي البدر العتيبي",
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1327",
    "title": "البحث التطبيقي",
    "college": "arabic",
    "department": "arabic_general",
    "sections": [
      {
        "crn": "22614",
        "section": "",
        "instructor": "محمد بن عبدالله الحجيلان",
        "status": "1 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22615",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالله الخضيري",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22494",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالله الخضيري",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22616",
        "section": "",
        "instructor": "فارس عبدالعزيز عبدالرحمن العبيد",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22617",
        "section": "",
        "instructor": "عبدالعزيز بن محمد الحربي",
        "status": "2 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22325",
        "section": "",
        "instructor": "احمد ابراهيم صالح الطويان",
        "status": "2 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1330",
    "title": "صناعة المعجم",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22293",
        "section": "",
        "instructor": "",
        "status": "48 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1332",
    "title": "الصرف",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22663",
        "section": "",
        "instructor": "",
        "status": "40 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 750,
            "endMin": 800
          }
        ]
      },
      {
        "crn": "22563",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "49 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 995,
            "endMin": 1045
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1335",
    "title": "تطبيقات العروض والقافية",
    "college": "arabic",
    "department": "arabic_prosody",
    "sections": [
      {
        "crn": "22443",
        "section": "",
        "instructor": "",
        "status": "35 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 750,
            "endMin": 800
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1336",
    "title": "فقه اللغة",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22541",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 860,
            "endMin": 910
          }
        ]
      },
      {
        "crn": "22346",
        "section": "",
        "instructor": "حمدي سلطان حسن",
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 860,
            "endMin": 910
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1337",
    "title": "النقد اللغوي",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22331",
        "section": "",
        "instructor": "ممدوح ابراهيم محمود محمد",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 805,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1340",
    "title": "البحث التطبيقي 1",
    "college": "arabic",
    "department": "arabic_general",
    "sections": [
      {
        "crn": "22634",
        "section": "",
        "instructor": "ناصر بن محمد بن ناصر كريري",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22599",
        "section": "",
        "instructor": "عبدالرحمن بن صالح السلوم",
        "status": "1 من 5 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22600",
        "section": "",
        "instructor": "بدر ناصر الجبر",
        "status": "1 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22631",
        "section": "",
        "instructor": "سعيد بن خلف الغياثات الدوسري",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22632",
        "section": "",
        "instructor": "أحمد بن محمد العضيب",
        "status": "3 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22633",
        "section": "",
        "instructor": "ناصر بن محمد بن ناصر كريري",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1342",
    "title": "المعالجة الآلية للغة العربية",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22329",
        "section": "",
        "instructor": "حمدي سلطان حسن",
        "status": "40 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 670,
            "endMin": 800
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1347",
    "title": "القافية وتطبيقاتها",
    "college": "arabic",
    "department": "arabic_prosody",
    "sections": [
      {
        "crn": "22442",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 940,
            "endMin": 990
          }
        ]
      },
      {
        "crn": "22545",
        "section": "",
        "instructor": "",
        "status": "46 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 940,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1419",
    "title": "المهارات الأعرابية 1",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22487",
        "section": "",
        "instructor": "محمد بن سعد الشواي",
        "status": "39 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 670,
            "endMin": 800
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1425",
    "title": "المهارات الأعرابية 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22585",
        "section": "",
        "instructor": "محمد بن سعد الشواي",
        "status": "49 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1428",
    "title": "فقة اللغة 1",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22484",
        "section": "",
        "instructor": "لؤي البدر العتيبي",
        "status": "30 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1429",
    "title": "التطبيقات النحوية 1",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22327",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          },
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 670,
            "endMin": 800
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1430",
    "title": "التطبيقات النحوية",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22596",
        "section": "",
        "instructor": "محمد احمد بلال الصديق",
        "status": "49 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1431",
    "title": "توصيف اللغة العربية",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22581",
        "section": "",
        "instructor": "حمدي سلطان حسن",
        "status": "42 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1432",
    "title": "فقة اللغة 2",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22574",
        "section": "",
        "instructor": "حمدي سلطان حسن",
        "status": "37 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1433",
    "title": "التطبيقات النحوية 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22586",
        "section": "",
        "instructor": "محمد حمدنا الله رملي",
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1434",
    "title": "التصويب اللغوي 1",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22425",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "40 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 805,
            "endMin": 910
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1438",
    "title": "التطبيقات النحوية",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22319",
        "section": "",
        "instructor": "",
        "status": "40 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 805,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1439",
    "title": "الصرف 4",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22575",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "36 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 860,
            "endMin": 990
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1441",
    "title": "التصويب اللغوي 2",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22583",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1443",
    "title": "التطبيقات الصرفية 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22584",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالله الخضيري",
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1447",
    "title": "مشروع التخرج",
    "college": "arabic",
    "department": "arabic_general",
    "sections": [
      {
        "crn": "22619",
        "section": "",
        "instructor": "خالد بن سليمان المليفي",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22620",
        "section": "",
        "instructor": "عبدالعزيز بن صالح العمري",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22621",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "4 من 4 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1448",
    "title": "التدريب التعاوني",
    "college": "arabic",
    "department": "arabic_general",
    "sections": [
      {
        "crn": "22659",
        "section": "",
        "instructor": "بدر ناصر الجبر",
        "status": "3 من 10 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22769",
        "section": "",
        "instructor": "بدر ناصر الجبر",
        "status": "9 من 10 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22773",
        "section": "",
        "instructor": "بدر ناصر الجبر",
        "status": "9 من 10 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22775",
        "section": "",
        "instructor": "بدر ناصر الجبر",
        "status": "9 من 10 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "22777",
        "section": "",
        "instructor": "بدر ناصر الجبر",
        "status": "7 من 10 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1449",
    "title": "القافية وتطبيقاتها",
    "college": "arabic",
    "department": "arabic_prosody",
    "sections": [
      {
        "crn": "22298",
        "section": "",
        "instructor": "",
        "status": "45 من 50 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-17",
            "startMin": 805,
            "endMin": 910
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "201",
    "title": "النحو التطبيقي",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "26548",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "20 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 1140,
            "endMin": 1190
          },
          {
            "day": "R",
            "startMin": 1230,
            "endMin": 1280
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "2101",
    "title": "النحو التطبيقي 1",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "11230",
        "section": "",
        "instructor": "محمد عمار درين",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11104",
        "section": "",
        "instructor": "عبدالرحمن بن عبدالعزيز المقبل",
        "status": "1 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11299",
        "section": "",
        "instructor": "ايمن السيد احمد بيومي",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11036",
        "section": "",
        "instructor": "عبدالله بن ثاني الرويلي",
        "status": "2 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11328",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11016",
        "section": "",
        "instructor": "عبدالله بن ثاني الرويلي",
        "status": "3 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11000",
        "section": "",
        "instructor": "ماجد مقبل الخضيري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11322",
        "section": "",
        "instructor": "سعيد بن خلف الغياثات الدوسري",
        "status": "5 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11379",
        "section": "",
        "instructor": "عبدالعزيز صالح الرميحي",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11385",
        "section": "",
        "instructor": "ماجد مقبل الخضيري",
        "status": "2 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "2102",
    "title": "النحو التطبيقي 2",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "11111",
        "section": "",
        "instructor": "احمد ابراهيم صالح الطويان",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11169",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11123",
        "section": "",
        "instructor": "محمد بن عبدالله الحجيلان",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11140",
        "section": "",
        "instructor": "ابراهيم بن عبدالعزيز الجريبة",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11055",
        "section": "",
        "instructor": "فارس عبدالعزيز عبدالرحمن العبيد",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11218",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11221",
        "section": "",
        "instructor": "محمد حمدنا الله رملي",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11132",
        "section": "",
        "instructor": "محمد عمار درين",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "21544",
        "section": "",
        "instructor": "عبدالعزيز صالح الرميحي",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21554",
        "section": "",
        "instructor": "محمد حمدنا الله رملي",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "245",
    "title": "علم اللغة 1",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22408",
        "section": "",
        "instructor": "سليمان عمر السحيباني",
        "status": "38 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 750,
            "endMin": 855
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "274",
    "title": "الصرف 3",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22532",
        "section": "",
        "instructor": "محمد عبدالستار علي ابو زيد",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 750,
            "endMin": 855
          }
        ]
      },
      {
        "crn": "22299",
        "section": "",
        "instructor": "",
        "status": "38 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 615,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "305",
    "title": "علم اللغة 3",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22473",
        "section": "",
        "instructor": "سليمان عمر السحيباني",
        "status": "26 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 615,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "325",
    "title": "الصرف 4",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22362",
        "section": "",
        "instructor": "محمد عبدالستار علي ابو زيد",
        "status": "28 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 505,
            "endMin": 610
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "376",
    "title": "علم اللغة 4",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22375",
        "section": "",
        "instructor": "لؤي البدر العتيبي",
        "status": "26 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 615,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "386",
    "title": "العروض 2",
    "college": "arabic",
    "department": "arabic_prosody",
    "sections": [
      {
        "crn": "22629",
        "section": "",
        "instructor": "عبدالله فيحان العتيبي",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 615,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "22338",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 615,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "407",
    "title": "علم اللغة 5",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22520",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "22 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 505,
            "endMin": 610
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "417",
    "title": "النحو 7",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22339",
        "section": "",
        "instructor": "احمد محمد الجندي",
        "status": "23 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "W",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 505,
            "endMin": 610
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "458",
    "title": "الإحصاء اللغوي",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22426",
        "section": "",
        "instructor": "يحيى علي عريشي",
        "status": "21 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 505,
            "endMin": 610
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "468",
    "title": "تطبيقات نحوية",
    "college": "arabic",
    "department": "arabic_grammar",
    "sections": [
      {
        "crn": "22292",
        "section": "",
        "instructor": "محمد عبدالستار علي ابو زيد",
        "status": "18 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "U",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 505,
            "endMin": 610
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "478",
    "title": "علم اللغة 6",
    "college": "arabic",
    "department": "arabic_linguistics",
    "sections": [
      {
        "crn": "22313",
        "section": "",
        "instructor": "منصور سعيد أبوراس",
        "status": "14 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 505,
            "endMin": 610
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1101",
    "title": "توحيد المعرفة والإثبات",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11047",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11263",
        "section": "",
        "instructor": "معتز منصور الونيس",
        "status": "6 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11285",
        "section": "",
        "instructor": "طلال فواز الشمري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11012",
        "section": "",
        "instructor": "معتز منصور الونيس",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11305",
        "section": "",
        "instructor": "محمد فيصل السلطان",
        "status": "9 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11365",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "M",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11032",
        "section": "",
        "instructor": "محمد فيصل السلطان",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11093",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11377",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "8 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11383",
        "section": "",
        "instructor": "طلال فواز الشمري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1102",
    "title": "توحيد القصد والطلب",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11211",
        "section": "",
        "instructor": "",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11118",
        "section": "",
        "instructor": "درع سلطان الدرع",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11252",
        "section": "",
        "instructor": "عبدالرحمن احمد المسيب",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11336",
        "section": "",
        "instructor": "فهد علي المساعد",
        "status": "8 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11177",
        "section": "",
        "instructor": "صالح محمد صالح العيدان",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11281",
        "section": "",
        "instructor": "صالح محمد صالح العيدان",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11250",
        "section": "",
        "instructor": "فهد محمد السليم",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11069",
        "section": "",
        "instructor": "درع سلطان الدرع",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "21540",
        "section": "",
        "instructor": "فهد علي المساعد",
        "status": "6 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21550",
        "section": "",
        "instructor": "عبدالرحمن احمد المسيب",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1121",
    "title": "فرق 1",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11331",
        "section": "",
        "instructor": "",
        "status": "3 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11344",
        "section": "",
        "instructor": "سعد عبدالله الماجد",
        "status": "4 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11089",
        "section": "",
        "instructor": "محمد فيصل السلطان",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11198",
        "section": "",
        "instructor": "فهد علي المساعد",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11215",
        "section": "",
        "instructor": "محمد فيصل السلطان",
        "status": "5 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11086",
        "section": "",
        "instructor": "خالد ناصر سعيد آل حسين",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11143",
        "section": "",
        "instructor": "",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11067",
        "section": "",
        "instructor": "خالد ناصر سعيد آل حسين",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "U",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21541",
        "section": "",
        "instructor": "خالد ناصر سعيد آل حسين",
        "status": "14 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "R",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21551",
        "section": "",
        "instructor": "عبدالرحمن عبدالله التركي",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "U",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "115",
    "title": "الأصول العقدية لدعوة الشيخ محمد بن عبدالوهاب",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11053",
        "section": "",
        "instructor": "علي محمد قيراط",
        "status": "27 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1151",
    "title": "العقيدة 1",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "23432",
        "section": "",
        "instructor": "عبدالرحمن عبدالله الشدي",
        "status": "13 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23522",
        "section": "",
        "instructor": "أحمد عبدالله التويجري",
        "status": "19 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23592",
        "section": "",
        "instructor": "محمد فيصل السلطان",
        "status": "8 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23597",
        "section": "",
        "instructor": "محمد فيصل السلطان",
        "status": "4 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23283",
        "section": "",
        "instructor": "عبدالرحمن احمد المسيب",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23353",
        "section": "",
        "instructor": "عبدالرحمن احمد المسيب",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "R",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24189",
        "section": "",
        "instructor": "محمد ناصر السحيباني",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24190",
        "section": "",
        "instructor": "إبراهيم عبدالله الجربوع",
        "status": "18 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "T",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "24201",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "10 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          },
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1203",
    "title": "النبوة",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11224",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11325",
        "section": "",
        "instructor": "خالد عبدالعزيز الجماز",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11346",
        "section": "",
        "instructor": "عبدالرحمن عبدالله الشدي",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11353",
        "section": "",
        "instructor": "خالد عبدالعزيز الجماز",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11249",
        "section": "",
        "instructor": "",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11282",
        "section": "",
        "instructor": "خالد عبدالعزيز الجماز",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1204",
    "title": "القدر واليوم الآخر",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11227",
        "section": "",
        "instructor": "أحمد محمد الوذيناني",
        "status": "21 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11220",
        "section": "",
        "instructor": "محمد ناصر السحيباني",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "M",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11052",
        "section": "",
        "instructor": "عبدالرحمن عبدالله الشدي",
        "status": "14 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "T",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11013",
        "section": "",
        "instructor": "محمد ناصر السحيباني",
        "status": "30 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 450,
            "endMin": 500
          },
          {
            "day": "M",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1220",
    "title": "الأمن الفكري",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11273",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11219",
        "section": "",
        "instructor": "سعد عبدالله الماجد",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11210",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11070",
        "section": "",
        "instructor": "خالد ناصر سعيد آل حسين",
        "status": "11 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11308",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "13 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11233",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11340",
        "section": "",
        "instructor": "أحمد عبدالله التويجري",
        "status": "15 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "21552",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 505,
            "endMin": 555
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1305",
    "title": "مسائل عقدية 1",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11050",
        "section": "",
        "instructor": "أنس عبدالله بن سنان",
        "status": "4 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11307",
        "section": "",
        "instructor": "فهد محمد السليم",
        "status": "16 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11280",
        "section": "",
        "instructor": "عبدالله محمد السند",
        "status": "16 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11064",
        "section": "",
        "instructor": "فهد محمد السليم",
        "status": "23 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1310",
    "title": "أصول الرد على المخالفين في توحيد المعرفة والاثبات",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11240",
        "section": "",
        "instructor": "فهد محمد السليم",
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1311",
    "title": "أصول الرد على المخالفين في توحيد القصد والطلب",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11256",
        "section": "",
        "instructor": "سليمان محمد السدلان",
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1312",
    "title": "قواعد في الأسماء والصفات",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11189",
        "section": "",
        "instructor": "حسن موسى العسيري",
        "status": "27 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1313",
    "title": "مسائل عقدية 2",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11187",
        "section": "",
        "instructor": "معتز منصور الونيس",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1314",
    "title": "فرق 2",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11181",
        "section": "",
        "instructor": "خالد عبدالعزيز الجماز",
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1315",
    "title": "المذاهب والتيارات المعاصرة 2",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11302",
        "section": "",
        "instructor": "خالد عبدالعزيز الجماز",
        "status": "31 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1316",
    "title": "أديان 2",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11284",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1317",
    "title": "الجدل والمنطق",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11216",
        "section": "",
        "instructor": "حافظ موسى محمد الحكمي",
        "status": "27 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1331",
    "title": "المذاهب والتيارات المعاصرة 1",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11014",
        "section": "",
        "instructor": "سعد هليل الزويهري",
        "status": "16 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "R",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11209",
        "section": "",
        "instructor": "سعد هليل الزويهري",
        "status": "17 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "11081",
        "section": "",
        "instructor": "سعد هليل الزويهري",
        "status": "7 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "11094",
        "section": "",
        "instructor": "عبدالله عايض القحطاني",
        "status": "24 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "R",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "1341",
    "title": "أديان 1",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11185",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "10 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11293",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "26 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11126",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "29 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 450,
            "endMin": 500
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 450,
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11296",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11334",
        "section": "",
        "instructor": "طلال فواز الشمري",
        "status": "24 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 600,
            "endMin": 720
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "1351",
    "title": "العقيدة 3",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "23757",
        "section": "",
        "instructor": "عبدالله عايض القحطاني",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23520",
        "section": "",
        "instructor": "فهد علي المساعد",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23269",
        "section": "",
        "instructor": "فهد علي المساعد",
        "status": "12 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23599",
        "section": "",
        "instructor": "عبدالله عايض القحطاني",
        "status": "7 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23247",
        "section": "",
        "instructor": "درع سلطان الدرع",
        "status": "30 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23204",
        "section": "",
        "instructor": "فهد سليمان الفهيد",
        "status": "2 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23626",
        "section": "",
        "instructor": "عبدالله عايض القحطاني",
        "status": "9 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23347",
        "section": "",
        "instructor": "فهد علي المساعد",
        "status": "16 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "R",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25011",
        "section": "",
        "instructor": "عبدالله عايض القحطاني",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25012",
        "section": "",
        "instructor": "أنس عبدالله بن سنان",
        "status": "19 من 35 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25013",
        "section": "",
        "instructor": "أنس عبدالله بن سنان",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "1418",
    "title": "أصول الرد على المخالفين في توحيد الأسماء والصفات",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11426",
        "section": "",
        "instructor": "",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "U",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "1419",
    "title": "أصول الرد على المخالفين في القدر واليوم الآخر",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11427",
        "section": "",
        "instructor": "محمد ناصر السحيباني",
        "status": "19 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "T",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "1420",
    "title": "أصول الرد على المخالفين في مسائل الإيمان والصحابة والإمامة",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11428",
        "section": "",
        "instructor": "طلال فواز الشمري",
        "status": "13 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "M",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-07",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  },
  {
    "code": "1421",
    "title": "النوازل العقدية",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11429",
        "section": "",
        "instructor": "حافظ موسى محمد الحكمي",
        "status": "23 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 750,
            "endMin": 800
          },
          {
            "day": "W",
            "startMin": 805,
            "endMin": 855
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 780,
            "endMin": 900
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-pink-50 dark:bg-pink-950/60",
      "border": "border-pink-500 dark:border-pink-400",
      "text": "text-pink-950 dark:text-pink-100",
      "badge": "bg-pink-600 dark:bg-pink-500"
    }
  },
  {
    "code": "1422",
    "title": "فرق 3",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11430",
        "section": "",
        "instructor": "حسام إبراهيم الورهي",
        "status": "20 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "T",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-08",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-lime-50 dark:bg-lime-950/60",
      "border": "border-lime-600 dark:border-lime-400",
      "text": "text-lime-950 dark:text-lime-100",
      "badge": "bg-lime-600 dark:bg-lime-500"
    }
  },
  {
    "code": "1423",
    "title": "الفلاسفة وأهل الكلام",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11431",
        "section": "",
        "instructor": "عبدالرحمن عبدالله التركي",
        "status": "14 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "U",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "U",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-13",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-violet-50 dark:bg-violet-950/60",
      "border": "border-violet-500 dark:border-violet-400",
      "text": "text-violet-950 dark:text-violet-100",
      "badge": "bg-violet-600 dark:bg-violet-500"
    }
  },
  {
    "code": "1424",
    "title": "المذاهب والتيارات المعاصرة 3",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11432",
        "section": "",
        "instructor": "فهد سعد المقرن",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "W",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-indigo-50 dark:bg-indigo-950/60",
      "border": "border-indigo-500 dark:border-indigo-400",
      "text": "text-indigo-950 dark:text-indigo-100",
      "badge": "bg-indigo-600 dark:bg-indigo-500"
    }
  },
  {
    "code": "1425",
    "title": "أديان 3",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11433",
        "section": "",
        "instructor": "حسن موسى العسيري",
        "status": "17 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 860,
            "endMin": 910
          },
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 930,
            "endMin": 1050
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-emerald-50 dark:bg-emerald-950/60",
      "border": "border-emerald-500 dark:border-emerald-400",
      "text": "text-emerald-950 dark:text-emerald-100",
      "badge": "bg-emerald-600 dark:bg-emerald-500"
    }
  },
  {
    "code": "1456",
    "title": "الأديان والمذاهب والفرق",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "23423",
        "section": "",
        "instructor": "حسام إبراهيم الورهي",
        "status": "5 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23373",
        "section": "",
        "instructor": "سعد هليل الزويهري",
        "status": "7 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "U",
            "date": "2027-06-06",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23983",
        "section": "",
        "instructor": "عجلان محمد العجلان",
        "status": "21 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-09",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23984",
        "section": "",
        "instructor": "عجلان محمد العجلان",
        "status": "15 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "R",
            "startMin": 615,
            "endMin": 665
          },
          {
            "day": "R",
            "startMin": 670,
            "endMin": 720
          }
        ],
        "finals": [
          {
            "day": "R",
            "date": "2027-06-10",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23986",
        "section": "",
        "instructor": "أنس عبدالله بن سنان",
        "status": "40 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "T",
            "startMin": 505,
            "endMin": 555
          },
          {
            "day": "T",
            "startMin": 560,
            "endMin": 610
          }
        ],
        "finals": [
          {
            "day": "M",
            "date": "2027-06-14",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23987",
        "section": "",
        "instructor": "سعد هليل الزويهري",
        "status": "23 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "W",
            "startMin": 560,
            "endMin": 610
          },
          {
            "day": "W",
            "startMin": 615,
            "endMin": 665
          }
        ],
        "finals": [
          {
            "day": "T",
            "date": "2027-06-15",
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23988",
        "section": "",
        "instructor": "أنس عبدالله بن سنان",
        "status": "9 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [
          {
            "day": "M",
            "startMin": 940,
            "endMin": 990
          },
          {
            "day": "M",
            "startMin": 995,
            "endMin": 1045
          }
        ],
        "finals": [
          {
            "day": "W",
            "date": "2027-06-16",
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      }
    ],
    "color": {
      "bg": "bg-amber-50 dark:bg-amber-950/60",
      "border": "border-amber-500 dark:border-amber-400",
      "text": "text-amber-950 dark:text-amber-100",
      "badge": "bg-amber-500 dark:bg-amber-500"
    }
  },
  {
    "code": "1493",
    "title": "خبرة ميدانية 2 (العقيدة)",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11167",
        "section": "",
        "instructor": "أحمد عبدالله التويجري",
        "status": "6 من 6 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11146",
        "section": "",
        "instructor": "عجلان محمد العجلان",
        "status": "6 من 6 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11160",
        "section": "",
        "instructor": "",
        "status": "6 من 6 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-rose-50 dark:bg-rose-950/60",
      "border": "border-rose-500 dark:border-rose-400",
      "text": "text-rose-950 dark:text-rose-100",
      "badge": "bg-rose-600 dark:bg-rose-500"
    }
  },
  {
    "code": "158",
    "title": "مشروع التخرج (العقيدة)",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11151",
        "section": "",
        "instructor": "عبدالرحمن عبدالله الشدي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11153",
        "section": "",
        "instructor": "فهد محمد السليم",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11274",
        "section": "",
        "instructor": "فهد محمد السليم",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11127",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11271",
        "section": "",
        "instructor": "بدر ابراهيم الوهيبي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11142",
        "section": "",
        "instructor": "عبدالله عايض القحطاني",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11278",
        "section": "",
        "instructor": "أحمد عبدالله التويجري",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11275",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11253",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11077",
        "section": "",
        "instructor": "خالد عبدالعزيز الجماز",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11108",
        "section": "",
        "instructor": "حسن موسى العسيري",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11246",
        "section": "",
        "instructor": "سلطان راشد الغنيم",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11139",
        "section": "",
        "instructor": "أنس عبدالله بن سنان",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11006",
        "section": "",
        "instructor": "حافظ موسى محمد الحكمي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11155",
        "section": "",
        "instructor": "حافظ موسى محمد الحكمي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11044",
        "section": "",
        "instructor": "حسام إبراهيم الورهي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11279",
        "section": "",
        "instructor": "حسام إبراهيم الورهي",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11090",
        "section": "",
        "instructor": "صالح محمد صالح العيدان",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      },
      {
        "crn": "11172",
        "section": "",
        "instructor": "صالح محمد صالح العيدان",
        "status": "2 من 2 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-sky-50 dark:bg-sky-950/60",
      "border": "border-sky-500 dark:border-sky-400",
      "text": "text-sky-950 dark:text-sky-100",
      "badge": "bg-sky-600 dark:bg-sky-500"
    }
  },
  {
    "code": "177",
    "title": "الجمع بين الشرع والقدر",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11463",
        "section": "",
        "instructor": "محمد إسماعيل رياني",
        "status": "25 من 25 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-purple-50 dark:bg-purple-950/60",
      "border": "border-purple-500 dark:border-purple-400",
      "text": "text-purple-950 dark:text-purple-100",
      "badge": "bg-purple-600 dark:bg-purple-500"
    }
  },
  {
    "code": "184",
    "title": "فرق باطنية",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11267",
        "section": "",
        "instructor": "عبدالرحمن احمد المسيب",
        "status": "26 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-teal-50 dark:bg-teal-950/60",
      "border": "border-teal-500 dark:border-teal-400",
      "text": "text-teal-950 dark:text-teal-100",
      "badge": "bg-teal-600 dark:bg-teal-500"
    }
  },
  {
    "code": "193",
    "title": "أديان",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11465",
        "section": "",
        "instructor": "صالح محمد صالح العيدان",
        "status": "4 من 5 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-orange-50 dark:bg-orange-950/60",
      "border": "border-orange-500 dark:border-orange-400",
      "text": "text-orange-950 dark:text-orange-100",
      "badge": "bg-orange-500 dark:bg-orange-500"
    }
  },
  {
    "code": "195",
    "title": "تيارات إلحادية",
    "college": "usul_uddin",
    "department": "aqeedah",
    "sections": [
      {
        "crn": "11141",
        "section": "",
        "instructor": "عجلان محمد العجلان",
        "status": "23 من 30 هو عدد المقاعد المتبقي.",
        "isClosed": false,
        "meetings": [],
        "finals": []
      }
    ],
    "color": {
      "bg": "bg-cyan-50 dark:bg-cyan-950/60",
      "border": "border-cyan-500 dark:border-cyan-400",
      "text": "text-cyan-950 dark:text-cyan-100",
      "badge": "bg-cyan-600 dark:bg-cyan-500"
    }
  }
];

export const INITIAL_COURSES: Course[] = [];
