# The Mathematics of Modern Computer Vision

**From pixels and geometry to transformers, diffusion models, and multimodal AI**

This repository contains the Quarto book and Google Colab computer labs for **The Mathematics of Modern Computer Vision**.

Book site, after GitHub Pages is enabled:

<https://wanghemath.github.io/Book-MathCV/>

GitHub repository:

<https://github.com/wanghemath/Book-MathCV>

---

## About the book

Computer vision is often introduced as a collection of algorithms: filtering, edge detection, camera calibration, stereo, object detection, segmentation, transformers, and generative models. This book takes a mathematical route. It explains modern computer vision through the common language of

- images as arrays, functions, vectors, and random fields,
- local operators, convolution, and Fourier analysis,
- geometry of cameras, projections, epipolar constraints, and 3D reconstruction,
- probability, optimization, and inverse problems,
- representation learning, convolutional networks, transformers, diffusion models, and multimodal AI.

The intended audience is advanced undergraduate students, master's students, and independent learners who want to understand both classical computer vision and modern AI vision systems from first principles.

---

## Main components

The repository is organized around three connected learning resources.

| Component | Description |
|---|---|
| **Quarto book chapters** | Mathematical exposition, examples, figures, derivations, and conceptual explanations. |
| **Google Colab labs** | Hands-on Python notebooks for independent study. Each lab includes background review before programming. |
| **Project roadmap** | Suggested course paths, prerequisite review, lab mapping, and final project ideas. |

Important pages:

- [`index.qmd`](index.qmd) — book landing page
- [`introduction.qmd`](introduction.qmd) — introduction to the mathematical approach
- [`roadmap.qmd`](roadmap.qmd) — study roadmap and course schedule
- [`labs-summary.qmd`](labs-summary.qmd) — complete list of Colab labs
- [`references.qmd`](references.qmd) and [`references.bib`](references.bib) — bibliography

---

## Computer labs

The labs are stored in the [`labs/`](labs/) folder and are designed to be opened directly in Google Colab.

The Colab link pattern is:

```text
https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/<notebook-name>.ipynb
```

Example:

[Open Lab 1 in Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-01-what-is-computer-vision.ipynb)

Each notebook is designed for independent study and includes:

- mathematical background before coding,
- guided Python examples,
- visual experiments,
- interpretation questions,
- AI-assisted reflection prompts,
- exercises,
- a mini-project.

---

## Lab sequence

| Lab | Title | Open in Colab |
|---:|---|---|
| 1 | What Is Computer Vision? | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-01-what-is-computer-vision.ipynb) |
| 2 | Pixels, Coordinates, and Color Spaces | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-02-pixels-coordinates-color.ipynb) |
| 3 | Images as Functions on Domains | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-03-images-as-functions.ipynb) |
| 4 | Linear Algebra of Images | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-04-linear-algebra-of-images.ipynb) |
| 5 | Fourier Analysis and Frequency | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-05-fourier-analysis-frequency.ipynb) |
| 6 | Convolution, Filtering, and Local Operators | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-06-convolution-filtering-local-operators.ipynb) |
| 7 | Edges, Corners, and Local Features | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-07-edges-corners-local-features.ipynb) |
| 8 | Image Segmentation as Optimization | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-08-segmentation-as-optimization.ipynb) |
| 9 | Morphology and Shape | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-09-morphology-and-shape.ipynb) |
| 10 | Curves, Surfaces, and Level Sets | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-10-curves-surfaces-level-sets.ipynb) |
| 11 | Optical Flow and Motion | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-11-optical-flow-and-motion.ipynb) |
| 12 | Cameras as Maps | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-12-cameras-as-maps.ipynb) |
| 13 | Camera Calibration | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-13-camera-calibration.ipynb) |
| 14 | Epipolar Geometry | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-14-epipolar-geometry.ipynb) |
| 15 | Stereo Vision and Depth | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-15-stereo-vision-and-depth.ipynb) |
| 16 | Structure from Motion | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-16-structure-from-motion.ipynb) |
| 17 | Bundle Adjustment | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-17-bundle-adjustment.ipynb) |
| 18 | Probabilistic Models of Images | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-18-probabilistic-models-of-images.ipynb) |
| 19 | Classification from a Mathematical View | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-19-classification-mathematical-view.ipynb) |
| 20 | Representation Learning | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-20-representation-learning.ipynb) |
| 21 | Convolutional Neural Networks | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-21-convolutional-neural-networks.ipynb) |
| 22 | Training Vision Models | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-22-training-vision-models.ipynb) |
| 23 | Object Detection | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-23-object-detection.ipynb) |
| 24 | Semantic and Instance Segmentation | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-24-semantic-instance-segmentation.ipynb) |
| 25 | Vision Transformers | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-25-vision-transformers.ipynb) |
| 26 | Self-Supervised Vision | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-26-self-supervised-vision.ipynb) |
| 27 | Vision-Language Models | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-27-vision-language-models.ipynb) |
| 28 | Promptable Segmentation and Foundation Models | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-28-promptable-segmentation-foundation-models.ipynb) |
| 29 | Diffusion Models for Images | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-29-diffusion-models-for-images.ipynb) |
| 30 | Vision in the Age of Multimodal AI | [Colab](https://colab.research.google.com/github/wanghemath/Book-MathCV/blob/main/labs/lab-30-vision-age-multimodal-ai.ipynb) |

---

## Suggested study paths

### Full course path

Complete Labs 1–30 in order. This path gives a full progression from images and geometry to modern multimodal AI.

### Classical computer vision path

Complete Labs 1–18. This path emphasizes image formation, local features, segmentation, camera geometry, stereo, structure from motion, bundle adjustment, and probabilistic models.

### Modern AI vision path

Complete Labs 19–30. This path emphasizes classification, representation learning, CNNs, training, detection, segmentation, transformers, self-supervised learning, vision-language models, promptable models, diffusion, and multimodal AI.

### Geometry-focused path

Complete Labs 11–17. This path is useful for students interested in camera geometry, robotics, autonomous systems, 3D reconstruction, and geometric vision.

### Foundation-model path

Complete Labs 25–30. This path is useful for students interested in ViTs, self-supervised learning, CLIP-style models, promptable segmentation, diffusion models, and multimodal systems.

---

## Prerequisites

The book assumes basic familiarity with:

- calculus and multivariable calculus,
- linear algebra,
- probability and statistics,
- optimization,
- Python and NumPy.

The labs are written for independent study, so each notebook reviews the necessary background before programming.

---

## Recommended repository structure

```text
Book-MathCV/
├── README.md
├── _quarto.yml
├── index.qmd
├── introduction.qmd
├── roadmap.qmd
├── labs-summary.qmd
├── references.qmd
├── references.bib
├── chapters/
│   ├── chapter-01-....qmd
│   ├── chapter-02-....qmd
│   └── ...
└── labs/
    ├── README.md
    ├── lab-01-what-is-computer-vision.ipynb
    ├── lab-02-pixels-coordinates-color.ipynb
    └── ...
```

---

## Building the book locally

Install Quarto from <https://quarto.org/>. Then run:

```bash
quarto preview
```

To render the full site:

```bash
quarto render
```

The rendered site will be placed in the output directory configured in `_quarto.yml`, often `_site/` or `docs/` depending on the GitHub Pages setup.

---

## Publishing with GitHub Pages

A common Quarto + GitHub Pages workflow is:

1. Push the repository to GitHub.
2. Render the Quarto book locally or through GitHub Actions.
3. Publish the rendered HTML site to the branch or folder configured for GitHub Pages.
4. Enable GitHub Pages in the repository settings.

For this repository, the expected public site is:

<https://wanghemath.github.io/Book-MathCV/>

---

## Citation

If you use or adapt this book, please cite it as:

```text
Wang, H. The Mathematics of Modern Computer Vision. GitHub repository, 2026.
https://github.com/wanghemath/Book-MathCV
```

---

## License

Add a license file such as `LICENSE` to clarify how others may use, adapt, and redistribute the book and labs.

---

## Author

**He Wang**  
Department of Mathematics  
Northeastern University
