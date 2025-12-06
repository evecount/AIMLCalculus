import type { Syllabus } from '@/lib/types';

export const syllabus: Syllabus = [
  {
    id: 'unit-1',
    unitNumber: 1,
    title: 'Limits & Continuity (The Calculus of Approximation)',
    description: 'Master the mathematics of "approaching" values to build the intuition for Optimization (Gradient Descent) and Data Integrity.',
    topics: [
      {
        id: '1-1',
        title: 'Defining Limits and Using Limit Notation',
        sources: ['ML Foundations'],
        academicStandard: 'A limit describes the value f(x) approaches as x gets arbitrarily close to c. Notation: lim (x->c) f(x) = L. Key Concept: The limit exists if and only if the left-hand limit equals the right-hand limit.',
        engineersTranslation: 'This is the foundational logic of the Derivative. In Backpropagation, we cannot calculate the slope at a single point without conceptually "approaching" it from two sides to find the tangent.',
        practiceProblems: [
          { question: 'Evaluate lim (x->2) of (x^2 - 4)/(x - 2).', difficulty: 'Easy', answer: 'Factor the numerator to (x-2)(x+2), cancel (x-2), then substitute x=2 into (x+2) to get 4.' },
          { question: 'Given the graph of an activation function, find the limit as x approaches 0.', difficulty: 'Easy', answer: 'Visually inspect the y-value the function approaches from both the left and the right of x=0. If they meet, that is the limit.' },
        ],
      },
      {
        id: '1-2',
        title: 'Estimating Limit Values from Graphs',
        sources: ['ML Foundations'],
        academicStandard: 'Visual inspection. If the graph lines from the left and right meet at a specific y-value (even if there is an open circle/hole there), that y-value is the limit. Pitfall: If there is a "jump" (gap) in the line, the limit does not exist (DNE).',
        engineersTranslation: 'This is Visualizing Convergence. When training a model, you plot the Loss vs. Epochs. If the line jumps erratically, your model isn\'t converging (limit DNE). If it smooths out to a flat line, it has reached a limit (convergence).',
        practiceProblems: [
          { question: 'Use a table of values to estimate lim (x->0) of (e^x - 1)/x.', difficulty: 'Medium', answer: 'By testing values like x=0.1, 0.01, and 0.001, you will see the output approaches 1. This is the definition of the derivative of e^x at x=0.' },
        ],
      },
      {
        id: '1-3',
        title: 'Estimating Limit Values from Tables',
        sources: ['ML Foundations'],
        academicStandard: 'Given a table of x values (1.9, 1.99, 1.999) and f(x), identify the trend.',
        engineersTranslation: 'Hyperparameter Tuning. You test Learning Rates of 0.1, 0.01, 0.001 (a table) and watch the validation accuracy to see where it "limits" out.',
        practiceProblems: [],
      },
      {
        id: '1-4',
        title: 'Determining Limits Using Algebraic Properties (Limit Laws)',
        sources: ['ML Foundations'],
        academicStandard: 'Sum: lim(f+g) = lim f + lim g. Product: lim(f*g) = lim f * lim g. Constant: lim(k*f) = k * lim f.',
        engineersTranslation: 'Computational Graphs (TensorFlow/PyTorch). These libraries break complex equations into small nodes. Limit laws guarantee that computing gradients node-by-node and adding them up gives the correct total gradient.',
        practiceProblems: [
          { question: 'Find lim (x->inf) of (3x^2 - x + 4)/(2x^2 + 5x - 8) to analyze model end-behavior.', difficulty: 'Medium', answer: 'Divide all terms by the highest power (x^2). The limit becomes the ratio of the leading coefficients, which is 3/2.' },
          { question: 'Calculate the limit of a piecewise activation function at a boundary point.', difficulty: 'Hard', answer: 'Calculate the limit from the left and the right of the boundary. The overall limit exists only if the left-hand and right-hand limits are equal.' },
        ],
      },
      {
        id: '1-5',
        title: 'Determining Limits Using Direct Substitution',
        sources: ['ML Foundations'],
        academicStandard: 'If f(x) is continuous at c, just plug in c. Example: lim(x->2) (3x+1) = 3(2)+1 = 7.',
        engineersTranslation: 'Inference. Once a model is trained, running a prediction is just "Direct Substitution." You plug in the input, you get the output.',
        practiceProblems: [],
      },
      {
        id: '1-6',
        title: 'Determining Limits Using Algebraic Manipulation',
        sources: ['ML Foundations'],
        academicStandard: 'Problem: Getting 0/0 (Indeterminate Form). Solution: Factor, cancel, or rationalize to remove the "problem term" (the hole). Example: (x^2-4)/(x-2) -> (x-2)(x+2)/(x-2) -> x+2. Now plug in 2 -> 4.',
        engineersTranslation: 'Feature Engineering. If a feature (column) has 0 variance (dividing by zero in normalization), you remove or transform that column so the model doesn\'t crash.',
        practiceProblems: [],
      },
      {
        id: '1-7',
        title: 'Selecting Procedures for Determining Limits',
        sources: ['ML Foundations'],
        academicStandard: 'Strategy: Flowchart logic. 1. Try Direct Substitution. 2. If 0/0, try Factoring/Conjugates. 3. If still stuck, try approximation or L\'Hopital\'s rule (later).',
        engineersTranslation: 'Model Selection. Try a simple Linear Regression first (Direct Sub). If it fails (underfits), try a Neural Network (Complex Manipulation).',
        practiceProblems: [],
      },
      {
        id: '1-8',
        title: 'Determining Limits Using the Squeeze Theorem',
        sources: ['ML Foundations'],
        academicStandard: 'Theorem: If g(x) <= f(x) <= h(x) and lim g(x) = lim h(x) = L, then lim f(x) = L. Analogy: If two friends (g and h) walk into a room holding your hands, you (f) must also enter the room.',
        engineersTranslation: 'Loss Clipping or Gradient Clipping. We force the values to stay within a specific range to prevent the model from exploding. We "squeeze" the gradients.',
        practiceProblems: [],
      },
      {
        id: '1-9',
        title: 'Exploring Types of Discontinuities',
        sources: ['ML Foundations'],
        academicStandard: 'Types: 1. Removable (Hole): Limit exists, but f(c) is undefined or wrong. 2. Jump: Left limit != Right limit. 3. Infinite (Asymptote): Function goes to infinity.',
        engineersTranslation: 'Data Anomalies. 1. Hole: Missing data point (NaN). 2. Jump: Sudden regime shift. 3. Infinite: Exploding Gradients (NaNs in training). Identifying these is the first step in Data Cleaning.',
        practiceProblems: [],
      },
      {
        id: '1-10',
        title: 'Defining Continuity at a Point',
        sources: ['ML Foundations'],
        academicStandard: 'The 3 Rules: 1. f(c) is defined. 2. lim(x->c) f(x) exists. 3. The Limit = The Function Value.',
        engineersTranslation: 'Data Integrity / Smoothness. Activation Functions. We prefer functions like ReLU or Sigmoid because they are continuous. A broken (discontinuous) activation function breaks the chain rule in Backpropagation.',
        practiceProblems: [
          { question: 'Determine if a given activation function is continuous at all points.', difficulty: 'Medium', answer: 'An activation function is continuous if its graph can be drawn without lifting the pen. Check for any jumps, holes, or vertical asymptotes.' }
        ],
      },
      {
        id: '1-11',
        title: 'Confirming Continuity Over an Interval',
        sources: ['ML Foundations'],
        academicStandard: 'The function is continuous at every single point between [a, b]. No breaks, no holes.',
        engineersTranslation: 'Time Series Analysis. To predict stock prices or weather, we assume the underlying process is continuous over the time interval.',
        practiceProblems: [],
      },
      {
        id: '1-12',
        title: 'Removing Discontinuities',
        sources: ['ML Foundations'],
        academicStandard: 'Redefining the function at the "hole" to plug it up. If f(x) has a hole at x=2 with height 4, we define a new function g(x) where g(2)=4.',
        engineersTranslation: 'Imputation. Handling Missing Data. We "remove the discontinuity" by filling the empty cells with the average value, allowing the ML algorithm to run smoothly.',
        practiceProblems: [],
      },
      {
        id: '1-13',
        title: 'Connecting Infinite Limits and Vertical Asymptotes',
        sources: ['ML Foundations'],
        academicStandard: 'If lim(x->c) f(x) = infinity, there is a Vertical Asymptote at x=c. The graph shoots straight up or down.',
        engineersTranslation: 'The Exploding Gradient Problem. If the weights in your Neural Network grow too large during training, they hit a "Vertical Asymptote" and the model crashes (outputs NaN).',
        practiceProblems: [],
      },
      {
        id: '1-14',
        title: 'Connecting Limits at Infinity and Horizontal Asymptotes',
        sources: ['ML Foundations'],
        academicStandard: 'If lim(x->inf) f(x) = L, there is a Horizontal Asymptote at y=L. In the long run, the function settles down to value L.',
        engineersTranslation: 'Model Convergence. We want the Loss Function to have a horizontal asymptote at 0. As time -> inf (more training epochs), the error should approach a flat line (minimum error).',
        practiceProblems: [],
      },
      {
        id: '1-15',
        title: 'Working with the Intermediate Value Theorem (IVT)',
        sources: ['ML Foundations'],
        academicStandard: 'If f is continuous on [a, b] and k is between f(a) and f(b), there must be some c where f(c) = k. To go from -5 to +5 without jumping, you must cross 0.',
        engineersTranslation: 'Decision Boundaries. In classification (Cat vs. Dog), if one side of the data space is "Cat" (1) and the other is "Dog" (-1), there must be a "Decision Boundary" (0) somewhere in between where the model is unsure. IVT guarantees this boundary exists.',
        practiceProblems: [
          { question: 'Use IVT to show that a loss function must have a minimum within a given parameter range.', difficulty: 'Hard', answer: 'If the loss function is continuous and you can find two parameter values where the derivative of the loss has opposite signs, the IVT guarantees there is a point between them where the derivative is zero, indicating a local minimum or stationary point.' }
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    unitNumber: 2,
    title: 'Differentiation (The Calculus of Sensitivity)',
    description: 'Master the mechanics of "Rates of Change" to build the engine for Backpropagation (how neural networks learn).',
    topics: [
        {
            id: '2-1',
            title: 'Defining Average and Instantaneous Rates of Change',
            sources: ['Core ML'],
            academicStandard: 'Average Rate: Slope of the Secant Line between two points. (f(b) - f(a))/(b - a). Instantaneous Rate: Slope of the Tangent Line at a single point. As the two points get closer (b->a), the Average Rate becomes the Instantaneous Rate.',
            engineersTranslation: 'The Learning Signal. We start with an "Average Error" over a batch of data, but we want to know the "Instantaneous" direction to move for each specific weight to improve the model.',
            practiceProblems: [
              { question: 'Find the derivative of a simple cost function like f(w) = w^2 using the limit definition.', difficulty: 'Medium', answer: 'f\'(w) = lim(h->0) [(w+h)^2 - w^2]/h = lim(h->0) [w^2 + 2wh + h^2 - w^2]/h = lim(h->0) [2wh + h^2]/h = lim(h->0) 2w + h = 2w.' }
            ],
        },
        {
            id: '2-2',
            title: 'Defining the Derivative of a Function and Notation',
            sources: ['Core ML'],
            academicStandard: 'The derivative f\'(x) is the limit of the difference quotient: f\'(x) = lim(h->0) (f(x+h) - f(x))/h. Notation: f\'(x), dy/dx, d/dx[f(x)].',
            engineersTranslation: 'Numerical Gradients. Before automatic differentiation (AutoDiff) existed, this formula was used to "check" if the gradients calculated by code were correct (Gradient Checking). It is the fundamental "Unit Test" for ML math.',
            practiceProblems: [],
        },
        {
            id: '2-3',
            title: 'Estimating Derivatives of a Function at a Point',
            sources: ['Core ML'],
            academicStandard: 'Given a table of values or a rough graph, estimate the slope at a specific point. Method: Calculate the slope between the points immediately to the left and right (Central Difference).',
            engineersTranslation: 'Discrete Optimization. In Reinforcement Learning, we sometimes don\'t have a smooth function, just distinct "rewards." We estimate the derivative (policy gradient) based on the discrete jumps in reward we observe.',
            practiceProblems: [],
        },
        {
            id: '2-4',
            title: 'Connecting Differentiability and Continuity',
            sources: ['Core ML'],
            academicStandard: 'If a function is differentiable at x, it must be continuous. (You can\'t have a slope at a jump). Contrapositive: If it\'s distinct (broken), it\'s not differentiable. A function can be continuous but not differentiable (e.g., |x| at 0).',
            engineersTranslation: 'ReLU (Rectified Linear Unit). The most popular activation function in AI is f(x) = max(0, x). It is not differentiable at exactly 0 (a sharp corner). This is a huge theoretical issue that we "hack" in practice by arbitrarily assigning the slope at 0 to be 0 or 1.',
            practiceProblems: [],
        },
        {
            id: '2-5',
            title: 'Applying the Power Rule',
            sources: ['Core ML'],
            academicStandard: 'Rule: d/dx(x^n) = n*x^(n-1). Example: d/dx(x^3) = 3x^2.',
            engineersTranslation: 'Polynomial Regression. If you are fitting a curve y = ax^2 + bx + c, the Power Rule tells you exactly how to update a, b, and c to reduce error.',
            practiceProblems: [
              { question: 'Find the derivative of a polynomial regression model f(w) = 3w^4 - 5w^2 + 2.', difficulty: 'Easy', answer: 'Using the power rule, f\'(w) = 12w^3 - 10w.' }
            ],
        },
        {
            id: '2-6',
            title: 'Derivative Rules: Constant, Sum, Difference, Constant Multiple',
            sources: ['Core ML'],
            academicStandard: 'Linearity: The derivative of a sum is the sum of the derivatives. d/dx[f(x) + g(x)] = f\'(x) + g\'(x). d/dx[c*f(x)] = c*f\'(x).',
            engineersTranslation: 'Loss Functions. A typical Loss function is DataLoss + RegularizationLoss. Because of these rules, we can optimize Data Loss and Regularization Loss independently and sum their gradients.',
            practiceProblems: [],
        },
        {
            id: '2-7',
            title: 'Derivatives of cos(x), sin(x), e^x, and ln(x)',
            sources: ['Core ML'],
            academicStandard: 'd/dx(sin x) = cos x, d/dx(cos x) = -sin x, d/dx(e^x) = e^x, d/dx(ln x) = 1/x.',
            engineersTranslation: 'e^x: Used in Softmax (classification). ln(x): Used in Cross-Entropy Loss. The derivative 1/x means that when the model is wrong (probability near 0), the gradient becomes huge (1/0.0001), forcing the model to learn quickly.',
            practiceProblems: [],
        },
        {
            id: '2-8',
            title: 'The Product Rule',
            sources: ['Core ML'],
            academicStandard: 'Rule: d/dx[f(x)g(x)] = f(x)g\'(x) + g(x)f\'(x).',
            engineersTranslation: 'Attention Mechanisms (Transformers) & Gates (LSTMs). In modern AI, we often multiply two signals together (e.g., "Input" x "Forget Gate"). To backpropagate through this multiplication, the Product Rule is essential.',
            practiceProblems: [
              { question: 'Differentiate a function representing interacting features, y = (w_1*x^2+1)(w_2*x^3-1).', difficulty: 'Medium', answer: 'Let f(x) = w_1*x^2+1 and g(x) = w_2*x^3-1. Then f\'(x) = 2w_1x and g\'(x) = 3w_2x^2. The derivative is f\'g + fg\' = (2w_1x)(w_2*x^3-1) + (w_1*x^2+1)(3w_2x^2).' }
            ],
        },
        {
            id: '2-9',
            title: 'The Quotient Rule',
            sources: ['Core ML'],
            academicStandard: 'Rule: d/dx[f(x)/g(x)] = (g(x)f\'(x) - f(x)g\'(x))/[g(x)]^2.',
            engineersTranslation: 'Batch Normalization. When we normalize data (divide by variance), we are creating a quotient. To train a network with Batch Norm, the gradient must flow through this division using the Quotient Rule.',
            practiceProblems: [
              { question: 'Find the derivative of a normalized output, y = (sin(x))/(x).', difficulty: 'Medium', answer: 'Using the quotient rule: (x*cos(x) - sin(x)*1) / x^2.' }
            ],
        },
        {
            id: '2-10',
            title: 'Derivatives of Tangent, Cotangent, Secant, Cosecant',
            sources: ['Robotics'],
            academicStandard: 'd/dx(tan x) = sec^2 x, d/dx(cot x) = -csc^2 x, d/dx(sec x) = sec x tan x.',
            engineersTranslation: 'Geometric Deep Learning & Robotics. These are critical in Robotics (inverse kinematics) where robotic arms move in angles (tan, sec) and we need to calculate velocities (derivatives) to control motors smoothly.',
            practiceProblems: [],
        },
    ]
  },
  {
    id: 'unit-3',
    unitNumber: 3,
    title: 'Differentiation: Composite, Implicit, & Inverse (The Calculus of Deep Learning)',
    description: 'Master the Chain Rule—the single most important algorithm in Machine Learning history. Without Unit 3, "Deep Learning" is mathematically impossible.',
    topics: [
      {
        id: '3-1',
        title: 'The Chain Rule (Introduction & Practice)',
        sources: ['Deep Learning'],
        academicStandard: 'How to differentiate a "function inside a function" (f(g(x))). Formula: d/dx[f(g(x))] = f\'(g(x)) * g\'(x). "Derivative of the outside x Derivative of the inside."',
        engineersTranslation: 'Backpropagation (The "Blame Game"). A Neural Network is a massive composite function: y = Layer3(Layer2(Layer1(x))). The Chain Rule tells us to multiply the "sensitivity" of Layer 3 x Layer 2 x Layer 1 to find that value.',
        practiceProblems: [
          { question: 'Find the derivative of a simple 2-layer network activation, f(x) = sigmoid(w*x^2).', difficulty: 'Medium', answer: 'f\'(x) = sigmoid\'(w*x^2) * (2wx). The derivative of sigmoid(u) is sigmoid(u)*(1-sigmoid(u)).' },
          { question: 'Differentiate y = (w*x^3 + b)^5.', difficulty: 'Medium', answer: 'Using the chain rule: y\' = 5(w*x^3 + b)^4 * (3wx^2).' },
        ],
      },
      {
        id: '3-2',
        title: 'Implicit Differentiation',
        sources: ['Optimization'],
        academicStandard: 'Problem: Sometimes you can\'t isolate y by itself (e.g., x^2 + y^2 = 25). Method: Differentiate both sides with respect to x. Whenever you touch a y, multiply by dy/dx, then solve for dy/dx.',
        engineersTranslation: 'Decision Boundaries. Implicit differentiation allows us to calculate the normal vector to a decision boundary, which tells us how to "push" a data point across the boundary to change its classification (used in Adversarial Attacks).',
        practiceProblems: [
          { question: 'Find dw_2/dw_1 for a constraint equation w_1^2 + w_2^2 = 1.', difficulty: 'Hard', answer: 'Differentiating with respect to w_1: 2w_1 + 2w_2 * (dw_2/dw_1) = 0. Solving for dw_2/dw_1 gives -w_1/w_2.' }
        ],
      },
      {
        id: '3-3',
        title: 'Differentiating Inverse Functions',
        sources: ['Generative AI'],
        academicStandard: 'If (a, b) is on f, then (b, a) is on f^-1. Formula: (f^-1)\'(b) = 1/f\'(a). The slopes are reciprocals.',
        engineersTranslation: 'Encoding vs. Decoding (VAEs/GANs). If a small change in an image causes a huge change in the code (steep slope), then a huge change in the code will cause only a small change in the generated image (shallow slope).',
        practiceProblems: [
          { question: 'Find the derivative of an inverse activation function like arcsin(x).', difficulty: 'Hard', answer: 'The derivative of arcsin(x) is 1 / sqrt(1 - x^2).' }
        ],
      },
      {
        id: '3-4',
        title: 'Differentiating Inverse Trigonometric Functions',
        sources: ['Robust Statistics'],
        academicStandard: 'd/dx(arcsin x) = 1/sqrt(1-x^2), d/dx(arctan x) = 1/(1+x^2).',
        engineersTranslation: 'Bounded Growth. Arctan is used to squash infinite values. Its derivative is a "bell curve" shape (Cauchy distribution). This means extreme outliers have a tiny derivative, so they don\'t break the model during training.',
        practiceProblems: [],
      },
      {
        id: '3-5',
        title: 'Selecting Procedures for Calculating Derivatives',
        sources: ['Deep Learning Frameworks'],
        academicStandard: 'Looking at a messy function and deciding the "Order of Operations." Work from the "Outside In."',
        engineersTranslation: 'Computational Graphs & Parsing. This is how TensorFlow parses your code to build a graph. It looks at the structure to decide which derivative rules to apply in which order.',
        practiceProblems: [],
      },
      {
        id: '3-6',
        title: 'Calculating Higher-Order Derivatives',
        sources: ['Optimization'],
        academicStandard: 'The derivative of the derivative (f\'\'(x), f\'\'\'(x)). f\'(x) is velocity, f\'\'(x) is acceleration or concavity.',
        engineersTranslation: 'Curvature & Momentum (The Hessian Matrix). The First Derivative (Gradient) tells us which way is down. The Second Derivative (f\'\') tells us how curved the valley is. This is the logic behind optimizers like Newton\'s Method and Adam.',
        practiceProblems: [],
      },
    ]
  },
  {
    id: 'unit-4',
    unitNumber: 4,
    title: 'Contextual Applications of Differentiation (The Calculus of System Dynamics)',
    description: 'Move beyond calculating numbers to understanding physical behaviors. Learn to model "Velocity" and "Acceleration" to understand Momentum-based Optimizers (like Adam and SGD+Momentum).',
    topics: [
      {
        id: '4-1',
        title: 'Interpreting the Meaning of the Derivative in Context',
        sources: ['Model Interpretation'],
        academicStandard: 'Translating math into English sentences. Template: "At time t=5, the [noun] is increasing/decreasing at a rate of [number] [units]."',
        engineersTranslation: 'Gradient Units & Gradient Clipping. If your Loss is "Error" and your Weight is "Param Value", the Gradient dL/dw is "Error per unit of Param Value." If gradients are huge, you must lower your Learning Rate, or you will crash.',
        practiceProblems: [
          { question: 'A model\'s loss is L(w) = w^3 - 6w^2 + 9w. Find the rate of change of the loss at w=2.', difficulty: 'Easy', answer: 'L\'(w) = 3w^2 - 12w + 9. At w=2, L\'(2) = 3(4) - 12(2) + 9 = 12 - 24 + 9 = -3. The loss is decreasing.' }
        ],
      },
      {
        id: '4-2',
        title: 'Straight-Line Motion: Position, Velocity, and Acceleration',
        sources: ['Optimization'],
        academicStandard: 's(t): Position, v(t) = s\'(t): Velocity, a(t) = v\'(t) = s\'\'(t): Acceleration. Speed is |v(t)|.',
        engineersTranslation: 'The Optimization Trajectory (Momentum Optimizers). Position(s) are the current Weights. Velocity(v) is the Gradient. Acceleration(a) is the Change in Gradient. SGD with Momentum adds "Mass" to the step to roll over small bumps.',
        practiceProblems: [],
      },
      {
        id: '4-3',
        title: 'Rates of Change in Other Applied Contexts',
        sources: ['Cloud & Latency'],
        academicStandard: 'Handling non-physics problems like Marginal Cost, Population Growth, or Rate of Cooling.',
        engineersTranslation: 'Scaling Laws (Cloud Cost & Latency). C(t) is total cloud bill based on token usage. C\'(t) is "Marginal Cost per Token." If inference time is proportional to Tokens^2, the derivative (latency growth) explodes as prompts get longer.',
        practiceProblems: [],
      },
      {
        id: '4-4',
        title: 'Related Rates (Introduction & Solving)',
        sources: ['Generative AI'],
        academicStandard: 'Two variables changing at the same time, linked by an equation. Differentiate the linking equation with respect to time (t).',
        engineersTranslation: 'Coupled Systems (GANs). A Generator (G) and Discriminator (D) are in a zero-sum game. As G gets better, D gets worse. The "Rate of Improvement" of G is mathematically linked to the "Rate of Failure" of D. If one changes too fast, the system collapses.',
        practiceProblems: [
          { question: 'A spherical cell in a simulation is growing at 100 µm³/s. How fast is the radius increasing when the radius is 10 µm?', difficulty: 'Hard', answer: 'V = (4/3)πr^3. dV/dt = 4πr^2(dr/dt). 100 = 4π(10^2)(dr/dt). dr/dt = 100 / (400π) = 1/(4π) µm/s.' }
        ],
      },
      {
        id: '4-5',
        title: 'Approximating Values Using Local Linearity (Linearization)',
        sources: ['Core ML'],
        academicStandard: 'The Big Idea: "Zoom in enough, and every curve is a line." Formula: L(x) = f(a) + f\'(a)(x-a). Using the tangent line to estimate a value close to a known point.',
        engineersTranslation: 'First-Order Approximation (Gradient Descent). The entire field of Deep Learning is based on this. We assume the loss landscape is flat for just one step, take a step, then re-calculate. Gradient Descent is Local Linearity millions of times.',
        practiceProblems: [],
      },
      {
        id: '4-6',
        title: 'Using L’Hôpital’s Rule for Indeterminate Forms',
        sources: ['Numerical Stability'],
        academicStandard: 'Problem: Limit gives 0/0 or inf/inf. Solution: lim(f(x)/g(x)) = lim(f\'(x)/g\'(x)).',
        engineersTranslation: 'Resolving Ambiguity (The Softmax Function & Cross-Entropy). In classification with exponentials (e^x), we get inf/inf (Overflow) or 0/0 (Underflow). Deep Learning libraries use "Log-Sum-Exp" tricks which are algorithmic versions of L’Hôpital’s Rule.',
        practiceProblems: [],
      },
    ]
  },
  {
    id: 'unit-5',
    unitNumber: 5,
    title: 'Applying Derivatives to Analyze Functions (The Calculus of Optimization)',
    description: 'Master the art of finding "Maxima" (highest reward) and "Minima" (lowest error). This unit is the theoretical blueprint for Gradient Descent, the algorithm that trains every modern AI.',
    topics: [
      {
        id: '5-1',
        title: 'Using the Mean Value Theorem (MVT)',
        sources: ['Optimization Theory'],
        academicStandard: 'If f(x) is continuous and differentiable, there is at least one point c where the instantaneous slope equals the average slope: f\'(c) = (f(b)-f(a))/(b-a).',
        engineersTranslation: 'Guarantees of Existence (Trusting the Gradient). MVT guarantees that there exists a valid path of gradients connecting the start (random weights) and end (trained weights) states. The "average improvement" is supported by the geometry of the loss function.',
        practiceProblems: [
          { question: 'Verify the Mean Value Theorem for a cost function f(w) = w^3 on the interval [0, 2].', difficulty: 'Medium', answer: 'f\'(w) = 3w^2. Avg slope = (f(2)-f(0))/(2-0) = 8/2 = 4. Set 3c^2=4, so c = sqrt(4/3) which is in [0, 2].' }
        ],
      },
      {
        id: '5-2',
        title: 'Extreme Value Theorem (EVT), Global vs. Local Extrema',
        sources: ['Optimization'],
        academicStandard: 'EVT: If a function is continuous on a closed interval, it must have a Global Max and Min. Critical Points: where f\'(x)=0 or is undefined.',
        engineersTranslation: 'The Loss Landscape (The Non-Convex Nightmare). Global Min: perfect AI. Local Min: "good enough" version where AI gets stuck. Gradient Descent often gets trapped in Local Minima.',
        practiceProblems: [],
      },
      {
        id: '5-3',
        title: 'Determining Intervals on Which a Function is Increasing or Decreasing',
        sources: ['Optimization'],
        academicStandard: 'If f\'(x) > 0, function is Increasing. If f\'(x) < 0, function is Decreasing.',
        engineersTranslation: 'Directional Control (The Sign of the Gradient). In Gradient Descent, if the derivative is positive (+2), error is increasing. So we must go Left. Update Rule: new_weight = old_weight - (learning_rate * gradient).',
        practiceProblems: [],
      },
      {
        id: '5-4',
        title: 'Using the First Derivative Test (Finding Relative Extrema)',
        sources: ['Model Training'],
        academicStandard: 'Find Critical Points (f\'=0). Check sign of f\' on left and right. + to - : Relative Max. - to + : Relative Min.',
        engineersTranslation: 'Peak Detection (Early Stopping). We monitor validation accuracy. As long as accuracy is increasing (f\' > 0), we train. The moment it starts decreasing (f\' < 0), we stop to prevent overfitting.',
        practiceProblems: [],
      },
      {
        id: '5-5',
        title: 'Using the Candidates Test (Absolute Extrema)',
        sources: ['Hyperparameter Tuning'],
        academicStandard: 'To find Absolute Max/Min on [a, b]: Find critical points, evaluate them, and also evaluate the endpoints f(a) and f(b). Compare all values.',
        engineersTranslation: 'Boundary Conditions (Grid Search). When searching for the best learning rate between 0.001 and 0.1, the best performance might be at the edge. Always check the edges of your search space.',
        practiceProblems: [],
      },
      {
        id: '5-6',
        title: 'Concavity and Points of Inflection',
        sources: ['Optimization'],
        academicStandard: 'f\'\'(x) > 0: Concave Up. f\'\'(x) < 0: Concave Down. Inflection Point: where concavity flips.',
        engineersTranslation: 'The "Shape" of the Error (Condition Number). If f\'\' is high (steep valley), take tiny steps. If f\'\' is low (flat plain), take huge steps.',
        practiceProblems: [],
      },
      {
        id: '5-7',
        title: 'Using the Second Derivative Test to Find Extrema',
        sources: ['Optimization'],
        academicStandard: 'If f\'(c)=0: If f\'\'(c) > 0 -> Local Min. If f\'\'(c) < 0 -> Local Max. If f\'\'(c)=0 -> Test Fails.',
        engineersTranslation: 'Stability Analysis (Newton\'s Method). Second Order optimizers use f\'\' to see the curve. If f\'\' > 0 (Concave Up), the optimizer knows it\'s in a bowl and can jump straight to the bottom.',
        practiceProblems: [
          { question: 'Find the optimal parameters (local extrema) for the loss function L(w) = w^3 - 3w^2 - 9w + 2.', difficulty: 'Medium', answer: 'L\'(w) = 3w^2 - 6w - 9 = 3(w-3)(w+1). Critical points at w=3, w=-1. L\'\'(w) = 6w - 6. L\'\'(3)=12 > 0 (Local Min). L\'\'(-1)=-12 < 0 (Local Max).' },
          { question: 'Determine the convexity of the function g(x) = xe^x.', difficulty: 'Hard', answer: 'g\'(x)=e^x+xe^x. g\'\'(x)=e^x+e^x+xe^x = 2e^x+xe^x = e^x(2+x). The function is convex (concave up) where g\'\'(x) > 0, which is for x > -2.' }
        ],
      },
      {
        id: '5-8',
        title: 'Connecting f, f\', and f\'\'',
        sources: ['Model Monitoring'],
        academicStandard: 'Peaks on f -> Zeros on f\'. Inflection points on f -> Peaks on f\' -> Zeros on f\'\'.',
        engineersTranslation: 'Dashboard Metrics. f (Loss) should go down. f\' (Gradient Norm) tells us how steep learning is. f\'\' (Curvature) tells us if learning is stable. An ML engineer reads all three to diagnose a training run.',
        practiceProblems: [],
      },
      {
        id: '5-9',
        title: 'Solving Optimization Problems',
        sources: ['Applied ML'],
        academicStandard: 'Word problems about maximizing area or minimizing cost. Write primary equation, use constraints, take derivative, set to 0, solve.',
        engineersTranslation: 'The Loss Function Design. Primary Equation: Loss = (Prediction - Target)^2. Constraint: Weights cannot be too large (L2 Regularization). The computer sets the derivative to 0 via iteration.',
        practiceProblems: [
          { question: 'Find the dimensions of a rectangular data batch with maximum area that can be processed with a fixed memory budget.', difficulty: 'Hard', answer: 'Let memory be perimeter P=2L+2W. Area A=L*W. From constraint, L = P/2 - W. A(W)=(P/2 - W)W. A\'(W)=P/2 - 2W = 0. W=P/4. This gives a square batch, which maximizes area for a fixed perimeter.' }
        ],
      },
      {
        id: '5-10',
        title: 'Exploring Behaviors of Implicit Relations',
        sources: ['Geometric DL'],
        academicStandard: 'Analyzing curves that aren\'t functions. Finding vertical tangents.',
        engineersTranslation: 'Data Manifolds. Real-world data (like faces) lies on a complex, twisting surface (manifold) in high-dimensional space. Understanding the "tangent space" of these implicit surfaces is how we perform operations like "Face Interpolation".',
        practiceProblems: [],
      },
    ]
  },
  {
    id: 'unit-6',
    unitNumber: 6,
    title: 'Integration and Accumulation of Change (The Calculus of Aggregation)',
    description: 'Master the mechanics of "Accumulation." In ML, this is how we calculate Total Error, Probabilities (Area under the curve), and Metric Scores (AUC).',
    topics: [
      {
        id: '6-1',
        title: 'Exploring Accumulations of Change',
        sources: ['Reinforcement Learning'],
        academicStandard: 'If you know the rate (velocity), you can figure out how much it changed (total distance) by accumulating that rate over time. The area under the velocity graph = Total Distance.',
        engineersTranslation: 'Logging / Aggregation (Cumulative Reward). In Reinforcement Learning, an agent cares about the sum of all future rewards (integral) to decide if a move is good.',
        practiceProblems: [],
      },
      {
        id: '6-2',
        title: 'Riemann Sums (Approximating Area)',
        sources: ['Model Evaluation'],
        academicStandard: 'Approximating curved areas with rectangles (LRAM, RRAM) or trapezoids. Notation: Σ f(xi)Δx.',
        engineersTranslation: 'Discretization / Numerical Integration (AUC). To know if a classifier is good, we plot True Positive Rate vs. False Positive Rate. The "score" is the Area Under this jagged line, calculated with Riemann Sums.',
        practiceProblems: [],
      },
      {
        id: '6-3',
        title: 'The Fundamental Theorem of Calculus (FTC)',
        sources: ['Optimization Theory'],
        academicStandard: 'Part 1: d/dx ∫(a to x) f(t)dt = f(x). Part 2: ∫(a to b) f\'(x)dx = f(b) - f(a). The integral of the rate of change is the Net Change.',
        engineersTranslation: 'The "Undo" Button (Conservative Fields). FTC guarantees that if we sum up all our gradient steps, we have effectively moved from a high-loss state f(a) to a low-loss state f(b).',
        practiceProblems: [
          { question: 'Evaluate the definite integral of a simple probability density function like p(x) = 2x from 0 to 1.', difficulty: 'Easy', answer: 'The integral of 2x is x^2. Evaluated from 0 to 1, this is 1^2 - 0^2 = 1, which represents the total probability.' }
        ],
      },
      {
        id: '6-4',
        title: 'Interpreting Behavior of Accumulation Functions',
        sources: ['Statistics'],
        academicStandard: 'Analyzing F(x) = ∫(0 to x) f(t)dt. If f(t) is positive, F(x) is Increasing. If f(t) crosses zero, F(x) has a Max/Min.',
        engineersTranslation: 'State Estimation (PDF vs. CDF). f(t) is the PDF (Probability Density Function). F(x) is the CDF (Cumulative Distribution Function), "What is the chance x is less than 5?"',
        practiceProblems: [],
      },
      {
        id: '6-5',
        title: 'Applying Properties of Definite Integrals',
        sources: ['Distributed Computing'],
        academicStandard: '∫(a to b) = -∫(b to a). ∫(a to c) = ∫(a to b) + ∫(b to c).',
        engineersTranslation: 'MapReduce. To integrate a massive dataset, you split the integral across machines (Machine A calculates ∫(0 to 100), B calculates ∫(100 to 200)) and sum the results.',
        practiceProblems: [],
      },
      {
        id: '6-6',
        title: 'Finding Antiderivatives (Basic Rules)',
        sources: ['Core ML'],
        academicStandard: 'Finding the function F(x) whose derivative is f(x). Notation: ∫f(x)dx = F(x) + C. The "+C" is the constant of integration.',
        engineersTranslation: 'Reverse Engineering / Bias Terms. The Constant of Integration (C) is the mathematical equivalent of the Bias term in a neural network. It shifts the activation function up or down.',
        practiceProblems: [],
      },
      {
        id: '6-7',
        title: 'Integrating Using Substitution (U-Sub)',
        sources: ['Statistical ML'],
        academicStandard: 'When the integral looks messy (Chain Rule in reverse). Let u = inner function, find du, swap, integrate, swap back.',
        engineersTranslation: 'Feature Transformation / Kernel Methods. We define a new variable u (a feature map) to make the space linear, making the problem easier to solve. U-Sub is the manual version of what a Kernel SVM does.',
        practiceProblems: [
          { question: 'Integrate ∫2x * exp(x^2) dx, a common form in Gaussian distributions.', difficulty: 'Medium', answer: 'Let u = x^2, so du = 2x dx. The integral becomes ∫e^u du = e^u + C. Substituting back, we get e^(x^2) + C.' }
        ],
      },
      {
        id: '6-8',
        title: 'Long Division and Completing the Square',
        sources: ['Data Preprocessing'],
        academicStandard: 'Algebraic tricks to clean up a fraction to fit a known rule (usually Arctan).',
        engineersTranslation: 'Preprocessing / Normalization. Before feeding data into a model, we often have to "Complete the Square" (Statistical Whitening/PCA) to make the covariance matrix diagonal.',
        practiceProblems: [],
      },
      {
        id: '6-9',
        title: 'Using Integration by Parts',
        sources: ['Probabilistic Models'],
        academicStandard: 'Product Rule in Reverse. Formula: ∫u dv = uv - ∫v du.',
        engineersTranslation: 'Expectation Maximization (EM). Many derivations in advanced Probabilistic ML (like for VAEs) require Integration by Parts to shift a derivative from one term to another inside an expectation integral.',
        practiceProblems: [
          { question: 'Find the integral of ∫x * p(x) dx where p(x) is a probability density function, to find the expected value.', difficulty: 'Hard', answer: 'This requires Integration by Parts. Let u=x and dv=p(x)dx. Then find du and v, and apply the formula. The result gives the mean of the distribution.' }
        ],
      },
      {
        id: '6-10',
        title: 'Integrating Using Linear Partial Fractions',
        sources: ['Signal Processing'],
        academicStandard: 'Breaking a big fraction 1/((x-2)(x+3)) into small chunks A/(x-2) + B/(x+3).',
        engineersTranslation: 'Independent Component Analysis (ICA). We take a complex, mixed signal (the big fraction) and try to separate it into its independent source signals (the partial fractions).',
        practiceProblems: [
          { question: 'Evaluate ∫(5x-3)/(x^2-2x-3) dx.', difficulty: 'Hard', answer: 'Factor the denominator to (x-3)(x+1). Use partial fractions to get A/(x-3) + B/(x+1). Solve for A and B to find A=3, B=2. Integrate to get 3ln|x-3| + 2ln|x+1| + C.' }
        ],
      },
      {
        id: '6-11',
        title: 'Evaluating Improper Integrals',
        sources: ['Statistics', 'RL'],
        academicStandard: 'Integrating to Infinity (∫(1 to inf)) or across a vertical asymptote. Replace infinity with b, take the Limit as b->inf.',
        engineersTranslation: 'Convergence Tests. A valid Probability Density Function must integrate to 1 from -inf to inf. In Reinforcement Learning, we need to know the infinite sum of future rewards converges.',
        practiceProblems: [],
      },
    ]
  },
  {
    id: 'unit-7',
    unitNumber: 7,
    title: 'Differential Equations (The Calculus of Simulation)',
    description: 'Master the art of predicting the future. Differential Equations (DEs) are the rules that govern the universe. In ML, this is the cutting edge: Neural ODEs and Residual Networks (ResNets).',
    topics: [
      {
        id: '7-1',
        title: 'Modeling Situations with Differential Equations',
        sources: ['Dynamic Models'],
        academicStandard: 'Translating a sentence into an equation involving a derivative. Example: "The rate of growth of a population is proportional to its size" -> dP/dt = kP.',
        engineersTranslation: 'State Space Modeling / Latent Dynamics. We write a model for how a hidden state changes: d(Interest)/dt = a(Clicked Video) - b(Time Decay). Learning a and b is "System Identification".',
        practiceProblems: [
          { question: 'Write a differential equation for "the rate of learning is proportional to the amount of material remaining to be learned."', difficulty: 'Easy', answer: 'Let L be the total material and l(t) be the amount learned. Then d(l)/dt = k(L - l(t)). This is a model for diminishing returns in learning.' }
        ],
      },
      {
        id: '7-2',
        title: 'Verifying Solutions for Differential Equations',
        sources: ['Physics-Informed ML'],
        academicStandard: 'Given a function, differentiate it and plug it into the DE to see if it holds true.',
        engineersTranslation: 'Unit Testing / Loss Functions (PINNs). We train a Neural Network to solve a physics problem. The Loss Function includes an "Equation Error" term that forces the NN to satisfy the differential equation.',
        practiceProblems: [],
      },
      {
        id: '7-3',
        title: 'Sketching and Reasoning with Slope Fields',
        sources: ['Optimization'],
        academicStandard: 'A grid of tiny line segments representing the slope (dy/dx) at every point. You can see the solution shape without doing algebra.',
        engineersTranslation: 'Vector Fields / Visualizing Gradient Descent. The "Slope Field" is the Gradient Field. It shows which way the optimizer will step at any given point. If all arrows point to the center, the model is stable.',
        practiceProblems: [],
      },
      {
        id: '7-4',
        title: 'Approximating Solutions Using Euler’s Method',
        sources: ['Deep Learning'],
        academicStandard: 'Algorithm: y(n+1) = y(n) + h * f\'(xn, yn).',
        engineersTranslation: 'Discretization / Residual Networks (ResNets). A ResNet block is defined as: output = input + function(input). This is mathematically identical to one step of Euler\'s Method. A Deep ResNet is an Euler solver for a DE.',
        practiceProblems: [
          { question: "Use Euler's method with step size h=0.1 to approximate the state w(0.2) for dw/dt = w+t, w(0)=1.", difficulty: 'Hard', answer: 'w(0.1) ≈ w(0) + 0.1*(w(0)+0) = 1 + 0.1*1 = 1.1. Then, w(0.2) ≈ w(0.1) + 0.1*(w(0.1)+0.1) = 1.1 + 0.1*(1.1+0.1) = 1.1 + 0.12 = 1.22.' }
        ],
      },
      {
        id: '7-5',
        title: 'Separation of Variables (General & Particular Solutions)',
        sources: ['Probabilistic Models'],
        academicStandard: 'Solving dy/dx = g(x)h(y) by moving all y\'s to one side and x\'s to the other, then integrating. Use initial conditions to find the constant C.',
        engineersTranslation: 'Decoupling Systems / Independence Assumptions. In Naive Bayes, we assume variables can be "separated." This allows us to solve the system much faster.',
        practiceProblems: [],
      },
      {
        id: '7-6',
        title: 'Exponential Models (Growth and Decay)',
        sources: ['Deep Learning'],
        academicStandard: 'The equation dy/dt = ky, with solution y = Ce^(kt). Models radioactive decay, compound interest.',
        engineersTranslation: 'Positive Feedback Loops (Vanishing/Exploding Gradients). In an RNN, if the weight is >1, the gradient grows exponentially (Explosion). If <1, it decays exponentially (Vanishing). This is why we need LSTMs.',
        practiceProblems: [],
      },
      {
        id: '7-7',
        title: 'Logistic Models (Constrained Growth)',
        sources: ['Deep Learning'],
        academicStandard: 'The equation dP/dt = kP(1 - P/L). Growth is exponential at first, but slows as it hits the Carrying Capacity (L). Solution is the "S-Curve".',
        engineersTranslation: 'Saturation / The Sigmoid Activation Function. The sigmoid function is the solution to a logistic DE. We use it in binary classifiers to force the output between 0 and 1, representing a probability.',
        practiceProblems: [
          { question: 'The adoption of a new software follows dP/dt = 0.02P(1 - P/5000). What is the market saturation point (carrying capacity)?', difficulty: 'Medium', answer: 'The logistic model is dP/dt = kP(1 - P/L). Comparing the terms, the carrying capacity L is 5000 users.' }
        ],
      },
    ]
  },
  {
    id: 'unit-8',
    unitNumber: 8,
    title: 'Applications of Integration (The Calculus of Geometry)',
    description: 'Master the tools to measure "space." In ML, we rarely work in 2D or 3D; we work in 10,000D. But the rules of Integration (adding up slices) remain exactly the same.',
    topics: [
      {
        id: '8-1',
        title: 'Finding the Average Value of a Function',
        sources: ['Deep Learning'],
        academicStandard: 'Formula: Avg = (1/(b-a)) ∫(a to b) f(x)dx. If you melted the curve into a rectangular block, how deep would it be?',
        engineersTranslation: 'Normalization / Global Average Pooling (GAP). In CNNs, we have a "feature map" (2D grid of activations). To condense this, we calculate the Average Value of the entire grid. The integral is the mathematical definition of this layer.',
        practiceProblems: [],
      },
      {
        id: '8-2',
        title: 'Connecting Position, Velocity, and Acceleration',
        sources: ['Robotics'],
        academicStandard: 'Displacement = ∫v(t)dt. Distance Traveled = ∫|v(t)|dt. Velocity = v(0) + ∫a(t)dt.',
        engineersTranslation: 'State Reconstruction / Dead Reckoning in Robotics. Your robot has an accelerometer (measures a(t)). To know where it is (s(t)), you must double-integrate the signal. Small errors in a(t) accumulate into massive errors in s(t) (Drift).',
        practiceProblems: [],
      },
      {
        id: '8-3',
        title: 'Using Accumulation Functions in Context',
        sources: ['Applied ML'],
        academicStandard: 'Interpreting ∫(0 to x) f(t)dt in word problems. If r(t) is rate of oil leak, ∫(0 to 60) r(t)dt is total gallons leaked in an hour.',
        engineersTranslation: 'Total Impact Analysis / Customer LTV. We predict a user\'s "Spending Rate" curve. The integral of that curve is their predicted LTV. We make marketing decisions based on the integral (total value), not the derivative (current spend).',
        practiceProblems: [],
      },
      {
        id: '8-4',
        title: 'Finding the Area Between Curves',
        sources: ['Model Evaluation'],
        academicStandard: 'Area = ∫(Top(x) - Bottom(x))dx. If curves cross, you must split the integral. Sometimes easier to integrate sideways (Right(y) - Left(y))dy.',
        engineersTranslation: 'Discrepancy / Gap Metric (IoU & ROC Curves). In Object Detection, we use this to calculate the overlap (Intersection over Union) of predicted and truth boxes. For ROC curves, the Area Under the Curve (AUC) is good.',
        practiceProblems: [
          { question: 'Find the area between the ROC curve of a perfect classifier (y=1) and a random classifier (y=x).', difficulty: 'Medium', answer: 'The area is ∫(from 0 to 1) of (1 - x)dx. The integral of 1 is x, integral of x is x^2/2. Evaluating from 0 to 1 gives [x - x^2/2]_0^1 = (1 - 1/2) - 0 = 0.5. This area represents the performance gain over random guessing.' }
        ],
      },
      {
        id: '8-5',
        title: 'Volumes with Cross Sections',
        sources: ['Medical Imaging'],
        academicStandard: '"Slicing the Loaf." Volume = ∫Area(x)dx. You define a base shape and build 3D shapes (squares, triangles) up from it, then sum their slices.',
        engineersTranslation: '3D Reconstruction / Voxel Grids (CT/MRI). An MRI takes 2D slices. To find the Volume of a Tumor, the computer integrates the area of the tumor across all the 2D slices. This is literal "Volume by Slicing".',
        practiceProblems: [],
      },
      {
        id: '8-6',
        title: 'Volumes of Revolution (Disc & Washer Method)',
        sources: ['Generative AI'],
        academicStandard: 'Take a curve, spin it around an axis to create a 3D solid. Disc Method: V = π∫[R(x)]^2 dx. Washer Method: V = π∫(R_outer^2 - R_inner^2)dx.',
        engineersTranslation: 'Latent Space Manifolds (NeRFs). To create a 3D avatar from 2D photos, we shoot "rays" through the scene. To render a pixel, we calculate the "density" accumulated along that ray, similar to the Disc Method.',
        practiceProblems: [
          { question: 'Find the volume of the solid generated by rotating the region bounded by a distribution p(x), x=4, and y=0 about the x-axis.', difficulty: 'Hard', answer: 'This requires setting up the disc method integral: V = π ∫(from a to b) [p(x)]^2 dx. The exact value depends on the function p(x).' }
        ],
      },
      {
        id: '8-7',
        title: 'Arc Length of a Curve',
        sources: ['Optimization'],
        academicStandard: 'Length = ∫(a to b) sqrt(1 + [f\'(x)]^2)dx. The sum of millions of tiny Pythagorean triangles.',
        engineersTranslation: 'Geodesic Distance / The Path of Gradient Descent. Arc Length measures the actual distance the optimizer traveled. If Arc Length is huge but displacement is small, your Learning Rate is too high (bouncing around).',
        practiceProblems: [
          { question: 'Find the arc length of the curve y = (2/3)x^(3/2) from x=0 to x=3.', difficulty: 'Hard', answer: 'y\' = x^(1/2). (y\')^2 = x. Arc length L = ∫(from 0 to 3) sqrt(1+x)dx. Let u=1+x, du=dx. ∫sqrt(u)du = (2/3)u^(3/2). Evaluate from u=1 to u=4 to get (2/3)(8 - 1) = 14/3.' }
        ],
      },
    ]
  },
  {
    id: 'unit-9',
    unitNumber: 9,
    title: 'Parametric, Polar, & Vector Functions (The Calculus of Navigation)',
    description: 'Master the languages of High-Dimensional Space. In ML, we have thousands of inputs defining a single state. We need Vectors to describe this.',
    topics: [
      {
        id: '9-1',
        title: 'Defining and Differentiating Parametric Equations',
        sources: ['Generative AI'],
        academicStandard: 'Instead of y depending on x, both depend on a third variable t. The Derivative dy/dx = (dy/dt)/(dx/dt).',
        engineersTranslation: 'Latent Variables / StyleGAN. The image (x, y pixels) is generated by a hidden code z (the parameter). As we tweak z, the face changes. Parametric Calculus tells us how the pixels change when we nudge the latent code.',
        practiceProblems: [],
      },
      {
        id: '9-2',
        title: 'Finding Arc Lengths of Parametric Curves',
        sources: ['Robotics'],
        academicStandard: 'Length = ∫sqrt((x\'(t))^2 + (y\'(t))^2)dt. Pythagorean Theorem summed over the path.',
        engineersTranslation: 'Trajectory Cost / Robotic Motion Planning. To train a robot arm, you want the shortest path to use less energy. The Loss Function includes this Arc Length integral.',
        practiceProblems: [],
      },
      {
        id: '9-3',
        title: 'Defining and Differentiating Vector-Valued Functions',
        sources: ['Core ML'],
        academicStandard: 'A function that outputs a vector: r(t) = <x(t), y(t)>. Differentiate each component separately. v(t) = r\'(t) = <x\'(t), y\'(t)>.',
        engineersTranslation: 'The Gradient Vector (The Core of All AI). Your Model is a vector function. The Gradient is a vector pointing in the direction of steepest ascent. Update: w_new = w_old - η*v(t).',
        practiceProblems: [
          { question: 'A model\'s parameters are defined by w1=t^2, w2=t^3-3t. Find the direction of the gradient at t=2.', difficulty: 'Medium', answer: 'The velocity vector is v(t) = <2t, 3t^2-3>. At t=2, v(2) = <4, 9>. This vector indicates the direction of steepest ascent for the parameters at that time.' }
        ],
      },
      {
        id: '9-4',
        title: 'Solving Motion Problems (Vectors)',
        sources: ['NLP'],
        academicStandard: 'Given velocity vector v(t) and initial position s(0), find position at t=5 by integrating each component.',
        engineersTranslation: 'Inertial Navigation / Recurrent Neural Networks (RNNs). An RNN processes a sentence one word at a time. The "Hidden State" vector h_t is updated at every step. This is a discrete version of integrating a motion vector.',
        practiceProblems: [],
      },
      {
        id: '9-5',
        title: 'Defining Polar Coordinates and Differentiation',
        sources: ['NLP'],
        academicStandard: 'From Grid (x, y) to Radar (r, θ). x=rcosθ, y=rsinθ. Slope dy/dx is treated as a parametric equation where t=θ.',
        engineersTranslation: 'Cyclic Features / Positional Encoding (Transformers). We map a word\'s position index to a frequency (angle θ). This allows the model to learn relative distances (rotations) rather than just absolute positions.',
        practiceProblems: [],
      },
      {
        id: '9-6',
        title: 'Finding Area of Polar Regions',
        sources: ['Anomaly Detection'],
        academicStandard: 'Area = (1/2)∫(r^2)dθ. We are summing Pizza Slices (Sectors), not rectangles.',
        engineersTranslation: 'Radial Basis Functions (RBFs) & Gaussian Kernels. Many datasets (like a bullseye) can\'t be separated by a line. But in Polar Coordinates, it becomes simple vertical lines. Calculating area in these regions is crucial for Anomaly Detection.',
        practiceProblems: [
          { question: 'Find the area of one petal of the rose curve r = 3sin(2θ) which can represent cyclical feature importance.', difficulty: 'Hard', answer: 'One petal is traced from θ=0 to θ=π/2. Area = (1/2)∫(from 0 to π/2) [3sin(2θ)]^2 dθ = (9/2)∫sin^2(2θ)dθ. Use the power-reducing identity for sin^2 to solve. The answer is 9π/8.' }
        ],
      },
    ]
  },
  {
    id: 'unit-10',
    unitNumber: 10,
    title: 'Infinite Sequences and Series (The Calculus of Computation)',
    description: 'Master the art of Approximation. In ML, this is the basis of Gradient Descent (a First-Order Taylor Approximation) and Quantum Computing (Unitary Transformations).',
    topics: [
      {
        id: '10-1',
        title: 'Defining Convergent and Divergent Infinite Series',
        sources: ['ML Foundations'],
        academicStandard: 'Sequence: An ordered list of numbers. Series: The sum of that list. Convergent: The sum adds up to a specific finite number. Divergent: The sum grows to infinity or oscillates.',
        engineersTranslation: 'System Stability / Training Stability. As you train a model for infinite "epochs," does the Loss Function settle on a single value (Converge)? Or does it bounce around and get huge (Diverge)?',
        practiceProblems: [],
      },
      {
        id: '10-2',
        title: 'Working with Geometric Series',
        sources: ['Reinforcement Learning'],
        academicStandard: 'Form: a + ar + ar^2 + ... Converges only if |r|<1. Sum Formula: S = a/(1-r).',
        engineersTranslation: 'Discounted Future Value / Reinforcement Learning (The Bellman Equation). Total Reward = R0 + γR1 + γ^2R2... This is a Geometric Series. Because γ<1, the infinite sum is finite, meaning the AI can think infinite steps ahead without crashing.',
        practiceProblems: [],
      },
      {
        id: '10-3',
        title: 'The nth-Term Test for Divergence',
        sources: ['ML Foundations'],
        academicStandard: 'If the terms you are adding up don\'t approach zero, the sum must diverge. Warning: The reverse is not true!',
        engineersTranslation: 'The Bare Minimum Requirement / Gradient Magnitude. If your gradients (the adjustments to weights) aren\'t getting smaller over time, your model is not converging. It\'s a "Sanity Check."',
        practiceProblems: [],
      },
      {
        id: '10-4',
        title: 'Integral Test for Convergence',
        sources: ['Continuous Time Models'],
        academicStandard: 'If Σan looks like a function f(x), and ∫(1 to inf) f(x)dx is finite, then the series converges.',
        engineersTranslation: 'Continuous Approximation. We approximate a discrete process (SGD updates) as a continuous Stochastic Differential Equation (SDE). If the integral of the SDE converges, the training loop will also likely converge.',
        practiceProblems: [],
      },
      {
        id: '10-5',
        title: 'Harmonic Series and p-Series',
        sources: ['Optimization'],
        academicStandard: 'Harmonic: Σ(1/n) DIVERGES. p-Series: Σ(1/n^p) converges if p>1.',
        engineersTranslation: 'Decay Schedules / Learning Rate Decay. If learning rate αt = 1/t (Harmonic), you can travel an infinite distance in weight space. If αt = 1/t^2 (p-series, p=2), you can only travel a finite total distance.',
        practiceProblems: [
          { question: 'Does the series Σ(n=1 to inf) of 1/n^2 converge, representing a stable process?', difficulty: 'Medium', answer: 'Yes, this is a p-series with p=2. Since p > 1, the series converges, indicating the process is stable and the accumulated value is finite.' }
        ],
      },
      {
        id: '10-6',
        title: 'Convergence Tests (Comparison, Alternating, Ratio)',
        sources: ['Optimization'],
        academicStandard: 'Comparison: Is my series smaller than a known convergent series? Alternating: 1 - 1/2 + 1/3... converges more easily. Ratio Test: Look at the ratio of |a(n+1)/a(n)|. If <1, it converges.',
        engineersTranslation: 'Dominant Terms & Oscillations. Alternating: Momentum helps cancel out oscillating gradients. Ratio Test: This is the math behind Lipschitz Continuity. It measures how fast the function is growing (Gradient Explosion).',
        practiceProblems: [
          { question: 'Determine if Σ(n=1 to inf) of ((-1)^n)/n converges absolutely, conditionally, or diverges.', difficulty: 'Hard', answer: 'The series of absolute values is the harmonic series Σ(1/n), which diverges. However, the alternating series itself converges by the Alternating Series Test. Therefore, it converges conditionally.' }
        ],
      },
      {
        id: '10-7',
        title: 'Finding Taylor Polynomial Approximations',
        sources: ['Core ML'],
        academicStandard: 'Any smooth curve can be faked with a polynomial. Pn(x) = f(c) + f\'(c)(x-c) + (f\'\'(c)/2!)(x-c)^2...',
        engineersTranslation: 'Optimization Orders (The Heart of Optimization). Gradient Descent: Uses the 1st Order Taylor Approximation (assumes flat plane). Newton\'s Method: Uses the 2nd Order (assumes parabola).',
        practiceProblems: [
          { question: 'Find the Maclaurin series for f(x) = e^x to approximate the exponential function.', difficulty: 'Medium', answer: 'f(0)=1, f\'(0)=1, f\'\'(0)=1, etc. The series is Σ (from n=0 to inf) of x^n / n! = 1 + x + x^2/2! + x^3/3! + ...' }
        ],
      },
      {
        id: '10-8',
        title: 'Lagrange Error Bound',
        sources: ['Reinforcement Learning'],
        academicStandard: 'If I stop at term 5, how wrong is my answer? The error is determined by the next term in the sequence.',
        engineersTranslation: 'Trust Regions (TRPO). We want to update our AI, but not too much. The Lagrange Error Bound tells us how far we can step before our approximation becomes garbage. We use this to set the "Trust Region" size.',
        practiceProblems: [
          { question: 'Find the second-order Taylor expansion of a loss function f(x) around a point x=1 to create a local quadratic approximation.', difficulty: 'Hard', answer: 'The expansion is P2(x) = f(1) + f\'(1)(x-1) + (f\'\'(1)/2)(x-1)^2. You need to calculate the function value, first derivative, and second derivative at x=1.' }
        ],
      },
      {
        id: '10-9',
        title: 'Radius and Interval of Convergence',
        sources: ['Deep Learning'],
        academicStandard: 'A Power Series (Σan*x^n) only works for certain x values. Find the R such that |x-c| < R.',
        engineersTranslation: 'Operating Range / Normalization. We normalize inputs to be between -1 and 1 because many internal functions (like tanh) have Taylor Series that behave beautifully near 0, but diverge far away.',
        practiceProblems: [],
      },
      {
        id: '10-10',
        title: 'Finding Taylor or Maclaurin Series (e^x, sin x, cos x)',
        sources: ['Quantum Computing'],
        academicStandard: 'Memorize these series for e^x, sin x, cos x.',
        engineersTranslation: 'Basis Functions / Quantum Computing & Euler\'s Formula. Quantum states evolve according to e^(iHt). We calculate this with Taylor Series! e^(ix) = cos(x) + isin(x). This identity is the foundation of Unitary Rotations in Quantum Gates.',
        practiceProblems: [],
      },
    ]
  },
];
