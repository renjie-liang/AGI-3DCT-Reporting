const benchmark = {
  "model": "GPT-6.3 Astra",
  "dataset": "CT-RATE",
  "date": "December 2026",
  "scans": 200,
  "metrics": [
    {
      "name": "CE-F1",
      "group": "Extractor-Based Matching",
      "n": 200,
      "values": [
        "58.49",
        "56.16"
      ],
      "unit": "points",
      "featured": true,
      "note": "Windowed agreement across 18 labels. Structured − simple: −2.33 points (95% interval: −4.56 to −0.18)."
    },
    {
      "name": "CRG",
      "group": "Extractor-Based Matching",
      "n": 200,
      "values": [
        "47.53",
        "46.75"
      ],
      "unit": "points"
    },
    {
      "name": "Label precision",
      "group": "Extractor-Based Matching",
      "n": 200,
      "values": [
        "70.08",
        "64.69"
      ],
      "unit": "points"
    },
    {
      "name": "Label recall",
      "group": "Extractor-Based Matching",
      "n": 200,
      "values": [
        "54.89",
        "56.27"
      ],
      "unit": "points"
    },
    {
      "name": "F1RadGraph (partial)",
      "group": "Extractor-Based Matching",
      "n": 200,
      "values": [
        "10.43",
        "10.97"
      ],
      "unit": "points"
    },
    {
      "name": "RaTEScore",
      "group": "Extractor-Based Matching",
      "n": 200,
      "values": [
        "57.50",
        "59.92"
      ],
      "unit": "points"
    },
    {
      "name": "GREEN",
      "group": "LLM-as-Judge",
      "n": 200,
      "values": [
        "23.96",
        "24.44"
      ],
      "unit": "points",
      "featured": true,
      "note": "Includes 33 judgments retried with adjusted decoding."
    },
    {
      "name": "CRIMSON",
      "group": "LLM-as-Judge",
      "n": 189,
      "values": [
        "12.18",
        "7.68"
      ],
      "unit": "points",
      "featured": true,
      "note": "189 paired scans. Fourteen judgments failed validation after three attempts and were treated as missing."
    },
    {
      "name": "CT-FineBench",
      "group": "LLM-as-Judge",
      "n": 189,
      "values": [
        "35.35",
        "35.01"
      ],
      "unit": "points",
      "featured": true,
      "note": "All 189 scans with published questions · 4,784 questions per prompt."
    },
    {
      "name": "BLEU-1",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "24.53",
        "34.01"
      ],
      "unit": "points",
      "featured": true,
      "note": "Corpus-level unigram overlap with the English reference reports."
    },
    {
      "name": "BLEU-2",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "11.84",
        "16.53"
      ],
      "unit": "points"
    },
    {
      "name": "BLEU-3",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "5.16",
        "7.33"
      ],
      "unit": "points"
    },
    {
      "name": "BLEU-4",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "2.28",
        "3.36"
      ],
      "unit": "points"
    },
    {
      "name": "METEOR",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "13.89",
        "17.61"
      ],
      "unit": "points"
    },
    {
      "name": "ROUGE-L",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "12.78",
        "13.61"
      ],
      "unit": "points"
    },
    {
      "name": "CIDEr",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "0.23",
        "0.72"
      ],
      "unit": "points"
    },
    {
      "name": "BERTScore F1",
      "group": "Text Similarity",
      "n": 200,
      "values": [
        "83.54",
        "83.65"
      ],
      "unit": "points"
    },
    {
      "name": "Time",
      "group": "Median per report",
      "n": 200,
      "values": [
        "144",
        "177"
      ],
      "unit": "seconds",
      "featured": true,
      "note": "Median seconds per report. Some sessions ran concurrently."
    },
    {
      "name": "Image attachments",
      "group": "Median per report",
      "n": 200,
      "values": [
        "16",
        "22"
      ],
      "unit": "count"
    },
    {
      "name": "Tool calls",
      "group": "Median per report",
      "n": 200,
      "values": [
        "25",
        "33"
      ],
      "unit": "count"
    },
    {
      "name": "read",
      "group": "Total calls across 200 reports",
      "n": 200,
      "values": [
        "3219",
        "4453"
      ],
      "unit": "count"
    },
    {
      "name": "shell",
      "group": "Total calls across 200 reports",
      "n": 200,
      "values": [
        "1478",
        "1920"
      ],
      "unit": "count"
    },
    {
      "name": "patch",
      "group": "Total calls across 200 reports",
      "n": 200,
      "values": [
        "465",
        "414"
      ],
      "unit": "count"
    },
    {
      "name": "All tools",
      "group": "Total calls across 200 reports",
      "n": 200,
      "values": [
        "5162",
        "6787"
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
