# Chaining the Evidence: Robust Reinforcement Learning for Deep Search Agents with Citation-Aware Rubric Rewards

Jiajie Zhang1*, Xin Lv2, Ling Feng1, Lei $\mathbf { H o u } ^ { 1 }$ , Juanzi Li1

1Tsinghua University, 2Zhipu AI

# Abstract

Reinforcement learning (RL) has emerged as a critical technique for enhancing LLM-based deep search agents. However, existing approaches primarily rely on binary outcome rewards, which fail to capture the comprehensiveness and factuality of agents’ reasoning process, and often lead to undesirable behaviors such as shortcut exploitation and hallucinations. To address these limitations, we propose Citation-aware Rubric Rewards (CaRR), a fine-grained reward framework for deep search agents that emphasizes reasoning comprehensiveness, factual grounding, and evidence connectivity. CaRR decomposes complex questions into verifiable single-hop rubrics and requires agents to satisfy these rubrics by explicitly identifying hidden entities, supporting them with correct citations, and constructing complete evidence chains that link to the predicted answer. We further introduce Citation-aware Group Relative Policy Optimization (C-GRPO), which combines CaRR and outcome rewards for training robust deep search agents. Experiments show that C-GRPO consistently outperforms standard outcome-based RL baselines across multiple deep search benchmarks. Our analysis also validates that C-GRPO effectively discourages shortcut exploitation, promotes comprehensive, evidence-grounded reasoning, and exhibits strong generalization to open-ended deep research tasks. Our code and data are available at https://github.com/THUDM/CaRR.

# 1 Introduction

Recently, LLM-based deep search agents have attracted growing attention for their ability to leverage external web-browsing tools to solve complex, knowledge-intensive problems (Yao et al., 2023; Wang et al., 2024; OpenAI, 2025a). A prominent

![](images/34cc46d222243bf89f5fdfa3764a9ebaddb399015abeca0baddab7e570c1abc0.jpg)  
Figure 1: Pure outcome rewards fail to capture shortcut exploitation and hallucinations of deep search agents.

line of research has focused on applying reinforcement learning (RL) to further enhance these agents’ long-horizon information-seeking capacity in the vast and noisy web environment, typically leveraging synthetic multi-hop QA datasets that are intentionally challenging but feature short-form answers for easy verification (Gao et al., 2025; Wu et al., 2025a; Li et al., 2025b; Lu et al., 2025). For the efficiency and scalability of RL, existing works commonly use only outcome rewards in training, which are binary signals indicating whether the agent’s predicted final answer matches the ground truth (Jin et al., 2025a; Gao et al., 2025; Li et al., 2025b; Liu et al., 2025b).

While these outcome-based RL methods have demonstrated notable gains (Li et al., 2025a; Team et al., 2025), they suffer from inherent limitations.