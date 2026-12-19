---
id: ai-reinforcement-learning
title: Reinforcement learning basics
category: ai-agents
tags: [reinforcement-learning, gymnasium, q-learning, ppo, bandits]
summary: Learn RL by doing: bandits for A/B choices, Q-learning on Gymnasium, PPO with Stable-Baselines3, and reward design rules.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Reinforcement learning basics

**Use when:** decisions repeat with feedback (which banner to show, game AI, pricing experiments) and you want a system that learns from outcomes.

## Quick start
Multi-armed bandit (often all a store needs):
```python
import random
arms = {"banner_gold": [0, 0], "banner_emerald": [0, 0], "banner_rose": [0, 0]}  # [clicks, shows]
def pick(eps=0.1):
    if random.random() < eps: return random.choice(list(arms))
    return max(arms, key=lambda a: (arms[a][0] + 1) / (arms[a][1] + 2))
def update(arm, clicked): arms[arm][1] += 1; arms[arm][0] += int(clicked)
```
Full RL:
```bash
pip install gymnasium stable-baselines3     # (ask first)
```
```python
import gymnasium as gym
from stable_baselines3 import PPO
env = gym.make("CartPole-v1")
model = PPO("MlpPolicy", env, verbose=0).learn(total_timesteps=50_000)
```

## Core moves
- Ask first: is it a bandit (one step, no state) or a sequential problem? Most business cases are bandits.
- Epsilon-greedy (eps 0.05 to 0.1) or Thompson sampling for bandits; both beat fixed A/B splits over time.
- Q-learning update: `Q[s,a] += alpha * (r + gamma * max(Q[s2]) - Q[s,a])`, alpha 0.1, gamma 0.99.
- PPO from Stable-Baselines3 is the robust default for continuous or complex environments.
- Reward design is the real work: reward the outcome you want, not a proxy that can be gamed.
- Evaluate with a fixed seed set and compare to a random and a rule-based policy.

## Pitfalls
- Reward hacking: the agent finds a loophole (clicks without purchases). Reward purchases or revenue.
- Too few timesteps; RL needs 10x more samples than you think.
- Running live pricing experiments without guardrails (floor and ceiling prices).
- Non-stationary customers (Ramadan vs normal weeks). Use decay or windowed stats.

## Done when
- [ ] Problem classified as bandit or sequential with a reason.
- [ ] Policy beats random and rule baselines on held-out runs.
- [ ] Rewards align with the business goal and have limits.
- [ ] Live experiments have caps and a kill switch.
