const benchmark = {
  "model": "GPT-6.3 Astra",
  "dataset": "CT-RATE",
  "date": "December 2026",
  "scans": 500,
  "metrics": [
    {
      "name": "CE-F1",
      "group": "Extractor-Based Matching",
      "n": 500,
      "values": [
        "59.59",
        "58.42"
      ],
      "unit": "points",
      "featured": true,
      "note": "Windowed agreement across 18 labels. Structured − simple: −1.16 points (95% interval: −2.41 to +0.12)."
    },
    {
      "name": "CRG",
      "group": "Extractor-Based Matching",
      "n": 500,
      "values": [
        "48.18",
        "47.92"
      ],
      "unit": "points"
    },
    {
      "name": "Label precision",
      "group": "Extractor-Based Matching",
      "n": 500,
      "values": [
        "71.17",
        "66.33"
      ],
      "unit": "points"
    },
    {
      "name": "Label recall",
      "group": "Extractor-Based Matching",
      "n": 500,
      "values": [
        "55.98",
        "58.42"
      ],
      "unit": "points"
    },
    {
      "name": "F1RadGraph (partial)",
      "group": "Extractor-Based Matching",
      "n": 500,
      "values": [
        "10.29",
        "10.94"
      ],
      "unit": "points"
    },
    {
      "name": "RaTEScore",
      "group": "Extractor-Based Matching",
      "n": 500,
      "values": [
        "57.27",
        "59.77"
      ],
      "unit": "points"
    },
    {
      "name": "GREEN",
      "group": "LLM-as-Judge",
      "n": 500,
      "values": [
        "23.99",
        "25.71"
      ],
      "unit": "points",
      "featured": true,
      "note": "78 judgments required adjusted decoding, including two that needed a third attempt."
    },
    {
      "name": "CRIMSON",
      "group": "LLM-as-Judge",
      "n": 483,
      "values": [
        "8.31",
        "3.35"
      ],
      "unit": "points",
      "featured": true,
      "note": "483 paired scans. 21 judgments failed validation after three attempts and were treated as missing."
    },
    {
      "name": "CT-FineBench",
      "group": "LLM-as-Judge",
      "n": 469,
      "values": [
        "36.29",
        "36.82"
      ],
      "unit": "points",
      "featured": true,
      "note": "All 469 scans with published questions · 11,856 questions per prompt."
    },
    {
      "name": "BLEU-1",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "25.17",
        "34.44"
      ],
      "unit": "points",
      "featured": true,
      "note": "Corpus-level unigram overlap with the English reference reports."
    },
    {
      "name": "BLEU-2",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "12.22",
        "16.82"
      ],
      "unit": "points"
    },
    {
      "name": "BLEU-3",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "5.40",
        "7.48"
      ],
      "unit": "points"
    },
    {
      "name": "BLEU-4",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "2.44",
        "3.50"
      ],
      "unit": "points"
    },
    {
      "name": "METEOR",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "14.17",
        "17.66"
      ],
      "unit": "points"
    },
    {
      "name": "ROUGE-L",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "12.85",
        "13.63"
      ],
      "unit": "points"
    },
    {
      "name": "CIDEr",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "0.21",
        "0.71"
      ],
      "unit": "points"
    },
    {
      "name": "BERTScore F1",
      "group": "Text Similarity",
      "n": 500,
      "values": [
        "83.57",
        "83.64"
      ],
      "unit": "points"
    },
    {
      "name": "Time",
      "group": "Median per report",
      "n": 500,
      "values": [
        "133",
        "159"
      ],
      "unit": "seconds",
      "featured": true,
      "note": "Median seconds per report. Some sessions ran concurrently."
    },
    {
      "name": "Image attachments",
      "group": "Median per report",
      "n": 500,
      "values": [
        "16",
        "22"
      ],
      "unit": "count"
    },
    {
      "name": "Tool calls",
      "group": "Median per report",
      "n": 500,
      "values": [
        "25",
        "33"
      ],
      "unit": "count"
    },
    {
      "name": "read",
      "group": "Total calls across 500 reports",
      "n": 500,
      "values": [
        "8031",
        "11075"
      ],
      "unit": "count"
    },
    {
      "name": "shell",
      "group": "Total calls across 500 reports",
      "n": 500,
      "values": [
        "3656",
        "4739"
      ],
      "unit": "count"
    },
    {
      "name": "patch",
      "group": "Total calls across 500 reports",
      "n": 500,
      "values": [
        "1218",
        "1087"
      ],
      "unit": "count"
    },
    {
      "name": "All tools",
      "group": "Total calls across 500 reports",
      "n": 500,
      "values": [
        "12905",
        "16901"
      ],
      "unit": "count"
    }
  ],
  "behavior": [
    {
      "group": "Agent behavior",
      "name": "Viewed axial images",
      "n": 200,
      "unit": "sessions",
      "values": [
        200,
        200
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Viewed coronal images",
      "n": 200,
      "unit": "sessions",
      "values": [
        175,
        195
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Viewed sagittal images",
      "n": 200,
      "unit": "sessions",
      "values": [
        190,
        200
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Viewed curved or oblique reconstructions",
      "n": 200,
      "unit": "sessions",
      "values": [
        2,
        6
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Rendered more views between image reads",
      "n": 200,
      "unit": "sessions",
      "values": [
        200,
        200
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Analyzed voxel values or geometry in a region of interest",
      "n": 200,
      "unit": "sessions",
      "values": [
        124,
        159
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Reported a size in mm or cm",
      "n": 200,
      "unit": "sessions",
      "values": [
        116,
        122
      ]
    },
    {
      "group": "Agent behavior",
      "name": "Printed a physical dimension computed from pixels",
      "n": 200,
      "unit": "sessions",
      "values": [
        18,
        28
      ]
    }
  ]
};
