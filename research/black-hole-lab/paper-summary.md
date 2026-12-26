# Numerical simulation of photon trajectories around a Schwarzschild black hole

**Authors:** Sahand Khodayi and Shirin Aghajani Azar  
**Course:** Differential Equations  
**Instructor:** Dr. Haghighatdoost

## Abstract

This project studies light paths in the spacetime geometry of a non-rotating, uncharged Schwarzschild black hole. With the Schwarzschild radius normalized to one and the inverse-radius variable (u=1/r), the photon-orbit equation used by the implementation is:

```text
u'' + u = (3/2)u^2
```

The equation is transformed into a first-order system and integrated with SciPy's `solve_ivp` using the adaptive DOP853 method. The numerical solver provides reference trajectories for a machine-learning experiment comparing a supervised multilayer perceptron (MLP) against a PPO agent trained with reward feedback derived from the numerical reference.

## Dataset and evaluation

The report records 30 complete escaping trajectories. Splitting by complete trajectory, rather than individual samples, limits leakage between neighboring points from the same path.

| Split | Trajectories |
|---|---:|
| Training | 21 |
| Validation | 4 |
| Test | 5 |

Both models are evaluated autoregressively on the same five held-out rays.

## Recorded test results

| Metric | MLP | PPO |
|---|---:|---:|
| Mean normalized RMSE | 0.041151 | 0.288180 |
| Mean (u)-component RMSE | 0.003937 | 0.103868 |
| Mean (v)-component RMSE | 0.011515 | 0.067933 |

These values are specific to the recorded experiment. The test set is small, the training budgets are not fully matched, and PPO uses a reward derived from DOP853. The models approximate numerical reference trajectories; they do not replace the physical equation or the numerical solver.

## Implementation map

- `src/lab/geodesics.py` — photon-orbit equation, escape event and DOP853 solver.
- `src/lab/trajectory.py` and `src/lab/splits.py` — trajectory dataset and complete-ray splits.
- `src/presentation/` — MLP, evaluation and comparison code.
- `src/rl/` — PPO environment and training.
- `data/` — reference trajectories and split manifests.
- `docs/research/` — figures and supporting notes.

## Links

- [Source repository](https://github.com/sahandkhodayi/Black-Hole)
- [Research figures and notes](https://github.com/sahandkhodayi/Black-Hole/tree/main/docs/research)
- [Interactive presentation](https://larpsociety.ir/Black-Hole/)
