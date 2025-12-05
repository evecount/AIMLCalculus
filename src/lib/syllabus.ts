import type { Syllabus } from '@/lib/types';

export const syllabus: Syllabus = [
  {
    id: 'unit-1',
    unitNumber: 1,
    title: 'Limits and Continuity',
    description: 'Explore the foundational concepts of calculus. Understand how limits describe function behavior and form the basis for derivatives and integrals.',
    topics: [
      {
        id: '1-1',
        title: 'Defining Limits and Using Limit Notation',
        sources: ['AP', 'Kaplan'],
        description: 'Understand the intuitive concept of a limit as an intended height of a function. Use formal notation to express limits.',
        practiceProblems: [
          { question: 'Evaluate lim (x->2) of (x^2 - 4)/(x - 2).', difficulty: 'Easy' },
          { question: 'Given the graph of f(x), find the limit as x approaches 0.', difficulty: 'Easy' },
        ],
      },
      {
        id: '1-2',
        title: 'Estimating Limit Values from Graphs and Tables',
        sources: ['AP', 'Kaplan'],
        description: 'Use graphical and numerical evidence to estimate limits. Understand one-sided limits.',
        practiceProblems: [
          { question: 'Use a table of values to estimate lim (x->0) of sin(x)/x.', difficulty: 'Medium' },
        ],
      },
      {
        id: '1-3',
        title: 'Determining Limits Using Algebraic Properties',
        sources: ['AP', 'Kaplan'],
        description: 'Apply properties of limits and algebraic techniques like factoring and rationalizing to find limits.',
        practiceProblems: [
          { question: 'Find lim (x->inf) of (3x^2 - x + 4)/(2x^2 + 5x - 8).', difficulty: 'Medium' },
          { question: 'Calculate the limit of a piecewise function at a boundary point.', difficulty: 'Hard' },
        ],
      },
      {
        id: '1-4',
        title: 'Defining Continuity and the Intermediate Value Theorem',
        sources: ['AP', 'Kaplan'],
        description: 'Define continuity at a point and over an interval. Understand and apply the Intermediate Value Theorem.',
        practiceProblems: [
          { question: 'Determine if f(x) = (x^2 - 1)/(x+1) is continuous at x=-1.', difficulty: 'Medium' },
          { question: 'Use IVT to show that f(x) = x^3 - x - 1 has a root in [1, 2].', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    unitNumber: 2,
    title: 'Differentiation: Definition and Basic Derivative Rules',
    description: 'Learn to find the instantaneous rate of change of a function, the derivative. Master the basic rules for differentiation.',
    topics: [
        {
            id: '2-1',
            title: 'Defining the Derivative and Using Derivative Notation',
            sources: ['AP', 'Kaplan'],
            description: 'Understand the derivative as the limit of the difference quotient and as the instantaneous rate of change. Use prime and Leibniz notation.',
            practiceProblems: [
                { question: 'Find the derivative of f(x) = x^2 using the limit definition.', difficulty: 'Medium' },
            ],
        },
        {
            id: '2-2',
            title: 'Power Rule, Constant Rule, Sum and Difference Rules',
            sources: ['AP', 'Kaplan'],
            description: 'Learn the fundamental rules for differentiating polynomials and other simple functions.',
            practiceProblems: [
                { question: 'Find the derivative of f(x) = 3x^4 - 5x^2 + 2.', difficulty: 'Easy' },
            ],
        },
        {
            id: '2-3',
            title: 'Product and Quotient Rules',
            sources: ['AP', 'Kaplan'],
            description: 'Learn to differentiate functions that are products or quotients of other functions.',
            practiceProblems: [
                { question: 'Differentiate y = (x^2+1)(x^3-1).', difficulty: 'Medium' },
                { question: 'Find dy/dx for y = (sin(x))/(x).', difficulty: 'Medium' },
            ],
        },
    ]
  },
  {
    id: 'unit-3',
    unitNumber: 3,
    title: 'Differentiation: Composite, Implicit, and Inverse Functions',
    description: 'Expand your differentiation toolkit to handle more complex functions, including composite, implicit, and inverse functions.',
    topics: [
        {
            id: '3-1',
            title: 'The Chain Rule',
            sources: ['AP', 'Kaplan'],
            description: 'Master the chain rule to differentiate composite functions.',
            practiceProblems: [
                { question: 'Find the derivative of f(x) = sin(x^2).', difficulty: 'Medium' },
                { question: 'Differentiate y = (x^3 + 7x)^5.', difficulty: 'Medium' },
            ],
        },
        {
            id: '3-2',
            title: 'Implicit Differentiation',
            sources: ['AP', 'Kaplan'],
            description: 'Learn how to find dy/dx for implicitly defined functions.',
            practiceProblems: [
                { question: 'Find dy/dx for the circle x^2 + y^2 = 25.', difficulty: 'Hard' },
            ],
        },
        {
            id: '3-3',
            title: 'Derivatives of Inverse Functions',
            sources: ['AP', 'Kaplan'],
            description: 'Find the derivative of an inverse function, including inverse trigonometric functions.',
            practiceProblems: [
                { question: 'Find the derivative of arcsin(x).', difficulty: 'Hard' },
            ],
        },
    ]
  },
  {
    id: 'unit-4',
    unitNumber: 4,
    title: 'Contextual Applications of Differentiation',
    description: 'Apply derivatives to solve real-world problems involving rates of change and related rates.',
    topics: [
        {
            id: '4-1',
            title: 'Interpreting the Meaning of the Derivative in Context',
            sources: ['AP', 'Kaplan'],
            description: 'Connect the derivative to concepts like velocity, acceleration, and other rates of change.',
            practiceProblems: [
                { question: 'A particle\'s position is s(t) = t^3 - 6t^2 + 9t. Find its velocity at t=2.', difficulty: 'Easy' },
            ],
        },
        {
            id: '4-2',
            title: 'Related Rates',
            sources: ['AP', 'Kaplan'],
            description: 'Solve problems where multiple quantities are changing with respect to time.',
            practiceProblems: [
                { question: 'A spherical balloon is inflated at 100 cm^3/s. How fast is the radius increasing when the radius is 10 cm?', difficulty: 'Hard' },
            ],
        },
    ]
  },
  {
    id: 'unit-5',
    unitNumber: 5,
    title: 'Applying Derivatives to Analyze Functions',
    description: 'Use derivatives to understand the behavior of functions, including finding extrema, concavity, and points of inflection.',
    topics: [
        {
            id: '5-1',
            title: 'Mean Value Theorem and Extreme Value Theorem',
            sources: ['AP', 'Kaplan'],
            description: 'Understand and apply these fundamental theorems about function behavior on an interval.',
            practiceProblems: [
                { question: 'Verify the Mean Value Theorem for f(x) = x^3 on [0, 2].', difficulty: 'Medium' },
            ],
        },
        {
            id: '5-2',
            title: 'First and Second Derivative Tests',
            sources: ['AP', 'Kaplan'],
            description: 'Use derivatives to find intervals of increase/decrease, local extrema, concavity, and inflection points.',
            practiceProblems: [
                { question: 'Find the local extrema of f(x) = x^3 - 3x^2 - 9x + 2.', difficulty: 'Medium' },
                { question: 'Determine the concavity of g(x) = xe^x.', difficulty: 'Hard' },
            ],
        },
        {
            id: '5-3',
            title: 'Optimization Problems',
            sources: ['AP', 'Kaplan'],
            description: 'Use derivatives to solve problems that involve finding the maximum or minimum value of a quantity.',
            practiceProblems: [
                { question: 'Find the dimensions of a rectangular field with maximum area that can be enclosed with 1000 feet of fencing.', difficulty: 'Hard' },
            ],
        },
    ]
  },
  {
    id: 'unit-6',
    unitNumber: 6,
    title: 'Integration and Accumulation of Change',
    description: 'Introduce the concept of the integral as the area under a curve and as the antiderivative. Master basic and advanced integration techniques.',
    topics: [
      {
        id: '6-1',
        title: 'The Fundamental Theorem of Calculus',
        sources: ['AP', 'Kaplan'],
        description: 'Connect differentiation and integration. Use the FTC to evaluate definite integrals and to define functions.',
        practiceProblems: [
          { question: 'Evaluate the definite integral of x^2 from 0 to 3.', difficulty: 'Easy' },
        ],
      },
      {
        id: '6-2',
        title: 'Integration by Substitution (u-substitution)',
        sources: ['AP', 'Kaplan'],
        description: 'Use the reverse chain rule to find antiderivatives.',
        practiceProblems: [
          { question: 'Integrate ∫2x * cos(x^2) dx.', difficulty: 'Medium' },
        ],
      },
      {
        id: '6-3',
        title: 'Integration by Parts',
        sources: ['Kaplan'],
        description: 'A technique for integrating products of functions, this is a focus area of additional techniques.',
        practiceProblems: [
          { question: 'Find the integral of ∫x * ln(x) dx.', difficulty: 'Hard' },
        ],
      },
      {
        id: '6-4',
        title: 'Integration by Partial Fraction Decomposition',
        sources: ['Kaplan'],
        description: 'A method for integrating rational functions by breaking them into simpler fractions. Another key additional technique.',
        practiceProblems: [
          { question: 'Evaluate ∫(5x-3)/(x^2-2x-3) dx.', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-7',
    unitNumber: 7,
    title: 'Differential Equations',
    description: 'Model situations involving rates of change using differential equations. Learn methods to solve them.',
    topics: [
      {
        id: '7-1',
        title: 'Modeling with Differential Equations',
        sources: ['AP', 'Kaplan'],
        description: 'Translate verbal descriptions into mathematical equations involving derivatives.',
        practiceProblems: [
          { question: 'Write a differential equation for the statement: "The rate of growth of a population is proportional to the size of the population."', difficulty: 'Easy' },
        ],
      },
      {
        id: '7-2',
        title: "Euler's Method",
        sources: ['Kaplan'],
        description: 'Numerically approximate solutions to differential equations. This is a specific focus area.',
        practiceProblems: [
          { question: "Use Euler's method with a step size of h=0.1 to approximate y(0.2) for dy/dx = x+y, y(0)=1.", difficulty: 'Hard' },
        ],
      },
      {
        id: '7-3',
        title: 'Logistic Models with Differential Equations',
        sources: ['Kaplan'],
        description: 'Study the logistic growth model, a differential equation that models growth with a carrying capacity. This is another key focus.',
        practiceProblems: [
          { question: 'A population follows dP/dt = 0.02P(1 - P/5000). What is the carrying capacity?', difficulty: 'Medium' },
        ],
      },
    ],
  },
  {
    id: 'unit-8',
    unitNumber: 8,
    title: 'Applications of Integration',
    description: 'Apply integration to find areas, volumes, and other accumulated quantities, with a special focus on arc length.',
    topics: [
      {
        id: '8-1',
        title: 'Finding the Area Between Curves',
        sources: ['AP', 'Kaplan'],
        description: 'Use definite integrals to calculate the area of a region bounded by two or more functions.',
        practiceProblems: [
          { question: 'Find the area between y=x^2 and y=x.', difficulty: 'Medium' },
        ],
      },
      {
        id: '8-2',
        title: 'Volumes with Disc, Washer, and Cross-Sectional Methods',
        sources: ['AP', 'Kaplan'],
        description: 'Calculate the volume of solids of revolution and solids with known cross-sections.',
        practiceProblems: [
          { question: 'Find the volume of the solid generated by rotating the region bounded by y=sqrt(x), x=4, and y=0 about the x-axis.', difficulty: 'Hard' },
        ],
      },
      {
        id: '8-3',
        title: 'Arc Length and Distance Traveled Along a Smooth Curve',
        sources: ['Kaplan'],
        description: 'Use integration to find the length of a curve in the plane. This is a specified focus topic.',
        practiceProblems: [
          { question: 'Find the arc length of the curve y = (2/3)x^(3/2) from x=0 to x=3.', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-9',
    unitNumber: 9,
    title: 'Parametric Equations, Polar Coordinates, and Vector-Valued Functions',
    description: 'Extend calculus concepts to new coordinate systems and vector-valued functions.',
    topics: [
      {
        id: '9-1',
        title: 'Derivatives of Parametric and Vector-Valued Functions',
        sources: ['AP', 'Kaplan'],
        description: 'Find derivatives dy/dx, and the velocity and acceleration vectors for motion along a curve.',
        practiceProblems: [
          { question: 'A curve is defined by x=t^2, y=t^3-3t. Find the slope of the tangent at t=2.', difficulty: 'Medium' },
        ],
      },
      {
        id: '9-2',
        title: 'Calculus with Polar Coordinates',
        sources: ['AP', 'Kaplan'],
        description: 'Find slopes of tangent lines and areas of regions bounded by polar curves.',
        practiceProblems: [
          { question: 'Find the area of one petal of the rose curve r = 3sin(2θ).', difficulty: 'Hard' },
        ],
      },
    ],
  },
  {
    id: 'unit-10',
    unitNumber: 10,
    title: 'Infinite Sequences and Series',
    description: 'Explore the behavior of infinite sums. Determine convergence or divergence and represent functions as power series.',
    topics: [
      {
        id: '10-1',
        title: 'Convergence Tests for Series',
        sources: ['AP', 'Kaplan'],
        description: 'Use various tests (Integral, Comparison, Ratio, Root, Alternating Series) to determine if a series converges.',
        practiceProblems: [
          { question: 'Does the series Σ(n=1 to inf) of 1/n^2 converge?', difficulty: 'Medium' },
          { question: 'Determine if Σ(n=1 to inf) of ((-1)^n)/n converges absolutely, conditionally, or diverges.', difficulty: 'Hard' },
        ],
      },
      {
        id: '10-2',
        title: 'Taylor and Maclaurin Series',
        sources: ['AP', 'Kaplan'],
        description: 'Represent functions as infinite polynomials (power series) and determine the interval of convergence.',
        practiceProblems: [
          { question: 'Find the Maclaurin series for f(x) = e^x.', difficulty: 'Medium' },
          { question: 'Find the Taylor series for f(x) = ln(x) centered at x=1.', difficulty: 'Hard' },
        ],
      },
    ],
  },
];