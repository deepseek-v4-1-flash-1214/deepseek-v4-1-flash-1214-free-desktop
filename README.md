# deepseek-v4-1-flash-1214-free-desktop

Desktop model workspace and API dispatcher for **DeepSeek-V4.1-Flash-1214** (`deepseek-ai/DeepSeek-V4.1-Flash-1214`)—upgrading coding agents and computer-use loops with native parallel tool calling, `1M`-token thread management, local **Ollama** serving, and **OpenRouter** failover.

<p align="center">
<img width="1200" height="480" alt="images1" src="https://github.com/user-attachments/assets/4291469f-5401-416c-8fa6-6a33875e36f8" />
<img width="1532" height="1026" alt="images2" src="https://github.com/user-attachments/assets/35d532af-e536-4033-932c-1eb2d91b7580" />
<img width="1795" height="1795" alt="images3" src="https://github.com/user-attachments/assets/825fd937-110c-4145-be76-56d184bef435" />


## Parallel Tool Calling & Coding Upgrade

- **Concurrent Tool Batcher (`src/parallel_tools.ts`)** — fans out independent tool invocations in a single reasoning round (`deepseek-flash` API identifier), cutting end-to-end agent turn latency on multi-file tasks.
- **1M Thread Context Compactor (`src/context_budget.ts`)** — preserves system instructions and code diffs while compacting verbose tool logs under strict token caps.

<p align="center">
<img width="1344" height="756" alt="images4" src="https://github.com/user-attachments/assets/80c27910-6f59-4ab8-8ab1-c921b58fea0c" />
<img width="1344" height="756" alt="images5" src="https://github.com/user-attachments/assets/30c3e3c6-69ee-4959-bca4-44e898fc9c88" />


## Ollama & OpenRouter Dispatch

- **Dual Route Bridge (`src/ollama_router.ts`)** — checks local daemon tags (`deepseek-v4.1-flash-1214:q4_k_m`) before failing over to remote endpoints (`configs/deepseek_1214.json`).
<img width="766" height="400" alt="images6" src="https://github.com/user-attachments/assets/1dcc2cfb-0298-44e4-8a6d-478f8bbaa47f" />

```bash
npm install
npm run verify:1214
```

<p align="center">
<img width="662" height="463" alt="images7" src="https://github.com/user-attachments/assets/6955fe2b-438c-43ba-83bb-d934f92dd7f6" />
<img width="738" height="414" alt="images8" src="https://github.com/user-attachments/assets/2441c7f8-82b3-41bc-9ee2-2b0353252587" />
