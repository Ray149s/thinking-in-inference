// ============================================================
// SKILL TREE DATA — 70 nodes across 8 areas + 6 capstones
// Target: Staff-level LLM Inference Systems & Performance Engineer
// ============================================================
//
// Resource confidence:
//   verified  = search-confirmed current as of build date (May 2026)
//   canonical = well-established reference, not freshly re-verified
//   author    = my recommendation based on training-data knowledge
//
// Node confidence:
//   green  = load-bearing for the target role
//   yellow = important, judgment call on depth
//   blue   = stretch / specialist depth, high-leverage if pursued

export const AREAS = [
  { id: 'S', name: 'Systems Fundamentals', short: 'Systems', color: '#06b6d4', hue: 190 },
  { id: 'G', name: 'GPU Programming & Acceleration', short: 'GPU', color: '#10b981', hue: 158 },
  { id: 'T', name: 'Transformer Internals', short: 'Transformers', color: '#a855f7', hue: 270 },
  { id: 'M', name: 'Memory & Quantization', short: 'Memory', color: '#ec4899', hue: 330 },
  { id: 'I', name: 'Inference Serving Systems', short: 'Serving', color: '#f59e0b', hue: 38 },
  { id: 'D', name: 'Distributed Inference', short: 'Distributed', color: '#ef4444', hue: 0 },
  { id: 'P', name: 'Profiling & Performance', short: 'Profiling', color: '#3b82f6', hue: 217 },
  { id: 'O', name: 'Production Operations', short: 'Ops', color: '#84cc16', hue: 84 },
  { id: 'X', name: 'Signature Capstones', short: 'Capstones', color: '#fbbf24', hue: 45 },
];

export const PHASES = [
  { id: 'P1', name: 'Phase 1 — Foundations', weeks: 'Weeks 1-6' },
  { id: 'P2', name: 'Phase 2 — Signature Artifact', weeks: 'Months 2-4' },
  { id: 'P3', name: 'Phase 3 — Packaging', weeks: 'Months 3-6' },
  { id: 'P4', name: 'Phase 4 — Role Placement', weeks: 'Months 4-9' },
  { id: 'P5', name: 'Phase 5 — Staff Trajectory', weeks: 'Months 9-18' },
];

// Each node: { id, area, title, conf, prereqs[], phase, desc, checkpoint, resources[] }
// Resource: { title, url, kind, conf }
//   kind: 'book' | 'paper' | 'docs' | 'video' | 'blog' | 'repo' | 'course' | 'community'
//   conf: 'verified' | 'canonical' | 'author'

export const NODES = [
  // ============================================================
  // AREA 1 — SYSTEMS FUNDAMENTALS
  // ============================================================
  {
    id: 'S1.1', area: 'S', title: 'Memory Hierarchy & Cache Behavior', conf: 'green', phase: 'P1',
    prereqs: [],
    desc: 'Understand the cost difference between L1/L2/L3 cache, DRAM, and disk. Locality of reference. Cache lines, false sharing. Why a "simple" loop reorder can 10× throughput.',
    checkpoint: 'Write a benchmark in C that demonstrates >5× speedup from cache-friendly access patterns on a matrix operation. Push to GitHub with a README explaining the cache-line math.',
    resources: [
      { title: 'Performance Analysis and Tuning on Modern CPUs (Bakhvalov, 2nd ed)', url: 'https://book.easyperf.net/perf_book', kind: 'book', conf: 'verified' },
      { title: 'What Every Programmer Should Know About Memory (Drepper)', url: 'https://people.freebsd.org/~lstewart/articles/cpumemory.pdf', kind: 'paper', conf: 'canonical' },
      { title: 'Computer Systems: A Programmer\'s Perspective (Bryant & O\'Hallaron)', url: 'https://csapp.cs.cmu.edu/', kind: 'book', conf: 'canonical' },
    ],
  },
  {
    id: 'S1.2', area: 'S', title: 'Operating Systems for Performance Engineers', conf: 'green', phase: 'P1',
    prereqs: ['S1.1'],
    desc: 'Processes, threads, context-switch costs. Virtual memory and page tables. NUMA. The kernel\'s view of I/O-bound vs CPU-bound work. How perf and strace see the system.',
    checkpoint: 'Profile a multi-threaded workload, identify a context-switch bottleneck using perf, fix it, and publish a walkthrough of the diagnosis.',
    resources: [
      { title: 'Operating Systems: Three Easy Pieces (free)', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', kind: 'book', conf: 'verified' },
      { title: 'Systems Performance, 2nd Ed (Brendan Gregg)', url: 'https://www.brendangregg.com/systems-performance-2nd-edition-book.html', kind: 'book', conf: 'verified' },
      { title: 'Linux kernel docs — scheduler', url: 'https://www.kernel.org/doc/html/latest/scheduler/index.html', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'S1.3', area: 'S', title: 'Modern C++ for Systems Code', conf: 'yellow', phase: 'P1',
    prereqs: ['S1.1'],
    desc: 'RAII, move semantics, std::span, std::atomic, lock-free patterns. Enough to read vLLM and TGI source without flinching. You don\'t need to be a C++ expert — you need to be a confident reader.',
    checkpoint: 'Read a real kernel from FasterTransformer or vLLM and write a 1-page explainer of what it does and why it\'s structured that way. Publish.',
    resources: [
      { title: 'A Tour of C++ (Stroustrup, 3rd ed)', url: 'https://www.stroustrup.com/tour3.html', kind: 'book', conf: 'canonical' },
      { title: 'Effective Modern C++ (Meyers)', url: 'https://www.oreilly.com/library/view/effective-modern-c/9781491908419/', kind: 'book', conf: 'canonical' },
      { title: 'CppCon talks (YouTube)', url: 'https://www.youtube.com/@CppCon', kind: 'video', conf: 'canonical' },
    ],
  },
  {
    id: 'S1.4', area: 'S', title: 'Linux Performance Toolkit', conf: 'green', phase: 'P1',
    prereqs: ['S1.2'],
    desc: 'perf, ftrace, bpftrace, htop, iostat, nvidia-smi, nsys. Knowing which tool answers which question is the actual skill.',
    checkpoint: 'Take a known-bad inference workload, run it under at least 3 different profilers, produce a side-by-side comparison of what each one revealed.',
    resources: [
      { title: 'BPF Performance Tools (Gregg)', url: 'https://www.brendangregg.com/bpf-performance-tools-book.html', kind: 'book', conf: 'verified' },
      { title: 'Brendan Gregg — Linux Performance page', url: 'https://www.brendangregg.com/linuxperf.html', kind: 'blog', conf: 'verified' },
      { title: 'perf wiki', url: 'https://perfwiki.github.io/main/', kind: 'docs', conf: 'canonical' },
      { title: 'Flame Graphs', url: 'https://www.brendangregg.com/flamegraphs.html', kind: 'blog', conf: 'verified' },
    ],
  },
  {
    id: 'S1.5', area: 'S', title: 'Networking & RPC for ML Serving', conf: 'green', phase: 'P1',
    prereqs: ['S1.2'],
    desc: 'TCP vs UDP, HTTP/2 vs gRPC, keep-alive, head-of-line blocking, tail latency under load. Why request streaming matters for LLM serving specifically.',
    checkpoint: 'Build a minimal gRPC streaming inference server, measure its latency under increasing concurrency, plot the curve, publish.',
    resources: [
      { title: 'High Performance Browser Networking (Grigorik, free online)', url: 'https://hpbn.co/', kind: 'book', conf: 'canonical' },
      { title: 'gRPC documentation', url: 'https://grpc.io/docs/', kind: 'docs', conf: 'canonical' },
      { title: 'HTTP/2 RFC 9113', url: 'https://datatracker.ietf.org/doc/html/rfc9113', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'S1.6', area: 'S', title: 'Concurrency Models', conf: 'yellow', phase: 'P1',
    prereqs: ['S1.2'],
    desc: 'Threads, async/await, event loops, work-stealing. When each model fits an inference workload. Understanding why Python\'s GIL matters less than people think when heavy lifting is in CUDA kernels.',
    checkpoint: 'Implement the same simple inference router three ways (threaded, asyncio, Rust tokio or Go) and benchmark them under load.',
    resources: [
      { title: 'The Art of Multiprocessor Programming (Herlihy & Shavit)', url: 'https://www.elsevier.com/books/the-art-of-multiprocessor-programming/herlihy/978-0-12-415950-1', kind: 'book', conf: 'canonical' },
      { title: 'Tokio tutorial (Rust async)', url: 'https://tokio.rs/tokio/tutorial', kind: 'docs', conf: 'canonical' },
      { title: 'Real Python — asyncio tutorial', url: 'https://realpython.com/async-io-python/', kind: 'blog', conf: 'canonical' },
    ],
  },
  {
    id: 'S1.7', area: 'S', title: 'Storage & Data Layout', conf: 'yellow', phase: 'P1',
    prereqs: ['S1.1'],
    desc: 'Model weight loading: mmap, lazy loading, sharded checkpoints, safetensors vs pickle. Cold-start cost as a serving concern.',
    checkpoint: 'Measure cold-start time for a 7B model under three loading strategies; write up the tradeoffs.',
    resources: [
      { title: 'safetensors repo & docs', url: 'https://github.com/huggingface/safetensors', kind: 'repo', conf: 'canonical' },
      { title: 'Linux mmap(2) man page', url: 'https://man7.org/linux/man-pages/man2/mmap.2.html', kind: 'docs', conf: 'canonical' },
      { title: 'HuggingFace — sharded checkpoints docs', url: 'https://huggingface.co/docs/transformers/main/big_models', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'S1.8', area: 'S', title: 'Linear Algebra Foundations for Inference', conf: 'green', phase: 'P1',
    prereqs: [],
    desc: 'Matmul as the dominant cost. Arithmetic intensity, FLOPs vs bytes. Roofline model. Why GEMM kernels matter and when you\'re memory-bound vs compute-bound.',
    checkpoint: 'Compute the arithmetic intensity of a single transformer layer at three batch sizes, identify the bound at each, write up.',
    resources: [
      { title: 'Roofline: An Insightful Visual Performance Model (Williams, Waterman, Patterson)', url: 'https://people.eecs.berkeley.edu/~kubitron/cs252/handouts/papers/RooflineVyNoYellow.pdf', kind: 'paper', conf: 'canonical' },
      { title: 'Matrix Cookbook (Petersen & Pedersen)', url: 'https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf', kind: 'paper', conf: 'canonical' },
      { title: 'Horace He — Making Deep Learning Go Brrrr', url: 'https://horace.io/brrr_intro.html', kind: 'blog', conf: 'canonical' },
    ],
  },

  // ============================================================
  // AREA 2 — GPU PROGRAMMING & ACCELERATION
  // ============================================================
  {
    id: 'G2.1', area: 'G', title: 'GPU Architecture Mental Model', conf: 'green', phase: 'P1',
    prereqs: ['S1.1', 'S1.8'],
    desc: 'SMs, warps, threads. Global memory, shared memory, registers. Memory coalescing. Generation differences (A100 vs H100 vs B200) that matter for inference.',
    checkpoint: 'Diagram the memory hierarchy of an H100 (or current target) with bandwidth/latency numbers; write up which numbers actually affect inference decisions.',
    resources: [
      { title: 'PMPP — Programming Massively Parallel Processors (5th ed)', url: 'https://shop.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-443-43900-1', kind: 'book', conf: 'verified' },
      { title: 'NVIDIA H100 Architecture Whitepaper', url: 'https://resources.nvidia.com/en-us-tensor-core', kind: 'docs', conf: 'canonical' },
      { title: 'GPU MODE — lectures repo & YouTube', url: 'https://github.com/gpu-mode/lectures', kind: 'community', conf: 'verified' },
    ],
  },
  {
    id: 'G2.2', area: 'G', title: 'CUDA Programming Basics', conf: 'green', phase: 'P2',
    prereqs: ['G2.1', 'S1.3'],
    desc: 'Kernel launch, grid/block/thread, shared memory, synchronization. Enough to write and debug a kernel, not necessarily ship production kernels.',
    checkpoint: 'Write a CUDA matmul kernel from scratch, benchmark against cuBLAS, write up the gap and why it exists.',
    resources: [
      { title: 'CUDA C++ Programming Guide (latest)', url: 'https://docs.nvidia.com/cuda/cuda-c-programming-guide/', kind: 'docs', conf: 'verified' },
      { title: 'PMPP — Programming Massively Parallel Processors', url: 'https://shop.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-443-43900-1', kind: 'book', conf: 'verified' },
      { title: 'karpathy/llm.c — read the CUDA kernels', url: 'https://github.com/karpathy/llm.c', kind: 'repo', conf: 'verified' },
      { title: 'GPU MODE lecture series', url: 'https://www.youtube.com/@GPUMODE', kind: 'video', conf: 'verified' },
    ],
  },
  {
    id: 'G2.3', area: 'G', title: 'Triton for Kernel Writing', conf: 'yellow', phase: 'P2',
    prereqs: ['G2.2'],
    desc: 'OpenAI Triton — Python-like syntax compiling to PTX. The pragmatic middle ground between "use a library" and "write CUDA C++." Increasingly how serious inference engineers ship custom kernels.',
    checkpoint: 'Port a custom op from PyTorch eager mode to a Triton kernel, achieve >2× speedup, publish with benchmarks.',
    resources: [
      { title: 'Triton official tutorials', url: 'https://triton-lang.org/main/getting-started/tutorials/index.html', kind: 'docs', conf: 'verified' },
      { title: 'Triton-Puzzles (Sasha Rush)', url: 'https://github.com/srush/Triton-Puzzles', kind: 'repo', conf: 'verified' },
      { title: 'OpenAI Triton Kernel Development guide (Spheron, 2026)', url: 'https://www.spheron.network/blog/openai-triton-kernel-gpu-cloud-2026', kind: 'blog', conf: 'verified' },
      { title: 'GPU MODE Triton lectures', url: 'https://github.com/gpu-mode/lectures', kind: 'community', conf: 'verified' },
    ],
  },
  {
    id: 'G2.4', area: 'G', title: 'Mixed Precision & Tensor Cores', conf: 'green', phase: 'P2',
    prereqs: ['G2.1'],
    desc: 'FP32, FP16, BF16, FP8, INT8, INT4. When each is appropriate. Tensor Core requirements (alignment, shapes). Why BF16 has largely displaced FP16 for inference.',
    checkpoint: 'Run the same model at FP32, BF16, FP16, and FP8; measure throughput and quality; publish a tradeoff table.',
    resources: [
      { title: 'NVIDIA Mixed Precision Training docs', url: 'https://docs.nvidia.com/deeplearning/performance/mixed-precision-training/index.html', kind: 'docs', conf: 'canonical' },
      { title: 'FP8 Formats for Deep Learning (paper)', url: 'https://arxiv.org/abs/2209.05433', kind: 'paper', conf: 'canonical' },
      { title: 'NVIDIA Transformer Engine docs', url: 'https://docs.nvidia.com/deeplearning/transformer-engine/user-guide/index.html', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'G2.5', area: 'G', title: 'cuBLAS, cuDNN, and Vendor Libraries', conf: 'yellow', phase: 'P2',
    prereqs: ['G2.2'],
    desc: 'When the vendor library is faster than your kernel (usually). When it isn\'t (rare but important). How to read NVIDIA\'s docs and find which API to call.',
    checkpoint: 'Pick one cuBLAS API, wrap it to benchmark against a naive implementation across 5 shape ranges, publish a "use cuBLAS when X" rule of thumb.',
    resources: [
      { title: 'cuBLAS docs', url: 'https://docs.nvidia.com/cuda/cublas/', kind: 'docs', conf: 'canonical' },
      { title: 'cuDNN docs', url: 'https://docs.nvidia.com/deeplearning/cudnn/', kind: 'docs', conf: 'canonical' },
      { title: 'CUTLASS — high-perf GEMM templates', url: 'https://github.com/NVIDIA/cutlass', kind: 'repo', conf: 'canonical' },
    ],
  },
  {
    id: 'G2.6', area: 'G', title: 'Kernel Fusion', conf: 'green', phase: 'P2',
    prereqs: ['G2.2', 'G2.3'],
    desc: 'Why fused kernels dominate inference. Fused attention, fused LayerNorm + residual, fused dequant + matmul. The economics of avoiding round-trips to HBM.',
    checkpoint: 'Fuse a sequence of three ops into one kernel (Triton is fine), measure the HBM bandwidth reduction, publish.',
    resources: [
      { title: 'torch.compile and Inductor docs', url: 'https://pytorch.org/docs/stable/torch.compiler.html', kind: 'docs', conf: 'canonical' },
      { title: 'Liger-Kernel — fused LLM ops', url: 'https://github.com/linkedin/Liger-Kernel', kind: 'repo', conf: 'author' },
      { title: 'PyTorch Inductor blog', url: 'https://pytorch.org/blog/inductor-update/', kind: 'blog', conf: 'author' },
    ],
  },
  {
    id: 'G2.7', area: 'G', title: 'FlashAttention Family', conf: 'green', phase: 'P2',
    prereqs: ['G2.6', 'T3.4'],
    desc: 'Why naive attention is memory-bound. FlashAttention\'s tiling insight, FA2 improvements, FA3 for Hopper. Read the actual papers and understand the algorithm well enough to explain why it works.',
    checkpoint: 'Write a blog post or technical doc explaining FlashAttention\'s memory access pattern with diagrams, in your own words.',
    resources: [
      { title: 'FlashAttention paper (Dao et al, 2022)', url: 'https://arxiv.org/abs/2205.14135', kind: 'paper', conf: 'verified' },
      { title: 'FlashAttention-2 paper (Dao, 2023)', url: 'https://arxiv.org/abs/2307.08691', kind: 'paper', conf: 'verified' },
      { title: 'FlashAttention-3 blog (Dao, 2024)', url: 'https://tridao.me/blog/2024/flash3/', kind: 'blog', conf: 'verified' },
      { title: 'ELI5 FlashAttention (Aleksa Gordić)', url: 'https://gordicaleksa.medium.com/eli5-flash-attention-5c44017022ad', kind: 'blog', conf: 'verified' },
      { title: 'flash-attention repo', url: 'https://github.com/Dao-AILab/flash-attention', kind: 'repo', conf: 'verified' },
    ],
  },
  {
    id: 'G2.8', area: 'G', title: 'PTX / SASS Awareness', conf: 'blue', phase: 'P5',
    prereqs: ['G2.2'],
    desc: 'You don\'t need to write PTX, but you need to read it when the profiler hands it to you. Register pressure, spill behavior, occupancy.',
    checkpoint: 'Take a kernel you wrote, dump its PTX, identify and explain one optimization the compiler made and one it missed.',
    resources: [
      { title: 'NVIDIA PTX ISA reference', url: 'https://docs.nvidia.com/cuda/parallel-thread-execution/index.html', kind: 'docs', conf: 'canonical' },
      { title: 'Dissecting the NVIDIA Volta GPU (paper)', url: 'https://arxiv.org/abs/1804.06826', kind: 'paper', conf: 'canonical' },
      { title: 'godbolt.org (Compiler Explorer)', url: 'https://godbolt.org/', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'G2.9', area: 'G', title: 'Multi-GPU Communication (NCCL)', conf: 'green', phase: 'P4',
    prereqs: ['G2.1', 'S1.5'],
    desc: 'All-reduce, all-gather, broadcast. NVLink vs PCIe vs InfiniBand. The cost of a synchronization barrier at scale. Why collective comm becomes the bottleneck in distributed inference.',
    checkpoint: 'Benchmark NCCL all-reduce across 2-8 GPUs at multiple message sizes, plot bandwidth/latency curves, write up where the cliffs are.',
    resources: [
      { title: 'NCCL documentation', url: 'https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/', kind: 'docs', conf: 'canonical' },
      { title: 'NCCL repo & examples', url: 'https://github.com/NVIDIA/nccl', kind: 'repo', conf: 'canonical' },
      { title: 'nccl-tests benchmarks', url: 'https://github.com/NVIDIA/nccl-tests', kind: 'repo', conf: 'canonical' },
    ],
  },

  // ============================================================
  // AREA 3 — TRANSFORMER INTERNALS
  // ============================================================
  {
    id: 'T3.1', area: 'T', title: 'Attention Mechanism (Detailed)', conf: 'green', phase: 'P1',
    prereqs: ['S1.8'],
    desc: 'Q/K/V projections, scaled dot product, softmax, masking. The math but also the cost shape — why attention is O(n²) and what that means for serving long contexts.',
    checkpoint: 'Implement attention from scratch in NumPy (no PyTorch shortcuts), match a reference implementation\'s output, publish.',
    resources: [
      { title: 'Attention Is All You Need (Vaswani et al)', url: 'https://arxiv.org/abs/1706.03762', kind: 'paper', conf: 'canonical' },
      { title: 'The Illustrated Transformer (Alammar)', url: 'https://jalammar.github.io/illustrated-transformer/', kind: 'blog', conf: 'canonical' },
      { title: 'Karpathy — Let\'s build GPT from scratch (YouTube)', url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY', kind: 'video', conf: 'canonical' },
    ],
  },
  {
    id: 'T3.2', area: 'T', title: 'Transformer Block Anatomy', conf: 'green', phase: 'P1',
    prereqs: ['T3.1'],
    desc: 'Pre-norm vs post-norm, RMSNorm vs LayerNorm, MLP block, residual connections. Which design choices affect inference cost.',
    checkpoint: 'Diagram a Llama-style transformer block with parameter and FLOP counts per component. Identify which 2-3 components dominate inference cost.',
    resources: [
      { title: 'Llama 3 Herd of Models paper', url: 'https://arxiv.org/abs/2407.21783', kind: 'paper', conf: 'verified' },
      { title: 'nanoGPT (Karpathy)', url: 'https://github.com/karpathy/nanoGPT', kind: 'repo', conf: 'canonical' },
      { title: 'Transformer Math 101 (EleutherAI)', url: 'https://blog.eleuther.ai/transformer-math/', kind: 'blog', conf: 'canonical' },
    ],
  },
  {
    id: 'T3.3', area: 'T', title: 'Positional Encoding & RoPE', conf: 'yellow', phase: 'P2',
    prereqs: ['T3.1'],
    desc: 'Absolute, relative, RoPE, ALiBi. RoPE has effectively won for modern open models. Why it affects KV cache layout and long-context behavior.',
    checkpoint: 'Write a short explainer on RoPE that includes how its math affects what you can cache.',
    resources: [
      { title: 'RoFormer / RoPE paper (Su et al)', url: 'https://arxiv.org/abs/2104.09864', kind: 'paper', conf: 'canonical' },
      { title: 'EleutherAI RoPE blog', url: 'https://blog.eleuther.ai/rotary-embeddings/', kind: 'blog', conf: 'canonical' },
      { title: 'YaRN: Efficient Context Window Extension', url: 'https://arxiv.org/abs/2309.00071', kind: 'paper', conf: 'author' },
    ],
  },
  {
    id: 'T3.4', area: 'T', title: 'KV Cache Mechanics', conf: 'green', phase: 'P1',
    prereqs: ['T3.1', 'T3.2'],
    desc: 'Why we cache K and V (not Q). Memory footprint as a function of batch × seq × layers × hidden × dtype. The KV cache is THE dominant memory cost at serving time.',
    checkpoint: 'Compute the KV cache size for Llama-3-70B at batch=32, seq=4096, BF16. Derive the formula. Verify against a real serving system\'s reported memory.',
    resources: [
      { title: 'vLLM PagedAttention paper (Kwon et al)', url: 'https://arxiv.org/abs/2309.06180', kind: 'paper', conf: 'verified' },
      { title: 'Transformer Inference Arithmetic (kipply)', url: 'https://kipp.ly/transformer-inference-arithmetic/', kind: 'blog', conf: 'canonical' },
      { title: 'Inference Memory Requirements (HF)', url: 'https://huggingface.co/docs/transformers/v4.34.0/perf_infer_gpu_one', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'T3.5', area: 'T', title: 'Prefill vs Decode', conf: 'green', phase: 'P1',
    prereqs: ['T3.4'],
    desc: 'The two phases of LLM inference have radically different cost shapes. Prefill is compute-bound, decode is memory-bound. This asymmetry shapes every serving decision.',
    checkpoint: 'Measure tokens/sec for prefill vs decode on the same model on the same hardware. Explain the gap. Publish.',
    resources: [
      { title: 'A Survey on Efficient Inference for LLMs (paper)', url: 'https://arxiv.org/abs/2404.14294', kind: 'paper', conf: 'author' },
      { title: 'LLM Inference Performance Engineering (DataBricks)', url: 'https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices', kind: 'blog', conf: 'canonical' },
      { title: 'Splitwise paper (prefill/decode disaggregation)', url: 'https://arxiv.org/abs/2311.18677', kind: 'paper', conf: 'canonical' },
    ],
  },
  {
    id: 'T3.6', area: 'T', title: 'Multi-Query & Grouped-Query Attention', conf: 'green', phase: 'P2',
    prereqs: ['T3.4'],
    desc: 'MQA, GQA — the KV-cache-reduction techniques that made long-context serving economically viable. Llama 2 popularized GQA; nearly every modern model uses it.',
    checkpoint: 'Compute the KV cache savings of GQA-8 vs MHA on a 70B-class model. Write up which models use what.',
    resources: [
      { title: 'GQA paper (Ainslie et al)', url: 'https://arxiv.org/abs/2305.13245', kind: 'paper', conf: 'verified' },
      { title: 'MQA paper — Fast Transformer Decoding (Shazeer)', url: 'https://arxiv.org/abs/1911.02150', kind: 'paper', conf: 'canonical' },
      { title: 'Llama 3 Herd of Models paper (uses GQA)', url: 'https://arxiv.org/abs/2407.21783', kind: 'paper', conf: 'verified' },
    ],
  },
  {
    id: 'T3.7', area: 'T', title: 'Mixture of Experts (MoE) Inference', conf: 'yellow', phase: 'P5',
    prereqs: ['T3.2', 'G2.9'],
    desc: 'Why MoE has become dominant at the frontier. Expert routing, token dispatch, load balancing. Inference-side complications (expert parallelism, expert imbalance, comm overhead).',
    checkpoint: 'Read a recent MoE inference paper (DeepSeek-V3 tech report is a great choice); summarize the three biggest serving challenges and how they\'re solved.',
    resources: [
      { title: 'DeepSeek-V3 Technical Report', url: 'https://arxiv.org/abs/2412.19437', kind: 'paper', conf: 'author' },
      { title: 'Mixtral of Experts paper', url: 'https://arxiv.org/abs/2401.04088', kind: 'paper', conf: 'canonical' },
      { title: 'Switch Transformer paper', url: 'https://arxiv.org/abs/2101.03961', kind: 'paper', conf: 'canonical' },
    ],
  },
  {
    id: 'T3.8', area: 'T', title: 'Speculative Decoding', conf: 'yellow', phase: 'P5',
    prereqs: ['T3.5'],
    desc: 'Draft model + verifier. Medusa, EAGLE, lookahead decoding. Why speculative decoding can roughly double decode throughput with no quality loss.',
    checkpoint: 'Pick one speculative-decoding method, implement or use an existing implementation, measure speedup on a real workload, publish.',
    resources: [
      { title: 'Fast Inference from Transformers via Speculative Decoding (Leviathan et al)', url: 'https://arxiv.org/abs/2211.17192', kind: 'paper', conf: 'canonical' },
      { title: 'Medusa: Simple LLM Inference Acceleration', url: 'https://arxiv.org/abs/2401.10774', kind: 'paper', conf: 'canonical' },
      { title: 'EAGLE: Speculative Sampling Requires Rethinking Feature Uncertainty', url: 'https://arxiv.org/abs/2401.15077', kind: 'paper', conf: 'author' },
    ],
  },

  // ============================================================
  // AREA 4 — MEMORY & QUANTIZATION
  // ============================================================
  {
    id: 'M4.1', area: 'M', title: 'Quantization Theory', conf: 'green', phase: 'P2',
    prereqs: ['T3.2', 'G2.4'],
    desc: 'Why neural nets tolerate lower precision. Per-tensor vs per-channel vs per-group. Symmetric vs asymmetric. The information-theoretic intuition for why INT4 is roughly the floor.',
    checkpoint: 'Take a small model, quantize it three ways, measure quality and size, write up.',
    resources: [
      { title: 'A Survey of Quantization Methods for LLMs', url: 'https://arxiv.org/abs/2308.07633', kind: 'paper', conf: 'author' },
      { title: 'NVIDIA Quantization Whitepaper (Wu et al)', url: 'https://arxiv.org/abs/2004.09602', kind: 'paper', conf: 'canonical' },
      { title: 'Quantization Fundamentals with HuggingFace', url: 'https://www.deeplearning.ai/short-courses/quantization-fundamentals-with-hugging-face/', kind: 'course', conf: 'author' },
    ],
  },
  {
    id: 'M4.2', area: 'M', title: 'Post-Training Quantization (PTQ)', conf: 'green', phase: 'P2',
    prereqs: ['M4.1'],
    desc: 'GPTQ, AWQ, SmoothQuant. The dominant PTQ methods. How calibration data affects quality. When to use which.',
    checkpoint: 'Quantize a 7B+ model with GPTQ and AWQ, evaluate on at least one quality benchmark, compare. Publish.',
    resources: [
      { title: 'GPTQ paper (Frantar et al)', url: 'https://arxiv.org/abs/2210.17323', kind: 'paper', conf: 'canonical' },
      { title: 'AWQ paper (Lin et al)', url: 'https://arxiv.org/abs/2306.00978', kind: 'paper', conf: 'canonical' },
      { title: 'SmoothQuant paper (Xiao et al)', url: 'https://arxiv.org/abs/2211.10438', kind: 'paper', conf: 'canonical' },
      { title: 'AutoGPTQ repo', url: 'https://github.com/AutoGPTQ/AutoGPTQ', kind: 'repo', conf: 'author' },
    ],
  },
  {
    id: 'M4.3', area: 'M', title: 'Quantization-Aware Training (QAT)', conf: 'yellow', phase: 'P5',
    prereqs: ['M4.1'],
    desc: 'When PTQ isn\'t good enough. The cost/quality crossover. QLoRA as a pragmatic special case.',
    checkpoint: 'Read the QLoRA paper; write a comparison of QAT vs PTQ in terms of when each is the right tool.',
    resources: [
      { title: 'QLoRA paper (Dettmers et al)', url: 'https://arxiv.org/abs/2305.14314', kind: 'paper', conf: 'canonical' },
      { title: 'LLM-QAT paper (Liu et al)', url: 'https://arxiv.org/abs/2305.17888', kind: 'paper', conf: 'author' },
    ],
  },
  {
    id: 'M4.4', area: 'M', title: 'INT8 / FP8 Inference', conf: 'green', phase: 'P5',
    prereqs: ['M4.2', 'G2.4'],
    desc: 'Hopper\'s FP8 tensor cores changed the inference math. Per-tensor scaling, dynamic scaling. When INT8 still wins (older hardware, weight-only quant).',
    checkpoint: 'Run the same model in FP8 and BF16 on H100; measure throughput and quality; write up.',
    resources: [
      { title: 'FP8 Formats for Deep Learning (paper)', url: 'https://arxiv.org/abs/2209.05433', kind: 'paper', conf: 'canonical' },
      { title: 'NVIDIA Transformer Engine', url: 'https://github.com/NVIDIA/TransformerEngine', kind: 'repo', conf: 'canonical' },
      { title: 'LLM.int8() paper (Dettmers et al)', url: 'https://arxiv.org/abs/2208.07339', kind: 'paper', conf: 'canonical' },
    ],
  },
  {
    id: 'M4.5', area: 'M', title: 'Sub-INT8 Quantization', conf: 'yellow', phase: 'P5',
    prereqs: ['M4.2'],
    desc: 'INT4 weight-only, INT4 weight + INT8 activation. Why weight-only quant is dominant for inference. NF4, GGUF, exllama formats.',
    checkpoint: 'Compare three sub-INT8 formats on the same model for throughput, memory, and quality.',
    resources: [
      { title: 'GGUF format docs (llama.cpp)', url: 'https://github.com/ggerganov/llama.cpp/blob/master/docs/gguf.md', kind: 'docs', conf: 'author' },
      { title: 'ExLlamaV2 repo', url: 'https://github.com/turboderp/exllamav2', kind: 'repo', conf: 'author' },
      { title: 'QuIP# 2-bit quant paper', url: 'https://arxiv.org/abs/2402.04396', kind: 'paper', conf: 'author' },
    ],
  },
  {
    id: 'M4.6', area: 'M', title: 'KV Cache Compression', conf: 'yellow', phase: 'P5',
    prereqs: ['T3.4', 'M4.1'],
    desc: 'Quantized KV cache (INT8, FP8, INT4 KV). KV cache eviction policies. When KV quantization is "free" and when it hurts quality.',
    checkpoint: 'Quantize KV cache to FP8 in a serving system; measure memory savings and quality delta. Publish.',
    resources: [
      { title: 'KIVI: Plug-and-play 2bit KV Cache Quantization', url: 'https://arxiv.org/abs/2402.02750', kind: 'paper', conf: 'author' },
      { title: 'H2O: Heavy-Hitter Oracle for KV cache', url: 'https://arxiv.org/abs/2306.14048', kind: 'paper', conf: 'author' },
      { title: 'vLLM FP8 KV cache docs', url: 'https://docs.vllm.ai/en/latest/quantization/fp8.html', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'M4.7', area: 'M', title: 'PagedAttention & Block-Level KV Management', conf: 'green', phase: 'P2',
    prereqs: ['T3.4', 'S1.2'],
    desc: 'vLLM\'s signature innovation. Treat KV cache like virtual memory — fixed-size blocks, no fragmentation. Why this unlocked high-throughput serving.',
    checkpoint: 'Read the PagedAttention paper; write up the analogy to OS virtual memory in your own words, include a diagram of block allocation.',
    resources: [
      { title: 'PagedAttention paper (Kwon et al)', url: 'https://arxiv.org/abs/2309.06180', kind: 'paper', conf: 'verified' },
      { title: 'vLLM PagedAttention design doc', url: 'https://docs.vllm.ai/en/stable/design/paged_attention/', kind: 'docs', conf: 'verified' },
      { title: 'vAttention paper (alternative approach)', url: 'https://arxiv.org/abs/2405.04437', kind: 'paper', conf: 'verified' },
    ],
  },
  {
    id: 'M4.8', area: 'M', title: 'Prefix Caching', conf: 'green', phase: 'P5',
    prereqs: ['M4.7'],
    desc: 'When many requests share a system prompt or chat history, cache the KV for the shared prefix and skip prefill. Massive cost reduction for chat workloads.',
    checkpoint: 'Measure throughput/latency with and without prefix caching on a chat-like workload. Publish.',
    resources: [
      { title: 'SGLang RadixAttention paper', url: 'https://arxiv.org/abs/2312.07104', kind: 'paper', conf: 'author' },
      { title: 'vLLM automatic prefix caching docs', url: 'https://docs.vllm.ai/en/latest/features/automatic_prefix_caching.html', kind: 'docs', conf: 'author' },
      { title: 'TRT-LLM KV cache reuse docs', url: 'https://nvidia.github.io/TensorRT-LLM/', kind: 'docs', conf: 'author' },
    ],
  },

  // ============================================================
  // AREA 5 — INFERENCE SERVING SYSTEMS
  // ============================================================
  {
    id: 'I5.1', area: 'I', title: 'Inference Engine Landscape', conf: 'green', phase: 'P2',
    prereqs: ['T3.5'],
    desc: 'vLLM, TensorRT-LLM, SGLang, TGI, llama.cpp, MLC-LLM, lmdeploy. Which is best at what, who maintains what, where the field is moving.',
    checkpoint: 'Pick three engines; write up the tradeoffs across throughput, latency, model coverage, and operational complexity. Publish.',
    resources: [
      { title: 'vLLM', url: 'https://github.com/vllm-project/vllm', kind: 'repo', conf: 'verified' },
      { title: 'TensorRT-LLM', url: 'https://github.com/NVIDIA/TensorRT-LLM', kind: 'repo', conf: 'author' },
      { title: 'SGLang', url: 'https://github.com/sgl-project/sglang', kind: 'repo', conf: 'author' },
      { title: 'Text Generation Inference (TGI)', url: 'https://github.com/huggingface/text-generation-inference', kind: 'repo', conf: 'author' },
      { title: 'llama.cpp', url: 'https://github.com/ggerganov/llama.cpp', kind: 'repo', conf: 'canonical' },
    ],
  },
  {
    id: 'I5.2', area: 'I', title: 'Continuous (In-Flight) Batching', conf: 'green', phase: 'P2',
    prereqs: ['T3.5', 'M4.7'],
    desc: 'Why static batching is dead. Iteration-level scheduling — adding/removing requests from the batch every step. The core scheduling primitive of modern serving.',
    checkpoint: 'Diagram how continuous batching differs from static batching with a concrete example; explain why it requires PagedAttention-style memory management.',
    resources: [
      { title: 'Orca paper (continuous batching)', url: 'https://www.usenix.org/conference/osdi22/presentation/yu', kind: 'paper', conf: 'canonical' },
      { title: 'Anyscale Continuous Batching blog', url: 'https://www.anyscale.com/blog/continuous-batching-llm-inference', kind: 'blog', conf: 'canonical' },
      { title: 'vLLM scheduler source', url: 'https://github.com/vllm-project/vllm/tree/main/vllm/core', kind: 'repo', conf: 'author' },
    ],
  },
  {
    id: 'I5.3', area: 'I', title: 'Scheduling Policies', conf: 'green', phase: 'P4',
    prereqs: ['I5.2'],
    desc: 'FCFS vs priority. Preemption (vLLM swaps requests). Fairness vs throughput tradeoffs. SLO-aware scheduling. Chunked prefill vs prefill-first.',
    checkpoint: 'Implement a toy scheduler in Python that demonstrates the tradeoff between throughput and tail latency. Publish.',
    resources: [
      { title: 'Sarathi-Serve paper (chunked prefill)', url: 'https://arxiv.org/abs/2403.02310', kind: 'paper', conf: 'author' },
      { title: 'FastServe paper (preemption)', url: 'https://arxiv.org/abs/2305.05920', kind: 'paper', conf: 'author' },
      { title: 'vLLM scheduling docs', url: 'https://docs.vllm.ai/en/stable/design/arch_overview.html', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'I5.4', area: 'I', title: 'vLLM Deep Dive', conf: 'green', phase: 'P2',
    prereqs: ['I5.2', 'M4.7'],
    desc: 'Reading vLLM\'s source. Understanding its scheduler, executor, and KV manager. The open-source serving system most likely to come up in interviews and most likely to be your day-job tool.',
    checkpoint: 'Submit a meaningful PR or detailed issue analysis to vLLM. If PR is too high a bar, write a deep technical post explaining one subsystem with code references.',
    resources: [
      { title: 'vLLM repo & docs', url: 'https://github.com/vllm-project/vllm', kind: 'repo', conf: 'verified' },
      { title: 'vLLM official docs', url: 'https://docs.vllm.ai/', kind: 'docs', conf: 'verified' },
      { title: 'vLLM developer Slack', url: 'https://github.com/vllm-project/vllm?tab=readme-ov-file#contact-us', kind: 'community', conf: 'verified' },
    ],
  },
  {
    id: 'I5.5', area: 'I', title: 'TensorRT-LLM Deep Dive', conf: 'yellow', phase: 'P4',
    prereqs: ['I5.2', 'G2.5'],
    desc: 'NVIDIA\'s high-performance engine. Ahead-of-time compilation, kernel selection, in-flight batching. Generally the throughput leader on NVIDIA hardware but operationally heavier than vLLM.',
    checkpoint: 'Deploy a model with TRT-LLM; benchmark against vLLM on the same hardware; publish the comparison with caveats.',
    resources: [
      { title: 'TensorRT-LLM repo', url: 'https://github.com/NVIDIA/TensorRT-LLM', kind: 'repo', conf: 'author' },
      { title: 'TensorRT-LLM documentation', url: 'https://nvidia.github.io/TensorRT-LLM/', kind: 'docs', conf: 'author' },
      { title: 'NVIDIA blog — TRT-LLM benchmarks', url: 'https://developer.nvidia.com/blog/tag/tensorrt-llm/', kind: 'blog', conf: 'author' },
    ],
  },
  {
    id: 'I5.6', area: 'I', title: 'SGLang & Frontend-Aware Serving', conf: 'yellow', phase: 'P5',
    prereqs: ['I5.2', 'M4.8'],
    desc: 'SGLang\'s RadixAttention for aggressive prefix sharing, structured generation primitives. Increasingly important as agent workloads grow.',
    checkpoint: 'Run a multi-turn / branching workload on SGLang; compare to vLLM; write up where SGLang shines.',
    resources: [
      { title: 'SGLang repo', url: 'https://github.com/sgl-project/sglang', kind: 'repo', conf: 'author' },
      { title: 'SGLang / RadixAttention paper', url: 'https://arxiv.org/abs/2312.07104', kind: 'paper', conf: 'author' },
    ],
  },
  {
    id: 'I5.7', area: 'I', title: 'Chunked Prefill', conf: 'yellow', phase: 'P5',
    prereqs: ['T3.5', 'I5.3'],
    desc: 'Splitting long prefills across multiple iterations so decode requests don\'t starve. Improves tail latency for mixed prefill/decode workloads. Standard in vLLM and TRT-LLM.',
    checkpoint: 'Configure chunked prefill; measure its effect on TTFT and inter-token latency under mixed load. Publish.',
    resources: [
      { title: 'Sarathi-Serve paper', url: 'https://arxiv.org/abs/2403.02310', kind: 'paper', conf: 'author' },
      { title: 'vLLM chunked prefill docs', url: 'https://docs.vllm.ai/en/stable/features/automatic_prefix_caching.html', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'I5.8', area: 'I', title: 'Prefill/Decode Disaggregation', conf: 'yellow', phase: 'P5',
    prereqs: ['T3.5', 'S1.5'],
    desc: 'Running prefill and decode on separate GPU pools. Removes the resource contention between the compute-bound and memory-bound phases. Used in production at frontier labs.',
    checkpoint: 'Read at least one paper on P/D disaggregation (DistServe, Splitwise); write a summary including the open challenges.',
    resources: [
      { title: 'Splitwise paper', url: 'https://arxiv.org/abs/2311.18677', kind: 'paper', conf: 'canonical' },
      { title: 'DistServe paper', url: 'https://arxiv.org/abs/2401.09670', kind: 'paper', conf: 'author' },
      { title: 'Mooncake paper (Kimi)', url: 'https://arxiv.org/abs/2407.00079', kind: 'paper', conf: 'author' },
    ],
  },
  {
    id: 'I5.9', area: 'I', title: 'Structured Output & Constrained Decoding', conf: 'yellow', phase: 'P5',
    prereqs: ['T3.5'],
    desc: 'JSON-mode, regex constraints, outlines/lm-format-enforcer/xgrammar. How constrained decoding interacts with batching and how to do it without tanking throughput.',
    checkpoint: 'Compare two structured-output approaches\' throughput impact on a real serving system. Publish.',
    resources: [
      { title: 'Outlines repo', url: 'https://github.com/dottxt-ai/outlines', kind: 'repo', conf: 'author' },
      { title: 'XGrammar paper', url: 'https://arxiv.org/abs/2411.15100', kind: 'paper', conf: 'author' },
      { title: 'lm-format-enforcer', url: 'https://github.com/noamgat/lm-format-enforcer', kind: 'repo', conf: 'author' },
    ],
  },
  {
    id: 'I5.10', area: 'I', title: 'Request/Response Streaming Architecture', conf: 'green', phase: 'P4',
    prereqs: ['S1.5', 'I5.2'],
    desc: 'SSE vs WebSockets vs gRPC streaming. Token-level streaming, partial generation, cancellation. Production realities of long-running inference requests.',
    checkpoint: 'Build a streaming inference proxy in front of a real engine; handle cancellation and partial failures; publish.',
    resources: [
      { title: 'OpenAI API streaming docs', url: 'https://platform.openai.com/docs/api-reference/streaming', kind: 'docs', conf: 'author' },
      { title: 'Server-Sent Events spec (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events', kind: 'docs', conf: 'canonical' },
      { title: 'gRPC streaming guide', url: 'https://grpc.io/docs/what-is-grpc/core-concepts/#server-streaming-rpc', kind: 'docs', conf: 'canonical' },
    ],
  },

  // ============================================================
  // AREA 6 — DISTRIBUTED INFERENCE
  // ============================================================
  {
    id: 'D6.1', area: 'D', title: 'Tensor Parallelism', conf: 'green', phase: 'P5',
    prereqs: ['T3.2', 'G2.9'],
    desc: 'Splitting a single layer\'s weights across GPUs. Megatron-style TP for attention and MLP. Communication patterns (all-reduce per layer). When TP is the right tool.',
    checkpoint: 'Diagram TP for a transformer block with all communication points marked; write up the bandwidth requirements.',
    resources: [
      { title: 'Megatron-LM paper (Shoeybi et al)', url: 'https://arxiv.org/abs/1909.08053', kind: 'paper', conf: 'canonical' },
      { title: 'Megatron-LM repo', url: 'https://github.com/NVIDIA/Megatron-LM', kind: 'repo', conf: 'canonical' },
      { title: 'HuggingFace TP/PP guide', url: 'https://huggingface.co/docs/transformers/perf_train_gpu_many', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'D6.2', area: 'D', title: 'Pipeline Parallelism', conf: 'yellow', phase: 'P5',
    prereqs: ['D6.1'],
    desc: 'Splitting layers across GPUs. Why PP is less common for inference than training (latency overhead, bubble cost). When it still wins (huge models, limited NVLink).',
    checkpoint: 'Read one paper on PP for inference; write up the tradeoff vs TP.',
    resources: [
      { title: 'GPipe paper', url: 'https://arxiv.org/abs/1811.06965', kind: 'paper', conf: 'canonical' },
      { title: 'PipeDream paper', url: 'https://arxiv.org/abs/1806.03377', kind: 'paper', conf: 'canonical' },
    ],
  },
  {
    id: 'D6.3', area: 'D', title: 'Expert Parallelism', conf: 'blue', phase: 'P5',
    prereqs: ['T3.7', 'G2.9'],
    desc: 'Distributing MoE experts across GPUs. The communication pattern is fundamentally different (all-to-all instead of all-reduce). DeepSeek-V3-style large-scale EP.',
    checkpoint: 'Summarize the DeepSeek-V3 EP setup including the comm overlap tricks. Write up.',
    resources: [
      { title: 'DeepSeek-V3 Technical Report', url: 'https://arxiv.org/abs/2412.19437', kind: 'paper', conf: 'author' },
      { title: 'GShard paper (early EP)', url: 'https://arxiv.org/abs/2006.16668', kind: 'paper', conf: 'canonical' },
    ],
  },
  {
    id: 'D6.4', area: 'D', title: 'Sequence Parallelism & Long Context', conf: 'yellow', phase: 'P5',
    prereqs: ['D6.1', 'T3.6'],
    desc: 'Splitting along the sequence dimension for long-context serving. Ring attention. Why long context breaks traditional parallelism strategies.',
    checkpoint: 'Read the Ring Attention paper; write a summary explaining the comm/compute overlap.',
    resources: [
      { title: 'Ring Attention paper', url: 'https://arxiv.org/abs/2310.01889', kind: 'paper', conf: 'canonical' },
      { title: 'Striped Attention paper', url: 'https://arxiv.org/abs/2311.09431', kind: 'paper', conf: 'author' },
    ],
  },
  {
    id: 'D6.5', area: 'D', title: 'Hybrid Parallelism Strategies', conf: 'yellow', phase: 'P5',
    prereqs: ['D6.1', 'D6.2'],
    desc: 'Combining TP + PP + DP for a given hardware topology. The optimization problem of mapping a model to hardware. Why this is increasingly automated.',
    checkpoint: 'For a hypothetical 405B model on 8×H100, design three deployment strategies and explain the tradeoffs.',
    resources: [
      { title: 'Alpa paper (auto-parallel)', url: 'https://arxiv.org/abs/2201.12023', kind: 'paper', conf: 'canonical' },
      { title: 'TRT-LLM Auto-Parallel docs', url: 'https://nvidia.github.io/TensorRT-LLM/', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'D6.6', area: 'D', title: 'Multi-Node Serving', conf: 'yellow', phase: 'P5',
    prereqs: ['D6.1', 'S1.5'],
    desc: 'InfiniBand vs Ethernet, RDMA, topology-aware placement. The operational complexity of multi-node serving. Why most production deployments avoid multi-node when possible.',
    checkpoint: 'Write up the decision tree: when does a workload require multi-node, and what are the costs?',
    resources: [
      { title: 'NVIDIA Quantum InfiniBand', url: 'https://www.nvidia.com/en-us/networking/quantum2/', kind: 'docs', conf: 'author' },
      { title: 'NCCL InfiniBand tuning guide', url: 'https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html', kind: 'docs', conf: 'author' },
    ],
  },

  // ============================================================
  // AREA 7 — PROFILING & PERFORMANCE
  // ============================================================
  {
    id: 'P7.1', area: 'P', title: 'Benchmark Design', conf: 'green', phase: 'P1',
    prereqs: ['S1.8'],
    desc: 'What makes a benchmark trustworthy. Warmup, statistical significance, confidence intervals. The difference between "I ran it twice and it\'s faster" and a defensible measurement.',
    checkpoint: 'Write a benchmark harness for inference latency that handles warmup, variance, and reporting. Publish.',
    resources: [
      { title: 'Rigorous benchmarking in reasonable time (Kalibera & Jones)', url: 'https://kar.kent.ac.uk/33611/', kind: 'paper', conf: 'canonical' },
      { title: 'Always Measure One Level Deeper (Ousterhout)', url: 'https://cacm.acm.org/research/always-measure-one-level-deeper/', kind: 'blog', conf: 'canonical' },
    ],
  },
  {
    id: 'P7.2', area: 'P', title: 'Inference Metrics That Matter', conf: 'green', phase: 'P1',
    prereqs: ['T3.5'],
    desc: 'TTFT, ITL, TPOT, end-to-end latency, throughput (tokens/sec, requests/sec), goodput. Why averaging is a lie and tail percentiles are everything.',
    checkpoint: 'For a single workload, report all the above metrics at p50/p90/p99 across three batch sizes. Publish.',
    resources: [
      { title: 'LLM Inference Performance Engineering (Databricks)', url: 'https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices', kind: 'blog', conf: 'canonical' },
      { title: 'How to Benchmark vLLM (official guide)', url: 'https://docs.vllm.ai/en/latest/performance/benchmarks.html', kind: 'docs', conf: 'author' },
      { title: 'Latency Lakehouse (Gil Tene) — Tail Latency at Scale', url: 'https://www.youtube.com/watch?v=lJ8ydIuPFeU', kind: 'video', conf: 'canonical' },
    ],
  },
  {
    id: 'P7.3', area: 'P', title: 'Nsight Systems & Compute', conf: 'green', phase: 'P2',
    prereqs: ['G2.1'],
    desc: 'NVIDIA\'s profilers. Nsight Systems for timeline, Nsight Compute for kernel-level. Reading flame graphs. Identifying CPU/GPU overlap, kernel launch overhead, HBM bottlenecks.',
    checkpoint: 'Profile a real inference workload with Nsight Systems; identify the top three bottlenecks; write up.',
    resources: [
      { title: 'Nsight Systems docs', url: 'https://docs.nvidia.com/nsight-systems/', kind: 'docs', conf: 'canonical' },
      { title: 'Nsight Compute docs', url: 'https://docs.nvidia.com/nsight-compute/', kind: 'docs', conf: 'canonical' },
      { title: 'GTC profiling talks (search for Nsight)', url: 'https://www.nvidia.com/en-us/on-demand/', kind: 'video', conf: 'author' },
    ],
  },
  {
    id: 'P7.4', area: 'P', title: 'PyTorch Profiler & torch.compile', conf: 'yellow', phase: 'P2',
    prereqs: ['G2.2'],
    desc: 'When the framework profiler is enough. Reading torch profiler traces. How torch.compile changes what you see in the profile.',
    checkpoint: 'Profile the same model with and without torch.compile; write up what changed and why.',
    resources: [
      { title: 'PyTorch Profiler docs', url: 'https://pytorch.org/tutorials/recipes/recipes/profiler_recipe.html', kind: 'docs', conf: 'canonical' },
      { title: 'torch.compile docs', url: 'https://pytorch.org/docs/stable/torch.compiler.html', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'P7.5', area: 'P', title: 'The Roofline Mental Model', conf: 'green', phase: 'P1',
    prereqs: ['S1.8', 'G2.1'],
    desc: 'Plotting your workload against peak FLOPs and peak bandwidth. Identifying compute-bound vs memory-bound regions. Knowing where to look for optimization headroom.',
    checkpoint: 'Plot the roofline for an H100; place a transformer block\'s prefill and decode on it. Explain implications.',
    resources: [
      { title: 'Roofline paper (Williams et al)', url: 'https://people.eecs.berkeley.edu/~kubitron/cs252/handouts/papers/RooflineVyNoYellow.pdf', kind: 'paper', conf: 'canonical' },
      { title: 'NVIDIA roofline analysis with Nsight', url: 'https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html#roofline-charts', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'P7.6', area: 'P', title: 'Load Testing & Realistic Workloads', conf: 'green', phase: 'P2',
    prereqs: ['P7.2', 'S1.5'],
    desc: 'Why benchmarks with constant request rates are misleading. Poisson arrivals, bursty workloads, realistic prompt length distributions. Tools: locust, k6, custom harnesses.',
    checkpoint: 'Build a realistic load generator for an LLM serving system; run a sustained test; publish the report with percentile analysis.',
    resources: [
      { title: 'k6 docs', url: 'https://k6.io/docs/', kind: 'docs', conf: 'canonical' },
      { title: 'locust docs', url: 'https://docs.locust.io/', kind: 'docs', conf: 'canonical' },
      { title: 'vLLM benchmark scripts', url: 'https://github.com/vllm-project/vllm/tree/main/benchmarks', kind: 'repo', conf: 'author' },
    ],
  },
  {
    id: 'P7.7', area: 'P', title: 'Performance Regression Catching', conf: 'yellow', phase: 'P5',
    prereqs: ['P7.1'],
    desc: 'CI for performance. How to catch a 5% regression before it ships. The flakiness problem with perf tests.',
    checkpoint: 'Set up a basic perf regression CI for an inference repo; document false-positive handling. Publish.',
    resources: [
      { title: 'codspeed.io (CI perf tracking)', url: 'https://codspeed.io/', kind: 'docs', conf: 'author' },
      { title: 'pytest-benchmark', url: 'https://pytest-benchmark.readthedocs.io/', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'P7.8', area: 'P', title: 'Capacity Planning', conf: 'green', phase: 'P3',
    prereqs: ['P7.2', 'P7.6'],
    desc: 'Translating throughput numbers into "how many GPUs do I need for X QPS at Y SLO." The unsexy core skill that makes you the person finance and product trust.',
    checkpoint: 'Write a capacity model for a hypothetical product launch: given QPS, prompt distribution, and SLO, compute GPU count and cost. Publish.',
    resources: [
      { title: 'Capacity Planning (USE Method — Gregg)', url: 'https://www.brendangregg.com/usemethod.html', kind: 'blog', conf: 'verified' },
      { title: 'Queueing theory primer for engineers', url: 'https://www.brendangregg.com/blog/2017-08-08/linux-load-averages.html', kind: 'blog', conf: 'author' },
    ],
  },

  // ============================================================
  // AREA 8 — PRODUCTION OPERATIONS
  // ============================================================
  {
    id: 'O8.1', area: 'O', title: 'Kubernetes for Inference Workloads', conf: 'green', phase: 'P4',
    prereqs: ['S1.2'],
    desc: 'Pods, services, autoscaling. GPU scheduling, device plugins. Why naive HPA doesn\'t work for LLM serving. KServe, KubeRay basics.',
    checkpoint: 'Deploy an inference server to Kubernetes; set up GPU scheduling; write up the gotchas you hit.',
    resources: [
      { title: 'Kubernetes documentation', url: 'https://kubernetes.io/docs/', kind: 'docs', conf: 'canonical' },
      { title: 'KServe (model serving on K8s)', url: 'https://kserve.github.io/website/', kind: 'docs', conf: 'author' },
      { title: 'NVIDIA GPU Operator', url: 'https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/index.html', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'O8.2', area: 'O', title: 'Autoscaling LLM Serving', conf: 'yellow', phase: 'P4',
    prereqs: ['O8.1', 'P7.2'],
    desc: 'Cold-start cost, model loading time, the lag between scaling decision and capacity arriving. Why metric-based autoscaling needs custom metrics for LLMs.',
    checkpoint: 'Design an autoscaling policy for an LLM service. Document why standard CPU-based autoscaling fails here.',
    resources: [
      { title: 'KEDA (event-driven autoscaling)', url: 'https://keda.sh/docs/', kind: 'docs', conf: 'author' },
      { title: 'K8s HPA on custom metrics', url: 'https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/', kind: 'docs', conf: 'canonical' },
    ],
  },
  {
    id: 'O8.3', area: 'O', title: 'Observability Stack', conf: 'green', phase: 'P3',
    prereqs: ['P7.2'],
    desc: 'Metrics (Prometheus), traces (OpenTelemetry), logs. What to measure at the serving layer vs the engine layer. SLI/SLO definitions for inference services.',
    checkpoint: 'Instrument an inference service end-to-end (metrics + traces); define SLIs; publish the dashboard config.',
    resources: [
      { title: 'Prometheus documentation', url: 'https://prometheus.io/docs/', kind: 'docs', conf: 'canonical' },
      { title: 'OpenTelemetry documentation', url: 'https://opentelemetry.io/docs/', kind: 'docs', conf: 'canonical' },
      { title: 'Google SRE Book — Service Level Objectives', url: 'https://sre.google/sre-book/service-level-objectives/', kind: 'book', conf: 'canonical' },
    ],
  },
  {
    id: 'O8.4', area: 'O', title: 'Model Loading & Cold-Start Optimization', conf: 'yellow', phase: 'P4',
    prereqs: ['S1.7', 'O8.2'],
    desc: 'Loading a 70B model takes minutes. Strategies: shared volumes, image baking, lazy loading, streaming weights, model caching tiers.',
    checkpoint: 'Reduce a model\'s cold-start time by >2× using one specific technique. Publish.',
    resources: [
      { title: 'Run:ai / Tensorizer (streaming model loading)', url: 'https://github.com/coreweave/tensorizer', kind: 'repo', conf: 'author' },
      { title: 'safetensors (mmap-friendly format)', url: 'https://github.com/huggingface/safetensors', kind: 'repo', conf: 'canonical' },
    ],
  },
  {
    id: 'O8.5', area: 'O', title: 'Multi-Model Serving & Model Routing', conf: 'yellow', phase: 'P5',
    prereqs: ['I5.1', 'O8.1'],
    desc: 'Serving many models efficiently. LoRA adapter serving, base model sharing. When to colocate vs isolate.',
    checkpoint: 'Set up multi-LoRA serving on vLLM or similar; measure overhead per adapter; publish.',
    resources: [
      { title: 'S-LoRA paper (serving thousands of adapters)', url: 'https://arxiv.org/abs/2311.03285', kind: 'paper', conf: 'canonical' },
      { title: 'vLLM multi-LoRA docs', url: 'https://docs.vllm.ai/en/latest/features/lora.html', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'O8.6', area: 'O', title: 'Cost Modeling & FinOps', conf: 'green', phase: 'P3',
    prereqs: ['P7.8'],
    desc: 'Translating GPU-hours into dollars. Spot/preemptible economics. Build vs buy (own infra vs API). The financial conversation that gets you into Staff scope.',
    checkpoint: 'Build a cost model for a real or hypothetical serving deployment; include three optimization scenarios with dollar impact. Publish.',
    resources: [
      { title: 'FinOps Foundation guides', url: 'https://www.finops.org/framework/', kind: 'docs', conf: 'canonical' },
      { title: 'AWS / GCP / Azure GPU pricing pages', url: 'https://aws.amazon.com/ec2/instance-types/p5/', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'O8.7', area: 'O', title: 'Incident Response for Inference Systems', conf: 'yellow', phase: 'P5',
    prereqs: ['O8.3'],
    desc: 'OOMs, NCCL hangs, throughput cliffs, quality regressions. Building runbooks. The "I\'ve actually been on-call for this" credibility.',
    checkpoint: 'Document three realistic LLM serving failure modes with detection, diagnosis, and mitigation. Publish as a runbook.',
    resources: [
      { title: 'Google SRE Workbook — Incident Response', url: 'https://sre.google/workbook/incident-response/', kind: 'book', conf: 'canonical' },
      { title: 'Increment magazine — On-Call issue', url: 'https://increment.com/on-call/', kind: 'blog', conf: 'canonical' },
    ],
  },

  // ============================================================
  // SIGNATURE CAPSTONES
  // ============================================================
  {
    id: 'X9.1', area: 'X', title: 'Signature Artifact: Throughput Optimization', conf: 'green', phase: 'P2',
    prereqs: ['I5.4', 'P7.6', 'O8.6'],
    desc: 'Your Phase 2 deliverable. A reproducible benchmark + writeup showing a meaningful (>20%) throughput improvement on a real workload, with cost translation. The artifact you open every interview with.',
    checkpoint: 'Public repo + blog post + chart. Reproducible. Baseline, intervention, result, tradeoff, when-it-fails section. This is the big one.',
    resources: [
      { title: 'Reproducibility checklist (NeurIPS)', url: 'https://neurips.cc/Conferences/2025/PaperInformation/PaperChecklist', kind: 'docs', conf: 'author' },
      { title: 'How to write a technical blog post (Julia Evans)', url: 'https://jvns.ca/blog/2016/08/07/answer-questions-well/', kind: 'blog', conf: 'canonical' },
    ],
  },
  {
    id: 'X9.2', area: 'X', title: 'Signature Artifact: Latency Optimization', conf: 'yellow', phase: 'P2',
    prereqs: ['P7.3', 'I5.7'],
    desc: 'Alternative or addition to X9.1 — focus on TTFT or ITL reduction. Same artifact discipline.',
    checkpoint: 'Public, reproducible, with full latency distribution analysis.',
    resources: [
      { title: 'Latency Lakehouse — Gil Tene tail latency talk', url: 'https://www.youtube.com/watch?v=lJ8ydIuPFeU', kind: 'video', conf: 'canonical' },
    ],
  },
  {
    id: 'X9.3', area: 'X', title: 'Signature Artifact: Memory Optimization', conf: 'yellow', phase: 'P2',
    prereqs: ['M4.6', 'T3.4'],
    desc: 'Alternative focus — KV cache reduction, quantization win, prefix caching deployment. Same artifact discipline.',
    checkpoint: 'Public, reproducible, with memory breakdown before/after.',
    resources: [
      { title: 'PagedAttention paper as template', url: 'https://arxiv.org/abs/2309.06180', kind: 'paper', conf: 'verified' },
    ],
  },
  {
    id: 'X9.4', area: 'X', title: 'Open Source Contribution to Serving Infra', conf: 'yellow', phase: 'P4',
    prereqs: ['I5.4'],
    desc: 'A merged PR to a major serving project (vLLM, TGI, SGLang, TRT-LLM). Doesn\'t have to be huge — has to be real, technical, and demonstrate codebase fluency.',
    checkpoint: 'Merged PR with link.',
    resources: [
      { title: 'vLLM contributing guide', url: 'https://docs.vllm.ai/en/latest/contributing/index.html', kind: 'docs', conf: 'verified' },
      { title: 'How to contribute to open source (freeCodeCamp)', url: 'https://www.freecodecamp.org/news/how-to-contribute-to-open-source-projects-beginners-guide/', kind: 'blog', conf: 'author' },
    ],
  },
  {
    id: 'X9.5', area: 'X', title: 'Technical Writing Portfolio', conf: 'green', phase: 'P3',
    prereqs: [],
    desc: 'Three published deep-dives on inference topics. Demonstrates the communication skill your career roadmap correctly identifies as non-negotiable for Staff scope.',
    checkpoint: 'Three posts, each >1500 words, each with a diagram or chart, on a personal site / company blog / substack.',
    resources: [
      { title: 'Julia Evans — How to write technical blog posts', url: 'https://jvns.ca/blog/2016/08/07/answer-questions-well/', kind: 'blog', conf: 'canonical' },
      { title: 'Substack / personal-site setup', url: 'https://substack.com/', kind: 'docs', conf: 'author' },
    ],
  },
  {
    id: 'X9.6', area: 'X', title: 'Interview Spine', conf: 'green', phase: 'P3',
    prereqs: ['X9.1', 'X9.5'],
    desc: 'Your Phase 3 deliverable. A 90-second pitch, a 10-minute deep dive, and three project stories with baseline → constraint → optimization → result → lesson structure. Practiced, not improvised.',
    checkpoint: 'Record yourself delivering all three. Watch back. Iterate. Publish (or keep private — the recording is the artifact).',
    resources: [
      { title: 'STAR method primer', url: 'https://www.themuse.com/advice/star-interview-method', kind: 'blog', conf: 'author' },
      { title: 'Staff Engineer (Will Larson)', url: 'https://staffeng.com/book', kind: 'book', conf: 'canonical' },
    ],
  },
];

// Validation: every prereq must reference a real node
const NODE_IDS = new Set(NODES.map(n => n.id));
for (const n of NODES) {
  for (const p of n.prereqs) {
    if (!NODE_IDS.has(p)) {
      console.warn(`BAD PREREQ: ${n.id} references missing ${p}`);
    }
  }
}
