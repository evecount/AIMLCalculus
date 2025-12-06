import type { Syllabus } from '@/lib/types';

export const syllabus: Syllabus = [
  {
    id: 'unit-1',
    unitNumber: 1,
    title: 'Limits and Continuity: The Foundation of Learning',
    description: 'Explore foundational calculus concepts that are essential for understanding machine learning algorithms, from gradient descent to the behavior of neural networks.',
    topics: [
      {
        id: '1-1',
        title: 'Defining Limits and Using Limit Notation',
        sources: ['ML Foundations'],
        description: 'Understand the intuitive concept of a limit, which is crucial for defining derivatives and understanding the convergence of optimization algorithms.',
        practiceProblems: [
          { question: 'Evaluate lim (x->2) of (x^2 - 4)/(x - 2).', difficulty: 'Easy' },
          { question: 'Given the graph of an activation function, find the limit as x approaches 0.', difficulty: 'Easy' },
        ],
      },
      {
        id: '1-2',
        title: 'Estimating Limit Values from Data',
        sources: ['ML Foundations'],
        description: 'Use numerical evidence from data tables and graphs to estimate limits, a key skill for analyzing model behavior.',
        practiceProblems: [
          { question: 'Use a table of values to estimate lim (x->0) of (e^x - 1)/x.', difficulty: 'Medium' },
        ],
      },
      {
        id: '1-3',
        title: 'Determining Limits with Algebraic Properties',
        sources: ['ML Foundations'],
        description: 'Apply algebraic techniques to find limits, necessary for analyzing the behavior of complex loss functions and models.',
        practiceProblems: [
          { question: 'Find lim (x->inf) of (3x^2 - x + 4)/(2x^2 + 5x - 8) to analyze model end-behavior.', difficulty: 'Medium' },
          { question: 'Calculate the limit of a piecewise activation function at a boundary point.', difficulty: 'Hard' },
        ],
      },
      {
        id: '1-4',
        title: 'Continuity and the Intermediate Value Theorem',
        sources: ['ML Foundations'],
        description: 'Define continuity and understand its importance for well-behaved functions in machine learning. Apply the Intermediate Value Theorem to guarantee the existence of solutions.',
        practiceProblems: [
          { question: 'Determine if a given activation function is continuous at all points.', difficulty: 'Medium' },
          { question: 'Use IVT to show that a loss function must have a minimum within a given parameter range.', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    unitNumber: 2,
    title: 'Differentiation: The Core of Optimization',
    description: 'Learn how the derivative, representing instantaneous rate of change, is the fundamental tool used in training machine learning models through gradient-based optimization.',
    topics: [
        {
            id: '2-1',
            title: 'Defining the Derivative as a Rate of Change',
            sources: ['Core ML'],
            description: 'Understand the derivative as the limit of the difference quotient and its role in measuring how a small change in a parameter affects a model\'s output.',
            practiceProblems: [
                { question: 'Find the derivative of a simple cost function like f(w) = w^2 using the limit definition.', difficulty: 'Medium' },
            ],
        },
        {
            id: '2-2',
            title: 'Basic Differentiation Rules for Model Building',
            sources: ['Core ML'],
            description: 'Learn the fundamental rules (Power, Constant, Sum) for differentiating the polynomial functions that form the building blocks of many models.',
            practiceProblems: [
                { question: 'Find the derivative of a polynomial regression model f(w) = 3w^4 - 5w^2 + 2.', difficulty: 'Easy' },
            ],
        },
        {
            id: '2-3',
            title: 'Product and Quotient Rules in Complex Models',
            sources: ['Core ML'],
            description: 'Learn to differentiate more complex functions that arise when combining different model components or creating normalization terms.',
            practiceProblems: [
                { question: 'Differentiate a function representing interacting features, y = (w_1*x^2+1)(w_2*x^3-1).', difficulty: 'Medium' },
                { question: 'Find the derivative of a normalized output, y = (sin(x))/(x).', difficulty: 'Medium' },
            ],
        },
    ]
  },
  {
    id: 'unit-3',
    unitNumber: 3,
    title: 'Advanced Differentiation: Building Neural Networks',
    description: 'Master the differentiation techniques required to build and train deep neural networks, from the chain rule (backpropagation) to implicit and inverse functions.',
    topics: [
        {
            id: '3-1',
            title: 'The Chain Rule: The Engine of Backpropagation',
            sources: ['Deep Learning'],
            description: 'Master the chain rule, the mathematical engine behind backpropagation, which allows for efficient gradient calculation in deep neural networks.',
            practiceProblems: [
                { question: 'Find the derivative of a simple 2-layer network activation, f(x) = sigmoid(w*x^2).', difficulty: 'Medium' },
                { question: 'Differentiate y = (w*x^3 + b)^5.', difficulty: 'Medium' },
            ],
        },
        {
            id: '3-2',
            title: 'Implicit Differentiation in Constrained Optimization',
            sources: ['Optimization'],
            description: 'Learn to find derivatives for implicitly defined functions, a technique used in advanced constrained optimization problems.',
            practiceProblems: [
                { question: 'Find dw_2/dw_1 for a constraint equation w_1^2 + w_2^2 = 1.', difficulty: 'Hard' },
            ],
        },
        {
            id: '3-3',
            title: 'Derivatives of Inverse Functions',
            sources: ['Deep Learning'],
            description: 'Find the derivative of an inverse function, which appears in various transformations and custom layer designs.',
            practiceProblems: [
                { question: 'Find the derivative of an inverse activation function like arcsin(x).', difficulty: 'Hard' },
            ],
        },
    ]
  },
  {
    id: 'unit-4',
    unitNumber: 4,
    title: 'Applications of Differentiation in ML',
    description: 'Apply derivatives to understand model behavior, including sensitivity analysis and solving related rates problems that arise in dynamic systems.',
    topics: [
        {
            id: '4-1',
            title: 'Interpreting the Derivative in ML Contexts',
            sources: ['Model Interpretation'],
            description: 'Connect the derivative to concepts like feature importance, sensitivity, and the impact of parameters on model predictions.',
            practiceProblems: [
                { question: 'A model\'s loss is L(w) = w^3 - 6w^2 + 9w. Find the rate of change of the loss at w=2.', difficulty: 'Easy' },
            ],
        },
        {
            id: '4-2',
            title: 'Related Rates in Dynamic Systems',
            sources: ['Dynamic Models'],
            description: 'Solve problems where multiple interacting parameters in a model change over time or with respect to each other.',
            practiceProblems: [
                { question: 'A spherical cell in a simulation is growing at 100 µm³/s. How fast is the radius increasing when the radius is 10 µm?', difficulty: 'Hard' },
            ],
        },
    ]
  },
  {
    id: 'unit-5',
    unitNumber: 5,
    title: 'Analyzing Model Behavior with Derivatives',
    description: 'Use derivatives to analyze and optimize machine learning models by finding optimal parameters, understanding function landscapes, and solving optimization problems.',
    topics: [
        {
            id: '5-1',
            title: 'Mean Value & Extreme Value Theorems in ML',
            sources: ['Optimization Theory'],
            description: 'Understand and apply these fundamental theorems to guarantee the existence and bounds of model optima.',
            practiceProblems: [
                { question: 'Verify the Mean Value Theorem for a cost function f(w) = w^3 on the interval [0, 2].', difficulty: 'Medium' },
            ],
        },
        {
            id: '5-2',
            title: 'First & Second Derivative Tests for Optimization',
            sources: ['Optimization'],
            description: 'Use derivatives to find minima/maxima (optimal parameters) and saddle points in a loss landscape. Use the second derivative to determine concavity (convex vs. non-convex optimization).',
            practiceProblems: [
                { question: 'Find the optimal parameters (local extrema) for the loss function L(w) = w^3 - 3w^2 - 9w + 2.', difficulty: 'Medium' },
                { question: 'Determine the convexity of the function g(x) = xe^x.', difficulty: 'Hard' },
            ],
        },
        {
            id: '5-3',
            title: 'Solving Optimization Problems',
            sources: ['Applied ML'],
            description: 'Use derivatives to solve real-world optimization problems, such as finding the optimal hyperparameters for a model.',
            practiceProblems: [
                { question: 'Find the dimensions of a rectangular data batch with maximum area that can be processed with a fixed memory budget.', difficulty: 'Hard' },
            ],
        },
    ]
  },
  {
    id: 'unit-6',
    unitNumber: 6,
    title: 'Integration: Accumulating Change and Probability',
    description: 'Introduce the integral for accumulating quantities and defining probability distributions, a cornerstone of generative models and statistical machine learning.',
    topics: [
      {
        id: '6-1',
        title: 'The Fundamental Theorem of Calculus',
        sources: ['Core ML'],
        description: 'Connect derivatives and integrals. Use the FTC to evaluate definite integrals, which are used to calculate total change or expected values.',
        practiceProblems: [
          { question: 'Evaluate the definite integral of a simple probability density function like p(x) = 2x from 0 to 1.', difficulty: 'Easy' },
        ],
      },
      {
        id: '6-2',
        title: 'Integration by Substitution (u-substitution)',
        sources: ['Statistical ML'],
        description: 'Use the reverse chain rule to find antiderivatives, a key technique for solving integrals found in Bayesian inference and probability theory.',
        practiceProblems: [
          { question: 'Integrate ∫2x * exp(x^2) dx, a common form in Gaussian distributions.', difficulty: 'Medium' },
        ],
      },
      {
        id: '6-3',
        title: 'Integration by Parts',
        sources: ['Probabilistic Models'],
        description: 'A technique for integrating products of functions, often used when calculating expected values in probabilistic models.',
        practiceProblems: [
          { question: 'Find the integral of ∫x * p(x) dx where p(x) is a probability density function, to find the expected value.', difficulty: 'Hard' },
        ],
      },
      {
        id: '6-4',
        title: 'Integration by Partial Fraction Decomposition',
        sources: ['Advanced ML'],
        description: 'A method for integrating complex rational functions that can appear in the analysis of system dynamics or control theory.',
        practiceProblems: [
          { question: 'Evaluate ∫(5x-3)/(x^2-2x-3) dx.', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-7',
    unitNumber: 7,
    title: 'Differential Equations: Modeling Dynamic Systems',
    description: 'Model dynamic systems and processes, like the training dynamics of a neural network over time, using differential equations.',
    topics: [
      {
        id: '7-1',
        title: 'Modeling with Differential Equations',
        sources: ['Dynamic Models'],
        description: 'Translate descriptions of dynamic processes into mathematical equations involving derivatives.',
        practiceProblems: [
          { question: 'Write a differential equation for "the rate of learning is proportional to the amount of material remaining to be learned."', difficulty: 'Easy' },
        ],
      },
      {
        id: '7-2',
        title: "Euler's Method for Trajectory Simulation",
        sources: ['Simulation'],
        description: 'Numerically approximate solutions to differential equations to simulate the training path or evolution of a system.',
        practiceProblems: [
          { question: "Use Euler's method with step size h=0.1 to approximate the state w(0.2) for dw/dt = w+t, w(0)=1.", difficulty: 'Hard' },
        ],
      },
      {
        id: '7-3',
        title: 'Logistic Models for Growth and Saturation',
        sources: ['Population Dynamics'],
        description: 'Study the logistic growth model, which describes phenomena like neuron activation firing rates or market adoption of a technology.',
        practiceProblems: [
          { question: 'The adoption of a new software follows dP/dt = 0.02P(1 - P/5000). What is the market saturation point (carrying capacity)?', difficulty: 'Medium' },
        ],
      },
    ],
  },
  {
    id: 'unit-8',
    unitNumber: 8,
    title: 'Applications of Integration in ML',
    description: 'Apply integration to find total accumulated values, areas under curves (like ROC curves), and path lengths in parameter space.',
    topics: [
      {
        id: '8-1',
        title: 'Finding the Area Between Curves (e.g., AUC-ROC)',
        sources: ['Model Evaluation'],
        description: 'Use definite integrals to calculate the area between curves, a technique used to find the Area Under the Curve (AUC) for metrics like the ROC curve.',
        practiceProblems: [
          { question: 'Find the area between the ROC curve of a perfect classifier (y=1) and a random classifier (y=x).', difficulty: 'Medium' },
        ],
      },
      {
        id: '8-2',
        title: 'Volumes of Revolution and High-Dimensional Space',
        sources: ['Geometric DL'],
        description: 'Calculate the volume of solids, providing an intuition for high-dimensional spaces and the properties of high-dimensional vectors.',
        practiceProblems: [
          { question: 'Find the volume of the solid generated by rotating the region bounded by a distribution p(x), x=4, and y=0 about the x-axis.', difficulty: 'Hard' },
        ],
      },
      {
        id: '8-3',
        title: 'Arc Length and Geodesic Distance',
        sources: ['Information Geometry'],
        description: 'Use integration to find the length of a curve, which is related to the concept of geodesic distance on a statistical manifold.',
        practiceProblems: [
          { question: 'Find the arc length of the curve y = (2/3)x^(3/2) from x=0 to x=3.', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-9',
    unitNumber: 9,
    title: 'Vector Calculus and Parametric Models',
    description: 'Extend calculus to vectors and parametric equations, essential for working with gradients in multi-parameter models and analyzing time-series data.',
    topics: [
      {
        id: '9-1',
        title: 'Derivatives of Parametric and Vector-Valued Functions',
        sources: ['Multivariate Calculus'],
        description: 'Calculate gradient vectors and the velocity/acceleration of parameter updates during model training.',
        practiceProblems: [
          { question: 'A model\'s parameters are defined by w1=t^2, w2=t^3-3t. Find the direction of the gradient at t=2.', difficulty: 'Medium' },
        ],
      },
      {
        id: '9-2',
        title: 'Calculus with Polar Coordinates for Feature Engineering',
        sources: ['Feature Engineering'],
        description: 'Use polar coordinates to find areas and tangent slopes, useful for creating rotation-invariant features or analyzing cyclical data.',
        practiceProblems: [
          { question: 'Find the area of one petal of the rose curve r = 3sin(2θ) which can represent cyclical feature importance.', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-10',
    unitNumber: 10,
    title: 'Infinite Sequences and Series: Taylor Series',
    description: 'Explore infinite series to approximate complex functions. This is fundamental to understanding how models like Taylor Series expansions can approximate other functions.',
    topics: [
      {
        id: '10-1',
        title: 'Convergence Tests for Series',
        sources: ['Numerical Methods'],
        description: 'Use various tests (Integral, Comparison, Ratio, etc.) to determine if an infinite series converges, ensuring that model approximations are stable.',
        practiceProblems: [
          { question: 'Does the series Σ(n=1 to inf) of 1/n^2 converge, representing a stable process?', difficulty: 'Medium' },
          { question: 'Determine if Σ(n=1 to inf) of ((-1)^n)/n converges absolutely, conditionally, or diverges.', difficulty: 'Hard' },
        ],
      },
      {
        id: '10-2',
        title: 'Taylor and Maclaurin Series Approximations',
        sources: ['Function Approximation'],
        description: 'Represent complex, non-linear functions (like activation functions or loss landscapes) with simpler polynomial approximations (Taylor series).',
        practiceProblems: [
          { question: 'Find the Maclaurin series for f(x) = e^x to approximate the exponential function.', difficulty: 'Medium' },
          { question: 'Find the second-order Taylor expansion of a loss function f(x) around a point x=1 to create a local quadratic approximation.', difficulty: 'Hard' },
        ],
      },
    ],
  },
];
