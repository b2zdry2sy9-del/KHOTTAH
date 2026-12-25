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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "instructor": "",
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "instructor": "",
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23461",
        "section": "",
        "instructor": "عيسى علي السهيمي",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23497",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23533",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "crn": "23262",
        "section": "",
        "instructor": "عبدالعزيز سعد الحقباني",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23769",
        "section": "",
        "instructor": "عمر عوض الشهراني",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23340",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23535",
        "section": "",
        "instructor": "بدر بن محمد الحمدان",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23399",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23318",
        "section": "",
        "instructor": "احمد بن هزاع الهزاع",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24999",
        "section": "",
        "instructor": "محمد ابراهيم الشامي",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25000",
        "section": "",
        "instructor": "المثنى عبدالعزيز الجربا",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "crn": "23495",
        "section": "",
        "instructor": "فيصل خالد المبدل",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
      },
      {
        "crn": "23498",
        "section": "",
        "instructor": "محمد فهد الزريقي",
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23705",
        "section": "",
        "instructor": "مسفر هادي علي ال دواس",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23635",
        "section": "",
        "instructor": "محمد ابراهيم الشامي",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23439",
        "section": "",
        "instructor": "عبدالرحمن محمد عبدالله العوض",
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "instructor": "سعد محمد الزعاقي",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "instructor": "سعد محمد الزعاقي",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "instructor": "سعد محمد الزعاقي",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "instructor": "سعد محمد الزعاقي",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23470",
        "section": "",
        "instructor": "عبدالله عثمان السنيدي",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23325",
        "section": "",
        "instructor": "ياسر عوض معيض القحطاني",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23929",
        "section": "",
        "instructor": "احمد بن نجيب السويلم",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23444",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23942",
        "section": "",
        "instructor": "حمد عامر البسام",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23292",
        "section": "",
        "instructor": "حمد عامر البسام",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23943",
        "section": "",
        "instructor": "عيسى علي السهيمي",
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23616",
        "section": "",
        "instructor": "هشام محمد السعيد",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23235",
        "section": "",
        "instructor": "احمد محمد السراح",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23225",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23285",
        "section": "",
        "instructor": "محمد صالح بن سعيد",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23505",
        "section": "",
        "instructor": "ناصر محمد المقبل",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "30 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11157",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "37 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "43 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "44 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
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
            "endMin": 570
          }
        ]
      },
      {
        "crn": "11068",
        "section": "",
        "instructor": "Saad Abdullah Saad BinMutrib",
        "status": "48 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "crn": "23275",
        "section": "",
        "instructor": "",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23490",
        "section": "",
        "instructor": "",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23820",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23377",
        "section": "",
        "instructor": "",
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23454",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23675",
        "section": "",
        "instructor": "",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "24004",
        "section": "",
        "instructor": "",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "25006",
        "section": "",
        "instructor": "",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23739",
        "section": "",
        "instructor": "",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23795",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23324",
        "section": "",
        "instructor": "",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23206",
        "section": "",
        "instructor": "فهاد عبدالرحمن الملحم",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23296",
        "section": "",
        "instructor": "عبدالله احمد محمد المنيعي",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23559",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23289",
        "section": "",
        "instructor": "عبدالرحمن صالح السحيباني",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23259",
        "section": "",
        "instructor": "عمر عبدالعزيز الغديان",
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23487",
        "section": "",
        "instructor": "فهد عبدالعزيز الكثيري",
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 480,
            "endMin": 600
          }
        ]
      },
      {
        "crn": "23266",
        "section": "",
        "instructor": "عبدالرحمن سعد الحيد",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "12 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "22 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "23 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "27 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "37 من 55 هو عدد المقاعد المتبقي.",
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
        "crn": "24194",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "36 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "38 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "33 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "28 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23687",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23799",
        "section": "",
        "instructor": "تميم عثمان السلوم",
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "crn": "23770",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23464",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "29 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 55 هو عدد المقاعد المتبقي.",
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
        "crn": "23494",
        "section": "",
        "instructor": "عبدالرحمن سعد الحيد",
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23226",
        "section": "",
        "instructor": "عبدالله عبدالرحمن بخاري",
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "crn": "23208",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "49 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "39 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "34 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23518",
        "section": "",
        "instructor": "مصعب بن عبدالله الخنين",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23465",
        "section": "",
        "instructor": "ماجد عبدالرحمن آل فريان",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 780,
            "endMin": 900
          }
        ]
      },
      {
        "crn": "23612",
        "section": "",
        "instructor": "احمد بن عبدالله الشلالي",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 1140,
            "endMin": 1260
          }
        ]
      },
      {
        "crn": "24000",
        "section": "",
        "instructor": "ناصر سعد العصفور",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "35 من 35 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23950",
        "section": "",
        "instructor": "صالح علي الجوعي",
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "crn": "23366",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "crn": "23955",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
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
            "startMin": 630,
            "endMin": 750
          }
        ]
      },
      {
        "crn": "23956",
        "section": "",
        "instructor": "فراس خالد عبدالعزيز الغنام",
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
            "startMin": 930,
            "endMin": 1050
          }
        ]
      },
      {
        "crn": "23445",
        "section": "",
        "instructor": "احمد بن عيسى العلي",
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23201",
        "section": "",
        "instructor": "عيسى بن سليمان العيسى",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23713",
        "section": "",
        "instructor": "اياس ابراهيم محمد الهزاع",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23246",
        "section": "",
        "instructor": "عمر محمد العجلان",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "23271",
        "section": "",
        "instructor": "زيد عبدالله آل قرون",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
        "isClosed": false,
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
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "27489",
        "section": "",
        "instructor": "يحيى علي كعب العمري",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "27490",
        "section": "",
        "instructor": "يحيى علي كعب العمري",
        "status": "13 من 13 هو عدد المقاعد المتبقي.",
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
        "crn": "11182",
        "section": "",
        "instructor": "عبدالله خالد الشافي",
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
        "crn": "11297",
        "section": "",
        "instructor": "محمد سعود الخميس",
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "17 من 45 هو عدد المقاعد المتبقي.",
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
            "startMin": 600,
            "endMin": 720
          }
        ]
      },
      {
        "crn": "11165",
        "section": "",
        "instructor": "فهد علي الأحيدب",
        "status": "27 من 50 هو عدد المقاعد المتبقي.",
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
        "crn": "11073",
        "section": "",
        "instructor": "فهد علي الأحيدب",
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
        "status": "44 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "48 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "47 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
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
        "crn": "11371",
        "section": "",
        "instructor": "",
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "50 من 50 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
        "status": "40 من 40 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "55 من 55 هو عدد المقاعد المتبقي.",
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
        "status": "45 من 45 هو عدد المقاعد المتبقي.",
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
            "day": "U",
            "startMin": 1040,
            "endMin": 1145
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
  }
];

export const INITIAL_COURSES: Course[] = [];
