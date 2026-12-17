<div align="center">

# Perceive, Remember, Respond
### Towards Interactive Streaming Video Generation

Haoran Jia · Qingyu Shi · Ziye Li · Haiyi Qiu · Jinrong Zhang · Yueyi Sun · Fang Li · Kai Zou · Jinbin Bai<br>
Xiangpeng Yang · Xingyuan Bu · Hualiang Wang · Kai Wang · Henghui Ding · Jason Li · Jianlong Wu · Yunhai Tong · Shuicheng Yan

[![Project page](https://img.shields.io/badge/Project_page-Visit-2563eb)](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/)
[![References](https://img.shields.io/badge/References-536-7351ce)](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers)
[![Code](https://img.shields.io/badge/Code_links-41-168673)](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?code=1)
[![BibTeX](https://img.shields.io/badge/Cite-BibTeX-d26b23)](#citation)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-278641)](#contributing)

</div>

What happens when a user changes a command while a video is playing? Our survey follows the command from input to the first visible response. It also asks what the model remembers when a scene leaves the screen and later returns.

[**Explore the searchable library**](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers) · [Datasets](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets) · [Benchmarks](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=benchmarks) · [Suggest a paper](https://github.com/fazen1ko/Awesome-Interactive-Streaming-Video-Generation/issues/new)

## Survey pipeline

[![Five branches of interactive streaming video generation](assets/survey-pipeline.svg)](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#pipeline)

[Interactive diagram](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#pipeline) · [Vector figure](assets/survey-pipeline.svg)

## Contents

- **[Foundations](#foundations)** — [Video synthesis](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=synthesis) · [Closed-loop interaction](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=loop) · [Response latency](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=latency) · [Related surveys](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=surveys)
- **[Core Technologies](#core-technologies)** — [Perception & control](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=perception) · [Causal generation](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=generation) · [Persistent memory](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=memory) · [Real-time serving](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=serving)
- **[Applications](#applications)** — [Live interaction](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=live) · [Digital humans](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=avatars) · [Video editing](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=editing) · [Playable worlds](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=worlds) · [Embodied AI](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=embodied)
- **[Evaluation](#evaluation)** — [Datasets](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets) · [Video & world models](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=video-eval) · [Editing benchmarks](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=edit-eval) · [Dialogue & avatars](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=av-eval) · [Embodied evaluation](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=robot-eval)
- **[Future Directions](#future-directions)** — [Native full duplex](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=duplex) · [Editable memory](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=editable) · [Edge deployment](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=edge) · [Physical grounding](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=grounding) · [Multi-turn feedback](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=feedback)

## Selected reading

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2026 | ICLR | [Rolling Forcing: Autoregressive Long Video Diffusion in Real Time](https://arxiv.org/abs/2509.25161) · [Code](https://github.com/TencentARC/RollingForcing) |
| 2026 | ICML | [Causal Forcing: Autoregressive Diffusion Distillation Done Right for High-Quality Real-Time Interactive Video Generation](https://arxiv.org/abs/2602.02214) · [Code](https://github.com/thu-ml/Causal-Forcing) |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [Code](https://github.com/NVlabs/LongLive) |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2025 | NeurIPS | [WorldMem: Long-term Consistent World Simulation with Memory](https://arxiv.org/abs/2504.12369) · [Code](https://github.com/xizaoqu/WorldMem) |
| 2026 | ICML | [WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling](https://arxiv.org/abs/2512.14614) · [Code](https://github.com/Tencent-Hunyuan/HY-WorldPlay) |

## Reference index

Expand a topic to browse its references by year. A work can appear under several topics. Years and venues follow the survey bibliography. The collection includes papers, project reports and technical demonstrations.

### Foundations

<details>
<summary><strong>Video synthesis</strong> · 9 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=synthesis)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICML | [WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling](https://arxiv.org/abs/2512.14614) · [Code](https://github.com/Tencent-Hunyuan/HY-WorldPlay) |
| 2026 | arXiv | [LongLive-RAG: A General Retrieval-Augmented Framework for Long Video Generation](https://arxiv.org/abs/2606.02553) |
| 2026 | arXiv | [Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation](https://arxiv.org/abs/2610.11756) |
| 2026 | arXiv | [PlayGen2: Learning Real-Time Playable Worlds with Explicit 3D State](https://arxiv.org/abs/2611.07867) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2025 | ICLR | [CogVideoX: Text-to-Video Diffusion Models with An Expert Transformer](https://arxiv.org/abs/2408.06072) · [Code](https://github.com/zai-org/CogVideo) |
| 2025 | arXiv | [Wan: Open and Advanced Large-Scale Video Generative Models](https://arxiv.org/abs/2503.20314) · [Code](https://github.com/Wan-Video/Wan2.1) |
| 2024 | SIGGRAPH | [MotionCtrl: A Unified and Flexible Motion Controller for Video Generation](https://doi.org/10.1145/3641519.3657518) · [Code](https://github.com/TencentARC/MotionCtrl) |

</details>

<details>
<summary><strong>Closed-loop interaction</strong> · 17 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=loop)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [Code](https://github.com/NVlabs/LongLive) |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| 2026 | CoRL | [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) |
| 2026 | arXiv | [FastFrames: Video Generation at Interactive Latency](https://arxiv.org/abs/2611.23226) |
| 2026 | ICLR | [MotionStream: Real-Time Video Generation with Interactive Motion Controls](https://arxiv.org/abs/2511.01266) |
| 2026 | SIGGRAPH Asia | [Streaming Video Generation with Streaming Force Control](https://arxiv.org/abs/2606.07508) |
| 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| 2026 | ECCV | [DiT as Real-Time Rerenderer: Streaming Video Stylization with Autoregressive Diffusion Transformer](https://arxiv.org/abs/2604.13509) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2025 | NeurIPS | [WorldMem: Long-term Consistent World Simulation with Memory](https://arxiv.org/abs/2504.12369) · [Code](https://github.com/xizaoqu/WorldMem) |
| 2025 | arXiv | [Hunyuan-GameCraft: High-dynamic Interactive Game Video Generation with Hybrid History Condition](https://arxiv.org/abs/2506.17201) |
| 2025 | NeurIPS | [Real-Time Execution of Action Chunking Flow Policies](https://neurips.cc/virtual/2025/poster/117747) |
| 2024 | ICML | [Genie: Generative Interactive Environments](https://icml.cc/virtual/2024/poster/33646) |
| 2013 | CHI | [How fast is fast enough?: a study of the effects of latency in direct-touch pointing tasks](https://doi.org/10.1145/2470654.2481317) |
| 2009 | PNAS | [Universals and cultural variation in turn-taking in conversation](https://doi.org/10.1073/pnas.0903616106) |
| 1983 | Computer | [Direct Manipulation: A Step Beyond Programming Languages](https://doi.org/10.1109/MC.1983.1654471) |

</details>

<details>
<summary><strong>Response latency</strong> · 6 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=latency)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) |
| 2026 | arXiv | [FastFrames: Video Generation at Interactive Latency](https://arxiv.org/abs/2611.23226) |
| 2025 | NeurIPS | [Real-Time Execution of Action Chunking Flow Policies](https://neurips.cc/virtual/2025/poster/117747) |
| 2013 | CHI | [How fast is fast enough?: a study of the effects of latency in direct-touch pointing tasks](https://doi.org/10.1145/2470654.2481317) |
| 2009 | PNAS | [Universals and cultural variation in turn-taking in conversation](https://doi.org/10.1073/pnas.0903616106) |

</details>

<details>
<summary><strong>Related surveys</strong> · 6 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=surveys)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | Preprints | [Towards Online Interactors: A Comprehensive Survey on Streaming Video Understanding](https://doi.org/10.20944/preprints202606.1674.v1) |
| 2026 | arXiv | [Controllable Video Generation: A Survey](https://arxiv.org/abs/2507.16869) |
| 2026 | arXiv | [Efficient Video Diffusion Models: Advancements and Challenges](https://arxiv.org/abs/2604.15911) |
| 2026 | arXiv | [Towards Interactive Video World Modeling: Frontiers, Challenges, Benchmarks, and Future Trends](https://arxiv.org/abs/2606.01164) |
| 2025 | arXiv | [A Survey of Interactive Generative Video](https://arxiv.org/abs/2504.21853) |
| 2024 | arXiv | [A Survey on Long Video Generation: Challenges, Methods, and Prospects](https://arxiv.org/abs/2403.16407) |

</details>

### Core Technologies

<details>
<summary><strong>Perception &amp; control</strong> · 56 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=perception)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| 2026 | TCSVT | [Video Understanding With Large Language Models: A Survey](https://doi.org/10.1109/TCSVT.2025.3566695) |
| 2026 | ECCV | [OmniStream: Mastering Perception, Reconstruction and Action in Continuous Streams](https://eccv.ecva.net/virtual/2026/poster/3341) |
| 2026 | arXiv | [MOSS-VL Technical Report](https://arxiv.org/abs/2608.15045) |
| 2026 | arXiv | [Mage-VL: An Efficient Codec-Native Streaming Multimodal Foundation Model](https://arxiv.org/abs/2607.24904) |
| 2026 | arXiv | [A Simple Baseline for Streaming Video Understanding](https://arxiv.org/abs/2604.02317) |
| 2026 | arXiv | [FastBench: Can Streaming VLMs Perceive High-Dynamic Real-World Streams?](https://arxiv.org/abs/2610.12427) · [Code](https://github.com/Ashone3/FastBench) |
| 2026 | arXiv | [JoyAI-VL-Interaction: Real-Time Vision-Language Interaction Intelligence](https://arxiv.org/abs/2606.14777) |
| 2026 | ICLR | [QueryStream: Advancing Streaming Video Understanding with Query-Aware Pruning and Proactive Response](https://iclr.cc/virtual/2026/poster/10011335) |
| 2026 | EMNLP | [Multi-Faceted Interactivity Alignment in Full-Duplex Speech Models](https://doi.org/10.18653/2026.emnlp-main.2331) |
| 2026 | TML | [Interaction Models: A Scalable Approach to Human-AI Collaboration](https://thinkingmachines.ai/blog/interaction-models/) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2025 | ICLR | [CogVideoX: Text-to-Video Diffusion Models with An Expert Transformer](https://arxiv.org/abs/2408.06072) · [Code](https://github.com/zai-org/CogVideo) |
| 2025 | ICCV | [Learning Streaming Video Representation via Multitask Training](https://iccv.thecvf.com/virtual/2025/poster/2713) |
| 2025 | arXiv | [StreamChat: Chatting with Streaming Video](https://arxiv.org/abs/2412.08646) · [Code](https://github.com/hmxiong/StreamChat) |
| 2025 | ACM MM | [Timechat-online: 80% visual tokens are naturally redundant in streaming videos](https://doi.org/10.1145/3746027.3754839) |
| 2025 | NeurIPS | [Eyes Wide Open: Ego Proactive Video-LLM for Streaming Video](https://neurips.cc/virtual/2025/poster/120140) |
| 2025 | CVPR | [LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale](https://cvpr.thecvf.com/virtual/2025/poster/33157) |
| 2025 | arXiv | [ProactiveVideoQA: A Comprehensive Benchmark Evaluating Proactive Interactions in Video Large Language Models](https://arxiv.org/abs/2507.09313) |
| 2025 | CVPR | [Dispider: Enabling Video LLMs with Active Real-Time Interaction via Disentangled Perception, Decision, and Reaction](https://cvpr.thecvf.com/virtual/2025/poster/32582) |
| 2025 | arXiv | [HunyuanVideo: A Systematic Framework For Large Video Generative Models](https://arxiv.org/abs/2412.03603) |
| 2025 | CVPR | [Hallo3: Highly Dynamic and Realistic Portrait Image Animation with Video Diffusion Transformer](https://cvpr.thecvf.com/virtual/2025/poster/34789) |
| 2025 | arXiv | [FullDiT2: Efficient In-Context Conditioning for Video Diffusion Transformers](https://arxiv.org/abs/2506.04213) |
| 2025 | arXiv | [Hunyuan-GameCraft: High-dynamic Interactive Game Video Generation with Hybrid History Condition](https://arxiv.org/abs/2506.17201) |
| 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) |
| 2025 | ICLR | [CameraCtrl: Enabling Camera Control for Video Diffusion Models](https://iclr.cc/virtual/2025/poster/29236) · [Code](https://github.com/hehao13/CameraCtrl) |
| 2025 | ICCV | [CameraCtrl II: Dynamic Scene Exploration via Camera-controlled Video Diffusion Models](https://iccv.thecvf.com/virtual/2025/poster/2191) |
| 2025 | ICCV | [MagicMotion: Controllable Video Generation with Dense-to-Sparse Trajectory Guidance](https://iccv.thecvf.com/virtual/2025/poster/2506) |
| 2025 | ICLR | [Generative Inbetweening: Adapting Image-to-Video Models for Keyframe Interpolation](https://iclr.cc/virtual/2025/poster/27704) |
| 2025 | CVPR | [Identity-Preserving Text-to-Video Generation by Frequency Decomposition](https://cvpr.thecvf.com/virtual/2025/poster/32871) |
| 2025 | CVPR | [VideoMage: Multi-Subject and Motion Customization of Text-to-Video Diffusion Models](https://cvpr.thecvf.com/virtual/2025/poster/34659) |
| 2025 | ICCV | [FullDiT: Video Generative Foundation Models with Multimodal Control via Full Attention](https://iccv.thecvf.com/virtual/2025/poster/1378) |
| 2025 | ICCV | [VACE: All-in-One Video Creation and Editing](https://iccv.thecvf.com/virtual/2025/poster/1005) |
| 2025 | ICLR | [GameGen-X: Interactive Open-world Game Video Generation](https://iclr.cc/virtual/2025/poster/30764) |
| 2024 | NeurIPS | [VideoLLM-MoD: Efficient Video-Language Streaming with Mixture-of-Depths Vision Computation](https://neurips.cc/virtual/2024/poster/95449) |
| 2024 | CVPR | [VideoLLM-online: Online Video Large Language Model for Streaming Video](https://cvpr.thecvf.com/virtual/2024/poster/29835) |
| 2024 | arXiv | [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) |
| 2024 | SIGGRAPH | [MotionCtrl: A Unified and Flexible Motion Controller for Video Generation](https://doi.org/10.1145/3641519.3657518) · [Code](https://github.com/TencentARC/MotionCtrl) |
| 2024 | ECCV | [SparseCtrl: Adding Sparse Controls to Text-to-Video Diffusion Models](https://eccv.ecva.net/virtual/2024/poster/1404) |
| 2024 | CVPR | [DreamVideo: Composing Your Dream Videos with Customized Subject and Motion](https://cvpr.thecvf.com/virtual/2024/poster/29529) |
| 2024 | ICLR | [Learning Interactive Real-World Simulators](https://arxiv.org/abs/2310.06114) |
| 2024 | ICML | [VideoPoet: A Large Language Model for Zero-Shot Video Generation](https://icml.cc/virtual/2024/poster/34296) |
| 2024 | arXiv | [V-Express: Conditional Dropout for Progressive Training of Portrait Video Generation](https://arxiv.org/abs/2406.02511) |
| 2024 | arXiv | [Hallo: Hierarchical Audio-Driven Visual Synthesis for Portrait Image Animation](https://arxiv.org/abs/2406.08801) |
| 2024 | ECCV | [EMO: Emote Portrait Alive - Generating Expressive Portrait Videos with Audio2Video Diffusion Model under Weak Conditions](https://eccv.ecva.net/virtual/2024/poster/543) |
| 2024 | NeurIPS | [VASA-1: Lifelike Audio-Driven Talking Faces Generated in Real Time](https://neurips.cc/virtual/2024/poster/96555) |
| 2024 | ICML | [Boximator: Generating Rich and Controllable Motions for Video Synthesis](https://icml.cc/virtual/2024/poster/34864) |
| 2024 | COLM | [VideoDirectorGPT: Consistent Multi-Scene Video Generation via LLM-Guided Planning](https://proceedings.colm.cc/paper_files/paper/2024/hash/78df0f831fbe5854349dbdfccde7ee5d-Abstract-Conference.html) |
| 2024 | CVPR | [VideoBooth: Diffusion-based Video Generation with Image Prompts](https://cvpr.thecvf.com/virtual/2024/poster/30042) |
| 2024 | ECCV | [MotionDirector: Motion Customization of Text-to-Video Diffusion Models](https://eccv.ecva.net/virtual/2024/poster/1402) |
| 2024 | ICML | [Genie: Generative Interactive Environments](https://icml.cc/virtual/2024/poster/33646) |
| 2024 | Google DeepMind | [Genie 2: A Large-Scale Foundation World Model](https://deepmind.google/blog/genie-2-a-large-scale-foundation-world-model/) |
| 2024 | Decart and Etched | [Oasis: A Universe in a Transformer](https://oasis-model.github.io/) |
| 2023 | arXiv | [DragNUWA: Fine-grained Control in Video Generation by Integrating Text, Image, and Trajectory](https://arxiv.org/abs/2308.08089) |
| 2023 | NeurIPS | [VideoComposer: Compositional Video Synthesis with Motion Controllability](https://neurips.cc/virtual/2023/poster/70806) |
| 2021 | ICLR | [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://iclr.cc/virtual/2021/poster/3013) |

</details>

<details>
<summary><strong>Causal generation</strong> · 51 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=generation)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICLR | [Rolling Forcing: Autoregressive Long Video Diffusion in Real Time](https://arxiv.org/abs/2509.25161) · [Code](https://github.com/TencentARC/RollingForcing) |
| 2026 | ICML | [Causal Forcing: Autoregressive Diffusion Distillation Done Right for High-Quality Real-Time Interactive Video Generation](https://arxiv.org/abs/2602.02214) · [Code](https://github.com/thu-ml/Causal-Forcing) |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [Code](https://github.com/NVlabs/LongLive) |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | CVPR | [AdapTok: Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space](https://arxiv.org/abs/2505.17011) · [Code](https://github.com/VisionXLab/AdapTok) |
| 2026 | CVPR | [FlashDecoder: Real-Time Latent-to-Pixel Streaming Decoder with Transformers](https://arxiv.org/abs/2607.14898) |
| 2026 | Blog | [Streaming Video Generation: Past and Future](https://zihan-su.github.io/blog/sgf-plus/index.html) |
| 2026 | ECCV | [End-to-End Training for Autoregressive Video Diffusion via Self-Resampling](https://arxiv.org/abs/2512.15702) |
| 2026 | ICLR | [Stable Video Infinity: Infinite-Length Video Generation with Error Recycling](https://arxiv.org/abs/2510.09212) · [Code](https://github.com/vita-epfl/Stable-Video-Infinity) |
| 2026 | arXiv | [Causal Self Forcing: Causal Teachers Beat Bidirectional Teachers in Interactive Video Model Distillation](https://arxiv.org/abs/2611.38678) |
| 2026 | arXiv | [Causal Forcing++: Scalable Few-Step Autoregressive Diffusion Distillation for Real-Time Interactive Video Generation](https://arxiv.org/abs/2605.15141) |
| 2026 | ICLR | [π-Flow: Policy-Based Few-Step Generation via Imitation Distillation](https://arxiv.org/abs/2510.14974) |
| 2026 | ICML Workshop | [Pi-E-Flow: Uncertainty-Guided Flow Distillation for Autoregressive Video Generation](https://openreview.net/forum?id=EP5ChVLASx) |
| 2026 | ICLR | [Large Scale Diffusion Distillation via Score-Regularized Continuous-Time Consistency](https://arxiv.org/abs/2510.08431) |
| 2026 | arXiv | [Causal-rCM: A Unified Teacher-Forcing and Self-Forcing Open Recipe for Autoregressive Diffusion Distillation in Streaming Video Generation and Interactive World Models](https://arxiv.org/abs/2606.25473) |
| 2026 | NeurIPS | [TriTD: Tri-Partite Trajectory-Distribution Distillation for Real-Time Autoregressive Video Generation](https://arxiv.org/abs/2610.26165) |
| 2026 | arXiv | [Native Autoregressive Few-step Video Diffusion Model](https://arxiv.org/abs/2612.04334) |
| 2026 | ICLR | [Self-Forcing++: Towards Minute-Scale High-Quality Video Generation](https://arxiv.org/abs/2510.02283) |
| 2026 | arXiv | [Helios: Real Real-Time Long Video Generation Model](https://arxiv.org/abs/2603.04379) · [Code](https://github.com/PKU-YuanGroup/Helios) |
| 2026 | arXiv | [Fréchet Forcing: Training Long-Horizon Streaming World Models from Short Clips](https://arxiv.org/abs/2610.25666) |
| 2026 | CVPR | [Reward Forcing: Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation](https://arxiv.org/abs/2512.04678) |
| 2026 | arXiv | [Self Gradient Forcing: Native Long Video Extrapolation](https://arxiv.org/abs/2607.20368) |
| 2026 | arXiv | [SGF+: Decoupling Gradient Flows for Autoregressive Video Generation](https://arxiv.org/abs/2610.10429) |
| 2026 | arXiv | [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) |
| 2026 | arXiv | [Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming](https://arxiv.org/abs/2612.05429) |
| 2026 | arXiv | [Connected Self Forcing: Beyond Local Learning in Video Autoregression](https://arxiv.org/abs/2610.12156) |
| 2026 | arXiv | [Wave Forcing: Towards Speed-of-Light Streaming Video Generation](https://arxiv.org/abs/2611.00859) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2025 | arXiv | [Wan: Open and Advanced Large-Scale Video Generative Models](https://arxiv.org/abs/2503.20314) · [Code](https://github.com/Wan-Video/Wan2.1) |
| 2025 | arXiv | [Hunyuan-GameCraft: High-dynamic Interactive Game Video Generation with Hybrid History Condition](https://arxiv.org/abs/2506.17201) |
| 2025 | arXiv | [Cosmos World Foundation Model Platform for Physical AI](https://arxiv.org/abs/2501.03575) |
| 2025 | arXiv | [DC-VideoGen: Efficient Video Generation with Deep Compression Video Autoencoder](https://arxiv.org/abs/2509.25182) |
| 2025 | ICLR | [ElasticTok: Adaptive Tokenization for Image and Video](https://arxiv.org/abs/2410.08368) |
| 2025 | ICML | [History-Guided Video Diffusion](https://arxiv.org/abs/2502.06764) |
| 2025 | arXiv | [SkyReels-V2: Infinite-length Film Generative Model](https://arxiv.org/abs/2504.13074) · [Code](https://github.com/SkyworkAI/SkyReels-V2) |
| 2025 | arXiv | [MAGI-1: Autoregressive Video Generation at Scale](https://arxiv.org/abs/2505.13211) · [Code](https://github.com/SandAI-org/MAGI-1) |
| 2025 | ICLR | [One Step Diffusion via Shortcut Models](https://arxiv.org/abs/2410.12557) |
| 2025 | ICML | [Diffusion Adversarial Post-Training for One-Step Video Generation](https://arxiv.org/abs/2501.08316) |
| 2025 | NeurIPS | [Autoregressive Adversarial Post-Training for Real-Time Interactive Video Generation](https://arxiv.org/abs/2506.09350) |
| 2024 | ICLR | [Language Model Beats Diffusion - Tokenizer is key to visual generation](https://iclr.cc/virtual/2024/poster/18119) |
| 2024 | NeurIPS | [Diffusion Forcing: Next-token Prediction Meets Full-Sequence Diffusion](https://arxiv.org/abs/2407.01392) |
| 2024 | NeurIPS | [Phased Consistency Models](https://arxiv.org/abs/2405.18407) |
| 2024 | CVPR | [One-step Diffusion with Distribution Matching Distillation](https://arxiv.org/abs/2311.18828) |
| 2024 | NeurIPS | [Improved Distribution Matching Distillation for Fast Image Synthesis](https://arxiv.org/abs/2405.14867) |
| 2024 | ECCV | [Adversarial Diffusion Distillation](https://arxiv.org/abs/2311.17042) |
| 2024 | ICML | [Rolling Diffusion Models](https://arxiv.org/abs/2402.09470) |
| 2024 | NeurIPS | [FIFO-Diffusion: Generating Infinite Videos from Text without Training](https://neurips.cc/virtual/2024/poster/93253) |
| 2023 | ICML | [Consistency Models](https://arxiv.org/abs/2303.01469) |
| 2023 | arXiv | [Latent Consistency Models: Synthesizing High-Resolution Images with Few-Step Inference](https://arxiv.org/abs/2310.04378) |
| 2023 | arXiv | [VideoLCM: Video Latent Consistency Model](https://arxiv.org/abs/2312.09109) |

</details>

<details>
<summary><strong>Persistent memory</strong> · 55 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=memory)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [Code](https://github.com/NVlabs/LongLive) |
| 2026 | ICML | [WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling](https://arxiv.org/abs/2512.14614) · [Code](https://github.com/Tencent-Hunyuan/HY-WorldPlay) |
| 2026 | ECCV | [End-to-End Training for Autoregressive Video Diffusion via Self-Resampling](https://arxiv.org/abs/2512.15702) |
| 2026 | ICLR | [Self-Forcing++: Towards Minute-Scale High-Quality Video Generation](https://arxiv.org/abs/2510.02283) |
| 2026 | CVPR | [Reward Forcing: Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation](https://arxiv.org/abs/2512.04678) |
| 2026 | arXiv | [Self Gradient Forcing: Native Long Video Extrapolation](https://arxiv.org/abs/2607.20368) |
| 2026 | arXiv | [SGF+: Decoupling Gradient Flows for Autoregressive Video Generation](https://arxiv.org/abs/2610.10429) |
| 2026 | arXiv | [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) |
| 2026 | arXiv | [Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming](https://arxiv.org/abs/2612.05429) |
| 2026 | arXiv | [Connected Self Forcing: Beyond Local Learning in Video Autoregression](https://arxiv.org/abs/2610.12156) |
| 2026 | arXiv | [Long-Horizon Streaming Video Generation via Hybrid Attention with Decoupled Distillation](https://arxiv.org/abs/2604.10103) · [Code](https://github.com/leeruibin/hybrid-forcing) |
| 2026 | arXiv | [MosaicMem: Hybrid Spatial Memory for Controllable Video World Models](https://arxiv.org/abs/2603.17117) |
| 2026 | CVPR | [Endless World: Real-Time 3D-Aware Long Video Generation](https://arxiv.org/abs/2512.12430) |
| 2026 | ICML | [Beyond Pixel Histories: World Models with Persistent 3D State](https://arxiv.org/abs/2603.03482) |
| 2026 | ECCV | [LiveWorld: Simulating Out-of-Sight Dynamics in Generative Video World Models](https://arxiv.org/abs/2603.07145) |
| 2026 | arXiv | [StateCraft: Augmenting Video World Models with Abstract-State Reasoning](https://arxiv.org/abs/2610.19795) |
| 2026 | TMLR | [WorldPack: Dynamic Frame Compression for Long-context Video World Modeling](https://arxiv.org/abs/2512.02473) |
| 2026 | ICML | [Infinite-World: Scaling Interactive World Models to 1000-Frame Horizons via Pose-Free Hierarchical Memory](https://arxiv.org/abs/2602.02393) |
| 2026 | arXiv | [TempoKV: Predictive KV Cache Quantization for Autoregressive Video Generation](https://arxiv.org/abs/2610.15324) |
| 2026 | arXiv | [Honeycomb: Constant-Size Scene Memory Representation for Video World Models](https://arxiv.org/abs/2609.37690) |
| 2026 | CVPR | [LoL: Longer than Longer, Scaling Video Generation to Hour](https://arxiv.org/abs/2601.16914) |
| 2026 | arXiv | [FreqForcing: Autoregressive Long Video Generation via Spectral Self-Anchoring](https://arxiv.org/abs/2607.27110) |
| 2026 | arXiv | [Forcing-KV: Hybrid KV Cache Compression for Efficient Autoregressive Video Diffusion Models](https://arxiv.org/abs/2605.09681) |
| 2026 | arXiv | [LongLive-RAG: A General Retrieval-Augmented Framework for Long Video Generation](https://arxiv.org/abs/2606.02553) |
| 2026 | arXiv | [Matrix-Game 3.0: Real-Time and Streaming Interactive World Model with Long-Horizon Memory](https://arxiv.org/abs/2604.08995) |
| 2026 | ICML | [Deep Forcing: Training-Free Long Video Generation with Deep Sink and Participative Compression](https://arxiv.org/abs/2512.05081) |
| 2026 | ECCV | [Surprise Forcing: What to Remember, When to Skip in Long Video Generation](https://arxiv.org/abs/2607.18436) |
| 2026 | arXiv | [Memory Forcing: Attendable Mid-Horizon History for Streaming Video Generation](https://arxiv.org/abs/2610.11756) |
| 2026 | CVPR | [Infinity-RoPE: Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout](https://arxiv.org/abs/2511.20649) |
| 2026 | arXiv | [What Helps Denoising Can Hurt Memory: Rethinking History in Long Video Generation](https://arxiv.org/abs/2611.00937) |
| 2026 | ECCV | [MemRoPE: Training-Free Infinite Video Generation via Evolving Memory Tokens](https://arxiv.org/abs/2603.12513) |
| 2026 | ICLR | [SANA-Video: Efficient Video Generation with Block Linear Diffusion Transformer](https://arxiv.org/abs/2509.24695) |
| 2026 | arXiv | [L3G-World: Real-Time Infinite World Generation with Latent 3D Gaussian Memory](https://arxiv.org/abs/2610.40614) |
| 2026 | SIGGRAPH Asia | [Geometry-Aware Implicit Memory for Video World Models](https://arxiv.org/abs/2606.02436) |
| 2026 | NeurIPS | [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) |
| 2026 | ICML | [LIVE: Long-horizon Interactive Video World Modeling](https://arxiv.org/abs/2602.03747) |
| 2026 | ICML | [Context Forcing: Consistent Autoregressive Video Generation with Long Context](https://arxiv.org/abs/2602.06028) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | NeurIPS | [WorldMem: Long-term Consistent World Simulation with Memory](https://arxiv.org/abs/2504.12369) · [Code](https://github.com/xizaoqu/WorldMem) |
| 2025 | ICML | [History-Guided Video Diffusion](https://arxiv.org/abs/2502.06764) |
| 2025 | SIGGRAPH Asia | [Context as Memory: Scene-Consistent Interactive Long Video Generation with Memory Retrieval](https://arxiv.org/abs/2506.03141) |
| 2025 | arXiv | [StoryMem: Multi-shot Long Video Storytelling with Memory](https://arxiv.org/abs/2512.19539) |
| 2025 | arXiv | [RELIC: Interactive Video World Model with Long-Horizon Memory](https://arxiv.org/abs/2512.04040) |
| 2025 | ICCV | [Long-Context State-Space Video World Models](https://arxiv.org/abs/2505.20171) |
| 2025 | arXiv | [VideoSSM: Autoregressive Long Video Generation with Hybrid State-Space Memory](https://arxiv.org/abs/2512.04519) |
| 2025 | ICLR | [SlowFast-VGen: Slow-Fast Learning for Action-Driven Long Video Generation](https://arxiv.org/abs/2410.23277) |
| 2025 | CVPR | [GEN3C: 3D-Informed World-Consistent Video Generation with Precise Camera Control](https://arxiv.org/abs/2503.03751) |
| 2025 | ICCV | [VMem: Consistent Interactive Video Scene Generation with Surfel-Indexed View Memory](https://arxiv.org/abs/2506.18903) |
| 2025 | NeurIPS | [Video World Models with Long-term Spatial Memory](https://arxiv.org/abs/2506.05284) |
| 2025 | NeurIPS | [Frame Context Packing and Drift Prevention in Next-Frame-Prediction Video Diffusion Models](https://arxiv.org/abs/2504.12626) |
| 2025 | CVPR | [StreamingT2V: Consistent, Dynamic, and Extendable Long Video Generation from Text](https://arxiv.org/abs/2403.14773) |
| 2025 | ICLR | [Looking Backward: Streaming Video-to-Video Translation with Feature Banks](https://arxiv.org/abs/2405.15757) |
| 2025 | CVPR | [One-Minute Video Generation with Test-Time Training](https://arxiv.org/abs/2504.05298) |
| 2024 | arXiv | [FlexiFilm: Long Video Generation with Flexible Conditions](https://arxiv.org/abs/2404.18620) |
| 2023 | ICLR | [SlotFormer: Unsupervised Visual Dynamics Simulation with Object-Centric Models](https://arxiv.org/abs/2210.05861) |

</details>

<details>
<summary><strong>Real-time serving</strong> · 84 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=serving)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [Code](https://github.com/NVlabs/LongLive) |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | CVPR | [AdapTok: Learning Adaptive and Temporally Causal Video Tokenization in a 1D Latent Space](https://arxiv.org/abs/2505.17011) · [Code](https://github.com/VisionXLab/AdapTok) |
| 2026 | CVPR | [FlashDecoder: Real-Time Latent-to-Pixel Streaming Decoder with Transformers](https://arxiv.org/abs/2607.14898) |
| 2026 | arXiv | [Causal Forcing++: Scalable Few-Step Autoregressive Diffusion Distillation for Real-Time Interactive Video Generation](https://arxiv.org/abs/2605.15141) |
| 2026 | arXiv | [TempoKV: Predictive KV Cache Quantization for Autoregressive Video Generation](https://arxiv.org/abs/2610.15324) |
| 2026 | ICLR | [SANA-Video: Efficient Video Generation with Block Linear Diffusion Transformer](https://arxiv.org/abs/2509.24695) |
| 2026 | ECCV | [RhymeFlow: Training Free Acceleration for Video Generation with Asynchronous Denoising Flow Scheduling](https://arxiv.org/abs/2606.06309) |
| 2026 | CVPR | [StreamDiT: Real-Time Streaming Text-to-Video Generation](https://arxiv.org/abs/2507.03745) |
| 2026 | arXiv | [JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion](https://arxiv.org/abs/2608.03974) |
| 2026 | arXiv | [Waypoint-1.5: A Real-Time Video World Model for Consumer Hardware](https://arxiv.org/abs/2609.37107) |
| 2026 | ICLR | [QVGen: Pushing the Limit of Quantized Video Generative Models](https://iclr.cc/virtual/2026/poster/10008984) |
| 2026 | arXiv | [KV Cache Quantization for Self-Forcing Video Generation: A 33-Method Empirical Study](https://arxiv.org/abs/2603.27469) |
| 2026 | ICML | [Quant VideoGen: Auto-Regressive Long Video Generation via 2-Bit KV-Cache Quantization](https://arxiv.org/abs/2602.02958) |
| 2026 | arXiv | [Ms. Forcing: Efficient Streaming Video Generation with Multi-Scale Patchification and Attention](https://arxiv.org/abs/2607.20940) |
| 2026 | arXiv | [vLLM-Omni: Fully Disaggregated Serving for Any-to-Any Multimodal Models](https://arxiv.org/abs/2602.02204) |
| 2026 | ICML | [Flash-VAED: Plug-and-Play VAE Decoders for Efficient Video Generation](https://arxiv.org/abs/2602.19161) |
| 2026 | arXiv | [LiveVAE: Causal Window Attention Makes Efficient Streaming Video VAE](https://arxiv.org/abs/2611.34912) |
| 2026 | arXiv | [FastFrames: Video Generation at Interactive Latency](https://arxiv.org/abs/2611.23226) |
| 2026 | arXiv | [Back to Pixels: Lifting Latent Video Diffusion into Pixel Space](https://arxiv.org/abs/2611.17336) |
| 2026 | ICLR | [SLA: Beyond Sparsity in Diffusion Transformers via Fine-Tunable Sparse–Linear Attention](https://iclr.cc/virtual/2026/poster/10008340) |
| 2026 | arXiv | [LightVAE: Towards Compact and Efficient Video Autoencoders](https://arxiv.org/abs/2610.14726) |
| 2026 | AAAI | [Turbo-VAED: Fast and Stable Transfer of Video-VAEs to Mobile Devices](https://arxiv.org/abs/2508.09136) |
| 2026 | ICLR | [Streaming Autoregressive Video Generation via Diagonal Distillation](https://arxiv.org/abs/2603.09488) |
| 2026 | arXiv | [SANA-Streaming: Real-time Streaming Video Editing with Hybrid Diffusion Transformer](https://arxiv.org/abs/2605.30409) |
| 2026 | NVIDIA Research | [StreamRender-H3: Interactive Coding Worlds with Real-Time Streaming Diffusion Render](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) |
| 2026 | arXiv | [A Mesh to Remember: Persistent Appearance for Interactive Video Worlds](https://arxiv.org/abs/2611.32445) |
| 2026 | arXiv | [Decoding Without a Decoder: Direct Pixel Prediction from Diffusion Transformers](https://arxiv.org/abs/2611.22287) |
| 2025 | arXiv | [DC-VideoGen: Efficient Video Generation with Deep Compression Video Autoencoder](https://arxiv.org/abs/2509.25182) |
| 2025 | ICLR | [ElasticTok: Adaptive Tokenization for Image and Video](https://arxiv.org/abs/2410.08368) |
| 2025 | NeurIPS | [Autoregressive Adversarial Post-Training for Real-Time Interactive Video Generation](https://arxiv.org/abs/2506.09350) |
| 2025 | MIR | [DPM-Solver++: Fast Solver for Guided Sampling of Diffusion Probabilistic Models](https://arxiv.org/abs/2211.01095) |
| 2025 | ICLR | [Pyramidal Flow Matching for Efficient Video Generative Modeling](https://arxiv.org/abs/2410.05954) |
| 2025 | ICCV | [StreamDiffusion: A Pipeline-level Solution for Real-Time Interactive Generation](https://iccv.thecvf.com/virtual/2025/poster/1798) · [Code](https://github.com/cumulo-autumn/StreamDiffusion) |
| 2025 | ICLR | [FasterCache: Training-Free Video Diffusion Model Acceleration with High Quality](https://arxiv.org/abs/2410.19355) |
| 2025 | CVPR | [Q-DiT: Accurate Post-Training Quantization for Diffusion Transformers](https://cvpr.thecvf.com/virtual/2025/poster/34979) |
| 2025 | ICLR | [ViDiT-Q: Efficient and Accurate Quantization of Diffusion Transformers for Image and Video Generation](https://arxiv.org/abs/2406.02540) |
| 2025 | ICLR | [SVDQuant: Absorbing Outliers by Low-Rank Component for 4-Bit Diffusion Models](https://arxiv.org/abs/2411.05007) |
| 2025 | CVPR | [TinyFusion: Diffusion Transformers Learned Shallow](https://cvpr.thecvf.com/virtual/2025/poster/33093) |
| 2025 | ICML | [SANA 1.5: Efficient Scaling of Training-Time and Inference-Time Compute in Linear Diffusion Transformer](https://arxiv.org/abs/2501.18427) |
| 2025 | ICLR | [Dynamic Diffusion Transformer](https://iclr.cc/virtual/2025/poster/28043) |
| 2025 | ICML | [SageAttention2: Efficient Attention with Thorough Outlier Smoothing and Per-thread INT4 Quantization](https://arxiv.org/abs/2411.10958) |
| 2025 | NeurIPS | [SageAttention3: Microscaling FP4 Attention for Inference and An Exploration of 8-Bit Training](https://neurips.cc/virtual/2025/poster/118711) |
| 2025 | NeurIPS | [Sparse VideoGen2: Accelerate Video Generation with Sparse Attention via Semantic-Aware Permutation](https://neurips.cc/virtual/2025/poster/117598) |
| 2025 | ICCV | [From Reusing to Forecasting: Accelerating Diffusion Models with TaylorSeers](https://iccv.thecvf.com/virtual/2025/poster/448) |
| 2025 | ICLR | [Deep Compression Autoencoder for Efficient High-Resolution Diffusion Models](https://iclr.cc/virtual/2025/poster/27858) |
| 2025 | ICLR | [SANA: Efficient High-Resolution Text-to-Image Synthesis with Linear Diffusion Transformers](https://arxiv.org/abs/2410.10629) |
| 2025 | CVPR | [LinGen: Towards High-Resolution Minute-Length Text-to-Video Generation with Linear Computational Complexity](https://cvpr.thecvf.com/virtual/2025/poster/32499) |
| 2025 | ICLR | [SageAttention: Accurate 8-Bit Attention for Plug-and-play Inference Acceleration](https://iclr.cc/virtual/2025/poster/29829) |
| 2025 | ICML | [Fast Video Generation with Sliding Tile Attention](https://arxiv.org/abs/2502.04507) |
| 2025 | ICML | [Sparse Video-Gen: Accelerating Video Diffusion Transformers with Spatial-Temporal Sparsity](https://arxiv.org/abs/2502.01776) |
| 2025 | NeurIPS | [Radial Attention: 𝒪(n log n) Sparse Attention for Long Video Generation](https://neurips.cc/virtual/2025/poster/116639) |
| 2025 | ICLR | [Real-Time Video Generation with Pyramid Attention Broadcast](https://iclr.cc/virtual/2025/poster/28773) |
| 2025 | ICLR | [Accelerating Diffusion Transformers with Token-wise Feature Caching](https://arxiv.org/abs/2410.05317) |
| 2025 | CVPR | [Timestep Embedding Tells: It's Time to Cache for Video Diffusion Model](https://cvpr.thecvf.com/virtual/2025/poster/33872) |
| 2024 | ICML | [Align Your Steps: Optimizing Sampling Schedules in Diffusion Models](https://icml.cc/virtual/2024/poster/33134) |
| 2024 | NeurIPS | [Training-Free Adaptive Diffusion with Bounded Difference Approximation Strategy](https://neurips.cc/virtual/2024/poster/94416) |
| 2024 | CVPR | [Plug-and-Play Diffusion Distillation](https://arxiv.org/abs/2406.01954) |
| 2024 | NeurIPS | [PTQ4DiT: Post-training Quantization for Diffusion Transformers](https://neurips.cc/virtual/2024/poster/95445) |
| 2024 | ECCV | [MixDQ: Memory-Efficient Few-Step Text-to-Image Diffusion Models with Metric-Decoupled Mixed Precision Quantization](https://eccv.ecva.net/virtual/2024/poster/2514) |
| 2024 | ICLR | [EfficientDM: Efficient Quantization-Aware Fine-Tuning of Low-Bit Diffusion Models](https://iclr.cc/virtual/2024/poster/18521) |
| 2024 | CVPR | [VidToMe: Video Token Merging for Zero-Shot Video Editing](https://cvpr.thecvf.com/virtual/2024/poster/31516) |
| 2024 | arXiv | [LTX-Video: Realtime Video Latent Diffusion](https://arxiv.org/abs/2501.00103) |
| 2024 | ECCV | [BK-SDM: A Lightweight, Fast, and Cheap Version of Stable Diffusion](https://eccv.ecva.net/virtual/2024/poster/1770) |
| 2024 | ECCV | [ZigMa: A DiT-style Zigzag Mamba Diffusion Model](https://eccv.ecva.net/virtual/2024/poster/940) |
| 2024 | ICLR | [FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning](https://iclr.cc/virtual/2024/poster/17889) |
| 2024 | NeurIPS | [FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision](https://neurips.cc/virtual/2024/poster/93328) |
| 2024 | ICLR | [Efficient Streaming Language Models with Attention Sinks](https://iclr.cc/virtual/2024/poster/18794) |
| 2024 | CVPR | [DeepCache: Accelerating Diffusion Models for Free](https://cvpr.thecvf.com/virtual/2024/poster/29695) |
| 2024 | NeurIPS | [SGLang: Efficient Execution of Structured Language Model Programs](https://neurips.cc/virtual/2024/poster/94872) |
| 2024 | PODC | [System Optimizations for Enabling Training of Extreme Long Sequence Transformer Models](https://arxiv.org/abs/2309.14509) |
| 2024 | ICLR | [RingAttention with Blockwise Transformers for Near-Infinite Context](https://iclr.cc/virtual/2024/poster/18463) |
| 2024 | CVPR | [DistriFusion: Distributed Parallel Inference for High-Resolution Diffusion Models](https://cvpr.thecvf.com/virtual/2024/poster/30271) |
| 2024 | arXiv | [Video-Infinity: Distributed Long Video Generation](https://arxiv.org/abs/2406.16260) |
| 2024 | arXiv | [xDiT: an Inference Engine for Diffusion Transformers (DiTs) with Massive Parallelism](https://arxiv.org/abs/2411.01738) |
| 2024 | OSDI | [DistServe: Disaggregating prefill and decoding for goodput-optimized large language model serving](https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin) |
| 2023 | NeurIPS | [UniPC: A Unified Predictor-Corrector Framework for Fast Sampling of Diffusion Models](https://neurips.cc/virtual/2023/poster/70766) |
| 2023 | CVPR | [On Distillation of Guided Diffusion Models](https://arxiv.org/abs/2210.03142) |
| 2023 | ICCV | [Q-Diffusion: Quantizing Diffusion Models](https://doi.org/10.1109/ICCV51070.2023.01608) |
| 2023 | ICML | [SmoothQuant: Accurate and Efficient Post-Training Quantization for Large Language Models](https://icml.cc/virtual/2023/poster/25228) |
| 2023 | SOSP | [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://doi.org/10.1145/3600006.3613165) |
| 2022 | ICLR | [Progressive Distillation for Fast Sampling of Diffusion Models](https://arxiv.org/abs/2202.00512) |
| 2021 | ICLR | [Denoising Diffusion Implicit Models](https://iclr.cc/virtual/2021/poster/2804) |
| 2021 | NeurIPS Workshop | [Classifier-Free Diffusion Guidance](https://arxiv.org/abs/2207.12598) |

</details>

### Applications

<details>
<summary><strong>Live interaction</strong> · 23 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=live)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| 2026 | EMNLP | [Multi-Faceted Interactivity Alignment in Full-Duplex Speech Models](https://doi.org/10.18653/2026.emnlp-main.2331) |
| 2026 | TML | [Interaction Models: A Scalable Approach to Human-AI Collaboration](https://thinkingmachines.ai/blog/interaction-models/) |
| 2026 | arXiv | [MiniCPM-o 4.5: Towards Real-Time Full-Duplex Omni-Modal Interaction](https://arxiv.org/abs/2604.27393) |
| 2026 | arXiv | [Wan-Streamer v0.1: End-to-end Real-time Interactive Foundation Models](https://arxiv.org/abs/2606.25041) |
| 2026 | Blog | [Talking while thinking](https://alex.smola.org/posts/50-talking-while-thinking/) |
| 2026 | arXiv | [AVTR-1: Open Stack for Real-Time Interactive Avatars](https://arxiv.org/abs/2609.22913) |
| 2026 | arXiv | [VideoFDB: Evaluating Full-Duplex Vision-Speech Capabilities in Conversational Agents](https://arxiv.org/abs/2605.30256) |
| 2026 | ICLR | [MotionStream: Real-Time Video Generation with Interactive Motion Controls](https://arxiv.org/abs/2511.01266) |
| 2026 | SIGGRAPH Asia | [Streaming Video Generation with Streaming Force Control](https://arxiv.org/abs/2606.07508) |
| 2026 | arXiv | [4DStreamCtrl: Interactive Video Generation with Online 4D Control](https://arxiv.org/abs/2608.25479) |
| 2026 | SIGGRAPH Asia | [PhysStream: Streaming Physics-Grounded Video Generation with Structured Scene Memory and Fine-Grained Motion Control](https://doi.org/10.1145/3829340.3842176) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2025 | CVPR | [Dispider: Enabling Video LLMs with Active Real-Time Interaction via Disentangled Perception, Decision, and Reaction](https://cvpr.thecvf.com/virtual/2025/poster/32582) |
| 2025 | CVPR | [Motion Prompting: Controlling Video Generation with Motion Trajectories](https://cvpr.thecvf.com/virtual/2025/poster/33460) |
| 2025 | CVPR | [Go-with-the-Flow: Motion-Controllable Video Diffusion Models Using Real-Time Warped Noise](https://arxiv.org/abs/2501.08331) |
| 2025 | NeurIPS | [Force Prompting: Video Generation Models Can Learn And Generalize Physics-based Control Signals](https://arxiv.org/abs/2505.19386) |
| 2024 | arXiv | [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) |
| 2024 | CVPR | [Generative Image Dynamics](https://arxiv.org/abs/2309.07906) |
| 2024 | ECCV | [PhysGen: Rigid-Body Physics-Grounded Image-to-Video Generation](https://arxiv.org/abs/2409.18964) |
| 2024 | ECCV | [DragAnything: Motion Control for Anything Using Entity Representation](https://eccv.ecva.net/virtual/2024/poster/1397) |
| 2015 | TOG | [Image-space modal bases for plausible manipulation of objects in video](https://doi.org/10.1145/2816795.2818095) |

</details>

<details>
<summary><strong>Digital humans</strong> · 24 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=avatars)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [AVTR-1: Open Stack for Real-Time Interactive Avatars](https://arxiv.org/abs/2609.22913) |
| 2026 | CSUR | [A Survey of Talking Head Synthesis Techniques: Portrait Generation, Driving Mechanisms, and Editing](https://doi.org/10.1145/3785656) |
| 2026 | WWW Companion | [Talking-Head Generation in Practice](https://doi.org/10.1145/3774905.3794684) |
| 2026 | CVPR | [Avatar Forcing: Real-Time Interactive Head Avatar Generation for Natural Conversation](https://arxiv.org/abs/2601.00664) |
| 2026 | ECCV | [Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length](https://eccv.ecva.net/virtual/2026/poster/4171) |
| 2026 | arXiv | [SoulX-FlashTalk: Real-Time Infinite Streaming of Audio-Driven Avatars via Self-Correcting Bidirectional Distillation](https://arxiv.org/abs/2512.23379) |
| 2026 | arXiv | [SoulX-FlashHead: Oracle-guided Generation of Infinite Real-time Streaming Talking Heads](https://arxiv.org/abs/2602.07449) |
| 2026 | arXiv | [AvatarForcing: One-Step Streaming Talking Avatars via Local-Future Sliding-Window Denoising](https://arxiv.org/abs/2603.14331) |
| 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| 2026 | CVPR | [LiveGesture: Streamable Co-Speech Gesture Generation Model](https://cvpr.thecvf.com/virtual/2026/poster/36398) |
| 2026 | CVPR | [UniLS: End-to-End Audio-Driven Avatars for Unified Listening and Speaking](https://cvpr.thecvf.com/virtual/2026/poster/39225) |
| 2025 | CVPR | [Hallo3: Highly Dynamic and Realistic Portrait Image Animation with Video Diffusion Transformer](https://cvpr.thecvf.com/virtual/2025/poster/34789) |
| 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) |
| 2025 | ACM MM | [Ditto: Motion-Space Diffusion for Controllable Realtime Talking Head Synthesis](https://arxiv.org/abs/2411.19509) |
| 2025 | ICCV | [OmniHuman-1: Rethinking the Scaling-Up of One-Stage Conditioned Human Animation Models](https://arxiv.org/abs/2502.01061) |
| 2025 | CVPR | [INFP: Audio-Driven Interactive Head Generation in Dyadic Conversations](https://cvpr.thecvf.com/virtual/2025/poster/33977) |
| 2024 | ECCV | [EMO: Emote Portrait Alive - Generating Expressive Portrait Videos with Audio2Video Diffusion Model under Weak Conditions](https://eccv.ecva.net/virtual/2024/poster/543) |
| 2024 | NeurIPS | [VASA-1: Lifelike Audio-Driven Talking Faces Generated in Real Time](https://neurips.cc/virtual/2024/poster/96555) |
| 2024 | arXiv | [GSTalker: Real-time Audio-Driven Talking Face Generation via Deformable Gaussian Splatting](https://arxiv.org/abs/2404.19040) |
| 2022 | CVPR | [Learning to Listen: Modeling Non-Deterministic Dyadic Facial Motion](https://doi.org/10.1109/CVPR52688.2022.01975) |
| 2022 | CVPR | [FaceFormer: Speech-Driven 3D Facial Animation with Transformers](https://doi.org/10.1109/CVPR52688.2022.01821) |
| 2021 | CVPR | [Flow-Guided One-Shot Talking Face Generation With a High-Resolution Audio-Visual Dataset](https://doi.org/10.1109/CVPR46437.2021.00366) |
| 2020 | ACM MM | [A Lip Sync Expert Is All You Need for Speech to Lip Generation In the Wild](https://doi.org/10.1145/3394171.3413532) |

</details>

<details>
<summary><strong>Video editing</strong> · 46 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=editing)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) |
| 2026 | CVPR | [FlashDecoder: Real-Time Latent-to-Pixel Streaming Decoder with Transformers](https://arxiv.org/abs/2607.14898) |
| 2026 | arXiv | [Vidu S2: Real-Time Interactive, Editable, and Spatial Video Generation](https://arxiv.org/abs/2609.11638) |
| 2026 | arXiv | [Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming](https://arxiv.org/abs/2612.05429) |
| 2026 | arXiv | [JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion](https://arxiv.org/abs/2608.03974) |
| 2026 | ICML | [Flash-VAED: Plug-and-Play VAE Decoders for Efficient Video Generation](https://arxiv.org/abs/2602.19161) |
| 2026 | arXiv | [Back to Pixels: Lifting Latent Video Diffusion into Pixel Space](https://arxiv.org/abs/2611.17336) |
| 2026 | arXiv | [SANA-Streaming: Real-time Streaming Video Editing with Hybrid Diffusion Transformer](https://arxiv.org/abs/2605.30409) |
| 2026 | NeurIPS | [EditDistill: Is It Possible to Guide Video Editing with Image Editing](https://arxiv.org/abs/2610.34303) |
| 2026 | CVPRF | [Consistent Video Editing as Flow-Driven Image-to-Video Generation](https://arxiv.org/abs/2506.07713) |
| 2026 | ECCV | [OSVE: One Step Video Editing with One Step Diffusion Models](https://arxiv.org/abs/2607.19895) |
| 2026 | CVPR | [RFDM: Residual Flow Diffusion Models for Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/38778) |
| 2026 | ICLR | [EditVerse: Unifying Image and Video Editing and Generation with In-Context Learning](https://arxiv.org/abs/2509.20360) |
| 2026 | arXiv | [Kiwi-Edit: Versatile Video Editing via Instruction and Reference Guidance](https://arxiv.org/abs/2603.02175) |
| 2026 | arXiv | [EditStream: A Unified Autoregressive Framework for Interactive Video Generation and Editing](https://arxiv.org/abs/2608.21424) |
| 2026 | arXiv | [EditaLive! Unified Character Video Editing for Live Streaming](https://arxiv.org/abs/2608.27123) |
| 2026 | arXiv | [Adapting VACE for Real-Time Autoregressive Video Diffusion](https://arxiv.org/abs/2602.14381) |
| 2026 | arXiv | [Streaming Video Editing with Easy Adaptation](https://arxiv.org/abs/2609.24788) |
| 2026 | ECCV | [StreamGVE: Training-Free Video Editing via Few-Step Streaming Video Generation](https://eccv.ecva.net/virtual/2026/poster/3345) |
| 2026 | NeurIPS | [AR-Edit: Training-Free Autoregressive Video Editing without Inversion](https://arxiv.org/abs/2611.09795) |
| 2026 | ECCV | [LiveEdit: Towards Real-Time Diffusion-Based Streaming Video Editing](https://eccv.ecva.net/virtual/2026/poster/4792) |
| 2026 | WACV | [SmoothDiffusion-VE: Real-Time Generative Video Editing Using Adaptive Feature Cache](https://openaccess.thecvf.com/content/WACV2026/html/Munir_SmoothDiffusion-VE_Real-time_Generative_Video_Editing_Using_Adaptive_Feature_Cache_WACV_2026_paper.html) |
| 2026 | CVPR | [EgoEdit: Dataset, Real-Time Streaming Model, and Benchmark for Egocentric Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/39336) |
| 2026 | arXiv | [Beyond Rigid: Benchmarking Non-Rigid Video Editing](https://arxiv.org/abs/2601.18340) |
| 2026 | ECCV | [Consistent Video-to-Video Translation via Explicit Correspondences](https://arxiv.org/abs/2611.17298) |
| 2026 | ECCV | [Memory-V2V: Memory-Augmented Video-to-Video Diffusion for Consistent Multi-Turn Editing](https://eccv.ecva.net/virtual/2026/poster/4121) |
| 2026 | arXiv | [MoviEdit: Long-form Multi-Shot Video Editing Made Easy](https://arxiv.org/abs/2611.02737) |
| 2026 | ECCV | [DiT as Real-Time Rerenderer: Streaming Video Stylization with Autoregressive Diffusion Transformer](https://arxiv.org/abs/2604.13509) |
| 2026 | arXiv | [Precise Editing and Flexible Referencing for Interactable Worlds](https://arxiv.org/abs/2609.34470) |
| 2025 | CVPR | [From Slow Bidirectional to Fast Autoregressive Video Diffusion Models](https://arxiv.org/abs/2412.07772) · [Code](https://github.com/tianweiy/CausVid) |
| 2025 | ICCV | [VACE: All-in-One Video Creation and Editing](https://iccv.thecvf.com/virtual/2025/poster/1005) |
| 2025 | ICLR | [Looking Backward: Streaming Video-to-Video Translation with Feature Banks](https://arxiv.org/abs/2405.15757) |
| 2025 | ICCV | [StreamDiffusion: A Pipeline-level Solution for Real-Time Interactive Generation](https://iccv.thecvf.com/virtual/2025/poster/1798) · [Code](https://github.com/cumulo-autumn/StreamDiffusion) |
| 2025 | Decart | [Lucy Edit: Open-Weight Text-Guided Video Editing](https://d2drjpuinn46lb.cloudfront.net/Lucy_Edit__High_Fidelity_Text_Guided_Video_Editing.pdf) |
| 2025 | Decart | [Introducing MirageLSD: The First Live-Stream Diffusion (LSD) AI Model](https://x.com/DecartAI/status/1945947692871692667) |
| 2025 | DICTA | [Streaming Video Diffusion: Online Video Editing with Diffusion Models](https://doi.org/10.1109/DICTA68720.2025.11302466) |
| 2024 | ICLR | [TokenFlow: Consistent Diffusion Features for Consistent Video Editing](https://iclr.cc/virtual/2024/poster/17936) |
| 2024 | TMLR | [AnyV2V: A Tuning-Free Framework For Any Video-to-Video Editing Tasks](https://arxiv.org/abs/2403.14468) |
| 2024 | CVPR | [FlowVid: Taming Imperfect Optical Flows for Consistent Video-to-Video Synthesis](https://arxiv.org/abs/2312.17681) |
| 2024 | arXiv | [Live2Diff: Live Stream Translation via Uni-directional Attention in Video Diffusion Models](https://arxiv.org/abs/2407.08701) |
| 2023 | ICCV | [FateZero: Fusing Attentions for Zero-shot Text-based Video Editing](https://doi.org/10.1109/ICCV51070.2023.01460) |
| 2023 | SIGGRAPH Asia | [Rerender A Video: Zero-Shot Text-Guided Video-to-Video Translation](https://arxiv.org/abs/2306.07954) |
| 2022 | ICLR | [SDEdit: Guided Image Synthesis and Editing with Stochastic Differential Equations](https://openreview.net/forum?id=aBsCjcPu_tE) |
| 2018 | ECCV | [Learning Blind Video Temporal Consistency](https://arxiv.org/abs/1808.00449) |
| 2017 | ICCV | [Coherent Online Video Style Transfer](https://doi.org/10.1109/ICCV.2017.126) |

</details>

<details>
<summary><strong>Playable worlds</strong> · 64 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=worlds)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICML | [WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling](https://arxiv.org/abs/2512.14614) · [Code](https://github.com/Tencent-Hunyuan/HY-WorldPlay) |
| 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) |
| 2026 | ICML | [Beyond Pixel Histories: World Models with Persistent 3D State](https://arxiv.org/abs/2603.03482) |
| 2026 | arXiv | [StateCraft: Augmenting Video World Models with Abstract-State Reasoning](https://arxiv.org/abs/2610.19795) |
| 2026 | arXiv | [Matrix-Game 3.0: Real-Time and Streaming Interactive World Model with Long-Horizon Memory](https://arxiv.org/abs/2604.08995) |
| 2026 | NVIDIA Research | [StreamRender-H3: Interactive Coding Worlds with Real-Time Streaming Diffusion Render](https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/) |
| 2026 | CVPR | [Yume1.5: A Text-Controlled Interactive World Generation Model](https://arxiv.org/abs/2512.22096) |
| 2026 | CVPRW | [GameCraft-2: Instruction-following Interactive Game World Model](https://arxiv.org/abs/2511.23429) |
| 2026 | arXiv | [Zing-0.5: Toward Playable Worlds with Real-Time Joint Action and Text Control](https://arxiv.org/abs/2609.17909) |
| 2026 | arXiv | [Hy-Nomas: Towards Free-form Interactive World Generation](https://arxiv.org/abs/2610.36729) |
| 2026 | arXiv | [Matrix-game 2.0: An open-source, real-time, and streaming interactive world model](https://arxiv.org/abs/2508.13009) |
| 2026 | ECCV | [HiAR: Efficient Autoregressive Long Video Generation via Hierarchical Denoising](https://arxiv.org/abs/2603.08703) |
| 2026 | CVPRW | [WorldCam: Interactive Autoregressive 3D Gaming Worlds with Camera Pose as a Unifying Geometric Representation](https://arxiv.org/abs/2603.16871) |
| 2026 | arXiv | [Matrix-Game 3.5: Enhancing Real-Time Streaming Interactive World Models with Patch Memory](https://arxiv.org/abs/2608.29910) |
| 2026 | NeurIPS | [ActWorld: From Explorable to Interactive World Model via Action-Aware Memory](https://arxiv.org/abs/2606.17730) |
| 2026 | arXiv | [StatePlay: State-Aware Game World Models for Mechanics-Consistent Generation](https://arxiv.org/abs/2607.26754) |
| 2026 | arXiv | [PlayGen2: Learning Real-Time Playable Worlds with Explicit 3D State](https://arxiv.org/abs/2611.07867) |
| 2026 | arXiv | [Programmable World Model](https://arxiv.org/abs/2609.10540) |
| 2026 | arXiv | [Code World Model: Coding Agent as World Brain](https://arxiv.org/abs/2608.25927) |
| 2026 | arXiv | [Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds](https://arxiv.org/abs/2610.27999) |
| 2026 | Google DeepMind | [Genie 4: A New Generation of World Simulation](https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/) |
| 2026 | arXiv | [HelixWorld: A Real-time Interactive Audio-Visual World Model](https://arxiv.org/abs/2609.38123) |
| 2026 | arXiv | [Advancing Open-source World Models](https://arxiv.org/abs/2601.20540) · [Code](https://github.com/Robbyant/lingbot-world) |
| 2026 | arXiv | [Infinite Worlds with Versatile Interactions](https://arxiv.org/abs/2607.07534) |
| 2026 | NeurIPS | [Solaris: Building a Multiplayer Video World Model in Minecraft](https://arxiv.org/abs/2602.22208) |
| 2026 | arXiv | [MultiGen: Level-Design for Editable Multiplayer Worlds in Diffusion Game Engines](https://arxiv.org/abs/2603.06679) |
| 2026 | arXiv | [MASS: Multiplayer World Models with Authoritative Shared State](https://arxiv.org/abs/2608.06257) |
| 2026 | arXiv | [Multiplayer Interactive World Models with Representation Autoencoders](https://arxiv.org/abs/2607.05352) |
| 2026 | arXiv | [WMEval: Evaluating Interactive World Models Grounded on Physical Simulations](https://arxiv.org/abs/2610.33894) |
| 2026 | arXiv | [WorldRoamBench: An Open-World Benchmark for Long-Horizon Stability of Interactive World Models](https://arxiv.org/abs/2606.31672) |
| 2026 | arXiv | [WorldProbe: When Video World Models Fall Apart under Long-Horizon Spatial Exploration](https://arxiv.org/abs/2610.39721) |
| 2026 | arXiv | [PlayWorld: Benchmarking World Models with Agent Players over Long-Horizon Objectives](https://arxiv.org/abs/2608.13552) · [Code](https://github.com/hku-sail/PlayWorld) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | NeurIPS | [WorldMem: Long-term Consistent World Simulation with Memory](https://arxiv.org/abs/2504.12369) · [Code](https://github.com/xizaoqu/WorldMem) |
| 2025 | arXiv | [Hunyuan-GameCraft: High-dynamic Interactive Game Video Generation with Hybrid History Condition](https://arxiv.org/abs/2506.17201) |
| 2025 | ICLR | [GameGen-X: Interactive Open-world Game Video Generation](https://iclr.cc/virtual/2025/poster/30764) |
| 2025 | arXiv | [RELIC: Interactive Video World Model with Long-Horizon Memory](https://arxiv.org/abs/2512.04040) |
| 2025 | ICLR | [Diffusion Models Are Real-Time Game Engines](https://iclr.cc/virtual/2025/poster/29770) |
| 2025 | ICML | [AdaWorld: Learning Adaptable World Models with Latent Actions](https://arxiv.org/abs/2503.18938) |
| 2025 | arXiv | [Yume: An Interactive World Generation Model](https://arxiv.org/abs/2507.17744) |
| 2025 | ICCV | [GameFactory: Creating New Games with Generative Interactive Videos](https://iccv.thecvf.com/virtual/2025/poster/107) |
| 2025 | arXiv | [MineWorld: a Real-Time and Open-Source Interactive World Model on Minecraft](https://arxiv.org/abs/2504.08388) |
| 2025 | NeurIPS | [The Matrix: Infinite-Horizon World Generation with Real-Time Moving Control](https://arxiv.org/abs/2412.03568) |
| 2025 | arXiv | [Yan: Foundational Interactive Video Generation](https://arxiv.org/abs/2508.08601) |
| 2025 | arXiv | [Matrix-Game: Interactive World Foundation Model](https://arxiv.org/abs/2506.18701) |
| 2025 | ICCVW | [Model as a Game: On Numerical and Spatial Consistency for Generative Games](https://doi.org/10.1109/ICCVW69036.2025.00205) |
| 2025 | Google DeepMind | [Genie 3: A New Frontier for World Models](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) |
| 2025 | Nature | [World and Human Action Models towards gameplay ideation](https://doi.org/10.1038/s41586-025-08600-3) |
| 2025 | Microsoft Research | [WHAMM: Real-Time World Modelling of Interactive Environments](https://www.microsoft.com/en-us/research/articles/whamm-real-time-world-modelling-of-interactive-environments/) |
| 2024 | ICML | [Genie: Generative Interactive Environments](https://icml.cc/virtual/2024/poster/33646) |
| 2024 | Google DeepMind | [Genie 2: A Large-Scale Foundation World Model](https://deepmind.google/blog/genie-2-a-large-scale-foundation-world-model/) |
| 2024 | Decart and Etched | [Oasis: A Universe in a Transformer](https://oasis-model.github.io/) |
| 2024 | NeurIPS | [Diffusion for World Modeling: Visual Details Matter in Atari](https://neurips.cc/virtual/2024/poster/95428) |
| 2024 | TOG | [Promptable Game Models: Text-guided Game Simulation via Masked Diffusion Models](https://doi.org/10.1145/3635705) |
| 2024 | arXiv | [Playable Game Generation](https://arxiv.org/abs/2412.00887) |
| 2023 | TPAMI | [Enhancing Photorealism Enhancement](https://doi.org/10.1109/TPAMI.2022.3166687) |
| 2022 | CVPR | [Playable Environments: Video Manipulation in Space and Time](https://doi.org/10.1109/CVPR52688.2022.00357) |
| 2022 | NeurIPS | [Video PreTraining (VPT): Learning to Act by Watching Unlabeled Online Videos](https://neurips.cc/virtual/2022/poster/54699) |
| 2021 | CVPR | [Playable Video Generation](https://doi.org/10.1109/CVPR46437.2021.00993) |
| 2020 | ICLR | [Model Based Reinforcement Learning for Atari](https://openreview.net/forum?id=S1xCPJHtDB) |
| 2020 | CVPR | [Learning to Simulate Dynamic Environments With GameGAN](https://doi.org/10.1109/CVPR42600.2020.00131) |
| 2018 | NeurIPS | [Recurrent World Models Facilitate Policy Evolution](https://proceedings.neurips.cc/paper/2018/hash/2de5d16682c3c35007e4e92982f1a2ba-Abstract.html) · [Code](https://github.com/hardmaru/WorldModelsExperiments) |
| 2017 | ICLR | [Recurrent Environment Simulators](https://openreview.net/forum?id=B1s6xvqlx) |
| 2015 | NeurIPS | [Action-Conditional Video Prediction using Deep Networks in Atari Games](https://proceedings.neurips.cc/paper/2015/hash/6ba3af5d7b2790e73f0de32e5c8c1798-Abstract.html) |

</details>

<details>
<summary><strong>Embodied AI</strong> · 41 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=embodied)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | CoRL | [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) |
| 2026 | arXiv | [Fréchet Forcing: Training Long-Horizon Streaming World Models from Short Clips](https://arxiv.org/abs/2610.25666) |
| 2026 | arXiv | [World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074) |
| 2026 | RSS | [Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) |
| 2026 | CoRL Workshop | [OpenWAM: An Open Framework for Composable World-Action Models](https://arxiv.org/abs/2610.07922) |
| 2026 | ICLR | [Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://proceedings.iclr.cc/paper_files/paper/2026/hash/748becc400a57c0e31cfe6a2e7951467-Abstract-Conference.html) |
| 2026 | arXiv | [Zero-WAM: In-Context World-Action Modeling from Human Videos for Open-Ended Task Generalization](https://arxiv.org/abs/2608.26103) |
| 2026 | arXiv | [ABot-M0.5: Unified Mobility-and-Manipulation World Action Model](https://arxiv.org/abs/2607.00678) |
| 2026 | arXiv | [Long-WAM: Scaling the Context of World-Action Models](https://arxiv.org/abs/2610.10528) |
| 2026 | arXiv | [LongLive-2.0: An NVFP4 Parallel Infrastructure for Long Video Generation](https://arxiv.org/abs/2605.18739) |
| 2026 | arXiv | [Streaming Visual Memory for Generative World-Action Models](https://arxiv.org/abs/2611.40433) |
| 2026 | arXiv | [StateWAM: Persistent World State for World Action Models](https://arxiv.org/abs/2612.11841) |
| 2026 | arXiv | [Native Video-Action Pretraining for Generalizable Robot Control](https://arxiv.org/abs/2607.08639) |
| 2026 | NeurIPS | [Next Forcing: World Action Modeling with Multi-Chunk Prediction](https://arxiv.org/abs/2606.11187) |
| 2026 | arXiv | [Streaming-WAM: Action-Conditioned World-Action Model for Asynchronous Robot Manipulation](https://arxiv.org/abs/2609.28927) |
| 2026 | arXiv | [StreamingWAM: Streaming World Action Modeling via Chunk-Wise Staircase Flow Matching](https://arxiv.org/abs/2610.15585) |
| 2026 | arXiv | [Real-Time VLAs with World Model Foresight](https://arxiv.org/abs/2612.17132) |
| 2026 | arXiv | [SAVE-WAM: Speculative Action Verification with Environment Feedback for Asynchronous World-Action Models](https://arxiv.org/abs/2611.36361) |
| 2026 | arXiv | [RealtimeWAM: One-Step Asynchronous World Action Models](https://arxiv.org/abs/2610.06617) |
| 2026 | NeurIPS | [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) |
| 2026 | arXiv | [KIWI: An Adaptive Robot Policy with Key-Interval World Imagination](https://arxiv.org/abs/2612.08995) |
| 2026 | arXiv | [PAD-WAM: Predict As Needed in World Action Model](https://arxiv.org/abs/2612.14844) |
| 2026 | ICLR | [Vid2World: Crafting Video Diffusion Models to Interactive World Models](https://arxiv.org/abs/2505.14357) |
| 2026 | CoRL Workshop | [UMI-WM: Interactive World Modeling for Bimanual Manipulation from Wrist Cameras](https://arxiv.org/abs/2610.23913) |
| 2026 | arXiv | [LinearEWM: Linear-Time Action-Conditioned Embodied World Model as Robot Simulator](https://arxiv.org/abs/2612.10559) |
| 2026 | ECCV | [Learning Transferable Dynamics Priors from Action to World Modeling](https://arxiv.org/abs/2606.29501) |
| 2026 | arXiv | [MiniWorld: Democratizing the Training of Video World Models from Scratch](https://arxiv.org/abs/2608.01127) |
| 2026 | ICML | [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](https://arxiv.org/abs/2602.06949) |
| 2026 | arXiv | [World-VLA-Loop: Closed-Loop Learning of Video World Model and VLA Policy](https://arxiv.org/abs/2602.06508) |
| 2026 | arXiv | [Beyond the Happy Path: Generalizing Robot World Models from Simulated Failures](https://arxiv.org/abs/2611.33925) |
| 2026 | arXiv | [WorldTruth: Benchmarking Failure Fidelity in Robotic World Models](https://arxiv.org/abs/2612.11851) |
| 2025 | NeurIPS | [Self Forcing: Bridging the Train-Test Gap in Autoregressive Video Diffusion](https://arxiv.org/abs/2506.08009) · [Code](https://github.com/guandeh17/Self-Forcing) |
| 2025 | arXiv | [Data Assessment for Embodied Intelligence](https://arxiv.org/abs/2511.09119) |
| 2025 | IJRR | [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://doi.org/10.1177/02783649241273668) · [Code](https://github.com/real-stanford/diffusion_policy) |
| 2025 | ICRA | [Fast Policy Synthesis with Variable Noise Diffusion Models](https://streaming-diffusion-policy.github.io/) |
| 2024 | NeurIPS | [Diffusion Forcing: Next-token Prediction Meets Full-Sequence Diffusion](https://arxiv.org/abs/2407.01392) |
| 2024 | CoRL | [Evaluating Real-World Robot Manipulation Policies in Simulation](https://proceedings.mlr.press/v270/li25c.html) |
| 2023 | NeurIPS | [Learning Universal Policies via Text-Guided Video Generation](https://arxiv.org/abs/2302.00111) |
| 2023 | RSS | [Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://roboticsproceedings.org/rss19/p016.html) · [Code](https://github.com/tonyzhaozh/act) |
| 2023 | ICLR | [A Control-Centric Benchmark for Video Prediction](https://arxiv.org/abs/2304.13723) |
| 2017 | CoRL | [Self-Supervised Visual Planning with Temporal Skip Connections](https://proceedings.mlr.press/v78/frederik-ebert17a.html) |

</details>

### Evaluation

<details>
<summary><strong>Datasets</strong> · 92 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=datasets)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| 2026 | SIGGRAPH Asia | [Streaming Video Generation with Streaming Force Control](https://arxiv.org/abs/2606.07508) |
| 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| 2026 | arXiv | [Kiwi-Edit: Versatile Video Editing via Instruction and Reference Guidance](https://arxiv.org/abs/2603.02175) |
| 2026 | arXiv | [EditaLive! Unified Character Video Editing for Live Streaming](https://arxiv.org/abs/2608.27123) |
| 2026 | CVPR | [EgoEdit: Dataset, Real-Time Streaming Model, and Benchmark for Egocentric Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/39336) |
| 2026 | arXiv | [MoviEdit: Long-form Multi-Shot Video Editing Made Easy](https://arxiv.org/abs/2611.02737) |
| 2026 | NeurIPS | [Solaris: Building a Multiplayer Video World Model in Minecraft](https://arxiv.org/abs/2602.22208) |
| 2026 | ICML | [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](https://arxiv.org/abs/2602.06949) |
| 2026 | arXiv | [World-VLA-Loop: Closed-Loop Learning of Video World Model and VLA Policy](https://arxiv.org/abs/2602.06508) |
| 2026 | arXiv | [Beyond the Happy Path: Generalizing Robot World Models from Simulated Failures](https://arxiv.org/abs/2611.33925) |
| 2026 | CVPRW | [Action100M: A Large-scale Video Action Dataset](https://arxiv.org/abs/2601.10592) |
| 2026 | CVPR | [SpatialVID: A Large-Scale Video Dataset with Spatial Annotations](https://arxiv.org/abs/2509.09676) |
| 2026 | ICLR | [OmniWorld: A Multi-Domain and Multi-Modal Dataset for 4D World Modeling](https://iclr.cc/virtual/2026/poster/10011787) |
| 2026 | arXiv | [Sekai2: From World Exploration to Interactive World Modeling](https://arxiv.org/abs/2608.09449) |
| 2026 | arXiv | [WorldRover: A Scalable Synthetic Video Data Engine for World Exploration with Rich Annotations](https://arxiv.org/abs/2608.15659) |
| 2026 | ECCV | [WildWorld: A Large-Scale Dataset for Action-Conditioned World Modeling with Explicit State Annotations](https://arxiv.org/abs/2603.23497) |
| 2026 | arXiv | [MultiWorld: Scalable Multi-Agent Multi-View Video World Models](https://arxiv.org/abs/2604.18564) |
| 2026 | ECCV | [OpenVE-3M: A Large-Scale High-Quality Dataset for Instruction-Guided Video Editing](https://arxiv.org/abs/2512.07826) |
| 2026 | CVPR | [Scaling Instruction-Based Video Editing with a High-Quality Synthetic Dataset](https://arxiv.org/abs/2510.15742) |
| 2026 | CVPR | [EffectErase: Joint Video Object Removal and Insertion for High-Quality Effect Erasing](https://cvpr.thecvf.com/virtual/2026/poster/36965) |
| 2026 | ECCV | [Goku: A Million-Scale Universal Dataset and Benchmark for Instruction-Based Video Editing](https://arxiv.org/abs/2606.30599) |
| 2026 | arXiv | [CoinVE-200K: A Large-Scale High-Quality Dataset for Compositional Instruction-Guided Video Editing](https://arxiv.org/abs/2608.17566) |
| 2026 | arXiv | [RefVideo-6M: A Reliable Reference-Based Dataset for Instructional Video Editing](https://arxiv.org/abs/2608.26101) |
| 2026 | arXiv | [AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems](https://arxiv.org/abs/2503.06669) |
| 2026 | arXiv | [RoboCOIN: An Open-Sourced Bimanual Robotic Data Collection for Integrated Manipulation](https://arxiv.org/abs/2511.17441) |
| 2026 | arXiv | [RoboMIND 2.0: A Multimodal, Bimanual Mobile Manipulation Dataset for Generalizable Embodied Intelligence](https://arxiv.org/abs/2512.24653) |
| 2026 | arXiv | [Open-H-Embodiment: A Large-Scale Dataset for Enabling Foundation Models in Medical Robotics](https://arxiv.org/abs/2604.21017) |
| 2026 | ICLR | [EgoDex: Learning Dexterous Manipulation from Large-Scale Egocentric Video](https://arxiv.org/abs/2505.11709) |
| 2026 | CoRL | [EgoScale: Scaling Dexterous Manipulation with Diverse Egocentric Human Data](https://arxiv.org/abs/2602.16710) |
| 2026 | CVPR | [InternData-A1: Pioneering High-Fidelity Synthetic Data for Pre-training Generalist Policy](https://arxiv.org/abs/2511.16651) |
| 2026 | arXiv | [X2Real: an eXtensive simulation benchmark for real-world generalist policies](https://arxiv.org/abs/2609.27449) |
| 2026 | CVPR | [UnicEdit-10M: A Dataset and Benchmark Breaking the Scale-Quality Barrier via Unified Verification for Reasoning-Enriched Edits](https://arxiv.org/abs/2512.02790) |
| 2026 | CVPR | [FFP-300K: Scaling First-Frame Propagation for Generalizable Video Editing](https://arxiv.org/abs/2601.01720) |
| 2026 | ICML | [In-Context Generation with Regional Constraints for Instructional Video Editing](https://icml.cc/virtual/2026/poster/63380) |
| 2026 | NeurIPS D&amp;B | [Sparkle: Realizing Lively Instruction-Guided Video Background Replacement via Decoupled Guidance](https://neurips.cc/virtual/2026/poster/139087) |
| 2026 | ECCV | [VOID: Video Object and Interaction Deletion](https://arxiv.org/abs/2604.02296) |
| 2026 | arXiv | [VEFX-Bench: A Holistic Benchmark for Generic Video Editing and Visual Effects](https://arxiv.org/abs/2604.16272) |
| 2026 | arXiv | [PhysEditWorld: A Large-Scale Dataset Toward Physics-Editable World Models](https://arxiv.org/abs/2606.26694) |
| 2025 | NeurIPS | [Eyes Wide Open: Ego Proactive Video-LLM for Streaming Video](https://neurips.cc/virtual/2025/poster/120140) |
| 2025 | CVPR | [LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale](https://cvpr.thecvf.com/virtual/2025/poster/33157) |
| 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) |
| 2025 | ICLR | [GameGen-X: Interactive Open-world Game Video Generation](https://iclr.cc/virtual/2025/poster/30764) |
| 2025 | NeurIPS | [Force Prompting: Video Generation Models Can Learn And Generalize Physics-based Control Signals](https://arxiv.org/abs/2505.19386) |
| 2025 | CVPR | [INFP: Audio-Driven Interactive Head Generation in Dyadic Conversations](https://cvpr.thecvf.com/virtual/2025/poster/33977) |
| 2025 | ICLR | [Diffusion Models Are Real-Time Game Engines](https://iclr.cc/virtual/2025/poster/29770) |
| 2025 | ICLR | [OpenVid-1M: A Large-Scale High-Quality Dataset for Text-to-video Generation](https://iclr.cc/virtual/2025/poster/28653) |
| 2025 | CVPR | [Koala-36M: A Large-scale Video Dataset Improving Consistency between Fine-grained Conditions and Video Content](https://cvpr.thecvf.com/virtual/2025/poster/33496) |
| 2025 | NeurIPS D&amp;B | [VideoUFO: A Million-Scale User-Focused Dataset for Text-to-Video Generation](https://neurips.cc/virtual/2025/poster/121391) |
| 2025 | NeurIPS | [Sekai: A Video Dataset towards World Exploration](https://arxiv.org/abs/2506.15675) |
| 2025 | arXiv | [VIVID-10M: A Dataset and Baseline for Versatile and Interactive Video Local Editing](https://arxiv.org/abs/2411.15260) |
| 2025 | NeurIPS | [Señorita-2M: A High-Quality Instruction-Based Dataset for General Video Editing by Video Specialists](https://neurips.cc/virtual/2025/poster/121657) |
| 2025 | RSS | [RoboMIND: Benchmark on Multi-embodiment Intelligence Normative Data for Robot Manipulation](https://arxiv.org/abs/2412.13877) |
| 2025 | TPAMI | [Ego4D: Around the World in 3,600 Hours of Egocentric Video](https://doi.org/10.1109/tpami.2024.3381075) · [Code](https://github.com/facebookresearch/Ego4d) |
| 2025 | arXiv | [GigaWorld-0: World Models as Data Engine to Empower Embodied AI](https://arxiv.org/abs/2511.19861) |
| 2025 | ICCV | [InsViE-1M: Effective Instruction-based Video Editing with Elaborate Dataset Construction](https://iccv.thecvf.com/virtual/2025/poster/134) |
| 2025 | IJCV | [Ego-Exo4D: Understanding Skilled Human Activity from First- and Third-Person Perspectives](https://doi.org/10.1007/s11263-025-02557-6) |
| 2024 | CVPR | [VideoLLM-online: Online Video Large Language Model for Streaming Video](https://cvpr.thecvf.com/virtual/2024/poster/29835) |
| 2024 | arXiv | [Moshi: a speech-text foundation model for real-time dialogue](https://arxiv.org/abs/2410.00037) · [Code](https://github.com/kyutai-labs/moshi) |
| 2024 | NeurIPS | [Diffusion for World Modeling: Visual Details Matter in Atari](https://neurips.cc/virtual/2024/poster/95428) |
| 2024 | ICLR | [InternVid: A Large-scale Video-Text Dataset for Multimodal Understanding and Generation](https://iclr.cc/virtual/2024/poster/18829) |
| 2024 | CVPR | [Panda-70M: Captioning 70M Videos with Multiple Cross-Modality Teachers](https://cvpr.thecvf.com/virtual/2024/poster/29577) |
| 2024 | NeurIPS D&amp;B | [VidProM: A Million-scale Real Prompt-Gallery Dataset for Text-to-Video Diffusion Models](https://neurips.cc/virtual/2024/poster/97505) |
| 2024 | NeurIPS D&amp;B | [LVD-2M: A Long-take Video Dataset with Temporally Dense Captions](https://neurips.cc/virtual/2024/poster/97774) |
| 2024 | NeurIPS D&amp;B | [MiraData: A Large-Scale Video Dataset with Long Durations and Structured Captions](https://neurips.cc/virtual/2024/poster/97866) |
| 2024 | CVPR | [DL3DV-10K: A Large-Scale Scene Dataset for Deep Learning-based 3D Vision](https://cvpr.thecvf.com/virtual/2024/poster/30026) |
| 2024 | CVPR | [Generalized Predictive Model for Autonomous Driving](https://cvpr.thecvf.com/virtual/2024/poster/30221) |
| 2024 | ICLR | [Consistent Video-to-Video Transfer Using Synthetic Dataset](https://arxiv.org/abs/2311.00213) |
| 2024 | ICRA | [RH20T: A Comprehensive Robotic Dataset for Learning Diverse Skills in One-Shot](https://doi.org/10.1109/ICRA57147.2024.10611615) |
| 2024 | ICRA | [Open X-Embodiment: Robotic Learning Datasets and RT-X Models](https://doi.org/10.1109/icra57147.2024.10611477) · [Code](https://github.com/google-deepmind/open_x_embodiment) |
| 2024 | RSS | [DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset](https://doi.org/10.15607/RSS.2024.XX.120) |
| 2024 | RSS | [Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots](https://doi.org/10.15607/RSS.2024.XX.045) |
| 2023 | ICCV | [ScanNet++: A High-Fidelity Dataset of 3D Indoor Scenes](https://doi.org/10.1109/ICCV51070.2023.00008) |
| 2023 | CVPR | [CelebV-Text: A Large-Scale Facial Text-Video Dataset](https://cvpr.thecvf.com/virtual/2023/poster/22754) |
| 2023 | RSS | [RT-1: Robotics Transformer for Real-World Control at Scale](https://doi.org/10.15607/RSS.2023.XIX.025) |
| 2023 | CoRL | [BridgeData V2: A Dataset for Robot Learning at Scale](https://proceedings.mlr.press/v229/walke23a.html) |
| 2022 | NeurIPS | [Video PreTraining (VPT): Learning to Act by Watching Unlabeled Online Videos](https://neurips.cc/virtual/2022/poster/54699) |
| 2022 | ECCV | [CelebV-HQ: A Large-Scale Video Facial Attributes Dataset](https://doi.org/10.1007/978-3-031-20071-7_38) |
| 2022 | ECCV | [Responsive Listening Head Generation: A Benchmark Dataset and Baseline](https://doi.org/10.1007/978-3-031-19839-7_8) |
| 2022 | IJCV | [Rescaling Egocentric Vision: Collection, Pipeline and Challenges for EPIC-KITCHENS-100](https://doi.org/10.1007/s11263-021-01531-2) |
| 2022 | NeurIPS D&amp;B | [MineDojo: Building Open-Ended Embodied Agents with Internet-Scale Knowledge](https://neurips.cc/virtual/2022/poster/55737) · [Code](https://github.com/MineDojo/MineDojo) |
| 2021 | CVPR | [Flow-Guided One-Shot Talking Face Generation With a High-Resolution Audio-Visual Dataset](https://doi.org/10.1109/CVPR46437.2021.00366) |
| 2021 | ICCV | [Frozen in Time: A Joint Video and Image Encoder for End-to-End Retrieval](https://doi.org/10.1109/ICCV48922.2021.00175) |
| 2020 | CVPR | [nuScenes: A Multimodal Dataset for Autonomous Driving](https://doi.org/10.1109/CVPR42600.2020.01164) |
| 2020 | CVPR | [Scalability in Perception for Autonomous Driving: Waymo Open Dataset](https://doi.org/10.1109/CVPR42600.2020.00252) |
| 2020 | ECCV | [MEAD: A Large-Scale Audio-Visual Dataset for Emotional Talking-Face Generation](https://doi.org/10.1007/978-3-030-58589-1_42) |
| 2019 | IJCAI | [MineRL: A Large-Scale Dataset of Minecraft Demonstrations](https://doi.org/10.24963/ijcai.2019/339) |
| 2019 | CoRL | [RoboNet: Large-Scale Multi-Robot Learning](https://proceedings.mlr.press/v100/dasari20a.html) |
| 2018 | TOG | [Stereo magnification: learning view synthesis using multiplane images](https://doi.org/10.1145/3197517.3201323) |
| 2018 | Interspeech | [VoxCeleb2: Deep Speaker Recognition](https://doi.org/10.21437/Interspeech.2018-1929) |
| 2017 | ICCV | [The “Something Something” Video Database for Learning and Evaluating Visual Common Sense](https://doi.org/10.1109/ICCV.2017.622) |

</details>

<details>
<summary><strong>Video &amp; world models</strong> · 32 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=video-eval)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) |
| 2026 | arXiv | [Precise Editing and Flexible Referencing for Interactable Worlds](https://arxiv.org/abs/2609.34470) |
| 2026 | arXiv | [WorldRoamBench: An Open-World Benchmark for Long-Horizon Stability of Interactive World Models](https://arxiv.org/abs/2606.31672) |
| 2026 | arXiv | [WorldProbe: When Video World Models Fall Apart under Long-Horizon Spatial Exploration](https://arxiv.org/abs/2610.39721) |
| 2026 | arXiv | [PlayWorld: Benchmarking World Models with Agent Players over Long-Horizon Objectives](https://arxiv.org/abs/2608.13552) · [Code](https://github.com/hku-sail/PlayWorld) |
| 2026 | AAAI | [VisionReward: Fine-Grained Multi-Dimensional Human Preference Learning for Image and Video Generation](https://arxiv.org/abs/2412.21059) |
| 2026 | WACV | [Do generative video models understand physical principles?](https://doi.org/10.1109/WACV61042.2026.00099) |
| 2026 | ICLR | [VideoPhy-2: A Challenging Action-Centric Physical Commonsense Evaluation in Video Generation](https://arxiv.org/abs/2503.06800) |
| 2026 | arXiv | [WorldBench: Benchmarking Physical Understanding of World Models by Isolating Physics Concepts](https://arxiv.org/abs/2601.21282) |
| 2026 | CVPR | [PAI-Bench: A Comprehensive Benchmark For Physical AI](https://cvpr.thecvf.com/virtual/2026/poster/38430) |
| 2026 | arXiv | [PVBench: Quantifying Physical Plausibility in Video Generation with Object-Level Physical Measurements](https://arxiv.org/abs/2610.26711) |
| 2026 | TPAMI | [VBench++: Comprehensive and Versatile Benchmark Suite for Video Generative Models](https://arxiv.org/abs/2411.13503) · [Code](https://github.com/Vchitect/VBench) |
| 2026 | ICLR | [DrivingGen: A Comprehensive Benchmark for Generative Video World Models in Autonomous Driving](https://arxiv.org/abs/2601.01528) |
| 2026 | arXiv | [MIND: Benchmarking Memory Consistency and Action Control in World Models](https://arxiv.org/abs/2602.08025) · [Code](https://github.com/CSU-JPG/MIND) |
| 2026 | arXiv | [WorldMark: A Unified Benchmark Suite for Interactive Video World Models](https://arxiv.org/abs/2604.21686) |
| 2026 | ICML | [iWorld-Bench: A Benchmark for Interactive World Models with a Unified Action Generation Framework](https://icml.cc/virtual/2026/poster/63894) |
| 2026 | arXiv | [WBench: A Comprehensive Multi-turn Benchmark for Interactive Video World Model Evaluation](https://arxiv.org/abs/2605.25874) · [Code](https://github.com/meituan-longcat/WBench) |
| 2026 | ICLR Workshop | [Consistent Video World Model with Geometry-Aware Rotary Position Embedding](https://arxiv.org/abs/2602.07854) |
| 2026 | arXiv | [MBench: A Comprehensive Benchmark on Memory Capability for Video World Models](https://arxiv.org/abs/2606.00793) |
| 2026 | ECCV | [Out of Sight, Out of Mind? Evaluating State Evolution in Video World Models](https://arxiv.org/abs/2603.13215) |
| 2026 | arXiv | [WorldMemBench: A Comprehensive Benchmark for Memory of Video World Models](https://arxiv.org/abs/2610.19063) |
| 2026 | arXiv | [WanderBench: Can World Models Explore Dynamic Worlds from Video?](https://arxiv.org/abs/2611.12557) |
| 2026 | arXiv | [Omni-WorldBench: Towards a Comprehensive Interaction-Centric Evaluation for World Models](https://arxiv.org/abs/2603.22212) |
| 2026 | arXiv | [WorldExam: Benchmarking World Models from Apparent Appearance to Inherent Reactivity](https://arxiv.org/abs/2608.02603) |
| 2026 | arXiv | [StreamAV-Bench: A Comprehensive Benchmark for Streaming Audio-Video Generation](https://arxiv.org/abs/2608.26336) |
| 2025 | arXiv | [VBench-2.0: Advancing Video Generation Benchmark Suite for Intrinsic Faithfulness](https://arxiv.org/abs/2503.21755) |
| 2025 | arXiv | [Movie Gen: A Cast of Media Foundation Models](https://arxiv.org/abs/2410.13720) |
| 2025 | ICCV | [WorldScore: A Unified Evaluation Benchmark for World Generation](https://iccv.thecvf.com/virtual/2025/poster/169) · [Code](https://github.com/haoyi-duan/WorldScore) |
| 2025 | CVPR | [T2V-CompBench: A Comprehensive Benchmark for Compositional Text-to-video Generation](https://cvpr.thecvf.com/virtual/2025/poster/34118) |
| 2024 | CVPR | [VBench: Comprehensive Benchmark Suite for Video Generative Models](https://cvpr.thecvf.com/virtual/2024/poster/30230) · [Code](https://github.com/Vchitect/VBench) |
| 2024 | CVPR | [EvalCrafter: Benchmarking and Evaluating Large Video Generation Models](https://cvpr.thecvf.com/virtual/2024/poster/29818) |
| 2019 | arXiv | [Towards Accurate Generative Models of Video: A New Metric &amp; Challenges](https://arxiv.org/abs/1812.01717) |

</details>

<details>
<summary><strong>Editing benchmarks</strong> · 26 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=edit-eval)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) |
| 2026 | arXiv | [JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion](https://arxiv.org/abs/2608.03974) |
| 2026 | ICLR | [EditVerse: Unifying Image and Video Editing and Generation with In-Context Learning](https://arxiv.org/abs/2509.20360) |
| 2026 | arXiv | [Kiwi-Edit: Versatile Video Editing via Instruction and Reference Guidance](https://arxiv.org/abs/2603.02175) |
| 2026 | arXiv | [EditStream: A Unified Autoregressive Framework for Interactive Video Generation and Editing](https://arxiv.org/abs/2608.21424) |
| 2026 | arXiv | [EditaLive! Unified Character Video Editing for Live Streaming](https://arxiv.org/abs/2608.27123) |
| 2026 | NeurIPS | [AR-Edit: Training-Free Autoregressive Video Editing without Inversion](https://arxiv.org/abs/2611.09795) |
| 2026 | ECCV | [LiveEdit: Towards Real-Time Diffusion-Based Streaming Video Editing](https://eccv.ecva.net/virtual/2026/poster/4792) |
| 2026 | CVPR | [EgoEdit: Dataset, Real-Time Streaming Model, and Benchmark for Egocentric Video Editing](https://cvpr.thecvf.com/virtual/2026/poster/39336) |
| 2026 | arXiv | [Beyond Rigid: Benchmarking Non-Rigid Video Editing](https://arxiv.org/abs/2601.18340) |
| 2026 | arXiv | [MoviEdit: Long-form Multi-Shot Video Editing Made Easy](https://arxiv.org/abs/2611.02737) |
| 2026 | arXiv | [Precise Editing and Flexible Referencing for Interactable Worlds](https://arxiv.org/abs/2609.34470) |
| 2026 | ECCV | [OpenVE-3M: A Large-Scale High-Quality Dataset for Instruction-Guided Video Editing](https://arxiv.org/abs/2512.07826) |
| 2026 | ECCV | [Goku: A Million-Scale Universal Dataset and Benchmark for Instruction-Based Video Editing](https://arxiv.org/abs/2606.30599) |
| 2026 | arXiv | [CoinVE-200K: A Large-Scale High-Quality Dataset for Compositional Instruction-Guided Video Editing](https://arxiv.org/abs/2608.17566) |
| 2026 | NeurIPS D&amp;B | [Sparkle: Realizing Lively Instruction-Guided Video Background Replacement via Decoupled Guidance](https://neurips.cc/virtual/2026/poster/139087) |
| 2026 | arXiv | [VEFX-Bench: A Holistic Benchmark for Generic Video Editing and Visual Effects](https://arxiv.org/abs/2604.16272) |
| 2026 | arXiv | [OmniEdit-Bench: A Comprehensive Benchmark for Instruction-based Video Editing](https://arxiv.org/abs/2608.05049) |
| 2026 | ICLR | [IVEBench: Modern Benchmark Suite for Instruction-Guided Video Editing Assessment](https://arxiv.org/abs/2510.11647) |
| 2025 | ICCV | [FiVE-Bench: A Fine-grained Video Editing Benchmark for Evaluating Emerging Diffusion and Rectified Flow Models](https://iccv.thecvf.com/virtual/2025/poster/601) |
| 2025 | SIGGRAPH | [VideoPainter: Any-length Video Inpainting and Editing with Plug-and-Play Context Control](https://doi.org/10.1145/3721238.3730673) |
| 2025 | AAAI | [EditBoard: Towards a Comprehensive Evaluation Benchmark for Text-Based Video Editing Models](https://doi.org/10.1609/aaai.v39i15.33754) |
| 2025 | AAAI | [VE-Bench: Subjective-Aligned Benchmark Suite for Text-Driven Video Editing Quality Assessment](https://doi.org/10.1609/aaai.v39i7.32763) |
| 2024 | ECCV | [Video Editing via Factorized Diffusion Distillation](https://eccv.ecva.net/virtual/2024/poster/1251) |
| 2023 | arXiv | [CVPR 2023 Text Guided Video Editing Competition](https://arxiv.org/abs/2310.16003) |
| 2017 | CVPRW | [The 2017 DAVIS Challenge on Video Object Segmentation](https://arxiv.org/abs/1704.00675) |

</details>

<details>
<summary><strong>Dialogue &amp; avatars</strong> · 18 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=av-eval)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [FastBench: Can Streaming VLMs Perceive High-Dynamic Real-World Streams?](https://arxiv.org/abs/2610.12427) · [Code](https://github.com/Ashone3/FastBench) |
| 2026 | arXiv | [VideoFDB: Evaluating Full-Duplex Vision-Speech Capabilities in Conversational Agents](https://arxiv.org/abs/2605.30256) |
| 2026 | CVPR | [Avatar Forcing: Real-Time Interactive Head Avatar Generation for Natural Conversation](https://arxiv.org/abs/2601.00664) |
| 2026 | ECCV | [Live Avatar: Streaming Real-time Audio-Driven Avatar Generation with Infinite Length](https://eccv.ecva.net/virtual/2026/poster/4171) |
| 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| 2026 | arXiv | [DyStream: Streaming Dyadic Talking Heads Generation via Flow Matching-based Autoregressive Model](https://arxiv.org/abs/2512.24408) |
| 2026 | ICASSP | [StreamingBench: Assessing the Gap for MLLMs to Achieve Streaming Video Understanding](https://arxiv.org/abs/2411.03628) |
| 2026 | arXiv | [InteractionBench: A Real-Time Interaction Benchmark for Streaming Video Systems](https://arxiv.org/abs/2610.05775) |
| 2026 | ICASSP | [Full-Duplex-Bench v1.5: Evaluating Overlap Handling for Full-Duplex Speech Models](https://arxiv.org/abs/2507.23159) |
| 2026 | ICML | [τ-Voice: Benchmarking Full-Duplex Voice Agents on Real-World Domains](https://icml.cc/virtual/2026/poster/66590) |
| 2025 | CVPR | [LiveCC: Learning Video LLM with Streaming Speech Transcription at Scale](https://cvpr.thecvf.com/virtual/2025/poster/33157) |
| 2025 | arXiv | [ProactiveVideoQA: A Comprehensive Benchmark Evaluating Proactive Interactions in Video Large Language Models](https://arxiv.org/abs/2507.09313) |
| 2025 | CVPR | [EchoMimicV2: Towards Striking, Simplified, and Semi-Body Human Animation](https://cvpr.thecvf.com/virtual/2025/poster/34099) |
| 2025 | CVPR | [INFP: Audio-Driven Interactive Head Generation in Dyadic Conversations](https://cvpr.thecvf.com/virtual/2025/poster/33977) |
| 2025 | CVPR | [OVO-Bench: How Far is Your Video-LLMs from Real-World Online Video Understanding?](https://cvpr.thecvf.com/virtual/2025/poster/33492) · [Code](https://github.com/JoeLeelyf/OVO-Bench) |
| 2022 | ECCV | [Responsive Listening Head Generation: A Benchmark Dataset and Baseline](https://doi.org/10.1007/978-3-031-19839-7_8) |
| 2021 | CVPR | [Flow-Guided One-Shot Talking Face Generation With a High-Resolution Audio-Visual Dataset](https://doi.org/10.1109/CVPR46437.2021.00366) |
| 2020 | ACM MM | [A Lip Sync Expert Is All You Need for Speech to Lip Generation In the Wild](https://doi.org/10.1145/3394171.3413532) |

</details>

<details>
<summary><strong>Embodied evaluation</strong> · 41 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=robot-eval)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | CoRL | [World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) |
| 2026 | arXiv | [Streaming-WAM: Action-Conditioned World-Action Model for Asynchronous Robot Manipulation](https://arxiv.org/abs/2609.28927) |
| 2026 | arXiv | [RealtimeWAM: One-Step Asynchronous World Action Models](https://arxiv.org/abs/2610.06617) |
| 2026 | NeurIPS | [Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) |
| 2026 | ICML | [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](https://arxiv.org/abs/2602.06949) |
| 2026 | arXiv | [World-VLA-Loop: Closed-Loop Learning of Video World Model and VLA Policy](https://arxiv.org/abs/2602.06508) |
| 2026 | arXiv | [WorldTruth: Benchmarking Failure Fidelity in Robotic World Models](https://arxiv.org/abs/2612.11851) |
| 2026 | arXiv | [X2Real: an eXtensive simulation benchmark for real-world generalist policies](https://arxiv.org/abs/2609.27449) |
| 2026 | ICML | [RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation](https://arxiv.org/abs/2506.18088) · [Code](https://github.com/RoboTwin-Platform/RoboTwin) |
| 2026 | ICLR | [RoboCasa365: A Large-Scale Simulation Framework for Training and Benchmarking Generalist Robots](https://iclr.cc/virtual/2026/poster/10006981) |
| 2026 | RSS | [LIBERO-X: Robustness Litmus for Vision-Language-Action Models](https://arxiv.org/abs/2602.06556) |
| 2026 | RA-L | [Colosseum V2: Benchmarking Generalization for Vision-Language-Action Models](https://arxiv.org/abs/2605.27759) |
| 2026 | ICML | [RoboMME: Benchmarking and Understanding Memory for Robotic Generalist Policies](https://arxiv.org/abs/2603.04639) |
| 2026 | arXiv | [CLAW: Learning Continuous Latent Action World Models via Adversarial Latent Regularization](https://arxiv.org/abs/2606.04130) |
| 2026 | ICLR | [World-In-World: World Models in a Closed-Loop World](https://iclr.cc/virtual/2026/poster/10006574) |
| 2026 | arXiv | [Wow, wo, val! A Comprehensive Embodied World Model Evaluation Turing Test](https://arxiv.org/abs/2601.04137) |
| 2026 | CVPRW | [RoboWM-Bench: A Benchmark for Evaluating World Models in Robotic Manipulation](https://arxiv.org/abs/2604.19092) |
| 2026 | RSS | [PolaRiS: Scalable Real-to-Sim Evaluations for Generalist Robot Policies](https://arxiv.org/abs/2512.16881) |
| 2026 | arXiv | [RoboDojo: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of Generalist Robot Manipulation Policies](https://arxiv.org/abs/2607.04434) |
| 2026 | ICLR | [WorldGym: World Model as An Environment for Policy Evaluation](https://arxiv.org/abs/2506.00613) |
| 2026 | AI Open | [WorldArena: A unified benchmark for evaluating perception and functional utility of embodied world models](https://arxiv.org/abs/2602.08971) |
| 2026 | arXiv | [WorldArena 2.0: Extending Embodied World Model Benchmarking on Modality, Functionality and Platform](https://arxiv.org/abs/2605.17912) |
| 2026 | ICLR | [Ctrl-World: A Controllable Generative World Model for Robot Manipulation](https://iclr.cc/virtual/2026/poster/10011332) |
| 2026 | arXiv | [SC3-Eval: Evaluating Robot Foundation Models via Self-Consistent Video Generation](https://arxiv.org/abs/2606.18610) |
| 2026 | arXiv | [ManipArena: Comprehensive Real-world Evaluation of Reasoning-Oriented Generalist Robot Manipulation](https://arxiv.org/abs/2603.28545) |
| 2025 | arXiv | [WorldEval: World Model as Real-World Robot Policies Evaluator](https://arxiv.org/abs/2505.19017) |
| 2025 | CoRL | [RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies](https://proceedings.mlr.press/v305/atreya25a.html) |
| 2025 | CoRL | [AutoEval: Autonomous Evaluation of Generalist Robot Manipulation Policies in the Real World](https://proceedings.mlr.press/v305/zhou25a.html) |
| 2025 | arXiv | [ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI](https://arxiv.org/abs/2410.00425) |
| 2025 | ICLR | [OGBench: Benchmarking Offline Goal-Conditioned RL](https://arxiv.org/abs/2410.20092) · [Code](https://github.com/seohongpark/ogbench) |
| 2025 | ICML | [WorldSimBench: Towards Video Generation Models as World Simulators](https://arxiv.org/abs/2410.18072) |
| 2025 | BMVC | [EWMBench: Evaluating Scene, Motion, and Semantic Quality in Embodied World Models](https://bmvc2025.bmva.org/proceedings/736/) |
| 2024 | CoRL | [Evaluating Real-World Robot Manipulation Policies in Simulation](https://proceedings.mlr.press/v270/li25c.html) |
| 2024 | NeurIPS | [iVideoGPT: Interactive VideoGPTs are Scalable World Models](https://arxiv.org/abs/2405.15223) |
| 2023 | ICLR | [A Control-Centric Benchmark for Video Prediction](https://arxiv.org/abs/2304.13723) |
| 2023 | NeurIPS | [LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning](https://neurips.cc/virtual/2023/poster/73415) · [Code](https://github.com/Lifelong-Robot-Learning/LIBERO) |
| 2022 | RA-L | [CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks](https://doi.org/10.1109/LRA.2022.3180108) · [Code](https://github.com/mees/calvin) |
| 2022 | CoRL | [BEHAVIOR-1K: A Benchmark for Embodied AI with 1,000 Everyday Activities and Realistic Simulation](https://proceedings.mlr.press/v205/li23a.html) |
| 2021 | CoRL | [What Matters in Learning from Offline Human Demonstrations for Robot Manipulation](https://proceedings.mlr.press/v164/mandlekar22a.html) |
| 2020 | RA-L | [RLBench: The Robot Learning Benchmark &amp; Learning Environment](https://doi.org/10.1109/LRA.2020.2974707) · [Code](https://github.com/stepjam/RLBench) |
| 2019 | CoRL | [Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement Learning](https://proceedings.mlr.press/v100/yu20a.html) · [Code](https://github.com/Farama-Foundation/Metaworld) |

</details>

### Future Directions

<details>
<summary><strong>Native full duplex</strong> · 9 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=duplex)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | Boson AI | [Higgs Realtime Duplex: Face to Face, Working in the Background](https://www.boson.ai/blog/higgs-realtime-duplex) |
| 2026 | arXiv | [FastBench: Can Streaming VLMs Perceive High-Dynamic Real-World Streams?](https://arxiv.org/abs/2610.12427) · [Code](https://github.com/Ashone3/FastBench) |
| 2026 | arXiv | [Wan-Streamer v0.1: End-to-end Real-time Interactive Foundation Models](https://arxiv.org/abs/2606.25041) |
| 2026 | arXiv | [AVTR-1: Open Stack for Real-Time Interactive Avatars](https://arxiv.org/abs/2609.22913) |
| 2026 | arXiv | [VideoFDB: Evaluating Full-Duplex Vision-Speech Capabilities in Conversational Agents](https://arxiv.org/abs/2605.30256) |
| 2026 | CVPR | [StreamAvatar: Streaming Diffusion Models for Real-Time Interactive Human Avatars](https://arxiv.org/abs/2512.22065) |
| 2026 | Preprints | [Native Real-Time Interactive Omni Intelligence: A Unified Framework](https://doi.org/10.20944/preprints202610.1649.v1) |
| 2025 | NeurIPS | [Eyes Wide Open: Ego Proactive Video-LLM for Streaming Video](https://neurips.cc/virtual/2025/poster/120140) |
| 2025 | CVPR | [Dispider: Enabling Video LLMs with Active Real-Time Interaction via Disentangled Perception, Decision, and Reaction](https://cvpr.thecvf.com/virtual/2025/poster/32582) |

</details>

<details>
<summary><strong>Editable memory</strong> · 14 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=editable)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | ICLR | [LongLive: Real-time Interactive Long Video Generation](https://iclr.cc/virtual/2026/poster/10007501) · [Code](https://github.com/NVlabs/LongLive) |
| 2026 | ICML | [WorldPlay: Towards Long-Term Geometric Consistency for Real-Time Interactive World Modeling](https://arxiv.org/abs/2512.14614) · [Code](https://github.com/Tencent-Hunyuan/HY-WorldPlay) |
| 2026 | arXiv | [StreamEval: Evaluating Interactive Streaming Video Generation Models](https://arxiv.org/abs/2610.28402) |
| 2026 | arXiv | [Self Gradient Forcing: Native Long Video Extrapolation](https://arxiv.org/abs/2607.20368) |
| 2026 | arXiv | [Connected Self Forcing: Beyond Local Learning in Video Autoregression](https://arxiv.org/abs/2610.12156) |
| 2026 | ICML | [Beyond Pixel Histories: World Models with Persistent 3D State](https://arxiv.org/abs/2603.03482) |
| 2026 | arXiv | [StateCraft: Augmenting Video World Models with Abstract-State Reasoning](https://arxiv.org/abs/2610.19795) |
| 2026 | CVPR | [Infinity-RoPE: Action-Controllable Infinite Video Generation Emerges From Autoregressive Self-Rollout](https://arxiv.org/abs/2511.20649) |
| 2026 | arXiv | [L3G-World: Real-Time Infinite World Generation with Latent 3D Gaussian Memory](https://arxiv.org/abs/2610.40614) |
| 2026 | NeurIPS | [Learning-to-Memorize: Dynamic Context Management for Long-Horizon Autoregressive Video Generation](https://arxiv.org/abs/2611.01858) |
| 2026 | ECCV | [Out of Sight, Out of Mind? Evaluating State Evolution in Video World Models](https://arxiv.org/abs/2603.13215) |
| 2025 | NeurIPS | [WorldMem: Long-term Consistent World Simulation with Memory](https://arxiv.org/abs/2504.12369) · [Code](https://github.com/xizaoqu/WorldMem) |
| 2025 | arXiv | [RELIC: Interactive Video World Model with Long-Horizon Memory](https://arxiv.org/abs/2512.04040) |
| 2025 | NeurIPS | [Video World Models with Long-term Spatial Memory](https://arxiv.org/abs/2506.05284) |

</details>

<details>
<summary><strong>Edge deployment</strong> · 13 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=edge)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | MLSys | [StreamDiffusionV2: A Streaming System for Dynamic and Interactive Video Generation](https://arxiv.org/abs/2511.07399) |
| 2026 | arXiv | [Causal Forcing++: Scalable Few-Step Autoregressive Diffusion Distillation for Real-Time Interactive Video Generation](https://arxiv.org/abs/2605.15141) |
| 2026 | arXiv | [TempoKV: Predictive KV Cache Quantization for Autoregressive Video Generation](https://arxiv.org/abs/2610.15324) |
| 2026 | ICLR | [SANA-Video: Efficient Video Generation with Block Linear Diffusion Transformer](https://arxiv.org/abs/2509.24695) |
| 2026 | ICLR | [QVGen: Pushing the Limit of Quantized Video Generative Models](https://iclr.cc/virtual/2026/poster/10008984) |
| 2026 | arXiv | [vLLM-Omni: Fully Disaggregated Serving for Any-to-Any Multimodal Models](https://arxiv.org/abs/2602.02204) |
| 2026 | arXiv | [FastFrames: Video Generation at Interactive Latency](https://arxiv.org/abs/2611.23226) |
| 2026 | arXiv | [Back to Pixels: Lifting Latent Video Diffusion into Pixel Space](https://arxiv.org/abs/2611.17336) |
| 2026 | ICLR | [SLA: Beyond Sparsity in Diffusion Transformers via Fine-Tunable Sparse–Linear Attention](https://iclr.cc/virtual/2026/poster/10008340) |
| 2026 | arXiv | [ShowNow: Fine-Grained Speculative Streaming for Responsive World Models](https://arxiv.org/abs/2611.34693) |
| 2026 | arXiv | [Swerve, Don't Wait: In-Flight Action Response for Interactive World Models](https://arxiv.org/abs/2611.40351) |
| 2025 | ICLR | [ElasticTok: Adaptive Tokenization for Image and Video](https://arxiv.org/abs/2410.08368) |
| 2025 | NeurIPS | [Autoregressive Adversarial Post-Training for Real-Time Interactive Video Generation](https://arxiv.org/abs/2506.09350) |

</details>

<details>
<summary><strong>Physical grounding</strong> · 9 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=grounding)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [Beyond Rigid: Benchmarking Non-Rigid Video Editing](https://arxiv.org/abs/2601.18340) |
| 2026 | arXiv | [Programmable World Model](https://arxiv.org/abs/2609.10540) |
| 2026 | arXiv | [Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds](https://arxiv.org/abs/2610.27999) |
| 2026 | NeurIPS | [Solaris: Building a Multiplayer Video World Model in Minecraft](https://arxiv.org/abs/2602.22208) |
| 2026 | arXiv | [MultiGen: Level-Design for Editable Multiplayer Worlds in Diffusion Game Engines](https://arxiv.org/abs/2603.06679) |
| 2026 | RSS | [Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) |
| 2026 | CVPR | [EffectErase: Joint Video Object Removal and Insertion for High-Quality Effect Erasing](https://cvpr.thecvf.com/virtual/2026/poster/36965) |
| 2026 | arXiv | [AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems](https://arxiv.org/abs/2503.06669) |
| 2026 | WACV | [Do generative video models understand physical principles?](https://doi.org/10.1109/WACV61042.2026.00099) |

</details>

<details>
<summary><strong>Multi-turn feedback</strong> · 3 references</summary>

[Filter this topic on the project page](https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/#papers?topic=feedback)

| Year | Venue | Paper and resources |
| --- | --- | --- |
| 2026 | arXiv | [VideoBanana: Agentic Multi-Turn Conversational Video Editing](https://arxiv.org/abs/2611.35928) |
| 2026 | arXiv | [StateStream: Agentic World-State Reasoning and Control for Interactive Long Video Generation](https://arxiv.org/abs/2611.40451) |
| 2024 | RSS | [Yell At Your Robot: Improving On-the-Fly from Language Corrections](https://arxiv.org/abs/2403.12910) |

</details>

## Citation

```bibtex
@unpublished{jia2026perceive,
  title = {Perceive, Remember, Respond: Towards Interactive Streaming Video Generation},
  author = {Haoran Jia and
            Qingyu Shi and
            Ziye Li and
            Haiyi Qiu and
            Jinrong Zhang and
            Yueyi Sun and
            Fang Li and
            Kai Zou and
            Jinbin Bai and
            Xiangpeng Yang and
            Xingyuan Bu and
            Hualiang Wang and
            Kai Wang and
            Henghui Ding and
            Jason Li and
            Jianlong Wu and
            Yunhai Tong and
            Shuicheng Yan},
  year = {2026},
  note = {Survey manuscript},
  url = {https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/}
}
```

## Contributing

Please [open an issue](https://github.com/fazen1ko/Awesome-Interactive-Streaming-Video-Generation/issues/new) with the paper title, public link, topic and optional implementation. Pull requests are welcome. Edit [library.js](library.js) and run `node scripts/generate.mjs` to check the data and refresh the README, figure and page. To preview, open [index.html](index.html) locally.

## Acknowledgments

The organization of this collection and its survey diagram draws inspiration from [Awesome Open Vocabulary](https://github.com/jianzongwu/Awesome-Open-Vocabulary) and [Awesome Segmentation With Transformer](https://github.com/lxtGH/Awesome-Segmentation-With-Transformer).
