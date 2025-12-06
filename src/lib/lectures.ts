

const unit1 = `
# Unit 1: Limits & Continuity (The Calculus of Approximation)

Master the mathematics of "approaching" values to build the intuition for Optimization (Gradient Descent) and Data Integrity.

---

### Defining Limits and Using Limit Notation
**The Academic Standard:** A limit is the value a function *intends* to reach at a certain point, even if it can't technically exist there. Imagine walking on a path towards a rickety bridge. You can't step *on* the bridge, but you can get infinitely close to the edge from both sides. The "limit" is the exact spot your foot would have landed if the bridge were solid. We write this as \`lim(x→c) f(x) = L\`. This means as 'x' (your position) gets infinitely close to 'c' (the bridge), the output f(x) (your destination) gets infinitely close to 'L'. The limit only exists if you arrive at the same spot from both the left and the right.

**The Engineer's Translation:** This is the core logic that allows a machine learning model to learn. Think of the "loss function" as a hilly landscape, and your model is a ball rolling downhill to find the lowest point (the minimum error). To know which way to roll, the model needs to know the slope of the hill *at its current position*. But you can't find the slope of a single point—it's infinitely small. The concept of a "limit" is the mathematical trick that allows us to find this slope by seeing what happens as we get *infinitesimally close* to our current position from all directions. This slope is the **gradient**, and without the limit, we couldn't calculate the gradient, and the entire process of "gradient descent" (how all modern AI learns) would be impossible.

---

### Estimating Limit Values from Graphs
**The Academic Standard:** Look at the graph of a function. Trace the curve with your finger from the left side towards an x-value, 'c', and do the same from the right side. If your fingers are pointing to the same y-value, that's the limit. This holds true even if there is a hole (an open circle) at that point. If you have to "jump" from one point to another (a discontinuity), the limit does not exist (DNE).

**The Engineer's Translation:** This is how we visually debug model training. Plot your model's loss (error) on the y-axis against the training epochs (time) on the x-axis.
- **Converging:** If the loss curve smoothly approaches a low, flat line (a horizontal asymptote), your model is learning and converging to a solution. The limit exists.
- **Diverging/Unstable:** If the loss curve jumps around erratically or shoots up to infinity, the limit does not exist. This tells you your learning rate is too high, and the model is unstable.

---

### Estimating Limit Values from Tables
**The Academic Standard:** If you have a table of x-values getting closer and closer to 'c' (e.g., 1.9, 1.99, 1.999) and their corresponding f(x) values, you can see the trend. If the f(x) values are getting closer and closer to a single number, that is your estimated limit.

**The Engineer's Translation:** This is exactly what we do in hyperparameter tuning, specifically with a grid search or random search. We create a "table" of different learning rates (e.g., 0.1, 0.01, 0.001) and run short training sessions for each. We then look at the resulting validation accuracy for each rate to see which value our performance "limits" out at, helping us pick the best one.

---

### Determining Limits Using Algebraic Properties (Limit Laws)
**The Academic Standard:** Limit laws let us break down complex limits into simpler ones. For example, the limit of a sum is the sum of the limits: lim(f+g) = lim(f) + lim(g). This also applies to products, quotients, and constants.

**The Engineer's Translation:** This is the principle that makes modern automatic differentiation (autodiff) frameworks like TensorFlow and PyTorch possible. They build a "computational graph" where every complex function is broken down into a series of simple operations (add, multiply, etc.). The limit laws guarantee that they can calculate the gradient for each tiny piece (each node in the graph) and then correctly combine them to get the gradient for the entire, complex model.

---

### Determining Limits Using Direct Substitution
**The Academic Standard:** For most "well-behaved" functions (polynomials, sine, cosine, exponentials), the limit at a point 'c' is simply the function's value at that point, f(c). If you can plug in the number and get a valid answer (not dividing by zero), that's your limit. This works because these functions are continuous.

**The Engineer's Translation:** This is the "inference" or "prediction" phase of a machine learning model. Once the model is trained and its weights are set, making a prediction is just a giant "direct substitution." You plug in your input data (like an image or text), it flows through the network of continuous activation functions, and you get a valid output.

---

### Determining Limits Using Algebraic Manipulation
**The Academic Standard:** Sometimes direct substitution gives you an "indeterminate form" like 0/0. This is a clue that there is a "hole" in the graph. To find the height of that hole, you can use algebraic techniques like factoring, expanding, or multiplying by the conjugate to simplify the expression and cancel out the term causing the division by zero. After canceling, you can use direct substitution.

**The Engineer's Translation:** This is analogous to feature engineering and handling numerical instability. If a feature in your dataset has zero variance, it can cause division by zero during normalization. Our "algebraic manipulation" is to remove that feature or regularize the denominator (e.g., adding a small epsilon) to prevent the model from crashing. The 0/0 is a sign that our representation is flawed, and we need to simplify it.

---

### Selecting Procedures for Determining Limits
**The Academic Standard:** This is about developing a strategy. 1. Always try direct substitution first. It's the easiest. 2. If you get 0/0, you know you need to manipulate the algebra (factor, etc.). 3. If you get a number divided by 0 (e.g., 5/0), you know you have a vertical asymptote. 4. If you're dealing with infinity, divide by the highest power of x.

**The Engineer's Translation:** This is model selection and debugging workflow. 1. Start with the simplest model (e.g., Linear Regression). If it works, you're done. 2. If it fails (underfits), you know you need a more complex model (e.g., a Neural Network). 3. If your training loss goes to NaN (Not a Number), you know you have exploding gradients (a vertical asymptote). 4. If your model's performance plateaus, you're at a horizontal asymptote.

---

### Determining Limits Using the Squeeze Theorem
**The Academic Standard:** If a function f(x) is "squeezed" between two other functions, g(x) and h(x), for all x near 'c', and if g(x) and h(x) have the same limit L at 'c', then f(x) must also have the limit L at 'c'.

**The Engineer's Translation:** This is the principle behind Gradient Clipping. During training, gradients can sometimes become astronomically large ("explode"), which would send the model weights flying into unstable territory. Gradient Clipping "squeezes" the gradients by forcing them to stay within a predefined range (e.g., between -1 and 1). We define an upper and lower bound (g and h), and if our gradient (f) tries to go outside them, we force it back to the boundary. This ensures the training process converges.

---

### Exploring Types of Discontinuities
**The Academic Standard:**
1.  **Removable (a hole):** The limit exists, but the function's value at that point is either undefined or different from the limit.
2.  **Jump:** The limit from the left does not equal the limit from the right. The graph "jumps" from one y-value to another.
3.  **Infinite (a vertical asymptote):** The function's value shoots up to +∞ or down to -∞.

**The Engineer's Translation:** These are types of data errors or model behaviors.
1.  **Removable:** A single missing data point (NaN) in a time series. We can often "fix" it by imputing the value (filling it in with an average).
2.  **Jump:** A sudden change in the data-generating process (a "regime shift"). For example, a stock price after a surprise announcement, or a sensor that suddenly changes its calibration.
3.  **Infinite:** Exploding gradients during training. The loss function hits a vertical asymptote and the model outputs NaNs.

---

### Defining Continuity at a Point
**The Academic Standard:** A function f is continuous at a point 'c' if it meets three conditions:
1.  f(c) is defined (the point exists).
2.  lim(x→c) f(x) exists (no jumps).
3.  lim(x→c) f(x) = f(c) (the limit equals the point's value, no holes).
In simple terms, you can draw the graph through that point without lifting your pen.

**The Engineer's Translation:** We need our activation functions to be continuous. Backpropagation relies on the chain rule, which requires taking derivatives. If an activation function had a "jump," its derivative would be undefined at that point, breaking the chain of gradients and making it impossible to train the network. This is why we use functions like Sigmoid, Tanh, and even ReLU (which has one tricky spot, but is continuous everywhere).

---

### Confirming Continuity Over an Interval
**The Academic Standard:** A function is continuous over an interval [a, b] if it is continuous at every single point within that interval. There are no holes, jumps, or vertical asymptotes anywhere in that range.

**The Engineer's Translation:** This is a fundamental assumption in many models. For time series prediction (e.g., stock prices, weather), we assume the underlying process is continuous. We wouldn't try to predict a stock price if we thought it could teleport from $100 to $500 without passing through the values in between. Continuity allows us to believe that past data has predictive power for the immediate future.

---

### Removing Discontinuities
**The Academic Standard:** This only works for removable discontinuities (holes). If f(x) has a hole at x=c and the limit is L, we can create a new, continuous function g(x) that is identical to f(x) everywhere except at c, where we define g(c) = L. We've "plugged the hole."

**The Engineer's Translation:** This is Data Imputation, a critical step in data cleaning. When you have missing values (NaNs) in your dataset, you can't feed them into most ML algorithms. "Removing the discontinuity" means filling in those missing values. A common strategy is to fill the hole with the mean or median of the column, which is like finding the "limit" of the surrounding data and plugging the hole with that value.

---

### Connecting Infinite Limits and Vertical Asymptotes
**The Academic Standard:** When the limit of f(x) as x approaches 'c' is +∞ or -∞, it means the function is growing or shrinking without bound. This corresponds to a vertical asymptote at x=c on the graph. A classic example is f(x) = 1/x at x=0.

**The Engineer's Translation:** This is the Exploding Gradient Problem. In a deep neural network, if weights are repeatedly multiplied and are slightly greater than 1, the gradients can grow exponentially during backpropagation. They are heading towards an "infinite limit." The training loss suddenly spikes to infinity (or NaN), which is the computational equivalent of the function hitting a vertical asymptote.

---

### Connecting Limits at Infinity and Horizontal Asymptotes
**The Academic Standard:** When the limit of f(x) as x approaches +∞ or -∞ is a finite number L, it means the function settles down to a specific value in the long run. This corresponds to a horizontal asymptote at y=L. For example, lim(x→∞) 1/x = 0.

**The Engineer's Translation:** This is Model Convergence. When we train a model, we want the loss function to have a horizontal asymptote, ideally at y=0. As the number of training epochs (x) goes to infinity, we hope the error (y) settles down to a stable minimum value. If the loss keeps decreasing, it hasn't converged yet. If it's flat, it has hit its limit.

---

### Working with the Intermediate Value Theorem (IVT)
**The Academic Standard:** If a function 'f' is continuous on a closed interval [a, b], then it must take on every y-value between f(a) and f(b). In other words, to get from height f(a) to f(b), you must pass through all the heights in between.

**The Engineer's Translation:** IVT guarantees the existence of Decision Boundaries. In a binary classifier (e.g., Cat vs. Dog), the model outputs a continuous value (a probability) which we might map to +1 for "Cat" and -1 for "Dog". If the model sees an image that is definitively a cat (outputting 0.9) and another that is definitively a dog (outputting -0.8), the IVT guarantees that somewhere in the space between those two inputs, there must exist an input that results in an output of exactly 0. This "0" line is the decision boundary, and IVT is the mathematical justification for its existence.
`;

const unit2 = `
# Unit 2: Differentiation (The Calculus of Sensitivity)

Master the mechanics of "Rates of Change" to build the engine for Backpropagation (how neural networks learn).

---

### Defining Average and Instantaneous Rates of Change
**The Academic Standard:** The average rate of change between two points is the slope of the secant line connecting them: \`(f(b) - f(a)) / (b - a)\`. The instantaneous rate of change at a single point is the slope of the tangent line at that point, which is found by taking the limit as the two points get infinitely close together.

**The Engineer's Translation:** When training a model, we calculate the loss over a *batch* of data. This gives us an *average rate of change* of the loss. However, to update a specific weight, we need to know the *instantaneous rate of change* of the loss with respect to that one weight. This tells us the exact direction and magnitude to adjust the weight to improve the model. The instantaneous rate is the gradient, our learning signal.

---

### Defining the Derivative of a Function and Notation
**The Academic Standard:** The derivative, denoted f'(x) or dy/dx, is the formal definition of the instantaneous rate of change. It is defined by the limit of the difference quotient: \`f'(x) = lim(h→0) [f(x+h) - f(x)] / h\`.

**The Engineer's Translation:** This formula is the principle behind **Gradient Checking**. Before deep learning libraries had reliable automatic differentiation, engineers would use this formula to write a slow, but accurate, numerical gradient calculator. They would then compare its output to their hand-coded analytical gradient to ensure their backpropagation implementation was correct. It's the fundamental "unit test" for the mathematics of machine learning.

---

### Estimating Derivatives of a Function at a Point
**The Academic Standard:** If you only have a graph or a table of data, you can't find the exact derivative. Instead, you can approximate it by calculating the slope of a secant line between two very close points. The most common method is the "symmetric difference quotient," which uses points equally spaced on either side of your target point.

**The Engineer's Translation:** This is common in **Reinforcement Learning (RL)**, particularly in policy gradient methods when the environment is a black box. We don't have a nice, smooth function for the reward. So, we "jiggle" the policy parameters (our 'x') a little bit and observe the change in total reward (our 'f(x)'). The estimated slope (change in reward / change in parameter) gives us an approximation of the gradient, telling us how to update our policy to get more rewards.

---

### Connecting Differentiability and Continuity
**The Academic Standard:** A crucial theorem states that if a function is differentiable at a point, it must be continuous at that point. You can't have a defined slope where there is a break or jump. The converse is not true: a function can be continuous but not differentiable. The classic example is the absolute value function, f(x) = |x|, which is continuous at x=0 but has a sharp corner, so it is not differentiable there.

**The Engineer's Translation:** This brings us to the **ReLU (Rectified Linear Unit)** activation function, f(x) = max(0, x). ReLU is the most popular activation function in deep learning. It's continuous everywhere, but it's not differentiable at x=0 due to its sharp corner. In theory, this is a problem for gradient descent. In practice, we "hack" it: we simply declare the derivative at x=0 to be 0 or 1. The chance of landing exactly on 0 is so small that this workaround is highly effective and allows us to use this computationally efficient function.

---

### Applying the Power Rule
**The Academic Standard:** A simple but powerful rule for differentiating terms of the form x^n. The rule is: d/dx(x^n) = n*x^(n-1). You bring the exponent down as a multiplier and then subtract one from the exponent.

**The Engineer's Translation:** This is fundamental for **Polynomial Regression**. If you're fitting a model like y = w₃x³ + w₂x² + w₁x + b, the cost function (like Mean Squared Error) will be a polynomial of the weights (w₃, w₂, w₁). The power rule gives you the exact gradient for each weight, telling you precisely how to update them to minimize the error and fit the curve to the data.

---

### Derivative Rules: Constant, Sum, Difference, Constant Multiple
**The Academic Standard:** These rules, collectively known as the "linearity of the derivative," state that you can differentiate complex expressions term by term. For example, d/dx[c*f(x) + d*g(x)] = c*f'(x) + d*g'(x).

**The Engineer's Translation:** This property is what allows us to have complex **Loss Functions**. A standard loss function in modern ML is a sum of terms, like \`Total_Loss = Data_Loss + L2_Regularization_Loss + L1_Regularization_Loss\`. The linearity of differentiation means we can calculate the gradient for each of these components independently and then simply add them up to get the total gradient for our update step. This makes the code and the math much more modular and manageable.

---

### Derivatives of cos(x), sin(x), e^x, and ln(x)
**The Academic Standard:** These are foundational derivatives to memorize:
- d/dx(sin x) = cos x
- d/dx(cos x) = -sin x
- d/dx(e^x) = e^x
- d/dx(ln x) = 1/x

**The Engineer's Translation:** These functions and their derivatives are everywhere in ML:
- **e^x:** Forms the basis of the **Softmax** function for multi-class classification, turning raw scores into probabilities. Its clean derivative, e^x, makes backpropagation straightforward.
- **ln(x):** The core of **Cross-Entropy Loss** (also called Log Loss). The derivative, 1/x, is incredibly powerful. When the model makes a confident wrong prediction (e.g., predicts a probability of 0.001 for the correct class), the loss is high, and the gradient (1/0.001 = 1000) is huge, forcing the model to make a large correction.

---

### The Product Rule
**The Academic Standard:** Used to differentiate the product of two functions. The rule is: d/dx[f(x)g(x)] = f(x)g'(x) + g(x)f'(x). "The first times the derivative of the second, plus the second times the derivative of the first."

**The Engineer's Translation:** The product rule is essential for backpropagating through multiplication operations in a neural network. This happens constantly in modern architectures like LSTMs and Transformers.
- **LSTM Gates:** The input gate is multiplied by the new information.
- **Attention Mechanisms:** The query vector is multiplied by the key vector.
To calculate how a change in either function affects the output, we must use the product rule to distribute the gradients correctly.

---

### The Quotient Rule
**The Academic Standard:** Used to differentiate the division of two functions. The rule is: d/dx[f(x)/g(x)] = (g(x)f'(x) - f(x)g'(x)) / [g(x)]². "Low d-high minus high d-low, square the bottom and away we go."

**The Engineer's Translation:** This rule is critical for layers that involve normalization, most notably **Batch Normalization**. In Batch Norm, the input is normalized by subtracting the mean and dividing by the standard deviation. This division is a quotient. To backpropagate through a Batch Norm layer and calculate the gradients for the input and the layer's learnable parameters (gamma and beta), the quotient rule is applied under the hood by the autodiff engine.

---

### Derivatives of Tangent, Cotangent, Secant, Cosecant
**The Academic Standard:** These are derived from the derivatives of sin(x) and cos(x) using the quotient rule. For instance, tan(x) = sin(x)/cos(x). Their derivatives are: d/dx(tan x) = sec²(x), etc.

**The Engineer's Translation:** While less common in mainstream deep learning, these are indispensable in **Robotics and 3D Graphics**. For a robotic arm, the positions of the end effector are determined by angles and lengths, often involving trigonometric relationships. To control the arm's velocity (the derivative of position), you need the derivatives of these trig functions. This is core to inverse kinematics, which calculates the joint angles needed to place the hand in a desired position.
`;

const unit3 = `
# Unit 3: Differentiation: Composite, Implicit, & Inverse (The Calculus of Deep Learning)

Master the Chain Rule—the single most important algorithm in Machine Learning history. Without Unit 3, "Deep Learning" is mathematically impossible.

---

### The Chain Rule (Introduction & Practice)
**The Academic Standard:** The chain rule is used to find the derivative of a composite function, which is a function nested inside another function, like f(g(x)). The rule states: \`d/dx[f(g(x))] = f'(g(x)) * g'(x)\`. You take the derivative of the "outside" function (while keeping the "inside" function as its input) and multiply it by the derivative of the "inside" function.

**The Engineer's Translation:** This is **Backpropagation**. A deep neural network is just a massive, nested composite function: \`Loss(Layer_N(...Layer_2(Layer_1(input))...))\`. To figure out how a tiny change in a weight in the first layer affects the final loss, we use the chain rule. It tells us how to propagate the "error signal" (the gradient) backward through the network, layer by layer. Each step backward is one application of the chain rule. \`dL/dw = dL/da * da/dz * dz/dw\`. It's a chain of dependencies, and the chain rule is the mechanism for calculating it.

---

### Implicit Differentiation
**The Academic Standard:** Used when you have an equation involving x and y where you can't easily solve for y. For example, the equation of a circle: x² + y² = 25. You differentiate both sides of the equation with respect to x. The key is that whenever you differentiate a term with y, you must multiply by dy/dx (as a consequence of the chain rule). Then, you algebraically solve for dy/dx.

**The Engineer's Translation:** Implicit differentiation is used to understand the geometry of **Decision Boundaries**. A classifier like a Support Vector Machine (SVM) defines a decision boundary implicitly. We don't have a nice \`y = f(x)\` formula for the boundary. Implicit differentiation allows us to find the slope of this boundary at any point. This is crucial for advanced techniques like **Adversarial Attacks**, where we want to find the smallest possible change to an input that will "push" it over the decision boundary, causing the model to misclassify it. We need the slope of the boundary to know which direction is the most efficient "push."

---

### Differentiating Inverse Functions
**The Academic Standard:** If f(x) and g(x) are inverse functions, their graphs are reflections across the line y=x. If the point (a, b) is on the graph of f, then (b, a) is on the graph of g. The derivative of the inverse has a special relationship: \`g'(b) = 1 / f'(a)\`. The slope of the inverse at a point is the reciprocal of the original function's slope at the corresponding point.

**The Engineer's Translation:** This describes the relationship between an **Encoder and a Decoder** in models like Autoencoders or VAEs. The encoder \`z = f(image)\` maps a high-dimensional image to a low-dimensional latent code \`z\`. The decoder \`image' = g(z)\` tries to reconstruct the image from the code. The derivatives are reciprocal. If the encoder is very sensitive (a small change in the image leads to a big change in the code, so f' is large), then the decoder must be insensitive (a big change in the code is needed to make a small change in the image, so g' is small). This helps us understand the stability and information content of the latent space.

---

### Differentiating Inverse Trigonometric Functions
**The Academic Standard:** These are specific formulas derived from implicit differentiation. The two most important are:
- d/dx(arcsin x) = 1 / sqrt(1 - x²)
- d/dx(arctan x) = 1 / (1 + x²)

**The Engineer's Translation:** The derivative of arctan is particularly interesting in ML. The arctan function is sometimes used as an activation function (like its cousin, \`tanh\`) because it squashes any real number into a bounded range (-π/2, π/2). Its derivative, \`1 / (1 + x²)\`, looks like a bell curve. This means that for inputs far from zero (outliers), the gradient is very small. This property provides a form of automatic **robustness to outliers**; extreme input values won't cause excessively large gradient updates, which can help stabilize training.

---

### Selecting Procedures for Calculating Derivatives
**The Academic Standard:** This is the skill of looking at a complex function and identifying the main structure to decide which rule to apply first. Is it primarily a product? A quotient? A composite function? You work from the "outside in." For example, in \`sin(x² * e^x)\`, the outermost function is \`sin\`, so you start with the chain rule. The "inside" part is a product, so you'll then need the product rule.

**The Engineer's Translation:** This is exactly what an **autodiff engine** does when it builds a **computational graph**. It parses your code, not as a flat set of instructions, but as a hierarchical graph of operations. It performs a topological sort on this graph to determine the correct order of operations for the forward pass, and then traverses the graph in reverse order, applying the correct derivative rule (chain, product, sum, etc.) at each node to perform backpropagation.

---

### Calculating Higher-Order Derivatives
**The Academic Standard:** This means taking the derivative of a derivative. The first derivative, f'(x), gives the slope. The second derivative, f''(x), gives the rate of change of the slope, which tells us about the function's concavity (is it shaped like a bowl or a dome?).

**The Engineer's Translation:** Higher-order derivatives are central to more advanced optimization methods.
- **First Derivative (Gradient):** Tells us the direction of steepest ascent (which way is "up"). Gradient Descent just takes a step in the opposite direction.
- **Second Derivative (Hessian):** The matrix of all second-order partial derivatives. It describes the *curvature* of the loss surface. Optimizers like **Newton's Method** use the Hessian to find a much more direct path to the minimum. Instead of just knowing which way is "down," it knows the shape of the valley and can jump closer to the bottom. Calculating the full Hessian is expensive for large models, but approximations of it are used in many modern optimizers (like Adam).
`;

const unit4 = `
# Unit 4: Contextual Applications of Differentiation (The Calculus of System Dynamics)

Move beyond calculating numbers to understanding physical behaviors. Learn to model "Velocity" and "Acceleration" to understand Momentum-based Optimizers (like Adam and SGD+Momentum).

---

### Interpreting the Meaning of the Derivative in Context
**The Academic Standard:** This is about translating the mathematical result into a meaningful English sentence with units. If V(t) is the volume of water in a tank in liters and 't' is time in minutes, then V'(5) = -2.5 means "At exactly 5 minutes, the volume of water in the tank is decreasing at a rate of 2.5 liters per minute."

**The Engineer's Translation:** This is critical for understanding **Gradient Magnitudes**. If your loss \`L\` is measured in "error units" and a weight \`w\` has no units, the gradient \`dL/dw\` has units of "error per weight unit." If your gradients are huge (e.g., 10^9), it means the loss is hyper-sensitive to that weight. This tells you your **Learning Rate** is probably way too high, as a small step will cause a massive, unstable change in the loss. This interpretation is key to debugging unstable training.

---

### Straight-Line Motion: Position, Velocity, and Acceleration
**The Academic Standard:**
- **Position \`s(t)\`:** Where an object is at time \`t\`.
- **Velocity \`v(t) = s'(t)\`:** How fast the position is changing. Positive means moving forward, negative means moving backward.
- **Acceleration \`a(t) = v'(t) = s''(t)\`:** How fast the velocity is changing. It's the "force" acting on the object.
- **Speed:** The absolute value of velocity, \`|v(t)|\`.

**The Engineer's Translation:** This is the physical analogy for **Momentum-based Optimizers**. Think of gradient descent as navigating a hilly landscape.
- **Position \`s(t)\`:** The current values of your model's weights.
- **"Force" (proportional to Acceleration):** The negative gradient \`-∇L\`. It's the force pulling the ball downhill.
- **Velocity \`v(t)\`:** The update step. In basic gradient descent, velocity is just proportional to the force (gradient). In **SGD with Momentum**, the velocity is an *accumulation* of past gradients, like a heavy ball that builds up speed. \`v_new = β*v_old + (1-β)*gradient\`. This helps the ball "roll" over small bumps (local minima) and move faster in consistent downhill directions.

---

### Rates of Change in Other Applied Contexts
**The Academic Standard:** Applying the concept of derivatives to fields beyond physics, such as economics (marginal cost), biology (population growth), or chemistry (reaction rates). For example, if C(x) is the cost to produce x items, C'(x) is the "marginal cost" – the cost of producing one additional item.

**The Engineer's Translation:** This is crucial for **Performance and Cost Modeling**.
- **Latency:** If L(n) is the time it takes to process a sequence of length 'n', L'(n) is the marginal latency cost of adding one more token. For a Transformer model, L(n) can be O(n²), so L'(n) is O(n). This tells you that doubling the sequence length will more than double the processing time.
- **Cloud Costs:** If C(u) is the monthly bill for 'u' users, C'(u) is the marginal cost per user, which informs pricing and scaling strategies.

---

### Related Rates (Introduction & Solving)
**The Academic Standard:** These problems involve two or more quantities that are changing over time and are related by some geometric formula (e.g., Pythagorean theorem, volume of a cone). The procedure is to write down the "linking" equation, differentiate both sides *with respect to time (t)*, and then plug in the known rates and values to solve for the unknown rate.

**The Engineer's Translation:** This models **Coupled Systems**, which are common in machine learning. The classic example is a **Generative Adversarial Network (GAN)**.
- Let G be the "goodness" of the Generator and D be the "goodness" of the Discriminator.
- They are linked by a zero-sum game: as G gets better, D gets worse, and vice-versa. \`dG/dt\` is related to \`-dD/dt\`.
If one part of the system learns too quickly (its rate is too high), the other part can't keep up, and the entire system fails to train (mode collapse). Understanding these related rates is key to balancing the training dynamics of complex systems.

---

### Approximating Values Using Local Linearity (Linearization)
**The Academic Standard:** The core idea is that if you zoom in far enough on any smooth curve, it looks like a straight line. The tangent line at a point \`x=a\` provides a good linear approximation of the function near \`a\`. The formula for this line is \`L(x) = f(a) + f'(a)(x - a)\`.

**The Engineer's Translation:** This is the **fundamental assumption of Gradient Descent**. The entire field of deep learning is built on this approximation. At any point on the multi-billion-dimensional loss surface, we calculate the gradient (f'(a)). We then assume, for a very small step, that the surface is a flat plane (a linear approximation). We take a small step in the direction of steepest descent along that plane. Then we recalculate the gradient at the new point and repeat the process millions oftimes. Each update step is one application of local linearity.

---

### Using L’Hôpital’s Rule for Indeterminate Forms
**The Academic Standard:** When taking a limit of a quotient \`f(x)/g(x)\` results in an indeterminate form (0/0 or ∞/∞), L'Hôpital's Rule allows you to take the derivative of the top and bottom separately and try the limit again: \`lim [f(x)/g(x)] = lim [f'(x)/g'(x)]\`.

**The Engineer's Translation:** L'Hôpital's Rule is the principle behind how we achieve **Numerical Stability** in many computations, especially the Softmax function used in classifiers. The softmax function involves \`e^x\`. If \`x\` is a large number, \`e^x\` becomes \`inf\`, leading to an \`inf/inf\` situation. To solve this, libraries use a "Log-Sum-Exp" trick, which involves subtracting the maximum value from all inputs before exponentiating. This is a clever algebraic manipulation that achieves the same goal as L'Hôpital's rule: it recenters the problem in a numerically stable region, avoiding the \`inf/inf\` indeterminate form without changing the final result.
`;

const unit5 = `
# Unit 5: Applying Derivatives to Analyze Functions (The Calculus of Optimization)

Master the art of finding "Maxima" (highest reward) and "Minima" (lowest error). This unit is the theoretical blueprint for Gradient Descent, the algorithm that trains every modern AI.

---

### Using the Mean Value Theorem (MVT)
**The Academic Standard:** The MVT states that for a continuous and differentiable function on an interval [a, b], there is at least one point 'c' within that interval where the instantaneous rate of change (the derivative f'(c)) is equal to the average rate of change over the whole interval \`(f(b) - f(a)) / (b - a)\`.

**The Engineer's Translation:** MVT provides a **guarantee of learnability**. It tells us that if our loss function is smooth (differentiable), then the path from our initial random weights (a) to our final trained weights (b) must contain gradients that, on average, point in the right direction. It connects the overall "average improvement" we achieved with the individual gradient steps we took along the way. It's a theoretical assurance that the gradient is a trustworthy signal for navigation on the loss surface.

---

### Extreme Value Theorem (EVT), Global vs. Local Extrema
**The Academic Standard:** The EVT guarantees that any continuous function on a *closed* interval [a, b] must have an absolute maximum and an absolute minimum value on that interval. These can occur either at "critical points" (where f'(x) = 0 or is undefined) or at the endpoints of the interval.

**The Engineer's Translation:** This describes the **Loss Landscape** of a machine learning model.
- **Global Minimum:** The theoretical "perfect" set of weights for the model. This is what we dream of finding.
- **Local Minimum:** A point where the model is "stuck." The loss is lower than at all nearby points, so the gradient is zero, and gradient descent stops. However, there may be a much deeper valley (a better solution) far away.
- **Saddle Point:** A point where the gradient is zero, but it's a minimum in some directions and a maximum in others (like the center of a horse's saddle).
For non-convex functions like neural network loss surfaces, we are almost never guaranteed to find the global minimum. Our goal is to find a "good enough" local minimum.

---

### Determining Intervals on Which a Function is Increasing or Decreasing
**The Academic Standard:** This is determined by the sign of the first derivative.
- If f'(x) > 0 on an interval, the function is increasing.
- If f'(x) < 0 on an interval, the function is decreasing.
The points where f'(x) = 0 are the turning points (potential minima or maxima).

**The Engineer's Translation:** This is the core logic of **Gradient Descent**. The update rule for a weight \`w\` is \`w_new = w_old - η * ∇L\`, where \`∇L\` is the gradient (the derivative).
- If the gradient is positive (f' > 0), it means increasing the weight increases the loss. So, we subtract a value from the weight to move in the decreasing direction.
- If the gradient is negative (f' < 0), it means increasing the weight decreases the loss. So, we subtract a negative value, which becomes an addition, again moving us in the correct direction.
The sign of the gradient tells us which way is "downhill."

---

### Using the First Derivative Test (Finding Relative Extrema)
**The Academic Standard:** The first derivative test helps classify critical points. At a critical point \`c\`:
- If the sign of f' changes from \`+\` to \`-\`, you have a local maximum.
- If the sign of f' changes from \`-\` to \`+\`, you have a local minimum.
- If the sign doesn't change, it's neither (like in f(x) = x³ at x=0).

**The Engineer's Translation:** This is the logic behind **Early Stopping**. We monitor the validation loss (or accuracy) during training.
- As long as the validation loss is decreasing (f' < 0), we continue training.
- The moment the validation loss starts to *increase* (f' > 0), we have passed a local minimum. This indicates that the model is beginning to overfit the training data.
The first derivative test tells us we've "gone too far," and we should stop and revert to the weights we had at the minimum.

---

### Using the Candidates Test (Absolute Extrema)
**The Academic Standard:** To find the absolute maximum and minimum of a continuous function on a closed interval [a, b], you create a list of "candidates": the function values at the critical points inside the interval, and the function values at the endpoints (f(a) and f(b)). The biggest value in this list is the absolute max, and the smallest is the absolute min.

**The Engineer's Translation:** This is analogous to **Hyperparameter Grid Search**. When we search for the best learning rate, we define an interval, say [1e-5, 1e-2]. We test a few values in between (our "critical points"), but it's crucial to also test the endpoints. Sometimes the best performance isn't at a stable point in the middle, but right at the edge of our search space, where the model is on the verge of instability. The candidates test reminds us to always check the boundaries.

---

### Concavity and Points of Inflection
**The Academic Standard:** Concavity is determined by the sign of the second derivative, f''(x).
- If f''(x) > 0, the function is concave up (shaped like a smile, the slope is increasing).
- If f''(x) < 0, the function is concave down (shaped like a frown, the slope is decreasing).
A point of inflection is where the concavity changes (and f''(x) = 0 or is undefined).

**The Engineer's Translation:** The second derivative describes the **curvature of the loss surface**.
- **High f'' (Concave Up):** A narrow, steep valley. This means we should use a small learning rate to avoid overshooting the minimum.
- **Low f'' (Flat):** A wide, flat plain. This means we can use a larger learning rate to make progress faster.
This concept is the basis for second-order optimizers, which adapt the learning rate based on the curvature of the loss function.

---

### Using the Second Derivative Test to Find Extrema
**The Academic Standard:** This is an alternative to the first derivative test. At a critical point \`c\` where f'(c)=0:
- If f''(c) > 0 (concave up), \`c\` is a local minimum.
- If f''(c) < 0 (concave down), \`c\` is a local maximum.
- If f''(c) = 0, the test is inconclusive.

**The Engineer's Translation:** This is the logic of **Newton's Method** for optimization. Instead of just using the gradient (f') to know the direction, Newton's method also uses the second derivative (f'') to understand the curvature. If it sees that f'' > 0 (it's in a "bowl"), it can model the bowl as a parabola and jump directly to the bottom in a single step, which is much faster than the many small steps of gradient descent. It's powerful but computationally expensive for large models.

---

### Connecting f, f', and f''
**The Academic Standard:** This is about synthesizing information. The roots of f' are the peaks and valleys of f. The roots of f'' are the inflection points of f. The sign of f' tells you if f is rising or falling. The sign of f'' tells you if f is smiling or frowning.

**The Engineer's Translation:** This is reading a **model monitoring dashboard** (like TensorBoard).
- **f (The Loss Curve):** We want this to go down.
- **f' (The Gradient Norm):** This is the magnitude of the gradient. If it's large, the model is learning quickly. If it drops to zero, learning has stopped.
- **f'' (Curvature - approximated):** Advanced profilers can give hints about curvature. If the curvature is high and spiky, training might be unstable.
A good ML engineer looks at all three (or their proxies) to get a complete picture of the training dynamics.

---

### Solving Optimization Problems
**The Academic Standard:** These are word problems where you must maximize or minimize some quantity subject to a constraint. The process is: 1. Write the primary equation (what to optimize). 2. Write the secondary/constraint equation. 3. Use the constraint to get the primary equation into a single variable. 4. Take the derivative, set it to zero, and solve.

**The Engineer's Translation:** This is **designing a loss function**.
- **Primary Equation:** The thing we want to minimize, e.g., Mean Squared Error: \`Loss = (y_pred - y_true)²\`.
- **Constraint Equation:** A condition we want to enforce, e.g., we don't want the model's weights \`w\` to get too large. This is **L2 Regularization**: \`w₁² + w₂² + ... ≤ C\`.
The combined objective function becomes \`Loss = (y_pred - y_true)² + λ * (Σ wᵢ²)\`. The process of training is the iterative process of finding the \`w\` that minimizes this entire expression.

---

### Exploring Behaviors of Implicit Relations
**The Academic Standard:** Analyzing curves that are not functions (like a sideways parabola x = y²), and finding things like vertical tangents (where dx/dy = 0).

**The Engineer's Translation:** This is the study of **Data Manifolds**. High-dimensional data, like images of faces, doesn't fill the entire space. It lies on a lower-dimensional, complex, twisted surface called a manifold. This surface is defined implicitly by the data's structure. Understanding the tangent space of these implicit manifolds is key to generative modeling. For example, to smoothly morph one face into another ("face interpolation"), we need to find a path along the curved surface of the "face manifold," not a straight line through the ambient space.
`;

const unit6 = `
# Unit 6: Integration and Accumulation of Change (The Calculus of Aggregation)

Master the mechanics of "Accumulation." In ML, this is how we calculate Total Error, Probabilities (Area under the curve), and Metric Scores (AUC).

---

### Exploring Accumulations of Change
**The Academic Standard:** Integration is the process of accumulation. If you know a rate of change (like velocity in meters per second), integration allows you to find the total accumulated change (total distance in meters) over an interval. The definite integral of a rate function from \`a\` to \`b\` gives the net change in the original quantity between \`a\` and \`b\`.

**The Engineer's Translation:** This is fundamental to **Reinforcement Learning (RL)**. An RL agent's goal is to maximize its **cumulative reward**. At each step, it gets a small, instantaneous reward. However, to make a good decision, it must consider the integral of all future rewards it expects to receive. A good action is one that leads to a high *accumulation* of rewards over time, not just a high immediate reward.

---

### Riemann Sums (Approximating Area)
**The Academic Standard:** A Riemann Sum is a method for approximating the area under a curve by summing the areas of many thin rectangles. The width of each rectangle is a small step along the x-axis (Δx), and the height is the function's value at some point in that interval. As the width of the rectangles approaches zero, the sum approaches the exact value of the definite integral.

**The Engineer's Translation:** This is how we numerically calculate the **Area Under the Curve (AUC)** for a Receiver Operating Characteristic (ROC) curve, a key metric for evaluating classifiers. The ROC curve is not a smooth mathematical function; it's a jagged line built from discrete prediction data. To calculate the AUC score, libraries like Scikit-learn use the trapezoidal rule, which is a more accurate version of a Riemann Sum, to approximate the area under this jagged curve.

---

### The Fundamental Theorem of Calculus (FTC)
**The Academic Standard:** The FTC is the bridge between differentiation and integration.
- **Part 1:** It says that the derivative of an accumulation function is the original function. \`d/dx [∫(a to x) f(t)dt] = f(x)\`. Differentiation "undoes" integration.
- **Part 2:** It provides a way to calculate definite integrals. \`∫(a to b) F'(x)dx = F(b) - F(a)\`. The integral of a rate of change is simply the net change in the original function.

**The Engineer's Translation:** The FTC (Part 2) is the theoretical underpinning of gradient descent. It tells us that if we sum up (integrate) all the infinitesimal gradient steps we take during training, the result is simply the difference between our final state (low loss) and our initial state (high loss). The path we take (the sum of gradients) correctly connects the start and end points. It guarantees that our local, step-by-step process produces a valid global change.

---

### Interpreting Behavior of Accumulation Functions
**The Academic Standard:** Given an accumulation function \`g(x) = ∫(a to x) f(t)dt\`, you can analyze the behavior of \`g(x)\` by looking at \`f(t)\`. Since \`g'(x) = f(x)\`, you know that \`g\` is increasing where \`f\` is positive, and \`g\` has a critical point (max/min) where \`f\` crosses the x-axis.

**The Engineer's Translation:** This is the relationship between a **Probability Density Function (PDF)** and a **Cumulative Distribution Function (CDF)** in statistics.
- \`f(t)\` is the PDF, which gives the probability of a random variable being *at* a certain value.
- \`g(x)\` is the CDF, which is the integral of the PDF. It gives the probability of the random variable being *less than or equal to* \`x\`.
The CDF is the accumulation of probability. By looking at the PDF (the rate), we can understand the behavior of the CDF (the accumulation).

---

### Applying Properties of Definite Integrals
**The Academic Standard:** Integrals have properties like \`∫(a to c) = ∫(a to b) + ∫(b to c)\`. This means you can split an integral into parts and sum the results. Another property is \`∫ c*f(x)dx = c * ∫ f(x)dx\`, allowing you to pull out constants.

**The Engineer's Translation:** These properties are the basis for **Distributed Computing** frameworks like MapReduce and Spark. To calculate a metric (an integral) over a massive dataset, we can't do it on one machine. Instead, we use the additive property: we split the dataset into chunks (partitions), send each chunk to a different worker machine to calculate the integral over its subset of the data (the "Map" step), and then sum the results from all workers to get the final total (the "Reduce" step).

---

### Finding Antiderivatives (Basic Rules)
**The Academic Standard:** An antiderivative of a function \`f(x)\` is a function \`F(x)\` whose derivative is \`f(x)\`. For example, an antiderivative of \`2x\` is \`x²\`. Since the derivative of any constant is zero, the general antiderivative is \`F(x) + C\`, where C is the "constant of integration."

**The Engineer's Translation:** The constant of integration \`C\` is the mathematical equivalent of the **bias term** in a linear model or a neural network layer. The main part of the function \`F(x)\` determines the "shape" of the output, but the bias term \`C\` allows this shape to be shifted up or down to better fit the data. Without the bias term, the function would be forced to pass through the origin, severely limiting its expressive power.

---

### Integrating Using Substitution (U-Sub)
**The Academic Standard:** U-substitution is the reverse of the chain rule. It's used when the integrand contains both a function and its derivative. You set \`u\` equal to the "inner function," find \`du\` (the derivative of \`u\` times \`dx\`), and transform the integral from being in terms of \`x\` to being in terms of \`u\`, which is hopefully simpler to solve.

**The Engineer's Translation:** U-substitution is a manual form of what **Kernel Methods** (like in a Support Vector Machine) do automatically. The goal is to make a problem simpler by changing the variables. By defining a new variable \`u\` (a "feature map"), we transform the data into a new space (the "kernel space") where the data might become linearly separable or where the integral (e.g., for calculating a probability) becomes much easier to compute.

---

### Long Division and Completing the Square
**The Academic Standard:** These are algebraic techniques used to rewrite a complex rational function (a fraction of polynomials) into a form that matches one of our known integration rules, most often leading to a form that integrates to \`ln(x)\` or \`arctan(x)\`.

**The Engineer's Translation:** This is analogous to **Data Preprocessing and Normalization**. We rarely feed raw data into a model. Instead, we "rewrite" it to have more favorable properties. **Whitening** or applying **Principal Component Analysis (PCA)** are transformations that, like completing the square, aim to decorrelate the features and give them unit variance. This standardized format makes the geometry of the loss function much easier for optimizers like gradient descent to navigate.

---

### Using Integration by Parts
**The Academic Standard:** This is the reverse of the product rule, used for integrating a product of two functions. The formula is \`∫u dv = uv - ∫v du\`. The strategy is to choose \`u\` and \`dv\` such that the new integral, \`∫v du\`, is simpler than the original one.

**The Engineer's Translation:** Integration by parts is a key mathematical tool in deriving the update rules for many **Probabilistic Machine Learning** models, such as in **Variational Inference** and **Expectation-Maximization (EM)**. It's often used inside an expectation integral (an integral of a function multiplied by a probability distribution) to shift the derivative operator from one part of the expression to another, which is a necessary step to isolate the term you want to optimize.

---

### Integrating Using Linear Partial Fractions
**The Academic Standard:** A technique for breaking down a single complex rational function into a sum of simpler fractions that are easier to integrate. For \`1/((x-a)(x-b))\`, we can rewrite it as \`A/(x-a) + B/(x-b)\` and solve for A and B.

**The Engineer's Translation:** This is the principle behind **Independent Component Analysis (ICA)**, a classic signal processing technique. ICA assumes that a complex, observed signal (the big fraction) is actually a linear mixture of several unknown, independent source signals (the simpler fractions). The goal of the algorithm is to find the "unmixing" matrix that recovers the original, independent sources, which is analogous to solving for the coefficients A and B in partial fraction decomposition.

---

### Evaluating Improper Integrals
**The Academic Standard:** An improper integral is one where either the limits of integration go to infinity, or the function has a vertical asymptote within the interval. You evaluate them by replacing the "problem spot" with a variable and taking a limit. For example, \`∫(1 to ∞) f(x)dx\` becomes \`lim(b→∞) ∫(1 to b) f(x)dx\`.

**The Engineer's Translation:** This is used to verify the validity of **Probability Distributions** and the convergence of **Reinforcement Learning** value functions.
- A valid PDF must integrate to 1 over the interval (-∞, ∞). You must evaluate this improper integral to prove it.
- In RL, the value of a state is often the discounted sum of infinite future rewards. We need to be sure that this infinite sum (an integral in continuous time) converges to a finite value. If it diverges, the model is unstable and cannot be trained.
`;

const unit7 = `
# Unit 7: Differential Equations (The Calculus of Simulation)

Master the art of predicting the future. Differential Equations (DEs) are the rules that govern the universe. In ML, this is the cutting edge: Neural ODEs and Residual Networks (ResNets).

---

### Modeling Situations with Differential Equations
**The Academic Standard:** A differential equation is an equation that relates a function to its derivatives. It describes how a quantity changes. For example, "The rate of cooling of an object is proportional to the difference between its temperature and the ambient temperature" becomes \`dT/dt = -k(T - T_ambient)\`.

**The Engineer's Translation:** This is the heart of **State-Space Modeling** and modern **Physics-Informed Neural Networks (PINNs)**. We describe the world not by what it *is*, but by the *rules that govern its change*. For example, a model of user engagement might be: \`d(interest)/dt = a * (clicks) - b * (time_decay)\`. The goal of the ML model is to learn the parameters \`a\` and \`b\` that best describe the dynamics of the system from observed data.

---

### Verifying Solutions for Differential Equations
**The Academic Standard:** To verify if a function \`y = f(x)\` is a solution to a differential equation, you calculate the necessary derivatives of \`f(x)\` (e.g., \`y'\` and \`y''\`) and plug them into the equation. If the equation holds true (e.g., both sides are equal), then the function is indeed a solution.

**The Engineer's Translation:** This is a core component of the **Loss Function for a PINN**. A PINN is a neural network trained to *be* the solution to a DE. Its loss function has multiple parts:
1.  A standard data loss (how well it fits observed data points).
2.  A "physics loss" or "equation residual," where we use automatic differentiation to get the derivatives of the network's output and plug them into the DE. The loss is the amount by which the equation is *not* satisfied. By minimizing this loss, we force the neural network to obey the laws of physics (or whatever system the DE describes).

---

### Sketching and Reasoning with Slope Fields
**The Academic Standard:** A slope field is a graphical representation of a differential equation. At each point (x, y) on a grid, you draw a tiny line segment whose slope is equal to the value of \`dy/dx\` at that point. By following these flow lines, you can visualize the shape of the solution curves without solving the equation algebraically.

**The Engineer's Translation:** A slope field is a **Gradient Field**. It's a visualization of the loss landscape of a machine learning model. At every point in the weight space, the negative gradient \`-∇L\` is a vector that points "downhill." The slope field shows you the direction the optimizer will move from any given point. Looking at the field can reveal the existence of local minima (where flow lines converge) and saddle points (where they flow in from some directions and out in others), giving you an intuition for the training dynamics.

---

### Approximating Solutions Using Euler’s Method
**The Academic Standard:** Euler's method is a numerical procedure to approximate the solution to a DE. Starting from an initial point \`(x₀, y₀)\`, you take a small step \`h\` and use the tangent line to estimate the next point: \`y₁ = y₀ + h * f'(x₀, y₀)\`. You repeat this process iteratively to trace out the solution curve.

**The Engineer's Translation:** A **Residual Network (ResNet)** is a direct application of Euler's method. A standard neural network layer is \`y = F(x)\`. A ResNet block is \`y = x + F(x)\`. If we think of the network's depth as "time", this is identical to one forward step of Euler's method: \`y_next = y_current + step_size * derivative\`. This re-framing of deep networks as discretizations of a continuous differential equation was a revolutionary insight (Neural ODEs), explaining why ResNets are so stable and easy to train.

---

### Separation of Variables (General & Particular Solutions)
**The Academic Standard:** This is a technique for solving a specific class of DEs where you can algebraically separate all \`y\` terms to one side of the equation and all \`x\` terms to the other. You can then integrate both sides independently to find the general solution, which will have a \`+ C\`. An initial condition (e.g., \`y(0) = 1\`) allows you to solve for the particular value of \`C\`.

**The Engineer's Translation:** This is analogous to the **Naive Bayes Classifier**'s core assumption: conditional independence. Naive Bayes assumes that all features (the 'x' variables) are independent of each other given the class (the 'y' variable). This "separation of variables" allows us to model the probability of each feature independently and then simply multiply them together, which is a much easier problem to solve than trying to model their complex joint distribution.

---

### Exponential Models (Growth and Decay)
**The Academic Standard:** The differential equation \`dy/dt = ky\` describes a quantity whose rate of change is proportional to its current amount. The solution is the exponential function \`y(t) = C * e^(kt)\`. If \`k\` is positive, it's exponential growth; if \`k\` is negative, it's exponential decay.

**The Engineer's Translation:** This perfectly describes **Vanishing and Exploding Gradients** in a simple Recurrent Neural Network (RNN). As the gradient is backpropagated through time, it is repeatedly multiplied by the same weight matrix.
- If the recurrent weights are greater than 1 (like \`k > 0\`), the gradient grows exponentially, leading to an **exploding gradient**.
- If the weights are less than 1 (like \`k < 0\`), the gradient shrinks exponentially, leading to a **vanishing gradient**, where the network can't learn from distant past events.
This is the fundamental reason why simple RNNs are hard to train and why more complex architectures like LSTMs (which use addition instead of repeated multiplication) were invented.

---

### Logistic Models (Constrained Growth)
**The Academic Standard:** The logistic equation, \`dP/dt = kP(1 - P/L)\`, models growth that is initially exponential but is limited by a "carrying capacity" \`L\`. The growth rate is fastest when the population \`P\` is at \`L/2\` and slows to zero as \`P\` approaches \`L\`. The solution is the S-shaped logistic curve.

**The Engineer's Translation:** This is the **Sigmoid Activation Function**. The sigmoid function \`σ(x) = 1 / (1 + e⁻ˣ)\` is the solution to the logistic differential equation. We use it as an activation function in binary classification problems precisely because it maps any real-valued input to the range (0, 1), which can be interpreted as a probability. The function's "carrying capacity" of 1 and its floor of 0 make it perfect for modeling the probability of a binary outcome. Its derivative is also computationally convenient.
`;

const unit8 = `
# Unit 8: Applications of Integration (The Calculus of Geometry)

Master the tools to measure "space." In ML, we rarely work in 2D or 3D; we work in 10,000D. But the rules of Integration (adding up slices) remain exactly the same.

---

### Finding the Average Value of a Function
**The Academic Standard:** The average value of a continuous function \`f(x)\` on the interval [a, b] is given by the formula: \`Avg = (1 / (b-a)) * ∫(a to b) f(x) dx\`. It represents the height of a rectangle that has the same width and the same area as the area under the curve.

**The Engineer's Translation:** This is precisely what a **Global Average Pooling (GAP)** layer does in a Convolutional Neural Network (CNN). After several convolutional layers, we have a set of feature maps (e.g., 7x7 grids of numbers). A GAP layer reduces each feature map to a single number by calculating its average value. This is a more modern alternative to a \`Flatten\` layer. Mathematically, it's calculating the average value integral of that 2D feature map, making the network's classification less sensitive to the spatial location of features in the image.

---

### Connecting Position, Velocity, and Acceleration
**The Academic Standard:** Integration allows you to move up the hierarchy of motion.
- Given velocity \`v(t)\`, you can find the net change in position (displacement) by integrating: \`s_final - s_initial = ∫ v(t) dt\`.
- To find total distance traveled, you must integrate the speed: \`∫ |v(t)| dt\`.
- Given acceleration \`a(t)\`, you find the change in velocity by integrating: \`v_final - v_initial = ∫ a(t) dt\`.

**The Engineer's Translation:** This is the core challenge of **Inertial Navigation Systems (INS)** used in robotics and drones. The robot has sensors (accelerometers, gyroscopes) that measure its acceleration \`a(t)\`. To figure out where the robot is (its position \`s(t)\`), the onboard computer must numerically integrate the acceleration signal twice. The problem is that tiny measurement errors in acceleration accumulate over time, leading to a large "drift" error in the calculated position. This is a direct consequence of the properties of integration.

---

### Using Accumulation Functions in Context
**The Academic Standard:** An accumulation function, \`F(x) = ∫(a to x) f(t) dt\`, represents the accumulated amount of some quantity whose rate of change is \`f(t)\`. If \`r(t)\` is the rate at which a factory pollutes in kg/hour, then \`∫(0 to 8) r(t) dt\` is the total kilograms of pollution produced during an 8-hour shift.

**The Engineer's Translation:** This is used to calculate **Customer Lifetime Value (LTV)**. We might build a model that predicts a user's "spending rate," \`r(t)\`, over time. To find their total predicted LTV over the next 2 years, we would calculate the definite integral \`∫(0 to 24) r(t) dt\`. Business decisions (e.g., how much to spend on acquiring a new customer) are based on this accumulated value (the integral), not just their current spending rate (the derivative).

---

### Finding the Area Between Curves
**The Academic Standard:** The area between two curves, \`f(x)\` and \`g(x)\`, from \`x=a\` to \`x=b\` is found by integrating the difference between the top function and the bottom function: \`Area = ∫(a to b) [Top(x) - Bottom(x)] dx\`.

**The Engineer's Translation:** This concept is used to calculate several key evaluation metrics:
- **Intersection over Union (IoU)** in object detection: The area of overlap between the predicted bounding box and the ground truth box is an "area between curves" problem.
- **Area Under the ROC Curve (AUC):** The AUC score is literally the area between the model's ROC curve and the x-axis. A perfect model has an AUC of 1. A random model has an AUC of 0.5 (its curve is y=x). The area between the model's curve and the random curve, \`∫ (ROC(x) - x) dx\`, represents the model's performance lift over random guessing.

---

### Volumes with Cross Sections
**The Academic Standard:** To find the volume of a solid, you can "slice" it into thin pieces, find the area of each slice's face (the cross-section), and then integrate that area function over the length of the solid. \`Volume = ∫(a to b) A(x) dx\`, where \`A(x)\` is the area of the cross-section at \`x\`.

**The Engineer's Translation:** This is exactly how **3D Medical Imaging** works. A CT or MRI scanner produces a series of 2D images ("slices") of a patient's body. To calculate the volume of a tumor, the software first identifies the area of the tumor in each 2D slice (\`A(x)\`). Then, it integrates these areas across all the slices (multiplying by the slice thickness, \`dx\`) to compute the total volume. It is a literal, computational implementation of the volume-by-slicing method.

---

### Volumes of Revolution (Disc & Washer Method)
**The Academic Standard:** This is a specific application of the slicing method where the cross-sections are circles. A 2D region is revolved around an axis to create a 3D solid.
- **Disc Method:** If the region is flush against the axis, the volume is \`V = π ∫ [R(x)]² dx\`, where \`R(x)\` is the radius.
- **Washer Method:** If there's a gap, the volume is \`V = π ∫ ([R_outer(x)]² - [R_inner(x)]²) dx\`.

**The Engineer's Translation:** This is conceptually similar to how **Neural Radiance Fields (NeRFs)** render 3D scenes. To determine the color of a single pixel in an image, the algorithm casts a ray from the camera through that pixel into the scene. It then "marches" along this ray, sampling the color and density at many points. It integrates (sums up) the color at each point, weighted by its density, to compute the final pixel color. This process of accumulating information along a 1D ray is analogous to integrating discs to form a 3D volume.

---

### Arc Length of a Curve
**The Academic Standard:** The arc length of a function \`y=f(x)\` from \`x=a\` to \`x=b\` is given by the integral \`L = ∫(a to b) sqrt(1 + [f'(x)]²) dx\`. It's derived by summing up the lengths of infinitesimally small hypotenuses of right triangles along the curve.

**The Engineer's Translation:** Arc length can be used to analyze the **path of gradient descent**. The "displacement" is the straight-line distance between the initial and final weights. The "arc length" is the actual distance the optimizer traveled along the winding path on the loss surface. If the arc length is much larger than the displacement, it indicates that the optimizer was inefficient, possibly oscillating back and forth. This can be a sign that the learning rate is too high or that the loss landscape is poorly conditioned.
`;

const unit9 = `
# Unit 9: Parametric, Polar, & Vector Functions (The Calculus of Navigation)

Master the languages of High-Dimensional Space. In ML, we have thousands of inputs defining a single state. We need Vectors to describe this.

---

### Defining and Differentiating Parametric Equations
**The Academic Standard:** Instead of defining \`y\` as a function of \`x\`, we define both \`x\` and \`y\` as functions of a third, "parameter" variable, \`t\`. For example, \`x(t) = cos(t)\` and \`y(t) = sin(t)\` describes a circle. To find the slope \`dy/dx\`, we use the chain rule: \`dy/dx = (dy/dt) / (dx/dt)\`.

**The Engineer's Translation:** This is the core idea behind **Generative Models** like StyleGAN. The final image (a collection of \`(x, y)\` pixel values) is not generated directly. Instead, it is generated from a low-dimensional "latent vector" \`z\` (our parameter \`t\`). By changing the values in the latent vector \`z\`, we move along a path in the "image manifold," generating new, plausible faces. Parametric differentiation allows us to ask, "If I tweak this element of the latent vector, how will it affect the final pixels?" This is key to controlling the generated output.

---

### Finding Arc Lengths of Parametric Curves
**The Academic Standard:** To find the length of a curve defined parametrically from \`t=a\` to \`t=b\`, you integrate the speed. The formula is \`L = ∫(a to b) sqrt([x'(t)]² + [y'(t)]²) dt\`.

**The Engineer's Translation:** This is used to define the **loss function for robotic motion planning**. To train a robot arm to move from point A to point B, we don't just care that it gets there; we also want it to take an efficient path. A common term in the loss function is the total path length. We define the motion of the arm's joints parametrically over time \`t\`, and the arc length integral gives us the total distance traveled. By minimizing this, we train the robot to find shorter, more energy-efficient movements.

---

### Defining and Differentiating Vector-Valued Functions
**The Academic Standard:** A vector-valued function is one whose output is a vector, \`r(t) = <x(t), y(t), z(t)>\`. It can be thought of as tracing a path in 3D space. To differentiate it, you simply differentiate each component independently: \`r'(t) = <x'(t), y'(t), z'(t)>\`. The result, \`r'(t)\`, is the velocity vector, which is tangent to the curve at that point.

**The Engineer's Translation:** A neural network *is* a vector-valued function. The input is a vector, and the output is a vector. The **Gradient** is the multi-dimensional equivalent of the derivative. It's a vector that points in the direction of the steepest ascent of the loss function. The fundamental update rule of deep learning, \`w_new = w_old - η * ∇L\`, is a vector equation. \`w\` is the weight vector, and \`∇L\` is the gradient vector.

---

### Solving Motion Problems (Vectors)
**The Academic Standard:** To get from acceleration to velocity, you integrate. To get from velocity to position, you integrate again. With vectors, you do this for each component. \`s(t) = ∫ v(t) dt = <∫v_x(t)dt, ∫v_y(t)dt>\`.

**The Engineer's Translation:** This is what a **Recurrent Neural Network (RNN)** or an LSTM does. It processes a sequence (like a sentence) one step (word) at a time. The "hidden state" of the RNN, \`h_t\`, is a vector that represents its "position" or understanding after seeing \`t\` words. The update rule, \`h_t = f(h_{t-1}, x_t)\`, is a discrete version of integrating a velocity vector. It's using its previous state and the new input to calculate its next state, accumulating information through time.

---

### Defining Polar Coordinates and Differentiation
**The Academic Standard:** Polar coordinates describe points using a radius \`r\` and an angle \`θ\` instead of a Cartesian grid \`(x, y)\`. The conversion is \`x = r*cos(θ)\` and \`y = r*sin(θ)\`. To find the slope \`dy/dx\` of a polar curve \`r = f(θ)\`, you treat it as a parametric equation where \`θ\` is the parameter.

**The Engineer's Translation:** Polar coordinates are essential for handling **Cyclic Features**. For example, if you are feeding "hour of the day" into a model, the values 23 and 0 are very close, but their numerical values are far apart. This confuses the model. We can convert the hour into polar coordinates: \`x = cos(2π*hour/24)\` and \`y = sin(2π*hour/24)\`. Now, hour 23 and hour 0 are right next to each other on a circle, preserving the cyclic relationship. This is a form of **Positional Encoding**, famously used in Transformer models.

---

### Finding Area of Polar Regions
**The Academic Standard:** To find the area of a region bounded by a polar curve \`r = f(θ)\`, you don't sum rectangles; you sum infinitesimally thin "pizza slices" (sectors). The formula is \`Area = (1/2) ∫(a to b) [r(θ)]² dθ\`.

**The Engineer's Translation:** This is relevant to **Radial Basis Function (RBF) Networks** and **Kernel Methods**. Some datasets are not linearly separable in Cartesian coordinates (e.g., a circle of points inside another circle of points). However, if you switch to polar coordinates, the decision boundary might become a simple \`r = constant\`. Calculating probabilities or margins in this space would involve integrating over \`r\` and \`θ\`, for which polar area formulas are necessary. It's a way of finding simpler geometry by changing your coordinate system.
`;

const unit10 = `
# Unit 10: Infinite Sequences and Series (The Calculus of Computation)

Master the art of Approximation. In ML, this is the basis of Gradient Descent (a First-Order Taylor Approximation) and Quantum Computing (Unitary Transformations).

---

### Defining Convergent and Divergent Infinite Series
**The Academic Standard:** A sequence is an ordered list of numbers. A series is the sum of the terms in a sequence. A series is **convergent** if its sequence of partial sums approaches a finite limit. If it does not, the series is **divergent**.

**The Engineer's Translation:** This is the most fundamental question of **training stability**. When you train a model, the sequence of loss values \`(L₁, L₂, L₃, ...)\` should converge to a stable minimum. If the loss jumps around erratically or trends towards infinity, the training process is divergent. The goal of tuning hyperparameters like the learning rate is to ensure the series of updates to our weights leads to a convergent loss.

---

### Working with Geometric Series
**The Academic Standard:** A geometric series is one where each term is found by multiplying the previous one by a constant ratio \`r\`. The series \`a + ar + ar² + ...\` converges to a sum \`S = a / (1 - r)\` if and only if the absolute value of the ratio \`|r| < 1\`.

**The Engineer's Translation:** This is the mathematical foundation for **Discounted Future Rewards** in Reinforcement Learning, which is formalized in the Bellman Equation. The total value of a state is calculated as \`V = R₀ + γR₁ + γ²R₂ + ...\`, where \`R_t\` is the reward at time \`t\` and \`γ\` (gamma) is the discount factor. This is a geometric series with ratio \`γ\`. Because we choose \`γ\` to be less than 1, we guarantee that this infinite sum converges to a finite value. This allows the agent to "think" infinitely far into the future without its value calculation exploding.

---

### The nth-Term Test for Divergence
**The Academic Standard:** This is a simple first check for divergence. If the terms of the series \`a_n\` do not approach zero as \`n\` goes to infinity (\`lim a_n ≠ 0\`), then the series *must* diverge. The converse is not true; if the terms do go to zero, the series might still diverge (e.g., the Harmonic Series).

**The Engineer's Translation:** This is a basic **sanity check for model convergence**. The "terms" we are adding up are the updates to our weights, which are proportional to the gradients. If the magnitude of our gradients is not approaching zero over time, it means the optimizer is still taking large steps, and the model has not found a minimum. A "healthy" training graph will show the gradient norm decreasing and approaching zero as the model converges.

---

### Integral Test for Convergence
**The Academic Standard:** For a positive, decreasing series, you can test for convergence by seeing if the corresponding improper integral converges. If \`f(n) = a_n\`, then the series \`Σa_n\` converges if and only if the integral \`∫(1 to ∞) f(x)dx\` converges.

**The Engineer's Translation:** This is the principle behind approximating **discrete time processes with continuous time models**. We often model the step-by-step updates of Stochastic Gradient Descent (a discrete series) as a continuous Stochastic Differential Equation (SDE). The integral test provides the theoretical link: if the continuous-time SDE model converges to a stable distribution (i.e., its integral converges), we have strong reason to believe our discrete-time training algorithm will also converge.

---

### Harmonic Series and p-Series
**The Academic Standard:**
- **Harmonic Series:** \`Σ (1/n)\` is a famous series whose terms go to zero, but the series itself **diverges**.
- **p-Series:** \`Σ (1/n^p)\` converges if \`p > 1\` and diverges if \`p ≤ 1\`.

**The Engineer's Translation:** This has direct implications for **Learning Rate Decay Schedules**. An effective learning rate schedule \`α_t\` must satisfy \`Σ α_t = ∞\` (so it can travel any distance) and \`Σ α_t² < ∞\` (so it eventually settles down).
- A harmonic decay \`α_t = 1/t\` satisfies the first but not the second (it diverges, like the p-series with p=1). It explores forever.
- A decay like \`α_t = 1/t²\` converges (p-series with p=2), which means it stops exploring too soon and might get stuck.
A common schedule like \`α_t = 1/sqrt(t)\` balances these two requirements.

---

### Convergence Tests (Comparison, Alternating, Ratio)
**The Academic Standard:**
- **Comparison Test:** If your series is smaller than a known convergent series, it must also converge.
- **Alternating Series Test:** If terms decrease in magnitude and alternate in sign, the series converges.
- **Ratio Test:** If the limit of the ratio of consecutive terms \`|a_{n+1}/a_n}|\` is less than 1, the series converges absolutely.

**The Engineer's Translation:**
- **Alternating Series:** This is the behavior that **Momentum** helps with. If the gradient is oscillating back and forth across a ravine (\`+\`, \`-\`, \`+\`, \`-\`), the alternating signs cause standard gradient descent to be slow. Momentum averages these updates, canceling out the side-to-side motion and accelerating progress down the ravine.
- **Ratio Test:** The ratio \`|a_{n+1}/a_n}|\` is a measure of the system's growth rate. In RNNs, this ratio is related to the magnitude of the recurrent weights. If the ratio is > 1, you have **exploding gradients**. If it's < 1, you have **vanishing gradients**. The Ratio Test is the formal statement of this phenomenon.

---

### Finding Taylor Polynomial Approximations
**The Academic Standard:** A Taylor series is a way to represent any smooth function as an infinite polynomial. A Taylor polynomial is a finite approximation of this series. The Nth-degree polynomial at \`x=c\` is \`P(x) = f(c) + f'(c)(x-c) + [f''(c)/2!](x-c)² + ... + [f^(n)(c)/n!](x-c)^n\`.

**The Engineer's Translation:** This is the foundation of almost all modern optimization.
- **1st-Order Approximation (Gradient Descent):** \`f(w_new) ≈ f(w_old) + f'(w_old)(w_new - w_old)\`. We approximate the loss function as a simple line (or plane) and step downhill.
- **2nd-Order Approximation (Newton's Method):** \`f(w_new) ≈ ... + [f''(w_old)/2](w_new - w_old)²\`. We approximate the loss function as a parabola (or paraboloid) and jump directly to its vertex.

---

### Lagrange Error Bound
**The Academic Standard:** This formula provides a worst-case bound on the error of a Taylor polynomial approximation. The error is related to the maximum value of the *next* derivative in the sequence on the interval of interest.

**The Engineer's Translation:** This is the principle behind **Trust Region Optimization Methods (TRPO)**, common in Reinforcement Learning. We use a Taylor polynomial (often 2nd order) to approximate our policy's performance landscape. The Lagrange Error Bound tells us how far away from our current policy we can go before our quadratic approximation becomes unreliable. This distance defines a "trust region" within which we can safely take our optimization step.

---

### Radius and Interval of Convergence
**The Academic Standard:** A power series \`Σ a_n(x-c)^n\` might not converge for all values of \`x\`. The radius of convergence, \`R\`, defines an interval \`(c-R, c+R)\` inside which the series is guaranteed to converge.

**The Engineer's Translation:** This explains why **Normalization** is so important. Many activation functions (like \`tanh\`) are internally computed using Taylor series approximations. These approximations are highly accurate near \`x=0\` but can be wildly inaccurate or numerically unstable for large \`|x|\`. By normalizing all inputs to a layer to be within a range like [-1, 1], we ensure they fall within the "interval of convergence" where the function approximations are well-behaved, leading to a stable training.

---

### Finding Taylor or Maclaurin Series (e^x, sin x, cos x)
**The Academic Standard:** These are specific, important Taylor series centered at \`c=0\` (Maclaurin series) that are worth memorizing. For example, \`e^x = 1 + x + x²/2! + x³/3! + ...\`.

**The Engineer's Translation:** These specific series are fundamental in many domains:
- **Euler's Formula:** The series for \`e^(ix)\` can be split into the series for \`cos(x) + i*sin(x)\`. This identity is the bedrock of signal processing (Fourier Transform) and **Quantum Computing**. Every quantum gate is a unitary matrix, which can be expressed using \`e^(iH)\`, and is computed using these series.
- **Softmax approximations:** For certain hardware, computing \`e^x\` is slow. Sometimes, a polynomial approximation (a truncated Taylor series) is used instead to speed up inference.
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
