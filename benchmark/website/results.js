const benchmark = {
  "model": "GPT-6.3 Astra",
  "dataset": "CT-RATE",
  "date": "December 2026",
  "scans": 100,
  "metrics": [
    {
      "name": "CE-F1",
      "group": "Extractor-Based Matching",
      "n": 100,
      "values": [
        "57.04",
        "55.57"
      ],
      "unit": "points",
      "featured": true,
      "note": "Windowed agreement across 18 labels. Structured − simple: −1.47 points (95% interval: −4.39 to +1.51)."
    },
    {
      "name": "CRG",
      "group": "Extractor-Based Matching",
      "n": 100,
      "values": [
        "46.69",
        "46.39"
      ],
      "unit": "points"
    },
    {
      "name": "Label precision",
      "group": "Extractor-Based Matching",
      "n": 100,
      "values": [
        "68.05",
        "63.08"
      ],
      "unit": "points"
    },
    {
      "name": "Label recall",
      "group": "Extractor-Based Matching",
      "n": 100,
      "values": [
        "54.01",
        "56.75"
      ],
      "unit": "points"
    },
    {
      "name": "F1RadGraph (partial)",
      "group": "Extractor-Based Matching",
      "n": 100,
      "values": [
        "10.65",
        "10.79"
      ],
      "unit": "points"
    },
    {
      "name": "RaTEScore",
      "group": "Extractor-Based Matching",
      "n": 100,
      "values": [
        "56.88",
        "59.52"
      ],
      "unit": "points"
    },
    {
      "name": "GREEN",
      "group": "LLM-as-Judge",
      "n": 100,
      "values": [
        "23.36",
        "24.07"
      ],
      "unit": "points",
      "featured": true,
      "note": "Includes 21 judgments retried with adjusted decoding."
    },
    {
      "name": "CRIMSON",
      "group": "LLM-as-Judge",
      "n": 93,
      "values": [
        "9.23",
        "6.65"
      ],
      "unit": "points",
      "featured": true,
      "note": "93 paired scans. Nine judgments reused predicted finding IDs in all three attempts and were excluded as missing."
    },
    {
      "name": "CT-FineBench",
      "group": "LLM-as-Judge",
      "n": 95,
      "values": [
        "35.69",
        "35.57"
      ],
      "unit": "points",
      "featured": true,
      "note": "All 95 scans with published questions · 2,376 questions per prompt."
    },
    {
      "name": "BLEU-1",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "25.11",
        "34.46"
      ],
      "unit": "points",
      "featured": true,
      "note": "Corpus-level unigram overlap with the English reference reports."
    },
    {
      "name": "BLEU-2",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "12.19",
        "16.95"
      ],
      "unit": "points"
    },
    {
      "name": "BLEU-3",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "5.31",
        "7.55"
      ],
      "unit": "points"
    },
    {
      "name": "BLEU-4",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "2.40",
        "3.45"
      ],
      "unit": "points"
    },
    {
      "name": "METEOR",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "13.99",
        "17.80"
      ],
      "unit": "points"
    },
    {
      "name": "ROUGE-L",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "12.78",
        "13.66"
      ],
      "unit": "points"
    },
    {
      "name": "CIDEr",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "0.44",
        "1.00"
      ],
      "unit": "points"
    },
    {
      "name": "BERTScore F1",
      "group": "Text Similarity",
      "n": 100,
      "values": [
        "83.53",
        "83.61"
      ],
      "unit": "points"
    },
    {
      "name": "Time",
      "group": "Median per report",
      "n": 100,
      "values": [
        "145",
        "179"
      ],
      "unit": "seconds",
      "featured": true,
      "note": "Median seconds per report. Some sessions ran concurrently."
    },
    {
      "name": "Image attachments",
      "group": "Median per report",
      "n": 100,
      "values": [
        "16",
        "21.5"
      ],
      "unit": "count"
    },
    {
      "name": "Tool calls",
      "group": "Median per report",
      "n": 100,
      "values": [
        "26",
        "33"
      ],
      "unit": "count"
    },
    {
      "name": "read",
      "group": "Calls per 100 reports",
      "n": 100,
      "values": [
        "1653",
        "2224"
      ],
      "unit": "count"
    },
    {
      "name": "shell",
      "group": "Calls per 100 reports",
      "n": 100,
      "values": [
        "761",
        "981"
      ],
      "unit": "count"
    },
    {
      "name": "patch",
      "group": "Calls per 100 reports",
      "n": 100,
      "values": [
        "231",
        "191"
      ],
      "unit": "count"
    },
    {
      "name": "All tools",
      "group": "Calls per 100 reports",
      "n": 100,
      "values": [
        "2645",
        "3396"
      ],
      "unit": "count"
    }
  ],
  "behavior": [
    {
      "group": "Agent behavior",
      "name": "Viewed axial images",
      "n": 100,
      "unit": "sessions",
      "values": [
        100,
        100
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Viewed coronal images",
      "n": 100,
      "unit": "sessions",
      "values": [
        87,
        98
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Viewed sagittal images",
      "n": 100,
      "unit": "sessions",
      "values": [
        94,
        100
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Viewed curved or oblique reconstructions",
      "n": 100,
      "unit": "sessions",
      "values": [
        2,
        4
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Rendered more views between image reads",
      "n": 100,
      "unit": "sessions",
      "values": [
        98,
        98
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Analyzed voxel values or geometry in a region of interest",
      "n": 100,
      "unit": "sessions",
      "values": [
        67,
        81
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Reported a size in mm or cm",
      "n": 100,
      "unit": "sessions",
      "values": [
        63,
        63
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Printed a physical dimension computed from pixels",
      "n": 100,
      "unit": "sessions",
      "values": [
        9,
        15
      ]
    }
  ]
};
