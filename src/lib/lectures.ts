
const unit1 = `
# Unit 1: Limits & Continuity (The Calculus of Approximation)

Master the mathematics of "approaching" values to build the intuition for Optimization (Gradient Descent) and Data Integrity.

---

### Defining Limits and Using Limit Notation
**The Academic Standard:** A limit describes the value f(x) approaches as x gets arbitrarily close to c. Notation: lim (x->c) f(x) = L. Key Concept: The limit exists if and only if the left-hand limit equals the right-hand limit.
**The Engineer's Translation:** This is the foundational logic of the Derivative. In Backpropagation, we cannot calculate the slope at a single point without conceptually "approaching" it from two sides to find the tangent.

---

### Estimating Limit Values from Graphs
**The Academic Standard:** Visual inspection. If the graph lines from the left and right meet at a specific y-value (even if there is an open circle/hole there), that y-value is the limit. Pitfall: If there is a "jump" (gap) in the line, the limit does not exist (DNE).
**The Engineer's Translation:** This is Visualizing Convergence. When training a model, you plot the Loss vs. Epochs. If the line jumps erratically, your model isn't converging (limit DNE). If it smooths out to a flat line, it has reached a limit (convergence).

---

### Estimating Limit Values from Tables
**The Academic Standard:** Given a table of x values (1.9, 1.99, 1.999) and f(x), identify the trend.
**The Engineer's Translation:** Hyperparameter Tuning. You test Learning Rates of 0.1, 0.01, 0.001 (a table) and watch the validation accuracy to see where it "limits" out.

---

### Determining Limits Using Algebraic Properties (Limit Laws)
**The Academic Standard:** Sum: lim(f+g) = lim f + lim g. Product: lim(f*g) = lim f * lim g. Constant: lim(k*f) = k * lim f.
**The Engineer's Translation:** Computational Graphs (TensorFlow/PyTorch). These libraries break complex equations into small nodes. Limit laws guarantee that computing gradients node-by-node and adding them up gives the correct total gradient.

---

### Determining Limits Using Direct Substitution
**The Academic Standard:** If f(x) is continuous at c, just plug in c. Example: lim(x->2) (3x+1) = 3(2)+1 = 7.
**The Engineer's Translation:** Inference. Once a model is trained, running a prediction is just "Direct Substitution." You plug in the input, you get the output.

---

### Determining Limits Using Algebraic Manipulation
**The Academic Standard:** Problem: Getting 0/0 (Indeterminate Form). Solution: Factor, cancel, or rationalize to remove the "problem term" (the hole). Example: (x^2-4)/(x-2) -> (x-2)(x+2)/(x-2) -> x+2. Now plug in 2 -> 4.
**The Engineer's Translation:** Feature Engineering. If a feature (column) has 0 variance (dividing by zero in normalization), you remove or transform that column so the model doesn't crash.

---

### Selecting Procedures for Determining Limits
**The Academic Standard:** Strategy: Flowchart logic. 1. Try Direct Substitution. 2. If 0/0, try Factoring/Conjugates. 3. If still stuck, try approximation or L'Hopital's rule (later).
**The Engineer's Translation:** Model Selection. Try a simple Linear Regression first (Direct Sub). If it fails (underfits), try a Neural Network (Complex Manipulation).

---

### Determining Limits Using the Squeeze Theorem
**The Academic Standard:** Theorem: If g(x) <= f(x) <= h(x) and lim g(x) = lim h(x) = L, then lim f(x) = L. Analogy: If two friends (g and h) walk into a room holding your hands, you (f) must also enter the room.
**The Engineer's Translation:** Loss Clipping or Gradient Clipping. We force the values to stay within a specific range to prevent the model from exploding. We "squeeze" the gradients.

---

### Exploring Types of Discontinuities
**The Academic Standard:** Types: 1. Removable (Hole): Limit exists, but f(c) is undefined or wrong. 2. Jump: Left limit != Right limit. 3. Infinite (Asymptote): Function goes to infinity.
**The Engineer's Translation:** Data Anomalies. 1. Hole: Missing data point (NaN). 2. Jump: Sudden regime shift. 3. Infinite: Exploding Gradients (NaNs in training). Identifying these is the first step in Data Cleaning.

---

### Defining Continuity at a Point
**The Academic Standard:** The 3 Rules: 1. f(c) is defined. 2. lim(x->c) f(x) exists. 3. The Limit = The Function Value.
**The Engineer's Translation:** Data Integrity / Smoothness. Activation Functions. We prefer functions like ReLU or Sigmoid because they are continuous. A broken (discontinuous) activation function breaks the chain rule in Backpropagation.

---

### Confirming Continuity Over an Interval
**The Academic Standard:** The function is continuous at every single point between [a, b]. No breaks, no holes.
**The Engineer's Translation:** Time Series Analysis. To predict stock prices or weather, we assume the underlying process is continuous over the time interval.

---

### Removing Discontinuities
**The Academic Standard:** Redefining the function at the "hole" to plug it up. If f(x) has a hole at x=2 with height 4, we define a new function g(x) where g(2)=4.
**The Engineer's Translation:** Imputation. Handling Missing Data. We "remove the discontinuity" by filling the empty cells with the average value, allowing the ML algorithm to run smoothly.

---

### Connecting Infinite Limits and Vertical Asymptotes
**The Academic Standard:** If lim(x->c) f(x) = infinity, there is a Vertical Asymptote at x=c. The graph shoots straight up or down.
**The Engineer's Translation:** The Exploding Gradient Problem. If the weights in your Neural Network grow too large during training, they hit a "Vertical Asymptote" and the model crashes (outputs NaN).

---

### Connecting Limits at Infinity and Horizontal Asymptotes
**The Academic Standard:** If lim(x->inf) f(x) = L, there is a Horizontal Asymptote at y=L. In the long run, the function settles down to value L.
**The Engineer's Translation:** Model Convergence. We want the Loss Function to have a horizontal asymptote at 0. As time -> inf (more training epochs), the error should approach a flat line (minimum error).

---

### Working with the Intermediate Value Theorem (IVT)
**The Academic Standard:** If f is continuous on [a, b] and k is between f(a) and f(b), there must be some c where f(c) = k. To go from -5 to +5 without jumping, you must cross 0.
**The Engineer's Translation:** Decision Boundaries. In classification (Cat vs. Dog), if one side of the data space is "Cat" (1) and the other is "Dog" (-1), there must be a "Decision Boundary" (0) somewhere in between where the model is unsure. IVT guarantees this boundary exists.
`;

const unit2 = `
# Unit 2: Differentiation (The Calculus of Sensitivity)

Master the mechanics of "Rates of Change" to build the engine for Backpropagation (how neural networks learn).

---

### Defining Average and Instantaneous Rates of Change
**The Academic Standard:** Average Rate: Slope of the Secant Line between two points. (f(b) - f(a))/(b - a). Instantaneous Rate: Slope of the Tangent Line at a single point. As the two points get closer (b->a), the Average Rate becomes the Instantaneous Rate.
**The Engineer's Translation:** The Learning Signal. We start with an "Average Error" over a batch of data, but we want to know the "Instantaneous" direction to move for each specific weight to improve the model.

---

### Defining the Derivative of a Function and Notation
**The Academic Standard:** The derivative f'(x) is the limit of the difference quotient: f'(x) = lim(h->0) (f(x+h) - f(x))/h. Notation: f'(x), dy/dx, d/dx[f(x)].
**The Engineer's Translation:** Numerical Gradients. Before automatic differentiation (AutoDiff) existed, this formula was used to "check" if the gradients calculated by code were correct (Gradient Checking). It is the fundamental "Unit Test" for ML math.

---

### Estimating Derivatives of a Function at a Point
**The Academic Standard:** Given a table of values or a rough graph, estimate the slope at a specific point. Method: Calculate the slope between the points immediately to the left and right (Central Difference).
**The Engineer's Translation:** Discrete Optimization. In Reinforcement Learning, we sometimes don't have a smooth function, just distinct "rewards." We estimate the derivative (policy gradient) based on the discrete jumps in reward we observe.

---

### Connecting Differentiability and Continuity
**The Academic Standard:** If a function is differentiable at x, it must be continuous. (You can't have a slope at a jump). Contrapositive: If it's distinct (broken), it's not differentiable. A function can be continuous but not differentiable (e.g., |x| at 0).
**The Engineer's Translation:** ReLU (Rectified Linear Unit). The most popular activation function in AI is f(x) = max(0, x). It is not differentiable at exactly 0 (a sharp corner). This is a huge theoretical issue that we "hack" in practice by arbitrarily assigning the slope at 0 to be 0 or 1.

---

### Applying the Power Rule
**The Academic Standard:** Rule: d/dx(x^n) = n*x^(n-1). Example: d/dx(x^3) = 3x^2.
**The Engineer's Translation:** Polynomial Regression. If you are fitting a curve y = ax^2 + bx + c, the Power Rule tells you exactly how to update a, b, and c to reduce error.

---

### Derivative Rules: Constant, Sum, Difference, Constant Multiple
**The Academic Standard:** Linearity: The derivative of a sum is the sum of the derivatives. d/dx[f(x) + g(x)] = f'(x) + g'(x). d/dx[c*f(x)] = c*f'(x).
**The Engineer's Translation:** Loss Functions. A typical Loss function is DataLoss + RegularizationLoss. Because of these rules, we can optimize Data Loss and Regularization Loss independently and sum their gradients.

---

### Derivatives of cos(x), sin(x), e^x, and ln(x)
**The Academic Standard:** d/dx(sin x) = cos x, d/dx(cos x) = -sin x, d/dx(e^x) = e^x, d/dx(ln x) = 1/x.
**The Engineer's Translation:** e^x: Used in Softmax (classification). ln(x): Used in Cross-Entropy Loss. The derivative 1/x means that when the model is wrong (probability near 0), the gradient becomes huge (1/0.0001), forcing the model to learn quickly.

---

### The Product Rule
**The Academic Standard:** Rule: d/dx[f(x)g(x)] = f(x)g'(x) + g(x)f'(x).
**The Engineer's Translation:** Attention Mechanisms (Transformers) & Gates (LSTMs). In modern AI, we often multiply two signals together (e.g., "Input" x "Forget Gate"). To backpropagate through this multiplication, the Product Rule is essential.

---

### The Quotient Rule
**The Academic Standard:** Rule: d/dx[f(x)/g(x)] = (g(x)f'(x) - f(x)g'(x))/[g(x)]^2.
**The Engineer's Translation:** Batch Normalization. When we normalize data (divide by variance), we are creating a quotient. To train a network with Batch Norm, the gradient must flow through this division using the Quotient Rule.

---

### Derivatives of Tangent, Cotangent, Secant, Cosecant
**The Academic Standard:** d/dx(tan x) = sec^2 x, d/dx(cot x) = -csc^2 x, d/dx(sec x) = sec x tan x.
**The Engineer's Translation:** Geometric Deep Learning & Robotics. These are critical in Robotics (inverse kinematics) where robotic arms move in angles (tan, sec) and we need to calculate velocities (derivatives) to control motors smoothly.
`;

const unit3 = `
# Unit 3: Differentiation: Composite, Implicit, & Inverse (The Calculus of Deep Learning)

Master the Chain Rule—the single most important algorithm in Machine Learning history. Without Unit 3, "Deep Learning" is mathematically impossible.

---

### The Chain Rule (Introduction & Practice)
**The Academic Standard:** How to differentiate a "function inside a function" (f(g(x))). Formula: d/dx[f(g(x))] = f'(g(x)) * g'(x). "Derivative of the outside x Derivative of the inside."
**The Engineer's Translation:** Backpropagation (The "Blame Game"). A Neural Network is a massive composite function: y = Layer3(Layer2(Layer1(x))). The Chain Rule tells us to multiply the "sensitivity" of Layer 3 x Layer 2 x Layer 1 to find that value.

---

### Implicit Differentiation
**The Academic Standard:** Problem: Sometimes you can't isolate y by itself (e.g., x^2 + y^2 = 25). Method: Differentiate both sides with respect to x. Whenever you touch a y, multiply by dy/dx, then solve for dy/dx.
**The Engineer's Translation:** Decision Boundaries. Implicit differentiation allows us to calculate the normal vector to a decision boundary, which tells us how to "push" a data point across the boundary to change its classification (used in Adversarial Attacks).

---

### Differentiating Inverse Functions
**The Academic Standard:** If (a, b) is on f, then (b, a) is on f^-1. Formula: (f^-1)'(b) = 1/f'(a). The slopes are reciprocals.
**The Engineer's Translation:** Encoding vs. Decoding (VAEs/GANs). If a small change in an image causes a huge change in the code (steep slope), then a huge change in the code will cause only a small change in the generated image (shallow slope).

---

### Differentiating Inverse Trigonometric Functions
**The Academic Standard:** d/dx(arcsin x) = 1/sqrt(1-x^2), d/dx(arctan x) = 1/(1+x^2).
**The Engineer's Translation:** Bounded Growth. Arctan is used to squash infinite values. Its derivative is a "bell curve" shape (Cauchy distribution). This means extreme outliers have a tiny derivative, so they don't break the model during training.

---

### Selecting Procedures for Calculating Derivatives
**The Academic Standard:** Looking at a messy function and deciding the "Order of Operations." Work from the "Outside In."
**The Engineer's Translation:** Computational Graphs & Parsing. This is how TensorFlow parses your code to build a graph. It looks at the structure to decide which derivative rules to apply in which order.

---

### Calculating Higher-Order Derivatives
**The Academic Standard:** The derivative of the derivative (f''(x), f'''(x)). f'(x) is velocity, f''(x) is acceleration or concavity.
**The Engineer's Translation:** Curvature & Momentum (The Hessian Matrix). The First Derivative (Gradient) tells us which way is down. The Second Derivative (f'') tells us how curved the valley is. This is the logic behind optimizers like Newton's Method and Adam.
`;

const unit4 = `
# Unit 4: Contextual Applications of Differentiation (The Calculus of System Dynamics)

Move beyond calculating numbers to understanding physical behaviors. Learn to model "Velocity" and "Acceleration" to understand Momentum-based Optimizers (like Adam and SGD+Momentum).

---

### Interpreting the Meaning of the Derivative in Context
**The Academic Standard:** Translating math into English sentences. Template: "At time t=5, the [noun] is increasing/decreasing at a rate of [number] [units]."
**The Engineer's Translation:** Gradient Units & Gradient Clipping. If your Loss is "Error" and your Weight is "Param Value", the Gradient dL/dw is "Error per unit of Param Value." If gradients are huge, you must lower your Learning Rate, or you will crash.

---

### Straight-Line Motion: Position, Velocity, and Acceleration
**The Academic Standard:** s(t): Position, v(t) = s'(t): Velocity, a(t) = v'(t) = s''(t): Acceleration. Speed is |v(t)|.
**The Engineer's Translation:** The Optimization Trajectory (Momentum Optimizers). Position(s) are the current Weights. Velocity(v) is the Gradient. Acceleration(a) is the Change in Gradient. SGD with Momentum adds "Mass" to the step to roll over small bumps.

---

### Rates of Change in Other Applied Contexts
**The Academic Standard:** Handling non-physics problems like Marginal Cost, Population Growth, or Rate of Cooling.
**The Engineer's Translation:** Scaling Laws (Cloud Cost & Latency). C(t) is total cloud bill based on token usage. C'(t) is "Marginal Cost per Token." If inference time is proportional to Tokens^2, the derivative (latency growth) explodes as prompts get longer.

---

### Related Rates (Introduction & Solving)
**The Academic Standard:** Two variables changing at the same time, linked by an equation. Differentiate the linking equation with respect to time (t).
**The Engineer's Translation:** Coupled Systems (GANs). A Generator (G) and Discriminator (D) are in a zero-sum game. As G gets better, D gets worse. The "Rate of Improvement" of G is mathematically linked to the "Rate of Failure" of D. If one changes too fast, the system collapses.

---

### Approximating Values Using Local Linearity (Linearization)
**The Academic Standard:** The Big Idea: "Zoom in enough, and every curve is a line." Formula: L(x) = f(a) + f'(a)(x-a). Using the tangent line to estimate a value close to a known point.
**The Engineer's Translation:** First-Order Approximation (Gradient Descent). The entire field of Deep Learning is based on this. We assume the loss landscape is flat for just one step, take a step, then re-calculate. Gradient Descent is Local Linearity millions of times.

---

### Using L’Hôpital’s Rule for Indeterminate Forms
**The Academic Standard:** Problem: Limit gives 0/0 or inf/inf. Solution: lim(f(x)/g(x)) = lim(f'(x)/g'(x)).
**The Engineer's Translation:** Resolving Ambiguity (The Softmax Function & Cross-Entropy). In classification with exponentials (e^x), we get inf/inf (Overflow) or 0/0 (Underflow). Deep Learning libraries use "Log-Sum-Exp" tricks which are algorithmic versions of L’Hôpital’s Rule.
`;

const unit5 = `
# Unit 5: Applying Derivatives to Analyze Functions (The Calculus of Optimization)

Master the art of finding "Maxima" (highest reward) and "Minima" (lowest error). This unit is the theoretical blueprint for Gradient Descent, the algorithm that trains every modern AI.

---

### Using the Mean Value Theorem (MVT)
**The Academic Standard:** If f(x) is continuous and differentiable, there is at least one point c where the instantaneous slope equals the average slope: f'(c) = (f(b)-f(a))/(b-a).
**The Engineer's Translation:** Guarantees of Existence (Trusting the Gradient). MVT guarantees that there exists a valid path of gradients connecting the start (random weights) and end (trained weights) states. The "average improvement" is supported by the geometry of the loss function.

---

### Extreme Value Theorem (EVT), Global vs. Local Extrema
**The Academic Standard:** EVT: If a function is continuous on a closed interval, it must have a Global Max and Min. Critical Points: where f'(x)=0 or is undefined.
**The Engineer's Translation:** The Loss Landscape (The Non-Convex Nightmare). Global Min: perfect AI. Local Min: "good enough" version where AI gets stuck. Gradient Descent often gets trapped in Local Minima.

---

### Determining Intervals on Which a Function is Increasing or Decreasing
**The Academic Standard:** If f'(x) > 0, function is Increasing. If f'(x) < 0, function is Decreasing.
**The Engineer's Translation:** Directional Control (The Sign of the Gradient). In Gradient Descent, if the derivative is positive (+2), error is increasing. So we must go Left. Update Rule: new_weight = old_weight - (learning_rate * gradient).

---

### Using the First Derivative Test (Finding Relative Extrema)
**The Academic Standard:** Find Critical Points (f'=0). Check sign of f' on left and right. + to - : Relative Max. - to + : Relative Min.
**The Engineer's Translation:** Peak Detection (Early Stopping). We monitor validation accuracy. As long as accuracy is increasing (f' > 0), we train. The moment it starts decreasing (f' < 0), we stop to prevent overfitting.

---

### Using the Candidates Test (Absolute Extrema)
**The Academic Standard:** To find Absolute Max/Min on [a, b]: Find critical points, evaluate them, and also evaluate the endpoints f(a) and f(b). Compare all values.
**The Engineer's Translation:** Boundary Conditions (Grid Search). When searching for the best learning rate between 0.001 and 0.1, the best performance might be at the edge. Always check the edges of your search space.

---

### Concavity and Points of Inflection
**The Academic Standard:** f''(x) > 0: Concave Up. f''(x) < 0: Concave Down. Inflection Point: where concavity flips.
**The Engineer's Translation:** The "Shape" of the Error (Condition Number). If f'' is high (steep valley), take tiny steps. If f'' is low (flat plain), take huge steps.

---

### Using the Second Derivative Test to Find Extrema
**The Academic Standard:** If f'(c)=0: If f''(c) > 0 -> Local Min. If f''(c) < 0 -> Local Max. If f''(c)=0 -> Test Fails.
**The Engineer's Translation:** Stability Analysis (Newton's Method). Second Order optimizers use f'' to see the curve. If f'' > 0 (Concave Up), the optimizer knows it's in a bowl and can jump straight to the bottom.

---

### Connecting f, f', and f''
**The Academic Standard:** Peaks on f -> Zeros on f'. Inflection points on f -> Peaks on f' -> Zeros on f''.
**The Engineer's Translation:** Dashboard Metrics. f (Loss) should go down. f' (Gradient Norm) tells us how steep learning is. f'' (Curvature) tells us if learning is stable. An ML engineer reads all three to diagnose a training run.

---

### Solving Optimization Problems
**The Academic Standard:** Word problems about maximizing area or minimizing cost. Write primary equation, use constraints, take derivative, set to 0, solve.
**The Engineer's Translation:** The Loss Function Design. Primary Equation: Loss = (Prediction - Target)^2. Constraint: Weights cannot be too large (L2 Regularization). The computer sets the derivative to 0 via iteration.

---

### Exploring Behaviors of Implicit Relations
**The Academic Standard:** Analyzing curves that aren't functions. Finding vertical tangents.
**The Engineer's Translation:** Data Manifolds. Real-world data (like faces) lies on a complex, twisting surface (manifold) in high-dimensional space. Understanding the "tangent space" of these implicit surfaces is how we perform operations like "Face Interpolation".
`;

const unit6 = `
# Unit 6: Integration and Accumulation of Change (The Calculus of Aggregation)

Master the mechanics of "Accumulation." In ML, this is how we calculate Total Error, Probabilities (Area under the curve), and Metric Scores (AUC).

---

### Exploring Accumulations of Change
**The Academic Standard:** If you know the rate (velocity), you can figure out how much it changed (total distance) by accumulating that rate over time. The area under the velocity graph = Total Distance.
**The Engineer's Translation:** Logging / Aggregation (Cumulative Reward). In Reinforcement Learning, an agent cares about the sum of all future rewards (integral) to decide if a move is good.

---

### Riemann Sums (Approximating Area)
**The Academic Standard:** Approximating curved areas with rectangles (LRAM, RRAM) or trapezoids. Notation: Σ f(xi)Δx.
**The Engineer's Translation:** Discretization / Numerical Integration (AUC). To know if a classifier is good, we plot True Positive Rate vs. False Positive Rate. The "score" is the Area Under this jagged line, calculated with Riemann Sums.

---

### The Fundamental Theorem of Calculus (FTC)
**The Academic Standard:** Part 1: d/dx ∫(a to x) f(t)dt = f(x). Part 2: ∫(a to b) f'(x)dx = f(b) - f(a). The integral of the rate of change is the Net Change.
**The Engineer's Translation:** The "Undo" Button (Conservative Fields). FTC guarantees that if we sum up all our gradient steps, we have effectively moved from a high-loss state f(a) to a low-loss state f(b).

---

### Interpreting Behavior of Accumulation Functions
**The Academic Standard:** Analyzing F(x) = ∫(0 to x) f(t)dt. If f(t) is positive, F(x) is Increasing. If f(t) crosses zero, F(x) has a Max/Min.
**The Engineer's Translation:** State Estimation (PDF vs. CDF). f(t) is the PDF (Probability Density Function). F(x) is the CDF (Cumulative Distribution Function), "What is the chance x is less than 5?"

---

### Applying Properties of Definite Integrals
**The Academic Standard:** ∫(a to b) = -∫(b to a). ∫(a to c) = ∫(a to b) + ∫(b to c).
**The Engineer's Translation:** MapReduce. To integrate a massive dataset, you split the integral across machines (Machine A calculates ∫(0 to 100), B calculates ∫(100 to 200)) and sum the results.

---

### Finding Antiderivatives (Basic Rules)
**The Academic Standard:** Finding the function F(x) whose derivative is f(x). Notation: ∫f(x)dx = F(x) + C. The "+C" is the constant of integration.
**The Engineer's Translation:** Reverse Engineering / Bias Terms. The Constant of Integration (C) is the mathematical equivalent of the Bias term in a neural network. It shifts the activation function up or down.

---

### Integrating Using Substitution (U-Sub)
**The Academic Standard:** When the integral looks messy (Chain Rule in reverse). Let u = inner function, find du, swap, integrate, swap back.
**The Engineer's Translation:** Feature Transformation / Kernel Methods. We define a new variable u (a feature map) to make the space linear, making the problem easier to solve. U-Sub is the manual version of what a Kernel SVM does.

---

### Long Division and Completing the Square
**The Academic Standard:** Algebraic tricks to clean up a fraction to fit a known rule (usually Arctan).
**The Engineer's Translation:** Preprocessing / Normalization. Before feeding data into a model, we often have to "Complete the Square" (Statistical Whitening/PCA) to make the covariance matrix diagonal.

---

### Using Integration by Parts
**The Academic Standard:** Product Rule in Reverse. Formula: ∫u dv = uv - ∫v du.
**The Engineer's Translation:** Expectation Maximization (EM). Many derivations in advanced Probabilistic ML (like for VAEs) require Integration by Parts to shift a derivative from one term to another inside an expectation integral.

---

### Integrating Using Linear Partial Fractions
**The Academic Standard:** Breaking a big fraction 1/((x-2)(x+3)) into small chunks A/(x-2) + B/(x+3).
**The Engineer's Translation:** Independent Component Analysis (ICA). We take a complex, mixed signal (the big fraction) and try to separate it into its independent source signals (the partial fractions).

---

### Evaluating Improper Integrals
**The Academic Standard:** Integrating to Infinity (∫(1 to inf)) or across a vertical asymptote. Replace infinity with b, take the Limit as b->inf.
**The Engineer's Translation:** Convergence Tests. A valid Probability Density Function must integrate to 1 from -inf to inf. In Reinforcement Learning, we need to know the infinite sum of future rewards converges.
`;

const unit7 = `
# Unit 7: Differential Equations (The Calculus of Simulation)

Master the art of predicting the future. Differential Equations (DEs) are the rules that govern the universe. In ML, this is the cutting edge: Neural ODEs and Residual Networks (ResNets).

---

### Modeling Situations with Differential Equations
**The Academic Standard:** Translating a sentence into an equation involving a derivative. Example: "The rate of growth of a population is proportional to its size" -> dP/dt = kP.
**The Engineer's Translation:** State Space Modeling / Latent Dynamics. We write a model for how a hidden state changes: d(Interest)/dt = a(Clicked Video) - b(Time Decay). Learning a and b is "System Identification".

---

### Verifying Solutions for Differential Equations
**The Academic Standard:** Given a function, differentiate it and plug it into the DE to see if it holds true.
**The Engineer's Translation:** Unit Testing / Loss Functions (PINNs). We train a Neural Network to solve a physics problem. The Loss Function includes an "Equation Error" term that forces the NN to satisfy the differential equation.

---

### Sketching and Reasoning with Slope Fields
**The Academic Standard:** A grid of tiny line segments representing the slope (dy/dx) at every point. You can see the solution shape without doing algebra.
**The Engineer's Translation:** Vector Fields / Visualizing Gradient Descent. The "Slope Field" is the Gradient Field. It shows which way the optimizer will step at any given point. If all arrows point to the center, the model is stable.

---

### Approximating Solutions Using Euler’s Method
**The Academic Standard:** Algorithm: y(n+1) = y(n) + h * f'(xn, yn).
**The Engineer's Translation:** Discretization / Residual Networks (ResNets). A ResNet block is defined as: output = input + function(input). This is mathematically identical to one step of Euler's Method. A Deep ResNet is an Euler solver for a DE.

---

### Separation of Variables (General & Particular Solutions)
**The Academic Standard:** Solving dy/dx = g(x)h(y) by moving all y's to one side and x's to the other, then integrating. Use initial conditions to find the constant C.
**The Engineer's Translation:** Decoupling Systems / Independence Assumptions. In Naive Bayes, we assume variables can be "separated." This allows us to solve the system much faster.

---

### Exponential Models (Growth and Decay)
**The Academic Standard:** The equation dy/dt = ky, with solution y = Ce^(kt). Models radioactive decay, compound interest.
**The Engineer's Translation:** Positive Feedback Loops (Vanishing/Exploding Gradients). In an RNN, if the weight is >1, the gradient grows exponentially (Explosion). If <1, it decays exponentially (Vanishing). This is why we need LSTMs.

---

### Logistic Models (Constrained Growth)
**The Academic Standard:** The equation dP/dt = kP(1 - P/L). Growth is exponential at first, but slows as it hits the Carrying Capacity (L). Solution is the "S-Curve".
**The Engineer's Translation:** Saturation / The Sigmoid Activation Function. The sigmoid function is the solution to a logistic DE. We use it in binary classifiers to force the output between 0 and 1, representing a probability.
`;

const unit8 = `
# Unit 8: Applications of Integration (The Calculus of Geometry)

Master the tools to measure "space." In ML, we rarely work in 2D or 3D; we work in 10,000D. But the rules of Integration (adding up slices) remain exactly the same.

---

### Finding the Average Value of a Function
**The Academic Standard:** Formula: Avg = (1/(b-a)) ∫(a to b) f(x)dx. If you melted the curve into a rectangular block, how deep would it be?
**The Engineer's Translation:** Normalization / Global Average Pooling (GAP). In CNNs, we have a "feature map" (2D grid of activations). To condense this, we calculate the Average Value of the entire grid. The integral is the mathematical definition of this layer.

---

### Connecting Position, Velocity, and Acceleration
**The Academic Standard:** Displacement = ∫v(t)dt. Distance Traveled = ∫|v(t)|dt. Velocity = v(0) + ∫a(t)dt.
**The Engineer's Translation:** State Reconstruction / Dead Reckoning in Robotics. Your robot has an accelerometer (measures a(t)). To know where it is (s(t)), you must double-integrate the signal. Small errors in a(t) accumulate into massive errors in s(t) (Drift).

---

### Using Accumulation Functions in Context
**The Academic Standard:** Interpreting ∫(0 to x) f(t)dt in word problems. If r(t) is rate of oil leak, ∫(0 to 60) r(t)dt is total gallons leaked in an hour.
**The Engineer's Translation:** Total Impact Analysis / Customer LTV. We predict a user's "Spending Rate" curve. The integral of that curve is their predicted LTV. We make marketing decisions based on the integral (total value), not the derivative (current spend).

---

### Finding the Area Between Curves
**The Academic Standard:** Area = ∫(Top(x) - Bottom(x))dx. If curves cross, you must split the integral. Sometimes easier to integrate sideways (Right(y) - Left(y))dy.
**The Engineer's Translation:** Discrepancy / Gap Metric (IoU & ROC Curves). In Object Detection, we use this to calculate the overlap (Intersection over Union) of predicted and truth boxes. For ROC curves, the Area Under the Curve (AUC) is good.

---

### Volumes with Cross Sections
**The Academic Standard:** "Slicing the Loaf." Volume = ∫Area(x)dx. You define a base shape and build 3D shapes (squares, triangles) up from it, then sum their slices.
**The Engineer's Translation:** 3D Reconstruction / Voxel Grids (CT/MRI). An MRI takes 2D slices. To find the Volume of a Tumor, the computer integrates the area of the tumor across all the 2D slices. This is literal "Volume by Slicing".

---

### Volumes of Revolution (Disc & Washer Method)
**The Academic Standard:** Take a curve, spin it around an axis to create a 3D solid. Disc Method: V = π∫[R(x)]^2 dx. Washer Method: V = π∫(R_outer^2 - R_inner^2)dx.
**The Engineer's Translation:** Latent Space Manifolds (NeRFs). To create a 3D avatar from 2D photos, we shoot "rays" through the scene. To render a pixel, we calculate the "density" accumulated along that ray, similar to the Disc Method.

---

### Arc Length of a Curve
**The Academic Standard:** Length = ∫(a to b) sqrt(1 + [f'(x)]^2)dx. The sum of millions of tiny Pythagorean triangles.
**The Engineer's Translation:** Geodesic Distance / The Path of Gradient Descent. Arc Length measures the actual distance the optimizer traveled. If Arc Length is huge but displacement is small, your Learning Rate is too high (bouncing around).
`;

const unit9 = `
# Unit 9: Parametric, Polar, & Vector Functions (The Calculus of Navigation)

Master the languages of High-Dimensional Space. In ML, we have thousands of inputs defining a single state. We need Vectors to describe this.

---

### Defining and Differentiating Parametric Equations
**The Academic Standard:** Instead of y depending on x, both depend on a third variable t. The Derivative dy/dx = (dy/dt)/(dx/dt).
**The Engineer's Translation:** Latent Variables / StyleGAN. The image (x, y pixels) is generated by a hidden code z (the parameter). As we tweak z, the face changes. Parametric Calculus tells us how the pixels change when we nudge the latent code.

---

### Finding Arc Lengths of Parametric Curves
**The Academic Standard:** Length = ∫sqrt((x'(t))^2 + (y'(t))^2)dt. Pythagorean Theorem summed over the path.
**The Engineer's Translation:** Trajectory Cost / Robotic Motion Planning. To train a robot arm, you want the shortest path to use less energy. The Loss Function includes this Arc Length integral.

---

### Defining and Differentiating Vector-Valued Functions
**The Academic Standard:** A function that outputs a vector: r(t) = <x(t), y(t)>. Differentiate each component separately. v(t) = r'(t) = <x'(t), y'(t)>.
**The Engineer's Translation:** The Gradient Vector (The Core of All AI). Your Model is a vector function. The Gradient is a vector pointing in the direction of steepest ascent. Update: w_new = w_old - η*v(t).

---

### Solving Motion Problems (Vectors)
**The Academic Standard:** Given velocity vector v(t) and initial position s(0), find position at t=5 by integrating each component.
**The Engineer's Translation:** Inertial Navigation / Recurrent Neural Networks (RNNs). An RNN processes a sentence one word at a time. The "Hidden State" vector h_t is updated at every step. This is a discrete version of integrating a motion vector.

---

### Defining Polar Coordinates and Differentiation
**The Academic Standard:** From Grid (x, y) to Radar (r, θ). x=rcosθ, y=rsinθ. Slope dy/dx is treated as a parametric equation where t=θ.
**The Engineer's Translation:** Cyclic Features / Positional Encoding (Transformers). We map a word's position index to a frequency (angle θ). This allows the model to learn relative distances (rotations) rather than just absolute positions.

---

### Finding Area of Polar Regions
**The Academic Standard:** Area = (1/2)∫(r^2)dθ. We are summing Pizza Slices (Sectors), not rectangles.
**The Engineer's Translation:** Radial Basis Functions (RBFs) & Gaussian Kernels. Many datasets (like a bullseye) can't be separated by a line. But in Polar Coordinates, it becomes simple vertical lines. Calculating area in these regions is crucial for Anomaly Detection.
`;

const unit10 = `
# Unit 10: Infinite Sequences and Series (The Calculus of Computation)

Master the art of Approximation. In ML, this is the basis of Gradient Descent (a First-Order Taylor Approximation) and Quantum Computing (Unitary Transformations).

---

### Defining Convergent and Divergent Infinite Series
**The Academic Standard:** Sequence: An ordered list of numbers. Series: The sum of that list. Convergent: The sum adds up to a specific finite number. Divergent: The sum grows to infinity or oscillates.
**The Engineer's Translation:** System Stability / Training Stability. As you train a model for infinite "epochs," does the Loss Function settle on a single value (Converge)? Or does it bounce around and get huge (Diverge)?

---

### Working with Geometric Series
**The Academic Standard:** Form: a + ar + ar^2 + ... Converges only if |r|<1. Sum Formula: S = a/(1-r).
**The Engineer's Translation:** Discounted Future Value / Reinforcement Learning (The Bellman Equation). Total Reward = R0 + γR1 + γ^2R2... This is a Geometric Series. Because γ<1, the infinite sum is finite, meaning the AI can think infinite steps ahead without crashing.

---

### The nth-Term Test for Divergence
**The Academic Standard:** If the terms you are adding up don't approach zero, the sum must diverge. Warning: The reverse is not true!
**The Engineer's Translation:** The Bare Minimum Requirement / Gradient Magnitude. If your gradients (the adjustments to weights) aren't getting smaller over time, your model is not converging. It's a "Sanity Check."

---

### Integral Test for Convergence
**The Academic Standard:** If Σan looks like a function f(x), and ∫(1 to inf) f(x)dx is finite, then the series converges.
**The Engineer's Translation:** Continuous Approximation. We approximate a discrete process (SGD updates) as a continuous Stochastic Differential Equation (SDE). If the integral of the SDE converges, the training loop will also likely converge.

---

### Harmonic Series and p-Series
**The Academic Standard:** Harmonic: Σ(1/n) DIVERGES. p-Series: Σ(1/n^p) converges if p>1.
**The Engineer's Translation:** Decay Schedules / Learning Rate Decay. If learning rate αt = 1/t (Harmonic), you can travel an infinite distance in weight space. If αt = 1/t^2 (p-series, p=2), you can only travel a finite total distance.

---

### Convergence Tests (Comparison, Alternating, Ratio)
**The Academic Standard:** Comparison: Is my series smaller than a known convergent series? Alternating: 1 - 1/2 + 1/3... converges more easily. Ratio Test: Look at the ratio of |a(n+1)/a(n)|. If <1, it converges.
**The Engineer's Translation:** Dominant Terms & Oscillations. Alternating: Momentum helps cancel out oscillating gradients. Ratio Test: This is the math behind Lipschitz Continuity. It measures how fast the function is growing (Gradient Explosion).

---

### Finding Taylor Polynomial Approximations
**The Academic Standard:** Any smooth curve can be faked with a polynomial. Pn(x) = f(c) + f'(c)(x-c) + (f''(c)/2!)(x-c)^2...
**The Engineer's Translation:** Optimization Orders (The Heart of Optimization). Gradient Descent: Uses the 1st Order Taylor Approximation (assumes flat plane). Newton's Method: Uses the 2nd Order (assumes parabola).

---

### Lagrange Error Bound
**The Academic Standard:** If I stop at term 5, how wrong is my answer? The error is determined by the next term in the sequence.
**The Engineer's Translation:** Trust Regions (TRPO). We want to update our AI, but not too much. The Lagrange Error Bound tells us how far we can step before our approximation becomes garbage. We use this to set the "Trust Region" size.

---

### Radius and Interval of Convergence
**The Academic Standard:** A Power Series (Σan*x^n) only works for certain x values. Find the R such that |x-c| < R.
**The Engineer's Translation:** Operating Range / Normalization. We normalize inputs to be between -1 and 1 because many internal functions (like tanh) have Taylor Series that behave beautifully near 0, but diverge far away.

---

### Finding Taylor or Maclaurin Series (e^x, sin x, cos x)
**The Academic Standard:** Memorize these series for e^x, sin x, cos x.
**The Engineer's Translation:** Basis Functions / Quantum Computing & Euler's Formula. Quantum states evolve according to e^(iHt). We calculate this with Taylor Series! e^(ix) = cos(x) + isin(x). This identity is the foundation of Unitary Rotations in Quantum Gates.
`;


export const lectures: Record<string, string> = {
    '1': unit1,
    '2': unit2,
    '3': unit3,
    '4': unit4,
    '5': unit5,
    '6': unit6,
    '7': unit7,
    '8': unit8,
    '9': unit9,
    '10': unit10,
};
