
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
        academicStandard: 'A limit is the value a function *intends* to reach at a certain point, even if it can\'t technically exist there. We write this as `lim(x→c) f(x) = L`. This means as \'x\' (your position) gets infinitely close to \'c\', the output f(x) gets infinitely close to \'L\'. The limit only exists if you arrive at the same spot from both the left and the right.',
        engineersTranslation: 'This is the core logic that allows a machine learning model to learn. Think of the "loss function" as a hilly landscape, and your model is a ball rolling downhill to find the lowest point (the minimum error). To know which way to roll, the model needs to know the slope of the hill *at its current position*. The concept of a "limit" is the mathematical trick that allows us to find this slope by seeing what happens as we get *infinitesimally close* to our current position. This slope is the **gradient**, and without it, the entire process of "gradient descent" would be impossible.',
        pythonImplementation: `We can demonstrate a limit by seeing how a function behaves as we approach a certain point.
\`\`\`python
# Let's evaluate the limit of f(x) = (x^2 - 4) / (x - 2) as x approaches 2.
# Direct substitution gives 0/0, which is indeterminate.

def f(x):
  if x == 2:
    return "undefined"
  return (x**2 - 4) / (x - 2)

# Let's test values very close to 2
print(f"f(1.9)   = {f(1.9)}")
print(f"f(1.99)  = {f(1.99)}")
print(f"f(1.999) = {f(1.999)}")
print("...")
print(f"f(2.001) = {f(2.001)}")
print(f"f(2.01)  = {f(2.01)}")
print(f"f(2.1)   = {f(2.1)}")

# Output shows the function value gets closer and closer to 4.
\`\`\``,
        sqlContext: `The concept of "approaching" a value is rare in standard SQL, which deals with finite, discrete datasets. However, you can simulate it when working with series data, like user activity logs. Imagine wanting to find the "stable" state of a user's daily activity.
\`\`\`sql
-- Find the average number of actions for a user in the days leading up to a specific event
SELECT
    AVG(actions_count) AS avg_actions_before_event
FROM
    daily_user_activity
WHERE
    user_id = '123'
    AND event_date < '2023-10-26'
    AND event_date >= '2023-10-26'::date - INTERVAL '30 days';
-- By changing the INTERVAL (30, 10, 5, 1 day), you are "approaching" the event date,
-- and the AVG() value is your "limit".
\`\`\``,
        lecture: `Imagine you're trying to find the exact speed of a car at a single instant. If you only look at one photo, the car is frozen, and its speed is zero. To find its speed, you instinctively need two photos, a start and end point, to calculate \`distance / time\`. But what if you want the speed at the *exact* moment of the first photo?

This is the paradox that limits solve.

Calculus says, "Okay, let's take a second photo, but let's take it *infinitesimally* close to the first one." We move the second point so close to the first that the distance and time between them are almost zero, but not quite. The limit is the value that this speed calculation *approaches* as the time gap shrinks towards nothing.

In Machine Learning, this isn't just a philosophical exercise; it's the engine of learning. A model's "loss function" is a complex, high-dimensional landscape. To train the model (i.e., to find the lowest point in this landscape), we need to know the slope, or **gradient**, at our current position. Just like with the car, we can't find the slope at a single point. So we use the concept of a limit to calculate the slope between our current point and another point infinitesimally close to it. This gives us the "instantaneous slope," which tells the model the exact direction of "downhill" to take its next step. Without limits, there is no gradient, and without gradients, there is no Gradient Descent, which means no deep learning.`,
        practiceProblems: [
          { question: 'Evaluate lim (x->2) of (x^2 - 4)/(x - 2).', difficulty: 'Easy', answer: 'Factor the numerator to (x-2)(x+2), cancel (x-2), then substitute x=2 into (x+2) to get 4.' },
          { question: 'Given the graph of an activation function, find the limit as x approaches 0.', difficulty: 'Easy', answer: 'Visually inspect the y-value the function approaches from both the left and the right of x=0. If they meet, that is the limit.' },
        ],
      },
      {
        id: '1-2',
        title: 'Estimating Limit Values from Graphs',
        sources: ['ML Foundations'],
        academicStandard: 'Look at the graph of a function. Trace the curve with your finger from the left side towards an x-value, \'c\', and do the same from the right side. If your fingers are pointing to the same y-value, that\'s the limit. This holds true even if there is a hole (an open circle) at that point. If you have to "jump" from one point to another (a discontinuity), the limit does not exist (DNE).',
        engineersTranslation: 'This is how we visually debug model training. Plot your model\'s loss (error) on the y-axis against the training epochs (time) on the x-axis. If the loss curve smoothly approaches a low, flat line (a horizontal asymptote), your model is learning and converging to a solution. The limit exists. If the loss curve jumps around erratically or shoots up to infinity, the limit does not exist. This tells you your learning rate is too high, and the model is unstable.',
        lecture: ``,
        practiceProblems: [
          { question: 'Use a table of values to estimate lim (x->0) of (e^x - 1)/x.', difficulty: 'Medium', answer: 'By testing values like x=0.1, 0.01, and 0.001, you will see the output approaches 1. This is the definition of the derivative of e^x at x=0.' },
        ],
      },
      {
        id: '1-3',
        title: 'Estimating Limit Values from Tables',
        sources: ['ML Foundations'],
        academicStandard: 'If you have a table of x-values getting closer and closer to \'c\' (e.g., 1.9, 1.99, 1.999) and their corresponding f(x) values, you can see the trend. If the f(x) values are getting closer and closer to a single number, that is your estimated limit.',
        engineersTranslation: 'This is exactly what we do in hyperparameter tuning, specifically with a grid search or random search. We create a "table" of different learning rates (e.g., 0.1, 0.01, 0.001) and run short training sessions for each. We then look at the resulting validation accuracy for each rate to see which value our performance "limits" out at, helping us pick the best one.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-4',
        title: 'Determining Limits Using Algebraic Properties (Limit Laws)',
        sources: ['ML Foundations'],
        academicStandard: 'Limit laws let us break down complex limits into simpler ones. For example, the limit of a sum is the sum of the limits: lim(f+g) = lim(f) + lim(g). This also applies to products, quotients, and constants.',
        engineersTranslation: 'This is the principle that makes modern automatic differentiation (autodiff) frameworks like TensorFlow and PyTorch possible. They build a "computational graph" where every complex function is broken down into a series of simple operations (add, multiply, etc.). The limit laws guarantee that they can calculate the gradient for each tiny piece (each node in the graph) and then correctly combine them to get the gradient for the entire, complex model.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find lim (x->inf) of (3x^2 - x + 4)/(2x^2 + 5x - 8) to analyze model end-behavior.', difficulty: 'Medium', answer: 'Divide all terms by the highest power (x^2). The limit becomes the ratio of the leading coefficients, which is 3/2.' },
          { question: 'Calculate the limit of a piecewise activation function at a boundary point.', difficulty: 'Hard', answer: 'Calculate the limit from the left and the right of the boundary. The overall limit exists only if the left-hand and right-hand limits are equal.' },
        ],
      },
      {
        id: '1-5',
        title: 'Determining Limits Using Direct Substitution',
        sources: ['ML Foundations'],
        academicStandard: 'For most "well-behaved" functions (polynomials, sine, cosine, exponentials), the limit at a point \'c\' is simply the function\'s value at that point, f(c). If you can plug in the number and get a valid answer (not dividing by zero), that\'s your limit. This works because these functions are continuous.',
        engineersTranslation: 'This is the "inference" or "prediction" phase of a machine learning model. Once the model is trained and its weights are set, making a prediction is just a giant "direct substitution." You plug in your input data (like an image or text), it flows through the network of continuous activation functions, and you get a valid output.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-6',
        title: 'Determining Limits Using Algebraic Manipulation',
        sources: ['ML Foundations'],
        academicStandard: 'Sometimes direct substitution gives you an "indeterminate form" like 0/0. This is a clue that there is a "hole" in the graph. To find the height of that hole, you can use algebraic techniques like factoring, expanding, or multiplying by the conjugate to simplify the expression and cancel out the term causing the division by zero. After canceling, you can use direct substitution.',
        engineersTranslation: 'This is analogous to feature engineering and handling numerical instability. If a feature in your dataset has zero variance, it can cause division by zero during normalization. Our "algebraic manipulation" is to remove that feature or regularize the denominator (e.g., adding a small epsilon) to prevent the model from crashing. The 0/0 is a sign that our representation is flawed, and we need to simplify it.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-7',
        title: 'Selecting Procedures for Determining Limits',
        sources: ['ML Foundations'],
        academicStandard: 'This is about developing a strategy. 1. Always try direct substitution first. It\'s the easiest. 2. If you get 0/0, you know you need to manipulate the algebra (factor, etc.). 3. If you get a number divided by 0 (e.g., 5/0), you know you have a vertical asymptote. 4. If you\'re dealing with infinity, divide by the highest power of x.',
        engineersTranslation: 'This is model selection and debugging workflow. 1. Start with the simplest model (e.g., Linear Regression). If it works, you\'re done. 2. If it fails (underfits), you know you need a more complex model (e.g., a Neural Network). 3. If your training loss goes to NaN (Not a Number), you know you have exploding gradients (a vertical asymptote). 4. If your model\'s performance plateaus, you\'re at a horizontal asymptote.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-8',
        title: 'Determining Limits Using the Squeeze Theorem',
        sources: ['ML Foundations'],
        academicStandard: 'If a function f(x) is "squeezed" between two other functions, g(x) and h(x), for all x near \'c\', and if g(x) and h(x) have the same limit L at \'c\', then f(x) must also have the limit L at \'c\'.',
        engineersTranslation: 'This is the principle behind Gradient Clipping. During training, gradients can sometimes become astronomically large ("explode"), which would send the model weights flying into unstable territory. Gradient Clipping "squeezes" the gradients by forcing them to stay within a predefined range (e.g., between -1 and 1). We define an upper and lower bound (g and h), and if our gradient (f) tries to go outside them, we force it back to the boundary. This ensures the training process converges.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-9',
        title: 'Exploring Types of Discontinuities',
        sources: ['ML Foundations'],
        academicStandard: '1. **Removable (a hole):** The limit exists, but the function\'s value at that point is either undefined or different from the limit. 2. **Jump:** The limit from the left does not equal the limit from the right. The graph "jumps" from one y-value to another. 3. **Infinite (a vertical asymptote):** The function\'s value shoots up to +∞ or down to -∞.',
        engineersTranslation: 'These are types of data errors or model behaviors. 1. **Removable:** A single missing data point (NaN) in a time series. We can often "fix" it by imputing the value (filling it in with an average). 2. **Jump:** A sudden change in the data-generating process (a "regime shift"). For example, a stock price after a surprise announcement, or a sensor that suddenly changes its calibration. 3. **Infinite:** Exploding gradients during training. The loss function hits a vertical asymptote and the model outputs NaNs.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-10',
        title: 'Defining Continuity at a Point',
        sources: ['ML Foundations'],
        academicStandard: 'A function f is continuous at a point \'c\' if it meets three conditions: 1. f(c) is defined (the point exists). 2. lim(x→c) f(x) exists (no jumps). 3. lim(x→c) f(x) = f(c) (the limit equals the point\'s value, no holes). In simple terms, you can draw the graph through that point without lifting your pen.',
        engineersTranslation: 'We need our activation functions to be continuous. Backpropagation relies on the chain rule, which requires taking derivatives. If an activation function had a "jump," its derivative would be undefined at that point, breaking the chain of gradients and making it impossible to train the network. This is why we use functions like Sigmoid, Tanh, and even ReLU (which has one tricky spot, but is continuous everywhere).',
        lecture: ``,
        practiceProblems: [
          { question: 'Determine if a given activation function is continuous at all points.', difficulty: 'Medium', answer: 'An activation function is continuous if its graph can be drawn without lifting the pen. Check for any jumps, holes, or vertical asymptotes.' }
        ],
      },
      {
        id: '1-11',
        title: 'Confirming Continuity Over an Interval',
        sources: ['ML Foundations'],
        academicStandard: 'A function is continuous over an interval [a, b] if it is continuous at every single point within that interval. There are no holes, jumps, or vertical asymptotes anywhere in that range.',
        engineersTranslation: 'This is a fundamental assumption in many models. For time series prediction (e.g., stock prices, weather), we assume the underlying process is continuous. We wouldn\'t try to predict a stock price if we thought it could teleport from $100 to $500 without passing through the values in between. Continuity allows us to believe that past data has predictive power for the immediate future.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-12',
        title: 'Removing Discontinuities',
        sources: ['ML Foundations'],
        academicStandard: 'This only works for removable discontinuities (holes). If f(x) has a hole at x=c and the limit is L, we can create a new, continuous function g(x) that is identical to f(x) everywhere except at c, where we define g(c) = L. We\'ve "plugged the hole."',
        engineersTranslation: 'This is Data Imputation, a critical step in data cleaning. When you have missing values (NaNs) in your dataset, you can\'t feed them into most ML algorithms. "Removing the discontinuity" means filling in those missing values. A common strategy is to fill the hole with the mean or median of the column, which is like finding the "limit" of the surrounding data and plugging the hole with that value.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-13',
        title: 'Connecting Infinite Limits and Vertical Asymptotes',
        sources: ['ML Foundations'],
        academicStandard: 'When the limit of f(x) as x approaches \'c\' is +∞ or -∞, it means the function is growing or shrinking without bound. This corresponds to a vertical asymptote at x=c on the graph. A classic example is f(x) = 1/x at x=0.',
        engineersTranslation: 'This is the Exploding Gradient Problem. In a deep neural network, if weights are repeatedly multiplied and are slightly greater than 1, the gradients can grow exponentially during backpropagation. They are heading towards an "infinite limit." The training loss suddenly spikes to infinity (or NaN), which is the computational equivalent of the function hitting a vertical asymptote.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-14',
        title: 'Connecting Limits at Infinity and Horizontal Asymptotes',
        sources: ['ML Foundations'],
        academicStandard: 'When the limit of f(x) as x approaches +∞ or -∞ is a finite number L, it means the function settles down to a specific value in the long run. This corresponds to a horizontal asymptote at y=L. For example, lim(x→∞) 1/x = 0.',
        engineersTranslation: 'This is Model Convergence. When we train a model, we want the loss function to have a horizontal asymptote, ideally at y=0. As the number of training epochs (x) goes to infinity, we hope the error (y) settles down to a stable minimum value. If the loss keeps decreasing, it hasn\'t converged yet. If it\'s flat, it has hit its limit.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '1-15',
        title: 'Working with the Intermediate Value Theorem (IVT)',
        sources: ['ML Foundations'],
        academicStandard: 'If a function \'f\' is continuous on a closed interval [a, b], then it must take on every y-value between f(a) and f(b). In other words, to get from height f(a) to f(b), you must pass through all the heights in between.',
        engineersTranslation: 'IVT guarantees the existence of Decision Boundaries. In a binary classifier (e.g., Cat vs. Dog), the model outputs a continuous value (a probability) which we might map to +1 for "Cat" and -1 for "Dog". If the model sees an image that is definitively a cat (outputting 0.9) and another that is definitively a dog (outputting -0.8), the IVT guarantees that somewhere in the space between those two inputs, there must exist an input that results in an output of exactly 0. This "0" line is the decision boundary, and IVT is the mathematical justification for its existence.',
        lecture: ``,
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
            academicStandard: 'The average rate of change between two points is the slope of the secant line connecting them: `(f(b) - f(a)) / (b - a)`. The instantaneous rate of change at a single point is the slope of the tangent line at that point, which is found by taking the limit as the two points get infinitely close together.',
            engineersTranslation: 'When training a model, we calculate the loss over a *batch* of data. This gives us an *average rate of change* of the loss. However, to update a specific weight, we need to know the *instantaneous rate of change* of the loss with respect to that one weight. This tells us the exact direction and magnitude to adjust the weight to improve the model. The instantaneous rate is the gradient, our learning signal.',
            lecture: ``,
            practiceProblems: [
              { question: 'Find the derivative of a simple cost function like f(w) = w^2 using the limit definition.', difficulty: 'Medium', answer: 'f\'(w) = lim(h->0) [(w+h)^2 - w^2]/h = lim(h->0) [w^2 + 2wh + h^2 - w^2]/h = lim(h->0) [2wh + h^2]/h = lim(h->0) 2w + h = 2w.' }
            ],
        },
        {
            id: '2-2',
            title: 'Defining the Derivative of a Function and Notation',
            sources: ['Core ML'],
            academicStandard: 'The derivative, denoted f\'(x) or dy/dx, is the formal definition of the instantaneous rate of change. It is defined by the limit of the difference quotient: `f\'(x) = lim(h→0) [f(x+h) - f(x)] / h`.',
            engineersTranslation: 'This formula is the principle behind **Gradient Checking**. Before deep learning libraries had reliable automatic differentiation, engineers would use this formula to write a slow, but accurate, numerical gradient calculator. They would then compare its output to their hand-coded analytical gradient to ensure their backpropagation implementation was correct. It\'s the fundamental "unit test" for the mathematics of machine learning.',
            lecture: ``,
            practiceProblems: [],
        },
        {
            id: '2-3',
            title: 'Estimating Derivatives of a Function at a Point',
            sources: ['Core ML'],
            academicStandard: 'If you only have a graph or a table of data, you can\'t find the exact derivative. Instead, you can approximate it by calculating the slope of a secant line between two very close points. The most common method is the "symmetric difference quotient," which uses points equally spaced on either side of your target point.',
            engineersTranslation: 'This is common in **Reinforcement Learning (RL)**, particularly in policy gradient methods when the environment is a black box. We don\'t have a nice, smooth function for the reward. So, we "jiggle" the policy parameters (our \'x\') a little bit and observe the change in total reward (our \'f(x)\'). The estimated slope (change in reward / change in parameter) gives us an approximation of the gradient, telling us how to update our policy to get more rewards.',
            lecture: ``,
            practiceProblems: [],
        },
        {
            id: '2-4',
            title: 'Connecting Differentiability and Continuity',
            sources: ['Core ML'],
            academicStandard: 'A crucial theorem states that if a function is differentiable at a point, it must be continuous at that point. You can\'t have a defined slope where there is a break or jump. The converse is not true: a function can be continuous but not differentiable. The classic example is the absolute value function, f(x) = |x|, which is continuous at x=0 but has a sharp corner, so it is not differentiable there.',
            engineersTranslation: 'This brings us to the **ReLU (Rectified Linear Unit)** activation function, f(x) = max(0, x). ReLU is the most popular activation function in deep learning. It\'s continuous everywhere, but it\'s not differentiable at x=0 due to its sharp corner. In theory, this is a problem for gradient descent. In practice, we "hack" it: we simply declare the derivative at x=0 to be 0 or 1. The chance of landing exactly on 0 is so small that this workaround is highly effective and allows us to use this computationally efficient function.',
            lecture: ``,
            practiceProblems: [],
        },
        {
            id: '2-5',
            title: 'Applying the Power Rule',
            sources: ['Core ML'],
            academicStandard: 'A simple but powerful rule for differentiating terms of the form x^n. The rule is: d/dx(x^n) = n*x^(n-1). You bring the exponent down as a multiplier and then subtract one from the exponent.',
            engineersTranslation: 'This is fundamental for **Polynomial Regression**. If you\'re fitting a model like y = w₃x³ + w₂x² + w₁x + b, the cost function (like Mean Squared Error) will be a polynomial of the weights (w₃, w₂, w₁). The power rule gives you the exact gradient for each weight, telling you precisely how to update them to minimize the error and fit the curve to the data.',
            lecture: ``,
            practiceProblems: [
              { question: 'Find the derivative of a polynomial regression model f(w) = 3w^4 - 5w^2 + 2.', difficulty: 'Easy', answer: 'Using the power rule, f\'(w) = 12w^3 - 10w.' }
            ],
        },
        {
            id: '2-6',
            title: 'Derivative Rules: Constant, Sum, Difference, Constant Multiple',
            sources: ['Core ML'],
            academicStandard: 'These rules, collectively known as the "linearity of the derivative," state that you can differentiate complex expressions term by term. For example, d/dx[c*f(x) + d*g(x)] = c*f\'(x) + d*g\'(x).',
            engineersTranslation: 'This property is what allows us to have complex **Loss Functions**. A standard loss function in modern ML is a sum of terms, like `Total_Loss = Data_Loss + L2_Regularization_Loss + L1_Regularization_Loss`. The linearity of differentiation means we can calculate the gradient for each of these components independently and then simply add them up to get the total gradient for our update step. This makes the code and the math much more modular and manageable.',
            lecture: ``,
            practiceProblems: [],
        },
        {
            id: '2-7',
            title: 'Derivatives of cos(x), sin(x), e^x, and ln(x)',
            sources: ['Core ML'],
            academicStandard: 'These are foundational derivatives to memorize:\n- d/dx(sin x) = cos x\n- d/dx(cos x) = -sin x\n- d/dx(e^x) = e^x\n- d/dx(ln x) = 1/x',
            engineersTranslation: 'These functions and their derivatives are everywhere in ML:\n- **e^x:** Forms the basis of the **Softmax** function for multi-class classification, turning raw scores into probabilities. Its clean derivative, e^x, makes backpropagation straightforward.\n- **ln(x):** The core of **Cross-Entropy Loss** (also called Log Loss). The derivative, 1/x, is incredibly powerful. When the model makes a confident wrong prediction (e.g., predicts a probability of 0.001 for the correct class), the loss is high, and the gradient (1/0.001 = 1000) is huge, forcing the model to make a large correction.',
            lecture: ``,
            practiceProblems: [],
        },
        {
            id: '2-8',
            title: 'The Product Rule',
            sources: ['Core ML'],
            academicStandard: 'Used to differentiate the product of two functions. The rule is: d/dx[f(x)g(x)] = f(x)g\'(x) + g(x)f\'(x). "The first times the derivative of the second, plus the second times the derivative of the first."',
            engineersTranslation: 'The product rule is essential for backpropagating through multiplication operations in a neural network. This happens constantly in modern architectures like LSTMs and Transformers.\n- **LSTM Gates:** The input gate is multiplied by the new information.\n- **Attention Mechanisms:** The query vector is multiplied by the key vector.\nTo calculate how a change in either function affects the output, we must use the product rule to distribute the gradients correctly.',
            lecture: ``,
            practiceProblems: [
              { question: 'Differentiate a function representing interacting features, y = (w_1*x^2+1)(w_2*x^3-1).', difficulty: 'Medium', answer: 'Let f(x) = w_1*x^2+1 and g(x) = w_2*x^3-1. Then f\'(x) = 2w_1x and g\'(x) = 3w_2x^2. The derivative is f\'g + fg\' = (2w_1x)(w_2*x^3-1) + (w_1*x^2+1)(3w_2x^2).' }
            ],
        },
        {
            id: '2-9',
            title: 'The Quotient Rule',
            sources: ['Core ML'],
            academicStandard: 'Used to differentiate the division of two functions. The rule is: d/dx[f(x)/g(x)] = (g(x)f\'(x) - f(x)g\'(x)) / [g(x)]². "Low d-high minus high d-low, square the bottom and away we go."',
            engineersTranslation: 'This rule is critical for layers that involve normalization, most notably **Batch Normalization**. In Batch Norm, the input is normalized by subtracting the mean and dividing by the standard deviation. This division is a quotient. To backpropagate through a Batch Norm layer and calculate the gradients for the input and the layer\'s learnable parameters (gamma and beta), the quotient rule is applied under the hood by the autodiff engine.',
            lecture: ``,
            practiceProblems: [
              { question: 'Find the derivative of a normalized output, y = (sin(x))/(x).', difficulty: 'Medium', answer: 'Using the quotient rule: (x*cos(x) - sin(x)*1) / x^2.' }
            ],
        },
        {
            id: '2-10',
            title: 'Derivatives of Tangent, Cotangent, Secant, Cosecant',
            sources: ['Robotics'],
            academicStandard: 'These are derived from the derivatives of sin(x) and cos(x) using the quotient rule. For instance, tan(x) = sin(x)/cos(x). Their derivatives are: d/dx(tan x) = sec²(x), etc.',
            engineersTranslation: 'While less common in mainstream deep learning, these are indispensable in **Robotics and 3D Graphics**. For a robotic arm, the positions of the end effector are determined by angles and lengths, often involving trigonometric relationships. To control the arm\'s velocity (the derivative of position), you need the derivatives of these trig functions. This is core to inverse kinematics, which calculates the joint angles needed to place the hand in a desired position.',
            lecture: ``,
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
        academicStandard: 'The chain rule is used to find the derivative of a composite function, which is a function nested inside another function, like f(g(x)). The rule states: `d/dx[f(g(x))] = f\'(g(x)) * g\'(x)`. You take the derivative of the "outside" function (while keeping the "inside" function as its input) and multiply it by the derivative of the "inside" function.',
        engineersTranslation: 'This is **Backpropagation**. A deep neural network is just a massive, nested composite function: `Loss(Layer_N(...Layer_2(Layer_1(input))...))`. To figure out how a tiny change in a weight in the first layer affects the final loss, we use the chain rule. It tells us how to propagate the "error signal" (the gradient) backward through the network, layer by layer. Each step backward is one application of the chain rule. `dL/dw = dL/da * da/dz * dz/dw`. It\'s a chain of dependencies, and the chain rule is the mechanism for calculating it.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the derivative of a simple 2-layer network activation, f(x) = sigmoid(w*x^2).', difficulty: 'Medium', answer: 'f\'(x) = sigmoid\'(w*x^2) * (2wx). The derivative of sigmoid(u) is sigmoid(u)*(1-sigmoid(u)).' },
          { question: 'Differentiate y = (w*x^3 + b)^5.', difficulty: 'Medium', answer: 'Using the chain rule: y\' = 5(w*x^3 + b)^4 * (3wx^2).' },
        ],
      },
      {
        id: '3-2',
        title: 'Implicit Differentiation',
        sources: ['Optimization'],
        academicStandard: 'Used when you have an equation involving x and y where you can\'t easily solve for y. For example, the equation of a circle: x² + y² = 25. You differentiate both sides of the equation with respect to x. The key is that whenever you differentiate a term with y, you must multiply by dy/dx (as a consequence of the chain rule). Then, you algebraically solve for dy/dx.',
        engineersTranslation: 'Implicit differentiation is used to understand the geometry of **Decision Boundaries**. A classifier like a Support Vector Machine (SVM) defines a decision boundary implicitly. We don\'t have a nice `y = f(x)` formula for the boundary. Implicit differentiation allows us to find the slope of this boundary at any point. This is crucial for advanced techniques like **Adversarial Attacks**, where we want to find the smallest possible change to an input that will "push" it over the decision boundary, causing the model to misclassify it. We need the slope of the boundary to know which direction is the most efficient "push."',
        lecture: ``,
        practiceProblems: [
          { question: 'Find dw_2/dw_1 for a constraint equation w_1^2 + w_2^2 = 1.', difficulty: 'Hard', answer: 'Differentiating with respect to w_1: 2w_1 + 2w_2 * (dw_2/dw_1) = 0. Solving for dw_2/dw_1 gives -w_1/w_2.' }
        ],
      },
      {
        id: '3-3',
        title: 'Differentiating Inverse Functions',
        sources: ['Generative AI'],
        academicStandard: 'If f(x) and g(x) are inverse functions, their graphs are reflections across the line y=x. If the point (a, b) is on the graph of f, then (b, a) is on the graph of g. The derivative of the inverse has a special relationship: `g\'(b) = 1 / f\'(a)`. The slope of the inverse at a point is the reciprocal of the original function\'s slope at the corresponding point.',
        engineersTranslation: 'This describes the relationship between an **Encoder and a Decoder** in models like Autoencoders or VAEs. The encoder `z = f(image)` maps a high-dimensional image to a low-dimensional latent code `z`. The decoder `image\' = g(z)` tries to reconstruct the image from the code. The derivatives are reciprocal. If the encoder is very sensitive (a small change in the image leads to a big change in the code, so f\' is large), then the decoder must be insensitive (a big change in the code is needed to make a small change in the image, so g\' is small). This helps us understand the stability and information content of the latent space.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the derivative of an inverse activation function like arcsin(x).', difficulty: 'Hard', answer: 'The derivative of arcsin(x) is 1 / sqrt(1 - x^2).' }
        ],
      },
      {
        id: '3-4',
        title: 'Differentiating Inverse Trigonometric Functions',
        sources: ['Robust Statistics'],
        academicStandard: 'These are specific formulas derived from implicit differentiation. The two most important are:\n- d/dx(arcsin x) = 1 / sqrt(1 - x²)\n- d/dx(arctan x) = 1 / (1 + x²)',
        engineersTranslation: 'The derivative of arctan is particularly interesting in ML. The arctan function is sometimes used as an activation function (like its cousin, `tanh`) because it squashes any real number into a bounded range (-π/2, π/2). Its derivative, `1 / (1 + x²)`, looks like a bell curve. This means that for inputs far from zero (outliers), the gradient is very small. This property provides a form of automatic **robustness to outliers**; extreme input values won\'t cause excessively large gradient updates, which can help stabilize training.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '3-5',
        title: 'Selecting Procedures for Calculating Derivatives',
        sources: ['Deep Learning Frameworks'],
        academicStandard: 'This is the skill of looking at a complex function and identifying the main structure to decide which rule to apply first. Is it primarily a product? A quotient? A composite function? You work from the "outside in." For example, in `sin(x² * e^x)`, the outermost function is `sin`, so you start with the chain rule. The "inside" part is a product, so you\'ll then need the product rule.',
        engineersTranslation: 'This is exactly what an **autodiff engine** does when it builds a **computational graph**. It parses your code, not as a flat set of instructions, but as a hierarchical graph of operations. It performs a topological sort on this graph to determine the correct order of operations for the forward pass, and then traverses the graph in reverse order, applying the correct derivative rule (chain, product, sum, etc.) at each node to perform backpropagation.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '3-6',
        title: 'Calculating Higher-Order Derivatives',
        sources: ['Optimization'],
        academicStandard: 'This means taking the derivative of a derivative. The first derivative, f\'(x), gives the slope. The second derivative, f\'\'(x), gives the rate of change of the slope, which tells us about the function\'s concavity (is it shaped like a bowl or a dome?).',
        engineersTranslation: 'Higher-order derivatives are central to more advanced optimization methods.\n- **First Derivative (Gradient):** Tells us the direction of steepest ascent (which way is "up"). Gradient Descent just takes a step in the opposite direction.\n- **Second Derivative (Hessian):** The matrix of all second-order partial derivatives. It describes the *curvature* of the loss surface. Optimizers like **Newton\'s Method** use the Hessian to find a much more direct path to the minimum. Instead of just knowing which way is "down," it knows the shape of the valley and can jump closer to the bottom. Calculating the full Hessian is expensive for large models, but approximations of it are used in many modern optimizers (like Adam).',
        lecture: ``,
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
        academicStandard: 'This is about translating the mathematical result into a meaningful English sentence with units. If V(t) is the volume of water in a tank in liters and \'t\' is time in minutes, then V\'(5) = -2.5 means "At exactly 5 minutes, the volume of water in the tank is decreasing at a rate of 2.5 liters per minute."',
        engineersTranslation: 'This is critical for understanding **Gradient Magnitudes**. If your loss `L` is measured in "error units" and a weight `w` has no units, the gradient `dL/dw` has units of "error per weight unit." If your gradients are huge (e.g., 10^9), it means the loss is hyper-sensitive to that weight. This tells you your **Learning Rate** is probably way too high, as a small step will cause a massive, unstable change in the loss. This interpretation is key to debugging unstable training.',
        lecture: ``,
        practiceProblems: [
          { question: 'A model\'s loss is L(w) = w^3 - 6w^2 + 9w. Find the rate of change of the loss at w=2.', difficulty: 'Easy', answer: 'L\'(w) = 3w^2 - 12w + 9. At w=2, L\'(2) = 3(4) - 12(2) + 9 = 12 - 24 + 9 = -3. The loss is decreasing.' }
        ],
      },
      {
        id: '4-2',
        title: 'Straight-Line Motion: Position, Velocity, and Acceleration',
        sources: ['Optimization'],
        academicStandard: '- **Position `s(t)`:** Where an object is at time `t`.\n- **Velocity `v(t) = s\'(t)`:** How fast the position is changing. Positive means moving forward, negative means moving backward.\n- **Acceleration `a(t) = v\'(t) = s\'\'(t)`:** How fast the velocity is changing. It\'s the "force" acting on the object.\n- **Speed:** The absolute value of velocity, `|v(t)|`.',
        engineersTranslation: 'This is the physical analogy for **Momentum-based Optimizers**. Think of gradient descent as navigating a hilly landscape.\n- **Position `s(t)`:** The current values of your model\'s weights.\n- **"Force" (proportional to Acceleration):** The negative gradient `-∇L`. It\'s the force pulling the ball downhill.\n- **Velocity `v(t)`:** The update step. In basic gradient descent, velocity is just proportional to the force (gradient). In **SGD with Momentum**, the velocity is an *accumulation* of past gradients, like a heavy ball that builds up speed. `v_new = β*v_old + (1-β)*gradient`. This helps the ball "roll" over small bumps (local minima) and move faster in consistent downhill directions.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '4-3',
        title: 'Rates of Change in Other Applied Contexts',
        sources: ['Cloud & Latency'],
        academicStandard: 'Applying the concept of derivatives to fields beyond physics, such as economics (marginal cost), biology (population growth), or chemistry (reaction rates). For example, if C(x) is the cost to produce x items, C\'(x) is the "marginal cost" – the cost of producing one additional item.',
        engineersTranslation: 'This is crucial for **Performance and Cost Modeling**.\n- **Latency:** If L(n) is the time it takes to process a sequence of length \'n\', L\'(n) is the marginal latency cost of adding one more token. For a Transformer model, L(n) can be O(n²), so L\'(n) is O(n). This tells you that doubling the sequence length will more than double the processing time.\n- **Cloud Costs:** If C(u) is the monthly bill for \'u\' users, C\'(u) is the marginal cost per user, which informs pricing and scaling strategies.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '4-4',
        title: 'Related Rates (Introduction & Solving)',
        sources: ['Generative AI'],
        academicStandard: 'These problems involve two or more quantities that are changing over time and are related by some geometric formula (e.g., Pythagorean theorem, volume of a cone). The procedure is to write down the "linking" equation, differentiate both sides *with respect to time (t)*, and then plug in the known rates and values to solve for the unknown rate.',
        engineersTranslation: 'This models **Coupled Systems**, which are common in machine learning. The classic example is a **Generative Adversarial Network (GAN)**.\n- Let G be the "goodness" of the Generator and D be the "goodness" of the Discriminator.\n- They are linked by a zero-sum game: as G gets better, D gets worse, and vice-versa. `dG/dt` is related to `-dD/dt`.\nIf one part of the system learns too quickly (its rate is too high), the other part can\'t keep up, and the entire system fails to train (mode collapse). Understanding these related rates is key to balancing the training dynamics of complex systems.',
        lecture: ``,
        practiceProblems: [
          { question: 'A spherical cell in a simulation is growing at 100 µm³/s. How fast is the radius increasing when the radius is 10 µm?', difficulty: 'Hard', answer: 'V = (4/3)πr^3. dV/dt = 4πr^2(dr/dt). 100 = 4π(10^2)(dr/dt). dr/dt = 100 / (400π) = 1/(4π) µm/s.' }
        ],
      },
      {
        id: '4-5',
        title: 'Approximating Values Using Local Linearity (Linearization)',
        sources: ['Core ML'],
        academicStandard: 'The core idea is that if you zoom in far enough on any smooth curve, it looks like a straight line. The tangent line at a point `x=a` provides a good linear approximation of the function near `a`. The formula for this line is `L(x) = f(a) + f\'(a)(x - a)`.',
        engineersTranslation: 'This is the **fundamental assumption of Gradient Descent**. The entire field of deep learning is built on this approximation. At any point on the multi-billion-dimensional loss surface, we calculate the gradient (f\'(a)). We then assume, for a very small step, that the surface is a flat plane (a linear approximation). We take a small step in the direction of steepest descent along that plane. Then we recalculate the gradient at the new point and repeat the process millions oftimes. Each update step is one application of local linearity.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '4-6',
        title: 'Using L’Hôpital’s Rule for Indeterminate Forms',
        sources: ['Numerical Stability'],
        academicStandard: 'When taking a limit of a quotient `f(x)/g(x)` results in an indeterminate form (0/0 or ∞/∞), L\'Hôpital\'s Rule allows you to take the derivative of the top and bottom separately and try the limit again: `lim [f(x)/g(x)] = lim [f\'(x)/g\'(x)]`.',
        engineersTranslation: 'L\'Hôpital\'s Rule is the principle behind how we achieve **Numerical Stability** in many computations, especially the Softmax function used in classifiers. The softmax function involves `e^x`. If `x` is a large number, `e^x` becomes `inf`, leading to an `inf/inf` situation. To solve this, libraries use a "Log-Sum-Exp" trick, which involves subtracting the maximum value from all inputs before exponentiating. This is a clever algebraic manipulation that achieves the same goal as L\'Hôpital\'s rule: it recenters the problem in a numerically stable region, avoiding the `inf/inf` indeterminate form without changing the final result.',
        lecture: ``,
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
        academicStandard: 'The MVT states that for a continuous and differentiable function on an interval [a, b], there is at least one point \'c\' within that interval where the instantaneous rate of change (the derivative f\'(c)) is equal to the average rate of change over the whole interval `(f(b) - f(a)) / (b - a)`.',
        engineersTranslation: 'MVT provides a **guarantee of learnability**. It tells us that if our loss function is smooth (differentiable), then the path from our initial random weights (a) to our final trained weights (b) must contain gradients that, on average, point in the right direction. It connects the overall "average improvement" we achieved with the individual gradient steps we took along the way. It\'s a theoretical assurance that the gradient is a trustworthy signal for navigation on the loss surface.',
        lecture: ``,
        practiceProblems: [
          { question: 'Verify the Mean Value Theorem for a cost function f(w) = w^3 on the interval [0, 2].', difficulty: 'Medium', answer: 'f\'(w) = 3w^2. Avg slope = (f(2)-f(0))/(2-0) = 8/2 = 4. Set 3c^2=4, so c = sqrt(4/3) which is in [0, 2].' }
        ],
      },
      {
        id: '5-2',
        title: 'Extreme Value Theorem (EVT), Global vs. Local Extrema',
        sources: ['Optimization'],
        academicStandard: 'The EVT guarantees that any continuous function on a *closed* interval [a, b] must have an absolute maximum and an absolute minimum value on that interval. These can occur either at "critical points" (where f\'(x) = 0 or is undefined) or at the endpoints of the interval.',
        engineersTranslation: 'This describes the **Loss Landscape** of a machine learning model.\n- **Global Minimum:** The theoretical "perfect" set of weights for the model. This is what we dream of finding.\n- **Local Minimum:** A point where the model is "stuck." The loss is lower than at all nearby points, so the gradient is zero, and gradient descent stops. However, there may be a much deeper valley (a better solution) far away.\n- **Saddle Point:** A point where the gradient is zero, but it\'s a minimum in some directions and a maximum in others (like the center of a horse\'s saddle).\nFor non-convex functions like neural network loss surfaces, we are almost never guaranteed to find the global minimum. Our goal is to find a "good enough" local minimum.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '5-3',
        title: 'Determining Intervals on Which a Function is Increasing or Decreasing',
        sources: ['Optimization'],
        academicStandard: 'This is determined by the sign of the first derivative.\n- If f\'(x) > 0 on an interval, the function is increasing.\n- If f\'(x) < 0 on an interval, the function is decreasing.\nThe points where f\'(x) = 0 are the turning points (potential minima or maxima).',
        engineersTranslation: 'This is the core logic of **Gradient Descent**. The update rule for a weight `w` is `w_new = w_old - η * ∇L`, where `∇L` is the gradient (the derivative).\n- If the gradient is positive (f\' > 0), it means increasing the weight increases the loss. So, we subtract a value from the weight to move in the decreasing direction.\n- If the gradient is negative (f\' < 0), it means increasing the weight decreases the loss. So, we subtract a negative value, which becomes an addition, again moving us in the correct direction.\nThe sign of the gradient tells us which way is "downhill."',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '5-4',
        title: 'Using the First Derivative Test (Finding Relative Extrema)',
        sources: ['Model Training'],
        academicStandard: 'The first derivative test helps classify critical points. At a critical point `c`:\n- If the sign of f\' changes from `+` to `-`, you have a local maximum.\n- If the sign of f\' changes from `-` to `+`, you have a local minimum.\n- If the sign doesn\'t change, it\'s neither (like in f(x) = x³ at x=0).',
        engineersTranslation: 'This is the logic behind **Early Stopping**. We monitor the validation loss (or accuracy) during training.\n- As long as the validation loss is decreasing (f\' < 0), we continue training.\n- The moment the validation loss starts to *increase* (f\' > 0), we have passed a local minimum. This indicates that the model is beginning to overfit the training data.\nThe first derivative test tells us we\'ve "gone too far," and we should stop and revert to the weights we had at the minimum.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '5-5',
        title: 'Using the Candidates Test (Absolute Extrema)',
        sources: ['Hyperparameter Tuning'],
        academicStandard: 'To find the absolute maximum and minimum of a continuous function on a closed interval [a, b], you create a list of "candidates": the function values at the critical points inside the interval, and the function values at the endpoints (f(a) and f(b)). The biggest value in this list is the absolute max, and the smallest is the absolute min.',
        engineersTranslation: 'This is analogous to **Hyperparameter Grid Search**. When we search for the best learning rate, we define an interval, say [1e-5, 1e-2]. We test a few values in between (our "critical points"), but it\'s crucial to also test the endpoints. Sometimes the best performance isn\'t at a stable point in the middle, but right at the edge of our search space, where the model is on the verge of instability. The candidates test reminds us to always check the boundaries.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '5-6',
        title: 'Concavity and Points of Inflection',
        sources: ['Optimization'],
        academicStandard: 'Concavity is determined by the sign of the second derivative, f\'\'(x).\n- If f\'\'(x) > 0, the function is concave up (shaped like a smile, the slope is increasing).\n- If f\'\'(x) < 0, the function is concave down (shaped like a frown, the slope is decreasing).\nA point of inflection is where the concavity changes (and f\'\'(x) = 0 or is undefined).',
        engineersTranslation: 'The second derivative describes the **curvature of the loss surface**.\n- **High f\'\' (Concave Up):** A narrow, steep valley. This means we should use a small learning rate to avoid overshooting the minimum.\n- **Low f\'\' (Flat):** A wide, flat plain. This means we can use a larger learning rate to make progress faster.\nThis concept is the basis for second-order optimizers, which adapt the learning rate based on the curvature of the loss function.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '5-7',
        title: 'Using the Second Derivative Test to Find Extrema',
        sources: ['Optimization'],
        academicStandard: 'This is an alternative to the first derivative test. At a critical point `c` where f\'(c)=0:\n- If f\'\'(c) > 0 (concave up), `c` is a local minimum.\n- If f\'\'(c) < 0 (concave down), `c` is a local maximum.\n- If f\'\'(c) = 0, the test is inconclusive.',
        engineersTranslation: 'This is the logic of **Newton\'s Method** for optimization. Instead of just using the gradient (f\') to know the direction, Newton\'s method also uses the second derivative (f\'\') to understand the curvature. If it sees that f\'\' > 0 (it\'s in a "bowl"), it can model the bowl as a parabola and jump directly to the bottom in a single step, which is much faster than the many small steps of gradient descent. It\'s powerful but computationally expensive for large models.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the optimal parameters (local extrema) for the loss function L(w) = w^3 - 3w^2 - 9w + 2.', difficulty: 'Medium', answer: 'L\'(w) = 3w^2 - 6w - 9 = 3(w-3)(w+1). Critical points at w=3, w=-1. L\'\'(w) = 6w - 6. L\'\'(3)=12 > 0 (Local Min). L\'\'(-1)=-12 < 0 (Local Max).' },
          { question: 'Determine the convexity of the function g(x) = xe^x.', difficulty: 'Hard', answer: 'g\'(x)=e^x+xe^x. g\'\'(x)=e^x+e^x+xe^x = 2e^x+xe^x = e^x(2+x). The function is convex (concave up) where g\'\'(x) > 0, which is for x > -2.' }
        ],
      },
      {
        id: '5-8',
        title: 'Connecting f, f\', and f\'\'',
        sources: ['Model Monitoring'],
        academicStandard: 'This is about synthesizing information. The roots of f\' are the peaks and valleys of f. The roots of f\'\' are the inflection points of f. The sign of f\' tells you if f is rising or falling. The sign of f\'\' tells you if f is smiling or frowning.',
        engineersTranslation: 'This is reading a **model monitoring dashboard** (like TensorBoard).\n- **f (The Loss Curve):** We want this to go down.\n- **f\' (The Gradient Norm):** This is the magnitude of the gradient. If it\'s large, the model is learning quickly. If it drops to zero, learning has stopped.\n- **f\'\' (Curvature - approximated):** Advanced profilers can give hints about curvature. If the curvature is high and spiky, training might be unstable.\nA good ML engineer looks at all three (or their proxies) to get a complete picture of the training dynamics.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '5-9',
        title: 'Solving Optimization Problems',
        sources: ['Applied ML'],
        academicStandard: 'These are word problems where you must maximize or minimize some quantity subject to a constraint. The process is: 1. Write the primary equation (what to optimize). 2. Write the secondary/constraint equation. 3. Use the constraint to get the primary equation into a single variable. 4. Take the derivative, set it to zero, and solve.',
        engineersTranslation: 'This is **designing a loss function**.\n- **Primary Equation:** The thing we want to minimize, e.g., Mean Squared Error: `Loss = (y_pred - y_true)²`.\n- **Constraint Equation:** A condition we want to enforce, e.g., we don\'t want the model\'s weights `w` to get too large. This is **L2 Regularization**: `w₁² + w₂² + ... ≤ C`.\nThe combined objective function becomes `Loss = (y_pred - y_true)² + λ * (Σ wᵢ²)`. The process of training is the iterative process of finding the `w` that minimizes this entire expression.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the dimensions of a rectangular data batch with maximum area that can be processed with a fixed memory budget.', difficulty: 'Hard', answer: 'Let memory be perimeter P=2L+2W. Area A=L*W. From constraint, L = P/2 - W. A(W)=(P/2 - W)W. A\'(W)=P/2 - 2W = 0. W=P/4. This gives a square batch, which maximizes area for a fixed perimeter.' }
        ],
      },
      {
        id: '5-10',
        title: 'Exploring Behaviors of Implicit Relations',
        sources: ['Geometric DL'],
        academicStandard: 'Analyzing curves that are not functions (like a sideways parabola x = y²), and finding things like vertical tangents (where dx/dy = 0).',
        engineersTranslation: 'This is the study of **Data Manifolds**. High-dimensional data, like images of faces, doesn\'t fill the entire space. It lies on a lower-dimensional, complex, twisted surface called a manifold. This surface is defined implicitly by the data\'s structure. Understanding the tangent space of these implicit manifolds is key to generative modeling. For example, to smoothly morph one face into another ("face interpolation"), we need to find a path along the curved surface of the "face manifold," not a straight line through the ambient space.',
        lecture: ``,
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
        academicStandard: 'Integration is the process of accumulation. If you know a rate of change (like velocity in meters per second), integration allows you to find the total accumulated change (total distance in meters) over an interval. The definite integral of a rate function from `a` to `b` gives the net change in the original quantity between `a` and `b`.',
        engineersTranslation: 'This is fundamental to **Reinforcement Learning (RL)**. An RL agent\'s goal is to maximize its **cumulative reward**. At each step, it gets a small, instantaneous reward. However, to make a good decision, it must consider the integral of all future rewards it expects to receive. A good action is one that leads to a high *accumulation* of rewards over time, not just a high immediate reward.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '6-2',
        title: 'Riemann Sums (Approximating Area)',
        sources: ['Model Evaluation'],
        academicStandard: 'A Riemann Sum is a method for approximating the area under a curve by summing the areas of many thin rectangles. The width of each rectangle is a small step along the x-axis (Δx), and the height is the function\'s value at some point in that interval. As the width of the rectangles approaches zero, the sum approaches the exact value of the definite integral.',
        engineersTranslation: 'This is how we numerically calculate the **Area Under the Curve (AUC)** for a Receiver Operating Characteristic (ROC) curve, a key metric for evaluating classifiers. The ROC curve is not a smooth mathematical function; it\'s a jagged line built from discrete prediction data. To calculate the AUC score, libraries like Scikit-learn use the trapezoidal rule, which is a more accurate version of a Riemann Sum, to approximate the area under this jagged curve.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '6-3',
        title: 'The Fundamental Theorem of Calculus (FTC)',
        sources: ['Optimization Theory'],
        academicStandard: 'The FTC is the bridge between differentiation and integration.\n- **Part 1:** It says that the derivative of an accumulation function is the original function. `d/dx [∫(a to x) f(t)dt] = f(x)`. Differentiation "undoes" integration.\n- **Part 2:** It provides a way to calculate definite integrals. `∫(a to b) F\'(x)dx = F(b) - F(a)`. The integral of a rate of change is simply the net change in the original function.',
        engineersTranslation: 'The FTC (Part 2) is the theoretical underpinning of gradient descent. It tells us that if we sum up (integrate) all the infinitesimal gradient steps we take during training, the result is simply the difference between our final state (low loss) and our initial state (high loss). The path we take (the sum of gradients) correctly connects the start and end points. It guarantees that our local, step-by-step process produces a valid global change.',
        lecture: ``,
        practiceProblems: [
          { question: 'Evaluate the definite integral of a simple probability density function like p(x) = 2x from 0 to 1.', difficulty: 'Easy', answer: 'The integral of 2x is x^2. Evaluated from 0 to 1, this is 1^2 - 0^2 = 1, which represents the total probability.' }
        ],
      },
      {
        id: '6-4',
        title: 'Interpreting Behavior of Accumulation Functions',
        sources: ['Statistics'],
        academicStandard: 'Given an accumulation function `g(x) = ∫(a to x) f(t)dt`, you can analyze the behavior of `g(x)` by looking at `f(t)`. Since `g\'(x) = f(x)`, you know that `g` is increasing where `f` is positive, and `g` has a critical point (max/min) where `f` crosses the x-axis.',
        engineersTranslation: 'This is the relationship between a **Probability Density Function (PDF)** and a **Cumulative Distribution Function (CDF)** in statistics.\n- `f(t)` is the PDF, which gives the probability of a random variable being *at* a certain value.\n- `g(x)` is the CDF, which is the integral of the PDF. It gives the probability of the random variable being *less than or equal to* `x`.\nThe CDF is the accumulation of probability. By looking at the PDF (the rate), we can understand the behavior of the CDF (the accumulation).',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '6-5',
        title: 'Applying Properties of Definite Integrals',
        sources: ['Distributed Computing'],
        academicStandard: 'Integrals have properties like `∫(a to c) = ∫(a to b) + ∫(b to c)`. This means you can split an integral into parts and sum the results. Another property is `∫ c*f(x)dx = c * ∫ f(x)dx`, allowing you to pull out constants.',
        engineersTranslation: 'These properties are the basis for **Distributed Computing** frameworks like MapReduce and Spark. To calculate a metric (an integral) over a massive dataset, we can\'t do it on one machine. Instead, we use the additive property: we split the dataset into chunks (partitions), send each chunk to a different worker machine to calculate the integral over its subset of the data (the "Map" step), and then sum the results from all workers to get the final total (the "Reduce" step).',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '6-6',
        title: 'Finding Antiderivatives (Basic Rules)',
        sources: ['Core ML'],
        academicStandard: 'An antiderivative of a function `f(x)` is a function `F(x)` whose derivative is `f(x)`. For example, an antiderivative of `2x` is `x²`. Since the derivative of any constant is zero, the general antiderivative is `F(x) + C`, where C is the "constant of integration."',
        engineersTranslation: 'The constant of integration `C` is the mathematical equivalent of the **bias term** in a linear model or a neural network layer. The main part of the function `F(x)` determines the "shape" of the output, but the bias term `C` allows this shape to be shifted up or down to better fit the data. Without the bias term, the function would be forced to pass through the origin, severely limiting its expressive power.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '6-7',
        title: 'Integrating Using Substitution (U-Sub)',
        sources: ['Statistical ML'],
        academicStandard: 'U-substitution is the reverse of the chain rule. It\'s used when the integrand contains both a function and its derivative. You set `u` equal to the "inner function," find `du` (the derivative of `u` times `dx`), and transform the integral from being in terms of `x` to being in terms of `u`, which is hopefully simpler to solve.',
        engineersTranslation: 'U-substitution is a manual form of what **Kernel Methods** (like in a Support Vector Machine) do automatically. The goal is to make a problem simpler by changing the variables. By defining a new variable `u` (a "feature map"), we transform the data into a new space (the "kernel space") where the data might become linearly separable or where the integral (e.g., for calculating a probability) becomes much easier to compute.',
        lecture: ``,
        practiceProblems: [
          { question: 'Integrate ∫2x * exp(x^2) dx, a common form in Gaussian distributions.', difficulty: 'Medium', answer: 'Let u = x^2, so du = 2x dx. The integral becomes ∫e^u du = e^u + C. Substituting back, we get e^(x^2) + C.' }
        ],
      },
      {
        id: '6-8',
        title: 'Long Division and Completing the Square',
        sources: ['Data Preprocessing'],
        academicStandard: 'These are algebraic techniques used to rewrite a complex rational function (a fraction of polynomials) into a form that matches one of our known integration rules, most often leading to a form that integrates to `ln(x)` or `arctan(x)`.',
        engineersTranslation: 'This is analogous to **Data Preprocessing and Normalization**. We rarely feed raw data into a model. Instead, we "rewrite" it to have more favorable properties. **Whitening** or applying **Principal Component Analysis (PCA)** are transformations that, like completing the square, aim to decorrelate the features and give them unit variance. This standardized format makes the geometry of the loss function much easier for optimizers like gradient descent to navigate.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '6-9',
        title: 'Using Integration by Parts',
        sources: ['Probabilistic Models'],
        academicStandard: 'This is the reverse of the product rule, used for integrating a product of two functions. The formula is `∫u dv = uv - ∫v du`. The strategy is to choose `u` and `dv` such that the new integral, `∫v du`, is simpler than the original one.',
        engineersTranslation: 'Integration by parts is a key mathematical tool in deriving the update rules for many **Probabilistic Machine Learning** models, such as in **Variational Inference** and **Expectation-Maximization (EM)**. It\'s often used inside an expectation integral (an integral of a function multiplied by a probability distribution) to shift the derivative operator from one part of the expression to another, which is a necessary step to isolate the term you want to optimize.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the integral of ∫x * p(x) dx where p(x) is a probability density function, to find the expected value.', difficulty: 'Hard', answer: 'This requires Integration by Parts. Let u=x and dv=p(x)dx. Then find du and v, and apply the formula. The result gives the mean of the distribution.' }
        ],
      },
      {
        id: '6-10',
        title: 'Integrating Using Linear Partial Fractions',
        sources: ['Signal Processing'],
        academicStandard: 'A technique for breaking down a single complex rational function into a sum of simpler fractions that are easier to integrate. For `1/((x-a)(x-b))`, we can rewrite it as `A/(x-a) + B/(x-b)` and solve for A and B.',
        engineersTranslation: 'This is the principle behind **Independent Component Analysis (ICA)**, a classic signal processing technique. ICA assumes that a complex, observed signal (the big fraction) is actually a linear mixture of several unknown, independent source signals (the simpler fractions). The goal of the algorithm is to find the "unmixing" matrix that recovers the original, independent sources, which is analogous to solving for the coefficients A and B in partial fraction decomposition.',
        lecture: ``,
        practiceProblems: [
          { question: 'Evaluate ∫(5x-3)/(x^2-2x-3) dx.', difficulty: 'Hard', answer: 'Factor the denominator to (x-3)(x+1). Use partial fractions to get A/(x-3) + B/(x+1). Solve for A and B to find A=3, B=2. Integrate to get 3ln|x-3| + 2ln|x+1| + C.' }
        ],
      },
      {
        id: '6-11',
        title: 'Evaluating Improper Integrals',
        sources: ['Statistics', 'RL'],
        academicStandard: 'An improper integral is one where either the limits of integration go to infinity, or the function has a vertical asymptote within the interval. You evaluate them by replacing the "problem spot" with a variable and taking a limit. For example, `∫(1 to ∞) f(x)dx` becomes `lim(b→∞) ∫(1 to b) f(x)dx`.',
        engineersTranslation: 'This is used to verify the validity of **Probability Distributions** and the convergence of **Reinforcement Learning** value functions.\n- A valid PDF must integrate to 1 over the interval (-∞, ∞). You must evaluate this improper integral to prove it.\n- In RL, the value of a state is often the discounted sum of infinite future rewards. We need to be sure that this infinite sum (an integral in continuous time) converges to a finite value. If it diverges, the model is unstable and cannot be trained.',
        lecture: ``,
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
        academicStandard: 'A differential equation is an equation that relates a function to its derivatives. It describes how a quantity changes. For example, "The rate of cooling of an object is proportional to the difference between its temperature and the ambient temperature" becomes `dT/dt = -k(T - T_ambient)`.',
        engineersTranslation: 'This is the heart of **State-Space Modeling** and modern **Physics-Informed Neural Networks (PINNs)**. We describe the world not by what it *is*, but by the *rules that govern its change*. For example, a model of user engagement might be: `d(interest)/dt = a * (clicks) - b * (time_decay)`. The goal of the ML model is to learn the parameters `a` and `b` that best describe the dynamics of the system from observed data.',
        lecture: ``,
        practiceProblems: [
          { question: 'Write a differential equation for "the rate of learning is proportional to the amount of material remaining to be learned."', difficulty: 'Easy', answer: 'Let L be the total material and l(t) be the amount learned. Then d(l)/dt = k(L - l(t)). This is a model for diminishing returns in learning.' }
        ],
      },
      {
        id: '7-2',
        title: 'Verifying Solutions for Differential Equations',
        sources: ['Physics-Informed ML'],
        academicStandard: 'To verify if a function `y = f(x)` is a solution to a differential equation, you calculate the necessary derivatives of `f(x)` (e.g., `y\'` and `y\'\'`) and plug them into the equation. If the equation holds true (e.g., both sides are equal), then the function is indeed a solution.',
        engineersTranslation: 'This is a core component of the **Loss Function for a PINN**. A PINN is a neural network trained to *be* the solution to a DE. Its loss function has multiple parts:\n1.  A standard data loss (how well it fits observed data points).\n2.  A "physics loss" or "equation residual," where we use automatic differentiation to get the derivatives of the network\'s output and plug them into the DE. The loss is the amount by which the equation is *not* satisfied. By minimizing this loss, we force the neural network to obey the laws of physics (or whatever system the DE describes).',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '7-3',
        title: 'Sketching and Reasoning with Slope Fields',
        sources: ['Optimization'],
        academicStandard: 'A slope field is a graphical representation of a differential equation. At each point (x, y) on a grid, you draw a tiny line segment whose slope is equal to the value of `dy/dx` at that point. By following these flow lines, you can visualize the shape of the solution curves without solving the equation algebraically.',
        engineersTranslation: 'A slope field is a **Gradient Field**. It\'s a visualization of the loss landscape of a machine learning model. At every point in the weight space, the negative gradient `-∇L` is a vector that points "downhill." The slope field shows you the direction the optimizer will move from any given point. Looking at the field can reveal the existence of local minima (where flow lines converge) and saddle points (where they flow in from some directions and out in others), giving you an intuition for the training dynamics.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '7-4',
        title: 'Approximating Solutions Using Euler’s Method',
        sources: ['Deep Learning'],
        academicStandard: 'Euler\'s method is a numerical procedure to approximate the solution to a DE. Starting from an initial point `(x₀, y₀)`, you take a small step `h` and use the tangent line to estimate the next point: `y₁ = y₀ + h * f\'(x₀, y₀)`. You repeat this process iteratively to trace out the solution curve.',
        engineersTranslation: 'A **Residual Network (ResNet)** is a direct application of Euler\'s method. A standard neural network layer is `y = F(x)`. A ResNet block is `y = x + F(x)`. If we think of the network\'s depth as "time", this is identical to one forward step of Euler\'s method: `y_next = y_current + step_size * derivative`. This re-framing of deep networks as discretizations of a continuous differential equation was a revolutionary insight (Neural ODEs), explaining why ResNets are so stable and easy to train.',
        lecture: ``,
        practiceProblems: [
          { question: "Use Euler's method with step size h=0.1 to approximate the state w(0.2) for dw/dt = w+t, w(0)=1.", difficulty: 'Hard', answer: 'w(0.1) ≈ w(0) + 0.1*(w(0)+0) = 1 + 0.1*1 = 1.1. Then, w(0.2) ≈ w(0.1) + 0.1*(w(0.1)+0.1) = 1.1 + 0.1*(1.1+0.1) = 1.1 + 0.12 = 1.22.' }
        ],
      },
      {
        id: '7-5',
        title: 'Separation of Variables (General & Particular Solutions)',
        sources: ['Probabilistic Models'],
        academicStandard: 'This is a technique for solving a specific class of DEs where you can algebraically separate all `y` terms to one side of the equation and all `x` terms to the other. You can then integrate both sides independently to find the general solution, which will have a `+ C`. An initial condition (e.g., `y(0) = 1`) allows you to solve for the particular value of `C`.',
        engineersTranslation: 'This is analogous to the **Naive Bayes Classifier**\'s core assumption: conditional independence. Naive Bayes assumes that all features (the \'x\' variables) are independent of each other given the class (the \'y\' variable). This "separation of variables" allows us to model the probability of each feature independently and then simply multiply them together, which is a much easier problem to solve than trying to model their complex joint distribution.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '7-6',
        title: 'Exponential Models (Growth and Decay)',
        sources: ['Deep Learning'],
        academicStandard: 'The differential equation `dy/dt = ky` describes a quantity whose rate of change is proportional to its current amount. The solution is the exponential function `y(t) = C * e^(kt)`. If `k` is positive, it\'s exponential growth; if `k` is negative, it\'s exponential decay.',
        engineersTranslation: 'This perfectly describes **Vanishing and Exploding Gradients** in a simple Recurrent Neural Network (RNN). As the gradient is backpropagated through time, it is repeatedly multiplied by the same weight matrix.\n- If the recurrent weights are greater than 1 (like `k > 0`), the gradient grows exponentially, leading to an **exploding gradient**.\n- If the weights are less than 1 (like `k < 0`), the gradient shrinks exponentially, leading to a **vanishing gradient**, where the network can\'t learn from distant past events.\nThis is the fundamental reason why simple RNNs are hard to train and why more complex architectures like LSTMs (which use addition instead of repeated multiplication) were invented.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '7-7',
        title: 'Logistic Models (Constrained Growth)',
        sources: ['Deep Learning'],
        academicStandard: 'The logistic equation, `dP/dt = kP(1 - P/L)`, models growth that is initially exponential but is limited by a "carrying capacity" `L`. The growth rate is fastest when the population `P` is at `L/2` and slows to zero as `P` approaches `L`. The solution is the S-shaped logistic curve.',
        engineersTranslation: 'This is the **Sigmoid Activation Function**. The sigmoid function `σ(x) = 1 / (1 + e⁻ˣ)` is the solution to the logistic differential equation. We use it as an activation function in binary classification problems precisely because it maps any real-valued input to the range (0, 1), which can be interpreted as a probability. The function\'s "carrying capacity" of 1 and its floor of 0 make it perfect for modeling the probability of a binary outcome. Its derivative is also computationally convenient.',
        lecture: ``,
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
        academicStandard: 'The average value of a continuous function `f(x)` on the interval [a, b] is given by the formula: `Avg = (1 / (b-a)) * ∫(a to b) f(x) dx`. It represents the height of a rectangle that has the same width and the same area as the area under the curve.',
        engineersTranslation: 'This is precisely what a **Global Average Pooling (GAP)** layer does in a Convolutional Neural Network (CNN). After several convolutional layers, we have a set of feature maps (e.g., 7x7 grids of numbers). A GAP layer reduces each feature map to a single number by calculating its average value. This is a more modern alternative to a `Flatten` layer. Mathematically, it\'s calculating the average value integral of that 2D feature map, making the network\'s classification less sensitive to the spatial location of features in the image.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '8-2',
        title: 'Connecting Position, Velocity, and Acceleration',
        sources: ['Robotics'],
        academicStandard: 'Integration allows you to move up the hierarchy of motion.\n- Given velocity `v(t)`, you can find the net change in position (displacement) by integrating: `s_final - s_initial = ∫ v(t) dt`.\n- To find total distance traveled, you must integrate the speed: `∫ |v(t)| dt`.\n- Given acceleration `a(t)`, you find the change in velocity by integrating: `v_final - v_initial = ∫ a(t) dt`.',
        engineersTranslation: 'This is the core challenge of **Inertial Navigation Systems (INS)** used in robotics and drones. The robot has sensors (accelerometers, gyroscopes) that measure its acceleration `a(t)`. To figure out where the robot is (its position `s(t)`), the onboard computer must numerically integrate the acceleration signal twice. The problem is that tiny measurement errors in acceleration accumulate over time, leading to a large "drift" error in the calculated position. This is a direct consequence of the properties of integration.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '8-3',
        title: 'Using Accumulation Functions in Context',
        sources: ['Applied ML'],
        academicStandard: 'An accumulation function, `F(x) = ∫(a to x) f(t) dt`, represents the accumulated amount of some quantity whose rate of change is `f(t)`. If `r(t)` is the rate at which a factory pollutes in kg/hour, then `∫(0 to 8) r(t) dt` is the total kilograms of pollution produced during an 8-hour shift.',
        engineersTranslation: 'This is used to calculate **Customer Lifetime Value (LTV)**. We might build a model that predicts a user\'s "spending rate," `r(t)`, over time. To find their total predicted LTV over the next 2 years, we would calculate the definite integral `∫(0 to 24) r(t) dt`. Business decisions (e.g., how much to spend on acquiring a new customer) are based on this accumulated value (the integral), not just their current spending rate (the derivative).',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '8-4',
        title: 'Finding the Area Between Curves',
        sources: ['Model Evaluation'],
        academicStandard: 'The area between two curves, `f(x)` and `g(x)`, from `x=a` to `x=b` is found by integrating the difference between the top function and the bottom function: `Area = ∫(a to b) [Top(x) - Bottom(x)] dx`.',
        engineersTranslation: 'This concept is used to calculate several key evaluation metrics:\n- **Intersection over Union (IoU)** in object detection: The area of overlap between the predicted bounding box and the ground truth box is an "area between curves" problem.\n- **Area Under the ROC Curve (AUC):** The AUC score is literally the area between the model\'s ROC curve and the x-axis. A perfect model has an AUC of 1. A random model has an AUC of 0.5 (its curve is y=x). The area between the model\'s curve and the random curve, `∫ (ROC(x) - x) dx`, represents the model\'s performance lift over random guessing.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the area between the ROC curve of a perfect classifier (y=1) and a random classifier (y=x).', difficulty: 'Medium', answer: 'The area is ∫(from 0 to 1) of (1 - x)dx. The integral of 1 is x, integral of x is x^2/2. Evaluating from 0 to 1 gives [x - x^2/2]_0^1 = (1 - 1/2) - 0 = 0.5. This area represents the performance gain over random guessing.' }
        ],
      },
      {
        id: '8-5',
        title: 'Volumes with Cross Sections',
        sources: ['Medical Imaging'],
        academicStandard: 'To find the volume of a solid, you can "slice" it into thin pieces, find the area of each slice\'s face (the cross-section), and then integrate that area function over the length of the solid. `Volume = ∫(a to b) A(x) dx`, where `A(x)` is the area of the cross-section at `x`.',
        engineersTranslation: 'This is exactly how **3D Medical Imaging** works. A CT or MRI scanner produces a series of 2D images ("slices") of a patient\'s body. To calculate the volume of a tumor, the software first identifies the area of the tumor in each 2D slice (`A(x)`). Then, it integrates these areas across all the slices (multiplying by the slice thickness, `dx`) to compute the total volume. It is a literal, computational implementation of the volume-by-slicing method.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '8-6',
        title: 'Volumes of Revolution (Disc & Washer Method)',
        sources: ['Generative AI'],
        academicStandard: 'This is a specific application of the slicing method where the cross-sections are circles. A 2D region is revolved around an axis to create a 3D solid.\n- **Disc Method:** If the region is flush against the axis, the volume is `V = π ∫ [R(x)]² dx`, where `R(x)` is the radius.\n- **Washer Method:** If there\'s a gap, the volume is `V = π ∫ ([R_outer(x)]² - [R_inner(x)]²) dx`.',
        engineersTranslation: 'This is conceptually similar to how **Neural Radiance Fields (NeRFs)** render 3D scenes. To determine the color of a single pixel in an image, the algorithm casts a ray from the camera through that pixel into the scene. It then "marches" along this ray, sampling the color and density at many points. It integrates (sums up) the color at each point, weighted by its density, to compute the final pixel color. This process of accumulating information along a 1D ray is analogous to integrating discs to form a 3D volume.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the volume of the solid generated by rotating the region bounded by a distribution p(x), x=4, and y=0 about the x-axis.', difficulty: 'Hard', answer: 'This requires setting up the disc method integral: V = π ∫(from a to b) [p(x)]^2 dx. The exact value depends on the function p(x).' }
        ],
      },
      {
        id: '8-7',
        title: 'Arc Length of a Curve',
        sources: ['Optimization'],
        academicStandard: 'The arc length of a function `y=f(x)` from `x=a` to `x=b` is given by the integral `L = ∫(a to b) sqrt(1 + [f\'(x)]²) dx`. It\'s derived by summing up the lengths of infinitesimally small hypotenuses of right triangles along the curve.',
        engineersTranslation: 'Arc length can be used to analyze the **path of gradient descent**. The "displacement" is the straight-line distance between the initial and final weights. The "arc length" is the actual distance the optimizer traveled along the winding path on the loss surface. If the arc length is much larger than the displacement, it indicates that the optimizer was inefficient, possibly oscillating back and forth. This can be a sign that the learning rate is too high or that the loss landscape is poorly conditioned.',
        lecture: ``,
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
        academicStandard: 'Instead of defining `y` as a function of `x`, we define both `x` and `y` as functions of a third, "parameter" variable, `t`. For example, `x(t) = cos(t)` and `y(t) = sin(t)` describes a circle. To find the slope `dy/dx`, we use the chain rule: `dy/dx = (dy/dt) / (dx/dt)`.',
        engineersTranslation: 'This is the core idea behind **Generative Models** like StyleGAN. The final image (a collection of `(x, y)` pixel values) is not generated directly. Instead, it is generated from a low-dimensional "latent vector" `z` (our parameter `t`). By changing the values in the latent vector `z`, we move along a path in the "image manifold," generating new, plausible faces. Parametric differentiation allows us to ask, "If I tweak this element of the latent vector, how will it affect the final pixels?" This is key to controlling the generated output.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '9-2',
        title: 'Finding Arc Lengths of Parametric Curves',
        sources: ['Robotics'],
        academicStandard: 'To find the length of a curve defined parametrically from `t=a` to `t=b`, you integrate the speed. The formula is `L = ∫(a to b) sqrt([x\'(t)]² + [y\'(t)]²) dt`.',
        engineersTranslation: 'This is used to define the **loss function for robotic motion planning**. To train a robot arm to move from point A to point B, we don\'t just care that it gets there; we also want it to take an efficient path. A common term in the loss function is the total path length. We define the motion of the arm\'s joints parametrically over time `t`, and the arc length integral gives us the total distance traveled. By minimizing this, we train the robot to find shorter, more energy-efficient movements.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '9-3',
        title: 'Defining and Differentiating Vector-Valued Functions',
        sources: ['Core ML'],
        academicStandard: 'A vector-valued function is one whose output is a vector, `r(t) = <x(t), y(t), z(t)>`. It can be thought of as tracing a path in 3D space. To differentiate it, you simply differentiate each component independently: `r\'(t) = <x\'(t), y\'(t), z\'(t)>`. The result, `r\'(t)`, is the velocity vector, which is tangent to the curve at that point.',
        engineersTranslation: 'A neural network *is* a vector-valued function. The input is a vector, and the output is a vector. The **Gradient** is the multi-dimensional equivalent of the derivative. It\'s a vector that points in the direction of the steepest ascent of the loss function. The fundamental update rule of deep learning, `w_new = w_old - η * ∇L`, is a vector equation. `w` is the weight vector, and `∇L` is the gradient vector.',
        lecture: ``,
        practiceProblems: [
          { question: 'A model\'s parameters are defined by w1=t^2, w2=t^3-3t. Find the direction of the gradient at t=2.', difficulty: 'Medium', answer: 'The velocity vector is v(t) = <2t, 3t^2-3>. At t=2, v(2) = <4, 9>. This vector indicates the direction of steepest ascent for the parameters at that time.' }
        ],
      },
      {
        id: '9-4',
        title: 'Solving Motion Problems (Vectors)',
        sources: ['NLP'],
        academicStandard: 'To get from acceleration to velocity, you integrate. To get from velocity to position, you integrate again. With vectors, you do this for each component. `s(t) = ∫ v(t) dt = <∫v_x(t)dt, ∫v_y(t)dt>`.',
        engineersTranslation: 'This is what a **Recurrent Neural Network (RNN)** or an LSTM does. It processes a sequence (like a sentence) one step (word) at a time. The "hidden state" of the RNN, `h_t`, is a vector that represents its "position" or understanding after seeing `t` words. The update rule, `h_t = f(h_{t-1}, x_t)`, is a discrete version of integrating a velocity vector. It\'s using its previous state and the new input to calculate its next state, accumulating information through time.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '9-5',
        title: 'Defining Polar Coordinates and Differentiation',
        sources: ['NLP'],
        academicStandard: 'Polar coordinates describe points using a radius `r` and an angle `θ` instead of a Cartesian grid `(x, y)`. The conversion is `x = r*cos(θ)` and `y = r*sin(θ)`. To find the slope `dy/dx` of a polar curve `r = f(θ)`, you treat it as a parametric equation where `θ` is the parameter.',
        engineersTranslation: 'Polar coordinates are essential for handling **Cyclic Features**. For example, if you are feeding "hour of the day" into a model, the values 23 and 0 are very close, but their numerical values are far apart. This confuses the model. We can convert the hour into polar coordinates: `x = cos(2π*hour/24)` and `y = sin(2π*hour/24)`. Now, hour 23 and hour 0 are right next to each other on a circle, preserving the cyclic relationship. This is a form of **Positional Encoding**, famously used in Transformer models.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '9-6',
        title: 'Finding Area of Polar Regions',
        sources: ['Anomaly Detection'],
        academicStandard: 'To find the area of a region bounded by a polar curve `r = f(θ)`, you don\'t sum rectangles; you sum infinitesimally thin "pizza slices" (sectors). The formula is `Area = (1/2) ∫(a to b) [r(θ)]² dθ`.',
        engineersTranslation: 'This is relevant to **Radial Basis Function (RBF) Networks** and **Kernel Methods**. Some datasets are not linearly separable in Cartesian coordinates (e.g., a circle of points inside another circle of points). However, if you switch to polar coordinates, the decision boundary might become a simple `r = constant`. Calculating probabilities or margins in this space would involve integrating over `r` and `θ`, for which polar area formulas are necessary. It\'s a way of finding simpler geometry by changing your coordinate system.',
        lecture: ``,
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
        academicStandard: 'A sequence is an ordered list of numbers. A series is the sum of the terms in a sequence. A series is **convergent** if its sequence of partial sums approaches a finite limit. If it does not, the series is **divergent**.',
        engineersTranslation: 'This is the most fundamental question of **training stability**. When you train a model, the sequence of loss values `(L₁, L₂, L₃, ...)` should converge to a stable minimum. If the loss jumps around erratically or trends towards infinity, the training process is divergent. The goal of tuning hyperparameters like the learning rate is to ensure the series of updates to our weights leads to a convergent loss.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '10-2',
        title: 'Working with Geometric Series',
        sources: ['Reinforcement Learning'],
        academicStandard: 'A geometric series is one where each term is found by multiplying the previous one by a constant ratio `r`. The series `a + ar + ar² + ...` converges to a sum `S = a / (1 - r)` if and only if the absolute value of the ratio `|r| < 1`.',
        engineersTranslation: 'This is the mathematical foundation for **Discounted Future Rewards** in Reinforcement Learning, which is formalized in the Bellman Equation. The total value of a state is calculated as `V = R₀ + γR₁ + γ²R₂ + ...`, where `R_t` is the reward at time `t` and `γ` (gamma) is the discount factor. This is a geometric series with ratio `γ`. Because we choose `γ` to be less than 1, we guarantee that this infinite sum converges to a finite value. This allows the agent to "think" infinitely far into the future without its value calculation exploding.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '10-3',
        title: 'The nth-Term Test for Divergence',
        sources: ['ML Foundations'],
        academicStandard: 'This is a simple first check for divergence. If the terms of the series `a_n` do not approach zero as `n` goes to infinity (`lim a_n ≠ 0`), then the series *must* diverge. The converse is not true; if the terms do go to zero, the series might still diverge (e.g., the Harmonic Series).',
        engineersTranslation: 'This is a basic **sanity check for model convergence**. The "terms" we are adding up are the updates to our weights, which are proportional to the gradients. If the magnitude of our gradients is not approaching zero over time, it means the optimizer is still taking large steps, and the model has not found a minimum. A "healthy" training graph will show the gradient norm decreasing and approaching zero as the model converges.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '10-4',
        title: 'Integral Test for Convergence',
        sources: ['Continuous Time Models'],
        academicStandard: 'For a positive, decreasing series, you can test for convergence by seeing if the corresponding improper integral converges. If `f(n) = a_n`, then the series `Σa_n` converges if and only if the integral `∫(1 to ∞) f(x)dx` converges.',
        engineersTranslation: 'This is the principle behind approximating **discrete time processes with continuous time models**. We often model the step-by-step updates of Stochastic Gradient Descent (a discrete series) as a continuous Stochastic Differential Equation (SDE). The integral test provides the theoretical link: if the continuous-time SDE model converges to a stable distribution (i.e., its integral converges), we have strong reason to believe our discrete-time training algorithm will also converge.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '10-5',
        title: 'Harmonic Series and p-Series',
        sources: ['Optimization'],
        academicStandard: '- **Harmonic Series:** `Σ (1/n)` is a famous series whose terms go to zero, but the series itself **diverges**.\n- **p-Series:** `Σ (1/n^p)` converges if `p > 1` and diverges if `p ≤ 1`.',
        engineersTranslation: 'This has direct implications for **Learning Rate Decay Schedules**. An effective learning rate schedule `α_t` must satisfy `Σ α_t = ∞` (so it can travel any distance) and `Σ α_t² < ∞` (so it eventually settles down).\n- A harmonic decay `α_t = 1/t` satisfies the first but not the second (it diverges, like the p-series with p=1). It explores forever.\n- A decay like `α_t = 1/t²` converges (p-series with p=2), which means it stops exploring too soon and might get stuck.\nA common schedule like `α_t = 1/sqrt(t)` balances these two requirements.',
        lecture: ``,
        practiceProblems: [
          { question: 'Does the series Σ(n=1 to inf) of 1/n^2 converge, representing a stable process?', difficulty: 'Medium', answer: 'Yes, this is a p-series with p=2. Since p > 1, the series converges, indicating the process is stable and the accumulated value is finite.' }
        ],
      },
      {
        id: '10-6',
        title: 'Convergence Tests (Comparison, Alternating, Ratio)',
        sources: ['Optimization'],
        academicStandard: '- **Comparison Test:** If your series is smaller than a known convergent series, it must also converge.\n- **Alternating Series Test:** If terms decrease in magnitude and alternate in sign, the series converges.\n- **Ratio Test:** If the limit of the ratio of consecutive terms `|a_{n+1}/a_n}|` is less than 1, the series converges absolutely.',
        engineersTranslation: '- **Alternating Series:** This is the behavior that **Momentum** helps with. If the gradient is oscillating back and forth across a ravine (`+`, `-`, `+`, `-`), the alternating signs cause standard gradient descent to be slow. Momentum averages these updates, canceling out the side-to-side motion and accelerating progress down the ravine.\n- **Ratio Test:** The ratio `|a_{n+1}/a_n}|` is a measure of the system\'s growth rate. In RNNs, this ratio is related to the magnitude of the recurrent weights. If the ratio is > 1, you have **exploding gradients**. If it\'s < 1, you have **vanishing gradients**. The Ratio Test is the formal statement of this phenomenon.',
        lecture: ``,
        practiceProblems: [
          { question: 'Determine if Σ(n=1 to inf) of ((-1)^n)/n converges absolutely, conditionally, or diverges.', difficulty: 'Hard', answer: 'The series of absolute values is the harmonic series Σ(1/n), which diverges. However, the alternating series itself converges by the Alternating Series Test. Therefore, it converges conditionally.' }
        ],
      },
      {
        id: '10-7',
        title: 'Finding Taylor Polynomial Approximations',
        sources: ['Core ML'],
        academicStandard: 'A Taylor series is a way to represent any smooth function as an infinite polynomial. A Taylor polynomial is a finite approximation of this series. The Nth-degree polynomial at `x=c` is `P(x) = f(c) + f\'(c)(x-c) + [f\'\'(c)/2!](x-c)² + ... + [f^(n)(c)/n!](x-c)^n`.',
        engineersTranslation: 'This is the foundation of almost all modern optimization.\n- **1st-Order Approximation (Gradient Descent):** `f(w_new) ≈ f(w_old) + f\'(w_old)(w_new - w_old)`. We approximate the loss function as a simple line (or plane) and step downhill.\n- **2nd-Order Approximation (Newton\'s Method):** `f(w_new) ≈ ... + [f\'\'(w_old)/2](w_new - w_old)²`. We approximate the loss function as a parabola (or paraboloid) and jump directly to its vertex.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the Maclaurin series for f(x) = e^x to approximate the exponential function.', difficulty: 'Medium', answer: 'f(0)=1, f\'(0)=1, f\'\'(0)=1, etc. The series is Σ (from n=0 to inf) of x^n / n! = 1 + x + x^2/2! + x^3/3! + ...' }
        ],
      },
      {
        id: '10-8',
        title: 'Lagrange Error Bound',
        sources: ['Reinforcement Learning'],
        academicStandard: 'This formula provides a worst-case bound on the error of a Taylor polynomial approximation. The error is related to the maximum value of the *next* derivative in the sequence on the interval of interest.',
        engineersTranslation: 'This is the principle behind **Trust Region Optimization Methods (TRPO)**, common in Reinforcement Learning. We use a Taylor polynomial (often 2nd order) to approximate our policy\'s performance landscape. The Lagrange Error Bound tells us how far away from our current policy we can go before our quadratic approximation becomes unreliable. This distance defines a "trust region" within which we can safely take our optimization step.',
        lecture: ``,
        practiceProblems: [
          { question: 'Find the second-order Taylor expansion of a loss function f(x) around a point x=1 to create a local quadratic approximation.', difficulty: 'Hard', answer: 'The expansion is P2(x) = f(1) + f\'(1)(x-1) + (f\'\'(1)/2)(x-1)^2. You need to calculate the function value, first derivative, and second derivative at x=1.' }
        ],
      },
      {
        id: '10-9',
        title: 'Radius and Interval of Convergence',
        sources: ['Deep Learning'],
        academicStandard: 'A power series `Σ a_n(x-c)^n` might not converge for all values of `x`. The radius of convergence, `R`, defines an interval `(c-R, c+R)` inside which the series is guaranteed to converge.',
        engineersTranslation: 'This explains why **Normalization** is so important. Many activation functions (like `tanh`) are internally computed using Taylor series approximations. These approximations are highly accurate near `x=0` but can be wildly inaccurate or numerically unstable for large `|x|`. By normalizing all inputs to a layer to be within a range like [-1, 1], we ensure they fall within the "interval of convergence" where the function approximations are well-behaved, leading to a stable training.',
        lecture: ``,
        practiceProblems: [],
      },
      {
        id: '10-10',
        title: 'Finding Taylor or Maclaurin Series (e^x, sin x, cos x)',
        sources: ['Quantum Computing'],
        academicStandard: 'These are specific, important Taylor series centered at `c=0` (Maclaurin series) that are worth memorizing. For example, `e^x = 1 + x + x²/2! + x³/3! + ...`.',
        engineersTranslation: 'These specific series are fundamental in many domains:\n- **Euler\'s Formula:** The series for `e^(ix)` can be split into the series for `cos(x) + i*sin(x)`. This identity is the bedrock of signal processing (Fourier Transform) and **Quantum Computing**. Every quantum gate is a unitary matrix, which can be expressed using `e^(iH)`, and is computed using these series.\n- **Softmax approximations:** For certain hardware, computing `e^x` is slow. Sometimes, a polynomial approximation (a truncated Taylor series) is used instead to speed up inference.',
        lecture: ``,
        practiceProblems: [],
      },
    ]
  },
];
