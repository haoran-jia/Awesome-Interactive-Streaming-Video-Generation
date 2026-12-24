[![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat)](https://github.com/haoran-jia/Awesome-Interactive-Streaming-Video-Generation/pulls)
<br />

<div align="center">

# Perceive, Remember, Respond
### Towards Interactive Streaming Video Generation

[Haoran Jia](https://openreview.net/profile?id=%7EHaoran_Jia7) · [Qingyu Shi](https://shi-qingyu.github.io/) · [Ziye Li](https://openreview.net/profile?id=~Ziye_Li1) · [Haiyi Qiu](https://scholar.google.com/citations?user=47HhOtkAAAAJ&hl=zh-CN) · [Jinrong Zhang](https://zhangjinrong731.github.io/) · [Yueyi Sun](https://msalab-pku.github.io/authors/yysun/) · [Fang Li](https://neesky.github.io/) · [Kai Zou](https://scholar.google.com/citations?user=Bd6y_UsAAAAJ&hl=en) · [Jinbin Bai](https://noyii.github.io/)<br>
[Xiangpeng Yang](https://xiangpengyang.github.io/) · [Xingyuan Bu](https://xingyuanbu.github.io/) · [Hualiang Wang](https://silangwhl.github.io/) · [Kai Wang](https://kaiwang960112.github.io/) · [Henghui Ding](https://henghuiding.com/) · [Jason Li](https://lxtgh.github.io/) · [Jianlong Wu](https://jlwu1992.github.io/) · [Yunhai Tong](https://msalab-pku.github.io/authors/yhtong/) · [Shuicheng Yan](https://www.comp.nus.edu.sg/cs/people/yansc/)

[![Project page](https://img.shields.io/badge/Project_page-Visit-2563eb)](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/)
[![References](https://img.shields.io/badge/References-538-7351ce)](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers)
[![Code](https://img.shields.io/badge/Code_links-204-168673)](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?code=1)
[![BibTeX](https://img.shields.io/badge/Cite-BibTeX-d26b23)](#citation)

</div>

What happens when a user changes a command while a video is playing? Our survey follows the command from input to the first visible response. It also asks what the model remembers when a scene leaves the screen and later returns.

[**Explore the searchable library**](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers) · [Datasets](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets) · [Benchmarks](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks) · [Download references.bib](references.bib) · [Suggest a paper](https://github.com/haoran-jia/Awesome-Interactive-Streaming-Video-Generation/issues/new)

## Survey pipeline

[![Interactive streaming video generation survey pipeline](assets/survey-pipeline.svg)](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#pipeline)

[Interactive diagram](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#pipeline) · [Vector figure](assets/survey-pipeline.svg)

## Contents

- **[Core Technologies](#core-technologies)** — [Perception & control](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=perception) · [Causal generation](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=generation) · [Persistent memory](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=memory) · [Real-time serving](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=serving)
- **[Applications](#applications)** — [Live interaction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=live) · [Digital humans](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=avatars) · [Video editing](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=editing) · [Playable worlds](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=worlds) · [Embodied AI](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=embodied)
- **[Datasets & Benchmarks](#datasets--benchmarks)** — [Datasets](#datasets) · [Benchmarks](#benchmarks)

## Reference index

The [library](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers) and [BibTeX file](references.bib) contain 538 distinct works. Papers that contribute a method, dataset or benchmark appear in each relevant section.

### Core Technologies

<details>
<summary><strong>Perception &amp; control</strong> · 42 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=perception)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | TCSVT | [Video Understanding With Large Language Models: A Survey](https://doi.org/10.1109/TCSVT.2025.3566695) · [Code](https://github.com/yoloytang/Awesome-LLMs-for-Video-Understanding) [![GitHub stars](https://img.shields.io/github/stars/yoloytang/Awesome-LLMs-for-Video-Understanding?style=flat&label=%E2%98%85)](https://github.com/yoloytang/Awesome-LLMs-for-Video-Understanding) |
| 2026 | ECCV | [OmniStream: Mastering Perception, Reconstruction and Action in Continuous Streams](https://eccv.ecva.net/virtual/2026/poster/3341) · [arXiv](https://arxiv.org/abs/2603.12265) · [Code](https://github.com/Go2Heart/OmniStream) [![GitHub stars](https://img.shields.io/github/stars/Go2Heart/OmniStream?style=flat&label=%E2%98%85)](https://github.com/Go2Heart/OmniStream) |
| 2026 | arXiv | [MOSS-VL Technical Report](https://arxiv.org/abs/2608.15045) · [Code](https://github.com/OpenMOSS/MOSS-VL) [![GitHub stars](https://img.shields.io/github/stars/OpenMOSS/MOSS-VL?style=flat&label=%E2%98%85)](https://github.com/OpenMOSS/MOSS-VL) |
| 2026 | arXiv | [Mage-VL: An Efficient Codec-Native Streaming Multimodal Foundation Model](https://arxiv.org/abs/2607.24904) · [Code](https://github.com/microsoft/Mage) [![GitHub stars](https://img.shields.io/github/stars/microsoft/Mage?style=flat&label=%E2%98%85)](https://github.com/microsoft/Mage) |
| 2026 | arXiv | [A Simple Baseline for Streaming Video Understanding](https://arxiv.org/abs/2604.02317) · [Code](https://github.com/EvolvingLMMs-Lab/SimpleStream) [![GitHub stars](https://img.shields.io/github/stars/EvolvingLMMs-Lab/SimpleStream?style=flat&label=%E2%98%85)](https://github.com/EvolvingLMMs-Lab/SimpleStream) |
| 2026 | arXiv | [JoyAI-VL-Interaction: Real-Time Vision-Language Interaction Intelligence](https://arxiv.org/abs/2606.14777) · [Code](https://github.com/jd-opensource/JoyAI-VL-Interaction) [![GitHub stars](https://img.shields.io/github/stars/jd-opensource/JoyAI-VL-Interaction?style=flat&label=%E2%98%85)](https://github.com/jd-opensource/JoyAI-VL-Interaction) |
| 2026 | ICLR | [QueryStream: Advancing Streaming Video Understanding with Query-Aware Pruning and Proactive Response](https://iclr.cc/virtual/2026/poster/10011335) |
| 2026 | Preprints | [Towards Online Interactors: A Comprehensive Survey on Streaming Video Understanding](https://doi.org/10.20944/preprints202606.1674.v1) |
| 2026 | arXiv | [Controllable Video Generation: A Survey](https://arxiv.org/abs/2507.16869) · [Code](https://github.com/mayuelala/Awesome-Controllable-Video-Generation) [![GitHub stars](https://img.shields.io/github/stars/mayuelala/Awesome-Controllable-Video-Generation?style=flat&label=%E2%98%85)](https://github.com/mayuelala/Awesome-Controllable-Video-Generation) |
| 2025 | ICLR | [CogVideoX: Text-to-Video Diffusion Models with An Expert Transformer](https://arxiv.org/abs/2408.06072) · [Code](https://github.com/zai-org/CogVideo) [![GitHub stars](https://img.shields.io/github/stars/zai-org/CogVideo?style=flat&label=%E2%98%85)](https://github.com/zai-org/CogVideo) |
| 2025 | ICCV | [Learning Streaming Video Representation via Multitask Training](https://iccv.thecvf.com/virtual/2025/poster/2713) · [arXiv](https://arxiv.org/abs/2504.20041) |
| 2025 | arXiv | [StreamChat: Chatting with Streaming Video](https://arxiv.org/abs/2412.08646) · [Code](https://github.com/hmxiong/StreamChat) [![GitHub stars](https://img.shields.io/github/stars/hmxiong/StreamChat?style=flat&label=%E2%98%85)](https://github.com/hmxiong/StreamChat) |
| 2025 | ACM MM | [Timechat-online: 80% visual tokens are naturally redundant in streaming videos](https://doi.org/10.1145/3746027.3754839) · [Code](https://github.com/yaolinli/TimeChat-Online) [![GitHub stars](https://img.shields.io/github/stars/yaolinli/TimeChat-Online?style=flat&label=%E2%98%85)](https://github.com/yaolinli/TimeChat-Online) |
| 2025 | NeurIPS | [Eyes Wide Open: Ego Proactive Video-LLM for Streaming Video](https://neurips.cc/virtual/2025/poster/120140) · [arXiv](https://arxiv.org/abs/2510.14560) |
| 2025 | CVPR | [LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale](https://cvpr.thecvf.com/virtual/2025/poster/33157) · [arXiv](https://arxiv.org/abs/2504.16030) · [Code](https://github.com/showlab/livecc) [![GitHub stars](https://img.shields.io/github/stars/showlab/livecc?style=flat&label=%E2%98%85)](https://github.com/showlab/livecc) |
| 2025 | CVPR | [Dispider: Enabling Video LLMs with Active Real-Time Interaction via Disentangled Perception, Decision, and Reaction](https://cvpr.thecvf.com/virtual/2025/poster/32582) · [arXiv](https://arxiv.org/abs/2501.03218) · [Code](https://github.com/Mark12Ding/Dispider) [![GitHub stars](https://img.shields.io/github/stars/Mark12Ding/Dispider?style=flat&label=%E2%98%85)](https://github.com/Mark12Ding/Dispider) |
| 2025 | arXiv | [HunyuanVideo: A Systematic Framework For Large Video Generative Models](https://arxiv.org/abs/2412.03603) · [Code](https://github.com/Tencent-Hunyuan/HunyuanVideo) [![GitHub stars](https://img.shields.io/github/stars/Tencent-Hunyuan/HunyuanVideo?style=flat&label=%E2%98%85)](https://github.com/Tencent-Hunyuan/HunyuanVideo) |
| 2025 | arXiv | [FullDiT2: Efficient In-Context Conditioning for Video Diffusion Transformers](https://arxiv.org/abs/2506.04213) |
| 2025 | ICLR | [CameraCtrl: Enabling Camera Control for Video Diffusion Models](https://iclr.cc/virtual/2025/poster/29236) · [arXiv](https://arxiv.org/abs/2404.02101) · [Code](https://github.com/hehao13/CameraCtrl) [![GitHub stars](https://img.shields.io/github/stars/hehao13/CameraCtrl?style=flat&label=%E2%98%85)](https://github.com/hehao13/CameraCtrl) |
| 2025 | ICCV | [CameraCtrl II: Dynamic Scene Exploration via Camera-controlled Video Diffusion Models](https://iccv.thecvf.com/virtual/2025/poster/2191) · [arXiv](https://arxiv.org/abs/2503.10592) |
| 2025 | ICCV | [MagicMotion: Controllable Video Generation with Dense-to-Sparse Trajectory Guidance](https://iccv.thecvf.com/virtual/2025/poster/2506) · [arXiv](https://arxiv.org/abs/2503.16421) · [Code](https://github.com/quanhaol/MagicMotion) [![GitHub stars](https://img.shields.io/github/stars/quanhaol/MagicMotion?style=flat&label=%E2%98%85)](https://github.com/quanhaol/MagicMotion) |
| 2025 | ICLR | [Generative Inbetweening: Adapting Image-to-Video Models for Keyframe Interpolation](https://iclr.cc/virtual/2025/poster/27704) · [arXiv](https://arxiv.org/abs/2408.15239) |
| 2025 | CVPR | [Identity-Preserving Text-to-Video Generation by Frequency Decomposition](https://cvpr.thecvf.com/virtual/2025/poster/32871) · [arXiv](https://arxiv.org/abs/2411.17440) · [Code](https://github.com/PKU-YuanGroup/ConsisID) [![GitHub stars](https://img.shields.io/github/stars/PKU-YuanGroup/ConsisID?style=flat&label=%E2%98%85)](https://github.com/PKU-YuanGroup/ConsisID) |
| 2025 | CVPR | [VideoMage: Multi-Subject and Motion Customization of Text-to-Video Diffusion Models](https://cvpr.thecvf.com/virtual/2025/poster/34659) · [arXiv](https://arxiv.org/abs/2503.21781) |
| 2025 | ICCV | [FullDiT: Video Generative Foundation Models with Multimodal Control via Full Attention](https://iccv.thecvf.com/virtual/2025/poster/1378) · [arXiv](https://arxiv.org/abs/2503.19907) |
| 2024 | NeurIPS | [VideoLLM-MoD: Efficient Video-Language Streaming with Mixture-of-Depths Vision Computation](https://neurips.cc/virtual/2024/poster/95449) · [arXiv](https://arxiv.org/abs/2408.16730) |
| 2024 | CVPR | [VideoLLM-online: Online Video Large Language Model for Streaming Video](https://cvpr.thecvf.com/virtual/2024/poster/29835) · [arXiv](https://arxiv.org/abs/2406.11816) |
| 2024 | SIGGRAPH | [MotionCtrl: A Unified and Flexible Motion Controller for Video Generation](https://doi.org/10.1145/3641519.3657518) · [Code](https://github.com/TencentARC/MotionCtrl) [![GitHub stars](https://img.shields.io/github/stars/TencentARC/MotionCtrl?style=flat&label=%E2%98%85)](https://github.com/TencentARC/MotionCtrl) |
| 2024 | ECCV | [SparseCtrl: Adding Sparse Controls to Text-to-Video Diffusion Models](https://eccv.ecva.net/virtual/2024/poster/1404) · [arXiv](https://arxiv.org/abs/2311.16933) |
| 2024 | CVPR | [DreamVideo: Composing Your Dream Videos with Customized Subject and Motion](https://cvpr.thecvf.com/virtual/2024/poster/29529) · [arXiv](https://arxiv.org/abs/2312.04433) |
| 2024 | ICLR | [Learning Interactive Real-World Simulators](https://arxiv.org/abs/2310.06114) |
| 2024 | ICML | [VideoPoet: A Large Language Model for Zero-Shot Video Generation](https://icml.cc/virtual/2024/poster/34296) · [arXiv](https://arxiv.org/abs/2312.14125) |
| 2024 | arXiv | [V-Express: Conditional Dropout for Progressive Training of Portrait Video Generation](https://arxiv.org/abs/2406.02511) · [Code](https://github.com/tencent-ailab/V-Express) [![GitHub stars](https://img.shields.io/github/stars/tencent-ailab/V-Express?style=flat&label=%E2%98%85)](https://github.com/tencent-ailab/V-Express) |
| 2024 | arXiv | [Hallo: Hierarchical Audio-Driven Visual Synthesis for Portrait Image Animation](https://arxiv.org/abs/2406.08801) · [Code](https://github.com/fudan-generative-vision/hallo) [![GitHub stars](https://img.shields.io/github/stars/fudan-generative-vision/hallo?style=flat&label=%E2%98%85)](https://github.com/fudan-generative-vision/hallo) |
| 2024 | ICML | [Boximator: Generating Rich and Controllable Motions for Video Synthesis](https://icml.cc/virtual/2024/poster/34864) · [arXiv](https://arxiv.org/abs/2402.01566) |
| 2024 | COLM | [VideoDirectorGPT: Consistent Multi-Scene Video Generation via LLM-Guided Planning](https://proceedings.colm.cc/paper_files/paper/2024/hash/78df0f831fbe5854349dbdfccde7ee5d-Abstract-Conference.html) |
| 2024 | CVPR | [VideoBooth: Diffusion-based Video Generation with Image Prompts](https://cvpr.thecvf.com/virtual/2024/poster/30042) · [arXiv](https://arxiv.org/abs/2312.00777) |
| 2024 | ECCV | [MotionDirector: Motion Customization of Text-to-Video Diffusion Models](https://eccv.ecva.net/virtual/2024/poster/1402) · [arXiv](https://arxiv.org/abs/2310.08465) · [Code](https://github.com/showlab/MotionDirector) [![GitHub stars](https://img.shields.io/github/stars/showlab/MotionDirector?style=flat&label=%E2%98%85)](https://github.com/showlab/MotionDirector) |
| 2023 | arXiv | [DragNUWA: Fine-grained Control in Video Generation by Integrating Text, Image, and Trajectory](https://arxiv.org/abs/2308.08089) |
| 2023 | NeurIPS | [VideoComposer: Compositional Video Synthesis with Motion Controllability](https://neurips.cc/virtual/2023/poster/70806) · [arXiv](https://arxiv.org/abs/2306.02018) |
| 2021 | ICLR | [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://iclr.cc/virtual/2021/poster/3013) · [arXiv](https://arxiv.org/abs/2010.11929) |
| 1983 | Computer | [Direct Manipulation: A Step Beyond Programming Languages](https://doi.org/10.1109/MC.1983.1654471) |

</details>

<details>
<summary><strong>Causal generation</strong> · 50 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=generation)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICLR | [Rolling Forcing: Autoregressive Long Video Diffusion in Real Time](https://arxiv.org/abs/2509.25161) · [Code](https://github.com/TencentARC/RollingForcing) [![GitHub stars](https://img.shields.io/github/stars/TencentARC/RollingForcing?style=flat&label=%E2%98%85)](https://github.com/TencentARC/RollingForcing) |
| 2026 | ICML | [Causal Forcing: Autoregressive Diffusion Distillation Done Right for High-Quality Real-Time Interactive Video Generation](https://arxiv.org/abs/2602.02214) · [Code](https://github.com/thu-ml/Causal-Forcing) [![GitHub stars](https://img.shields.io/github/stars/thu-ml/Causal-Forcing?style=flat&label=%E2%98%85)](https://github.com/thu-ml/Causal-Forcing) |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [arXiv](https://arxiv.org/abs/2509.22622) · [Code](https://github.com/NVlabs/LongLive) [![GitHub stars](https://img.shields.io/github/stars/NVlabs/LongLive?style=flat&label=%E2%98%85)](https://github.com/NVlabs/LongLive) |
| 2026 | CVPR | [AdapTok: Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space](https://arxiv.org/abs/2505.17011) · [Code](https://github.com/VisionXLab/AdapTok) [![GitHub stars](https://img.shields.io/github/stars/VisionXLab/AdapTok?style=flat&label=%E2%98%85)](https://github.com/VisionXLab/AdapTok) |
| 2026 | Blog | [Streaming Video Generation: Past and Future](https://zihan-su.github.io/blog/sgf-plus/index.html) |
| 2026 | ECCV | [End-to-End Training for Autoregressive Video Diffusion via Self-Resampling](https://arxiv.org/abs/2512.15702) |
| 2026 | ICLR | [Stable Video Infinity: Infinite-Length Video Generation with Error Recycling](https://arxiv.org/abs/2510.09212) · [Code](https://github.com/vita-epfl/Stable-Video-Infinity) [![GitHub stars](https://img.shields.io/github/stars/vita-epfl/Stable-Video-Infinity?style=flat&label=%E2%98%85)](https://github.com/vita-epfl/Stable-Video-Infinity) |
| 2026 | arXiv | [Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation](https://arxiv.org/abs/2611.38678) · [Code](https://github.com/ML-GSAI/Causal-Self-Forcing) [![GitHub stars](https://img.shields.io/github/stars/ML-GSAI/Causal-Self-Forcing?style=flat&label=%E2%98%85)](https://github.com/ML-GSAI/Causal-Self-Forcing) |
| 2026 | arXiv | [Causal Forcing++: Scalable Few-Step Autoregressive Diffusion Distillation for Real-Time Interactive Video Generation](https://arxiv.org/abs/2605.15141) |
| 2026 | ICLR | [π-Flow: Policy-Based Few-Step Generation via Imitation Distillation](https://arxiv.org/abs/2510.14974) · [Code](https://github.com/Lakonik/LakonLab) [![GitHub stars](https://img.shields.io/github/stars/Lakonik/LakonLab?style=flat&label=%E2%98%85)](https://github.com/Lakonik/LakonLab) |
| 2026 | ICML Workshop | [Pi-E-Flow: Uncertainty-Guided Flow Distillation for Autoregressive Video Generation](https://openreview.net/forum?id=EP5ChVLASx) |
| 2026 | ICLR | [Large Scale Diffusion Distillation via Score-Regularized Continuous-Time Consistency](https://arxiv.org/abs/2510.08431) · [Code](https://github.com/NVlabs/rcm) [![GitHub stars](https://img.shields.io/github/stars/NVlabs/rcm?style=flat&label=%E2%98%85)](https://github.com/NVlabs/rcm) |
| 2026 | arXiv | [Causal-rCM: A Unified Teacher-Forcing and Self-Forcing Open Recipe for Autoregressive Diffusion Distillation in Streaming Video Generation and Interactive World Models](https://arxiv.org/abs/2606.25473) |
| 2026 | NeurIPS | [TriTD: Tri-Partite Trajectory-Distribution Distillation for Real-Time Autoregressive Video Generation](https://arxiv.org/abs/2610.26165) |
| 2026 | arXiv | [Native Autoregressive Few-step Video Diffusion Model](https://arxiv.org/abs/2612.04334) · [Code](https://github.com/CIntellifusion/Native-AR-Video) [![GitHub stars](https://img.shields.io/github/stars/CIntellifusion/Native-AR-Video?style=flat&label=%E2%98%85)](https://github.com/CIntellifusion/Native-AR-Video) |
| 2026 | ICLR | [Self-Forcing++: Towards Minute-Scale High-Quality Video Generation](https://arxiv.org/abs/2510.02283) · [Code](https://github.com/justincui03/Self-Forcing-Plus-Plus) [![GitHub stars](https://img.shields.io/github/stars/justincui03/Self-Forcing-Plus-Plus?style=flat&label=%E2%98%85)](https://github.com/justincui03/Self-Forcing-Plus-Plus) |
| 2026 | arXiv | [Helios: Real Real-Time Long Video Generation Model](https://arxiv.org/abs/2603.04379) · [Code](https://github.com/PKU-YuanGroup/Helios) [![GitHub stars](https://img.shields.io/github/stars/PKU-YuanGroup/Helios?style=flat&label=%E2%98%85)](https://github.com/PKU-YuanGroup/Helios) |
| 2026 | arXiv | [Fréchet Forcing: Training Long-Horizon Streaming World Models from Short Clips](https://arxiv.org/abs/2610.25666) · [Code](https://github.com/Zhao-Yian/Frechet_Forcing) [![GitHub stars](https://img.shields.io/github/stars/Zhao-Yian/Frechet_Forcing?style=flat&label=%E2%98%85)](https://github.com/Zhao-Yian/Frechet_Forcing) |
| 2026 | CVPR | [Reward Forcing: Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation](https://arxiv.org/abs/2512.04678) · [Code](https://github.com/JaydenLyh/Reward-Forcing) [![GitHub stars](https://img.shields.io/github/stars/JaydenLyh/Reward-Forcing?style=flat&label=%E2%98%85)](https://github.com/JaydenLyh/Reward-Forcing) |
| 2026 | arXiv | [DiffusionPOND: Scalable and Online Reinforcement Learning for Few-step Diffusion Models](https://arxiv.org/abs/2612.03900) · [Code](https://github.com/Tencent-TEXCH/DiffusionPOND) [![GitHub stars](https://img.shields.io/github/stars/Tencent-TEXCH/DiffusionPOND?style=flat&label=%E2%98%85)](https://github.com/Tencent-TEXCH/DiffusionPOND) |
| 2026 | arXiv | [Self Gradient Forcing: Native Long Video Extrapolation](https://arxiv.org/abs/2607.20368) · [Code](https://github.com/zhuang2002/Self_Gradient_Forcing) [![GitHub stars](https://img.shields.io/github/stars/zhuang2002/Self_Gradient_Forcing?style=flat&label=%E2%98%85)](https://github.com/zhuang2002/Self_Gradient_Forcing) |
| 2026 | arXiv | [SGF+: Decoupling Gradient Flows for Autoregressive Video Generation](https://arxiv.org/abs/2610.10429) · [Code](https://github.com/Zihan-Su/Self_Gradient_Forcing_Plus) [![GitHub stars](https://img.shields.io/github/stars/Zihan-Su/Self_Gradient_Forcing_Plus?style=flat&label=%E2%98%85)](https://github.com/Zihan-Su/Self_Gradient_Forcing_Plus) |
| 2026 | arXiv | [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) · [Code](https://github.com/shengshu-ai/Vidu-S) [![GitHub stars](https://img.shields.io/github/stars/shengshu-ai/Vidu-S?style=flat&label=%E2%98%85)](https://github.com/shengshu-ai/Vidu-S) |
| 2026 | arXiv | [Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming](https://arxiv.org/abs/2612.05429) · [Code](https://github.com/shengshu-ai/Vidu-S3) [![GitHub stars](https://img.shields.io/github/stars/shengshu-ai/Vidu-S3?style=flat&label=%E2%98%85)](https://github.com/shengshu-ai/Vidu-S3) |
| 2026 | arXiv | [Connected Self Forcing: Beyond Local Learning in Video Autoregression](https://arxiv.org/abs/2610.12156) |
| 2026 | arXiv | [Wave Forcing: Towards Speed-of-Light Streaming Video Generation](https://arxiv.org/abs/2611.00859) · [Code](https://github.com/SJTU-DENG-Lab/WaveForcing) [![GitHub stars](https://img.shields.io/github/stars/SJTU-DENG-Lab/WaveForcing?style=flat&label=%E2%98%85)](https://github.com/SJTU-DENG-Lab/WaveForcing) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) [![GitHub stars](https://img.shields.io/github/stars/guandeh17/Self-Forcing?style=flat&label=%E2%98%85)](https://github.com/guandeh17/Self-Forcing) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) [![GitHub stars](https://img.shields.io/github/stars/tianweiy/CausVid?style=flat&label=%E2%98%85)](https://github.com/tianweiy/CausVid) |
| 2025 | arXiv | [Wan: Open and Advanced Large-Scale Video Generative Models](https://arxiv.org/abs/2503.20314) · [Code](https://github.com/Wan-Video/Wan2.1) [![GitHub stars](https://img.shields.io/github/stars/Wan-Video/Wan2.1?style=flat&label=%E2%98%85)](https://github.com/Wan-Video/Wan2.1) |
| 2025 | arXiv | [Cosmos World Foundation Model Platform for Physical AI](https://arxiv.org/abs/2501.03575) · [Code](https://github.com/nvidia-cosmos/cosmos-predict1) [![GitHub stars](https://img.shields.io/github/stars/nvidia-cosmos/cosmos-predict1?style=flat&label=%E2%98%85)](https://github.com/nvidia-cosmos/cosmos-predict1) |
| 2025 | arXiv | [DC-VideoGen: Efficient Video Generation with Deep Compression Video Autoencoder](https://arxiv.org/abs/2509.25182) · [Code](https://github.com/dc-ai-projects/DC-VideoGen) [![GitHub stars](https://img.shields.io/github/stars/dc-ai-projects/DC-VideoGen?style=flat&label=%E2%98%85)](https://github.com/dc-ai-projects/DC-VideoGen) |
| 2025 | ICLR | [ElasticTok: Adaptive Tokenization for Image and Video](https://arxiv.org/abs/2410.08368) |
| 2025 | ICML | [History-Guided Video Diffusion](https://arxiv.org/abs/2502.06764) · [Code](https://github.com/kwsong0113/diffusion-forcing-transformer) [![GitHub stars](https://img.shields.io/github/stars/kwsong0113/diffusion-forcing-transformer?style=flat&label=%E2%98%85)](https://github.com/kwsong0113/diffusion-forcing-transformer) |
| 2025 | arXiv | [SkyReels-V2: Infinite-length Film Generative Model](https://arxiv.org/abs/2504.13074) · [Code](https://github.com/SkyworkAI/SkyReels-V2) [![GitHub stars](https://img.shields.io/github/stars/SkyworkAI/SkyReels-V2?style=flat&label=%E2%98%85)](https://github.com/SkyworkAI/SkyReels-V2) |
| 2025 | arXiv | [MAGI-1: Autoregressive Video Generation at Scale](https://arxiv.org/abs/2505.13211) · [Code](https://github.com/SandAI-org/MAGI-1) [![GitHub stars](https://img.shields.io/github/stars/SandAI-org/MAGI-1?style=flat&label=%E2%98%85)](https://github.com/SandAI-org/MAGI-1) |
| 2025 | ICLR | [One Step Diffusion via Shortcut Models](https://arxiv.org/abs/2410.12557) · [Code](https://github.com/kvfrans/shortcut-models) [![GitHub stars](https://img.shields.io/github/stars/kvfrans/shortcut-models?style=flat&label=%E2%98%85)](https://github.com/kvfrans/shortcut-models) |
| 2025 | ICML | [Diffusion Adversarial Post-Training for One-Step Video Generation](https://arxiv.org/abs/2501.08316) |
| 2025 | NeurIPS | [Autoregressive Adversarial Post-Training for Real-Time Interactive Video Generation](https://arxiv.org/abs/2506.09350) |
| 2024 | ICLR | [Language Model Beats Diffusion - Tokenizer is key to visual generation](https://iclr.cc/virtual/2024/poster/18119) · [arXiv](https://arxiv.org/abs/2310.05737) |
| 2024 | NeurIPS | [Diffusion Forcing: Next-token Prediction Meets Full-Sequence Diffusion](https://arxiv.org/abs/2407.01392) · [Code](https://github.com/buoyancy99/diffusion-forcing) [![GitHub stars](https://img.shields.io/github/stars/buoyancy99/diffusion-forcing?style=flat&label=%E2%98%85)](https://github.com/buoyancy99/diffusion-forcing) |
| 2024 | NeurIPS | [Phased Consistency Models](https://arxiv.org/abs/2405.18407) · [Code](https://github.com/G-U-N/Phased-Consistency-Model) [![GitHub stars](https://img.shields.io/github/stars/G-U-N/Phased-Consistency-Model?style=flat&label=%E2%98%85)](https://github.com/G-U-N/Phased-Consistency-Model) |
| 2024 | CVPR | [One-step Diffusion with Distribution Matching Distillation](https://arxiv.org/abs/2311.18828) |
| 2024 | NeurIPS | [Improved Distribution Matching Distillation for Fast Image Synthesis](https://arxiv.org/abs/2405.14867) · [Code](https://github.com/tianweiy/DMD2) [![GitHub stars](https://img.shields.io/github/stars/tianweiy/DMD2?style=flat&label=%E2%98%85)](https://github.com/tianweiy/DMD2) |
| 2024 | ECCV | [Adversarial Diffusion Distillation](https://arxiv.org/abs/2311.17042) |
| 2024 | ICML | [Rolling Diffusion Models](https://arxiv.org/abs/2402.09470) |
| 2024 | NeurIPS | [FIFO-Diffusion: Generating Infinite Videos from Text without Training](https://neurips.cc/virtual/2024/poster/93253) · [arXiv](https://arxiv.org/abs/2405.11473) · [Code](https://github.com/jjihwan/FIFO-Diffusion_public) [![GitHub stars](https://img.shields.io/github/stars/jjihwan/FIFO-Diffusion_public?style=flat&label=%E2%98%85)](https://github.com/jjihwan/FIFO-Diffusion_public) |
| 2024 | arXiv | [A Survey on Long Video Generation: Challenges, Methods, and Prospects](https://arxiv.org/abs/2403.16407) |
| 2023 | ICML | [Consistency Models](https://arxiv.org/abs/2303.01469) |
| 2023 | arXiv | [Latent Consistency Models: Synthesizing High-Resolution Images with Few-Step Inference](https://arxiv.org/abs/2310.04378) |
| 2023 | arXiv | [VideoLCM: Video Latent Consistency Model](https://arxiv.org/abs/2312.09109) |

</details>

<details>
<summary><strong>Persistent memory</strong> · 42 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=memory)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [Long-Horizon Streaming Video Generation via Hybrid Attention with Decoupled Distillation](https://arxiv.org/abs/2604.10103) · [Code](https://github.com/leeruibin/hybrid-forcing) [![GitHub stars](https://img.shields.io/github/stars/leeruibin/hybrid-forcing?style=flat&label=%E2%98%85)](https://github.com/leeruibin/hybrid-forcing) |
| 2026 | arXiv | [MosaicMem: Hybrid Spatial Memory for Controllable Video World Models](https://arxiv.org/abs/2603.17117) |
| 2026 | CVPR | [Endless World: Real-Time 3D-Aware Long Video Generation](https://arxiv.org/abs/2512.12430) |
| 2026 | ICML | [Beyond Pixel Histories: World Models with Persistent 3D State](https://arxiv.org/abs/2603.03482) · [Code](https://github.com/francelico/PERSIST) [![GitHub stars](https://img.shields.io/github/stars/francelico/PERSIST?style=flat&label=%E2%98%85)](https://github.com/francelico/PERSIST) |
| 2026 | ECCV | [LiveWorld: Simulating Out-of-Sight Dynamics in Generative Video World Models](https://arxiv.org/abs/2603.07145) · [Code](https://github.com/ZichengDuan/LiveWorld) [![GitHub stars](https://img.shields.io/github/stars/ZichengDuan/LiveWorld?style=flat&label=%E2%98%85)](https://github.com/ZichengDuan/LiveWorld) |
| 2026 | arXiv | [StateCraft: Augmenting Video World Models with Abstract-State Reasoning](https://arxiv.org/abs/2610.19795) |
| 2026 | TMLR | [WorldPack: Dynamic Frame Compression for Long-context Video World Modeling](https://arxiv.org/abs/2512.02473) |
| 2026 | ICML | [Infinite-World: Scaling Interactive World Models to 1000-Frame Horizons via Pose-Free Hierarchical Memory](https://arxiv.org/abs/2602.02393) · [Code](https://github.com/MeiGen-AI/Infinite-World) [![GitHub stars](https://img.shields.io/github/stars/MeiGen-AI/Infinite-World?style=flat&label=%E2%98%85)](https://github.com/MeiGen-AI/Infinite-World) |
| 2026 | arXiv | [TempoKV: Predictive KV Cache Quantization for Autoregressive Video Generation](https://arxiv.org/abs/2610.15324) |
| 2026 | arXiv | [Honeycomb: Constant-Size Scene Memory Representation for Video World Models](https://arxiv.org/abs/2609.37690) · [Code](https://github.com/kaichen-z/HoneyComb) [![GitHub stars](https://img.shields.io/github/stars/kaichen-z/HoneyComb?style=flat&label=%E2%98%85)](https://github.com/kaichen-z/HoneyComb) |
| 2026 | CVPR | [LoL: Longer than Longer, Scaling Video Generation to Hour](https://arxiv.org/abs/2601.16914) · [Code](https://github.com/justincui03/LoL) [![GitHub stars](https://img.shields.io/github/stars/justincui03/LoL?style=flat&label=%E2%98%85)](https://github.com/justincui03/LoL) |
| 2026 | arXiv | [FreqForcing: Autoregressive Long Video Generation via Spectral Self-Anchoring](https://arxiv.org/abs/2607.27110) |
| 2026 | arXiv | [Forcing-KV: Hybrid KV Cache Compression for Efficient Autoregressive Video Diffusion Models](https://arxiv.org/abs/2605.09681) · [Code](https://github.com/zju-jiyicheng/Forcing-KV) [![GitHub stars](https://img.shields.io/github/stars/zju-jiyicheng/Forcing-KV?style=flat&label=%E2%98%85)](https://github.com/zju-jiyicheng/Forcing-KV) |
| 2026 | arXiv | [LongLive-RAG: A General Retrieval-Augmented Framework for Long Video Generation](https://arxiv.org/abs/2606.02553) · [Code](https://github.com/qiz1907/LongLive-RAG) [![GitHub stars](https://img.shields.io/github/stars/qiz1907/LongLive-RAG?style=flat&label=%E2%98%85)](https://github.com/qiz1907/LongLive-RAG) |
| 2026 | ICML | [Deep Forcing: Training-Free Long Video Generation with Deep Sink and Participative Compression](https://arxiv.org/abs/2512.05081) · [Code](https://github.com/cvlab-kaist/DeepForcing) [![GitHub stars](https://img.shields.io/github/stars/cvlab-kaist/DeepForcing?style=flat&label=%E2%98%85)](https://github.com/cvlab-kaist/DeepForcing) |
| 2026 | ECCV | [Surprise Forcing: What to Remember, When to Skip in Long Video Generation](https://arxiv.org/abs/2607.18436) |
| 2026 | arXiv | [Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation](https://arxiv.org/abs/2610.11756) |
| 2026 | CVPR | [Infinity-RoPE: Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout](https://arxiv.org/abs/2511.20649) · [Code](https://github.com/yesiltepe-hidir/infinity-rope) [![GitHub stars](https://img.shields.io/github/stars/yesiltepe-hidir/infinity-rope?style=flat&label=%E2%98%85)](https://github.com/yesiltepe-hidir/infinity-rope) |
| 2026 | arXiv | [What Helps Denoising Can Hurt Memory: Rethinking History in Long Video Generation](https://arxiv.org/abs/2611.00937) |
| 2026 | ECCV | [MemRoPE: Training-Free Infinite Video Generation via Evolving Memory Tokens](https://arxiv.org/abs/2603.12513) · [Code](https://github.com/YoungRaeKimm/MemRoPE) [![GitHub stars](https://img.shields.io/github/stars/YoungRaeKimm/MemRoPE?style=flat&label=%E2%98%85)](https://github.com/YoungRaeKimm/MemRoPE) |
| 2026 | ICLR | [SANA-Video: Efficient Video Generation with Block Linear Diffusion Transformer](https://arxiv.org/abs/2509.24695) · [Code](https://github.com/NVlabs/Sana) [![GitHub stars](https://img.shields.io/github/stars/NVlabs/Sana?style=flat&label=%E2%98%85)](https://github.com/NVlabs/Sana) |
| 2026 | arXiv | [L3G-World: Real-Time Infinite World Generation with Latent 3D Gaussian Memory](https://arxiv.org/abs/2610.40614) · [Code](https://github.com/cvlab-kaist/L3G-World) [![GitHub stars](https://img.shields.io/github/stars/cvlab-kaist/L3G-World?style=flat&label=%E2%98%85)](https://github.com/cvlab-kaist/L3G-World) |
| 2026 | SIGGRAPH Asia | [Geometry-Aware Implicit Memory for Video World Models](https://arxiv.org/abs/2606.02436) |
| 2026 | NeurIPS | [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) |
| 2026 | ICML | [LIVE: Long-horizon Interactive Video World Modeling](https://arxiv.org/abs/2602.03747) · [Code](https://github.com/Junchao-cs/LIVE) [![GitHub stars](https://img.shields.io/github/stars/Junchao-cs/LIVE?style=flat&label=%E2%98%85)](https://github.com/Junchao-cs/LIVE) |
| 2026 | ICML | [Context Forcing: Consistent Autoregressive Video Generation with Long Context](https://arxiv.org/abs/2602.06028) · [Code](https://github.com/TIGER-AI-Lab/Context-Forcing) [![GitHub stars](https://img.shields.io/github/stars/TIGER-AI-Lab/Context-Forcing?style=flat&label=%E2%98%85)](https://github.com/TIGER-AI-Lab/Context-Forcing) |
| 2026 | arXiv | [StateStream: Agentic World-State Reasoning and Control for Interactive Long Video Generation](https://arxiv.org/abs/2611.40451) |
| 2025 | NeurIPS | [WorldMem: Long-term Consistent World Simulation with Memory](https://arxiv.org/abs/2504.12369) · [Code](https://github.com/xizaoqu/WorldMem) [![GitHub stars](https://img.shields.io/github/stars/xizaoqu/WorldMem?style=flat&label=%E2%98%85)](https://github.com/xizaoqu/WorldMem) |
| 2025 | SIGGRAPH Asia | [Context as Memory: Scene-Consistent Interactive Long Video Generation with Memory Retrieval](https://arxiv.org/abs/2506.03141) |
| 2025 | arXiv | [StoryMem: Multi-shot Long Video Storytelling with Memory](https://arxiv.org/abs/2512.19539) · [Code](https://github.com/Kevin-thu/StoryMem) [![GitHub stars](https://img.shields.io/github/stars/Kevin-thu/StoryMem?style=flat&label=%E2%98%85)](https://github.com/Kevin-thu/StoryMem) |
| 2025 | arXiv | [RELIC: Interactive Video World Model with Long-Horizon Memory](https://arxiv.org/abs/2512.04040) |
| 2025 | ICCV | [Long-Context State-Space Video World Models](https://arxiv.org/abs/2505.20171) |
| 2025 | arXiv | [VideoSSM: Autoregressive Long Video Generation with Hybrid State-Space Memory](https://arxiv.org/abs/2512.04519) |
| 2025 | ICLR | [SlowFast-VGen: Slow-Fast Learning for Action-Driven Long Video Generation](https://arxiv.org/abs/2410.23277) · [Code](https://github.com/slowfast-vgen/slowfast-vgen) [![GitHub stars](https://img.shields.io/github/stars/slowfast-vgen/slowfast-vgen?style=flat&label=%E2%98%85)](https://github.com/slowfast-vgen/slowfast-vgen) |
| 2025 | CVPR | [GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control](https://arxiv.org/abs/2503.03751) · [Code](https://github.com/nv-tlabs/GEN3C) [![GitHub stars](https://img.shields.io/github/stars/nv-tlabs/GEN3C?style=flat&label=%E2%98%85)](https://github.com/nv-tlabs/GEN3C) |
| 2025 | ICCV | [VMem: Consistent Interactive Video Scene Generation with Surfel-Indexed View Memory](https://arxiv.org/abs/2506.18903) · [Code](https://github.com/runjiali-rl/vmem) [![GitHub stars](https://img.shields.io/github/stars/runjiali-rl/vmem?style=flat&label=%E2%98%85)](https://github.com/runjiali-rl/vmem) |
| 2025 | NeurIPS | [Video World Models with Long-term Spatial Memory](https://arxiv.org/abs/2506.05284) |
| 2025 | NeurIPS | [Frame Context Packing and Drift Prevention in Next-Frame-Prediction Video Diffusion Models](https://arxiv.org/abs/2504.12626) · [Code](https://github.com/lllyasviel/FramePack) [![GitHub stars](https://img.shields.io/github/stars/lllyasviel/FramePack?style=flat&label=%E2%98%85)](https://github.com/lllyasviel/FramePack) |
| 2025 | CVPR | [StreamingT2V: Consistent, Dynamic, and Extendable Long Video Generation from Text](https://arxiv.org/abs/2403.14773) · [Code](https://github.com/Picsart-AI-Research/StreamingT2V) [![GitHub stars](https://img.shields.io/github/stars/Picsart-AI-Research/StreamingT2V?style=flat&label=%E2%98%85)](https://github.com/Picsart-AI-Research/StreamingT2V) |
| 2025 | CVPR | [One-Minute Video Generation with Test-Time Training](https://arxiv.org/abs/2504.05298) · [Code](https://github.com/test-time-training/ttt-video-dit) [![GitHub stars](https://img.shields.io/github/stars/test-time-training/ttt-video-dit?style=flat&label=%E2%98%85)](https://github.com/test-time-training/ttt-video-dit) |
| 2024 | arXiv | [FlexiFilm: Long Video Generation with Flexible Conditions](https://arxiv.org/abs/2404.18620) |
| 2023 | ICLR | [SlotFormer: Unsupervised Visual Dynamics Simulation with Object-Centric Models](https://arxiv.org/abs/2210.05861) |

</details>

<details>
<summary><strong>Real-time serving</strong> · 78 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=serving)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | CVPR | [FlashDecoder: Real-Time Latent-to-Pixel Streaming Decoder with Transformers](https://arxiv.org/abs/2607.14898) |
| 2026 | ECCV | [RhymeFlow: Training Free Acceleration for Video Generation with Asynchronous Denoising Flow Scheduling](https://arxiv.org/abs/2606.06309) · [Code](https://github.com/Simon-Dcs/RhymeFlow) [![GitHub stars](https://img.shields.io/github/stars/Simon-Dcs/RhymeFlow?style=flat&label=%E2%98%85)](https://github.com/Simon-Dcs/RhymeFlow) |
| 2026 | CVPR | [StreamDiT: Real-Time Streaming Text-to-Video Generation](https://arxiv.org/abs/2507.03745) |
| 2026 | arXiv | [Waypoint-1.5: A Real-Time Video World Model for Consumer Hardware](https://arxiv.org/abs/2609.37107) |
| 2026 | ICLR | [QVGen: Pushing the Limit of Quantized Video Generative Models](https://iclr.cc/virtual/2026/poster/10008984) · [arXiv](https://arxiv.org/abs/2505.11497) |
| 2026 | arXiv | [KV Cache Quantization for Self-Forcing Video Generation: A 33-Method Empirical Study](https://arxiv.org/abs/2603.27469) |
| 2026 | ICML | [Quant VideoGen: Auto-Regressive Long Video Generation via 2-Bit KV-Cache Quantization](https://arxiv.org/abs/2602.02958) · [Code](https://github.com/svg-project/Quant-VideoGen) [![GitHub stars](https://img.shields.io/github/stars/svg-project/Quant-VideoGen?style=flat&label=%E2%98%85)](https://github.com/svg-project/Quant-VideoGen) |
| 2026 | arXiv | [Ms. Forcing: Efficient Streaming Video Generation with Multi-Scale Patchification and Attention](https://arxiv.org/abs/2607.20940) |
| 2026 | arXiv | [vLLM-Omni: Fully Disaggregated Serving for Any-to-Any Multimodal Models](https://arxiv.org/abs/2602.02204) |
| 2026 | ICML | [Flash-VAED: Plug-and-Play VAE Decoders for Efficient Video Generation](https://arxiv.org/abs/2602.19161) |
| 2026 | arXiv | [LiveVAE: Causal Window Attention Makes Efficient Streaming Video VAE](https://arxiv.org/abs/2611.34912) · [Code](https://github.com/MeiGen-AI/LiveVAE) [![GitHub stars](https://img.shields.io/github/stars/MeiGen-AI/LiveVAE?style=flat&label=%E2%98%85)](https://github.com/MeiGen-AI/LiveVAE) |
| 2026 | arXiv | [FastFrames: Video Generation at Interactive Latency](https://arxiv.org/abs/2611.23226) · [Code](https://github.com/apple-aiml-research/ml-fastframes) [![GitHub stars](https://img.shields.io/github/stars/apple-aiml-research/ml-fastframes?style=flat&label=%E2%98%85)](https://github.com/apple-aiml-research/ml-fastframes) |
| 2026 | arXiv | [Back to Pixels: Lifting Latent Video Diffusion into Pixel Space](https://arxiv.org/abs/2611.17336) |
| 2026 | ICLR | [SLA: Beyond Sparsity in Diffusion Transformers via Fine-Tunable Sparse–Linear Attention](https://iclr.cc/virtual/2026/poster/10008340) · [arXiv](https://arxiv.org/abs/2509.24006) |
| 2026 | arXiv | [LightVAE: Towards Compact and Efficient Video Autoencoders](https://arxiv.org/abs/2610.14726) · [Code](https://github.com/ModelTC/LightVAE) [![GitHub stars](https://img.shields.io/github/stars/ModelTC/LightVAE?style=flat&label=%E2%98%85)](https://github.com/ModelTC/LightVAE) |
| 2026 | AAAI | [Turbo-VAED: Fast and Stable Transfer of Video-VAEs to Mobile Devices](https://arxiv.org/abs/2508.09136) · [Code](https://github.com/hustvl/Turbo-VAED) [![GitHub stars](https://img.shields.io/github/stars/hustvl/Turbo-VAED?style=flat&label=%E2%98%85)](https://github.com/hustvl/Turbo-VAED) |
| 2026 | ICLR | [Streaming Autoregressive Video Generation via Diagonal Distillation](https://arxiv.org/abs/2603.09488) · [Code](https://github.com/Sphere-AI-Lab/diagdistill) [![GitHub stars](https://img.shields.io/github/stars/Sphere-AI-Lab/diagdistill?style=flat&label=%E2%98%85)](https://github.com/Sphere-AI-Lab/diagdistill) |
| 2026 | arXiv | [SANA-Streaming: Real-time Streaming Video Editing with Hybrid Diffusion Transformer](https://arxiv.org/abs/2605.30409) |
| 2026 | NVIDIA Research | [StreamRender-H3: Interactive Coding Worlds with Real-Time Streaming Diffusion Render](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) |
| 2026 | arXiv | [A Mesh to Remember: Persistent Appearance for Interactive Video Worlds](https://arxiv.org/abs/2611.32445) |
| 2026 | arXiv | [Decoding Without a Decoder: Direct Pixel Prediction from Diffusion Transformers](https://arxiv.org/abs/2611.22287) |
| 2026 | arXiv | [Efficient Video Diffusion Models: Advancements and Challenges](https://arxiv.org/abs/2604.15911) |
| 2026 | arXiv | [ShowNow: Fine-Grained Speculative Streaming for Responsive World Models](https://arxiv.org/abs/2611.34693) · [Code](https://github.com/showlab/ShowNow) [![GitHub stars](https://img.shields.io/github/stars/showlab/ShowNow?style=flat&label=%E2%98%85)](https://github.com/showlab/ShowNow) |
| 2026 | arXiv | [Swerve, Don't Wait: In-Flight Action Response for Interactive World Models](https://arxiv.org/abs/2611.40351) |
| 2025 | MIR | [DPM-Solver++: Fast Solver for Guided Sampling of Diffusion Probabilistic Models](https://arxiv.org/abs/2211.01095) |
| 2025 | ICLR | [Pyramidal Flow Matching for Efficient Video Generative Modeling](https://arxiv.org/abs/2410.05954) · [Code](https://github.com/jy0205/Pyramid-Flow) [![GitHub stars](https://img.shields.io/github/stars/jy0205/Pyramid-Flow?style=flat&label=%E2%98%85)](https://github.com/jy0205/Pyramid-Flow) |
| 2025 | ICCV | [StreamDiffusion: A Pipeline-level Solution for Real-Time Interactive Generation](https://iccv.thecvf.com/virtual/2025/poster/1798) · [arXiv](https://arxiv.org/abs/2312.12491) · [Code](https://github.com/cumulo-autumn/StreamDiffusion) [![GitHub stars](https://img.shields.io/github/stars/cumulo-autumn/StreamDiffusion?style=flat&label=%E2%98%85)](https://github.com/cumulo-autumn/StreamDiffusion) |
| 2025 | ICLR | [FasterCache: Training-Free Video Diffusion Model Acceleration with High Quality](https://arxiv.org/abs/2410.19355) · [Code](https://github.com/Vchitect/FasterCache) [![GitHub stars](https://img.shields.io/github/stars/Vchitect/FasterCache?style=flat&label=%E2%98%85)](https://github.com/Vchitect/FasterCache) |
| 2025 | CVPR | [Q-DiT: Accurate Post-Training Quantization for Diffusion Transformers](https://cvpr.thecvf.com/virtual/2025/poster/34979) · [arXiv](https://arxiv.org/abs/2406.17343) |
| 2025 | ICLR | [ViDiT-Q: Efficient and Accurate Quantization of Diffusion Transformers for Image and Video Generation](https://arxiv.org/abs/2406.02540) · [Code](https://github.com/A-suozhang/ViDiT-Q) [![GitHub stars](https://img.shields.io/github/stars/A-suozhang/ViDiT-Q?style=flat&label=%E2%98%85)](https://github.com/A-suozhang/ViDiT-Q) |
| 2025 | ICLR | [SVDQuant: Absorbing Outliers by Low-Rank Component for 4-Bit Diffusion Models](https://arxiv.org/abs/2411.05007) · [Code](https://github.com/nunchux-ai/nunchaku) [![GitHub stars](https://img.shields.io/github/stars/nunchux-ai/nunchaku?style=flat&label=%E2%98%85)](https://github.com/nunchux-ai/nunchaku) |
| 2025 | CVPR | [TinyFusion: Diffusion Transformers Learned Shallow](https://cvpr.thecvf.com/virtual/2025/poster/33093) · [arXiv](https://arxiv.org/abs/2412.01199) |
| 2025 | ICML | [SANA 1.5: Efficient Scaling of Training-Time and Inference-Time Compute in Linear Diffusion Transformer](https://arxiv.org/abs/2501.18427) |
| 2025 | ICLR | [Dynamic Diffusion Transformer](https://iclr.cc/virtual/2025/poster/28043) · [arXiv](https://arxiv.org/abs/2410.03456) |
| 2025 | ICML | [SageAttention2: Efficient Attention with Thorough Outlier Smoothing and Per-thread INT4 Quantization](https://arxiv.org/abs/2411.10958) |
| 2025 | NeurIPS | [SageAttention3: Microscaling FP4 Attention for Inference and An Exploration of 8-Bit Training](https://neurips.cc/virtual/2025/poster/118711) · [arXiv](https://arxiv.org/abs/2505.11594) |
| 2025 | NeurIPS | [Sparse VideoGen2: Accelerate Video Generation with Sparse Attention via Semantic-Aware Permutation](https://neurips.cc/virtual/2025/poster/117598) · [arXiv](https://arxiv.org/abs/2505.18875) |
| 2025 | ICCV | [From Reusing to Forecasting: Accelerating Diffusion Models with TaylorSeers](https://iccv.thecvf.com/virtual/2025/poster/448) · [arXiv](https://arxiv.org/abs/2503.06923) |
| 2025 | ICLR | [Deep Compression Autoencoder for Efficient High-Resolution Diffusion Models](https://iclr.cc/virtual/2025/poster/27858) · [arXiv](https://arxiv.org/abs/2410.10733) |
| 2025 | ICLR | [SANA: Efficient High-Resolution Text-to-Image Synthesis with Linear Diffusion Transformers](https://arxiv.org/abs/2410.10629) |
| 2025 | CVPR | [LinGen: Towards High-Resolution Minute-Length Text-to-Video Generation with Linear Computational Complexity](https://cvpr.thecvf.com/virtual/2025/poster/32499) · [arXiv](https://arxiv.org/abs/2412.09856) |
| 2025 | ICLR | [SageAttention: Accurate 8-Bit Attention for Plug-and-play Inference Acceleration](https://iclr.cc/virtual/2025/poster/29829) · [arXiv](https://arxiv.org/abs/2410.02367) |
| 2025 | ICML | [Fast Video Generation with Sliding Tile Attention](https://arxiv.org/abs/2502.04507) |
| 2025 | ICML | [Sparse Video-Gen: Accelerating Video Diffusion Transformers with Spatial-Temporal Sparsity](https://arxiv.org/abs/2502.01776) |
| 2025 | NeurIPS | [Radial Attention: 𝒪(n log n) Sparse Attention for Long Video Generation](https://neurips.cc/virtual/2025/poster/116639) · [arXiv](https://arxiv.org/abs/2506.19852) |
| 2025 | ICLR | [Real-Time Video Generation with Pyramid Attention Broadcast](https://iclr.cc/virtual/2025/poster/28773) · [arXiv](https://arxiv.org/abs/2408.12588) |
| 2025 | ICLR | [Accelerating Diffusion Transformers with Token-wise Feature Caching](https://arxiv.org/abs/2410.05317) |
| 2025 | CVPR | [Timestep Embedding Tells: It's Time to Cache for Video Diffusion Model](https://cvpr.thecvf.com/virtual/2025/poster/33872) · [arXiv](https://arxiv.org/abs/2411.19108) |
| 2024 | ICML | [Align Your Steps: Optimizing Sampling Schedules in Diffusion Models](https://icml.cc/virtual/2024/poster/33134) · [arXiv](https://arxiv.org/abs/2404.14507) |
| 2024 | NeurIPS | [Training-Free Adaptive Diffusion with Bounded Difference Approximation Strategy](https://neurips.cc/virtual/2024/poster/94416) · [arXiv](https://arxiv.org/abs/2410.09873) · [Code](https://github.com/InternScience/AdaptiveDiffusion) [![GitHub stars](https://img.shields.io/github/stars/InternScience/AdaptiveDiffusion?style=flat&label=%E2%98%85)](https://github.com/InternScience/AdaptiveDiffusion) |
| 2024 | CVPR | [Plug-and-Play Diffusion Distillation](https://arxiv.org/abs/2406.01954) |
| 2024 | NeurIPS | [PTQ4DiT: Post-training Quantization for Diffusion Transformers](https://neurips.cc/virtual/2024/poster/95445) · [arXiv](https://arxiv.org/abs/2405.16005) |
| 2024 | ECCV | [MixDQ: Memory-Efficient Few-Step Text-to-Image Diffusion Models with Metric-Decoupled Mixed Precision Quantization](https://eccv.ecva.net/virtual/2024/poster/2514) · [arXiv](https://arxiv.org/abs/2405.17873) |
| 2024 | ICLR | [EfficientDM: Efficient Quantization-Aware Fine-Tuning of Low-Bit Diffusion Models](https://iclr.cc/virtual/2024/poster/18521) · [arXiv](https://arxiv.org/abs/2310.03270) |
| 2024 | CVPR | [VidToMe: Video Token Merging for Zero-Shot Video Editing](https://cvpr.thecvf.com/virtual/2024/poster/31516) · [arXiv](https://arxiv.org/abs/2312.10656) |
| 2024 | arXiv | [LTX-Video: Realtime Video Latent Diffusion](https://arxiv.org/abs/2501.00103) · [Code](https://github.com/Lightricks/LTX-Video) [![GitHub stars](https://img.shields.io/github/stars/Lightricks/LTX-Video?style=flat&label=%E2%98%85)](https://github.com/Lightricks/LTX-Video) |
| 2024 | ECCV | [BK-SDM: A Lightweight, Fast, and Cheap Version of Stable Diffusion](https://eccv.ecva.net/virtual/2024/poster/1770) · [arXiv](https://arxiv.org/abs/2305.15798) |
| 2024 | ECCV | [ZigMa: A DiT-style Zigzag Mamba Diffusion Model](https://eccv.ecva.net/virtual/2024/poster/940) · [arXiv](https://arxiv.org/abs/2403.13802) |
| 2024 | ICLR | [FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning](https://iclr.cc/virtual/2024/poster/17889) · [arXiv](https://arxiv.org/abs/2307.08691) |
| 2024 | NeurIPS | [FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision](https://neurips.cc/virtual/2024/poster/93328) · [arXiv](https://arxiv.org/abs/2407.08608) |
| 2024 | ICLR | [Efficient Streaming Language Models with Attention Sinks](https://iclr.cc/virtual/2024/poster/18794) · [arXiv](https://arxiv.org/abs/2309.17453) |
| 2024 | CVPR | [DeepCache: Accelerating Diffusion Models for Free](https://cvpr.thecvf.com/virtual/2024/poster/29695) · [arXiv](https://arxiv.org/abs/2312.00858) |
| 2024 | NeurIPS | [SGLang: Efficient Execution of Structured Language Model Programs](https://neurips.cc/virtual/2024/poster/94872) · [arXiv](https://arxiv.org/abs/2312.07104) |
| 2024 | PODC | [System Optimizations for Enabling Training of Extreme Long Sequence Transformer Models](https://arxiv.org/abs/2309.14509) |
| 2024 | ICLR | [RingAttention with Blockwise Transformers for Near-Infinite Context](https://iclr.cc/virtual/2024/poster/18463) · [arXiv](https://arxiv.org/abs/2310.01889) |
| 2024 | CVPR | [DistriFusion: Distributed Parallel Inference for High-Resolution Diffusion Models](https://cvpr.thecvf.com/virtual/2024/poster/30271) · [arXiv](https://arxiv.org/abs/2402.19481) |
| 2024 | arXiv | [Video-Infinity: Distributed Long Video Generation](https://arxiv.org/abs/2406.16260) |
| 2024 | arXiv | [xDiT: an Inference Engine for Diffusion Transformers (DiTs) with Massive Parallelism](https://arxiv.org/abs/2411.01738) |
| 2024 | OSDI | [DistServe: Disaggregating prefill and decoding for goodput-optimized large language model serving](https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin) |
| 2023 | NeurIPS | [UniPC: A Unified Predictor-Corrector Framework for Fast Sampling of Diffusion Models](https://neurips.cc/virtual/2023/poster/70766) · [arXiv](https://arxiv.org/abs/2302.04867) · [Code](https://github.com/wl-zhao/UniPC) [![GitHub stars](https://img.shields.io/github/stars/wl-zhao/UniPC?style=flat&label=%E2%98%85)](https://github.com/wl-zhao/UniPC) |
| 2023 | CVPR | [On Distillation of Guided Diffusion Models](https://arxiv.org/abs/2210.03142) |
| 2023 | ICCV | [Q-Diffusion: Quantizing Diffusion Models](https://doi.org/10.1109/ICCV51070.2023.01608) |
| 2023 | ICML | [SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models](https://icml.cc/virtual/2023/poster/25228) · [arXiv](https://arxiv.org/abs/2211.10438) |
| 2023 | SOSP | [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://doi.org/10.1145/3600006.3613165) |
| 2022 | ICLR | [Progressive Distillation for Fast Sampling of Diffusion Models](https://arxiv.org/abs/2202.00512) |
| 2021 | ICLR | [Denoising Diffusion Implicit Models](https://iclr.cc/virtual/2021/poster/2804) · [arXiv](https://arxiv.org/abs/2010.02502) |
| 2021 | NeurIPS Workshop | [Classifier-Free Diffusion Guidance](https://arxiv.org/abs/2207.12598) |

</details>

### Applications

<details>
<summary><strong>Live interaction</strong> · 22 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=live)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| 2026 | EMNLP | [Multi-Faceted Interactivity Alignment in Full-Duplex Speech Models](https://doi.org/10.18653/2026.emnlp-main.2331) |
| 2026 | TML | [Interaction Models: A Scalable Approach to Human-AI Collaboration](https://thinkingmachines.ai/blog/interaction-models/) |
| 2026 | arXiv | [MiniCPM-o 4.5: Towards Real-Time Full-Duplex Omni-Modal Interaction](https://arxiv.org/abs/2604.27393) · [Code](https://github.com/OpenBMB/MiniCPM-V) [![GitHub stars](https://img.shields.io/github/stars/OpenBMB/MiniCPM-V?style=flat&label=%E2%98%85)](https://github.com/OpenBMB/MiniCPM-V) |
| 2026 | arXiv | [Wan-Streamer v0.1: End-to-end Real-time Interactive Foundation Models](https://arxiv.org/abs/2606.25041) |
| 2026 | Blog | [Talking while thinking](https://alex.smola.org/posts/50-talking-while-thinking/) |
| 2026 | ICLR | [MotionStream: Real-Time Video Generation with Interactive Motion Controls](https://arxiv.org/abs/2511.01266) · [Code](https://github.com/alex4727/MotionStream) [![GitHub stars](https://img.shields.io/github/stars/alex4727/MotionStream?style=flat&label=%E2%98%85)](https://github.com/alex4727/MotionStream) |
| 2026 | SIGGRAPH Asia | [Streaming Video Generation with Streaming Force Control](https://arxiv.org/abs/2606.07508) |
| 2026 | arXiv | [4DStreamCtrl: Interactive Video Generation with Online 4D Control](https://arxiv.org/abs/2608.25479) |
| 2026 | SIGGRAPH Asia | [PhysStream: Streaming Physics-Grounded Video Generation with Structured Scene Memory and Fine-Grained Motion Control](https://doi.org/10.1145/3829340.3842176) |
| 2026 | Preprints | [Native Real-Time Interactive Omni Intelligence: A Unified Framework](https://doi.org/10.20944/preprints202610.1649.v1) |
| 2025 | CVPR | [Motion Prompting: Controlling Video Generation with Motion Trajectories](https://cvpr.thecvf.com/virtual/2025/poster/33460) · [arXiv](https://arxiv.org/abs/2412.02700) |
| 2025 | CVPR | [Go-with-the-Flow: Motion-Controllable Video Diffusion Models Using Real-Time Warped Noise](https://arxiv.org/abs/2501.08331) · [Code](https://github.com/Eyeline-Labs/Go-with-the-Flow) [![GitHub stars](https://img.shields.io/github/stars/Eyeline-Labs/Go-with-the-Flow?style=flat&label=%E2%98%85)](https://github.com/Eyeline-Labs/Go-with-the-Flow) |
| 2025 | NeurIPS | [Force Prompting: Video Generation Models Can Learn And Generalize Physics-based Control Signals](https://arxiv.org/abs/2505.19386) · [Code](https://github.com/brown-palm/force-prompting) [![GitHub stars](https://img.shields.io/github/stars/brown-palm/force-prompting?style=flat&label=%E2%98%85)](https://github.com/brown-palm/force-prompting) |
| 2025 | arXiv | [A Survey of Interactive Generative Video](https://arxiv.org/abs/2504.21853) |
| 2024 | arXiv | [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) [![GitHub stars](https://img.shields.io/github/stars/kyutai-labs/moshi?style=flat&label=%E2%98%85)](https://github.com/kyutai-labs/moshi) |
| 2024 | CVPR | [Generative Image Dynamics](https://arxiv.org/abs/2309.07906) · [Code](https://github.com/fltwr/generative-image-dynamics) [![GitHub stars](https://img.shields.io/github/stars/fltwr/generative-image-dynamics?style=flat&label=%E2%98%85)](https://github.com/fltwr/generative-image-dynamics) |
| 2024 | ECCV | [PhysGen: Rigid-Body Physics-Grounded Image-to-Video Generation](https://arxiv.org/abs/2409.18964) · [Code](https://github.com/stevenlsw/physgen) [![GitHub stars](https://img.shields.io/github/stars/stevenlsw/physgen?style=flat&label=%E2%98%85)](https://github.com/stevenlsw/physgen) |
| 2024 | ECCV | [DragAnything: Motion Control for Anything Using Entity Representation](https://eccv.ecva.net/virtual/2024/poster/1397) · [arXiv](https://arxiv.org/abs/2403.07420) |
| 2015 | TOG | [Image-space modal bases for plausible manipulation of objects in video](https://doi.org/10.1145/2816795.2818095) |
| 2013 | CHI | [How fast is fast enough?: a study of the effects of latency in direct-touch pointing tasks](https://doi.org/10.1145/2470654.2481317) |
| 2009 | PNAS | [Universals and cultural variation in turn-taking in conversation](https://doi.org/10.1073/pnas.0903616106) |

</details>

<details>
<summary><strong>Digital humans</strong> · 24 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=avatars)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [AVTR-1: Open Stack for Real-Time Interactive Avatars](https://arxiv.org/abs/2609.22913) |
| 2026 | CSUR | [A Survey of Talking Head Synthesis Techniques: Portrait Generation, Driving Mechanisms, and Editing](https://doi.org/10.1145/3785656) |
| 2026 | WWW Companion | [Talking-Head Generation in Practice](https://doi.org/10.1145/3774905.3794684) |
| 2026 | CVPR | [Avatar Forcing: Real-Time Interactive Head Avatar Generation for Natural Conversation](https://arxiv.org/abs/2601.00664) · [Code](https://github.com/TaekyungKi/AvatarForcing) [![GitHub stars](https://img.shields.io/github/stars/TaekyungKi/AvatarForcing?style=flat&label=%E2%98%85)](https://github.com/TaekyungKi/AvatarForcing) |
| 2026 | ECCV | [Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length](https://eccv.ecva.net/virtual/2026/poster/4171) · [arXiv](https://arxiv.org/abs/2512.04677) |
| 2026 | arXiv | [SoulX-FlashTalk: Real-Time Infinite Streaming of Audio-Driven Avatars via Self-Correcting Bidirectional Distillation](https://arxiv.org/abs/2512.23379) |
| 2026 | arXiv | [SoulX-FlashHead: Oracle-guided Generation of Infinite Real-time Streaming Talking Heads](https://arxiv.org/abs/2602.07449) |
| 2026 | arXiv | [AvatarForcing: One-Step Streaming Talking Avatars via Local-Future Sliding-Window Denoising](https://arxiv.org/abs/2603.14331) |
| 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| 2026 | CVPR | [LiveGesture: Streamable Co-Speech Gesture Generation Model](https://cvpr.thecvf.com/virtual/2026/poster/36398) · [arXiv](https://arxiv.org/abs/2604.10927) |
| 2026 | CVPR | [UniLS: End-to-End Audio-Driven Avatars for Unified Listening and Speaking](https://cvpr.thecvf.com/virtual/2026/poster/39225) · [arXiv](https://arxiv.org/abs/2512.09327) |
| 2025 | CVPR | [Hallo3: Highly Dynamic and Realistic Portrait Image Animation with Video Diffusion Transformer](https://cvpr.thecvf.com/virtual/2025/poster/34789) · [arXiv](https://arxiv.org/abs/2412.00733) |
| 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) · [arXiv](https://arxiv.org/abs/2411.10061) · [Code](https://github.com/antgroup/echomimic_v2) [![GitHub stars](https://img.shields.io/github/stars/antgroup/echomimic_v2?style=flat&label=%E2%98%85)](https://github.com/antgroup/echomimic_v2) |
| 2025 | ACM MM | [Ditto: Motion-Space Diffusion for Controllable Realtime Talking Head Synthesis](https://arxiv.org/abs/2411.19509) · [Code](https://github.com/antgroup/ditto-talkinghead) [![GitHub stars](https://img.shields.io/github/stars/antgroup/ditto-talkinghead?style=flat&label=%E2%98%85)](https://github.com/antgroup/ditto-talkinghead) |
| 2025 | ICCV | [OmniHuman-1: Rethinking the Scaling-Up of One-Stage Conditioned Human Animation Models](https://arxiv.org/abs/2502.01061) |
| 2025 | CVPR | [INFP: Audio-Driven Interactive Head Generation in Dyadic Conversations](https://cvpr.thecvf.com/virtual/2025/poster/33977) · [arXiv](https://arxiv.org/abs/2412.04037) |
| 2024 | ECCV | [EMO: Emote Portrait Alive - Generating Expressive Portrait Videos with Audio2Video Diffusion Model under Weak Conditions](https://eccv.ecva.net/virtual/2024/poster/543) · [arXiv](https://arxiv.org/abs/2402.17485) |
| 2024 | NeurIPS | [VASA-1: Lifelike Audio-Driven Talking Faces Generated in Real Time](https://neurips.cc/virtual/2024/poster/96555) · [arXiv](https://arxiv.org/abs/2404.10667) |
| 2024 | arXiv | [GSTalker: Real-time Audio-Driven Talking Face Generation via Deformable Gaussian Splatting](https://arxiv.org/abs/2404.19040) |
| 2022 | CVPR | [Learning to Listen: Modeling Non-Deterministic Dyadic Facial Motion](https://doi.org/10.1109/CVPR52688.2022.01975) |
| 2022 | CVPR | [FaceFormer: Speech-Driven 3D Facial Animation with Transformers](https://doi.org/10.1109/CVPR52688.2022.01821) |
| 2021 | CVPR | [Flow-Guided One-Shot Talking Face Generation With a High-Resolution Audio-Visual Dataset](https://doi.org/10.1109/CVPR46437.2021.00366) |
| 2020 | ACM MM | [A Lip Sync Expert Is All You Need for Speech to Lip Generation In the Wild](https://doi.org/10.1145/3394171.3413532) |

</details>

<details>
<summary><strong>Video editing</strong> · 35 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=editing)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion](https://arxiv.org/abs/2608.03974) · [Code](https://github.com/jd-opensource/JoyAI-Video-Edit) [![GitHub stars](https://img.shields.io/github/stars/jd-opensource/JoyAI-Video-Edit?style=flat&label=%E2%98%85)](https://github.com/jd-opensource/JoyAI-Video-Edit) |
| 2026 | NeurIPS | [EditDistill: Is It Possible to Guide Video Editing with Image Editing](https://arxiv.org/abs/2610.34303) |
| 2026 | CVPRF | [Consistent Video Editing as Flow-Driven Image-to-Video Generation](https://arxiv.org/abs/2506.07713) |
| 2026 | ECCV | [OSVE: One Step Video Editing with One Step Diffusion Models](https://arxiv.org/abs/2607.19895) |
| 2026 | CVPR | [RFDM: Residual Flow Diffusion Models for Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/38778) |
| 2026 | ICLR | [EditVerse: Unifying Image and Video Editing and Generation with In-Context Learning](https://arxiv.org/abs/2509.20360) |
| 2026 | arXiv | [Kiwi-Edit: Versatile Video Editing via Instruction and Reference Guidance](https://arxiv.org/abs/2603.02175) · [Code](https://github.com/showlab/Kiwi-Edit) [![GitHub stars](https://img.shields.io/github/stars/showlab/Kiwi-Edit?style=flat&label=%E2%98%85)](https://github.com/showlab/Kiwi-Edit) |
| 2026 | arXiv | [EditStream: A Unified Autoregressive Framework for Interactive Video Generation and Editing](https://arxiv.org/abs/2608.21424) |
| 2026 | arXiv | [EditaLive! Unified Character Video Editing for Live Streaming](https://arxiv.org/abs/2608.27123) · [Code](https://github.com/GVCLab/EditaLive) [![GitHub stars](https://img.shields.io/github/stars/GVCLab/EditaLive?style=flat&label=%E2%98%85)](https://github.com/GVCLab/EditaLive) |
| 2026 | arXiv | [Adapting VACE for Real-Time Autoregressive Video Diffusion](https://arxiv.org/abs/2602.14381) |
| 2026 | arXiv | [Streaming Video Editing with Easy Adaptation](https://arxiv.org/abs/2609.24788) · [Code](https://github.com/YujiaHu1109/SVEET) [![GitHub stars](https://img.shields.io/github/stars/YujiaHu1109/SVEET?style=flat&label=%E2%98%85)](https://github.com/YujiaHu1109/SVEET) |
| 2026 | ECCV | [StreamGVE: Training-Free Video Editing via Few-Step Streaming Video Generation](https://eccv.ecva.net/virtual/2026/poster/3345) |
| 2026 | NeurIPS | [AR-Edit: Training-Free Autoregressive Video Editing without Inversion](https://arxiv.org/abs/2611.09795) |
| 2026 | ECCV | [LiveEdit: Towards Real-Time Diffusion-Based Streaming Video Editing](https://eccv.ecva.net/virtual/2026/poster/4792) · [arXiv](https://arxiv.org/abs/2606.26740) · [Code](https://github.com/cp-cp/LiveEdit) [![GitHub stars](https://img.shields.io/github/stars/cp-cp/LiveEdit?style=flat&label=%E2%98%85)](https://github.com/cp-cp/LiveEdit) |
| 2026 | WACV | [SmoothDiffusion-VE: Real-Time Generative Video Editing Using Adaptive Feature Cache](https://openaccess.thecvf.com/content/WACV2026/html/Munir_SmoothDiffusion-VE_Real-time_Generative_Video_Editing_Using_Adaptive_Feature_Cache_WACV_2026_paper.html) |
| 2026 | CVPR | [EgoEdit: Dataset, Real-Time Streaming Model, and Benchmark for Egocentric Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/39336) · [arXiv](https://arxiv.org/abs/2512.06065) · [Code](https://github.com/snap-research/EgoEdit) [![GitHub stars](https://img.shields.io/github/stars/snap-research/EgoEdit?style=flat&label=%E2%98%85)](https://github.com/snap-research/EgoEdit) |
| 2026 | ECCV | [Consistent Video-to-Video Translation via Explicit Correspondences](https://arxiv.org/abs/2611.17298) |
| 2026 | ECCV | [Memory-V2V: Memory-Augmented Video-to-Video Diffusion for Consistent Multi-Turn Editing](https://eccv.ecva.net/virtual/2026/poster/4121) · [arXiv](https://arxiv.org/abs/2601.16296) |
| 2026 | arXiv | [MoviEdit: Long-form Multi-Shot Video Editing Made Easy](https://arxiv.org/abs/2611.02737) · [Code](https://github.com/adobe-research/MoviEdit-Bench) [![GitHub stars](https://img.shields.io/github/stars/adobe-research/MoviEdit-Bench?style=flat&label=%E2%98%85)](https://github.com/adobe-research/MoviEdit-Bench) |
| 2026 | ECCV | [DiT as Real-Time Rerenderer: Streaming Video Stylization with Autoregressive Diffusion Transformer](https://arxiv.org/abs/2604.13509) |
| 2026 | arXiv | [VideoBanana: Agentic Multi-Turn Conversational Video Editing](https://arxiv.org/abs/2611.35928) · [Code](https://github.com/taco-group/VideoBanana) [![GitHub stars](https://img.shields.io/github/stars/taco-group/VideoBanana?style=flat&label=%E2%98%85)](https://github.com/taco-group/VideoBanana) |
| 2025 | ICCV | [VACE: All-in-One Video Creation and Editing](https://iccv.thecvf.com/virtual/2025/poster/1005) · [arXiv](https://arxiv.org/abs/2503.07598) · [Code](https://github.com/ali-vilab/VACE) [![GitHub stars](https://img.shields.io/github/stars/ali-vilab/VACE?style=flat&label=%E2%98%85)](https://github.com/ali-vilab/VACE) |
| 2025 | ICLR | [Looking Backward: Streaming Video-to-Video Translation with Feature Banks](https://arxiv.org/abs/2405.15757) · [Code](https://github.com/Jeff-LiangF/streamv2v) [![GitHub stars](https://img.shields.io/github/stars/Jeff-LiangF/streamv2v?style=flat&label=%E2%98%85)](https://github.com/Jeff-LiangF/streamv2v) |
| 2025 | Decart | [Lucy Edit: Open-Weight Text-Guided Video Editing](https://d2drjpuinn46lb.cloudfront.net/Lucy_Edit__High_Fidelity_Text_Guided_Video_Editing.pdf) |
| 2025 | Decart | [Introducing MirageLSD: The First Live-Stream Diffusion (LSD) AI Model](https://x.com/DecartAI/status/1945947692871692667) |
| 2025 | DICTA | [Streaming Video Diffusion: Online Video Editing with Diffusion Models](https://doi.org/10.1109/DICTA68720.2025.11302466) · [Code](https://github.com/Chenfeng1271/SVDiff) [![GitHub stars](https://img.shields.io/github/stars/Chenfeng1271/SVDiff?style=flat&label=%E2%98%85)](https://github.com/Chenfeng1271/SVDiff) |
| 2024 | ICLR | [TokenFlow: Consistent Diffusion Features for Consistent Video Editing](https://iclr.cc/virtual/2024/poster/17936) · [arXiv](https://arxiv.org/abs/2307.10373) |
| 2024 | TMLR | [AnyV2V: A Tuning-Free Framework For Any Video-to-Video Editing Tasks](https://arxiv.org/abs/2403.14468) · [Code](https://github.com/TIGER-AI-Lab/AnyV2V) [![GitHub stars](https://img.shields.io/github/stars/TIGER-AI-Lab/AnyV2V?style=flat&label=%E2%98%85)](https://github.com/TIGER-AI-Lab/AnyV2V) |
| 2024 | CVPR | [FlowVid: Taming Imperfect Optical Flows for Consistent Video-to-Video Synthesis](https://arxiv.org/abs/2312.17681) |
| 2024 | arXiv | [Live2Diff: Live Stream Translation via Uni-directional Attention in Video Diffusion Models](https://arxiv.org/abs/2407.08701) |
| 2023 | ICCV | [FateZero: Fusing Attentions for Zero-shot Text-based Video Editing](https://doi.org/10.1109/ICCV51070.2023.01460) |
| 2023 | SIGGRAPH Asia | [Rerender A Video: Zero-Shot Text-Guided Video-to-Video Translation](https://arxiv.org/abs/2306.07954) · [Code](https://github.com/williamyang1991/Rerender_A_Video) [![GitHub stars](https://img.shields.io/github/stars/williamyang1991/Rerender_A_Video?style=flat&label=%E2%98%85)](https://github.com/williamyang1991/Rerender_A_Video) |
| 2022 | ICLR | [SDEdit: Guided Image Synthesis and Editing with Stochastic Differential Equations](https://openreview.net/forum?id=aBsCjcPu_tE) |
| 2018 | ECCV | [Learning Blind Video Temporal Consistency](https://arxiv.org/abs/1808.00449) |
| 2017 | ICCV | [Coherent Online Video Style Transfer](https://doi.org/10.1109/ICCV.2017.126) |

</details>

<details>
<summary><strong>Playable worlds</strong> · 55 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=worlds)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICML | [WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling](https://arxiv.org/abs/2512.14614) · [Code](https://github.com/Tencent-Hunyuan/HY-WorldPlay) [![GitHub stars](https://img.shields.io/github/stars/Tencent-Hunyuan/HY-WorldPlay?style=flat&label=%E2%98%85)](https://github.com/Tencent-Hunyuan/HY-WorldPlay) |
| 2026 | arXiv | [Matrix-Game 3.0: Real-Time and Streaming Interactive World Model with Long-Horizon Memory](https://arxiv.org/abs/2604.08995) |
| 2026 | CVPR | [Yume1.5: A Text-Controlled Interactive World Generation Model](https://arxiv.org/abs/2512.22096) · [Code](https://github.com/stdstu12/YUME) [![GitHub stars](https://img.shields.io/github/stars/stdstu12/YUME?style=flat&label=%E2%98%85)](https://github.com/stdstu12/YUME) |
| 2026 | CVPRW | [GameCraft-2: Instruction-following Interactive Game World Model](https://arxiv.org/abs/2511.23429) |
| 2026 | arXiv | [Zing-0.5: Toward Playable Worlds with Real-Time Joint Action and Text Control](https://arxiv.org/abs/2609.17909) |
| 2026 | arXiv | [Hy-Nomas: Towards Free-form Interactive World Generation](https://arxiv.org/abs/2610.36729) · [Code](https://github.com/Tencent-Hunyuan/Hy-Nomas) [![GitHub stars](https://img.shields.io/github/stars/Tencent-Hunyuan/Hy-Nomas?style=flat&label=%E2%98%85)](https://github.com/Tencent-Hunyuan/Hy-Nomas) |
| 2026 | arXiv | [Matrix-game 2.0: An open-source, real-time, and streaming interactive world model](https://arxiv.org/abs/2508.13009) |
| 2026 | ECCV | [HiAR: Efficient Autoregressive Long Video Generation via Hierarchical Denoising](https://arxiv.org/abs/2603.08703) · [Code](https://github.com/Jacky-hate/HiAR) [![GitHub stars](https://img.shields.io/github/stars/Jacky-hate/HiAR?style=flat&label=%E2%98%85)](https://github.com/Jacky-hate/HiAR) |
| 2026 | CVPRW | [WorldCam: Interactive Autoregressive 3D Gaming Worlds with Camera Pose as a Unifying Geometric Representation](https://arxiv.org/abs/2603.16871) · [Code](https://github.com/cvlab-kaist/WorldCam) [![GitHub stars](https://img.shields.io/github/stars/cvlab-kaist/WorldCam?style=flat&label=%E2%98%85)](https://github.com/cvlab-kaist/WorldCam) |
| 2026 | arXiv | [Matrix-Game 3.5: Enhancing Real-Time Streaming Interactive World Models with Patch Memory](https://arxiv.org/abs/2608.29910) · [Code](https://github.com/Riemann-Dynamics/Matrix-Game-3.5) [![GitHub stars](https://img.shields.io/github/stars/Riemann-Dynamics/Matrix-Game-3.5?style=flat&label=%E2%98%85)](https://github.com/Riemann-Dynamics/Matrix-Game-3.5) |
| 2026 | NeurIPS | [ActWorld: From Explorable to Interactive World Model via Action-Aware Memory](https://arxiv.org/abs/2606.17730) |
| 2026 | arXiv | [StatePlay: State-Aware Game World Models for Mechanics-Consistent Generation](https://arxiv.org/abs/2607.26754) · [Code](https://github.com/YeyingLab/StatePlay) [![GitHub stars](https://img.shields.io/github/stars/YeyingLab/StatePlay?style=flat&label=%E2%98%85)](https://github.com/YeyingLab/StatePlay) |
| 2026 | arXiv | [PlayGen2: Learning Real-Time Playable Worlds with Explicit 3D State](https://arxiv.org/abs/2611.07867) |
| 2026 | arXiv | [Programmable World Model](https://arxiv.org/abs/2609.10540) · [Code](https://github.com/AlayaLab/PWM) [![GitHub stars](https://img.shields.io/github/stars/AlayaLab/PWM?style=flat&label=%E2%98%85)](https://github.com/AlayaLab/PWM) |
| 2026 | arXiv | [Code World Model: Coding Agent as World Brain](https://arxiv.org/abs/2608.25927) |
| 2026 | arXiv | [Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds](https://arxiv.org/abs/2610.27999) |
| 2026 | Google DeepMind | [Genie 4: A New Generation of World Simulation](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/) |
| 2026 | arXiv | [HelixWorld: A Real-time Interactive Audio-Visual World Model](https://arxiv.org/abs/2609.38123) · [Code](https://github.com/NoizAI/HelixWorld) [![GitHub stars](https://img.shields.io/github/stars/NoizAI/HelixWorld?style=flat&label=%E2%98%85)](https://github.com/NoizAI/HelixWorld) |
| 2026 | arXiv | [Advancing Open-source World Models](https://arxiv.org/abs/2601.20540) · [Code](https://github.com/Robbyant/lingbot-world) [![GitHub stars](https://img.shields.io/github/stars/Robbyant/lingbot-world?style=flat&label=%E2%98%85)](https://github.com/Robbyant/lingbot-world) |
| 2026 | arXiv | [Infinite Worlds with Versatile Interactions](https://arxiv.org/abs/2607.07534) · [Code](https://github.com/Robbyant/lingbot-world-v2) [![GitHub stars](https://img.shields.io/github/stars/Robbyant/lingbot-world-v2?style=flat&label=%E2%98%85)](https://github.com/Robbyant/lingbot-world-v2) |
| 2026 | NeurIPS | [Solaris: Building a Multiplayer Video World Model in Minecraft](https://arxiv.org/abs/2602.22208) · [Code](https://github.com/solaris-wm/solaris) [![GitHub stars](https://img.shields.io/github/stars/solaris-wm/solaris?style=flat&label=%E2%98%85)](https://github.com/solaris-wm/solaris) |
| 2026 | arXiv | [MultiGen: Level-Design for Editable Multiplayer Worlds in Diffusion Game Engines](https://arxiv.org/abs/2603.06679) |
| 2026 | arXiv | [MASS: Multiplayer World Models with Authoritative Shared State](https://arxiv.org/abs/2608.06257) |
| 2026 | arXiv | [Multiplayer Interactive World Models with Representation Autoencoders](https://arxiv.org/abs/2607.05352) · [Code](https://github.com/mira-wm/mira) [![GitHub stars](https://img.shields.io/github/stars/mira-wm/mira?style=flat&label=%E2%98%85)](https://github.com/mira-wm/mira) |
| 2026 | arXiv | [WMEval: Evaluating Interactive World Models Grounded on Physical Simulations](https://arxiv.org/abs/2610.33894) |
| 2026 | arXiv | [Towards Interactive Video World Modeling: Frontiers, Challenges, Benchmarks, and Future Trends](https://arxiv.org/abs/2606.01164) |
| 2025 | arXiv | [Hunyuan-GameCraft: High-dynamic Interactive Game Video Generation with Hybrid History Condition](https://arxiv.org/abs/2506.17201) |
| 2025 | ICLR | [GameGen-X: Interactive Open-world Game Video Generation](https://iclr.cc/virtual/2025/poster/30764) · [arXiv](https://arxiv.org/abs/2411.00769) · [Code](https://github.com/GameGen-X/GameGen-X) [![GitHub stars](https://img.shields.io/github/stars/GameGen-X/GameGen-X?style=flat&label=%E2%98%85)](https://github.com/GameGen-X/GameGen-X) |
| 2025 | ICLR | [Diffusion Models Are Real-Time Game Engines](https://iclr.cc/virtual/2025/poster/29770) · [arXiv](https://arxiv.org/abs/2408.14837) |
| 2025 | ICML | [AdaWorld: Learning Adaptable World Models with Latent Actions](https://arxiv.org/abs/2503.18938) · [Code](https://github.com/Little-Podi/AdaWorld) [![GitHub stars](https://img.shields.io/github/stars/Little-Podi/AdaWorld?style=flat&label=%E2%98%85)](https://github.com/Little-Podi/AdaWorld) |
| 2025 | arXiv | [Yume: An Interactive World Generation Model](https://arxiv.org/abs/2507.17744) |
| 2025 | ICCV | [GameFactory: Creating New Games with Generative Interactive Videos](https://iccv.thecvf.com/virtual/2025/poster/107) · [arXiv](https://arxiv.org/abs/2501.08325) · [Code](https://github.com/KlingAIResearch/GameFactory) [![GitHub stars](https://img.shields.io/github/stars/KlingAIResearch/GameFactory?style=flat&label=%E2%98%85)](https://github.com/KlingAIResearch/GameFactory) |
| 2025 | arXiv | [MineWorld: a Real-Time and Open-Source Interactive World Model on Minecraft](https://arxiv.org/abs/2504.08388) · [Code](https://github.com/microsoft/mineworld) [![GitHub stars](https://img.shields.io/github/stars/microsoft/mineworld?style=flat&label=%E2%98%85)](https://github.com/microsoft/mineworld) |
| 2025 | NeurIPS | [The Matrix: Infinite-Horizon World Generation with Real-Time Moving Control](https://arxiv.org/abs/2412.03568) |
| 2025 | arXiv | [Yan: Foundational Interactive Video Generation](https://arxiv.org/abs/2508.08601) |
| 2025 | arXiv | [Matrix-Game: Interactive World Foundation Model](https://arxiv.org/abs/2506.18701) · [Code](https://github.com/SkyworkAI/Matrix-Game) [![GitHub stars](https://img.shields.io/github/stars/SkyworkAI/Matrix-Game?style=flat&label=%E2%98%85)](https://github.com/SkyworkAI/Matrix-Game) |
| 2025 | ICCVW | [Model as a Game: On Numerical and Spatial Consistency for Generative Games](https://doi.org/10.1109/ICCVW69036.2025.00205) |
| 2025 | Google DeepMind | [Genie 3: A New Frontier for World Models](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) |
| 2025 | Nature | [World and Human Action Models towards gameplay ideation](https://doi.org/10.1038/s41586-025-08600-3) |
| 2025 | Microsoft Research | [WHAMM: Real-Time World Modelling of Interactive Environments](https://www.microsoft.com/en-us/research/articles/whamm-real-time-world-modelling-of-interactive-environments/) |
| 2024 | ICML | [Genie: Generative Interactive Environments](https://icml.cc/virtual/2024/poster/33646) · [arXiv](https://arxiv.org/abs/2402.15391) |
| 2024 | Google DeepMind | [Genie 2: A Large-Scale Foundation World Model](https://deepmind.google/blog/genie-2-a-large-scale-foundation-world-model/) |
| 2024 | Decart and Etched | [Oasis: A Universe in a Transformer](https://oasis-model.github.io/) |
| 2024 | NeurIPS | [Diffusion for World Modeling: Visual Details Matter in Atari](https://neurips.cc/virtual/2024/poster/95428) · [arXiv](https://arxiv.org/abs/2405.12399) · [Code](https://github.com/eloialonso/diamond) [![GitHub stars](https://img.shields.io/github/stars/eloialonso/diamond?style=flat&label=%E2%98%85)](https://github.com/eloialonso/diamond) |
| 2024 | TOG | [Promptable Game Models: Text-guided Game Simulation via Masked Diffusion Models](https://doi.org/10.1145/3635705) |
| 2024 | arXiv | [Playable Game Generation](https://arxiv.org/abs/2412.00887) · [Code](https://github.com/GreatX3/Playable-Game-Generation) [![GitHub stars](https://img.shields.io/github/stars/GreatX3/Playable-Game-Generation?style=flat&label=%E2%98%85)](https://github.com/GreatX3/Playable-Game-Generation) |
| 2023 | TPAMI | [Enhancing Photorealism Enhancement](https://doi.org/10.1109/TPAMI.2022.3166687) · [Code](https://github.com/isl-org/PhotorealismEnhancement) [![GitHub stars](https://img.shields.io/github/stars/isl-org/PhotorealismEnhancement?style=flat&label=%E2%98%85)](https://github.com/isl-org/PhotorealismEnhancement) |
| 2022 | CVPR | [Playable Environments: Video Manipulation in Space and Time](https://doi.org/10.1109/CVPR52688.2022.00357) |
| 2022 | NeurIPS | [Video PreTraining (VPT): Learning to Act by Watching Unlabeled Online Videos](https://neurips.cc/virtual/2022/poster/54699) · [arXiv](https://arxiv.org/abs/2206.11795) |
| 2021 | CVPR | [Playable Video Generation](https://doi.org/10.1109/CVPR46437.2021.00993) |
| 2020 | ICLR | [Model Based Reinforcement Learning for Atari](https://openreview.net/forum?id=S1xCPJHtDB) |
| 2020 | CVPR | [Learning to Simulate Dynamic Environments With GameGAN](https://doi.org/10.1109/CVPR42600.2020.00131) |
| 2018 | NeurIPS | [Recurrent World Models Facilitate Policy Evolution](https://proceedings.neurips.cc/paper/2018/hash/2de5d16682c3c35007e4e92982f1a2ba-Abstract.html) · [Code](https://github.com/hardmaru/WorldModelsExperiments) [![GitHub stars](https://img.shields.io/github/stars/hardmaru/WorldModelsExperiments?style=flat&label=%E2%98%85)](https://github.com/hardmaru/WorldModelsExperiments) |
| 2017 | ICLR | [Recurrent Environment Simulators](https://openreview.net/forum?id=B1s6xvqlx) |
| 2015 | NeurIPS | [Action-Conditional Video Prediction using Deep Networks in Atari Games](https://proceedings.neurips.cc/paper/2015/hash/6ba3af5d7b2790e73f0de32e5c8c1798-Abstract.html) |

</details>

<details>
<summary><strong>Embodied AI</strong> · 37 references</summary>

[Explore this topic on the project page](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=embodied)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | CoRL | [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) · [Code](https://github.com/dreamzero0/dreamzero) [![GitHub stars](https://img.shields.io/github/stars/dreamzero0/dreamzero?style=flat&label=%E2%98%85)](https://github.com/dreamzero0/dreamzero) |
| 2026 | arXiv | [World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074) |
| 2026 | RSS | [Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) · [Code](https://github.com/Robbyant/lingbot-va) [![GitHub stars](https://img.shields.io/github/stars/Robbyant/lingbot-va?style=flat&label=%E2%98%85)](https://github.com/Robbyant/lingbot-va) |
| 2026 | CoRL Workshop | [OpenWAM: An Open Framework for Composable World-Action Models](https://arxiv.org/abs/2610.07922) |
| 2026 | ICLR | [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://proceedings.iclr.cc/paper_files/paper/2026/hash/748becc400a57c0e31cfe6a2e7951467-Abstract-Conference.html) |
| 2026 | arXiv | [Zero-WAM: In-Context World-Action Modeling from Human Videos for Open-Ended Task Generalization](https://arxiv.org/abs/2608.26103) · [Code](https://github.com/robbyant-research/Zero-WAM) [![GitHub stars](https://img.shields.io/github/stars/robbyant-research/Zero-WAM?style=flat&label=%E2%98%85)](https://github.com/robbyant-research/Zero-WAM) |
| 2026 | arXiv | [ABot-M0.5: Unified Mobility-and-Manipulation World Action Model](https://arxiv.org/abs/2607.00678) |
| 2026 | arXiv | [Long-WAM: Scaling the Context of World-Action Models](https://arxiv.org/abs/2610.10528) |
| 2026 | arXiv | [LongLive-2.0: An NVFP4 Parallel Infrastructure for Long Video Generation](https://arxiv.org/abs/2605.18739) |
| 2026 | arXiv | [Streaming Visual Memory for Generative World-Action Models](https://arxiv.org/abs/2611.40433) |
| 2026 | arXiv | [StateWAM: Persistent World State for World Action Models](https://arxiv.org/abs/2612.11841) |
| 2026 | arXiv | [Native Video-Action Pretraining for Generalizable Robot Control](https://arxiv.org/abs/2607.08639) |
| 2026 | NeurIPS | [Next Forcing: World Action Modeling with Multi-Chunk Prediction](https://arxiv.org/abs/2606.11187) · [Code](https://github.com/gangweix/next-forcing) [![GitHub stars](https://img.shields.io/github/stars/gangweix/next-forcing?style=flat&label=%E2%98%85)](https://github.com/gangweix/next-forcing) |
| 2026 | arXiv | [Streaming-WAM: Action-Conditioned World-Action Model for Asynchronous Robot Manipulation](https://arxiv.org/abs/2609.28927) |
| 2026 | arXiv | [StreamingWAM: Streaming World Action Modeling via Chunk-Wise Staircase Flow Matching](https://arxiv.org/abs/2610.15585) |
| 2026 | arXiv | [Real-Time VLAs with World Model Foresight](https://arxiv.org/abs/2612.17132) · [Code](https://github.com/ky-ji/WM4VLA) [![GitHub stars](https://img.shields.io/github/stars/ky-ji/WM4VLA?style=flat&label=%E2%98%85)](https://github.com/ky-ji/WM4VLA) |
| 2026 | arXiv | [SAVE-WAM: Speculative Action Verification with Environment Feedback for Asynchronous World-Action Models](https://arxiv.org/abs/2611.36361) |
| 2026 | arXiv | [RealtimeWAM: One-Step Asynchronous World Action Models](https://arxiv.org/abs/2610.06617) · [Code](https://github.com/ModelTC/LightX2V) [![GitHub stars](https://img.shields.io/github/stars/ModelTC/LightX2V?style=flat&label=%E2%98%85)](https://github.com/ModelTC/LightX2V) |
| 2026 | NeurIPS | [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) |
| 2026 | arXiv | [KIWI: An Adaptive Robot Policy with Key-Interval World Imagination](https://arxiv.org/abs/2612.08995) |
| 2026 | arXiv | [PAD-WAM: Predict As Needed in World Action Model](https://arxiv.org/abs/2612.14844) |
| 2026 | ICLR | [Vid2World: Crafting Video Diffusion Models to Interactive World Models](https://arxiv.org/abs/2505.14357) |
| 2026 | CoRL Workshop | [UMI-WM: Interactive World Modeling for Bimanual Manipulation from Wrist Cameras](https://arxiv.org/abs/2610.23913) |
| 2026 | arXiv | [LinearEWM: Linear-Time Action-Conditioned Embodied World Model as Robot Simulator](https://arxiv.org/abs/2612.10559) |
| 2026 | ECCV | [Learning Transferable Dynamics Priors from Action to World Modeling](https://arxiv.org/abs/2606.29501) |
| 2026 | arXiv | [MiniWorld: Democratizing the Training of Video World Models from Scratch](https://arxiv.org/abs/2608.01127) · [Code](https://github.com/Zhao-Yian/MiniWorld) [![GitHub stars](https://img.shields.io/github/stars/Zhao-Yian/MiniWorld?style=flat&label=%E2%98%85)](https://github.com/Zhao-Yian/MiniWorld) |
| 2026 | ICML | [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](https://arxiv.org/abs/2602.06949) |
| 2026 | arXiv | [World-VLA-Loop: Closed-Loop Learning of Video World Model and VLA Policy](https://arxiv.org/abs/2602.06508) |
| 2026 | arXiv | [Beyond the Happy Path: Generalizing Robot World Models from Simulated Failures](https://arxiv.org/abs/2611.33925) · [Code](https://github.com/aim-uofa/WorldReforge) [![GitHub stars](https://img.shields.io/github/stars/aim-uofa/WorldReforge?style=flat&label=%E2%98%85)](https://github.com/aim-uofa/WorldReforge) |
| 2025 | arXiv | [Data Assessment for Embodied Intelligence](https://arxiv.org/abs/2511.09119) |
| 2025 | IJRR | [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://doi.org/10.1177/02783649241273668) · [Code](https://github.com/real-stanford/diffusion_policy) [![GitHub stars](https://img.shields.io/github/stars/real-stanford/diffusion_policy?style=flat&label=%E2%98%85)](https://github.com/real-stanford/diffusion_policy) |
| 2025 | ICRA | [Fast Policy Synthesis with Variable Noise Diffusion Models](https://streaming-diffusion-policy.github.io/) |
| 2025 | NeurIPS | [Real-Time Execution of Action Chunking Flow Policies](https://neurips.cc/virtual/2025/poster/117747) · [arXiv](https://arxiv.org/abs/2506.07339) |
| 2024 | RSS | [Yell At Your Robot: Improving On-the-Fly from Language Corrections](https://arxiv.org/abs/2403.12910) |
| 2023 | NeurIPS | [Learning Universal Policies via Text-Guided Video Generation](https://arxiv.org/abs/2302.00111) |
| 2023 | RSS | [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://roboticsproceedings.org/rss19/p016.html) · [Code](https://github.com/tonyzhaozh/act) [![GitHub stars](https://img.shields.io/github/stars/tonyzhaozh/act?style=flat&label=%E2%98%85)](https://github.com/tonyzhaozh/act) |
| 2017 | CoRL | [Self-Supervised Visual Planning with Temporal Skip Connections](https://proceedings.mlr.press/v78/frederik-ebert17a.html) |

</details>

### Datasets & Benchmarks

#### Datasets

[Browse 92 references](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets) on training datasets and data collection methods by research area.

<details>
<summary><strong>Video generation</strong> · 10 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets&direction=video)

| Dataset or training data | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| Action100M | 2026 | CVPRW | [Action100M: A Large-scale Video Action Dataset](https://arxiv.org/abs/2601.10592) · [Code](https://github.com/facebookresearch/Action100M) [![GitHub stars](https://img.shields.io/github/stars/facebookresearch/Action100M?style=flat&label=%E2%98%85)](https://github.com/facebookresearch/Action100M) |
| OpenVid | 2025 | ICLR | [OpenVid-1M: A Large-Scale High-Quality Dataset for Text-to-video Generation](https://iclr.cc/virtual/2025/poster/28653) · [arXiv](https://arxiv.org/abs/2407.02371) · [Code](https://github.com/NJU-PCALab/OpenVid-1M) [![GitHub stars](https://img.shields.io/github/stars/NJU-PCALab/OpenVid-1M?style=flat&label=%E2%98%85)](https://github.com/NJU-PCALab/OpenVid-1M) |
| Koala-36M | 2025 | CVPR | [Koala-36M: A Large-scale Video Dataset Improving Consistency between Fine-grained Conditions and Video Content](https://cvpr.thecvf.com/virtual/2025/poster/33496) · [arXiv](https://arxiv.org/abs/2410.08260) |
| VideoUFO | 2025 | NeurIPS D&amp;B | [VideoUFO: A Million-Scale User-Focused Dataset for Text-to-Video Generation](https://neurips.cc/virtual/2025/poster/121391) · [arXiv](https://arxiv.org/abs/2503.01739) · [Code](https://github.com/WangWenhao0716/BenchUFO) [![GitHub stars](https://img.shields.io/github/stars/WangWenhao0716/BenchUFO?style=flat&label=%E2%98%85)](https://github.com/WangWenhao0716/BenchUFO) |
| InternVid | 2024 | ICLR | [InternVid: A Large-scale Video-Text Dataset for Multimodal Understanding and Generation](https://iclr.cc/virtual/2024/poster/18829) · [arXiv](https://arxiv.org/abs/2307.06942) · [Code](https://github.com/OpenGVLab/InternVideo) [![GitHub stars](https://img.shields.io/github/stars/OpenGVLab/InternVideo?style=flat&label=%E2%98%85)](https://github.com/OpenGVLab/InternVideo) |
| Panda-70M | 2024 | CVPR | [Panda-70M: Captioning 70M Videos with Multiple Cross-Modality Teachers](https://cvpr.thecvf.com/virtual/2024/poster/29577) · [arXiv](https://arxiv.org/abs/2402.19479) |
| VidProM | 2024 | NeurIPS D&amp;B | [VidProM: A Million-scale Real Prompt-Gallery Dataset for Text-to-Video Diffusion Models](https://neurips.cc/virtual/2024/poster/97505) · [arXiv](https://arxiv.org/abs/2403.06098) · [Code](https://github.com/WangWenhao0716/VidProM) [![GitHub stars](https://img.shields.io/github/stars/WangWenhao0716/VidProM?style=flat&label=%E2%98%85)](https://github.com/WangWenhao0716/VidProM) |
| LVD-2M | 2024 | NeurIPS D&amp;B | [LVD-2M: A Long-take Video Dataset with Temporally Dense Captions](https://neurips.cc/virtual/2024/poster/97774) · [arXiv](https://arxiv.org/abs/2410.10816) · [Code](https://github.com/SilentView/LVD-2M) [![GitHub stars](https://img.shields.io/github/stars/SilentView/LVD-2M?style=flat&label=%E2%98%85)](https://github.com/SilentView/LVD-2M) |
| MiraData | 2024 | NeurIPS D&amp;B | [MiraData: A Large-Scale Video Dataset with Long Durations and Structured Captions](https://neurips.cc/virtual/2024/poster/97866) · [arXiv](https://arxiv.org/abs/2407.06358) |
| WebVid-10M | 2021 | ICCV | [Frozen in Time: A Joint Video and Image Encoder for End-to-End Retrieval](https://doi.org/10.1109/ICCV48922.2021.00175) |

</details>

<details>
<summary><strong>World models &amp; gaming</strong> · 20 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets&direction=worlds)

| Dataset or training data | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| Solaris | 2026 | NeurIPS | [Solaris: Building a Multiplayer Video World Model in Minecraft](https://arxiv.org/abs/2602.22208) · [Code](https://github.com/solaris-wm/solaris) [![GitHub stars](https://img.shields.io/github/stars/solaris-wm/solaris?style=flat&label=%E2%98%85)](https://github.com/solaris-wm/solaris) |
| SpatialVID | 2026 | CVPR | [SpatialVID: A Large-Scale Video Dataset with Spatial Annotations](https://arxiv.org/abs/2509.09676) · [Code](https://github.com/NJU-3DV/SpatialVID) [![GitHub stars](https://img.shields.io/github/stars/NJU-3DV/SpatialVID?style=flat&label=%E2%98%85)](https://github.com/NJU-3DV/SpatialVID) |
| OmniWorld | 2026 | ICLR | [OmniWorld: A Multi-Domain and Multi-Modal Dataset for 4D World Modeling](https://iclr.cc/virtual/2026/poster/10011787) · [arXiv](https://arxiv.org/abs/2509.12201) · [Code](https://github.com/yangzhou24/OmniWorld) [![GitHub stars](https://img.shields.io/github/stars/yangzhou24/OmniWorld?style=flat&label=%E2%98%85)](https://github.com/yangzhou24/OmniWorld) |
| Sekai2 | 2026 | arXiv | [Sekai2: From World Exploration to Interactive World Modeling](https://arxiv.org/abs/2608.09449) |
| WorldRover-10M | 2026 | arXiv | [WorldRover: A Scalable Synthetic Video Data Engine for World Exploration with Rich Annotations](https://arxiv.org/abs/2608.15659) |
| WildWorld | 2026 | ECCV | [WildWorld: A Large-Scale Dataset for Action-Conditioned World Modeling with Explicit State Annotations](https://arxiv.org/abs/2603.23497) · [Code](https://github.com/AlayaLab/WildWorld) [![GitHub stars](https://img.shields.io/github/stars/AlayaLab/WildWorld?style=flat&label=%E2%98%85)](https://github.com/AlayaLab/WildWorld) |
| MultiWorld | 2026 | arXiv | [MultiWorld: Scalable Multi-Agent Multi-View Video World Models](https://arxiv.org/abs/2604.18564) · [Code](https://github.com/CIntellifusion/MultiWorld) [![GitHub stars](https://img.shields.io/github/stars/CIntellifusion/MultiWorld?style=flat&label=%E2%98%85)](https://github.com/CIntellifusion/MultiWorld) |
| OGameData | 2025 | ICLR | [GameGen-X: Interactive Open-world Game Video Generation](https://iclr.cc/virtual/2025/poster/30764) · [arXiv](https://arxiv.org/abs/2411.00769) · [Code](https://github.com/GameGen-X/GameGen-X) [![GitHub stars](https://img.shields.io/github/stars/GameGen-X/GameGen-X?style=flat&label=%E2%98%85)](https://github.com/GameGen-X/GameGen-X) |
| GameNGen play logs | 2025 | ICLR | [Diffusion Models Are Real-Time Game Engines](https://iclr.cc/virtual/2025/poster/29770) · [arXiv](https://arxiv.org/abs/2408.14837) |
| Sekai | 2025 | NeurIPS | [Sekai: A Video Dataset towards World Exploration](https://arxiv.org/abs/2506.15675) · [Code](https://github.com/Lixsp11/sekai-codebase) [![GitHub stars](https://img.shields.io/github/stars/Lixsp11/sekai-codebase?style=flat&label=%E2%98%85)](https://github.com/Lixsp11/sekai-codebase) |
| DIAMOND play logs | 2024 | NeurIPS | [Diffusion for World Modeling: Visual Details Matter in Atari](https://neurips.cc/virtual/2024/poster/95428) · [arXiv](https://arxiv.org/abs/2405.12399) · [Code](https://github.com/eloialonso/diamond) [![GitHub stars](https://img.shields.io/github/stars/eloialonso/diamond?style=flat&label=%E2%98%85)](https://github.com/eloialonso/diamond) |
| DL3DV-10K | 2024 | CVPR | [DL3DV-10K: A Large-Scale Scene Dataset for Deep Learning-based 3D Vision](https://cvpr.thecvf.com/virtual/2024/poster/30026) · [arXiv](https://arxiv.org/abs/2312.16256) · [Code](https://github.com/DL3DV-10K/Dataset) [![GitHub stars](https://img.shields.io/github/stars/DL3DV-10K/Dataset?style=flat&label=%E2%98%85)](https://github.com/DL3DV-10K/Dataset) |
| OpenDV-2K | 2024 | CVPR | [Generalized Predictive Model for Autonomous Driving](https://cvpr.thecvf.com/virtual/2024/poster/30221) · [arXiv](https://arxiv.org/abs/2403.09630) · [Code](https://github.com/OpenDriveLab/DriveAGI) [![GitHub stars](https://img.shields.io/github/stars/OpenDriveLab/DriveAGI?style=flat&label=%E2%98%85)](https://github.com/OpenDriveLab/DriveAGI) |
| ScanNet++ | 2023 | ICCV | [ScanNet++: A High-Fidelity Dataset of 3D Indoor Scenes](https://doi.org/10.1109/ICCV51070.2023.00008) · [Code](https://github.com/scannetpp/scannetpp) [![GitHub stars](https://img.shields.io/github/stars/scannetpp/scannetpp?style=flat&label=%E2%98%85)](https://github.com/scannetpp/scannetpp) |
| VPT | 2022 | NeurIPS | [Video PreTraining (VPT): Learning to Act by Watching Unlabeled Online Videos](https://neurips.cc/virtual/2022/poster/54699) · [arXiv](https://arxiv.org/abs/2206.11795) |
| MineDojo | 2022 | NeurIPS D&amp;B | [MineDojo: Building Open-Ended Embodied Agents with Internet-Scale Knowledge](https://neurips.cc/virtual/2022/poster/55737) · [arXiv](https://arxiv.org/abs/2206.08853) · [Code](https://github.com/MineDojo/MineDojo) [![GitHub stars](https://img.shields.io/github/stars/MineDojo/MineDojo?style=flat&label=%E2%98%85)](https://github.com/MineDojo/MineDojo) |
| nuScenes | 2020 | CVPR | [nuScenes: A Multimodal Dataset for Autonomous Driving](https://doi.org/10.1109/CVPR42600.2020.01164) |
| Waymo Open Dataset | 2020 | CVPR | [Scalability in Perception for Autonomous Driving: Waymo Open Dataset](https://doi.org/10.1109/CVPR42600.2020.00252) |
| MineRL | 2019 | IJCAI | [MineRL: A Large-Scale Dataset of Minecraft Demonstrations](https://doi.org/10.24963/ijcai.2019/339) · [Code](https://github.com/minerllabs/minerl) [![GitHub stars](https://img.shields.io/github/stars/minerllabs/minerl?style=flat&label=%E2%98%85)](https://github.com/minerllabs/minerl) |
| RealEstate10K | 2018 | TOG | [Stereo magnification: learning view synthesis using multiplane images](https://doi.org/10.1145/3197517.3201323) |

</details>

<details>
<summary><strong>Video editing</strong> · 21 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets&direction=editing)

| Dataset or training data | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| Kiwi-RefVIE | 2026 | arXiv | [Kiwi-Edit: Versatile Video Editing via Instruction and Reference Guidance](https://arxiv.org/abs/2603.02175) · [Code](https://github.com/showlab/Kiwi-Edit) [![GitHub stars](https://img.shields.io/github/stars/showlab/Kiwi-Edit?style=flat&label=%E2%98%85)](https://github.com/showlab/Kiwi-Edit) |
| CharEdit-50K | 2026 | arXiv | [EditaLive! Unified Character Video Editing for Live Streaming](https://arxiv.org/abs/2608.27123) · [Code](https://github.com/GVCLab/EditaLive) [![GitHub stars](https://img.shields.io/github/stars/GVCLab/EditaLive?style=flat&label=%E2%98%85)](https://github.com/GVCLab/EditaLive) |
| EgoEditData | 2026 | CVPR | [EgoEdit: Dataset, Real-Time Streaming Model, and Benchmark for Egocentric Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/39336) · [arXiv](https://arxiv.org/abs/2512.06065) · [Code](https://github.com/snap-research/EgoEdit) [![GitHub stars](https://img.shields.io/github/stars/snap-research/EgoEdit?style=flat&label=%E2%98%85)](https://github.com/snap-research/EgoEdit) |
| MoviEdit-87K | 2026 | arXiv | [MoviEdit: Long-form Multi-Shot Video Editing Made Easy](https://arxiv.org/abs/2611.02737) · [Code](https://github.com/adobe-research/MoviEdit-Bench) [![GitHub stars](https://img.shields.io/github/stars/adobe-research/MoviEdit-Bench?style=flat&label=%E2%98%85)](https://github.com/adobe-research/MoviEdit-Bench) |
| OpenVE-3M | 2026 | ECCV | [OpenVE-3M: A Large-Scale High-Quality Dataset for Instruction-Guided Video Editing](https://arxiv.org/abs/2512.07826) · [Code](https://github.com/OpenVE-Team/OpenVE-3M) [![GitHub stars](https://img.shields.io/github/stars/OpenVE-Team/OpenVE-3M?style=flat&label=%E2%98%85)](https://github.com/OpenVE-Team/OpenVE-3M) |
| Ditto-1M | 2026 | CVPR | [Scaling Instruction-Based Video Editing with a High-Quality Synthetic Dataset](https://arxiv.org/abs/2510.15742) · [Code](https://github.com/EzioBy/Ditto) [![GitHub stars](https://img.shields.io/github/stars/EzioBy/Ditto?style=flat&label=%E2%98%85)](https://github.com/EzioBy/Ditto) |
| EffectErase | 2026 | CVPR | [EffectErase: Joint Video Object Removal and Insertion for High-Quality Effect Erasing](https://cvpr.thecvf.com/virtual/2026/poster/36965) · [arXiv](https://arxiv.org/abs/2603.19224) |
| Goku-2M | 2026 | ECCV | [Goku: A Million-Scale Universal Dataset and Benchmark for Instruction-Based Video Editing](https://arxiv.org/abs/2606.30599) |
| CoinVE-200K | 2026 | arXiv | [CoinVE-200K: A Large-Scale High-Quality Dataset for Compositional Instruction-Guided Video Editing](https://arxiv.org/abs/2608.17566) · [Code](https://github.com/coinve200k/CoinVE-200K) [![GitHub stars](https://img.shields.io/github/stars/coinve200k/CoinVE-200K?style=flat&label=%E2%98%85)](https://github.com/coinve200k/CoinVE-200K) |
| RefVideo-6M | 2026 | arXiv | [RefVideo-6M: A Reliable Reference-Based Dataset for Instructional Video Editing](https://arxiv.org/abs/2608.26101) |
| UnicEdit-10M | 2026 | CVPR | [UnicEdit-10M: A Dataset and Benchmark Breaking the Scale-Quality Barrier via Unified Verification for Reasoning-Enriched Edits](https://arxiv.org/abs/2512.02790) · [Code](https://github.com/WeChatCV/UnicBench) [![GitHub stars](https://img.shields.io/github/stars/WeChatCV/UnicBench?style=flat&label=%E2%98%85)](https://github.com/WeChatCV/UnicBench) |
| FFP | 2026 | CVPR | [FFP-300K: Scaling First-Frame Propagation for Generalizable Video Editing](https://arxiv.org/abs/2601.01720) |
| ReCo | 2026 | ICML | [In-Context Generation with Regional Constraints for Instructional Video Editing](https://icml.cc/virtual/2026/poster/63380) |
| Sparkle | 2026 | NeurIPS D&amp;B | [Sparkle: Realizing Lively Instruction-Guided Video Background Replacement via Decoupled Guidance](https://neurips.cc/virtual/2026/poster/139087) · [arXiv](https://arxiv.org/abs/2605.06535) |
| VOID | 2026 | ECCV | [VOID: Video Object and Interaction Deletion](https://arxiv.org/abs/2604.02296) · [Code](https://github.com/Netflix/void-model) [![GitHub stars](https://img.shields.io/github/stars/Netflix/void-model?style=flat&label=%E2%98%85)](https://github.com/Netflix/void-model) |
| VEFX | 2026 | arXiv | [VEFX-Bench: A Holistic Benchmark for Generic Video Editing and Visual Effects](https://arxiv.org/abs/2604.16272) |
| PhysEdit | 2026 | arXiv | [PhysEditWorld: A Large-Scale Dataset Toward Physics-Editable World Models](https://arxiv.org/abs/2606.26694) |
| VIVID-10M | 2025 | arXiv | [VIVID-10M: A Dataset and Baseline for Versatile and Interactive Video Local Editing](https://arxiv.org/abs/2411.15260) |
| Señorita-2M | 2025 | NeurIPS | [Señorita-2M: A High-Quality Instruction-Based Dataset for General Video Editing by Video Specialists](https://neurips.cc/virtual/2025/poster/121657) · [arXiv](https://arxiv.org/abs/2502.06734) · [Code](https://github.com/zibojia/SENORITA) [![GitHub stars](https://img.shields.io/github/stars/zibojia/SENORITA?style=flat&label=%E2%98%85)](https://github.com/zibojia/SENORITA) |
| InsViE-1M | 2025 | ICCV | [InsViE-1M: Effective Instruction-based Video Editing with Elaborate Dataset Construction](https://iccv.thecvf.com/virtual/2025/poster/134) · [arXiv](https://arxiv.org/abs/2503.20287) |
| InsV2V | 2024 | ICLR | [Consistent Video-to-Video Transfer Using Synthetic Dataset](https://arxiv.org/abs/2311.00213) · [Code](https://github.com/amazon-science/instruct-video-to-video) [![GitHub stars](https://img.shields.io/github/stars/amazon-science/instruct-video-to-video?style=flat&label=%E2%98%85)](https://github.com/amazon-science/instruct-video-to-video) |

</details>

<details>
<summary><strong>Streaming perception &amp; interaction</strong> · 7 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets&direction=live)

| Dataset or training data | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| Higgs Duplex training streams | 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| StreamForce trajectories | 2026 | SIGGRAPH Asia | [Streaming Video Generation with Streaming Force Control](https://arxiv.org/abs/2606.07508) |
| EyeWO | 2025 | NeurIPS | [Eyes Wide Open: Ego Proactive Video-LLM for Streaming Video](https://neurips.cc/virtual/2025/poster/120140) · [arXiv](https://arxiv.org/abs/2510.14560) |
| Live-CC-5M | 2025 | CVPR | [LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale](https://cvpr.thecvf.com/virtual/2025/poster/33157) · [arXiv](https://arxiv.org/abs/2504.16030) · [Code](https://github.com/showlab/livecc) [![GitHub stars](https://img.shields.io/github/stars/showlab/livecc?style=flat&label=%E2%98%85)](https://github.com/showlab/livecc) |
| Force Prompting pairs | 2025 | NeurIPS | [Force Prompting: Video Generation Models Can Learn And Generalize Physics-based Control Signals](https://arxiv.org/abs/2505.19386) · [Code](https://github.com/brown-palm/force-prompting) [![GitHub stars](https://img.shields.io/github/stars/brown-palm/force-prompting?style=flat&label=%E2%98%85)](https://github.com/brown-palm/force-prompting) |
| VideoLLM-online | 2024 | CVPR | [VideoLLM-online: Online Video Large Language Model for Streaming Video](https://cvpr.thecvf.com/virtual/2024/poster/29835) · [arXiv](https://arxiv.org/abs/2406.11816) |
| Moshi speech streams | 2024 | arXiv | [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) [![GitHub stars](https://img.shields.io/github/stars/kyutai-labs/moshi?style=flat&label=%E2%98%85)](https://github.com/kyutai-labs/moshi) |

</details>

<details>
<summary><strong>Digital humans</strong> · 10 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets&direction=avatars)

| Dataset or training data | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| StreamAvatar | 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| DyStream | 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| EMTD | 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) · [arXiv](https://arxiv.org/abs/2411.10061) · [Code](https://github.com/antgroup/echomimic_v2) [![GitHub stars](https://img.shields.io/github/stars/antgroup/echomimic_v2?style=flat&label=%E2%98%85)](https://github.com/antgroup/echomimic_v2) |
| INFP | 2025 | CVPR | [INFP: Audio-Driven Interactive Head Generation in Dyadic Conversations](https://cvpr.thecvf.com/virtual/2025/poster/33977) · [arXiv](https://arxiv.org/abs/2412.04037) |
| CelebV-Text | 2023 | CVPR | [CelebV-Text: A Large-Scale Facial Text-Video Dataset](https://cvpr.thecvf.com/virtual/2023/poster/22754) · [arXiv](https://arxiv.org/abs/2303.14717) |
| CelebV-HQ | 2022 | ECCV | [CelebV-HQ: A Large-Scale Video Facial Attributes Dataset](https://doi.org/10.1007/978-3-031-20071-7_38) |
| ViCo | 2022 | ECCV | [Responsive Listening Head Generation: A Benchmark Dataset and Baseline](https://doi.org/10.1007/978-3-031-19839-7_8) |
| HDTF | 2021 | CVPR | [Flow-Guided One-Shot Talking Face Generation With a High-Resolution Audio-Visual Dataset](https://doi.org/10.1109/CVPR46437.2021.00366) |
| MEAD | 2020 | ECCV | [MEAD: A Large-Scale Audio-Visual Dataset for Emotional Talking-Face Generation](https://doi.org/10.1007/978-3-030-58589-1_42) |
| VoxCeleb2 | 2018 | Interspeech | [VoxCeleb2: Deep Speaker Recognition](https://doi.org/10.21437/Interspeech.2018-1929) |

</details>

<details>
<summary><strong>Embodied AI</strong> · 24 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets&direction=embodied)

| Dataset or training data | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| DreamDojo-HV | 2026 | ICML | [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](https://arxiv.org/abs/2602.06949) |
| World-VLA-Loop failure rollouts | 2026 | arXiv | [World-VLA-Loop: Closed-Loop Learning of Video World Model and VLA Policy](https://arxiv.org/abs/2602.06508) |
| Reforge | 2026 | arXiv | [Beyond the Happy Path: Generalizing Robot World Models from Simulated Failures](https://arxiv.org/abs/2611.33925) · [Code](https://github.com/aim-uofa/WorldReforge) [![GitHub stars](https://img.shields.io/github/stars/aim-uofa/WorldReforge?style=flat&label=%E2%98%85)](https://github.com/aim-uofa/WorldReforge) |
| AgiBot World | 2026 | arXiv | [AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems](https://arxiv.org/abs/2503.06669) |
| RoboCOIN | 2026 | arXiv | [RoboCOIN: An Open-Sourced Bimanual Robotic Data Collection for Integrated Manipulation](https://arxiv.org/abs/2511.17441) |
| RoboMIND 2.0 | 2026 | arXiv | [RoboMIND 2.0: A Multimodal, Bimanual Mobile Manipulation Dataset for Generalizable Embodied Intelligence](https://arxiv.org/abs/2512.24653) |
| Open-H | 2026 | arXiv | [Open-H-Embodiment: A Large-Scale Dataset for Enabling Foundation Models in Medical Robotics](https://arxiv.org/abs/2604.21017) |
| EgoDex | 2026 | ICLR | [EgoDex: Learning Dexterous Manipulation from Large-Scale Egocentric Video](https://arxiv.org/abs/2505.11709) |
| EgoScale | 2026 | CoRL | [EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data](https://arxiv.org/abs/2602.16710) |
| InternData-A1 | 2026 | CVPR | [InternData-A1: Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy](https://arxiv.org/abs/2511.16651) |
| X2Real | 2026 | arXiv | [X2Real: an eXtensive simulation benchmark for real-world generalist policies](https://arxiv.org/abs/2609.27449) |
| RoboMIND | 2025 | RSS | [RoboMIND: Benchmark on Multi-embodiment Intelligence Normative Data for Robot Manipulation](https://arxiv.org/abs/2412.13877) |
| Ego4D | 2025 | TPAMI | [Ego4D: Around the World in 3,600 Hours of Egocentric Video](https://doi.org/10.1109/tpami.2024.3381075) · [Code](https://github.com/facebookresearch/Ego4d) [![GitHub stars](https://img.shields.io/github/stars/facebookresearch/Ego4d?style=flat&label=%E2%98%85)](https://github.com/facebookresearch/Ego4d) |
| GigaWorld-0 | 2025 | arXiv | [GigaWorld-0: World Models as Data Engine to Empower Embodied AI](https://arxiv.org/abs/2511.19861) · [Code](https://github.com/open-gigaai/giga-world-0) [![GitHub stars](https://img.shields.io/github/stars/open-gigaai/giga-world-0?style=flat&label=%E2%98%85)](https://github.com/open-gigaai/giga-world-0) |
| Ego-Exo4D | 2025 | IJCV | [Ego-Exo4D: Understanding Skilled Human Activity from First- and Third-Person Perspectives](https://doi.org/10.1007/s11263-025-02557-6) |
| RH20T | 2024 | ICRA | [RH20T: A Comprehensive Robotic Dataset for Learning Diverse Skills in One-Shot](https://doi.org/10.1109/ICRA57147.2024.10611615) |
| Open X-Embodiment | 2024 | ICRA | [Open X-Embodiment: Robotic Learning Datasets and RT-X Models](https://doi.org/10.1109/icra57147.2024.10611477) · [Code](https://github.com/google-deepmind/open_x_embodiment) [![GitHub stars](https://img.shields.io/github/stars/google-deepmind/open_x_embodiment?style=flat&label=%E2%98%85)](https://github.com/google-deepmind/open_x_embodiment) |
| DROID | 2024 | RSS | [DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset](https://doi.org/10.15607/RSS.2024.XX.120) |
| UMI | 2024 | RSS | [Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots](https://doi.org/10.15607/RSS.2024.XX.045) |
| RT-1 | 2023 | RSS | [RT-1: Robotics Transformer for Real-World Control at Scale](https://doi.org/10.15607/RSS.2023.XIX.025) |
| BridgeData V2 | 2023 | CoRL | [BridgeData V2: A Dataset for Robot Learning at Scale](https://proceedings.mlr.press/v229/walke23a.html) |
| EPIC-100 | 2022 | IJCV | [Rescaling Egocentric Vision: Collection, Pipeline and Challenges for EPIC-KITCHENS-100](https://doi.org/10.1007/s11263-021-01531-2) |
| RoboNet | 2019 | CoRL | [RoboNet: Large-Scale Multi-Robot Learning](https://proceedings.mlr.press/v100/dasari20a.html) |
| Something-Something V2 | 2017 | ICCV | [The “Something Something” Video Database for Learning and Evaluating Visual Common Sense](https://doi.org/10.1109/ICCV.2017.622) |

</details>

#### Benchmarks

[Browse 116 references](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks) on benchmarks, metrics and evaluation protocols by research area.

<details>
<summary><strong>Video generation</strong> · 14 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks&direction=video)

| Benchmark or protocol | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| StreamEval | 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) · [Code](https://github.com/StreamEval/StreamEval) [![GitHub stars](https://img.shields.io/github/stars/StreamEval/StreamEval?style=flat&label=%E2%98%85)](https://github.com/StreamEval/StreamEval) |
| VisionReward | 2026 | AAAI | [VisionReward: Fine-Grained Multi-Dimensional Human Preference Learning for Image and Video Generation](https://arxiv.org/abs/2412.21059) · [Code](https://github.com/zai-org/VisionReward) [![GitHub stars](https://img.shields.io/github/stars/zai-org/VisionReward?style=flat&label=%E2%98%85)](https://github.com/zai-org/VisionReward) |
| Physics-IQ | 2026 | WACV | [Do generative video models understand physical principles?](https://doi.org/10.1109/WACV61042.2026.00099) |
| VideoPhy-2 | 2026 | ICLR | [VideoPhy-2: A Challenging Action-Centric Physical Commonsense Evaluation in Video Generation](https://arxiv.org/abs/2503.06800) |
| PAI | 2026 | CVPR | [PAI-Bench: A Comprehensive Benchmark For Physical AI](https://cvpr.thecvf.com/virtual/2026/poster/38430) · [arXiv](https://arxiv.org/abs/2512.01989) |
| PVBench | 2026 | arXiv | [PVBench: Quantifying Physical Plausibility in Video Generation with Object-Level Physical Measurements](https://arxiv.org/abs/2610.26711) · [Code](https://github.com/KSZG-11/PVBench) [![GitHub stars](https://img.shields.io/github/stars/KSZG-11/PVBench?style=flat&label=%E2%98%85)](https://github.com/KSZG-11/PVBench) |
| VBench-Long (VBench++) | 2026 | TPAMI | [VBench++: Comprehensive and Versatile Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2411.13503) · [Code](https://github.com/Vchitect/VBench) [![GitHub stars](https://img.shields.io/github/stars/Vchitect/VBench?style=flat&label=%E2%98%85)](https://github.com/Vchitect/VBench) |
| StreamAV-Bench | 2026 | arXiv | [StreamAV-Bench: A Comprehensive Benchmark for Streaming Audio-Video Generation](https://arxiv.org/abs/2608.26336) |
| VBench-2.0 | 2025 | arXiv | [VBench-2.0: Advancing Video Generation Benchmark Suite for Intrinsic Faithfulness](https://arxiv.org/abs/2503.21755) |
| Movie Gen Bench | 2025 | arXiv | [Movie Gen: A Cast of Media Foundation Models](https://arxiv.org/abs/2410.13720) · [Code](https://github.com/facebookresearch/MovieGenBench) [![GitHub stars](https://img.shields.io/github/stars/facebookresearch/MovieGenBench?style=flat&label=%E2%98%85)](https://github.com/facebookresearch/MovieGenBench) |
| T2V-CompBench | 2025 | CVPR | [T2V-CompBench: A Comprehensive Benchmark for Compositional Text-to-video Generation](https://cvpr.thecvf.com/virtual/2025/poster/34118) · [arXiv](https://arxiv.org/abs/2407.14505) |
| VBench | 2024 | CVPR | [VBench: Comprehensive Benchmark Suite for Video Generative Models](https://cvpr.thecvf.com/virtual/2024/poster/30230) · [arXiv](https://arxiv.org/abs/2311.17982) · [Code](https://github.com/Vchitect/VBench) [![GitHub stars](https://img.shields.io/github/stars/Vchitect/VBench?style=flat&label=%E2%98%85)](https://github.com/Vchitect/VBench) |
| EvalCrafter | 2024 | CVPR | [EvalCrafter: Benchmarking and Evaluating Large Video Generation Models](https://cvpr.thecvf.com/virtual/2024/poster/29818) · [arXiv](https://arxiv.org/abs/2310.11440) |
| FVD | 2019 | arXiv | [Towards Accurate Generative Models of Video: A New Metric &amp; Challenges](https://arxiv.org/abs/1812.01717) |

</details>

<details>
<summary><strong>World models &amp; gaming</strong> · 18 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks&direction=worlds)

| Benchmark or protocol | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| WorldRoamBench | 2026 | arXiv | [WorldRoamBench: An Open-World Benchmark for Long-Horizon Stability of Interactive World Models](https://arxiv.org/abs/2606.31672) |
| WorldProbe | 2026 | arXiv | [WorldProbe: When Video World Models Fall Apart under Long-Horizon Spatial Exploration](https://arxiv.org/abs/2610.39721) |
| PlayWorld | 2026 | arXiv | [PlayWorld: Benchmarking World Models with Agent Players over Long-Horizon Objectives](https://arxiv.org/abs/2608.13552) · [Code](https://github.com/hku-sail/PlayWorld) [![GitHub stars](https://img.shields.io/github/stars/hku-sail/PlayWorld?style=flat&label=%E2%98%85)](https://github.com/hku-sail/PlayWorld) |
| WorldBench | 2026 | arXiv | [WorldBench: Benchmarking Physical Understanding of World Models by Isolating Physics Concepts](https://arxiv.org/abs/2601.21282) |
| DrivingGen | 2026 | ICLR | [DrivingGen: A Comprehensive Benchmark for Generative Video World Models in Autonomous Driving](https://arxiv.org/abs/2601.01528) · [Code](https://github.com/youngzhou1999/DrivingGen) [![GitHub stars](https://img.shields.io/github/stars/youngzhou1999/DrivingGen?style=flat&label=%E2%98%85)](https://github.com/youngzhou1999/DrivingGen) |
| MIND | 2026 | arXiv | [MIND: Benchmarking Memory Consistency and Action Control in World Models](https://arxiv.org/abs/2602.08025) · [Code](https://github.com/CSU-JPG/MIND) [![GitHub stars](https://img.shields.io/github/stars/CSU-JPG/MIND?style=flat&label=%E2%98%85)](https://github.com/CSU-JPG/MIND) |
| WorldMark | 2026 | arXiv | [WorldMark: A Unified Benchmark Suite for Interactive Video World Models](https://arxiv.org/abs/2604.21686) |
| iWorld-Bench | 2026 | ICML | [iWorld-Bench: A Benchmark for Interactive World Models with a Unified Action Generation Framework](https://icml.cc/virtual/2026/poster/63894) · [arXiv](https://arxiv.org/abs/2605.03941) |
| WBench | 2026 | arXiv | [WBench: A Comprehensive Multi-turn Benchmark for Interactive Video World Model Evaluation](https://arxiv.org/abs/2605.25874) · [Code](https://github.com/meituan-longcat/WBench) [![GitHub stars](https://img.shields.io/github/stars/meituan-longcat/WBench?style=flat&label=%E2%98%85)](https://github.com/meituan-longcat/WBench) |
| ViewBench | 2026 | ICLR Workshop | [Consistent Video World Model with Geometry-Aware Rotary Position Embedding](https://arxiv.org/abs/2602.07854) |
| MBench | 2026 | arXiv | [MBench: A Comprehensive Benchmark on Memory Capability for Video World Models](https://arxiv.org/abs/2606.00793) · [Code](https://github.com/study-overflow/MBench) [![GitHub stars](https://img.shields.io/github/stars/study-overflow/MBench?style=flat&label=%E2%98%85)](https://github.com/study-overflow/MBench) |
| StEvo-Bench | 2026 | ECCV | [Out of Sight, Out of Mind? Evaluating State Evolution in Video World Models](https://arxiv.org/abs/2603.13215) · [Code](https://github.com/jhanliufu-personal/STEVO-Bench) [![GitHub stars](https://img.shields.io/github/stars/jhanliufu-personal/STEVO-Bench?style=flat&label=%E2%98%85)](https://github.com/jhanliufu-personal/STEVO-Bench) |
| WorldMemBench | 2026 | arXiv | [WorldMemBench: A Comprehensive Benchmark for Memory of Video World Models](https://arxiv.org/abs/2610.19063) · [Code](https://github.com/ZJU-REAL/WorldMemBench) [![GitHub stars](https://img.shields.io/github/stars/ZJU-REAL/WorldMemBench?style=flat&label=%E2%98%85)](https://github.com/ZJU-REAL/WorldMemBench) |
| WanderBench | 2026 | arXiv | [WanderBench: Can World Models Explore Dynamic Worlds from Video?](https://arxiv.org/abs/2611.12557) |
| WBench-Long | 2026 | arXiv | [WBench-Long: Benchmarking Interactive World Models from Minute to Hour](https://arxiv.org/abs/2612.05396) · [Code](https://github.com/meituan-longcat/WBench) [![GitHub stars](https://img.shields.io/github/stars/meituan-longcat/WBench?style=flat&label=%E2%98%85)](https://github.com/meituan-longcat/WBench) |
| Omni-WorldBench | 2026 | arXiv | [Omni-WorldBench: Towards a Comprehensive Interaction-Centric Evaluation for World Models](https://arxiv.org/abs/2603.22212) · [Code](https://github.com/AMAP-ML/Omni-WorldBench) [![GitHub stars](https://img.shields.io/github/stars/AMAP-ML/Omni-WorldBench?style=flat&label=%E2%98%85)](https://github.com/AMAP-ML/Omni-WorldBench) |
| WorldExam | 2026 | arXiv | [WorldExam: Benchmarking World Models from Apparent Appearance to Inherent Reactivity](https://arxiv.org/abs/2608.02603) · [Code](https://github.com/YuxueYang1204/WorldExam) [![GitHub stars](https://img.shields.io/github/stars/YuxueYang1204/WorldExam?style=flat&label=%E2%98%85)](https://github.com/YuxueYang1204/WorldExam) |
| WorldScore | 2025 | ICCV | [WorldScore: A Unified Evaluation Benchmark for World Generation](https://iccv.thecvf.com/virtual/2025/poster/169) · [arXiv](https://arxiv.org/abs/2504.00983) · [Code](https://github.com/haoyi-duan/WorldScore) [![GitHub stars](https://img.shields.io/github/stars/haoyi-duan/WorldScore?style=flat&label=%E2%98%85)](https://github.com/haoyi-duan/WorldScore) |

</details>

<details>
<summary><strong>Video editing</strong> · 25 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks&direction=editing)

| Benchmark or protocol | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| LongV2VBench | 2026 | arXiv | [JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion](https://arxiv.org/abs/2608.03974) · [Code](https://github.com/jd-opensource/JoyAI-Video-Edit) [![GitHub stars](https://img.shields.io/github/stars/jd-opensource/JoyAI-Video-Edit?style=flat&label=%E2%98%85)](https://github.com/jd-opensource/JoyAI-Video-Edit) |
| EditVerseBench | 2026 | ICLR | [EditVerse: Unifying Image and Video Editing and Generation with In-Context Learning](https://arxiv.org/abs/2509.20360) |
| RefVIE-Bench | 2026 | arXiv | [Kiwi-Edit: Versatile Video Editing via Instruction and Reference Guidance](https://arxiv.org/abs/2603.02175) · [Code](https://github.com/showlab/Kiwi-Edit) [![GitHub stars](https://img.shields.io/github/stars/showlab/Kiwi-Edit?style=flat&label=%E2%98%85)](https://github.com/showlab/Kiwi-Edit) |
| V2VCamPose | 2026 | arXiv | [EditStream: A Unified Autoregressive Framework for Interactive Video Generation and Editing](https://arxiv.org/abs/2608.21424) |
| CharEdit | 2026 | arXiv | [EditaLive! Unified Character Video Editing for Live Streaming](https://arxiv.org/abs/2608.27123) · [Code](https://github.com/GVCLab/EditaLive) [![GitHub stars](https://img.shields.io/github/stars/GVCLab/EditaLive?style=flat&label=%E2%98%85)](https://github.com/GVCLab/EditaLive) |
| AR-Edit | 2026 | NeurIPS | [AR-Edit: Training-Free Autoregressive Video Editing without Inversion](https://arxiv.org/abs/2611.09795) |
| LiveEdit | 2026 | ECCV | [LiveEdit: Towards Real-Time Diffusion-Based Streaming Video Editing](https://eccv.ecva.net/virtual/2026/poster/4792) · [arXiv](https://arxiv.org/abs/2606.26740) · [Code](https://github.com/cp-cp/LiveEdit) [![GitHub stars](https://img.shields.io/github/stars/cp-cp/LiveEdit?style=flat&label=%E2%98%85)](https://github.com/cp-cp/LiveEdit) |
| EgoEditBench | 2026 | CVPR | [EgoEdit: Dataset, Real-Time Streaming Model, and Benchmark for Egocentric Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/39336) · [arXiv](https://arxiv.org/abs/2512.06065) · [Code](https://github.com/snap-research/EgoEdit) [![GitHub stars](https://img.shields.io/github/stars/snap-research/EgoEdit?style=flat&label=%E2%98%85)](https://github.com/snap-research/EgoEdit) |
| NRVBench | 2026 | arXiv | [Beyond Rigid: Benchmarking Non-Rigid Video Editing](https://arxiv.org/abs/2601.18340) |
| MoviEdit-Bench | 2026 | arXiv | [MoviEdit: Long-form Multi-Shot Video Editing Made Easy](https://arxiv.org/abs/2611.02737) · [Code](https://github.com/adobe-research/MoviEdit-Bench) [![GitHub stars](https://img.shields.io/github/stars/adobe-research/MoviEdit-Bench?style=flat&label=%E2%98%85)](https://github.com/adobe-research/MoviEdit-Bench) |
| WBench-Edit | 2026 | arXiv | [Precise Editing and Flexible Referencing for Interactable Worlds](https://arxiv.org/abs/2609.34470) · [Code](https://github.com/leoisufa/EditWorld) [![GitHub stars](https://img.shields.io/github/stars/leoisufa/EditWorld?style=flat&label=%E2%98%85)](https://github.com/leoisufa/EditWorld) |
| OpenVE-Bench | 2026 | ECCV | [OpenVE-3M: A Large-Scale High-Quality Dataset for Instruction-Guided Video Editing](https://arxiv.org/abs/2512.07826) · [Code](https://github.com/OpenVE-Team/OpenVE-3M) [![GitHub stars](https://img.shields.io/github/stars/OpenVE-Team/OpenVE-3M?style=flat&label=%E2%98%85)](https://github.com/OpenVE-Team/OpenVE-3M) |
| Goku-Bench | 2026 | ECCV | [Goku: A Million-Scale Universal Dataset and Benchmark for Instruction-Based Video Editing](https://arxiv.org/abs/2606.30599) |
| CoinVE | 2026 | arXiv | [CoinVE-200K: A Large-Scale High-Quality Dataset for Compositional Instruction-Guided Video Editing](https://arxiv.org/abs/2608.17566) · [Code](https://github.com/coinve200k/CoinVE-200K) [![GitHub stars](https://img.shields.io/github/stars/coinve200k/CoinVE-200K?style=flat&label=%E2%98%85)](https://github.com/coinve200k/CoinVE-200K) |
| Sparkle-Bench | 2026 | NeurIPS D&amp;B | [Sparkle: Realizing Lively Instruction-Guided Video Background Replacement via Decoupled Guidance](https://neurips.cc/virtual/2026/poster/139087) · [arXiv](https://arxiv.org/abs/2605.06535) |
| VEFX-Bench | 2026 | arXiv | [VEFX-Bench: A Holistic Benchmark for Generic Video Editing and Visual Effects](https://arxiv.org/abs/2604.16272) |
| OmniEdit-Bench | 2026 | arXiv | [OmniEdit-Bench: A Comprehensive Benchmark for Instruction-based Video Editing](https://arxiv.org/abs/2608.05049) |
| IVEBench | 2026 | ICLR | [IVEBench: Modern Benchmark Suite for Instruction-Guided Video Editing Assessment](https://arxiv.org/abs/2510.11647) · [Code](https://github.com/RyanChenYN/IVEBench) [![GitHub stars](https://img.shields.io/github/stars/RyanChenYN/IVEBench?style=flat&label=%E2%98%85)](https://github.com/RyanChenYN/IVEBench) |
| FiVE-Bench | 2025 | ICCV | [FiVE-Bench: A Fine-grained Video Editing Benchmark for Evaluating Emerging Diffusion and Rectified Flow Models](https://iccv.thecvf.com/virtual/2025/poster/601) · [arXiv](https://arxiv.org/abs/2503.13684) |
| VideoPainter evaluation | 2025 | SIGGRAPH | [VideoPainter: Any-length Video Inpainting and Editing with Plug-and-Play Context Control](https://doi.org/10.1145/3721238.3730673) |
| EditBoard | 2025 | AAAI | [EditBoard: Towards a Comprehensive Evaluation Benchmark for Text-Based Video Editing Models](https://doi.org/10.1609/aaai.v39i15.33754) |
| VE-Bench | 2025 | AAAI | [VE-Bench: Subjective-Aligned Benchmark Suite for Text-Driven Video Editing Quality Assessment](https://doi.org/10.1609/aaai.v39i7.32763) |
| TGVE+ | 2024 | ECCV | [Video Editing via Factorized Diffusion Distillation](https://eccv.ecva.net/virtual/2024/poster/1251) · [arXiv](https://arxiv.org/abs/2403.09334) |
| TGVE | 2023 | arXiv | [CVPR 2023 Text Guided Video Editing Competition](https://arxiv.org/abs/2310.16003) |
| DAVIS | 2017 | CVPRW | [The 2017 DAVIS Challenge on Video Object Segmentation](https://arxiv.org/abs/1704.00675) |

</details>

<details>
<summary><strong>Streaming perception &amp; interaction</strong> · 9 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks&direction=live)

| Benchmark or protocol | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| FastBench | 2026 | arXiv | [FastBench: Can Streaming VLMs Perceive High-Dynamic Real-World Streams?](https://arxiv.org/abs/2610.12427) · [Code](https://github.com/Ashone3/FastBench) [![GitHub stars](https://img.shields.io/github/stars/Ashone3/FastBench?style=flat&label=%E2%98%85)](https://github.com/Ashone3/FastBench) |
| VideoFDB | 2026 | arXiv | [VideoFDB: Evaluating Full-Duplex Vision-Speech Capabilities in Conversational Agents](https://arxiv.org/abs/2605.30256) |
| StreamingBench | 2026 | ICASSP | [StreamingBench: Assessing the Gap for MLLMs to Achieve Streaming Video Understanding](https://arxiv.org/abs/2411.03628) |
| InteractionBench | 2026 | arXiv | [InteractionBench: A Real-Time Interaction Benchmark for Streaming Video Systems](https://arxiv.org/abs/2610.05775) |
| Full-Duplex-Bench v1.5 | 2026 | ICASSP | [Full-Duplex-Bench v1.5: Evaluating Overlap Handling for Full-Duplex Speech Models](https://arxiv.org/abs/2507.23159) |
| τ-Voice | 2026 | ICML | [τ-Voice: Benchmarking Full-Duplex Voice Agents on Real-World Domains](https://icml.cc/virtual/2026/poster/66590) · [arXiv](https://arxiv.org/abs/2603.13686) |
| LiveSports-3K | 2025 | CVPR | [LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale](https://cvpr.thecvf.com/virtual/2025/poster/33157) · [arXiv](https://arxiv.org/abs/2504.16030) · [Code](https://github.com/showlab/livecc) [![GitHub stars](https://img.shields.io/github/stars/showlab/livecc?style=flat&label=%E2%98%85)](https://github.com/showlab/livecc) |
| ProactiveVideoQA | 2025 | arXiv | [ProactiveVideoQA: A Comprehensive Benchmark Evaluating Proactive Interactions in Video Large Language Models](https://arxiv.org/abs/2507.09313) · [Code](https://github.com/yellow-binary-tree/ProactiveVideoQA) [![GitHub stars](https://img.shields.io/github/stars/yellow-binary-tree/ProactiveVideoQA?style=flat&label=%E2%98%85)](https://github.com/yellow-binary-tree/ProactiveVideoQA) |
| OVO-Bench | 2025 | CVPR | [OVO-Bench: How Far is Your Video-LLMs from Real-World Online Video Understanding?](https://cvpr.thecvf.com/virtual/2025/poster/33492) · [arXiv](https://arxiv.org/abs/2501.05510) · [Code](https://github.com/JoeLeelyf/OVO-Bench) [![GitHub stars](https://img.shields.io/github/stars/JoeLeelyf/OVO-Bench?style=flat&label=%E2%98%85)](https://github.com/JoeLeelyf/OVO-Bench) |

</details>

<details>
<summary><strong>Digital humans</strong> · 9 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks&direction=avatars)

| Benchmark or protocol | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| Avatar Forcing | 2026 | CVPR | [Avatar Forcing: Real-Time Interactive Head Avatar Generation for Natural Conversation](https://arxiv.org/abs/2601.00664) · [Code](https://github.com/TaekyungKi/AvatarForcing) [![GitHub stars](https://img.shields.io/github/stars/TaekyungKi/AvatarForcing?style=flat&label=%E2%98%85)](https://github.com/TaekyungKi/AvatarForcing) |
| LiveAvatar | 2026 | ECCV | [Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length](https://eccv.ecva.net/virtual/2026/poster/4171) · [arXiv](https://arxiv.org/abs/2512.04677) |
| StreamAvatar | 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| DyStream | 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| EMTD | 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) · [arXiv](https://arxiv.org/abs/2411.10061) · [Code](https://github.com/antgroup/echomimic_v2) [![GitHub stars](https://img.shields.io/github/stars/antgroup/echomimic_v2?style=flat&label=%E2%98%85)](https://github.com/antgroup/echomimic_v2) |
| INFP | 2025 | CVPR | [INFP: Audio-Driven Interactive Head Generation in Dyadic Conversations](https://cvpr.thecvf.com/virtual/2025/poster/33977) · [arXiv](https://arxiv.org/abs/2412.04037) |
| ViCo | 2022 | ECCV | [Responsive Listening Head Generation: A Benchmark Dataset and Baseline](https://doi.org/10.1007/978-3-031-19839-7_8) |
| HDTF | 2021 | CVPR | [Flow-Guided One-Shot Talking Face Generation With a High-Resolution Audio-Visual Dataset](https://doi.org/10.1109/CVPR46437.2021.00366) |
| LSE-C / LSE-D | 2020 | ACM MM | [A Lip Sync Expert Is All You Need for Speech to Lip Generation In the Wild](https://doi.org/10.1145/3394171.3413532) |

</details>

<details>
<summary><strong>Embodied AI</strong> · 41 references</summary>

[Browse this direction](https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks&direction=embodied)

| Benchmark or protocol | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
| DreamZero timing protocol | 2026 | CoRL | [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) · [Code](https://github.com/dreamzero0/dreamzero) [![GitHub stars](https://img.shields.io/github/stars/dreamzero0/dreamzero?style=flat&label=%E2%98%85)](https://github.com/dreamzero0/dreamzero) |
| Streaming-WAM timing protocol | 2026 | arXiv | [Streaming-WAM: Action-Conditioned World-Action Model for Asynchronous Robot Manipulation](https://arxiv.org/abs/2609.28927) |
| RealtimeWAM timing protocol | 2026 | arXiv | [RealtimeWAM: One-Step Asynchronous World Action Models](https://arxiv.org/abs/2610.06617) · [Code](https://github.com/ModelTC/LightX2V) [![GitHub stars](https://img.shields.io/github/stars/ModelTC/LightX2V?style=flat&label=%E2%98%85)](https://github.com/ModelTC/LightX2V) |
| Fast-WAM timing protocol | 2026 | NeurIPS | [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) |
| DreamDojo evaluation | 2026 | ICML | [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](https://arxiv.org/abs/2602.06949) |
| World-VLA-Loop evaluation | 2026 | arXiv | [World-VLA-Loop: Closed-Loop Learning of Video World Model and VLA Policy](https://arxiv.org/abs/2602.06508) |
| WorldTruth | 2026 | arXiv | [WorldTruth: Benchmarking Failure Fidelity in Robotic World Models](https://arxiv.org/abs/2612.11851) |
| X2Real | 2026 | arXiv | [X2Real: an eXtensive simulation benchmark for real-world generalist policies](https://arxiv.org/abs/2609.27449) |
| RoboTwin 2.0 | 2026 | ICML | [RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation](https://arxiv.org/abs/2506.18088) · [Code](https://github.com/RoboTwin-Platform/RoboTwin) [![GitHub stars](https://img.shields.io/github/stars/RoboTwin-Platform/RoboTwin?style=flat&label=%E2%98%85)](https://github.com/RoboTwin-Platform/RoboTwin) |
| RoboCasa365 | 2026 | ICLR | [RoboCasa365: A Large-Scale Simulation Framework for Training and Benchmarking Generalist Robots](https://iclr.cc/virtual/2026/poster/10006981) · [arXiv](https://arxiv.org/abs/2603.04356) |
| LIBERO-X | 2026 | RSS | [LIBERO-X: Robustness Litmus for Vision-Language-Action Models](https://arxiv.org/abs/2602.06556) |
| Colosseum V2 | 2026 | RA-L | [Colosseum V2: Benchmarking Generalization for Vision-Language-Action Models](https://arxiv.org/abs/2605.27759) |
| RoboMME | 2026 | ICML | [RoboMME: Benchmarking and Understanding Memory for Robotic Generalist Policies](https://arxiv.org/abs/2603.04639) · [Code](https://github.com/RoboMME/robomme_benchmark) [![GitHub stars](https://img.shields.io/github/stars/RoboMME/robomme_benchmark?style=flat&label=%E2%98%85)](https://github.com/RoboMME/robomme_benchmark) |
| CLAW evaluation | 2026 | arXiv | [CLAW: Learning Continuous Latent Action World Models via Adversarial Latent Regularization](https://arxiv.org/abs/2606.04130) |
| World-In-World | 2026 | ICLR | [World-In-World: World Models in a Closed-Loop World](https://iclr.cc/virtual/2026/poster/10006574) · [arXiv](https://arxiv.org/abs/2510.18135) |
| WoW-Eval | 2026 | arXiv | [Wow, wo, val! A Comprehensive Embodied World Model Evaluation Turing Test](https://arxiv.org/abs/2601.04137) |
| RoboWM-Bench | 2026 | CVPRW | [RoboWM-Bench: A Benchmark for Evaluating World Models in Robotic Manipulation](https://arxiv.org/abs/2604.19092) |
| PolaRiS | 2026 | RSS | [PolaRiS: Scalable Real-to-Sim Evaluations for Generalist Robot Policies](https://arxiv.org/abs/2512.16881) |
| RoboDojo | 2026 | arXiv | [RoboDojo: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of Generalist Robot Manipulation Policies](https://arxiv.org/abs/2607.04434) · [Code](https://github.com/RoboDojo-Benchmark/RoboDojo) [![GitHub stars](https://img.shields.io/github/stars/RoboDojo-Benchmark/RoboDojo?style=flat&label=%E2%98%85)](https://github.com/RoboDojo-Benchmark/RoboDojo) |
| WorldGym | 2026 | ICLR | [WorldGym: World Model as An Environment for Policy Evaluation](https://arxiv.org/abs/2506.00613) |
| WorldArena | 2026 | AI Open | [WorldArena: A unified benchmark for evaluating perception and functional utility of embodied world models](https://arxiv.org/abs/2602.08971) |
| WorldArena 2.0 | 2026 | arXiv | [WorldArena 2.0: Extending Embodied World Model Benchmarking on Modality, Functionality and Platform](https://arxiv.org/abs/2605.17912) |
| Ctrl-World | 2026 | ICLR | [Ctrl-World: A Controllable Generative World Model for Robot Manipulation](https://iclr.cc/virtual/2026/poster/10011332) · [arXiv](https://arxiv.org/abs/2510.10125) |
| SC3-Eval | 2026 | arXiv | [SC3-Eval: Evaluating Robot Foundation Models via Self-Consistent Video Generation](https://arxiv.org/abs/2606.18610) |
| ManipArena | 2026 | arXiv | [ManipArena: Comprehensive Real-world Evaluation of Reasoning-Oriented Generalist Robot Manipulation](https://arxiv.org/abs/2603.28545) |
| WorldEval | 2025 | arXiv | [WorldEval: World Model as Real-World Robot Policies Evaluator](https://arxiv.org/abs/2505.19017) |
| RoboArena | 2025 | CoRL | [RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies](https://proceedings.mlr.press/v305/atreya25a.html) |
| AutoEval | 2025 | CoRL | [AutoEval: Autonomous Evaluation of Generalist Robot Manipulation Policies in the Real World](https://proceedings.mlr.press/v305/zhou25a.html) |
| ManiSkill3 | 2025 | arXiv | [ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI](https://arxiv.org/abs/2410.00425) |
| OGBench | 2025 | ICLR | [OGBench: Benchmarking Offline Goal-Conditioned RL](https://arxiv.org/abs/2410.20092) · [Code](https://github.com/seohongpark/ogbench) [![GitHub stars](https://img.shields.io/github/stars/seohongpark/ogbench?style=flat&label=%E2%98%85)](https://github.com/seohongpark/ogbench) |
| WorldSimBench | 2025 | ICML | [WorldSimBench: Towards Video Generation Models as World Simulators](https://arxiv.org/abs/2410.18072) |
| EWMBench | 2025 | BMVC | [EWMBench: Evaluating Scene, Motion, and Semantic Quality in Embodied World Models](https://bmvc2025.bmva.org/proceedings/736/) |
| SimplerEnv | 2024 | CoRL | [Evaluating Real-World Robot Manipulation Policies in Simulation](https://proceedings.mlr.press/v270/li25c.html) · [Code](https://github.com/simpler-env/SimplerEnv) [![GitHub stars](https://img.shields.io/github/stars/simpler-env/SimplerEnv?style=flat&label=%E2%98%85)](https://github.com/simpler-env/SimplerEnv) |
| iVideoGPT evaluation | 2024 | NeurIPS | [iVideoGPT: Interactive VideoGPTs are Scalable World Models](https://arxiv.org/abs/2405.15223) · [Code](https://github.com/thuml/iVideoGPT) [![GitHub stars](https://img.shields.io/github/stars/thuml/iVideoGPT?style=flat&label=%E2%98%85)](https://github.com/thuml/iVideoGPT) |
| VP² | 2023 | ICLR | [A Control-Centric Benchmark for Video Prediction](https://arxiv.org/abs/2304.13723) |
| LIBERO | 2023 | NeurIPS | [LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning](https://neurips.cc/virtual/2023/poster/73415) · [arXiv](https://arxiv.org/abs/2306.03310) · [Code](https://github.com/Lifelong-Robot-Learning/LIBERO) [![GitHub stars](https://img.shields.io/github/stars/Lifelong-Robot-Learning/LIBERO?style=flat&label=%E2%98%85)](https://github.com/Lifelong-Robot-Learning/LIBERO) |
| CALVIN | 2022 | RA-L | [CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks](https://doi.org/10.1109/LRA.2022.3180108) · [Code](https://github.com/mees/calvin) [![GitHub stars](https://img.shields.io/github/stars/mees/calvin?style=flat&label=%E2%98%85)](https://github.com/mees/calvin) |
| BEHAVIOR-1K | 2022 | CoRL | [BEHAVIOR-1K: A Benchmark for Embodied AI with 1,000 Everyday Activities and Realistic Simulation](https://proceedings.mlr.press/v205/li23a.html) |
| Robomimic | 2021 | CoRL | [What Matters in Learning from Offline Human Demonstrations for Robot Manipulation](https://proceedings.mlr.press/v164/mandlekar22a.html) |
| RLBench | 2020 | RA-L | [RLBench: The Robot Learning Benchmark &amp; Learning Environment](https://doi.org/10.1109/LRA.2020.2974707) · [Code](https://github.com/stepjam/RLBench) [![GitHub stars](https://img.shields.io/github/stars/stepjam/RLBench?style=flat&label=%E2%98%85)](https://github.com/stepjam/RLBench) |
| Meta-World | 2019 | CoRL | [Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement Learning](https://proceedings.mlr.press/v100/yu20a.html) · [Code](https://github.com/Farama-Foundation/Metaworld) [![GitHub stars](https://img.shields.io/github/stars/Farama-Foundation/Metaworld?style=flat&label=%E2%98%85)](https://github.com/Farama-Foundation/Metaworld) |

</details>

## Citation

```bibtex
@unpublished{jia2026perceive,
  title = {Perceive, Remember, Respond: Towards Interactive Streaming Video Generation},
  author = {Haoran Jia and Qingyu Shi and Ziye Li and Haiyi Qiu and Jinrong Zhang and Yueyi Sun and Fang Li and Kai Zou and Jinbin Bai and Xiangpeng Yang and Xingyuan Bu and Hualiang Wang and Kai Wang and Henghui Ding and Jason Li and Jianlong Wu and Yunhai Tong and Shuicheng Yan},
  year = {2026},
  note = {Survey manuscript},
  url = {https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/}
}
```

## Contributing

Please [open an issue](https://github.com/haoran-jia/Awesome-Interactive-Streaming-Video-Generation/issues/new) with the paper title, public link, topic and optional implementation. Pull requests are welcome. Add one record to [references.bib](references.bib) and one matching entry to [library.js](library.js) with the primary topic first. If the main link is not arXiv but an arXiv version exists, add it as `arxiv`. For datasets or benchmarks, include the research direction and the resource name for each role. Then run `node scripts/generate.mjs` (Node.js 18 or later) to check the data and refresh the README, figure and page. The same check runs automatically on every pull request. To preview, open [index.html](index.html) locally.

## Contact

```
haoran_jia@stu.pku.edu.cn
```
